"use client";
import { useState } from "react";
import { Mic } from "lucide-react";
import dynamic from "next/dynamic";
import { PracticeDialog } from "./PracticeDialog";
import type { AiStatus } from "./PronunciationPractice";

// v0.12.1: phần ghi âm, chấm phát âm chỉ tải khi học sinh mở hộp "Chạm để Nói" – trang Từ điển, Sổ tay mở nhanh hơn.
const PronunciationPractice = dynamic(
  () =>
    import("./PronunciationPractice")
      .then((m) => m.PronunciationPractice)
      // Mạng chập chờn không tải được phần này → báo ngay trong hộp, không làm hỏng cả trang
      .catch(() => {
        function LoadError() {
          return <p className="py-6 text-center text-sm text-red-800" role="alert">Không tải được phần luyện phát âm. Kiểm tra mạng rồi mở lại.</p>;
        }
        return LoadError;
      }),
  {
  ssr: false,
  loading: () => <p className="py-6 text-center text-sm text-ink-muted" role="status">Đang mở phần luyện phát âm…</p>,
  },
);

export type PracticeEntry = { id: string; headword: string; ipaUk: string; ipaUs: string | null };
type Accent = "en-GB" | "en-US";

export function practiceEndpoints(entryId: string) {
  return {
    record: `/api/v1/dictionary/${entryId}/recordings`,
    history: `/api/v1/dictionary/${entryId}/recordings`,
    retry: (id: string) => `/api/v1/word-recordings/${id}/assess`,
    audio: (id: string) => `/api/v1/word-recordings/${id}/audio`,
    remove: (id: string) => `/api/v1/word-recordings/${id}`,
  };
}

const DEFAULT_AI: AiStatus = { configured: false, message: "Đang kiểm tra dịch vụ chấm phát âm…" };

/** Hộp “Chạm để Nói” cho một mục từ điển. */
export function WordPracticeDialog({ entry, defaultAccent, onClose }: { entry: PracticeEntry; defaultAccent?: Accent; onClose: () => void }) {
  return (
    <PracticeDialog title="Chạm để Nói – luyện phát âm từ" onClose={onClose}>
      <PronunciationPractice target={entry.headword.split(",")[0].trim()} ipaUk={entry.ipaUk} ipaUs={entry.ipaUs} defaultAccent={defaultAccent} ai={DEFAULT_AI} endpoints={practiceEndpoints(entry.id)} />
    </PracticeDialog>
  );
}

export function WordPracticeButton({ entry, compact = false, touch = false, defaultAccent }: { entry: PracticeEntry; compact?: boolean; /** Nút cao 44px cho màn hình chạm */ touch?: boolean; defaultAccent?: Accent }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} data-testid="practice-entry"
        className={`inline-flex items-center gap-1.5 rounded-xl bg-accent-orange font-bold text-white shadow-sm shadow-orange-200 transition hover:brightness-110 motion-reduce:transition-none ${touch ? "h-11 px-3 text-xs" : compact ? "h-8 px-2.5 text-[11px]" : "px-3.5 py-2 text-sm"}`}
        aria-label={`Chạm để Nói – luyện phát âm từ ${entry.headword}`}>
        <Mic className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden /> Chạm để Nói
      </button>
      {open && <WordPracticeDialog entry={entry} defaultAccent={defaultAccent} onClose={() => setOpen(false)} />}
    </>
  );
}
