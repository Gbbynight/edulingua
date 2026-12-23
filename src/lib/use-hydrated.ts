"use client";
import { useSyncExternalStore } from "react";

const noop = () => () => {};

/**
 * false khi trang mới chỉ có HTML (chưa tải xong JS), true sau khi React đã gắn sự kiện.
 * Dùng để khóa nút gửi biểu mẫu trước khi JS sẵn sàng: nếu không, bấm sớm trên máy chậm sẽ làm
 * trình duyệt gửi biểu mẫu kiểu cũ (mất dữ liệu đã gõ, hoặc đưa dữ liệu lên thanh địa chỉ).
 */
export function useHydrated() {
  return useSyncExternalStore(noop, () => true, () => false);
}
