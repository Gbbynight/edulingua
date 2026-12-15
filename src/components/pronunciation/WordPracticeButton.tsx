"use client";
import { useState } from "react";
import { Mic } from "lucide-react";
import { PracticeDialog } from "./PracticeDialog";
import { PronunciationPractice, type AiStatus } from "./PronunciationPractice";

export type PracticeEntry = { id: string; headword: string; ipaUk: string; ipaUs: string | null };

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
export function WordPracticeDialog({ entry, onClose }: { entry: PracticeEntry; onClose: () => void }) {
  return (
    <PracticeDialog title="Chạm để Nói – luyện phát âm từ" onClose={onClose}>
      <PronunciationPractice target={entry.headword.split(",")[0].trim()} ipaUk={entry.ipaUk} ipaUs={entry.ipaUs} ai={DEFAULT_AI} endpoints={practiceEndpoints(entry.id)} />
    </PracticeDialog>
  );
}

export function WordPracticeButton({ entry, compact = false }: { entry: PracticeEntry; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} data-testid="practice-entry"
        className={`inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 font-bold text-white shadow-sm shadow-orange-200 transition hover:brightness-110 motion-reduce:transition-none ${compact ? "h-8 px-2.5 text-[11px]" : "px-3.5 py-2 text-sm"}`}
        aria-label={`Luyện phát âm từ ${entry.headword}`}>
        <Mic className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden /> Chạm để Nói
      </button>
      {open && <WordPracticeDialog entry={entry} onClose={() => setOpen(false)} />}
    </>
  );
}
