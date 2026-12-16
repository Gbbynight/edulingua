"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Wand2 } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

type Tr = { index: number; textVi: string; status: "DRAFT" | "APPROVED"; origin: string; stale: boolean; sourceText: string };
type Props = {
  story: { id: string; title: string; hasAudio: boolean; sentences: { index: number; text: string }[]; translations: Tr[]; sync: { mode: "word" | "sentence" | "none"; source: string | null; note: string | null; coverage: number | null } };
  services: { speech: { configured: boolean; message: string }; translator: { configured: boolean; message: string }; storage: { ok: boolean; message: string } };
  canSync: boolean;
};

/** Quản lý giọng đọc (mốc thời gian từng từ) và bản dịch từng câu – v0.8.8. */
export function StorySyncManager({ story, services, canSync }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [replace, setReplace] = useState(false);
  const [onlyTodo, setOnlyTodo] = useState(false);
  const byIndex = new Map(story.translations.map((t) => [t.index, t]));
  const [drafts, setDrafts] = useState<Record<number, string>>(() => Object.fromEntries(story.sentences.map((s) => [s.index, byIndex.get(s.index)?.textVi ?? ""])));

  async function run(key: string, fn: () => Promise<string>) {
    setBusy(key);
    setMsg(null);
    try {
      setMsg({ ok: true, text: await fn() });
      router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Có lỗi, vui lòng thử lại." });
    } finally {
      setBusy(null);
    }
  }
  const sync = (action: "tts" | "align") =>
    run(action, async () => {
      const r = await apiFetch<{ granularity: string; coverage: number }>(`/api/v1/stories/by-id/${story.id}/audio-sync`, { method: "POST", json: action === "tts" ? { action, replace } : { action } });
      return `Đã lưu mốc thời gian: khớp ${Math.round(r.coverage * 100)}% số từ (${r.granularity === "word" ? "tô sáng từng từ" : "tô sáng theo câu"}).`;
    });
  const save = (i: number, approve: boolean) =>
    run(`tr-${i}`, async () => {
      await apiFetch(`/api/v1/stories/by-id/${story.id}/translations`, { method: "PUT", json: { sentenceIndex: i, textVi: drafts[i] ?? "", approve } });
      return approve ? `Đã lưu và duyệt câu ${i + 1}.` : `Đã lưu bản dịch câu ${i + 1}.`;
    });
  const pendingApprove = story.translations.filter((t) => t.status === "DRAFT" && !t.stale).map((t) => t.index);
  const approveOne = (i: number) =>
    run(`ap-${i}`, async () => {
      await apiFetch(`/api/v1/stories/by-id/${story.id}/translations`, { method: "POST", json: { action: "approve", sentences: [i] } });
      return `Đã duyệt lại câu ${i + 1}.`;
    });
  const todo = (i: number) => {
    const t = byIndex.get(i);
    return !t || t.stale || t.status !== "APPROVED";
  };
  const stale = story.translations.filter((t) => t.stale).length;

  return (
    <div className="flex flex-col gap-6">
      {msg && <p role="status" className={`rounded-xl px-4 py-2 text-sm font-semibold ${msg.ok ? "bg-success-container text-on-success-container" : "bg-red-50 text-error"}`} data-testid="sync-msg">{msg.text}</p>}

      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5" data-testid="audio-sync-section">
        <h2 className="font-headline text-lg font-bold">Giọng đọc & đồng bộ từng từ</h2>
        <p className="text-sm">
          {story.hasAudio
            ? story.sync.mode === "word"
              ? `Đã có mốc thời gian thật từng từ (${story.sync.source === "azure-tts" ? "Azure TTS" : "căn theo audio"}, khớp ${Math.round((story.sync.coverage ?? 0) * 100)}%).`
              : story.sync.mode === "sentence"
                ? `Chỉ tô sáng theo câu. ${story.sync.note ?? ""}`
                : `Audio chưa có mốc thời gian – học sinh nghe audio nhưng chữ chưa chạy theo. ${story.sync.note ?? ""}`
            : "Truyện chưa có audio: học sinh nghe bằng giọng máy của thiết bị (tô từng từ nếu thiết bị báo vị trí từ, nếu không thì theo câu)."}
        </p>
        {!canSync ? null : !services.speech.configured ? (
          <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800" data-testid="speech-not-configured">{services.speech.message} Khi quản trị viên cấu hình dịch vụ, tại đây sẽ có nút tạo giọng đọc Azure và căn mốc thời gian.</p>
        ) : !services.storage.ok ? (
          <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">{services.storage.message}</p>
        ) : (
          <div className="flex flex-wrap items-center gap-3">
            {story.hasAudio && (
              <button type="button" className="btn-primary px-4 py-2 text-sm" disabled={busy !== null} onClick={() => void sync("align")} data-testid="align-audio">
                {busy === "align" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Wand2 className="h-4 w-4" aria-hidden />} Căn mốc thời gian cho audio đã tải lên
              </button>
            )}
            <button type="button" className="btn-ghost px-4 py-2 text-sm" disabled={busy !== null || (story.hasAudio && !replace)} onClick={() => void sync("tts")} data-testid="tts-audio">
              {busy === "tts" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Wand2 className="h-4 w-4" aria-hidden />} Tạo giọng đọc Azure (có mốc từng từ)
            </button>
            {story.hasAudio && (
              <label className="flex items-center gap-2 text-xs"><input type="checkbox" checked={replace} onChange={(e) => setReplace(e.target.checked)} /> Thay audio hiện tại bằng giọng Azure (audio cũ vẫn được giữ trong kho lưu trữ)</label>
            )}
          </div>
        )}
      </section>

      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5" data-testid="translation-section">
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="font-headline text-lg font-bold">Bản dịch tiếng Việt từng câu</h2>
          <span className="text-xs text-ink-muted" data-testid="tr-summary">{story.translations.filter((t) => !t.stale).length}/{story.sentences.length} câu • đã duyệt {story.translations.filter((t) => t.status === "APPROVED" && !t.stale).length}{stale ? ` • ${stale} câu cần duyệt lại` : ""}</span>
          <label className="flex items-center gap-1.5 text-xs"><input type="checkbox" checked={onlyTodo} onChange={(e) => setOnlyTodo(e.target.checked)} data-testid="only-todo" /> Chỉ hiện câu cần xử lý</label>
          {pendingApprove.length > 0 && (
            <button type="button" className="btn-ghost ml-auto px-3 py-1.5 text-xs" disabled={busy !== null} data-testid="approve-all"
              onClick={() => void run("approve", async () => {
                const r = await apiFetch<{ approved: number }>(`/api/v1/stories/by-id/${story.id}/translations`, { method: "POST", json: { action: "approve", sentences: pendingApprove } });
                return `Đã duyệt ${r.approved} bản dịch.`;
              })}>
              <CheckCircle2 className="h-4 w-4" aria-hidden /> Duyệt {pendingApprove.length} bản nháp
            </button>
          )}
          {services.translator.configured && story.translations.filter((t) => !t.stale).length < story.sentences.length && (
            <button type="button" className="btn-ghost px-3 py-1.5 text-xs" disabled={busy !== null} data-testid="generate-translations"
              onClick={() => void run("gen", async () => {
                const r = await apiFetch<{ created: number }>(`/api/v1/stories/by-id/${story.id}/translations`, { method: "POST", json: { action: "generate" } });
                return `Đã tạo ${r.created} bản dịch nháp – thầy cô xem lại và duyệt.`;
              })}>
              <Wand2 className="h-4 w-4" aria-hidden /> Tạo bản nháp bằng dịch máy
            </button>
          )}
        </div>
        {!services.translator.configured && <p className="text-xs text-ink-muted">{services.translator.message}</p>}
        <ol className="flex flex-col divide-y divide-slate-100">
          {story.sentences.filter((s) => !onlyTodo || todo(s.index)).map((s) => {
            const t = byIndex.get(s.index);
            return (
              <li key={s.index} className="flex flex-col gap-2 py-3" data-testid="tr-row" data-index={s.index}>
                <p className="text-sm" lang="en"><span className="mr-2 font-mono text-xs text-ink-muted">{s.index + 1}.</span>{s.text}</p>
                {t?.stale && <p className="text-xs text-error" lang="en" data-testid="tr-old-source">Câu gốc khi dịch: “{t.sourceText}”</p>}
                <textarea value={drafts[s.index] ?? ""} onChange={(e) => setDrafts((d) => ({ ...d, [s.index]: e.target.value }))} rows={2} lang="vi"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm" aria-label={`Bản dịch câu ${s.index + 1}`} placeholder="Nhập bản dịch tự nhiên, phù hợp học sinh lớp 6–9" />
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {t ? (
                    <span className={`chip ${t.stale ? "bg-red-50 text-error" : t.status === "APPROVED" ? "bg-success-container text-on-success-container" : "bg-amber-50 text-amber-800"}`} data-testid="tr-status">
                      {t.stale ? "Câu gốc đã thay đổi – cần duyệt lại" : t.status === "APPROVED" ? "Đã duyệt" : `Nháp (${t.origin === "ai" ? "dịch máy" : t.origin === "seed" ? "bản đề xuất" : "giáo viên"})`}
                    </span>
                  ) : (
                    <span className="chip bg-slate-100 text-ink-muted">Chưa có</span>
                  )}
                  {t && (t.stale || t.status === "DRAFT") && (drafts[s.index] ?? "") === t.textVi && (
                    <button type="button" className="btn-ghost px-3 py-1 text-xs" disabled={busy !== null} onClick={() => void approveOne(s.index)} data-testid="approve-one">
                      {t.stale ? "Duyệt lại (bản dịch vẫn đúng)" : "Duyệt"}
                    </button>
                  )}
                  <button type="button" className="btn-ghost ml-auto px-3 py-1 text-xs" disabled={busy !== null || !(drafts[s.index] ?? "").trim()} onClick={() => void save(s.index, false)}>Lưu</button>
                  <button type="button" className="btn-primary px-3 py-1 text-xs" disabled={busy !== null || !(drafts[s.index] ?? "").trim()} onClick={() => void save(s.index, true)} data-testid="save-approve">Lưu & duyệt</button>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}
