import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";

let db: DB;
let placement: typeof import("@/server/services/placement.service");
let bank: typeof import("@/server/services/placement-bank.service");
let path: typeof import("@/server/services/path.service");
let lessons: typeof import("@/server/services/lesson.service");
const ids: Record<string, string> = {};
const S = () => ids["hs.minhanh"];

beforeAll(async () => {
  db = await freshDatabase();
  placement = await import("@/server/services/placement.service");
  bank = await import("@/server/services/placement-bank.service");
  path = await import("@/server/services/path.service");
  lessons = await import("@/server/services/lesson.service");
  const r = await db.execute(sql`select id, email from users`);
  for (const row of r.rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

type TestItem = { id: string; skill: string; kind: string; groupId?: string; prompt: string; grade: number; entryId?: string; answer: { correctIndex?: number; accepted?: string[] } };
async function testOf(id: string) {
  const r = await db.execute(sql`select test from placement_attempts where id = ${id}`);
  return (r.rows[0] as { test: { items: TestItem[] } }).test;
}

describe("Ngân hàng câu đầu vào theo khối & độ khó", () => {
  it("nạp sẵn 72 câu cho khối 6–9, ba mức độ khó, tất cả CHỜ DUYỆT", async () => {
    const r = await db.execute(sql`select grade, count(*)::int n, count(distinct difficulty)::int d, bool_and(status = 'IN_REVIEW') pending from placement_bank_items group by grade order by grade`);
    expect(r.rows).toEqual([6, 7, 8, 9].map((g) => ({ grade: g, n: 18, d: 3, pending: true })));
  });

  it("câu chưa duyệt KHÔNG dùng trong bài kiểm tra; duyệt xong mới dùng (đúng khối)", async () => {
    const grade = (await db.execute(sql`select grade from users where id = ${S()}`)).rows[0] as { grade: number };
    const UUID = /^[0-9a-f-]{36}$/; // mã câu của ngân hàng; câu có sẵn có mã dạng p7A-gra1
    const before = await placement.startPlacement(db, S());
    expect((await testOf(before.id)).items.some((i) => UUID.test(i.id))).toBe(false);
    await db.execute(sql`delete from placement_attempts where id = ${before.id}`);

    // Giáo viên duyệt toàn bộ câu Ngữ pháp và một câu Viết của khối học sinh
    const list = await bank.listBank(db, { grade: grade.grade, status: "IN_REVIEW" });
    const gram = list.items.filter((i) => i.skill === "GRAMMAR");
    expect(gram).toHaveLength(6);
    const writing = list.items.find((i) => i.skill === "WRITING")!;
    const reading = list.items.find((i) => i.skill === "READING")!;
    for (const i of [...gram, writing, reading]) await bank.updateBankItem(db, ids["gv.lananh"], i.id, { status: "PUBLISHED" });

    const t = await testOf((await placement.startPlacement(db, S())).id);
    const from = (skill: string) => t.items.filter((i) => i.skill === skill).map((i) => UUID.test(i.id));
    expect(from("GRAMMAR")).toEqual([true, true, true, false]); // 6 câu đã duyệt chia đều cho hai đề
    const other = await placement.buildStage(db, grade.grade, "B");
    const ids2 = other.items.filter((i) => i.skill === "GRAMMAR" && UUID.test(i.id)).map((i) => i.id);
    expect(ids2).toHaveLength(3);
    expect(t.items.some((i) => ids2.includes(i.id))).toBe(false); // lần làm lại không gặp câu cũ
    const level = (list: string[]) => new Set(gram.filter((x) => list.includes(x.id)).map((x) => x.difficulty));
    expect(level(ids2)).toEqual(new Set([1, 2, 3]));
    expect(level(t.items.map((i) => i.id))).toEqual(new Set([1, 2, 3]));
    expect(from("WRITING")).toEqual([true, false, false]); // một câu đã duyệt, còn lại bù bằng câu có sẵn
    expect(from("READING")).toEqual([false, false, false]); // bài đọc chưa duyệt đủ câu thì giữ nguyên bài có sẵn
    expect(t.items).toHaveLength(18);
    expect(t.items.every((i) => i.grade === grade.grade)).toBe(true);
    const audit = await db.execute(sql`select count(*)::int n from audit_logs where action = 'placement_bank.published'`);
    expect((audit.rows[0] as { n: number }).n).toBe(8);
  });

  it("sửa câu: kiểm tra đáp án hợp lệ, ghi nguồn 'AI soạn, giáo viên đã sửa'", async () => {
    const it0 = (await bank.listBank(db, { grade: 9 })).items.find((i) => i.kind === "MCQ")!;
    await expect(bank.updateBankItem(db, ids["gv.lananh"], it0.id, { options: ["a", "b"], correctIndex: 3 })).rejects.toMatchObject({ status: 422 });
    await bank.updateBankItem(db, ids["gv.lananh"], it0.id, { explanationVi: "Lời giải đã sửa." });
    const r = await db.execute(sql`select source, explanation_vi from placement_bank_items where id = ${it0.id}`);
    expect(r.rows[0]).toEqual({ source: "AI_EDITED", explanation_vi: "Lời giải đã sửa." });
  });
});

describe("Kết quả đầu vào nối vào ôn tập và lộ trình", () => {
  it("nộp bài: từ vựng làm sai của các chặng đã làm vào sổ từ, đến hạn ôn ngay", async () => {
    const open = await placement.startPlacement(db, S()); // bài đang dở từ ca trước
    let r = await placement.submitPlacement(db, S(), open.id, { stage: 1, answers: {}, skipped: ["LISTENING"] });
    for (let n = 2; !r.done; n++) r = await placement.submitPlacement(db, S(), open.id, { stage: n, answers: {} });
    expect(r.profile.gradeLevel).toBe(5);
    const words = new Set((await testOf(open.id)).items.filter((i) => i.entryId).map((i) => i.entryId));
    expect(words.size).toBeGreaterThan(0);
    expect(r.wordsAdded).toBe(words.size);
    const nb = await db.execute(sql`select count(*)::int n from notebook_entries where user_id = ${S()} and source = 'PLACEMENT' and next_review_at <= now()`);
    expect((nb.rows[0] as { n: number }).n).toBe(words.size);
  });

  it("lộ trình dùng số liệu thật: nhiệm vụ, lý do có %, ôn từ nhắc từ chưa biết ở đầu vào", async () => {
    const p = await path.getStudentPath(db, S());
    expect(p.hasProfile).toBe(true);
    expect(p.gradeLevel).toBe(5);
    expect(p.missions.length).toBe(3);
    expect(p.skills.every((s) => s.current === 0)).toBe(true); // bỏ trống toàn bộ → 0%, không có điểm dựng sẵn
    const rv = p.recommendations.find((r) => r.kind === "REVIEW_WORDS")!;
    expect(rv.reason).toContain("chưa biết ở bài kiểm tra đầu vào");
    for (const r of p.recommendations) expect(r.reason).toBeTruthy();
  });

  it("bài học xuất bản đúng kỹ năng yếu được đề xuất; làm bài xong → nhiệm vụ đánh dấu đã làm, năng lực cập nhật", async () => {
    const T = ids["gv.lananh"];
    const { id } = await lessons.createLesson(db, T, { title: "Ôn ngữ pháp cơ bản", skill: "GRAMMAR" });
    await lessons.updateLesson(db, T, id, { title: "Ôn ngữ pháp cơ bản", skill: "GRAMMAR", version: 1, content: { items: [
      { id: "q1", kind: "MCQ", prompt: "She ___ happy.", options: ["is", "are"], answer: 0 },
      { id: "q2", kind: "GAP", prompt: "I live ___ Hanoi.", accepted: ["in"] },
    ] } });
    await lessons.setLessonStatus(db, T, id, "PUBLISHED");
    let p = await path.getStudentPath(db, S());
    const rec = p.recommendations.find((r) => r.href === `/student/lessons/${id}`)!;
    expect(rec.reason).toContain("Ngữ pháp của em hiện đạt 0%");
    expect(rec.doneToday).toBe(false);

    await lessons.submitLesson(db, S(), id, { answers: { q1: 0, q2: "in" }, version: 2 });
    p = await path.getStudentPath(db, S());
    const gram = p.skills.find((s) => s.skill === "GRAMMAR")!;
    expect(gram.recentItems).toBe(2);
    expect(gram.current).toBeGreaterThan(0);
    expect(gram.trend).toBe("up");
    // Bài đã làm đạt 100% → không còn đề xuất lại
    expect(p.recommendations.some((r) => r.href === `/student/lessons/${id}`)).toBe(false);
  });

  it("học sinh chưa làm đầu vào → đề xuất làm bài kiểm tra trước", async () => {
    const p = await path.getStudentPath(db, ids["hs.baokhang"]);
    expect(p.hasProfile).toBe(false);
    expect(p.recommendations[0].kind).toBe("PLACEMENT");
  });
});

describe("Chỉ số câu theo cách chia câu cũ không được ghi nhầm câu (v0.10.1)", () => {
  it("truyện đã đổi cách chia: thiếu/sai phiên bản → 422 SPLIT_CHANGED, không ghi gì; đúng phiên bản → ghi", async () => {
    const story = await import("@/server/services/story.service");
    const slug = "green-eco-market";
    const count = async () => Number(((await db.execute(sql`select coalesce(sum(cardinality(p.sentences_read)), 0)::int n from story_progress p join stories s on s.id = p.story_id where s.slug = ${slug} and p.user_id = ${S()}`)).rows[0] as { n: number }).n);
    const before = await count();
    await expect(story.markSentences(db, S(), slug, [0, 1], "view")).rejects.toMatchObject({ status: 422, code: "SPLIT_CHANGED" });
    await expect(story.markSentences(db, S(), slug, [0, 1], "view", 1)).rejects.toMatchObject({ code: "SPLIT_CHANGED" });
    const { encodeWav } = await import("@/lib/wav");
    const wav = Buffer.from(encodeWav(new Float32Array(16000)));
    await expect(story.saveRecording(db, S(), slug, { sentenceIndex: 0, wav, split: 1 }, null)).rejects.toMatchObject({ code: "SPLIT_CHANGED" });
    expect(await count()).toBe(before);
    await story.markSentences(db, S(), slug, [0, 1], "view", 2);
    expect(await count()).toBe(before + 2);
    // Truyện không đổi cách chia câu: dữ liệu cũ không ghi phiên bản vẫn được nhận
    await expect(story.markSentences(db, S(), "the-clever-crow", [0], "view")).resolves.toBeTruthy();
  });
});
