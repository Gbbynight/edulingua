/**
 * Ngân hàng câu kiểm tra đầu vào (v0.10.1): giáo viên/quản trị viên xem, sửa, duyệt.
 * Câu chưa duyệt (IN_REVIEW) không được dùng trong bài kiểm tra.
 */
import { and, asc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { placementBankGroups, placementBankItems } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { PLACEMENT_SKILLS } from "@/lib/placement";

export const bankFilterSchema = z.object({
  grade: z.coerce.number().int().min(6).max(9).optional(),
  status: z.enum(["IN_REVIEW", "PUBLISHED", "ARCHIVED"]).optional(),
});

export async function listBank(db: DB, f: z.infer<typeof bankFilterSchema>) {
  const conds = [];
  if (f.grade) conds.push(eq(placementBankItems.grade, f.grade));
  if (f.status) conds.push(eq(placementBankItems.status, f.status));
  const [items, groups, counts] = await Promise.all([
    db.select().from(placementBankItems).where(conds.length ? and(...conds) : undefined).orderBy(asc(placementBankItems.grade), asc(placementBankItems.skill), asc(placementBankItems.difficulty), asc(placementBankItems.code)),
    db.select().from(placementBankGroups).orderBy(asc(placementBankGroups.key)),
    db
      .select({ grade: placementBankItems.grade, status: placementBankItems.status, n: sql<number>`count(*)`.mapWith(Number) })
      .from(placementBankItems)
      .groupBy(placementBankItems.grade, placementBankItems.status),
  ]);
  return { items, groups, counts };
}

export const bankItemUpdateSchema = z
  .object({
    status: z.enum(["IN_REVIEW", "PUBLISHED", "ARCHIVED"]).optional(),
    prompt: z.string().trim().min(1, "Nhập đề").max(1000).optional(),
    options: z.array(z.string().trim().min(1, "Phương án không được trống").max(200)).min(2).max(6).optional(),
    correctIndex: z.number().int().min(0).max(5).optional(),
    accepted: z.array(z.string().trim().min(1).max(200)).min(1).max(10).optional(),
    explanationVi: z.string().trim().min(1, "Nhập lời giải").max(1000).optional(),
    difficulty: z.number().int().min(1).max(3).optional(),
  })
  .strict();

export async function updateBankItem(db: DB, userId: string, id: string, input: z.infer<typeof bankItemUpdateSchema>) {
  const d = bankItemUpdateSchema.parse(input);
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  const [cur] = await db.select().from(placementBankItems).where(eq(placementBankItems.id, id)).limit(1);
  if (!cur) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy câu hỏi.");
  const options = d.options ?? cur.options ?? undefined;
  let answer = cur.answer;
  if (cur.kind === "MCQ") {
    const ci = d.correctIndex ?? cur.answer.correctIndex ?? 0;
    if (!options || ci >= options.length) throw new ApiError(422, "VALIDATION", "Chọn đáp án đúng trong các phương án.");
    answer = { correctIndex: ci };
  } else if (d.accepted) answer = { accepted: d.accepted };
  if (d.correctIndex !== undefined && cur.kind !== "MCQ") throw new ApiError(422, "VALIDATION", "Câu điền không có phương án.");
  const reviewed = d.status && d.status !== cur.status;
  await db
    .update(placementBankItems)
    .set({
      ...(d.prompt ? { prompt: d.prompt } : {}),
      ...(cur.kind === "MCQ" && d.options ? { options: d.options } : {}),
      answer,
      ...(d.explanationVi ? { explanationVi: d.explanationVi } : {}),
      ...(d.difficulty ? { difficulty: d.difficulty } : {}),
      ...(d.status ? { status: d.status } : {}),
      // Sửa nội dung câu do AI soạn → ghi nhận là giáo viên đã chỉnh
      ...(d.prompt || d.options || d.accepted || d.explanationVi || d.correctIndex !== undefined ? { source: cur.source === "AI_DRAFT" ? "AI_EDITED" : cur.source } : {}),
      ...(reviewed ? { reviewedBy: userId, reviewedAt: new Date() } : {}),
      updatedAt: new Date(),
    })
    .where(eq(placementBankItems.id, id));
  await audit(db, { actorId: userId, action: d.status ? `placement_bank.${d.status.toLowerCase()}` : "placement_bank.edit", subject: cur.code, meta: { fields: Object.keys(d) } });
  return { ok: true };
}

export const bankGroupUpdateSchema = z
  .object({
    title: z.string().trim().min(1).max(160).optional(),
    instructions: z.string().trim().min(1).max(500).optional(),
    passage: z.string().trim().min(1).max(6000).optional(),
    transcript: z.string().trim().min(1).max(6000).optional(),
  })
  .strict();

export async function updateBankGroup(db: DB, userId: string, key: string, input: z.infer<typeof bankGroupUpdateSchema>) {
  const d = bankGroupUpdateSchema.parse(input);
  const done = await db.update(placementBankGroups).set({ ...d, updatedAt: new Date() }).where(eq(placementBankGroups.key, key)).returning({ key: placementBankGroups.key });
  if (!done.length) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy bài đọc/nghe.");
  await audit(db, { actorId: userId, action: "placement_bank.edit_group", subject: key, meta: { fields: Object.keys(d) } });
  return { ok: true };
}

/** Thống kê độ phủ: số câu ĐÃ DUYỆT theo khối × kỹ năng (để biết khối nào còn dùng đề HSG). */
export function coverage(items: { grade: number; skill: string; status: string }[]) {
  const out: Record<number, Record<string, number>> = {};
  for (const g of [6, 7, 8, 9]) out[g] = Object.fromEntries(PLACEMENT_SKILLS.map((s) => [s, 0]));
  for (const i of items) if (i.status === "PUBLISHED" && out[i.grade] && i.skill in out[i.grade]) out[i.grade][i.skill]++;
  return out;
}

/** Trạng thái toàn bộ câu (để tính bảng phủ kỹ năng) – dùng chung trang giáo viên & quản trị (v0.11.1: chuyển khỏi trang). */
export async function bankStatusRows(db: DB) {
  return db.select({ grade: placementBankItems.grade, skill: placementBankItems.skill, status: placementBankItems.status }).from(placementBankItems);
}
