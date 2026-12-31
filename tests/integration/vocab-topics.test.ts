import { beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";

let db: Awaited<ReturnType<typeof freshDatabase>>, me: string, other: string;
let svc: typeof import("@/server/services/vocab-topics.service");

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/vocab-topics.service");
  const { users } = await import("@/server/db/schema");
  const id = async (email: string) => (await db.select({ id: users.id }).from(users).where(eq(users.email, email)))[0].id;
  me = await id("hs.minhanh@edulingua.local");
  other = await id("hs.baokhang@edulingua.local");
});

describe("từ vựng theo chủ đề", () => {
  it("chấm ở máy chủ, lưu lịch ôn riêng từng nhóm, không lẫn học sinh khác", async () => {
    const words = svc.vocabTopic(6, "my-new-school")!.groups[0].words;
    const all = Object.fromEntries(words.map((w) => [w.word, w.word.toUpperCase()]));
    const first = await svc.checkVocab(db, me, 6, "my-new-school", 1, { ...all, compass: "compas" }, new Date("2026-12-30T03:00:00Z"));
    expect(first).toMatchObject({ correct: 7, total: 8, schedule: { due: "2026-12-31", reviews: 0 } });
    expect(first.results.find((r) => r.word === "compass")).toEqual({ word: "compass", given: "compas", correct: false });
    const second = await svc.checkVocab(db, me, 6, "my-new-school", 1, all, new Date("2026-12-31T03:00:00Z"));
    expect(second.schedule).toEqual({ started: "2026-12-30", due: "2027-01-03", reviews: 1, best: { correct: 8, total: 8 } });
    expect(Object.keys(await svc.vocabProgress(db, me, 6))).toEqual(["my-new-school/1"]);
    expect(await svc.vocabProgress(db, other, 6)).toEqual({});
  });

  it("từ chối nhóm không có và bài để trống", async () => {
    await expect(svc.checkVocab(db, me, 6, "my-new-school", 9, { a: "b" })).rejects.toMatchObject({ status: 404 });
    await expect(svc.checkVocab(db, me, 6, "my-new-school", 1, { compass: " " })).rejects.toMatchObject({ status: 422 });
  });

  it("kiểm tra cuối chủ đề: chấm đúng đề theo seed, giữ điểm cao nhất, không lẫn lịch ôn", async () => {
    const { pickTest } = await import("@/lib/vocab-topics");
    const topic = svc.vocabTopic(6, "my-new-school")!;
    const right = Object.fromEntries(pickTest(topic, 7).map((q) => [q.word.word, q.word.word]));
    expect(await svc.checkVocabTest(db, other, 6, "my-new-school", 7, right)).toMatchObject({ correct: 15, total: 15, best: { correct: 15, total: 15 } });
    const one = pickTest(topic, 8)[0].word.word;
    expect(await svc.checkVocabTest(db, other, 6, "my-new-school", 8, { [one]: one })).toMatchObject({ correct: 1, best: { correct: 15, total: 15 } });
    expect(await svc.vocabTests(db, me, 6)).toEqual({});
    expect(await svc.vocabProgress(db, other, 6)).toEqual({});
    await expect(svc.checkVocabTest(db, me, 6, "khong-co", 1, { a: "b" })).rejects.toMatchObject({ status: 404 });
  });
});
