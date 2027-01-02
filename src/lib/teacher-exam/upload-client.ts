import { apiFetch, ClientApiError } from "@/lib/client-api";
import { newUploadId, sendParts, sha256Hex } from "@/lib/chunked-upload";
import type { ExamFileView } from "@/server/services/teacher-exam.service";
import type { FileRole } from "./model";

/** Tải một file lên kho riêng của đề: cắt phần 1 MB, tự gửi lại phần lỗi khi mạng chập chờn. */
export async function uploadExamFile(examId: string, file: File, opts: { role?: FileRole; onProgress?: (ratio: number) => void } = {}): Promise<ExamFileView> {
  let data: Uint8Array;
  try {
    data = new Uint8Array(await file.arrayBuffer());
  } catch {
    throw new ClientApiError(0, "READ", "Không đọc được file trên máy. File có thể đã bị đổi chỗ hoặc đang mở ở chương trình khác.");
  }
  const sha256 = await sha256Hex(data);
  const base = `/api/v1/teacher/exams/${examId}/files`;
  for (let attempt = 0; ; attempt++) {
    const uploadId = newUploadId();
    const total = Math.max(1, Math.ceil(data.length / 1_000_000));
    await sendParts(data, async (index, body) => void (await apiFetch(`${base}/parts?uploadId=${uploadId}&index=${index}&total=${total}`, { method: "PUT", body: body.slice().buffer as ArrayBuffer })), { onProgress: (d, t) => opts.onProgress?.((d / t) * 0.95) });
    try {
      const r = await finish(base, { uploadId, total, sha256, name: file.name, ...(opts.role ? { role: opts.role } : {}) });
      opts.onProgress?.(1);
      return r.file;
    } catch (e) {
      if (attempt < 1 && e instanceof ClientApiError && (e.code === "MISSING_PARTS" || e.code === "CHECKSUM")) continue;
      throw e;
    }
  }
}

/** Gọi lại an toàn: máy chủ nhận ra file đã lưu theo mã SHA-256. */
async function finish(base: string, json: object) {
  for (let i = 0; ; i++) {
    try {
      return await apiFetch<{ file: ExamFileView }>(base, { method: "POST", json });
    } catch (e) {
      if (i >= 2 || !(e instanceof ClientApiError) || (e.status !== 0 && e.status < 500)) throw e;
      await new Promise((r) => setTimeout(r, 800 * 2 ** i));
    }
  }
}
export const errorText = (e: unknown) => (e instanceof ClientApiError ? (Object.values(e.details ?? {})[0] ?? e.message) : "Có lỗi xảy ra, hãy thử lại.");
