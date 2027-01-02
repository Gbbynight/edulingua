import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import timings9 from "../../content/listening/timings.json";
import timings6 from "../../content/listening/timings-6.json";
import timings8 from "../../content/listening/timings-8.json";
import senses9 from "../../content/listening/senses.json";
import senses6 from "../../content/listening/senses-6.json";
import senses8 from "../../content/listening/senses-8.json";
import sensesMindMap from "../../content/listening/senses-mind-map.json";
import glossary9 from "../../content/listening/glossary.json";
import glossary6 from "../../content/listening/glossary-6.json";
import glossary8 from "../../content/listening/glossary-8.json";
import { buildClips, clipKey, lookupWord, nameKind, type ClipRow, type NameKind } from "@/lib/listening";
import { lookupCandidates } from "@/lib/story-text";
import { alsoNote, irregularForm, numberMeaning } from "@/lib/word-forms";
import { resolveWord } from "@/lib/word-lookup";
import MIND_MAP_WORDS from "@/server/db/seed-data/mind-map-words.json";

const senses = { ...sensesMindMap, ...senses9, ...senses6, ...senses8 }, glossary = { ...glossary9, ...glossary6, ...glossary8 };
const HEADWORDS = new Set((JSON.parse(readFileSync("src/server/db/seed-data/oxford3000.json", "utf8")) as { headword: string }[]).map((e) => e.headword.toLowerCase()));
const MIND_MAP = new Set(MIND_MAP_WORDS.map((w) => w.headword.toLowerCase()));
const search = async (q: string) => (HEADWORDS.has(q.toLowerCase()) || MIND_MAP.has(q.toLowerCase()) ? q : null);
const look = (w: string, name?: NameKind) => resolveWord(w, name, search);

describe("tra từ trong bài nghe", () => {
  it("chạm từ nào trong mọi bài nghe cũng có nghĩa, hoặc được báo là tên riêng", async () => {
    const miss = new Set<string>(), names = new Set<string>();
    const T = { ...timings9, ...timings6, ...timings8 } as unknown as Record<string, ClipRow[]>;
    const groups = ["hsg9", "hsg8", "hsg6"].flatMap((dir) => readdirSync(`content/${dir}`).filter((f) => f.endsWith(".json")).map((f) => `content/${dir}/${f}`)).flatMap((f) => (JSON.parse(readFileSync(f, "utf8")).groups as { part: string; transcript?: string; audioUrl?: string }[]).filter((g) => g.part === "LISTENING"));
    expect(groups.length).toBe(Object.keys(T).length);
    for (const g of groups) {
      const id = clipKey(g.audioUrl!)!, clips = buildClips(g.transcript!, T[id])!;
      for (const [i, c] of clips.entries())
        for (const [j, raw] of c.text.split(" ").entries()) {
          const shown = raw.replace(/^\P{L}+|\P{L}+$/gu, "");
          if (!shown) continue;
          const w = lookupWord(shown);
          const r = await look(w, nameKind(clips, i, j, w));
          if (!r.entry && !r.extra) miss.add(`${w} (${id}: ${c.text})`);
          if (r.extra?.meaning === "Tên riêng trong bài") names.add(w);
        }
    }
    expect([...miss]).toEqual([]);
    // Tên riêng đều là tên người, nơi chốn; từ thường lọt vào đây nghĩa là thiếu nghĩa
    expect([...names].sort()).toMatchSnapshot();
  });
  it("đưa dạng biến đổi về từ gốc, kèm ghi chú", async () => {
    expect(await look("made")).toEqual({ entry: "make", note: "“made” là quá khứ và phân từ hai (V3) của “make”." });
    expect((await look("Did")).note).toBe("“did” là quá khứ của “do”.");
    expect(await look("recognise")).toMatchObject({ entry: "recognize" });
    expect(await look("an")).toMatchObject({ entry: "a, an" });
    expect(await look("prettiest")).toMatchObject({ entry: "pretty" });
    expect(await look("bigger")).toMatchObject({ entry: "big" });
    expect(await look("wolves")).toMatchObject({ extra: { word: "wolf" } });
    expect(await look("left")).toMatchObject({ entry: "left", note: expect.stringContaining("leave") });
    expect(await look("found")).toMatchObject({ entry: "find" });
  });
  it("chọn đúng từ gốc khi bỏ đuôi ra được hai từ", async () => {
    const first = async (w: string) => (await look(w)).entry;
    expect(await Promise.all(["notes", "hated", "uses", "bees", "rides", "bites", "ones", "caring", "hoping", "buses", "goes", "planted"].map(first))).toEqual(["note", "hate", "use", "bee", "ride", "bite", "one", "caring", "hope", "bus", "go", "plant"]);
  });
  it("từ nhiều nghĩa hiện nghĩa dùng trong bài, không chỉ nghĩa ít gặp", async () => {
    const meaning = async (w: string) => (await look(w)).sense?.meaning;
    for (const [w, want] of [["rang", "gọi điện"], ["torn", "xé"], ["closes", "đóng"], ["rocks", "đá"], ["liked", "thích"], ["books", "sách"], ["lights", "đèn"], ["trainers", "giày"], ["shorts", "quần"], ["arms", "cánh tay"], ["means", "có nghĩa"], ["sticks", "dán"], ["crane", "sếu"], ["moving", "di chuyển"], ["harvest", "vụ"], ["hugged", "ôm"], ["don't", undefined], ["children's", undefined]] as const)
      if (want) expect(await meaning(w), w).toContain(want);
      else expect((await look(w)).entry, w).toBeTruthy();
    for (const w of Object.keys(senses)) expect((await look(w)).sense, w).toBeTruthy();
  });
  it("từ vào Từ điển theo mind map không làm mất nghĩa đã ghi cho bài nghe", () => {
    // So phần nghĩa đầu tiên; từ nào khác hẳn mà không có ở senses thì phải xem lại
    const words = (s: string) => new Set(s.toLowerCase().split(/[^\p{L}]+/u));
    const off = MIND_MAP_WORDS.filter((w) => Object.hasOwn(glossary, w.headword) && !Object.hasOwn(senses, w.headword)).filter((w) => ![...words(w.meaningVi)].some((x) => words((glossary as unknown as Record<string, string[]>)[w.headword][2]).has(x)));
    expect(off.map((w) => w.headword)).toEqual([]);
  });
  it("số, chữ cái, tên riêng", async () => {
    expect(["twenty-two", "Ninety-five", "ninth", "thirtieth", "twenty-first", "forty-first", "fortieth", "table"].map(numberMeaning)).toEqual(["số 22", "số 95", "số thứ tự 9; ngày 9 trong tháng", "số thứ tự 30; ngày 30 trong tháng", "số thứ tự 21; ngày 21 trong tháng", "số thứ tự 41", "số thứ tự 40", null]);
    expect(await look("S")).toEqual({ extra: { word: "S", meaning: "Chữ cái S" } });
    expect(await look("Olivia", "maybe")).toMatchObject({ extra: { meaning: "Tên riêng trong bài" } });
    expect(await look("Park", "sure")).toMatchObject({ entry: "park", note: "Ở đây từ này nằm trong tên riêng." });
    expect(await look("Bill", "person")).toEqual({ extra: { word: "Bill", meaning: "Tên riêng trong bài" } });
    expect(await look("A", "letter")).toEqual({ extra: { word: "A", meaning: "Chữ cái A" } });
    expect(await look("A")).toMatchObject({ entry: "a, an", note: "“a” dùng trước âm phụ âm: a book." });
    expect(await look("Miss")).toMatchObject({ extra: { meaning: expect.stringContaining("họ của phụ nữ") } });
    expect(await look("Polish", "sure")).toMatchObject({ extra: { word: "Polish", meaning: expect.stringContaining("Ba Lan") }, note: undefined });
    expect(await look("zzz")).toEqual({ note: undefined });
  });
  it("bảng nghĩa không trùng từ điển, đủ phiên âm; dạng biến đổi không che mục từ riêng", () => {
    for (const [w, [pos, ipa, meaning]] of Object.entries(glossary)) {
      if (w !== "Miss") expect(lookupCandidates(w).includes(w.toLowerCase()) && HEADWORDS.has(w.toLowerCase()), w).toBe(false);
      expect(pos && meaning, w).toBeTruthy();
      expect(ipa, w).toMatch(/^\/[^/]+\/$/);
    }
    const meant = new Set(["found", "thought"]); // trong bài hầu như luôn là find, think
    const hidden = [...HEADWORDS].filter((h) => irregularForm(h) && !meant.has(h));
    expect(hidden).toEqual([]);
    expect(alsoNote("toString")).toBeNull();
  });
});
