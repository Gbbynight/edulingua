import { and, asc, eq, inArray, isNotNull } from "drizzle-orm";
import type { DB } from "../db/client";
import { examQuestionGroups, examQuestions, learningActivities, type QuestionAnswer } from "../db/schema";
import { ApiError } from "../http";
import { recordActivity } from "./activity.service";
import { listExamSetsForStudent } from "./exam.service";
import { markAssisted } from "./exam-practice.service";
import { gradeAttempt, type GivenAnswer } from "@/lib/grading";
import { buildClips, clipKey, LISTEN_REVIEW_DAYS, listeningTopic, listenRef, parseListenRef, type ClipRow, type ListeningClip } from "@/lib/listening";
import { compareSets, lessonKind, setRef } from "@/lib/skill-lessons";
import { vocabSchedule, type VocabSchedule, type WriteAttempt } from "@/lib/vocab-topics";
import timings9 from "../../../content/listening/timings.json";
import timings6 from "../../../content/listening/timings-6.json";
import timings7 from "../../../content/listening/timings-7.json";
import timings8 from "../../../content/listening/timings-8.json";

/**
 * Luyện nghe 6 bước (v0.20.0): dùng lại bài nghe của các Bộ đề học sinh đang làm được, không sao chép câu hỏi.
 * - Lời bài nghe, đáp án chỉ gửi sau khi học sinh nộp bước 1 (máy chủ chấm); chưa nộp lần nào thì trang không kèm lời.
 * - Đang làm dở lượt thi của bộ đề đó thì khóa, để không lộ đáp án giữa giờ thi.
 * - Không tính vào điểm đề thi hay Kho câu sai; kết quả ghi ở nhật ký học tập để tính lịch nghe lại.
 */
// Mỗi khối một tệp mốc câu (lớp 9: timings.json), để các khối làm song song không đụng nhau
const TIMINGS = { ...timings9, ...timings6, ...timings7, ...timings8 } as unknown as Record<string, ClipRow[]>;
const KIND = "listening.test";
export const LISTENING_GRADES = [...new Set(Object.keys(TIMINGS).map((k) => Number(/^HSG(\d+)-/.exec(k)?.[1])))].filter(Boolean).sort((a, b) => a - b);

async function loadAll(db: DB, userId: string, only?: string) {
  const sets = (await listExamSetsForStudent(db, userId)).filter((s) => s.takeable).sort(compareSets);
  if (!sets.length) return [];
  const rows = await db
    .select()
    .from(examQuestionGroups)
    .where(and(inArray(examQuestionGroups.examSetId, sets.map((s) => s.id)), eq(examQuestionGroups.part, "LISTENING"), isNotNull(examQuestionGroups.audioUrl)))
    .orderBy(asc(examQuestionGroups.position));
  const seen = new Set<string>();
  return sets.flatMap((set) =>
    rows.filter((g) => g.examSetId === set.id).flatMap((group) => {
      const id = clipKey(group.audioUrl);
      if (!id || seen.has(id) || (only && id !== only)) return [];
      const clips = buildClips(group.transcript, TIMINGS[id]);
      if (!clips) return [];
      seen.add(id);
      return [{ id, set, group, clips, attemptId: set.inProgressExpired ? null : set.inProgressId }];
    }),
  );
}

async function schedules(db: DB, userId: string): Promise<Record<string, VocabSchedule>> {
  const rows = await db
    .select({ ref: learningActivities.resourceRef, date: learningActivities.activityDate })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.module, "UTILITIES"), eq(learningActivities.kind, KIND)))
    .orderBy(asc(learningActivities.createdAt));
  const by: Record<string, WriteAttempt[]> = {};
  for (const r of rows) {
    const p = parseListenRef(r.ref);
    if (p) (by[p.id] ??= []).push({ date: r.date, correct: p.correct, total: p.total });
  }
  return Object.fromEntries(Object.entries(by).map(([id, a]) => [id, vocabSchedule(a, LISTEN_REVIEW_DAYS)!]));
}

/** Số bài nghe luyện được của mỗi khối, cho nút lọc ở trang HSG. Không tải lời bài nghe. */
export async function countListening(db: DB, userId: string): Promise<Map<number, number>> {
  const sets = (await listExamSetsForStudent(db, userId)).filter((s) => s.takeable);
  const count = new Map<number, number>();
  if (!sets.length) return count;
  const rows = await db
    .select({ setId: examQuestionGroups.examSetId, audioUrl: examQuestionGroups.audioUrl })
    .from(examQuestionGroups)
    .where(and(inArray(examQuestionGroups.examSetId, sets.map((s) => s.id)), eq(examQuestionGroups.part, "LISTENING"), isNotNull(examQuestionGroups.audioUrl)));
  const grade = new Map(sets.map((s) => [s.id, s.grade]));
  const seen = new Set<string>();
  for (const r of rows) {
    const id = clipKey(r.audioUrl);
    if (!id || seen.has(id) || !Object.hasOwn(TIMINGS, id)) continue;
    seen.add(id);
    const g = grade.get(r.setId)!;
    count.set(g, (count.get(g) ?? 0) + 1);
  }
  return count;
}

type Loaded = Awaited<ReturnType<typeof loadAll>>[number];
const head = ({ id, set, group, attemptId }: Loaded) => ({ id, setId: set.id, setCode: set.code, setName: setRef(set), grade: set.grade, kind: lessonKind(group.title), topic: listeningTopic(group.instructions), locked: attemptId !== null, /** Lượt thi đang dở làm bài này bị khóa. */ attemptId, inReview: set.status === "IN_REVIEW" });
export type ListeningHead = ReturnType<typeof head> & { schedule: VocabSchedule | null };

export async function listListening(db: DB, userId: string): Promise<ListeningHead[]> {
  const [all, s] = await Promise.all([loadAll(db, userId), schedules(db, userId)]);
  return all.map((l) => ({ ...head(l), schedule: s[l.id] ?? null }));
}

const loadQuestions = (db: DB, groupId: string) => db.select().from(examQuestions).where(eq(examQuestions.groupId, groupId)).orderBy(asc(examQuestions.position));

async function loadOne(db: DB, userId: string, id: string) {
  const [l] = await loadAll(db, userId, id);
  if (!l) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài nghe này.");
  if (l.attemptId) throw new ApiError(409, "EXAM_IN_PROGRESS", "Em đang làm dở bài thi của bộ đề này. Nộp bài xong rồi luyện nghe nhé.");
  return l;
}

export async function getListening(db: DB, userId: string, id: string) {
  const l = await loadOne(db, userId, id);
  const [questions, s] = await Promise.all([loadQuestions(db, l.group.id), schedules(db, userId)]);
  const schedule = s[id] ?? null;
  return {
    ...head(l),
    instructions: l.group.instructions,
    passage: l.group.passage,
    audioUrl: l.group.audioUrl!,
    questions: questions.filter((q) => q.type !== "ESSAY").map((q) => ({ id: q.id, type: q.type as "MCQ" | "TEXT", prompt: q.prompt, options: q.options })),
    schedule,
    clips: schedule ? l.clips : null,
  };
}
export type ListeningView = Awaited<ReturnType<typeof getListening>>;

export type ListeningResult = { questionId: string; correct: boolean; answer: QuestionAnswer; why: string | null; translationVi: string | null };
export type ListeningCheck = { correct: number; total: number; results: ListeningResult[]; clips: ListeningClip[]; schedule: VocabSchedule };

/** Chấm bước 1 hoặc lần nghe lại; ghi kết quả thật rồi trả đáp án, lời bài nghe và lịch nghe lại. */
export async function checkListening(db: DB, userId: string, id: string, answers: Record<string, GivenAnswer>, at?: Date): Promise<ListeningCheck> {
  const l = await loadOne(db, userId, id);
  const questions = (await loadQuestions(db, l.group.id)).filter((q) => q.type !== "ESSAY");
  const filled = (v: GivenAnswer) => (typeof v === "string" ? v.trim() !== "" : v !== null && v !== undefined);
  if (!questions.some((q) => filled(answers[q.id]))) throw new ApiError(422, "EMPTY", "Em chưa trả lời câu nào. Hãy nghe rồi trả lời ít nhất một câu.");
  const { results } = gradeAttempt(questions, answers);
  const correct = results.filter((r) => r.correct).length;
  await markAssisted(db, userId, questions.map((q) => q.id));
  await recordActivity(db, userId, "UTILITIES", KIND, { resourceRef: listenRef(id, correct, questions.length), at });
  return {
    correct,
    total: questions.length,
    results: questions.map((q, i) => ({ questionId: q.id, correct: results[i].correct, answer: q.answer, why: q.explanationDetail?.whyCorrect ?? q.explanationVi, translationVi: q.explanationDetail?.translationVi ?? null })),
    clips: l.clips,
    schedule: (await schedules(db, userId))[id],
  };
}
