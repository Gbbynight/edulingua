import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import full from "../../content/hsg6/HSG6-BD01.json";

const CODE = "HSG6-BD01";
let db: DB;
let journey: typeof import("@/server/services/journey.service");
let practice: typeof import("@/server/services/exam-practice.service");
let activity: typeof import("@/server/services/activity.service");
let exam: typeof import("@/server/services/exam.service");
let me = "", other = "";
const rows = async <T>(q: ReturnType<typeof sql>) => (await db.execute(q)).rows as T[];
const data = (id = me) => journey.getJourneyData(db, id);

beforeAll(async () => {
  db = await freshDatabase();
  journey = await import("@/server/services/journey.service");
  practice = await import("@/server/services/exam-practice.service");
  activity = await import("@/server/services/activity.service");
  exam = await import("@/server/services/exam.service");
  const imp = await import("@/server/services/exam-import.service");
  const users = await rows<{ id: string; email: string }>(sql`select id, email from users`);
  const id = (p: string) => users.find((u) => u.email.startsWith(p))!.id;
  me = id("hs.minhanh");
  other = id("hs.baokhang");
  for (const t of ["exam_attempts", "mistake_entries", "review_events", "learning_activities", "placement_attempts", "lesson_attempts"]) await db.execute(sql.raw(`delete from ${t}`));
  await imp.importExam(db, full, id("admin"));
  await imp.setExamStatus(db, CODE, "PUBLISHED", id("admin"));
});
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Số liệu trang Hành trình", () => {
  it("em chưa học gì: mọi số bằng 0, không có phần trăm dựng sẵn", async () => {
    expect(await data()).toMatchObject({ placementDone: false, reviewed: 0, unreviewed: 0, reviewableNow: 0, practised: [], examsSubmitted: 0, streakDays: 0, skills: [] });
  });

  it("luyện từng câu: tự trả lời từ nửa bài mới tính; chỉ xem đáp án thì không; không ghi trùng trong ngày", async () => {
    const view = await practice.getPracticeView(db, me, CODE);
    const ids = await rows<{ id: string; part: string }>(sql`select g.id, g.part from exam_question_groups g join exam_sets s on s.id = g.exam_set_id where s.code = ${CODE}`);
    const writing = view.groups.find((g) => ids.find((x) => x.id === g.id)!.part === "WRITING")!;
    const half = Math.ceil(writing.questions.length / 2);
    for (const q of writing.questions) await practice.checkPracticeAnswer(db, me, CODE, q.id, null);
    expect((await data()).practised).toEqual([]);
    for (const q of writing.questions.slice(0, half - 1)) await practice.checkPracticeAnswer(db, me, CODE, q.id, q.type === "MCQ" ? 0 : "x");
    expect((await data()).practised).toEqual([]);
    for (const q of writing.questions.slice(0, half)) await practice.checkPracticeAnswer(db, me, CODE, q.id, q.type === "MCQ" ? 0 : "x");
    expect((await data()).practised).toEqual(["WRITING"]);
    expect(await rows(sql`select count(*)::int n from learning_activities where kind = 'practice.answer'`)).toEqual([{ n: half }]);
    expect((await data()).streakDays).toBe(1);
    expect((await data(other)).practised).toEqual([]);
  });

  it("bài nghe, phát âm, từ vựng, ngữ pháp, truyện đã nộp đều được tính", async () => {
    for (const [m, k] of [["UTILITIES", "listening.test"], ["UTILITIES", "pronunciation.lesson"], ["UTILITIES", "vocab.write"], ["UTILITIES", "grammar.check"], ["STORIES", "story.exercise"], ["DICTIONARY", "dictionary.lookup"]] as const) await activity.recordActivity(db, other, m, k, { resourceRef: "x" });
    expect(new Set((await data(other)).practised)).toEqual(new Set(["LISTENING", "PRONUNCIATION", "VOCABULARY", "GRAMMAR", "READING"]));
  });

  it("đề nộp trắng không tính là đã thi; đề có làm bài thì tính, câu sai vào chặng 2", async () => {
    const { attemptId } = await exam.startAttempt(db, me, CODE);
    await db.execute(sql`update exam_attempts set status = 'SUBMITTED', submitted_at = now(), answers = '{}'::jsonb where id = ${attemptId}`);
    expect((await data()).examsSubmitted).toBe(0);
    const qs = await rows<{ id: string }>(sql`select q.id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = ${CODE} and q.type = 'MCQ' order by q.position limit 3`);
    await db.execute(sql`update exam_attempts set answers = ${JSON.stringify({ [qs[0].id]: 1 })}::jsonb where id = ${attemptId}`);
    for (const q of qs) await db.execute(sql`insert into mistake_entries (user_id, question_id, wrong_count, synced_wrong_count) values (${me}, ${q.id}, 1, 1)`);
    expect(await data()).toMatchObject({ examsSubmitted: 1, reviewed: 0, unreviewed: 3, reviewableNow: 3 });

    const event = (q: string, correct: boolean, assisted: boolean) => db.execute(sql`insert into review_events (user_id, question_id, request_id, mode, correct, assisted) values (${me}, ${q}, ${randomUUID()}, 'REVIEW', ${correct}, ${assisted})`);
    await event(qs[0].id, true, false);
    await event(qs[0].id, true, false); // ôn lại cùng câu: vẫn là một câu
    await event(qs[1].id, true, true); // vừa xem đáp án
    await event(qs[2].id, false, false);
    expect(await data()).toMatchObject({ reviewed: 1, unreviewed: 2 });
    expect(await data(other)).toMatchObject({ reviewed: 0, unreviewed: 0, examsSubmitted: 0 });

    // Phiên ôn mở từ chặng 2 chỉ gồm câu chưa tính và chưa bị coi là "vừa xem lời giải"
    const review = await import("@/server/services/review.service");
    await db.execute(sql`update mistake_entries set assisted_until = now() + interval '1 hour' where user_id = ${me} and question_id = ${qs[1].id}`);
    expect((await data()).reviewableNow).toBe(1);
    const session = async (fromJourney: boolean) => (await review.startSession(db, me, 10, {}, new Date(), undefined, fromJourney)).questions.map((q) => q.questionId);
    expect(await session(true)).toEqual([qs[2].id]);
    expect(await session(false)).toHaveLength(3);

    // Ôn đúng nốt hai câu còn lại: chặng 2 xong hẳn, làm sai thêm không mở lại
    await db.execute(sql`update mistake_entries set assisted_until = null where user_id = ${me}`);
    for (const q of qs.slice(1)) {
      expect((await data()).reviewCleared).toBe(false);
      const [src] = await rows<{ i: number }>(sql`select (answer->>'correctIndex')::int i from exam_questions where id = ${q.id}`);
      await review.submitAnswer(db, me, { questionId: q.id, given: src.i, requestId: randomUUID(), mode: "REVIEW" });
    }
    expect(await data()).toMatchObject({ reviewed: 3, unreviewed: 0, reviewCleared: true });
    const [more] = await rows<{ id: string }>(sql`select q.id from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = ${CODE} and q.type = 'MCQ' order by q.position offset 5 limit 1`);
    await db.execute(sql`insert into mistake_entries (user_id, question_id, wrong_count, synced_wrong_count) values (${me}, ${more.id}, 1, 1)`);
    expect(await data()).toMatchObject({ unreviewed: 1, reviewCleared: true });
  });

  it("huy hiệu: chỉ mở xem không tính ngày học; đã nhận thì giữ dù số liệu đổi; ghi mốc không thêm ngày học", async () => {
    const { getBadges, studyDays } = await import("@/server/services/badge.service");
    const { buildJourney } = await import("@/lib/journey");
    await db.execute(sql`delete from learning_activities where user_id = ${other}`);
    const d = await data(other);
    const none = buildJourney({ ...d, grade: 6 });
    const earned = async (x: typeof d, j: typeof none) => (await getBadges(db, other, x, j)).filter((b) => b.earned).map((b) => b.id);
    const week = (kind: string) => db.execute(sql`insert into learning_activities (user_id, module, kind, activity_date) select ${other}, 'UTILITIES', ${kind}, date '2025-01-10' + g from generate_series(0, 6) g`);

    await week("speaking.topic_view");
    await week("dictionary.lookup");
    expect(await earned(d, none)).toEqual([]);

    await week("grammar.check");
    const full = { ...d, placementDone: true, reviewed: 30, examsSubmitted: 1, practised: ["LISTENING", "PRONUNCIATION", "VOCABULARY", "GRAMMAR", "READING", "WRITING"] as typeof d.practised };
    const all = ["TRY", "STEADY", "ACCURATE", "EXPLORE", "SUMMIT"];
    expect(await earned(full, buildJourney({ ...full, grade: 6 }))).toEqual(all);
    expect(await earned(d, none)).toEqual(all); // số liệu tụt về 0: vẫn giữ
    await earned(full, buildJourney({ ...full, grade: 6 }));
    expect(await rows(sql`select activity_date::text d, count(*)::int n from learning_activities where user_id = ${other} and kind like 'badge.%' group by 1`)).toEqual([{ d: "2025-01-16", n: 5 }]);
    expect(await studyDays(db, other)).toHaveLength(7);
    expect((await earned(await data(), buildJourney({ ...(await data()), grade: 6 }))).includes("PERSIST")).toBe(false);
  });
});
