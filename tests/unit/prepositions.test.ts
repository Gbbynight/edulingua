import { describe, expect, it } from "vitest";
import { checkPuzzle } from "@/lib/comparison";
import { isChoice, normalizeAnswer, type GrammarBook } from "@/lib/grammar";
import { checkDrill, DEADLINES, DRILLS, LABS, PREPS, PYRAMID, ROLES, WEEK } from "@/lib/prepositions";
import grade6 from "../../content/grammar/grade6.json";
import grade7 from "../../content/grammar/grade7.json";
import grade8 from "../../content/grammar/grade8.json";
import grade9 from "../../content/grammar/grade9.json";

const BOOKS = [grade6, grade7, grade8, grade9] as unknown as GrammarBook[];
const PROPER = /^(Monday|Tuesday|Friday|Sunday|Mondays|May|Mum)\b/;
const plain = (s: string) => s.replaceAll("*", "");
const puzzles = Object.entries(LABS).flatMap(([key, l]) => l.puzzles.map((p) => [`${key}: ${p.vi}`, p] as const));

describe("giới từ lớp 6–9", () => {
  it("mọi bài giới từ của bốn lớp có phần luyện, không thừa khóa", () => {
    const keys = BOOKS.flatMap((b) => b.topics.filter((t) => /preposition/.test(t.slug)).map((t) => `${b.grade}/${t.slug}`));
    expect(keys.sort()).toEqual(Object.keys(LABS).sort());
  });
  it("hình tháp: đủ ba tầng cho mỗi lớp, ví dụ bắt đầu bằng đúng giới từ, không lặp giữa các lớp", () => {
    const all: string[] = [];
    for (const kinds of Object.values(PYRAMID)) for (const tiers of Object.values(kinds)) for (const prep of PREPS) {
      expect(tiers[prep]).toHaveLength(3);
      for (const [en] of tiers[prep]) { expect(en.startsWith(`${prep} `), en).toBe(true); all.push(en); }
    }
    expect(new Set(all).size).toBe(all.length);
  });
  it.each(puzzles)("%s: mảnh ghép = đáp án + một từ bẫy, nhắc đúng lỗi", (_, p) => {
    expect([...p.tiles].sort()).toEqual([...p.answer, p.trap].sort());
    expect(p.tiles.join("|")).not.toBe(p.answer.join("|"));
    expect(p.tiles.filter((t) => /^[A-Z]/.test(t) && !PROPER.test(t))).toEqual([p.answer[0]]);
    expect(p.answer.at(-1)).toMatch(/\.$/);
    expect(checkPuzzle(p, p.answer).ok).toBe(true);
    expect(checkPuzzle(p, p.tiles)).toEqual({ ok: false, message: p.why });
    expect(checkPuzzle(p, p.answer.slice(1)).message).toContain("thiếu");
    expect(checkPuzzle(p, [...p.answer].reverse()).message).toContain(p.order!);
    // Lời nhắc thứ tự khớp với đáp án: câu không có giới từ thì không nhắc tới giới từ
    expect(p.order!.includes("giới từ"), p.vi).toBe(p.answer.some((t) => /^(at|on|in|under|next to|between|in front of|among|opposite|into|onto|out of|above|off|by|until|since|for|during|after)$/.test(t)));
  });
  it("câu đối chiếu và câu vai trò đánh dấu đủ cặp", () => {
    for (const s of [...Object.values(LABS).flatMap((l) => l.contrasts.flatMap((c) => [c.a.en, c.b.en])), ...ROLES.map((r) => r.en)]) expect(s.split("*"), s).toHaveLength(3);
  });
  it("trục thời gian: before không tính mốc, on đúng mốc, by gồm cả mốc", () => {
    const days = (label: string) => DEADLINES.find((d) => d.label === label)!.days;
    expect(days("before Friday")).not.toContain("Fri");
    expect(days("on Friday")).toEqual(["Fri"]);
    expect(days("by Friday")).toEqual([...days("before Friday"), "Fri"]);
    expect(days("since Tuesday")).toEqual(WEEK.slice(1, 5));
    expect(days("for two days")).toHaveLength(2);
  });
  it("luyện trộn: mỗi lớp 10 câu, có đủ at, on, in và câu không cần giới từ", () => {
    for (const items of Object.values(DRILLS)) {
      expect(items).toHaveLength(10);
      expect(new Set(items.map((x) => x.answer))).toEqual(new Set(["at", "on", "in", "none"]));
      expect(new Set(items.map((x) => x.kind)).size).toBe(2);
      for (const x of items) {
        expect(x.en.split("___ "), x.en).toHaveLength(2);
        expect(/___ (next|last|this|every) /.test(x.en), x.en).toBe(x.answer === "none");
        expect(checkDrill(x, x.answer).ok).toBe(true);
        expect(checkDrill(x, x.answer === "at" ? "in" : "at").ok).toBe(false);
      }
    }
  });
  it("câu trong phần luyện không trùng nguyên văn đáp án bài tập của cùng chuyên đề và bài ôn tập", () => {
    for (const b of BOOKS) for (const [key, lab] of Object.entries(LABS)) {
      if (!key.startsWith(`${b.grade}/`)) continue;
      const t = b.topics.find((x) => `${b.grade}/${x.slug}` === key)!;
      const shown = [
        ...lab.puzzles.map((p) => p.answer.join(" ")), ...lab.contrasts.flatMap((c) => [c.a.en, c.b.en]),
        ...(DRILLS[b.grade] ?? []).map((x) => x.en.replace("___ ", x.answer === "none" ? "" : `${x.answer} `)),
        ...(lab.roles ? ROLES.map((r) => r.en) : []), ...(lab.deadline ? DEADLINES.map((x) => x.en) : []),
      ].map((s) => normalizeAnswer(plain(s)));
      for (const q of [...t.questions, ...b.stages.flatMap((s) => s.review.questions)]) for (const a of isChoice(q) ? [q.options.find((o) => o.id === q.answer)!.text] : q.accept) {
        expect(shown, q.id).not.toContain(normalizeAnswer(a));
        expect(shown, q.id).not.toContain(normalizeAnswer(q.prompt.replace("_____", a)));
      }
    }
  });
});
