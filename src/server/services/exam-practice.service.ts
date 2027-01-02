import { and, asc, eq, gt, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { examAttempts, examQuestions, examSets, learningActivities, mistakeEntries, type ExplanationDetail, type QuestionAnswer } from "../db/schema";
import { ApiError } from "../http";
import { isCorrect, SUBMIT_GRACE_MS } from "@/lib/grading";
import { ASSIST_WINDOW_MS } from "@/lib/smart-review";
import { localDate } from "@/lib/learning";
import { recordActivity } from "./activity.service";
import { isPracticable, isTakeable, loadGroups } from "./exam.service";

export const PRACTICE_KIND = "practice.answer";

/** Ghi nhật ký học tập: em đã tự trả lời câu này (mỗi câu một lần mỗi ngày). Bấm xem đáp án mà không trả lời thì không ghi. */
async function recordPractice(db: DB, userId: string, questionId: string) {
  const [seen] = await db
    .select({ id: learningActivities.id })
    .from(learningActivities)
    .where(and(eq(learningActivities.userId, userId), eq(learningActivities.activityDate, localDate()), eq(learningActivities.kind, PRACTICE_KIND), eq(learningActivities.resourceRef, questionId)))
    .limit(1);
  if (!seen) await recordActivity(db, userId, "HSG", PRACTICE_KIND, { resourceRef: questionId });
}

/**
 * Luyện từng câu (v0.13.1): học sinh kiểm tra đáp án ngay sau mỗi câu, không giới hạn giờ.
 * - Chỉ mở với bộ đề đã phát hành/đang rà soát và có đủ bản dịch (isPracticable).
 * - Bài nghe chưa có trong màn hình này (nghe trong bài thi, có giới hạn lượt): không liệt kê, không trả đáp án.
 * - Trang tải về KHÔNG kèm đáp án; đáp án của câu nào chỉ gửi khi học sinh bấm kiểm tra câu đó.
 * - Đang làm dở lượt thi của chính bộ đề này thì không mở (tránh lộ đáp án giữa giờ thi). Lượt đã hết giờ không chặn,
 *   vì câu trả lời của lượt đó không sửa được nữa.
 * - Không tính điểm, không thêm vào lượt thi hay Kho câu sai. Câu đang có trong Kho câu sai thì lượt xem này được tính là
 *   "có hỗ trợ" như khi bấm "Xem đáp án và lời giải" (12 giờ không tăng mốc ghi nhớ).
 */
async function loadPracticeSet(db: DB, userId: string, code: string) {
  const [set] = await db.select().from(examSets).where(eq(examSets.code, code)).limit(1);
  if (!set) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bộ đề.");
  const questions = await db.select().from(examQuestions).where(eq(examQuestions.examSetId, set.id)).orderBy(asc(examQuestions.position));
  const groups = await loadGroups(db, set.id);
  if (!isTakeable(set.status, questions.length) || !isPracticable(questions)) throw new ApiError(404, "NOT_FOUND", "Bộ đề này chưa có chế độ luyện từng câu.");
  const [open] = await db
    .select({ id: examAttempts.id })
    .from(examAttempts)
    .where(and(eq(examAttempts.userId, userId), eq(examAttempts.examSetId, set.id), eq(examAttempts.status, "IN_PROGRESS"), gt(examAttempts.deadlineAt, new Date(Date.now() - SUBMIT_GRACE_MS))))
    .limit(1);
  if (open) throw new ApiError(409, "EXAM_IN_PROGRESS", "Em đang làm dở bài thi của bộ đề này. Nộp bài xong rồi luyện từng câu nhé.");
  const listening = new Set(groups.filter((g) => g.part === "LISTENING").map((g) => g.id));
  return { set, questions: questions.filter((q) => !q.groupId || !listening.has(q.groupId)), groups: groups.filter((g) => !listening.has(g.id)), hasListening: listening.size > 0 };
}

export async function getPracticeView(db: DB, userId: string, code: string) {
  const { set, questions, groups, hasListening } = await loadPracticeSet(db, userId, code);
  return {
    hasListening,
    set: { code: set.code, title: set.title, grade: set.grade },
    groups: groups
      .map((g) => ({
        id: g.id,
        position: g.position,
        title: g.title,
        instructions: g.instructions,
        passage: g.passage,
        questions: questions
          .filter((q) => q.groupId === g.id && q.type !== "ESSAY")
          .map((q) => ({ id: q.id, position: q.position, type: q.type as "MCQ" | "TEXT", prompt: q.prompt, options: q.options })),
      }))
      .filter((g) => g.questions.length > 0),
  };
}
export type PracticeView = Awaited<ReturnType<typeof getPracticeView>>;

export type PracticeFeedback = {
  questionId: string;
  correct: boolean;
  answer: QuestionAnswer;
  explanationVi: string;
  detail: Omit<ExplanationDetail, "groupNotes">;
};

/** Câu đang có trong Kho câu sai: vừa xem lời giải → 12 giờ tới là lượt có hỗ trợ. */
export async function markAssisted(db: DB, userId: string, questionIds: string[]) {
  const until = new Date(Date.now() + ASSIST_WINDOW_MS).toISOString();
  await db
    .update(mistakeEntries)
    .set({ assistedUntil: sql`greatest(coalesce(${mistakeEntries.assistedUntil}, ${until}::timestamptz), ${until}::timestamptz)` })
    .where(and(eq(mistakeEntries.userId, userId), inArray(mistakeEntries.questionId, questionIds)));
}

/** Kiểm tra 1 câu. `given = null` = học sinh chọn xem đáp án mà không trả lời. */
export async function checkPracticeAnswer(db: DB, userId: string, code: string, questionId: string, given: string | number | null): Promise<PracticeFeedback> {
  const { questions } = await loadPracticeSet(db, userId, code);
  const q = questions.find((x) => x.id === questionId && x.type !== "ESSAY");
  if (!q) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  await markAssisted(db, userId, [q.id]);
  if (given !== null && String(given).trim() !== "") await recordPractice(db, userId, q.id);
  const { groupNotes: _notes, ...detail } = q.explanationDetail!;
  void _notes;
  return { questionId: q.id, correct: isCorrect(q, given), answer: q.answer, explanationVi: q.explanationVi, detail };
}

/** Giải thích chi tiết toàn bài – giao diện chỉ gọi khi đã kiểm tra hết các câu của bài. */
export async function getPracticeSummary(db: DB, userId: string, code: string, groupId: string) {
  const { questions } = await loadPracticeSet(db, userId, code);
  const inGroup = questions.filter((q) => q.groupId === groupId);
  if (inGroup.length === 0) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài.");
  await markAssisted(db, userId, inGroup.map((q) => q.id));
  return inGroup.find((q) => q.explanationDetail?.groupNotes)?.explanationDetail?.groupNotes ?? null;
}
