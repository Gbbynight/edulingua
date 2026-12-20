import { z } from "zod";

const password = z
  .string()
  .min(8, "Mật khẩu cần tối thiểu 8 ký tự")
  .max(128, "Mật khẩu quá dài")
  .refine((v) => /[A-Za-z]/.test(v) && /\d/.test(v), "Mật khẩu cần có cả chữ và số");

export const loginSchema = z.object({
  identifier: z.string().trim().min(3, "Nhập email hoặc tên đăng nhập").max(254),
  password: z.string().min(1, "Nhập mật khẩu").max(128),
});

export const registerStudentSchema = z.object({
  fullName: z.string().trim().min(2, "Nhập họ và tên").max(120),
  email: z.string().trim().toLowerCase().email("Email không hợp lệ").max(254),
  password,
  grade: z.coerce.number().int().min(6, "Chọn khối lớp 6–9").max(9, "Chọn khối lớp 6–9"),
  level: z.enum(["A1", "A2", "B1", "B2"]).nullable().optional(),
  guardianEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email("Email phụ huynh không hợp lệ")
    .max(254)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  consent: z.literal(true, { error: "Cần đồng ý với thông báo xử lý dữ liệu để tạo tài khoản" }),
  classCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{6,12}$/, "Mã lớp gồm 6–12 chữ/số")
    .optional()
    .or(z.literal("").transform(() => undefined)),
});

export const joinClassSchema = z.object({
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9]{6,12}$/, "Mã lớp gồm 6–12 chữ/số"),
});

export const createClassSchema = z.object({
  name: z.string().trim().min(2, "Nhập tên lớp").max(80),
  grade: z.coerce.number().int().min(6).max(9),
  type: z.enum(["REGULAR", "HSG_TEAM"]),
  schoolYear: z.string().regex(/^\d{4}-\d{4}$/, "Năm học dạng 2026-2027"),
});

export const createAssignmentSchema = z.object({
  title: z.string().trim().min(3, "Nhập tên bài tập").max(160),
  instructions: z.string().trim().max(2000).optional(),
  module: z.enum(["HSG", "SPEAKING", "STORIES", "DICTIONARY", "LESSONS"]),
  resourceRef: z.string().trim().max(80).optional(),
  dueAt: z.coerce.date().refine((d) => d.getTime() > Date.now(), "Hạn nộp phải ở tương lai"),
});

export const adminCreateUserSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  password,
  role: z.enum(["STUDENT", "TEACHER", "ADMIN"]),
  grade: z.coerce.number().int().min(6).max(9).optional(),
});

export const adminUpdateUserSchema = z
  .object({
    role: z.enum(["STUDENT", "TEACHER", "ADMIN"]).optional(),
    status: z.enum(["ACTIVE", "LOCKED"]).optional(),
  })
  .refine((v) => v.role !== undefined || v.status !== undefined, "Không có thay đổi");

export const dictionarySearchSchema = z.object({
  q: z.string().trim().min(1).max(80),
});

export const dictionaryBrowseSchema = z.object({
  q: z.string().trim().max(80).default(""),
  dir: z.enum(["en", "vi"]).default("en"),
  cefr: z.array(z.enum(["A1", "A2", "B1", "B2", "C1", "C2", "none"])).max(7).default([]),
  pos: z.enum(["n", "v", "adj", "adv", "other"]).optional(),
  page: z.coerce.number().int().min(1).max(500).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(20),
});
export type DictionaryBrowseInput = z.infer<typeof dictionaryBrowseSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".") || "_";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Câu trả lời bài thi: { questionId: chỉ số phương án | chuỗi điền từ | null (xóa) } */
export const answersSchema = z
  .record(z.string().max(40), z.union([z.string().max(4000), z.number().int().min(0).max(20), z.null()]))
  .refine((o) => Object.keys(o).length <= 300, "Quá nhiều câu trả lời");

export const essayGradeSchema = z.object({
  questionId: z.uuid(),
  score: z.number().min(0).max(100).refine((v) => Math.round(v * 4) === v * 4, "Điểm theo bước 0,25"),
  comment: z.string().trim().max(2000).optional(),
});

export const STORY_LEVELS = [1, 2, 3] as const;
export const storyUploadSchema = z.object({
  title: z.string().trim().min(2, "Nhập tên truyện.").max(160),
  titleVi: z.string().trim().min(2, "Nhập tên tiếng Việt.").max(160),
  readingLevel: z.coerce.number().int().min(1).max(3),
  cefrRange: z.string().trim().min(2, "Nhập trình độ CEFR, vd. A2–B1.").max(30),
  summaryVi: z.string().trim().min(10, "Tóm tắt ít nhất 10 ký tự.").max(600),
  body: z.string().trim().min(80, "Nội dung truyện quá ngắn.").max(20_000, "Truyện tối đa khoảng 3.000 từ."),
  source: z.string().trim().min(5, "Ghi rõ nguồn gốc truyện (tự biên soạn / phạm vi công cộng / được cấp phép…).").max(500),
  rightsConfirmed: z.literal(true, { message: "Cần xác nhận quyền sử dụng truyện và audio." }),
});
export type StoryUploadInput = z.infer<typeof storyUploadSchema>;

/** confirmRights: quản trị viên xác nhận nhà trường có quyền sử dụng nội dung (bắt buộc khi xuất bản truyện chưa được xác nhận). */
export const storyStatusSchema = z.object({ status: z.enum(["PUBLISHED", "IN_REVIEW", "ARCHIVED"]), confirmRights: z.boolean().optional() });
/** userId (tùy chọn): tài khoản đã tạo tín hiệu – khác phiên hiện tại → từ chối (409), tránh ghi nhầm tài khoản khi đổi người dùng. */
const progressOwner = { userId: z.string().uuid().optional() };
/** split: phiên bản cách chia câu của trình duyệt (v0.10.1) – khác máy chủ → từ chối, tránh ghi nhầm câu. */
const splitField = { split: z.number().int().min(1).max(99).optional() };
export const storyProgressSchema = z.union([
  z.object({ sentenceIndex: z.number().int().min(0).max(2000), via: z.enum(["view", "listen"]).default("view"), ...progressOwner, ...splitField }),
  z.object({ sentences: z.array(z.number().int().min(0).max(2000)).min(1).max(500), via: z.enum(["view", "listen"]), ...progressOwner, ...splitField }),
  /** ageMs: "mở truyện" lúc mất mạng, gửi sau – xảy ra cách đây bao lâu (máy chủ giới hạn 72 giờ). */
  z.object({ event: z.literal("open"), ageMs: z.number().int().min(0).max(365 * 24 * 3600 * 1000).default(0), ...progressOwner }),
  /** ageMs: tín hiệu lưu tạm khi mất mạng – xảy ra cách đây bao lâu (≤ 72 giờ). */
  /** ageMs không giới hạn trên ở đây: tín hiệu quá 72 giờ được NHẬN nhưng không cộng thời gian, trả về reason "TOO_OLD". */
  z.object({ seconds: z.number().int().min(1).max(120), ageMs: z.number().int().min(0).max(365 * 24 * 3600 * 1000).default(0), ...progressOwner }),
]);

const ipaField = z.string().trim().max(120).refine((v) => v === "" || v.startsWith("/"), "Phiên âm IPA đặt trong dấu /…/");
const optText = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : null));
export const vocabEntrySchema = z.object({
  headword: z.string().trim().min(1, "Nhập từ vựng.").max(80),
  partOfSpeech: z.string().trim().min(1, "Nhập loại từ (vd. n., v., adj.).").max(40),
  ipaUk: ipaField.refine((v) => v !== "", "Nhập phiên âm IPA."),
  ipaUs: ipaField.optional().transform((v) => (v ? v : null)),
  meaningVi: z.string().trim().min(1, "Nhập nghĩa tiếng Việt.").max(500),
  definitionEn: optText(500),
  example: optText(500),
  exampleVi: optText(500),
  cefr: z.enum(["A1", "A2", "B1", "B2", "C1", "C2"]).nullable().optional().transform((v) => v ?? null),
});
export type VocabEntryInput = z.infer<typeof vocabEntrySchema>;
export const vocabPatchSchema = vocabEntrySchema.partial();

export const VOCAB_MISSING = ["definition", "example", "exampleVi", "ipaUs", "cefr", "any"] as const;
export const vocabListSchema = z.object({
  q: z.string().trim().max(80).default(""),
  cefr: z.enum(["A1", "A2", "B1", "B2", "C1", "C2", "none"]).optional(),
  pos: z.enum(["n", "v", "adj", "adv", "other"]).optional(),
  missing: z.enum(VOCAB_MISSING).optional(),
  reviewed: z.enum(["yes", "no"]).optional(),
  source: z.enum(["curated", "oxford3000", "other"]).optional(),
  page: z.coerce.number().int().min(1).max(1000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
});
export type VocabListInput = z.infer<typeof vocabListSchema>;
export const vocabReviewSchema = z.object({ reviewed: z.boolean() });

export function parseVocabListParams(sp: URLSearchParams) {
  const o: Record<string, string> = {};
  for (const k of ["q", "cefr", "pos", "missing", "reviewed", "source", "page", "pageSize"]) {
    const v = sp.get(k);
    if (v) o[k] = v;
  }
  return vocabListSchema.parse(o);
}

export const storyAnswersSchema = z.record(z.string().max(20), z.union([z.number().int().min(0).max(20), z.string().max(100)])).refine((o) => Object.keys(o).length <= 40, "Quá nhiều câu trả lời.");
const rubricScore = z.number().int().min(1, "Chọn mức 1–4 cho mỗi tiêu chí.").max(4);
export const storyReviewSchema = z.object({
  rubric: z.object({ content: rubricScore, vocabulary: rubricScore, grammar: rubricScore, coherence: rubricScore }),
  comment: z.string().trim().max(2000).optional(),
});
