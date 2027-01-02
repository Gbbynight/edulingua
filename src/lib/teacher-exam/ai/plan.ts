import { missingAnswer } from "../check-exam";
import { allQuestions, isChoice, type ExamContent, type Group, type OriginalDoc, type Passage, type Question } from "../model";
import { contentHash, MAX_NEW_WITH_PASSAGE, PER_CALL, isCopied, type AiOptions, type AiTask, type Kind, type Scope } from "./model";

/** Một việc nhỏ nhất: một câu (hoặc một cụm câu viết lại cùng nhau, một khúc của bản gốc). */
export type Job = { kind: Kind; target: string; hash: string; /** mã các câu thuộc việc này */ ids: string[] };
export type Found = { jobs: Job[]; /** câu AI không đọc được: có hình, bài nghe chưa có lời */ unable: string[] };

const isOpen = (q: Question) => q.type === "ESSAY" || q.type === "SPEAKING";
export const passageText = (p: readonly Passage[]) => p.map((x) => (x.kind === "text" ? x.text : x.kind === "table" ? x.rows.map((r) => r.join(" | ")).join("\n") : "[hình]")).join("\n\n");
const context = (g: Group) => [g.instructions, passageText(g.passage), g.transcript];
const body = (q: Question) => [q.type, q.prompt, q.options];

/** AI chỉ đọc chữ: câu dựa vào hình, hoặc bài nghe chưa có lời, thì không làm được. */
const hiddenContext = (q: Question, g: Group) => g.passage.some((p) => p.kind === "image") || ((g.part === "LISTENING" || Boolean(g.audioId || g.audioUrl || q.audioId)) && !g.transcript.trim());
export function unreadable(q: Question, g: Group): boolean {
  if (q.imageIds.length || hiddenContext(q, g)) return true;
  return !q.prompt.trim() && !q.options.some((o) => o.trim());
}
export const needsExplain = (q: Question) => (isOpen(q) ? !q.sample.trim() || !q.rubric.trim() : !q.explanation.trim());

/** Dấu vân tay phần nội dung mà gợi ý dựa vào. Đổi nội dung → gợi ý cũ hết giá trị. */
export function hashOf(kind: Exclude<Kind, "STRUCT" | "NEW">, q: Question, g: Group): string {
  if (kind === "SOLVE") return contentHash([kind, body(q), context(g)]);
  if (kind === "OPEN") return contentHash([kind, body(q), context(g), q.minWords, q.maxWords, q.prepSeconds, q.speakSeconds]);
  return contentHash([kind, body(q), context(g), isChoice(q.type) ? q.correct : q.accepted]);
}
/** Cụm câu viết lại: chỉ tính phần sẽ bị thay, để tự sửa chỗ khác không làm hỏng gợi ý. */
export const newHash = (g: Group, ids: readonly string[]) => contentHash(["NEW", context(g), g.questions.filter((q) => ids.includes(q.id)).map((q) => [q.id, body(q)])]);

/** Phần này phải viết lại trọn vẹn (bài đọc, bài nghe và mọi câu hỏi đi cùng nhau). */
export const wholeGroup = (g: Group) => g.passage.some((p) => p.kind !== "image") || Boolean(g.transcript.trim()) || g.part === "LISTENING";

export function findJobs(c: ExamContent, task: Exclude<AiTask, "STRUCT">, scope: Scope): Found {
  const jobs: Job[] = [];
  const unable: string[] = [];
  const one = scope && "questionId" in scope ? scope.questionId : null;
  for (const g of c.groups) {
    if (scope && "groupId" in scope && g.id !== scope.groupId) continue;
    const list = g.questions.filter((q) => !one || q.id === one);
    if (!list.length) continue;
    if (task === "SIMILAR") {
      // Cả đề: chỉ những câu còn nguyên văn đề tham khảo, nên làm dở rồi bấm tiếp không làm lại từ đầu
      const todo = scope ? list : list.filter((q) => isCopied(q));
      if (!todo.length) continue;
      const whole = !one && wholeGroup(g);
      // Phần quá dài thì AI viết không hết trong một lượt: báo ngay, không gọi để rồi mất tiền
      const tooLong = whole && (g.questions.length > MAX_NEW_WITH_PASSAGE || guessOutput("NEW", g.questions.length, context(g).join("").length + g.questions.reduce((n, q) => n + q.prompt.length + q.options.join("").length, 0)) > 14_000);
      // Giữ lại bài đọc, bài nghe mà AI không xem được thì câu mới sẽ không khớp
      if (tooLong || (!whole && todo.some((q) => hiddenContext(q, g)))) {
        unable.push(...todo.map((q) => q.id));
        continue;
      }
      const all = whole ? g.questions : todo;
      const size = one ? 1 : whole ? all.length : PER_CALL.NEW;
      for (let i = 0; i < all.length; i += size) {
        const ids = all.slice(i, i + size).map((q) => q.id);
        jobs.push({ kind: "NEW", target: ids[0], ids, hash: newHash(g, ids) });
      }
      continue;
    }
    for (const q of list) {
      const open = isOpen(q);
      const want: Kind | null =
        task === "ANSWER" ? (missingAnswer(q) ? "SOLVE" : null)
        : task === "CHECK" ? (open ? null : "SOLVE")
        : task === "EXPLAIN" ? (one || (needsExplain(q) && !missingAnswer(q)) ? (open ? "OPEN" : "EXPLAIN") : null)
        : missingAnswer(q) || needsExplain(q) ? (open ? "OPEN" : "EXPLAIN") : null;
      if (!want) continue;
      if (unreadable(q, g)) unable.push(q.id);
      else jobs.push({ kind: want, target: q.id, ids: [q.id], hash: hashOf(want as "SOLVE", q, g) });
    }
  }
  return { jobs, unable };
}

/** Chia việc thành từng lượt gọi. Câu cùng phần đi chung để chỉ gửi bài đọc một lần. */
export function chunkJobs(c: ExamContent, jobs: readonly Job[]): Job[][] {
  const groupOf = new Map(c.groups.flatMap((g) => g.questions.map((q) => [q.id, g.id] as const)));
  const out: Job[][] = [];
  for (const j of jobs) {
    const last = out.at(-1);
    const fits = last && j.kind !== "NEW" && j.kind !== "STRUCT" && last[0].kind === j.kind && groupOf.get(last[0].target) === groupOf.get(j.target) && last.length < PER_CALL[j.kind];
    if (fits) last.push(j);
    else out.push([j]);
  }
  return out;
}

// ---------- Nhận diện cấu trúc từ bản gốc ----------

const STRUCT_CHARS = 7000;
export const MAX_STRUCT_CHUNKS = 14;
export function sourceLines(docs: readonly OriginalDoc[]): string[] {
  return docs
    .filter((d) => d.role === "EXAM")
    .flatMap((d) => d.lines.flatMap((l) => ("rows" in l ? l.rows.map((r) => r.join(" | ")) : "img" in l ? ["[hình]"] : [l.t + (l.imgs?.length ? " [hình]" : "")])))
    .filter((t) => t.trim());
}
/** Cắt ở đầu câu hoặc đầu phần, để không chẻ đôi một câu. */
export function splitSource(lines: readonly string[]): string[] {
  const out: string[] = [];
  let cur: string[] = [], size = 0;
  for (const l of lines) {
    const starts = /^\W*(?:section|part|phần|bài|câu|question|[ivx]{1,4}[.)]|\d{1,3}\s*[.):])/i.test(l);
    if (cur.length && ((size + l.length > STRUCT_CHARS * 0.75 && starts) || size + l.length > STRUCT_CHARS)) {
      out.push(cur.join("\n"));
      cur = [];
      size = 0;
    }
    cur.push(l);
    size += l.length + 1;
  }
  if (cur.length) out.push(cur.join("\n"));
  return out;
}
export const structJobs = (docs: readonly OriginalDoc[]): Job[] => splitSource(sourceLines(docs)).map((t, i) => ({ kind: "STRUCT", target: `c${i}`, ids: [`c${i}`], hash: contentHash(["STRUCT", t]) }));

// ---------- Ước tính chi phí ----------

export type Price = { input: number; output: number };
/** Ước lượng dư: chữ Việt có dấu tốn nhiều token hơn chữ Anh. */
export const roughTokens = (chars: number) => Math.ceil(chars / 2.5);
const OUT: Record<Exclude<Kind, "NEW" | "STRUCT">, number> = { SOLVE: 350, EXPLAIN: 950, OPEN: 1800 };
export function guessOutput(kind: Kind, n: number, inputChars: number): number {
  if (kind === "STRUCT") return Math.round(roughTokens(inputChars) * 1.3);
  if (kind === "NEW") return 1200 + n * 600 + Math.round(roughTokens(inputChars) * 0.5);
  return 200 + n * OUT[kind];
}
export const usd = (price: Price, input: number, output: number) => (input * price.input + output * price.output) / 1_000_000;

/** 0,06 đô; số rất nhỏ ghi "dưới 0,01 đô". */
export const fmtUsd = (n: number) => (n > 0 && n < 0.01 ? "dưới 0,01 đô" : `${n.toFixed(2).replace(".", ",")} đô`);
export const countOf = (c: ExamContent, jobs: readonly Job[]) => {
  const known = new Set(allQuestions(c).map((q) => q.id));
  return new Set(jobs.flatMap((j) => j.ids).filter((id) => known.has(id))).size;
};
export type { AiOptions };
