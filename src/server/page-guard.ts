import { notFound } from "next/navigation";
import { ApiError } from "./http";

/** Trang: lỗi 404 của nghiệp vụ (không tồn tại hoặc không có quyền) hiện trang "không tìm thấy". */
export async function orNotFound<T>(p: Promise<T>): Promise<T> {
  try {
    return await p;
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) notFound();
    throw e;
  }
}
