/** Hiện ngay khi bấm "Bắt đầu làm bài" trong lúc máy chủ chuẩn bị đề. */
export default function ExamLoading() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50" role="status" aria-live="polite" data-testid="exam-loading">
      <div className="h-16 bg-slate-900" />
      <div className="h-10 bg-slate-800" />
      <div className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <p className="text-sm font-semibold text-ink-muted">Đang mở phòng thi…</p>
          {[0, 1, 2].map((i) => (
            <div key={i} className="card flex flex-col gap-3 p-5">
              <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200 motion-reduce:animate-none" />
              <div className="grid grid-cols-2 gap-2">
                {[0, 1, 2, 3].map((j) => <div key={j} className="h-10 animate-pulse rounded-xl bg-slate-100 motion-reduce:animate-none" />)}
              </div>
            </div>
          ))}
        </div>
        <div className="hidden h-64 animate-pulse rounded-2xl bg-slate-100 motion-reduce:animate-none lg:col-span-4 lg:block" />
      </div>
    </div>
  );
}
