import { createHash } from "node:crypto";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { blankGroup, blankQuestion } from "../src/lib/teacher-exam/model";
import { q } from "./db";
import { api, createExam, sampleExam } from "./given-exam-helpers";
import { ACCOUNTS, login } from "./helpers";

/**
 * Giai đoạn 5: gọi thẳng từng API, từng trang của đề, bài giao, bài làm bằng tài khoản không có quyền.
 * Mỗi yêu cầu đều ĐÚNG khuôn và trỏ tới dữ liệu CÓ THẬT; cuối bài chính chủ gửi lại y như vậy và phải qua được bước kiểm tra quyền.
 * Nhờ đó biết chắc người ngoài bị chặn vì không có quyền, không phải vì gửi sai.
 */
type Call = { m: string; u: string; b?: unknown; raw?: Buffer };
const ORIGIN = `http://localhost:${process.env.E2E_PORT ?? 3100}`;
const send = async (p: Page, c: Call) => {
  const r = await p.request.fetch(c.u, { method: c.m, maxRedirects: 0, headers: { Origin: ORIGIN, "Content-Type": c.raw ? "application/octet-stream" : "application/json" }, data: c.raw ?? (c.b === undefined ? undefined : JSON.stringify(c.b)) });
  return { status: r.status(), text: await r.text(), cache: r.headers()["cache-control"] ?? "" };
};
const as = async (browser: Browser, who: string | null) => {
  const page = await (await browser.newContext({ baseURL: ORIGIN })).newPage();
  if (who) await login(page, who);
  return page;
};
const sha = (b: Buffer) => createHash("sha256").update(b).digest("hex");
/** 2 giây tiếng "u" 220 Hz, WAV 16 kHz một kênh. */
function wav() {
  const n = 32_000, b = Buffer.alloc(44 + n * 2);
  b.write("RIFF", 0); b.writeUInt32LE(36 + n * 2, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(16_000, 24); b.writeUInt32LE(32_000, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE(Math.round(8000 * Math.sin((i * 220 * 2 * Math.PI) / 16_000)), 44 + i * 2);
  return b;
}

test("quyền truy cập: người ngoài không dùng được API và trang nào của đề, bài giao, bài làm", async ({ browser }) => {
  test.setTimeout(180_000);
  const TITLE = `Đề kiểm tra quyền ${Date.now()}`;
  const gv = await as(browser, ACCOUNTS.teacher);
  const ok = async (p: Page, c: Call) => { const r = await send(p, c); expect(r.status, `${c.m} ${c.u}: ${r.text.slice(0, 300)}`).toBeLessThan(300); return JSON.parse(r.text); };

  // Đề có bài nghe thật, giao cho lớp, học sinh đang làm và đã gửi một bản ghi âm
  const first = await createExam(gv, TITLE);
  const { id } = first;
  const T = `/api/v1/teacher/exams/${id}`;
  const mp3 = Buffer.concat([Buffer.from("ID3"), Buffer.alloc(20_000, 7)]);
  const up = crypto.randomUUID();
  await ok(gv, { m: "PUT", u: `${T}/files/parts?uploadId=${up}&index=0&total=1`, raw: mp3 });
  await ok(gv, { m: "POST", u: `${T}/files`, b: { uploadId: up, total: 1, sha256: sha(mp3), name: "Track 1.mp3" } });
  const [file] = await q<{ id: string }>(`select id from teacher_exam_files where exam_id = $1`, [id]);
  const content = sampleExam();
  content.groups[2].questions[1].points = 1;
  content.groups.push(blankGroup("LISTENING", { id: "nghe", title: "Nghe", audioId: file.id, transcript: "LOIBAINGHE bí mật", transcriptWhen: "NEVER", questions: [blankQuestion("MCQ", "10", { id: "n10", prompt: "Listen. What is it?", options: ["a", "b", "c", "d"], correct: [0], points: 1 })] }));
  const now = await ok(gv, { m: "GET", u: T });
  await ok(gv, { m: "PUT", u: T, b: { version: now.version, meta: now.meta, content } });
  const full = await ok(gv, { m: "GET", u: T });
  const [cls] = await q<{ id: string }>(`select c.id from classes c join users u on u.id = c.teacher_id join class_members m on m.class_id = c.id join users h on h.id = m.student_id where u.email = $1 and h.email = $2 limit 1`, [ACCOUNTS.teacher, ACCOUNTS.student]);
  const assignBody = (key: string, mode = "TEST") => ({ version: full.version, assign: { clientKey: key, classIds: [cls.id], mode, durationMinutes: 45, maxAttempts: 1, opensAt: null, dueAt: null, revealWhen: mode === "TEST" ? "MANUAL" : "AFTER_SUBMIT" } });
  await ok(gv, { m: "POST", u: `${T}/assign`, b: assignBody(crypto.randomUUID()) });
  const [a] = await q<{ id: string; release_id: string }>(`select a.id, a.release_id from teacher_exam_assignments a join teacher_exam_releases r on r.id = a.release_id where r.exam_id = $1`, [id]);
  const asg = a.id, rel = a.release_id;
  const hs = await as(browser, ACCOUNTS.student);
  const s: string = (await ok(hs, { m: "POST", u: `/api/v1/student/exams/${asg}/start` })).submissionId;
  const S = `/api/v1/student/exams/submissions/${s}`;
  const sound = wav();
  const recUp = crypto.randomUUID();
  await ok(hs, { m: "PUT", u: `${S}/recordings/s9?uploadId=${recUp}&index=0&total=1`, raw: sound });
  const recId: string = (await ok(hs, { m: "POST", u: `${S}/recordings/s9`, b: { uploadId: recUp, total: 1, sha256: sha(sound) } })).id;
  await ok(hs, { m: "POST", u: `${S}/listen`, b: { groupId: "nghe" } });

  const key = () => crypto.randomUUID();
  const X = key();
  const AI = `${T}/ai`;
  /** Chỉ giáo viên soạn đề. Xếp việc xóa, lưu trữ xuống cuối để lúc chính chủ gửi lại vẫn còn đề. */
  const teacherCalls: Call[] = [
    { m: "GET", u: T }, { m: "GET", u: `${T}/files/${file.id}` }, { m: "GET", u: `/api/v1/exam-releases/${rel}/files/${file.id}` }, { m: "GET", u: `/api/v1/teacher/exam-assignments/${asg}/export` },
    { m: "GET", u: AI }, { m: "POST", u: `${AI}/plan`, b: { task: "CHECK", scope: null } }, { m: "POST", u: `${AI}/run`, b: { task: "CHECK", scope: null, targets: ["q1"] } }, { m: "PATCH", u: `${AI}/suggestions`, b: { ids: [X], state: "REJECTED" } }, { m: "POST", u: `${AI}/similar`, b: { clientKey: key() } },
    { m: "POST", u: `/api/v1/teacher/exams/copy`, b: { clientKey: key(), from: "mine", id } }, { m: "POST", u: `/api/v1/teacher/exams/copy`, b: { clientKey: key(), from: "release", id: rel } },
    { m: "PUT", u: `${T}/files/parts?uploadId=${X}&index=0&total=1`, raw: mp3.subarray(0, 9000) }, { m: "POST", u: `${T}/files`, b: { uploadId: X, total: 1, sha256: sha(mp3.subarray(0, 9000)), name: "Track 2.mp3" } },
    { m: "PATCH", u: `${T}/files/${file.id}`, b: { role: "AUDIO" } },
    { m: "POST", u: `${T}/assign`, b: assignBody(key(), "PRACTICE") },
    { m: "POST", u: `/api/v1/teacher/exam-submissions/${s}/grade`, b: { marks: {} } }, { m: "PATCH", u: `/api/v1/teacher/exam-assignments/${asg}`, b: { action: "reveal" } },
    { m: "POST", u: `${T}/share`, b: { version: full.version } }, { m: "DELETE", u: `${T}/share` },
    { m: "PUT", u: T, b: { version: full.version, meta: full.meta, content: full.content } }, { m: "POST", u: `${T}/analyze`, b: { version: full.version } },
    { m: "DELETE", u: `${T}/files/${file.id}` }, { m: "PATCH", u: T, b: { archived: true } }, { m: "DELETE", u: T },
  ];
  /** Chỉ học sinh đang làm bài này. */
  const studentCalls: Call[] = [
    { m: "POST", u: `/api/v1/student/exams/${asg}/start` }, { m: "POST", u: `${S}/listen`, b: { groupId: "nghe" } }, { m: "GET", u: `${S}/files/${file.id}` },
    { m: "PUT", u: `${S}/recordings/s9?uploadId=${X}&index=0&total=1`, raw: sound }, { m: "POST", u: `${S}/recordings/s9`, b: { uploadId: X, total: 1, sha256: sha(sound) } },
    { m: "PATCH", u: S, b: { answers: {} } }, { m: "POST", u: `${S}/submit`, b: { answers: {} } },
  ];
  const listen: Call = { m: "GET", u: `/api/v1/exam-recordings/${recId}/audio` };
  const review: Call = { m: "POST", u: `/api/v1/admin/teacher-exams/${rel}`, b: { decision: "PUBLISH" } };
  const teacherPages = [`/teacher/exams/${id}`, `/teacher/exams/${id}/present`, `/teacher/exams/${id}/versions`, `/teacher/exams/${id}/assign`, `/teacher/releases/${rel}`, `/teacher/assigned/${asg}`, `/teacher/assigned/${asg}/present`];
  const gradePage = `/teacher/assigned/${asg}/${s}`;
  const studentPages = [`/student/exams/${asg}`, `/exam/giao/${s}`];
  const adminPage = `/admin/teacher-exams/${rel}`;
  const leak = new RegExp(`${TITLE}|She looks|Giải thích câu|My school is small|I were tall|LOIBAINGHE|"correct"`);

  const denied = async (p: Page, who: string, c: Call) => {
    const r = await send(p, c);
    expect([401, 403, 404], `${who} ${c.m} ${c.u} → ${r.status} ${r.text.slice(0, 300)}`).toContain(r.status);
    expect(r.text, `${who} ${c.m} ${c.u}`).not.toMatch(leak);
  };
  for (const who of [ACCOUNTS.student, ACCOUNTS.student2, ACCOUNTS.teacher2, ACCOUNTS.admin, null]) {
    const p = await as(browser, who);
    const name = who ?? "chưa đăng nhập";
    const owner = who === ACCOUNTS.student;
    for (const c of [...teacherCalls, review, ...(owner ? [] : [...studentCalls, listen])]) await denied(p, name, c);
    for (const u of [...teacherPages, gradePage, adminPage, ...(owner ? [] : [...studentPages, `/student/exams/ket-qua/${s}`])]) expect((await send(p, { m: "GET", u })).text, `${name} ${u}`).not.toMatch(leak);
    await p.context().close();
  }
  // Gọi từ trang web khác bằng phiên của chính giáo viên: bị chặn
  const evil = await gv.request.fetch(T, { method: "DELETE", headers: { Origin: "https://evil.example" } });
  expect(evil.status()).toBe(403);
  // Đề còn nguyên sau mọi lần thử
  expect((await api<{ version: number }>(gv, "GET", T)).body.version).toBe(full.version);

  // Đối chứng: chính chủ mở đúng những trang ấy thì thấy đề
  for (const [p, pages] of [[gv, teacherPages], [hs, studentPages]] as const)
    for (const u of pages) {
      const r = await send(p, { m: "GET", u });
      expect(leak.test(r.text), `chính chủ mở ${u} phải thấy tên đề hoặc câu hỏi`).toBe(true);
      expect(r.cache, `bộ nhớ đệm ${u}`).toMatch(/no-store|private/);
    }
  expect((await send(hs, { m: "GET", u: `/exam/giao/${s}` })).text).not.toMatch(/Giải thích câu|My school is small|I were tall|LOIBAINGHE/);
  // và chính chủ gửi đúng những yêu cầu ấy thì qua được bước kiểm tra quyền
  const accepted = async (p: Page, c: Call) => {
    const r = await send(p, c);
    expect(r.status, `chính chủ ${c.m} ${c.u}: ${r.text.slice(0, 300)}`).toBeLessThan(500);
    // 409, 422 (đề vừa đổi phiên bản, file đang dùng…) vẫn là đã qua bước kiểm tra chủ đề
    expect([401, 403, 404], `chính chủ ${c.m} ${c.u}: ${r.text.slice(0, 300)}`).not.toContain(r.status);
    if (c.m === "GET") expect(r.cache, c.u).toMatch(/no-store|private/);
  };
  // Em còn đang làm: giáo viên chưa xem được bài, được đưa về trang kết quả lớp chứ không gặp trang lỗi
  await gv.goto(gradePage);
  await expect(gv).toHaveURL(new RegExp(`/teacher/assigned/${asg}$`));
  await expect(gv.getByTestId("summary")).toBeVisible();
  await accepted(hs, listen);
  await accepted(gv, listen);
  for (const c of studentCalls) await accepted(hs, c);
  expect((await send(hs, { m: "GET", u: `/student/exams/ket-qua/${s}` })).text).toContain(TITLE);
  expect((await send(gv, { m: "GET", u: gradePage })).text).toMatch(leak);
  for (const c of teacherCalls) {
    await accepted(gv, c);
    // Đề vừa gửi lên kho chung: lúc này quản trị viên mới được mở
    if (c.u === `${T}/share` && c.m === "POST") {
      const ad = await as(browser, ACCOUNTS.admin);
      expect((await send(ad, { m: "GET", u: adminPage })).text).toContain(TITLE);
      await ad.context().close();
    }
  }
});
