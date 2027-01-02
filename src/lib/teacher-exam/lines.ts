import { isBlankOnly, tableEntries } from "./parse-answers";
import { BLANK, Rich, type Block } from "./blocks";

/** Dòng nội dung sau khi trải phẳng đoạn và bảng. `src` = thứ tự khối trong bản gốc. */
export type Line =
  | { kind: "text"; rich: Rich; src: number; boxed?: boolean }
  | { kind: "image"; id: string; src: number }
  | { kind: "table"; rows: Rich[][]; src: number; answers?: { number: number; value: string }[] }
  | { kind: "match"; left: Rich[]; right: Rich[]; src: number };

export const QUESTION_RE = /^(?:(?:question|câu(?:\s*hỏi)?|q|no)\s*\.?\s*)(\d{1,3})\s*(?:[.:)/\-–]\s*|\s+|$)|^\(?(\d{1,3})\s*(?:\)|[.:/])(?!\d)\s*/i;
const OPTION_START = /^\*?\s*[A-Da-d]\s*[.)]/;

export function toLines(blocks: readonly Block[]): Line[] {
  const out: Line[] = [];
  blocks.forEach((b, src) => {
    if (b.k === "p") {
      for (const rich of Rich.fromRuns(b.runs).split("\n")) out.push({ kind: "text", rich, src });
      for (const id of b.img ?? []) out.push({ kind: "image", id, src });
      return;
    }
    const cells = b.rows.map((r) => r.map((c) => c.map((p) => Rich.fromRuns(p.runs))));
    const images = b.rows.flat(2).flatMap((p) => p.img ?? []);
    out.push(...tableLines(cells, src));
    for (const id of images) out.push({ kind: "image", id, src });
  });
  return out;
}

function tableLines(cells: Rich[][][], src: number): Line[] {
  const text = (rich: Rich, boxed = false): Line => ({ kind: "text", rich, src, ...(boxed ? { boxed } : {}) });
  const paras = (c: Rich[]) => c.flatMap((r) => r.split("\n")).filter((r) => r.text.trim());
  const flat = cells.map((r) => r.map((c) => Rich.join(paras(c), "\n")));
  const filled = flat.flat().filter((c) => c.text.trim());
  if (!filled.length) return [];
  // Khung một ô: đoạn văn hoặc danh sách từ cho sẵn
  if (flat.every((r) => r.length === 1)) return cells.flat(2).flatMap((r) => r.split("\n")).map((r) => text(r, true));
  // Ô trả lời để trống ("1. ……  2. ……")
  if (filled.every((c) => isBlankOnly(c.text.replace(/\(?\d{1,3}\)?\s*[.:)]?/g, "")))) return [{ kind: "table", rows: flat, src }];
  const plain = flat.map((r) => r.map((c) => c.text.trim()));
  // Bảng đáp án nằm ngay trong đề
  const ans = tableEntries(plain);
  if (ans && (ans.length >= 3 || plain.some((r) => r.some((c) => /^(?:đáp án|answers?|key)\W*$/i.test(c)))) && ans.every((a) => /^[A-H]$/.test(a.value.trim()))) return [{ kind: "table", rows: flat, src, answers: ans }];
  const starts = (c: Rich) => QUESTION_RE.test(c.text.trim());
  // Nối cột: bên trái đánh số, bên phải đánh chữ cái
  const two = plain.filter((r) => r.length >= 2 && r.some(Boolean));
  const letters = two.filter((r) => /^[A-L]\s*[.)]/i.test(r[r.length - 1])).length;
  if (two.length >= 3 && letters >= 3 && letters >= two.length - 2 && two.every((r) => r.length <= 3) && two.filter((r) => QUESTION_RE.test(r[0])).length >= 3 && !two.some((r) => /^A\s*[.)].*\bB\s*[.)]/.test(r[r.length - 1]))) {
    const rows = flat.filter((r) => r.length >= 2);
    return [{ kind: "match", left: rows.map((r) => r[0].trim()).filter((r) => starts(r)), right: rows.map((r) => r[r.length - 1].trim()).filter((r) => /^[A-L]\s*[.)]/i.test(r.text)), src }];
  }
  // Ô chứa nhiều câu hỏi trọn vẹn (chia hai cột cho gọn) → đọc lần lượt từng ô
  if (cells.some((r) => r.some((c) => paras(c).filter((p) => starts(p.trim())).length >= 2))) return cells.flat().flatMap((c) => paras(c).map((r) => text(r)));
  // Mỗi ô một câu hỏi trọn vẹn, xếp hai cột: đọc từng ô; số tăng theo cột thì đọc hết cột trái rồi tới cột phải
  const own = (c: Rich) => /^(?:(?:question|câu)\s*)?\d{1,3}\s*[.:)/]/i.test(c.text.trim()) && starts(c) && !/^\D*\d{1,3}\s*[.:)/]?\s*(?:_{3,}|$)/.test(c.text.trim());
  const option = (c: Rich) => OPTION_START.test(c.text.trim());
  // Hàng trên là hai câu hỏi, các hàng dưới là phương án của từng câu: đọc hết cột này mới sang cột kia
  if (flat.some((r) => r.filter(own).length >= 2) && flat.some((r) => r.some((c) => c.text.trim() && !own(c))) && flat.every((r) => r.every((c) => !c.text.trim() || own(c) || option(c))) && flat[0].some(own)) {
    const starts = flat.flatMap((r, i) => (r.some(own) ? [i] : []));
    return starts.flatMap((s, k) => {
      const part = cells.slice(s, starts[k + 1] ?? cells.length);
      return Array.from({ length: Math.max(...part.map((r) => r.length)) }, (_, c) => part.flatMap((r) => paras(r[c] ?? []).map((x) => text(x)))).flat();
    });
  }
  if (flat.some((r) => r.filter(own).length >= 2) && flat.every((r) => r.every((c) => !c.text.trim() || own(c)))) {
    const nums = (cs: Rich[]) => cs.filter((c) => c.text.trim()).map((c) => Number(/\d{1,3}/.exec(c.text)![0]));
    const rising = (ns: number[]) => ns.every((n, i) => !i || n > ns[i - 1]);
    const width = Math.max(...cells.map((r) => r.length));
    const pick = (src: Rich[][]) => Array.from({ length: width }, (_, k) => src.map((r) => r[k]).filter(Boolean)).flat();
    const byCol = !rising(nums(flat.flat())) && rising(nums(pick(flat)));
    const order = byCol ? Array.from({ length: width }, (_, k) => cells.map((r) => r[k]).filter(Boolean)).flat() : cells.flat();
    return order.flatMap((c) => paras(c).map((r) => text(r)));
  }
  const questionRows = flat.filter((r) => r.some((c) => c.text.trim()) && (starts(r[0]) || /^\d{1,3}$/.test(r[0].text.trim()) || OPTION_START.test(r.find((c) => c.text.trim())!.text.trim())));
  if (questionRows.length >= Math.max(1, flat.filter((r) => r.some((c) => c.text.trim())).length * 0.6)) {
    return flat
      .filter((r) => r.some((c) => c.text.trim()))
      .flatMap((r) => {
        const row = r.map((c) => c.trim()).filter((c) => c.text);
        if (/^\d{1,3}$/.test(row[0].text)) row[0] = Rich.join([row[0], Rich.of(".")], "");
        return Rich.join(row, "\t").split("\n").map((x) => text(x));
      });
  }
  return [{ kind: "table", rows: flat.map((r) => r.map((c) => c.trim())), src }];
}

export type OptionMark = { letter: number; from: number; to: number; starred: boolean };

/**
 * Tìm các phương án trên một dòng, theo đúng thứ tự chữ cái bắt đầu từ `first`.
 * Nhận cả "A. go", "A) go", "a. go", "A.go" và kiểu không có dấu chấm "A hats <tab> B pens".
 */
export function findOptions(text: string, first: number): OptionMark[] {
  const strict = scan(text, first, /(^|[\s\t(])(\*?)\(?([A-La-l])\s?[.)]\s*/g);
  if (strict.length >= 2) return strict;
  const loose = scan(text, first, /(^|\t| {2,})(\*?)([A-L])[ \t]+(?=\S)/g);
  if (loose.length >= 3) return loose;
  // Gõ lẫn hoa thường "A. … b. … c. …"
  const mixed = scan(text, first, /(^|[\s\t(])(\*?)\(?([A-La-l])\s?[.)]\s*/g, true);
  return mixed.length >= 3 ? mixed : strict;
}

function scan(text: string, first: number, re: RegExp, anyCase = false): OptionMark[] {
  const out: OptionMark[] = [];
  let upper: boolean | null = null;
  re.lastIndex = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    const up = m[3] === m[3].toUpperCase();
    const letter = m[3].toUpperCase().charCodeAt(0) - 65;
    if (letter !== first + out.length || (!anyCase && upper !== null && up !== upper)) {
      re.lastIndex = m.index + 1;
      continue;
    }
    upper = up;
    const from = m.index + m[1].length;
    out.push({ letter, from, to: m.index + m[0].length, starred: m[2] === "*" });
    re.lastIndex = m.index + m[0].length - (/\s$/.test(m[0]) ? 1 : 0);
  }
  return out;
}

/** Ô "1. ____  2. ____": chỗ để học sinh ghi đáp án, không phải câu hỏi mới. */
export function answerSlots(text: string): number[] | null {
  const nums = [...text.matchAll(/\(?(\d{1,3})\)?\s*[.:)]?/g)].map((m) => Number(m[1]));
  if (!nums.length || !text.includes(BLANK)) return null;
  return isBlankOnly(text.replace(/\(?\d{1,3}\)?\s*[.:)]?/g, "")) && nums.length >= 2 ? nums : null;
}
