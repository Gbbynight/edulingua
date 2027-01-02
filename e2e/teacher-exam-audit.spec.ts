import { readFileSync } from "node:fs";
import { expect, test, type Browser, type Page } from "@playwright/test";
import { makeDocx, type WBlock } from "../scripts/lib/docx-writer";
import { api, createExam } from "./given-exam-helpers";
import { ACCOUNTS, login } from "./helpers";
import { overflowing } from "./overflow-helpers";

/** Giai đoạn 5: rà cả chức năng đăng đề về quyền truy cập, đề lớn, màn hình TV và máy tính bảng, trợ năng, số thao tác của giáo viên. */
const DOCX = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
const docx = (name: string, blocks: WBlock[]) => ({ name, mimeType: DOCX, buffer: makeDocx(blocks) });
const as = async (browser: Browser, who: string, size = { width: 1280, height: 800 }) => {
  const page = await (await browser.newContext({ viewport: size })).newPage();
  await login(page, who);
  return page;
};
const NOUNS = ["river", "garden", "teacher", "market", "window", "bridge", "festival", "village", "letter", "basket"];
const mcq = (n: number): WBlock[] => [`${n}. The ${NOUNS[n % 10]} number ${n} is ______ than the one near my house in the old town.`, `A. tall${n}\tB. taller${n}\tC. tallest${n}\tD. tally${n}`];
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const assign = async (page: Page, id: string, mode: "TEST" | "PRACTICE" = "TEST") => {
  await page.goto(`/teacher/exams/${id}/assign`);
  const box = page.getByTestId("a-class").first();
  if (!(await box.isChecked())) await box.check();
  await page.getByTestId(`a-mode-${mode}`).check();
  await page.getByTestId("a-send").click();
  await expect(page.getByTestId("assigned-ok")).toBeVisible();
  return new URL(page.url()).pathname.split("/").pop()!;
};

test("quyền truy cập: người ngoài không dùng được API và trang nào của đề, bài giao, bài làm", async ({ browser }) => {
  test.setTimeout(120_000);
  const gv = await as(browser, ACCOUNTS.teacher);
  const { id } = await createExam(gv, "Đề kiểm tra quyền");
  const asg = await assign(gv, id);
  const hs = await as(browser, ACCOUNTS.student);
  const sub = await api<{ submissionId: string }>(hs, "POST", `/api/v1/student/exams/${asg}/start`);
  expect(sub.status).toBe(200);
  const s = sub.body.submissionId;
  expect(s).toMatch(/^[0-9a-f-]{36}$/);
  const X = crypto.randomUUID();
  // Gửi dữ liệu ĐÚNG khuôn để chắc chắn là bước kiểm tra chủ đề chặn, không phải bước kiểm tra dữ liệu
  const full = (await api<{ version: number; meta: unknown; content: unknown }>(gv, "GET", `/api/v1/teacher/exams/${id}`)).body;
  const save = { version: full.version, meta: full.meta, content: full.content };
  const T = `/api/v1/teacher/exams/${id}`;
  const calls: [string, string, unknown?][] = [
    ["GET", T], ["PUT", T, save], ["PATCH", T, { archived: true }], ["DELETE", T],
    ["POST", `${T}/analyze`, { version: full.version }], ["POST", `${T}/assign`, { version: full.version, assign: { clientKey: X, classIds: [X], mode: "TEST", durationMinutes: 45, maxAttempts: 1, opensAt: null, dueAt: null, revealWhen: "MANUAL" } }], ["POST", `${T}/share`, { version: full.version }], ["DELETE", `${T}/share`],
    ["GET", `${T}/files/${X}`], ["POST", `${T}/files`, { uploadId: X, total: 1, sha256: "a".repeat(64), name: "a.docx" }], ["DELETE", `${T}/files/${X}`],
    ["GET", `${T}/ai`], ["POST", `${T}/ai/plan`, { task: "CHECK", scope: null }], ["POST", `${T}/ai/similar`, { clientKey: X }],
    ["GET", `/api/v1/teacher/exam-assignments/${asg}/export`], ["PATCH", `/api/v1/teacher/exam-assignments/${asg}`, { action: "reveal" }],
    ["POST", `/api/v1/teacher/exam-submissions/${s}/grade`, { marks: {} }],
  ];
  const studentCalls: [string, string, unknown?][] = [
    ["PATCH", `/api/v1/student/exams/submissions/${s}`, { answers: {} }], ["POST", `/api/v1/student/exams/submissions/${s}/submit`, { answers: {} }],
    ["GET", `/api/v1/student/exams/submissions/${s}/files/${X}`], ["POST", `/api/v1/student/exams/submissions/${s}/listen`, { groupId: "g1" }],
  ];
  const leak = /She looks|Giải thích câu|My school is small|I were tall|"correct"/;
  for (const who of [ACCOUNTS.student, ACCOUNTS.student2, ACCOUNTS.teacher2, ACCOUNTS.admin, null]) {
    const p = who ? await as(browser, who) : await (await browser.newContext()).newPage();
    if (!who) await p.goto("/login");
    for (const [m, u, b] of [...calls, ...(who === ACCOUNTS.student ? [] : studentCalls)]) {
      const r = await api(p, m, u, b);
      // 400, 422: bị chặn vì dữ liệu sai thì cũng không được phép tới trước bước kiểm tra quyền
      expect([401, 403, 404], `${who ?? "chưa đăng nhập"} ${m} ${u} → ${r.status} ${JSON.stringify(r.body)}`).toContain(r.status);
      expect(JSON.stringify(r.body)).not.toMatch(leak);
    }
    for (const u of [`/teacher/exams/${id}`, `/teacher/exams/${id}/present`, `/teacher/exams/${id}/versions`, `/teacher/assigned/${asg}`, `/admin/teacher-exams/${id}`]) {
      const html = await (await p.request.get(u)).text();
      expect(html, `${who} ${u}`).not.toMatch(leak);
    }
    await p.context().close();
  }
  // Gọi từ trang web khác bằng phiên của giáo viên: bị chặn
  const evil = await gv.request.fetch(T, { method: "DELETE", headers: { Origin: "https://evil.example" } });
  expect(evil.status()).toBe(403);
  // Đề còn nguyên sau mọi lần thử
  const after = await api<{ version: number }>(gv, "GET", T);
  expect(after.status).toBe(200);
  expect(after.body.version).toBe(full.version);
  // Trang và API không để bộ nhớ đệm dùng chung giữ lại
  for (const u of [T, `/teacher/exams/${id}`, `/exam/giao/${s}`]) expect((await (u.startsWith("/exam") ? hs : gv).request.get(u)).headers()["cache-control"], u).toMatch(/no-store|private/);
});

test("đề 105 câu từ Word: đọc, sửa, lưu, giao, làm và nộp nhanh; ghép đúng đáp án khi thiếu câu 34", async ({ browser }) => {
  test.setTimeout(180_000);
  const ms: Record<string, number> = {};
  const time = async <T>(name: string, f: () => Promise<T>) => { const t = Date.now(); const r = await f(); ms[name] = Date.now() - t; return r; };
  const gv = await as(browser, ACCOUNTS.teacher);
  await gv.goto("/teacher/exams/new?cach=word");
  await gv.getByTestId("exam-files").setInputFiles([
    docx("De thi HSG lop 9 so 7.docx", ["ĐỀ THI HỌC SINH GIỎI LỚP 9", "Thời gian: 150 phút", "Part 1. Choose the best answer.", ...range(1, 105).flatMap(mcq)]),
    docx("Dap an de so 7.docx", range(1, 105).filter((n) => n !== 34).map((n) => `${n}. ${"ABCD"[n % 4]}`)),
  ]);
  await time("đọc đề 105 câu", async () => {
    await gv.getByTestId("read-exam").click();
    await expect(gv.getByTestId("exam-summary")).toContainText("Đề có 105 câu hỏi", { timeout: 30_000 });
  });
  await expect(gv.getByTestId("exam-summary")).toContainText("104 câu đầy đủ");
  await expect(gv.getByTestId("exam-summary")).toContainText("1 câu thiếu đáp án");
  await gv.getByTestId("only-issues").click();
  await time("chọn đáp án câu 34", async () => {
    await gv.getByRole("button", { name: "Chọn C làm đáp án đúng" }).click();
    await expect(gv.getByTestId("exam-summary")).toContainText("105 câu đầy đủ");
  });
  await time("lưu đề", () => expect(gv.getByTestId("save-state")).toHaveAttribute("data-state", "saved", { timeout: 15_000 }));
  const id = /exams\/([0-9a-f-]{36})/.exec(gv.url())![1];
  const e = (await api<{ content: { groups: { questions: { number: string; correct: number[] }[] }[] } }>(gv, "GET", `/api/v1/teacher/exams/${id}`)).body;
  const qs = e.content.groups.flatMap((g) => g.questions);
  expect(qs.map((q) => `${q.number}:${q.correct}`)).toEqual(range(1, 105).map((n) => `${n}:${n === 34 ? 2 : n % 4}`));

  const asg = await time("giao cho lớp", () => assign(gv, id));
  const hs = await as(browser, ACCOUNTS.student);
  await hs.goto(`/student/exams/${asg}`);
  await time("học sinh mở bài", async () => { await hs.getByTestId("start").click(); await expect(hs.getByTestId("timer")).toBeVisible(); });
  const sid = new URL(hs.url()).pathname.split("/").pop()!;
  await time("chọn một câu và lưu", async () => {
    await hs.getByTestId("option").first().getByRole("radio").check();
    await expect(hs.getByTestId("save-state")).toHaveAttribute("data-state", "saved", { timeout: 15_000 });
  });
  const all = Object.fromEntries((await api<{ content: { groups: { questions: { id: string; correct: number[] }[] }[] } }>(gv, "GET", `/api/v1/teacher/exams/${id}`)).body.content.groups.flatMap((g) => g.questions).map((q) => [q.id, q.correct]));
  const done = await time("nộp 105 câu", () => api<Record<string, unknown>>(hs, "POST", `/api/v1/student/exams/submissions/${sid}/submit`, { answers: all }));
  expect(done.status, JSON.stringify(done.body)).toBe(200);
  await time("trang kết quả của học sinh", async () => { await hs.goto(`/student/exams/ket-qua/${sid}`); await expect(hs.getByTestId("score")).toContainText("20/20"); });
  await time("trang kết quả lớp", async () => { await gv.goto(`/teacher/assigned/${asg}`); await expect(gv.getByTestId("summary")).toBeVisible(); });
  console.log("[đề 105 câu, mili giây]", JSON.stringify(ms));
  for (const [k, v] of Object.entries(ms)) expect(v, k).toBeLessThan(k === "giao cho lớp" ? 15_000 : 8_000);
});

test("màn hình TV, máy tính bảng, máy tính nhỏ: trang và trình chiếu không tràn, chữ đủ to", async ({ browser }) => {
  test.setTimeout(180_000);
  const gv = await as(browser, ACCOUNTS.teacher);
  const { id } = await createExam(gv, "Đề xem trên TV và máy tính bảng");
  const asg = await assign(gv, id);
  const hs = await as(browser, ACCOUNTS.student);
  const s = (await api<{ submissionId: string }>(hs, "POST", `/api/v1/student/exams/${asg}/start`)).body.submissionId;
  for (const [w, h] of [[768, 1024], [1024, 768], [1366, 768], [1920, 1080], [3840, 2160]]) {
    const check = async (p: Page, u: string) => {
      await p.setViewportSize({ width: w, height: h });
      await p.goto(u);
      await p.waitForLoadState("networkidle");
      if (process.env.SHOTS) await p.screenshot({ path: `${process.env.SHOTS}/p5-${w}-${u.replace(/\W+/g, "_").slice(0, 20)}${u.slice(-9).replace(/\W/g, "")}.png` });
      expect(await overflowing(p, w), `${w}px ${u}`).toEqual([]);
    };
    for (const u of [`/teacher/exams`, `/teacher/exams/new`, `/teacher/exams/${id}`, `/teacher/exams/${id}?buoc=2`, `/teacher/exams/${id}?buoc=3`, `/teacher/exams/${id}/assign`, `/teacher/assigned/${asg}`, `/teacher/assigned/${asg}/present`]) await check(gv, u);
    const show = gv.getByTestId("present-view");
    await gv.keyboard.press("d");
    await gv.keyboard.press("g");
    await expect(show).toContainText("Giải thích câu 1");
    expect(await overflowing(gv, w), `${w}px trình chiếu có đáp án`).toEqual([]);
    const px = await show.getByText("She looks").first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(px, `cỡ chữ câu hỏi ở ${w}px`).toBeGreaterThanOrEqual(w >= 3840 ? 64 : w >= 1920 ? 36 : 20);
    for (const u of ["/student/exams", `/exam/giao/${s}`]) await check(hs, u);
    await expect(hs.getByTestId("option").first(), `trang làm bài ở ${w}px`).toBeVisible();
  }
});

test("trợ năng: không có lỗi nặng ở các trang đăng đề, giao, làm, chấm, trình chiếu", async ({ browser }) => {
  test.setTimeout(120_000);
  const axe = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
  const gv = await as(browser, ACCOUNTS.teacher);
  const { id } = await createExam(gv, "Đề soát trợ năng");
  const asg = await assign(gv, id);
  const hs = await as(browser, ACCOUNTS.student);
  const s = (await api<{ submissionId: string }>(hs, "POST", `/api/v1/student/exams/${asg}/start`)).body.submissionId;
  const bad: string[] = [];
  const scan = async (p: Page, u: string, prepare?: () => Promise<unknown>) => {
    await p.goto(u);
    await p.waitForLoadState("networkidle");
    await prepare?.();
    await p.evaluate(axe);
    const v = await p.evaluate(async () => {
      const w = window as unknown as { axe: { run: (o: unknown) => Promise<{ violations: { id: string; impact: string; nodes: { html: string }[] }[] }> } };
      return (await w.axe.run({ resultTypes: ["violations"], runOnly: ["wcag2a", "wcag2aa", "wcag21aa"] })).violations.filter((x) => x.impact === "serious" || x.impact === "critical").map((x) => `${x.id}: ${x.nodes.slice(0, 3).map((n) => n.html.slice(0, 160)).join(" | ")}`);
    });
    bad.push(...v.map((x) => `${u.replaceAll(id, "…").replaceAll(asg, "…")} ${x}`));
  };
  for (const u of ["/teacher/exams", "/teacher/exams/new", "/teacher/exams/new?cach=word", "/teacher/exams/new?cach=dan", "/teacher/exams/guide", `/teacher/exams/${id}`, `/teacher/exams/${id}?buoc=2`, `/teacher/exams/${id}?buoc=3`, `/teacher/exams/${id}/assign`, `/teacher/exams/${id}/versions`, `/teacher/assigned/${asg}`, "/teacher/grading"]) await scan(gv, u);
  await scan(gv, `/teacher/assigned/${asg}/present`, () => gv.keyboard.press("d"));
  await scan(hs, "/student/exams");
  await scan(hs, `/exam/giao/${s}`, () => expect(hs.getByTestId("option").first()).toBeVisible());
  await api(hs, "POST", `/api/v1/student/exams/submissions/${s}/submit`, { answers: {} });
  await scan(hs, `/student/exams/ket-qua/${s}`, () => expect(hs.getByTestId("score")).toBeVisible());
  expect(bad).toEqual([]);
});

test("giáo viên có sẵn đề và đáp án 20 câu: từ trang chủ tới lúc giao xong không quá 12 lần bấm", async ({ browser }) => {
  const gv = await as(browser, ACCOUNTS.teacher);
  await gv.goto("/teacher");
  let clicks = 0;
  const click = async (id: string) => { clicks++; await gv.getByTestId(id).first().click(); };
  const t = Date.now();
  await click("dash-new-exam");
  await click("way-word");
  clicks++; // mở hộp chọn file
  await gv.getByTestId("exam-files").setInputFiles([docx("De kiem tra 15 phut lop 7.docx", ["ĐỀ KIỂM TRA 15 PHÚT LỚP 7", "Thời gian: 15 phút", ...range(1, 20).flatMap(mcq)]), docx("Dap an.docx", [range(1, 20).map((n) => `${n}. ${"ABCD"[n % 4]}`).join("  ")])]);
  await click("read-exam");
  await expect(gv.getByTestId("exam-summary")).toContainText("20 câu đầy đủ", { timeout: 20_000 });
  await click("next-step");
  await click("go-assign");
  const box = gv.getByTestId("a-class").first();
  await expect(box).toBeVisible();
  if (!(await box.isChecked())) { clicks++; await box.check(); }
  await click("a-send");
  await expect(gv.getByTestId("assigned-ok")).toBeVisible();
  console.log(`[20 câu] ${clicks} lần bấm, máy xử lý ${Date.now() - t} ms`);
  expect(clicks).toBeLessThanOrEqual(12);
});
