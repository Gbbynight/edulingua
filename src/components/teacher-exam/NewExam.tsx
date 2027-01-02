"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ClipboardPaste, Copy, Download, FileText, ImageIcon, PencilLine, Play } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { newUploadId } from "@/lib/chunked-upload";
import { DEFAULT_META, type ExamMeta, type FileRole } from "@/lib/teacher-exam/model";
import { TEMPLATES } from "@/lib/teacher-exam/templates";
import { roleByName } from "@/lib/teacher-exam/uploads";
import { errorText, uploadExamFile } from "@/lib/teacher-exam/upload-client";
import type { ExamView } from "@/server/services/teacher-exam.service";
import { FileDrop } from "./FileDrop";
import { MetaFields } from "./MetaFields";
import { PasteBox, type PasteHandle } from "./PasteBox";
import { SourceFiles, type FileItem } from "./SourceFiles";

export type Way = "word" | "paste" | "manual" | "copy";
const WAYS: { key: Way; title: string; text: string; Icon: typeof FileText; best?: boolean }[] = [
  { key: "word", title: "Tải đề từ Word", text: "Chọn file đề và đáp án có sẵn trên máy. Hệ thống tự tách câu hỏi.", Icon: FileText, best: true },
  { key: "paste", title: "Sao chép và dán", text: "Chép đề từ Word hoặc Google Docs rồi dán vào đây.", Icon: ClipboardPaste },
  { key: "manual", title: "Soạn trực tiếp", text: "Nhập từng câu hỏi trên trang web.", Icon: PencilLine },
  { key: "copy", title: "Nhân bản đề có sẵn", text: "Lấy một đề đã có rồi sửa lại.", Icon: Copy },
];
type Item = FileItem & { file: File; roleSet?: boolean; remoteId?: string };
const FIELDS = ["title", "grade", "kind", "level", "durationMinutes", "scale", "schoolYear"] as const;

export function NewExam({ way, copyList }: { way: Way | null; copyList: React.ReactNode }) {
  const router = useRouter();
  const [meta, setMeta] = useState<ExamMeta>(DEFAULT_META);
  const [touched, setTouched] = useState<Set<string>>(new Set());
  const [items, setItems] = useState<Item[]>([]);
  const [template, setTemplate] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const exam = useRef<PasteHandle>(null);
  const answers = useRef<PasteHandle>(null);
  const clientKey = useRef<string | null>(null);
  const made = useRef<string | null>(null);
  const running = useRef(false);
  const onMeta = (p: Partial<ExamMeta>) => {
    setMeta((m) => ({ ...m, ...p }));
    setTouched((t) => new Set([...t, ...Object.keys(p)]));
  };
  const patchItem = (key: string, p: Partial<Item>) => setItems((l) => l.map((x) => (x.key === key ? { ...x, ...p } : x)));
  const add = (files: File[]) =>
    setItems((l) => [...l, ...files.filter((f) => !l.some((x) => x.name === f.name && x.size === f.size)).map((file): Item => ({ key: newUploadId(), file, name: file.name, size: file.size, role: roleByName(file.name), state: "waiting" }))]);

  /** Tạo bản thảo (một lần duy nhất cho mỗi lần đăng, dù bấm lại nhiều lần). */
  async function ensure(method: "WORD" | "PASTE" | "MANUAL"): Promise<{ id: string; version: number }> {
    clientKey.current ??= newUploadId();
    const retry = made.current !== null;
    const r = await apiFetch<{ id: string; version: number }>("/api/v1/teacher/exams", { method: "POST", json: { clientKey: clientKey.current, method, meta: Object.fromEntries(FIELDS.filter((k) => touched.has(k)).map((k) => [k, meta[k]])), ...(method === "MANUAL" && template ? { template } : {}) } });
    made.current = r.id;
    if (!retry) return r;
    // Lần trước chưa xong, giáo viên có thể đã sửa thông tin → lưu lại thông tin mới
    const now = await apiFetch<ExamView>(`/api/v1/teacher/exams/${r.id}`);
    const saved = await apiFetch<{ version: number }>(`/api/v1/teacher/exams/${r.id}`, { method: "PUT", json: { version: now.version, meta: { ...now.meta, ...Object.fromEntries(FIELDS.filter((k) => touched.has(k)).map((k) => [k, meta[k]])) }, content: now.content } });
    return { id: r.id, version: saved.version };
  }
  async function run(f: () => Promise<string>) {
    if (running.current) return;
    running.current = true;
    setErr(null);
    try {
      router.push(await f());
    } catch (e) {
      setErr(errorText(e));
      setBusy(null);
      running.current = false;
    }
  }
  const auto = () => FIELDS.filter((k) => !touched.has(k) || meta[k] === "" || meta[k] === null);

  const fromWord = () =>
    run(async () => {
      setBusy("Đang chuẩn bị…");
      const e = await ensure("WORD");
      let failed = 0;
      for (const [i, it] of items.entries()) {
        if (it.remoteId) continue;
        setBusy(`Đang tải file ${i + 1} trên ${items.length}…`);
        patchItem(it.key, { state: "sending", progress: 0, error: undefined });
        try {
          const f = await uploadExamFile(e.id, it.file, { role: it.roleSet ? it.role : undefined, onProgress: (progress) => patchItem(it.key, { progress }) });
          patchItem(it.key, { state: "done", remoteId: f.id, role: f.role });
        } catch (x) {
          failed++;
          patchItem(it.key, { state: "error", error: errorText(x) });
        }
      }
      if (failed) throw new ClientApiError(0, "FILES", `Có ${failed} file chưa tải được, xem lý do ở từng file. Bấm “Đọc đề” để thử lại, hoặc bỏ file đó ra.`);
      setBusy("Đang đọc đề và ghép đáp án…");
      await apiFetch(`/api/v1/teacher/exams/${e.id}/analyze`, { method: "POST", json: { version: e.version, auto: auto() } });
      return `/teacher/exams/${e.id}?buoc=2`;
    });
  const fromPaste = () =>
    run(async () => {
      const blocks = exam.current!.read();
      setBusy("Đang đọc đề và ghép đáp án…");
      const e = await ensure("PASTE");
      await apiFetch(`/api/v1/teacher/exams/${e.id}/analyze`, { method: "POST", json: { version: e.version, auto: auto(), paste: { exam: blocks, answers: answers.current!.read() } } });
      return `/teacher/exams/${e.id}?buoc=2`;
    });
  const manual = () =>
    run(async () => {
      setBusy("Đang tạo đề…");
      return `/teacher/exams/${(await ensure("MANUAL")).id}?buoc=2`;
    });

  async function changeRole(key: string, role: FileRole) {
    const it = items.find((x) => x.key === key)!;
    patchItem(key, { role, roleSet: true });
    if (it.remoteId && made.current) await apiFetch(`/api/v1/teacher/exams/${made.current}/files/${it.remoteId}`, { method: "PATCH", json: { role } }).catch((e) => setErr(errorText(e)));
  }
  async function removeItem(key: string) {
    const it = items.find((x) => x.key === key)!;
    if (it.remoteId && made.current) {
      try {
        await apiFetch(`/api/v1/teacher/exams/${made.current}/files/${it.remoteId}`, { method: "DELETE" });
      } catch (e) {
        return setErr(errorText(e));
      }
    }
    setItems((l) => l.filter((x) => x.key !== key));
  }
  async function trySample() {
    setErr(null);
    try {
      add(
        await Promise.all(
          [["de-mau.docx", "Đề mẫu lớp 8.docx"], ["dap-an-mau.docx", "Đáp án đề mẫu lớp 8.docx"]].map(async ([path, name]) => {
            const r = await fetch(`/mau-de/${path}`);
            if (!r.ok) throw new Error();
            return new File([await r.arrayBuffer()], name);
          }),
        ),
      );
    } catch {
      setErr("Chưa tải được đề mẫu. Kiểm tra mạng rồi bấm lại.");
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-headline text-2xl font-bold sm:text-3xl">Đăng đề</h1>
        <p className="mt-1 text-base text-ink-muted">Chọn cách đưa đề lên. Đề luôn riêng tư, chỉ thầy cô xem được.</p>
      </div>
      <nav aria-label="Cách tạo đề" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {WAYS.map((w) => (
          <Link key={w.key} href={`/teacher/exams/new?cach=${w.key}`} scroll={false} aria-current={way === w.key ? "true" : undefined} data-testid={`way-${w.key}`}
            className={`relative flex items-start gap-3 rounded-3xl border-2 bg-white p-4 sm:flex-col ${way === w.key ? "border-ngoc outline outline-2 outline-ngoc" : "border-outline-variant hover:border-ngoc"}`}>
            <w.Icon className="h-9 w-9 shrink-0 text-ngoc-dam" aria-hidden />
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2 font-headline text-lg font-bold">{w.title}{w.best && <span className="chip bg-success-container text-on-success-container">Khuyên dùng</span>}</span>
              <span className="mt-1 block text-sm text-ink-muted">{w.text}</span>
            </span>
          </Link>
        ))}
      </nav>

      {(way === "word" || way === "paste" || way === "manual") && (
        <div className="flex flex-col gap-6" aria-busy={Boolean(busy)}>
          {way === "word" && (
            <section className="flex flex-col gap-4" aria-labelledby="files-h">
              <h2 id="files-h" className="font-headline text-xl font-bold">Chọn file</h2>
              <FileDrop onFiles={add} disabled={Boolean(busy)} />
              <SourceFiles items={items} disabled={Boolean(busy)} onRole={changeRole} onRemove={removeItem} />
              <div className="flex flex-wrap gap-2">
                <a className="btn-ghost" href="/mau-de/de-mau.docx" download="De-mau-EduLingua.docx"><Download className="h-4 w-4" aria-hidden /> Tải đề Word mẫu</a>
                <a className="btn-ghost" href="/mau-de/dap-an-mau.docx" download="Dap-an-mau-EduLingua.docx"><Download className="h-4 w-4" aria-hidden /> Tải đáp án mẫu</a>
                <Link className="btn-ghost" href="/teacher/exams/guide"><ImageIcon className="h-4 w-4" aria-hidden /> Xem hướng dẫn bằng hình ảnh</Link>
                <button type="button" className="btn-ghost" disabled={Boolean(busy)} onClick={trySample} data-testid="try-sample"><Play className="h-4 w-4" aria-hidden /> Dùng thử với đề mẫu</button>
              </div>
            </section>
          )}
          {way === "paste" && (
            <section className="flex flex-col gap-4" aria-labelledby="paste-h">
              <h2 id="paste-h" className="font-headline text-xl font-bold">Dán nội dung</h2>
              <p className="text-base">Trong Word, bấm Ctrl + A để chọn hết, Ctrl + C để chép. Bấm vào ô dưới đây rồi bấm Ctrl + V. Trên điện thoại, nhấn giữ vào ô rồi chọn Dán.</p>
              <PasteBox ref={exam} tall label="Đề thi" hint="Dán đề vào đây. Đáp án nằm cuối đề cũng được." testId="paste-exam" />
              <PasteBox ref={answers} label="Đáp án (nếu để riêng)" hint="Ví dụ: 1. A   2. C   3. B" testId="paste-answers" />
            </section>
          )}
          {way === "manual" && (
            <fieldset className="flex flex-col gap-3">
              <legend className="mb-3 font-headline text-xl font-bold">Chọn khung đề</legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[{ key: "", name: "Đề trống", note: "Tự thêm từng phần, từng câu." }, ...TEMPLATES].map((t) => (
                  <label key={t.key} className={`flex cursor-pointer items-start gap-3 rounded-2xl border-2 bg-white p-4 ${template === t.key ? "border-ngoc" : "border-outline-variant"}`}>
                    <input type="radio" name="template" className="mt-1 h-5 w-5" checked={template === t.key} onChange={() => setTemplate(t.key)} data-testid={`template-${t.key || "blank"}`} />
                    <span><span className="block font-bold">{t.name}</span><span className="text-sm text-ink-muted">{t.note}</span></span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}
          <section className="flex flex-col gap-4" aria-labelledby="meta-h">
            <div>
              <h2 id="meta-h" className="font-headline text-xl font-bold">Thông tin đề</h2>
              <p className="text-sm text-ink-muted">{way === "manual" ? "Có thể điền sau." : "Có thể để trống. Hệ thống tự điền từ đề, thầy cô sửa lại được."}</p>
            </div>
            <MetaFields meta={meta} onChange={onMeta} autoHint={way !== "manual"} />
          </section>
          {err && <p role="alert" className="rounded-2xl bg-error-container p-4 text-base font-bold text-on-error-container" data-testid="new-exam-error">{err}</p>}
          <div className="sticky bottom-0 -mx-4 flex flex-wrap items-center gap-3 border-t border-outline-variant bg-surface px-4 py-3 sm:static sm:mx-0 sm:border-0 sm:bg-transparent sm:px-0">
            <button type="button" className="btn-quest w-full sm:w-auto" disabled={Boolean(busy) || (way === "word" && !items.length)} data-testid="read-exam"
              onClick={() => {
                if (way === "word") void fromWord();
                else if (way === "manual") void manual();
                else if (!exam.current?.read().length) setErr("Ô “Đề thi” đang trống. Hãy dán đề vào ô đó.");
                else void fromPaste();
              }}>
              {busy ?? (way === "manual" ? "Bắt đầu soạn" : "Đọc đề")}
            </button>
            {way === "word" && !items.length && <p className="text-sm text-ink-muted">Hãy chọn ít nhất một file đề.</p>}
          </div>
        </div>
      )}
      {way === "copy" && copyList}
    </div>
  );
}
