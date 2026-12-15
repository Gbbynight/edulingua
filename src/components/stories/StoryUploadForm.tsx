"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { parseStory } from "@/lib/story-text";

export function StoryUploadForm() {
  const router = useRouter();
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const stats = body.trim() ? parseStory(body) : null;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const form = new FormData(formEl);
    form.set("rightsConfirmed", form.get("rightsConfirmed") ? "true" : "false");
    const audio = form.get("audio");
    if (audio && typeof audio !== "string" && audio.size === 0) form.delete("audio");
    setBusy(true);
    setErrors({});
    setMsg(null);
    try {
      const r = await apiFetch<{ slug: string; wordCount: number; sentences: number }>("/api/v1/stories", { method: "POST", body: form });
      setMsg({ ok: true, text: `Đã tải lên (${r.wordCount} từ, ${r.sentences} câu). Truyện đang chờ quản trị viên duyệt trước khi học sinh đọc được.` });
      formEl.reset();
      setBody("");
      router.refresh();
    } catch (err) {
      if (err instanceof ClientApiError) {
        setErrors(err.details ?? {});
        setMsg({ ok: false, text: err.message });
      } else setMsg({ ok: false, text: "Không tải lên được." });
    } finally {
      setBusy(false);
    }
  }

  const err = (k: string) => errors[k] && <span className="text-xs font-semibold text-error">{errors[k]}</span>;

  return (
    <form onSubmit={submit} className="card flex flex-col gap-3 p-5" data-testid="story-upload">
      <h2 className="font-headline text-lg font-bold">Tải truyện lên</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm font-semibold">Tên truyện (tiếng Anh)<input name="title" className="field" required maxLength={160} />{err("title")}</label>
        <label className="flex flex-col gap-1 text-sm font-semibold">Tên tiếng Việt<input name="titleVi" className="field" required maxLength={160} />{err("titleVi")}</label>
        <label className="flex flex-col gap-1 text-sm font-semibold">Cấp độ đọc
          <select name="readingLevel" className="field" defaultValue="1">
            <option value="1">Level 1 – Lớp 6–7</option>
            <option value="2">Level 2 – Lớp 8–9</option>
            <option value="3">Level 3 – Bồi dưỡng HSG</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm font-semibold">Trình độ CEFR<input name="cefrRange" className="field" placeholder="vd. A2–B1" required maxLength={30} />{err("cefrRange")}</label>
      </div>
      <label className="flex flex-col gap-1 text-sm font-semibold">Tóm tắt (tiếng Việt)<textarea name="summaryVi" className="field font-normal" rows={2} required maxLength={600} />{err("summaryVi")}</label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Nội dung truyện (các đoạn cách nhau bằng 1 dòng trống)
        <textarea name="body" value={body} onChange={(e) => setBody(e.target.value)} className="field font-normal leading-relaxed" rows={12} required maxLength={20000} lang="en" />
        {stats && <span className="text-xs font-normal text-ink-muted" data-testid="upload-stats">{stats.wordCount} từ • {stats.sentences.length} câu • {stats.paragraphs.length} đoạn</span>}
        {err("body")}
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">
        Audio giọng đọc mẫu (không bắt buộc – mp3, m4a, ogg, wav, tối đa 25 MB)
        <input name="audio" type="file" accept="audio/mpeg,audio/mp4,audio/x-m4a,audio/aac,audio/ogg,audio/wav,audio/x-wav,audio/webm" className="text-sm font-normal" data-testid="upload-audio" />
        <span className="text-xs font-normal text-ink-muted">Không có audio → học sinh nghe bằng giọng máy. Có audio → chữ chạy theo thời lượng file (ước lượng).</span>
        {err("audio")}
      </label>
      <label className="flex flex-col gap-1 text-sm font-semibold">Nguồn gốc truyện<input name="source" className="field" placeholder="vd. Tự biên soạn / Truyện cổ phạm vi công cộng / Được NXB … cấp phép" required maxLength={500} />{err("source")}</label>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="rightsConfirmed" className="mt-1" required />
        <span>Tôi xác nhận nhà trường có quyền sử dụng nội dung và audio này cho học sinh (tự biên soạn, thuộc phạm vi công cộng hoặc đã được cấp phép). Không tải lên sách, tạp chí, truyện có bản quyền khi chưa được phép.</span>
      </label>
      {err("rightsConfirmed")}
      <button type="submit" disabled={busy} className="btn-primary self-start px-5 py-2.5 text-sm"><Upload className="h-4 w-4" aria-hidden /> {busy ? "Đang tải lên…" : "Tải lên & gửi duyệt"}</button>
      {msg && <p role="status" className={`text-sm font-semibold ${msg.ok ? "text-success" : "text-error"}`}>{msg.text}</p>}
    </form>
  );
}
