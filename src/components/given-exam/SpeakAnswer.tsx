"use client";
import { useEffect, useRef, useState } from "react";
import { Loader2, Mic, Square } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { newUploadId, partCount, sendParts, sha256Hex } from "@/lib/chunked-upload";
import { draftDelete, draftGet, draftSet } from "@/lib/offline-store";
import { RecorderError, startRecording, type RecorderHandle } from "@/lib/recorder";

type Saved = { id: string; durationMs: number };
type Unsent = { uploadId: string; wav: Uint8Array };
/** `busy`: đang ghi hoặc đang gửi, rời phần này sẽ mất bản ghi. */
export type SpeechState = { saved: Saved | null; unsent: boolean; busy: boolean };
const MAX_S = 180;
/** Mạng treo thì thôi chờ, báo lỗi để em bấm Gửi lại. */
const SEND_MS = 45_000;
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

/** Câu nói: chuẩn bị, ghi âm, nghe lại, gửi. Bản chưa gửi được giữ trên máy cho tới khi gửi xong. */
export function SpeakAnswer({ userId, submissionId, questionId, number, prep, speak, initial, msLeft, onState }: {
  userId: string; submissionId: string; questionId: string; number: string; prep: number | null; speak: number | null; initial: Saved | null;
  /** Thời gian còn lại của bài (ms): tự dừng và gửi trước khi hết giờ. */
  msLeft: () => number;
  onState: (s: SpeechState) => void;
}) {
  const max = Math.min(speak || 60, MAX_S);
  const [saved, setSaved] = useState(initial);
  const [phase, setPhase] = useState<"idle" | "prep" | "mic" | "rec" | "sending">("idle");
  const [count, setCount] = useState(0);
  const [url, setUrl] = useState<string | null>(null);
  const [unsent, setUnsent] = useState<Unsent | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const handle = useRef<RecorderHandle | null>(null);
  const alive = useRef(true);
  const starting = useRef(0); // số thứ tự lần bật micro đang chờ, 0 là không chờ
  const turn = useRef(0);
  const key = `given-rec:${userId}:${submissionId}:${questionId}`;
  const api = `/api/v1/student/exams/submissions/${submissionId}/recordings/${questionId}`;
  const report = useRef(onState);
  useEffect(() => { report.current = onState; });
  useEffect(() => report.current({ saved, unsent: unsent !== null, busy: phase === "rec" || phase === "sending" }), [saved, unsent, phase]);
  useEffect(() => {
    alive.current = true;
    void draftGet<Unsent>(key).then((d) => { if (d && alive.current) { setUnsent(d); setUrl(URL.createObjectURL(new Blob([d.wav as BlobPart], { type: "audio/wav" }))); } });
    return () => { alive.current = false; handle.current?.cancel(); };
  }, [key]);
  useEffect(() => () => { if (url) URL.revokeObjectURL(url); }, [url]);

  async function send(u: Unsent) {
    setPhase("sending");
    setErr(null);
    try {
      const total = partCount(u.wav.length);
      await sendParts(u.wav, async (index, body) => { await apiFetch(`${api}?uploadId=${u.uploadId}&index=${index}&total=${total}`, { method: "PUT", body: body as BodyInit, signal: AbortSignal.timeout(SEND_MS) }); });
      const r = await apiFetch<Saved>(api, { method: "POST", signal: AbortSignal.timeout(SEND_MS), json: { uploadId: u.uploadId, total, sha256: await sha256Hex(u.wav) } });
      await draftDelete(key);
      setSaved(r);
      setUnsent(null);
      setUrl(null);
    } catch (e) {
      setErr(e instanceof ClientApiError ? e.message : "Chưa gửi được bản ghi. Em bấm Gửi lại nhé.");
    }
    setPhase("idle");
  }
  async function stop() {
    const h = handle.current;
    if (!h) return;
    handle.current = null;
    try {
      const r = await h.stop();
      if (r.durationMs < 1000) { setPhase("idle"); return setErr("Bản ghi ngắn quá. Em ghi lại nhé."); }
      const u = { uploadId: newUploadId(), wav: r.wav };
      setUrl(r.url);
      setUnsent(u);
      await draftSet(key, u);
      await send(u);
    } catch (e) {
      setPhase("idle");
      setErr(e instanceof RecorderError ? e.message : "Ghi âm bị lỗi. Em ghi lại nhé.");
    }
  }
  const stopRef = useRef(stop);
  useEffect(() => { stopRef.current = stop; });
  async function record() {
    if (starting.current || handle.current) return; // bấm hai lần khi máy đang hỏi quyền micro
    const mine = (starting.current = ++turn.current);
    setErr(null);
    setPhase("mic");
    try {
      const h = await startRecording((max + 1) * 1000, () => void stopRef.current());
      if (!alive.current || starting.current !== mine) return h.cancel(); // đã rời phần hoặc đã bấm Hủy
      starting.current = 0;
      handle.current = h;
      setCount(max);
      setPhase("rec");
    } catch (e) {
      if (starting.current !== mine) return;
      starting.current = 0;
      setPhase("idle");
      setErr(e instanceof RecorderError ? e.message : "Không bật được micro. Em thử lại nhé.");
    }
  }
  const recordRef = useRef(record);
  useEffect(() => { recordRef.current = record; });
  const left = useRef(msLeft);
  useEffect(() => { left.current = msLeft; });
  useEffect(() => {
    if (phase !== "prep" && phase !== "rec") return;
    const end = Date.now() + count * 1000;
    const t = setInterval(() => {
      const s = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setCount(s);
      if (s > 0 && !(phase === "rec" && left.current() < 8000)) return;
      clearInterval(t);
      void (phase === "prep" ? recordRef.current() : stopRef.current());
    }, 250);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ tính lại khi đổi bước
  }, [phase]);

  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl bg-nen p-4" data-testid="speak">
      <p className="text-sm">{prep ? `Chuẩn bị ${prep} giây, ` : ""}nói tối đa {max} giây.</p>
      {phase === "idle" && (
        <div className="flex flex-wrap gap-2">
          <button type="button" className="btn-primary" data-testid="speak-start" onClick={() => { if (prep && !saved && !unsent) { setCount(prep); setPhase("prep"); } else void record(); }}><Mic className="h-5 w-5" aria-hidden /> {saved || unsent ? "Ghi lại" : prep ? "Bắt đầu chuẩn bị" : "Ghi âm"}</button>
          {unsent && <button type="button" className="btn-ghost" onClick={() => void send(unsent)}>Gửi lại</button>}
        </div>
      )}
      {phase === "prep" && <div className="flex flex-wrap items-center gap-3"><p role="timer" className="text-lg font-bold">Chuẩn bị: còn {clock(count)}</p><button type="button" className="btn-primary" onClick={() => void record()}>Nói luôn</button><button type="button" className="btn-ghost" onClick={() => setPhase("idle")}>Hủy</button></div>}
      {phase === "mic" && <div className="flex flex-wrap items-center gap-3"><p role="status" className="font-bold">Đang bật micro. Nếu máy hỏi, em bấm Cho phép.</p><button type="button" className="btn-ghost" data-testid="mic-cancel" onClick={() => { starting.current = 0; setPhase("idle"); }}>Hủy</button></div>}
      {phase === "rec" && <div className="flex flex-wrap items-center gap-3"><p role="timer" className="flex items-center gap-2 text-lg font-bold text-error"><span className="h-3 w-3 rounded-full bg-error motion-safe:animate-pulse" aria-hidden /> Đang ghi: còn {clock(count)}</p><button type="button" className="btn-primary" onClick={() => void stop()} data-testid="speak-stop"><Square className="h-4 w-4" aria-hidden /> Dừng và gửi</button></div>}
      {phase === "sending" && <p role="status" className="flex items-center gap-2 font-bold"><Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden /> Đang gửi bản ghi…</p>}
      {saved && phase === "idle" && !unsent && <div className="flex w-full flex-col gap-1"><p className="font-bold text-success" data-testid="speak-saved">Đã gửi bản ghi ({Math.round(saved.durationMs / 1000)} giây).</p><audio controls preload="none" src={`/api/v1/exam-recordings/${saved.id}/audio?t=${saved.durationMs}`} aria-label={`Nghe lại câu ${number}`} className="w-full max-w-md" /></div>}
      {unsent && url && <div className="flex w-full flex-col gap-1"><p className="font-bold text-on-warning-container">Bản ghi này chưa gửi được, đang giữ trên máy.</p><audio controls src={url} aria-label="Nghe bản ghi chưa gửi" className="w-full max-w-md" /></div>}
      {err && <p role="alert" className="font-bold text-error">{err}</p>}
    </div>
  );
}
