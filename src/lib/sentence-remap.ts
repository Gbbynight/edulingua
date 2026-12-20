/**
 * Chuyển chỉ số câu từ quy tắc tách câu v1 sang quy tắc hiện tại (v0.8.11).
 * Thuật toán thuần: chỉ GỘP câu (quy tắc mới không bao giờ tách thêm), nên mỗi câu mới = một dãy câu cũ liền nhau.
 */
import { splitSentences, splitSentencesV1 } from "./story-text";

export type SentenceRemap = {
  changed: boolean;
  oldCount: number;
  newCount: number;
  /** oldToNew[i] = chỉ số câu mới chứa câu cũ i */
  oldToNew: number[];
  /** groups[j] = các câu cũ tạo thành câu mới j */
  groups: number[][];
  oldTexts: string[];
  newTexts: string[];
};

const paragraphs = (body: string) =>
  body.replace(/\r\n/g, "\n").split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean);

// Câu không có chữ/số nào bị parseStory() bỏ qua → bỏ ở đây cho khớp chỉ số.
const hasWord = (s: string) => /[A-Za-zÀ-ÿ0-9]/.test(s);

export function buildSentenceRemap(body: string): SentenceRemap {
  const oldTexts: string[] = [];
  const newTexts: string[] = [];
  const oldToNew: number[] = [];
  const groups: number[][] = [];
  for (const p of paragraphs(body)) {
    const olds = splitSentencesV1(p).filter(hasWord);
    const news = splitSentences(p).filter(hasWord);
    let k = 0;
    for (const n of news) {
      const j = newTexts.length;
      newTexts.push(n);
      const group: number[] = [];
      let acc = "";
      while (k < olds.length && acc.length < n.length) {
        acc = acc ? `${acc} ${olds[k]}` : olds[k];
        group.push(oldTexts.length);
        oldToNew.push(j);
        oldTexts.push(olds[k]);
        k++;
      }
      if (acc !== n) throw new Error(`Không khớp câu khi chuyển chỉ số: "${n}" ≠ "${acc}"`);
      groups.push(group);
    }
    if (k !== olds.length) throw new Error("Còn câu cũ chưa được ánh xạ – quy tắc tách câu mới không chỉ gộp câu.");
  }
  return { changed: oldTexts.length !== newTexts.length, oldCount: oldTexts.length, newCount: newTexts.length, oldToNew, groups, oldTexts, newTexts };
}

/** Ánh xạ một tập chỉ số câu cũ (đã xem/đã nghe): câu mới được tính khi MỌI câu cũ tạo nên nó đều có trong tập. */
export function remapIndexSet(old: readonly number[], m: SentenceRemap): number[] {
  const set = new Set(old);
  return m.groups.flatMap((g, j) => (g.length && g.every((i) => set.has(i)) ? [j] : []));
}

/**
 * Chỉ số câu do trình duyệt gửi có dùng được không (v0.10.1).
 * - `split` trùng phiên bản hiện tại → dùng được.
 * - `split` khác → không (đánh số theo cách chia câu khác).
 * - Không có `split` (mã cũ, tín hiệu lưu tạm từ trước): chỉ dùng được ở truyện mà cách chia câu cũ và mới cho cùng kết quả.
 */
export function sentenceNumberingOk(body: string, split: number | null | undefined, current: number): boolean {
  if (split === current) return true;
  if (split !== null && split !== undefined) return false;
  try {
    return !buildSentenceRemap(body).changed;
  } catch {
    return false;
  }
}
