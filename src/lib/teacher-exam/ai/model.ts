import { z } from "zod";
import { LETTERS } from "../model";

/**
 * AI hỗ trợ giáo viên soạn đề (Giai đoạn 4): việc AI làm được, dạng kết quả, giới hạn mỗi lượt.
 * Mọi kết quả AI là GỢI Ý nằm ở bảng riêng; chỉ vào đề khi giáo viên bấm dùng.
 */
export const AI_TASKS = ["ANSWER", "EXPLAIN", "CHECK", "FILL", "SIMILAR", "STRUCT"] as const;
export type AiTask = (typeof AI_TASKS)[number];
export const TASK_VI: Record<AiTask, string> = {
  ANSWER: "AI bổ sung đáp án",
  EXPLAIN: "AI tạo lời giải chi tiết",
  CHECK: "AI kiểm tra toàn bộ đề",
  FILL: "AI xử lý các câu còn thiếu",
  SIMILAR: "AI tạo câu hỏi mới",
  STRUCT: "AI nhận diện cấu trúc đề",
};
/** Loại gợi ý lưu lại. Một câu có tối đa một gợi ý mỗi loại; gợi ý mới thay gợi ý cũ. */
export const KINDS = ["SOLVE", "EXPLAIN", "OPEN", "NEW", "STRUCT"] as const;
export type Kind = (typeof KINDS)[number];
/** Số mục tối đa trong một lần gọi AI. Nhỏ vừa phải: lỗi một lượt không làm mất cả đề. */
export const PER_CALL: Record<Kind, number> = { SOLVE: 10, EXPLAIN: 6, OPEN: 2, NEW: 10, STRUCT: 1 };
/** Phần có bài đọc hoặc bài nghe phải viết lại trọn vẹn trong một lượt. */
export const MAX_NEW_WITH_PASSAGE = 15;

export const ISSUES = ["NONE", "AMBIGUOUS", "MANY_CORRECT", "NO_CORRECT", "BROKEN"] as const;
export type AiIssue = (typeof ISSUES)[number];
export const ISSUE_VI: Record<AiIssue, string> = {
  NONE: "",
  AMBIGUOUS: "Câu hỏi chưa rõ, có thể hiểu nhiều cách.",
  MANY_CORRECT: "Có thể có nhiều đáp án đúng.",
  NO_CORRECT: "Có thể không có phương án nào đúng.",
  BROKEN: "Câu hỏi có lỗi hoặc thiếu nội dung.",
};
export const DIFFICULTY = ["NB", "TH", "VD", "VDC"] as const;
export type Difficulty = (typeof DIFFICULTY)[number];
export const DIFFICULTY_VI: Record<Difficulty, string> = { NB: "Nhận biết", TH: "Thông hiểu", VD: "Vận dụng", VDC: "Vận dụng cao" };

const answer = { correct: z.array(z.number().int().min(0).max(LETTERS.length - 1)).max(LETTERS.length), accepted: z.array(z.string().max(1000)).max(8) };
export const solveSchema = z.object({ ...answer, confident: z.boolean(), issue: z.enum(ISSUES), issueNote: z.string().max(600), reason: z.string().max(1500), level: z.enum(DIFFICULTY), topic: z.string().max(80) });
export type Solve = z.infer<typeof solveSchema>;
export const explainSchema = z.object({ ...answer, /** false: AI cho rằng đáp án của giáo viên có thể sai */ agree: z.boolean(), confident: z.boolean(), issue: z.enum(ISSUES), issueNote: z.string().max(600), reason: z.string().max(1500), text: z.string().max(6000), translation: z.string().max(3000) });
export type Explain = z.infer<typeof explainSchema>;
export const openSchema = z.object({ guide: z.string().max(6000), sample: z.string().max(8000), rubric: z.string().max(4000) });
export type Open = z.infer<typeof openSchema>;
export const newQuestionSchema = z.object({ id: z.string(), prompt: z.string().max(6000), options: z.array(z.string().max(1000)).max(LETTERS.length), ...answer, explanation: z.string().max(6000), sample: z.string().max(8000), rubric: z.string().max(4000), /** điều cần thầy cô xem lại */ notes: z.array(z.string().max(400)).max(5) });
export const newSchema = z.object({
  groupId: z.string(),
  instructions: z.string().max(4000).nullable(),
  /** null: giữ nguyên bài đọc, lời bài nghe đang có */
  passage: z.string().max(30_000).nullable(),
  transcript: z.string().max(30_000).nullable(),
  questions: z.array(newQuestionSchema).max(MAX_NEW_WITH_PASSAGE),
  /** Chỗ giống đề gốc hoặc giống câu đã có, tìm bằng cách so chữ. */
  similar: z.array(z.string().max(400)).max(40),
});
export type NewPart = z.infer<typeof newSchema>;
export const structSchema = z.object({
  groups: z.array(
    z.object({
      continues: z.boolean(),
      part: z.enum(["LISTENING", "LANGUAGE", "READING", "WRITING", "SPEAKING"]),
      section: z.string().max(200),
      title: z.string().max(200),
      instructions: z.string().max(4000),
      passage: z.string().max(30_000),
      questions: z.array(z.object({ number: z.string().max(8), type: z.enum(["MCQ", "MULTI", "TEXT", "ESSAY", "SPEAKING"]), prompt: z.string().max(6000), options: z.array(z.string().max(1000)).max(LETTERS.length), ...answer, notes: z.array(z.string().max(400)).max(5) })),
    }),
  ),
});
export type Struct = z.infer<typeof structSchema>;

export type Payload = { SOLVE: Solve; EXPLAIN: Explain; OPEN: Open; NEW: NewPart; STRUCT: Struct };
export const PAYLOADS = { SOLVE: solveSchema, EXPLAIN: explainSchema, OPEN: openSchema, NEW: newSchema, STRUCT: structSchema } as const;
export type SuggestionState = "PENDING" | "ACCEPTED" | "REJECTED";
export type Suggestion = { [K in Kind]: { id: string; target: string; kind: K; hash: string; state: SuggestionState; payload: Payload[K] } }[Kind];

export const optionsSchema = z
  .object({
    /** So với đề gốc: dễ hơn, giữ nguyên, khó hơn. */
    level: z.enum(["EASIER", "SAME", "HARDER"]).default("SAME"),
    topic: z.string().trim().max(200, "Chủ đề tối đa 200 ký tự").default(""),
  })
  .strict();
export type AiOptions = z.infer<typeof optionsSchema>;
/** Làm cho cả đề, một phần hay một câu. */
export const scopeSchema = z.union([z.object({ groupId: z.string().max(40) }).strict(), z.object({ questionId: z.string().max(40) }).strict()]).nullable();
export type Scope = z.infer<typeof scopeSchema>;

/** Câu chép từ đề tham khảo mà chưa được thay: không cho giao cho học sinh. */
export const SOURCE_NOTE = "Câu này còn nguyên văn đề tham khảo. Hãy nhờ AI tạo câu mới hoặc tự thay trước khi giao cho học sinh.";

export const hasText = (s: string) => s.trim().length > 0;
/** Câu đã thay nhưng bài đọc, lời bài nghe dùng chung vẫn là của đề tham khảo. */
export const SOURCE_PASSAGE_NOTE = "Bài đọc hoặc lời bài nghe của câu này còn nguyên văn đề tham khảo. Hãy nhờ AI soạn lại cả phần, hoặc tự thay trước khi giao cho học sinh.";
export const isCopied = (q: { notes: readonly string[] }) => q.notes.includes(SOURCE_NOTE) || q.notes.includes(SOURCE_PASSAGE_NOTE);

/** Băm nội dung để biết câu đã đổi sau khi AI trả lời (không dùng cho bảo mật). */
export function contentHash(v: unknown): string {
  const s = JSON.stringify(v);
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761);
    b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (b >>> 0).toString(16).padStart(8, "0") + (a >>> 0).toString(16).padStart(8, "0");
}
