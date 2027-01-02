import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import type { z } from "zod";
import type { Price } from "@/lib/teacher-exam/ai/plan";

/**
 * Nơi DUY NHẤT trong web gọi AI sinh chữ. Cấu hình ở máy chủ: AI_LLM_PROVIDER=anthropic, AI_LLM_API_KEY, AI_LLM_MODEL (không bắt buộc).
 * Chưa cấu hình → getLlm() trả null, phần còn lại của web vẫn chạy bình thường.
 */
export const DEFAULT_MODEL = "claude-opus-5-6";
/** Đô la cho một triệu token. Mô hình không có trong bảng thì không dùng, vì không tính được tiền để chặn ngân sách. */
const PRICES: Record<string, Price> = {
  "claude-opus-5-6": { input: 4, output: 20 },
  "claude-opus-5-5": { input: 4, output: 20 },
  "claude-sonnet-5-6": { input: 2, output: 10 },
  "claude-sonnet-5-5": { input: 2, output: 10 },
};
const TIMEOUT_MS = 270_000; // dưới mức 300 giây của Vercel, để còn kịp ghi sổ

export type Ask<T> = { system: string; input: string; schema: z.ZodType<T>; maxTokens: number };
export type Answer<T> = { data: T; cost: number; input: number; output: number };
export type Llm = { model: string; price: Price; ask<T>(a: Ask<T>): Promise<Answer<T>>; check(): Promise<void> };

/** `cost`: số tiền (đô) đã tốn dù không có kết quả; null = không biết chắc, phải tính đủ mức đã giữ. */
export class LlmError extends Error {
  constructor(
    public code: string,
    message: string,
    public cost: number | null,
    public input = 0,
    public output = 0,
  ) {
    super(message);
  }
}

export function llmStatus(): { ok: boolean; model: string; message: string } {
  const provider = (process.env.AI_LLM_PROVIDER ?? "").trim().toLowerCase();
  const model = (process.env.AI_LLM_MODEL ?? "").trim() || DEFAULT_MODEL;
  const bad = (message: string) => ({ ok: false, model, message });
  if (!provider) return bad("Chưa đặt AI_LLM_PROVIDER.");
  if (provider !== "anthropic") return bad(`Nhà cung cấp "${provider}" chưa được hỗ trợ (chỉ hỗ trợ anthropic).`);
  if (!(process.env.AI_LLM_API_KEY ?? "").trim()) return bad("Thiếu khóa AI_LLM_API_KEY.");
  if (!PRICES[model]) return bad(`Mô hình "${model}" chưa có trong bảng giá nên không dùng được. Dùng một trong: ${Object.keys(PRICES).join(", ")}.`);
  return { ok: true, model, message: `Đang dùng mô hình ${model}.` };
}

export function getLlm(): Llm | null {
  const s = llmStatus();
  return s.ok ? anthropic(process.env.AI_LLM_API_KEY!.trim(), s.model, PRICES[s.model]) : null;
}

function anthropic(apiKey: string, model: string, price: Price): Llm {
  // Không tự gọi lại: mỗi lần gọi đều phải được giữ chỗ trong ngân sách trước
  const client = new Anthropic({ apiKey, maxRetries: 0, timeout: TIMEOUT_MS });
  return {
    model,
    price,
    async check() {
      try {
        await client.models.retrieve(model, undefined, { timeout: 10_000 }); // chỉ xem thông tin mô hình, không tốn tiền
      } catch (e) {
        if (e instanceof Anthropic.NotFoundError) throw new LlmError("MODEL", `Tài khoản AI không dùng được mô hình ${model}.`, 0);
        throw explain(e, false);
      }
    },
    async ask({ system, input, schema, maxTokens }) {
      let started = false;
      let msg: Anthropic.Message;
      try {
        const stream = client.messages.stream(
          {
            model,
            max_tokens: maxTokens,
            system,
            messages: [{ role: "user", content: input }],
            // Không bật mô hình dự phòng (fallbacks): giá của nó có thể cao hơn mức đã giữ chỗ
            output_config: { effort: "medium", format: jsonFormat(schema) },
          },
          { signal: AbortSignal.timeout(TIMEOUT_MS) },
        );
        stream.on("streamEvent", () => (started = true));
        msg = await stream.finalMessage();
      } catch (e) {
        throw explain(e, started);
      }
      const u = msg.usage;
      const tokensIn = u.input_tokens + (u.cache_creation_input_tokens ?? 0) + (u.cache_read_input_tokens ?? 0);
      const cost = (tokensIn * price.input + (u.cache_creation_input_tokens ?? 0) * price.input * 0.25 + u.output_tokens * price.output) / 1_000_000;
      const fail = (code: string, text: string) => new LlmError(code, text, cost, tokensIn, u.output_tokens);
      if (msg.stop_reason === "refusal") throw fail("REFUSAL", "AI từ chối xử lý phần này.");
      if (msg.stop_reason === "max_tokens") throw fail("TOO_LONG", "Phần này quá dài, AI trả lời chưa hết.");
      if (msg.stop_reason !== "end_turn") throw fail("BAD_OUTPUT", "AI trả lời không đúng mẫu.");
      const text = msg.content.findLast((b) => b.type === "text")?.text ?? "";
      let raw: unknown;
      try {
        raw = JSON.parse(text);
      } catch {
        throw fail("BAD_OUTPUT", "AI trả lời không đúng mẫu.");
      }
      const parsed = schema.safeParse(raw);
      if (!parsed.success) throw fail("BAD_OUTPUT", "AI trả lời không đúng mẫu.");
      return { data: parsed.data, cost, input: tokensIn, output: u.output_tokens };
    },
  };
}
function jsonFormat(schema: z.ZodType) {
  const f = zodOutputFormat(schema);
  return { type: f.type, schema: f.schema };
}

/** Chưa nối được tới máy chủ AI thì chắc chắn chưa mất tiền. */
function neverSent(e: unknown): boolean {
  for (let x = e, i = 0; x instanceof Error && i < 5; x = x.cause, i++) if (/^(ECONNREFUSED|ENOTFOUND|EAI_AGAIN|UND_ERR_CONNECT_TIMEOUT)$/.test(String((x as { code?: unknown }).code))) return true;
  return false;
}
/** Máy chủ AI trả mã lỗi, hoặc chưa nối được: không mất tiền. Đứt giữa chừng, quá giờ: không rõ (null). */
function explain(e: unknown, started: boolean): LlmError {
  const answered = e instanceof Anthropic.APIError && e.status !== undefined;
  const cost = !started && (answered || neverSent(e)) ? 0 : null;
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return new LlmError("KEY", "Khóa AI không hợp lệ hoặc đã hết hạn. Hãy báo quản trị viên.", cost);
  if (e instanceof Anthropic.PaymentRequiredError) return new LlmError("CREDIT", "Tài khoản AI đã hết tiền. Hãy báo quản trị viên.", cost);
  if (e instanceof Anthropic.RateLimitError) return new LlmError("BUSY", "Dịch vụ AI đang giới hạn số lượt gọi. Hãy thử lại sau ít phút.", cost);
  if (e instanceof Anthropic.BadRequestError) {
    console.error("[ai] yêu cầu bị từ chối", e.status, e.message);
    return new LlmError("REJECTED", "Dịch vụ AI không nhận yêu cầu này. Hãy báo quản trị viên kiểm tra tài khoản AI.", cost);
  }
  if (e instanceof Anthropic.APIError || cost === null) return new LlmError("DOWN", "Dịch vụ AI đang không trả lời được. Phần đã làm vẫn còn, hãy thử lại sau ít phút.", cost);
  console.error("[ai] lỗi không rõ", e);
  return new LlmError("DOWN", "Dịch vụ AI đang không trả lời được. Hãy thử lại sau ít phút.", cost);
}
