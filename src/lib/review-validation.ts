import { z } from "zod";
import { isKnowledgeGroup, isTopic } from "./knowledge-tags";
import { ENTRANCE_GRADE } from "@/lib/exam-grade";

/** v0.13 Smart Review – kiểm tra dữ liệu ở máy chủ. userId luôn lấy từ phiên đăng nhập, không nhận từ trình duyệt. */
export const reviewFiltersSchema = z.object({
  group: z.string().refine(isKnowledgeGroup).optional(),
  topic: z.string().refine(isTopic).optional(),
  set: z.string().regex(/^[A-Za-z0-9_-]{1,20}$/).optional(),
  grade: z.coerce.number().int().min(6).max(ENTRANCE_GRADE).optional(),
  minWrong: z.coerce.number().int().min(1).max(20).optional(),
});

export const reviewSessionSchema = reviewFiltersSchema.extend({
  n: z.enum(["5", "10", "20", "all"]).default("10"),
});

export const reviewAnswerSchema = z.object({
  questionId: z.uuid(),
  requestId: z.uuid(),
  mode: z.enum(["REVIEW", "PRACTICE"]),
  given: z.union([z.number().int().min(0).max(20), z.string().max(500)]).nullable(),
  sourceQuestionId: z.uuid().nullable().optional(),
});

export function filtersFromParams(sp: URLSearchParams | Record<string, string | string[] | undefined>) {
  const get = (k: string) => (sp instanceof URLSearchParams ? sp.get(k) : Array.isArray(sp[k]) ? (sp[k] as string[])[0] : (sp[k] as string | undefined)) ?? undefined;
  const raw = Object.fromEntries(["group", "topic", "set", "grade", "minWrong"].map((k) => [k, get(k) || undefined]).filter(([, v]) => v !== undefined));
  const r = reviewFiltersSchema.safeParse(raw);
  return r.success ? r.data : {};
}
