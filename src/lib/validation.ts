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
  module: z.enum(["HSG", "SPEAKING", "STORIES", "DICTIONARY"]),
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
