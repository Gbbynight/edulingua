import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { encodeWav } from "@/lib/wav";
import { DICTIONARY_SEED } from "@/server/db/seed-data/dictionary";
import MIND_MAP_WORDS from "@/server/db/seed-data/mind-map-words.json";

/**
 * Bảo đảm cập nhật học liệu (db:update-content, db:seed) KHÔNG làm thay đổi dữ liệu người dùng
 * và KHÔNG ghi đè học liệu giáo viên/quản trị đã chỉnh sửa.
 */
const CONTENT_TABLES = new Set(["stories", "exam_sets", "exam_question_groups", "exam_questions", "dictionary_entries", "speaking_topics", "speaking_topic_levels", "__drizzle_migrations"]);

let db: DB;
let dir: string;
let upd: typeof import("@/server/db/update-content");
let seed: typeof import("@/server/db/seed");
const ids: Record<string, string> = {};
const [dHead, dPos] = [DICTIONARY_SEED[0][0], DICTIONARY_SEED[0][1]];
const [eHead, ePos] = [DICTIONARY_SEED[1][0], DICTIONARY_SEED[1][1]];

async function tables(): Promise<string[]> {
  const r = await db.execute(sql`select tablename from pg_tables where schemaname = 'public' order by 1`);
  return (r.rows as { tablename: string }[]).map((x) => x.tablename);
}
/** Dấu vân tay từng bảng: md5 toàn bộ nội dung các dòng (thứ tự cố định). */
async function fingerprint(only?: (t: string) => boolean) {
  const out: Record<string, string> = {};
  for (const t of await tables()) {
    if (only && !only(t)) continue;
    const r = await db.execute(sql.raw(`select count(*)::int as n, md5(coalesce(string_agg(x::text, '|' order by x::text), '')) as h from "${t}" x`));
    const row = r.rows[0] as { n: number; h: string };
    out[t] = `${row.n}:${row.h}`;
  }
  return out;
}
const userTables = (t: string) => !CONTENT_TABLES.has(t) && t !== "audit_logs";
const q1 = async <T>(q: ReturnType<typeof sql>) => (await db.execute(q)).rows[0] as T;
const examField = (pos: number, f: "prompt" | "explanation_vi") =>
  q1<{ v: string }>(sql.raw(`select q.${f} as v from exam_questions q join exam_sets s on s.id = q.exam_set_id where s.code = 'HSG8-01' and q.position = ${pos}`)).then((r) => r.v);
const crow = () => q1<{ ex: { comprehension: { id: string; explanationVi: string; evidence?: string }[]; vocabulary: { evidence?: string }[] } }>(sql`select exercises as ex from stories where slug = 'the-clever-crow'`).then((r) => r.ex);

beforeAll(async () => {
  dir = await mkdtemp(path.join(tmpdir(), "edulingua-cu-"));
  process.env.STORAGE_DIR = dir;
  process.env.RECORDING_ENCRYPTION_KEY = randomBytes(32).toString("hex");
  db = await freshDatabase();
  (await import("@/server/storage")).setStorageDriver(null);
  upd = await import("@/server/db/update-content");
  seed = await import("@/server/db/seed");
  for (const row of (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;

  // ── Dữ liệu người dùng thật sự phát sinh khi sử dụng ──
  const story = await import("@/server/services/story-exercise.service");
  const exam = await import("@/server/services/exam.service");
  const act = await import("@/server/services/activity.service");
  const r = await story.submitStoryExercises(db, ids["hs.minhanh"], "the-clever-crow", {
    answers: { c1: 1, c2: 0, v2: "reach" },
    retellText: "A thirsty crow dropped small stones into the pitcher until he could drink the water.",
    retellWav: Buffer.from(encodeWav(new Float32Array(16000 * 2).fill(0.05))),
  });
  const cls = await q1<{ id: string }>(sql`select id from classes where teacher_id = ${ids["gv.lananh"]} limit 1`);
  await story.reviewStoryAttempt(db, { id: ids["gv.lananh"], fullName: "Nguyễn Lan Anh" }, cls.id, r.attempt.id, { rubric: { content: 3, vocabulary: 3, grammar: 2, coherence: 3 }, comment: "Cố gắng thêm phần ngữ pháp." });
  const { attemptId } = await exam.startAttempt(db, ids["hs.minhanh"], "HSG8-01");
  const view = await exam.getAttemptView(db, ids["hs.minhanh"], attemptId);
  await exam.saveAnswers(db, ids["hs.minhanh"], attemptId, { [view.questions[0].id]: 1, [view.questions[13].id]: 0 });
  await exam.submitAttempt(db, ids["hs.minhanh"], attemptId);
  await act.recordActivity(db, ids["hs.minhanh"], "STORIES", "story.read", { resourceRef: "the-clever-crow", durationSeconds: 120 });

  // ── Quản trị viên đã thay đổi tài khoản & lớp trên production ──
  await db.execute(sql`update users set password_hash = 'hash-do-quan-tri-dat', full_name = 'Tên đã đổi', role = 'TEACHER', consent_accepted_at = null where id = ${ids["hs.baokhang"]}`);
  await db.execute(sql`update users set password_hash = 'mat-khau-moi-cua-admin' where id = ${ids["admin"]}`);
  await db.execute(sql`update classes set archived = true, teacher_id = ${ids["gv.quanghuy"]}, name = 'Lớp đã đổi tên'`);

  // ── Giả lập CSDL production cũ (v0.8.2): chưa có dẫn chứng, còn lỗi cũ, và GV đã sửa vài chỗ ──
  await db.execute(sql`update exam_questions q set prompt = 'City life is noisy, but people in the countryside live more ___ .' from exam_sets s where s.id = q.exam_set_id and s.code = 'HSG8-01' and q.position = 14`);
  await db.execute(sql`update exam_questions q set explanation_vi = 'Cấu trúc from … to …' from exam_sets s where s.id = q.exam_set_id and s.code = 'HSG8-01' and q.position = 32`);
  await db.execute(sql`update exam_questions q set prompt = 'Câu GV đã sửa lại ___.' from exam_sets s where s.id = q.exam_set_id and s.code = 'HSG8-01' and q.position = 28`);
  const ex = await crow();
  const strip = <T extends { evidence?: string }>(a: T[]) => a.map((it) => Object.fromEntries(Object.entries(it).filter(([k]) => k !== "evidence")) as Omit<T, "evidence">);
  const old = {
    ...ex,
    comprehension: strip(ex.comprehension).map((it) =>
      it.id === "c1" ? { ...it, explanationVi: "Đầu truyện: “There was no rain for many weeks, and the fields were dry.”" } : it.id === "c3" ? { ...it, explanationVi: "Giải thích do giáo viên viết lại." } : it,
    ),
    vocabulary: strip(ex.vocabulary),
  };
  await db.execute(sql`update stories set exercises = ${JSON.stringify(old)}::jsonb where slug = 'the-clever-crow'`);
  await db.execute(sql`update stories set title = 'Chợ xanh (GV đặt lại tên)', status = 'ARCHIVED' where slug = 'green-eco-market'`);
  await db.execute(sql`update dictionary_entries set meaning_vi = 'Nghĩa do GV chỉnh', reviewed = true where lower(headword) = ${dHead.toLowerCase()} and part_of_speech = ${dPos}`);
  await db.execute(sql`update dictionary_entries set definition_en = null where lower(headword) = ${eHead.toLowerCase()} and part_of_speech = ${ePos}`);
}, 120_000);

afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
  await rm(dir, { recursive: true, force: true });
});

describe("Cập nhật học liệu an toàn (v0.8.4)", () => {
  it("có dữ liệu người dùng để kiểm chứng", async () => {
    const n = await q1<{ a: number; b: number; c: number; d: number }>(
      sql`select (select count(*) from story_exercise_attempts)::int a, (select count(*) from story_exercise_attempts where retell_audio_path is not null)::int b, (select count(*) from exam_attempts)::int c, (select count(*) from story_progress)::int d`,
    );
    expect(n.a).toBeGreaterThan(0);
    expect(n.b).toBeGreaterThan(0);
    expect(n.c).toBeGreaterThan(0);
    expect(n.d).toBeGreaterThan(0);
  });

  it("dry-run: báo cáo đúng những gì sẽ đổi nhưng KHÔNG ghi bất kỳ bảng nào", async () => {
    const before = await fingerprint();
    const r = await upd.updateContent(db, { dryRun: true });
    expect(await fingerprint()).toEqual(before);
    expect(r.dryRun).toBe(true);
    const keys = (a: string) => r.changes.filter((c) => c.action === a).map((c) => c.key);
    expect(keys("sửa lỗi").sort()).toEqual(["v083-crow-c1-expl", "v083-hsg8-14-prompt", "v083-hsg8-32-expl"]);
    expect(keys("bỏ qua (đã được chỉnh sửa)").sort()).toEqual(["v083-crow-c3-expl", "v083-hsg8-28-prompt"]);
    expect(r.changes).toContainEqual(expect.objectContaining({ area: "Truyện", action: "bổ sung dẫn chứng", key: "the-clever-crow", detail: "9 câu" }));
    expect(r.changes).toContainEqual(expect.objectContaining({ area: "Từ điển", action: "điền ô trống", detail: "definitionEn" }));
    expect(upd.formatReport(r)).toMatch(/XEM TRƯỚC/);
  });

  it("áp dụng: dữ liệu người dùng giữ nguyên tuyệt đối; chỉ sửa lỗi đã xác định & điền ô trống", async () => {
    const usersBefore = await fingerprint(userTables);
    const auditBefore = await q1<{ n: number }>(sql`select count(*)::int n from audit_logs`);
    const r = await upd.updateContent(db);
    expect(r.dryRun).toBe(false);
    // Tài khoản, mật khẩu, vai trò, lớp, điểm, tiến độ, bản ghi âm, nhận xét… không đổi một byte
    expect(await fingerprint(userTables)).toEqual(usersBefore);
    // Chỉ thêm đúng 1 dòng nhật ký "content.update"
    const audit = await db.execute(sql`select action, meta from audit_logs order by created_at desc limit 1`);
    expect((await q1<{ n: number }>(sql`select count(*)::int n from audit_logs`)).n).toBe(auditBefore.n + 1);
    expect(audit.rows[0]).toMatchObject({ action: "content.update" });

    // Lỗi đã xác định được sửa
    expect(await examField(14, "prompt")).toBe("City life is noisy, but people in the countryside live more ___.");
    expect(await examField(32, "explanation_vi")).toBe("Cấu trúc from … to … (từ … đến …).");
    const ex = await crow();
    expect(ex.comprehension.find((i) => i.id === "c1")!.explanationVi).toMatch(/dry and brown/);
    expect([...ex.comprehension, ...ex.vocabulary].every((i) => i.evidence)).toBe(true);
    // Nội dung GV đã sửa được giữ nguyên
    expect(await examField(28, "prompt")).toBe("Câu GV đã sửa lại ___.");
    expect(ex.comprehension.find((i) => i.id === "c3")!.explanationVi).toBe("Giải thích do giáo viên viết lại.");
    expect(await q1(sql`select title, status from stories where slug = 'green-eco-market'`)).toEqual({ title: "Chợ xanh (GV đặt lại tên)", status: "ARCHIVED" });
    expect(await q1(sql`select meaning_vi, reviewed from dictionary_entries where lower(headword) = ${dHead.toLowerCase()} and part_of_speech = ${dPos}`)).toEqual({ meaning_vi: "Nghĩa do GV chỉnh", reviewed: true });
    // Ô trống được điền
    const filled = await q1<{ d: string | null }>(sql`select definition_en d from dictionary_entries where lower(headword) = ${eHead.toLowerCase()} and part_of_speech = ${ePos}`);
    expect(filled.d).toBeTruthy();
    // Vẫn đủ 3.027 mục từ, cộng các từ ngoài Oxford của mind map
    expect((await q1<{ n: number }>(sql`select count(*)::int n from dictionary_entries`)).n).toBe(3027 + MIND_MAP_WORDS.length);
  });

  it("chạy lại: không còn gì để đổi (idempotent), không ghi thêm nhật ký", async () => {
    const before = await fingerprint();
    const r = await upd.updateContent(db);
    expect(r.changes.filter((c) => !c.action.startsWith("bỏ qua"))).toEqual([]);
    expect(r.vocabulary).toMatchObject({ inserted: 0, filled: 0, enriched: 0 });
    expect(await fingerprint()).toEqual(before);
  });

  it("db:seed chạy lại trên CSDL đang dùng: không đổi mật khẩu, vai trò, trạng thái, lớp học hay bất kỳ dữ liệu nào", async () => {
    const before = await fingerprint();
    await seed.seedDatabase(db);
    expect(await fingerprint()).toEqual(before);
    const u = await q1(sql`select password_hash, role, full_name from users where id = ${ids["hs.baokhang"]}`);
    expect(u).toEqual({ password_hash: "hash-do-quan-tri-dat", role: "TEACHER", full_name: "Tên đã đổi" });
    expect(await q1(sql`select archived, name from classes limit 1`)).toEqual({ archived: true, name: "Lớp đã đổi tên" });
  });

  it("seed tài khoản bị chặn trên production khi không đặt SEED_DEMO_PASSWORD", async () => {
    const env = process.env as Record<string, string | undefined>;
    const [nodeEnv, pw] = [env.NODE_ENV, env.SEED_DEMO_PASSWORD];
    env.NODE_ENV = "production";
    delete env.SEED_DEMO_PASSWORD;
    try {
      await expect(seed.seedDemoAccounts(db)).rejects.toThrow(/db:update-content/);
    } finally {
      env.NODE_ENV = nodeEnv;
      if (pw !== undefined) env.SEED_DEMO_PASSWORD = pw;
    }
  });

  it("lỗi giữa chừng: giao dịch hủy toàn bộ, không ghi một phần", async () => {
    const before = await fingerprint();
    // Ép lỗi: khóa bảng ghi bằng trigger tạm chỉ chặn thêm nhật ký
    await db.execute(sql`create or replace function block_audit() returns trigger language plpgsql as $$ begin raise exception 'lỗi giả lập'; end $$`);
    await db.execute(sql`create trigger t_block before insert on audit_logs for each row execute function block_audit()`);
    await db.execute(sql`update exam_questions q set prompt = 'Families should store supplies for at least ___ .' from exam_sets s where s.id = q.exam_set_id and s.code = 'HSG8-01' and q.position = 26`);
    const mid = await fingerprint();
    await expect(upd.updateContent(db)).rejects.toThrow(/audit_logs/);
    expect(await fingerprint()).toEqual(mid);
    expect(await examField(26, "prompt")).toBe("Families should store supplies for at least ___ .");
    await db.execute(sql`drop trigger t_block on audit_logs; drop function block_audit()`);
    await upd.updateContent(db);
    expect(await examField(26, "prompt")).toBe("Families should store supplies for at least ___.");
    expect(before).toBeTruthy();
  });
});
