"use client";
import { useRef, useState } from "react";
import { Headphones, Loader2, Volume2 } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

type Props = { attemptId: string; groupId: string; /** `null`: nghe không giới hạn. */ maxPlays: number | null; initialPlays: number; hasAudioFile: boolean; endpoint?: string };

type Unfinished = { url: string; at: number };
/** Lượt đã dùng và chỗ đang nghe dở của từng bài, giữ khi học sinh chuyển sang bài khác rồi quay lại (số lượt vẫn do server quyết định). */
const progress = new Map<string, { plays: number; unfinished: Unfinished | null }>();

/**
 * Bài nghe: ưu tiên file audio; khi chưa có file thì trình duyệt đọc lời thoại
 * bằng giọng máy (tạm thời). Số lượt nghe do server đếm và giới hạn.
 */
export function ListeningPlayer({ attemptId, groupId, maxPlays, initialPlays, hasAudioFile, endpoint }: Props) {
  const key = `${attemptId}:${groupId}`;
  const [plays, setPlays] = useState(() => Math.max(initialPlays, progress.get(key)?.plays ?? 0));
  const [state, setState] = useState<"idle" | "loading" | "playing">("idle");
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  // Lượt nghe chưa xong (mạng lỗi, máy tự dừng): nghe tiếp mà không mất thêm lượt
  const [unfinished, setUnfinished] = useState<Unfinished | null>(() => progress.get(key)?.unfinished ?? null);
  const left = maxPlays === null ? Infinity : maxPlays - plays;

  function speakLines(text: string) {
    return new Promise<void>((resolve) => {
      if (!("speechSynthesis" in window)) {
        setError("Trình duyệt không hỗ trợ đọc bài nghe. Hãy dùng Chrome hoặc Edge.");
        return resolve();
      }
      const synth = window.speechSynthesis;
      synth.cancel();
      const voices = synth.getVoices().filter((v) => v.lang.startsWith("en"));
      const speakers = new Map<string, number>();
      const lines = text.split("\n").filter(Boolean);
      lines.forEach((line, i) => {
        const m = line.match(/^([^:]{1,20}):\s*(.*)$/);
        const who = m?.[1] ?? "";
        const said = m?.[2] ?? line;
        if (!speakers.has(who)) speakers.set(who, speakers.size);
        const idx = speakers.get(who)!;
        const u = new SpeechSynthesisUtterance(said);
        u.lang = "en-GB";
        u.rate = 0.92;
        u.pitch = idx % 2 === 0 ? 1 : 1.25;
        if (voices.length) u.voice = voices[idx % voices.length];
        if (i === lines.length - 1) {
          u.onend = () => resolve();
          u.onerror = () => resolve();
        }
        synth.speak(u);
      });
      if (!lines.length) resolve();
    });
  }

  async function playFile(url: string, at: number) {
    const el = audioRef.current!;
    const keep = (u: Unfinished | null) => {
      setUnfinished(u);
      progress.set(key, { plays: progress.get(key)?.plays ?? plays, unfinished: u });
    };
    keep({ url, at });
    // Máy tự dừng giữa chừng (có cuộc gọi, rút tai nghe): nghe tiếp từ chỗ dừng
    if (el.src !== new URL(url, location.href).href || el.error) el.src = url;
    if (Math.abs(el.currentTime - at) > 1) el.currentTime = at;
    const stopped = new Promise<void>((res, rej) => {
      el.onended = () => { keep(null); res(); };
      el.onpause = () => { if (!el.ended) { keep({ url, at: el.currentTime }); res(); } };
      el.onerror = () => rej(new Error("audio"));
    });
    stopped.catch(() => {}); // lỗi tải báo qua play() trước thì không để sót lỗi chưa xử lý
    el.ontimeupdate = () => { if (!el.paused) progress.set(key, { plays: progress.get(key)?.plays ?? plays, unfinished: { url, at: el.currentTime } }); };
    await el.play();
    setState("playing");
    await stopped;
  }

  async function play() {
    setError(null);
    setState("loading");
    try {
      if (unfinished) return await playFile(unfinished.url, unfinished.at);
      const r = await apiFetch<{ playsUsed: number; audioUrl: string | null; ttsText: string | null }>(endpoint ?? `/api/v1/attempts/${attemptId}/listen`, {
        method: "POST",
        json: { groupId },
      });
      setPlays(r.playsUsed);
      progress.set(key, { plays: r.playsUsed, unfinished: null });
      if (r.audioUrl && audioRef.current) {
        await playFile(r.audioUrl, 0);
      } else if (r.ttsText) {
        setState("playing");
        await speakLines(r.ttsText);
      }
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Không phát được bài nghe. Em kiểm tra mạng rồi bấm nghe lại, không mất thêm lượt.");
    } finally {
      setState("idle");
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 p-4" data-testid="listening-player">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-bold text-aurora-blue">
          <Headphones className="h-5 w-5" aria-hidden /> Bài nghe • {maxPlays === null ? "nghe không giới hạn" : <>còn <span data-testid="plays-left">{left}</span>/{maxPlays} lượt</>}
        </span>
        <button type="button" onClick={play} disabled={state !== "idle" || (left <= 0 && !unfinished)} className="btn-primary px-4 py-2 text-xs">
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
          {state === "playing" ? "Đang phát…" : unfinished && state === "idle" ? (unfinished.at > 0 ? "Nghe tiếp" : "Nghe lại") : left <= 0 ? "Đã hết lượt nghe" : `Nghe (lần ${plays + 1})`}
        </button>
      </div>
      <audio ref={audioRef} className="hidden" preload="none" />
      {!hasAudioFile && <p className="text-[11px] text-ink-muted">Bản thử nghiệm: bài nghe đọc bằng giọng máy của trình duyệt. File audio thu âm sẽ thay thế khi có.</p>}
      {error && <p role="alert" className="text-xs font-semibold text-error">{error}</p>}
    </div>
  );
}
