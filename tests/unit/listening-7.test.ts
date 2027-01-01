import { readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import timings from "../../content/listening/timings-7.json";
import glossary from "../../content/listening/glossary-7.json";
import shared from "../../content/listening/glossary.json";
import senses from "../../content/listening/senses-7.json";
import { importExamSchema } from "@/lib/exam-import";
import { buildClips, checkClip, clipKey, listeningTopic, lookupWord, nameKind, pickDictation, type ClipRow } from "@/lib/listening";
import { lookupCandidates } from "@/lib/story-text";
import { resolveWord } from "@/lib/word-lookup";

/** Phần Nghe của 100 Bộ đề lớp 7: 2 bài, 10 câu, soạn bằng content/hsg7/src/listening7.py, file nghe và mốc câu bằng make_audio.py. */
const T = timings as unknown as Record<string, ClipRow[]>;
const exams = readdirSync("content/hsg7").filter((f) => f.endsWith(".json")).map((f) => importExamSchema.parse(JSON.parse(readFileSync(`content/hsg7/${f}`, "utf8"))));
const groups = exams.flatMap((e) => e.groups.filter((g) => g.part === "LISTENING"));
const clipsOf = (g: (typeof groups)[number]) => buildClips(g.transcript!, T[clipKey(g.audioUrl!)!]);
const HEADWORDS = new Set((JSON.parse(readFileSync("src/server/db/seed-data/oxford3000.json", "utf8")) as { headword: string }[]).map((e) => e.headword.toLowerCase()));
const look = (w: string, name?: Parameters<typeof resolveWord>[1]) => resolveWord(w, name, async (q) => (HEADWORDS.has(q.toLowerCase()) ? q : null));

describe.each(exams.map((e) => [e.code, e] as const))("phần Nghe %s", (code, exam) => {
  const [a, b] = exam.groups;
  it("một bài chọn đáp án, một bài điền từ; có file nghe, được nghe hai lần", () => {
    expect(a.questions.map((q) => q.type)).toEqual(Array(5).fill("MCQ"));
    expect(b.questions.map((q) => q.type)).toEqual(Array(5).fill("TEXT"));
    for (const [i, g] of [a, b].entries()) {
      expect(g.audioUrl).toBe(`/audio/hsg7/${code}-${i + 1}.mp3`);
      expect(g.maxPlays).toBe(2);
      expect(listeningTopic(g.instructions).length).toBeGreaterThan(10);
      expect(g.transcript!.replace(/^[^:]+: /gm, "")).not.toMatch(/\d/); // số viết bằng chữ để giọng máy đọc đúng
    }
  });
  it("dẫn chứng có trong lời; từ cần điền nghe được trong bài, chỉ một từ hoặc một số", () => {
    for (const g of [a, b]) {
      const said = g.transcript!.replace(/^[^:]+: /gm, "").replace(/\n/g, " ").toLowerCase();
      for (const q of g.questions) for (const part of q.whyCorrect!.replace(/[“”]/g, "").split("…")) expect(said, q.prompt).toContain(part.trim().toLowerCase().replace(/[.,]$/, ""));
      if (g === b) for (const q of g.questions) {
        expect(said, q.prompt).toMatch(new RegExp(`\\b${q.accepted![0]}\\b`, "i"));
        expect(q.accepted!.every((x) => !x.includes(" ") || q.accepted!.includes(x.replace(/ /g, "-"))), q.prompt).toBe(true);
        expect(q.prompt.split("___"), q.prompt).toHaveLength(2);
      }
    }
  });
  it("đáp án trắc nghiệm không dồn vào một vị trí", () => {
    for (const k of [0, 1, 2, 3]) expect(a.questions.filter((q) => q.correctIndex === k).length).toBeLessThanOrEqual(2);
  });
});

describe("bài nghe lớp 7 ở mục Luyện nghe 6 bước", () => {
  it("đủ 200 bài; lời khớp từng chữ với đề, mốc tăng dần và nằm trong file nghe", () => {
    expect(groups).toHaveLength(200);
    expect(Object.keys(T).sort()).toEqual(groups.map((g) => clipKey(g.audioUrl!)!).sort());
    for (const g of groups) {
      const clips = clipsOf(g)!;
      expect(clips, g.audioUrl).not.toBeNull();
      const seconds = (statSync(`public${g.audioUrl}`).size * 8) / 56_000; // MP3 56 kb/s cố định
      for (const [i, c] of clips.entries()) {
        expect(c.end - c.start, `${g.audioUrl} ${c.text}`).toBeGreaterThan(0.3);
        // Đọc chậm, rõ; giọng máy nuốt hoặc lặp chữ thì tốc độ lệch hẳn
        if (c.text.length > 15) expect(c.text.length / (c.end - c.start), `${g.audioUrl} ${c.text}`).toBeLessThan(20);
        if (i) expect(c.start, `${g.audioUrl} câu ${i + 1}`).toBeGreaterThan(clips[i - 1].end);
      }
      expect(Math.abs(seconds - clips.at(-1)!.end - 0.5), g.audioUrl).toBeLessThan(0.6);
      expect(pickDictation(clips, new Set()).length, g.audioUrl).toBeGreaterThanOrEqual(3);
      for (const i of pickDictation(clips, new Set())) expect(checkClip(clips[i].text, clips[i].text).correct).toBe(true);
    }
  });
  it("chạm từ nào cũng có nghĩa, hoặc được báo là tên riêng", async () => {
    const miss = new Set<string>(), names = new Set<string>();
    for (const g of groups) {
      const clips = clipsOf(g)!;
      for (const [i, c] of clips.entries()) for (const [j, raw] of c.text.split(" ").entries()) {
        const shown = raw.replace(/^\P{L}+|\P{L}+$/gu, "");
        if (!shown) continue;
        const w = lookupWord(shown), r = await look(w, nameKind(clips, i, j, w));
        if (!r.entry && !r.extra) miss.add(`${w} (${c.text})`);
        if (r.extra?.meaning === "Tên riêng trong bài") names.add(w);
      }
    }
    expect([...miss]).toEqual([]);
    expect([...names].sort()).toMatchSnapshot();
  });
  it("bảng nghĩa lớp 7 không trùng từ điển, đủ phiên âm", async () => {
    for (const [w, [pos, ipa, meaning]] of Object.entries(glossary)) {
      expect(HEADWORDS.has(w.toLowerCase()) && lookupCandidates(w).includes(w.toLowerCase()), w).toBe(false);
      expect(pos && meaning, w).toBeTruthy();
      expect(ipa, w).toMatch(/^\/[^/]+\/$/);
      expect(w in shared, w).toBe(false); // không đè nghĩa của từ dùng cho lớp 9
    }
    for (const w of Object.keys(senses)) expect((await look(w)).sense, w).toBeTruthy();
  });
});
