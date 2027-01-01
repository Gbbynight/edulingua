/** Hình miệng và lưỡi đơn giản cho bài phát âm: mỗi âm là vài thông số, hàm thuần dựng đường vẽ. Hình để bắt chước, không phải hình giải phẫu. */
type Point = readonly [number, number];
export type MouthShape = {
  /** Độ mở môi nhìn từ phía trước, 0 là khép. */ open: number;
  /** Độ tròn môi 0–1. */ round?: number;
  /** Góc hạ hàm (độ) ở hình nhìn nghiêng. */ jaw: number;
  /** Đầu lưỡi và chỗ lưỡi nâng cao nhất. */ tip: Point; hump: Point;
  lips?: "teeth"; /** Đầu lưỡi nhìn thấy giữa hai hàm răng. */ tongueOut?: true;
  voiced?: true; nasal?: true; /** Có mũi tên luồng hơi (phụ âm). */ air?: true;
};

const vowel = (open: number, jaw: number, tip: Point, hump: Point, round = 0): MouthShape => ({ open, jaw, tip, hump, round });
const V = {
  "iː": vowel(8, 1, [88, 138], [118, 97]),
  "ɪ": vowel(11, 2, [89, 142], [122, 106]),
  e: vowel(14, 3, [88, 146], [114, 113]),
  "æ": vowel(34, 10, [92, 164], [118, 140]),
  "ʌ": vowel(20, 6, [96, 156], [138, 130]),
  "ɑː": vowel(32, 10, [102, 170], [160, 145]),
  "ɒ": vowel(24, 9, [102, 168], [160, 139], 0.35),
  "ɔː": vowel(16, 5, [102, 158], [160, 124], 0.65),
  "ʊ": vowel(10, 3, [100, 150], [152, 110], 0.5),
  "uː": vowel(7, 2, [102, 148], [158, 101], 0.95),
  "ɜː": vowel(13, 3, [96, 146], [136, 118]),
  "ə": vowel(13, 3, [96, 148], [136, 121]),
} satisfies Record<string, MouthShape>;

const both = (voiceless: string, voiced: string, s: MouthShape): Record<string, MouthShape> => ({ [voiceless]: { ...s, air: true }, [voiced]: { ...s, air: true, voiced: true } });
const ALVEOLAR: Pick<MouthShape, "tip" | "hump"> = { tip: [88, 108], hump: [128, 122] };
const VELAR: Pick<MouthShape, "tip" | "hump"> = { tip: [100, 146], hump: [158, 91] };
const LIPS_CLOSED = { open: 0, jaw: -3, tip: [92, 140], hump: [134, 120] } as const;

export const MOUTHS: Record<string, MouthShape> = {
  ...V,
  ...both("p", "b", LIPS_CLOSED),
  ...both("t", "d", { open: 11, jaw: 2, ...ALVEOLAR }),
  ...both("k", "ɡ", { open: 14, jaw: 3, ...VELAR }),
  ...both("f", "v", { open: 5, jaw: -1, tip: [92, 142], hump: [134, 122], lips: "teeth" }),
  ...both("θ", "ð", { open: 11, jaw: 2.5, tip: [60, 131], hump: [122, 120], tongueOut: true }),
  ...both("s", "z", { open: 8, jaw: 0, tip: [89, 118], hump: [124, 114] }),
  ...both("ʃ", "ʒ", { open: 10, jaw: 1, round: 0.6, tip: [97, 112], hump: [122, 99] }),
  ...both("tʃ", "dʒ", { open: 10, jaw: 1, round: 0.6, tip: [94, 103], hump: [122, 98] }),
  m: { ...LIPS_CLOSED, air: true, voiced: true, nasal: true },
  n: { open: 11, jaw: 2, ...ALVEOLAR, air: true, voiced: true, nasal: true },
  "ŋ": { open: 14, jaw: 3, ...VELAR, air: true, voiced: true, nasal: true },
  l: { open: 15, jaw: 4, tip: [88, 108], hump: [136, 130], air: true, voiced: true },
  r: { open: 11, jaw: 2, round: 0.45, tip: [106, 106], hump: [150, 122], air: true, voiced: true },
  h: { open: 16, jaw: 4, tip: [94, 150], hump: [136, 124], air: true },
  w: { ...V["uː"], air: true, voiced: true },
  j: { ...V["iː"], air: true, voiced: true },
};

/** Nguyên âm đôi: trượt từ hình đầu sang hình sau. */
const GLIDES: Record<string, [keyof typeof V, keyof typeof V]> = { "eɪ": ["e", "ɪ"], "aɪ": ["æ", "ɪ"], "ɔɪ": ["ɔː", "ɪ"], "əʊ": ["ə", "ʊ"], "aʊ": ["æ", "ʊ"], "ɪə": ["ɪ", "ə"], "eə": ["e", "ə"], "ʊə": ["ʊ", "ə"] };
export function mouthFor(symbol: string): { from: MouthShape; to?: MouthShape } | null {
  const g = GLIDES[symbol];
  if (g) return { from: V[g[0]], to: V[g[1]] };
  return MOUTHS[symbol] ? { from: MOUTHS[symbol] } : null;
}

const n = (x: number) => Math.round(x * 10) / 10;
/** Đường cong khép kín đi qua các điểm (Catmull-Rom). */
function closedCurve(p: Point[]): string {
  const at = (i: number) => p[(i + p.length) % p.length];
  let d = `M${n(p[0][0])} ${n(p[0][1])}`;
  for (let i = 0; i < p.length; i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += `C${n(b[0] + (c[0] - a[0]) / 6)} ${n(b[1] + (c[1] - a[1]) / 6)} ${n(c[0] - (e[0] - b[0]) / 6)} ${n(c[1] - (e[1] - b[1]) / 6)} ${n(c[0])} ${n(c[1])}`;
  }
  return d + "Z";
}
export function tonguePath({ tip, hump, jaw }: MouthShape): string {
  const floor = 172 + jaw * 1.6;
  const back: Point = [184, Math.max(hump[1] + 34, 146)];
  const front: Point = [(tip[0] + hump[0]) / 2, (tip[1] + hump[1]) / 2 + (tip[1] < hump[1] ? 4 : -4)];
  return closedCurve([tip, front, hump, back, [190, 206], [168, floor + 10], [126, floor], [Math.max(tip[0] + 14, 96), Math.max(tip[1] + 24, floor - 18)], [tip[0] + 2, tip[1] + 8]]);
}

/** Môi nhìn từ phía trước trong khung 200 × 142. */
export function lipPaths({ open: o, round: r = 0 }: MouthShape) {
  const w = 52 * (1 - 0.48 * r) + o * 0.12, lip = 11 + 5 * r, top = 64 - o * 0.55, bottom = 64 + o * 1.25;
  const L = 100 - w, R = 100 + w, k = 18 * (1 - 0.4 * r);
  const inset = 16 * r, l = L + inset, e = R - inset; // môi tròn: miệng hở hẹp hơn vành môi
  return {
    top, bottom,
    outer: `M${n(L - 13)} 64C${n(L + 8)} ${n(top - lip - 6)} 88 ${n(top - lip - 9)} 100 ${n(top - lip - 3)}C112 ${n(top - lip - 9)} ${n(R - 8)} ${n(top - lip - 6)} ${n(R + 13)} 64C${n(R - 6)} ${n(bottom + lip + 8)} 118 ${n(bottom + lip + 6)} 100 ${n(bottom + lip + 6)}C82 ${n(bottom + lip + 6)} ${n(L + 6)} ${n(bottom + lip + 8)} ${n(L - 13)} 64Z`,
    inner: `M${n(l)} 64C${n(l + k)} ${n(top - 2)} 84 ${n(top)} 100 ${n(top)}C116 ${n(top)} ${n(e - k)} ${n(top - 2)} ${n(e)} 64C${n(e - k)} ${n(bottom + 2)} 116 ${n(bottom)} 100 ${n(bottom)}C84 ${n(bottom)} ${n(l + k)} ${n(bottom + 2)} ${n(l)} 64Z`,
  };
}
