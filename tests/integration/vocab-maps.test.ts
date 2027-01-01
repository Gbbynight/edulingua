import { beforeAll, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";

let db: Awaited<ReturnType<typeof freshDatabase>>, me: string, other: string;
let svc: typeof import("@/server/services/vocab-maps.service");

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/vocab-maps.service");
  const { users } = await import("@/server/db/schema");
  const id = async (email: string) => (await db.select({ id: users.id }).from(users).where(eq(users.email, email)))[0].id;
  me = await id("hs.minhanh@edulingua.local");
  other = await id("hs.baokhang@edulingua.local");
});

describe("mind map từ vựng", () => {
  it("chấm ở máy chủ, hẹn ôn 1 rồi 3 ngày, không lẫn học sinh khác hay mục từ vựng theo chủ đề", async () => {
    const { words } = svc.vocabMap("act")!;
    const right = Object.fromEntries(words.map((w) => [w.word, ` ${w.word.toUpperCase()} `]));
    const first = await svc.checkMap(db, me, "act", { ...right, actor: "acter" }, new Date("2026-12-30T03:00:00Z"));
    expect(first).toMatchObject({ correct: words.length - 1, total: words.length, schedule: { due: "2026-12-31", reviews: 0 } });
    expect(first.results.find((r) => r.word === "actor")).toEqual({ word: "actor", given: "acter", correct: false });
    const progress = await svc.mapProgress(db, me);
    expect(svc.dueMaps(progress, "2026-12-30")).toEqual([]);
    expect(svc.dueMaps(progress, "2026-12-31").map((m) => m.slug)).toEqual(["act"]);
    const second = await svc.checkMap(db, me, "act", right, new Date("2026-12-31T03:00:00Z"));
    expect(second.schedule).toMatchObject({ started: "2026-12-30", due: "2027-01-03", reviews: 1 });
    expect(await svc.mapProgress(db, other)).toEqual({});
    expect(await (await import("@/server/services/vocab-topics.service")).vocabProgressAll(db, me)).toEqual({});
  });

  it("sơ đồ chủ đề chấm và hẹn ôn như họ từ, có trong danh sách đến hạn chung", async () => {
    const map = svc.mapsOf("topic")[0];
    const done = await svc.checkMap(db, other, map.slug, Object.fromEntries(map.words.map((w) => [w.word, w.word])), new Date("2026-12-30T03:00:00Z"));
    expect(done).toMatchObject({ correct: map.words.length, total: map.words.length, schedule: { due: "2026-12-31" } });
    expect(svc.dueMaps(await svc.mapProgress(db, other), "2026-12-31").map((m) => m.slug)).toEqual([map.slug]);
  });

  it("từ chối sơ đồ không có và bài để trống", async () => {
    await expect(svc.checkMap(db, me, "khong-co", { a: "b" })).rejects.toMatchObject({ status: 404 });
    await expect(svc.checkMap(db, me, "act", { actor: " " })).rejects.toMatchObject({ status: 422 });
  });
});
