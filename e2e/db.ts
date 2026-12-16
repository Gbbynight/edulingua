import { Pool } from "pg";
import { loadEnv } from "../scripts/load-env";

/** Truy vấn trực tiếp CSDL kiểm thử E2E (chỉ để kiểm chứng kết quả, không dùng trong ứng dụng). */
loadEnv();
let pool: Pool | null = null;
export async function q<T = Record<string, unknown>>(text: string, params: unknown[] = []): Promise<T[]> {
  pool ??= new Pool({ connectionString: process.env.TEST_DATABASE_URL, max: 2 });
  return (await pool.query(text, params)).rows as T[];
}
export async function progressOf(email: string, slug: string) {
  const [r] = await q<{ sentences_read: number[]; sentences_listened: number[]; seconds_spent: number }>(
    `select p.sentences_read, p.sentences_listened, p.seconds_spent from story_progress p join users u on u.id = p.user_id join stories s on s.id = p.story_id where u.email = $1 and s.slug = $2`,
    [email, slug],
  );
  return r ?? null;
}
export async function resetProgress(email: string, slug: string) {
  await q(`delete from story_progress p using users u, stories s where u.id = p.user_id and s.id = p.story_id and u.email = $1 and s.slug = $2`, [email, slug]);
}
