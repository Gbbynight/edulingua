import { BLANK, MARK, Rich, tidy } from "./blocks";
import type { RawExam, RawGroup, RawQuestion } from "./parse-exam";
import { choiceOf, isBlankOnly } from "./parse-answers";

/**
 * File đáp án kiểu "bản chép của đề": phương án đúng được tô màu / in đậm / gạch chân,
 * câu điền từ đã được điền sẵn. So với đề gốc để rút ra đáp án.
 */
export type CopyAnswer = { correct?: number[]; accepted?: string[]; explanation?: string; /** "Đáp án: B" ghi dưới câu trong bản chép */ value?: string };

const LABEL_MARKS = ["highlight", "color", "underline", "bold"] as const;
type MarkName = (typeof LABEL_MARKS)[number];

/** Phương án được đánh dấu theo kiểu `mark`. Gạch chân chỉ tính ở chữ cái A/B/C (đề ngữ âm gạch chân trong từ). */
function marked(q: RawQuestion, mark: MarkName): number[] {
  return q.options.flatMap((o, i) => {
    if (mark === "underline") return o.label.text && o.label.share(MARK.underline) >= 0.5 ? [i] : [];
    const whole = o.text.share(MARK[mark]) >= 0.6;
    return whole || (mark !== "bold" && o.label.text && o.label.share(MARK[mark]) >= 0.6) ? [i] : [];
  });
}

/** Cách đánh dấu đáp án dùng trong cả đề (nếu có). Chỉ tin khi phần lớn câu có đúng một phương án nổi bật. */
export function inlineMarks(exam: RawExam): Map<string, number[]> {
  const qs = exam.groups.flatMap((g) => g.questions).filter((q) => q.options.length >= 2);
  const out = new Map<string, number[]>();
  const starred = qs.filter((q) => q.options.some((o) => o.starred));
  for (const q of starred) out.set(q.id, q.options.flatMap((o, i) => (o.starred ? [i] : [])));
  if (starred.length) return out;
  for (const mark of LABEL_MARKS) {
    const hit = qs.map((q) => ({ q, m: marked(q, mark) })).filter((x) => x.m.length > 0 && x.m.length < x.q.options.length && (x.m.length === 1 || x.q.type === "MULTI"));
    // Tô nền gần như chỉ dùng để đánh dấu đáp án; đậm, màu, gạch chân có thể chỉ là trang trí
    const need = mark === "highlight" ? Math.min(3, qs.length) : Math.max(3, Math.ceil(qs.length * 0.5));
    if (hit.length >= need) {
      for (const { q, m } of hit) out.set(q.id, m);
      return out;
    }
  }
  return out;
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const loose = (s: string) => escape(s.replace(/[‘’ʼ`]/g, "'").replace(/[“”]/g, '"')).replace(/\s+/g, "\\s*");
const clean = (s: string) => tidy(s.replace(/[‘’ʼ`]/g, "'").replace(/[“”]/g, '"'));
const unbullet = (s: string) => s.replace(/^[•→➢*+\-–]\s*/, "");

/** Bỏ khoảng trắng, đổi chữ thường, nhớ vị trí gốc của từng ký tự. */
function pack(s: string) {
  let text = "";
  const at: number[] = [];
  for (let i = 0; i < s.length; i++) {
    const ch = s[i].toLowerCase();
    if (/\s/.test(ch) || ch.length !== 1) continue;
    text += ch;
    at.push(i);
  }
  return { text, at };
}

/** Chữ được điền vào chỗ trống: khớp câu trong đề với câu đã điền. */
export function filledIn(examLine: string, copyLine: string): string | null {
  const e = clean(unbullet(examLine)), c = clean(unbullet(copyLine));
  if (!e.includes(BLANK)) return null;
  const parts = e.split(BLANK).map((p, i, all) => pack(i === all.length - 1 ? p.replace(/[.?!\s]+$/, "") : p).text);
  const end = c.replace(/[.?!\s]+$/, "");
  const { text, at } = pack(end);
  // Dò lần lượt từng phần bằng indexOf: thời gian luôn tuyến tính, file cố ý làm khó cũng không treo máy chủ
  if (!text.startsWith(parts[0])) return null;
  let pos = parts[0].length;
  const holes: string[] = [];
  for (let i = 1; i < parts.length; i++) {
    const last = i === parts.length - 1;
    const next = !parts[i] ? (last ? text.length : pos + 1) : last ? (text.endsWith(parts[i]) ? text.length - parts[i].length : -1) : text.indexOf(parts[i], pos + 1);
    if (next <= pos || next > text.length) return null;
    holes.push(end.slice(at[pos], at[next - 1] + 1));
    pos = next + parts[i].length;
  }
  const got = holes.map((x) => x.trim()).filter((x) => x && !x.includes(BLANK));
  return got.length ? got.join(" … ") : null;
}

const highlighted = (lines: readonly Rich[]) => lines.flatMap((l) => l.segments(MARK.highlight).map((s) => s.text.replace(/^[\s(]+|[\s)]+$/g, ""))).filter(Boolean);

/** Câu điền / viết lại: đáp án = phần tô màu, hoặc phần thêm vào so với đề. */
function textAnswer(exam: RawQuestion, copy: RawQuestion): CopyAnswer | null {
  const hl = highlighted(copy.lines);
  if (hl.length) return { accepted: [hl.join(" … ")] };
  const eLines = exam.lines.map((l) => clean(l.plain()));
  const cLines = copy.lines.map((l) => clean(l.plain()));
  const accepted: string[] = [];
  const notes: string[] = [];
  let sentence = false;
  cLines.forEach((c, i) => {
    if (eLines.includes(c)) return;
    for (const e of eLines) {
      const f = filledIn(e, c);
      if (!f) continue;
      const wholeLine = /^[•→➢*+\-–]/.test(c) || i > 0;
      accepted.push(...(wholeLine ? [unbullet(c), f] : [f]));
      sentence ||= wholeLine;
      return;
    }
    const start = eLines.find((e) => unbullet(e).length >= 2 && clean(unbullet(c)).toLowerCase().startsWith(unbullet(e).replaceAll(BLANK, "").trim().toLowerCase()) && clean(unbullet(c)).length > unbullet(e).replaceAll(BLANK, "").trim().length);
    if (start) {
      const whole = unbullet(c);
      accepted.push(whole, whole.slice(unbullet(start).replaceAll(BLANK, "").trim().length).trim());
      sentence = true;
    } else if (i > 0 && (/^[•→➢*+]/.test(c) || (!accepted.length && !sentence))) {
      accepted.push(unbullet(c));
      sentence = true;
    } else if (i > 0) notes.push(c);
  });
  return accepted.length ? { accepted: [...new Set(accepted.filter(Boolean))], explanation: notes.join("\n") } : null;
}

const bodyText = (g: RawGroup) => g.body.map((b) => (b.kind === "text" ? b.rich : b.kind === "table" ? Rich.join(b.rows.flat(), "\n") : Rich.of("")));

/** Chỗ trống (n) trong đoạn văn: lấy chữ đứng ngay sau "(n)" trong bản đã điền. */
function passageAnswer(examG: RawGroup, copyG: RawGroup, n: number): string | null {
  const c = Rich.join(bodyText(copyG), "\n");
  const at = new RegExp(`\\(\\s*${n}\\s*\\)|(?<!\\d)${n}\\s*[.)]`).exec(c.text);
  if (!at) return null;
  const from = at.index + at[0].length;
  const seg = c.segments(MARK.highlight).find((s) => s.from >= at.index - 1 && s.from <= from + 3);
  if (seg) return seg.text.replace(/^\(\d+\)\s*/, "").replace(/[.,;:\s]+$/, "");
  const e = bodyText(examG).map((r) => r.text).join("\n");
  const m = new RegExp(`(?:\\(\\s*${n}\\s*\\)|(?<!\\d)${n}\\s*[.)]?)([^\\n_]{0,25})${BLANK}[ \\t.]*([^\\n]{0,40})`).exec(e);
  if (!m) return null;
  const tail = clean(c.text.slice(from, from + 160).split("\n")[0]).replace(new RegExp(`^\\s*${loose(m[1].trim())}\\s*`, "i"), "");
  const ctx = clean(m[2].replace(/\(\d+\).*$/, "")).split(" ").slice(0, 4).join(" ");
  if (!ctx) return tail && tail.length <= 60 ? tail.replace(/[.\s]+$/, "") : null;
  const k = tail.toLowerCase().indexOf(ctx.toLowerCase());
  const got = k > 0 ? tail.slice(0, k).trim().replace(/[.,;:\s]+$/, "") : "";
  return got && got.length <= 60 && !isBlankOnly(got) ? got : null;
}

/** Ghép từng câu của bản chép với đề theo số câu, trong cùng phần. Trả về null nếu không phải bản chép. */
export function answersFromCopy(exam: RawExam, copy: RawExam): Map<string, CopyAnswer> | null {
  const eq = exam.groups.flatMap((g) => g.questions.map((q) => ({ g, q })));
  const cq = copy.groups.flatMap((g) => g.questions.map((q) => ({ g, q })));
  const eChoice = eq.filter((x) => x.q.options.length >= 2).length;
  const cChoice = cq.filter((x) => x.q.options.length >= 2).length;
  // Bản chép có các phương án giống đề; đề toàn câu điền thì so số câu có lời dài
  const same = eChoice >= 3 ? cChoice >= eChoice * 0.5 : cq.length >= eq.length * 0.5 && cq.filter((x) => eq.some((y) => y.q.number === x.q.number && overlap(y.q, x.q))).length >= Math.max(2, eq.length * 0.4);
  if (!same) return null;
  const marks = inlineMarks(copy);
  const out = new Map<string, CopyAnswer>();
  const used = new Set<RawQuestion>();
  const unique = new Set(eq.map((x) => x.q.number)).size === eq.length;
  const groupAt = (g: RawGroup) => exam.groups.indexOf(g);
  for (const { g, q } of eq) {
    const cands = cq.filter((x) => x.q.number === q.number && !used.has(x.q));
    const hit = unique && cands.length === 1 ? cands[0] : cands.find((x) => overlap(q, x.q)) ?? (exam.groups.length === copy.groups.length ? cands.find((x) => copy.groups.indexOf(x.g) === groupAt(g)) : undefined);
    if (hit) used.add(hit.q);
    if (hit?.q.inlineAnswer) {
      out.set(q.id, { value: hit.q.inlineAnswer, explanation: hit.q.explanation });
      continue;
    }
    if (q.options.length >= 2) {
      const m = hit && marks.get(hit.q.id);
      if (m && hit.q.options.length === q.options.length) out.set(q.id, { correct: m, explanation: hit.q.explanation });
      else if (hit) {
        // Đúng/Sai: chữ T hoặc F ghi cuối câu
        const said = highlighted(hit.q.lines)[0] ?? /(?:\s|_)\(?(T|F|NG|True|False|Not given)\)?\s*$/i.exec(hit.q.lines.at(-1)?.text ?? "")?.[1];
        const c = said ? choiceOf(said, q.options.map((o) => o.text.plain())) : null;
        if (c) out.set(q.id, { correct: c.correct });
      }
      continue;
    }
    if (q.inPassage) {
      const cg = copy.groups.find((x) => x.questions.some((y) => y === hit?.q)) ?? copy.groups.find((x) => bodyText(x).some((r) => r.text.includes(`(${q.number})`)));
      const a = cg && passageAnswer(g, cg, q.number);
      if (a) out.set(q.id, { accepted: [a] });
      continue;
    }
    const a = hit && textAnswer(q, hit.q);
    if (a) out.set(q.id, a);
  }
  // Bài sửa lỗi: đáp án liệt kê không đánh số ở cuối bài ("surprising - surprised") – đúng bằng số câu thì chia theo thứ tự
  for (const g of exam.groups) {
    const last = g.questions[g.questions.length - 1];
    if (!last || g.questions.length < 2 || g.questions.slice(0, -1).some((q) => out.has(q.id) || q.options.length)) continue;
    const c = cq.find((x) => x.q.number === last.number && overlap(last, x.q));
    const extra = c?.q.lines.slice(last.lines.length).map((l) => clean(l.plain())) ?? [];
    if (extra.length === g.questions.length && extra.every((x) => /\s[-–→]+>?\s/.test(x))) g.questions.forEach((q, i) => out.set(q.id, { accepted: [extra[i]] }));
  }
  return out.size ? out : null;
}

function overlap(a: RawQuestion, b: RawQuestion): boolean {
  const words = (q: RawQuestion) => new Set(`${q.lines[0]?.text ?? ""} ${q.options.map((o) => o.text.text).join(" ")}`.toLowerCase().match(/[\p{L}\p{N}]{2,}/gu) ?? []);
  const A = words(a), B = words(b);
  if (!A.size || !B.size) return A.size === B.size;
  let n = 0;
  for (const w of A) if (B.has(w)) n++;
  return n / A.size >= 0.6;
}
