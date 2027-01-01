import { beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";

let db: Awaited<ReturnType<typeof freshDatabase>>, me: string, other: string;
let svc: typeof import("@/server/services/pronunciation-lessons.service");

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/pronunciation-lessons.service");
  const { users } = await import("@/server/db/schema");
  const id = async (email: string) => (await db.select({ id: users.id }).from(users).where(eq(users.email, email)))[0].id;
  me = await id("hs.minhanh@edulingua.local");
  other = await id("hs.baokhang@edulingua.local");
});

describe("học phát âm", () => {
  it("chấm ở máy chủ, giữ kết quả tốt nhất, không lẫn học sinh khác", async () => {
    const { lesson, position, next } = svc.pronunciationLesson("e-ae")!;
    expect([position, next?.slug]).toEqual([1, "ii-i"]);
    const right = Object.fromEntries(lesson.questions.map((q) => [q.id, q.answer]));
    const total = lesson.questions.length;
    expect(await svc.checkPronunciation(db, me, "e-ae", right)).toMatchObject({ correct: total, total });
    const first = lesson.questions[0];
    expect(await svc.checkPronunciation(db, me, "e-ae", { [first.id]: first.answer, "khong-co": 1 })).toMatchObject({ correct: 1, total });
    expect(await svc.pronunciationProgress(db, me)).toEqual({ "e-ae": { correct: total, total } });
    expect(await svc.pronunciationProgress(db, other)).toEqual({});
  });
  it("từ chối bài không có và bài để trống", async () => {
    await expect(svc.checkPronunciation(db, me, "khong-co", { c1: 0 })).rejects.toMatchObject({ status: 404 });
    await expect(svc.checkPronunciation(db, me, "e-ae", {})).rejects.toMatchObject({ status: 422 });
  });
});
