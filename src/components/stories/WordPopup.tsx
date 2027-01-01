"use client";
import { useEffect, useRef, useState } from "react";
import { X, BookmarkPlus, BookmarkCheck, Mic } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { lookupCandidates } from "@/lib/story-text";
import { posLabel } from "@/lib/vocab-import";
import { SpeakButton } from "@/components/student/SpeakButton";
import { WordPracticeDialog } from "@/components/pronunciation/WordPracticeButton";

type Entry = { id: string; headword: string; partOfSpeech: string; ipaUk: string; ipaUs: string | null; meaningVi: string; example: string | null; cefr: string | null; saved: boolean };

export function WordPopup({ word, anchor, onClose, onPractice }: { word: string; anchor: DOMRect; onClose: () => void; /** Luyện đọc cả câu khi từ không có trong từ điển; không truyền thì ẩn nút. */ onPractice?: () => void }) {
  const [state, setState] = useState<{ loading: boolean; entry: Entry | null; error?: string }>({ loading: true, entry: null });
  const [saving, setSaving] = useState(false);
  const [practicing, setPracticing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        for (const c of lookupCandidates(word)) {
          const { results } = await apiFetch<{ results: Entry[] }>(`/api/v1/dictionary/search?q=${encodeURIComponent(c)}&log=1`);
          const hit = results.find((r) => r.headword.toLowerCase() === c);
          if (hit) {
            if (alive) setState({ loading: false, entry: hit });
            return;
          }
        }
        if (alive) setState({ loading: false, entry: null });
      } catch (e) {
        if (alive) setState({ loading: false, entry: null, error: e instanceof ClientApiError ? e.message : "Không tra được từ." });
      }
    })();
    return () => {
      alive = false;
    };
  }, [word]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && onClose();
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onDown);
    ref.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onDown);
    };
  }, [onClose]);

  async function save() {
    if (!state.entry) return;
    setSaving(true);
    try {
      await apiFetch("/api/v1/notebook", { method: "POST", json: { entryId: state.entry.id, source: "STORY" } });
      setState((s) => (s.entry ? { ...s, entry: { ...s.entry, saved: true } } : s));
    } catch (e) {
      setState((s) => ({ ...s, error: e instanceof ClientApiError ? e.message : "Không lưu được." }));
    } finally {
      setSaving(false);
    }
  }

  const top = Math.min(anchor.bottom + 8, (typeof window !== "undefined" ? window.innerHeight : 800) - 260);
  const left = Math.max(8, Math.min(anchor.left, (typeof window !== "undefined" ? window.innerWidth : 400) - 328));
  const e = state.entry;

  return (
    <div ref={ref} tabIndex={-1} role="dialog" aria-label={`Tra từ ${word}`} data-testid="word-popup"
      className="fixed z-50 w-80 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl outline-none" style={{ top, left }}>
      <div className="flex items-start justify-between gap-2">
        <p className="font-headline text-xl font-extrabold" lang="en">{e?.headword ?? word}</p>
        <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-lg p-1 hover:bg-slate-100"><X className="h-4 w-4" /></button>
      </div>
      {state.loading ? (
        <p className="text-sm text-ink-muted">Đang tra…</p>
      ) : e ? (
        <div className="mt-1 flex flex-col gap-2 text-sm">
          <p className="ipa text-ink-muted">{e.ipaUs ? `UK ${e.ipaUk} • US ${e.ipaUs}` : e.ipaUk} <span className="ml-1 font-sans text-xs italic">{posLabel(e.partOfSpeech)}{e.cefr ? ` • ${e.cefr}` : ""}</span></p>
          <p className="font-semibold">{e.meaningVi}</p>
          {e.example && <p className="text-xs italic text-ink-muted" lang="en">{e.example}</p>}
          <div className="flex flex-wrap gap-1.5">
            <SpeakButton text={e.headword} />
            <SpeakButton text={e.headword} rate={0.7} />
            <button type="button" onClick={save} disabled={saving || e.saved} className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 px-2 text-[11px] font-bold text-aurora-teal disabled:opacity-60">
              {e.saved ? <BookmarkCheck className="h-3.5 w-3.5" aria-hidden /> : <BookmarkPlus className="h-3.5 w-3.5" aria-hidden />}
              {e.saved ? "Đã lưu sổ tay" : "Lưu sổ tay"}
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-1 flex flex-col gap-2 text-sm">
          <p className="text-ink-muted">Từ này chưa có trong từ điển của hệ thống.</p>
          <SpeakButton text={word} />
        </div>
      )}
      {state.error && <p className="mt-2 text-xs text-error">{state.error}</p>}
      {(e || onPractice) && <button type="button" onClick={() => (e ? setPracticing(true) : onPractice?.())} className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-orange-50 py-2 text-xs font-bold text-accent-orange hover:bg-orange-100" data-testid="practice-word">
        <Mic className="h-4 w-4" aria-hidden /> Chạm để Nói – luyện phát âm
      </button>}
      {practicing && e && <WordPracticeDialog entry={e} onClose={() => { setPracticing(false); onClose(); }} />}
    </div>
  );
}
