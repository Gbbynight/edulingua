"use client";
import { useState, useSyncExternalStore } from "react";
import { Volume2, Snail } from "lucide-react";
import { speakEnglish } from "@/lib/speech";

/**
 * Text-to-Speech bằng Web Speech API của trình duyệt (miễn phí, chạy trên máy
 * học sinh). Đây là giọng máy – KHÔNG phải audio người bản xứ thu âm; audio
 * mẫu chuẩn sẽ được bổ sung ở Giai đoạn 4.
 */
const noop = () => () => {};

export function SpeakButton({ text, rate = 1, accent = "en-GB", label, touch = false }: { text: string; rate?: number; accent?: "en-GB" | "en-US"; label?: string; /** Nút cao 44px cho màn hình chạm */ touch?: boolean }) {
  const supported = useSyncExternalStore(
    noop,
    () => "speechSynthesis" in window,
    () => null,
  );
  const [speaking, setSpeaking] = useState(false);

  function speak() {
    if (!supported) return;
    setSpeaking(true);
    speakEnglish(text, { rate, accent, onEnd: () => setSpeaking(false) });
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
      className={`inline-flex items-center gap-1 rounded-lg border font-bold ${touch ? "h-11 px-3 text-xs" : "h-8 px-2 text-[11px]"} transition disabled:cursor-not-allowed disabled:opacity-40 ${
        speaking ? "border-accent-orange bg-orange-50 text-accent-orange" : "border-slate-200 bg-white text-ink-muted hover:border-accent-orange hover:text-accent-orange"
      }`}
    >
      {slow ? <Snail className="h-3.5 w-3.5" aria-hidden /> : <Volume2 className="h-3.5 w-3.5" aria-hidden />}
      {slow ? "0.7x" : "1.0x"}
    </button>
  );
}
