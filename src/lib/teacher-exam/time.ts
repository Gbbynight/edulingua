/** Giờ Việt Nam cho ô chọn ngày giờ: không phụ thuộc múi giờ của máy. */
export const toLocalInput = (d: Date | string | null): string => (d ? new Date(new Date(d).getTime() + 7 * 3600_000).toISOString().slice(0, 16) : "");
export const fromLocalInput = (v: string): string | null => {
  const d = v ? new Date(`${v}:00+07:00`) : null;
  return d && Number.isFinite(d.getTime()) ? d.toISOString() : null;
};
const fmt = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" });
export const viTime = (d: Date | string | null | undefined): string => (d ? fmt.format(new Date(d)) : "");
