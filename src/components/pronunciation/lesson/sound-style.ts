/** Màu theo thứ tự âm trong bài. Luôn đi kèm ký hiệu âm, không dùng riêng màu để phân biệt. */
export const SOUND_TEXT = ["text-ngoc-dam", "text-hoi-press", "text-thocam"];
export const SOUND_TOP = ["border-t-ngoc-dam", "border-t-hoi-press", "border-t-thocam"];
/** Ký hiệu trọng âm (●·) không đặt trong dấu gạch chéo. */
export const showSymbol = (s: string) => (s.includes("●") ? s : `/${s}/`);
