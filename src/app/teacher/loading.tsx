/**
 * Khung chờ hiển thị ngay khi chuyển trang; đồng thời giới hạn tải trước (prefetch) của Next.js
 * ở ranh giới này → không chạy truy vấn CSDL cho các trang chỉ được tải trước mà học sinh chưa mở.
 */
export default function Loading() {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-6 sm:px-6" role="status" aria-live="polite" aria-label="Đang tải">
      <div className="h-8 w-56 animate-pulse rounded-xl bg-slate-200 motion-reduce:animate-none" />
      <div className="h-40 animate-pulse rounded-3xl bg-slate-100 motion-reduce:animate-none" />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-slate-100 motion-reduce:animate-none" />)}
      </div>
      <span className="sr-only">Đang tải…</span>
    </div>
  );
}
