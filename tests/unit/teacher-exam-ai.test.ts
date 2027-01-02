import { describe, expect, it } from "vitest";
import { applyBulk, applySuggestion, bulkList, bulkSafe, contentFromStruct, differs, isStale, matrixOf, similarShell, verdict } from "@/lib/teacher-exam/ai/apply";
import { MAX_NEW_WITH_PASSAGE, SOURCE_NOTE, SOURCE_PASSAGE_NOTE, type Solve, type Suggestion } from "@/lib/teacher-exam/ai/model";
import { chunkJobs, findJobs, fmtUsd, hashOf, newHash, splitSource } from "@/lib/teacher-exam/ai/plan";
import { redactDeep } from "@/lib/teacher-exam/ai/redact";
import { overlap, probes } from "@/lib/teacher-exam/ai/similarity";
import { releaseBlockers } from "@/lib/teacher-exam/assign";
import { allQuestions, blankGroup, blankQuestion, type ExamContent, type Group, type Question } from "@/lib/teacher-exam/model";

const mcq = (n: number, over: Partial<Question> = {}) => blankQuestion("MCQ", String(n), { id: `m${n}`, prompt: `She ______ to school every day ${n}.`, options: ["go", "goes", "going", "gone"], points: 1, ...over });
const text = (n: number, over: Partial<Question> = {}) => blankQuestion("TEXT", String(n), { id: `t${n}`, prompt: `I ______ it ${n}.`, points: 1, ...over });
const exam = (...groups: Group[]): ExamContent => ({ notes: [], groups });
const solve = (over: Partial<Solve> = {}): Solve => ({ correct: [1], accepted: [], confident: true, issue: "NONE", issueNote: "", reason: "r", level: "TH", topic: "Thì hiện tại đơn", ...over });
const sug = (c: ExamContent, id: string, payload: Solve): Suggestion => {
  const g = c.groups.find((x) => x.questions.some((q) => q.id === id))!;
  return { id, target: id, kind: "SOLVE", state: "PENDING", hash: hashOf("SOLVE", g.questions.find((q) => q.id === id)!, g), payload };
};

describe("Chọn câu cho AI", () => {
  const g = blankGroup("LANGUAGE", { questions: [mcq(1, { correct: [1] }), mcq(2), mcq(3, { correct: [0], explanation: "có rồi" }), text(4, { accepted: ["do"] }), blankQuestion("ESSAY", "5", { id: "e5", prompt: "Write about your friend." })] });
  const ids = (t: Parameters<typeof findJobs>[1], c = exam(g)) => findJobs(c, t, null).jobs.map((j) => `${j.kind}:${j.target}`);
  it("mỗi nút chỉ đụng tới đúng câu còn thiếu", () => {
    expect(ids("ANSWER")).toEqual(["SOLVE:m2"]);
    expect(ids("EXPLAIN")).toEqual(["EXPLAIN:m1", "EXPLAIN:t4", "OPEN:e5"]);
    expect(ids("FILL")).toEqual(["EXPLAIN:m1", "EXPLAIN:m2", "EXPLAIN:t4", "OPEN:e5"]);
    expect(ids("CHECK")).toEqual(["SOLVE:m1", "SOLVE:m2", "SOLVE:m3", "SOLVE:t4"]);
  });
  it("câu có hình, bài nghe chưa có lời: báo không làm được, không gửi đi", () => {
    const img = "11111111-1111-4111-8111-111111111111";
    const c = exam(blankGroup("LANGUAGE", { questions: [mcq(1, { imageIds: [img] })] }), blankGroup("LISTENING", { questions: [mcq(2)] }), blankGroup("LISTENING", { transcript: "Hello", questions: [mcq(3)] }));
    const r = findJobs(c, "CHECK", null);
    expect(r.unable).toEqual(["m1", "m2"]);
    expect(r.jobs.map((j) => j.target)).toEqual(["m3"]);
  });
  it("chia lượt theo phần và theo mức tối đa; bài đọc đi trọn phần", () => {
    const many = blankGroup("LANGUAGE", { questions: Array.from({ length: 23 }, (_, i) => mcq(i + 1)) });
    const c = exam(many, blankGroup("READING", { questions: [mcq(40)] }));
    expect(chunkJobs(c, findJobs(c, "CHECK", null).jobs).map((x) => x.length)).toEqual([10, 10, 3, 1]);
    const shell = similarShell(exam(many, blankGroup("READING", { passage: [{ kind: "text", text: "Long text" }], questions: Array.from({ length: 12 }, (_, i) => mcq(50 + i)) })));
    expect(findJobs(shell, "SIMILAR", null).jobs.map((j) => j.ids.length)).toEqual([10, 10, 3, 12]);
    const big = similarShell(exam(blankGroup("READING", { passage: [{ kind: "text", text: "x" }], questions: Array.from({ length: MAX_NEW_WITH_PASSAGE + 1 }, (_, i) => mcq(i + 1)) })));
    expect(findJobs(big, "SIMILAR", null)).toMatchObject({ jobs: [], unable: expect.arrayContaining(["m1"]) });
  });
  it("đổi đáp án không làm mất kết quả soát, đổi câu hỏi thì có", () => {
    const q = mcq(1), grp = blankGroup("LANGUAGE", { questions: [q] });
    expect(hashOf("SOLVE", { ...q, correct: [2] }, grp)).toBe(hashOf("SOLVE", q, grp));
    expect(hashOf("EXPLAIN", { ...q, correct: [2] }, grp)).not.toBe(hashOf("EXPLAIN", q, grp));
    expect(hashOf("SOLVE", { ...q, prompt: "khác" }, grp)).not.toBe(hashOf("SOLVE", q, grp));
  });
});

describe("Giáo viên quyết định cuối cùng", () => {
  const c = exam(blankGroup("LANGUAGE", { questions: [mcq(1, { correct: [1] }), mcq(2, { correct: [3] }), mcq(3), text(4, { accepted: ["have done"] })] }));
  it("AI khác đáp án giáo viên: báo mâu thuẫn, không nhận hàng loạt", () => {
    expect(verdict(c, sug(c, "m1", solve()))).toBeNull();
    expect(verdict(c, sug(c, "m2", solve()))).toBe("CONFLICT");
    expect(bulkSafe(c, sug(c, "m2", solve()))).toBe(false);
    expect(verdict(c, sug(c, "m3", solve()))).toBe("OFFER");
    expect(bulkSafe(c, sug(c, "m3", solve()))).toBe(true);
    expect(bulkSafe(c, sug(c, "m3", solve({ confident: false })))).toBe(false);
    expect(verdict(c, sug(c, "m1", solve({ issue: "MANY_CORRECT" })))).toBe("DOUBT");
  });
  it("câu điền chữ: trùng một cách viết là khớp, không phân biệt hoa thường, dấu câu", () => {
    const q = allQuestions(c)[3];
    expect(differs(q, { correct: [], accepted: ["did", "Have done."] })).toBe(false);
    expect(differs(q, { correct: [], accepted: ["did"] })).toBe(true);
  });
  it("chỉ đổi đáp án khi áp dụng; câu đã sửa thì gợi ý hết hạn", () => {
    const s = sug(c, "m2", solve());
    expect(allQuestions(c)[1].correct).toEqual([3]);
    expect(allQuestions(applySuggestion(c, s))[1].correct).toEqual([1]);
    const edited = { ...c, groups: c.groups.map((g) => ({ ...g, questions: g.questions.map((q) => (q.id === "m2" ? { ...q, prompt: "Khác" } : q)) })) };
    expect(isStale(c, s)).toBe(false);
    expect(isStale(edited, s)).toBe(true);
    expect(matrixOf(edited, [s, sug(c, "m1", solve())])).toEqual({ total: 1, levels: [["TH", 1]], topics: [["Thì hiện tại đơn", 1]] });
  });
  it("lời giải khác đáp án giáo viên: nhận thì đổi cả hai; khớp thì giữ đáp án giáo viên", () => {
    const g = c.groups[0];
    const mk = (id: string, agree: boolean, correct: number[]): Suggestion => ({ id, target: id, kind: "EXPLAIN", state: "PENDING", hash: hashOf("EXPLAIN", g.questions.find((q) => q.id === id)!, g), payload: { agree, confident: true, issue: "NONE", issueNote: "", correct, accepted: [], reason: "", text: "Vì sao", translation: "" } });
    expect(verdict(c, mk("m1", true, [1]))).toBe("OFFER");
    expect(verdict(c, mk("m2", false, [1]))).toBe("CONFLICT");
    // Câu điền chữ: AI đồng ý thì không báo mâu thuẫn dù viết khác, và giữ nguyên đáp án giáo viên
    const t4 = mk("t4", true, []);
    (t4.payload as { accepted: string[] }).accepted = ["finished"];
    expect(verdict(c, t4)).toBe("OFFER");
    expect(allQuestions(applySuggestion(c, t4))[3].accepted).toEqual(["have done"]);
    expect(allQuestions(applySuggestion(c, mk("m2", false, [1])))[1]).toMatchObject({ correct: [1], explanation: "Vì sao" });
    expect(allQuestions(applySuggestion(c, mk("m1", true, [1])))[0]).toMatchObject({ correct: [1], explanation: "Vì sao" });
  });
});

describe("Nhận hàng loạt", () => {
  const g = blankGroup("LANGUAGE", { questions: [mcq(1), mcq(2, { correct: [1], explanation: "Cô tự viết" }), mcq(3)] });
  const c = exam(g);
  const ex = (id: string, correct: number[], over = {}): Suggestion => ({ id: `x${id}`, target: id, kind: "EXPLAIN", state: "PENDING", hash: hashOf("EXPLAIN", g.questions.find((q) => q.id === id)!, g), payload: { agree: true, confident: true, issue: "NONE", issueNote: "", correct, accepted: [], reason: "", text: `Đáp án đúng: ${correct}`, translation: "", ...over } });
  it("hai gợi ý khác đáp án cho một câu: không nhận cái nào; cùng đáp án: không lẫn lời giải", () => {
    expect(bulkList(c, [sug(c, "m1", solve()), ex("m1", [2])])).toEqual([]);
    const r = applyBulk(c, bulkList(c, [sug(c, "m1", solve()), ex("m1", [1])]));
    expect(allQuestions(r.content)[0]).toMatchObject({ correct: [1], explanation: "Đáp án đúng: 1" });
    expect(r.used.map((s) => s.kind)).toEqual(["EXPLAIN"]);
  });
  it("gợi ý khác nghi ngờ câu này hoặc nói đáp án khác thì không nhận hàng loạt, dù nó không chắc", () => {
    expect(bulkList(c, [sug(c, "m1", solve()), ex("m1", [2], { confident: false })])).toEqual([]);
    expect(bulkList(c, [sug(c, "m1", solve()), ex("m1", [1], { issue: "MANY_CORRECT" })])).toEqual([]);
  });
  it("điền đáp án xong, lời giải cùng đáp án vẫn dùng được; khác đáp án thì hết hiệu lực; bản dịch của giáo viên giữ nguyên", () => {
    const after = applySuggestion(c, sug(c, "m1", solve()));
    expect(isStale(after, ex("m1", [1]))).toBe(false);
    expect(isStale(after, ex("m1", [2]))).toBe(true);
    const t = exam({ ...g, questions: [{ ...g.questions[0], translation: "Cô dịch" }] });
    expect(allQuestions(applySuggestion(t, ex("m1", [1], { translation: "AI dịch" })))[0].translation).toBe("Cô dịch");
  });
  it("không thay chữ giáo viên đã viết; AI không chắc hoặc không có đáp án thì không nhận hàng loạt", () => {
    expect(bulkList(c, [ex("m2", [1]), ex("m3", [1], { confident: false }), ex("m1", [])])).toEqual([]);
    expect(verdict(c, ex("m3", [1], { issue: "AMBIGUOUS" }))).toBe("DOUBT");
  });
});

describe("Đề tương tự", () => {
  it("chỉ thay câu hỏi mà giữ bài đọc gốc: vẫn chưa giao được; câu nghe không có lời thì AI không soạn", () => {
    const s = similarShell(exam(blankGroup("READING", { passage: [{ kind: "text", text: "Original passage" }], questions: [mcq(1, { correct: [1] })] })));
    const gr = s.groups[0];
    const out = applySuggestion(s, { id: "x", target: "m1", kind: "NEW", state: "PENDING", hash: newHash(gr, ["m1"]), payload: { groupId: gr.id, instructions: null, passage: null, transcript: null, questions: [{ id: "m1", prompt: "New?", options: ["a", "b", "c", "d"], correct: [2], accepted: [], explanation: "", sample: "", rubric: "", notes: [] }], similar: [] } });
    expect(allQuestions(out)[0].notes).toEqual([SOURCE_PASSAGE_NOTE]);
    expect(releaseBlockers(out, { title: "Đề", scale: 1 }).join()).toContain("nguyên văn đề tham khảo");
    expect(findJobs(out, "SIMILAR", null).jobs).toHaveLength(1);
    const l = exam(blankGroup("LISTENING", { audioId: file, questions: [mcq(1), mcq(2)] }));
    expect(findJobs(l, "SIMILAR", { questionId: "m1" })).toEqual({ jobs: [], unable: ["m1"] });
    expect(findJobs(l, "SIMILAR", { groupId: l.groups[0].id }).jobs).toHaveLength(1);
  });
  const file = "11111111-1111-4111-8111-111111111111";
  const src = exam(blankGroup("LISTENING", { audioId: file, transcript: "Old script here", passage: [{ kind: "image", fileId: file }], questions: [mcq(1, { correct: [1], imageIds: [file], audioId: file })] }));
  it("bỏ hình, bài nghe; còn câu nguyên văn thì không giao được", () => {
    const s = similarShell(src);
    expect(s.groups[0]).toMatchObject({ audioId: null, passage: [] });
    expect(allQuestions(s)[0]).toMatchObject({ imageIds: [], audioId: null, notes: [SOURCE_NOTE], correct: [1] });
    expect(releaseBlockers(s, { title: "Đề", scale: 1 }).join()).toContain("nguyên văn đề tham khảo");
  });
  it("nhận câu mới: giữ số câu, điểm, mã câu; lời bài nghe mới thì bỏ file cũ", () => {
    const s = similarShell(src);
    const g = s.groups[0];
    const part: Suggestion = { id: "x", target: "m1", kind: "NEW", state: "PENDING", hash: newHash(g, ["m1"]), payload: { groupId: g.id, instructions: "New", passage: null, transcript: "New script", questions: [{ id: "m1", prompt: "New?", options: ["a", "b", "c", "d"], correct: [2], accepted: [], explanation: "", sample: "", rubric: "", notes: [] }], similar: [] } };
    expect(isStale(s, part)).toBe(false);
    const out = applySuggestion(s, part);
    expect(out.groups[0].transcript).toBe("New script");
    expect(allQuestions(out)[0]).toMatchObject({ id: "m1", number: "1", points: 1, prompt: "New?", correct: [2], notes: [] });
    expect(findJobs(out, "SIMILAR", null).jobs).toEqual([]);
  });
  it("đo độ giống", () => {
    const a = "My uncle has worked for this company since he left school.";
    expect(overlap(a, a)).toBe(1);
    expect(overlap("My uncle has worked for this company since he moved here.", a)).toBeGreaterThan(0.5);
    expect(overlap("The museum near our house opens at nine every morning.", a)).toBe(0);
    expect(overlap("ok", "ok")).toBe(1);
    expect(overlap("", "")).toBe(0);
    expect(probes(a)[0]).toBe("my uncle has worked for this");
  });
});

it("ghép các khúc cấu trúc, phần nối tiếp không tách đôi", () => {
  const q = (number: string) => ({ number, type: "TEXT" as const, prompt: `câu ${number}`, options: [], correct: [], accepted: [], notes: [] });
  const g = (continues: boolean, title: string, ...questions: ReturnType<typeof q>[]) => ({ continues, part: "LANGUAGE" as const, section: "", title, instructions: "", passage: "", questions });
  const c = contentFromStruct([{ groups: [g(false, "P1", q("1"))] }, { groups: [g(true, "", q("2")), g(false, "P2", q("3"))] }], exam(blankGroup("LANGUAGE", { questions: [text(1, { points: 0.5 })] })));
  expect(c.groups.map((x) => x.questions.map((y) => y.number))).toEqual([["1", "2"], ["3"]]);
  expect(allQuestions(c).map((x) => x.points)).toEqual([0.5, null, null]);
});
it("cắt bản gốc không mất dòng nào", () => {
  const lines = Array.from({ length: 400 }, (_, i) => (i % 5 ? `A. phương án dài dài dài ${i}` : `${i / 5 + 1}. Câu hỏi số ${i}`));
  const parts = splitSource(lines);
  expect(parts.length).toBeGreaterThan(1);
  expect(parts.join("\n")).toBe(lines.join("\n"));
  for (const p of parts.slice(1)) expect(p).toMatch(/^\d+\. /);
});
it("che thông tin cá nhân, không đụng chữ khác", () => {
  const r = redactDeep({ a: "Họ và tên: Nguyễn Văn An\nLớp: 8A", b: ["Gọi 0912 345 678 hoặc an.nguyen@gmail.com"], c: "Học sinh: an@x.vn 8A" });
  expect(r.value.a).toMatch(/^Họ và tên: \[\[AN\d\]\]\nLớp: \[\[AN\d\]\]$/);
  expect(JSON.stringify(r.value)).not.toMatch(/Nguyễn|8A|0912|gmail|x\.vn/);
  // Kết quả AI chép lại ký hiệu thì được trả về đúng chữ gốc
  expect(r.back({ copied: r.value.b[0], all: r.value })).toEqual({ copied: "Gọi 0912 345 678 hoặc an.nguyen@gmail.com", all: { a: "Họ và tên: Nguyễn Văn An\nLớp: 8A", b: ["Gọi 0912 345 678 hoặc an.nguyen@gmail.com"], c: "Học sinh: an@x.vn 8A" } });
  const same = redactDeep(["Call 0912 345 678", "A. 0912 345 678"]).value;
  expect(same).toEqual(["Call [[AN1]]", "A. [[AN1]]"]);
  expect(redactDeep("Họ và tên: ____________").value).toBe("Họ và tên: ____________");
  const keep = "In 2015, 1,000 people moved to School Street. Full name: Peter ______";
  expect(redactDeep(keep)).toMatchObject({ value: keep, hidden: 0 });
});
it("số tiền dễ đọc", () => expect([fmtUsd(0), fmtUsd(0.004), fmtUsd(1.2)]).toEqual(["0,00 đô", "dưới 0,01 đô", "1,20 đô"]));
