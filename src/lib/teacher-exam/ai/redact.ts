/**
 * Che thông tin cá nhân trước khi gửi nội dung đề ra dịch vụ AI.
 * Chỉ che dạng nhận ra chắc chắn; màn hình vẫn nhắc giáo viên tự xóa tên thật của học sinh.
 */
const RULES: [RegExp, string][] = [
  [/[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g, "[email đã che]"],
  [/(?<![\d.])(?:\+84|0)(?:[\s.-]?\d){8,10}(?!\d)/g, "[số điện thoại đã che]"],
  [/^([ \t]*(?:họ\s*(?:và|,)?\s*tên(?:\s+(?:học sinh|thí sinh|giáo viên))?|học sinh|thí sinh|giáo viên(?:\s+(?:ra đề|soạn|bộ môn))?|người (?:ra|soạn) đề|trường(?:\s+(?:thcs|tiểu học|th|ptdtbt))?|lớp|số báo danh|sbd)\s*[:：][ \t]*)(?=\S)(?![._…\s]+$).+$/gimu, "$1[đã che]"],
];
export function redact(s: string): { text: string; hidden: number } {
  let hidden = 0;
  let text = s;
  for (const [re, by] of RULES)
    text = text.replace(re, (_m: string, head?: unknown) => {
      hidden++;
      return by.startsWith("$1") ? `${typeof head === "string" ? head : ""}[đã che]` : by;
    });
  return { text, hidden };
}
/** Che mọi chuỗi trong một đối tượng. */
export function redactDeep<T>(v: T): { value: T; hidden: number } {
  let hidden = 0;
  const value = JSON.parse(JSON.stringify(v), (_k, x) => {
    if (typeof x !== "string") return x;
    const r = redact(x);
    hidden += r.hidden;
    return r.text;
  }) as T;
  return { value, hidden };
}
