import { expect, type Page } from "@playwright/test";
import { ACCOUNTS } from "./helpers";
import { q } from "./db";

export const REVIEW_CLASS_CODE = "SRVIEW13";

/** Dữ liệu kiểm thử Smart Review: tài khoản giả lập riêng, câu sai tạo qua luồng nộp bài thi thật. */
export async function ensureStudent(a: { email: string; name: string }, inClass: boolean) {
  await q(
    `insert into users (email, password_hash, full_name, role, grade, level, consent_accepted_at)
     select $1, password_hash, $2, 'STUDENT', 8, 'B1', now() from users where email = $3
     on conflict do nothing`,
    [a.email, a.name, ACCOUNTS.student],
  );
  if (inClass) {
    // Lớp riêng cho kiểm thử Smart Review (không đụng sĩ số/kết quả lớp mẫu HSG8A1EL của kiểm thử khác)
    await q(
      `insert into classes (name, grade, school_year, join_code, teacher_id)
       select 'Lớp kiểm thử Smart Review', 8, '2026-2027', $1, id from users where email = $2
       on conflict do nothing`,
      [REVIEW_CLASS_CODE, ACCOUNTS.teacher],
    );
    await q(
      `insert into class_members (class_id, student_id)
       select c.id, u.id from classes c, users u where c.join_code = $1 and u.email = $2 on conflict do nothing`,
      [REVIEW_CLASS_CODE, a.email],
    );
  }
}
export const uid = async (email: string) => (await q<{ id: string }>(`select id from users where email = $1`, [email]))[0].id;
export const eventsOf = async (email: string) => Number((await q<{ n: string }>(`select count(*) n from review_events e join users u on u.id = e.user_id where u.email = $1`, [email]))[0].n);

export async function submitBlankExam(page: Page, code: string) {
  const origin = new URL(page.url()).origin;
  const start = await page.request.post(`/api/v1/exams/${code}/attempts`, { headers: { origin } });
  expect(start.ok()).toBeTruthy();
  const { attemptId } = (await start.json()) as { attemptId: string };
  const sub = await page.request.post(`/api/v1/attempts/${attemptId}/submit`, { headers: { origin }, data: { answers: {} } });
  expect(sub.ok()).toBeTruthy();
}


export async function ensureMistakes(page: Page, email: string) {
  if ((await q(`select 1 from mistake_entries where user_id = $1 limit 1`, [await uid(email)])).length === 0) await submitBlankExam(page, "HSG8-01");
}
