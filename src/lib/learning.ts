/**
 * Thuật toán thuần (không phụ thuộc DB) – được kiểm thử đơn vị.
 */

export const APP_TIMEZONE = "Asia/Ho_Chi_Minh";

/** Ngày lịch (YYYY-MM-DD) theo giờ Việt Nam. */
export function localDate(d: Date = new Date(), timeZone = APP_TIMEZONE): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

/**
 * Chuỗi ngày học liên tục tính đến hôm nay (hoặc hôm qua nếu hôm nay chưa học).
 * `days` là danh sách ngày (YYYY-MM-DD) có hoạt động học tập thật.
 */
export function computeStreak(days: Iterable<string>, today: string): number {
  const set = new Set(days);
  let cursor = set.has(today) ? today : addDays(today, -1);
  let streak = 0;
  while (set.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

/** Bảy ngày của tuần này (Thứ Hai → Chủ nhật): ngày nào có học thật, ngày nào là hôm nay. */
export function weekDays(days: Iterable<string>, today: string) {
  const set = new Set(days);
  const fromMonday = (new Date(`${today}T00:00:00Z`).getUTCDay() + 6) % 7;
  return ["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((label, i) => {
    const date = addDays(today, i - fromMonday);
    return { label, date, studied: set.has(date), today: i === fromMonday };
  });
}

/** Lặp lại ngắt quãng theo BRD 5.1: 1 → 3 → 7 → 30 ngày. */
export const SRS_INTERVALS_DAYS = [1, 3, 7, 30] as const;

export function nextReview(stage: number, remembered: boolean, from: Date = new Date()): { stage: number; nextReviewAt: Date } {
  const nextStage = remembered ? Math.min(stage + 1, SRS_INTERVALS_DAYS.length - 1) : 0;
  const days = SRS_INTERVALS_DAYS[nextStage];
  return { stage: nextStage, nextReviewAt: new Date(from.getTime() + days * 86_400_000) };
}

/** Thời điểm ôn tập đầu tiên khi vừa lưu từ: sau 1 ngày. */
export function firstReviewAt(from: Date = new Date()): Date {
  return new Date(from.getTime() + SRS_INTERVALS_DAYS[0] * 86_400_000);
}

/** Chỉ cho phép chuyển hướng nội bộ (chống open-redirect). */
export function safeNextPath(next: unknown): string | null {
  if (typeof next !== "string") return null;
  if (!next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return null;
  if (next.length > 200) return null;
  return next;
}

const JOIN_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // bỏ ký tự dễ nhầm 0/O, 1/I

export function generateJoinCode(randomBytes: Uint8Array): string {
  let out = "";
  for (let i = 0; i < 8; i++) out += JOIN_ALPHABET[randomBytes[i] % JOIN_ALPHABET.length];
  return out;
}

/** Năm học hiện tại theo lịch Việt Nam (tháng 8 trở đi là năm học mới). */
export function currentSchoolYear(d: Date = new Date()): string {
  const y = Number(localDate(d).slice(0, 4));
  const m = Number(localDate(d).slice(5, 7));
  return m >= 8 ? `${y}-${y + 1}` : `${y - 1}-${y}`;
}

/** Tên gọi thân mật kiểu Việt Nam: 2 âm tiết cuối khi họ tên có ≥ 3 âm tiết ("Lê Minh Anh" → "Minh Anh"). */
export function callName(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 3) return parts.slice(-2).join(" ");
  return parts[parts.length - 1] ?? "";
}

const WEEKDAY_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];

/** Định dạng hạn nộp: "T6 20/12 • 20:00" theo giờ Việt Nam. */
export function formatDue(d: Date, timeZone = APP_TIMEZONE): string {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "short", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false })
      .formatToParts(d)
      .map((p) => [p.type, p.value]),
  );
  const idx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
  return `${WEEKDAY_VI[idx]} ${parts.day}/${parts.month} • ${parts.hour}:${parts.minute}`;
}

/** Thời điểm đã qua so với hiện tại (dùng trong Server Component). */
export function isPast(d: Date, now: number = Date.now()): boolean {
  return d.getTime() <= now;
}
