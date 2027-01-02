import { BLANK, fold, MARK, Rich, tidy, type Block, type Para } from "./blocks";

/**
 * Đọc đáp án: danh sách "1. B  2. C", bảng ngang, bảng dọc, "1-10: ABCD…", đáp án từ/câu kèm giải thích.
 * Mỗi đáp án luôn đi kèm SỐ CÂU ghi trong file, không bao giờ ghép theo thứ tự xuất hiện,
 * nên thiếu đáp án câu 34 thì các câu 35 trở đi vẫn đúng.
 */
export type AnswerEntry = { number: number; value: string; explanation: string; heading: string; headingIndex: number };

export const EXPLAIN_RE = /^(?:=>|⇒|→)?\s*(?:giải\s*thích|lời\s*giải|hướng\s*dẫn\s*giải|explanations?|dịch\s*(?:nghĩa|câu)?|tạm\s*dịch|lưu\s*ý|note)\b\s*[:：.\-–]?\s*/i;
const HEADING_RE = /^\s*(?:(?:SECTION|PHẦN|PART|BÀI|EXERCISE|TASK)\s*\.?\s*(?:[IVXLC]+|\d+|[A-H])\b|[IVX]+\s*[.:)\-–/]\s*\D)/i;

export function parseAnswers(blocks: readonly Block[]): AnswerEntry[] {
  const out: AnswerEntry[] = [];
  let heading = "";
  let headingIndex = 0;
  let explaining = false;
  const add = (number: number, value: string) => {
    const [v, ...rest] = splitExplanation(value.replace(/^(?:đáp\s*án(?:\s*đúng)?|đ\/a|answer|key)\s*(?:là)?\s*[:：.\-–]?\s*(?=\S)/i, ""));
    out.push({ number, value: v, explanation: rest.join(" "), heading, headingIndex });
    explaining = false;
  };
  const line = (raw: string) => {
    const t = tidy(raw);
    if (!t) return;
    if (HEADING_RE.test(t) && !/^[IVX]+\s*[-–]\s*[A-H]\b/.test(t)) {
      heading = t;
      headingIndex++;
      explaining = false;
      // "Part 1: 1. B 2. C" – tiêu đề và đáp án chung một dòng
      const after = /^[^\d]*(?:\d+\s*[.:)\-–]?\s*)?(?:\([^)]*\)\s*)?[.:]?\s*(?=(?:câu\s*)?\d{1,3}\s*[.:)\-–]?\s*[A-H]\b)/i.exec(t);
      if (after && after[0].length < t.length && after[0].length > 3) for (const e of inlineEntries(t.slice(after[0].length))) add(e.number, e.value);
      return;
    }
    const range = rangeEntries(t);
    if (range) return range.forEach((e) => add(e.number, e.value));
    const found = inlineEntries(t);
    if (found.length) return found.forEach((e) => add(e.number, e.value));
    const last = out[out.length - 1];
    if (!last || last.headingIndex !== headingIndex) return;
    if (EXPLAIN_RE.test(t)) {
      explaining = true;
      last.explanation = tidy(`${last.explanation}\n${t.replace(EXPLAIN_RE, "")}`);
    } else if (!last.value) last.value = t.replace(/^[•\-–→*+]\s*/, "");
    else if (!explaining && /^[•→*+]/.test(t)) last.value += `\n${t.replace(/^[•→*+]\s*/, "")}`;
    else last.explanation = tidy(`${last.explanation}\n${t}`);
  };
  for (const b of blocks) {
    if (b.k === "p") for (const r of Rich.fromRuns(b.runs).text.split("\n")) line(r);
    else {
      const rows = b.rows.map((r) => r.map((c) => tidy(c.map(paraText).join("\n"))));
      const tab = tableEntries(rows);
      if (tab) tab.forEach((e) => (e.extra ? (add(e.number, e.value), (out[out.length - 1].explanation = tidy(`${out[out.length - 1].explanation}\n${e.extra}`))) : add(e.number, e.value)));
      else rows.forEach((r) => r.forEach((c) => c.split("\n").forEach(line)));
    }
  }
  return out;
}

const paraText = (p: Para) => Rich.fromRuns(p.runs).text;

function splitExplanation(v: string): string[] {
  const t = tidy(v);
  const m = /(?:^|[\s.;])(?:=>\s*)?(?:giải\s*thích|lời\s*giải|explanation|tạm\s*dịch)\s*[:：]\s*/i.exec(t);
  if (m) return [t.slice(0, m.index).replace(/[.;\s]+$/, ""), t.slice(m.index + m[0].length)];
  return [t];
}

/** "16-20: ABCDA" hoặc "Câu 1 – 5: A B C D A". */
function rangeEntries(t: string) {
  const m = /^(?:câu|questions?|q)?\s*(\d{1,3})\s*(?:[-–]|đến|to)\s*(\d{1,3})\s*[:.)]?\s*([A-H](?:[\s,.;-]*[A-H])*)\s*\.?$/i.exec(t);
  if (!m) return null;
  const from = Number(m[1]), to = Number(m[2]);
  const letters = m[3].toUpperCase().replace(/[^A-H]/g, "");
  return to > from && letters.length === to - from + 1 ? [...letters].map((value, i) => ({ number: from + i, value })) : null;
}

const MARKER = /(?:^|(?<=[\s;,|]))(?:(?:câu|question|q)\s*)?\(?(\d{1,3})\)?\s*(?:[.:)/\-–]+(?!\d)\s*|\s*(?=[A-H](?:$|[\s.,;|)])))/gi;

/** Các đáp án trên một dòng. Số kế tiếp phải tăng dần để không nhầm số nằm trong câu trả lời. */
export function inlineEntries(t: string): { number: number; value: string }[] {
  const marks: { n: number; from: number; to: number }[] = [];
  for (const m of t.matchAll(MARKER)) {
    const n = Number(m[1]);
    if (!n) continue;
    const prev = marks[marks.length - 1];
    if (!prev) {
      if (m.index > 0 && t.slice(0, m.index).trim()) return [];
    } else {
      const between = t.slice(prev.to, m.index).trim();
      const letters = /^[A-H]\b/.test(between) && between.length <= 3;
      if (!(n === prev.n + 1 || (letters && n > prev.n && n - prev.n <= 10))) continue;
      // "1. go to (2) places": phần giữa phải có nội dung và số phải đứng như một mục mới
      if (!between) continue;
    }
    marks.push({ n, from: m.index, to: m.index + m[0].length });
  }
  return marks.map((m, i) => ({ number: m.n, value: t.slice(m.to, marks[i + 1]?.from ?? t.length).replace(/[;,|\s]+$/, "").trim() }));
}

const numeric = (c: string) => /^(?:câu|question|q)?\s*\(?\d{1,3}\)?[.:)]?$/i.test(c);
const num = (c: string) => Number(/\d{1,3}/.exec(c)![0]);

/** Bảng ngang (hàng số câu trên hàng đáp án) hoặc bảng dọc (cột câu, cột đáp án, lặp nhiều cặp). */
export function tableEntries(rows: string[][]): { number: number; value: string; extra?: string }[] | null {
  const out: { number: number; value: string; extra?: string }[] = [];
  const isNumRow = (r: string[]) => r.filter(numeric).length >= 2 && r.filter((c) => c && !numeric(c)).length <= 1;
  if (rows.some((r, i) => isNumRow(r) && rows[i + 1] && !isNumRow(rows[i + 1]))) {
    for (let i = 0; i < rows.length - 1; i++) {
      if (!isNumRow(rows[i]) || isNumRow(rows[i + 1])) continue;
      rows[i].forEach((c, j) => {
        const v = rows[i + 1][j];
        if (numeric(c) && v) out.push({ number: num(c), value: v });
      });
      i++;
    }
    return out.length ? out : null;
  }
  const width = Math.max(...rows.map((r) => r.length));
  const numCols: number[] = [];
  for (let c = 0; c < width; c++) {
    const col = rows.map((r) => r[c] ?? "").filter(Boolean);
    if (col.filter(numeric).length >= Math.max(1, (col.length - 1) * 0.6) && col.some(numeric) && col.length >= 2) numCols.push(c);
  }
  // cột điểm ("0,2") không phải cột số câu vì có dấu phẩy; cột số câu phải có cột chữ ngay sau
  const pairs = numCols.filter((c) => rows.some((r) => numeric(r[c] ?? "") && r[c + 1] && !numeric(r[c + 1])));
  if (!pairs.length) return null;
  const header = rows[0].map((h) => fold(h));
  for (const c of pairs)
    for (const r of rows) {
      if (!numeric(r[c] ?? "")) continue;
      const end = pairs.find((p) => p > c) ?? r.length;
      // cột ghi điểm (toàn số lẻ) bị bỏ; cột "giải thích" đưa vào lời giải
      const rest = r.slice(c + 2, end).filter((v, k) => v && !/^[\d.,]+\s*(?:đ|điểm|pts?)?$/i.test(v) && !/diem|point|mark/.test(header[c + 2 + k] ?? ""));
      if (r[c + 1]) out.push({ number: num(r[c]), value: r[c + 1], ...(rest.length ? { extra: rest.join("\n") } : {}) });
    }
  return out.length ? out.sort((a, b) => pairs.length > 1 ? a.number - b.number : 0) : null;
}

/** "B", "B. goes", "A, C" → vị trí phương án; null nếu không phải chữ cái phương án. */
export function choiceOf(value: string, options: readonly string[]): { correct: number[]; rest: string } | null {
  const v = tidy(value);
  const many = /^\(?([A-L])\)?(?:\s*(?:,|;|&|and|và|\+|\/)\s*\(?([A-L])\)?)+(?=$|[\s.(])/.exec(v);
  if (many) {
    const letters = many[0].replace(/and|và/g, "").match(/[A-L]/g) ?? [];
    return { correct: [...new Set(letters.map((l) => l.charCodeAt(0) - 65))].sort((a, b) => a - b), rest: v.slice(many[0].length) };
  }
  const tf: Record<string, string> = { t: "true", f: "false", ng: "notgiven", đ: "true", đúng: "true", s: "false", sai: "false", y: "yes", n: "no" };
  const word = tf[v.toLowerCase().replace(/[.\s]+$/, "")];
  const said = word ? options.findIndex((o) => key(o) === word) : -1;
  if (said >= 0) return { correct: [said], rest: "" };
  const one = /^\(?([A-La-l])\)?(?:\s*[.:)\-–/]\s*|\s+|$)/.exec(v);
  if (one && (one[1] === one[1].toUpperCase() || v.length === 1)) {
    const correct = [one[1].toUpperCase().charCodeAt(0) - 65];
    const rest = v.slice(one[0].length);
    const same = key(rest) === key(options[correct[0]] ?? "");
    // "A few" là chữ của phương án chứ không phải phương án A
    const whole = options.findIndex((o) => key(o) === key(v));
    if (whole >= 0 && !same && rest) return { correct: [whole], rest: "" };
    return { correct, rest: same ? "" : rest };
  }
  const k = options.findIndex((o) => key(o) === key(v));
  return k >= 0 ? { correct: [k], rest: "" } : null;
}
export const key = (s: string) => s.replace(/\*\*/g, "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

/** Tách các cách trả lời tương đương: "since / from", "a | b", "(that)" có hoặc không. */
export function acceptedFrom(value: string): string[] {
  const out: string[] = [];
  for (const part of value.split(/\n|\s*\|\s*|\s*\/\/\s*|\s+\/\s*|\s*\/\s+|\s+(?:OR|hoặc)\s+/)) {
    const t = tidy(part).replace(/^[•→*+]\s*/, "").replace(/\s*\(\s*\d+(?:[.,]\d+)?\s*(?:đ|điểm|pts?|points?)\s*\)\s*$/i, "");
    if (!t) continue;
    // "is/was" một từ mỗi bên: hai đáp án
    const words = /^[\p{L}'’-]+(?:\/[\p{L}'’-]+)+$/u.test(t) ? t.split("/") : [t];
    for (const w of words) {
      const opt = /\(([^()]{1,40})\)/.exec(w);
      if (opt && w.match(/\(/g)!.length === 1 && w.replace(opt[0], "").trim()) out.push(tidy(w.replace(opt[0], opt[1])), tidy(w.replace(opt[0], " ")));
      else out.push(w);
    }
  }
  return [...new Set(out)].slice(0, 40);
}

/** Dòng này có phải tiêu đề phần đáp án nằm cuối đề không? */
export function isAnswerHeading(text: string): boolean {
  const t = fold(tidy(text)).replace(/^[^a-z]+/, "");
  return t.length <= 90 && !/your answer/.test(t) && /^(dap an|huong dan cham|answer\s*keys?|keys?\b|answers\b|suggested answers?|bang dap an|the key)/.test(t) && !/^key\s*words?/.test(t) && !/^keys? .{25,}/.test(t) && !/^dap an (dung|nao|la)\b/.test(t);
}
export const isBlankOnly = (s: string) => !s.replaceAll(BLANK, "").replace(/[\s._…]/g, "");
export const hasMark = (r: Rich, mark: keyof typeof MARK) => r.share(MARK[mark]) >= 0.6;
