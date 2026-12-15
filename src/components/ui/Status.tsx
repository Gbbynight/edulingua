import { Clock3, FlaskConical, Lock, CheckCircle2 } from "lucide-react";

const STATUS: Record<string, { label: string; cls: string; Icon: typeof Lock }> = {
  DRAFT: { label: "Đang biên soạn", cls: "bg-slate-100 text-slate-700 border-slate-200", Icon: Lock },
  IN_REVIEW: { label: "Chờ rà soát chuyên môn", cls: "bg-warning-container text-on-warning-container border-amber-200", Icon: Clock3 },
  PUBLISHED: { label: "Đã xuất bản", cls: "bg-success-container text-on-success-container border-emerald-200", Icon: CheckCircle2 },
  ARCHIVED: { label: "Lưu trữ", cls: "bg-slate-100 text-slate-500 border-slate-200", Icon: Lock },
};

export function ContentStatus({ status }: { status: string }) {
  const s = STATUS[status] ?? STATUS.DRAFT;
  return (
    <span className={`chip border ${s.cls}`}>
      <s.Icon className="h-3 w-3" aria-hidden />
      {s.label}
    </span>
  );
}

/** Ghi chú trung thực về chức năng chưa triển khai – không giả lập. */
export function PhaseNotice({ phase = 4, children }: { phase?: number; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-info/20 bg-info-container p-4 text-sm text-on-info-container">
      <FlaskConical className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <div>
        <p className="font-bold">Đang phát triển – Giai đoạn {phase}</p>
        <div className="mt-0.5 text-[13px] leading-relaxed">{children}</div>
      </div>
    </div>
  );
}
