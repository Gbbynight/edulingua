import type { VocabWord as Word } from "./vocab-topics";

/** Mind map từ vựng: kiểu dữ liệu và hàm thuần. Nội dung ở content/vocab/maps. */
export type MapKind = "family" | "topic" | "rhyme";
/** `rhymeAt`: vị trí bắt đầu phần cùng vần trong từ, chỉ có ở sơ đồ cùng vần. */
type VocabWord = Word & { rhymeAt?: number };
export type VocabMap = { slug: string; kind: MapKind; /** Nhóm của sơ đồ chủ đề hoặc cùng vần, ví dụ "Thiên nhiên", "Âm dài". */ theme?: string; /** Âm chung của sơ đồ cùng vần. */ sound?: string; /** Ghi chú; từ tiếng Anh nằm giữa hai dấu **. */ tip: string; hub: VocabWord; words: VocabWord[] };

/** Chữ hiển thị riêng cho từng kiểu sơ đồ; `query` là giá trị ?kieu= ở trang danh sách. */
export const MAP_KINDS = {
  family: { title: "Họ từ", query: "ho-tu", around: "từ cùng họ", intro: "Mỗi sơ đồ là một họ từ: biết từ ở giữa, em đoán được các từ quanh nó.", ask: (hub: string) => `Viết từ cùng họ với “${hub}” vào chỗ trống, không dùng lại chính từ “${hub}”.` },
  topic: { title: "Chủ đề", query: "chu-de", around: "từ cùng chủ đề", intro: "Mỗi sơ đồ là một chủ đề gần gũi, các từ quanh nó hay đi cùng nhau trong một tình huống.", ask: (hub: string) => `Viết một từ trong sơ đồ “${hub}” vào chỗ trống, không dùng chính từ “${hub}”.` },
  rhyme: { title: "Cùng vần", query: "cung-van", around: "từ cùng vần", intro: "Mỗi sơ đồ gom các từ có phần cuối đọc giống nhau dù có khi viết khác, giúp em phát âm và viết đúng chính tả.", ask: (hub: string) => `Viết từ cùng vần với “${hub}” vào chỗ trống, không dùng lại chính từ “${hub}”.` },
} as const satisfies Record<MapKind, unknown>;
export const mapKindOf = (query?: string): MapKind => (Object.keys(MAP_KINDS) as MapKind[]).find((k) => MAP_KINDS[k].query === query) ?? "family";
export const mapListHref = (kind: MapKind) => `/student/vocab/so-do?kieu=${MAP_KINDS[kind].query}`;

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

/** Phần được tô màu của một từ quanh sơ đồ: phần cùng gốc hoặc phần cùng vần; sơ đồ chủ đề không tô. */
export function colouredPart(map: VocabMap, w: VocabWord): [string, string, string] {
  if (map.kind === "family") return sharedPart(map.hub.word, w.word);
  return w.rhymeAt === undefined ? [w.word, "", ""] : [w.word.slice(0, w.rhymeAt), w.word.slice(w.rhymeAt), ""];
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
