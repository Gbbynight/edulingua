import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import bd01 from "../../content/hsg6/HSG6-BD01.json";
import bd08 from "../../content/hsg6/HSG6-BD08.json";

let db: DB;
let svc: typeof import("@/server/services/skill-lessons.service");
let practice: typeof import("@/server/services/exam-practice.service");
let imp: typeof import("@/server/services/exam-import.service");
let exam: typeof import("@/server/services/exam.service");
let admin = "";
let student = "";
let other = "";
const rows = async () => (await db.execute(sql`select (select count(*) from exam_questions)::int q, (select count(*) from exam_question_groups)::int g, (select count(*) from exam_attempts)::int a`)).rows[0];

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/skill-lessons.service");
  practice = await import("@/server/services/exam-practice.service");
  imp = await import("@/server/services/exam-import.service");
  exam = await import("@/server/services/exam.service");
  const u = (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[];
  admin = u.find((r) => r.email.startsWith("admin"))!.id;
  student = u.find((r) => r.email.startsWith("hs.minhanh"))!.id;
  other = u.find((r) => r.email.startsWith("hs.") && !r.email.startsWith("hs.minhanh"))!.id;
  await imp.importExam(db, bd01, admin);
  await imp.importExam(db, bd08, admin);
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Luyện theo kĩ năng – lấy bài từ Bộ đề", () => {
  it("bản nháp và đề không có chế độ luyện không xuất hiện", async () => {
    expect(await svc.listSkillLessons(db, student)).toEqual([]);
  });

  it("phát hành bộ nào thì bài của bộ đó tự vào kĩ năng; không tạo thêm dữ liệu", async () => {
    await db.execute(sql`update exam_sets set status = 'IN_REVIEW' where code = 'HSG6-BD01'`);
    expect((await svc.listSkillLessons(db, student)).every((l) => l.inReview)).toBe(true);
    await db.execute(sql`update exam_sets set status = 'DRAFT' where code = 'HSG6-BD01'`);
    const before = await rows();
    await imp.setExamStatus(db, "HSG6-BD01", "PUBLISHED", admin);
    expect((await svc.listSkillLessons(db, student)).length).toBe(bd01.groups.length);
    await imp.setExamStatus(db, "HSG6-BD08", "PUBLISHED", admin);
    const all = await svc.listSkillLessons(db, student);
    expect(all.some((l) => l.inReview)).toBe(false);
    expect(all.length).toBe(bd01.groups.length + bd08.groups.length);
    expect(all.reduce((n, l) => n + l.questionCount, 0)).toBe([...bd01.groups, ...bd08.groups].reduce((n, g) => n + g.questions.length, 0));
    const of = (c: string) => all.filter((l) => l.category === c && l.setCode === "HSG6-BD08").map((l) => l.position).sort((a, b) => a - b);
    expect([of("PHAT_AM"), of("KIEN_THUC"), of("DOC"), of("VIET")]).toEqual([[9, 10], [1, 5, 11], [2, 6, 8], [3, 4, 7]]);
    expect(await rows()).toEqual(before);
  });

  it("mọi bài liệt kê đều mở được trong chế độ luyện của Bộ đề gốc", async () => {
    const all = await svc.listSkillLessons(db, student);
    for (const code of ["HSG6-BD01", "HSG6-BD08"]) {
      const view = await practice.getPracticeView(db, student, code);
      for (const l of all.filter((x) => x.setCode === code)) {
        const g = view.groups.find((x) => x.id === l.groupId)!;
        expect([g.position, g.questions.length]).toEqual([l.position, l.questionCount]);
      }
    }
  });

  it("đang thi dở: chỉ khóa bài của bộ đó, chỉ với em đó; hết giờ thì mở lại", async () => {
    const { attemptId } = await exam.startAttempt(db, student, "HSG6-BD08");
    const locked = (l: { locked: boolean; setCode: string }) => l.locked;
    expect([...new Set((await svc.listSkillLessons(db, student)).filter(locked).map((l) => l.setCode))]).toEqual(["HSG6-BD08"]);
    expect((await svc.listSkillLessons(db, other)).some(locked)).toBe(false);
    await db.execute(sql`update exam_attempts set deadline_at = now() - interval '1 hour' where id = ${attemptId}`);
    expect((await svc.listSkillLessons(db, student)).some(locked)).toBe(false);
  });

  it("thiếu bản dịch một câu hoặc ngừng phát hành: bài của cả bộ không còn trong danh sách", async () => {
    await db.execute(sql`update exam_questions set explanation_detail = explanation_detail - 'translationVi' where id = (select q.id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = 'HSG6-BD08' limit 1)`);
    expect((await svc.listSkillLessons(db, student)).some((l) => l.setCode === "HSG6-BD08")).toBe(false);
    await imp.setExamStatus(db, "HSG6-BD01", "ARCHIVED", admin);
    expect(await svc.listSkillLessons(db, student)).toEqual([]);
  });
});
