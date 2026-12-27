"use client";
/**
 * Trình soạn bài học cho giáo viên (v0.9.0): thông tin chung + 6 loại câu, lưu có chống ghi đè (version),
 * xem trước như học sinh, xuất bản / về nháp / lưu trữ.
 */
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus, Save, Trash2, Upload, Undo2, Archive } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import {
  ITEM_KINDS,
  KIND_VI,
  LESSON_SKILLS,
  SKILL_VI,
  allIds,
  lessonContentSchema,
  newItemId,
  publicItems,
  type ItemKind,
  type LessonContent,
  type LessonItem,
  type LessonSkill,
} from "@/lib/lessons";
import { LessonPlayer } from "./LessonPlayer";
import { ConfirmAction } from "@/components/ui/ConfirmAction";

type Meta = { title: string; description: string; grade: number | null; cefr: string | null; skill: LessonSkill; imageKey: string | null };
type Status = "DRAFT" | "PUBLISHED" | "ARCHIVED" | "IN_REVIEW";

const IMAGE_LABEL: Record<string, string> = {
  "topic-school-life": "Trường học",
  "topic-technology": "Công nghệ",
  "topic-environment": "Môi trường",
  "module-hsg": "Chiếc cúp (ôn thi)",
  "module-speaking": "Luyện nói",
  "module-stories": "Truyện, đọc hiểu",
  "module-dictionary": "Từ điển, từ vựng",
  "ipa-wave": "Phát âm, nghe",
  "hero-explorers": "Khám phá",
};

function blank(kind: ItemKind, id: string, nextId: () => string): LessonItem {
  switch (kind) {
    case "MCQ":
      return { id, kind, prompt: "", options: ["", ""], answer: 0 };
    case "GAP":
      return { id, kind, prompt: "", accepted: [""] };
    case "MATCH":
      return { id, kind, prompt: "", pairs: [{ left: "", right: "" }, { left: "", right: "" }] };
    case "ORDER":
      return { id, kind, prompt: "", sentence: "" };
    case "READING":
      return { id, kind, passage: "", questions: [{ id: nextId(), kind: "MCQ", prompt: "", options: ["", ""], answer: 0 }] };
    case "ESSAY":
      return { id, kind, prompt: "", minWords: 30, maxPoints: 5 };
  }
}

export function LessonEditor({
  lessonId,
  initialMeta,
  initialContent,
  initialVersion,
  initialStatus,
  imageKeys,
}: {
  lessonId: string;
  initialMeta: Meta;
  initialContent: LessonContent;
  initialVersion: number;
  initialStatus: Status;
  imageKeys: readonly string[];
}) {
  const router = useRouter();
  const [meta, setMeta] = useState<Meta>(initialMeta);
  const [items, setItems] = useState<LessonItem[]>(initialContent.items);
  const [version, setVersion] = useState(initialVersion);
  const [status, setStatus] = useState<Status>(initialStatus);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [preview, setPreview] = useState(false);
  const [confirmDel, setConfirmDel] = useState<string | null>(null);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const check = useMemo(() => lessonContentSchema.safeParse({ items }), [items]);
  const issues = useMemo(() => {
    const byItem: Record<number, string[]> = {};
    if (!check.success)
      for (const i of check.error.issues) {
        const idx = typeof i.path[1] === "number" ? i.path[1] : -1;
        (byItem[idx] ??= []).push(i.message);
      }
    return byItem;
  }, [check]);

  function touch() {
    setDirty(true);
    setMsg(null);
  }
  function update(i: number, it: LessonItem) {
    setItems((p) => p.map((x, j) => (j === i ? it : x)));
    touch();
  }
  function nextIdFactory() {
    const used = new Set(allIds({ items }));
    return () => {
      const id = newItemId(used);
      used.add(id);
      return id;
    };
  }
  function add(kind: ItemKind) {
    const nid = nextIdFactory();
    setItems((p) => [...p, blank(kind, nid(), nid)]);
    touch();
  }
  function move(i: number, d: -1 | 1) {
    setItems((p) => {
      const n = [...p];
      const j = i + d;
      if (j < 0 || j >= n.length) return p;
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });
    touch();
  }
  function remove(i: number) {
    setItems((p) => p.filter((_, j) => j !== i));
    setConfirmDel(null);
    touch();
  }

  async function save(): Promise<boolean> {
    if (!check.success) {
      setMsg({ ok: false, text: "Còn câu chưa hợp lệ (xem chữ đỏ trong từng câu)." });
      return false;
    }
    setBusy(true);
    setMsg(null);
    try {
      const r = await apiFetch<{ version: number }>(`/api/v1/teacher/lessons/${lessonId}`, {
        method: "PUT",
        json: { ...meta, description: meta.description || null, content: check.data, version },
      });
      setVersion(r.version);
      setDirty(false);
      setMsg({ ok: true, text: "Đã lưu bài học." });
      router.refresh();
      return true;
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? (Object.values(e.details ?? {})[0] ?? e.message) : "Có lỗi xảy ra." });
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function changeStatus(next: Exclude<Status, "IN_REVIEW">) {
    if (dirty && !(await save())) return;
    setBusy(true);
    try {
      await apiFetch(`/api/v1/teacher/lessons/${lessonId}`, { method: "PATCH", json: { status: next } });
      setStatus(next);
      setMsg({ ok: true, text: next === "PUBLISHED" ? "Đã xuất bản – học sinh các lớp của thầy cô làm được bài này." : next === "ARCHIVED" ? "Đã lưu trữ bài học." : "Đã chuyển về nháp – học sinh tạm không thấy bài." });
      router.refresh();
      if (next === "ARCHIVED") router.push("/teacher/lessons");
    } catch (e) {
      setMsg({ ok: false, text: e instanceof ClientApiError ? e.message : "Có lỗi xảy ra." });
    } finally {
      setBusy(false);
    }
  }

  const previewItems = useMemo(() => (preview && check.success ? publicItems(check.data, `${lessonId}:preview`) : []), [preview, check, lessonId]);

  return (
    <div className="flex flex-col gap-5">
      <section className="card grid gap-3 p-5 sm:grid-cols-2" aria-label="Thông tin chung">
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="label">Tên bài học</span>
          <input className="field" value={meta.title} maxLength={160} onChange={(e) => (setMeta({ ...meta, title: e.target.value }), touch())} data-testid="lesson-title" />
        </label>
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="label">Mô tả / hướng dẫn cho học sinh (không bắt buộc)</span>
          <textarea className="field min-h-20" value={meta.description} maxLength={1000} onChange={(e) => (setMeta({ ...meta, description: e.target.value }), touch())} />
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="label">Kỹ năng chính</span>
          <select className="field" value={meta.skill} onChange={(e) => (setMeta({ ...meta, skill: e.target.value as LessonSkill }), touch())}>
            {LESSON_SKILLS.map((s) => <option key={s} value={s}>{SKILL_VI[s]}</option>)}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="flex flex-col gap-1.5">
            <span className="label">Khối</span>
            <select className="field" value={meta.grade ?? ""} onChange={(e) => (setMeta({ ...meta, grade: e.target.value ? Number(e.target.value) : null }), touch())}>
              <option value="">Mọi khối</option>
              {[6, 7, 8, 9].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="label">Trình độ</span>
            <select className="field" value={meta.cefr ?? ""} onChange={(e) => (setMeta({ ...meta, cefr: e.target.value || null }), touch())}>
              <option value="">—</option>
              {["A1", "A2", "B1", "B2"].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </label>
        </div>
        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="label">Hình minh họa</span>
          <select className="field" value={meta.imageKey ?? ""} onChange={(e) => (setMeta({ ...meta, imageKey: e.target.value || null }), touch())}>
            {imageKeys.map((k) => <option key={k} value={k}>{IMAGE_LABEL[k] ?? k}</option>)}
          </select>
        </label>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-headline text-lg font-bold">Câu hỏi ({items.length})</h2>
        <button type="button" className="btn-ghost" onClick={() => setPreview((p) => !p)} disabled={!check.success || items.length === 0} data-testid="lesson-preview-toggle">
          {preview ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />} {preview ? "Quay lại soạn" : "Xem trước như học sinh"}
        </button>
      </div>

      {preview ? (
        <LessonPlayer lessonId={lessonId} version={version} items={previewItems} preview />
      ) : (
        <>
          {items.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-6 text-center text-sm text-ink-muted">Chưa có câu hỏi. Chọn loại câu bên dưới để thêm.</p>}
          <ol className="flex flex-col gap-4">
            {items.map((it, i) => (
              <li key={it.id} className="card p-4 sm:p-5" data-testid={`edit-item-${i}`}>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="chip bg-blue-50 text-aurora-blue">Câu {i + 1} • {KIND_VI[it.kind]}</span>
                  <select
                    className="field w-auto py-1.5 text-xs"
                    value={it.skill ?? ""}
                    onChange={(e) => update(i, { ...it, skill: (e.target.value || undefined) as LessonSkill | undefined } as LessonItem)}
                    aria-label="Kỹ năng của câu"
                  >
                    <option value="">Kỹ năng: theo bài</option>
                    {LESSON_SKILLS.map((s) => <option key={s} value={s}>{SKILL_VI[s]}</option>)}
                  </select>
                  <span className="ml-auto flex gap-1">
                    <button type="button" className="btn-ghost px-2.5" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Đưa lên"><ArrowUp className="h-4 w-4" aria-hidden /></button>
                    <button type="button" className="btn-ghost px-2.5" onClick={() => move(i, 1)} disabled={i === items.length - 1} aria-label="Đưa xuống"><ArrowDown className="h-4 w-4" aria-hidden /></button>
                    {confirmDel === it.id ? (
                      <button type="button" className="btn-ghost border-red-200 text-red-700" onClick={() => remove(i)}>Bấm lần nữa để xóa</button>
                    ) : (
                      <button type="button" className="btn-ghost px-2.5" onClick={() => setConfirmDel(it.id)} aria-label="Xóa câu"><Trash2 className="h-4 w-4" aria-hidden /></button>
                    )}
                  </span>
                </div>
                <ItemFields item={it} onChange={(n) => update(i, n)} nextId={nextIdFactory()} />
                {issues[i] && <ul className="mt-2 list-disc pl-5 text-xs font-bold text-red-700">{[...new Set(issues[i])].map((m) => <li key={m}>{m}</li>)}</ul>}
              </li>
            ))}
          </ol>
          <div className="card flex flex-wrap items-center gap-2 p-4">
            <span className="text-xs font-bold text-ink-muted">Thêm câu:</span>
            {ITEM_KINDS.map((k) => (
              <button key={k} type="button" className="btn-ghost" onClick={() => add(k)} data-testid={`add-${k}`}>
                <Plus className="h-4 w-4" aria-hidden /> {KIND_VI[k]}
              </button>
            ))}
          </div>
        </>
      )}

      <div className="sticky bottom-0 z-20 -mx-4 flex flex-wrap items-center gap-2 border-t border-slate-200 bg-white/95 px-4 py-3 sm:mx-0 sm:rounded-2xl sm:border">
        <span className={`chip ${status === "PUBLISHED" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-700"}`} data-testid="lesson-status">
          {status === "PUBLISHED" ? "Đã xuất bản" : "Bản nháp"}
        </span>
        {dirty && <span className="text-xs font-bold text-amber-700">Có thay đổi chưa lưu</span>}
        {msg && <span role="status" className={`text-xs font-bold ${msg.ok ? "text-emerald-700" : "text-red-700"}`}>{msg.text}</span>}
        <span className="ml-auto flex flex-wrap gap-2">
          <button type="button" className="btn-ghost" onClick={save} disabled={busy || !dirty} data-testid="lesson-save"><Save className="h-4 w-4" aria-hidden /> Lưu</button>
          {status === "PUBLISHED" ? (
            <button type="button" className="btn-ghost" onClick={() => changeStatus("DRAFT")} disabled={busy}><Undo2 className="h-4 w-4" aria-hidden /> Về nháp</button>
          ) : (
            <button type="button" className="btn-primary py-2.5" onClick={() => changeStatus("PUBLISHED")} disabled={busy || items.length === 0 || !check.success} data-testid="lesson-publish"><Upload className="h-4 w-4" aria-hidden /> Xuất bản</button>
          )}
          <ConfirmAction question="Lưu trữ bài học? Học sinh sẽ không còn thấy." confirmLabel="Lưu trữ" onConfirm={() => changeStatus("ARCHIVED")} disabled={busy} className="btn-ghost"><Archive className="h-4 w-4" aria-hidden /> Lưu trữ</ConfirmAction>
        </span>
      </div>
    </div>
  );
}

function Field({ label, children, hint }: { label: string; children: React.ReactNode; hint?: string }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="label">{label}</span>
      {children}
      {hint && <span className="text-[11px] text-ink-muted">{hint}</span>}
    </label>
  );
}

type Sub = Extract<LessonItem, { kind: "READING" }>["questions"][number];

function ChoiceFields<T extends { prompt: string; options: string[]; answer: number; explanationVi?: string; id: string }>({ q, onChange }: { q: T; onChange: (n: T) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <Field label="Câu hỏi"><textarea className="field min-h-16" value={q.prompt} onChange={(e) => onChange({ ...q, prompt: e.target.value })} maxLength={600} /></Field>
      <span className="label">Phương án (chọn ô tròn ở phương án đúng)</span>
      {q.options.map((o, k) => (
        <div key={k} className="flex items-center gap-2">
          <input type="radio" name={`ans-${q.id}`} checked={q.answer === k} onChange={() => onChange({ ...q, answer: k })} className="h-4 w-4 accent-aurora-blue" aria-label={`Phương án ${k + 1} là đáp án đúng`} />
          <input className="field" value={o} maxLength={200} onChange={(e) => onChange({ ...q, options: q.options.map((x, j) => (j === k ? e.target.value : x)) })} aria-label={`Phương án ${k + 1}`} />
          {q.options.length > 2 && (
            <button type="button" className="btn-ghost px-2.5" aria-label="Bỏ phương án" onClick={() => onChange({ ...q, options: q.options.filter((_, j) => j !== k), answer: q.answer === k ? 0 : q.answer > k ? q.answer - 1 : q.answer })}>
              <Trash2 className="h-4 w-4" aria-hidden />
            </button>
          )}
        </div>
      ))}
      {q.options.length < 6 && <button type="button" className="btn-ghost self-start" onClick={() => onChange({ ...q, options: [...q.options, ""] })}><Plus className="h-4 w-4" aria-hidden /> Thêm phương án</button>}
      <Field label="Lời giải (hiện sau khi nộp, không bắt buộc)"><input className="field" value={q.explanationVi ?? ""} maxLength={1000} onChange={(e) => onChange({ ...q, explanationVi: e.target.value || undefined })} /></Field>
    </div>
  );
}

function GapFields<T extends { prompt: string; accepted: string[]; explanationVi?: string }>({ q, onChange }: { q: T; onChange: (n: T) => void }) {
  return (
    <div className="flex flex-col gap-2">
      <Field label="Câu cần điền" hint="Dùng ___ (3 gạch dưới) để đánh dấu chỗ trống."><textarea className="field min-h-16" value={q.prompt} maxLength={600} onChange={(e) => onChange({ ...q, prompt: e.target.value })} /></Field>
      <Field label="Đáp án được chấp nhận" hint="Nhiều đáp án đúng: cách nhau bằng dấu |  (ví dụ: since | from). Không phân biệt hoa thường.">
        <input className="field" value={q.accepted.join(" | ")} onChange={(e) => onChange({ ...q, accepted: e.target.value.split("|").map((s) => s.trimStart()) })} />
      </Field>
      <Field label="Lời giải (không bắt buộc)"><input className="field" value={q.explanationVi ?? ""} maxLength={1000} onChange={(e) => onChange({ ...q, explanationVi: e.target.value || undefined })} /></Field>
    </div>
  );
}

function ItemFields({ item, onChange, nextId }: { item: LessonItem; onChange: (n: LessonItem) => void; nextId: () => string }) {
  switch (item.kind) {
    case "MCQ":
      return <ChoiceFields q={item} onChange={onChange} />;
    case "GAP":
      return <GapFields q={item} onChange={(n) => onChange({ ...n, accepted: n.accepted.map((s) => s.trim()) })} />;
    case "MATCH":
      return (
        <div className="flex flex-col gap-2">
          <Field label="Yêu cầu (không bắt buộc)"><input className="field" value={item.prompt} maxLength={300} onChange={(e) => onChange({ ...item, prompt: e.target.value })} placeholder="Nối từ với nghĩa đúng" /></Field>
          <span className="label">Các cặp đúng (học sinh sẽ thấy vế phải bị xáo trộn)</span>
          {item.pairs.map((p, k) => (
            <div key={k} className="grid grid-cols-[1fr_1fr_auto] items-center gap-2">
              <input className="field" value={p.left} maxLength={120} placeholder="Vế trái" aria-label={`Vế trái ${k + 1}`} onChange={(e) => onChange({ ...item, pairs: item.pairs.map((x, j) => (j === k ? { ...x, left: e.target.value } : x)) })} />
              <input className="field" value={p.right} maxLength={160} placeholder="Vế phải" aria-label={`Vế phải ${k + 1}`} onChange={(e) => onChange({ ...item, pairs: item.pairs.map((x, j) => (j === k ? { ...x, right: e.target.value } : x)) })} />
              <button type="button" className="btn-ghost px-2.5" disabled={item.pairs.length <= 2} aria-label="Bỏ cặp" onClick={() => onChange({ ...item, pairs: item.pairs.filter((_, j) => j !== k) })}><Trash2 className="h-4 w-4" aria-hidden /></button>
            </div>
          ))}
          {item.pairs.length < 10 && <button type="button" className="btn-ghost self-start" onClick={() => onChange({ ...item, pairs: [...item.pairs, { left: "", right: "" }] })}><Plus className="h-4 w-4" aria-hidden /> Thêm cặp</button>}
        </div>
      );
    case "ORDER":
      return (
        <div className="flex flex-col gap-2">
          <Field label="Yêu cầu (không bắt buộc)"><input className="field" value={item.prompt} maxLength={300} onChange={(e) => onChange({ ...item, prompt: e.target.value })} placeholder="Sắp xếp thành câu đúng" /></Field>
          <Field label="Câu đúng" hint="Học sinh nhận các từ bị xáo trộn. Muốn giữ cụm từ, tách bằng dấu / (ví dụ: I / have never / been / to Hanoi).">
            <input className="field" value={item.sentence} maxLength={300} onChange={(e) => onChange({ ...item, sentence: e.target.value })} />
          </Field>
        </div>
      );
    case "READING":
      return (
        <div className="flex flex-col gap-3">
          <Field label="Đoạn văn"><textarea className="field min-h-40" value={item.passage} maxLength={6000} onChange={(e) => onChange({ ...item, passage: e.target.value })} /></Field>
          {item.questions.map((q, k) => (
            <div key={q.id} className="rounded-2xl border border-slate-200 p-3">
              <div className="mb-2 flex items-center gap-2">
                <span className="text-xs font-bold">Câu hỏi {k + 1} • {KIND_VI[q.kind]}</span>
                <button type="button" className="btn-ghost ml-auto px-2.5" disabled={item.questions.length <= 1} aria-label="Bỏ câu hỏi" onClick={() => onChange({ ...item, questions: item.questions.filter((_, j) => j !== k) })}><Trash2 className="h-4 w-4" aria-hidden /></button>
              </div>
              {q.kind === "MCQ" ? (
                <ChoiceFields q={q} onChange={(n) => onChange({ ...item, questions: item.questions.map((x, j) => (j === k ? (n as Sub) : x)) })} />
              ) : (
                <GapFields q={q} onChange={(n) => onChange({ ...item, questions: item.questions.map((x, j) => (j === k ? ({ ...n, accepted: n.accepted.map((s) => s.trim()) } as Sub) : x)) })} />
              )}
            </div>
          ))}
          {item.questions.length < 10 && (
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn-ghost" onClick={() => onChange({ ...item, questions: [...item.questions, { id: nextId(), kind: "MCQ", prompt: "", options: ["", ""], answer: 0 }] })}><Plus className="h-4 w-4" aria-hidden /> Câu trắc nghiệm</button>
              <button type="button" className="btn-ghost" onClick={() => onChange({ ...item, questions: [...item.questions, { id: nextId(), kind: "GAP", prompt: "", accepted: [""] }] })}><Plus className="h-4 w-4" aria-hidden /> Câu điền từ</button>
            </div>
          )}
        </div>
      );
    case "ESSAY":
      return (
        <div className="flex flex-col gap-2">
          <Field label="Đề bài"><textarea className="field min-h-24" value={item.prompt} maxLength={1500} onChange={(e) => onChange({ ...item, prompt: e.target.value })} /></Field>
          <div className="grid grid-cols-2 gap-2">
            <Field label="Số từ tối thiểu"><input type="number" className="field" min={0} max={1000} value={item.minWords} onChange={(e) => onChange({ ...item, minWords: Math.max(0, Math.min(1000, Number(e.target.value) || 0)) })} /></Field>
            <Field label="Điểm tối đa (thầy cô chấm)"><input type="number" className="field" min={1} max={20} value={item.maxPoints} onChange={(e) => onChange({ ...item, maxPoints: Math.max(1, Math.min(20, Number(e.target.value) || 1)) })} /></Field>
          </div>
        </div>
      );
  }
}
