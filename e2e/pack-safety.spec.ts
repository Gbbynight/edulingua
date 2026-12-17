import { test, expect, type Page } from "@playwright/test";
import { copyFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { ACCOUNTS, login } from "./helpers";
import { q } from "./db";
import { seedSyncStory, SYNC_SLUG } from "./karaoke-helpers";

/**
 * v0.8.11 – tải/cập nhật học liệu ngoại tuyến AN TOÀN:
 *  1. Giáo viên thay giọng đọc ĐÚNG LÚC học sinh đang tải → máy lưu audio mới + mốc mới (không lẫn cũ/mới).
 *  2. Mất mạng giữa lúc cập nhật → bản cũ còn nguyên, học ngoại tuyến được.
 *  3. Hết dung lượng khi lưu → bản cũ còn nguyên, audio dở dang được dọn.
 */
test.describe.configure({ mode: "serial" });

const V1 = "story-audio/sync-test.mp3";
const V2 = "story-audio/sync-test-v2.mp3";
const ver = (p: string) =>
  createHash("sha256").update(p).digest("hex").slice(0, 16);

test.beforeAll(async () => {
  await seedSyncStory();
  await copyFile(
    path.resolve("e2e/fixtures/sync-story-v2.mp3"),
    path.resolve("storage/e2e/story-audio/sync-test-v2.mp3"),
  );
  const [s] = await q<{ id: string }>(
    `select id from stories where slug = $1`,
    [SYNC_SLUG],
  );
  const [old] = await q<{
    words: unknown;
    sentences: unknown;
    body_hash: string;
  }>(
    `select words, sentences, body_hash from story_audio_timings where story_id = $1`,
    [s.id],
  );
  await q(
    `insert into story_audio_timings (story_id, audio_path, source, status, granularity, coverage, body_hash, words, sentences)
     values ($1, $2, 'azure-tts', 'READY', 'word', 1, $3, $4, $5) on conflict do nothing`,
    [
      s.id,
      V2,
      old.body_hash,
      JSON.stringify(old.words),
      JSON.stringify(old.sentences),
    ],
  );
});
test.afterAll(async () => {
  await q(`delete from stories where slug = $1`, [SYNC_SLUG]);
});

const useAudio = (p: string) =>
  q(`update stories set audio_path = $1, updated_at = now() where slug = $2`, [
    p,
    SYNC_SLUG,
  ]);

async function savedState(page: Page) {
  return page.evaluate(async (slug) => {
    const pack = await new Promise<{
      audioVersion: string | null;
      contentVersion?: string;
    } | null>((resolve) => {
      const r = indexedDB.open("edulingua-packs", 1);
      r.onsuccess = () => {
        const g = r.result.transaction("packs").objectStore("packs").get(slug);
        g.onsuccess = () => resolve(g.result ?? null);
        g.onerror = () => resolve(null);
      };
      r.onerror = () => resolve(null);
    });
    const c = await caches.open("edulingua-packs-audio");
    const audio = await Promise.all(
      (await c.keys())
        .filter((k) => k.url.includes(slug))
        .map(async (k) => ({
          v: new URL(k.url).searchParams.get("v"),
          size: (await (await c.match(k))!.arrayBuffer()).byteLength,
        })),
    );
    return { audioVersion: pack?.audioVersion ?? null, audio };
  }, SYNC_SLUG);
}

async function openDownloads(page: Page) {
  await page.goto("/student/downloads");
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await expect
    .poll(() =>
      page.evaluate(() => Boolean(navigator.serviceWorker.controller)),
    )
    .toBe(true);
  return page.locator(`[data-testid="download-row"][data-slug="${SYNC_SLUG}"]`);
}

// Một phiên trình duyệt cho cả 3 tình huống: học liệu đã tải nằm trong bộ nhớ của trình duyệt đó.
test("tải/cập nhật học liệu ngoại tuyến an toàn: thay audio giữa chừng, mất mạng, hết dung lượng", async ({
  page,
  context,
}) => {
  test.setTimeout(180_000);
  await test.step("giáo viên thay giọng đọc ĐÚNG LÚC học sinh đang tải → lưu đúng audio MỚI (không lưu audio mới dưới mã cũ)", async () => {
    await useAudio(V1);
    await login(page, ACCOUNTS.student2);
    const row = await openDownloads(page);
    let raced = false;
    // Thông tin truyện (mã audio cũ) đã về tới máy, rồi giáo viên thay giọng đọc trước khi máy kịp tải audio
    await page.route(`**/api/v1/stories/${SYNC_SLUG}/pack`, async (route) => {
      const res = await route.fetch();
      if (!raced) {
        raced = true;
        await useAudio(V2);
      }
      await route.fulfill({ response: res });
    });
    const audio409: number[] = [];
    page.on(
      "response",
      (r) =>
        r.url().includes(`/stories/${SYNC_SLUG}/audio`) &&
        audio409.push(r.status()),
    );
    await row.getByTestId("download-one").click();
    await expect(row).toHaveAttribute("data-saved", "true");
    expect(
      audio409,
      "máy chủ từ chối trả audio mới dưới mã phiên bản cũ",
    ).toContain(409);
    const st = await savedState(page);
    expect(st.audioVersion).toBe(ver(V2));
    expect(st.audio).toEqual([{ v: ver(V2), size: 173497 }]); // đúng file audio mới, không còn bản nào khác
    await page.unroute(`**/api/v1/stories/${SYNC_SLUG}/pack`);
  });

  await test.step("mất mạng giữa lúc cập nhật → bản cũ còn nguyên và học ngoại tuyến được; có mạng lại → cập nhật xong", async () => {
    await useAudio(V1); // có bản mới trên máy chủ
    const row = await openDownloads(page);
    await expect(row).toHaveAttribute("data-outdated", "true");
    await context.route(
      `**/api/v1/stories/${SYNC_SLUG}/audio?v=${ver(V1)}`,
      (route) => route.abort("internetdisconnected"),
    );
    await row.getByTestId("update-pack").click();
    await expect(page.getByTestId("downloads-msg")).toContainText(
      "Mất kết nối",
    );
    expect(await savedState(page)).toEqual({
      audioVersion: ver(V2),
      audio: [{ v: ver(V2), size: 173497 }],
    });
    // Học ngoại tuyến vẫn dùng bản cũ đầy đủ
    await context.setOffline(true);
    await page.goto(`/offline?story=${SYNC_SLUG}`);
    await expect(page.getByTestId("offline-reader")).toBeVisible();
    await page.waitForFunction(() => {
      const a = document.querySelector<HTMLAudioElement>(
        "[data-testid=story-audio]",
      );
      return a && Number.isFinite(a.duration) && a.duration > 0;
    });
    await context.setOffline(false);
    await context.unroute(
      `**/api/v1/stories/${SYNC_SLUG}/audio?v=${ver(V1)}`);
    const row2 = await openDownloads(page);
    await row2.getByTestId("update-pack").click();
    await expect(row2).toHaveAttribute("data-outdated", "false");
    const st = await savedState(page);
    expect(st.audioVersion).toBe(ver(V1));
    expect(st.audio.map((a) => a.v)).toEqual([ver(V1)]);
  });

  await test.step("hết dung lượng khi lưu bản mới → bản cũ còn nguyên, audio dở dang được dọn, báo rõ", async () => {
    await useAudio(V2);
    const row = await openDownloads(page);
    await expect(row).toHaveAttribute("data-outdated", "true");
    // Giả lập kho trên máy đầy đúng lúc ghi nội dung (sau khi audio mới đã vào bộ đệm)
    await page.evaluate(() => {
      IDBObjectStore.prototype.put = function () {
        throw new DOMException("Quota exceeded", "QuotaExceededError");
      };
    });
    await row.getByTestId("update-pack").click();
    await expect(page.getByTestId("downloads-msg")).toContainText("dung lượng");
    expect(await savedState(page)).toEqual({
      audioVersion: ver(V1),
      audio: [{ v: ver(V1), size: expect.any(Number) }],
    });
  });
});
