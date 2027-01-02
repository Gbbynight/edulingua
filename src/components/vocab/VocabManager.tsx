"use client";
import { useCallback, useEffect, useState } from "react";
import { Plus, Download, Upload, Search, CheckCircle2, Clock3, X, Loader2, ChevronLeft, ChevronRight } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { posLabel, POS_FILTERS } from "@/lib/vocab-import";

type Row = {
  id: string; headword: string; partOfSpeech: string; ipaUk: string; ipaUs: string | null; meaningVi: string;
  definitionEn: string | null; example: string | null; exampleVi: string | null; cefr: string | null; reviewed: boolean;
  source: string | null; reviewedAt: string | null; reviewedByName: string | null;
};
type Stats = {
  total: number;
  counts: Record<string, number>;
  percent: { reviewed: number; definition: number; example: number; exampleVi: number; ipaUs: number; cefr: number; complete: number };
  byLevel: { cefr: string; total: number; reviewed: number }[];
};
type ImportResult = {
  total: number; inserted: number; filled: number; enriched: number; unchanged: number; conflictCount: number;
  conflicts: { headword: string; pos: string; field: string; current: string; incoming: string }[];
  skipped: { line: number; no: string; word: string; reason: string }[];
};
type Filters = { q: string; cefr: string; pos: string; missing: string; reviewed: string; source: string };

const MISSING = [
  ["any", "Thiếu bất kỳ"], ["definition", "Thiếu định nghĩa"], ["example", "Thiếu câu ví dụ"], ["exampleVi", "Thiếu nghĩa câu ví dụ"], ["ipaUs", "Thiếu IPA Anh-Mỹ"], ["cefr", "Thiếu CEFR"],
] as const;
const FIELD_VI: Record<string, string> = { ipaUk: "IPA", ipaUs: "IPA Anh-Mỹ", meaningVi: "Nghĩa", definitionEn: "Định nghĩa", example: "Ví dụ", exampleVi: "Nghĩa ví dụ" };
const EMPTY: Filters = { q: "", cefr: "", pos: "", missing: "", reviewed: "", source: "" };

function missingOf(r: Row) {
  const m: string[] = [];
  if (!r.definitionEn) m.push("định nghĩa");
  if (!r.example) m.push("ví dụ");
  if (!r.exampleVi) m.push("nghĩa ví dụ");
  if (!r.ipaUs) m.push("IPA Mỹ");
  if (!r.cefr) m.push("CEFR");
  return m;
}

export function VocabManager({ canModerate, initialStats }: { canModerate: boolean; initialStats: Stats }) {
  const [f, setF] = useState<Filters>(EMPTY);
  const [page, setPage] = useState(1);
  const [data, setData] = useState<{ rows: Row[]; total: number; pageSize: number } | null>(null);
  const [stats, setStats] = useState(initialStats);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [importing, setImporting] = useState(false);
  const [imp, setImp] = useState<ImportResult | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const qs = useCallback(
    (extra: Record<string, string> = {}) => {
      const p = new URLSearchParams();
      for (const [k, v] of Object.entries({ ...f, ...extra })) if (v) p.set(k, v);
      return p.toString();
    },
    [f],
  );

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setData(await apiFetch(`/api/v1/vocabulary?${qs({ page: String(page) })}`));
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Không tải được danh sách." });
    } finally {
      setLoading(false);
    }
  }, [qs, page]);

  useEffect(() => {
    const t = setTimeout(() => void load(), 200);
    return () => clearTimeout(t);
  }, [load]);

  const refreshStats = async () => setStats(await apiFetch<Stats>("/api/v1/vocabulary/stats"));
  const setFilter = (k: keyof Filters, v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    setPage(1);
  };

  async function review(r: Row, reviewed: boolean) {
    try {
      await apiFetch(`/api/v1/vocabulary/${r.id}/review`, { method: "POST", json: { reviewed } });
      await Promise.all([load(), refreshStats()]);
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Không cập nhật được." });
    }
  }

  async function doImport(file: File) {
    setImporting(true);
    setImp(null);
    setMsg(null);
    try {
      const form = new FormData();
      form.append("file", file);
      const r = await apiFetch<ImportResult>("/api/v1/vocabulary/import", { method: "POST", body: form });
      setImp(r);
      await Promise.all([load(), refreshStats()]);
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Không nhập được file." });
    } finally {
      setImporting(false);
    }
  }

  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;
  const P = stats.percent;

  return (
    <div className="flex flex-col gap-5">
      {/* Tỷ lệ hoàn thiện */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7" data-testid="vocab-stats">
        {([
          ["Tổng mục từ", stats.total.toLocaleString("vi-VN"), null],
          ["Đã duyệt", `${P.reviewed}%`, P.reviewed],
          ["Có định nghĩa", `${P.definition}%`, P.definition],
          ["Có câu ví dụ", `${P.example}%`, P.example],
          ["Có nghĩa ví dụ", `${P.exampleVi}%`, P.exampleVi],
          ["Có IPA Anh-Mỹ", `${P.ipaUs}%`, P.ipaUs],
          ["Hoàn thiện đủ", `${P.complete}%`, P.complete],
        ] as const).map(([k, v, pct]) => (
          <div key={k} className="card flex flex-col gap-1.5 p-3">
            <p className="text-[11px] font-bold text-ink-muted">{k}</p>
            <p className="font-mono text-xl font-bold">{v}</p>
            {pct !== null && <div className="h-1.5 overflow-hidden rounded-full bg-slate-100"><div className="h-full bg-aurora-teal" style={{ width: `${pct}%` }} /></div>}
          </div>
        ))}
      </section>
      <p className="text-xs text-ink-muted">
        Theo trình độ: {stats.byLevel.map((b) => `${b.cefr}: ${b.total.toLocaleString("vi-VN")} (duyệt ${b.reviewed})`).join(" • ")}
      </p>

      {/* Bộ lọc & thao tác */}
      <div className="card flex flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-[220px] flex-1">
            <span className="sr-only">Tìm từ hoặc nghĩa</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" aria-hidden />
            <input value={f.q} onChange={(e) => setFilter("q", e.target.value)} placeholder="Tìm từ tiếng Anh hoặc nghĩa tiếng Việt…" className="field h-10 pl-9 text-sm" data-testid="vocab-q" />
          </label>
          <button type="button" onClick={() => setEditing("new")} className="btn-primary px-3 py-2 text-sm" data-testid="vocab-add"><Plus className="h-4 w-4" aria-hidden /> Thêm từ</button>
          <a href={`/api/v1/vocabulary/export?${qs()}`} className="btn-ghost px-3 py-2 text-sm" data-testid="vocab-export"><Download className="h-4 w-4" aria-hidden /> Xuất Excel</a>
          <label className={`btn-ghost cursor-pointer px-3 py-2 text-sm ${importing ? "opacity-60" : ""}`}>
            {importing ? <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden /> : <Upload className="h-4 w-4" aria-hidden />} Nhập Excel
            <input type="file" accept=".xlsx" className="sr-only" disabled={importing} data-testid="vocab-import"
              onChange={(e) => { const file = e.target.files?.[0]; if (file) void doImport(file); e.target.value = ""; }} />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          <select value={f.cefr} onChange={(e) => setFilter("cefr", e.target.value)} className="field h-10 py-1 text-sm" aria-label="Lọc trình độ">
            <option value="">Mọi trình độ</option>
            {["A1", "A2", "B1", "B2"].map((l) => <option key={l} value={l}>{l}</option>)}
            <option value="none">Chưa có CEFR</option>
          </select>
          <select value={f.pos} onChange={(e) => setFilter("pos", e.target.value)} className="field h-10 py-1 text-sm" aria-label="Lọc từ loại">
            <option value="">Mọi từ loại</option>
            {POS_FILTERS.map((p) => <option key={p.key} value={p.key}>{p.label}</option>)}
          </select>
          <select value={f.missing} onChange={(e) => setFilter("missing", e.target.value)} className="field h-10 py-1 text-sm" aria-label="Lọc thiếu dữ liệu" data-testid="vocab-missing">
            <option value="">Thiếu dữ liệu: tất cả</option>
            {MISSING.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
          <select value={f.reviewed} onChange={(e) => setFilter("reviewed", e.target.value)} className="field h-10 py-1 text-sm" aria-label="Lọc trạng thái duyệt" data-testid="vocab-reviewed">
            <option value="">Duyệt: tất cả</option>
            <option value="no">Chưa duyệt</option>
            <option value="yes">Đã duyệt</option>
          </select>
          <select value={f.source} onChange={(e) => setFilter("source", e.target.value)} className="field h-10 py-1 text-sm" aria-label="Lọc nguồn">
            <option value="">Mọi nguồn</option>
            <option value="curated">Bộ biên soạn lớp 6–9</option>
            <option value="oxford3000">Oxford 3000</option>
            <option value="other">Mind map, thêm tay, nhập Excel</option>
          </select>
        </div>
      </div>

      {msg && <p role="status" className={`rounded-xl px-3 py-2 text-sm ${msg.ok ? "bg-success-container text-on-success-container" : "bg-error-container text-on-error-container"}`}>{msg.text}</p>}

      {imp && (
        <section className="card flex flex-col gap-2 p-4 text-sm" data-testid="vocab-import-result">
          <div className="flex items-center justify-between">
            <h2 className="font-headline font-bold">Kết quả nhập Excel</h2>
            <button type="button" onClick={() => setImp(null)} aria-label="Đóng kết quả nhập" className="rounded-lg p-1 hover:bg-slate-100"><X className="h-4 w-4" /></button>
          </div>
          <p>{imp.total} mục hợp lệ • thêm mới <b>{imp.inserted}</b> • điền ô trống <b>{imp.filled}</b> • bổ sung CEFR <b>{imp.enriched}</b> • giữ nguyên <b>{imp.unchanged}</b> • dòng lỗi <b>{imp.skipped.length}</b> • khác biệt không ghi đè <b>{imp.conflictCount}</b></p>
          {imp.skipped.length > 0 && (
            <details open><summary className="cursor-pointer font-semibold">Dòng bị bỏ qua (cần sửa trong file)</summary>
              <ul className="mt-1 list-disc pl-5 text-xs">{imp.skipped.map((s) => <li key={s.line}>Dòng {s.line} (STT {s.no || "?"}, “{s.word}”): {s.reason}</li>)}</ul>
            </details>
          )}
          {imp.conflicts.length > 0 && (
            <details><summary className="cursor-pointer font-semibold">Ô khác với dữ liệu đang có – hệ thống giữ dữ liệu cũ</summary>
              <ul className="mt-1 list-disc pl-5 text-xs">{imp.conflicts.map((c, i) => <li key={i}>{c.headword} ({c.pos}) – {FIELD_VI[c.field] ?? c.field}: đang có “{c.current}”, file: “{c.incoming}”</li>)}</ul>
            </details>
          )}
        </section>
      )}

      {/* Bảng từ */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[760px] text-left text-sm" data-testid="vocab-table">
          <thead className="bg-slate-50 text-xs text-ink-muted">
            <tr><th className="px-3 py-2">Từ</th><th className="px-3 py-2">CEFR</th><th className="px-3 py-2">IPA</th><th className="px-3 py-2">Nghĩa</th><th className="px-3 py-2">Còn thiếu</th><th className="px-3 py-2">Trạng thái</th></tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data?.rows.map((r) => {
              const miss = missingOf(r);
              return (
                <tr key={r.id} data-word={r.headword} className="hover:bg-slate-50/60">
                  <td className="px-3 py-2">
                    <button type="button" onClick={() => setEditing(r)} className="text-left font-bold text-aurora-blue hover:underline" lang="en">{r.headword}</button>
                    <p className="text-[11px] italic text-ink-muted">{posLabel(r.partOfSpeech)} • {r.source === null ? "biên soạn" : r.source}</p>
                  </td>
                  <td className="px-3 py-2 font-mono text-xs">{r.cefr ?? "—"}</td>
                  <td className="ipa px-3 py-2 text-xs">{r.ipaUk}{r.ipaUs ? <><br />{r.ipaUs}</> : null}</td>
                  <td className="max-w-[240px] px-3 py-2 text-xs">{r.meaningVi}</td>
                  <td className="px-3 py-2 text-[11px] text-ink-muted">{miss.length ? miss.join(", ") : <span className="font-semibold text-success">Đủ</span>}</td>
                  <td className="px-3 py-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {r.reviewed ? (
                        <span className="chip border border-emerald-200 bg-success-container text-[11px] text-on-success-container" title={r.reviewedByName ? `Duyệt bởi ${r.reviewedByName}` : undefined}><CheckCircle2 className="h-3 w-3" aria-hidden /> Đã duyệt</span>
                      ) : (
                        <span className="chip border border-amber-200 bg-warning-container text-[11px] text-on-warning-container"><Clock3 className="h-3 w-3" aria-hidden /> Chờ duyệt</span>
                      )}
                      {canModerate && (
                        <button type="button" onClick={() => void review(r, !r.reviewed)} className="text-[11px] font-bold text-aurora-blue hover:underline" aria-label={`${r.reviewed ? "Bỏ duyệt" : "Duyệt"} ${r.headword}`}>
                          {r.reviewed ? "Bỏ duyệt" : "Duyệt"}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {loading && <p className="p-3 text-xs text-ink-muted">Đang tải…</p>}
        {data && !data.rows.length && !loading && <p className="p-4 text-sm text-ink-muted">Không có mục từ nào khớp bộ lọc.</p>}
      </div>
      {data && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-ink-muted" data-testid="vocab-count">{data.total.toLocaleString("vi-VN")} mục • trang {page}/{pages}</span>
          <div className="flex gap-2">
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page <= 1} className="btn-ghost px-3 py-1.5 text-xs"><ChevronLeft className="h-4 w-4" aria-hidden /> Trước</button>
            <button type="button" onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page >= pages} className="btn-ghost px-3 py-1.5 text-xs">Sau <ChevronRight className="h-4 w-4" aria-hidden /></button>
          </div>
        </div>
      )}

      {editing && (
        <VocabEditor
          entry={editing === "new" ? null : editing}
          canModerate={canModerate}
          onClose={() => setEditing(null)}
          onSaved={async (text) => {
            setEditing(null);
            setMsg({ ok: true, text });
            await Promise.all([load(), refreshStats()]);
          }}
        />
      )}
    </div>
  );
}

function VocabEditor({ entry, canModerate, onClose, onSaved }: { entry: Row | null; canModerate: boolean; onClose: () => void; onSaved: (msg: string) => void | Promise<void> }) {
  const [v, setV] = useState({
    headword: entry?.headword ?? "", partOfSpeech: entry?.partOfSpeech ?? "", ipaUk: entry?.ipaUk ?? "", ipaUs: entry?.ipaUs ?? "",
    cefr: entry?.cefr ?? "", meaningVi: entry?.meaningVi ?? "", definitionEn: entry?.definitionEn ?? "", example: entry?.example ?? "", exampleVi: entry?.exampleVi ?? "",
  });
  const [approve, setApprove] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [err, setErr] = useState<string | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErrors({});
    setErr(null);
    const body = { ...v, cefr: v.cefr || null };
    try {
      const saved = entry
        ? await apiFetch<{ id: string; reviewed: boolean }>(`/api/v1/vocabulary/${entry.id}`, { method: "PATCH", json: body })
        : await apiFetch<{ id: string; reviewed: boolean }>("/api/v1/vocabulary", { method: "POST", json: body });
      if (canModerate && approve) await apiFetch(`/api/v1/vocabulary/${saved.id}/review`, { method: "POST", json: { reviewed: true } });
      const note = entry?.reviewed && !canModerate && !saved.reviewed ? " Mục từ chuyển về “Chờ duyệt” để quản trị viên xác nhận lại." : "";
      await onSaved(entry ? `Đã lưu “${v.headword}”.${note}` : `Đã thêm “${v.headword}” (chờ duyệt).`);
    } catch (ex) {
      if (ex instanceof ClientApiError) {
        setErrors(ex.details ?? {});
        setErr(ex.message);
      } else setErr("Không lưu được.");
    } finally {
      setBusy(false);
    }
  }

  const field = (k: keyof typeof v, label: string, opts: { area?: boolean; ipa?: boolean; en?: boolean; required?: boolean; ph?: string } = {}) => (
    <label className="flex flex-col gap-1 text-xs font-bold">
      {label}{opts.required && " *"}
      {opts.area ? (
        <textarea value={v[k]} onChange={(e) => setV((x) => ({ ...x, [k]: e.target.value }))} rows={2} className="field text-sm font-normal" lang={opts.en ? "en" : undefined} placeholder={opts.ph} />
      ) : (
        <input value={v[k]} onChange={(e) => setV((x) => ({ ...x, [k]: e.target.value }))} className={`field h-10 text-sm font-normal ${opts.ipa ? "ipa" : ""}`} required={opts.required} lang={opts.en ? "en" : undefined} placeholder={opts.ph} />
      )}
      {errors[k] && <span className="font-semibold text-error">{errors[k]}</span>}
    </label>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="vocab-edit-title">
      <form onSubmit={save} className="flex max-h-[92vh] w-full max-w-2xl flex-col gap-3 overflow-y-auto rounded-t-3xl bg-white p-5 shadow-2xl sm:rounded-3xl" data-testid="vocab-editor">
        <div className="flex items-center justify-between">
          <h2 id="vocab-edit-title" className="font-headline text-lg font-extrabold">{entry ? `Sửa mục từ: ${entry.headword}` : "Thêm từ mới"}</h2>
          <button type="button" onClick={onClose} aria-label="Đóng" className="rounded-lg p-1 hover:bg-slate-100"><X className="h-5 w-5" /></button>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {field("headword", "Từ vựng", { required: true, en: true })}
          {field("partOfSpeech", "Loại từ", { required: true, ph: "n., v., adj.…" })}
          <label className="flex flex-col gap-1 text-xs font-bold">
            Trình độ CEFR
            <select value={v.cefr} onChange={(e) => setV((x) => ({ ...x, cefr: e.target.value }))} className="field h-10 text-sm font-normal">
              <option value="">—</option>
              {["A1", "A2", "B1", "B2", "C1", "C2"].map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </label>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {field("ipaUk", "IPA (Anh-Anh hoặc chung)", { required: true, ipa: true, ph: "/ˈkɪtʃɪn/" })}
          {field("ipaUs", "IPA Anh-Mỹ", { ipa: true, ph: "/ˈkɪtʃən/" })}
        </div>
        {field("meaningVi", "Nghĩa tiếng Việt", { required: true })}
        {field("definitionEn", "Định nghĩa tiếng Anh", { area: true, en: true })}
        {field("example", "Câu ví dụ", { area: true, en: true })}
        {field("exampleVi", "Nghĩa câu ví dụ", { area: true })}
        {canModerate ? (
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={approve} onChange={(e) => setApprove(e.target.checked)} /> Duyệt mục từ này sau khi lưu</label>
        ) : (
          entry?.reviewed && <p className="rounded-xl bg-warning-container px-3 py-2 text-xs text-on-warning-container">Mục này đã được duyệt. Sau khi thầy cô sửa, mục sẽ chuyển về “Chờ duyệt” để quản trị viên xác nhận lại.</p>
        )}
        {err && <p role="alert" className="text-sm font-semibold text-error">{err}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className="btn-ghost px-4 py-2 text-sm">Hủy</button>
          <button type="submit" disabled={busy} className="btn-primary px-5 py-2 text-sm">{busy ? "Đang lưu…" : "Lưu"}</button>
        </div>
      </form>
    </div>
  );
}
