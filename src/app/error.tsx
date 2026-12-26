"use client";
import Link from "next/link";
import { startTransition, useEffect } from "react";
import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { Hoi } from "@/components/brand/Hoi";

/**
 * Trang báo lỗi thân thiện (v0.12) khi một trang gặp sự cố ở máy chủ, ví dụ mất kết nối CSDL.
 * Không hiển thị thông tin kỹ thuật cho học sinh; chỉ ghi mã tham chiếu (digest) để thầy cô báo lại cho quản trị.
 */
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    console.error("[trang lỗi]", error.digest ?? "");
  }, [error]);
  return (
    <main id="main" className="flex min-h-[70dvh] items-center justify-center p-6">
      <div className="card flex max-w-md flex-col items-center gap-3 p-8 text-center" role="alert">
        <Hoi state="encourage" size={80} />
        <h1 className="font-headline text-2xl font-bold">Trang chưa tải được</h1>
        <p className="text-base text-ink-muted">Hệ thống đang gặp trục trặc hoặc mạng chập chờn. Bài làm và tiến độ đã lưu không bị mất. Em thử tải lại sau ít phút nhé.</p>
        {error.digest && <p className="text-sm text-ink-muted">Mã tham chiếu: <span className="font-mono">{error.digest}</span></p>}
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          <button type="button" onClick={() => startTransition(() => { router.refresh(); reset(); })} className="btn-quest"><RotateCcw className="h-5 w-5" aria-hidden /> Thử lại</button>
          <Link href="/" className="btn-ghost">Về trang chủ</Link>
        </div>
      </div>
    </main>
  );
}
