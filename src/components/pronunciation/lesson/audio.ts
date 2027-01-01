import { speakEnglish } from "@/lib/speech";

let current: HTMLAudioElement | null = null;
let stopCurrent: (() => void) | null = null;

/** Phát file nghe của bài; không tải được file thì dùng giọng đọc của trình duyệt. onEnd luôn được gọi một lần; onError khi không nghe được bằng cả hai cách. */
export function playClip(src: string, text: string, { slow = false, onEnd, onError }: { slow?: boolean; onEnd?: () => void; onError?: () => void } = {}) {
  stopClip();
  const audio = new Audio(src);
  let over = false;
  const finish = () => {
    if (over) return;
    over = true;
    if (current === audio) { current = null; stopCurrent = null; }
    onEnd?.();
  };
  let fellBack = false;
  const fallback = () => {
    if (over || fellBack) return;
    fellBack = true;
    speakEnglish(text, { rate: slow ? 0.7 : 0.9, onEnd: finish, onError });
  };
  current = audio;
  stopCurrent = () => { audio.pause(); if (fellBack) window.speechSynthesis?.cancel(); finish(); };
  audio.playbackRate = slow ? 0.7 : 1;
  audio.onended = finish;
  audio.onerror = fallback;
  // AbortError: bị lượt nghe khác thay, không phải lỗi
  audio.play().catch((e: DOMException) => { if (e.name !== "AbortError") fallback(); });
}

export function stopClip() {
  stopCurrent?.();
}
