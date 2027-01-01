/** Số bộ đề tối đa trong một yêu cầu phát hành; nhiều hơn thì giao diện tự chia thành nhiều yêu cầu. */
export const MAX_BULK_PUBLISH = 100;

/** Số file tối đa mỗi lần chọn để nhập. */
export const MAX_BULK_FILES = 200;

/** Trạng thái được phát hành hàng loạt (đề lưu trữ phải khôi phục từng đề trước). */
export const isPublishable = (r: { status: string; questions: number }) => (r.status === "DRAFT" || r.status === "IN_REVIEW") && r.questions > 0;

export type BulkPreview = { code: string; codeExists: boolean; replaceable: boolean; update: { errors: string[]; changed: boolean; questions: number; added: number; listeningOnly: boolean; addedMinutes: number } | null; total: number; kept: number };

/**
 * Nhập nhiều file tạo đề MỚI, hoặc chỉ THÊM phần Nghe vào đề đã có (`addListening`) khi mọi câu cũ trong file khớp hẳn với đề.
 * Các thay đổi khác của đề đã có thì bỏ qua và hướng dẫn chọn riêng file đó để xem trước, xác nhận.
 */
export function classifyBulkPreview(p: BulkPreview): { ready: boolean; same: boolean; addListening?: boolean; note: string } {
  if (p.codeExists) {
    if (p.update && p.update.errors.length === 0 && !p.update.changed) return { ready: false, same: true, note: "Đã có, giống hệt – bỏ qua." };
    if (p.update && p.update.errors.length === 0 && p.update.listeningOnly) return { ready: true, same: false, addListening: true, note: `Đề đã có. Sẽ thêm ${p.update.added} câu nghe${p.update.addedMinutes > 0 ? `, thời gian làm bài thêm ${p.update.addedMinutes} phút` : ""}; câu hỏi và kết quả cũ giữ nguyên.` };
    return { ready: false, same: false, note: "Mã đề đã có, nội dung khác – bỏ qua. Chọn riêng file này để thay hoặc cập nhật." };
  }
  if (p.kept === 0) return { ready: false, same: false, note: "Mọi câu đều trùng với câu đã có – bỏ qua." };
  const dup = p.total - p.kept;
  return { ready: true, same: false, note: dup > 0 ? `Sẽ nhập ${p.kept}/${p.total} câu, bỏ ${dup} câu trùng.` : `Sẽ nhập ${p.kept} câu.` };
}

export function chunk<T>(items: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size));
  return out;
}
