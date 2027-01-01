import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import sample from "../fixtures/hsg-import-sample.json";

let db: DB;
let imp: typeof import("@/server/services/exam-import.service");
let admin: string;
const make = (code: string) => {
  const d = JSON.parse(JSON.stringify(sample));
  d.code = code;
  for (const g of d.groups) for (const q of g.questions) q.prompt = `${q.prompt} [${code}]`;
  return d;
};
const statusOf = async (code: string) => ((await db.execute(sql`select status from exam_sets where code = ${code}`)).rows[0] as { status: string }).status;

beforeAll(async () => {
  db = await freshDatabase();
  imp = await import("@/server/services/exam-import.service");
  admin = ((await db.execute(sql`select id from users where email like 'admin@%'`)).rows[0] as { id: string }).id;
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Phát hành nhiều bộ đề", () => {
  it("phát hành đề hợp lệ, bỏ qua đề không hợp lệ kèm lý do, ghi nhật ký từng đề", async () => {
    for (const c of ["BULK-1", "BULK-2", "BULK-3", "BULK-4", "BULK-5"]) await imp.importExam(db, make(c), admin);
    await imp.setExamStatus(db, "BULK-2", "IN_REVIEW", admin);
    await imp.setExamStatus(db, "BULK-3", "ARCHIVED", admin);
    await imp.setExamStatus(db, "BULK-4", "PUBLISHED", admin);
    await db.execute(sql`delete from exam_questions where exam_set_id = (select id from exam_sets where code = 'BULK-5')`);
    await db.execute(sql`delete from audit_logs`);

    const r = await imp.publishExamSets(db, ["BULK-1", "BULK-2", "BULK-1", "BULK-3", "BULK-4", "BULK-5", "KHONG-CO"], admin, "127.0.0.1");
    expect(r.published).toEqual(["BULK-1", "BULK-2"]);
    expect(r.skipped.map((s) => s.code)).toEqual(["BULK-3", "BULK-4", "BULK-5", "KHONG-CO"]);
    expect(await Promise.all(["BULK-1", "BULK-2", "BULK-3", "BULK-5"].map(statusOf))).toEqual(["PUBLISHED", "PUBLISHED", "ARCHIVED", "DRAFT"]);
    const logs = await db.execute(sql`select subject, actor_id, meta from audit_logs where action = 'exam.status' order by subject`);
    expect(logs.rows).toMatchObject([
      { subject: "BULK-1", actor_id: admin, meta: { from: "DRAFT", to: "PUBLISHED", bulk: 2 } },
      { subject: "BULK-2", meta: { from: "IN_REVIEW", to: "PUBLISHED" } },
    ]);
  });

  it("không có đề nào hợp lệ → không đổi gì, không ghi nhật ký", async () => {
    await db.execute(sql`delete from audit_logs`);
    expect(await imp.publishExamSets(db, ["KHONG-CO"], admin)).toMatchObject({ published: [], skipped: [{ code: "KHONG-CO" }] });
    expect((await db.execute(sql`select 1 from audit_logs`)).rows).toHaveLength(0);
  });

  it("số câu nhập được khác lúc xem trước (trùng với đề vừa nhập) → từ chối, không tạo đề thiếu câu", async () => {
    const a = make("BULK-7");
    const b = { ...JSON.parse(JSON.stringify(a)), code: "BULK-8" };
    b.groups[0].questions[0].prompt += " mới";
    expect(await imp.previewImport(db, b)).toMatchObject({ ok: true, kept: 3 });
    await imp.importExam(db, a, admin, null, { expectedKept: 3 });
    await expect(imp.importExam(db, b, admin, null, { expectedKept: 3 })).rejects.toMatchObject({ status: 409, code: "KEPT_CHANGED" });
    expect((await db.execute(sql`select 1 from exam_sets where code = 'BULK-8'`)).rows).toHaveLength(0);
    await expect(imp.importExam(db, b, admin, null, { expectedKept: 1 })).resolves.toMatchObject({ imported: 1 });
  });

  it("vẫn nhận ra câu trùng với câu cũ chưa lưu dấu vân tay", async () => {
    await db.execute(sql`update exam_questions set content_hash = null where exam_set_id = (select id from exam_sets where code = 'BULK-1')`);
    const again = { ...make("BULK-1"), code: "BULK-6" };
    expect(await imp.previewImport(db, again)).toMatchObject({ ok: true, kept: 0 });
  });
});
