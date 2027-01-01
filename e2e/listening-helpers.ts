import { expect, type Browser, type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { q } from "./db";
import { ACCOUNTS, login } from "./helpers";

export const CODE = "HSG9-BD07", ID = `${CODE}-1`;
type Q = { correctIndex: number; options: string[]; prompt: string };
export const QUESTIONS = JSON.parse(readFileSync(`content/hsg9/${CODE}.json`, "utf8")).groups[0].questions as Q[];
export const CLIPS = JSON.parse(readFileSync("content/listening/timings.json", "utf8"))[ID] as [number, string, number, number][];

/** Nhập và phát hành Bộ đề có bài nghe (một lần cho cả lượt chạy). */
export async function publishSet(browser: Browser) {
  const [set] = await q<{ id: string }>("select id from exam_sets where code = $1", [CODE]);
  if (!set) {
    const admin = await (await browser.newContext()).newPage();
    await login(admin, ACCOUNTS.admin);
    await admin.goto("/admin/hsg");
    await admin.getByTestId("exam-import-file").setInputFiles(`content/hsg9/${CODE}.json`);
    await admin.getByTestId("import-commit").click();
    await expect(admin.getByTestId("exam-row").filter({ hasText: CODE })).toBeVisible();
    await admin.context().close();
  }
  await q("update exam_sets set status = 'PUBLISHED' where code = $1", [CODE]);
  await q("delete from learning_activities where kind = 'listening.test'");
}
/** Ẩn lại để không ảnh hưởng các bài kiểm thử khác. */
export const hideSet = () => q("update exam_sets set status = 'DRAFT' where code = $1", [CODE]);

/** Giữ lại đối tượng Audio của trang để tua tới gần cuối bài, khỏi chờ nghe hết. */
export const watchAudio = (page: Page) =>
  page.addInitScript(() => {
    const Real = window.Audio;
    window.Audio = function (src?: string) { const a = new Real(src); (window as unknown as { __a: HTMLAudioElement }).__a = a; return a; } as unknown as typeof Audio;
  });
type W = { __a?: HTMLAudioElement };
export const audio = (page: Page) => page.evaluate(() => { const a = (window as unknown as W).__a; return a ? { t: a.currentTime, paused: a.paused, rate: a.playbackRate, d: a.duration } : null; });
export async function skipToEnd(page: Page) {
  await expect.poll(async () => (await audio(page))?.t ?? 0).toBeGreaterThan(0.1);
  await page.evaluate(() => { const a = (window as unknown as W).__a!; a.currentTime = a.duration - 0.4; });
}
