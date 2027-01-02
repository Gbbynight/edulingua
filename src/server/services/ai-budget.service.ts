/**
 * Ngân sách AI: trần cả trường mỗi tháng và trần mỗi giáo viên.
 * Trước khi gọi AI phải GIỮ CHỖ số tiền tối đa của lượt đó. Việc cộng sổ và ghi dòng giữ chỗ nằm trong một khóa chung,
 * nên nhiều giáo viên bấm cùng lúc cũng không vượt trần. Tháng tính theo giờ UTC cho khớp hóa đơn của Anthropic.
 */
import { and, eq, gt, gte, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { aiUsage } from "../db/schema";
import { ApiError } from "../http";
import { fmtUsd } from "@/lib/teacher-exam/ai/plan";

const MICRO = 1_000_000;
const limit = (name: string, fallback: number) => {
  const raw = (process.env[name] ?? "").trim().replace(",", ".");
  const n = Number(raw);
  return raw && Number.isFinite(n) && n >= 0 ? n : fallback;
};
/** Mức người dùng chốt ngày 02/01/2027: tối đa 20 đô mỗi tháng. */
export const monthlyLimit = () => limit("AI_LLM_MONTHLY_BUDGET_USD", 20);
export const teacherLimit = () => Math.min(monthlyLimit(), limit("AI_LLM_TEACHER_MONTHLY_USD", 10));
/** Lượt gọi dài nhất 270 giây; quá 6 phút còn RESERVED là lượt đã chết (vẫn tính đủ tiền đã giữ). */
const RUNNING_MS = 360_000;
const MAX_PARALLEL = 3;

const monthStart = (now = new Date()) => new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));

export async function budgetView(db: DB, userId: string | null) {
  const [r] = await db
    .select({
      used: sql<string>`coalesce(sum(${aiUsage.costMicros}), 0)`,
      mine: sql<string>`coalesce(sum(${aiUsage.costMicros}) filter (where ${aiUsage.userId} = ${userId}), 0)`,
      calls: sql<number>`count(*)::int`,
    })
    .from(aiUsage)
    .where(gte(aiUsage.createdAt, monthStart()));
  const used = Number(r.used) / MICRO, mine = Number(r.mine) / MICRO;
  const cap = monthlyLimit(), myCap = teacherLimit();
  return { used, limit: cap, mine, myLimit: myCap, left: Math.max(0, Math.min(cap - used, myCap - mine)), calls: r.calls };
}
export type Budget = Awaited<ReturnType<typeof budgetView>>;

export async function reserve(db: DB, r: { userId: string; examId: string; task: string; model: string; requestKey: string; items: number; maxCost: number }): Promise<string> {
  return db.transaction(async (tx) => {
    const t = tx as unknown as DB;
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext('ai-budget'))`);
    const since = new Date(Date.now() - RUNNING_MS);
    const running = await tx.select({ key: aiUsage.requestKey }).from(aiUsage).where(and(eq(aiUsage.userId, r.userId), eq(aiUsage.state, "RESERVED"), gt(aiUsage.createdAt, since)));
    if (running.some((x) => x.key === r.requestKey)) throw new ApiError(409, "AI_RUNNING", "AI đang làm phần này. Hãy đợi kết quả, không cần bấm lại.");
    if (running.length >= MAX_PARALLEL) throw new ApiError(429, "AI_BUSY", "Thầy cô đang có nhiều việc AI chạy cùng lúc. Hãy đợi xong rồi làm tiếp.");
    const b = await budgetView(t, r.userId);
    if (b.used + r.maxCost > b.limit) throw new ApiError(402, "AI_BUDGET", `Ngân sách AI tháng này của trường gần hết (đã dùng ${fmtUsd(b.used)} trên ${fmtUsd(b.limit)}). Thầy cô vẫn soạn và giao đề như thường; AI dùng lại được từ đầu tháng sau.`);
    if (b.mine + r.maxCost > b.myLimit) throw new ApiError(402, "AI_BUDGET", `Thầy cô đã dùng gần hết phần AI của mình tháng này (${fmtUsd(b.mine)} trên ${fmtUsd(b.myLimit)}). Thầy cô vẫn soạn và giao đề như thường; AI dùng lại được từ đầu tháng sau.`);
    const [row] = await tx
      .insert(aiUsage)
      .values({ userId: r.userId, examId: r.examId, task: r.task, model: r.model, requestKey: r.requestKey, items: r.items, costMicros: Math.ceil(r.maxCost * MICRO) })
      .returning({ id: aiUsage.id });
    return row.id;
  });
}

/** Ghi số tiền thật. `cost` null: không rõ → giữ nguyên số đã giữ (thà tính dư còn hơn vượt trần). */
export async function settle(db: DB, id: string, r: { cost: number | null; input?: number; output?: number; error?: string }) {
  await db
    .update(aiUsage)
    .set({ state: r.error ? "FAILED" : "DONE", ...(r.cost === null ? {} : { costMicros: Math.ceil(r.cost * MICRO) }), inputTokens: r.input ?? 0, outputTokens: r.output ?? 0, error: r.error?.slice(0, 40) ?? null, finishedAt: new Date() })
    .where(eq(aiUsage.id, id));
}
