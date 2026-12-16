/**
 * Tạo DỮ LIỆU GIẢ LẬP KHỐI LƯỢNG LỚN để đo hiệu năng báo cáo giáo viên (v0.8.5).
 *   PERF_DATABASE_URL=postgres://…/edulingua_perf npm run perf:seed -- [số học sinh=150] [số truyện=20] [số lượt/truyện=3]
 * Chỉ chạy trên CSDL thử nghiệm cục bộ (rào chắn destructive-guard) – xóa sạch rồi tạo lại.
 * Tài khoản giả lập dạng hs.perf001@edulingua.local, không dùng dữ liệu học sinh thật.
 */
import { loadEnv } from "./load-env";
loadEnv();
const url = process.env.PERF_DATABASE_URL;
if (!url) throw new Error("Cần PERF_DATABASE_URL (CSDL riêng để đo hiệu năng).");
process.env.DATABASE_URL = url;

import { sql } from "drizzle-orm";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { closeDb, getDb } from "../src/server/db/client";
import { seedDatabase } from "../src/server/db/seed";
import { assertDisposableDatabase } from "../src/server/db/destructive-guard";
import { gradeStoryExercises, type StoryExercises } from "../src/lib/story-exercises";

const [STUDENTS, STORIES, ATTEMPTS] = process.argv.slice(2).map(Number);
const nStudents = STUDENTS || 150;
const nStories = STORIES || 20;
const nAttempts = ATTEMPTS || 3;

async function main() {
  await assertDisposableDatabase(url!, { purpose: "tạo dữ liệu đo hiệu năng", mustDifferFrom: process.env.ORIGINAL_DATABASE_URL ?? null });
  const db = getDb();
  await db.execute(sql`drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;`);
  await migrate(db, { migrationsFolder: "./drizzle" });
  await seedDatabase(db);
  const t0 = Date.now();
  // Nhân bản truyện mẫu thành nStories truyện đã xuất bản
  const base = (await db.execute(sql`select * from stories where status = 'PUBLISHED' and exercises is not null order by slug`)).rows as Record<string, unknown>[];
  for (let i = base.length; i < nStories; i++) {
    const b = base[i % base.length];
    await db.execute(sql`insert into stories (slug, title, title_vi, reading_level, cefr_range, target_words, summary_vi, image_key, status, body, source, rights_confirmed, exercises)
      values (${`${b.slug}-ban-${i}`}, ${`${b.title} (${i})`}, ${b.title_vi}, ${b.reading_level}, ${b.cefr_range}, ${b.target_words}, ${b.summary_vi}, ${b.image_key}, 'PUBLISHED', ${b.body}, ${b.source}, true, ${JSON.stringify(b.exercises)}::jsonb)`);
  }
  const hash = ((await db.execute(sql`select password_hash from users where email = 'hs.minhanh@edulingua.local'`)).rows[0] as { password_hash: string }).password_hash;
  await db.execute(sql`insert into users (email, full_name, role, password_hash, status, grade, consent_accepted_at)
    select 'hs.perf' || lpad(g::text, 3, '0') || '@edulingua.local', 'Học sinh giả lập ' || lpad(g::text, 3, '0'), 'STUDENT', ${hash}, 'ACTIVE', 8, now()
    from generate_series(1, ${nStudents}) g`);
  const cls = ((await db.execute(sql`select id from classes limit 1`)).rows[0] as { id: string }).id;
  await db.execute(sql`insert into class_members (class_id, student_id) select ${cls}, id from users where email like 'hs.perf%' on conflict do nothing`);
  const studs = ((await db.execute(sql`select id from users where email like 'hs.perf%' order by email`)).rows as { id: string }[]).map((r) => r.id);
  const sts = (await db.execute(sql`select id, exercises, coalesce(array_length(regexp_split_to_array(trim(body), '\\s+'), 1), 0) as words from stories where status = 'PUBLISHED' order by slug limit ${nStories}`)).rows as { id: string; exercises: StoryExercises; words: number }[];
  // Tiến độ + bài làm (điểm ngẫu nhiên có xác định – chỉ là DỮ LIỆU GIẢ LẬP để đo tốc độ)
  let seed = 42;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31);
  const rows: string[] = [];
  const progRows: string[] = [];
  for (const u of studs) {
    for (const s of sts) {
      const total = 20;
      const viewed = Math.floor(rnd() * (total + 1));
      progRows.push(`('${u}','${s.id}','{${[...Array(viewed).keys()].join(",")}}','{}',${total},now(),${Math.floor(rnd() * 900)},${viewed === total ? "now()" : "null"})`);
      for (let a = 0; a < nAttempts; a++) {
        const answers: Record<string, string | number> = {};
        for (const it of [...s.exercises.comprehension, ...s.exercises.vocabulary]) answers[it.id] = "options" in it ? Math.floor(rnd() * 4) : rnd() > 0.5 ? "reach" : "x";
        const g = gradeStoryExercises(s.exercises, answers);
        const json = (o: unknown) => `'${JSON.stringify(o).replace(/'/g, "''")}'::jsonb`;
        rows.push(`('${u}','${s.id}',${json(answers)},${json(g.results)},${g.score},${g.maxScore},now() - interval '${(nAttempts - a) * 60} minutes')`);
      }
    }
  }
  for (let i = 0; i < progRows.length; i += 2000)
    await db.execute(sql.raw(`insert into story_progress (user_id, story_id, sentences_read, sentences_listened, total_sentences, opened_at, seconds_spent, completed_at) values ${progRows.slice(i, i + 2000).join(",")} on conflict do nothing`));
  for (let i = 0; i < rows.length; i += 1000)
    await db.execute(sql.raw(`insert into story_exercise_attempts (user_id, story_id, answers, results, score, max_score, created_at) values ${rows.slice(i, i + 1000).join(",")}`));
  await db.execute(sql`analyze`);
  console.log(`Đã tạo ${studs.length} học sinh, ${sts.length} truyện, ${progRows.length} dòng tiến độ, ${rows.length} lượt bài tập trong ${Date.now() - t0} ms. Lớp: ${cls}`);
  await closeDb();
}
main().catch(async (e) => {
  console.error(e instanceof Error ? e.message : e);
  await closeDb();
  process.exit(1);
});
