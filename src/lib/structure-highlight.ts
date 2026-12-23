/**
 * Tách lời giải thành các đoạn, đánh dấu đoạn là "công thức cấu trúc" (có dạng A + B + C) để tô đỏ.
 * Ví dụ: "Cấu trúc cố định: No sooner + had + S + V3 + than + S + V (quá khứ đơn) = vừa mới… thì…"
 *  → [{text:"Cấu trúc cố định:"}, {text:" No sooner + had + S + V3 + than + S + V (quá khứ đơn) ", structure:true}, {text:"= vừa mới… thì…"}]
 * Ranh giới đoạn: dấu ":" "=" ";" và dấu chấm/phẩy theo sau là khoảng trắng.
 */
export type Segment = { text: string; structure: boolean };

const BOUNDARY = /(:\s|=|;|\.\s|,\s|→)/;
const FORMULA = /\S\s*\+\s*\S/;

export function splitStructures(text: string): Segment[] {
  const out: Segment[] = [];
  for (const piece of text.split(BOUNDARY)) {
    if (!piece) continue;
    const structure = FORMULA.test(piece);
    const last = out[out.length - 1];
    if (last && last.structure === structure) last.text += piece;
    else out.push({ text: piece, structure });
  }
  return out;
}
