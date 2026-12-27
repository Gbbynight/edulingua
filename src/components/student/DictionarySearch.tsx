"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Search, BookmarkPlus, BookmarkCheck, Loader2, ArrowLeftRight, X, ChevronDown } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { SpeakButton } from "./SpeakButton";
import { posLabel, POS_FILTERS, type PosFilter } from "@/lib/vocab-import";
import { WordPracticeButton } from "@/components/pronunciation/WordPracticeButton";

type Entry = {
  id: string;
  headword: string;
  partOfSpeech: string;
  ipaUk: string;
  ipaUs: string | null;
  meaningVi: string;
  definitionEn: string | null;
  example: string | null;
  exampleVi: string | null;
  cefr: string | null;
  reviewed: boolean;
  saved: boolean;
};
type Suggestion = { id: string; headword: string; partOfSpeech: string; meaningVi: string; cefr: string | null };
export type DictionaryEntry = Entry;
type Page = { results: Entry[]; total: number; page: number; hasMore: boolean };
export type DictionaryResultPage = Page;

const LEVELS = ["A1", "A2", "B1", "B2"] as const;
const LEVEL_CLS: Record<string, string> = {
  A1: "bg-emerald-50 text-emerald-700 border-emerald-200",
  A2: "bg-sky-50 text-sky-700 border-sky-200",
  B1: "bg-violet-50 text-violet-700 border-violet-200",
  B2: "bg-rose-50 text-rose-700 border-rose-200",
};

/**
 * initialData: trang kết quả đầu tiên do máy chủ trả sẵn (v0.12.1) – danh sách hiện ngay cùng trang, không phải chờ
 * gọi API sau khi tải xong (trước đây danh sách chèn vào muộn làm phần bên dưới bị đẩy xuống, CLS 0,14).
 */
export function DictionarySearch({ initialQuery = "", initialData = null }: { initialQuery?: string; initialData?: Page | null }) {
  const [q, setQ] = useState(initialQuery);
  const [dir, setDir] = useState<"en" | "vi">("en");
  const [levels, setLevels] = useState<string[]>([]);
  const [pos, setPos] = useState<PosFilter | null>(null);
  const [data, setData] = useState<Page | null>(initialData);
  const [state, setState] = useState<"idle" | "loading" | "more" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState<string | null>(null);
  const [sugs, setSugs] = useState<Suggestion[]>([]);
  const [sugOpen, setSugOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sugTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reqId = useRef(0);
  // Lần chạy đầu: đã có kết quả của máy chủ cho đúng từ khóa, bộ lọc mặc định → không gọi lại API
  const skipFirstLoad = useRef(initialData !== null);
  const lastLogged = useRef("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Máy chậm (Safari/iPhone, máy phòng tin): học sinh gõ trước khi trang sẵn sàng → chữ đã gõ nằm trong ô
  // nhưng chưa vào trạng thái tìm kiếm. Khi trang sẵn sàng thì lấy lại chữ đó để không mất từ khóa.
  useEffect(() => {
    const typed = inputRef.current?.value ?? "";
    if (typed && typed !== initialQuery) onType(typed);
    // chỉ chạy một lần sau khi trang sẵn sàng
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const url = useCallback(
    (page: number, log = false) => {
      const p = new URLSearchParams({ q: q.trim(), dir, page: String(page) });
      levels.forEach((l) => p.append("cefr", l));
      if (pos) p.set("pos", pos);
      if (log) p.set("log", "1");
      return `/api/v1/dictionary/browse?${p}`;
    },
    [q, dir, levels, pos],
  );

  const load = useCallback(
    async (page: number, log = false) => {
      const id = ++reqId.current;
      setState(page === 1 ? "loading" : "more");
      setError(null);
      try {
        const r = await apiFetch<Page>(url(page, log));
        if (id !== reqId.current) return;
        setData((prev) => (page === 1 || !prev ? r : { ...r, results: [...prev.results, ...r.results] }));
        setState("idle");
      } catch (err) {
        if (id !== reqId.current) return;
        setState("error");
        setError(err instanceof ClientApiError ? err.message : "Không tra cứu được.");
      }
    },
    [url],
  );

  // Tải lại khi đổi từ khóa / bộ lọc (trễ 250 ms khi gõ)
  useEffect(() => {
    if (skipFirstLoad.current) {
      skipFirstLoad.current = false;
      return;
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => void load(1), 250);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [load]);

  function onType(v: string) {
    setQ(v);
    setActive(-1);
    if (sugTimer.current) clearTimeout(sugTimer.current);
    if (!v.trim()) {
      setSugs([]);
      return;
    }
    sugTimer.current = setTimeout(async () => {
      try {
        const r = await apiFetch<{ suggestions: Suggestion[] }>(`/api/v1/dictionary/suggest?q=${encodeURIComponent(v.trim())}&dir=${dir}`);
        setSugs(r.suggestions);
        setSugOpen(true);
      } catch {
        setSugs([]);
      }
    }, 120);
  }

  function pick(s: Suggestion) {
    setDir("en");
    setQ(s.headword);
    setSugOpen(false);
    setSugs([]);
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!sugOpen || !sugs.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, sugs.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter" && active >= 0) {
      e.preventDefault();
      pick(sugs[active]);
    } else if (e.key === "Escape") setSugOpen(false);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setSugOpen(false);
    const key = `${dir}:${q.trim().toLowerCase()}`;
    if (q.trim() && lastLogged.current !== key) {
      lastLogged.current = key;
      void load(1, true);
    }
  }

  async function save(entry: Entry) {
    setSaving(entry.id);
    try {
      await apiFetch("/api/v1/notebook", { method: entry.saved ? "DELETE" : "POST", json: { entryId: entry.id } });
      setData((d) => (d ? { ...d, results: d.results.map((r) => (r.id === entry.id ? { ...r, saved: !entry.saved } : r)) } : d));
    } catch (err) {
      setError(err instanceof ClientApiError ? err.message : "Không lưu được.");
    } finally {
      setSaving(null);
    }
  }

  const toggleLevel = (l: string) => setLevels((ls) => (ls.includes(l) ? ls.filter((x) => x !== l) : [...ls, l]));
  const results = data?.results ?? [];

  return (
    <div className="flex flex-col gap-4">
      {/* Ô tìm kiếm + gợi ý */}
      <form onSubmit={submit} role="search" className="flex flex-col gap-2">
        <div className="flex gap-2">
          <button type="button" onClick={() => setDir((d) => (d === "en" ? "vi" : "en"))} data-testid="dict-dir"
            className="flex h-12 shrink-0 items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50 px-3 text-xs font-extrabold text-accent-orange hover:bg-orange-100"
            aria-label={`${dir === "en" ? "EN VI" : "VI EN"} – đổi chiều tra, đang ${dir === "en" ? "Anh – Việt" : "Việt – Anh"}`}>
            {dir === "en" ? "EN" : "VI"} <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden /> {dir === "en" ? "VI" : "EN"}
          </button>
          <div className="relative flex-1">
            <label className="sr-only" htmlFor="dict-q">{dir === "en" ? "Nhập từ tiếng Anh" : "Nhập nghĩa tiếng Việt"}</label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-muted" aria-hidden />
            <input
              ref={inputRef}
              id="dict-q"
              value={q}
              onChange={(e) => onType(e.target.value)}
              onKeyDown={onKey}
              onFocus={() => sugs.length && setSugOpen(true)}
              onBlur={() => setTimeout(() => setSugOpen(false), 150)}
              placeholder={dir === "en" ? "Gõ từ tiếng Anh… (vd: environment)" : "Gõ nghĩa tiếng Việt, có dấu hoặc không… (vd: thoi quen)"}
              className="field h-12 pl-11 pr-9 text-base"
              autoComplete="off"
              autoCapitalize="none"
              spellCheck={false}
              maxLength={80}
              role="combobox"
              aria-expanded={sugOpen && sugs.length > 0}
              aria-controls="dict-suggest"
              aria-activedescendant={active >= 0 ? `sug-${active}` : undefined}
              data-testid="dict-input"
            />
            {q && (
              <button type="button" onClick={() => { setQ(""); setSugs([]); }} aria-label="Xóa từ khóa" className="absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-ink-muted hover:bg-slate-100">
                <X className="h-4 w-4" aria-hidden />
              </button>
            )}
            {sugOpen && sugs.length > 0 && (
              <ul id="dict-suggest" role="listbox" className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl" data-testid="dict-suggest">
                {sugs.map((s, i) => (
                  <li key={s.id} id={`sug-${i}`} role="option" aria-selected={i === active}>
                    <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(s)}
                      className={`flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm ${i === active ? "bg-orange-50" : "hover:bg-slate-50"}`}>
                      <span className="font-bold" lang="en">{s.headword}</span>
                      <span className="text-xs italic text-ink-muted">{posLabel(s.partOfSpeech)}</span>
                      <span className="ml-auto max-w-[45%] truncate text-xs text-ink-muted">{s.meaningVi}</span>
                      {s.cefr && <span className={`chip border text-[10px] ${LEVEL_CLS[s.cefr] ?? ""}`}>{s.cefr}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button type="submit" className="btn-primary h-12 bg-accent-orange px-5">Tra từ</button>
        </div>
      </form>

      {/* Bộ lọc */}
      <div className="flex flex-col gap-2" data-testid="dict-filters">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-bold text-ink-muted">Trình độ:</span>
          {LEVELS.map((l) => (
            <button key={l} type="button" onClick={() => toggleLevel(l)} aria-pressed={levels.includes(l)}
              className={`chip border px-3 py-1 text-xs transition ${levels.includes(l) ? `${LEVEL_CLS[l]} ring-2 ring-offset-1 ring-current` : "border-slate-200 bg-white text-ink-muted hover:border-slate-300"}`}>
              {l}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-bold text-ink-muted">Từ loại:</span>
          {POS_FILTERS.map((p) => (
            <button key={p.key} type="button" onClick={() => setPos((x) => (x === p.key ? null : p.key))} aria-pressed={pos === p.key}
              className={`chip border px-3 py-1 text-xs ${pos === p.key ? "border-aurora-blue bg-aurora-blue text-white" : "border-slate-200 bg-white text-ink-muted hover:border-slate-300"}`}>
              {p.label}
            </button>
          ))}
          {(levels.length > 0 || pos) && (
            <button type="button" onClick={() => { setLevels([]); setPos(null); }} className="text-xs font-semibold text-accent-orange hover:underline">Bỏ lọc</button>
          )}
        </div>
      </div>

      {data && (
        <p className="text-xs font-semibold text-ink-muted" data-testid="dict-total" role="status">
          {q.trim() ? `Tìm thấy ${data.total.toLocaleString("vi-VN")} mục` : `${data.total.toLocaleString("vi-VN")} mục từ`}
          {levels.length ? ` • ${levels.join(", ")}` : ""}{pos ? ` • ${POS_FILTERS.find((p) => p.key === pos)?.label}` : ""}
        </p>
      )}
      {state === "loading" && (
        <p className="flex items-center gap-2 text-sm text-ink-muted"><Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> Đang tra cứu…</p>
      )}
      {error && <p role="alert" className="rounded-xl bg-error-container px-3 py-2 text-sm text-on-error-container">{error}</p>}
      {data && results.length === 0 && state === "idle" && (
        <p className="card p-5 text-sm text-ink-muted" data-testid="dict-empty">
          {q.trim() ? <>Chưa có “{q}” trong từ điển. {dir === "en" ? "Em thử viết dạng gốc của từ (vd. “go” thay cho “went”) hoặc tra theo nghĩa tiếng Việt." : "Em thử từ khóa ngắn hơn hoặc đổi sang tra tiếng Anh."}</> : "Không có mục từ nào khớp bộ lọc."}
        </p>
      )}

      {results.length > 0 && (
        <ul className="flex flex-col gap-3" data-testid="dict-results">
          {results.map((e) => (
            <li key={e.id} className="card flex flex-col gap-3 overflow-hidden p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="flex flex-wrap items-center gap-2 font-headline text-2xl font-extrabold" lang="en">
                    {e.headword}
                    <span className="text-xs font-semibold italic text-ink-muted">{posLabel(e.partOfSpeech)}</span>
                    {e.cefr && <span className={`chip border text-[10px] ${LEVEL_CLS[e.cefr] ?? "border-slate-200"}`} data-testid="cefr">{e.cefr}</span>}
                  </h2>
                  <p className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    {e.ipaUs ? (
                      <>
                        <span><span className="mr-1 font-mono text-[10px] font-bold text-ink-muted">UK</span><span className="ipa text-accent-orange">{e.ipaUk}</span></span>
                        <span><span className="mr-1 font-mono text-[10px] font-bold text-ink-muted">US</span><span className="ipa text-accent-orange">{e.ipaUs}</span></span>
                      </>
                    ) : (
                      <span><span className="mr-1 font-mono text-[10px] font-bold text-ink-muted">IPA</span><span className="ipa text-accent-orange">{e.ipaUk}</span></span>
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <WordPracticeButton entry={e} />
                  <button type="button" onClick={() => save(e)} disabled={saving === e.id}
                    className={`btn-ghost ${e.saved ? "border-emerald-200 bg-emerald-50 text-accent-green" : ""}`} aria-pressed={e.saved}>
                    {e.saved ? <BookmarkCheck className="h-4 w-4" aria-hidden /> : <BookmarkPlus className="h-4 w-4" aria-hidden />}
                    {e.saved ? "Đã lưu vào sổ tay" : "Lưu vào sổ tay"}
                  </button>
                </div>
              </div>
              <p className="text-base font-semibold">{e.meaningVi}</p>
              {e.definitionEn && <p className="text-sm text-ink-muted" lang="en">{e.definitionEn}</p>}
              {e.example && (
                <div className="rounded-xl bg-orange-50/70 px-3 py-2 text-sm">
                  <p className="italic" lang="en">“{e.example}”</p>
                  {e.exampleVi && <p className="mt-0.5 text-xs text-ink-muted">{e.exampleVi}</p>}
                </div>
              )}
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
      {data?.hasMore && (
        <button type="button" onClick={() => void load(data.page + 1)} disabled={state === "more"} className="btn-ghost self-center px-6 py-2.5" data-testid="dict-more">
          {state === "more" ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> : <ChevronDown className="h-4 w-4" aria-hidden />}
          Xem thêm ({(data.total - results.length).toLocaleString("vi-VN")} mục)
        </button>
      )}
    </div>
  );
}
