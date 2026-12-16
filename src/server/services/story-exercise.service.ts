import { and, asc, count, desc, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { classMembers, stories, storyExerciseAttempts, storyProgress, storyRecordings, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { recordActivity } from "./activity.service";
import { classes } from "../db/schema";
import { readEncrypted, saveEncrypted, deleteStoredFile } from "../storage";
import { validateWav } from "./pronunciation-core";
import { countWords, gradeStoryExercises, publicExercises, rubricTotal, sectionScores, type RetellRubric, type StoryExercises } from "@/lib/story-exercises";
import { openStory } from "./story.service";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

async function readableStory(db: DB, slug: string) {
  const [s] = await db.select().from(stories).where(eq(stories.slug, slug)).limit(1);
  if (!s || s.status !== "PUBLISHED" || !s.body) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  return s;
}

function attemptDto(a: typeof storyExerciseAttempts.$inferSelect, reviewer?: string | null) {
  return {
    id: a.id, answers: a.answers, results: a.results, score: a.score, maxScore: a.maxScore, retellText: a.retellText,
    hasRetellAudio: Boolean(a.retellAudioPath), retellAudioMs: a.retellAudioMs, teacherRating: a.teacherRating,
    teacherComment: a.teacherComment, teacherRubric: a.teacherRubric, rubricTotal: rubricTotal(a.teacherRubric),
    reviewedAt: a.reviewedAt, reviewerName: reviewer ?? null, createdAt: a.createdAt, sections: sectionScores(a.results),
  };
}

/** Đáp án, lời giải và dẫn chứng – chỉ trả về SAU khi học sinh đã nộp. */
export function reviewMap(ex: StoryExercises) {
  return Object.fromEntries(
    [...ex.comprehension, ...ex.vocabulary].map((i) => [
      i.id,
      { explanation: i.explanationVi, evidence: i.evidence ?? null, ...(i.kind === "MCQ" ? { answer: i.answer } : { accepted: i.accepted }) },
    ]),
  );
}

/** Bài tập (không kèm đáp án) + các lượt đã làm của học sinh. */
export async function getStoryExercises(db: DB, userId: string, slug: string) {
  const s = await readableStory(db, slug);
  if (!s.exercises) return { exercises: null, attempts: [] };
  const rows = await db
    .select({ a: storyExerciseAttempts, reviewer: users.fullName })
    .from(storyExerciseAttempts)
    .leftJoin(users, eq(users.id, storyExerciseAttempts.reviewedBy))
    .where(and(eq(storyExerciseAttempts.userId, userId), eq(storyExerciseAttempts.storyId, s.id)))
    .orderBy(desc(storyExerciseAttempts.createdAt))
    .limit(20);
  const attempts = rows.map((r) => attemptDto(r.a, r.reviewer));
  // Đã nộp ít nhất 1 lần → được xem lại đáp án & dẫn chứng của lần gần nhất
  return { exercises: publicExercises(s.exercises), attempts, review: attempts.length ? reviewMap(s.exercises) : null };
}

/**
 * Nộp bài tập truyện: chấm tự động đọc hiểu & từ vựng; phần kể lại (viết và/hoặc ghi âm) lưu để giáo viên nhận xét.
 * Không tạo điểm cho phần kể lại.
 */
export async function submitStoryExercises(
  db: DB,
  userId: string,
  slug: string,
  input: { answers: Record<string, string | number>; retellText?: string | null; retellWav?: Buffer | null },
) {
  const s = await readableStory(db, slug);
  if (!s.exercises) throw new ApiError(409, "NO_EXERCISES", "Truyện này chưa có bài tập.");
  const retellText = (input.retellText ?? "").trim().slice(0, 4000) || null;
  if (!retellText && !input.retellWav) throw new ApiError(422, "VALIDATION", "Em hãy viết hoặc ghi âm phần kể lại câu chuyện.", { retell: "Viết hoặc ghi âm phần kể lại." });
  if (retellText && !input.retellWav && countWords(retellText) < Math.min(15, s.exercises.retell.minWords)) {
    throw new ApiError(422, "VALIDATION", "Bài kể lại quá ngắn.", { retell: `Bài kể lại cần ít nhất khoảng ${s.exercises.retell.minWords} từ.` });
  }
  let retellAudioPath: string | null = null;
  let retellAudioMs: number | null = null;
  if (input.retellWav) {
    const info = validateWav(input.retellWav, 1000);
    retellAudioPath = await saveEncrypted("recordings", input.retellWav);
    retellAudioMs = info.durationMs;
  }
  await openStory(db, userId, slug);
  const graded = gradeStoryExercises(s.exercises, input.answers);
  const [row] = await db
    .insert(storyExerciseAttempts)
    .values({ userId, storyId: s.id, answers: input.answers, results: graded.results, score: graded.score, maxScore: graded.maxScore, retellText, retellAudioPath, retellAudioMs })
    .returning();
  await recordActivity(db, userId, "STORIES", "story.exercise", { resourceRef: s.slug });
  // Trả kèm đáp án, lời giải, dẫn chứng SAU khi nộp
  const review = reviewMap(s.exercises);
  return { attempt: attemptDto(row), review, explanations: Object.fromEntries(Object.entries(review).map(([k, v]) => [k, v.explanation])) };
}

export async function ownRetellAudio(db: DB, userId: string, attemptId: string) {
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  const [a] = await db.select().from(storyExerciseAttempts).where(and(eq(storyExerciseAttempts.id, attemptId), eq(storyExerciseAttempts.userId, userId))).limit(1);
  if (!a?.retellAudioPath) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  return readEncrypted(a.retellAudioPath);
}

/** Học sinh xóa bản ghi âm kể lại của mình (giữ phần chấm & bài viết). */
export async function deleteOwnRetellAudio(db: DB, userId: string, attemptId: string) {
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  const [a] = await db.select().from(storyExerciseAttempts).where(and(eq(storyExerciseAttempts.id, attemptId), eq(storyExerciseAttempts.userId, userId))).limit(1);
  if (!a?.retellAudioPath) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  await deleteStoredFile(a.retellAudioPath);
  await db.update(storyExerciseAttempts).set({ retellAudioPath: null, retellAudioMs: null }).where(eq(storyExerciseAttempts.id, a.id));
  return { deleted: 1 };
}

// ---------------- Giáo viên ----------------

type Teacher = { id: string; fullName: string };

/** Lớp phải do chính giáo viên phụ trách (không phải → 404, không lộ thông tin). */
async function getTeacherClass(db: DB, teacherId: string, classId: string) {
  if (!UUID_RE.test(classId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy lớp.");
  const [cls] = await db.select({ id: classes.id, name: classes.name, grade: classes.grade }).from(classes).where(and(eq(classes.id, classId), eq(classes.teacherId, teacherId))).limit(1);
  if (!cls) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy lớp.");
  return cls;
}

async function classStudentIds(db: DB, classId: string) {
  const rows = await db.select({ id: classMembers.studentId }).from(classMembers).where(eq(classMembers.classId, classId));
  return rows.map((r) => r.id);
}

async function assertStudentInClass(db: DB, teacherId: string, classId: string, studentId: string) {
  if (!UUID_RE.test(studentId) || !UUID_RE.test(classId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy học sinh trong lớp.");
  // Song song: quyền với lớp + học sinh thuộc lớp (lớp được kiểm tra trước khi dùng kết quả)
  const [cls, [m]] = await Promise.all([
    getTeacherClass(db, teacherId, classId),
    db.select({ id: classMembers.studentId }).from(classMembers).where(and(eq(classMembers.classId, classId), eq(classMembers.studentId, studentId))).limit(1),
  ]);
  if (!m) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy học sinh trong lớp.");
  return cls;
}


type ProgressRow = typeof storyProgress.$inferSelect;
type AttemptLite = { id: string; userId: string; storyId: string; score: number; maxScore: number; results: typeof storyExerciseAttempts.$inferSelect["results"] | null; reviewedAt: Date | null; createdAt: Date; hasRetell: boolean; rubric: RetellRubric | null };
type RecStats = { n: number; sentences: number; assessed: number; pronAvg: number | null };
type SectionCount = { correct: number; total: number; unanswered: number };
/** Tổng hợp các lượt làm bài của 1 học sinh × 1 truyện (tính trong SQL cho báo cáo lớp, trong JS cho trang chi tiết). */
export type AttemptAgg = {
  count: number;
  first: { pct: number; createdAt: Date };
  best: { score: number; maxScore: number; pct: number };
  latest: {
    id: string; score: number; maxScore: number; pct: number; createdAt: Date; reviewedAt: Date | null; rubric: RetellRubric | null; hasRetell: boolean;
    comprehension: SectionCount; vocabulary: SectionCount;
  };
};
const pctOf = (x: { score: number; maxScore: number }) => (x.maxScore ? Math.round((x.score / x.maxScore) * 100) : 0);

/** Gộp danh sách lượt làm (đã có results) – cùng quy tắc với truy vấn SQL của báo cáo lớp. */
export function aggregateAttempts(atts: AttemptLite[]): AttemptAgg | undefined {
  if (!atts.length) return undefined;
  const sorted = [...atts].sort((x, y) => x.createdAt.getTime() - y.createdAt.getTime() || x.id.localeCompare(y.id));
  const first = sorted[0];
  const latest = sorted[sorted.length - 1];
  const best = sorted.reduce((m, x) => (pctOf(x) > pctOf(m) ? x : m));
  const sec = latest.results ? sectionScores(latest.results) : { comprehension: { correct: 0, total: 0, unanswered: 0 }, vocabulary: { correct: 0, total: 0, unanswered: 0 } };
  return {
    count: atts.length,
    first: { pct: pctOf(first), createdAt: first.createdAt },
    best: { score: best.score, maxScore: best.maxScore, pct: pctOf(best) },
    latest: {
      id: latest.id, score: latest.score, maxScore: latest.maxScore, pct: pctOf(latest), createdAt: latest.createdAt, reviewedAt: latest.reviewedAt,
      rubric: latest.rubric, hasRetell: latest.hasRetell, comprehension: sec.comprehension, vocabulary: sec.vocabulary,
    },
  };
}
export type StoryMeta = { hasExercises: boolean; wordCount: number };

/** Tốc độ đọc nhanh nhất được coi là hợp lý (từ/phút) – dùng để kiểm tra "đã xem hết" có kèm thời gian đọc thật. */
export const MAX_READING_WPM = 250;
export const minReadingSeconds = (words: number) => Math.ceil((words / MAX_READING_WPM) * 60);

export type ReadingStatus = "NOT_STARTED" | "OPENED" | "IN_PROGRESS" | "COMPLETED";
export const READING_STATUS_VI: Record<ReadingStatus, string> = { NOT_STARTED: "Chưa bắt đầu", OPENED: "Đã mở truyện", IN_PROGRESS: "Đang học", COMPLETED: "Hoàn thành" };

/**
 * Tổng hợp số liệu THẬT của 1 học sinh × 1 truyện. Không có dữ liệu → trả null/0, không suy đoán.
 *
 * 5 trạng thái tách riêng (v0.8.5):
 *  1. Đã mở truyện      – có dòng tiến độ / có bài làm / có bản ghi.
 *  2. Đã xem nội dung   – số câu hiển thị trên màn hình ≥ 2,5 giây (chỉ là dấu hiệu, KHÔNG phải bằng chứng đã đọc).
 *  3. Đã nghe đọc mẫu   – số câu nghe trọn vẹn (audio giáo viên hoặc giọng máy).
 *  4. Đã luyện đọc thành tiếng – số câu có bản ghi âm.
 *  5. Đã hoàn thành bài tập    – có ≥ 1 lượt nộp (truyện chưa có bài tập → "không áp dụng").
 *
 * Hoàn thành truyện = nội dung đã được tiếp nhận (nghe hết đọc mẫu, HOẶC xem hết mọi câu VÀ thời gian đọc thật
 * ≥ thời gian tối thiểu theo số từ) VÀ (truyện có bài tập → đã nộp bài; chưa có bài tập → không yêu cầu).
 */
export function summarize(p: ProgressRow | undefined, agg: AttemptAgg | undefined, rec: RecStats | undefined, meta: StoryMeta) {
  const attempts = agg?.count ?? 0;
  const total = p?.totalSentences ?? 0;
  const viewed = p?.sentencesRead.length ?? 0;
  const listened = p?.sentencesListened?.length ?? 0;
  const seconds = p?.secondsSpent ?? 0;
  const minSeconds = minReadingSeconds(meta.wordCount);
  const listenedAll = total > 0 && listened >= total;
  const viewedAll = total > 0 && viewed >= total;
  const contentDone = listenedAll || (viewedAll && seconds >= minSeconds);
  const exercisesDone = attempts > 0;
  const completed = contentDone && (!meta.hasExercises || exercisesDone);
  const opened = Boolean(p || attempts || rec?.n);
  const status: ReadingStatus = completed ? "COMPLETED" : viewed || listened || rec?.n || attempts ? "IN_PROGRESS" : opened ? "OPENED" : "NOT_STARTED";
  const latest = agg?.latest;
  return {
    status,
    statusVi: READING_STATUS_VI[status],
    stages: {
      opened,
      viewed: { count: viewed, total, all: viewedAll },
      listened: { count: listened, total, all: listenedAll },
      practiced: { sentences: rec?.sentences ?? 0, recordings: rec?.n ?? 0 },
      exercises: { available: meta.hasExercises, done: exercisesDone },
      minReadingSeconds: minSeconds,
      /** Xem hết nhưng chưa đủ thời gian đọc tối thiểu → chưa tính là đã đọc. */
      viewedTooFast: viewedAll && !listenedAll && seconds < minSeconds,
    },
    /** Tương thích: số câu đã xem. */
    read: viewed,
    total,
    readPct: total ? Math.round((viewed / total) * 100) : 0,
    secondsSpent: seconds,
    openedAt: p?.openedAt ?? agg?.first.createdAt ?? null,
    completed,
    attempts,
    latest: latest
      ? {
          id: latest.id, score: latest.score, maxScore: latest.maxScore, pct: latest.pct,
          comprehension: latest.comprehension, vocabulary: latest.vocabulary,
          hasRetell: latest.hasRetell, reviewed: Boolean(latest.reviewedAt), rubricTotal: rubricTotal(latest.rubric), at: latest.createdAt,
        }
      : null,
    best: agg ? agg.best : null,
    /** Tiến bộ: % lần gần nhất − % lần đầu (chỉ khi có ≥ 2 lần làm). */
    improvement: agg && agg.count >= 2 ? agg.latest.pct - agg.first.pct : null,
    recordings: rec?.n ?? 0,
    pronunciation: rec && rec.assessed ? { avg: rec.pronAvg, assessed: rec.assessed } : null,
  };
}

/** Số từ của truyện tính bằng SQL (không tải nội dung truyện về máy chủ ứng dụng). */
const wordCountSql = sql<number>`coalesce(array_length(regexp_split_to_array(trim(coalesce(${stories.body}, '')), '\\s+'), 1), 0)`.mapWith(Number);
const key = (u: string, st: string) => `${u}|${st}`;

/**
 * Tổng hợp lượt làm bài theo học sinh × truyện NGAY TRONG CSDL (v0.8.5): chỉ trả 1 dòng/cặp
 * (số lần, lần đầu, lần tốt nhất, lần gần nhất + điểm từng phần) – không tải mọi lượt và mọi `results` về máy chủ.
 * Quy tắc giống aggregateAttempts(): sắp theo thời gian rồi id; tốt nhất = % cao nhất, sớm nhất nếu bằng nhau.
 */
const inList = (ids: string[]) => sql.join(ids.map((i) => sql`${i}::uuid`), sql`, `);

async function attemptAggregates(db: DB, userIds: string[], storyIds: string[]): Promise<Map<string, AttemptAgg>> {
  // Một lượt quét, không tự-nối: first_value() theo từng thứ tự sắp xếp (lần đầu / tốt nhất), row_number() chọn lần gần nhất
  const res = await db.execute(sql`
    select l.user_id, l.story_id, l.n, l.id, l.score, l.max_score, l.pct, l.created_at, l.reviewed_at, l.teacher_rubric, l.has_retell,
      l.first_pct, l.first_at, l.best_score, l.best_max, l.best_pct, s.cc, s.ct, s.cu, s.vc, s.vt, s.vu
    from (
      select id, user_id, story_id, score, max_score, created_at, reviewed_at, teacher_rubric, results, has_retell, pct,
        count(*) over w::int as n,
        row_number() over (w order by created_at desc, id desc) as rn_last,
        first_value(pct) over (w order by created_at asc, id asc) as first_pct,
        first_value(created_at) over (w order by created_at asc, id asc) as first_at,
        first_value(score) over (w order by pct desc, created_at asc, id asc) as best_score,
        first_value(max_score) over (w order by pct desc, created_at asc, id asc) as best_max,
        first_value(pct) over (w order by pct desc, created_at asc, id asc) as best_pct
      from (
        select id, user_id, story_id, score, max_score, created_at, reviewed_at, teacher_rubric, results,
          (retell_text is not null or retell_audio_path is not null) as has_retell,
          coalesce(round(score * 100.0 / nullif(max_score, 0)), 0)::int as pct
        from story_exercise_attempts
        where user_id in (${inList(userIds)}) and story_id in (${inList(storyIds)})
      ) x
      window w as (partition by user_id, story_id)
    ) l
    cross join lateral (
      select
        count(*) filter (where e->>'section' = 'comprehension' and (e->>'correct')::boolean)::int as cc,
        count(*) filter (where e->>'section' = 'comprehension')::int as ct,
        count(*) filter (where e->>'section' = 'comprehension' and coalesce(e->>'given', '') = '')::int as cu,
        count(*) filter (where e->>'section' = 'vocabulary' and (e->>'correct')::boolean)::int as vc,
        count(*) filter (where e->>'section' = 'vocabulary')::int as vt,
        count(*) filter (where e->>'section' = 'vocabulary' and coalesce(e->>'given', '') = '')::int as vu
      from jsonb_array_elements(l.results) e
    ) s
    where l.rn_last = 1`);
  const out = new Map<string, AttemptAgg>();
  const d = (v: unknown) => (v instanceof Date ? v : v ? new Date(String(v)) : null);
  for (const r of res.rows as Record<string, unknown>[]) {
    out.set(key(String(r.user_id), String(r.story_id)), {
      count: Number(r.n),
      first: { pct: Number(r.first_pct), createdAt: d(r.first_at)! },
      best: { score: Number(r.best_score), maxScore: Number(r.best_max), pct: Number(r.best_pct) },
      latest: {
        id: String(r.id), score: Number(r.score), maxScore: Number(r.max_score), pct: Number(r.pct), createdAt: d(r.created_at)!, reviewedAt: d(r.reviewed_at),
        rubric: (r.teacher_rubric as RetellRubric | null) ?? null, hasRetell: Boolean(r.has_retell),
        comprehension: { correct: Number(r.cc), total: Number(r.ct), unanswered: Number(r.cu) },
        vocabulary: { correct: Number(r.vc), total: Number(r.vt), unanswered: Number(r.vu) },
      },
    });
  }
  return out;
}

/**
 * Bảng kết quả đọc truyện của cả lớp – số liệu thực tế từ CSDL.
 * Hiệu năng (v0.8.5): chỉ tải cột cần thiết; `results` chỉ của lượt GẦN NHẤT mỗi học sinh × truyện (DISTINCT ON);
 * tra cứu bằng Map (O(1)) thay cho tìm tuần tự.
 */
export async function classStoryReport(db: DB, teacherId: string, classId: string, opts: { page?: number; pageSize?: number } = {}) {
  const [cls, ids, storyList] = await Promise.all([
    getTeacherClass(db, teacherId, classId),
    UUID_RE.test(classId) ? classStudentIds(db, classId) : Promise.resolve([] as string[]),
    db
      .select({ id: stories.id, slug: stories.slug, title: stories.title, readingLevel: stories.readingLevel, imageKey: stories.imageKey, hasExercises: sql<boolean>`${stories.exercises} is not null`, wordCount: wordCountSql })
      .from(stories)
      .where(eq(stories.status, "PUBLISHED"))
      .orderBy(asc(stories.readingLevel), asc(stories.title)),
  ]);
  const pageSize = opts.pageSize ? Math.min(Math.max(1, Math.floor(opts.pageSize)), 500) : null;
  const page = Math.max(1, Math.floor(opts.page ?? 1));
  const paging = (total: number) => ({ page: pageSize ? Math.min(page, Math.max(1, Math.ceil(total / pageSize))) : 1, pageSize: pageSize ?? total, totalStudents: total });
  if (!ids.length) return { cls, stories: storyList.map((s) => ({ ...s, completionRate: 0, avgLatestPct: null as number | null })), students: [], ...paging(0) };
  const storyIds = storyList.map((s) => s.id);
  if (!storyIds.length) storyIds.push("00000000-0000-0000-0000-000000000000");
  const [studentRows, prog, recs, aggs] = await Promise.all([
    db.select({ id: users.id, fullName: users.fullName }).from(users).where(inArray(users.id, ids)).orderBy(asc(users.fullName)),
    db.select().from(storyProgress).where(and(inArray(storyProgress.userId, ids), inArray(storyProgress.storyId, storyIds))),
    db
      .select({
        userId: storyRecordings.userId,
        storyId: storyRecordings.storyId,
        n: count(),
        sentences: sql<number>`count(distinct ${storyRecordings.sentenceIndex})`.mapWith(Number),
        assessed: sql<number>`count(*) filter (where ${storyRecordings.status} = 'ASSESSED')`.mapWith(Number),
        pronAvg: sql<number | null>`round(avg((${storyRecordings.assessment}->'overall'->>'pron')::numeric) filter (where ${storyRecordings.status} = 'ASSESSED'))`.mapWith((v) => (v === null ? null : Number(v))),
      })
      .from(storyRecordings)
      .where(and(inArray(storyRecordings.userId, ids), inArray(storyRecordings.storyId, storyIds)))
      .groupBy(storyRecordings.userId, storyRecordings.storyId),
    attemptAggregates(db, ids, storyIds),
  ]);
  const progMap = new Map(prog.map((x) => [key(x.userId, x.storyId), x]));
  const recMap = new Map(recs.map((x) => [key(x.userId, x.storyId), x]));

  const students = studentRows.map((st) => ({
    ...st,
    stories: Object.fromEntries(
      storyList.map((s) => {
        const k = key(st.id, s.id);
        return [s.id, summarize(progMap.get(k), aggs.get(k), recMap.get(k), s)];
      }),
    ),
  }));
  const storiesOut = storyList.map((s) => {
    const cells = students.map((st) => st.stories[s.id]);
    const withLatest = cells.filter((c) => c.latest);
    return {
      ...s,
      completionRate: Math.round((cells.filter((c) => c.completed).length / students.length) * 100),
      avgLatestPct: withLatest.length ? Math.round(withLatest.reduce((n, c) => n + c.latest!.pct, 0) / withLatest.length) : null,
    };
  });
  // Tỷ lệ hoàn thành tính trên CẢ LỚP; danh sách học sinh trả về theo trang (hạn chế dữ liệu gửi xuống trình duyệt)
  const pg = paging(students.length);
  const shown = pageSize ? students.slice((pg.page - 1) * pageSize, pg.page * pageSize) : students;
  return { cls, stories: storiesOut, students: shown, ...pg };
}

/** Chi tiết một học sinh với một truyện: bản ghi đọc, các lượt bài tập (kể cả đáp án đúng/sai), nhận xét. */
export async function studentStoryDetail(db: DB, teacherId: string, classId: string, studentId: string, slug: string) {
  const [cls, [s]] = await Promise.all([
    assertStudentInClass(db, teacherId, classId, studentId),
    db.select({ story: stories, wordCount: wordCountSql }).from(stories).where(eq(stories.slug, slug)).limit(1),
  ]);
  if (!s) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy truyện.");
  const story = s.story;
  const [[student], recs, atts, [prog]] = await Promise.all([
    db.select({ id: users.id, fullName: users.fullName }).from(users).where(eq(users.id, studentId)).limit(1),
    db.select().from(storyRecordings).where(and(eq(storyRecordings.userId, studentId), eq(storyRecordings.storyId, story.id))).orderBy(asc(storyRecordings.sentenceIndex), desc(storyRecordings.createdAt)),
    db
      .select({ a: storyExerciseAttempts, reviewer: users.fullName })
      .from(storyExerciseAttempts)
      .leftJoin(users, eq(users.id, storyExerciseAttempts.reviewedBy))
      .where(and(eq(storyExerciseAttempts.userId, studentId), eq(storyExerciseAttempts.storyId, story.id)))
      .orderBy(desc(storyExerciseAttempts.createdAt)),
    db.select().from(storyProgress).where(and(eq(storyProgress.userId, studentId), eq(storyProgress.storyId, story.id))),
  ]);
  const assessed = recs.filter((r) => r.status === "ASSESSED" && r.assessment);
  const summary = summarize(
    prog,
    aggregateAttempts(atts.map((r) => ({ id: r.a.id, userId: r.a.userId, storyId: r.a.storyId, score: r.a.score, maxScore: r.a.maxScore, results: r.a.results, reviewedAt: r.a.reviewedAt, createdAt: r.a.createdAt, rubric: r.a.teacherRubric, hasRetell: Boolean(r.a.retellText || r.a.retellAudioPath) }))),
    {
      n: recs.length,
      sentences: new Set(recs.map((r) => r.sentenceIndex)).size,
      assessed: assessed.length,
      pronAvg: assessed.length ? Math.round(assessed.reduce((n, r) => n + r.assessment!.overall.pron, 0) / assessed.length) : null,
    },
    { hasExercises: Boolean(story.exercises), wordCount: s.wordCount },
  );
  return {
    cls: { id: cls.id, name: cls.name },
    student,
    story: { id: story.id, slug: story.slug, title: story.title, imageKey: story.imageKey, exercises: story.exercises },
    summary,
    progress: prog ? { read: prog.sentencesRead.length, total: prog.totalSentences, completed: summary.completed } : null,
    recordings: recs.map((r) => ({ id: r.id, sentenceIndex: r.sentenceIndex, wordIndex: r.wordIndex, targetText: r.targetText, accent: r.accent, durationMs: r.durationMs, status: r.status, assessment: r.assessment, createdAt: r.createdAt })),
    attempts: atts.map((r) => attemptDto(r.a, r.reviewer)),
  };
}

/** Giáo viên nghe bản ghi đọc truyện / kể lại của học sinh trong lớp mình (có ghi nhật ký). */
export async function teacherRecordingAudio(db: DB, teacher: Teacher, classId: string, kind: "reading" | "retell", id: string, ip?: string | null) {
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  let owner: string | undefined;
  let path: string | null | undefined;
  if (kind === "reading") {
    const [r] = await db.select({ userId: storyRecordings.userId, filePath: storyRecordings.filePath }).from(storyRecordings).where(eq(storyRecordings.id, id)).limit(1);
    owner = r?.userId;
    path = r?.filePath;
  } else {
    const [a] = await db.select({ userId: storyExerciseAttempts.userId, filePath: storyExerciseAttempts.retellAudioPath }).from(storyExerciseAttempts).where(eq(storyExerciseAttempts.id, id)).limit(1);
    owner = a?.userId;
    path = a?.filePath;
  }
  if (!owner || !path) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bản ghi.");
  await assertStudentInClass(db, teacher.id, classId, owner);
  await audit(db, { actorId: teacher.id, action: "recording.teacher_listen", subject: `${kind}:${id}`, meta: { studentId: owner, classId }, ip });
  return readEncrypted(path);
}

/** Giáo viên nhận xét & đánh giá (1–5 sao) lượt bài tập truyện của học sinh trong lớp mình. */
export async function reviewStoryAttempt(db: DB, teacher: Teacher, classId: string, attemptId: string, input: { rubric: RetellRubric; comment?: string | null }) {
  if (!UUID_RE.test(attemptId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  const [a] = await db.select().from(storyExerciseAttempts).where(eq(storyExerciseAttempts.id, attemptId)).limit(1);
  if (!a) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài làm.");
  await assertStudentInClass(db, teacher.id, classId, a.userId);
  const [row] = await db
    .update(storyExerciseAttempts)
    .set({
      teacherRubric: input.rubric,
      // Quy đổi tổng rubric (4–16) sang 1–5 sao để hiển thị gọn
      teacherRating: Math.max(1, Math.round((rubricTotal(input.rubric)! / 16) * 5)),
      teacherComment: input.comment?.trim() || null,
      reviewedBy: teacher.id,
      reviewedAt: new Date(),
    })
    .where(eq(storyExerciseAttempts.id, a.id))
    .returning();
  await audit(db, { actorId: teacher.id, action: a.reviewedAt ? "story.review_update" : "story.review", subject: a.id, meta: { studentId: a.userId, rubric: input.rubric, previous: a.teacherRubric } });
  return attemptDto(row, teacher.fullName);
}

/** Xuất Excel kết quả đọc truyện của lớp (kèm rubric & nhận xét của lần gần nhất). */
export async function exportClassStoryReport(db: DB, teacher: Teacher, classId: string) {
  const r = await classStoryReport(db, teacher.id, classId);
  const ids = r.students.map((s) => s.id);
  // Nhận xét: lấy lần được nhận xét gần nhất của mỗi học sinh × truyện
  const reviewed = ids.length
    ? await db
        .select({ studentId: storyExerciseAttempts.userId, storyId: storyExerciseAttempts.storyId, comment: storyExerciseAttempts.teacherComment, rubric: storyExerciseAttempts.teacherRubric, at: storyExerciseAttempts.reviewedAt })
        .from(storyExerciseAttempts)
        .where(and(inArray(storyExerciseAttempts.userId, ids), sql`${storyExerciseAttempts.reviewedAt} is not null`))
        .orderBy(desc(storyExerciseAttempts.reviewedAt))
    : [];
  const seen = new Set<string>();
  const latestReviewed = reviewed.filter((x) => (seen.has(key(x.studentId, x.storyId)) ? false : (seen.add(key(x.studentId, x.storyId)), true)));
  const { storyReportWorkbook } = await import("./story-report-export");
  const buffer = await storyReportWorkbook(r, latestReviewed, teacher.fullName);
  await audit(db, { actorId: teacher.id, action: "report.export_stories", subject: classId, meta: { students: r.students.length } });
  return { buffer, className: r.cls.name };
}
