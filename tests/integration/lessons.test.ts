import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import type { LessonContent } from "@/lib/lessons";

let db: DB;
let svc: typeof import("@/server/services/lesson.service");
let cls: typeof import("@/server/services/class.service");
const ids: Record<string, string> = {};
let classId: string;
let lessonId: string;

const CONTENT: LessonContent = {
  items: [
    { id: "q1", kind: "MCQ", prompt: "She ___ to school.", options: ["go", "goes"], answer: 1, explanationVi: "Ngôi thứ ba số ít" },
    { id: "q2", kind: "GAP", prompt: "I live ___ Hanoi.", accepted: ["in"] },
    { id: "q3", kind: "MATCH", prompt: "", pairs: [{ left: "cat", right: "con mèo" }, { left: "dog", right: "con chó" }] },
    { id: "q4", kind: "ORDER", prompt: "", sentence: "I like apples" },
    { id: "q5", kind: "READING", passage: "Lan is a student.", questions: [{ id: "r1", kind: "MCQ", prompt: "Who is Lan?", options: ["A student", "A teacher"], answer: 0 }] },
    { id: "q6", kind: "ESSAY", prompt: "Write about your school.", minWords: 3, maxPoints: 5 },
  ],
};
const meta = { title: "Unit 1 – My school", skill: "GRAMMAR" as const, grade: 8, cefr: "A2" as const };

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/lesson.service");
  cls = await import("@/server/services/class.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
  const c = await db.execute(sql`select id from classes where teacher_id = ${ids["gv.lananh"]} limit 1`);
  classId = (c.rows[0] as { id: string }).id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

const T = () => ids["gv.lananh"];
const T2 = () => ids["gv.quanghuy"];
const S = () => ids["hs.minhanh"]; // trong lớp của cô Lan Anh
const S2 = () => ids["hs.baokhang"]; // không thuộc lớp nào của cô

describe("Giáo viên soạn bài học", () => {
  it("tạo nháp, lưu câu hỏi (version tăng khi nội dung đổi), có ghi nhật ký", async () => {
    lessonId = (await svc.createLesson(db, T(), meta)).id;
    const l = await svc.getTeacherLesson(db, T(), lessonId);
    expect(l.status).toBe("DRAFT");
    expect(l.imageKey).toBe("module-hsg"); // ảnh mặc định theo kỹ năng
    const r = await svc.updateLesson(db, T(), lessonId, { ...meta, content: CONTENT, version: 1 });
    expect(r.version).toBe(2);
    const same = await svc.updateLesson(db, T(), lessonId, { ...meta, title: "Unit 1 – My school (sửa tên)", content: CONTENT, version: 2 });
    expect(same.version).toBe(2); // chỉ đổi tên → không tăng version
    const logs = await db.execute(sql`select action from audit_logs where subject = ${lessonId}`);
    expect((logs.rows as { action: string }[]).map((x) => x.action)).toEqual(expect.arrayContaining(["lesson.create", "lesson.update"]));
  });

  it("chống ghi đè: lưu bằng version cũ → 409", async () => {
    await expect(svc.updateLesson(db, T(), lessonId, { ...meta, content: { items: [] }, version: 1 })).rejects.toMatchObject({ status: 409, code: "VERSION_CONFLICT" });
  });

  it("giáo viên khác không xem/sửa/xuất bản/xem bài làm được (404)", async () => {
    await expect(svc.getTeacherLesson(db, T2(), lessonId)).rejects.toMatchObject({ status: 404 });
    await expect(svc.updateLesson(db, T2(), lessonId, { ...meta, content: CONTENT, version: 2 })).rejects.toMatchObject({ status: 404 });
    await expect(svc.setLessonStatus(db, T2(), lessonId, "PUBLISHED")).rejects.toMatchObject({ status: 404 });
    await expect(svc.listLessonAttemptsForTeacher(db, T2(), lessonId)).rejects.toMatchObject({ status: 404 });
    expect(await svc.listTeacherLessons(db, T2())).toEqual([]);
    await expect(svc.getTeacherLesson(db, T(), "not-a-uuid")).rejects.toMatchObject({ status: 404 });
  });

  it("bài rỗng không xuất bản được", async () => {
    const empty = (await svc.createLesson(db, T(), { title: "Bài rỗng", skill: "VOCABULARY" })).id;
    await expect(svc.setLessonStatus(db, T(), empty, "PUBLISHED")).rejects.toMatchObject({ status: 422 });
  });

  it("chưa xuất bản thì học sinh không thấy", async () => {
    expect(await svc.listStudentLessons(db, S())).toEqual([]);
    await expect(svc.getLessonForStudent(db, S(), lessonId)).rejects.toMatchObject({ status: 404 });
  });
});

describe("Học sinh làm bài học", () => {
  it("xuất bản → học sinh lớp mình thấy; học sinh lớp khác không thấy (404)", async () => {
    await svc.setLessonStatus(db, T(), lessonId, "PUBLISHED");
    const list = await svc.listStudentLessons(db, S());
    expect(list.map((l) => l.id)).toEqual([lessonId]);
    expect(list[0]).toMatchObject({ attempts: 0, bestPercent: null, itemCount: 6, teacherName: "Nguyễn Lan Anh" });
    expect(await svc.listStudentLessons(db, S2())).toEqual([]);
    await expect(svc.getLessonForStudent(db, S2(), lessonId)).rejects.toMatchObject({ status: 404 });
    await expect(svc.submitLesson(db, S2(), lessonId, { answers: {}, version: 2 })).rejects.toMatchObject({ status: 404 });
  });

  it("đề gửi cho học sinh không chứa đáp án hay lời giải", async () => {
    const d = await svc.getLessonForStudent(db, S(), lessonId);
    const json = JSON.stringify(d.lesson);
    expect(json).not.toContain("accepted");
    expect(json).not.toContain("\"answer\"");
    expect(json).not.toContain("Ngôi thứ ba số ít");
    expect(d.attempts).toEqual([]);
  });

  it("nộp bài: chấm ở máy chủ, bỏ khóa lạ, tự luận chờ chấm, ghi hoạt động học tập", async () => {
    const a = await svc.submitLesson(db, S(), lessonId, {
      version: 2,
      durationSeconds: 300,
      answers: { q1: 1, q2: "IN", q3: ["con mèo", "con chó"], q4: ["I", "like", "apples"], r1: 0, q6: "My school is big and beautiful.", hack: "x" },
    });
    expect(a).toMatchObject({ score: 1 + 1 + 2 + 1 + 1, maxScore: 6 + 5, essayPending: true, essayPoints: null });
    expect(a.results.find((r) => r.id === "q1")?.explanationVi).toBe("Ngôi thứ ba số ít"); // lời giải chỉ có SAU khi nộp
    const stored = await db.execute(sql`select answers from lesson_attempts where id = ${a.id}`);
    expect((stored.rows[0] as { answers: Record<string, unknown> }).answers).not.toHaveProperty("hack");
    const act = await db.execute(sql`select module, kind from learning_activities where user_id = ${S()} and kind = 'lesson.submit'`);
    expect(act.rows).toEqual([{ module: "LESSONS", kind: "lesson.submit" }]);
  });

  it("đề đã đổi trong lúc làm → 409, không lưu điểm", async () => {
    await expect(svc.submitLesson(db, S(), lessonId, { answers: { q1: 1 }, version: 1 })).rejects.toMatchObject({ status: 409, code: "LESSON_CHANGED" });
  });

  it("tự luận quá ngắn → 422", async () => {
    await expect(svc.submitLesson(db, S(), lessonId, { answers: { q6: "Too short" }, version: 2 })).rejects.toMatchObject({ status: 422 });
  });
});

describe("Giáo viên chấm & sửa bài sau khi có bài làm", () => {
  it("giáo viên thấy bài làm học sinh lớp mình và chấm tự luận; vượt điểm tối đa → 422", async () => {
    const { attempts } = await svc.listLessonAttemptsForTeacher(db, T(), lessonId);
    expect(attempts).toHaveLength(1);
    expect(attempts[0]).toMatchObject({ studentName: "Lê Minh Anh", essayPending: true, essayMax: 5 });
    await expect(svc.gradeLessonAttempt(db, T(), attempts[0].id, { essayPoints: 9 })).rejects.toMatchObject({ status: 422 });
    await expect(svc.gradeLessonAttempt(db, T2(), attempts[0].id, { essayPoints: 3 })).rejects.toMatchObject({ status: 404 });
    await svc.gradeLessonAttempt(db, T(), attempts[0].id, { essayPoints: 4, comment: "Bài viết tốt, chú ý chính tả." });
    const d = await svc.getLessonForStudent(db, S(), lessonId);
    expect(d.attempts[0]).toMatchObject({ essayPending: false, essayPoints: 4, total: 6 + 4, teacherComment: "Bài viết tốt, chú ý chính tả." });
    const list = await svc.listStudentLessons(db, S());
    expect(list[0]).toMatchObject({ attempts: 1, bestPercent: Math.round((10 / 11) * 100), essayPending: false });
  });

  it("sửa bài đã xuất bản: version tăng, lượt làm cũ giữ nguyên kết quả đã chấm", async () => {
    const edited: LessonContent = { items: [{ ...CONTENT.items[0], options: ["go", "goes", "gone"] } as LessonContent["items"][number], ...CONTENT.items.slice(1)] };
    const r = await svc.updateLesson(db, T(), lessonId, { ...meta, content: edited, version: 2 });
    expect(r.version).toBe(3);
    const d = await svc.getLessonForStudent(db, S(), lessonId);
    expect(d.lesson.version).toBe(3);
    expect(d.attempts[0]).toMatchObject({ lessonVersion: 2, score: 6, essayPoints: 4 });
    // Bài đã xuất bản không được làm rỗng
    await expect(svc.updateLesson(db, T(), lessonId, { ...meta, content: { items: [] }, version: 3 })).rejects.toMatchObject({ status: 422 });
  });
});

describe("Giao bài học cho lớp", () => {
  const due = () => new Date(Date.now() + 86_400_000);
  it("chỉ giao được bài học đã xuất bản của chính mình", async () => {
    const a = await cls.createAssignment(db, T(), classId, { title: "Làm Unit 1", module: "LESSONS", resourceRef: lessonId, dueAt: due() });
    expect(a.module).toBe("LESSONS");
    const draft = (await svc.createLesson(db, T(), { title: "Nháp", skill: "READING" })).id;
    await expect(cls.createAssignment(db, T(), classId, { title: "Bài nháp", module: "LESSONS", resourceRef: draft, dueAt: due() })).rejects.toMatchObject({ status: 422 });
    await expect(cls.createAssignment(db, T(), classId, { title: "Không chọn", module: "LESSONS", dueAt: due() })).rejects.toMatchObject({ status: 422 });
    const other = (await svc.createLesson(db, T2(), { title: "Bài của thầy Huy", skill: "READING" })).id;
    await svc.updateLesson(db, T2(), other, { title: "Bài của thầy Huy", skill: "READING", content: CONTENT, version: 1 });
    await svc.setLessonStatus(db, T2(), other, "PUBLISHED");
    await expect(cls.createAssignment(db, T(), classId, { title: "Bài người khác", module: "LESSONS", resourceRef: other, dueAt: due() })).rejects.toMatchObject({ status: 422 });
    // Bài của thầy Huy: học sinh lớp cô Lan Anh không làm được
    await expect(svc.getLessonForStudent(db, S(), other)).rejects.toMatchObject({ status: 404 });
  });

  it("lưu trữ bài → học sinh không còn thấy", async () => {
    await svc.setLessonStatus(db, T(), lessonId, "ARCHIVED");
    expect(await svc.listStudentLessons(db, S())).toEqual([]);
    await expect(svc.updateLesson(db, T(), lessonId, { ...meta, content: CONTENT, version: 3 })).rejects.toMatchObject({ status: 409 });
  });
});
