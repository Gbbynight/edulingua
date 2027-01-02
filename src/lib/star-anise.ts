/** Bông hoa hồi tám cánh, đặc sản Lạng Sơn: hoa văn cho huy hiệu, lịch tuần và số chặng. Hình học thuần để kiểm thử được. */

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
