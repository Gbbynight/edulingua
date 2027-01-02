import { createHash, randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq, sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { teacherExamAssignments, teacherExamRecordings, teacherExamReleases, teacherExamSubmissions } from "@/server/db/schema";
import { blankGroup, blankQuestion, DEFAULT_META, type ExamContent } from "@/lib/teacher-exam/model";
import { PART_BYTES } from "@/lib/teacher-exam/uploads";
import { encodeWav } from "@/lib/wav";
import { partCount, slicePart } from "@/lib/chunked-upload";

let db: DB;
let ex: typeof import("@/server/services/teacher-exam.service");
let rel: typeof import("@/server/services/teacher-exam-release.service");
let asg: typeof import("@/server/services/teacher-exam-assign.service");
let cls: typeof import("@/server/services/class.service");
const ids: Record<string, string> = {};
const T = () => ids["gv.lananh"], T2 = () => ids["gv.quanghuy"], H = () => ids["hs.minhanh"], H2 = () => ids["hs.baokhang"];
let classId = "", class2 = "";

beforeAll(async () => {
  process.env.RECORDING_ENCRYPTION_KEY ||= "a".repeat(64);
  db = await freshDatabase();
  ex = await import("@/server/services/teacher-exam.service");
  rel = await import("@/server/services/teacher-exam-release.service");
  asg = await import("@/server/services/teacher-exam-assign.service");
  cls = await import("@/server/services/class.service");
  for (const row of (await db.execute(sql`select id, email, role from users`)).rows as { id: string; email: string; role: string }[]) {
    ids[row.email.split("@")[0]] = row.id;
    if (row.role === "ADMIN") ids.admin = row.id;
  }
  const mk = async (t: string, name: string, students: string[]) => {
    const c = await cls.createClass(db, t, { name, grade: 8, type: "REGULAR", schoolYear: "2026-2027" } as never);
    for (const s of students) await cls.joinClassByCode(db, s, c.joinCode);
    return c.id;
  };
  classId = await mk(T(), "8A giao đề", [H()]);
  class2 = await mk(T2(), "8B giao đề", [H2()]);
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

const status = (p: Promise<unknown>) => p.then(() => 200, (e: { status?: number; code?: string }) => `${e.status} ${e.code}`);
const MP3 = Buffer.concat([Buffer.from("ID3\x04\x00\x00\x00\x00\x00\x00", "latin1"), Buffer.alloc(5000, 1)]);
async function upload(owner: string, examId: string, name: string, data: Buffer) {
  const uploadId = randomUUID(), total = Math.ceil(data.length / PART_BYTES);
  for (let index = 0; index < total; index++) await ex.putFilePart(db, owner, examId, { uploadId, index, total, data: data.subarray(index * PART_BYTES, (index + 1) * PART_BYTES) });
  return (await ex.finishFile(db, owner, examId, { uploadId, total, name, sha256: createHash("sha256").update(data).digest("hex") })).file;
}
const mcq = (id: string, n: number, correct = 1, points = 2) => blankQuestion("MCQ", String(n), { id, prompt: `She ___ word${n}.`, options: ["one", "two", "three", `four${n}`], correct: [correct], points, explanation: `LOIGIAI${n}` });
const simple = (): ExamContent => ({ notes: [], groups: [blankGroup("LANGUAGE", { id: "g1", questions: [1, 2, 3, 4, 5].map((n) => mcq(`q${n}`, n)) })] });
async function makeExam(content: ExamContent = simple(), owner = T(), over = {}) {
  const { id, version } = await ex.createExam(db, owner, { clientKey: randomUUID(), method: "MANUAL", meta: { title: "Đề giao" } });
  const meta = { ...DEFAULT_META, title: "Đề giao", grade: 8, ...over };
  const s = await ex.saveExam(db, owner, id, { version, meta, content });
  return { id, version: s.version, meta };
}
const give = (e: { id: string; version: number }, over: Record<string, unknown> = {}, owner = T(), classIds = [classId]) =>
  asg.assignExam(db, owner, e.id, { version: e.version, assign: { clientKey: randomUUID(), classIds, mode: "TEST", durationMinutes: null, maxAttempts: 1, opensAt: null, dueAt: null, revealWhen: "MANUAL", ...over } as never }).then((r) => r.assignments[0].id);
const start = (a: string, s = H()) => asg.startSubmission(db, s, a).then((r) => r.submissionId);
const ALL = { q1: [1], q2: [1], q3: [1], q4: [0] };

describe("Giao đề", () => {
  it("kịch bản 20: bấm Giao nhiều lần cùng lúc chỉ tạo một lần giao, một phiên bản", async () => {
    const e = await makeExam();
    const assign = { clientKey: randomUUID(), classIds: [classId], mode: "PRACTICE" as const, durationMinutes: null, maxAttempts: null, opensAt: null, dueAt: null, revealWhen: "AFTER_SUBMIT" as const };
    const r = await Promise.all([1, 2, 3, 4].map(() => asg.assignExam(db, T(), e.id, { version: e.version, assign })));
    expect(new Set(r.map((x) => x.assignments[0].id)).size).toBe(1);
    expect(r.filter((x) => x.created)).toHaveLength(1);
    await give(e);
    expect((await rel.listReleases(db, T(), e.id)).releases).toHaveLength(1);
    expect(await ex.examSharing(db, e.id)).toEqual({ assigned: 1, status: null, note: null, isPublic: false });
  });

  it("chỉ giao đề của mình, cho lớp của mình, đúng bản đang xem, khi đề đã đủ", async () => {
    const e = await makeExam();
    expect(await status(give(e, {}, T2(), [class2]))).toBe("404 NOT_FOUND");
    expect(await status(give(e, {}, T(), [class2]))).toBe("404 NOT_FOUND");
    expect(await status(give(e, {}, T(), [classId, class2]))).toBe("404 NOT_FOUND");
    expect(await status(give({ ...e, version: e.version - 1 }))).toBe("409 VERSION_CONFLICT");
    expect(await status(give(e, { dueAt: "2020-01-01T00:00:00Z" }))).toBe("422 VALIDATION");
    const c = simple();
    c.groups[0].questions[0].correct = [];
    expect(await status(give(await makeExam(c)))).toBe("422 NOT_READY");
  });

  it("kịch bản 22: giáo viên khác không xem, không sửa, không chấm được bài của tôi; rời lớp thì hết quyền", async () => {
    const e = await makeExam();
    const a = await give(e);
    const s = await start(a);
    await asg.submitSubmission(db, H(), s, { answers: ALL });
    const r = (await rel.listReleases(db, T(), e.id)).releases[0].id;
    for (const p of [
      () => asg.assignmentReport(db, T2(), a), () => asg.changeAssignment(db, T2(), a, { action: "reveal" }), () => asg.submissionForTeacher(db, T2(), s), () => asg.gradeSubmission(db, T2(), s, { marks: {} }), () => asg.assignmentRelease(db, T2(), a),
      () => rel.releaseForStaff(db, { id: T2(), role: "TEACHER" }, r), () => rel.releaseForStaff(db, { id: H(), role: "STUDENT" }, r), () => rel.releaseForStaff(db, { id: ids.admin, role: "ADMIN" }, r), () => rel.listReleases(db, T2(), e.id), () => rel.requestShare(db, T2(), e.id, e.version),
    ]) expect(await status(p())).toBe("404 NOT_FOUND");
    expect((await asg.listAssigned(db, T2())).some((x) => x.id === a)).toBe(false);
    await db.execute(sql`update classes set teacher_id = ${T2()} where id = ${classId}`);
    expect(await status(asg.assignmentReport(db, T(), a))).toBe("404 NOT_FOUND");
    await db.execute(sql`update classes set teacher_id = ${T()} where id = ${classId}`);
  });
});

describe("Học sinh làm bài", () => {
  it("kịch bản 21: không lấy được đáp án trước khi được phép, dù đã nộp", async () => {
    const a = await give(await makeExam(), { revealWhen: "MANUAL" });
    const s = await start(a);
    const room = JSON.stringify(await asg.roomView(db, H(), s));
    expect(room).toContain("word1");
    expect(room).not.toMatch(/LOIGIAI|correct|accepted|explanation/);
    expect(JSON.stringify(await asg.assignmentForStudent(db, H(), a))).not.toMatch(/LOIGIAI|correct|content/);
    expect(await asg.resultForStudent(db, H(), s)).toEqual({ inProgress: true, id: s });
    await asg.submitSubmission(db, H(), s, { answers: ALL });
    const locked = await asg.resultForStudent(db, H(), s);
    expect(locked).toMatchObject({ open: false, score: 6, maxScore: 10 });
    expect(JSON.stringify(locked)).not.toMatch(/LOIGIAI|marks|content|word1/);
    await asg.changeAssignment(db, T(), a, { action: "reveal" });
    const open = await asg.resultForStudent(db, H(), s);
    expect(open).toMatchObject({ open: true, score: 6, marks: { q1: { right: true }, q4: { right: false }, q5: { right: false } } });
    expect(JSON.stringify(open)).toContain("LOIGIAI1");
  });

  it("học sinh lớp khác, học sinh khác không vào được bài", async () => {
    const a = await give(await makeExam());
    expect(await status(asg.startSubmission(db, H2(), a))).toBe("404 NOT_FOUND");
    expect(await status(asg.assignmentForStudent(db, H2(), a))).toBe("404 NOT_FOUND");
    const s = await start(a);
    for (const p of [() => asg.roomView(db, H2(), s), () => asg.saveSubmission(db, H2(), s, { answers: {} }), () => asg.submitSubmission(db, H2(), s, { answers: {} }), () => asg.resultForStudent(db, H2(), s), () => asg.listen(db, H2(), s, "g1")]) expect(await status(p())).toBe("404 NOT_FOUND");
  });

  it("vào bài nhiều lần cùng lúc chỉ có một lượt; hết lượt thì dừng; tự lưu giữ câu cũ", async () => {
    const a = await give(await makeExam(), { maxAttempts: 2 });
    const r = await Promise.all([1, 2, 3].map(() => start(a)));
    expect(new Set(r).size).toBe(1);
    await asg.saveSubmission(db, H(), r[0], { answers: { q1: [1], q2: [0] } });
    await asg.saveSubmission(db, H(), r[0], { answers: { q2: null, q3: [2], la: [1] } });
    expect((await asg.roomView(db, H(), r[0]) as { answers: unknown }).answers).toEqual({ q1: [1], q3: [2] });
    await Promise.all([1, 2].map(() => asg.submitSubmission(db, H(), r[0], { answers: {} })));
    expect(await status(asg.saveSubmission(db, H(), r[0], { answers: { q1: [0] } }))).toBe("409 ALREADY_SUBMITTED");
    const two = await start(a);
    expect(two).not.toBe(r[0]);
    await asg.submitSubmission(db, H(), two, { answers: ALL });
    expect(await status(start(a))).toBe("409 NO_ATTEMPTS");
    const rep = await asg.assignmentReport(db, T(), a);
    expect(rep.rows[0].attempts.map((x) => x.score)).toEqual([2, 6]);
    expect(rep.rows[0].best?.score).toBe(6);
    expect(rep.items.find((i) => i.id === "q4")).toMatchObject({ graded: 1, full: 0, topWrong: { option: 0, count: 1 } });
    expect(rep.items.find((i) => i.id === "q5")).toMatchObject({ blank: 1 });
  });

  it("hết giờ: bài tự nộp bằng phần đã lưu, không nhận câu gửi muộn", async () => {
    const a = await give(await makeExam(), { durationMinutes: 10 });
    const s = await start(a);
    await asg.saveSubmission(db, H(), s, { answers: { q1: [1] } });
    await db.update(teacherExamSubmissions).set({ deadlineAt: new Date(Date.now() - 60_000) }).where(eq(teacherExamSubmissions.id, s));
    // Báo thật số câu không kịp: q1 đã lưu từ trước, còn q2, q3, q4
    expect(await asg.submitSubmission(db, H(), s, { answers: ALL })).toMatchObject({ missed: 3 });
    expect(await asg.resultForStudent(db, H(), s)).toMatchObject({ score: 2, autoSubmitted: true });
  });

  it("nộp từ trang mở từ lâu chỉ gửi câu chưa lưu, không đổi câu đã lưu ở máy khác", async () => {
    const s = await start(await give(await makeExam()));
    await asg.saveSubmission(db, H(), s, { answers: { q1: [0], q2: [1] } });
    await asg.saveSubmission(db, H(), s, { answers: { q1: [1] } });
    expect(await asg.submitSubmission(db, H(), s, { answers: { q3: [1] } })).toMatchObject({ missed: 0 });
    expect(await asg.resultForStudent(db, H(), s)).toMatchObject({ score: 6 });
  });

  it("em đã xem đáp án thì không được làm thêm: mở lại, lùi hạn, thêm lượt đều bị chặn", async () => {
    const base = { durationMinutes: null, opensAt: null, dueAt: null, revealWhen: "AFTER_SUBMIT" as const, instructions: "" };
    const a = await give(await makeExam(), { maxAttempts: 1, revealWhen: "AFTER_SUBMIT" });
    await asg.submitSubmission(db, H(), await start(a), { answers: {} });
    expect(await status(asg.changeAssignment(db, T(), a, { action: "edit", limits: { ...base, maxAttempts: 2 } as never }))).toBe("409 REVEALED");
    expect(await status(asg.changeAssignment(db, T(), a, { action: "edit", limits: { ...base, maxAttempts: 1, revealWhen: "MANUAL" } as never }))).toBe("409 REVEALED");
    // Không thêm lượt cho em đã xem thì vẫn lùi hạn được cho em chưa làm
    expect(await status(asg.changeAssignment(db, T(), a, { action: "edit", limits: { ...base, maxAttempts: 1, dueAt: new Date(Date.now() + 3600_000).toISOString() } as never }))).toBe(200);
    const b = await give(await makeExam(), { maxAttempts: 2, revealWhen: "AFTER_SUBMIT" });
    await asg.submitSubmission(db, H(), await start(b), { answers: {} });
    await asg.changeAssignment(db, T(), b, { action: "close" });
    expect(await status(asg.changeAssignment(db, T(), b, { action: "reopen" }))).toBe("409 REVEALED");
  });

  it("hủy giao nhầm khi chưa ai làm; đã có em làm thì không hủy được", async () => {
    const e = await makeExam();
    const a = await give(e);
    expect(await status(asg.changeAssignment(db, T2(), a, { action: "cancel" }))).toBe("404 NOT_FOUND");
    await asg.changeAssignment(db, T(), a, { action: "cancel" });
    expect(await status(start(a))).toBe("404 NOT_FOUND");
    const b = await give(e);
    await start(b);
    expect(await status(asg.changeAssignment(db, T(), b, { action: "cancel" }))).toBe("409 HAS_WORK");
  });

  it("gửi lại cùng một lần bấm nhưng đã đổi lựa chọn thì báo rõ, không nhận nhầm", async () => {
    const e = await makeExam(), clientKey = randomUUID();
    const a = await give(e, { clientKey });
    expect(await give(e, { clientKey })).toBe(a);
    expect(await status(give(e, { clientKey, maxAttempts: 3 }))).toBe("409 ALREADY_ASSIGNED");
  });

  it("thu bài, đổi hạn, mở lại; đã công bố thì không mở lại, không vào làm được", async () => {
    const a = await give(await makeExam(), { maxAttempts: 5, durationMinutes: 60 });
    const s = await start(a);
    const due = new Date(Date.now() + 600_000).toISOString();
    const limits = { durationMinutes: 60, maxAttempts: 5, opensAt: null, dueAt: due, revealWhen: "MANUAL" as const, instructions: "" };
    await asg.changeAssignment(db, T(), a, { action: "edit", limits: limits as never });
    expect((await asg.saveSubmission(db, H(), s, { answers: { q1: [1] } })).deadlineAt?.toISOString()).toBe(due);
    await asg.changeAssignment(db, T(), a, { action: "close" });
    expect(await asg.resultForStudent(db, H(), s)).toMatchObject({ open: false, score: 2, autoSubmitted: true });
    expect(await status(start(a))).toBe("409 CLOSED");
    await asg.changeAssignment(db, T(), a, { action: "reopen" });
    await asg.submitSubmission(db, H(), await start(a), { answers: {} });
    await asg.changeAssignment(db, T(), a, { action: "reveal" });
    expect(await status(start(a))).toBe("409 CLOSED");
    expect(await status(asg.changeAssignment(db, T(), a, { action: "reopen" }))).toBe("409 REVEALED");
    expect(await status(asg.changeAssignment(db, T(), a, { action: "edit", limits: limits as never }))).toBe("409 CLOSED");
  });

  it("chưa tới giờ mở, quá hạn thì không vào được; đáp án đã ra theo hạn thì không gia hạn", async () => {
    expect(await status(start(await give(await makeExam(), { opensAt: new Date(Date.now() + 3600_000).toISOString() })))).toBe("409 NOT_OPEN");
    const a = await give(await makeExam(), { dueAt: new Date(Date.now() + 3600_000).toISOString(), revealWhen: "AFTER_DUE" });
    await db.update(teacherExamAssignments).set({ dueAt: new Date(Date.now() - 120_000) }).where(eq(teacherExamAssignments.id, a));
    expect(await status(start(a))).toBe("409 OVERDUE");
    const limits = { durationMinutes: null, maxAttempts: 1, opensAt: null, dueAt: new Date(Date.now() + 3600_000).toISOString(), revealWhen: "AFTER_DUE" as const, instructions: "" };
    expect(await status(asg.changeAssignment(db, T(), a, { action: "edit", limits: limits as never }))).toBe("409 REVEALED");
  });
});

describe("Kịch bản 23: sửa đề sau khi học sinh đã làm", () => {
  it("bài cũ giữ đề, đáp án, điểm cũ; lượt mới dùng bản mới khi giáo viên đồng ý", async () => {
    const e = await makeExam();
    const a = await give(e, { mode: "PRACTICE", maxAttempts: null, revealWhen: "AFTER_SUBMIT" });
    const s1 = await start(a);
    await asg.submitSubmission(db, H(), s1, { answers: ALL });
    const before = JSON.stringify(await asg.resultForStudent(db, H(), s1));
    const c = simple();
    c.groups[0].questions[0] = { ...mcq("q1", 1, 3), prompt: "Câu đã sửa ___." };
    const v2 = await ex.saveExam(db, T(), e.id, { version: e.version, meta: e.meta, content: c });
    // Chưa đồng ý: lượt mới vẫn là bản cũ
    const s2 = await start(a);
    expect(JSON.stringify(await asg.roomView(db, H(), s2))).not.toContain("Câu đã sửa");
    expect((await asg.assignmentReport(db, T(), a)).upgradable).toBe(true);
    await asg.changeAssignment(db, T(), a, { action: "upgrade", version: v2.version });
    await asg.submitSubmission(db, H(), s2, { answers: ALL }); // đang làm dở bản cũ: chấm theo bản cũ
    expect(await asg.resultForStudent(db, H(), s2)).toMatchObject({ score: 6 });
    const s3 = await start(a);
    expect(JSON.stringify(await asg.roomView(db, H(), s3))).toContain("Câu đã sửa");
    await asg.submitSubmission(db, H(), s3, { answers: ALL });
    expect(await asg.resultForStudent(db, H(), s3)).toMatchObject({ score: 4 });
    expect(JSON.stringify(await asg.resultForStudent(db, H(), s1))).toBe(before);
    expect((await rel.listReleases(db, T(), e.id)).releases.map((r) => [r.number, r.submissions])).toEqual([[2, 1], [1, 2]]);
    // Xóa hẳn bản thảo: bài làm vẫn còn nguyên
    await ex.setArchived(db, T(), e.id, true);
    await ex.deleteExam(db, T(), e.id);
    expect(JSON.stringify(await asg.resultForStudent(db, H(), s1))).toBe(before);
    expect((await asg.assignmentReport(db, T(), a)).rows[0].attempts).toHaveLength(3);
  });
});

describe("Bài nghe, ghi âm, chấm tay", () => {
  it("bài nghe: máy chủ đếm lượt; chưa bấm nghe thì không tải được; không gửi lời bài nghe", async () => {
    const e0 = await ex.createExam(db, T(), { clientKey: randomUUID(), method: "MANUAL", meta: { title: "Nghe" } });
    const f = await upload(T(), e0.id, "dap an A.mp3", MP3);
    const content: ExamContent = { notes: [], groups: [blankGroup("LISTENING", { id: "g1", audioId: f.id, maxPlays: 2, transcript: "LOIBAINGHE", transcriptWhen: "NEVER", questions: [mcq("q1", 1, 1, 10)] })] };
    const v = await ex.saveExam(db, T(), e0.id, { version: (await ex.getExam(db, T(), e0.id)).version, meta: { ...DEFAULT_META, title: "Nghe" }, content });
    const a = await give({ id: e0.id, version: v.version }, { mode: "PRACTICE", revealWhen: "AFTER_SUBMIT" });
    const s = await start(a);
    expect(JSON.stringify(await asg.roomView(db, H(), s))).not.toMatch(/LOIBAINGHE|dap an/);
    expect(await status(asg.fileForStudent(db, H(), s, f.id))).toBe("404 NOT_FOUND");
    const plays = await Promise.all([1, 2, 3, 4].map(() => status(asg.listen(db, H(), s, "g1"))));
    expect(plays.sort()).toEqual([200, 200, "409 NO_PLAYS_LEFT", "409 NO_PLAYS_LEFT"]);
    expect((await asg.fileForStudent(db, H(), s, f.id)).sizeBytes).toBe(MP3.length);
    expect(await status(asg.fileForStudent(db, H2(), s, f.id))).toBe("404 NOT_FOUND");
    expect(await status(asg.fileForStudent(db, H(), s, randomUUID()))).toBe("404 NOT_FOUND");
    await asg.submitSubmission(db, H(), s, { answers: {} });
    expect(JSON.stringify(await asg.resultForStudent(db, H(), s))).not.toContain("LOIBAINGHE");
    // Xóa bản thảo: file của bản đã giao vẫn nghe được
    await ex.setArchived(db, T(), e0.id, true);
    await ex.deleteExam(db, T(), e0.id);
    const { storage } = await import("@/server/storage");
    expect((await storage().get((await asg.fileForStudent(db, H(), s, f.id)).storageKey)).length).toBe(MP3.length);
  });

  const mixed = (): ExamContent => ({ notes: [], groups: [blankGroup("WRITING", { id: "g1", questions: [mcq("q1", 1, 1, 4), blankQuestion("ESSAY", "2", { id: "e1", prompt: "Write", sample: "MAU", points: 3 })] }), blankGroup("SPEAKING", { id: "g2", questions: [blankQuestion("SPEAKING", "3", { id: "s1", prompt: "Talk", points: 3 })] })] });
  const wav = Buffer.from(encodeWav(Float32Array.from({ length: 16_000 * 40 }, (_, i) => Math.sin(i / 20) / 4)));
  async function record(student: string, s: string, qid = "s1", data = wav) {
    const uploadId = randomUUID(), total = partCount(data.length);
    for (let index = 0; index < total; index++) await asg.putRecordingPart(db, student, s, qid, { uploadId, index, total, data: Buffer.from(slicePart(data, index)) });
    const done = { uploadId, total, sha256: createHash("sha256").update(data).digest("hex") };
    const r = await asg.finishRecording(db, student, s, qid, done);
    expect(await asg.finishRecording(db, student, s, qid, done)).toEqual(r); // gửi lại do mất phản hồi
    return r;
  }

  it("giáo viên chấm tự luận, nói; điểm cập nhật; người khác không nghe được bản ghi", async () => {
    const a = await give(await makeExam(mixed()));
    const s = await start(a);
    expect(await status(asg.putRecordingPart(db, H2(), s, "s1", { uploadId: randomUUID(), index: 0, total: 1, data: wav.subarray(0, 100) }))).toBe("404 NOT_FOUND");
    expect(await status(asg.putRecordingPart(db, H(), s, "q1", { uploadId: randomUUID(), index: 0, total: 1, data: wav.subarray(0, 100) }))).toBe("404 NOT_FOUND");
    await record(H(), s);
    const r = await record(H(), s); // ghi lại thay bản cũ
    expect(await db.select().from(teacherExamRecordings).where(eq(teacherExamRecordings.submissionId, s))).toHaveLength(1);
    expect((await asg.recordingAudio(db, { id: H(), role: "STUDENT" }, r.id)).equals(wav)).toBe(true);
    expect(await status(asg.recordingAudio(db, { id: T(), role: "TEACHER" }, r.id))).toBe(200);
    for (const who of [{ id: H2(), role: "STUDENT" }, { id: T2(), role: "TEACHER" }, { id: ids.admin, role: "ADMIN" }]) expect(await status(asg.recordingAudio(db, who, r.id))).toBe("404 NOT_FOUND");
    await asg.submitSubmission(db, H(), s, { answers: { q1: [1], e1: "My essay" } });
    expect(await status(record(H(), s))).toBe("409 ALREADY_SUBMITTED");
    expect(await asg.resultForStudent(db, H(), s)).toMatchObject({ gradingStatus: "PENDING_MANUAL", score: 4 });
    expect((await asg.listToGrade(db, T())).map((x) => x.id)).toContain(s);
    expect(await status(asg.gradeSubmission(db, T(), s, { marks: { e1: { points: 3.5 } } }))).toBe("422 VALIDATION");
    expect(await status(asg.gradeSubmission(db, T(), s, { marks: { la: { points: 1 } } }))).toBe("422 VALIDATION");
    expect(await asg.gradeSubmission(db, T(), s, { marks: { e1: { points: 2.25, comment: "Tốt" } } })).toMatchObject({ score: 6.25, pending: 1 });
    expect(await asg.gradeSubmission(db, T(), s, { marks: { s1: { points: 2 } }, feedback: "Cố gắng" })).toMatchObject({ score: 8.25, pending: 0, gradingStatus: "GRADED" });
    expect((await asg.listToGrade(db, T())).map((x) => x.id)).not.toContain(s);
    expect(await asg.resultForStudent(db, H(), s)).toMatchObject({ score: 8.25, feedback: "Cố gắng", open: false });
    // Quá hạn lưu: xóa bản ghi, giữ điểm
    expect(await asg.purgeExamRecordings(db, Date.now() + 400 * 86_400_000)).toMatchObject({ recordings: 1 });
    expect(await asg.submissionForTeacher(db, T(), s)).toMatchObject({ recordings: [], submission: { score: 8.25 } });
  });

  it("bảng điểm Excel khớp với trang kết quả", async () => {
    const a = await give(await makeExam());
    await asg.submitSubmission(db, H(), await start(a), { answers: ALL });
    const { examReportWorkbook } = await import("@/server/services/teacher-exam-export");
    const ExcelJS = (await import("exceljs")).default;
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load((await examReportWorkbook(await asg.assignmentReport(db, T(), a))) as never);
    const row = wb.getWorksheet("Bảng điểm")!.getRow(5);
    expect([row.getCell(3).value, row.getCell(4).value, row.getCell(5).value]).toEqual([1, 6, "Đã có điểm"]);
  });
});

describe("Kho đề chung", () => {
  it("gửi duyệt, trả lại kèm lý do, duyệt, học sinh tự luyện, nhân bản, thu hồi", async () => {
    const e = await makeExam();
    const { releaseId } = await rel.requestShare(db, T(), e.id, e.version);
    expect(await status(rel.releaseForStaff(db, { id: T2(), role: "TEACHER" }, releaseId))).toBe("404 NOT_FOUND");
    expect(await status(rel.releaseForStaff(db, { id: ids.admin, role: "ADMIN" }, releaseId))).toBe(200);
    await expect(rel.reviewShare(db, ids.admin, releaseId, { decision: "CHANGES" })).rejects.toThrow();
    await rel.reviewShare(db, ids.admin, releaseId, { decision: "CHANGES", note: "Sửa câu 2 giúp tôi" });
    expect(await ex.examSharing(db, e.id)).toMatchObject({ status: "CHANGES", note: "Sửa câu 2 giúp tôi" });
    expect(await status(rel.requestShare(db, T(), e.id, e.version))).toBe("409 UNCHANGED");
    const v2 = await ex.saveExam(db, T(), e.id, { version: e.version, meta: e.meta, content: { ...simple(), groups: [{ ...simple().groups[0], title: "Đã sửa" }] } });
    const r2 = (await rel.requestShare(db, T(), e.id, v2.version)).releaseId;
    const two = await Promise.all([1, 2].map(() => status(rel.reviewShare(db, ids.admin, r2, { decision: "PUBLISH" }))));
    expect(two.sort()).toEqual([200, "409 STATUS_CHANGED"]);
    // Học sinh không thuộc lớp nào của giáo viên vẫn tự luyện được, xem đáp án ngay
    const item = (await asg.listForStudent(db, H2())).shared.find((x) => x.title === "Đề giao")!;
    const s = await start(item.id, H2());
    await asg.submitSubmission(db, H2(), s, { answers: ALL });
    expect(await asg.resultForStudent(db, H2(), s)).toMatchObject({ open: true, score: 6, isPublic: true });
    // Người soạn không xem được bài của học sinh ngoài lớp
    expect(await status(asg.submissionForTeacher(db, T(), s))).toBe("404 NOT_FOUND");
    expect(await status(asg.assignmentReport(db, T(), item.id))).toBe("404 NOT_FOUND");
    const copy = await ex.copyExam(db, T2(), { clientKey: randomUUID(), from: "release", id: r2 } as never);
    expect((await ex.getExam(db, T2(), copy.id)).content.groups[0].title).toBe("Đã sửa");
    expect(await status(ex.copyExam(db, T2(), { clientKey: randomUUID(), from: "release", id: releaseId } as never))).toBe("404 NOT_FOUND");
    await rel.reviewShare(db, ids.admin, r2, { decision: "WITHDRAW", note: "Có câu sai" });
    expect((await asg.listForStudent(db, H2())).shared.some((x) => x.id === item.id)).toBe(false);
    expect(await status(start(item.id, H2()))).toBe("404 NOT_FOUND");
    expect(await asg.resultForStudent(db, H2(), s)).toMatchObject({ open: true, score: 6 });
  });
  it("đang kiểm tra bằng đề này thì chưa đưa lên kho chung được", async () => {
    const e = await makeExam();
    const { releaseId } = await rel.requestShare(db, T(), e.id, e.version);
    const a = await give(e);
    expect(await status(rel.reviewShare(db, ids.admin, releaseId, { decision: "PUBLISH" }))).toBe("409 TEST_RUNNING");
    const e2 = await makeExam();
    await give(e2);
    expect(await status(rel.requestShare(db, T(), e2.id, e2.version))).toBe("409 TEST_RUNNING");
    await asg.changeAssignment(db, T(), a, { action: "reveal" });
    expect(await status(rel.reviewShare(db, ids.admin, releaseId, { decision: "PUBLISH" }))).toBe(200);
  });
  it("xóa hẳn đề: bản chờ duyệt, chưa giao bị xóa theo; bản đã giao còn nguyên", async () => {
    const e = await makeExam();
    await rel.requestShare(db, T(), e.id, e.version);
    const kept = await makeExam();
    const a = await give(kept);
    for (const x of [e, kept]) { await ex.setArchived(db, T(), x.id, true); await ex.deleteExam(db, T(), x.id); }
    expect((await rel.listShareQueue(db)).some((r) => r.status === "PENDING")).toBe(false);
    expect((await asg.assignmentRelease(db, T(), a)).questionCount).toBe(5);
  });
  it("rút lại đề đang chờ duyệt", async () => {
    const e = await makeExam();
    const { releaseId } = await rel.requestShare(db, T(), e.id, e.version);
    await rel.cancelShare(db, T(), e.id);
    expect(await status(rel.reviewShare(db, ids.admin, releaseId, { decision: "PUBLISH" }))).toBe("404 NOT_FOUND");
    expect((await db.select().from(teacherExamReleases).where(eq(teacherExamReleases.id, releaseId)))[0].shareStatus).toBe("NONE");
  });
});
