/**
 * Che thông tin cá nhân trước khi gửi nội dung đề ra dịch vụ AI, rồi trả lại đúng chỗ cũ khi nhận kết quả.
 * Chỉ che dạng nhận ra chắc chắn; màn hình vẫn nhắc giáo viên tự xóa tên thật của học sinh.
 */
const EMAIL = /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g;
const PHONE = /(?<![\d.])(?:\+84|0)(?:[\s.-]?\d){8,10}(?!\d)/g;
const LABELLED = /^([ \t]*(?:họ\s*(?:và|,)?\s*tên(?:\s+(?:học sinh|thí sinh|giáo viên))?|học sinh|thí sinh|giáo viên(?:\s+(?:ra đề|soạn|bộ môn))?|người (?:ra|soạn) đề|trường(?:\s+(?:thcs|tiểu học|th|ptdtbt))?|lớp|số báo danh|sbd)\s*[:：][ \t]*)(?=\S)(?![._…\s]+$)(.+)$/gimu;

/** Thay mỗi chỗ bằng ký hiệu riêng [[AN1]], [[AN2]]… `back` đưa chữ thật trở lại trong kết quả của AI. */
export function redactDeep<T>(v: T): { value: T; hidden: number; back: <R>(r: R) => R } {
  const kept: string[] = [];
  /** Chữ giống nhau dùng chung ký hiệu, để số điện thoại trong bài nghe và trong phương án vẫn khớp nhau. */
  const hide = (s: string) => `[[AN${kept.includes(s) ? kept.indexOf(s) + 1 : kept.push(s)}]]`;
  const one = (s: string) => s.replace(EMAIL, hide).replace(PHONE, hide).replace(LABELLED, (_m, label: string, rest: string) => label + hide(restore(rest)));
  const restore = (s: string) => s.replace(/\[\[AN(\d+)\]\]/g, (m, n: string) => kept[Number(n) - 1] ?? m);
  const deep = <R>(x: R, f: (s: string) => string): R => JSON.parse(JSON.stringify(x), (_k, y) => (typeof y === "string" ? f(y) : y)) as R;
  const value = deep(v, one);
  return { value, hidden: kept.length, back: (r) => deep(r, restore) };
}
