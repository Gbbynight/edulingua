import { randomBytes } from "node:crypto";
import { sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { stories } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { can, type Role } from "@/lib/rbac";
import { parseStory } from "@/lib/story-text";
import { storage, storageStatus } from "../storage";
import { getSpeechTimingProvider } from "../ai/speech-timing";
import { getTranslator } from "../ai/translator";
import { getLlm, LlmError, llmStatus } from "../ai/llm";
import { budgetView } from "./ai-budget.service";
import { fmtUsd } from "@/lib/teacher-exam/ai/plan";
import { getStoryTimings, getTranslations } from "./story-sync.service";
import { getSetting } from "./settings.service";
import journal from "../../../drizzle/meta/_journal.json";

/**
 * Trang quản trị "Kiểm tra cấu hình" (v0.8.9).
 * TUYỆT ĐỐI không trả về khóa API, mật khẩu hay chuỗi kết nối – chỉ trạng thái, tên biến cần đặt và hướng dẫn khắc phục.
 */
type Actor = { id: string; role: Role };
export type CheckItem = { id: "storage" | "speech" | "translator" | "llm" | "schema"; title: string; ok: boolean; detail: string; fix: string[] };

const env = (k: string) => Boolean(process.env[k] && process.env[k]!.trim());

function assertAdmin(actor: Actor) {
  if (!can(actor.role, "system.monitor")) throw new ApiError(403, "FORBIDDEN", "Chỉ quản trị viên xem được cấu hình hệ thống.");
}

export async function systemOverview(db: DB, actor: Actor) {
  assertAdmin(actor);
  const st = storageStatus();
  const speechOk = Boolean(getSpeechTimingProvider());
  const trOk = Boolean(getTranslator());
  const tables = (await db.execute(sql`select to_regclass('public.story_translations')::text a, to_regclass('public.story_audio_timings')::text b, to_regclass('public.app_settings')::text c`)).rows[0] as Record<string, string | null>;
  const applied = await db
    .execute(sql`select count(*)::int n from drizzle.__drizzle_migrations`)
    .then((r) => (r.rows[0] as { n: number }).n)
    .catch(() => null);
  const expected = journal.entries.length;
  const llm = llmStatus();
  const spend = await budgetView(db, null).catch(() => null); // chưa chạy migration 0020 thì chưa có sổ chi phí
  const schemaOk = Boolean(tables.a && tables.b && tables.c) && applied !== null && applied >= expected;

  const items: CheckItem[] = [
    {
      id: "storage",
      title: "Lưu trữ file (Supabase Storage / S3)",
      ok: st.ok,
      detail: st.ok ? `Đang dùng: ${st.driver === "s3" ? "Object Storage (S3)" : "ổ đĩa máy chủ"}.` : st.message,
      fix: st.ok
        ? []
        : [
            "Trên Vercel phải dùng Supabase Storage (S3) – ổ đĩa của Vercel không giữ file.",
            "Đặt các biến môi trường: STORAGE_DRIVER=s3, S3_BUCKET, S3_REGION, S3_ENDPOINT, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY.",
            "Hướng dẫn từng bước: docs/SETUP-SUPABASE-STORAGE.md. Đặt xong cần Redeploy trên Vercel.",
          ],
    },
    {
      id: "speech",
      title: "Azure Speech (chấm phát âm, giọng đọc & mốc thời gian từng từ)",
      ok: speechOk,
      detail: speechOk
        ? `Đã cấu hình (vùng ${process.env.AI_SPEECH_REGION}).`
        : !env("AI_SPEECH_PROVIDER")
          ? "Chưa đặt AI_SPEECH_PROVIDER."
          : !env("AI_SPEECH_API_KEY")
            ? "Thiếu khóa AI_SPEECH_API_KEY."
            : !env("AI_SPEECH_REGION")
              ? "Thiếu vùng AI_SPEECH_REGION."
              : `Nhà cung cấp "${process.env.AI_SPEECH_PROVIDER}" chưa được hỗ trợ (chỉ hỗ trợ azure).`,
      fix: speechOk
        ? []
        : [
            "Tạo tài nguyên Speech trên Azure Portal, lấy Key và Region.",
            "Đặt AI_SPEECH_PROVIDER=azure, AI_SPEECH_API_KEY=<khóa>, AI_SPEECH_REGION=<vùng, vd. southeastasia> trong Vercel → Settings → Environment Variables (chỉ phía máy chủ, KHÔNG dùng tiền tố NEXT_PUBLIC_).",
            "Hướng dẫn: docs/SETUP-AZURE-SPEECH.md và docs/STORY-AUDIO-SYNC.md. Đặt xong cần Redeploy.",
          ],
    },
    {
      id: "translator",
      title: "Azure Translator (tạo bản dịch nháp)",
      ok: trOk,
      detail: trOk ? "Đã cấu hình. Bản dịch máy luôn là bản NHÁP – giáo viên duyệt mới hiện cho học sinh." : "Chưa cấu hình – giáo viên vẫn nhập và duyệt bản dịch thủ công được.",
      fix: trOk
        ? []
        : [
            "Tạo tài nguyên Translator trên Azure Portal.",
            "Đặt AI_TRANSLATOR_PROVIDER=azure, AI_TRANSLATOR_API_KEY=<khóa>, AI_TRANSLATOR_REGION=<vùng> rồi Redeploy.",
            "Không bắt buộc: thiếu dịch vụ này hệ thống vẫn hoạt động đầy đủ.",
          ],
    },
    {
      id: "llm",
      title: "AI hỗ trợ giáo viên soạn đề (Anthropic)",
      ok: llm.ok && spend !== null,
      detail: `${llm.message} ${spend ? `Tháng này đã dùng ${fmtUsd(spend.used)} trên mức tối đa ${fmtUsd(spend.limit)} (${spend.calls} lượt gọi).` : "Chưa có bảng ghi chi phí (migration 0020)."}`,
      fix: llm.ok
        ? ["Chạy file docs/sql/nang-cap-0020.sql trên CSDL."]
        : [
            "Tạo khóa API ở console.anthropic.com và đặt mức chi tối đa mỗi tháng ngay tại đó.",
            "Đặt AI_LLM_PROVIDER=anthropic, AI_LLM_API_KEY=<khóa> trong Vercel → Settings → Environment Variables (chỉ phía máy chủ), rồi Redeploy.",
            "Mức chi tối đa mỗi tháng của web: AI_LLM_MONTHLY_BUDGET_USD (mặc định 20), mỗi giáo viên: AI_LLM_TEACHER_MONTHLY_USD (mặc định 10).",
            "Không bắt buộc: thiếu dịch vụ này giáo viên vẫn đăng, soạn, giao đề đầy đủ.",
          ],
    },
    {
      id: "schema",
      title: "Cơ sở dữ liệu đã cập nhật (migration)",
      ok: schemaOk,
      detail: `Đã áp dụng ${applied ?? "?"}/${expected} migration.${tables.a ? "" : " Chưa có bảng bản dịch/mốc thời gian (0009)."}${tables.c ? "" : " Chưa có bảng cài đặt (0010)."}`,
      fix: schemaOk
        ? []
        : [
            "Sao lưu CSDL trước (docs/BACKUP-RESTORE.md).",
            "Trên máy quản trị (đặt DATABASE_URL của production): npm run db:migrate rồi npm run db:update-content:dry để xem trước, sau đó npm run db:update-content.",
            "Các migration mới chỉ THÊM bảng, không sửa dữ liệu cũ. Trước khi chạy, trang đọc truyện vẫn hoạt động (không có bản dịch, tô theo câu).",
          ],
    },
  ];

  // Số liệu học liệu
  const rows = await db.select({ id: stories.id, slug: stories.slug, body: stories.body, audioPath: stories.audioPath }).from(stories);
  const c = { stories: 0, withAudio: 0, wordTimings: 0, sentenceTimings: 0, sentences: 0, approved: 0, drafts: 0, needsReview: 0, missing: 0 };
  for (const r of rows) {
    if (!r.body) continue;
    c.stories++;
    if (r.audioPath) c.withAudio++;
    const sentences = parseStory(r.body).sentences;
    c.sentences += sentences.length;
    const t = await getStoryTimings(db, { id: r.id, audioPath: r.audioPath, body: r.body });
    if (t.mode === "word") c.wordTimings++;
    else if (t.mode === "sentence") c.sentenceTimings++;
    const tr = await getTranslations(db, r.id, sentences);
    const fresh = tr.filter((x) => !x.stale);
    c.approved += fresh.filter((x) => x.status === "APPROVED").length;
    c.drafts += fresh.filter((x) => x.status === "DRAFT").length;
    c.needsReview += tr.length - fresh.length;
    c.missing += sentences.length - fresh.length;
  }
  return { items, counts: c, settings: { showDraftTranslations: await getSetting(db, "translations.showDrafts") } };
}

/** Kiểm tra kết nối THẬT tới dịch vụ (không trả về khóa; thông báo lỗi đã được rút gọn). */
export async function liveCheck(db: DB, actor: Actor, target: "storage" | "speech" | "translator" | "llm"): Promise<{ ok: boolean; message: string }> {
  assertAdmin(actor);
  let r: { ok: boolean; message: string };
  try {
    if (target === "storage") {
      const st = storage();
      const key = `healthcheck/check-${randomBytes(6).toString("hex")}.txt`;
      const data = Buffer.from("edulingua-healthcheck");
      await st.put(key, data, "text/plain");
      const back = await st.get(key);
      await st.remove(key);
      r = back.equals(data) ? { ok: true, message: "Ghi – đọc – xóa tệp thử thành công." } : { ok: false, message: "Đọc lại tệp thử không khớp." };
    } else if (target === "speech") {
      if (!getSpeechTimingProvider()) r = { ok: false, message: "Chưa cấu hình Azure Speech." };
      else {
        const res = await fetch(`https://${encodeURIComponent(process.env.AI_SPEECH_REGION!)}.api.cognitive.microsoft.com/sts/v1.0/issueToken`, {
          method: "POST",
          headers: { "Ocp-Apim-Subscription-Key": process.env.AI_SPEECH_API_KEY!, "Content-Length": "0" },
          signal: AbortSignal.timeout(10_000),
        });
        r = res.ok ? { ok: true, message: "Khóa và vùng Azure Speech hợp lệ." } : { ok: false, message: res.status === 401 || res.status === 403 ? "Khóa hoặc vùng Azure Speech không hợp lệ." : `Azure Speech trả lỗi ${res.status}.` };
      }
    } else if (target === "llm") {
      const llm = getLlm();
      if (!llm) r = { ok: false, message: llmStatus().message };
      else
        r = await llm.check().then(
          () => ({ ok: true, message: `Khóa hợp lệ, dùng được mô hình ${llm.model}. Lần kiểm tra này không tốn tiền.` }),
          (e: unknown) => ({ ok: false, message: e instanceof LlmError ? e.message : "Chưa kết nối được dịch vụ AI." }),
        );
    } else {
      const t = getTranslator();
      if (!t) r = { ok: false, message: "Chưa cấu hình Azure Translator." };
      else {
        const [out] = await t.translate(["Hello"]);
        r = out ? { ok: true, message: `Dịch thử thành công (“Hello” → “${out}”).` } : { ok: false, message: "Dịch thử không có kết quả." };
      }
    }
  } catch (e) {
    const msg = e instanceof ApiError ? e.message : e instanceof Error ? e.message : String(e);
    // Phòng xa: không bao giờ để lộ khóa trong thông báo
    const secrets = [process.env.AI_SPEECH_API_KEY, process.env.AI_TRANSLATOR_API_KEY, process.env.AI_LLM_API_KEY, process.env.S3_SECRET_ACCESS_KEY, process.env.S3_ACCESS_KEY_ID].filter((x): x is string => Boolean(x));
    r = { ok: false, message: secrets.reduce((m, k) => m.split(k).join("***"), msg).slice(0, 300) };
  }
  await audit(db, { actorId: actor.id, action: "system.check", subject: target, meta: { ok: r.ok } });
  return r;
}
