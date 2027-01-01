import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import bd17 from "../../content/hsg9/HSG9-BD17.json";
import bd18 from "../../content/hsg9/HSG9-BD18.json";

let db: DB;
let imp: typeof import("@/server/services/exam-import.service");
let upd: typeof import("@/server/services/exam-update.service");
let exam: typeof import("@/server/services/exam.service");
let practice: typeof import("@/server/services/exam-practice.service");
let skills: typeof import("@/server/services/skill-lessons.service");
let report: typeof import("@/server/services/report.service");
let admin = "", student = "", other = "";
type Exam = typeof bd17;
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));

/** Bản đã phát hành trước khi có phần Nghe: 9 bài, 62 câu, 90 phút. */
function withoutListening(src: unknown) {
  const d = clone(src) as Exam;
  d.groups = d.groups.filter((g) => g.part !== "LISTENING");
  d.groups.forEach((g, i) => { g.title = g.title.replace(/^Bài \d+/, `Bài ${i + 1}`); });
  d.durationMinutes = 90;
  return d;
}
const rows = async (q: ReturnType<typeof sql>) => (await db.execute(q)).rows;
const content = (code: string) => rows(sql`select q.id, q.prompt, q.options, q.answer, q.group_id, q.content_hash from exam_questions q join exam_sets s on s.id = q.exam_set_id join exam_question_groups g on g.id = q.group_id where s.code = ${code} and g.part <> 'LISTENING' order by q.position`);
const attempts = () => rows(sql`select id, status, score, max_score, results, answers from exam_attempts order by started_at`);
const mistakes = () => rows(sql`select question_id, wrong_count, resolved, last_given from mistake_entries order by question_id`);

beforeAll(async () => {
  db = await freshDatabase();
  imp = await import("@/server/services/exam-import.service");
  upd = await import("@/server/services/exam-update.service");
  exam = await import("@/server/services/exam.service");
  practice = await import("@/server/services/exam-practice.service");
  skills = await import("@/server/services/skill-lessons.service");
  report = await import("@/server/services/report.service");
  const u = (await rows(sql`select id, email from users`)) as { id: string; email: string }[];
  admin = u.find((r) => r.email.startsWith("admin"))!.id;
  const hs = (await rows(sql`select u.id from users u join class_members m on m.student_id = u.id order by u.email`)) as { id: string }[];
  student = hs[0].id;
  other = u.find((r) => r.email.startsWith("hs.") && r.id !== student)!.id;
  for (const d of [bd17, bd18]) {
    await imp.importExam(db, withoutListening(d), admin);
    await imp.setExamStatus(db, d.code, "PUBLISHED", admin);
  }
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Thêm phần Nghe vào bộ đề đã phát hành (v0.13.9)", () => {
  let submitted = "";
  let expired = "";
  it("còn học sinh đang làm trong giờ → từ chối, không ghi gì", async () => {
    submitted = (await exam.startAttempt(db, student, "HSG9-BD17")).attemptId;
    const before = [await content("HSG9-BD17"), await attempts()];
    await expect(upd.updateExamExplanations(db, bd17, admin)).rejects.toMatchObject({ status: 409, code: "EXAM_IN_PROGRESS", message: expect.stringContaining("1 lượt làm dở") });
    expect([await content("HSG9-BD17"), await attempts()]).toEqual(before);
    expect(await rows(sql`select duration_minutes, planned_questions, title from exam_sets where code = 'HSG9-BD17'`)).toEqual([{ duration_minutes: 90, planned_questions: 62, title: bd17.title }]);
  });

  it("đã nộp: điểm, kết quả từng câu, Kho câu sai và mã câu hỏi còn nguyên", async () => {
    const qs = (await rows(sql`select q.id, q.type, q.answer from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = 'HSG9-BD17' order by q.position`)) as { id: string; type: string; answer: { correctIndex?: number; accepted?: string[] } }[];
    const all = Object.fromEntries(qs.map((q) => [q.id, q.type === "MCQ" ? q.answer.correctIndex! : q.answer.accepted![0]]));
    const firstMcq = qs.find((q) => q.type === "MCQ")!;
    all[firstMcq.id] = (firstMcq.answer.correctIndex! + 1) % 4;
    expect(await exam.submitAttempt(db, student, submitted, all)).toMatchObject({ score: 61, maxScore: 62 });
    // Lượt của bạn khác đã quá giờ mà chưa nộp: được nộp theo đề cũ, câu nghe không thành câu sai
    expired = (await exam.startAttempt(db, other, "HSG9-BD17")).attemptId;
    await db.execute(sql`update exam_attempts set deadline_at = now() - interval '1 day', answers = ${JSON.stringify({ [qs[0].id]: all[qs[0].id] })}::jsonb where id = ${expired}`);

    const mine = async () => [(await attempts()).filter((a) => a.id === submitted), await rows(sql`select question_id, wrong_count, last_given from mistake_entries where user_id = ${student}`)];
    const before = [await content("HSG9-BD17"), await mine()];
    expect(await imp.previewImport(db, bd17)).toMatchObject({ codeExists: true, replaceable: false });
    expect(await upd.previewExamUpdate(db, (await import("@/lib/exam-import")).importExamSchema.parse(bd17))).toEqual({ errors: [], changed: true, questions: 0, added: 11, listeningOnly: true, addedMinutes: 15 });
    expect(await upd.updateExamExplanations(db, bd17, admin)).toEqual({ code: "HSG9-BD17", updated: 0, added: 11 });
    expect([await content("HSG9-BD17"), await mine()]).toEqual(before);

    const late = (await attempts()).find((a) => a.id === expired)!;
    expect(late).toMatchObject({ status: "SUBMITTED", max_score: 62 });
    expect(late.results).toHaveLength(62);
    expect(await rows(sql`select activity_date::text d from learning_activities where user_id = ${other} and kind = 'exam.submit' order by created_at desc limit 1`)).not.toEqual([{ d: (await import("@/lib/learning")).localDate() }]);
    const listeningMistakes = await rows(sql`select 1 from mistake_entries m join exam_questions q on q.id = m.question_id join exam_question_groups g on g.id = q.group_id where g.part = 'LISTENING'`);
    expect(listeningMistakes).toHaveLength(0);
    expect(await mistakes()).not.toHaveLength(0);
  });

  it("đề mới: 73 câu đúng thứ tự như file, có file nghe, 105 phút, thêm kĩ năng Nghe", async () => {
    const q = await rows(sql`select q.position, q.prompt, g.title, g.position gp, g.audio_url from exam_questions q join exam_sets s on s.id = q.exam_set_id join exam_question_groups g on g.id = q.group_id where s.code = 'HSG9-BD17' order by q.position`);
    const want = bd17.groups.flatMap((g, i) => g.questions.map((x) => ({ prompt: x.prompt, title: g.title, gp: i + 1, audio_url: ("audioUrl" in g ? g.audioUrl : null) ?? null })));
    expect(q).toEqual(want.map((w, i) => ({ position: i + 1, ...w })));
    const [s] = await rows(sql`select duration_minutes, planned_questions, skills, status from exam_sets where code = 'HSG9-BD17'`);
    expect(s).toEqual({ duration_minutes: 105, planned_questions: 73, skills: ["Listening", "Language", "Reading", "Writing"], status: "PUBLISHED" });
    await expect(upd.updateExamExplanations(db, bd17, admin)).rejects.toMatchObject({ code: "NO_CHANGES" });
  });

  it("xem lại bài cũ: đủ 62 câu cũ, không hiện câu nghe là bỏ trống; điểm cao nhất không tụt", async () => {
    const v = await exam.getAttemptView(db, student, submitted);
    expect(v.questions).toHaveLength(62);
    expect(v.groups.map((g) => g.part)).not.toContain("LISTENING");
    const s = (await exam.listExamSetsForStudent(db, student)).find((x) => x.code === "HSG9-BD17")!;
    expect(s.bestRatio).toBeCloseTo(61 / 62);
    expect(s.category).toBe("BO_DE");
  });

  it("báo cáo lớp và bài làm giáo viên xem: tính theo đề lúc học sinh làm", async () => {
    const [c] = (await rows(sql`select c.id, c.teacher_id from classes c join class_members m on m.class_id = c.id where m.student_id = ${student} limit 1`)) as { id: string; teacher_id: string }[];
    const { attemptId } = await exam.startAttempt(db, student, "HSG9-BD17");
    await exam.submitAttempt(db, student, attemptId, {});
    const r = await report.getClassExamReport(db, c.teacher_id, c.id, "HSG9-BD17");
    expect(r.rows.find((x) => x.studentId === student)).toMatchObject({ bestScore: 61, bestMaxScore: 62, bestTen: 9.75, latestScore: 0, maxScore: 73, latestTen: 0 });
    expect((await report.getStudentAttemptForTeacher(db, c.teacher_id, c.id, submitted)).questions).toHaveLength(62);
    expect((await report.getStudentAttemptForTeacher(db, c.teacher_id, c.id, attemptId)).questions).toHaveLength(73);
  });

  it("lượt mới: nghe bằng file, tối đa 2 lần, không lộ lời bài nghe và đáp án", async () => {
    const { attemptId } = await exam.startAttempt(db, student, "HSG9-BD17");
    const v = await exam.getAttemptView(db, student, attemptId);
    expect(v.questions).toHaveLength(73);
    expect(v.groups[0]).toMatchObject({ part: "LISTENING", hasAudioFile: true, maxPlays: 2 });
    expect(JSON.stringify(v)).not.toContain(".mp3");
    expect(Math.round((v.attempt.deadlineAt.getTime() - v.attempt.startedAt.getTime()) / 60_000)).toBe(105);
    expect(JSON.stringify(v)).not.toContain(bd17.groups[0].transcript!.split("\n")[1]);
    expect(v.questions[0]).not.toHaveProperty("answer");
    for (const playsUsed of [1, 2]) expect(await exam.registerListen(db, student, attemptId, v.groups[0].id)).toEqual({ playsUsed, maxPlays: 2, audioUrl: "/audio/hsg9/HSG9-BD17-1.mp3", ttsText: null });
    await expect(exam.registerListen(db, student, attemptId, v.groups[0].id)).rejects.toMatchObject({ code: "NO_PLAYS_LEFT" });
    await exam.submitAttempt(db, student, attemptId, {});
  });

  it("Luyện từng câu và Luyện theo kĩ năng vẫn mở, không có bài nghe và không trả đáp án câu nghe", async () => {
    const v = await practice.getPracticeView(db, student, "HSG9-BD17");
    expect(v.hasListening).toBe(true);
    expect(v.groups).toHaveLength(9);
    expect(v.groups.flatMap((g) => g.questions)).toHaveLength(62);
    const [q] = (await rows(sql`select q.id from exam_questions q join exam_question_groups g on g.id = q.group_id join exam_sets s on s.id = q.exam_set_id where s.code = 'HSG9-BD17' and g.part = 'LISTENING' limit 1`)) as { id: string }[];
    await expect(practice.checkPracticeAnswer(db, student, "HSG9-BD17", q.id, 0)).rejects.toMatchObject({ status: 404 });
    expect((await skills.listSkillLessons(db, student)).filter((l) => l.setCode === "HSG9-BD17")).toHaveLength(9);
  });

  it.each<[string, (d: Exam) => void, string]>([
    ["đổi câu hỏi cũ", (d) => { d.groups[2].questions[0].prompt += " x"; }, "nội dung câu hỏi bị đổi"],
    ["thiếu câu cũ", (d) => { d.groups[2].questions.pop(); }, "Khác số câu: đang có 62, file có 61"],
    ["câu nghe trùng câu của bộ đề khác", (d) => { d.groups[0].questions[0] = clone(bd17.groups[0].questions[0]); }, "Bài nghe thêm mới có câu trùng HSG9-BD17"],
  ])("từ chối và không ghi gì khi file %s", async (_n, change, message) => {
    const d = clone(bd18) as unknown as Exam;
    change(d);
    const before = await content("HSG9-BD18");
    await expect(upd.updateExamExplanations(db, d, admin)).rejects.toMatchObject({ code: "NOT_UPDATABLE", message: expect.stringContaining(message) });
    expect(await content("HSG9-BD18")).toEqual(before);
    expect(await rows(sql`select 1 from exam_question_groups g join exam_sets s on s.id = g.exam_set_id where s.code = 'HSG9-BD18' and g.part = 'LISTENING'`)).toHaveLength(0);
  });

  it("đã có phần Nghe: bỏ bài nghe, đổi lời bài nghe hoặc bỏ file nghe đều bị từ chối; đổi file nghe thì được", async () => {
    const change = async (f: (g: { transcript?: string; audioUrl?: string }) => void) => { const d = clone(bd17); f(d.groups[0] as { transcript?: string; audioUrl?: string }); return upd.updateExamExplanations(db, d, admin); };
    await expect(upd.updateExamExplanations(db, withoutListening(bd17), admin)).rejects.toMatchObject({ message: expect.stringContaining("Khác số bài: đang có 11, file có 9") });
    await expect(change((g) => { g.transcript += "\nMaya: Goodbye."; })).rejects.toMatchObject({ message: expect.stringContaining("lời bài nghe bị đổi") });
    await expect(change((g) => { delete g.audioUrl; })).rejects.toMatchObject({ message: expect.stringContaining("thiếu file nghe") });
    await expect(change((g) => { g.audioUrl = "https://example.com/a.mp3"; })).rejects.toMatchObject({ code: "INVALID_IMPORT" });
    expect(await change((g) => { g.audioUrl = "/audio/hsg9/HSG9-BD17-1b.mp3"; })).toMatchObject({ updated: 0, added: 0 });
  });
});
