import { test, expect } from "@playwright/test";
import grade6 from "../content/grammar/grade6.json";
import grade7 from "../content/grammar/grade7.json";
import grade8 from "../content/grammar/grade8.json";
import grade9 from "../content/grammar/grade9.json";
import { ACCOUNTS, login } from "./helpers";

const topic = grade6.topics.find((t) => t.slug === "present-simple")!;
const qs = topic.questions.filter((q) => q.level === "recognition") as { id: string; answer?: string; accept?: string[] }[];

test("ngữ pháp: từ Luyện vào chuyên đề, nghe ví dụ, nộp bài, xem giải thích, lưu kết quả", async ({ page }) => {
  await page.addInitScript(() => {
    const spoken: string[] = [];
    Object.defineProperty(window, "__spoken", { value: spoken });
    Object.defineProperty(window, "speechSynthesis", { value: { cancel() {}, getVoices: () => [], speak: (u: SpeechSynthesisUtterance) => { spoken.push(u.text); } } });
  });
  await login(page, ACCOUNTS.student);
  await page.goto("/student/practice");
  await page.getByRole("link", { name: /Ôn luyện ngữ pháp/ }).click();
  // Mở đúng khối của học sinh (lớp 8), rồi chuyển sang lớp 6
  await expect(page.getByTestId("grammar-finished")).toContainText("Lớp 8");
  await page.getByRole("link", { name: "Lớp 6", exact: true }).click();
  await expect(page.getByTestId("grammar-finished")).toContainText("Lớp 6");
  await expect(page.getByTestId("grammar-topic")).toHaveCount(grade6.topics.length);
  await page.getByTestId("grammar-topic").filter({ hasText: "Thì hiện tại đơn" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(topic.titleVi);

  await page.getByTestId("grammar-example").nth(3).getByRole("button").first().click();
  expect(await page.evaluate(() => (window as unknown as { __spoken: string[] }).__spoken.at(-1))).toBe("Water boils at one hundred degrees Celsius.");
  await page.getByTestId("subject-switcher").getByRole("button", { name: "They" }).click();
  await expect(page.getByTestId("subject-switcher")).toContainText("They don't play chess.");

  const quiz = page.getByTestId("grammar-quiz");
  await quiz.getByRole("button", { name: "Nộp bài" }).click();
  await expect(quiz.getByRole("alert")).toContainText("chưa làm câu nào");
  // Đáp án không có sẵn trong trang trước khi nộp
  await expect(quiz.getByTestId("grammar-explain")).toHaveCount(0);
  expect(await page.content()).not.toContain("go thêm -es");
  const cards = quiz.getByTestId("grammar-question");
  for (const [i, q] of qs.entries()) {
    if (q.accept) await cards.nth(i).getByRole("textbox").fill(` ${q.accept[0].toUpperCase()}. `);
    else await cards.nth(i).locator(`input[value="${i === 0 ? "D" : q.answer}"]`).check();
  }
  await quiz.getByRole("button", { name: "Nộp bài" }).click();
  await expect(quiz.getByTestId("grammar-score")).toContainText(`${qs.length - 1}/${qs.length}`);
  await expect(cards.nth(0)).toHaveAttribute("data-correct", "false");
  await expect(cards.nth(0)).toContainText("Em chọn, chưa đúng.");
  await expect(quiz.getByTestId("grammar-explain")).toHaveCount(qs.length);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);

  // Quay lại bằng nút Back vẫn phải thấy kết quả mới
  await page.goBack();
  await expect(page.getByTestId("grammar-topic").filter({ hasText: `Nhận biết ${qs.length - 1}/${qs.length}` })).toHaveCount(1);
});

test("ôn tập cuối chặng: câu sai có đường dẫn xem lại chuyên đề", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar?grade=6");
  await page.getByTestId("grammar-review").first().click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Ôn tập chặng 1");
  const quiz = page.getByTestId("grammar-quiz");
  await quiz.getByTestId("grammar-question").first().locator('input[value="A"]').check();
  // Enter trong ô tự điền không nộp bài; nộp khi còn câu trống phải bấm lần hai
  await quiz.getByRole("textbox").first().fill("xyz");
  await quiz.getByRole("textbox").first().press("Enter");
  await expect(quiz.getByRole("alert")).toHaveCount(0);
  await quiz.getByRole("button", { name: "Nộp bài" }).click();
  await expect(quiz.getByRole("alert")).toContainText("Em còn 8 câu chưa làm");
  await expect(quiz.getByTestId("grammar-score")).toHaveCount(0);
  await quiz.getByRole("button", { name: "Nộp luôn" }).click();
  await quiz.getByRole("link", { name: "Xem lại: Đại từ nhân xưng" }).first().click();
  await expect(page.getByTestId("grammar-map")).toContainText("Đại từ đứng ở đâu?");
});

test("lớp 7: đổi khối, làm bài kiểm tra, xem xếp loại", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar?grade=6");
  await page.getByRole("link", { name: "Lớp 7", exact: true }).click();
  await expect(page.getByTestId("grammar-stage")).toHaveCount(4);
  await page.getByTestId("grammar-topic").and(page.locator('a[href="/student/grammar/7/although-though"]')).click();
  const quiz = page.getByTestId("grammar-quiz");
  await quiz.getByRole("button", { name: "Kiểm tra" }).click();
  const tests = grade7.topics.find((t) => t.slug === "although-though")!.questions.filter((q) => q.level === "test") as { answer?: string }[];
  for (const [i, q] of tests.entries()) await quiz.getByTestId("grammar-question").nth(i).locator(`input[value="${q.answer}"]`).check();
  await quiz.getByRole("button", { name: "Nộp bài" }).click();
  await expect(quiz.getByTestId("grammar-score")).toContainText("Kiểm tra: em đúng 15/15 câu");
  await expect(quiz.getByTestId("grammar-verdict")).toContainText("Đạt");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
});

test("đề HSG lớp 6, mục Kiến thức ngôn ngữ có lối sang ngữ pháp", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/hsg?grade=6&type=KIEN_THUC");
  const link = page.getByTestId("grammar-link");
  if ((await link.count()) === 0) test.skip(true, "Dữ liệu mẫu chưa có đề lớp 6 ở mục này");
  await link.click();
  await expect(page).toHaveURL(/\/student\/grammar\?grade=6/);
});

test("chuyên đề về thì: mỗi chuyên đề có công thức, biểu đồ, bài giải mẫu và không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  for (const path of [grade6, grade7, grade8, grade9].flatMap((b) => b.topics.filter((t) => "visual" in t).map((t) => `${b.grade}/${t.slug}`))) {
    await page.goto(`/student/grammar/${path}`);
    const visual = page.getByTestId("grammar-visual");
    await expect(visual.getByRole("heading", { name: "Bài giải mẫu" })).toBeVisible();
    expect(await visual.getByTestId("formula-row").count()).toBeGreaterThanOrEqual(4);
    for (const width of [360, 390]) {
      await page.setViewportSize({ width, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${path} ${width}px`).toBeLessThanOrEqual(1);
    }
  }
});

test("so sánh: đổi kiểu so sánh, ghép câu sai rồi đúng", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/6/comparatives");
  const builder = page.getByTestId("comparison-builder");
  await expect(builder.getByTestId("comparison-sentence")).toHaveText("My dog is bigger than your dog.");
  await builder.getByRole("button", { name: "Bằng", exact: true }).click();
  await builder.getByRole("button", { name: "intelligent" }).click();
  await expect(builder.getByTestId("comparison-sentence")).toHaveText("My dog is as intelligent as your dog.");
  const puzzle = page.getByTestId("sentence-puzzle");
  const pick = async (words: string[]) => { for (const w of words) await puzzle.getByTestId("puzzle-tiles").getByRole("button", { name: w, exact: true }).click(); };
  await pick(["Elephants", "are", "more", "bigger", "than", "horses."]);
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("không thêm more");
  await puzzle.getByRole("button", { name: "Bỏ more" }).click();
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("Elephants are bigger than horses.");
  await puzzle.getByRole("button", { name: "Câu tiếp theo" }).click();
  await expect(puzzle).toContainText("Câu 2/6");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.goto("/student/grammar/6/superlatives");
  await expect(page.getByTestId("comparison-sentence")).toHaveText("My dog is the biggest of the three.");
  expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(1);
  await page.goto("/student/grammar/6/present-simple");
  await expect(page.getByTestId("sentence-puzzle")).toHaveCount(0);
});

test("so sánh lớp 7: bảng số lượng, ghép câu và không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/7/comparatives-superlatives");
  await expect(page.getByTestId("comparison-sentence")).toHaveText("This song is more popular than that one.");
  await page.goto("/student/grammar/7/as-as");
  const quantity = page.getByTestId("comparison-builder").filter({ hasText: "So sánh số lượng" });
  await quantity.getByRole("button", { name: "money" }).click();
  await expect(quantity.getByTestId("comparison-sentence")).toHaveText("I have as much money as Lan.");
  await quantity.getByRole("button", { name: "Không nhiều bằng" }).click();
  await expect(quantity).toContainText("I have less money than Lan.");
  const puzzle = page.getByTestId("sentence-puzzle");
  const tiles = puzzle.getByTestId("puzzle-tiles");
  for (const w of ["Painting", "is", "as", "interesting"]) await tiles.getByRole("button", { name: w, exact: true }).first().click();
  await tiles.getByRole("button", { name: "as", exact: true }).last().click();
  await tiles.getByRole("button", { name: "photography.", exact: true }).click();
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("Painting is as interesting as photography.");
  for (const slug of ["comparatives-superlatives", "as-as"]) for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/student/grammar/7/${slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${slug} ${width}px`).toBeLessThanOrEqual(1);
  }
});

test("so sánh trạng từ lớp 8: bảng đổi câu, ghép câu và không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar/8/comparative-adverbs-long-irregular");
  const builder = page.getByTestId("comparison-builder");
  await expect(builder.getByTestId("comparison-sentence")).toHaveText("Nam eats more quickly than Long.");
  await builder.getByRole("button", { name: "Không bằng" }).click();
  await expect(builder.getByTestId("comparison-sentence")).toHaveText("Nam doesn't eat as quickly as Long.");
  for (const slug of ["comparative-adverbs-long-irregular", "comparative-adverbs-short"]) for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto(`/student/grammar/8/${slug}`);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${slug} ${width}px`).toBeLessThanOrEqual(1);
  }
  const puzzle = page.getByTestId("sentence-puzzle");
  for (const w of ["Rabbits", "run", "faster", "than", "tortoises."]) await puzzle.getByTestId("puzzle-tiles").getByRole("button", { name: w, exact: true }).click();
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("Rabbits run faster than tortoises.");
});

test("tọa độ thì lớp 9: chọn ô, đổi bị động, ô hiếm gặp và không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/student/grammar/9/tense-coordinates");
    const grid = page.getByTestId("tense-grid"), detail = page.getByTestId("tense-detail");
    await grid.getByRole("button", { name: /Tương lai hoàn thành tiếp diễn/ }).click();
    await expect(detail).toContainText("will have been writing");
    await grid.getByRole("button", { name: /Quá khứ đơn/ }).click();
    await grid.getByRole("button", { name: "Bị động" }).click();
    await expect(detail).toContainText("The letter was written yesterday.");
    await grid.getByRole("button", { name: /Hiện tại hoàn thành tiếp diễn/ }).click();
    await expect(detail).toContainText("rất hiếm gặp");
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${width}px`).toBeLessThanOrEqual(1);
  }
});

test("cách đặt câu đúng: đứng đầu lớp 6, bảng so câu, ghép câu và không tràn ngang", async ({ page }) => {
  await login(page, ACCOUNTS.student);
  await page.goto("/student/grammar?grade=6");
  await page.getByTestId("grammar-topic").first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cách đặt câu đúng");
  await expect(page.getByTestId("sentence-frames")).toContainText("listen to + cái gì");
  const puzzle = page.getByTestId("sentence-puzzle");
  const pick = async (words: string[]) => { for (const w of words) await puzzle.getByTestId("puzzle-tiles").getByRole("button", { name: w, exact: true }).click(); };
  await pick(["I", "listen", "at", "music", "in the evening."]);
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("Listen đi với to");
  await puzzle.getByTestId("puzzle-line").getByRole("button", { name: "Bỏ at" }).click();
  await puzzle.getByTestId("puzzle-line").getByRole("button", { name: "Bỏ music" }).click();
  await puzzle.getByTestId("puzzle-line").getByRole("button", { name: "Bỏ in the evening." }).click();
  await pick(["to", "music", "in the evening."]);
  await puzzle.getByRole("button", { name: "Kiểm tra" }).click();
  await expect(puzzle.getByTestId("puzzle-result")).toContainText("I listen to music in the evening.");
  for (const width of [360, 390]) {
    await page.setViewportSize({ width, height: 844 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), `${width}px`).toBeLessThanOrEqual(1);
  }
});
