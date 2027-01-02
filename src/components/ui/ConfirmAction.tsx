"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Nút cho thao tác quan trọng (xóa, khóa tài khoản, lưu trữ…): bấm lần đầu hiện câu hỏi xác nhận ngay tại chỗ,
 * bấm "Xác nhận" mới thực hiện. Không dùng hộp thoại của trình duyệt (dễ bị bấm nhầm, khó dùng trên điện thoại).
 *
 * - Esc hoặc "Hủy" để bỏ qua; con trỏ bàn phím đặt sẵn ở "Hủy" (an toàn khi bấm Enter liên tiếp).
 * - Trong lúc chờ `onConfirm` (mạng chậm): khóa cả hai nút, hiện "Đang xử lý…", bấm lặp không gửi thêm yêu cầu.
 * - Xong: đóng câu hỏi, trả con trỏ về nút ban đầu. Lỗi (onConfirm ném lỗi): giữ câu hỏi, báo lỗi, cho thử lại.
 *   Trang gọi tự bắt lỗi và hiện thông báo riêng thì câu hỏi đóng lại như khi xong (thông báo lỗi do trang gọi hiển thị).
 * - Nút xác nhận có data-testid `${testId}-confirm`.
 */
export function ConfirmAction({
  question,
  confirmLabel,
  onConfirm,
  disabled,
  className,
  testId,
  ariaLabel,
  children,
}: {
  question: string;
  confirmLabel: string;
  onConfirm: () => void | Promise<void>;
  disabled?: boolean;
  className: string;
  testId?: string;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const [asking, setAsking] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const running = useRef(false); // chặn bấm lặp ngay cả trước khi React kịp vẽ lại
  const cancelRef = useRef<HTMLButtonElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const wasAsking = useRef(false);
  useEffect(() => {
    if (asking) cancelRef.current?.focus();
    else if (wasAsking.current) triggerRef.current?.focus();
    wasAsking.current = asking;
  }, [asking]);
  // Nút bị khóa lúc chờ làm mất con trỏ → đặt lại vào nút xác nhận để bấm lại / Esc vẫn dùng được.
  // Chạy trong effect để chắc chắn nút đã mở khóa (requestAnimationFrame có lúc chạy trước khi React vẽ lại).
  useEffect(() => {
    if (failed && !pending) confirmRef.current?.focus();
  }, [failed, pending]);

  async function confirm() {
    if (running.current) return;
    running.current = true;
    setPending(true);
    setFailed(false);
    try {
      await onConfirm();
      setAsking(false);
    } catch {
      setFailed(true);
      running.current = false;
      setPending(false);
      return;
    }
    running.current = false;
    setPending(false);
  }

  if (!asking) {
    return (
      <button ref={triggerRef} type="button" disabled={disabled} onClick={() => setAsking(true)} className={className} data-testid={testId} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }
  return (
    <span
      role="group"
      aria-label={question}
      aria-busy={pending}
      className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#FDF0E6] px-2 py-1"
      onKeyDown={(e) => e.key === "Escape" && !pending && setAsking(false)}
      data-testid={testId ? `${testId}-group` : undefined}
    >
      <span className="text-sm font-semibold text-[#6B2C08]">{question}</span>
      <button
        ref={confirmRef}
        type="button"
        disabled={pending}
        onClick={() => void confirm()}
        className="inline-flex min-h-11 items-center rounded-xl bg-[#8F2A0B] px-3 text-sm font-bold text-white disabled:opacity-70"
        data-testid={testId ? `${testId}-confirm` : undefined}
      >
        {pending ? "Đang xử lý…" : confirmLabel}
      </button>
      <button ref={cancelRef} type="button" disabled={pending} onClick={() => setAsking(false)} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-bold text-ink underline-offset-4 hover:underline disabled:opacity-50">
        Hủy
      </button>
      {failed && (
        <span role="alert" className="w-full text-sm font-semibold text-[#8F2A0B]" data-testid={testId ? `${testId}-error` : undefined}>
          Chưa thực hiện được. Kiểm tra mạng rồi bấm lại.
        </span>
      )}
    </span>
  );
}
