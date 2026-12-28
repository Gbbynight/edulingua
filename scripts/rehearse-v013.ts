/**
 * v0.13 – DIỄN TẬP migration 0016 + 0017 trên CSDL kiểm thử độc lập, dữ liệu mẫu (không dùng dữ liệu thật).
 *
 *   REHEARSAL_DATABASE_URL=postgres://.../edulingua_rehearsal013 npx tsx scripts/rehearse-v013.ts <bước>
 *
 * Bước:
 *   prepare   – (CSDL đã ở lược đồ v0.12.1, migration ≤ 0015, đã có dữ liệu mẫu) tạo các nhóm câu sai cũ 1–7 bằng đúng cột của v0.12.1
 *   at0016    – áp dụng riêng migration 0016, tạo nhóm 9 (câu đã có lịch ôn + lịch sử ôn, như một môi trường đã chạy 0016)
 *   oldwrite  – (sau khi chạy đủ migration) mô phỏng bản cũ v0.12.1 ghi câu sai giữa lúc migration và lúc triển khai (nhóm 8)
 *   report    – in số lượng từng nhóm (trước: cột cũ; sau: trạng thái Smart Review theo đúng service của v0.13)
 * Rào chắn: không chạy trên DATABASE_URL / PRODUCTION_DATABASE_URL; CSDL phải cục bộ và chỉ có dữ liệu thử nghiệm.
 */
import { loadEnv } from "./load-env";
loadEnv();
import { cpSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";

const url = process.env.REHEARSAL_DATABASE_URL;
if (!url) throw new Error("Cần REHEARSAL_DATABASE_URL (CSDL kiểm thử độc lập).");
const step = process.argv[2];

const GROUPS: Record<string, string> = {
  G1: "Câu chưa khắc phục",
  G2: "Câu đã khắc phục",
  G3: "Câu sai nhiều lần",
  G4: "Câu thuộc bộ đề ngừng xuất bản",
  G5: "Câu thuộc bộ đề lưu trữ",
  G6: "Câu đang có lượt thi",
  G7: "Câu tự luận",
  G8: "Câu phát sinh giữa migration và deploy",
  G9: "Câu đã có lịch ôn và lịch sử ôn",
};

async function main() {
  const { assertDisposableDatabase } = await import("../src/server/db/destructive-guard");
  for (const other of [process.env.DATABASE_URL, process.env.PRODUCTION_DATABASE_URL].filter(Boolean) as string[]) {
    await assertDisposableDatabase(url!, { purpose: "diễn tập migration v0.13", mustDifferFrom: other });
  }
  const pool = new Pool({ connectionString: url });
  const q = <T = Record<string, unknown>>(text: string, params: unknown[] = []) => pool.query(text, params).then((r) => r.rows as T[]);
  const uid = async (email: string) => (await q<{ id: string }>(`select id from users where email = $1`, [email]))[0].id;
  // Bảng ghi nhóm của từng câu (chỉ để báo cáo diễn tập, nằm ngoài lược đồ ứng dụng)
  await q(`create table if not exists rehearsal_case (user_id uuid, question_id uuid, grp text, primary key (user_id, question_id))`);
  const tag = (u: string, qid: string, g: string) => q(`insert into rehearsal_case values ($1, $2, $3) on conflict (user_id, question_id) do update set grp = excluded.grp`, [u, qid, g]);

  if (step === "prepare") {
    const s = await uid("hs.minhanh@edulingua.local");
    const qsOf = (code: string, type = "MCQ") =>
      q<{ id: string }>(`select q.id from exam_questions q join exam_sets e on e.id = q.exam_set_id where e.code = $1 and q.type = $2 order by q.position`, [code, type]);
    const h8 = await qsOf("HSG8-01");
    // Câu sai cũ: chỉ các cột của v0.12.1
    const addMistake = async (qid: string, wrong: number, resolved: boolean, g: string, user = s) => {
      await q(`insert into mistake_entries (user_id, question_id, last_given, wrong_count, resolved, updated_at) values ($1, $2, '0', $3, $4, now() - interval '3 days')`, [user, qid, wrong, resolved]);
      await tag(user, qid, g);
    };
    for (const x of h8.slice(0, 5)) await addMistake(x.id, 1, false, "G1");
    for (const x of h8.slice(5, 10)) await addMistake(x.id, 1, true, "G2");
    for (const x of h8.slice(10, 13)) await addMistake(x.id, 3, false, "G3");
    await addMistake(h8[13].id, 4, true, "G3");
    // Bộ đề phụ (sao chép vài câu của HSG6-01): ngừng xuất bản (về DRAFT), lưu trữ, đang có lượt thi
    const cols = (await q<{ c: string }>(`select column_name c from information_schema.columns where table_schema='public' and table_name='exam_questions' and column_name not in ('id','exam_set_id','group_id') order by ordinal_position`)).map((r) => `"${r.c}"`).join(", ");
    for (const [code, status, g] of [["REH-NGUNG", "DRAFT", "G4"], ["REH-LUUTRU", "ARCHIVED", "G5"], ["REH-DANGTHI", "IN_REVIEW", "G6"]] as const) {
      const [set] = await q<{ id: string }>(
        `insert into exam_sets (code, title, grade, skills, difficulty, duration_minutes, planned_questions, status)
         select $1::text, 'Diễn tập ' || $1::text, grade, skills, difficulty, duration_minutes, 3, $2 from exam_sets where code = 'HSG6-01' returning id`,
        [code, status],
      );
      const src = await q<{ id: string }>(`select q.id from exam_questions q join exam_sets e on e.id = q.exam_set_id where e.code = 'HSG6-01' and q.type = 'MCQ' order by q.position limit 3`);
      for (const x of src) {
        const [n] = await q<{ id: string }>(`insert into exam_questions (exam_set_id, ${cols}) select $1, ${cols} from exam_questions where id = $2 returning id`, [set.id, x.id]);
        await addMistake(n.id, 1, false, g);
      }
      if (code === "REH-DANGTHI") await q(`insert into exam_attempts (user_id, exam_set_id, status, deadline_at) values ($1, $2, 'IN_PROGRESS', now() + interval '1 hour')`, [s, set.id]);
    }
    const essay = (await qsOf("HSG8-01", "ESSAY"))[0];
    await addMistake(essay.id, 1, false, "G7");
    // Nhóm 9 (chuẩn bị): câu sai cũ ở HSG6-01, sẽ có lịch ôn sau 0016
    const h6 = await qsOf("HSG6-01");
    for (const [i, x] of h6.slice(0, 3).entries()) await addMistake(x.id, 2, i === 2, "G9");
  } else if (step === "at0016") {
    // Áp dụng đúng tới 0016 (thư mục migration tạm có journal cắt tại 0016)
    const dir = mkdtempSync(path.join(tmpdir(), "drizzle-0016-"));
    cpSync("drizzle", dir, { recursive: true });
    const jf = path.join(dir, "meta", "_journal.json");
    const j = JSON.parse(readFileSync(jf, "utf8"));
    j.entries = j.entries.filter((e: { idx: number }) => e.idx <= 16);
    writeFileSync(jf, JSON.stringify(j));
    await migrate(drizzle(pool), { migrationsFolder: dir });
    const s = await uid("hs.minhanh@edulingua.local");
    const g9 = await q<{ question_id: string }>(`select question_id from rehearsal_case where grp = 'G9' and user_id = $1`, [s]);
    for (const r of g9) {
      await q(`update mistake_entries set review_stage = 2, review_count = 2, best_stage = 2, correct_streak = 2, last_reviewed_at = now() - interval '1 day', next_review_at = now() + interval '2 days' where user_id = $1 and question_id = $2`, [s, r.question_id]);
      for (const st of [1, 2]) {
        await q(`insert into review_events (user_id, question_id, request_id, mode, given, correct, stage_before, stage_after, advanced, created_at) values ($1, $2, gen_random_uuid(), 'REVIEW', '0', true, $3, $4, true, now() - interval '${3 - st} days')`, [s, r.question_id, st - 1, st]);
      }
    }
  } else if (step === "oldwrite") {
    // Bản cũ v0.12.1 vẫn chạy sau migration: (a) thêm câu sai mới cho học sinh khác, (b) ghi sai lại một câu đang có lịch (nhóm 9)
    const s = await uid("hs.minhanh@edulingua.local");
    const o = await uid("hs.baokhang@edulingua.local");
    const h8 = await q<{ id: string }>(`select q.id from exam_questions q join exam_sets e on e.id = q.exam_set_id where e.code = 'HSG8-01' and q.type = 'MCQ' order by q.position limit 2`);
    for (const x of h8) {
      await q(`insert into mistake_entries (user_id, question_id, last_given, wrong_count) values ($1, $2, '1', 1)
               on conflict (user_id, question_id) do update set wrong_count = mistake_entries.wrong_count + 1, resolved = false, updated_at = now()`, [o, x.id]);
      await tag(o, x.id, "G8");
    }
    const g9 = (await q<{ question_id: string }>(`select question_id from rehearsal_case where grp = 'G9' and user_id = $1 order by question_id limit 1`, [s]))[0];
    await q(`update mistake_entries set wrong_count = wrong_count + 1, resolved = false, updated_at = now() where user_id = $1 and question_id = $2`, [s, g9.question_id]);
    await q(`update rehearsal_case set grp = 'G9' where question_id = $1`, [g9.question_id]);
    console.log(`Bản cũ ghi: 2 câu sai mới (hs.baokhang), 1 câu nhóm 9 bị sai lại (${g9.question_id.slice(0, 8)}…)`);
  } else if (step === "report") {
    const phase = process.argv[3] ?? "";
    const hasNew = (await q(`select 1 from information_schema.columns where table_name = 'mistake_entries' and column_name = 'review_enrolled_at'`)).length > 0;
    const rows = await q<Record<string, string | number | boolean | null>>(
      `select c.grp, count(*)::int n, count(*) filter (where m.resolved)::int resolved, sum(m.wrong_count)::int wrong_sum
       ${hasNew ? `, count(*) filter (where m.review_enrolled_at is not null or not m.resolved)::int in_schedule,
          count(*) filter (where m.review_origin = 'LEGACY')::int legacy, count(*) filter (where m.review_stage = 0 and m.mastered_at is null)::int stage0,
          count(*) filter (where m.review_stage > 0)::int staged, count(*) filter (where m.mastered_at is not null)::int mastered,
          count(*) filter (where m.wrong_count <> m.synced_wrong_count)::int unsynced` : ""}
       from rehearsal_case c join mistake_entries m on m.user_id = c.user_id and m.question_id = c.question_id group by c.grp order by c.grp`,
    );
    console.log(`\n=== ${phase} ===`);
    for (const r of rows) console.log(`${r.grp} ${GROUPS[String(r.grp)]}: ${JSON.stringify(Object.fromEntries(Object.entries(r).filter(([k]) => k !== "grp")))}`);
    if (hasNew && phase.startsWith("sau")) {
      // Trạng thái theo service v0.13 (cùng quy tắc với các màn hình)
      process.env.DATABASE_URL = url;
      const review = await import("../src/server/services/review.service");
      const { getDb, closeDb } = await import("../src/server/db/client");
      const db = getDb();
      for (const email of ["hs.minhanh@edulingua.local", "hs.baokhang@edulingua.local"]) {
        const u = await uid(email);
        const sum = await review.reviewSummary(db, u);
        const list = await review.listReviewItems(db, u, { tab: "all", filters: {}, page: 1 });
        const bank = await review.mistakeBank(db, u);
        const byGroup: Record<string, { smartReview: number; bankOpen: number; bankHidden: number; history: number }> = {};
        const cases = await q<{ question_id: string; grp: string }>(`select question_id, grp from rehearsal_case where user_id = $1`, [u]);
        const all = new Set<string>();
        for (let p = 1; p <= list.pages; p++) for (const i of (p === 1 ? list : await review.listReviewItems(db, u, { tab: "all", filters: {}, page: p })).items) all.add(i.questionId);
        for (const c of cases) {
          const g = (byGroup[c.grp] ??= { smartReview: 0, bankOpen: 0, bankHidden: 0, history: 0 });
          if (all.has(c.question_id)) g.smartReview++;
          const o = bank.open.find((x) => x.questionId === c.question_id);
          if (o) g.bankOpen++;
          if (o && !o.solution) g.bankHidden++;
          if (bank.history.some((h) => h.questionId === c.question_id)) g.history++;
        }
        console.log(`${email}: summary ${JSON.stringify({ toReview: sum.toReview, new: sum.newCount, due: sum.dueCount, learning: sum.learningCount, mastered: sum.masteredCount, total: sum.total, paused: sum.paused })}`);
        for (const [g, v] of Object.entries(byGroup).sort()) console.log(`   ${g} ${GROUPS[g]}: ${JSON.stringify(v)}`);
      }
      await closeDb();
    }
  } else {
    throw new Error("Bước không hợp lệ: prepare | at0016 | oldwrite | report");
  }
  await pool.end();
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
