/**
 * Tách lời giải thành các đoạn, đánh dấu đoạn là "cấu trúc" để tô đỏ:
 *  1. Công thức dạng A + B + C: "No sooner + had + S + V3 + than + S + V (quá khứ đơn)".
 *  2. Khung cấu trúc viết bằng dấu "…": "Hardly had… when…", "neither… nor…", "the more… the more…".
 * Ranh giới đoạn công thức: dấu ":" "=" ";" "→" và dấu chấm/phẩy theo sau là khoảng trắng.
 */
export type Segment = { text: string; structure: boolean };

const BOUNDARY = /(:\s|=|;|\.\s|,\s|→)/;
const FORMULA = /\S\s*\+\s*\S/;
// Cụm chữ Latinh không dấu (tiếng Anh), có "…" và theo sau là ít nhất một từ tiếng Anh nữa.
// Từ tiếng Anh: chỉ chữ Latinh không dấu, không dính liền chữ có dấu (tránh bắt "i… th" trong "mới… thì").
const EN = "(?<![\\p{L}'’/-])[A-Za-z][A-Za-z'’/-]*(?![\\p{L}])";
const ELLIPSIS = new RegExp(`(${EN}(?: ${EN})*…(?:\\s*${EN}(?: ${EN})*…?)+)`, "gu");

function push(out: Segment[], text: string, structure: boolean) {
  if (!text) return;
  const last = out[out.length - 1];
  if (last && last.structure === structure) last.text += text;
  else out.push({ text, structure });
}

export function splitStructures(text: string): Segment[] {
  const out: Segment[] = [];
  for (const piece of text.split(BOUNDARY)) {
    if (!piece) continue;
    if (FORMULA.test(piece)) {
      push(out, piece, true);
      continue;
    }
    piece.split(ELLIPSIS).forEach((part, i) => push(out, part, i % 2 === 1));
  }
  return out;
}

/** Câu sửa lỗi: phần đặt trong [ ] là chỗ sai. "Lan is the [more] hard-working." */
export type ErrorPart = { text: string; error: boolean };

export function splitBracketError(prompt: string): ErrorPart[] | null {
  if (!/\[[^\]\n]+\]/.test(prompt)) return null;
  return prompt
    .split(/\[([^\]\n]+)\]/)
    .map((text, i) => ({ text, error: i % 2 === 1 }))
    .filter((p) => p.text);
}
