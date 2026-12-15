"use client";
import { useEffect, useRef, useState } from "react";
import { Search, BookmarkPlus, BookmarkCheck, Loader2 } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { SpeakButton } from "./SpeakButton";

type Entry = {
  id: string;
  headword: string;
  partOfSpeech: string;
  ipaUk: string;
  ipaUs: string;
  meaningVi: string;
  definitionEn: string;
  example: string;
  reviewed: boolean;
  saved: boolean;
};

const POS_VI: Record<string, string> = { noun: "danh từ", verb: "động từ", adjective: "tính từ", adverb: "trạng từ", preposition: "giới từ", number: "số từ" };

export function DictionarySearch({ initialQuery = "" }: { initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const [results, setResults] = useState<Entry[] | null>(null);
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastLogged = useRef<string>("");

  async function run(term: string, log: boolean) {
    if (!term.trim()) {
      setResults(null);
      return;
    }
    setState("loading");
    setError(null);
    try {
      const r = await apiFetch<{ results: Entry[] }>(`/api/v1/dictionary/search?q=${encodeURIComponent(term.trim())}${log ? "&log=1" : ""}`);
      setResults(r.results);
      setState("idle");
    } catch (err) {
      setState("error");
      setError(err instanceof ClientApiError ? err.message : "Không tra cứu được.");
    }
  }

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => run(q, false), 250);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [q]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (lastLogged.current !== q.trim().toLowerCase()) {
      lastLogged.current = q.trim().toLowerCase();
      run(q, true);
    }
  }

  async function save(entry: Entry) {
    setSaving(entry.id);
    try {
      await apiFetch("/api/v1/notebook", { method: entry.saved ? "DELETE" : "POST", json: { entryId: entry.id } });
      setResults((rs) => rs?.map((r) => (r.id === entry.id ? { ...r, saved: !entry.saved } : r)) ?? null);
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Không lưu được.");
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <form onSubmit={submit} role="search" className="flex gap-2">
        <label className="relative flex-1">
          <span className="sr-only">Tra từ tiếng Anh hoặc nghĩa tiếng Việt</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nhập từ tiếng Anh hoặc nghĩa tiếng Việt… (vd: environment, thói quen)"
            className="field h-12 pl-11 text-base"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={80}
            data-testid="dict-input"
          />
        </label>
        <button type="submit" className="btn-primary h-12 bg-accent-orange px-5">Tra từ</button>
      </form>
      <p className="text-[11px] text-ink-muted">Tra bằng giọng nói (micro) sẽ mở cùng chức năng Speech-to-Text ở Giai đoạn 4.</p>

      {state === "loading" && (
        <p className="flex items-center gap-2 text-sm text-ink-muted" role="status"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Đang tra cứu…</p>
      )}
      {error && <p role="alert" className="rounded-xl bg-error-container px-3 py-2 text-sm text-on-error-container">{error}</p>}
      {results && results.length === 0 && state === "idle" && (
        <p className="card p-5 text-sm text-ink-muted" data-testid="dict-empty">
          Chưa có từ “{q}” trong bộ từ điển khởi tạo. Bộ 1.000 từ MVP đang được biên soạn.
        </p>
      )}
      {results && results.length > 0 && (
        <ul className="flex flex-col gap-3" data-testid="dict-results">
          {results.map((e) => (
            <li key={e.id} className="card flex flex-col gap-3 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-headline text-xl font-extrabold">
                    {e.headword} <span className="ml-1 align-middle text-xs font-semibold italic text-ink-muted">{POS_VI[e.partOfSpeech] ?? e.partOfSpeech}</span>
                  </h3>
                  <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span><span className="mr-1 font-mono text-[10px] font-bold text-ink-muted">UK</span><span className="ipa text-accent-orange">{e.ipaUk}</span></span>
                    <span><span className="mr-1 font-mono text-[10px] font-bold text-ink-muted">US</span><span className="ipa text-accent-orange">{e.ipaUs}</span></span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => save(e)}
                  disabled={saving === e.id}
                  className={`btn-ghost ${e.saved ? "border-emerald-200 bg-emerald-50 text-accent-green" : ""}`}
                  aria-pressed={e.saved}
                >
                  {e.saved ? <BookmarkCheck className="h-4 w-4" aria-hidden /> : <BookmarkPlus className="h-4 w-4" aria-hidden />}
                  {e.saved ? "Đã lưu vào sổ tay" : "Lưu vào sổ tay"}
                </button>
              </div>
              <p className="text-base font-semibold">{e.meaningVi}</p>
              <p className="text-sm text-ink-muted">{e.definitionEn}</p>
              <p className="rounded-xl bg-orange-50/70 px-3 py-2 text-sm italic">“{e.example}”</p>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-bold text-ink-muted">Nghe:</span>
                <SpeakButton text={e.headword} accent="en-GB" />
                <SpeakButton text={e.headword} accent="en-GB" rate={0.7} />
                <span className="mx-1 text-slate-300">|</span>
                <SpeakButton text={e.headword} accent="en-US" />
                <SpeakButton text={e.headword} accent="en-US" rate={0.7} />
                {!e.reviewed && <span className="ml-auto text-[10px] text-ink-muted">Mục từ chờ giáo viên rà soát</span>}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
