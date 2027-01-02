import { randomUUID } from "node:crypto";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq, sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import { defaultReply, startFakeAnthropic } from "../../scripts/lib/fake-anthropic";
import type { DB } from "@/server/db/client";
import { aiUsage, teacherExams } from "@/server/db/schema";
import { applySuggestion, verdict } from "@/lib/teacher-exam/ai/apply";
import { SOURCE_NOTE, type AiTask, type Suggestion } from "@/lib/teacher-exam/ai/model";
import { allQuestions, blankGroup, blankQuestion, DEFAULT_META, type ExamContent, type Question } from "@/lib/teacher-exam/model";

let db: DB;
let ai: typeof import("@/server/services/teacher-exam-ai.service");
let svc: typeof import("@/server/services/teacher-exam.service");
let fake: Awaited<ReturnType<typeof startFakeAnthropic>>;
const ids: Record<string, string> = {};
const T = () => ids["gv.lananh"], T2 = () => ids["gv.quanghuy"];
const KEYS = ["AI_LLM_PROVIDER", "AI_LLM_API_KEY", "AI_LLM_MODEL", "ANTHROPIC_BASE_URL", "AI_LLM_MONTHLY_BUDGET_USD", "AI_LLM_TEACHER_MONTHLY_USD"];
const old = Object.fromEntries(KEYS.map((k) => [k, process.env[k]]));

beforeAll(async () => {
  db = await freshDatabase();
  ai = await import("@/server/services/teacher-exam-ai.service");
  svc = await import("@/server/services/teacher-exam.service");
  fake = await startFakeAnthropic();
  for (const r of (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[]) ids[r.email.split("@")[0]] = r.id;
});
beforeEach(async () => {
  for (const k of KEYS) delete process.env[k];
  Object.assign(process.env, { AI_LLM_PROVIDER: "anthropic", AI_LLM_API_KEY: "test-key", ANTHROPIC_BASE_URL: fake.url });
  fake.state.reply = defaultReply;
  fake.calls.length = 0;
  await db.delete(aiUsage);
});
afterEach(() => {
  for (const k of KEYS) if (old[k] === undefined) delete process.env[k]; else process.env[k] = old[k];
});
afterAll(async () => {
  await fake.close();
  await (await import("@/server/db/client")).closeDb();
});

const mcq = (n: number, over: Partial<Question> = {}) => blankQuestion("MCQ", String(n), { prompt: `Lan ______ to school every day number ${n}.`, options: ["go", "goes", "going", "gone"], points: 1, ...over });
async function make(content: ExamContent, owner = T()) {
  const { id, version } = await svc.createExam(db, owner, { clientKey: randomUUID(), method: "MANUAL", meta: { title: "Đề bí mật của tôi", grade: 8 } });
  const meta = { ...DEFAULT_META, title: "Đề bí mật của tôi", grade: 8 };
  const r = await svc.saveExam(db, owner, id, { version, meta, content });
  return { id, version: r.version, meta };
}
const one = (...questions: Question[]): ExamContent => ({ notes: [], groups: [blankGroup("LANGUAGE", { questions })] });
/** Chạy trọn một việc như màn hình làm. */
async function all(owner: string, id: string, task: AiTask) {
  const plan = await ai.planAi(db, owner, id, { task });
  const out: Suggestion[] = [];
  if (plan.cached.length) out.push(...(await ai.runAi(db, owner, id, { task, targets: plan.cached })).suggestions);
  for (const targets of plan.chunks) out.push(...(await ai.runAi(db, owner, id, { task, targets })).suggestions);
  return { plan, out };
}
const fails = (p: Promise<unknown>) => p.then(() => "OK", (e: { status?: number; code?: string; message: string }) => `${e.status} ${e.code}`);
const usage = async () => (await db.select().from(aiUsage)).sort((a, b) => +a.createdAt - +b.createdAt);

describe("Gợi ý của AI", () => {
  it("soát đề: báo câu khác đáp án giáo viên, KHÔNG đổi đề, không gửi đáp án và tên đề đi (ca 24)", async () => {
    const content = one(mcq(1, { correct: [1] }), mcq(2, { correct: [0] }), mcq(3, { prompt: "Câu [ai:mơ hồ] ______ here.", correct: [1] }));
    const e = await make(content);
    const { out } = await all(T(), e.id, "CHECK");
    expect(out.map((s) => verdict(content, s))).toEqual([null, "CONFLICT", "DOUBT"]);
    const now = await svc.getExam(db, T(), e.id);
    expect(now.version).toBe(e.version);
    expect(allQuestions(now.content).map((q) => q.correct)).toEqual([[1], [0], [1]]);
    expect(fake.calls).toHaveLength(1);
    const sent = JSON.stringify(fake.calls[0]);
    expect(sent).not.toContain("bí mật");
    expect(sent).not.toContain("teacherAnswer\\\"");
    expect(sent).not.toContain("gv.lananh");
    expect(fake.calls[0]).toMatchObject({ model: "claude-opus-5-6", output_config: { effort: "medium", format: { type: "json_schema" } } });
  });

  it("bấm lại khi câu chưa đổi: dùng kết quả cũ, không tốn tiền; đổi câu thì chỉ hỏi câu đó", async () => {
    const content = one(mcq(1), mcq(2));
    const e = await make(content);
    const first = await all(T(), e.id, "ANSWER");
    await ai.decideAi(db, T(), e.id, { ids: [first.out[0].id], state: "REJECTED" });
    const again = await all(T(), e.id, "ANSWER");
    expect(again.plan).toMatchObject({ questions: 0, chunks: [], cost: 0 });
    expect(again.out.map((s) => s.state)).toEqual(["PENDING", "PENDING"]);
    expect(fake.calls).toHaveLength(1);
    content.groups[0].questions[1].prompt = "They ______ here now and then.";
    await svc.saveExam(db, T(), e.id, { version: e.version, meta: e.meta, content });
    const third = await all(T(), e.id, "ANSWER");
    expect(third.plan.questions).toBe(1);
    expect(fake.calls).toHaveLength(2);
  });

  it("lời giải đủ mục, không nhắc chữ cái phương án; câu thiếu đáp án được đề xuất cả đáp án", async () => {
    const content = one(mcq(1, { correct: [1] }), mcq(2), blankQuestion("ESSAY", "3", { prompt: "Write about your best friend.", points: 2 }));
    const e = await make(content);
    const { out } = await all(T(), e.id, "FILL");
    const x = out.find((s) => s.kind === "EXPLAIN")!;
    for (const part of ["Đáp án đúng: goes", "Kiến thức:", "Công thức, cấu trúc:", "Dấu hiệu nhận biết:", "Vì sao đúng:", "“going”:", "Lỗi thường gặp:", "Ví dụ:"]) expect((x.payload as { text: string }).text).toContain(part);
    const done = out.reduce(applySuggestion, content);
    expect(allQuestions(done)[1]).toMatchObject({ correct: [1], explanation: expect.stringContaining("Vì sao đúng") });
    expect(allQuestions(done)[2]).toMatchObject({ sample: "My best friend is Lan.", rubric: expect.stringContaining("Nội dung") });
  });

  it("nhận diện cấu trúc từ bản gốc; câu có chữ lạ bị đánh dấu", async () => {
    const e = await make(one());
    await db.update(teacherExams).set({ original: [{ name: "de.docx", role: "EXAM", lines: [{ t: "* She likes playing chess with her old friends" }, { t: "Họ và tên: Trần Văn Bình" }, { t: "* They never go fishing in the rain" }] }] });
    fake.state.reply = (b) => {
      const r = defaultReply(b) as { data: { groups: { questions: { prompt: string }[] }[] } };
      r.data.groups[0].questions[1].prompt = "A sentence the model made up by itself today";
      return r;
    };
    const { out } = await all(T(), e.id, "STRUCT");
    const s = out[0] as Extract<Suggestion, { kind: "STRUCT" }>;
    expect(s.payload.groups[0].questions.map((q) => q.notes.length)).toEqual([0, 1]);
    expect(fake.calls[0].messages[0].content).not.toContain("Bình");
  });

  it("số điện thoại, email trong đề không gửi đi nhưng chữ trong đề không bị hỏng", async () => {
    const e = await make(one());
    await db.update(teacherExams).set({ original: [{ name: "de.docx", role: "EXAM", lines: [{ t: "* Call the sports club on 0912 345 678 or write to info@club.com" }] }] }).where(eq(teacherExams.id, e.id));
    const { out } = await all(T(), e.id, "STRUCT");
    expect(fake.calls[0].messages[0].content).not.toMatch(/0912|info@/);
    expect((out[0] as Extract<Suggestion, { kind: "STRUCT" }>).payload.groups[0].questions[0]).toMatchObject({ prompt: "Call the sports club on 0912 345 678 or write to info@club.com", notes: [] });
  });

  it("nhờ lại một câu khi gợi ý còn đang chờ: không tốn tiền lần hai; đã bỏ qua thì hỏi lại", async () => {
    const q = mcq(1, { correct: [1] });
    const e = await make(one(q));
    const run = () => ai.runAi(db, T(), e.id, { task: "EXPLAIN", scope: { questionId: q.id }, targets: [q.id] });
    const first = await run();
    await run();
    expect(fake.calls).toHaveLength(1);
    await ai.decideAi(db, T(), e.id, { ids: [first.suggestions[0].id], state: "REJECTED" });
    await run();
    expect(fake.calls).toHaveLength(2);
  });

  it("đề của giáo viên khác: 404 ở mọi thao tác", async () => {
    const e = await make(one(mcq(1)));
    for (const p of [() => ai.aiOverview(db, T2(), e.id), () => ai.planAi(db, T2(), e.id, { task: "CHECK" }), () => ai.runAi(db, T2(), e.id, { task: "CHECK", targets: ["x"] }), () => ai.decideAi(db, T2(), e.id, { ids: [randomUUID()], state: "ACCEPTED" }), () => ai.createSimilar(db, T2(), e.id, { clientKey: randomUUID() })]) expect(await fails(p())).toBe("404 NOT_FOUND");
    expect(fake.calls).toHaveLength(0);
  });
});

describe("Đề tương tự", () => {
  const passage = "Long ago a small village near the river had only one bridge and every child crossed it to reach the school.";
  it("tạo bản nháp riêng, mọi câu đánh dấu nguyên văn; AI soạn xong thì hết dấu và đề gốc không đổi", async () => {
    const src = { notes: [], groups: [blankGroup("READING", { passage: [{ kind: "text" as const, text: passage }], questions: [mcq(1, { correct: [0] }), mcq(2, { correct: [0] })] }), blankGroup("LANGUAGE", { questions: [mcq(3, { correct: [0] })] })] };
    const e = await make(src);
    const clientKey = randomUUID();
    const a = await ai.createSimilar(db, T(), e.id, { clientKey });
    expect((await ai.createSimilar(db, T(), e.id, { clientKey })).id).toBe(a.id);
    const shell = await svc.getExam(db, T(), a.id);
    expect(shell.meta.title).toContain("(đề tương tự)");
    expect(allQuestions(shell.content).every((q) => q.notes[0] === SOURCE_NOTE)).toBe(true);
    const { plan, out } = await all(T(), a.id, "SIMILAR");
    expect(plan).toMatchObject({ questions: 3, chunks: [[expect.any(String)], [expect.any(String)]] });
    const done = out.reduce(applySuggestion, shell.content);
    expect(JSON.stringify(done)).not.toContain("only one bridge");
    expect(allQuestions(done).map((q) => [q.number, q.points, q.correct, q.notes])).toEqual([["1", 1, [2], []], ["2", 1, [2], []], ["3", 1, [2], []]]);
    expect((await svc.getExam(db, T(), e.id)).content.groups[0].passage[0]).toMatchObject({ text: passage });
    // Làm dở rồi bấm tiếp: gợi ý đang chờ không bị làm lại
    expect((await ai.planAi(db, T(), a.id, { task: "SIMILAR" })).questions).toBe(0);
  });

  it("phát hiện câu chép lại đề gốc và câu trùng kho EduLingua", async () => {
    const bank = (await db.execute(sql`select prompt, options from exam_questions where type = 'MCQ' and length(prompt) > 60 limit 1`)).rows[0] as { prompt: string; options: string[] };
    const e = await make(one(mcq(1, { prompt: "My uncle has worked for this company since he left school." }), mcq(2), mcq(3)));
    fake.state.reply = (b) => {
      const r = defaultReply(b) as { data: { questions: { prompt: string; options: string[] }[] } };
      r.data.questions[0].prompt = "My aunt has worked for this company since he left school.";
      Object.assign(r.data.questions[1], { prompt: bank.prompt, options: bank.options });
      return r;
    };
    const a = await ai.createSimilar(db, T(), e.id, { clientKey: randomUUID() });
    const { out } = await all(T(), a.id, "SIMILAR");
    const s = (out[0] as Extract<Suggestion, { kind: "NEW" }>).payload.similar;
    expect(s.some((x) => x.startsWith("Câu 1: gần giống câu trong đề gốc"))).toBe(true);
    expect(s.some((x) => x.startsWith("Câu 2: gần giống một câu trong"))).toBe(true);
    expect(s.some((x) => x.startsWith("Câu 3"))).toBe(false);
  });

  it("làm lại một câu trong bài đọc: giữ nguyên bài đọc", async () => {
    const q = mcq(1, { correct: [0] });
    const c = { notes: [], groups: [blankGroup("READING", { passage: [{ kind: "text" as const, text: passage }], questions: [q, mcq(2, { correct: [0] })] })] };
    const e = await make(c);
    const r = await ai.runAi(db, T(), e.id, { task: "SIMILAR", scope: { questionId: q.id }, targets: [q.id], options: { level: "HARDER", topic: "Du lịch" } });
    const done = applySuggestion(c, r.suggestions[0]);
    expect(done.groups[0].passage[0]).toMatchObject({ text: passage });
    expect(allQuestions(done)[1]).toEqual(c.groups[0].questions[1]);
    expect(fake.calls[0].messages[0].content).toContain("harder than the reference");
    expect(fake.calls[0].messages[0].content).toContain("Du lịch");
  });
});

describe("Chi phí", () => {
  it("ghi đúng tiền theo số token thật", async () => {
    fake.state.reply = (b) => ({ ...defaultReply(b), usage: { input: 1000, output: 2000 } });
    const e = await make(one(mcq(1)));
    await all(T(), e.id, "CHECK");
    expect(await usage()).toMatchObject([{ state: "DONE", costMicros: 44_000, inputTokens: 1000, outputTokens: 2000, task: "CHECK", items: 1 }]); // 1000×4 + 2000×20
  });

  it("hết ngân sách tháng: không gọi AI, đề vẫn soạn được; tháng trước không tính", async () => {
    const e = await make(one(mcq(1)));
    const row = (cost: number, at: Date, userId = T2()) => ({ userId, task: "CHECK", model: "m", requestKey: "k", state: "DONE", costMicros: cost, createdAt: at });
    await db.insert(aiUsage).values(row(19_900_000, new Date()));
    const { chunks } = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    expect(await fails(ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[0] }))).toBe("402 AI_BUDGET");
    expect(fake.calls).toHaveLength(0);
    expect(await svc.saveExam(db, T(), e.id, { version: e.version, meta: e.meta, content: one(mcq(1)) })).toMatchObject({ version: e.version + 1 });
    await db.delete(aiUsage);
    await db.insert(aiUsage).values(row(19_900_000, new Date(Date.now() - 32 * 86_400_000)));
    expect((await ai.aiOverview(db, T(), e.id)).budget.used).toBe(0);
  });

  it("trần riêng từng giáo viên; người khác vẫn dùng được", async () => {
    const e = await make(one(mcq(1))), e2 = await make(one(mcq(1)), T2());
    await db.insert(aiUsage).values({ userId: T(), task: "CHECK", model: "m", requestKey: "k", state: "DONE", costMicros: 9_900_000 });
    const run = async (o: string, id: string) => fails(ai.runAi(db, o, id, { task: "CHECK", targets: (await ai.planAi(db, o, id, { task: "CHECK" })).chunks[0] }));
    expect(await run(T(), e.id)).toBe("402 AI_BUDGET");
    expect(await run(T2(), e2.id)).toBe("OK");
  });

  it("nhiều người bấm cùng lúc cũng không vượt trần", async () => {
    process.env.AI_LLM_MONTHLY_BUDGET_USD = "0.7"; // đủ giữ chỗ 2 lượt (mỗi lượt khoảng 0,33 đô)
    process.env.AI_LLM_TEACHER_MONTHLY_USD = "0.7";
    fake.state.reply = (b) => ({ ...defaultReply(b), delay: 400 });
    const list = await Promise.all(Array.from({ length: 6 }, (_, i) => make(one(mcq(1)), i % 2 ? T() : T2())));
    const r = await Promise.all(list.map(async (e, i) => {
      const o = i % 2 ? T() : T2();
      return fails(ai.runAi(db, o, e.id, { task: "CHECK", targets: (await ai.planAi(db, o, e.id, { task: "CHECK" })).chunks[0] }));
    }));
    expect(r.filter((x) => x === "OK")).toHaveLength(2);
    expect(r.filter((x) => x === "402 AI_BUDGET")).toHaveLength(4);
    expect(fake.calls).toHaveLength(2);
  });

  it("bấm hai lần cùng một việc: chỉ gọi AI một lần", async () => {
    fake.state.reply = (b) => ({ ...defaultReply(b), delay: 400 });
    const e = await make(one(mcq(1)));
    const { chunks } = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    const r = await Promise.all([1, 2].map(() => fails(ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[0] }))));
    expect(r.sort()).toEqual(["409 AI_RUNNING", "OK"]);
    expect(fake.calls).toHaveLength(1);
  });
});

describe("AI hỏng (ca 25)", () => {
  const state = async () => (await usage()).map((u) => [u.state, u.error, u.costMicros > 0]);
  it("lỗi máy chủ AI: báo rõ, không mất tiền, đề và phần đã xong còn nguyên, thử lại được", async () => {
    const e = await make({ notes: [], groups: [blankGroup("LANGUAGE", { questions: [mcq(1)] }), blankGroup("READING", { questions: [mcq(2)] })] });
    const { chunks } = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    await ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[0] });
    for (const [status, code] of [[529, "AI_DOWN"], [500, "AI_DOWN"], [429, "AI_BUSY"], [401, "AI_KEY"], [402, "AI_CREDIT"], [400, "AI_REJECTED"]] as const) {
      fake.state.reply = () => ({ status });
      expect(await fails(ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[1] }))).toBe(`502 ${code}`);
    }
    expect((await state()).slice(1).every(([s, , paid]) => s === "FAILED" && !paid)).toBe(true);
    expect((await svc.getExam(db, T(), e.id)).version).toBe(e.version);
    fake.state.reply = defaultReply;
    const plan = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    expect(plan).toMatchObject({ questions: 1, chunks: [chunks[1]] });
    expect(await fails(ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[1] }))).toBe("OK");
  });

  it("không tới được máy chủ AI: không tính tiền; đứt giữa chừng: tính đủ mức đã giữ", async () => {
    const e = await make(one(mcq(1)));
    const { chunks } = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    const run = () => fails(ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[0] }));
    process.env.ANTHROPIC_BASE_URL = "http://127.0.0.1:59998";
    expect(await run()).toBe("502 AI_DOWN");
    process.env.ANTHROPIC_BASE_URL = fake.url;
    fake.state.reply = (b) => ({ ...defaultReply(b), cut: true });
    expect(await run()).toBe("502 AI_DOWN");
    const u = await usage();
    expect(u.map((x) => x.costMicros > 300_000)).toEqual([false, true]);
    expect(u[0].costMicros).toBe(0);
  });

  it("trả lời sai mẫu, quá dài, từ chối: không lưu gì, vẫn ghi tiền thật", async () => {
    const e = await make(one(mcq(1)));
    const { chunks } = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    for (const [r, code] of [[{ text: "không phải JSON" }, "AI_BAD_OUTPUT"], [{ data: { items: [{}] } }, "AI_BAD_OUTPUT"], [{ text: "{", stop: "max_tokens" }, "AI_TOO_LONG"], [{ text: "", stop: "refusal" }, "AI_REFUSAL"], [{ text: "", stop: "schema_enforcement_failed" }, "AI_BAD_OUTPUT"]] as const) {
      fake.state.reply = () => ({ ...r, usage: { input: 100, output: 100 } });
      expect(await fails(ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[0] }))).toBe(`502 ${code}`);
    }
    expect((await ai.aiOverview(db, T(), e.id)).suggestions).toEqual([]);
    expect((await usage()).every((u) => u.costMicros === 2400)).toBe(true);
  });

  it("chưa có khóa hoặc mô hình lạ: báo chưa bật, không có lượt gọi nào", async () => {
    const e = await make(one(mcq(1)));
    const { chunks } = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    for (const [k, v] of [["AI_LLM_MODEL", "mo-hinh-la"], ["AI_LLM_API_KEY", ""]]) {
      process.env[k] = v;
      expect((await ai.aiOverview(db, T(), e.id)).ready).toBe(false);
      expect(await fails(ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[0] }))).toBe("503 AI_OFF");
    }
    expect(fake.calls).toHaveLength(0);
  });

  it("AI bỏ sót câu: lưu câu có, báo số câu còn thiếu", async () => {
    fake.state.reply = (b) => { const r = defaultReply(b) as { data: { items: unknown[] } }; r.data.items.pop(); return r; };
    const e = await make(one(mcq(1), mcq(2)));
    const { chunks } = await ai.planAi(db, T(), e.id, { task: "CHECK" });
    expect(await ai.runAi(db, T(), e.id, { task: "CHECK", targets: chunks[0] })).toMatchObject({ missed: 1, suggestions: [{ kind: "SOLVE" }] });
  });
});

it("trang cấu hình của quản trị: có mục AI, số tiền tháng này, không lộ khóa", async () => {
  const sys = await import("@/server/services/system-check.service");
  const admin = { id: ids["admin"] ?? T(), role: "ADMIN" as const };
  const item = (await sys.systemOverview(db, admin)).items.find((i) => i.id === "llm")!;
  expect(item).toMatchObject({ ok: true, detail: expect.stringContaining("trên mức tối đa 20,00 đô") });
  expect(JSON.stringify(item)).not.toContain("test-key");
  expect(await sys.liveCheck(db, admin, "llm")).toMatchObject({ ok: true });
  expect(fake.calls).toHaveLength(0);
});
