import type { VocabWord } from "./vocab-topics";

/** Mind map từ vựng: kiểu dữ liệu và hàm thuần. Nội dung ở content/vocab/maps. */
export type VocabMap = { slug: string; kind: "family"; /** Ghi chú; từ tiếng Anh nằm giữa hai dấu **. */ tip: string; hub: VocabWord; words: VocabWord[] };

/** Phần chung dài nhất với từ gốc (từ 3 chữ) để tô màu: [trước, chung, sau]. */
export function sharedPart(hub: string, word: string): [string, string, string] {
  const a = hub.toLowerCase(), b = word.toLowerCase();
  for (let len = Math.min(a.length, b.length); len >= 3; len--) {
    for (let i = 0; i + len <= a.length; i++) {
      const at = b.indexOf(a.slice(i, i + len));
      if (at >= 0) return [word.slice(0, at), word.slice(at, at + len), word.slice(at + len)];
    }
  }
  return [word, "", ""];
}

/** Ô [hàng, cột] quanh từ gốc ở giữa lưới 3x3, chia đều hai phía cho 3 đến 8 từ. */
const CELLS: Record<number, readonly (readonly [number, number])[]> = {
  3: [[1, 1], [1, 3], [3, 2]],
  4: [[1, 1], [1, 3], [3, 1], [3, 3]],
  5: [[1, 1], [1, 2], [1, 3], [3, 1], [3, 3]],
  6: [[1, 1], [1, 2], [1, 3], [3, 1], [3, 2], [3, 3]],
  7: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 3]],
  8: [[1, 1], [1, 2], [1, 3], [2, 1], [2, 3], [3, 1], [3, 2], [3, 3]],
};
export const mapCells = (count: number) => CELLS[count] ?? [];

export const mapRef = (slug: string, correct: number, total: number) => `map-${slug}:write:${correct}/${total}`;
export function parseMapRef(ref: string | null) {
  const m = ref?.match(/^map-([a-z-]+):write:(\d+)\/(\d+)$/);
  return m && Number(m[3]) > 0 ? { slug: m[1], correct: Number(m[2]), total: Number(m[3]) } : null;
}
