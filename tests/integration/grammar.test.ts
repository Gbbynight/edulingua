import { beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";

type Db = Awaited<ReturnType<typeof freshDatabase>>;
let db: Db, me: string, other: string;
let svc: typeof import("@/server/services/grammar.service");

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/grammar.service");
  const { users } = await import("@/server/db/schema");
  const id = async (email: string) => (await db.select({ id: users.id }).from(users).where(eq(users.email, email)))[0].id;
  me = await id("hs.minhanh@edulingua.local");
  other = await id("hs.baokhang@edulingua.local");
});

describe("ôn luyện ngữ pháp", () => {
  const right = () => Object.fromEntries(svc.grammarTopic(6, "present-simple")!.topic.questions.map((q) => [q.id, "answer" in q ? q.answer : q.accept[0]]));

  it("chấm ở máy chủ, giữ kết quả tốt nhất, không lẫn học sinh khác", async () => {
    const all = right();
    const full = await svc.checkGrammar(db, me, 6, "present-simple", "recognition", all);
    expect(full.correct).toBe(full.total);
    const worse = await svc.checkGrammar(db, me, 6, "present-simple", "recognition", { "g6-grammar-01-q01": all["g6-grammar-01-q01"] });
    expect(worse.correct).toBe(1);
    expect(await svc.grammarProgress(db, me, 6)).toEqual({ "present-simple": { recognition: { correct: full.total, total: full.total } } });
    expect(await svc.grammarProgress(db, other, 6)).toEqual({});
  });

  it("ôn tập cuối chặng: chấm riêng, chỉ ra chuyên đề cần xem lại", async () => {
    const q = svc.grammarReview(6, "on-tap-1")!.questions[0];
    const r = await svc.checkGrammar(db, me, 6, "on-tap-1", "review", { [q.id]: "khong-dung" });
    expect(r).toMatchObject({ correct: 0, total: 10 });
    expect(r.results[0].review).toEqual({ slug: "personal-pronouns", title: "Đại từ nhân xưng" });
    expect((await svc.grammarProgress(db, me, 6))["on-tap-1"]).toEqual({ review: { correct: 0, total: 10 } });
    await expect(svc.checkGrammar(db, me, 6, "on-tap-1", "recognition", { a: "b" })).rejects.toMatchObject({ status: 404 });
  });

  it("lớp 7: bài kiểm tra có xếp loại, không lẫn với chuyên đề cùng tên ở lớp 6", async () => {
    const before = await svc.grammarProgress(db, me, 6);
    const answers = Object.fromEntries(svc.grammarTopic(7, "present-simple")!.topic.questions.map((q) => [q.id, "answer" in q ? q.answer : q.accept[0]]));
    expect(await svc.checkGrammar(db, me, 7, "present-simple", "test", answers)).toMatchObject({ correct: 15, total: 15, verdict: "mastered" });
    expect(await svc.grammarProgress(db, me, 7)).toEqual({ "present-simple": { test: { correct: 15, total: 15 } } });
    expect(await svc.grammarProgress(db, me, 6)).toEqual(before);
    // Lớp 6 không có bài kiểm tra chuyên đề
    await expect(svc.checkGrammar(db, me, 6, "present-simple", "test", { a: "b" })).rejects.toMatchObject({ status: 404 });
  });

  it.each([[8, "reported-statements"], [9, "perfect-time-markers"]])("lớp %i: chấm và lưu bài kiểm tra", async (grade, slug) => {
    const answers = Object.fromEntries(svc.grammarTopic(grade, slug)!.topic.questions.map((q) => [q.id, "answer" in q ? q.answer : q.accept[0]]));
    expect(await svc.checkGrammar(db, me, grade, slug, "test", answers)).toMatchObject({ correct: 15, total: 15, verdict: "mastered" });
    expect(await svc.grammarProgress(db, me, grade)).toEqual({ [slug]: { test: { correct: 15, total: 15 } } });
  });

  it("chưa làm câu nào thì không ghi; chuyên đề không có báo 404", async () => {
    await expect(svc.checkGrammar(db, other, 6, "present-simple", "recognition", { "g6-grammar-01-q04": "D" })).rejects.toMatchObject({ status: 422 });
    await expect(svc.checkGrammar(db, other, 6, "khong-co", "recognition", { a: "b" })).rejects.toMatchObject({ status: 404 });
    await expect(svc.checkGrammar(db, other, 5, "present-simple", "recognition", { a: "b" })).rejects.toMatchObject({ status: 404 });
    expect(await svc.grammarProgress(db, other, 6)).toEqual({});
  });
});
