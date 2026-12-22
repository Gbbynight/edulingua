"use client";
import { useEffect, useState } from "react";

export const BANK_FLASH_EVENT = "bank-flash";

/**
 * Thông báo kết quả duyệt/sửa câu ở đầu trang. Câu vừa duyệt rời khỏi danh sách "Chờ duyệt" sau khi trang làm mới,
 * nên thông báo không thể nằm trong thẻ câu hỏi (sẽ biến mất cùng thẻ). Component này nằm ngoài danh sách nên giữ được.
 */
export function BankFlash() {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    const on = (e: Event) => setText((e as CustomEvent<string>).detail);
    window.addEventListener(BANK_FLASH_EVENT, on);
    return () => window.removeEventListener(BANK_FLASH_EVENT, on);
  }, []);
  return (
    <p role="status" aria-live="polite" className={text ? "rounded-xl bg-[#DDEFEC] p-3 text-sm font-bold text-[#0A524B]" : "sr-only"} data-testid="bank-flash">
      {text ?? ""}
    </p>
  );
}
