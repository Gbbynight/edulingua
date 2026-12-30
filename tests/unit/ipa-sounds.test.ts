import { describe, expect, it } from "vitest";
import { SOUND_COUNT, SOUND_GROUPS, SOUND_PAIRS } from "@/lib/ipa-sounds";
import { phonemeTip } from "@/lib/pronunciation";

const sounds = SOUND_GROUPS.flatMap((g) => g.sounds);
/** Tách phiên âm thành từng âm; âm ghép (tʃ, dʒ, nguyên âm đôi, âm dài) tính là một. */
const split = (ipa: string) => ipa.replace(/[ˈˌ]/g, "").replace(/\(r\)/g, "").match(/tʃ|dʒ|eɪ|aɪ|ɔɪ|aʊ|əʊ|ɪə|eə|ʊə|.ː|./gu)!;

describe("bảng 44 âm", () => {
  it("12 nguyên âm đơn, 8 nguyên âm đôi, 9 + 15 phụ âm, không trùng", () => {
    expect(SOUND_GROUPS.map((g) => g.sounds.length)).toEqual([12, 8, 9, 15]);
    expect(SOUND_COUNT).toBe(44);
    expect(new Set(sounds.map((x) => x.symbol)).size).toBe(44);
  });
  it.each(sounds.map((x) => [x.symbol, x] as const))("/%s/: có mẹo khẩu hình, 3 từ mẫu đều chứa âm đó", (symbol, x) => {
    expect(phonemeTip(symbol)).toBeTruthy();
    expect(x.words).toHaveLength(3);
    for (const y of x.words) {
      expect(y.vi, y.word).toBeTruthy();
      expect(split(y.ipa), y.word).toContain(symbol);
    }
  });
  it("một từ dùng ở nhiều chỗ thì phiên âm và nghĩa giống nhau", () => {
    const seen = new Map<string, string>();
    for (const y of [...sounds.flatMap((x) => x.words), ...SOUND_PAIRS.flatMap((x) => x.pairs.flat())]) {
      const v = `${y.ipa}|${y.vi}`;
      expect(seen.get(y.word) ?? v, y.word).toBe(v);
      seen.set(y.word, v);
    }
  });
});

describe("cặp âm dễ nhầm", () => {
  it.each(SOUND_PAIRS.map((x) => [`${x.a} – ${x.b}`, x] as const))("%s: hai từ chỉ khác nhau đúng một âm", (_, x) => {
    expect(x.pairs.length).toBeGreaterThanOrEqual(3);
    for (const [m, n] of x.pairs) {
      const a = split(m.ipa), b = split(n.ipa);
      expect(a.length, m.word).toBe(b.length);
      expect(a.flatMap((c, i) => (c === b[i] ? [] : [[c, b[i]]])), `${m.word}/${n.word}`).toEqual([[x.a, x.b]]);
    }
  });
});
