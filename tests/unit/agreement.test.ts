import { describe, expect, it } from "vitest";
import { AGREEMENT, describeWord, ENDS, finderSentence, FINDERS, STARTS } from "@/lib/agreement";
import { checkPuzzle } from "@/lib/comparison";
import { FORM_TABLES } from "@/lib/sentence-forms";
import { checkNoun, FRONTS, NOUNS, type Noun } from "@/lib/noun-check";
import { canDrop, RELATIVE_ITEMS, relativeSentence, relativeWords } from "@/lib/relative-steps";
import { isChoice, normalizeAnswer, type GrammarBook } from "@/lib/grammar";
import grade6 from "../../content/grammar/grade6.json";
import grade7 from "../../content/grammar/grade7.json";
import grade8 from "../../content/grammar/grade8.json";
import grade9 from "../../content/grammar/grade9.json";

const BOOKS = [grade6, grade7, grade8, grade9] as unknown as GrammarBook[];
const labs = Object.entries(AGREEMENT);

describe("hòa hợp chủ ngữ – động từ, danh từ ghép, nối câu", () => {
  it("mỗi khóa là một chuyên đề có thật", () => {
    const slugs = BOOKS.flatMap((b) => b.topics.map((t) => `${b.grade}/${t.slug}`));
    for (const [key] of labs) expect(slugs).toContain(key);
  });
  it("ghép từ: 12 từ khác nhau, no one viết rời, câu luôn dùng is", () => {
    const words = STARTS.flatMap(([s]) => ENDS.map(([e]) => describeWord(s, e)));
    expect(new Set(words.map((w) => w.word)).size).toBe(12);
    expect(words.map((w) => w.word)).toContain("no one");
    for (const w of words) expect(w.sentence).toMatch(/\b[Ii]s\b/);
    expect(describeWord("any", "one").sentence).toBe("Is anyone at the gate?");
    expect(describeWord("no", "one").sentence).toBe("No one is at the gate.");
  });
  it("nhìn trước, ngó sau: đúng đúng những câu được phép", () => {
    const ok = FRONTS.flatMap((f) => (Object.keys(NOUNS) as Noun[]).flatMap((n) => [false, true].map((s) => checkNoun(f, n, s)))).filter((x) => x.ok).map((x) => x.sentence);
    expect(ok.sort()).toEqual(["I need a book.", "I need books.", "I need money.", "I need my book.", "I need my books.", "I need my money.", "I need the book.", "I need the books.", "I need the money.", "I need these books.", "I need this book.", "I need this money."].sort());
  });
  it("khung đổi dạng câu: gắn đúng bài, đủ dạng, phần cần nhìn được đánh dấu, có lời giải thích", () => {
    for (const [key, t] of Object.entries(FORM_TABLES)) {
      expect(AGREEMENT, key).toHaveProperty([key]);
      for (const v of t.views) {
        expect(v.forms, v.name).toHaveLength(t.kinds.length);
        for (const [i, [en, vi, why]] of v.forms.entries()) {
          // Chỉ câu kể của bài Đảo ngữ được phép không có phần đánh dấu (chưa có trợ động từ).
          expect(key === "9/inversion" && i === 0 ? [1, 3] : [3, 5], en).toContain(en.split("*").length);
          expect(vi && (why ?? v.why), en).toBeTruthy();
        }
      }
    }
  });
  it("đảo ngữ: câu hỏi và đảo ngữ cùng một trợ động từ, đứng ngay trước chủ ngữ", () => {
    for (const { forms: [, [question], [inversion]] } of FORM_TABLES["9/inversion"].views) {
      const aux = (s: string) => s.split("*")[1].toLowerCase();
      expect(aux(question)).toBe(aux(inversion));
      expect(question).toMatch(/^\*.+\?$/);
      expect(inversion).toMatch(/\b(nor|Never|Rarely|Not only) \*.*\.$/);
    }
  });
  it("hai câu hỏi chọn từ nối: mỗi loại thiếu có cả người và vật, từ nối đúng quy tắc", () => {
    for (const gap of ["subject", "object", "owner"] as const) expect(new Set(RELATIVE_ITEMS.filter((x) => x.gap === gap).map((x) => x.kind)).size).toBe(2);
    expect(relativeWords("person", "subject")).not.toContain("whom");
    expect(relativeWords("thing", "object")).not.toContain("who");
    expect(RELATIVE_ITEMS.filter((x) => x.gap === "owner").map(relativeSentence)).toEqual(["The boy whose bike was stolen is upset.", "The tree whose leaves are red is a maple."]);
    expect([canDrop("subject"), canDrop("object"), canDrop("owner")]).toEqual([false, true, false]);
    expect(RELATIVE_ITEMS.slice(0, 2).map(relativeSentence)).toEqual(["The woman who sold me this hat was kind.", "The kite which my brother made flies very high."]);
  });
  it("tìm từ quyết định: chỉ neither ... nor chia theo phần sau", () => {
    for (const x of FINDERS) {
      expect(x.parts).toHaveLength(2);
      expect(x.main).toBe(x.parts[0].startsWith("Neither") ? 1 : 0);
      expect(x.verbs[0]).not.toBe(x.verbs[1]);
    }
  });
  it.each(labs)("%s: câu chọn có đáp án, không dồn một phía; cặp đối chiếu đánh dấu đủ", (_, lab) => {
    const at = lab.drill.items.map((x) => {
      expect(x.options).toContain(x.answer);
      expect(new Set(x.options).size).toBe(2);
      expect(x.en.split("___")).toHaveLength(2);
      return x.options.indexOf(x.answer);
    });
    expect(at.filter((i) => i === 0).length).toBeGreaterThanOrEqual(2);
    expect(at.filter((i) => i === 1).length).toBeGreaterThanOrEqual(2);
    for (const s of (lab.contrasts ?? []).flatMap((c) => [c.a.en, c.b.en])) expect([3, 5], s).toContain(s.split("*").length);
  });
  it.each(labs.flatMap(([key, l]) => l.puzzles.map((p) => [`${key}: ${p.from ?? p.vi}`, p] as const)))("%s: mảnh ghép = đáp án + một từ bẫy", (_, p) => {
    expect([...p.tiles].sort()).toEqual([...p.answer, p.trap].sort());
    expect(p.answer.at(-1)).toMatch(/[.?]$/);
    expect(checkPuzzle(p, p.answer).ok).toBe(true);
    expect(checkPuzzle(p, p.tiles)).toEqual({ ok: false, message: p.why });
  });
  it("câu trong phần luyện không trùng đáp án bài tập của cùng chuyên đề và bài ôn tập", () => {
    for (const b of BOOKS) for (const [key, lab] of labs.filter(([k]) => k.startsWith(`${b.grade}/`))) {
      const t = b.topics.find((x) => `${b.grade}/${x.slug}` === key)!;
      const shown = [...lab.puzzles.map((p) => p.answer.join(" ")), ...(lab.contrasts ?? []).flatMap((c) => [c.a.en, c.b.en]), ...lab.drill.items.map((x) => x.en.replace("___", x.answer)), ...(lab.finder ? FINDERS.map(finderSentence) : []), ...(lab.steps ? RELATIVE_ITEMS.map(relativeSentence) : []), ...(FORM_TABLES[key]?.views.flatMap((v) => v.forms.map(([en]) => en)) ?? [])].map((s) => normalizeAnswer(s.replaceAll("*", "")));
      for (const q of [...t.questions, ...b.stages.flatMap((s) => s.review.questions)]) for (const a of isChoice(q) ? [q.options.find((o) => o.id === q.answer)!.text] : q.accept) {
        expect(shown, q.id).not.toContain(normalizeAnswer(a));
        expect(shown, q.id).not.toContain(normalizeAnswer(q.prompt.replace("_____", a)));
      }
    }
  });
});
