import { expect, test } from "@playwright/test";
import { ACCOUNTS, login } from "./helpers";
import { check } from "./overflow-helpers";

/** v0.9.0 – Học sinh làm bài học trên điện thoại màn hẹp: không tràn chữ, sắp xếp câu bằng chạm. */
test("bài học dùng được ở 360px: không tràn chữ, chạm để sắp xếp câu, nộp được bài", async ({ page }) => {
  test.setTimeout(120_000);
  await login(page, ACCOUNTS.teacher);
  // Tạo bài qua API của chính website (cùng nguồn gửi, có kiểm tra quyền)
  const id = await page.evaluate(async () => {
    const post = (url: string, method: string, body: unknown) =>
      fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }).then(async (r) => {
        if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
        return r.json();
      });
    const meta = { title: "Mobile – Ordering a long sentence for small screens", skill: "GRAMMAR" };
    const { id } = await post("/api/v1/teacher/lessons", "POST", meta);
    await post(`/api/v1/teacher/lessons/${id}`, "PUT", {
      ...meta,
      version: 1,
      content: {
        items: [
          { id: "q1", kind: "ORDER", prompt: "", sentence: "My grandmother / has been living / in the countryside / since she retired" },
          { id: "q2", kind: "MCQ", prompt: "Which word is a noun?", options: ["beautiful", "happiness", "quickly", "extraordinarily"], answer: 1 },
          { id: "q3", kind: "MATCH", prompt: "", pairs: [{ left: "environment", right: "môi trường sống xung quanh" }, { left: "pollution", right: "sự ô nhiễm" }] },
        ],
      },
    });
    await post(`/api/v1/teacher/lessons/${id}`, "PATCH", { status: "PUBLISHED" });
    return id as string;
  });
  await page.context().clearCookies();
  await login(page, ACCOUNTS.student);
  await page.setViewportSize({ width: 360, height: 760 });
  expect(await check(page, `/student/lessons/${id}`)).toEqual([]);
  for (const w of ["My grandmother", "has been living", "in the countryside", "since she retired"]) {
    await page.getByTestId("item-q1").getByRole("button", { name: w, exact: true }).click();
  }
  await page.getByTestId("item-q2").getByLabel("happiness", { exact: true }).check();
  await page.getByTestId("lesson-submit").click();
  await expect(page.getByTestId("lesson-score")).toHaveText("2/4");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(361);
});
