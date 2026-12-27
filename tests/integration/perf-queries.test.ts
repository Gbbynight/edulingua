import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

/**
 * v0.12.1 – Tối ưu truy vấn không được làm đổi số liệu:
 * - trang chủ đếm truyện bằng storyStatusCounts (không tải nội dung truyện) → số giống hệt cách cũ;
 * - danh sách bộ đề của học sinh dùng cache của React: ngoài Server Component không lưu gì → không lẫn dữ liệu giữa học sinh;
 * - danh sách truyện chạy song song với tiến độ → kết quả như trước.
 */
let db: DB;
let student: typeof import("@/server/services/student.service");
let content: typeof import("@/server/services/content.service");
let exam: typeof import("@/server/services/exam.service");
let story: typeof import("@/server/services/story.service");
const ids: Record<string, string> = {};

beforeAll(async () => {
  db = await freshDatabase();
  student = await import("@/server/services/student.service");
  content = await import("@/server/services/content.service");
  exam = await import("@/server/services/exam.service");
  story = await import("@/server/services/story.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

describe("v0.12.1 – truy vấn trang chủ, Kho truyện", () => {
  it("số truyện trên trang chủ giống hệt đếm trực tiếp trong CSDL (kể cả sau khi đổi trạng thái)", async () => {
    const all = await content.listStories(db);
    const counts = await content.storyStatusCounts(db);
    expect(Object.values(counts).reduce((a, b) => a + b, 0)).toBe(all.length);
    expect(counts.PUBLISHED ?? 0).toBe(all.filter((s) => s.status === "PUBLISHED").length);
    const d = await student.getStudentDashboard(db, ids["hs.minhanh"]);
    expect(d.catalog.stories).toBe(all.length);
    expect(d.catalog.storiesPublished).toBe(all.filter((s) => s.status === "PUBLISHED").length);

    const pub = all.find((s) => s.status === "PUBLISHED")!;
    await db.execute(sql`update stories set status = 'ARCHIVED' where id = ${pub.id}`);
    try {
      const d2 = await student.getStudentDashboard(db, ids["hs.minhanh"]);
      expect(d2.catalog.storiesPublished).toBe(d.catalog.storiesPublished - 1);
      expect(d2.catalog.stories).toBe(d.catalog.stories);
    } finally {
      await db.execute(sql`update stories set status = 'PUBLISHED' where id = ${pub.id}`);
    }
  });

  it("danh sách bộ đề: mỗi học sinh nhận đúng số lượt làm của mình, gọi lại thấy dữ liệu mới (không bị giữ cũ)", async () => {
    const a = await exam.listExamSetsForStudent(db, ids["hs.minhanh"]);
    const set = a.find((s) => s.takeable)!;
    expect(set).toBeTruthy();
    await db.execute(sql`insert into exam_attempts (exam_set_id, user_id, status, score, max_score, submitted_at, deadline_at)
      values (${set.id}, ${ids["hs.minhanh"]}, 'SUBMITTED', 5, 10, now(), now())`);
    const a2 = await exam.listExamSetsForStudent(db, ids["hs.minhanh"]);
    const b = await exam.listExamSetsForStudent(db, ids["hs.baokhang"]);
    expect(a2.find((s) => s.id === set.id)!.attemptCount).toBe(set.attemptCount + 1);
    expect(b.find((s) => s.id === set.id)!.attemptCount).toBe(0);
  });

  it("Kho truyện: danh sách và tiến độ (chạy song song) khớp từng truyện", async () => {
    const actor = { id: ids["hs.minhanh"], role: "STUDENT" as const };
    const list = await story.listStoriesFor(db, actor);
    const comp = await story.studentCompletions(db, ids["hs.minhanh"]);
    for (const s of list) expect(Boolean(s.progress)).toBe(comp.has(s.id));
    const staff = await story.listStoriesFor(db, { id: ids["gv.lananh"], role: "TEACHER" as const });
    expect(staff.every((s) => s.progress === null)).toBe(true);
  });
});
