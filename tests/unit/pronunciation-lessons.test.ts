import { existsSync, readdirSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { bestLessonScores, gradeLesson, lessonRef, pairHeads, publicLesson, type PronunciationStage } from "@/lib/pronunciation-lessons";
import { MOUTHS, mouthFor } from "@/lib/mouth";
import { SOUND_GROUPS } from "@/lib/ipa-sounds";
import data from "../../content/pronunciation/lessons.json";

const stages = data as unknown as PronunciationStage[];
const lessons = stages.flatMap((s) => s.lessons);
const DIR = "public/audio/pronunciation";
const wordsOf = (l: (typeof lessons)[number]) => [...l.sounds.map((s) => s.word), ...l.pairs.flat().map((w) => w.word), ...l.spelling.flatMap((g) => g.words.map((w) => w.word)), ...l.questions.flatMap((q) => q.options.map((o) => o.word))];
/** Đếm số âm tiết đứng trước dấu nhấn, độc lập với cách tính của build.py. */
const stressAt = (ipa: string) => (ipa.slice(0, Math.max(0, ipa.indexOf("ˈ"))).match(/eɪ|aɪ|ɔɪ|aʊ|əʊ|ɪə|eə|ʊə|[iueæɪʊʌɒəɑɔɜ]ː?/gu) ?? []).length;

describe("học phát âm: nội dung", () => {
  it("24 bài, tên đường dẫn không trùng, phủ đủ 44 âm", () => {
    expect(lessons).toHaveLength(24);
    expect(new Set(lessons.map((l) => l.slug)).size).toBe(24);
    const taught = new Set(lessons.flatMap((l) => l.sounds.map((s) => s.symbol)));
    expect(SOUND_GROUPS.flatMap((g) => g.sounds.map((s) => s.symbol)).filter((s) => !taught.has(s))).toEqual([]);
  });

  it.each(lessons.map((l) => [l.slug, l] as const))("%s: đủ phần, mỗi câu bốn từ khác nhau, có file nghe", (slug, l) => {
    expect(l.tips.length).toBeGreaterThanOrEqual(2);
    expect(l.pairs.length).toBeGreaterThanOrEqual(6);
    expect(l.sentences.length).toBeGreaterThanOrEqual(3);
    expect(l.questions.length).toBeGreaterThanOrEqual(7);
    expect(l.remember.length).toBeGreaterThan(0);
    expect(new Set(l.pairs.map(([a, b]) => `${a.word}/${b.word}`)).size, "cặp từ bị lặp").toBe(l.pairs.length);
    for (const [a, b] of l.pairs) expect(a.ipa, `${a.word}/${b.word}`).not.toBe(b.ipa); // nghe được khác nhau thì mới hỏi được
    for (const q of l.questions) {
      expect(new Set(q.options.map((o) => o.word)).size, q.id).toBe(4);
      expect(q.options[q.answer], q.id).toBeTruthy();
      expect(q.explain).toContain(q.options[q.answer].word);
      if (q.kind === "sound") for (const o of q.options) expect(o.mark![1], o.word).toBeGreaterThan(o.mark![0]);
      else {
        const at = q.options.map((o) => stressAt(o.ipa));
        expect(at.filter((x) => x === at[q.answer]), `${q.id} ${q.options.map((o) => o.ipa)}`).toHaveLength(1);
        expect(new Set(at.filter((_, i) => i !== q.answer)).size, q.id).toBe(1);
      }
    }
    for (const f of [...wordsOf(l).map((w) => w.toLowerCase()), ...l.sentences.map((_, i) => `${slug}-${i + 1}`)]) expect(existsSync(`${DIR}/${f}.mp3`) && statSync(`${DIR}/${f}.mp3`).size > 1500, f).toBe(true);
  });

  it("không có file nghe thừa", () => {
    const used = new Set(lessons.flatMap((l) => [...wordsOf(l).map((w) => w.toLowerCase()), ...l.sentences.map((_, i) => `${l.slug}-${i + 1}`)]));
    expect(readdirSync(DIR).filter((f) => f.endsWith(".mp3") && !used.has(f.slice(0, -4)))).toEqual([]);
  });

  it("một từ chỉ có một phiên âm ở mọi bài", () => {
    const seen = new Map<string, string>();
    for (const l of lessons) for (const w of [...l.pairs.flat(), ...l.spelling.flatMap((g) => g.words), ...l.questions.flatMap((q) => q.options)]) {
      const k = w.word.toLowerCase();
      expect(seen.get(k) ?? w.ipa, w.word).toBe(w.ipa);
      seen.set(k, w.ipa);
    }
  });

  it("có hình miệng cho cả 44 âm", () => {
    for (const s of SOUND_GROUPS.flatMap((g) => g.sounds)) expect(mouthFor(s.symbol), s.symbol).toBeTruthy();
    expect(mouthFor("eɪ")!.to).toBeTruthy();
    expect(MOUTHS.b).toMatchObject({ open: 0, voiced: true });
    expect(MOUTHS.p.voiced).toBeUndefined();
  });
});

describe("học phát âm: đầu cột cặp từ", () => {
  it("ký hiệu âm ở đầu cột đúng với mọi từ bên dưới", () => {
    for (const l of lessons) {
      const heads = pairHeads(l);
      if (!heads || l.pairHeads) continue;
      for (const p of l.pairs) p.forEach((w, i) => expect(w.ipa, `${l.slug} ${w.word}`).toContain(heads[i].slice(1, -1)));
    }
    expect(pairHeads(lessons.find((l) => l.slug === "th-dh")!)).toBeNull();
    expect(pairHeads(lessons[0])).toEqual(["/e/", "/æ/"]);
  });
});

describe("học phát âm: chấm và lưu", () => {
  const l = lessons[0];
  it("bản gửi về máy không lộ đáp án", () => {
    for (const x of lessons) for (const q of publicLesson(x).questions) {
      expect(Object.keys(q).sort()).toEqual(["id", "kind", "options"]);
      for (const o of q.options) expect(Object.keys(o).filter((k) => k !== "word" && k !== "mark")).toEqual([]);
    }
  });
  it("chấm đúng, sai, bỏ trống", () => {
    const [a, b] = l.questions;
    const r = gradeLesson(l, { [a.id]: a.answer, [b.id]: (b.answer + 1) % 4 });
    expect(r.slice(0, 3).map((x) => [x.given === null, x.correct])).toEqual([[false, true], [false, false], [true, false]]);
    expect(r[0].ipa).toHaveLength(4);
  });
  it("giữ kết quả tốt nhất, bỏ bản ghi hỏng", () => {
    expect(bestLessonScores([lessonRef("e-ae", { correct: 3, total: 8 }), "e-ae:7/8", "e-ae:5/8", null, "x", "ii-i:0/0"])).toEqual({ "e-ae": { correct: 7, total: 8 } });
  });
});
