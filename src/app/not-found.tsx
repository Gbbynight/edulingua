import Link from "next/link";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-dvh items-center justify-center p-6">
      <div className="card max-w-md p-8 text-center">
        <Compass className="mx-auto h-12 w-12 text-aurora-teal" aria-hidden />
        <h1 className="mt-4 font-headline text-xl font-extrabold">Không tìm thấy trang</h1>
        <p className="mt-2 text-sm text-ink-muted">Đường dẫn không tồn tại hoặc bạn không có quyền xem nội dung này.</p>
        <Link href="/" className="btn-primary mt-6">Về trang chủ</Link>
      </div>
    </main>
  );
}
