import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import timings9 from "../../content/listening/timings.json";
import timings6 from "../../content/listening/timings-6.json";
import timings8 from "../../content/listening/timings-8.json";
import { buildClips, checkClip, clipKey, LISTEN_REVIEW_DAYS, listeningTopic, listenRef, lookupWord, namesIn, parseListenRef, pickDictation, spellNumbers, type ClipRow } from "@/lib/listening";
import { vocabSchedule } from "@/lib/vocab-topics";

const T = { ...timings9, ...timings6, ...timings8 } as unknown as Record<string, ClipRow[]>;
type Group = { part: string; transcript?: string; audioUrl?: string; instructions: string };
const groups = ["hsg9", "hsg8", "hsg6"].flatMap((dir) => readdirSync(`content/${dir}`).filter((f) => f.endsWith(".json")).map((f) => `content/${dir}/${f}`)).flatMap((f) => (JSON.parse(readFileSync(f, "utf8")).groups as Group[]).filter((g) => g.part === "LISTENING"));
const clipsOf = (g: Group) => buildClips(g.transcript!, T[clipKey(g.audioUrl!)!]);

describe("mốc câu của bài nghe", () => {
  it("đủ mọi bài nghe lớp 6, 8 và 9, lời khớp từng chữ với đề, mốc tăng dần và nằm trong file", () => {
    expect(groups.length).toBe(Object.keys(T).length);
    for (const g of groups) {
      const clips = clipsOf(g);
      expect(clips, g.audioUrl).not.toBeNull();
      const file = `public${g.audioUrl}`;
      expect(existsSync(file)).toBe(true);
      const seconds = (statSync(file).size * 8) / 56_000; // MP3 56 kb/s cố định
      for (const [i, c] of clips!.entries()) {
        expect(c.end - c.start, `${g.audioUrl} câu ${i + 1}`).toBeGreaterThan(0.3);
        if (i) expect(c.start, `${g.audioUrl} câu ${i + 1}`).toBeGreaterThan(clips![i - 1].end - 0.17);
      }
      expect(clips!.at(-1)!.end).toBeLessThan(seconds + 0.5);
      expect(clips!.at(-1)!.end).toBeGreaterThan(seconds - 1.5);
    }
  });
  it("lời bị sửa mà chưa làm lại mốc thì không mở", () => {
    const g = groups[0];
    expect(buildClips(g.transcript!.replace(/\w+\./, "changed."), T[clipKey(g.audioUrl!)!])).toBeNull();
    expect(buildClips(`${g.transcript}\nAnna: One more line.`, T[clipKey(g.audioUrl!)!])).toBeNull();
    expect(buildClips(null, undefined)).toBeNull();
  });
  it("bài nào cũng chọn được câu để chép, câu chưa nghe ra đứng trong danh sách", () => {
    for (const g of groups) {
      const clips = clipsOf(g)!;
      const picked = pickDictation(clips, new Set());
      expect(picked.length, g.audioUrl).toBeGreaterThanOrEqual(3);
      expect(new Set(picked).size).toBe(picked.length);
      for (const i of picked) expect(checkClip(clips[i].text, clips[i].text).correct).toBe(true);
    }
    const clips = clipsOf(groups[0])!;
    const hard = clips.findIndex((c) => c.text.split(" ").length < 4 || c.text.split(" ").length === 15);
    if (hard >= 0) expect(pickDictation(clips, new Set([hard]))).toContain(hard);
  });
});

describe("hàm của luyện nghe", () => {
  it("nhận số viết bằng chữ số", () => {
    expect(spellNumbers("8 people at 30, 21 and 0")).toBe("eight people at thirty, twenty-one and zero");
    expect(spellNumbers("1998, 10:30, 2.5, 300, 140, 20th, 2nd, 21st, 3pm")).toBe("1998, ten thirty, 2.5, three hundred, one hundred and forty, twentieth, second, twenty-first, 3pm");
    expect(checkClip("They start work at three in the morning.", "they start work at 3 in the morning").correct).toBe(true);
    const cafe = checkClip("The café is open.", "the cafe is open");
    expect([cafe.correct, cafe.words[1].text]).toEqual([true, "café"]);
    expect(checkClip("They start work at three in the morning.", "they start work at the morning").words.filter((w) => !w.ok).map((w) => w.text)).toEqual(["three", "in"]);
  });
  it("gợi ý tên riêng, không gợi ý từ thường đứng đầu câu hay tên ngày", () => {
    const clip = (text: string, speaker = "Sam") => ({ line: 0, speaker, text, start: 0, end: 1 });
    const clips = [clip("It's Clara Woods."), clip("Woods are nice on Saturday, Clara."), clip("Certainly. How many people?")];
    expect(namesIn(clips, 0)).toEqual(["Clara", "Woods"]);
    expect(namesIn(clips, 2)).toEqual([]);
    expect(namesIn(clips, 1)).not.toContain("Saturday");
    const school = [clip("Hillside Evening School."), clip("I study at Evening School on Mondays. Is Clara there? So did I. The end.")];
    expect(namesIn(school, 0)).toEqual(["Hillside", "Evening", "School"]);
    expect(namesIn(school, 1)).toEqual(["Evening", "School", "Clara"]);
  });
  it("từ rút gọn thì tra từ chính", () => {
    expect(["haven't", "I've", "can't", "won't", "Let's", "o'clock", "bakery"].map(lookupWord)).toEqual(["have", "I", "can", "will", "let", "o'clock", "bakery"]);
  });
  it("tên bài, mã kết quả, lịch nghe lại 2, 4, 7 ngày", () => {
    for (const g of groups) expect(listeningTopic(g.instructions).length).toBeGreaterThan(10);
    expect(listeningTopic("Em sẽ nghe cô giáo dặn học sinh. Hoàn thành phiếu.")).toBe("Cô giáo dặn học sinh");
    expect(parseListenRef(listenRef("HSG9-BD07-1", 3, 5))).toEqual({ id: "HSG9-BD07-1", correct: 3, total: 5 });
    expect(parseListenRef("x:1/0")).toBeNull();
    const a = (date: string, correct: number) => ({ date, correct, total: 5 });
    expect(vocabSchedule([a("2027-01-01", 1)], LISTEN_REVIEW_DAYS)?.due).toBe("2027-01-03");
    expect(vocabSchedule([a("2027-01-01", 1), a("2027-01-02", 5)], LISTEN_REVIEW_DAYS)).toMatchObject({ due: "2027-01-03", best: { correct: 5 } });
    expect(vocabSchedule([a("2027-01-01", 1), a("2027-01-03", 4)], LISTEN_REVIEW_DAYS)?.due).toBe("2027-01-07");
    expect(vocabSchedule([a("2027-01-01", 1), a("2027-01-03", 5), a("2027-01-07", 5), a("2027-01-14", 5)], LISTEN_REVIEW_DAYS)?.due).toBeNull();
  });
});
