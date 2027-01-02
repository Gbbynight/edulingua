/**
 * AI hỗ trợ giáo viên soạn đề. Luồng: xem dự tính (không tốn tiền) → chạy từng lượt nhỏ → gợi ý nằm chờ → giáo viên dùng hoặc bỏ qua.
 * - Chỉ làm trên đề của chính giáo viên (đề của người khác → 404).
 * - Hàm ở đây KHÔNG sửa nội dung đề; việc đưa gợi ý vào đề diễn ra trên màn hình soạn, lưu như mọi lần sửa.
 * - Câu chưa đổi thì dùng lại kết quả cũ, không gọi AI lần hai.
 */
import { and, eq, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import type { DB } from "../db/client";
import { teacherExamSuggestions } from "../db/schema";
import { ApiError } from "../http";
import { getLlm, LlmError, llmStatus, type Answer, type Llm } from "../ai/llm";
import { EXPLAIN, fresh, groupInput, OPEN, SOLVE, STRUCT } from "../ai/exam-prompts";
import { budgetView, reserve, settle } from "./ai-budget.service";
import { getExam, insertDraft, type ExamView } from "./teacher-exam.service";
import { similarShell } from "@/lib/teacher-exam/ai/apply";
import { AI_TASKS, contentHash, optionsSchema, scopeSchema, type AiOptions, type Explain, type Kind, type NewPart, type Open, type Payload, type Solve, type Struct, type Suggestion } from "@/lib/teacher-exam/ai/model";
import { chunkJobs, countOf, findJobs, guessOutput, MAX_STRUCT_CHUNKS, passageText, sourceLines, splitSource, structJobs, usd, type Job } from "@/lib/teacher-exam/ai/plan";
import { redactDeep } from "@/lib/teacher-exam/ai/redact";
import { overlap, PASSAGE_CLOSE, probes, signature, TOO_CLOSE } from "@/lib/teacher-exam/ai/similarity";
import { allQuestions, examContentSchema, isChoice, LETTERS, UNTITLED, type ExamContent, type Group, type Question } from "@/lib/teacher-exam/model";

const MAX_OUTPUT = 16_000;
type Row = typeof teacherExamSuggestions.$inferSelect;
const view = (r: Row) => ({ id: r.id, target: r.target, kind: r.kind, hash: r.hash, state: r.state, payload: r.payload }) as Suggestion;
const rowsOf = (db: DB, examId: string) => db.select().from(teacherExamSuggestions).where(eq(teacherExamSuggestions.examId, examId));

export async function aiOverview(db: DB, ownerId: string, examId: string) {
  await getExam(db, ownerId, examId);
  const s = llmStatus();
  // Giáo viên không cần biết tên biến môi trường; chi tiết nằm ở trang Kiểm tra cấu hình của quản trị
  return { ready: s.ok, budget: await budgetView(db, ownerId), suggestions: (await rowsOf(db, examId)).map(view) };
}

export const planSchema = z.object({ task: z.enum(AI_TASKS), scope: scopeSchema.default(null) }).strict();
type Plan = z.output<typeof planSchema>;

function jobsFor(e: ExamView, p: Plan) {
  if (p.task !== "STRUCT") return findJobs(e.content, p.task, p.scope);
  const docs = e.original.filter((d) => d.role === "EXAM");
  if (docs.some((d) => (d.tests?.length ?? 0) > 1)) throw new ApiError(422, "MANY_TESTS", "File này gom nhiều đề. Hãy tách riêng đề cần đăng ra một file Word rồi tải lên, sau đó nhờ AI nhận diện.");
  const jobs = structJobs(docs);
  if (!jobs.length) throw new ApiError(422, "NO_SOURCE", "Chưa có bản gốc để AI đọc. Hãy tải file đề hoặc dán đề ở bước Thông tin.");
  if (jobs.length > MAX_STRUCT_CHUNKS) throw new ApiError(422, "TOO_LONG", "File quá dài cho một đề. Hãy tách riêng đề cần đăng ra một file Word.");
  return { jobs, unable: [] as string[] };
}
/** Đã có gợi ý cho đúng nội dung này → không hỏi lại. Làm riêng một câu, một phần: chỉ hỏi lại khi gợi ý cũ đã được dùng hoặc bỏ qua. */
function split(jobs: readonly Job[], rows: readonly Row[], again: boolean) {
  const by = new Map(rows.map((r) => [`${r.kind}:${r.target}`, r]));
  const known = (j: Job) => {
    const r = by.get(`${j.kind}:${j.target}`);
    return Boolean(r && r.hash === j.hash && ((j.kind !== "NEW" && !again) || r.state === "PENDING"));
  };
  return { cached: jobs.filter(known), todo: jobs.filter((j) => !known(j)) };
}

function requestOf(e: ExamView, chunk: readonly Job[], options: AiOptions) {
  const kind = chunk[0].kind;
  if (kind === "STRUCT") {
    const text = splitSource(sourceLines(e.original))[Number(chunk[0].target.slice(1))];
    const r = redactDeep({ text });
    return { kind, target: chunk[0].target, g: null, qs: [] as Question[], keep: false, back: r.back, text, input: JSON.stringify(r.value), system: STRUCT.system };
  }
  const ids = new Set(chunk.flatMap((j) => j.ids));
  const g = e.content.groups.find((x) => x.questions.some((q) => ids.has(q.id)))!;
  const qs = g.questions.filter((q) => ids.has(q.id));
  const keep = kind === "NEW" && qs.length < g.questions.length && Boolean(passageText(g.passage).trim() || g.transcript.trim());
  const more = kind === "NEW" ? { ...fresh.wishes(options), ...(keep ? { note: "Keep the passage and the script. Write new questions about them; return empty passage and transcript." } : {}) } : {};
  const r = redactDeep(groupInput(g, qs, e.meta.grade, more, kind === "EXPLAIN"));
  return { kind, target: chunk[0].target, g, qs, keep, back: r.back, text: "", input: JSON.stringify(r.value), system: { SOLVE, EXPLAIN, OPEN, NEW: fresh }[kind].system };
}
const SCHEMA_CHARS = 2500; // khung trả lời cũng tính vào phần gửi đi

export async function planAi(db: DB, ownerId: string, examId: string, raw: z.input<typeof planSchema>) {
  const p = planSchema.parse(raw);
  const e = await getExam(db, ownerId, examId);
  const { jobs, unable } = jobsFor(e, p);
  const { cached, todo } = split(jobs, await rowsOf(db, examId), p.scope !== null);
  const chunks = chunkJobs(e.content, todo);
  const llm = getLlm();
  let cost = 0;
  if (llm)
    for (const c of chunks) {
      const r = requestOf(e, c, { level: "SAME", topic: "" });
      cost += usd(llm.price, (r.input.length + r.system.length + SCHEMA_CHARS) / 3, guessOutput(r.kind, c.flatMap((j) => j.ids).length, r.input.length));
    }
  return {
    ready: Boolean(llm),
    version: e.version,
    questions: countOf(e.content, todo),
    cached: cached.map((j) => j.target),
    unable: allQuestions(e.content).filter((q) => unable.includes(q.id)).map((q) => q.number || "?"),
    chunks: chunks.map((c) => c.map((j) => j.target)),
    cost,
    budget: await budgetView(db, ownerId),
  };
}
export type AiPlan = Awaited<ReturnType<typeof planAi>>;

export const runSchema = planSchema.extend({ targets: z.array(z.string().max(40)).min(1).max(300), options: optionsSchema.default({ level: "SAME", topic: "" }) }).strict();

/** Làm MỘT lượt: các mục trong `targets` phải vừa một lần gọi AI. Mục đã có kết quả cũ được mở lại, không tốn tiền. */
export async function runAi(db: DB, ownerId: string, examId: string, raw: z.input<typeof runSchema>) {
  const p = runSchema.parse(raw);
  const e = await getExam(db, ownerId, examId);
  if (e.status === "ARCHIVED") throw new ApiError(409, "ARCHIVED", "Đề đã lưu trữ. Hãy khôi phục đề trước khi sửa.");
  const want = new Set(p.targets);
  const jobs = jobsFor(e, p).jobs.filter((j) => want.has(j.target));
  if (!jobs.length) throw new ApiError(409, "AI_CHANGED", "Câu hỏi đã thay đổi so với lúc xem dự tính. Hãy bấm lại nút AI.");
  const rows = await rowsOf(db, examId);
  const { cached, todo } = split(jobs, rows, p.scope !== null);
  const reopen = rows.filter((r) => r.state !== "PENDING" && cached.some((j) => j.target === r.target && j.kind === r.kind)).map((r) => r.id);
  if (reopen.length) await db.update(teacherExamSuggestions).set({ state: "PENDING", updatedAt: new Date() }).where(inArray(teacherExamSuggestions.id, reopen));
  if (todo.length) await ask(db, ownerId, e, todo, p);
  const targets = jobs.map((j) => j.target);
  const now = (await rowsOf(db, examId)).filter((r) => targets.includes(r.target) && jobs.some((j) => j.kind === r.kind));
  const done = new Set(now.filter((r) => jobs.some((j) => j.target === r.target && j.kind === r.kind && j.hash === r.hash)).map((r) => r.target));
  return { suggestions: now.sort((a, b) => targets.indexOf(a.target) - targets.indexOf(b.target)).map(view), missed: targets.filter((t) => !done.has(t)).length, budget: await budgetView(db, ownerId) };
}

async function ask(db: DB, ownerId: string, e: ExamView, jobs: Job[], { task, scope, options }: z.output<typeof runSchema>) {
  const llm = getLlm();
  if (!llm) throw new ApiError(503, "AI_OFF", "AI chưa được bật. Thầy cô vẫn soạn và giao đề như thường.");
  if (chunkJobs(e.content, jobs).length > 1) throw new ApiError(422, "TOO_MANY", "Lượt này quá nhiều câu. Hãy bấm lại nút AI để chia nhỏ.");
  const req = requestOf(e, jobs, options);
  // Giữ chỗ theo mức xấu nhất: coi 1,5 ký tự là một token và AI viết hết mức cho phép
  const maxCost = usd(llm.price, (req.input.length + req.system.length + SCHEMA_CHARS) / 1.5, MAX_OUTPUT);
  const usage = await reserve(db, { userId: ownerId, examId: e.id, task, model: llm.model, requestKey: contentHash([e.id, jobs.map((j) => [j.kind, j.target])]), items: req.qs.length || 1, maxCost });
  let paid: Answer<unknown> | null = null;
  try {
    // Một yêu cầu giống hệt có thể vừa xong ngay trước khi giữ được chỗ
    if (!split(jobs, await rowsOf(db, e.id), scope !== null).todo.length) return await settle(db, usage, { cost: 0 });
    const { answer, out } = await call(llm, req);
    paid = answer;
    if (req.kind === "NEW") {
      const part = out[0]![1] as NewPart;
      await compare(db, ownerId, e, req.g!, req.qs, part).catch((err) => {
        console.error("[ai] chưa so được nội dung trùng", err);
        part.similar.push("Hệ thống chưa so được với các đề đang có. Thầy cô hãy tự kiểm tra chỗ trùng.");
      });
    }
    const hashes = new Map(jobs.map((j) => [j.target, j]));
    const values = out.flatMap(([target, payload]) => {
      const j = hashes.get(target);
      return j ? [{ examId: e.id, target, kind: j.kind, hash: j.hash, payload, model: llm.model }] : [];
    });
    if (values.length)
      await db
        .insert(teacherExamSuggestions)
        .values(values)
        .onConflictDoUpdate({
          target: [teacherExamSuggestions.examId, teacherExamSuggestions.target, teacherExamSuggestions.kind],
          set: { hash: sql`excluded.hash`, payload: sql`excluded.payload`, model: sql`excluded.model`, state: "PENDING", updatedAt: new Date() },
        });
    // Ghi gợi ý trước, trả chỗ sau: ai bấm trùng lúc này vẫn thấy "đang chạy", không gọi AI lần nữa
    await settle(db, usage, { cost: answer.cost, input: answer.input, output: answer.output });
  } catch (err) {
    const known = err instanceof LlmError;
    await settle(db, usage, paid ? { cost: paid.cost, input: paid.input, output: paid.output, error: "SAVE" } : known ? { cost: err.cost, input: err.input, output: err.output, error: err.code } : { cost: null, error: "UNKNOWN" }).catch((x) => console.error("[ai] chưa ghi được sổ chi phí", x));
    if (known) throw new ApiError(502, `AI_${err.code}`, err.message);
    throw err;
  }
}

// ---------- Đổi câu trả lời của AI về dạng gợi ý ----------

const cut = (s: string, n: number) => s.trim().slice(0, n);
const indexes = (letters: readonly string[], size: number) => [...new Set(letters.map((l) => LETTERS.indexOf(l.trim().toUpperCase().slice(0, 1))))].filter((i) => i >= 0 && i < size).sort((a, b) => a - b);
function answerOf(q: Pick<Question, "type" | "options">, a: { letters: string[]; texts: string[] }) {
  if (q.type === "ESSAY" || q.type === "SPEAKING") return { correct: [], accepted: [] };
  const correct = isChoice(q.type) ? indexes(a.letters, q.options.length) : [];
  // Câu chọn một mà AI đưa nhiều đáp án: không tự chọn giúp
  return { correct: q.type === "MCQ" && correct.length !== 1 ? [] : correct, accepted: isChoice(q.type) ? [] : [...new Set(a.texts.map((t) => cut(t, 1000)).filter(Boolean))].slice(0, 8) };
}
const lines = (rows: [string, string][]) => rows.filter(([, v]) => v.trim()).map(([k, v]) => `${k}:${v.startsWith("\n") ? v.trimEnd() : ` ${v.trim()}`}`).join("\n");
const refs = (qs: readonly Question[]) => new Map(qs.map((q, i) => [`q${i + 1}`, q]));

type Out = [string, Payload[Kind]][];
async function call(llm: Llm, req: ReturnType<typeof requestOf>): Promise<{ answer: Answer<unknown>; out: Out }> {
  const by = refs(req.qs);
  /** Gọi AI rồi trả lại các chữ đã che trước khi gửi. */
  const askBack = async <T>(schema: z.ZodType<T>): Promise<Answer<T>> => {
    const a = await llm.ask({ system: req.system, input: req.input, maxTokens: MAX_OUTPUT, schema });
    return { ...a, data: req.back(a.data) };
  };
  const each = <T extends { ref: string }>(items: readonly T[], f: (q: Question, x: T) => Payload[Kind]): Out => {
    const out = new Map<string, Payload[Kind]>();
    for (const x of items) {
      const q = by.get(x.ref);
      if (q && !out.has(q.id)) out.set(q.id, f(q, x));
    }
    return [...out];
  };
  if (req.kind === "SOLVE") {
    const a = await askBack(SOLVE.schema);
    return {
      answer: a,
      out: each(a.data.items, (q, x): Solve => {
        const got = answerOf(q, x);
        const none = !got.correct.length && !got.accepted.length;
        return { ...got, confident: x.confident && !none, issue: x.issue === "NONE" && none ? "AMBIGUOUS" : x.issue, issueNote: cut(x.issueNote, 600), reason: cut(x.reason, 1500), level: x.level, topic: cut(x.topic, 80) };
      }),
    };
  }
  if (req.kind === "EXPLAIN") {
    const a = await askBack(EXPLAIN.schema);
    return {
      answer: a,
      out: each(a.data.items, (q, x): Explain => {
        const got = answerOf(q, x);
        const shown = isChoice(q.type) ? got.correct.map((i) => q.options[i]).join("; ") : got.accepted.join(" / ");
        const text = lines([
          ["Đáp án đúng", shown],
          ["Kiến thức", x.knowledge],
          ["Công thức, cấu trúc", x.formula],
          ["Dấu hiệu nhận biết", x.clue],
          ["Vì sao đúng", x.why],
          ["Vì sao các phương án khác sai", x.wrong.length ? `\n${x.wrong.map((w) => `“${w.option.replace(/^[A-L]\.\s+/, "").trim()}”: ${w.why.trim()}`).join("\n")}` : ""],
          ["Dẫn chứng trong bài", x.evidence],
          ["Lỗi thường gặp", x.mistake],
          ["Ví dụ", x.example],
        ]);
        return { ...got, agree: x.agree, confident: x.confident && (got.correct.length > 0 || got.accepted.length > 0), issue: x.issue, issueNote: cut(x.issueNote, 600), reason: cut(x.reason, 1500), text: cut(text, 6000), translation: cut(x.translation, 3000) };
      }),
    };
  }
  if (req.kind === "OPEN") {
    const a = await askBack(OPEN.schema);
    return {
      answer: a,
      out: each(a.data.items, (_q, x): Open => ({
        guide: cut(lines([["Gợi ý ý tưởng", x.ideas], ["Từ vựng, cấu trúc", x.language], ["Bố cục", x.outline], ["Cách trả lời khác cũng được chấp nhận", x.alternatives]]), 6000),
        sample: cut(x.sample, 8000),
        rubric: cut(x.rubric, 4000),
      })),
    };
  }
  if (req.kind === "STRUCT") {
    const a = await askBack(STRUCT.schema);
    const source = flat(req.text);
    const payload: Struct = {
      groups: a.data.groups.map((g) => ({
        continues: g.continues,
        part: g.part,
        section: cut(g.section, 200),
        title: cut(g.title, 200),
        instructions: cut(g.instructions, 4000),
        passage: cut(g.passage, 30_000),
        questions: g.questions.map((q, i) => {
          const options = isChoice(q.type) ? q.options.slice(0, LETTERS.length).map((o) => cut(o, 1000)) : [];
          const foreign = [q.prompt, ...options].some((t) => !isIn(source, t));
          return { number: cut(q.number, 8), type: q.type, prompt: cut(q.prompt, 6000), options, ...answerOf({ type: q.type, options }, q), notes: [...(foreign ? ["Chữ của câu này không khớp hẳn với bản gốc. Hãy đối chiếu lại."] : []), ...(i === 0 && !isIn(source, g.passage) ? ["Bài đọc hoặc lời bài nghe của phần này không khớp hẳn với bản gốc. Hãy đối chiếu lại."] : [])] };
        }),
      })),
    };
    return { answer: a, out: [[req.target, payload]] };
  }
  const a = await askBack(fresh.schema);
  const made = new Map(a.data.questions.map((x) => [by.get(x.ref)?.id, x]));
  const questions = req.qs.map((q) => {
    const x = made.get(q.id);
    const options = isChoice(q.type) ? (x?.options ?? []).slice(0, LETTERS.length).map((o) => cut(o.replace(/^[A-L]\.\s+/, ""), 1000)) : [];
    const got = x ? answerOf({ type: q.type, options }, x) : { correct: [], accepted: [] };
    const notes: string[] = [];
    if (!x) notes.push("AI chưa soạn được câu này.");
    else if (isChoice(q.type) && options.length !== q.options.length) notes.push(`Câu gốc có ${q.options.length} phương án, AI soạn ${options.length}.`);
    return { id: q.id, prompt: cut(x?.prompt ?? "", 6000), options, ...got, explanation: cut(x?.explanation ?? "", 6000), sample: cut(x?.sample ?? "", 8000), rubric: cut(x?.rubric ?? "", 4000), notes };
  });
  if (questions.every((q) => !q.prompt && !q.options.length)) throw new LlmError("BAD_OUTPUT", "AI trả lời không đúng mẫu.", a.cost, a.input, a.output);
  const whole = !req.keep && req.qs.length === req.g!.questions.length;
  const payload: NewPart = {
    groupId: req.g!.id,
    instructions: whole && a.data.instructions.trim() ? cut(a.data.instructions, 4000) : null,
    passage: whole && (req.g!.passage.length || a.data.passage.trim()) ? cut(a.data.passage, 30_000) : null,
    transcript: whole && (req.g!.part === "LISTENING" || a.data.transcript.trim()) ? cut(a.data.transcript, 30_000) : null,
    questions,
    similar: [],
  };
  return { answer: a, out: [[req.qs[0].id, payload]] };
}
const flat = (s: string) => s.replace(/\*\*/g, "").normalize("NFC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
/** Mọi cụm 4 từ của câu đều phải có trong bản gốc (cho phép lệch nhẹ ở chỗ xuống dòng, ký hiệu). */
function isIn(source: string, text: string): boolean {
  const w = flat(text).split(" ").filter(Boolean);
  if (w.length < 4) return !w.length || source.includes(w.join(" "));
  let miss = 0, all = 0;
  for (let i = 0; i + 4 <= w.length; i++, all++) if (!source.includes(w.slice(i, i + 4).join(" "))) miss++;
  return miss <= all * 0.15;
}

// ---------- So với đề gốc và kho có sẵn ----------

/** Ghi vào `part.similar` những chỗ trùng chữ với đề gốc, kho EduLingua hoặc đề khác của chính giáo viên. */
async function compare(db: DB, ownerId: string, e: ExamView, g: Group, source: readonly Question[], part: NewPart) {
  const number = new Map(source.map((q) => [q.id, q.number || "?"]));
  const all = [...source.map((q) => signature(q.prompt, q.options)), passageText(g.passage), g.transcript].join("\n");
  for (const text of [part.passage, part.transcript]) if (text && overlap(text, all) >= PASSAGE_CLOSE) part.similar.push("Bài đọc hoặc lời bài nghe mới còn nhiều cụm từ giống đề gốc.");
  const qs = part.questions.map((q) => ({ q, text: signature(q.prompt, q.options) })).filter((x) => x.text);
  for (const { q, text } of qs) if (source.some((s) => overlap(text, signature(s.prompt, s.options)) >= TOO_CLOSE)) part.similar.push(`Câu ${number.get(q.id)}: gần giống câu trong đề gốc.`);

  const wanted = [...new Set(qs.flatMap(({ text }) => probes(text)))];
  if (!wanted.length) return;
  const like = sql.join(wanted.map((w) => sql`${`%${w}%`}`), sql`, `);
  const norm = (col: string) => sql.raw(`regexp_replace(lower(replace(${col}, '**', '')), '[^[:alnum:]'']+', ' ', 'g')`);
  const bank = (await db.execute(sql`select q.prompt, q.options, s.title from exam_questions q join exam_sets s on s.id = q.exam_set_id where ${norm("q.prompt")} like any (array[${like}]) limit 200`)).rows as { prompt: string; options: string[] | null; title: string }[];
  const mine = (await db.execute(sql`select e.title, x.q->>'prompt' as prompt, x.q->'options' as options from teacher_exams e cross join lateral jsonb_path_query(e.content, '$.groups[*].questions[*]') as x(q) where e.owner_id = ${ownerId} and e.id <> ${e.id} and ${norm("x.q->>'prompt'")} like any (array[${like}]) limit 200`)).rows as typeof bank;
  for (const { q, text } of qs) {
    const hit = [...bank, ...mine].find((b) => overlap(text, signature(b.prompt, b.options ?? [])) >= TOO_CLOSE);
    if (hit) part.similar.push(`Câu ${number.get(q.id)}: gần giống một câu trong “${(hit.title || UNTITLED).slice(0, 120)}”.`);
  }
  part.similar = part.similar.slice(0, 40).map((s) => s.slice(0, 400));
}

// ---------- Duyệt gợi ý, tạo bản nháp đề tương tự ----------

export const decideSchema = z.object({ ids: z.array(z.string().uuid()).min(1).max(400), state: z.enum(["ACCEPTED", "REJECTED", "PENDING"]) }).strict();
export async function decideAi(db: DB, ownerId: string, examId: string, raw: z.input<typeof decideSchema>) {
  const p = decideSchema.parse(raw);
  await getExam(db, ownerId, examId);
  const rows = await db.update(teacherExamSuggestions).set({ state: p.state, updatedAt: new Date() }).where(and(eq(teacherExamSuggestions.examId, examId), inArray(teacherExamSuggestions.id, p.ids))).returning({ id: teacherExamSuggestions.id });
  return { updated: rows.length };
}

export const similarSchema = z.object({ clientKey: z.string().uuid() }).strict();
/** Bản nháp mới, riêng tư, giữ khung đề tham khảo. Mọi câu bị đánh dấu "còn nguyên văn" cho tới khi được thay. Không gọi AI. */
export async function createSimilar(db: DB, ownerId: string, examId: string, raw: z.input<typeof similarSchema>) {
  const { clientKey } = similarSchema.parse(raw);
  const e = await getExam(db, ownerId, examId);
  if (!allQuestions(e.content).length) throw new ApiError(422, "EMPTY", "Đề chưa có câu hỏi nào để làm mẫu.");
  const content: ExamContent = examContentSchema.parse(similarShell(e.content));
  return insertDraft(db, ownerId, clientKey, "AI", { ...e.meta, title: `${e.meta.title || UNTITLED} (đề tương tự)`.slice(-160) }, content);
}
