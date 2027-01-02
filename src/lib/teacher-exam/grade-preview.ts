import { normalizeText } from "@/lib/grading";
import { BLANK } from "./blocks";
import type { Question } from "./model";

export type Given = number[] | string;

/** Chấm một câu trắc nghiệm hoặc điền/viết lại. Trả về null với câu tự luận, nói (giáo viên chấm) hoặc câu chưa có đáp án. */
export function gradeQuestion(q: Question, given: Given | undefined): boolean | null {
  if (q.type === "ESSAY" || q.type === "SPEAKING") return null;
  if (q.type === "MCQ" || q.type === "MULTI") {
    if (!q.correct.length) return null;
    const g = Array.isArray(given) ? [...new Set(given)].sort((a, b) => a - b) : [];
    return g.join() === [...q.correct].sort((a, b) => a - b).join();
  }
  const accepted = q.accepted.map(norm).filter(Boolean);
  if (!accepted.length) return null;
  const answer = norm(typeof given === "string" ? given : "");
  if (!answer) return false;
  if (accepted.includes(answer)) return true;
  // Câu viết lại cho sẵn phần đầu ("→ This house is ____"): học sinh viết cả câu hay chỉ viết tiếp đều được
  const start = leadIn(q.prompt);
  if (!start) return false;
  const full = answer.startsWith(start) ? answer : norm(`${start} ${answer}`);
  return accepted.some((a) => (a.startsWith(start) ? a : norm(`${start} ${a}`)) === full);
}
const norm = (s: string) => normalizeText(s.replace(/\*\*/g, "")).replace(/\s*(?:→|⇒|[-–—=]+>)\s*/g, " → ");

/** Phần đầu câu cho sẵn ở dòng "→ …____". */
export function leadIn(prompt: string): string {
  const line = prompt.split("\n").slice(1).reverse().find((l) => /^→/.test(l)) ?? "";
  const body = line.replace(/^→\s*/, "");
  const at = body.indexOf(BLANK);
  const head = at >= 0 ? body.slice(0, at) : body;
  const tail = at >= 0 ? body.slice(at + BLANK.length).replace(/[\s.!?]/g, "") : "";
  return tail ? "" : norm(head);
}
