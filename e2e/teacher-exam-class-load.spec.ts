import { createHash, randomBytes } from "node:crypto";
import { expect, test } from "@playwright/test";
import { blankGroup, blankQuestion } from "../src/lib/teacher-exam/model";
import { q } from "./db";
import { api, createExam } from "./given-exam-helpers";
import { ACCOUNTS, login } from "./helpers";

/** Cả lớp 45 em cùng mở đề 50 câu, cùng lưu nháp, cùng nộp: không lỗi, không mất bài, điểm đúng từng em. */
const N = 45;
const Q = 50;

test("cả lớp 45 em cùng mở đề, lưu và nộp một lúc: đủ bài, đúng điểm", async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  const tag = randomBytes(4).toString("hex");
  await login(page, ACCOUNTS.teacher);
  const [cls] = await q<{ id: string }>(`insert into classes (name, grade, school_year, join_code, teacher_id) select $1, 8, '2026-2027', $2, id from users where email = $3 returning id`, [`Lớp thử tải ${tag}`, `T${tag}`, ACCOUNTS.teacher]);
  const kids = Array.from({ length: N }, (_, i) => ({ email: `tai.${tag}.${i}@edulingua.local`, token: randomBytes(32).toString("base64url") }));
  try {
    for (const [i, k] of kids.entries()) {
      const [u] = await q<{ id: string }>(`insert into users (email, password_hash, full_name, role, grade, consent_accepted_at) values ($1, 'x', $2, 'STUDENT', 8, now()) returning id`, [k.email, `Học sinh ${i + 1}`]);
      await q(`insert into class_members (class_id, student_id) values ($1, $2)`, [cls.id, u.id]);
      await q(`insert into sessions (id, user_id, expires_at) values ($1, $2, now() + interval '1 hour')`, [createHash("sha256").update(k.token).digest("hex"), u.id]);
    }
    const questions = Array.from({ length: Q }, (_, i) => blankQuestion("MCQ", String(i + 1), { id: `q${i}`, prompt: `Question ${i + 1}: choose the best word.`, options: ["one", "two", "three", "four"], correct: [i % 4], points: 0.2 }));
    const { id, version } = await createExam(page, `Đề thử tải ${tag}`, { notes: [], groups: [blankGroup("LANGUAGE", { id: "g1", questions })] });
    const given = await api<{ assignments?: { id: string }[] }>(page, "POST", `/api/v1/teacher/exams/${id}/assign`, { version, assign: { clientKey: crypto.randomUUID(), classIds: [cls.id], mode: "TEST", durationMinutes: 45, maxAttempts: 1, opensAt: null, dueAt: null, revealWhen: "MANUAL", shuffleQuestions: true, shuffleOptions: true } });
    expect(given.status, JSON.stringify(given.body)).toBe(201);
    const [asg] = await q<{ id: string }>(`select id from teacher_exam_assignments where class_id = $1`, [cls.id]);

    const took: Record<string, number[]> = {};
    const call = async (step: string, token: string, method: string, url: string, body?: unknown) => {
      const t = Date.now();
      const r = await fetch(`${baseURL}${url}`, { method, headers: { Cookie: `el_session=${token}`, Origin: baseURL!, "Content-Type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
      const text = await r.text();
      (took[step] ??= []).push(Date.now() - t);
      expect(r.status, `${step}: ${text.slice(0, 200)}`).toBe(200);
      return text;
    };
    /** Em thứ i làm đúng i + 1 câu đầu. */
    const answers = (i: number) => Object.fromEntries(questions.map((x, n) => [x.id, [n <= i ? x.correct[0] : (x.correct[0] + 1) % 4]]));
    const sent = await Promise.all(kids.map(async (k) => JSON.parse(await call("bắt đầu", k.token, "POST", `/api/v1/student/exams/${asg.id}/start`)).submissionId as string));
    expect(new Set(sent).size).toBe(N);
    const html = await Promise.all(kids.map((k, i) => call("mở trang làm bài", k.token, "GET", `/exam/giao/${sent[i]}`)));
    for (const h of html) expect(h).toContain("choose the best word");
    await Promise.all(kids.map((k, i) => call("lưu nháp", k.token, "PATCH", `/api/v1/student/exams/submissions/${sent[i]}`, { answers: answers(i) })));
    await Promise.all(kids.map((k, i) => call("nộp bài", k.token, "POST", `/api/v1/student/exams/submissions/${sent[i]}/submit`, { answers: answers(i) })));

    const rows = await q<{ id: string; score: number; status: string }>(`select id, score::float8 as score, status from teacher_exam_submissions where assignment_id = $1`, [asg.id]);
    expect(rows).toHaveLength(N);
    for (const r of rows) expect(r, r.id).toMatchObject({ status: "SUBMITTED", score: expect.closeTo((sent.indexOf(r.id) + 1) * 0.2, 2) });
    const t = Date.now();
    await page.goto(`/teacher/assigned/${asg.id}`);
    await expect(page.getByTestId("summary")).toBeVisible();
    took["giáo viên mở kết quả cả lớp"] = [Date.now() - t];
    console.log("[45 em cùng lúc, mili giây: giữa / chậm nhất]", Object.entries(took).map(([k, v]) => `${k} ${v.sort((a, b) => a - b)[v.length >> 1]} / ${v.at(-1)}`).join("; "));
    for (const [k, v] of Object.entries(took)) expect(Math.max(...v), k).toBeLessThan(10_000);
  } finally {
    await q(`delete from teacher_exam_submissions where assignment_id in (select id from teacher_exam_assignments where class_id = $1)`, [cls.id]);
    await q(`delete from teacher_exam_assignments where class_id = $1`, [cls.id]);
    await q(`delete from classes where id = $1`, [cls.id]);
    await q(`delete from users where email like $1`, [`tai.${tag}.%`]);
  }
});
