import { expect, type Page } from "@playwright/test";
import { blankGroup, blankQuestion, DEFAULT_META, type ExamContent } from "../src/lib/teacher-exam/model";

/** Gọi API trong trang (đúng cookie, đúng Origin như người dùng thật). */
export const api = <T = Record<string, unknown>>(page: Page, method: string, url: string, body?: unknown) =>
  page.evaluate(async ([m, u, b]) => {
    const r = await fetch(u as string, { method: m as string, headers: { "Content-Type": "application/json" }, body: b === undefined ? undefined : JSON.stringify(b) });
    return { status: r.status, body: await r.json().catch(() => null) };
  }, [method, url, body] as const) as Promise<{ status: number; body: T }>;

const WORDS = ["happy", "quickly", "beautiful", "carefully", "strong", "noise"];
/** Đề tự viết cho kiểm thử: 4 trắc nghiệm rời, 1 đoạn đọc 2 câu, 1 điền từ, 1 tự luận, 1 nói. Thang 10. */
export function sampleExam(): ExamContent {
  const mcq = (n: number, prompt: string, options: string[], correct: number, explanation = `Giải thích câu ${n}: xem nghĩa của câu.`) => blankQuestion("MCQ", String(n), { id: `q${n}`, prompt, options, correct: [correct], points: 1, explanation, translation: `Dịch nghĩa câu ${n}.` });
  return {
    notes: [],
    groups: [
      blankGroup("LANGUAGE", { id: "g1", section: "PHẦN I", title: "Từ vựng, ngữ pháp", instructions: "Choose the best answer.", questions: [1, 2, 3, 4].map((n) => mcq(n, `She looks ______ today (${WORDS[n - 1]}).`, ["run", WORDS[n - 1], "table", "seven"], 1)) }),
      blankGroup("READING", { id: "g2", section: "PHẦN II", title: "Đọc hiểu", passage: [{ kind: "text", text: "Nam lives in Lang Son. He walks to school every morning with his sister. They like the old market near the river because it is always full of colours." }], questions: [mcq(5, "Where does Nam live?", ["In Ha Noi", "In Lang Son", "In Hue", "In Da Nang"], 1), mcq(6, "How does he go to school?", ["By bus", "By bike", "On foot", "By car"], 2)] }),
      blankGroup("WRITING", { id: "g3", section: "PHẦN III", title: "Viết", questions: [blankQuestion("TEXT", "7", { id: "t7", prompt: "Rewrite: I am not tall. → I wish ______", accepted: ["I were tall", "I was tall"], points: 1 }), blankQuestion("ESSAY", "8", { id: "e8", prompt: "Write about your school.", points: 2, minWords: 5, rubric: "Nội dung 1, ngữ pháp 1", sample: "My school is small." })] }),
      blankGroup("SPEAKING", { id: "g4", section: "PHẦN IV", title: "Nói", questions: [blankQuestion("SPEAKING", "9", { id: "s9", prompt: "Talk about your family.", points: 1, speakSeconds: 30 })] }),
    ],
  };
}

/** Giáo viên (đã đăng nhập) có sẵn một đề đủ điều kiện giao. */
export async function createExam(page: Page, title: string, content = sampleExam()) {
  const c = await api<{ id: string; version: number }>(page, "POST", "/api/v1/teacher/exams", { clientKey: crypto.randomUUID(), method: "MANUAL", meta: { title } });
  expect(c.status).toBe(201);
  const s = await api<{ version: number }>(page, "PUT", `/api/v1/teacher/exams/${c.body.id}`, { version: c.body.version, meta: { ...DEFAULT_META, title, grade: 8, durationMinutes: 45 }, content });
  expect(s.status, JSON.stringify(s.body)).toBe(200);
  return { id: c.body.id, version: s.body.version };
}
