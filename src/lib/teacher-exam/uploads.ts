import { fold } from "./blocks";
import type { FileRole } from "./model";

/** Giới hạn file tải lên – dùng chung cho trình duyệt (báo sớm) và máy chủ (kiểm tra thật). */
export const PART_BYTES = 1_000_000;
const MB = 1024 * 1024;
export const LIMITS = { doc: 15 * MB, audio: 40 * MB, /** Dưới 4,5 MB, mức Vercel cho một lần trả dữ liệu. */ image: 4 * MB, filesPerExam: 30, perExam: 150 * MB, perTeacher: 250 * MB } as const;
export const ACCEPT = ".docx,.mp3,.wav,.m4a,.png,.jpg,.jpeg,.webp,.gif";
export type FileFamily = "doc" | "audio" | "image";
export const familyOfRole = (r: FileRole): FileFamily => (r === "AUDIO" ? "audio" : r === "IMAGE" ? "image" : "doc");
export const familyOfName = (name: string): FileFamily | null => (/\.docx$/i.test(name) ? "doc" : /\.(mp3|wav|m4a)$/i.test(name) ? "audio" : /\.(png|jpe?g|webp|gif)$/i.test(name) ? "image" : null);
export const fmtSize = (n: number) => (n >= MB ? `${(n / MB).toFixed(1).replace(".", ",")} MB` : `${Math.max(1, Math.round(n / 1024))} KB`);

/** Lời hướng dẫn khi chọn file chưa đọc được. Trả về null nếu file dùng được. */
export function fileProblem(name: string, size: number): string | null {
  if (/\.doc$/i.test(name)) return "File Word đời cũ (.doc). Cách làm: mở file bằng Word, chọn Tệp (File) → Lưu thành (Save As) → Word Document (*.docx), rồi tải file mới lên. Hoặc dùng cách “Sao chép và dán”.";
  if (/\.(docm|dotm)$/i.test(name)) return "File Word có macro. Để an toàn, hãy lưu lại thành Word Document (*.docx) rồi tải lên.";
  if (/\.pdf$/i.test(name)) return "Hệ thống chưa đọc được file PDF đủ chính xác. Cách làm: mở file PDF bằng Word (Word sẽ tự chuyển đổi), xem lại rồi lưu thành .docx. Với PDF chụp từ máy quét, hãy gõ lại hoặc xin file Word gốc.";
  const fam = familyOfName(name);
  if (!fam) return "Loại file này chưa dùng được. Hãy chọn file Word (.docx), file nghe (.mp3, .wav, .m4a) hoặc hình ảnh (.png, .jpg).";
  if (!size) return "File này trống.";
  if (size > LIMITS[fam]) return `File lớn quá mức cho phép (tối đa ${fmtSize(LIMITS[fam])}, file này ${fmtSize(size)}).${fam === "audio" ? " Hãy cắt bớt hoặc lưu lại dạng .mp3 dung lượng nhỏ hơn." : ""}`;
  return null;
}

/** Đoán loại file theo tên; giáo viên đổi được. */
const IMAGE_RE = /\.(?:png|jpe?g|webp|gif)$/i;
const AUDIO_RE = /\.(?:mp3|wav|m4a)$/i;
export function roleByName(fileName: string): FileRole {
  const f = fold(fileName).replace(/[_\-.]+/g, " ");
  if (AUDIO_RE.test(fileName)) return "AUDIO";
  if (IMAGE_RE.test(fileName)) return "IMAGE";
  if (/scrip|transcript|loi (?:bai )?nghe|kich ban/.test(f)) return "SCRIPT";
  if (/huong dan cham|hdc|\brubric|bieu diem/.test(f)) return "GUIDE";
  if (/dap an|\bda\b|dapan|answer|\bkeys?\b|loi giai/.test(f) && !/^de (?:thi )?(?:va|kem|co) dap an|de (?:va|\+|kem|co) (?:dap an|da)\b/.test(f)) return "ANSWER";
  return "EXAM";
}
