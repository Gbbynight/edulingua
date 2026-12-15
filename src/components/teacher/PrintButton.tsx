"use client";
import { Printer } from "lucide-react";

/** In báo cáo hoặc "Lưu thành PDF" bằng hộp thoại in của trình duyệt. */
export function PrintButton() {
  return (
    <button type="button" onClick={() => window.print()} className="btn-ghost">
      <Printer className="h-4 w-4" aria-hidden /> In / Lưu PDF
    </button>
  );
}
