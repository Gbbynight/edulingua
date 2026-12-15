import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import ExcelJS from "exceljs";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

let db: DB;
let report: typeof import("@/server/services/report.service");
let exam: typeof import("@/server/services/exam.service");
let cls: typeof import("@/server/services/class.service");
let ids: Record<string, string>;
let classId: string;

beforeAll(async () => {
  db = await freshDatabase();
  report = await import("@/server/services/report.service");
  exam = await import("@/server/services/exam.service");
  cls = await import("@/server/services/class.service");
  const r = await db.execute(sql`select id, email from users`);
  ids = Object.fromEntries((r.rows as { id: string; email: string }[]).map((x) => [x.email.split("@")[0], x.id]));
  classId = (await cls.listTeacherClasses(db, ids["gv.lananh"]))[0].id;
  // Thêm HS Bảo Khang vào lớp nhưng không làm bài; HS Minh Anh làm 2 lượt
  await db.execute(sql`insert into class_members (class_id, student_id) values (${classId}, ${ids["hs.baokhang"]})`);
  const view = async (id: string) => (await exam.getAttemptView(db, ids["hs.minhanh"], id)).questions;
  const a1 = await exam.startAttempt(db, ids["hs.minhanh"], "HSG8-01");
  const qs = await view(a1.attemptId);
  await exam.submitAttempt(db, ids["hs.minhanh"], a1.attemptId, { [qs[0].id]: 1, [qs[1].id]: 2, [qs[2].id]: 2 }); // 3 đúng
  const a2 = await exam.startAttempt(db, ids["hs.minhanh"], "HSG8-01");
  await exam.submitAttempt(db, ids["hs.minhanh"], a2.attemptId, { [qs[0].id]: 1 }); // 1 đúng
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("Báo cáo kết quả lớp cho giáo viên", () => {
  it("số liệu đúng: cao nhất vs gần nhất, chưa làm, tỷ lệ hoàn thành", async () => {
    const r = await report.getClassExamReport(db, ids["gv.lananh"], classId, "HSG8-01");
    const minh = r.rows.find((x) => x.fullName === "Lê Minh Anh")!;
    expect(minh).toMatchObject({ attempts: 2, bestScore: 3, latestScore: 1, maxScore: 42 });
    expect(r.summary).toMatchObject({ students: 2, submitted: 1, completionRate: 0.5, notSubmitted: ["Phạm Bảo Khang"] });
    expect(r.summary.questionStats[0]).toMatchObject({ answered: 1, correct: 1 });
    expect(r.summary.questionStats[1]).toMatchObject({ answered: 1, correct: 0 }); // theo lượt gần nhất
  });

  it("giáo viên khác không xem được báo cáo hay bài làm của lớp (404)", async () => {
    await expect(report.getClassExamReport(db, ids["gv.quanghuy"], classId, "HSG8-01")).rejects.toMatchObject({ status: 404 });
    const r = await report.getClassExamReport(db, ids["gv.lananh"], classId, "HSG8-01");
    const attemptId = r.rows.find((x) => x.attempts > 0)!.latestAttemptId!;
    expect((await report.getStudentAttemptForTeacher(db, ids["gv.lananh"], classId, attemptId)).studentName).toBe("Lê Minh Anh");
    await expect(report.getStudentAttemptForTeacher(db, ids["gv.quanghuy"], classId, attemptId)).rejects.toMatchObject({ status: 404 });
  });

  it("không xem được bài của học sinh đã rời lớp", async () => {
    const other = await cls.createClass(db, ids["gv.quanghuy"], { name: "Lớp khác", grade: 6, type: "REGULAR", schoolYear: "2026-2027" });
    await cls.joinClassByCode(db, ids["hs.baokhang"], other.joinCode);
    const a = await exam.startAttempt(db, ids["hs.baokhang"], "HSG6-01");
    await exam.submitAttempt(db, ids["hs.baokhang"], a.attemptId);
    // Bảo Khang thuộc cả 2 lớp → GV Lan Anh xem được qua lớp 8A1; xóa khỏi 8A1 thì hết quyền
    expect((await report.getStudentAttemptForTeacher(db, ids["gv.lananh"], classId, a.attemptId)).studentName).toBe("Phạm Bảo Khang");
    await db.execute(sql`delete from class_members where class_id = ${classId} and student_id = ${ids["hs.baokhang"]}`);
    await expect(report.getStudentAttemptForTeacher(db, ids["gv.lananh"], classId, a.attemptId)).rejects.toMatchObject({ status: 404 });
  });

  it("xuất Excel đủ 3 trang tính, số liệu khớp báo cáo", async () => {
    const { buildClassReportWorkbook } = await import("@/server/services/report-export");
    const r = await report.getClassExamReport(db, ids["gv.lananh"], classId, "HSG8-01");
    const buf = await buildClassReportWorkbook(r, "Nguyễn Lan Anh");
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buf as unknown as ArrayBuffer);
    expect(wb.worksheets.map((w) => w.name)).toEqual(["Tổng hợp", "Theo câu hỏi", "Chi tiết từng câu"]);
    const ws = wb.getWorksheet("Tổng hợp")!;
    const values: string[] = [];
    ws.eachRow((row) => values.push(JSON.stringify(row.values)));
    expect(values.join("\n")).toContain("Lê Minh Anh");
    expect(values.join("\n")).toContain("1/42");
    expect(wb.getWorksheet("Theo câu hỏi")!.rowCount).toBe(39);
  });

  it("tiến độ bài giao đề HSG chỉ tính lượt nộp sau khi giao", async () => {
    const before = new Date(Date.now() - 60_000);
    const after = new Date(Date.now() + 60_000);
    const members = [ids["hs.minhanh"]];
    const p = await report.hsgAssignmentProgress(db, [
      { id: "x1", module: "HSG", resourceRef: "HSG8-01", createdAt: new Date(0) },
      { id: "x2", module: "HSG", resourceRef: "HSG8-01", createdAt: after },
      { id: "x3", module: "SPEAKING", resourceRef: "technology-study-habits", createdAt: before },
    ], members);
    expect(p).toEqual({ x1: { done: 1, total: 1 }, x2: { done: 0, total: 1 } });
  });
});
