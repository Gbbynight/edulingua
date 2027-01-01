import { ChevronDown } from "lucide-react";

const NOTES = [
  ["Nhấn và giảm", "Từ mang nghĩa (danh từ, động từ chính, tính từ) đọc rõ. Từ nhỏ như to, of, a, the, and đọc nhẹ và lướt.", "We GO to SCHOOL by BUS.", "Nghe rõ go, school, bus; to và by lướt rất nhanh."],
  ["Nối âm", "Từ trước kết thúc bằng phụ âm, từ sau bắt đầu bằng nguyên âm thì đọc liền.", "pick‿it‿up, an‿apple", "Nghe như một từ dài, không có chỗ nghỉ ở giữa."],
  ["Ngữ điệu", "Câu hỏi có hoặc không thường lên giọng ở cuối. Câu kể và câu hỏi có từ để hỏi thường xuống giọng.", "Are you ready? ↗  Where do you live? ↘", "Giọng lên ở cuối thường là câu hỏi cần trả lời có hoặc không."],
] as const;

/** Ba hiện tượng âm thanh cần để ý khi nghe kèm lời. */
export function SoundNotes({ open = false }: { open?: boolean }) {
  return (
    <details open={open} className="group card px-4" data-testid="sound-notes">
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between font-bold text-ngoc-dam [&::-webkit-details-marker]:hidden">Ba điều cần để ý khi nghe<ChevronDown className="h-5 w-5 group-open:rotate-180" aria-hidden /></summary>
      <dl className="flex flex-col gap-3 pb-4">
        {NOTES.map(([t, d, en, vi]) => <div key={t}><dt className="font-headline font-bold">{t}</dt><dd>{d}<span lang="en" className="mt-1 block font-semibold text-accent-orange">{en}</span><span className="text-sm text-ink-muted">{vi}</span></dd></div>)}
      </dl>
    </details>
  );
}
