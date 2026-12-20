"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, ImageUp, Save, ShieldCheck } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { GUIDE_LEVELS, PLACE_KINDS, PLACE_KIND_VI, RUBRIC_HINT_VI, RUBRIC_KEYS, RUBRIC_VI, type LocalLessonMeta, type Rubric } from "@/lib/discover";

function useAction() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  async function run(fn: () => Promise<unknown>, ok: string) {
    setBusy(true);
    setMsg(null);
    try {
      await fn();
      setMsg({ ok: true, text: ok });
      router.refresh();
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Có lỗi, thầy cô thử lại." });
    }
    setBusy(false);
  }
  const view = msg && <p role={msg.ok ? "status" : "alert"} className={`text-sm font-semibold ${msg.ok ? "text-emerald-700" : "text-red-700"}`}>{msg.text}</p>;
  return { busy, run, view };
}

export type StaffTalk = { id: string; status: string; level: string; durationMs: number | null; noteText: string | null; rubric: Rubric | null; total: number | null; commentVi: string | null; createdAt: string | Date; studentName: string; title: string; placeName: string | null; questions: string[] | null };

/** Giáo viên nghe và chấm bài nói theo rubric 5 tiêu chí (1–5). */
export function TalkReview({ talk }: { talk: StaffTalk }) {
  const { busy, run, view } = useAction();
  const [r, setR] = useState<Rubric>(talk.rubric ?? { content: 3, vocabulary: 3, grammar: 3, pronunciation: 3, fluency: 3 });
  const [comment, setComment] = useState(talk.commentVi ?? "");
  const total = RUBRIC_KEYS.reduce((s, k) => s + r[k], 0);
  return (
    <li className="card flex flex-col gap-3 p-4" data-testid="staff-talk">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-bold">{talk.studentName} · <span lang="en">{talk.title}</span>{talk.placeName ? ` (${talk.placeName})` : ""}</p>
        <span className={`chip ${talk.status === "REVIEWED" ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-900"}`} data-testid="staff-talk-status">{talk.status === "REVIEWED" ? `Đã chấm ${talk.total}/25` : "Chờ chấm"}</span>
      </div>
      <p className="text-xs text-ink-muted">Nộp {new Date(talk.createdAt).toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh" })} · trình độ chọn {talk.level} · {talk.durationMs ? Math.round(talk.durationMs / 1000) : "?"} giây</p>
      <audio controls preload="none" src={`/api/v1/discover/talks/${talk.id}/audio`} className="w-full" />
      {talk.questions && <details className="text-sm"><summary className="cursor-pointer font-semibold">Câu hỏi gợi ý của bài</summary><ol className="mt-1 list-decimal pl-5" lang="en">{talk.questions.map((q) => <li key={q}>{q}</li>)}</ol></details>}
      {talk.noteText && <p className="rounded-lg bg-slate-50 p-2 text-sm"><b>Ghi chú của học sinh:</b> {talk.noteText}</p>}
      <div className="grid gap-2 sm:grid-cols-5">
        {RUBRIC_KEYS.map((k) => (
          <label key={k} className="flex flex-col gap-1 text-xs font-semibold" title={RUBRIC_HINT_VI[k]}>
            {RUBRIC_VI[k]}
            <select className="field h-10" value={r[k]} onChange={(e) => setR({ ...r, [k]: Number(e.target.value) })} data-testid={`rubric-${k}`}>
              {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
        ))}
      </div>
      <label className="flex flex-col gap-1 text-xs font-semibold">Nhận xét cho học sinh
        <textarea className="field min-h-16 text-sm" maxLength={2000} value={comment} onChange={(e) => setComment(e.target.value)} data-testid="talk-comment" />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className="btn-primary" disabled={busy} onClick={() => run(() => apiFetch(`/api/v1/discover/talks/${talk.id}/review`, { method: "POST", json: { rubric: r, commentVi: comment } }), "Đã lưu điểm và nhận xét.")} data-testid="talk-save"><Save className="h-4 w-4" aria-hidden /> Lưu chấm ({total}/25)</button>
        {view}
      </div>
    </li>
  );
}

export function SourcesReviewedButton({ storyId, reviewedAt }: { storyId: string; reviewedAt: string | Date | null }) {
  const { busy, run, view } = useAction();
  if (reviewedAt) return <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-800"><CheckCircle2 className="h-4 w-4" aria-hidden /> Đã đối chiếu nguồn {new Date(reviewedAt).toLocaleDateString("vi-VN")}</span>;
  return (
    <span className="flex flex-wrap items-center gap-2">
      <button type="button" className="btn-ghost" disabled={busy} onClick={() => run(() => apiFetch(`/api/v1/discover/meta/${storyId}/sources-reviewed`, { method: "POST" }), "Đã ghi nhận.")} data-testid="sources-reviewed"><ShieldCheck className="h-4 w-4" aria-hidden /> Tôi đã đối chiếu nguồn</button>
      {view}
    </span>
  );
}

export function CoverUpload({ storyId }: { storyId: string }) {
  const { busy, run, view } = useAction();
  const [file, setFile] = useState<File | null>(null);
  const [credit, setCredit] = useState("");
  return (
    <details className="text-sm">
      <summary className="cursor-pointer font-semibold"><ImageUp className="mr-1 inline h-4 w-4" aria-hidden />Tải ảnh thật của địa danh</summary>
      <div className="mt-2 flex flex-col gap-2">
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} aria-label="Chọn ảnh" />
        <input className="field" placeholder="Nguồn và quyền sử dụng ảnh (bắt buộc)" value={credit} onChange={(e) => setCredit(e.target.value)} maxLength={500} aria-label="Nguồn và quyền sử dụng ảnh" />
        <button type="button" className="btn-ghost self-start" disabled={busy || !file} onClick={() => run(() => { const f = new FormData(); f.append("image", file!); f.append("credit", credit); return apiFetch(`/api/v1/discover/cover/${storyId}`, { method: "POST", body: f }); }, "Đã cập nhật ảnh bìa.")}>Tải lên</button>
        <p className="text-xs text-ink-muted">JPG/PNG/WEBP, tối đa 2 MB. Chỉ dùng ảnh tự chụp hoặc được phép sử dụng; ảnh phải đúng địa danh.</p>
        {view}
      </div>
    </details>
  );
}

const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

/** Soạn/sửa thông tin địa phương (nguồn, hoạt động hướng dẫn viên). Sửa xong phải xác nhận lại nguồn. */
export function MetaEditor({ storyId, initial }: { storyId: string; initial?: LocalLessonMeta }) {
  const { busy, run, view } = useAction();
  const m = initial;
  const [f, setF] = useState({
    placeKey: m?.placeKey ?? "", placeName: m?.placeName ?? "", area: m?.area ?? "", kind: m?.kind ?? "culture", gradeLabel: m?.gradeLabel ?? "Lớp 6–9",
    mapX: String(m?.mapX ?? 50), mapY: String(m?.mapY ?? 50), keywords: (m?.keywords ?? []).join(", "), factNoteVi: m?.factNoteVi ?? "",
    sources: (m?.sources ?? []).map((s) => `${s.title} | ${s.url}`).join("\n"),
    situationVi: m?.tourGuide.situationVi ?? "", questions: (m?.tourGuide.questions ?? []).join("\n"), gKeywords: (m?.tourGuide.keywords ?? []).join(", "), patterns: (m?.tourGuide.patterns ?? []).join("\n"),
    models: Object.fromEntries(GUIDE_LEVELS.map((l) => [l, m?.tourGuide.models[l] ?? ""])) as Record<string, string>,
  });
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  function build(): LocalLessonMeta {
    return {
      placeKey: f.placeKey.trim(), placeName: f.placeName.trim(), area: f.area.trim(), kind: f.kind as LocalLessonMeta["kind"], gradeLabel: f.gradeLabel.trim(),
      mapX: Number(f.mapX), mapY: Number(f.mapY), keywords: f.keywords.split(",").map((x) => x.trim()).filter(Boolean), factNoteVi: f.factNoteVi.trim(),
      sources: lines(f.sources).map((l) => { const [title, url] = l.split("|").map((x) => x.trim()); return { title: title ?? "", url: url ?? "" }; }),
      tourGuide: {
        situationVi: f.situationVi.trim(), questions: lines(f.questions), keywords: f.gKeywords.split(",").map((x) => x.trim()).filter(Boolean), patterns: lines(f.patterns),
        models: Object.fromEntries(Object.entries(f.models).filter(([, v]) => v.trim()).map(([k, v]) => [k, v.trim()])),
      },
    };
  }
  const input = "field h-10";
  return (
    <form className="flex flex-col gap-3 text-sm" onSubmit={(e) => { e.preventDefault(); void run(() => apiFetch(`/api/v1/discover/meta/${storyId}`, { method: "PUT", json: build() }), "Đã lưu. Hãy đối chiếu lại nguồn trước khi đề nghị xuất bản."); }} data-testid="meta-editor">
      <div className="grid gap-2 sm:grid-cols-3">
        <label className="flex flex-col gap-1 font-semibold">Mã địa danh<input className={input} value={f.placeKey} onChange={set("placeKey")} placeholder="vd: mau-son" required /></label>
        <label className="flex flex-col gap-1 font-semibold">Tên địa danh / chủ đề<input className={input} value={f.placeName} onChange={set("placeName")} required /></label>
        <label className="flex flex-col gap-1 font-semibold">Khu vực<input className={input} value={f.area} onChange={set("area")} required /></label>
        <label className="flex flex-col gap-1 font-semibold">Loại<select className={input} value={f.kind} onChange={set("kind")}>{PLACE_KINDS.map((k) => <option key={k} value={k}>{PLACE_KIND_VI[k]}</option>)}</select></label>
        <label className="flex flex-col gap-1 font-semibold">Khối lớp<input className={input} value={f.gradeLabel} onChange={set("gradeLabel")} /></label>
        <div className="grid grid-cols-2 gap-2"><label className="flex flex-col gap-1 font-semibold">Vị trí ngang (0–100)<input className={input} type="number" min={0} max={100} value={f.mapX} onChange={set("mapX")} /></label><label className="flex flex-col gap-1 font-semibold">Vị trí dọc (0–100)<input className={input} type="number" min={0} max={100} value={f.mapY} onChange={set("mapY")} /></label></div>
      </div>
      <label className="flex flex-col gap-1 font-semibold">Từ khóa của bài (cách nhau bởi dấu phẩy)<input className={input} value={f.keywords} onChange={set("keywords")} required /></label>
      <label className="flex flex-col gap-1 font-semibold">Ghi chú đối chiếu thông tin<textarea className="field min-h-16" value={f.factNoteVi} onChange={set("factNoteVi")} /></label>
      <label className="flex flex-col gap-1 font-semibold">Nguồn tham khảo (mỗi dòng: Tên nguồn | https://…)<textarea className="field min-h-20 font-mono text-xs" value={f.sources} onChange={set("sources")} /></label>
      <fieldset className="flex flex-col gap-2 rounded-2xl border border-amber-200 p-3">
        <legend className="px-1 font-bold">Em là hướng dẫn viên</legend>
        <label className="flex flex-col gap-1 font-semibold">Tình huống<textarea className="field min-h-14" value={f.situationVi} onChange={set("situationVi")} required /></label>
        <label className="flex flex-col gap-1 font-semibold">Câu hỏi gợi ý (mỗi dòng một câu)<textarea className="field min-h-20" value={f.questions} onChange={set("questions")} required /></label>
        <label className="flex flex-col gap-1 font-semibold">Từ khóa nói (dấu phẩy)<input className={input} value={f.gKeywords} onChange={set("gKeywords")} required /></label>
        <label className="flex flex-col gap-1 font-semibold">Mẫu câu (mỗi dòng một mẫu)<textarea className="field min-h-16" value={f.patterns} onChange={set("patterns")} required /></label>
        <div className="grid gap-2 sm:grid-cols-2">{GUIDE_LEVELS.map((l) => <label key={l} className="flex flex-col gap-1 font-semibold">Bài nói mẫu {l}<textarea className="field min-h-20" value={f.models[l]} onChange={(e) => setF({ ...f, models: { ...f.models, [l]: e.target.value } })} /></label>)}</div>
      </fieldset>
      <div className="flex flex-wrap items-center gap-3"><button className="btn-primary" disabled={busy} data-testid="meta-save"><Save className="h-4 w-4" aria-hidden /> Lưu thông tin</button>{view}</div>
    </form>
  );
}
