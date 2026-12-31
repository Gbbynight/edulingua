import { createHash } from "node:crypto";
import { z } from "zod";
import { ENTRANCE_GRADE } from "@/lib/exam-grade";

/**
 * Khuôn JSON nhập đề Ôn luyện HSG (v0.12). Mỗi file = 1 bộ đề.
 * Nguyên tắc: mỗi câu phải có đáp án, giải thích tiếng Việt, lý do đúng và (với trắc nghiệm) lý do sai
 * của TỪNG phương án sai. Đề nhập vào luôn ở trạng thái bản nháp – chờ giáo viên duyệt.
 * Mô tả đầy đủ: docs/HSG-IMPORT-FORMAT.md.
 */

const text = (max: number) => z.string().trim().min(1).max(max);

const vocabSchema = z.object({ term: text(80), meaningVi: text(200), note: z.string().trim().max(200).optional() });

export const importQuestionSchema = z
  .object({
    section: text(80),
    skill: text(30),
    type: z.enum(["MCQ", "TEXT", "ESSAY"]),
    prompt: text(2000),
    options: z.array(text(300)).min(2).max(6).optional(),
    correctIndex: z.number().int().min(0).optional(),
    accepted: z.array(text(200)).min(1).max(200).optional(),
    points: z.number().int().min(1).max(20).default(1),
    curriculumRef: z.string().trim().regex(/^G[6-9]-U\d{1,2}$/).optional(),
    rubric: z.string().trim().max(2000).optional(),
    explanationVi: text(2000),
    whyCorrect: text(1500),
    wrongOptions: z.array(z.object({ index: z.number().int().min(0), why: text(600) })).max(5).optional(),
    grammar: z.array(text(300)).max(6).optional(),
    vocabulary: z.array(vocabSchema).max(10).optional(),
    translationVi: z.string().trim().min(1).max(1000).optional(),
    speakEn: z.string().trim().min(1).max(600).optional(),
  })
  .strict()
  .superRefine((q, ctx) => {
    const issue = (message: string, path: (string | number)[] = []) => ctx.addIssue({ code: "custom", message, path });
    if (q.type === "MCQ") {
      if (!q.options) return issue("Câu trắc nghiệm cần các phương án (options)", ["options"]);
      if (q.correctIndex === undefined || q.correctIndex >= q.options.length) return issue("correctIndex không trỏ tới phương án nào", ["correctIndex"]);
      const lower = q.options.map((o) => o.toLowerCase());
      if (new Set(lower).size !== lower.length) issue("Hai phương án giống nhau", ["options"]);
      const wrong = new Set((q.wrongOptions ?? []).map((w) => w.index));
      for (let i = 0; i < q.options.length; i++) {
        if (i !== q.correctIndex && !wrong.has(i)) issue(`Thiếu lý do sai cho phương án ${String.fromCharCode(65 + i)}`, ["wrongOptions"]);
      }
      for (const w of q.wrongOptions ?? []) {
        if (w.index === q.correctIndex || w.index >= q.options.length) issue(`wrongOptions.index ${w.index} không hợp lệ`, ["wrongOptions"]);
      }
    } else {
      if (q.options || q.correctIndex !== undefined || q.wrongOptions) issue("Chỉ câu trắc nghiệm mới có options/correctIndex/wrongOptions");
      if (q.type === "TEXT" && !q.accepted) issue("Câu điền từ cần danh sách đáp án chấp nhận (accepted)", ["accepted"]);
      if (q.type === "ESSAY" && !q.rubric) issue("Câu tự luận cần gợi ý chấm (rubric)", ["rubric"]);
    }
  });

export const importGroupSchema = z
  .object({
    part: z.enum(["LISTENING", "LANGUAGE", "READING", "WRITING"]),
    title: text(160),
    instructions: text(1000),
    passage: z.string().trim().max(8000).optional(),
    transcript: z.string().trim().max(8000).optional(),
    maxPlays: z.number().int().min(1).max(5).optional(),
    /** File nghe đặt sẵn trong thư mục public/audio của web (v0.13.9). Không nhận đường dẫn ra trang khác. */
    audioUrl: z.string().regex(/^\/audio\/[a-z0-9-]+\/[A-Za-z0-9-]+\.mp3$/, "audioUrl phải có dạng /audio/<thư mục>/<tên file>.mp3").optional(),
    summaryVi: z.string().trim().min(1).max(4000).optional(),
    passageVi: z.string().trim().min(1).max(8000).optional(),
    questions: z.array(importQuestionSchema).min(1).max(60),
  })
  .strict()
  .refine((g) => !g.audioUrl || (g.part === "LISTENING" && g.transcript), { message: "audioUrl chỉ dùng cho bài nghe có lời bài nghe (transcript)", path: ["audioUrl"] });

export const importExamSchema = z
  .object({
    code: z.string().trim().regex(/^[A-Z0-9-]{3,20}$/, "Mã đề chỉ gồm chữ in hoa, số, gạch nối (3–20 ký tự)"),
    title: text(160),
    grade: z.number().int().min(6).max(ENTRANCE_GRADE),
    difficulty: z.enum(["NHAN_BIET", "THONG_HIEU", "VAN_DUNG", "VAN_DUNG_CAO"]),
    durationMinutes: z.number().int().min(5).max(180),
    sourceNote: text(300),
    groups: z.array(importGroupSchema).min(1).max(20),
  })
  .strict();

export type ImportExam = z.infer<typeof importExamSchema>;
export type ImportQuestion = z.infer<typeof importQuestionSchema>;

/** Chuẩn hóa để so trùng: bỏ dấu đánh dấu (**), dấu câu, khoảng trắng thừa, chữ hoa. Giữ chữ cái có dấu. */
export function normalizeForCompare(s: string): string {
  return s
    .normalize("NFC")
    .toLowerCase()
    .replace(/\*\*/g, "")
    .replace(/[\p{P}\p{S}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Dấu vân tay nội dung của câu hỏi: đề + các phương án (không phụ thuộc thứ tự phương án).
 * Hai câu chỉ khác dấu câu, khoảng trắng hay thứ tự phương án được coi là trùng.
 */
export function questionHash(q: { prompt: string; options?: string[] | null }): string {
  const opts = (q.options ?? []).map(normalizeForCompare).sort();
  return createHash("sha256").update(normalizeForCompare(q.prompt) + "\u0000" + opts.join("\u0001")).digest("hex");
}

export type DuplicateHit = { position: number; prompt: string; reason: "IN_FILE" | "IN_DATABASE"; otherRef: string };

/**
 * Bỏ câu trùng: trong cùng file (giữ câu xuất hiện trước) và với các câu đã có trong CSDL.
 * `existing` = map hash → mô tả nơi đã có (vd "HSG9-01 câu 12").
 */
export function findDuplicates(exam: ImportExam, existing: Map<string, string>) {
  const seen = new Map<string, number>();
  const duplicates: DuplicateHit[] = [];
  const keep: { groupIndex: number; question: ImportQuestion; hash: string; position: number }[] = [];
  let position = 0;
  exam.groups.forEach((g, gi) => {
    for (const q of g.questions) {
      position++;
      const hash = questionHash(q);
      const inDb = existing.get(hash);
      if (inDb) {
        duplicates.push({ position, prompt: q.prompt.slice(0, 120), reason: "IN_DATABASE", otherRef: inDb });
      } else if (seen.has(hash)) {
        duplicates.push({ position, prompt: q.prompt.slice(0, 120), reason: "IN_FILE", otherRef: `câu ${seen.get(hash)} trong file` });
      } else {
        seen.set(hash, position);
        keep.push({ groupIndex: gi, question: q, hash, position });
      }
    }
  });
  return { keep, duplicates };
}

/** Lỗi khuôn JSON → danh sách dòng tiếng Việt dễ đọc (đường dẫn + thông báo). */
export function describeIssues(err: z.ZodError): string[] {
  return err.issues.slice(0, 50).map((i) => {
    const path = i.path
      .map((p, k) => (typeof p === "number" ? `[${p + (i.path[k - 1] === "questions" || i.path[k - 1] === "groups" ? 1 : 0)}]` : `.${String(p)}`))
      .join("")
      .replace(/^\./, "");
    return `${path || "(gốc)"}: ${i.message}`;
  });
}
