"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Nút cho thao tác quan trọng (xóa, khóa tài khoản, lưu trữ…): bấm lần đầu hiện câu hỏi xác nhận ngay tại chỗ,
 * bấm "Xác nhận" mới thực hiện. Không dùng hộp thoại của trình duyệt (dễ bị bấm nhầm, khó dùng trên điện thoại).
 * Esc hoặc "Hủy" để bỏ qua. Nút xác nhận có data-testid `${testId}-confirm`.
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
  const confirmRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (asking) confirmRef.current?.focus();
  }, [asking]);
  if (!asking) {
    return (
      <button type="button" disabled={disabled} onClick={() => setAsking(true)} className={className} data-testid={testId} aria-label={ariaLabel}>
        {children}
      </button>
    );
  }
  return (
    <span role="group" aria-label={question} className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#FDF0E6] px-2 py-1" onKeyDown={(e) => e.key === "Escape" && setAsking(false)}>
      <span className="text-sm font-semibold text-[#6B2C08]">{question}</span>
      <button
        ref={confirmRef}
        type="button"
        disabled={disabled}
        onClick={async () => {
          setAsking(false);
          await onConfirm();
        }}
        className="inline-flex min-h-11 items-center rounded-xl bg-[#8F2A0B] px-3 text-sm font-bold text-white disabled:opacity-60"
        data-testid={testId ? `${testId}-confirm` : undefined}
      >
        {confirmLabel}
      </button>
      <button type="button" onClick={() => setAsking(false)} className="inline-flex min-h-11 items-center rounded-xl px-3 text-sm font-bold text-ink underline-offset-4 hover:underline">
        Hủy
      </button>
    </span>
  );
}
