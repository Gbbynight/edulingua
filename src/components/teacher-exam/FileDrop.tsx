"use client";
import { useId, useRef, useState } from "react";
import { UploadCloud } from "lucide-react";
import { ACCEPT, fileProblem } from "@/lib/teacher-exam/uploads";

/** Ô kéo thả lớn, nhận nhiều file. File chưa đọc được thì nói rõ vì sao và cách xử lý, không bỏ qua im lặng. */
export function FileDrop({ onFiles, disabled, accept = ACCEPT, compact }: { onFiles: (files: File[]) => void; disabled?: boolean; accept?: string; compact?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const [bad, setBad] = useState<{ name: string; why: string }[]>([]);
  const hint = useId();
  const take = (list: FileList | null) => {
    if (!list || disabled) return;
    const good: File[] = [], rejected: { name: string; why: string }[] = [];
    for (const f of Array.from(list)) {
      const why = fileProblem(f.name, f.size);
      if (why) rejected.push({ name: f.name, why });
      else good.push(f);
    }
    setBad(rejected);
    if (good.length) onFiles(good);
  };
  return (
    <div className="flex flex-col gap-3">
      <button type="button" disabled={disabled} onClick={() => input.current?.click()} aria-describedby={hint}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          take(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed px-4 text-center transition disabled:opacity-60 ${compact ? "py-5" : "py-10"} ${over ? "border-ngoc bg-success-container" : "border-outline bg-nen hover:border-ngoc"}`}>
        <UploadCloud className={compact ? "h-7 w-7 text-ngoc-dam" : "h-12 w-12 text-ngoc-dam"} aria-hidden />
        <span className="font-headline text-lg font-bold">{compact ? "Thêm file" : "Bấm vào đây để chọn file"}</span>
        <span id={hint} className="max-w-xl text-sm text-ink-muted">
          <span className="hidden sm:inline">Hoặc kéo file thả vào ô này. </span>Chọn được nhiều file một lúc: đề và đáp án Word (.docx), bài nghe (.mp3, .wav, .m4a), hình ảnh. Không cần đủ mọi loại.
        </span>
      </button>
      <input ref={input} type="file" multiple accept={`${accept},.doc,.pdf`} className="sr-only" tabIndex={-1} aria-label="Chọn file đề, đáp án, bài nghe" data-testid="exam-files"
        onChange={(e) => {
          take(e.target.files);
          e.target.value = "";
        }} />
      {bad.length > 0 && (
        <ul role="alert" className="flex flex-col gap-2">
          {bad.map((b, i) => (
            <li key={i} className="rounded-2xl bg-warning-container p-3 text-sm text-on-warning-container"><strong className="break-all">{b.name}</strong>: {b.why}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
