/**
 * Chuẩn hóa một dòng của bảng từ vựng (Từ vựng | Phiên âm | Loại từ | Trình độ | Nghĩa)
 * trước khi nhập vào từ điển. Thuật toán thuần, có unit test.
 */
export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"] as const;
export type Cefr = (typeof CEFR_LEVELS)[number];

export type VocabRow = {
  headword: string;
  ipa: string;
  pos: string;
  /** null: từ ngoài danh sách Oxford, chưa có mức (không tự đoán); ô trống khi nhập Excel cũng vậy. */
  cefr: Cefr | null;
  meaningVi: string;
  ipaUs?: string | null;
  definitionEn?: string | null;
  example?: string | null;
  exampleVi?: string | null;
};
export type RawRow = { no: unknown; word: unknown; ipa: unknown; pos: unknown; level: unknown; meaning: unknown; ipaUs?: unknown; definitionEn?: unknown; example?: unknown; exampleVi?: unknown };

const str = (v: unknown) => (v === null || v === undefined ? "" : String(v)).replace(/\s+/g, " ").trim();

/** "n. A1, v." → { pos: "n., v.", levels: ["A1"] } */
export function splitPos(raw: string): { pos: string; levels: Cefr[] } {
  const levels: Cefr[] = [];
  const pos = raw
    .replace(/\b(A1|A2|B1|B2|C1|C2)\b/g, (m) => {
      levels.push(m as Cefr);
      return "";
    })
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean)
    .join(", ");
  return { pos, levels };
}

export function minLevel(levels: Cefr[]): Cefr | undefined {
  return [...levels].sort((a, b) => CEFR_LEVELS.indexOf(a) - CEFR_LEVELS.indexOf(b))[0];
}

export function normalizeRow(r: RawRow): { ok: true; row: VocabRow } | { ok: false; reason: string } {
  const headword = str(r.word).replace(/(?<=[a-z])\d+$/i, ""); // last1 → last (từ đồng âm đánh số)
  const ipa = str(r.ipa);
  const level = str(r.level).toUpperCase();
  const meaningVi = str(r.meaning);
  const { pos, levels } = splitPos(str(r.pos));
  if (!headword || /^(n|v|adj|adv)\.$/i.test(headword)) return { ok: false, reason: "thiếu từ vựng" };
  if (!ipa.startsWith("/")) return { ok: false, reason: "thiếu hoặc sai phiên âm" };
  if (!pos) return { ok: false, reason: "thiếu loại từ" };
  if (level && !(CEFR_LEVELS as readonly string[]).includes(level)) return { ok: false, reason: "sai trình độ CEFR" };
  if (!meaningVi) return { ok: false, reason: "thiếu nghĩa tiếng Việt" };
  if (headword.length > 80 || ipa.length > 120 || pos.length > 40) return { ok: false, reason: "dữ liệu quá dài" };
  const row: VocabRow = { headword, ipa, pos, cefr: minLevel(level ? [...levels, level as Cefr] : levels) ?? null, meaningVi };
  const opt = { ipaUs: str(r.ipaUs), definitionEn: str(r.definitionEn), example: str(r.example), exampleVi: str(r.exampleVi) };
  if (opt.ipaUs && !opt.ipaUs.startsWith("/")) return { ok: false, reason: "sai phiên âm Anh-Mỹ" };
  for (const [k, v] of Object.entries(opt)) if (v) (row as Record<string, unknown>)[k] = v.slice(0, 1000);
  return { ok: true, row };
}

/** Nhãn tiếng Việt cho loại từ (cả dạng viết tắt "n., v." lẫn "noun"). */
const POS_LABEL: Record<string, string> = {
  n: "danh từ", noun: "danh từ", v: "động từ", verb: "động từ", "modal v": "động từ khuyết thiếu", "auxiliary v": "trợ động từ",
  adj: "tính từ", adjective: "tính từ", adv: "trạng từ", adverb: "trạng từ", prep: "giới từ", preposition: "giới từ",
  conj: "liên từ", pron: "đại từ", det: "từ hạn định", exclam: "thán từ", number: "số từ", phr: "cụm từ", "phr v": "cụm động từ", "indefinite article": "mạo từ", "definite article": "mạo từ",
  "det/pron": "từ hạn định/đại từ",
};
export function posLabel(pos: string): string {
  return pos
    .split(",")
    .map((p) => {
      const k = p.trim().replace(/\.$/, "").replace(/\.\//g, "/").replace(/\./g, "").toLowerCase();
      return POS_LABEL[k] ?? p.trim();
    })
    .join(", ");
}

/** Chuẩn hóa từ loại về nhóm: "n., v." / "noun" → {"n","v"}. */
const POS_CANON: Record<string, string> = {
  n: "n", noun: "n", v: "v", verb: "v", "modal v": "v", "auxiliary v": "v", adj: "adj", adjective: "adj", adv: "adv", adverb: "adv",
  prep: "prep", preposition: "prep", conj: "conj", conjunction: "conj", pron: "pron", pronoun: "pron", det: "det", determiner: "det",
  exclam: "exclam", exclamation: "exclam", number: "number", "indefinite article": "article", "definite article": "article",
};
export function posParts(pos: string): Set<string> {
  const out = new Set<string>();
  for (const part of pos.split(",")) {
    for (const p of part.split("/")) {
      const k = p.trim().replace(/\./g, "").toLowerCase();
      if (k) out.add(POS_CANON[k] ?? k);
    }
  }
  return out;
}

/** Nhóm từ loại dùng cho bộ lọc giao diện. */
export const POS_FILTERS = [
  { key: "n", label: "Danh từ" },
  { key: "v", label: "Động từ" },
  { key: "adj", label: "Tính từ" },
  { key: "adv", label: "Trạng từ" },
  { key: "other", label: "Khác" },
] as const;
export type PosFilter = (typeof POS_FILTERS)[number]["key"];
