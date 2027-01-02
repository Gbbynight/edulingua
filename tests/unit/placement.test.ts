import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import blocks from "../../content/placement/blocks.json";
import { PLACEMENT_SKILLS, bandOf, gradePlacement, gradeStage, nextStage, publicPlacement, startGrade, type PlacementAnswers, type PlacementItem, type PlacementStage, type PlacementTest } from "@/lib/placement";
import { normalizeText } from "@/lib/grading";

const B = blocks as unknown as (PlacementTest & { grade: number; form: string })[];
const right = (i: PlacementItem) => (i.kind === "MCQ" ? i.answer.correctIndex! : i.answer.accepted![0]);
const stageTest = (grades: number[], form = "A"): PlacementTest => {
  const bs = grades.map((g) => B.find((b) => b.grade === g && b.form === form)!);
  return { version: 2, form, stages: grades.map((grade) => ({ grade })), groups: bs.flatMap((b) => b.groups), items: bs.flatMap((b) => b.items.map((i) => ({ ...i, grade: b.grade }))) };
};
/** Làm đúng hết các lớp tới `level`, bỏ trống phần trên. */
const pupil = (t: PlacementTest, level: number): PlacementAnswers => Object.fromEntries(t.items.filter((i) => i.grade! <= level).map((i) => [i.id, right(i)]));

describe("bộ câu đầu vào", () => {
  it("8 chặng (lớp 6–9 × 2 đề), mỗi chặng 18 câu đủ 6 kỹ năng; mã và câu không trùng", () => {
    expect(B.map((b) => `${b.grade}${b.form}`)).toEqual(["6A", "6B", "7A", "7B", "8A", "8B", "9A", "9B"]);
    for (const b of B) {
      const n = Object.fromEntries(PLACEMENT_SKILLS.map((s) => [s, b.items.filter((i) => i.skill === s).length]));
      expect(n).toEqual({ VOCABULARY: 3, GRAMMAR: 4, PRONUNCIATION: 2, READING: 3, LISTENING: 3, WRITING: 3 });
    }
    const all = B.flatMap((b) => b.items);
    expect(new Set(all.map((i) => i.id)).size).toBe(144);
    expect(new Set(all.map((i) => i.prompt + JSON.stringify(i.options ?? ""))).size).toBe(144);
  });
  it("mỗi câu có đáp án hợp lệ và lời giải; đáp án đúng rải đều bốn vị trí", () => {
    const at = [0, 0, 0, 0];
    for (const i of B.flatMap((b) => b.items)) {
      expect(i.explanationVi, i.id).toBeTruthy();
      if (i.kind === "MCQ") {
        expect(new Set(i.options).size, i.id).toBe(4);
        at[i.answer.correctIndex!]++;
      } else for (const a of i.answer.accepted!) expect(normalizeText(a), i.id).not.toBe("");
    }
    expect(Math.max(...at) - Math.min(...at)).toBeLessThanOrEqual(8);
  });
  it("câu đọc, nghe gắn đúng bài; bài nghe có file tiếng", () => {
    for (const b of B) {
      for (const i of b.items.filter((x) => x.skill === "READING" || x.skill === "LISTENING")) expect(b.groups.find((g) => g.id === i.groupId)?.skill).toBe(i.skill);
      const g = b.groups.find((x) => x.skill === "LISTENING")!;
      expect(g.transcript).toBeTruthy();
      expect(existsSync(`public${g.audioUrl}`), g.audioUrl!).toBe(true);
    }
  });
});

describe("chọn chặng và kết luận mức lớp", () => {
  const run = (own: number | null, level: number) => {
    const stages: PlacementStage[] = [];
    let g = startGrade(own);
    for (;;) {
      stages.push({ grade: g, passed: g <= level });
      const r = nextStage(stages);
      if ("level" in r) return { level: r.level, n: stages.length, grades: stages.map((s) => s.grade) };
      g = r.next;
    }
  };
  it("học sinh ở mọi mức, từ mọi lớp, đều được kết luận đúng mức, không lặp chặng", () => {
    for (const own of [6, 7, 8, 9, null])
      for (const level of [5, 6, 7, 8, 9]) {
        const r = run(own, level);
        expect(r.level, `lớp ${own}, mức ${level}`).toBe(level);
        expect(new Set(r.grades).size).toBe(r.n);
        expect(r.n).toBeLessThanOrEqual(4);
      }
    expect(run(7, 7).grades).toEqual([7, 8]);
    expect(run(8, 7).grades).toEqual([8, 7]);
  });
  it("kết quả các chặng đổi khi bỏ qua phần Nghe vẫn kết luận được", () => {
    for (const a of [true, false]) for (const b of [true, false]) for (const c of [true, false]) for (const d of [true, false]) {
      const all = [6, 7, 8, 9].map((grade, k) => ({ grade, passed: [a, b, c, d][k] }));
      expect(nextStage(all)).toHaveProperty("level");
    }
  });
  it("lớp ngoài 6–9 hoặc chưa rõ lớp vẫn có chặng bắt đầu", () => {
    expect([null, 3, 6, 9, 10].map(startGrade)).toEqual([7, 6, 6, 9, 9]);
  });
  it("vững một lớp khi đúng từ 60% (11/18 đạt, 10/18 chưa)", () => {
    const t = stageTest([7]);
    const some = (n: number) => Object.fromEntries(t.items.slice(0, n).map((i) => [i.id, right(i)]));
    expect(gradeStage(t, 7, some(11))).toMatchObject({ correct: 11, total: 18, percent: 61, passed: true });
    expect(gradeStage(t, 7, some(10))).toMatchObject({ correct: 10, passed: false });
    expect(gradeStage(t, 7, {})).toMatchObject({ correct: 0, passed: false });
  });
});

describe("bản công khai", () => {
  it("đang làm: chỉ có câu của chặng hiện tại, không có đáp án, lời giải, lời thoại, mức lớp", () => {
    const t = stageTest([7, 8]);
    t.stages![0] = gradeStage(t, 7, pupil(t, 7));
    const pub = publicPlacement(t);
    expect(pub.items).toHaveLength(18);
    expect(pub.items.every((i) => i.id.startsWith("p8A"))).toBe(true);
    expect(pub.groups.map((g) => g.id)).toEqual(["p8A-read", "p8A-listen"]);
    expect(pub.groups[1]).toMatchObject({ isListening: true, hasAudioFile: true, maxPlays: 2 });
    const json = JSON.stringify(pub);
    for (const k of ["correctIndex", "accepted", "explanationVi", "transcript", "passed", "roof of her block"]) expect(json).not.toContain(k);
  });
});

describe("hồ sơ cuối bài", () => {
  it("mức lớp, bảng kỹ năng × lớp, thanh kỹ năng chỉ tính tới lớp đang học", () => {
    const t = stageTest([7, 8]);
    const { profile, results } = gradePlacement(t, pupil(t, 7), [], 7);
    expect(profile).toMatchObject({ gradeLevel: 7, ownGrade: 7, vocabLevel: "A2", hsgReady: false, correct: 18, total: 36, focus: [] });
    expect(profile.stages).toEqual([{ grade: 7, correct: 18, total: 18, percent: 100, passed: true }, { grade: 8, correct: 0, total: 18, percent: 0, passed: false }]);
    expect(profile.skills.find((s) => s.skill === "GRAMMAR")).toMatchObject({ correct: 4, total: 4, band: "STRONG" });
    expect(profile.grid).toContainEqual({ skill: "GRAMMAR", grade: 8, correct: 0, total: 4 });
    expect(results).toHaveLength(36);
  });
  it("lớp 9 đạt cao → sẵn sàng đề học sinh giỏi; chưa vững lớp 6 → mức 5", () => {
    const nine = stageTest([9]);
    expect(gradePlacement(nine, pupil(nine, 9), [], 9).profile).toMatchObject({ gradeLevel: 9, hsgReady: true, vocabLevel: "B1" });
    const six = stageTest([6]);
    const low = gradePlacement(six, {}, [], 6).profile;
    expect(low).toMatchObject({ gradeLevel: 5, hsgReady: false, vocabLevel: null, correct: 0 });
    expect(low.skills.every((s) => s.percent === 0 && s.band === "WEAK")).toBe(true);
  });
  it("bỏ qua phần Nghe: không chấm, không tính vào tổng, ghi rõ", () => {
    const t = stageTest([6, 7]);
    const { profile, results } = gradePlacement(t, pupil(t, 6), ["LISTENING"], 6);
    expect(results.some((r) => r.skill === "LISTENING")).toBe(false);
    expect(profile).toMatchObject({ gradeLevel: 6, skipped: ["LISTENING"], total: 30 });
    expect(profile.stages![0].total).toBe(15);
  });
  it("câu điền chấp nhận viết hoa, dấu câu, thừa khoảng trắng", () => {
    const t = stageTest([6]);
    const w = t.items.find((i) => i.id === "p6A-wri3")!;
    const ok = (given: string) => gradePlacement(t, { [w.id]: given }, [], 6).results.find((r) => r.id === w.id)!.correct;
    expect(ok("  my brother doesn’t  like fish. ")).toBe(true);
    expect(ok("My brother don't like fish")).toBe(false);
  });
  it("viết lại câu: chép cả câu, dạng rút gọn hay chỉ phần tiếp theo đều đúng", () => {
    const ok = (id: string, given: string) => {
      const t = stageTest([Number(id[1])], id[2]);
      return gradeStage(t, Number(id[1]), { [id]: given }).correct === 1;
    };
    expect(ok("p7B-wri2", "Tom's brother isn't as tall as Tom.")).toBe(true);
    expect(ok("p7A-wri2", "It's two kilometres from my house to my school.")).toBe(true);
    expect(ok("p9A-wri1", "I've learnt English for 5 years")).toBe(true);
    expect(ok("p9A-wri1", "learned English for five years")).toBe(true);
    expect(ok("p7B-wri1", "However he still finished his homework")).toBe(true);
    expect(ok("p9A-wri1", "learned English since five years")).toBe(false);
  });
  it("tài khoản chưa ghi lớp: không khẳng định em đang học lớp nào", () => {
    const t = stageTest([7, 8]);
    expect(gradePlacement(t, pupil(t, 7), [], null).profile).not.toHaveProperty("ownGrade");
  });
  it("dải đánh giá", () => {
    expect([49, 50, 79, 80].map(bandOf)).toEqual(["WEAK", "OK", "OK", "STRONG"]);
  });
});
