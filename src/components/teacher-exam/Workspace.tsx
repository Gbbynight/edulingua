"use client";
import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, CloudOff, MonitorPlay, Send, Loader2, RefreshCw, TriangleAlert } from "lucide-react";
import { ConfirmAction } from "@/components/ui/ConfirmAction";
import { apiFetch } from "@/lib/client-api";
import { newUploadId } from "@/lib/chunked-upload";
import { releaseBlockers } from "@/lib/teacher-exam/assign";
import { checkExam } from "@/lib/teacher-exam/check-exam";
import { examMetaSchema, fmtPoints, KIND_VI, UNTITLED, type FileRole } from "@/lib/teacher-exam/model";
import { errorText, uploadExamFile } from "@/lib/teacher-exam/upload-client";
import type { ExamFileView, ExamView } from "@/server/services/teacher-exam.service";
import { FileDrop } from "./FileDrop";
import { MetaFields } from "./MetaFields";
import { PasteBox, type PasteHandle } from "./PasteBox";
import { PreviewStep } from "./PreviewStep";
import { ReviewStep } from "./ReviewStep";
import { ShareBox } from "./ShareBox";
import { SourceFiles, type FileItem } from "./SourceFiles";
import { useExamDraft } from "./useExamDraft";

const STEPS = [["Thông tin và file", "Thông tin"], ["Kiểm tra câu hỏi", "Kiểm tra"], ["Xem trước", "Xem trước"]] as const;

export function Workspace({ initial, userId, step: first, share }: { initial: ExamView; userId: string; step: number; share: { status: string | null; note: string | null; assigned: number } }) {
  const router = useRouter();
  const draft = useExamDraft(initial, userId);
  const { meta, content } = draft.draft;
  const [step, setStep] = useState(first);
  const [files, setFiles] = useState(initial.files);
  const [original, setOriginal] = useState(initial.original);
  const [sending, setSending] = useState<FileItem[]>([]);
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const paste = useRef<PasteHandle>(null);
  const pasteKey = useRef<PasteHandle>(null);
  const copyKey = useRef<string | null>(null);
  const top = useRef<HTMLDivElement>(null);
  const report = useMemo(() => checkExam(content, meta.scale), [content, meta.scale]);
  const base = `/api/v1/teacher/exams/${initial.id}`;
  const shown = files.filter((f) => !f.extracted);
  const tests = original.find((d) => d.tests?.length);
  const hasExamFile = shown.some((f) => f.role === "EXAM");

  const go = (n: number) => {
    setStep(n);
    setErr(null);
    history.replaceState(null, "", `?buoc=${n}`);
    top.current?.scrollIntoView();
  };
  const fail = async (f: () => Promise<unknown>) => {
    setErr(null);
    try {
      await f();
    } catch (e) {
      setErr(errorText(e));
    }
  };
  async function upload(file: File): Promise<ExamFileView | null> {
    const key = newUploadId();
    const patch = (p: Partial<FileItem>) => setSending((l) => l.map((x) => (x.key === key ? { ...x, ...p } : x)));
    setSending((l) => [...l, { key, name: file.name, size: file.size, role: "EXAM", state: "sending", progress: 0 }]);
    try {
      const f = await uploadExamFile(initial.id, file, { onProgress: (progress) => patch({ progress }) });
      setFiles((l) => (l.some((x) => x.id === f.id) ? l : [...l, f]));
      setSending((l) => l.filter((x) => x.key !== key));
      return f;
    } catch (e) {
      setSending((l) => l.filter((x) => x.key !== key));
      setErr(`${file.name}: ${errorText(e)}`);
      return null;
    }
  }
  async function analyze(extra: { test?: number; paste?: boolean }) {
    await fail(async () => {
      const box = extra.paste ? { exam: paste.current!.read(), answers: pasteKey.current!.read() } : undefined;
      if (box && !box.exam.length) return setErr("Ô “Đề thi” đang trống. Hãy dán đề vào ô đó.");
      setBusy("Đang đọc đề…");
      try {
        if (!(await draft.save())) return setErr("Chưa lưu được phần đang sửa nên chưa đọc lại. Hãy thử lại sau ít phút.");
        const r = await apiFetch<{ exam: ExamView }>(`${base}/analyze`, { method: "POST", json: { version: draft.version.current, auto: [], test: extra.test ?? tests?.test ?? 0, ...(box ? { paste: box } : {}) } });
        draft.replace(r.exam);
        setFiles(r.exam.files);
        setOriginal(r.exam.original);
        go(2);
      } finally {
        setBusy(null);
      }
    });
  }
  const keepMine = () =>
    fail(async () => {
      copyKey.current ??= newUploadId();
      const r = await apiFetch<{ id: string }>("/api/v1/teacher/exams/copy", { method: "POST", json: { clientKey: copyKey.current, from: "mine", id: initial.id, ...draft.draft } });
      draft.drop();
      router.push(`/teacher/exams/${r.id}?buoc=2`);
    });
  const useNewest = () =>
    fail(async () => {
      const e = await apiFetch<ExamView>(base);
      draft.replace(e);
      setFiles(e.files);
      setOriginal(e.original);
    });
  const blockers = useMemo(() => releaseBlockers(content, meta), [content, meta]);
  const titleBad = !examMetaSchema.shape.title.safeParse(meta.title).success;

  return (
    <div ref={top} className="flex scroll-mt-4 flex-col gap-5 pb-24">
      <div>
        <h1 className="break-words font-headline text-2xl font-bold">{meta.title || UNTITLED}</h1>
        <p className="text-sm text-ink-muted">{[meta.grade && `Lớp ${meta.grade}`, KIND_VI[meta.kind], meta.durationMinutes && `${meta.durationMinutes} phút`, `Thang điểm ${fmtPoints(meta.scale)}`, meta.schoolYear && `Năm học ${meta.schoolYear}`].filter(Boolean).join(" • ")}</p>
      </div>
      <nav aria-label="Các bước đăng đề">
        <ol className="grid grid-cols-3 gap-2">
          {STEPS.map(([long, short], i) => {
            const n = i + 1, on = step === n;
            return (
              <li key={long}>
                <button type="button" aria-current={on ? "step" : undefined} onClick={() => go(n)} data-testid={`step-${n}`} className={`flex h-full min-h-14 w-full items-center justify-center gap-1.5 rounded-2xl border-2 px-1 py-2 text-center text-sm font-bold sm:gap-2 sm:px-2 sm:text-base ${on ? "border-cham bg-cham text-white" : "border-outline-variant bg-white text-ink"}`}>
                  <span className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-full sm:flex ${on ? "bg-white text-cham" : "bg-surface-container"}`}>{n}</span><span className="sm:hidden">{n}. {short}</span><span className="hidden sm:inline">{long}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {draft.state.kind === "conflict" && (
        <div role="alert" className="flex flex-col gap-3 rounded-2xl bg-warning-container p-4 text-on-warning-container" data-testid="conflict">
          <p className="font-bold">Đề này đã được sửa ở nơi khác (máy khác hoặc cửa sổ khác) sau khi thầy cô mở trang này.</p>
          <p>Phần đang hiện ở đây chưa được lưu. Thầy cô muốn làm gì?</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="btn-primary" onClick={keepMine} data-testid="keep-mine">Lưu phần này thành đề mới</button>
            <button type="button" className="btn-ghost" onClick={useNewest} data-testid="use-newest">Mở bản mới nhất</button>
          </div>
        </div>
      )}
      {draft.restored && <p role="status" className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-info-container p-4 text-on-info-container" data-testid="restored">Đã khôi phục phần thầy cô soạn lần trước mà chưa kịp lưu.<button type="button" className="min-h-11 font-bold underline underline-offset-4" onClick={draft.dismissRestored}>Đã hiểu</button></p>}
      {err && <p role="alert" className="rounded-2xl bg-error-container p-4 font-bold text-on-error-container">{err}</p>}
      {sending.length > 0 && step !== 1 && <p role="status" className="rounded-2xl bg-info-container p-3 text-on-info-container">Đang tải {sending.map((s) => `${s.name} (${Math.round((s.progress ?? 0) * 100)}%)`).join(", ")}…</p>}

      {step === 1 && (
        <div className="flex flex-col gap-8">
          <section aria-label="Thông tin đề"><MetaFields meta={meta} onChange={(p) => draft.edit((d) => ({ ...d, meta: { ...d.meta, ...p } }), `meta:${Object.keys(p).join()}`)} /></section>
          <section className="flex flex-col gap-4" aria-labelledby="src-h">
            <h2 id="src-h" className="font-headline text-xl font-bold">File của đề</h2>
            <SourceFiles disabled={Boolean(busy)} items={shown.map((f) => ({ key: f.id, name: f.name, size: f.sizeBytes, role: f.role }))}
              onRole={(id, role: FileRole) => fail(async () => { const r = await apiFetch<{ file: ExamFileView }>(`${base}/files/${id}`, { method: "PATCH", json: { role } }); setFiles((l) => l.map((x) => (x.id === id ? r.file : x))); })}
              onRemove={(id) => fail(async () => { if (!(await draft.save())) return setErr("Đề chưa lưu được nên chưa xóa file. Hãy đợi lưu xong rồi thử lại."); await apiFetch(`${base}/files/${id}`, { method: "DELETE" }); setFiles((await apiFetch<ExamView>(base)).files); })} />
            {sending.length > 0 && <ul className="flex flex-col gap-1">{sending.map((s) => <li key={s.key} className="text-sm">{s.name}: đang tải {Math.round((s.progress ?? 0) * 100)}% <progress className="h-2 w-full" value={s.progress ?? 0} max={1} aria-label={`Đang tải ${s.name}`} /></li>)}</ul>}
            <FileDrop compact disabled={Boolean(busy)} onFiles={async (fs) => { for (const f of fs) await upload(f); }} />
            {hasExamFile && (report.total ? (
              <ConfirmAction question="Kết quả đọc mới sẽ thay toàn bộ câu hỏi đang có. Đọc lại?" confirmLabel="Đọc lại" className="btn-ghost self-start" disabled={Boolean(busy)} onConfirm={() => analyze({})} testId="reread"><RefreshCw className="h-4 w-4" aria-hidden /> {busy ?? "Đọc lại đề từ file"}</ConfirmAction>
            ) : (
              <button type="button" className="btn-quest self-start" disabled={Boolean(busy) || sending.length > 0} onClick={() => void analyze({})}>{busy ?? "Đọc đề"}</button>
            ))}
            <details>
              <summary className="min-h-11 cursor-pointer py-2 font-bold text-aurora-blue">Dán đề thay cho file</summary>
              <div className="mt-2 flex flex-col gap-4">
                <PasteBox ref={paste} tall label="Đề thi" hint="Dán đề vào đây." testId="ws-paste-exam" />
                <PasteBox ref={pasteKey} label="Đáp án (nếu để riêng)" hint="Ví dụ: 1. A   2. C   3. B" testId="ws-paste-answers" />
                <ConfirmAction question="Nội dung dán sẽ thay toàn bộ câu hỏi đang có. Tiếp tục?" confirmLabel="Đọc phần dán" className="btn-ghost self-start" disabled={Boolean(busy)} onConfirm={() => analyze({ paste: true })}>{busy ?? "Đọc phần vừa dán"}</ConfirmAction>
              </div>
            </details>
          </section>
        </div>
      )}

      {step === 2 && (
        <>
          {tests?.tests && hasExamFile && (
            <TestPicker names={tests.tests} current={tests.test ?? 0} busy={busy} onPick={(t) => analyze({ test: t })} />
          )}
          <ReviewStep examId={initial.id} draft={draft} report={report} original={original} files={files} upload={upload} />
        </>
      )}

      {step === 3 && (
        <>
          {(report.missing > 0 || report.review > 0 || titleBad) && (
            <p className="rounded-2xl bg-warning-container p-4 text-on-warning-container">
              {[titleBad && "Đề chưa có tên.", report.missing > 0 && `Còn ${report.missing} câu thiếu đáp án.`, report.review > 0 && `Còn ${report.review} câu cần kiểm tra.`].filter(Boolean).join(" ")} Thầy cô vẫn lưu được và sửa sau.
            </p>
          )}
          <PreviewStep examId={initial.id} meta={meta} content={content} />
          <div className="grid gap-4 lg:grid-cols-2">
            <section className="card flex flex-col items-start gap-3 p-4" aria-labelledby="give-h">
              <h3 id="give-h" className="font-headline text-lg font-bold">Giao cho lớp</h3>
              <p>{share.assigned ? `Đề đã giao cho ${share.assigned} lớp. Phần sửa sau khi giao không tự đổi bài các em đang làm.` : "Chỉ thầy cô xem được đề cho tới khi giao."}</p>
              {blockers.length > 0 && <div className="w-full rounded-2xl bg-warning-container p-3 text-on-warning-container" data-testid="blockers"><p className="font-bold">Cần sửa trước khi giao:</p><ul className="list-disc pl-5">{blockers.map((b) => <li key={b}>{b}</li>)}</ul></div>}
              <div className="flex flex-wrap gap-2">
                <button type="button" className="btn-quest" disabled={blockers.length > 0 || draft.state.kind === "conflict"} onClick={async () => { if (await draft.save()) router.push(`/teacher/exams/${initial.id}/assign`); }} data-testid="go-assign"><Send className="h-5 w-5" aria-hidden /> Giao cho lớp</button>
                <button type="button" className="btn-ghost" disabled={!report.total} onClick={async () => { if (await draft.save()) router.push(`/teacher/exams/${initial.id}/present`); }}><MonitorPlay className="h-4 w-4" aria-hidden /> Trình chiếu</button>
                <Link href={`/teacher/exams/${initial.id}/versions`} className="btn-ghost">Lịch sử phiên bản</Link>
              </div>
            </section>
            <ShareBox examId={initial.id} share={share.status} note={share.note} disabled={blockers.length > 0 || draft.state.kind === "conflict"} getVersion={async () => ((await draft.save()) ? draft.version.current : null)} />
          </div>
        </>
      )}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-outline-variant bg-surface px-4 py-2 print:hidden">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 sm:px-2">
          <SaveStatus state={draft.state} onRetry={() => void draft.save()} />
          <div className="ml-auto flex gap-2">
            {step > 1 && <button type="button" className="btn-ghost" onClick={() => go(step - 1)}><ArrowLeft className="h-4 w-4" aria-hidden /> {step === 3 ? <><span className="sm:hidden">Sửa tiếp</span><span className="hidden sm:inline">Quay lại chỉnh sửa</span></> : "Trước"}</button>}
            {step < 3 ? (
              <button key="next" type="button" className="btn-primary" onClick={() => go(step + 1)} data-testid="next-step">{step === 1 ? "Kiểm tra câu hỏi" : "Xem trước"} <ArrowRight className="h-4 w-4" aria-hidden /></button>
            ) : (
              <button key="save" type="button" className="btn-quest" data-testid="save-draft" disabled={draft.state.kind === "conflict"}
                onClick={async () => {
                  if (await draft.save()) router.push("/teacher/exams");
                }}>
                <Check className="h-4 w-4" aria-hidden /> Lưu bản nháp
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TestPicker({ names, current, busy, onPick }: { names: string[]; current: number; busy: string | null; onPick: (t: number) => Promise<void> }) {
  const [pick, setPick] = useState(current);
  return (
    <div className="card flex flex-wrap items-end gap-3 p-4">
      <label className="flex min-w-56 flex-1 flex-col gap-1"><span className="label">File này có {names.length} đề. Thầy cô muốn đăng đề nào?</span>
        <select className="field" value={pick} onChange={(e) => setPick(Number(e.target.value))} data-testid="pick-test">{names.map((n, i) => <option key={i} value={i}>{n}</option>)}</select>
      </label>
      {pick !== current && <ConfirmAction question="Câu hỏi đang có sẽ được thay bằng đề vừa chọn. Tiếp tục?" confirmLabel="Đọc đề này" className="btn-primary" disabled={Boolean(busy)} onConfirm={() => onPick(pick)}>{busy ?? "Đọc đề này"}</ConfirmAction>}
    </div>
  );
}

function SaveStatus({ state, onRetry }: { state: { kind: string; text?: string }; onRetry: () => void }) {
  const wrap = "flex min-w-0 items-center gap-1.5 text-sm font-bold";
  return (
    <div role="status" aria-live="polite" data-testid="save-state" data-state={state.kind} className="min-w-0 max-w-full">
      {state.kind === "saved" && <span className={`${wrap} text-success`}><Check className="h-4 w-4" aria-hidden /> Đã lưu</span>}
      {(state.kind === "saving" || state.kind === "dirty") && <span className={`${wrap} text-ink-muted`}><Loader2 className="h-4 w-4 motion-safe:animate-spin" aria-hidden /> Đang lưu…</span>}
      {state.kind === "offline" && <span className={`${wrap} text-on-warning-container`}><CloudOff className="h-4 w-4 shrink-0" aria-hidden /> {state.text ?? "Mất mạng. Phần vừa sửa đang giữ trên máy này, có mạng sẽ tự lưu."}</span>}
      {state.kind === "conflict" && <span className={`${wrap} text-error`}><TriangleAlert className="h-4 w-4" aria-hidden /> Chưa lưu</span>}
      {state.kind === "error" && <span className={`${wrap} flex-wrap text-error`}>{state.text} <button type="button" className="min-h-11 underline underline-offset-4" onClick={onRetry}>Lưu lại</button></span>}
    </div>
  );
}
