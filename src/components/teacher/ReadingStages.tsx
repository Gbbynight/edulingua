import { BookOpen, Eye, Headphones, Mic, ClipboardCheck, Check, Minus } from "lucide-react";

type Stages = {
  opened: boolean;
  viewed: { count: number; total: number; all: boolean };
  listened: { count: number; total: number; all: boolean };
  practiced: { sentences: number; recordings: number };
  exercises: { available: boolean; done: boolean };
  minReadingSeconds: number;
  viewedTooFast: boolean;
};

/**
 * 5 trạng thái học truyện, tách riêng (v0.8.5). "Đã xem" chỉ là dấu hiệu câu đã hiển thị trên màn hình,
 * không phải bằng chứng chắc chắn học sinh đã đọc.
 */
/** Dạng gọn cho bảng cả lớp: chỉ chữ, không biểu tượng SVG – trang lớp đông học sinh nhẹ hơn nhiều. */
export function ReadingStagesCompact({ s }: { s: Stages }) {
  const mark = (done: boolean, partial = false) => (done ? "text-success" : partial ? "text-amber-700" : "text-ink-muted");
  const frac = (x: { count: number; total: number }) => (x.total ? `${x.count}/${x.total}` : "0");
  return (
    <span className="flex flex-wrap gap-x-2 gap-y-0.5 text-[11px]" data-testid="reading-stages">
      <span data-stage="viewed" className={mark(s.viewed.all, s.viewed.count > 0)} title="Đã xem nội dung (câu hiển thị trên màn hình)">Xem {frac(s.viewed)}</span>
      <span data-stage="listened" className={mark(s.listened.all, s.listened.count > 0)} title="Đã nghe đọc mẫu">Nghe {frac(s.listened)}</span>
      <span data-stage="practiced" className={mark(s.practiced.sentences > 0)} title="Đã luyện đọc thành tiếng (số câu có bản ghi)">Luyện {s.practiced.sentences}</span>
      <span data-stage="exercises" className={mark(s.exercises.done)} title="Bài tập">{!s.exercises.available ? "BT –" : s.exercises.done ? "BT ✓" : "BT ✗"}</span>
      {s.viewedTooFast && <span className="text-amber-700" title={`Xem hết nhưng thời gian đọc dưới ${s.minReadingSeconds} giây`} data-testid="viewed-too-fast">⚠ xem nhanh</span>}
    </span>
  );
}

export function ReadingStages({ s, compact = false }: { s: Stages; compact?: boolean }) {
  const frac = (x: { count: number; total: number }) => (x.total ? `${x.count}/${x.total} câu` : "–");
  const rows: { key: string; icon: typeof Eye; label: string; value: string; done: boolean; partial: boolean; na?: boolean }[] = [
    { key: "opened", icon: BookOpen, label: "Đã mở truyện", value: s.opened ? "Có" : "Chưa", done: s.opened, partial: false },
    { key: "viewed", icon: Eye, label: "Đã xem nội dung", value: frac(s.viewed), done: s.viewed.all, partial: s.viewed.count > 0 },
    { key: "listened", icon: Headphones, label: "Đã nghe đọc mẫu", value: frac(s.listened), done: s.listened.all, partial: s.listened.count > 0 },
    { key: "practiced", icon: Mic, label: "Đã luyện đọc thành tiếng", value: s.practiced.sentences ? `${s.practiced.sentences} câu` : "Chưa", done: s.practiced.sentences > 0, partial: false },
    {
      key: "exercises", icon: ClipboardCheck, label: "Đã hoàn thành bài tập",
      value: !s.exercises.available ? "Truyện chưa có bài tập" : s.exercises.done ? "Đã nộp" : "Chưa", done: s.exercises.done, partial: false, na: !s.exercises.available,
    },
  ];
  return (
    <ul className={compact ? "flex flex-col gap-0.5" : "grid grid-cols-1 gap-1.5 sm:grid-cols-2"} data-testid="reading-stages">
      {rows.map((r) => (
        <li key={r.key} data-stage={r.key} data-done={r.done ? "true" : r.partial ? "partial" : "false"} className={`flex items-center gap-1.5 ${r.done ? "text-success" : r.partial ? "text-amber-700" : "text-ink-muted"}`}>
          <r.icon className="h-3 w-3 shrink-0" aria-hidden />
          <span className={compact ? "sr-only" : ""}>{r.label}:</span>
          <span className={compact ? "" : "font-semibold"}>{compact ? `${r.label.replace(/^Đã /, "")}: ${r.value}` : r.value}</span>
          {r.done ? <Check className="h-3 w-3" aria-label="đạt" /> : r.na ? <Minus className="h-3 w-3" aria-label="không áp dụng" /> : null}
        </li>
      ))}
      {s.viewedTooFast && (
        <li className="text-[11px] text-amber-700" data-testid="viewed-too-fast">Xem hết nhưng thời gian đọc dưới {s.minReadingSeconds} giây – chưa tính là đã đọc.</li>
      )}
    </ul>
  );
}
