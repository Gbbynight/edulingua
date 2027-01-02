import { gradeLabel } from "@/lib/exam-grade";
import { cache } from "react";
import { and, asc, eq, inArray, ne, or, sql, type SQL, type SQLWrapper } from "drizzle-orm";
import type { DB } from "../db/client";
import { examAttempts, examQuestionGroups, examQuestions, examSets, learningActivities, mistakeEntries, reviewEvents, users, type ExplanationDetail, type QuestionAnswer } from "../db/schema";
import { ApiError } from "../http";
import { isCorrect } from "@/lib/grading";
import { recordActivity } from "./activity.service";
import { mistakeReactivation, newMistakeSchedule } from "./mistake-schedule";
import {
  applyReview,
  ASSIST_WINDOW_MS,
  bucketOf,
  buildQueue,
  estimateMinutes,
  isOverdue,
  vnStartOfDayPlus,
  type ReviewBucket,
  type ReviewState,
} from "@/lib/smart-review";
import { isSpecificTopic, masteryLevel, normalizeSection, tagLabel, tagOf, trendOf, type KnowledgeGroup, type KnowledgeTag, type MasteryLevel, type Trend } from "@/lib/knowledge-tags";
import { setRef, setRefGrade } from "@/lib/skill-lessons";

/**
 * v0.13 Smart Review – lịch ôn mở rộng trực tiếp trên mistake_entries (một nguồn câu sai duy nhất),
 * lịch sử từng lượt trong review_events. Mọi thời điểm lấy từ máy chủ.
 *
 * Câu có thể ôn: câu khách quan (MCQ, TEXT) trong kho câu sai của chính học sinh, bộ đề chưa lưu trữ (ARCHIVED),
 * và học sinh KHÔNG đang làm dở bộ đề đó (tránh lộ đáp án của đề đang mở).
 */
const UUID = /^[0-9a-f-]{36}$/i;

/** Bộ đề học sinh được phép dùng (giống quy tắc hiển thị đề: không phải bản nháp chờ duyệt, không lưu trữ). */
export const REVIEWABLE_SET_STATUSES = ["IN_REVIEW", "PUBLISHED"] as const;

type EligibilityCols = { userId: SQLWrapper; type: SQLWrapper; setStatus: SQLWrapper; setId: SQLWrapper; enrolledAt: SQLWrapper; resolved: SQLWrapper };

/**
 * QUY TẮC DUY NHẤT "câu đủ điều kiện ôn" – dùng chung cho Hôm nay, Smart Review, Kho câu sai, Hành trình, phân tích của giáo viên:
 *  1. câu khách quan (không phải tự luận);
 *  2. bộ đề đang được phép dùng (IN_REVIEW / PUBLISHED) – đề về bản nháp hoặc lưu trữ: tạm rời Smart Review, dữ liệu giữ nguyên;
 *  3. câu đã vào Smart Review (review_enrolled_at) HOẶC đang sai chưa khắc phục (resolved = false – gồm câu sai lại
 *     do bản cũ ghi khi rollback). Câu cũ đã khắc phục trước khi có Smart Review (enrolled NULL, resolved true) chỉ còn trong lịch sử;
 *  4. học sinh không đang làm dở bộ đề chứa câu (paused = true: lấy đúng các câu đang tạm ẩn vì lý do này).
 */
export function eligibleSql(c: EligibilityCols, paused = false): SQL {
  return sql`${c.type} <> 'ESSAY' and ${c.setStatus} in ('IN_REVIEW', 'PUBLISHED') and (${c.enrolledAt} is not null or ${c.resolved} = false)
    and ${paused ? sql`exists` : sql`not exists`} (select 1 from ${examAttempts} a where a.exam_set_id = ${c.setId} and a.user_id = ${c.userId} and a.status = 'IN_PROGRESS')`;
}
const ELIG = { userId: mistakeEntries.userId, type: examQuestions.type, setStatus: examSets.status, setId: examSets.id, enrolledAt: mistakeEntries.reviewEnrolledAt, resolved: mistakeEntries.resolved };

/**
 * Đồng bộ lịch ôn với các lần sai mà lịch chưa biết (wrong_count > synced_wrong_count): xảy ra khi bản cũ (v0.12.1) ghi câu sai
 * sau migration / trong thời gian rollback (bản cũ không biết cột lịch ôn). Câu đó về mốc 0, ôn được ngay. Lần sai đã nằm trong wrong_count
 * nên không cộng lapse_count (tránh đếm hai lần).
 * Không đụng câu không có thay đổi (điều kiện WHERE), chạy lại nhiều lần không đổi kết quả.
 */
export async function reconcileSchedules(db: DB, userIds: string[]) {
  if (!userIds.length) return;
  const ids = sql.join(userIds.map((id) => sql`${id}::uuid`), sql`, `);
  await db.execute(sql`
    update ${mistakeEntries} set
      review_stage = 0, next_review_at = updated_at, mastered_at = null, correct_streak = 0,
      review_enrolled_at = coalesce(review_enrolled_at, updated_at), synced_wrong_count = wrong_count
    where user_id in (${ids}) and wrong_count <> synced_wrong_count`);
}

/** Lượt ôn được tính ở chặng 2 trang Hành trình: trả lời đúng, không phải câu vừa xem lời giải. */
export const countedReview = (userId: string) => and(eq(reviewEvents.userId, userId), eq(reviewEvents.mode, "REVIEW"), eq(reviewEvents.correct, true), eq(reviewEvents.assisted, false));
/** Câu trong kho chưa có lượt ôn nào được tính. */
export const uncountedMistake = (userId: string) => sql`not exists (select 1 from ${reviewEvents} where ${countedReview(userId)} and ${reviewEvents.questionId} = ${mistakeEntries.questionId})`;
/** Mốc "đã ôn đúng hết kho câu sai" – ghi một lần, để chặng 2 không mở lại khi sau này em làm sai thêm. */
export const REVIEW_CLEARED_KIND = "review.cleared";

async function markCleared(db: DB, userId: string) {
  const [seen] = await db.select({ id: learningActivities.id }).from(learningActivities).where(and(eq(learningActivities.userId, userId), eq(learningActivities.kind, REVIEW_CLEARED_KIND))).limit(1);
  if (seen) return;
  const [left] = await db
    .select({ id: mistakeEntries.questionId })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(eq(mistakeEntries.userId, userId), or(eligibleSql(ELIG), eligibleSql(ELIG, true)), uncountedMistake(userId)))
    .limit(1);
  if (!left) await recordActivity(db, userId, "HSG", REVIEW_CLEARED_KIND);
}

export type ReviewFilters = { group?: KnowledgeGroup; topic?: string; set?: string; grade?: number; minWrong?: number };

type ItemRow = {
  questionId: string;
  type: "MCQ" | "TEXT" | "ESSAY";
  prompt: string;
  skill: string;
  section: string;
  knowledgeGroup: string | null;
  knowledgeTopic: string | null;
  position: number;
  options: string[] | null;
  setCode: string;
  setTitle: string;
  grade: number;
  wrongCount: number;
  resolved: boolean;
  assistedUntil: Date | null;
  stage: number;
  nextReviewAt: Date | null;
  masteredAt: Date | null;
  lastReviewedAt: Date | null;
  reviewCount: number;
  lapseCount: number;
  correctStreak: number;
  bestStage: number;
  updatedAt: Date;
};

/** Toàn bộ câu trong Smart Review của một học sinh (đã lọc câu không dùng được). Một học sinh có tối đa vài trăm câu. */
async function loadItems(db: DB, userId: string): Promise<ItemRow[]> {
  await reconcileSchedules(db, [userId]);
  const rows = await db
    .select({
      questionId: mistakeEntries.questionId,
      type: examQuestions.type,
      prompt: examQuestions.prompt,
      skill: examQuestions.skill,
      section: examQuestions.section,
      knowledgeGroup: examQuestions.knowledgeGroup,
      knowledgeTopic: examQuestions.knowledgeTopic,
      position: examQuestions.position,
      options: examQuestions.options,
      setCode: examSets.code,
      setTitle: examSets.title,
      grade: examSets.grade,
      wrongCount: mistakeEntries.wrongCount,
      resolved: mistakeEntries.resolved,
      assistedUntil: mistakeEntries.assistedUntil,
      stage: mistakeEntries.reviewStage,
      nextReviewAt: mistakeEntries.nextReviewAt,
      masteredAt: mistakeEntries.masteredAt,
      lastReviewedAt: mistakeEntries.lastReviewedAt,
      reviewCount: mistakeEntries.reviewCount,
      lapseCount: mistakeEntries.lapseCount,
      correctStreak: mistakeEntries.correctStreak,
      bestStage: mistakeEntries.bestStage,
      updatedAt: mistakeEntries.updatedAt,
    })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(eq(mistakeEntries.userId, userId), eligibleSql(ELIG)));
  return rows as ItemRow[];
}

const stateOf = (r: Pick<ItemRow, "stage" | "nextReviewAt" | "masteredAt" | "correctStreak" | "reviewCount" | "lapseCount" | "bestStage">): ReviewState => ({
  stage: r.stage,
  nextReviewAt: r.nextReviewAt,
  masteredAt: r.masteredAt,
  correctStreak: r.correctStreak,
  reviewCount: r.reviewCount,
  lapseCount: r.lapseCount,
  bestStage: r.bestStage,
});

function matches(r: ItemRow, tag: KnowledgeTag, f: ReviewFilters): boolean {
  if (f.group && tag.group !== f.group) return false;
  if (f.topic && tag.topic !== f.topic) return false;
  if (f.set && r.setCode !== f.set) return false;
  if (f.grade && r.grade !== f.grade) return false;
  if (f.minWrong && r.wrongCount + r.lapseCount < f.minWrong) return false;
  return true;
}

export type ReviewSummary = {
  newCount: number;
  dueCount: number;
  overdueCount: number;
  learningCount: number;
  masteredCount: number;
  total: number;
  toReview: number;
  minutes: number;
  /** Câu tạm ẩn vì học sinh đang làm dở bộ đề chứa câu (nộp bài xong sẽ ôn được) – không tính vào các số trên. */
  paused: { count: number; sets: { code: string; name: string }[] };
};

/** Số liệu tổng hợp cho trang Hôm nay / Ôn luyện HSG. Nhóm không giao nhau: toReview = mới sai + đến hạn (quá hạn ⊂ đến hạn). */
export async function reviewSummary(db: DB, userId: string, now = new Date()): Promise<ReviewSummary> {
  await reconcileSchedules(db, [userId]);
  const todayStart = vnStartOfDayPlus(now, 0);
  const q1 = db
    .select({
      newCount: sql<number>`count(*) filter (where ${mistakeEntries.masteredAt} is null and ${mistakeEntries.reviewStage} = 0)::int`,
      dueCount: sql<number>`count(*) filter (where ${mistakeEntries.masteredAt} is null and ${mistakeEntries.reviewStage} > 0 and (${mistakeEntries.nextReviewAt} is null or ${mistakeEntries.nextReviewAt} <= ${now}))::int`,
      overdueCount: sql<number>`count(*) filter (where ${mistakeEntries.masteredAt} is null and ${mistakeEntries.reviewStage} > 0 and ${mistakeEntries.nextReviewAt} < ${todayStart})::int`,
      learningCount: sql<number>`count(*) filter (where ${mistakeEntries.masteredAt} is null and ${mistakeEntries.reviewStage} > 0 and ${mistakeEntries.nextReviewAt} > ${now})::int`,
      masteredCount: sql<number>`count(*) filter (where ${mistakeEntries.masteredAt} is not null)::int`,
      total: sql<number>`count(*)::int`,
    })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(eq(mistakeEntries.userId, userId), eligibleSql(ELIG)));
  const q2 = db
    .select({ code: examSets.code, title: examSets.title, grade: examSets.grade, n: sql<number>`count(*)::int` })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(eq(mistakeEntries.userId, userId), eligibleSql(ELIG, true)))
    .groupBy(examSets.code, examSets.title, examSets.grade);
  // Hai truy vấn độc lập chạy song song (trang chủ không thêm lượt chờ CSDL nối tiếp)
  const [[r], pausedRows] = await Promise.all([q1, q2]);
  const toReview = r.newCount + r.dueCount;
  return { ...r, toReview, minutes: estimateMinutes(toReview), paused: { count: pausedRows.reduce((s, x) => s + x.n, 0), sets: pausedRows.map((x) => ({ code: x.code, name: setRefGrade(x) })).sort((a, b) => a.code.localeCompare(b.code)) } };
}

/**
 * Số liệu Smart Review dùng chung trong MỘT lượt tải trang (Hôm nay + Hành trình gọi cùng lúc → chỉ truy vấn một lần).
 * Ngoài Server Component, cache của React không lưu gì (mỗi lần gọi là một truy vấn mới).
 */
export const reviewSummaryForRequest = cache((db: DB, userId: string) => reviewSummary(db, userId));

export type ReviewTab = "today" | "new" | "learning" | "mastered" | "all";
const TAB_BUCKETS: Record<ReviewTab, ReviewBucket[] | null> = { today: ["NEW", "DUE"], new: ["NEW"], learning: ["LEARNING"], mastered: ["MASTERED"], all: null };
export const PAGE_SIZE = 20;

/** Danh sách câu cho trang Smart Review (phân trang, không kèm đáp án). */
export async function listReviewItems(db: DB, userId: string, opts: { tab: ReviewTab; filters: ReviewFilters; page: number }, now = new Date()) {
  const rows = await loadItems(db, userId);
  const allowed = TAB_BUCKETS[opts.tab];
  const withTag = rows.map((r) => ({ r, tag: tagOf(r), bucket: bucketOf(r, now) }));
  const filtered = withTag
    .filter((x) => matches(x.r, x.tag, opts.filters) && (!allowed || allowed.includes(x.bucket)))
    .sort((a, b) => {
      const ta = a.r.nextReviewAt?.getTime() ?? Number.MAX_SAFE_INTEGER;
      const tb = b.r.nextReviewAt?.getTime() ?? Number.MAX_SAFE_INTEGER;
      return ta - tb || b.r.wrongCount + b.r.lapseCount - (a.r.wrongCount + a.r.lapseCount) || (a.r.questionId < b.r.questionId ? -1 : 1);
    });
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(1, opts.page), pages);
  const items = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE).map(({ r, tag, bucket }) => ({
    questionId: r.questionId,
    prompt: r.prompt.length > 160 ? `${r.prompt.slice(0, 157)}…` : r.prompt,
    position: r.position,
    // Phương án (KHÔNG phải đáp án) – để phân biệt các câu có cùng lời dẫn (phát âm, trọng âm)
    options: r.type === "MCQ" ? r.options : null,
    setCode: r.setCode,
    setName: setRef({ code: r.setCode, title: r.setTitle }),
    grade: r.grade,
    section: r.section,
    tagLabel: tagLabel(tag),
    bucket,
    overdue: isOverdue(r, now),
    stage: r.stage,
    wrongCount: r.wrongCount,
    lapseCount: r.lapseCount,
    resolved: r.resolved,
    nextReviewAt: r.nextReviewAt,
    masteredAt: r.masteredAt,
  }));
  // Lựa chọn cho bộ lọc: chỉ những giá trị có trong kho của học sinh
  const facets = {
    grades: [...new Set(rows.map((r) => r.grade))].sort((a, b) => a - b),
    sets: [...new Map(rows.map((r) => [r.setCode, `${setRef({ code: r.setCode, title: r.setTitle })} · ${gradeLabel(r.grade)}`])).entries()].sort((a, b) => a[0].localeCompare(b[0], "en", { numeric: true })),
    groups: [...new Set(withTag.map((x) => x.tag.group))],
    topics: [...new Map(withTag.filter((x) => isSpecificTopic(x.tag.topic)).map((x) => [x.tag.topic, tagLabel(x.tag)])).entries()],
  };
  // Số câu mỗi tab THEO BỘ LỌC đang chọn (khớp danh sách bên dưới)
  const inFilter = withTag.filter((x) => matches(x.r, x.tag, opts.filters));
  const tabCounts = Object.fromEntries(
    (Object.keys(TAB_BUCKETS) as ReviewTab[]).map((t) => [t, inFilter.filter((x) => !TAB_BUCKETS[t] || TAB_BUCKETS[t]!.includes(x.bucket)).length]),
  ) as Record<ReviewTab, number>;
  return { items, total: filtered.length, page, pages, facets, tabCounts };
}

/** Dữ liệu câu hỏi gửi xuống trình duyệt KHÔNG có đáp án, lời giải. */
export type QuestionPayload = {
  questionId: string;
  type: "MCQ" | "TEXT";
  prompt: string;
  options: string[] | null;
  section: string;
  setCode: string;
  /** Cách gọi đề trên giao diện, vd "Bộ đề 1". */
  setName: string;
  grade: number;
  tagLabel: string;
  stage: number | null;
  /** Lượt này là lượt có hỗ trợ (em vừa xem lời giải câu này trong 12 giờ qua). */
  assisted?: boolean;
  context: { title: string; instructions: string; passage: string | null; listening: { audioUrl: string | null; hasTts: boolean } | null } | null;
};

async function loadPayloads(db: DB, ids: string[]): Promise<Map<string, Omit<QuestionPayload, "stage">>> {
  if (!ids.length) return new Map();
  const rows = await db
    .select({
      id: examQuestions.id,
      type: examQuestions.type,
      prompt: examQuestions.prompt,
      options: examQuestions.options,
      section: examQuestions.section,
      skill: examQuestions.skill,
      knowledgeGroup: examQuestions.knowledgeGroup,
      knowledgeTopic: examQuestions.knowledgeTopic,
      setCode: examSets.code,
      setTitle: examSets.title,
      grade: examSets.grade,
      gTitle: examQuestionGroups.title,
      gInstr: examQuestionGroups.instructions,
      gPassage: examQuestionGroups.passage,
      gPart: examQuestionGroups.part,
      gAudio: examQuestionGroups.audioUrl,
      gHasTranscript: sql<boolean>`${examQuestionGroups.transcript} is not null`,
    })
    .from(examQuestions)
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .leftJoin(examQuestionGroups, eq(examQuestionGroups.id, examQuestions.groupId))
    .where(inArray(examQuestions.id, ids));
  return new Map(
    rows.map((q) => [
      q.id,
      {
        questionId: q.id,
        type: q.type as "MCQ" | "TEXT",
        prompt: q.prompt,
        options: q.options ?? null,
        section: q.section,
        setCode: q.setCode,
        setName: setRef({ code: q.setCode, title: q.setTitle }),
        grade: q.grade,
        tagLabel: tagLabel(tagOf(q)),
        context: q.gTitle
          ? {
              title: q.gTitle,
              instructions: q.gInstr ?? "",
              passage: q.gPassage,
              listening: q.gPart === "LISTENING" ? { audioUrl: q.gAudio, hasTts: !q.gAudio && q.gHasTranscript } : null,
            }
          : null,
      },
    ]),
  );
}

/** Nhóm kiến thức "cần củng cố" của học sinh (dùng để ưu tiên trong phiên ôn). */
async function weakGroups(db: DB, userId: string): Promise<Set<KnowledgeGroup>> {
  const a = await weaknessAnalysis(db, userId);
  return new Set(a.groups.filter((g) => g.level === "NEEDS_WORK").map((g) => g.group));
}

/** Bắt đầu phiên ôn: chọn câu theo thứ tự ưu tiên (lib/smart-review.ts buildQueue), trả câu hỏi không kèm đáp án. */
export async function startSession(db: DB, userId: string, size: number | "all", filters: ReviewFilters, now = new Date(), only?: string, uncounted = false) {
  const [rows, weak, counted] = await Promise.all([
    loadItems(db, userId),
    weakGroups(db, userId),
    // uncounted: mở từ chặng 2 trang Hành trình – chỉ lấy câu ôn đúng thì được tính thêm
    uncounted ? db.selectDistinct({ id: reviewEvents.questionId }).from(reviewEvents).where(countedReview(userId)).then((x) => new Set(x.map((e) => e.id))) : null,
  ]);
  const candidates = rows
    .map((r) => ({ r, tag: tagOf(r) }))
    // only: "Tự làm lại" một câu cụ thể từ Kho câu sai (vẫn phải là câu cần ôn)
    .filter((x) => (only ? x.r.questionId === only : matches(x.r, x.tag, filters)))
    .filter((x) => !counted || (!counted.has(x.r.questionId) && !(x.r.assistedUntil && x.r.assistedUntil.getTime() > now.getTime())))
    .map(({ r, tag }) => ({ questionId: r.questionId, stage: r.stage, nextReviewAt: r.nextReviewAt, masteredAt: r.masteredAt, wrongCount: r.wrongCount, lapseCount: r.lapseCount, topicWeak: weak.has(tag.group) }));
  const queue = buildQueue(candidates, now, size === "all" ? "all" : size);
  const payloads = await loadPayloads(db, queue.map((q) => q.questionId));
  const assistedIds = new Set(rows.filter((r) => r.assistedUntil && r.assistedUntil.getTime() > now.getTime()).map((r) => r.questionId));
  return {
    questions: queue.flatMap((q) => {
      const p = payloads.get(q.questionId);
      return p ? [{ ...p, stage: q.stage, assisted: assistedIds.has(q.questionId) }] : [];
    }),
    serverTime: now.toISOString(),
  };
}

/** Bộ đề có thể dùng cho LUYỆN THÊM (câu tương tự): chỉ bộ đề đã xuất bản. */
const PRACTICE_SET_STATUS = "PUBLISHED";

export type AnswerFeedback = {
  questionId: string;
  correct: boolean;
  given: string | number | null;
  type: "MCQ" | "TEXT";
  options: string[] | null;
  answer: QuestionAnswer;
  explanationVi: string;
  explanationDetail: ExplanationDetail | null;
  mode: "REVIEW" | "PRACTICE";
  stageBefore: number | null;
  stageAfter: number | null;
  advanced: boolean;
  early: boolean;
  /** Lượt có hỗ trợ (vừa xem đáp án/lời giải) – không tăng mốc. */
  assisted: boolean;
  mastered: boolean;
  reactivated: boolean;
  nextReviewAt: string | null;
  duplicate: boolean;
};

type AnswerInput = { questionId: string; given: string | number | null; requestId: string; mode: "REVIEW" | "PRACTICE"; sourceQuestionId?: string | null };

async function loadGradable(db: DB, questionId: string) {
  const [q] = await db
    .select({
      id: examQuestions.id,
      type: examQuestions.type,
      points: examQuestions.points,
      answer: examQuestions.answer,
      options: examQuestions.options,
      explanationVi: examQuestions.explanationVi,
      explanationDetail: examQuestions.explanationDetail,
      examSetId: examQuestions.examSetId,
      setStatus: examSets.status,
      groupPart: examQuestionGroups.part,
    })
    .from(examQuestions)
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .leftJoin(examQuestionGroups, eq(examQuestionGroups.id, examQuestions.groupId))
    .where(eq(examQuestions.id, questionId))
    .limit(1);
  return q;
}

function feedbackFrom(q: NonNullable<Awaited<ReturnType<typeof loadGradable>>>, ev: typeof reviewEvents.$inferSelect, extra: { mastered: boolean; reactivated: boolean; duplicate: boolean }): AnswerFeedback {
  const given = ev.given === null ? null : q.type === "MCQ" ? Number(ev.given) : ev.given;
  return {
    questionId: q.id,
    correct: ev.correct,
    given,
    type: q.type as "MCQ" | "TEXT",
    options: q.options ?? null,
    answer: q.answer,
    explanationVi: q.explanationVi,
    explanationDetail: q.explanationDetail ?? null,
    mode: ev.mode as "REVIEW" | "PRACTICE",
    stageBefore: ev.stageBefore,
    stageAfter: ev.stageAfter,
    advanced: ev.advanced,
    early: ev.early,
    assisted: ev.assisted,
    mastered: extra.mastered,
    reactivated: extra.reactivated,
    nextReviewAt: ev.nextReviewAt ? ev.nextReviewAt.toISOString() : null,
    duplicate: extra.duplicate,
  };
}

async function hasOpenAttempt(db: DB, userId: string, examSetId: string) {
  const [a] = await db
    .select({ id: examAttempts.id })
    .from(examAttempts)
    .where(and(eq(examAttempts.userId, userId), eq(examAttempts.examSetId, examSetId), eq(examAttempts.status, "IN_PROGRESS")))
    .limit(1);
  return !!a;
}

/**
 * Chấm một câu trong phiên ôn / luyện thêm và cập nhật lịch – trong MỘT transaction:
 *  khóa dòng mistake_entries (FOR UPDATE) → kiểm tra requestId đã ghi chưa (gửi lặp / hai tab) → chấm bằng lib/grading
 *  → cập nhật lịch → ghi review_events. Đáp án, lời giải chỉ trả về sau khi chấm.
 */
export async function submitAnswer(db: DB, userId: string, input: AnswerInput, now = new Date()): Promise<AnswerFeedback> {
  if (!UUID.test(input.questionId) || !UUID.test(input.requestId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  const q = await loadGradable(db, input.questionId);
  if (!q) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  if (q.type === "ESSAY") throw new ApiError(400, "NOT_AUTO_GRADED", "Câu tự luận do giáo viên chấm, không ôn tự động.");
  // Bộ đề không còn được phép dùng (giáo viên chuyển về bản nháp hoặc lưu trữ, kể cả giữa phiên ôn) → không chấm, không đổi lịch
  if (input.mode === "REVIEW" && !(REVIEWABLE_SET_STATUSES as readonly string[]).includes(q.setStatus)) throw new ApiError(409, "QUESTION_UNAVAILABLE", "Câu hỏi này thuộc bộ đề tạm ngừng sử dụng.");
  if (await hasOpenAttempt(db, userId, q.examSetId)) throw new ApiError(409, "EXAM_IN_PROGRESS", "Em đang làm dở bộ đề chứa câu này. Nộp bài xong rồi ôn tiếp nhé.");
  const given = input.given === null || input.given === "" ? null : input.given;
  if (given === null) throw new ApiError(422, "EMPTY_ANSWER", "Em chưa chọn hoặc nhập câu trả lời.");
  if (q.type === "MCQ" && (!Number.isInteger(Number(given)) || Number(given) < 0 || Number(given) >= (q.options?.length ?? 0))) throw new ApiError(422, "BAD_ANSWER", "Phương án không hợp lệ.");
  if (q.type === "TEXT" && String(given).length > 500) throw new ApiError(422, "BAD_ANSWER", "Câu trả lời quá dài.");
  const correct = isCorrect({ id: q.id, type: q.type, points: q.points, answer: q.answer }, given);
  const givenText = String(given);

  if (input.mode === "REVIEW") {
    return db.transaction(async (tx) => {
      const [row] = await tx
        .select()
        .from(mistakeEntries)
        .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, q.id)))
        .for("update")
        .limit(1);
      if (!row) throw new ApiError(404, "NOT_IN_REVIEW", "Câu này không có trong kho ôn tập của em.");
      // Câu cũ đã khắc phục, chưa đưa vào lịch ôn → không thuộc Smart Review
      if (row.reviewEnrolledAt === null && row.resolved) throw new ApiError(404, "NOT_IN_REVIEW", "Câu này không có trong lịch ôn của em.");
      const [dup] = await tx.select().from(reviewEvents).where(and(eq(reviewEvents.userId, userId), eq(reviewEvents.requestId, input.requestId))).limit(1);
      if (dup) {
        // Mã yêu cầu đã dùng cho câu/chế độ khác → từ chối, KHÔNG trả đáp án (chống dò đáp án bằng mã cũ)
        if (dup.questionId !== q.id || dup.mode !== "REVIEW") throw requestReused();
        return feedbackFrom(q, dup, { mastered: row.masteredAt !== null, reactivated: false, duplicate: true });
      }
      // Lần sai bản cũ ghi mà lịch chưa biết (rollback) → coi như vừa sai: mốc 0
      const stale = row.wrongCount !== row.syncedWrongCount;
      const prev = stateOf(
        stale
          ? { stage: 0, nextReviewAt: row.updatedAt, masteredAt: null, correctStreak: 0, reviewCount: row.reviewCount, lapseCount: row.lapseCount, bestStage: row.bestStage }
          : { stage: row.reviewStage, nextReviewAt: row.nextReviewAt, masteredAt: row.masteredAt, correctStreak: row.correctStreak, reviewCount: row.reviewCount, lapseCount: row.lapseCount, bestStage: row.bestStage },
      );
      const assisted = row.assistedUntil !== null && row.assistedUntil.getTime() > now.getTime();
      const out = applyReview(prev, correct, now, { assisted });
      await tx
        .update(mistakeEntries)
        .set({
          reviewStage: out.state.stage,
          nextReviewAt: out.state.nextReviewAt,
          masteredAt: out.state.masteredAt,
          correctStreak: out.state.correctStreak,
          reviewCount: out.state.reviewCount,
          lapseCount: out.state.lapseCount,
          bestStage: out.state.bestStage,
          lastReviewedAt: now,
          syncedWrongCount: row.wrongCount,
          // Trả lời sai → phản hồi hiện đáp án, lời giải → các lượt trong 12 giờ tới là "có hỗ trợ" (không tăng mốc)
          ...(correct ? {} : { assistedUntil: new Date(now.getTime() + ASSIST_WINDOW_MS) }),
        })
        .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, q.id)));
      const [ev] = await tx
        .insert(reviewEvents)
        .values({ userId, questionId: q.id, requestId: input.requestId, mode: "REVIEW", given: givenText, correct, stageBefore: prev.stage, stageAfter: out.state.stage, advanced: out.advanced, early: out.early, assisted: out.assisted, nextReviewAt: out.state.nextReviewAt, createdAt: now })
        .onConflictDoNothing({ target: [reviewEvents.userId, reviewEvents.requestId] })
        .returning();
      // Cùng mã yêu cầu gửi đồng thời cho một câu khác (khóa dòng khác) → hủy cả giao dịch, không đổi lịch
      if (!ev) throw requestReused();
      // Hoạt động học thật (chuỗi ngày học, nhiệm vụ "Ôn câu sai" hôm nay) – chỉ ghi khi lượt ôn được tính
      await recordActivity(tx as unknown as DB, userId, "HSG", "review.answer", { resourceRef: q.id });
      if (correct && !out.assisted) await markCleared(tx as unknown as DB, userId);
      return feedbackFrom(q, ev, { mastered: out.state.masteredAt !== null, reactivated: out.reactivated, duplicate: false });
    });
  }

  // LUYỆN THÊM: câu nguồn phải nằm trong kho của học sinh; câu luyện phải đủ điều kiện (đã xuất bản, không phải bài nghe/tự luận)
  if (!input.sourceQuestionId || !UUID.test(input.sourceQuestionId)) throw new ApiError(422, "VALIDATION", "Thiếu câu gốc của lượt luyện thêm.");
  const [src] = await db.select({ q: mistakeEntries.questionId }).from(mistakeEntries).where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, input.sourceQuestionId))).limit(1);
  if (!src) throw new ApiError(404, "NOT_IN_REVIEW", "Câu gốc không có trong kho ôn tập của em.");
  if (q.setStatus !== PRACTICE_SET_STATUS || q.groupPart === "LISTENING" || q.id === input.sourceQuestionId) throw new ApiError(403, "NOT_PRACTICABLE", "Câu này chưa được phép luyện tự do.");
  // Câu luyện phải đúng là một "câu tương tự" của câu gốc (cùng điều kiện như findSimilar), không chấm câu bất kỳ
  if (!(await similarCandidates(db, userId, input.sourceQuestionId, q.id)).length) throw new ApiError(403, "NOT_PRACTICABLE", "Câu này không phải câu luyện thêm của câu gốc.");
  return db.transaction(async (tx) => {
    const [ev] = await tx
      .insert(reviewEvents)
      .values({ userId, questionId: q.id, requestId: input.requestId, mode: "PRACTICE", sourceQuestionId: input.sourceQuestionId, given: givenText, correct, createdAt: now })
      .onConflictDoNothing({ target: [reviewEvents.userId, reviewEvents.requestId] })
      .returning();
    if (!ev) {
      const [dup] = await tx.select().from(reviewEvents).where(and(eq(reviewEvents.userId, userId), eq(reviewEvents.requestId, input.requestId))).limit(1);
      if (!dup || dup.questionId !== q.id || dup.mode !== "PRACTICE") throw requestReused();
      return feedbackFrom(q, dup, { mastered: false, reactivated: false, duplicate: true });
    }
    // Làm sai câu luyện thêm → câu đó vào kho ôn tập (mốc 0). Điểm thi không bị ảnh hưởng.
    if (!correct) {
      await tx
        .insert(mistakeEntries)
        .values({ userId, questionId: q.id, lastGiven: givenText, ...newMistakeSchedule(now, { assisted: true }) })
        .onConflictDoUpdate({ target: [mistakeEntries.userId, mistakeEntries.questionId], set: { ...mistakeReactivation(now, { assisted: true }), lastGiven: givenText } });
    } else {
      // Phản hồi luyện thêm hiện đáp án, lời giải: nếu câu này cũng nằm trong lịch ôn của em thì 12 giờ tới là lượt có hỗ trợ
      await tx
        .update(mistakeEntries)
        .set({ assistedUntil: sql`greatest(coalesce(${mistakeEntries.assistedUntil}, ${new Date(now.getTime() + ASSIST_WINDOW_MS).toISOString()}::timestamptz), ${new Date(now.getTime() + ASSIST_WINDOW_MS).toISOString()}::timestamptz)` })
        .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, q.id)));
    }
    await recordActivity(tx as unknown as DB, userId, "HSG", "review.practice", { resourceRef: q.id });
    return feedbackFrom(q, ev, { mastered: false, reactivated: false, duplicate: false });
  });
}

/** Lời thoại bài nghe chưa có file audio (để trình duyệt đọc) – chỉ cho câu nằm trong kho ôn của chính học sinh. */
export async function reviewListenText(db: DB, userId: string, questionId: string) {
  if (!UUID.test(questionId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nghe.");
  const items = await loadItems(db, userId);
  if (!items.some((i) => i.questionId === questionId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nghe.");
  const [g] = await db
    .select({ audioUrl: examQuestionGroups.audioUrl, transcript: examQuestionGroups.transcript, part: examQuestionGroups.part })
    .from(examQuestions)
    .innerJoin(examQuestionGroups, eq(examQuestionGroups.id, examQuestions.groupId))
    .where(eq(examQuestions.id, questionId))
    .limit(1);
  if (!g || g.part !== "LISTENING") throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nghe.");
  return { audioUrl: g.audioUrl, ttsText: g.audioUrl ? null : g.transcript };
}

const requestReused = () => new ApiError(409, "REQUEST_ID_REUSED", "Lượt gửi không hợp lệ. Em bấm “Kiểm tra” lại nhé.");

/**
 * Ứng viên "câu tương tự" của câu gốc trong kho học sinh. Chỉ từ ngân hàng đề hiện có, KHÔNG sinh câu mới. Điều kiện bắt buộc:
 *  - câu gốc: trong kho của chính học sinh, không phải tự luận, bộ đề chưa lưu trữ, đã phân loại;
 *  - bộ đề ĐÃ XUẤT BẢN, cùng khối lớp, học sinh ĐÃ NỘP bài bộ đề đó (không lộ đáp án đề em chưa làm) và không đang làm dở;
 *  - không phải tự luận, không phải bài nghe, khác câu gốc;
 *  - cùng dạng câu (trắc nghiệm / điền) và cùng mức độ bộ đề;
 *  - cùng chủ điểm (nếu câu gốc rõ chủ điểm), hoặc cùng nhóm + cùng tên mục.
 * onlyId: kiểm tra một câu cụ thể (dùng khi chấm lượt luyện thêm).
 */
async function similarCandidates(db: DB, userId: string, sourceQuestionId: string, onlyId?: string) {
  const [src] = await db
    .select({ id: examQuestions.id, type: examQuestions.type, skill: examQuestions.skill, section: examQuestions.section, knowledgeGroup: examQuestions.knowledgeGroup, knowledgeTopic: examQuestions.knowledgeTopic, grade: examSets.grade, difficulty: examSets.difficulty, status: examSets.status })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, sourceQuestionId)))
    .limit(1);
  if (!src || src.type === "ESSAY" || src.status === "ARCHIVED") throw new ApiError(404, "NOT_IN_REVIEW", "Câu này không có trong kho ôn tập của em.");
  const srcTag = tagOf(src);
  if (srcTag.group === "OTHER") return Object.assign([] as { id: string; type: string; skill: string; section: string; knowledgeGroup: string | null; knowledgeTopic: string | null; inMyReview: boolean }[], { unclassified: true });
  const candidates = await db
    .select({
      id: examQuestions.id,
      type: examQuestions.type,
      skill: examQuestions.skill,
      section: examQuestions.section,
      knowledgeGroup: examQuestions.knowledgeGroup,
      knowledgeTopic: examQuestions.knowledgeTopic,
      inMyReview: sql<boolean>`exists (select 1 from ${mistakeEntries} m where m.question_id = ${examQuestions.id} and m.user_id = ${userId})`,
    })
    .from(examQuestions)
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .leftJoin(examQuestionGroups, eq(examQuestionGroups.id, examQuestions.groupId))
    .where(
      and(
        eq(examSets.status, PRACTICE_SET_STATUS),
        eq(examSets.grade, src.grade),
        src.difficulty === null ? sql`${examSets.difficulty} is null` : eq(examSets.difficulty, src.difficulty),
        eq(examQuestions.type, src.type),
        ne(examQuestions.id, src.id),
        onlyId ? eq(examQuestions.id, onlyId) : undefined,
        sql`(${examQuestionGroups.part} is null or ${examQuestionGroups.part} <> 'LISTENING')`,
        sql`exists (select 1 from ${examAttempts} a where a.exam_set_id = ${examSets.id} and a.user_id = ${userId} and a.status = 'SUBMITTED')`,
        sql`not exists (select 1 from ${examAttempts} a where a.exam_set_id = ${examSets.id} and a.user_id = ${userId} and a.status = 'IN_PROGRESS')`,
      ),
    )
    .orderBy(asc(examSets.code), asc(examQuestions.position));
  const srcSection = normalizeSection(src.section);
  return candidates.filter((c) => {
    const t = tagOf(c);
    return isSpecificTopic(srcTag.topic) ? t.topic === srcTag.topic : t.group === srcTag.group && normalizeSection(c.section) === srcSection;
  });
}

/** Câu tương tự (1–5 câu). Ưu tiên câu chưa có trong kho của học sinh. Không có thì báo rõ lý do. */
export async function findSimilar(db: DB, userId: string, sourceQuestionId: string, limit = 5) {
  if (!UUID.test(sourceQuestionId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  const found = await similarCandidates(db, userId, sourceQuestionId);
  if ("unclassified" in found) return { questions: [], reason: "UNCLASSIFIED" as const };
  const picked = [...found].sort((a, b) => Number(a.inMyReview) - Number(b.inMyReview)).slice(0, Math.min(Math.max(limit, 1), 5));
  const payloads = await loadPayloads(db, picked.map((p) => p.id));
  return { questions: picked.map((p) => ({ ...payloads.get(p.id)!, stage: null })), reason: picked.length ? null : ("NONE" as const) };
}

type AnswerRow = { questionId: string; skill: string; section: string; type: string; knowledgeGroup: string | null; knowledgeTopic: string | null; correct: boolean; at: Date };

export type WeaknessRow = {
  group: KnowledgeGroup;
  label: string;
  questionsDone: number; // số câu khác nhau đã làm
  questionsWrong: number; // số câu khác nhau từng làm sai
  answered: number; // số lượt trả lời hợp lệ
  correct: number;
  accuracy: number | null; // %
  reviewing: number; // số câu đang ôn (chưa ghi nhớ)
  mastered: number;
  level: MasteryLevel;
  trend: Trend;
};

/**
 * "Kiến thức em cần củng cố" – theo nhóm kiến thức. Lượt trả lời hợp lệ =
 * câu khách quan trong bài thi đã nộp (exam_attempts.results, không tính tự luận) + lượt Smart Review / luyện thêm (review_events).
 * Không tính tỷ lệ chỉ từ kho câu sai. Công thức và ngưỡng: lib/knowledge-tags.ts masteryLevel / trendOf.
 */
export async function weaknessAnalysis(db: DB, userId: string, now = new Date()) {
  const examRows = await db.execute(sql`
    select q.id as "questionId", q.skill, q.section, q.type, q.knowledge_group as "knowledgeGroup", q.knowledge_topic as "knowledgeTopic",
           (r->>'correct')::boolean as correct, a.submitted_at as at
    from ${examAttempts} a
    cross join lateral jsonb_array_elements(coalesce(a.results, '[]'::jsonb)) r
    join ${examQuestions} q on q.id = (r->>'questionId')::uuid
    where a.user_id = ${userId} and a.status = 'SUBMITTED' and q.type <> 'ESSAY' and coalesce((r->>'pending')::boolean, false) = false`);
  const revRows = await db
    .select({ questionId: reviewEvents.questionId, skill: examQuestions.skill, section: examQuestions.section, type: examQuestions.type, knowledgeGroup: examQuestions.knowledgeGroup, knowledgeTopic: examQuestions.knowledgeTopic, correct: reviewEvents.correct, at: reviewEvents.createdAt })
    .from(reviewEvents)
    .innerJoin(examQuestions, eq(examQuestions.id, reviewEvents.questionId))
    .where(eq(reviewEvents.userId, userId));
  const items = await loadItems(db, userId);
  const answers = [...(examRows.rows as AnswerRow[]).map((r) => ({ ...r, at: new Date(r.at) })), ...(revRows as AnswerRow[])];
  const cutoff = now.getTime() - 30 * 86_400_000;
  type Acc = { done: Set<string>; wrong: Set<string>; answered: number; correct: number; recent: { answered: number; correct: number }; earlier: { answered: number; correct: number }; reviewing: number; mastered: number; pending: number };
  const by = new Map<KnowledgeGroup, Acc>();
  const acc = (g: KnowledgeGroup) => {
    let a = by.get(g);
    if (!a) by.set(g, (a = { done: new Set(), wrong: new Set(), answered: 0, correct: 0, recent: { answered: 0, correct: 0 }, earlier: { answered: 0, correct: 0 }, reviewing: 0, mastered: 0, pending: 0 }));
    return a;
  };
  for (const r of answers) {
    const a = acc(tagOf(r).group);
    a.done.add(r.questionId);
    if (!r.correct) a.wrong.add(r.questionId);
    a.answered++;
    if (r.correct) a.correct++;
    const part = r.at.getTime() >= cutoff ? a.recent : a.earlier;
    part.answered++;
    if (r.correct) part.correct++;
  }
  for (const it of items) {
    const a = acc(tagOf(it).group);
    const b = bucketOf(it, now);
    if (b === "MASTERED") a.mastered++;
    else a.reviewing++;
    if (b === "NEW" || b === "DUE") a.pending++;
  }
  const groups: WeaknessRow[] = [...by.entries()].map(([group, a]) => ({
    group,
    label: tagLabel({ group, topic: `${group}.UNSPECIFIED` }),
    questionsDone: a.done.size,
    questionsWrong: a.wrong.size,
    answered: a.answered,
    correct: a.correct,
    accuracy: a.answered ? Math.round((a.correct / a.answered) * 100) : null,
    reviewing: a.reviewing,
    mastered: a.mastered,
    level: masteryLevel(a.answered, a.correct, a.pending),
    trend: trendOf(a.recent, a.earlier),
  }));
  const ORDER: MasteryLevel[] = ["NEEDS_WORK", "IMPROVING", "GOOD", "MASTERED", "INSUFFICIENT"];
  groups.sort((x, y) => ORDER.indexOf(x.level) - ORDER.indexOf(y.level) || (x.accuracy ?? 101) - (y.accuracy ?? 101) || x.label.localeCompare(y.label, "vi"));
  return { groups };
}

export type ClassAnalysisFilters = { days: 7 | 30 | 90 | null; group?: KnowledgeGroup; set?: string; grade?: number };

/**
 * v0.13 – "Phân tích lỗi sai" cho giáo viên: chỉ học sinh của lớp giáo viên phụ trách (kiểm tra ở nơi gọi bằng getTeacherClass).
 * Lượt trả lời = câu khách quan trong bài thi đã nộp (trong khoảng thời gian) + lượt Smart Review/luyện thêm.
 * Không xếp hạng học sinh; danh sách tiến độ sắp theo tên.
 */
export async function classMistakeAnalysis(db: DB, memberIds: string[], f: ClassAnalysisFilters, now = new Date()) {
  const empty = { topics: [], questions: [], students: [], suggestions: [], totals: { answered: 0, wrong: 0, students: memberIds.length } };
  if (!memberIds.length) return empty;
  const from = f.days ? new Date(now.getTime() - f.days * 86_400_000) : new Date(0);
  const ids = sql.join(memberIds.map((id) => sql`${id}::uuid`), sql`, `);
  const examRows = (
    await db.execute(sql`
      select a.user_id as "userId", q.id as "questionId", q.position, q.prompt, q.skill, q.section, q.type, q.knowledge_group as "knowledgeGroup", q.knowledge_topic as "knowledgeTopic",
             s.code as "setCode", s.grade, (r->>'correct')::boolean as correct
      from ${examAttempts} a
      join ${examSets} s on s.id = a.exam_set_id
      cross join lateral jsonb_array_elements(coalesce(a.results, '[]'::jsonb)) r
      join ${examQuestions} q on q.id = (r->>'questionId')::uuid
      where a.user_id in (${ids}) and a.status = 'SUBMITTED' and a.submitted_at >= ${from} and q.type <> 'ESSAY'
        and coalesce((r->>'pending')::boolean, false) = false`)
  ).rows as { userId: string; questionId: string; position: number; prompt: string; skill: string; section: string; type: string; knowledgeGroup: string | null; knowledgeTopic: string | null; setCode: string; grade: number; correct: boolean }[];
  const revRows = (
    await db.execute(sql`
      select e.user_id as "userId", q.id as "questionId", q.skill, q.section, q.type, q.knowledge_group as "knowledgeGroup", q.knowledge_topic as "knowledgeTopic", s.code as "setCode", s.grade, e.correct
      from ${reviewEvents} e join ${examQuestions} q on q.id = e.question_id join ${examSets} s on s.id = q.exam_set_id
      where e.user_id in (${ids}) and e.created_at >= ${from}`)
  ).rows as { userId: string; questionId: string; skill: string; section: string; type: string; knowledgeGroup: string | null; knowledgeTopic: string | null; setCode: string; grade: number; correct: boolean }[];
  const keep = (r: { setCode: string; grade: number }, tag: KnowledgeTag) => (!f.set || r.setCode === f.set) && (!f.grade || r.grade === f.grade) && (!f.group || tag.group === f.group);

  type T = { key: string; label: string; group: KnowledgeGroup; answered: number; wrong: number; perStudent: Map<string, { a: number; c: number }> };
  const topics = new Map<string, T>();
  const add = (r: { userId: string; correct: boolean }, tag: KnowledgeTag) => {
    const key = f.group ? tag.topic : tag.group;
    let t = topics.get(key);
    if (!t) topics.set(key, (t = { key, label: f.group ? tagLabel(tag) : tagLabel({ group: tag.group, topic: `${tag.group}.UNSPECIFIED` }), group: tag.group, answered: 0, wrong: 0, perStudent: new Map() }));
    t.answered++;
    if (!r.correct) t.wrong++;
    const p = t.perStudent.get(r.userId) ?? { a: 0, c: 0 };
    p.a++;
    if (r.correct) p.c++;
    t.perStudent.set(r.userId, p);
  };
  type QAgg = { questionId: string; setCode: string; position: number; prompt: string; tag: string; answered: number; wrong: number };
  const qs = new Map<string, QAgg>();
  let answered = 0;
  let wrong = 0;
  for (const r of examRows) {
    const tag = tagOf(r);
    if (!keep(r, tag)) continue;
    add(r, tag);
    answered++;
    if (!r.correct) wrong++;
    const q = qs.get(r.questionId) ?? { questionId: r.questionId, setCode: r.setCode, position: r.position, prompt: r.prompt.length > 120 ? `${r.prompt.slice(0, 117)}…` : r.prompt, tag: tagLabel(tag), answered: 0, wrong: 0 };
    q.answered++;
    if (!r.correct) q.wrong++;
    qs.set(r.questionId, q);
  }
  for (const r of revRows) {
    const tag = tagOf(r);
    if (!keep(r, tag)) continue;
    add(r, tag);
    answered++;
    if (!r.correct) wrong++;
  }
  const topicRows = [...topics.values()]
    .map((t) => ({
      key: t.key,
      label: t.label,
      group: t.group,
      answered: t.answered,
      wrong: t.wrong,
      wrongRate: Math.round((t.wrong / t.answered) * 100),
      studentsNeedWork: [...t.perStudent.values()].filter((p) => masteryLevel(p.a, p.c, 0) === "NEEDS_WORK").length,
      studentsInsufficient: [...t.perStudent.values()].filter((p) => masteryLevel(p.a, p.c, 0) === "INSUFFICIENT").length,
    }))
    .sort((a, b) => b.wrongRate - a.wrongRate || b.answered - a.answered);
  const questions = [...qs.values()]
    .filter((q) => q.answered >= 3)
    .map((q) => ({ ...q, wrongRate: Math.round((q.wrong / q.answered) * 100) }))
    .filter((q) => q.wrongRate >= 50)
    .sort((a, b) => b.wrongRate - a.wrongRate || b.answered - a.answered)
    .slice(0, 10);

  // Tiến độ Smart Review từng học sinh (toàn bộ, không phụ thuộc khoảng thời gian)
  const todayStart = vnStartOfDayPlus(now, 0);
  await reconcileSchedules(db, memberIds);
  // Cùng quy tắc "đủ điều kiện ôn" với thẻ Hôm nay của học sinh (eligibleSql)
  const elig = eligibleSql({ userId: sql`u.id`, type: sql`q.type`, setStatus: sql`s.status`, setId: sql`s.id`, enrolledAt: sql`m.review_enrolled_at`, resolved: sql`m.resolved` });
  const progress = (
    await db.execute(sql`
      select u.id as "userId", u.full_name as "fullName",
        count(m.question_id) filter (where ${elig})::int as total,
        count(m.question_id) filter (where ${elig} and m.mastered_at is null and (m.review_stage = 0 or m.next_review_at is null or m.next_review_at <= ${now}))::int as "toReview",
        count(m.question_id) filter (where ${elig} and m.mastered_at is null and m.review_stage > 0 and m.next_review_at < ${todayStart})::int as overdue,
        count(m.question_id) filter (where ${elig} and m.mastered_at is not null)::int as mastered,
        (select count(*)::int from ${reviewEvents} e where e.user_id = u.id and e.created_at >= ${new Date(now.getTime() - 7 * 86_400_000)}) as "reviews7d"
      from ${users} u
      left join ${mistakeEntries} m on m.user_id = u.id
      left join ${examQuestions} q on q.id = m.question_id
      left join ${examSets} s on s.id = q.exam_set_id
      where u.id in (${ids})
      group by u.id, u.full_name
      order by u.full_name`)
  ).rows as { userId: string; fullName: string; total: number; toReview: number; overdue: number; mastered: number; reviews7d: number }[];
  const students = progress.map((p) => ({ ...p, done: p.total > 0 && p.toReview === 0 }));
  const suggestions = topicRows.filter((t) => t.answered >= 10 && t.wrongRate >= 40).slice(0, 3);
  return { topics: topicRows, questions, students, suggestions, totals: { answered, wrong, students: memberIds.length } };
}

/* ---------- Kho câu sai (trang cũ /student/hsg/mistakes) – thu gọn đáp án câu đang cần ôn ---------- */

export type MistakeBankStatus = "NEEDS_REVIEW" | "PAUSED" | "SCHEDULED" | "MASTERED" | "NOT_REVIEWABLE";

/**
 * Dữ liệu trang Kho câu sai. Giữ nguyên danh sách cũ (câu sai chưa khắc phục) và thứ tự cũ.
 * Câu ĐANG CẦN ÔN (mới sai / đến hạn) và câu thuộc đề em đang làm dở: KHÔNG gửi đáp án, lời giải xuống trình duyệt –
 * học sinh chọn "Tự làm lại" hoặc "Xem đáp án và lời giải" (revealSolution, ghi nhận ở máy chủ).
 * Câu khác (đang củng cố chưa đến hạn, đã ghi nhớ, tự luận, đề không còn dùng): hiện đáp án như trước.
 * history: câu cũ đã khắc phục trước khi có Smart Review – chỉ còn lịch sử, có thể chủ động đưa vào lịch ôn.
 */
export async function mistakeBank(db: DB, userId: string, now = new Date()) {
  await reconcileSchedules(db, [userId]);
  const rows = await db
    .select({
      questionId: examQuestions.id,
      prompt: examQuestions.prompt,
      type: examQuestions.type,
      options: examQuestions.options,
      answer: examQuestions.answer,
      explanationVi: examQuestions.explanationVi,
      explanationDetail: examQuestions.explanationDetail,
      section: examQuestions.section,
      skill: examQuestions.skill,
      position: examQuestions.position,
      setCode: examSets.code,
      setTitle: examSets.title,
      grade: examSets.grade,
      wrongCount: mistakeEntries.wrongCount,
      lastGiven: mistakeEntries.lastGiven,
      updatedAt: mistakeEntries.updatedAt,
      resolved: mistakeEntries.resolved,
      enrolledAt: mistakeEntries.reviewEnrolledAt,
      stage: mistakeEntries.reviewStage,
      nextReviewAt: mistakeEntries.nextReviewAt,
      masteredAt: mistakeEntries.masteredAt,
      assistedUntil: mistakeEntries.assistedUntil,
      eligible: sql<boolean>`(${eligibleSql(ELIG)})`,
      paused: sql<boolean>`exists (select 1 from ${examAttempts} a where a.exam_set_id = ${examSets.id} and a.user_id = ${userId} and a.status = 'IN_PROGRESS')`,
    })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .innerJoin(examSets, eq(examSets.id, examQuestions.examSetId))
    .where(and(eq(mistakeEntries.userId, userId), sql`(${mistakeEntries.resolved} = false or ${mistakeEntries.reviewEnrolledAt} is null)`))
    .orderBy(sql`${mistakeEntries.wrongCount} desc`, sql`${mistakeEntries.updatedAt} desc`);
  const statusOf = (r: (typeof rows)[number]): MistakeBankStatus => {
    if (r.paused && r.type !== "ESSAY") return "PAUSED";
    if (!r.eligible) return "NOT_REVIEWABLE";
    const b = bucketOf(r, now);
    return b === "MASTERED" ? "MASTERED" : b === "LEARNING" ? "SCHEDULED" : "NEEDS_REVIEW";
  };
  const open = rows
    .filter((r) => !r.resolved)
    .map((r) => {
      const status = statusOf(r);
      const hidden = status === "NEEDS_REVIEW" || status === "PAUSED";
      return {
        questionId: r.questionId,
        prompt: r.prompt,
        type: r.type,
        options: r.options,
        section: r.section,
        position: r.position,
        setCode: r.setCode,
        setName: setRefGrade({ code: r.setCode, title: r.setTitle, grade: r.grade }),
        wrongCount: r.wrongCount,
        lastGiven: r.lastGiven,
        stage: r.stage,
        nextReviewAt: r.nextReviewAt,
        status,
        assistedActive: r.assistedUntil !== null && r.assistedUntil.getTime() > now.getTime(),
        // Đáp án, lời giải chỉ gửi kèm khi KHÔNG cần ẩn
        solution: hidden ? null : { answer: r.answer, explanationVi: r.explanationVi, explanationDetail: r.explanationDetail ?? null },
      };
    });
  const history = rows
    .filter((r) => r.resolved && r.enrolledAt === null)
    .map((r) => ({ questionId: r.questionId, prompt: r.prompt, type: r.type, options: r.options, section: r.section, position: r.position, setCode: r.setCode, setName: setRefGrade({ code: r.setCode, title: r.setTitle, grade: r.grade }), wrongCount: r.wrongCount, canEnroll: r.type !== "ESSAY" }));
  return { open, history };
}

async function ownMistake(db: DB, userId: string, questionId: string) {
  if (!UUID.test(questionId)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  const [r] = await db
    .select({ row: mistakeEntries, q: { id: examQuestions.id, type: examQuestions.type, options: examQuestions.options, answer: examQuestions.answer, explanationVi: examQuestions.explanationVi, explanationDetail: examQuestions.explanationDetail, examSetId: examQuestions.examSetId } })
    .from(mistakeEntries)
    .innerJoin(examQuestions, eq(examQuestions.id, mistakeEntries.questionId))
    .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, questionId)))
    .limit(1);
  if (!r) throw new ApiError(404, "NOT_IN_REVIEW", "Câu này không có trong kho câu sai của em.");
  return r;
}

/**
 * "Xem đáp án và lời giải" ở Kho câu sai: trả đáp án + lời giải và ghi nhận ở MÁY CHỦ rằng học sinh vừa được hỗ trợ –
 * trong 12 giờ (ASSIST_WINDOW_MS) các lượt đúng của câu này không tăng mốc. Hữu hạn: hết 12 giờ là tính bình thường.
 * Không cho xem khi em đang làm dở bộ đề chứa câu (tránh lộ đáp án giữa giờ thi).
 */
export async function revealSolution(db: DB, userId: string, questionId: string, now = new Date()) {
  const { q } = await ownMistake(db, userId, questionId);
  if (await hasOpenAttempt(db, userId, q.examSetId)) throw new ApiError(409, "EXAM_IN_PROGRESS", "Em đang làm dở bộ đề chứa câu này. Nộp bài xong mới xem được lời giải.");
  const assistedUntil = new Date(now.getTime() + ASSIST_WINDOW_MS);
  await db
    .update(mistakeEntries)
    .set({ assistedUntil: sql`greatest(coalesce(${mistakeEntries.assistedUntil}, ${assistedUntil.toISOString()}::timestamptz), ${assistedUntil.toISOString()}::timestamptz)` })
    .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, questionId)));
  return { questionId, type: q.type, options: q.options ?? null, answer: q.answer, explanationVi: q.explanationVi, explanationDetail: q.explanationDetail ?? null, assistedUntil: assistedUntil.toISOString() };
}

/** Chủ động đưa một câu cũ đã khắc phục vào lịch ôn (mốc 0, ôn được ngay). Không đổi lịch sử, không đổi điểm thi. */
export async function enrollForReview(db: DB, userId: string, questionId: string, now = new Date()) {
  const { row, q } = await ownMistake(db, userId, questionId);
  if (q.type === "ESSAY") throw new ApiError(400, "NOT_AUTO_GRADED", "Câu tự luận do giáo viên chấm, không ôn tự động.");
  if (row.reviewEnrolledAt !== null) throw new ApiError(409, "ALREADY_IN_REVIEW", "Câu này đã có trong lịch ôn.");
  await db
    .update(mistakeEntries)
    .set({ reviewEnrolledAt: now, reviewStage: 0, nextReviewAt: now, masteredAt: null, correctStreak: 0, syncedWrongCount: row.wrongCount })
    .where(and(eq(mistakeEntries.userId, userId), eq(mistakeEntries.questionId, questionId), sql`${mistakeEntries.reviewEnrolledAt} is null`));
  return { questionId, enrolledAt: now.toISOString() };
}
