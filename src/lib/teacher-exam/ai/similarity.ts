/** So chữ giữa câu AI soạn và nguồn: tìm cụm 5 từ liền nhau trùng nhau. Chỉ phát hiện chép lại, không khẳng định về bản quyền. */
const words = (s: string) => s.replace(/\*\*/g, "").normalize("NFC").toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? [];
const SIZE = 5;
const grams = (s: string, n = SIZE) => {
  const w = words(s);
  const out = new Set<string>();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" "));
  return out;
};
/** Phần (0–1) cụm từ của `text` có trong `source`. Câu quá ngắn: chỉ tính khi trùng hẳn. */
export function overlap(text: string, source: string): number {
  const a = grams(text);
  if (!a.size) {
    const t = words(text).join(" ");
    return t && words(source).join(" ") === t ? 1 : 0;
  }
  const b = grams(source);
  let hit = 0;
  for (const g of a) if (b.has(g)) hit++;
  return hit / a.size;
}
export const TOO_CLOSE = 0.5;
export const PASSAGE_CLOSE = 0.15;
/** Nội dung dùng để so: câu dẫn, hoặc các phương án khi câu dẫn quá ngắn (câu ngữ âm). */
export const signature = (prompt: string, options: readonly string[]) => (words(prompt).length >= 4 ? prompt : `${prompt} ${options.join(" ")}`).trim();
/** Cụm 6 từ cách đều để tìm trong kho bằng SQL. */
export function probes(text: string, max = 3): string[] {
  const w = words(text);
  if (w.length < 6) return [];
  const step = Math.max(6, Math.floor((w.length - 6) / Math.max(1, max - 1)) || 6);
  const out: string[] = [];
  for (let i = 0; i + 6 <= w.length && out.length < max; i += step) out.push(w.slice(i, i + 6).join(" "));
  return out;
}
