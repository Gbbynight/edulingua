"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { LESSON_SKILLS, SKILL_VI, type LessonSkill } from "@/lib/lessons";

/** Tạo bài học nháp rồi mở trình soạn. */
export function CreateLessonForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [skill, setSkill] = useState<LessonSkill>("VOCABULARY");
  const [grade, setGrade] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    try {
      const r = await apiFetch<{ id: string }>("/api/v1/teacher/lessons", { method: "POST", json: { title, skill, grade: grade ? Number(grade) : null } });
      router.push(`/teacher/lessons/${r.id}`);
    } catch (e) {
      setErr(e instanceof ClientApiError ? (Object.values(e.details ?? {})[0] ?? e.message) : "Có lỗi xảy ra.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="card grid gap-3 p-5 sm:grid-cols-[2fr_1fr_1fr_auto] sm:items-end" aria-labelledby="new-lesson-h">
      <h2 id="new-lesson-h" className="font-headline text-base font-extrabold sm:col-span-4">Soạn bài học mới</h2>
      <label className="flex flex-col gap-1.5">
        <span className="label">Tên bài học</span>
        <input className="field" value={title} onChange={(e) => setTitle(e.target.value)} minLength={3} maxLength={160} required placeholder="Ví dụ: Unit 3 – Thì hiện tại hoàn thành" data-testid="new-lesson-title" />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="label">Kỹ năng chính</span>
        <select className="field" value={skill} onChange={(e) => setSkill(e.target.value as LessonSkill)}>
          {LESSON_SKILLS.map((s) => <option key={s} value={s}>{SKILL_VI[s]}</option>)}
        </select>
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="label">Khối</span>
        <select className="field" value={grade} onChange={(e) => setGrade(e.target.value)}>
          <option value="">Mọi khối</option>
          {[6, 7, 8, 9].map((g) => <option key={g} value={g}>Lớp {g}</option>)}
        </select>
      </label>
      <button type="submit" className="btn-primary" disabled={busy} data-testid="new-lesson-submit"><Plus className="h-4 w-4" aria-hidden /> {busy ? "Đang tạo…" : "Tạo & soạn câu hỏi"}</button>
      {err && <p role="alert" className="text-xs font-bold text-red-700 sm:col-span-4">{err}</p>}
    </form>
  );
}
