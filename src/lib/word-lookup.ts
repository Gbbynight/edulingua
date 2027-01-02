/**
 * Tra một từ học sinh chạm vào (bài nghe, truyện): từ điển của hệ thống trước, rồi tới bảng nghĩa bổ sung
 * `content/listening/glossary.json`, `glossary-6.json`, `glossary-8.json`. Từ bổ sung không có trong CSDL nên không lưu sổ tay được.
 * `content/listening/senses.json` ghi lại đủ nghĩa cho từ mà từ điển chỉ có nghĩa ít gặp ("book" → đặt chỗ).
 */
import glossaryJson from "../../content/listening/glossary.json";
import glossary6 from "../../content/listening/glossary-6.json";
import glossary7 from "../../content/listening/glossary-7.json";
import glossary8 from "../../content/listening/glossary-8.json";
import sensesJson from "../../content/listening/senses.json";
import senses6 from "../../content/listening/senses-6.json";
import senses7 from "../../content/listening/senses-7.json";
import senses8 from "../../content/listening/senses-8.json";
// Từ vào Từ điển theo mind map chỉ có một nghĩa; ở đây ghi thêm nghĩa dùng trong bài nghe, truyện
import sensesMindMap from "../../content/listening/senses-mind-map.json";
import { lookupWord, type NameKind } from "./listening";
import { lookupCandidates } from "./story-text";
import { alsoNote, irregularForm, numberMeaning } from "./word-forms";

// Từ thêm cho bài nghe của từng khối để ở tệp riêng (glossary-<khối>.json, senses-<khối>.json), để các khối làm song song không đụng nhau
const GLOSSARY = { ...glossaryJson, ...glossary7, ...glossary6, ...glossary8 } as unknown as Record<string, [pos: string, ipa: string, meaning: string]>;
const SENSES = { ...sensesMindMap, ...sensesJson, ...senses7, ...senses6, ...senses8 } as unknown as Record<string, [pos: string, meaning: string, ipa?: string]>;
export type WordExtra = { word: string; pos?: string; ipa?: string; meaning: string };
export type WordSense = { pos: string; meaning: string; ipa?: string };
export type WordResult<E> = { entry?: E; /** Nghĩa hiện thay cho nghĩa trong từ điển. */ sense?: WordSense; extra?: WordExtra; note?: string };

function senseOf(...keys: string[]): WordSense | undefined {
  const k = keys.find((x) => Object.hasOwn(SENSES, x));
  return k ? { pos: SENSES[k][0], meaning: SENSES[k][1], ipa: SENSES[k][2] } : undefined;
}

export async function resolveWord<E>(shown: string, name: NameKind | undefined, search: (headword: string) => Promise<E | null>): Promise<WordResult<E>> {
  const word = lookupWord(shown);
  const nameOnly = { extra: { word, meaning: "Tên riêng trong bài" } };
  if (name === "letter" || /^[B-HJ-Z]$/.test(word)) return { extra: { word, meaning: `Chữ cái ${word}` } };
  if (name === "person") return nameOnly;
  const lower = word.toLowerCase();
  const form = irregularForm(word);
  const bases = form ? [form.base] : lookupCandidates(word);
  const note = name === "sure" ? "Ở đây từ này nằm trong tên riêng." : form ? `“${lower}” ${form.note.startsWith("dùng") ? "" : "là "}${form.note}.` : (alsoNote(word) ?? undefined);
  // Tên nước, thứ tiếng, danh xưng viết hoa: lấy đúng nghĩa của từ viết hoa (Polish, không phải polish)
  const proper = /^[A-Z]/.test(word) && Object.hasOwn(GLOSSARY, word) ? word : undefined;
  if (!proper) {
    for (const b of bases) {
      const entry = await search(b);
      if (entry) return { entry, sense: senseOf(lower, b), note };
    }
  }
  const number = numberMeaning(word);
  if (number) return { extra: { word: lower, meaning: number } };
  const key = proper ?? bases.find((b) => Object.hasOwn(GLOSSARY, b));
  if (key) {
    const [pos, ipa, meaning] = GLOSSARY[key];
    return { extra: { word: key, pos, ipa, meaning }, note: proper ? undefined : note };
  }
  return name ? nameOnly : { note: form ? note : undefined };
}
