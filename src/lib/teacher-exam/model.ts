import { z } from "zod";

/**
 * Đề do giáo viên soạn: cấu trúc nội dung lưu trong cột `content` của bảng `teacher_exams`.
 * Đoạn văn, bảng, hình, bài nghe nằm ở NHÓM câu hỏi (dùng chung), không chép vào từng câu.
 */
export const EXAM_KINDS = ["PRACTICE", "REGULAR", "MIDTERM", "FINAL", "HSG", "ENTRANCE", "TOPIC", "OTHER"] as const;
export type ExamKind = (typeof EXAM_KINDS)[number];
export const KIND_VI: Record<ExamKind, string> = {
  PRACTICE: "Bài tập luyện tập",
  REGULAR: "Đề kiểm tra thường xuyên",
  MIDTERM: "Đề giữa học kỳ",
  FINAL: "Đề cuối học kỳ",
  HSG: "Đề ôn thi học sinh giỏi",
  ENTRANCE: "Đề thi thử vào lớp 10",
  TOPIC: "Đề luyện tập theo chuyên đề",
  OTHER: "Khác",
};
export const LEVELS = ["BASIC", "MEDIUM", "ADVANCED", "HSG"] as const;
export type Level = (typeof LEVELS)[number];
export const LEVEL_VI: Record<Level, string> = { BASIC: "Cơ bản", MEDIUM: "Trung bình", ADVANCED: "Nâng cao", HSG: "HSG" };

export const PARTS = ["LISTENING", "LANGUAGE", "READING", "WRITING", "SPEAKING"] as const;
export type Part = (typeof PARTS)[number];
export const PART_VI: Record<Part, string> = { LISTENING: "Nghe", LANGUAGE: "Ngữ âm, từ vựng, ngữ pháp", READING: "Đọc", WRITING: "Viết", SPEAKING: "Nói" };

export const Q_TYPES = ["MCQ", "MULTI", "TEXT", "ESSAY", "SPEAKING"] as const;
export type QType = (typeof Q_TYPES)[number];
export const TYPE_VI: Record<QType, string> = {
  MCQ: "Chọn một đáp án",
  MULTI: "Chọn nhiều đáp án",
  TEXT: "Điền từ, viết câu trả lời ngắn",
  ESSAY: "Tự luận (đoạn văn, thư, bài luận)",
  SPEAKING: "Nói",
};
/** Mã hóa vai trò của file giáo viên tải lên. */
export const FILE_ROLES = ["EXAM", "ANSWER", "GUIDE", "AUDIO", "SCRIPT", "IMAGE"] as const;
export type FileRole = (typeof FILE_ROLES)[number];
export const ROLE_VI: Record<FileRole, string> = { EXAM: "Đề thi", ANSWER: "Đáp án", GUIDE: "Hướng dẫn chấm", AUDIO: "Bài nghe", SCRIPT: "Lời bài nghe", IMAGE: "Hình ảnh" };

export const LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L"];
export const MAX_QUESTIONS = 300;

const id = z.string().regex(/^[a-z0-9-]{1,40}$/i);
const fileId = z.string().uuid();
const src = z.tuple([z.number().int().min(0), z.number().int().min(0)]).optional();

export const questionSchema = z
  .object({
    id,
    /** Số câu in trong đề. Chữ, vì giáo viên có thể ghi "12a". */
    number: z.string().trim().max(8),
    type: z.enum(Q_TYPES),
    prompt: z.string().max(6000),
    options: z.array(z.string().max(1000)).max(LETTERS.length).default([]),
    /** Vị trí (từ 0) các phương án đúng. */
    correct: z.array(z.number().int().min(0).max(LETTERS.length - 1)).max(LETTERS.length).default([]),
    /** Các cách trả lời đúng của câu điền / viết lại. */
    accepted: z.array(z.string().max(1000)).max(40).default([]),
    explanation: z.string().max(6000).default(""),
    /** Dịch nghĩa câu hỏi (bật, tắt riêng khi trình chiếu). */
    translation: z.string().max(3000).default(""),
    points: z.number().min(0).max(100).nullable().default(null),
    imageIds: z.array(fileId).max(6).default([]),
    audioId: fileId.nullable().default(null),
    /** Bài viết / bài nói mẫu. */
    sample: z.string().max(8000).default(""),
    /** Tiêu chí chấm (tự luận, nói). */
    rubric: z.string().max(4000).default(""),
    minWords: z.number().int().min(0).max(2000).nullable().default(null),
    maxWords: z.number().int().min(0).max(2000).nullable().default(null),
    prepSeconds: z.number().int().min(0).max(1800).nullable().default(null),
    speakSeconds: z.number().int().min(0).max(1800).nullable().default(null),
    /** Điều hệ thống chưa chắc khi đọc file; mất đi khi giáo viên bấm "Đã kiểm tra". */
    notes: z.array(z.string().max(400)).max(10).default([]),
    /** Dòng tương ứng trong bản gốc, để đối chiếu hai bên. */
    src,
  })
  .strict();
export type Question = z.infer<typeof questionSchema>;

export const passageSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("text"), text: z.string().max(30_000) }).strict(),
  z.object({ kind: z.literal("table"), rows: z.array(z.array(z.string().max(4000)).max(20)).max(100) }).strict(),
  z.object({ kind: z.literal("image"), fileId }).strict(),
]);
export type Passage = z.infer<typeof passageSchema>;

export const groupSchema = z
  .object({
    id,
    part: z.enum(PARTS),
    /** Mục lớn, ví dụ "SECTION II: LEXICO – GRAMMAR". */
    section: z.string().max(200).default(""),
    title: z.string().max(200).default(""),
    instructions: z.string().max(4000).default(""),
    passage: z.array(passageSchema).max(60).default([]),
    audioId: fileId.nullable().default(null),
    /** Bài nghe có sẵn trên web (đề nhân bản từ kho EduLingua). */
    audioUrl: z.string().regex(/^\/audio\/[a-z0-9-]+\/[A-Za-z0-9-]+\.mp3$/).nullable().default(null),
    maxPlays: z.number().int().min(1).max(20).nullable().default(2),
    transcript: z.string().max(30_000).default(""),
    /** Khi nào học sinh được xem lời bài nghe. */
    transcriptWhen: z.enum(["NEVER", "AFTER_SUBMIT"]).default("AFTER_SUBMIT"),
    questions: z.array(questionSchema).max(MAX_QUESTIONS).default([]),
    src,
  })
  .strict();
export type Group = z.infer<typeof groupSchema>;

export const examContentSchema = z
  .object({
    groups: z.array(groupSchema).max(80),
    /** Lưu ý chung khi đọc file (hình không đọc được, thiếu số câu…). */
    notes: z.array(z.string().max(600)).max(40).default([]),
  })
  .strict()
  .superRefine((c, ctx) => {
    const n = c.groups.reduce((s, g) => s + g.questions.length, 0);
    if (n > MAX_QUESTIONS) ctx.addIssue({ code: "custom", message: `Một đề tối đa ${MAX_QUESTIONS} câu (đề này có ${n} câu). Hãy chia thành nhiều đề.` });
    const ids = c.groups.flatMap((g) => [g.id, ...g.questions.map((q) => q.id)]);
    if (new Set(ids).size !== ids.length) ctx.addIssue({ code: "custom", message: "Nội dung đề bị lặp mã câu. Hãy tải lại trang." });
  });
export type ExamContent = z.infer<typeof examContentSchema>;

export const examMetaSchema = z
  .object({
    title: z.string().trim().min(1, "Hãy nhập tên đề").max(160, "Tên đề tối đa 160 ký tự"),
    grade: z.number().int().min(6).max(9).nullable(),
    kind: z.enum(EXAM_KINDS),
    level: z.enum(LEVELS).nullable(),
    durationMinutes: z.number().int("Thời gian là số phút nguyên").min(1, "Thời gian ít nhất 1 phút").max(300, "Thời gian tối đa 300 phút").nullable(),
    scale: z.number().min(1, "Thang điểm từ 1 đến 200").max(200, "Thang điểm từ 1 đến 200"),
    schoolYear: z.string().trim().max(20).regex(/^(\d{4}\s*[-–]\s*\d{4})?$/, "Năm học ghi dạng 2026-2027").transform((s) => s.replace(/\s*[-–]\s*/, "-")),
  })
  .strict();
export type ExamMeta = z.infer<typeof examMetaSchema>;
export const UNTITLED = "Đề chưa đặt tên";
export const DEFAULT_META: ExamMeta = { title: "", grade: null, kind: "PRACTICE", level: null, durationMinutes: null, scale: 10, schoolYear: "" };

/** Bản gốc dạng rút gọn để hiện bên trái màn đối chiếu. */
export const originalSchema = z.array(
  z.object({
    name: z.string().max(255),
    role: z.enum(FILE_ROLES),
    /** File gom nhiều đề: tên các đề và đề đang đọc. */
    tests: z.array(z.string()).optional(),
    test: z.number().int().optional(),
    lines: z.array(z.union([z.object({ t: z.string(), /** hình nằm trong đoạn này */ imgs: z.array(z.string()).optional() }), z.object({ rows: z.array(z.array(z.string())) }), z.object({ img: z.string() })])),
  }),
);
export type OriginalDoc = z.infer<typeof originalSchema>[number];

let seq = 0;
/** Mã câu/nhóm mới, không trùng trong phiên làm việc. */
export function newId(prefix = "q"): string {
  seq = (seq + 1) % 1_000_000;
  return `${prefix}${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}${seq.toString(36)}`;
}

export function blankQuestion(type: QType, number = "", over: Partial<Question> = {}): Question {
  return questionSchema.parse({ id: newId("q"), number, type, prompt: "", options: type === "MCQ" || type === "MULTI" ? ["", "", "", ""] : [], ...over });
}
export function blankGroup(part: Part, over: Partial<Group> = {}): Group {
  return groupSchema.parse({ id: newId("g"), part, ...over });
}
export const allQuestions = (c: ExamContent) => c.groups.flatMap((g) => g.questions);
export const isChoice = (t: QType) => t === "MCQ" || t === "MULTI";
export const round = (n: number) => Math.round(n * 10_000) / 10_000;
export const totalPoints = (c: ExamContent) => round(allQuestions(c).reduce((s, q) => s + (q.points ?? 0), 0));
/** Điểm kiểu Việt Nam: 0,15. */
export const fmtPoints = (n: number) => String(round(n)).replace(".", ",");
