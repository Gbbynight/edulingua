"use client";
import { useRef, useState } from "react";
import { Headphones, Loader2, Volume2 } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";

type Props = { attemptId: string; groupId: string; maxPlays: number; initialPlays: number; hasAudioFile: boolean; endpoint?: string };

/**
 * Bài nghe: ưu tiên file audio; khi chưa có file thì trình duyệt đọc lời thoại
 * bằng giọng máy (tạm thời). Số lượt nghe do server đếm và giới hạn.
 */
export function ListeningPlayer({ attemptId, groupId, maxPlays, initialPlays, hasAudioFile, endpoint }: Props) {
  const [plays, setPlays] = useState(initialPlays);
  const [state, setState] = useState<"idle" | "loading" | "playing">("idle");
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  // File nghe tải lỗi giữa chừng: giữ đường dẫn để nghe lại mà không mất thêm lượt
  const [retryUrl, setRetryUrl] = useState<string | null>(null);
  const left = maxPlays - plays;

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

  async function playFile(url: string) {
    const el = audioRef.current!;
    setRetryUrl(url);
    el.src = url;
    const ended = new Promise<void>((res, rej) => {
      el.onended = () => res();
      el.onerror = () => rej(new Error("audio"));
    });
    ended.catch(() => {}); // lỗi tải báo qua play() trước thì không để sót lỗi chưa xử lý
    await el.play();
    setState("playing");
    await ended;
    setRetryUrl(null);
  }

  async function play() {
    setError(null);
    setState("loading");
    try {
      if (retryUrl) return await playFile(retryUrl);
      const r = await apiFetch<{ playsUsed: number; audioUrl: string | null; ttsText: string | null }>(endpoint ?? `/api/v1/attempts/${attemptId}/listen`, {
        method: "POST",
        json: { groupId },
      });
      setPlays(r.playsUsed);
      if (r.audioUrl && audioRef.current) {
        await playFile(r.audioUrl);
      } else if (r.ttsText) {
        setState("playing");
        await speakLines(r.ttsText);
      }
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Không phát được bài nghe. Em kiểm tra mạng rồi bấm “Nghe lại”, không mất thêm lượt.");
    } finally {
      setState("idle");
    }
  }

  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 p-4" data-testid="listening-player">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-bold text-aurora-blue">
          <Headphones className="h-5 w-5" aria-hidden /> Bài nghe • còn <span data-testid="plays-left">{left}</span>/{maxPlays} lượt
        </span>
        <button type="button" onClick={play} disabled={state !== "idle" || (left <= 0 && !retryUrl)} className="btn-primary px-4 py-2 text-xs">
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
          {state === "playing" ? "Đang phát…" : retryUrl && state === "idle" ? "Nghe lại" : left <= 0 ? "Đã hết lượt nghe" : `Nghe (lần ${plays + 1})`}
        </button>
      </div>
      <audio ref={audioRef} className="hidden" preload="none" />
      {!hasAudioFile && <p className="text-[11px] text-ink-muted">Bản thử nghiệm: bài nghe đọc bằng giọng máy của trình duyệt. File audio thu âm sẽ thay thế khi có.</p>}
      {error && <p role="alert" className="text-xs font-semibold text-error">{error}</p>}
    </div>
  );
}
