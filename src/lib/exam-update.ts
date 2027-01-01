import { isDeepStrictEqual } from "node:util";
import type { ExplanationDetail, QuestionAnswer } from "@/server/db/schema";
import type { ImportExam } from "./exam-import";
import { normalizeText } from "./grading";
import { gradeSuffix } from "@/lib/exam-grade";

/** Phần của bộ đề đang có trong CSDL cần để so với file. Câu hỏi và bài xếp theo thứ tự trong đề. */
export type CurrentExam = {
  title: string;
  sourceNote: string | null;
  grade: number;
  difficulty: string;
  durationMinutes: number;
  groups: { id: string; part: string; title: string; instructions: string; passage: string | null; transcript: string | null; audioUrl: string | null; maxPlays: number }[];
  questions: { id: string; groupId: string | null; section: string; skill: string; curriculumRef: string | null; rubric: string | null; type: string; prompt: string; options: string[] | null; answer: QuestionAnswer; points: number; explanationVi: string; explanationDetail: ExplanationDetail | null }[];
};

export type ExamUpdatePlan = {
  /** Lý do không cập nhật được (rỗng = cập nhật được). */
  errors: string[];
  set: { title: string; sourceNote: string } | null;
  groups: { id: string; title: string; instructions: string; audioUrl: string | null }[];
  questions: { id: string; answer: QuestionAnswer; explanationVi: string; explanationDetail: ExplanationDetail }[];
  /** Bài nghe thêm vào bộ đề chưa có phần Nghe (v0.13.9): vị trí của bài trong file, đếm từ 0. */
  added: number[];
  /** Thời gian làm bài mới – chỉ đổi được khi thêm phần Nghe. */
  durationMinutes: number | null;
  /** File chỉ thêm phần Nghe: lời giải, tên đề, hướng dẫn của các bài cũ y nguyên, tên bài chỉ khác số thứ tự ("Bài 3."). */
  listeningOnly: boolean;
};

const withoutNumber = (title: string) => title.replace(/^Bài \d+\.\s*/, "");
const plain = <T,>(v: T): T => JSON.parse(JSON.stringify(v ?? null));
const same = (a: unknown, b: unknown) => isDeepStrictEqual(plain(a), plain(b));
const letter = (i?: number) => (i === undefined ? "?" : String.fromCharCode(65 + i));

/**
 * So file với bộ đề đang có để cập nhật LỜI GIẢI tại chỗ (v0.13.5): giải thích, bản dịch, câu đọc mẫu, tên bài, hướng dẫn,
 * tên và ghi chú bộ đề, thêm cách trả lời đúng. Mã câu hỏi giữ nguyên nên kết quả, Kho câu sai và lịch sử ôn tập còn nguyên.
 * Bộ đề CHƯA có phần Nghe thì file được thêm bài nghe (v0.13.9): các bài khác vẫn phải khớp như trên.
 * Mọi thứ làm thay đổi ý nghĩa của kết quả đã có (câu hỏi, phương án, đáp án, điểm, bài đọc, bớt cách trả lời đúng) → báo lỗi, không cập nhật.
 */
export function planExamUpdate(cur: CurrentExam, file: ImportExam): ExamUpdatePlan {
  const added = cur.groups.some((g) => g.part === "LISTENING") ? [] : file.groups.flatMap((g, i) => (g.part === "LISTENING" ? [i] : []));
  const exam = added.length ? { ...file, durationMinutes: cur.durationMinutes, groups: file.groups.filter((_, i) => !added.includes(i)) } : file;
  const errors: string[] = [];
  const plan: ExamUpdatePlan = { errors, set: null, groups: [], questions: [], added, durationMinutes: file.durationMinutes !== exam.durationMinutes ? file.durationMinutes : null, listeningOnly: false };
  let sameGroups = true;
  const next = exam.groups.flatMap((g, gi) => g.questions.map((q, i) => ({ q, gi, first: i === 0 })));
  if (exam.grade !== cur.grade) errors.push(`Khác khối lớp: đang có ${gradeSuffix(cur.grade)}, file là ${gradeSuffix(exam.grade)}.`);
  if (exam.groups.length !== cur.groups.length) errors.push(`Khác số bài: đang có ${cur.groups.length}, file có ${exam.groups.length}.`);
  if (next.length !== cur.questions.length) errors.push(`Khác số câu: đang có ${cur.questions.length}, file có ${next.length}.`);
  if (errors.length > 0) return plan;
  if (exam.difficulty !== cur.difficulty) errors.push("Mức độ của bộ đề bị đổi.");
  if (exam.durationMinutes !== cur.durationMinutes) errors.push(`Thời gian làm bài bị đổi (${cur.durationMinutes} → ${exam.durationMinutes} phút).`);

  exam.groups.forEach((g, i) => {
    const c = cur.groups[i];
    if (g.part !== c.part) errors.push(`Bài ${i + 1}: khác phần thi.`);
    if ((g.passage ?? "") !== (c.passage ?? "").trim()) errors.push(`Bài ${i + 1}: bài đọc bị đổi.`);
    if ((g.transcript ?? "") !== (c.transcript ?? "").trim()) errors.push(`Bài ${i + 1}: lời bài nghe bị đổi.`);
    if ((g.maxPlays ?? 2) !== c.maxPlays) errors.push(`Bài ${i + 1}: số lượt nghe bị đổi.`);
    if (c.audioUrl && !g.audioUrl) errors.push(`Bài ${i + 1}: file thiếu file nghe mà bộ đề đang có.`);
    const audioUrl = g.audioUrl ?? null;
    if (withoutNumber(g.title) !== withoutNumber(c.title) || g.instructions !== c.instructions || audioUrl !== c.audioUrl) sameGroups = false;
    if (g.title !== c.title || g.instructions !== c.instructions || audioUrl !== c.audioUrl) plan.groups.push({ id: c.id, title: g.title, instructions: g.instructions, audioUrl });
  });

  next.forEach(({ q, gi, first }, i) => {
    const c = cur.questions[i];
    const at = `Câu ${i + 1}`;
    if (c.groupId !== cur.groups[gi].id) errors.push(`${at}: nằm ở bài khác.`);
    if (q.type !== c.type) return void errors.push(`${at}: khác dạng câu hỏi.`);
    if (q.prompt !== c.prompt.trim()) errors.push(`${at}: nội dung câu hỏi bị đổi.`);
    if (!same(q.options, c.options)) errors.push(`${at}: các phương án bị đổi.`);
    if (q.points !== c.points) errors.push(`${at}: điểm bị đổi.`);
    if (q.section !== c.section || q.skill !== c.skill || !same(q.curriculumRef, c.curriculumRef)) errors.push(`${at}: mục, kỹ năng hoặc Unit bị đổi.`);
    if (!same(q.rubric, c.rubric)) errors.push(`${at}: gợi ý chấm bị đổi.`);
    let answer = c.answer;
    if (q.type === "MCQ" && q.correctIndex !== c.answer.correctIndex) errors.push(`${at}: đáp án đúng bị đổi (${letter(c.answer.correctIndex)} → ${letter(q.correctIndex)}).`);
    if (q.type === "TEXT") {
      const kept = new Set(q.accepted!.map(normalizeText));
      const lost = (c.answer.accepted ?? []).filter((a) => !kept.has(normalizeText(a)));
      if (lost.length > 0) errors.push(`${at}: file bỏ cách trả lời đúng đang có: ${lost.slice(0, 3).join(" | ")}.`);
      answer = { ...c.answer, accepted: q.accepted };
    }
    const { summaryVi, passageVi } = exam.groups[gi];
    const old = c.explanationDetail;
    const missing = [
      old?.translationVi && !q.translationVi && "bản dịch",
      old?.speakEn && !q.speakEn && "câu đọc mẫu",
      old?.grammar?.length && !q.grammar?.length && "ghi chú ngữ pháp",
      old?.vocabulary?.length && !q.vocabulary?.length && "từ vựng",
    ].filter(Boolean);
    if (missing.length > 0) errors.push(`${at}: file thiếu ${missing.join(", ")} mà bộ đề đang có.`);
    if (first && ((old?.groupNotes?.summaryVi && !summaryVi) || (old?.groupNotes?.passageVi && !passageVi))) errors.push(`Bài ${gi + 1}: file thiếu giải thích toàn bài hoặc bản dịch bài đọc mà bộ đề đang có.`);
    const explanationDetail: ExplanationDetail = plain({
      whyCorrect: q.whyCorrect,
      wrongOptions: q.wrongOptions,
      grammar: q.grammar,
      vocabulary: q.vocabulary,
      translationVi: q.translationVi,
      speakEn: q.speakEn,
      ...(first && (summaryVi || passageVi) ? { groupNotes: { summaryVi, passageVi } } : {}),
    });
    if (q.explanationVi !== c.explanationVi || !same(answer, c.answer) || !same(explanationDetail, old)) plan.questions.push({ id: c.id, answer, explanationVi: q.explanationVi, explanationDetail });
  });
  if (exam.title !== cur.title || exam.sourceNote !== cur.sourceNote) plan.set = { title: exam.title, sourceNote: exam.sourceNote };
  plan.listeningOnly = added.length > 0 && sameGroups && plan.set === null && plan.questions.length === 0;
  return errors.length > 0 ? { errors, set: null, groups: [], questions: [], added: [], durationMinutes: null, listeningOnly: false } : plan;
}

export const hasChanges = (p: ExamUpdatePlan) => p.set !== null || p.groups.length > 0 || p.questions.length > 0 || p.added.length > 0;
