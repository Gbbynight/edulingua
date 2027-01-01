import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { eq, sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import bd07 from "../../content/hsg9/HSG9-BD07.json";

let db: Awaited<ReturnType<typeof freshDatabase>>, me: string, other: string, admin: string;
let svc: typeof import("@/server/services/listening.service");
let exam: typeof import("@/server/services/exam.service");
let imp: typeof import("@/server/services/exam-import.service");
const ID = "HSG9-BD07-1";

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/listening.service");
  exam = await import("@/server/services/exam.service");
  imp = await import("@/server/services/exam-import.service");
  const { users } = await import("@/server/db/schema");
  const id = async (email: string) => (await db.select({ id: users.id }).from(users).where(eq(users.email, email)))[0].id;
  me = await id("hs.minhanh@edulingua.local");
  other = await id("hs.baokhang@edulingua.local");
  admin = await id("admin@edulingua.local");
  await imp.importExam(db, bd07, admin);
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

const right = async (user: string) => {
  const v = await svc.getListening(db, user, ID);
  return Object.fromEntries(v.questions.map((q, i) => [q.id, (bd07.groups[0].questions[i] as { correctIndex: number }).correctIndex]));
};

describe("luyện nghe 6 bước", () => {
  it("đề chưa phát hành thì không có bài nghe", async () => {
    expect(await svc.listListening(db, me)).toEqual([]);
    await expect(svc.getListening(db, me, ID)).rejects.toMatchObject({ status: 404 });
    expect((await svc.countListening(db, me)).size).toBe(0);
    await imp.setExamStatus(db, "HSG9-BD07", "PUBLISHED", admin);
    // Số trên nút Kĩ năng nghe khớp với danh sách
    expect([...(await svc.countListening(db, me))]).toEqual([[9, 2]]);
    expect((await svc.listListening(db, me)).map((l) => l.id)).toEqual([ID, "HSG9-BD07-2"]);
  });

  it("chưa nộp thì không gửi lời, đáp án; nộp xong mới có", async () => {
    const before = await svc.getListening(db, me, ID);
    expect(before.clips).toBeNull();
    const sent = JSON.stringify(before);
    for (const secret of ["work at three in the morning", "correctIndex", "whyCorrect", "explanation"]) expect(sent).not.toContain(secret);
    await expect(svc.checkListening(db, me, ID, {})).rejects.toMatchObject({ status: 422 });
    expect((await svc.getListening(db, me, ID)).clips).toBeNull();

    const a = await right(me);
    const wrong = before.questions[0].id;
    const r = await svc.checkListening(db, me, ID, { ...a, [wrong]: (a[wrong] + 1) % 4 }, new Date("2026-12-30T03:00:00Z"));
    expect(r).toMatchObject({ correct: 4, total: 5, schedule: { due: "2027-01-01", reviews: 0 } });
    expect(r.results[0]).toMatchObject({ questionId: wrong, correct: false, answer: { correctIndex: a[wrong] } });
    expect(r.clips.map((c) => c.text).join(" ")).toContain("There's a bakery under us");
    expect((await svc.getListening(db, me, ID)).clips).toHaveLength(r.clips.length);
    expect((await svc.getListening(db, other, ID)).clips).toBeNull();
  });

  it("nghe lại đúng hạn thì giãn lịch; chỉ ghi nhật ký, không tạo lượt thi", async () => {
    const r = await svc.checkListening(db, me, ID, await right(me), new Date("2027-01-01T03:00:00Z"));
    expect(r.schedule).toMatchObject({ due: "2027-01-05", reviews: 1, best: { correct: 5, total: 5 } });
    expect((await svc.listListening(db, me))[0].schedule).toEqual(r.schedule);
    expect((await svc.listListening(db, other))[0].schedule).toBeNull();
    expect((await db.execute(sql`select count(*)::int n from exam_attempts`)).rows[0].n).toBe(0);
  });

  it("đang thi dở đề đó thì khóa, nộp rồi thì mở", async () => {
    const { attemptId } = (await exam.startAttempt(db, me, "HSG9-BD07")) as { attemptId: string };
    expect((await svc.listListening(db, me)).every((l) => l.locked && l.attemptId === attemptId)).toBe(true);
    expect((await svc.listListening(db, other)).every((l) => !l.locked && l.attemptId === null)).toBe(true);
    await expect(svc.getListening(db, me, ID)).rejects.toMatchObject({ code: "EXAM_IN_PROGRESS" });
    await expect(svc.checkListening(db, me, ID, { x: 1 })).rejects.toMatchObject({ code: "EXAM_IN_PROGRESS" });
    await db.execute(sql`update exam_attempts set status = 'SUBMITTED', submitted_at = now(), results = '[]' where id = ${attemptId}`);
    expect((await svc.getListening(db, me, ID)).clips).not.toBeNull();
  });

  it("lời trong CSDL khác file mốc thì ẩn bài, không phát lệch câu", async () => {
    await db.execute(sql`update exam_question_groups set transcript = replace(transcript, 'bakery', 'cafe') where audio_url like ${`%${ID}.mp3`}`);
    expect((await svc.listListening(db, me)).map((l) => l.id)).toEqual(["HSG9-BD07-2"]);
  });
});
