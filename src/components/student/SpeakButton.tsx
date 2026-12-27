"use client";
import { useState, useSyncExternalStore } from "react";
import { Volume2, Snail } from "lucide-react";

/**
 * Text-to-Speech bằng Web Speech API của trình duyệt (miễn phí, chạy trên máy
 * học sinh). Đây là giọng máy – KHÔNG phải audio người bản xứ thu âm; audio
 * mẫu chuẩn sẽ được bổ sung ở Giai đoạn 4.
 */
const noop = () => () => {};

export function SpeakButton({ text, rate = 1, accent = "en-GB", label }: { text: string; rate?: number; accent?: "en-GB" | "en-US"; label?: string }) {
  const supported = useSyncExternalStore(
    noop,
    () => "speechSynthesis" in window,
    () => null,
  );
  const [speaking, setSpeaking] = useState(false);

  function speak() {
    if (!supported) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = accent;
    u.rate = rate;
    const voice = synth.getVoices().find((v) => v.lang === accent) ?? synth.getVoices().find((v) => v.lang.startsWith("en"));
    if (voice) u.voice = voice;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    synth.speak(u);
  }

  const slow = rate < 1;
  const title = supported === false ? "Trình duyệt này không hỗ trợ đọc phát âm" : `${label ?? (slow ? "Nghe chậm" : "Nghe")} (${accent === "en-GB" ? "Anh-Anh" : "Anh-Mỹ"}, giọng máy)`;
  return (
    <button
      type="button"
      onClick={speak}
      disabled={supported === false}
      title={title}
      aria-label={`${slow ? "0.7x" : "1.0x"} – ${title}: ${text}`}
      className={`inline-flex h-8 items-center gap-1 rounded-lg border px-2 text-[11px] font-bold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        speaking ? "border-accent-orange bg-orange-50 text-accent-orange" : "border-slate-200 bg-white text-ink-muted hover:border-accent-orange hover:text-accent-orange"
      }`}
    >
      {slow ? <Snail className="h-3.5 w-3.5" aria-hidden /> : <Volume2 className="h-3.5 w-3.5" aria-hidden />}
      {slow ? "0.7x" : "1.0x"}
    </button>
  );
}
