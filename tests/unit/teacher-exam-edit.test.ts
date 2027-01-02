import { describe, expect, it } from "vitest";
import * as E from "@/lib/teacher-exam/edit";
import { allQuestions, blankGroup, blankQuestion, examContentSchema, type ExamContent } from "@/lib/teacher-exam/model";

const make = (): ExamContent => ({
  notes: [],
  groups: [
    blankGroup("LANGUAGE", { id: "g1", questions: [blankQuestion("MCQ", "1", { id: "a", prompt: "one", options: ["x", "y"], correct: [1], points: 1 }), blankQuestion("MCQ", "2", { id: "b", prompt: "two", options: ["z", "t"], correct: [0], points: 1 })] }),
    blankGroup("WRITING", { id: "g2", questions: [blankQuestion("TEXT", "3", { id: "c", prompt: "three", accepted: ["k"] })] }),
  ],
});
const ids = (c: ExamContent) => c.groups.map((g) => g.questions.map((q) => q.id));
const find = (c: ExamContent, id: string) => allQuestions(c).find((q) => q.id === id)!;

describe("Sửa đề", () => {
  it("nhân đôi, xóa, không làm đổi bản cũ (để hoàn tác)", () => {
    const c = make(), before = JSON.stringify(c);
    const d = E.duplicateQuestion(c, "a");
    expect(find(d.content, d.id)).toMatchObject({ number: "4", prompt: "one", correct: [1] });
    expect(ids(E.removeQuestion(c, "b"))).toEqual([["a"], ["c"]]);
    expect(JSON.stringify(c)).toBe(before);
  });
  it("chuyển lên, xuống, sang phần bên cạnh", () => {
    const c = make();
    expect(ids(E.moveQuestion(c, "b", -1))).toEqual([["b", "a"], ["c"]]);
    expect(ids(E.moveQuestion(c, "b", 1))).toEqual([["a"], ["b", "c"]]);
    expect(ids(E.moveQuestion(c, "c", -1))).toEqual([["a", "b", "c"], []]);
    expect(ids(E.moveQuestion(c, "a", -1))).toEqual(ids(c));
    expect(ids(E.moveGroup(c, "g2", -1))).toEqual([["c"], ["a", "b"]]);
  });
  it("gộp hai câu rồi tách lại", () => {
    const m = E.mergeWithPrevious(make(), "b");
    expect(find(m, "a")).toMatchObject({ prompt: "one\ntwo", options: ["x", "y", "z", "t"], correct: [1, 2], type: "MULTI", points: 2 });
    expect(ids(m)).toEqual([["a"], ["c"]]);
    examContentSchema.parse(m);
  });
  it("tách câu bị dính: câu sau nằm trong phương án D", () => {
    const c = E.patchQuestion(make(), "a", (q) => ({ ...q, options: ["x", "y\n5. Next one ______ here.", "p", "r"] }));
    const lines = E.splitLines(find(c, "a"));
    expect(lines.map((l) => l.text)).toEqual(["one", "x", "y", "5. Next one ______ here.", "p", "r"]);
    const s = E.splitQuestion(c, "a", 3)!;
    expect(find(s.content, "a")).toMatchObject({ options: ["x", "y"], correct: [1] });
    expect(find(s.content, s.id)).toMatchObject({ number: "5", prompt: "Next one ______ here.", options: ["p", "r"], correct: [] });
    expect(E.splitQuestion(c, "a", 0)).toBeNull();
  });
  it("đổi dạng câu giữ nội dung; bỏ phương án thì đáp án dời theo", () => {
    const q = find(make(), "a");
    const t = E.changeType(q, "TEXT");
    expect(t).toMatchObject({ type: "TEXT", accepted: ["y"], options: ["x", "y"] });
    expect(E.changeType(t, "MCQ")).toMatchObject({ options: ["x", "y"], correct: [1] });
    expect(E.removeOption(q, 0)).toMatchObject({ options: ["y"], correct: [0] });
    expect(E.toggleCorrect(E.changeType(q, "MULTI"), 0).correct).toEqual([0, 1]);
  });
  it("đánh lại số, so sánh không phụ thuộc thứ tự khóa", () => {
    expect(allQuestions(E.renumber(E.removeQuestion(make(), "a"))).map((q) => q.number)).toEqual(["1", "2"]);
    expect(E.sameJson({ a: 1, b: { c: 2, d: undefined } }, { b: { c: 2 }, a: 1 })).toBe(true);
    expect(E.sameJson({ a: [1, 2] }, { a: [2, 1] })).toBe(false);
  });
});
