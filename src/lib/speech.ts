/**
 * Đọc tiếng Anh bằng Web Speech API của trình duyệt (giọng máy, không phải bản thu của người bản xứ).
 * onError: máy không có giọng tiếng Anh hoặc đọc lỗi (không tính trường hợp bị lượt đọc khác thay thế).
 */
export function speakEnglish(text: string, opts: { rate?: number; accent?: "en-GB" | "en-US"; onEnd?: () => void; onError?: () => void } = {}) {
  const { rate = 1, accent = "en-GB", onEnd, onError } = opts;
  const synth = window.speechSynthesis;
  if (!synth) { // trình duyệt không có giọng đọc
    onEnd?.();
    onError?.();
    return;
  }
  synth.cancel();
  const voices = synth.getVoices();
  const lang = (v: SpeechSynthesisVoice) => v.lang.replace("_", "-"); // một số máy Android ghi en_GB
  const voice = voices.find((v) => lang(v) === accent) ?? voices.find((v) => lang(v).startsWith("en"));
  if (onError && voices.length > 0 && !voice) {
    onEnd?.();
    onError();
    return;
  }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = accent;
  u.rate = rate;
  if (voice) u.voice = voice;
  u.onend = () => onEnd?.();
  u.onerror = (e) => {
    onEnd?.();
    if (e.error !== "canceled" && e.error !== "interrupted") onError?.();
  };
  synth.speak(u);
}
