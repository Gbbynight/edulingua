/**
 * Linh vật "Hồi" (v0.12.0) – bông hoa hồi tám cánh, đặc sản Lạng Sơn.
 * Hình vẽ thuần SVG (vài trăm byte), không dùng ảnh. Dữ liệu ở đây là hình học thuần để test được.
 */

export const MASCOT_STATES = ["welcome", "learning", "thinking", "correct", "encourage", "complete", "celebrate"] as const;
export type MascotState = (typeof MASCOT_STATES)[number];

/** Đường SVG của ngôi sao n cánh (bán kính ngoài R, trong r), tâm (cx, cy). */
export function starPath(cx: number, cy: number, R: number, r: number, n = 8): string {
  const parts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const a = (Math.PI / n) * i - Math.PI / 2;
    const rr = i % 2 ? r : R;
    parts.push(`${i ? "L" : "M"}${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`);
  }
  return parts.join("") + "Z";
}

type Face = { eyesFill: string; eyesLine: string; mouth: string; mouthFill: boolean };

const DOT = "M48 58a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M64 58a4 4 0 1 0 8 0a4 4 0 1 0 -8 0";
const UP = "M49 54a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0M65 54a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0";
const ARC = "M47 59q5 -6 10 0M63 59q5 -6 10 0";

/** Nét mặt theo từng trạng thái (hệ tọa độ 120×120). */
export const MASCOT_FACE: Record<MascotState, Face> = {
  welcome: { eyesFill: "", eyesLine: ARC, mouth: "M53 69q7 6 14 0", mouthFill: false },
  learning: { eyesFill: DOT, eyesLine: "", mouth: "M55 70q5 3 10 0", mouthFill: false },
  thinking: { eyesFill: UP, eyesLine: "", mouth: "M55 71h10", mouthFill: false },
  correct: { eyesFill: "", eyesLine: ARC, mouth: "M52 67q8 11 16 0z", mouthFill: true },
  encourage: { eyesFill: DOT, eyesLine: "", mouth: "M54 71q6 3 12 0", mouthFill: false },
  complete: { eyesFill: "", eyesLine: ARC, mouth: "M53 68q7 8 14 0", mouthFill: false },
  celebrate: { eyesFill: "", eyesLine: ARC, mouth: "M51 66q9 12 18 0z", mouthFill: true },
};

/** Tên trạng thái bằng tiếng Việt – dùng làm nhãn cho trình đọc màn hình khi linh vật mang nghĩa. */
export const MASCOT_LABEL: Record<MascotState, string> = {
  welcome: "Hồi chào em",
  learning: "Hồi đang học cùng em",
  thinking: "Hồi đang suy nghĩ",
  correct: "Hồi vui vì em trả lời đúng",
  encourage: "Hồi động viên em",
  complete: "Hồi chúc mừng em hoàn thành",
  celebrate: "Hồi chúc mừng thành tích của em",
};

export const MASCOT_BODY = starPath(60, 62, 54, 30, 8);
export const MASCOT_INNER = starPath(60, 62, 40, 30, 8);
