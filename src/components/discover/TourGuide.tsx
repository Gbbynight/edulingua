"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Clock, Mic, Send, Square, Trash2, RotateCcw } from "lucide-react";
import { startRecording, RecorderError, type RecorderHandle, type Recording } from "@/lib/recorder";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { draftDelete, draftGet, draftSet } from "@/lib/offline-store";
import { newUploadId, partCount, pendingTalkKey, sendParts, sha256Hex, type PendingTalk } from "@/lib/chunked-upload";
import { SpeakButton } from "@/components/student/SpeakButton";
import { GUIDE_LEVELS, RUBRIC_KEYS, RUBRIC_VI, type GuideLevel, type LocalLessonMeta, type Rubric } from "@/lib/discover";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

type Talk = { id: string; level: string; durationMs: number | null; status: string; rubric: Rubric | null; total: number | null; commentVi: string | null; createdAt: string | Date; noteText: string | null };
const MAX_MS = 180_000;

/**
 * BE A LOCAL TOUR GUIDE – Em là hướng dẫn viên du lịch.
 * Ghi âm (tối đa 3 phút) → nghe lại → thu lại → nộp cho thầy cô. Không có điểm tự động.
 * Bản ghi chưa nộp chỉ nằm trong bộ nhớ trình duyệt, mất khi rời trang.
 */
export function TourGuide({ slug, guide, talks, userId }: { slug: string; guide: LocalLessonMeta["tourGuide"]; talks: Talk[]; userId: string }) {
  const router = useRouter();
  const levels = GUIDE_LEVELS.filter((l) => guide.models[l]);
  const [level, setLevel] = useState<GuideLevel>(levels[0] ?? "A2");
  const [showModel, setShowModel] = useState(false);
  const [rec, setRec] = useState<(Recording & { uploadId: string; startedAt: number; restored?: number }) | null>(null);
  const [progress, setProgress] = useState<string | null>(null);
  const storeKey = pendingTalkKey(userId, slug);
  const [state, setState] = useState<"idle" | "starting" | "recording" | "sending">("idle");
  const [elapsed, setElapsed] = useState(0);
  const [note, setNote] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const handle = useRef<RecorderHandle | null>(null);
  const tick = useRef<number | undefined>(undefined);

  useEffect(() => () => {
    handle.current?.cancel();
    window.clearInterval(tick.current);
  }, []);
  useEffect(() => () => {
    if (rec) URL.revokeObjectURL(rec.url);
  }, [rec]);
  // Bản ghi chưa nộp (mất mạng, tải lại trang, đóng trình duyệt) được giữ trong IndexedDB của máy → khôi phục
  useEffect(() => {
    let alive = true;
    void draftGet<PendingTalk>(storeKey).then((p) => {
      if (!alive || !p?.wav) return;
      const wav = new Uint8Array(p.wav);
      setRec({ wav, durationMs: p.durationMs, url: URL.createObjectURL(new Blob([wav.slice().buffer], { type: "audio/wav" })), uploadId: p.uploadId, startedAt: p.startedAt, restored: p.savedAt });
      if (GUIDE_LEVELS.includes(p.level as GuideLevel)) setLevel(p.level as GuideLevel);
      setNote(p.note ?? "");
    });
    return () => {
      alive = false;
    };
  }, [storeKey]);
  function persist(r: { wav: Uint8Array; durationMs: number; uploadId: string; startedAt: number }, lv: string, nt: string) {
    void draftSet<PendingTalk>(storeKey, { uploadId: r.uploadId, startedAt: r.startedAt, wav: r.wav, durationMs: r.durationMs, level: lv, note: nt, savedAt: Date.now() });
  }

  async function begin() {
    setMsg(null);
    window.speechSynthesis?.cancel();
    setState("starting");
    try {
      handle.current = await startRecording(MAX_MS, () => void finish());
      setRec(null);
      setElapsed(0);
      const t0 = Date.now();
      tick.current = window.setInterval(() => setElapsed(Date.now() - t0), 500);
      setState("recording");
    } catch (e) {
      setState("idle");
      setMsg({ ok: false, text: e instanceof RecorderError ? e.message : "Không mở được micro. Em kiểm tra quyền micro của trình duyệt nhé." });
    }
  }
  async function finish() {
    window.clearInterval(tick.current);
    const h = handle.current;
    handle.current = null;
    if (!h) return;
    try {
      const r = await h.stop();
      const full = { ...r, uploadId: newUploadId(), startedAt: Date.now() };
      setRec(full);
      persist(full, level, note);
    } catch {
      setMsg({ ok: false, text: "Chưa thu được âm thanh, em thử lại nhé." });
    }
    setState("idle");
  }
  async function submit() {
    if (!rec) return;
    setState("sending");
    setMsg(null);
    persist(rec, level, note);
    const q = (i: number, total: number) => `uploadId=${rec.uploadId}&startedAt=${rec.startedAt}&index=${i}&total=${total}`;
    try {
      const total = partCount(rec.wav.length);
      const hash = await sha256Hex(rec.wav);
      await sendParts(
        rec.wav,
        async (i, body) => {
          const res = await fetch(`/api/v1/discover/${slug}/talks/parts?${q(i, total)}`, { method: "PUT", body: body.slice().buffer as ArrayBuffer, headers: { "Content-Type": "application/octet-stream" }, credentials: "same-origin" });
          if (!res.ok) {
            const j = (await res.json().catch(() => null)) as { error?: { message?: string; code?: string } } | null;
            throw Object.assign(new Error(j?.error?.message ?? "Lỗi tải lên"), { status: res.status });
          }
        },
        { onProgress: (d, t) => setProgress(`Đang gửi ${d}/${t} phần…`) },
      );
      setProgress("Đang hoàn tất…");
      await apiFetch(`/api/v1/discover/${slug}/talks/finalize`, { method: "POST", json: { uploadId: rec.uploadId, startedAt: rec.startedAt, total, sha256: hash, level, noteText: note.trim() || null } });
      await draftDelete(storeKey);
      setRec(null);
      setNote("");
      setMsg({ ok: true, text: "Đã nộp bài nói cho thầy cô. Khi được chấm, nhận xét sẽ hiện ở đây." });
      router.refresh();
    } catch (e) {
      const status = (e as { status?: number }).status;
      const text = e instanceof ClientApiError || (status && status < 500) ? (e as Error).message : "Chưa nộp được (có thể do mất mạng).";
      setMsg({ ok: false, text: /Nộp lại/.test(text) ? text : `${text} Bản ghi vẫn được giữ trên máy này – em bấm Nộp lại khi có mạng.` });
    }
    setProgress(null);
    setState("idle");
  }
  async function discard() {
    await draftDelete(storeKey);
    setRec(null);
    setMsg(null);
  }
  async function remove(id: string) {
    try {
      await apiFetch(`/api/v1/discover/talks/${id}`, { method: "DELETE" });
      router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Không xóa được." });
    }
  }
  const secs = Math.floor(elapsed / 1000);

  return (
    <section className="overflow-hidden rounded-3xl border border-amber-200 bg-[#fffaf0]" aria-labelledby="guide-h" data-testid="tour-guide">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-amber-400 px-5 py-3 text-emerald-950">
        <h2 id="guide-h" className="font-headline text-xl font-extrabold">Be a Local Tour Guide · Em là hướng dẫn viên</h2>
        <span className="text-xs font-bold">Thầy cô chấm theo 5 tiêu chí</span>
      </div>
      <div className="grid gap-5 p-5 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="rounded-2xl bg-white p-4 text-sm shadow-sm"><b>Tình huống:</b> {guide.situationVi}</p>
          <div>
            <h3 className="text-sm font-extrabold text-emerald-950">Câu hỏi gợi ý</h3>
            <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm" lang="en">{guide.questions.map((q) => <li key={q}>{q}</li>)}</ol>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-emerald-950">Từ khóa</h3>
            <div className="mt-1 flex flex-wrap gap-1.5" lang="en">{guide.keywords.map((k) => <span key={k} className="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-900">{k}</span>)}</div>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-emerald-950">Mẫu câu</h3>
            <ul className="mt-1 space-y-1 text-sm italic" lang="en">{guide.patterns.map((p) => <li key={p}>• {p}</li>)}</ul>
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <fieldset>
            <legend className="text-sm font-extrabold text-emerald-950">Bài nói mẫu theo trình độ</legend>
            <div className="mt-2 flex flex-wrap gap-2" role="radiogroup">
              {levels.map((l) => (
                <button key={l} type="button" role="radio" aria-checked={level === l} onClick={() => setLevel(l)} className={`min-h-11 rounded-xl border-2 px-4 text-sm font-extrabold ${level === l ? "border-emerald-800 bg-emerald-800 text-white" : "border-emerald-200 bg-white text-emerald-900"}`}>{l}</button>
              ))}
            </div>
            <div className="mt-2 rounded-2xl bg-white p-3 text-sm shadow-sm">
              {showModel ? (
                <>
                  <p lang="en" className="leading-relaxed" data-testid="model-talk">{guide.models[level]}</p>
                  <div className="mt-2 flex flex-wrap gap-2"><SpeakButton text={guide.models[level] ?? ""} accent="en-US" rate={0.9} label="Nghe bài mẫu" /><button type="button" className="btn-ghost" onClick={() => setShowModel(false)}>Ẩn bài mẫu</button></div>
                </>
              ) : (
                <button type="button" className="btn-ghost" onClick={() => setShowModel(true)} data-testid="show-model">Xem bài mẫu {level} (nên tự nói trước rồi mới xem)</button>
              )}
            </div>
          </fieldset>

          <div className="rounded-2xl bg-white p-4 shadow-sm">
            <h3 className="text-sm font-extrabold text-emerald-950">Ghi âm bài nói của em (tối đa 3 phút)</h3>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              {state === "recording" ? (
                <button type="button" className="btn-primary min-h-11 bg-red-600 hover:bg-red-700" onClick={() => void finish()} data-testid="talk-stop"><Square className="h-4 w-4" aria-hidden /> Dừng ({secs}s)</button>
              ) : (
                <button type="button" className="btn-primary min-h-11" onClick={() => void begin()} disabled={state !== "idle"} data-testid="talk-record">
                  {rec ? <RotateCcw className="h-4 w-4" aria-hidden /> : <Mic className="h-4 w-4" aria-hidden />} {state === "starting" ? "Đang mở micro…" : rec ? "Thu lại" : "Bắt đầu ghi âm"}
                </button>
              )}
              {state === "recording" && <span className="inline-flex items-center gap-1 text-xs font-bold text-red-700" role="status"><span className="h-2 w-2 rounded-full bg-red-600 motion-safe:animate-pulse" aria-hidden /> Đang ghi…</span>}
            </div>
            {rec && (
              <div className="mt-3 flex flex-col gap-2" data-testid="talk-preview">
                {rec.restored && <p className="rounded-lg bg-amber-100 p-2 text-xs font-semibold text-amber-900" data-testid="talk-restored">Bản ghi chưa nộp, lưu trên máy lúc {new Date(rec.restored).toLocaleString("vi-VN")}. Em nghe lại rồi bấm Nộp nhé.</p>}
                <audio controls src={rec.url} className="w-full" />
                <label className="text-xs font-semibold text-ink-muted" htmlFor="talk-note">Ghi chú cho thầy cô (không bắt buộc, có thể dán dàn ý tiếng Anh)</label>
                <textarea id="talk-note" className="field min-h-20 text-sm" maxLength={1500} value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => persist(rec, level, note)} />
                <button type="button" className="btn-primary min-h-11 self-start" onClick={() => void submit()} disabled={state === "sending"} data-testid="talk-submit"><Send className="h-4 w-4" aria-hidden /> {state === "sending" ? progress ?? "Đang nộp…" : `${rec.restored || msg?.ok === false ? "Nộp lại" : "Nộp bài"} (${Math.round(rec.durationMs / 1000)} giây, trình độ ${level})`}</button>
                <button type="button" className="self-start text-xs font-bold text-red-700 underline" onClick={() => void discard()} disabled={state === "sending"} data-testid="talk-discard">Bỏ bản ghi này</button>
              </div>
            )}
            {msg && <p role={msg.ok ? "status" : "alert"} className={`mt-2 text-sm font-semibold ${msg.ok ? "text-emerald-800" : "text-red-700"}`} data-testid="talk-msg">{msg.text}</p>}
            <p className="mt-2 text-[11px] text-ink-muted">Không có điểm phát âm tự động. Bản ghi được mã hóa, chỉ em và thầy cô phụ trách lớp nghe được. Bản ghi chưa nộp được giữ trên máy này (mất mạng vẫn không mất) và tự xóa khi em đăng xuất.</p>
          </div>
        </div>
      </div>

      <div className="border-t border-amber-200 p-5">
        <h3 className="text-sm font-extrabold text-emerald-950">Lịch sử luyện tập ({talks.length})</h3>
        {talks.length === 0 ? (
          <p className="mt-1 text-sm text-ink-muted">Em chưa nộp bài nói nào cho chặng này.</p>
        ) : (
          <ul className="mt-2 flex flex-col gap-2" data-testid="talk-history">
            {talks.map((t) => (
              <li key={t.id} className="rounded-2xl bg-white p-3 text-sm shadow-sm" data-testid="talk-item">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold">{new Date(t.createdAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })} · {t.level} · {t.durationMs ? Math.round(t.durationMs / 1000) : "?"} giây</span>
                  {t.status === "REVIEWED" ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-900"><CheckCircle2 className="h-3.5 w-3.5" aria-hidden /> Đã chấm: {t.total}/25</span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900"><Clock className="h-3.5 w-3.5" aria-hidden /> Chờ chấm</span>
                  )}
                </div>
                <audio controls preload="none" src={`/api/v1/discover/talks/${t.id}/audio`} className="mt-2 w-full" />
                {t.rubric && (
                  <dl className="mt-2 grid grid-cols-5 gap-1 text-center text-[11px]">
                    {RUBRIC_KEYS.map((k) => <div key={k} className="rounded-lg bg-emerald-50 p-1"><dt className="text-ink-muted">{RUBRIC_VI[k]}</dt><dd className="font-mono font-bold">{t.rubric![k]}/5</dd></div>)}
                  </dl>
                )}
                {t.commentVi && <p className="mt-2 rounded-lg bg-amber-50 p-2"><b>Thầy cô nhận xét:</b> {t.commentVi}</p>}
                {t.status !== "REVIEWED" && <ConfirmAction question="Xóa bài nói này? Không khôi phục được." confirmLabel="Xóa" onConfirm={() => remove(t.id)} className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-bold text-red-700 underline"><Trash2 className="h-4 w-4" aria-hidden /> Xóa bài chưa chấm</ConfirmAction>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
