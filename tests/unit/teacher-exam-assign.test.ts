import { describe, expect, it } from "vitest";
import { answersOpen, assignEditSchema, assignSchema, canShuffleOptions, canShuffleQuestions, cleanAnswers, deadlineOf, gradeAll, GRACE_MS, mergeAnswers, releaseBlockers, studentView, sumScore } from "@/lib/teacher-exam/assign";
import { fromLocalInput, toLocalInput } from "@/lib/teacher-exam/time";
import { blankGroup, blankQuestion, type ExamContent } from "@/lib/teacher-exam/model";

const SECRET = "BIMAT";
const q = (id: string, n: number, over = {}) => blankQuestion("MCQ", String(n), { id, prompt: `She ___ word${n}.`, options: [`one${n}`, `two${n}`, `three${n}`, `four${n}`], correct: [1], points: 1, explanation: SECRET, translation: SECRET, notes: [SECRET], ...over });
const file = "11111111-1111-4111-8111-111111111111";
const content: ExamContent = {
  notes: [SECRET],
  groups: [
    blankGroup("LANGUAGE", { id: "g1", title: "Ngữ pháp", questions: Array.from({ length: 10 }, (_, i) => q(`q${i + 1}`, i + 1)) }),
    blankGroup("READING", { id: "g2", passage: [{ kind: "text", text: "Đoạn đọc" }], questions: [q("r1", 11), q("r2", 12), q("r3", 13)] }),
    blankGroup("LISTENING", { id: "g3", audioId: file, transcript: SECRET, questions: [q("l1", 14), q("l2", 15)] }),
    blankGroup("WRITING", { id: "g4", questions: [blankQuestion("TEXT", "16", { id: "t1", prompt: "Viết lại", accepted: ["He is tall", SECRET], points: 2 }), blankQuestion("ESSAY", "17", { id: "e1", prompt: "Viết đoạn", sample: SECRET, rubric: SECRET, points: 3 }), blankQuestion("SPEAKING", "18", { id: "s1", prompt: "Nói", sample: SECRET, points: 2 })] }),
  ],
};

describe("Đề gửi cho học sinh", () => {
  it("không có đáp án, giải thích, bài mẫu, tiêu chí, lời bài nghe, ghi chú, mã file nghe", () => {
    const raw = JSON.stringify(studentView(content, { seed: 7, shuffleQuestions: true, shuffleOptions: true }));
    expect(raw).not.toContain(SECRET);
    for (const k of ["correct", "accepted", "explanation", "sample", "rubric", "transcript", "translation", "audioId", "notes", file]) expect(raw).not.toContain(k);
  });
  it("đảo câu chỉ trong nhóm câu độc lập; bài đọc, bài nghe giữ thứ tự; chọn theo vị trí gốc nên chấm vẫn đúng", () => {
    let moved = 0;
    for (let seed = 1; seed <= 200; seed++) {
      const v = studentView(content, { seed, shuffleQuestions: true, shuffleOptions: true });
      expect(v.map((g) => g.id)).toEqual(["g1", "g2", "g3", "g4"]);
      expect(v[1].questions.map((x) => x.id)).toEqual(["r1", "r2", "r3"]);
      expect(v[2].questions.map((x) => x.id)).toEqual(["l1", "l2"]);
      expect(v[3].questions.map((x) => x.id)).toEqual(["t1", "e1", "s1"]);
      expect(v[1].passage).toEqual(content.groups[1].passage);
      expect([...v[0].questions.map((x) => x.id)].sort()).toEqual([...content.groups[0].questions.map((x) => x.id)].sort());
      if (v[0].questions[0].id !== "q1") moved++;
      // Học sinh tìm phương án đúng theo CHỮ, gửi vị trí gốc `i`
      const given = Object.fromEntries(v.slice(0, 3).flatMap((g) => g.questions).map((x) => [x.id, [x.options.find((o) => o.text.startsWith("two"))!.i]]));
      const marks = gradeAll(content, given);
      expect(Object.keys(given).every((id) => marks[id].right)).toBe(true);
    }
    expect(moved).toBeGreaterThan(100);
  });
  it("cùng hạt giống thì cùng thứ tự; tắt đảo thì giữ nguyên", () => {
    const o = { seed: 99, shuffleQuestions: true, shuffleOptions: true };
    expect(studentView(content, o)).toEqual(studentView(content, o));
    const same = studentView(content, { seed: 99, shuffleQuestions: false, shuffleOptions: false });
    expect(same[0].questions.map((x) => x.id)).toEqual(content.groups[0].questions.map((x) => x.id));
    expect(same[0].questions[0].options.map((x) => x.i)).toEqual([0, 1, 2, 3]);
  });
  it.each([
    [["Both A and B", "x", "y", "z"], "He ___."], [["All of the above", "x", "y", "z"], "He ___."], [["True", "False"], "He is tall."], [["A", "B", "C", "D"], "Find the mistake: (A) He (B) go (C) to (D) school."],
    [["He", "go", "to school", "now"], "He go to school now"],
  ])("không đảo phương án %j", (options, prompt) => {
    const x = q("x", 1, { options, prompt });
    expect(canShuffleOptions(x, blankGroup("LANGUAGE", { questions: [x] }))).toBe(false);
  });
  it("phương án thường thì đảo được; câu nhắc câu khác thì không đảo câu", () => {
    const x = q("x", 1, { options: ["a book", "an apple", "a pen", "the desk"] });
    expect(canShuffleOptions(x, blankGroup("LANGUAGE", { questions: [x] }))).toBe(true);
    expect(canShuffleQuestions(blankGroup("LANGUAGE", { questions: [q("a", 1), q("b", 2, { prompt: "In question 1, the word means ___" })] }))).toBe(false);
  });
});

describe("Chấm điểm", () => {
  it("bỏ câu lạ, phương án lạ; null xóa câu trả lời", () => {
    const c = cleanAnswers(content, { q1: [1, 1, 9, "x"], t1: "  ", e1: "bài", s1: "x", la: [1], __proto__: [1] });
    expect(c).toEqual({ q1: [1], t1: null, e1: "bài" });
    expect(mergeAnswers({ t1: "a", q2: [0] }, c)).toEqual({ q2: [0], q1: [1], e1: "bài" });
  });
  it("tự luận đã viết thì chờ chấm, bỏ trống thì 0 điểm; điểm tay thay điểm máy", () => {
    const marks = gradeAll(content, { q1: [1], q2: [0], t1: "he is tall", e1: "My essay" });
    expect(marks.q1).toEqual({ right: true, points: 1 });
    expect(marks.q2).toEqual({ right: false, points: 0 });
    expect(marks.t1.points).toBe(2);
    expect(marks.e1.right).toBeNull();
    expect(marks.s1.right).toBe(false);
    expect(sumScore(marks, {})).toEqual({ score: 3, pending: 1 });
    expect(sumScore(marks, { e1: { points: 2.5 }, q2: { points: 0.25 } })).toEqual({ score: 5.75, pending: 0 });
    expect(gradeAll(content, {}, new Set(["s1"])).s1.right).toBeNull();
  });
});

describe("Thời hạn và công bố đáp án", () => {
  const now = Date.now();
  const at = (ms: number) => new Date(now + ms);
  const base = { mode: "TEST", revealWhen: "MANUAL", revealedAt: null, dueAt: null, closedAt: null, maxAttempts: 2 };
  it("giáo viên quyết định lúc công bố", () => {
    expect(answersOpen(base, 2, now)).toBe(false);
    expect(answersOpen({ ...base, closedAt: at(-1) }, 2, now)).toBe(false);
    expect(answersOpen({ ...base, revealedAt: at(-1) }, 0, now)).toBe(true);
  });
  it("sau hạn nộp: tính cả thời gian nhận bài muộn", () => {
    const a = { ...base, revealWhen: "AFTER_DUE", dueAt: at(-GRACE_MS + 1000) };
    expect(answersOpen(a, 1, now)).toBe(false);
    expect(answersOpen({ ...a, dueAt: at(-GRACE_MS - 1000) }, 1, now)).toBe(true);
    expect(answersOpen({ ...a, dueAt: null }, 1, now)).toBe(false);
  });
  it("kiểm tra còn lượt thì chưa mở, tự luyện thì mở ngay", () => {
    const a = { ...base, revealWhen: "AFTER_SUBMIT" };
    expect(answersOpen(a, 1, now)).toBe(false);
    expect(answersOpen(a, 2, now)).toBe(true);
    expect(answersOpen({ ...a, maxAttempts: null }, 9, now)).toBe(false);
    expect(answersOpen({ ...a, mode: "PRACTICE" }, 1, now)).toBe(true);
  });
  it("hạn của một lượt là mốc đến trước", () => {
    expect(deadlineOf(at(0), 45, at(60_000))).toEqual(at(60_000));
    expect(deadlineOf(at(0), 1, at(600_000))).toEqual(at(60_000));
    expect(deadlineOf(at(0), null, null)).toBeNull();
  });
  it("giờ nhập là giờ Việt Nam", () => {
    expect(fromLocalInput("2027-01-05T08:00")).toBe("2027-01-05T01:00:00.000Z");
    expect(toLocalInput("2027-01-05T01:00:00.000Z")).toBe("2027-01-05T08:00");
    expect(fromLocalInput("")).toBeNull();
  });
  it("hạn trống là không có hạn, không phải năm 1970", () => {
    const l = { durationMinutes: null, maxAttempts: null, opensAt: null, dueAt: null, revealWhen: "AFTER_SUBMIT" as const };
    expect(assignEditSchema.parse(l).dueAt).toBeNull();
    expect(assignSchema.parse({ ...l, clientKey: file, classIds: [file], mode: "PRACTICE" }).opensAt).toBeNull();
    expect(assignEditSchema.safeParse({ ...l, revealWhen: "AFTER_DUE" }).success).toBe(false);
  });
});

describe("Điều kiện giao đề", () => {
  it("báo rõ điều còn thiếu", () => {
    const c: ExamContent = { notes: [], groups: [blankGroup("LANGUAGE", { questions: [q("a", 1, { points: 10 })] })] };
    expect(releaseBlockers(c, { title: "Đề", scale: 10 })).toEqual([]);
    expect(releaseBlockers(c, { title: "", scale: 10 })).toEqual(["Đề chưa có tên."]);
    expect(releaseBlockers(c, { title: "Đề", scale: 20 })[0]).toContain("Tổng điểm");
    c.groups[0].questions[0].correct = [];
    expect(releaseBlockers(c, { title: "Đề", scale: 10 })[0]).toContain("câu 1");
    expect(releaseBlockers({ notes: [], groups: [] }, { title: "Đề", scale: 10 })).toEqual(["Đề chưa có câu hỏi nào."]);
  });
});
