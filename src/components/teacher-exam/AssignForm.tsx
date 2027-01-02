"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpenCheck, Send, Timer } from "lucide-react";
import { apiFetch } from "@/lib/client-api";
import { newUploadId } from "@/lib/chunked-upload";
import { type Mode } from "@/lib/teacher-exam/assign";
import { errorText } from "@/lib/teacher-exam/upload-client";
import { LimitsFields, limitsBody, type Limits } from "./LimitsFields";

const DEFAULTS = (mode: Mode, minutes: number | null): Omit<Limits, "dueAt" | "opensAt" | "instructions"> =>
  mode === "PRACTICE" ? { duration: "", attempts: "", revealWhen: "AFTER_SUBMIT" } : { duration: String(minutes ?? 45), attempts: "1", revealWhen: "MANUAL" };
const MODES: [Mode, string, string, typeof Timer][] = [
  ["PRACTICE", "Tự luyện", "Làm nhiều lần, nộp xong xem ngay điểm, đáp án và giải thích.", BookOpenCheck],
  ["TEST", "Kiểm tra", "Có giờ, giới hạn lượt. Thầy cô quyết định lúc công bố đáp án.", Timer],
];

/** Giao đề cho lớp: chọn lớp, chọn kiểu, đặt hạn rồi bấm một nút. */
export function AssignForm({ examId, version, classes, minutes, isPublic, given, silent }: { examId: string; version: number; classes: { id: string; name: string; grade: number; count: number }[]; minutes: number | null; isPublic: boolean; /** Đề đã giao ít nhất một lần. */ given: boolean; /** Số phần nghe chưa có file. */ silent: number }) {
  const router = useRouter();
  const [picked, setPicked] = useState<string[]>(classes.length === 1 ? [classes[0].id] : []);
  const [mode, setMode] = useState<Mode>("PRACTICE");
  const [limits, setLimits] = useState<Limits>({ ...DEFAULTS("PRACTICE", minutes), dueAt: "", opensAt: "", instructions: "" });
  const [shuffleQ, setShuffleQ] = useState(false);
  const [shuffleO, setShuffleO] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const key = useRef<string | null>(null);
  async function send() {
    if (busy) return;
    if (!picked.length) return setErr("Hãy chọn ít nhất một lớp.");
    setBusy(true);
    setErr(null);
    // Giữ nguyên khóa khi gửi lại do mất mạng: máy chủ không tạo hai lần giao
    key.current ??= newUploadId();
    try {
      const r = await apiFetch<{ assignments: { id: string }[] }>(`/api/v1/teacher/exams/${examId}/assign`, { method: "POST", json: { version, assign: { clientKey: key.current, classIds: picked, mode, shuffleQuestions: shuffleQ, shuffleOptions: shuffleO, ...limitsBody(limits) } } });
      router.push(r.assignments.length === 1 ? `/teacher/assigned/${r.assignments[0].id}?moi=1` : "/teacher/assigned?moi=1");
    } catch (e) {
      setErr(errorText(e));
      setBusy(false);
    }
  }
  const check = "flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-2";
  return (
    <div className="flex flex-col gap-7">
      {silent > 0 && <p className="rounded-2xl bg-warning-container p-4 text-on-warning-container" data-testid="a-silent">Có {silent} phần nghe chưa có file nghe. Học sinh sẽ thấy câu hỏi nhưng không có nút nghe. Nếu thầy cô không tự mở bài nghe ở lớp, hãy quay lại đề để thêm file.</p>}
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-headline text-xl font-bold">1. Giao cho lớp nào?</legend>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((c) => {
            const on = picked.includes(c.id);
            return (
              <label key={c.id} className={`${check} ${on ? "border-cham bg-info-container" : "border-outline-variant bg-white"}`}>
                <input type="checkbox" className="h-6 w-6 shrink-0" checked={on} onChange={() => setPicked((l) => (on ? l.filter((x) => x !== c.id) : [...l, c.id]))} data-testid="a-class" />
                <span className="min-w-0"><span className="block break-words font-bold">{c.name}</span><span className="text-sm text-ink-muted">Lớp {c.grade}, {c.count} học sinh</span></span>
              </label>
            );
          })}
        </div>
      </fieldset>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-headline text-xl font-bold">2. Học sinh làm theo kiểu nào?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {MODES.map(([m, label, desc, Icon]) => (
            <label key={m} className={`${check} ${mode === m ? "border-cham bg-info-container" : "border-outline-variant bg-white"}`}>
              <input type="radio" name="mode" className="h-6 w-6 shrink-0" checked={mode === m} onChange={() => { setMode(m); setLimits((l) => ({ ...l, ...DEFAULTS(m, minutes) })); }} data-testid={`a-mode-${m}`} />
              <Icon className="h-6 w-6 shrink-0 text-cham" aria-hidden />
              <span><span className="block font-bold">{label}</span><span className="text-sm text-ink-muted">{desc}</span></span>
            </label>
          ))}
        </div>
        {mode === "TEST" && !isPublic && given && <p className="rounded-2xl bg-warning-container p-4 text-on-warning-container" role="status">Đề này đã giao trước đó. Nếu lớp kia đã được xem đáp án, các em có thể truyền cho nhau.</p>}
        {mode === "TEST" && isPublic && <p className="rounded-2xl bg-warning-container p-4 text-on-warning-container" role="status">Đề này đang ở kho đề chung, học sinh có thể đã tự luyện và xem đáp án. Nếu kiểm tra lấy điểm, thầy cô nên dùng đề khác.</p>}
      </fieldset>
      <section className="flex flex-col gap-4" aria-labelledby="lim-h">
        <h2 id="lim-h" className="font-headline text-xl font-bold">3. Thời hạn</h2>
        <LimitsFields value={limits} mode={mode} onChange={(p) => setLimits((l) => ({ ...l, ...p }))} />
        <div className="flex flex-col gap-2">
          <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-6 w-6" checked={shuffleQ} onChange={(e) => setShuffleQ(e.target.checked)} data-testid="a-shuffle-q" /> Đảo thứ tự câu cho từng em</label>
          <label className="flex min-h-11 items-center gap-3"><input type="checkbox" className="h-6 w-6" checked={shuffleO} onChange={(e) => setShuffleO(e.target.checked)} data-testid="a-shuffle-o" /> Đảo vị trí phương án A, B, C, D</label>
          {(shuffleQ || shuffleO) && <p className="text-sm text-ink-muted">Câu theo bài đọc, bài nghe luôn giữ đúng thứ tự và đúng bài. Phương án nhắc tới nhau như “Both A and B” không bị đảo.</p>}
        </div>
      </section>
      {err && <p role="alert" className="rounded-2xl bg-error-container p-4 font-bold text-on-error-container">{err}</p>}
      <div className="flex flex-col gap-2">
        <button type="button" className="btn-quest self-start" disabled={busy} onClick={() => void send()} data-testid="a-send"><Send className="h-5 w-5" aria-hidden /> {busy ? "Đang giao…" : picked.length > 1 ? `Giao cho ${picked.length} lớp` : "Giao đề"}</button>
        <p className="text-sm text-ink-muted">Học sinh nhận bản đề lúc này. Nếu sửa đề sau đó, bài đã giao không tự đổi.</p>
      </div>
    </div>
  );
}
