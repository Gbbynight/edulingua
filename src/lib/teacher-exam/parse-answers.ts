import { BLANK, fold, MARK, Rich, tidy, type Block, type Para } from "./blocks";

/**
 * Đọc đáp án: danh sách "1. B  2. C", bảng ngang, bảng dọc, "1-10: ABCD…", đáp án từ/câu kèm giải thích.
 * Mỗi đáp án luôn đi kèm SỐ CÂU ghi trong file, không bao giờ ghép theo thứ tự xuất hiện,
 * nên thiếu đáp án câu 34 thì các câu 35 trở đi vẫn đúng.
 */
export type AnswerEntry = { number: number; value: string; explanation: string; heading: string; headingIndex: number; /** các tiêu đề đang bao bên ngoài, ví dụ ["SECTION II", "Part 1"] */ path: string[]; /** đọc từ dòng "Đáp án: …" */ direct?: boolean };

export const EXPLAIN_RE = /^(?:=>|⇒|→)?\s*(?:giải\s*thích|lời\s*giải|hướng\s*dẫn\s*giải|explanations?|dịch\s*(?:nghĩa|câu)?|tạm\s*dịch|lưu\s*ý|note)\b\s*[:：.\-–]?\s*/i;
const HEADING_RE = /^\s*(?:(?:SECTION|PHẦN|PART|BÀI|EXERCISE|TASK)\s*\.?\s*(?:[IVXLC]+|\d+|[A-H])\b|[IVX]+\s*[.:)\-–/]\s*\D)/i;

/**
 * "Đáp án: B", "Key: B", "=> Chọn đáp án B" ghi ngay dưới câu. Trả về phần đáp án, null nếu không phải.
 * Không có dấu hai chấm thì chỉ nhận khi theo sau là một chữ cái in hoa ("Answer B").
 */
export function inlineAnswer(text: string): string | null {
  const t = tidy(text);
  if (isAnswerHeading(t) || t.includes(BLANK)) return null;
  const m =
    /^(?:=>|⇒|→)?\s*(?:đáp\s*án(?:\s*đúng)?|đ\/?a|(?:correct\s+)?answer|key)\s*(?:là|is)?\s*[:：.\-–]\s*(.+)$/i.exec(t) ??
    /^(?:=>|⇒|→)?\s*(?:[Đđ]áp\s*án(?:\s*đúng)?|[Đđ]\/?[Aa]|(?:[Cc]orrect\s+)?[Aa]nswer|[Kk]ey)\s+(?:(?:là|is)\s+)?([A-H](?![\p{L}\d]).*)$/u.exec(t) ??
    /^(?:=>|⇒|→)?\s*(?:[Vv]ậy\s+)?(?:[Tt]a\s+)?[Cc]họn\s*(?:(?:đáp|phương)\s*án)?\s*[:：]?\s*([A-H](?![\p{L}\d]).*)$/u.exec(t);
  const v = m && !isBlankOnly(m[1]) ? m[1].trim() : "";
  // "Chọn A, B, C hoặc D để điền…", "Chọn B để…" là lời dẫn của bài sau
  if (!v || /^[A-H]\s*,\s*[A-H]\s*,/.test(v) || /^[A-H]\s*(?:,\s*[A-H]\s*)?(?:,|hoặc|or)\s*[A-H].*\p{L}{3}/u.test(v) || (/chọn/i.test(t.slice(0, t.length - v.length)) && /^[A-H]\s+(?!vì|do|because)\p{L}/iu.test(v))) return null;
  return v;
}

// ---------- File đáp án của nhiều mã đề ----------

/** Mã của đề: "MÃ ĐỀ 102" → "102", "ĐỀ SỐ 2" → "2". */
export function examCode(text: string): string | null {
  const t = fold(text);
  const m = /\bma\s*de(?:\s*(?:thi|so))*\s*[:.\-–]?\s*(\d{1,4})\b/.exec(t) ?? /\b(?:de|test)(?:\s*(?:thi|thu|on|luyen|kiem tra|so|no\.?))*\s*[:.]?\s*(\d{1,4})\b(?!\s*(?:cau|phut|tiet|trang|diem|[./-]\s*\d))/.exec(t);
  return m ? String(Number(m[1])) : null;
}
/** Cả dòng chỉ là tên đề: "ĐỀ 2", "MÃ ĐỀ 102", "ĐÁP ÁN ĐỀ SỐ 3". */
export const CODE_LINE = /^[^\p{L}\d]*(?:(?:english|practice)\s+)?(?:(?:đáp\s*án|answer\s*keys?|keys?|hướng\s*dẫn\s*chấm)\s*(?:của|for|to)?\s*[:\-–]?\s*)?(?:mã\s*đề|đề|test)(?:\s*(?:thi|thử|ôn|luyện|kiểm\s*tra|số|no\.?))*\s*[:.\-–]?\s*\d{1,4}\s*[.:)]?\s*(?:\([^)]*\)\s*)?$/iu;

/** "MÃ ĐỀ 102 – MÔN TIẾNG ANH", "Đề 2: 1D 2B 3A": tên đề kèm chữ hoặc kèm luôn đáp án phía sau. */
const CODE_START = /^[^\p{L}\d]*(?:(?:đáp\s*án|answer\s*keys?|keys?)\s*)?(?:(mã\s*đề)|đề|test)(?:\s*(?:thi|số|no\.?))*\s*[:.\-–]?\s*\d{1,4}\s*[:.\-–)]\s*(?=\S)/iu;
function codeHead(t: string): { rest: string } | null {
  if (CODE_LINE.test(t)) return { rest: "" };
  const m = t.length <= 2000 ? CODE_START.exec(t) : null;
  if (!m) return null;
  const rest = t.slice(m[0].length);
  if (inlineEntries(rest).length || rangeEntries(rest, [])) return { rest };
  return m[1] && t.length <= 120 ? { rest: "" } : null;
}

/** File đáp án ghi lần lượt nhiều đề: chỉ giữ phần của đề đang đăng. Không biết đề nào thì không lấy phần nào. */
export function pickCode(blocks: readonly Block[], code: string | null, notes: string[] = []): { blocks: Block[]; codes: string[] } {
  const heads = blocks.flatMap((b, i) => {
    const t = b.k === "p" ? tidy(paraText(b)) : "";
    const head = t ? codeHead(t) : null;
    const id = head && examCode(head.rest ? t.slice(0, t.length - head.rest.length) : t);
    return id ? [{ i, code: id, rest: head.rest }] : [];
  });
  const codes = [...new Set(heads.map((h) => h.code))];
  if (codes.length < 2) {
    if (code && codes.length === 1 && codes[0] !== code) notes.push(`Phần đáp án ghi là của đề ${codes[0]}, còn đề đang đăng là đề ${code}. Hãy kiểm tra lại có chọn đúng file đáp án không.`);
    return { blocks: [...blocks], codes };
  }
  if (!code || !codes.includes(code)) {
    notes.push(`Phần đáp án có ${codes.length} đề (${codes.slice(0, 12).join(", ")}) nhưng ${code ? `không có đề ${code}` : "đề đang đăng không ghi là đề số mấy"}. Hệ thống để trống đáp án, không đoán. Hãy chỉ giữ lại đáp án của đúng đề này trong file rồi đọc lại.`);
    return { blocks: [], codes };
  }
  return { blocks: heads.flatMap((h, k) => (h.code === code ? [...(h.rest ? [{ k: "p" as const, runs: [{ t: h.rest }] }] : []), ...blocks.slice(h.i + 1, heads[k + 1]?.i ?? blocks.length)] : [])), codes };
}

export type Label = { word: string; n: string };
const ROMAN: Record<string, string> = { i: "1", ii: "2", iii: "3", iv: "4", v: "5", vi: "6", vii: "7", viii: "8", ix: "9", x: "10" };
export const numberOf = (x: string) => ROMAN[x] ?? (/^[a-h]$/.test(x) ? String(x.charCodeAt(0) - 96) : x);
/** "SECTION II: READING" → { section, 2 }; "III. Writing" → { roman, 3 }. */
export function labelOf(h: string): Label | null {
  const m = /^\W*(?:(section|phan|part|bai(?:\s*tap)?|exercise|ex|task)\s*\.?\s*([ivx]+|\d+|[a-h])\b|([ivx]+)\s*(?:[.:)/–-]|$))/.exec(fold(h));
  return m ? { word: m[1] ? m[1].replace(/\s*tap$/, "") : "roman", n: numberOf(m[2] ?? m[3]) } : null;
}
const RANK: Record<string, number> = { section: 0, phan: 0, part: 1, roman: 1 };
/** Tiêu đề mới đặt vào đúng tầng: "SECTION II" thay "SECTION I" và bỏ "Part 1" của mục cũ. */
function nest(path: readonly string[], h: string): string[] {
  const word = labelOf(h)?.word ?? "";
  const same = path.findIndex((p) => labelOf(p)?.word === word);
  const rank = RANK[word] ?? 2;
  return [...(same >= 0 ? path.slice(0, same) : path.filter((p) => (RANK[labelOf(p)?.word ?? ""] ?? 2) <= rank)), h];
}

export function parseAnswers(blocks: readonly Block[], code: string | null = null, notes: string[] = []): AnswerEntry[] {
  const out: AnswerEntry[] = [];
  let heading = "";
  let headingIndex = 0;
  let path: string[] = [];
  let explaining = false;
  const add = (number: number, value: string) => {
    const [v, ...rest] = splitExplanation(inlineAnswer(value) ?? value.replace(/^(?:đáp\s*án(?:\s*đúng)?|đ\/a|answer|key)\s*(?:là)?\s*[:：.\-–]?\s*(?=\S)/i, ""));
    out.push({ number, value: v, explanation: rest.join(" "), heading, headingIndex, path });
    explaining = false;
  };
  const line = (raw: string) => {
    const t = tidy(raw);
    if (!t) return;
    if (HEADING_RE.test(t) && !/^[IVX]+\s*[-–]\s*[A-H]\b/.test(t)) {
      heading = t;
      headingIndex++;
      path = nest(path, t);
      explaining = false;
      // "Part 1: 1. B 2. C" – tiêu đề và đáp án chung một dòng
      const after = /^[^\d]*(?:\d+\s*[.:)\-–]?\s*)?(?:\([^)]*\)\s*)?[.:]?\s*(?=(?:câu\s*)?\d{1,3}\s*[.:)\-–]?\s*[A-H]\b)/i.exec(t);
      if (after && after[0].length < t.length && after[0].length > 3) for (const e of inlineEntries(t.slice(after[0].length))) add(e.number, e.value);
      return;
    }
    const direct = inlineAnswer(t);
    if (direct && out.length && out[out.length - 1].headingIndex === headingIndex) {
      // File giải chi tiết chép lại câu hỏi rồi mới ghi "Đáp án: B": chữ đọc được trước đó là câu hỏi
      const e = out[out.length - 1];
      const [v, ...rest] = splitExplanation(direct);
      if (e.direct || /^[A-H]\.?$/.test(e.value)) {
        if (v !== e.value.replace(/\.$/, "")) out.push({ ...e, value: v, explanation: rest.join(" ") });
      } else Object.assign(e, { value: v, explanation: rest.join(" "), direct: true });
      explaining = false;
      return;
    }
    const range = rangeEntries(t.replace(/\s*\([^()]*\)$/, ""), notes);
    if (range) return range.forEach((e) => add(e.number, e.value));
    const found = inlineEntries(t);
    if (found.length) return found.forEach((e) => add(e.number, e.value));
    // "Câu 2 (TH)" không có dấu chấm: vẫn là một câu mới, đáp án ghi ở dòng dưới
    const open = /^(?:câu|question)\s*(\d{1,3})(?![\d\p{L}])\s*(.*)$/iu.exec(t);
    if (open) return add(Number(open[1]), open[2].replace(/^\([^)]*\)\s*/, ""));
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
      const tab = tableEntries(rows, code, notes);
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

/** "16-20: ABCDA", "Câu 1 – 5: A B C D A"; có thể có nhiều khoảng trên một dòng. */
function rangeEntries(t: string, notes: string[]) {
  const re = /(?:câu|questions?|q)?\s*(\d{1,3})\s*(?:[-–]|đến|to)\s*(\d{1,3})\s*[:.)]?\s*([A-H](?:[\s,.;-]{0,3}[A-H])*)(?![\p{L}])[\s.;,|]*/giuy;
  const out: { number: number; value: string }[] = [];
  const bad: string[] = [];
  while (re.lastIndex < t.length) {
    const m = re.exec(t);
    if (!m) return null;
    const from = Number(m[1]), to = Number(m[2]);
    const letters = m[3].toUpperCase().replace(/[^A-H]/g, "");
    if (to <= from) return null;
    if (letters.length === to - from + 1) out.push(...[...letters].map((value, i) => ({ number: from + i, value })));
    else if (letters.length < 2) return null;
    else bad.push(`câu ${from} đến ${to} có ${to - from + 1} câu nhưng ghi ${letters.length} đáp án`);
  }
  if (bad.length) notes.push(`Đáp án ${bad.join("; ")}. Hệ thống để trống các câu này, hãy kiểm tra lại.`);
  return out;
}

const MARKER = /(?:^|(?<=[\s;,|]))(?:(?:câu|question|q)\s*)?\(?(\d{1,3})\)?\s*(?:[.:)/\-–]+(?!\d)\s*|\s*(?=[A-H](?:$|[\s.,;|)])))/gi;

/** Các đáp án trên một dòng. Số kế tiếp phải tăng dần để không nhầm số nằm trong câu trả lời. */
export function inlineEntries(line: string): { number: number; value: string }[] {
  // "1a 2b 3c": cả dòng chỉ có số và một chữ cái thì chữ thường cũng là phương án
  const t = /^(?:\(?\d{1,3}\)?\s*[.:\-–]?\s*[a-h](?![\p{L}])[\s,;.]*){2,}$/u.test(line) ? line.toUpperCase() : line;
  const marks: { n: number; from: number; to: number }[] = [];
  for (const m of t.matchAll(MARKER)) {
    const n = Number(m[1]);
    if (!n) continue;
    const prev = marks[marks.length - 1];
    if (!prev) {
      if (m.index > 0 && t.slice(0, m.index).trim()) return [];
    } else {
      // "5. at 6 a.m.": số không có dấu chấm chỉ là câu mới khi đáp án trước là một chữ cái và sau nó là chữ in hoa
      const bare = /\d\)?\s*$/.test(m[0]) && !/[)]\s*$/.test(m[0]);
      if (bare && (!/^[A-H]$/.test(t.slice(prev.to, m.index).replace(/[\s;,|.]+$/, "").trim()) || !/[A-H]/.test(t[m.index + m[0].length] ?? ""))) continue;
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

const letterCell = (c: string) => /^[A-H]\.?$/.test(c);
/** Bảng đáp án của nhiều mã đề: mỗi hàng (hoặc mỗi cột) một mã. Chỉ lấy đúng mã của đề, không biết mã thì để trống và báo. */
function variantTable(rows: string[][], code: string | null, notes: string[]): { number: number; value: string }[] | null {
  const pick = (labels: string[], read: (k: number) => { number: number; value: string }[]) => {
    const ids = labels.map((l) => (/\d/.test(l) ? String(num(l.replace(/^\D+/, ""))) : ""));
    const k = code ? ids.indexOf(code) : -1;
    if (k >= 0 && ids.lastIndexOf(code!) === k) return read(k);
    notes.push(`Bảng đáp án có ${labels.length} mã đề (${labels.map((l) => l || "không ghi mã").slice(0, 12).join(", ")}) nhưng ${code ? `không thấy mã ${code}` : "đề đang đăng không ghi mã đề"}. Hệ thống để trống đáp án, không đoán. Hãy ghi “Mã đề …” ở đầu file đề, hoặc chỉ giữ đáp án của đúng mã đề rồi đọc lại.`);
    return [];
  };
  // Hai, ba khối "Câu | 101 | 102" đặt cạnh nhau: tách ra từng khối
  const h = rows.findIndex((r) => r.filter((c) => /^(?:cau|question|stt|no)\b\W*(?:hoi)?\W*$/.test(fold(c))).length >= 2);
  if (h >= 0) {
    const cuts = rows[h].flatMap((c, i) => (/^(?:cau|question|stt|no)\b/.test(fold(c)) ? [i] : []));
    const parts = cuts.map((c, i) => rows.slice(h).map((r) => r.slice(c, cuts[i + 1] ?? r.length)));
    if (cuts[0] !== 0 || parts.every((p) => p[0].length < 3)) return null;
    const read = parts.map((p) => variantTable(p, code, notes));
    return read.some(Boolean) ? read.flatMap((x, i) => x ?? tableEntries(parts[i]) ?? []) : null;
  }
  // Cột đầu là số câu, mỗi cột sau là một mã
  const first = rows.findIndex((r, i) => numeric(r[0] ?? "") && numeric(rows[i + 1]?.[0] ?? "") && num(rows[i + 1][0]) === num(r[0]) + 1);
  // Số câu là dãy nhỏ hơn: "101, 102" ở cột đầu là mã đề chứ không phải số câu
  const across = first > 0 ? rows[first - 1].slice(1).filter(numeric).map(num) : [];
  const named = first > 0 ? fold(rows[first - 1][0] ?? "") : "";
  const down = first === 0 || (first > 0 && (!across.length || (across[0] === num(rows[first][0]) ? /cau|question/.test(named) : across[0] > num(rows[first][0]))));
  if (down) {
    const body = rows.slice(first).filter((r) => numeric(r[0] ?? ""));
    const head = rows[first - 1] ?? [];
    const cols = Array.from({ length: Math.max(...body.map((r) => r.length)) }, (_, c) => c).slice(1);
    const letters = cols.filter((c) => body.filter((r) => letterCell(r[c] ?? "")).length >= body.length * 0.6);
    if (letters.length >= 2 && cols.every((c) => !letters.includes(c - 1) || letters.includes(c) || !body.every((r) => numeric(r[c] ?? ""))))
      return pick(letters.map((c) => head[c] ?? ""), (k) => body.flatMap((r) => (r[letters[k]] ? [{ number: num(r[0]), value: r[letters[k]] }] : [])));
  }
  // Hàng đầu là số câu, mỗi hàng sau là một mã
  const top = rows.findIndex((r) => r.filter(numeric).length >= 2 && r.filter((c) => c && !numeric(c)).length <= 1);
  if (top < 0) return null;
  const isLetters = (r: string[]) => r.slice(1).filter(letterCell).length >= Math.max(2, r.slice(1).filter(Boolean).length * 0.6);
  const under: string[][] = [];
  for (const r of rows.slice(top + 1)) {
    if (!isLetters(r)) break;
    under.push(r);
  }
  if (under.length < 2) return null;
  const blocks: { head: string[]; rows: string[][] }[] = [];
  for (const r of rows.slice(top)) {
    if (isLetters(r)) blocks[blocks.length - 1]?.rows.push(r);
    else if (r.slice(1).filter(numeric).length >= 2) blocks.push({ head: r, rows: [] });
  }
  return pick(under.map((r) => (letterCell(r[0]) ? "" : r[0])), (k) => blocks.flatMap((b) => b.head.flatMap((c, j) => (j && numeric(c) && b.rows[k]?.[j] ? [{ number: num(c), value: b.rows[k][j] }] : []))));
}

/** Bảng ngang (hàng số câu trên hàng đáp án) hoặc bảng dọc (cột câu, cột đáp án, lặp nhiều cặp). */
export function tableEntries(rows: string[][], code: string | null = null, notes: string[] = []): { number: number; value: string; extra?: string }[] | null {
  const out: { number: number; value: string; extra?: string }[] = [];
  const many = variantTable(rows, code, notes);
  if (many) return many;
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
    // "B. goes" mà "goes" là chữ của phương án khác: file đáp án tự mâu thuẫn
    if (!same && rest && options.some((o) => key(o) && key(o) === key(rest))) return null;
    // "A lot of people …" là một câu, không phải phương án A
    if (whole < 0 && !same && /^\(?A\s+[a-z]/.test(v) && !/^A\s+(?:vì|do|because|is correct)\b/.test(v)) return null;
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

/**
 * Dòng này có phải tiêu đề phần đáp án nằm cuối đề không?
 * Cả dòng phải là tiêu đề ("ĐÁP ÁN", "ANSWER KEY – ĐỀ 1", "KEY: 1. A 2. B");
 * "Đáp án: B" dưới một câu hay bài đọc tên "Keys to Success" thì không.
 */
export function isAnswerHeading(text: string, listFollows = false): boolean {
  const raw = tidy(text);
  const t = fold(raw).replace(/^[^a-z\d]+/, "").replace(/^(?:[ivx]{1,4}|[a-h])\s*[.:)]\s*/, "");
  if (t.length > 160) return false;
  if (/^(?:bieu diem va )?huong dan cham\b/.test(t)) return true;
  // "ĐÁP ÁN UNIT 3", "Đáp án bài tập": chỉ tin khi ngay sau đó là danh sách đáp án đánh số lại từ đầu
  if (listFollows && /^(?:dap an|answer\s*keys?)\b(?!\s*(?:dung|nao|la)\b)(?!\s*[-–.]?\s*[a-h]\b)[^:：]+$/.test(t) && (!/^(?:dap an|answer\s*keys?)\s*[-–]/.test(t) || raw === raw.toUpperCase())) return true;
  const m = /^(?:bang dap an|phan dap an|goi y dap an|dap an|suggested answers?|(?:the )?answer\s*keys?|(?:the )?keys?|answers)\b(.*)$/.exec(t);
  if (!m) return false;
  const rest = m[1].trim();
  if (/^[\s:.\-–—*_=]*$/.test(rest)) return true;
  const list = /^\(?\d{1,3}\s*(?:[.:)\-–]\s*(?!\d)\S|[a-h]\b)/;
  const body = rest.replace(/^[:.\-–—]+\s*/, "");
  if (list.test(body) && !/^\d{1,3}\s*[-–]\s*\D*$/.test(body)) return true;
  if (/^(?:de\b|ma de|test\s*\d|(?:part|section|phan|bai)\s*(?:\d|[ivx]+\b|[a-h]\b))/.test(body)) return true;
  if (body !== rest) return false; // "Đáp án: …" kèm nội dung là đáp án của một câu
  if (/^(?:dung|nao|la)\b/.test(rest)) return false;
  return /^(?:\(|\d|va\b|chi tiet|tham khao|thang diem|bieu diem|goi y|mon\b|ky\b|cau hoi|hsg|lop|so\b|and (?:explanation|marking|mark)|(?:to|for)\s+(?:the\s+|all\s+)?(?:practice\s+|mock\s+)?(?:tests?|exams?|exercises?|parts?|questions?\s*\d|sections?)\b|tests?\b|exams?\b)/.test(rest);
}
export const isBlankOnly = (s: string) => !s.replaceAll(BLANK, "").replace(/[\s._…]/g, "");
export const hasMark = (r: Rich, mark: keyof typeof MARK) => r.share(MARK[mark]) >= 0.6;
