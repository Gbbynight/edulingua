import { defineConfig, devices } from "@playwright/test";
import { loadEnv } from "./scripts/load-env";

loadEnv();
const PORT = Number(process.env.E2E_PORT ?? 3100);
const testDb = process.env.TEST_DATABASE_URL;
if (!testDb) throw new Error("Cần TEST_DATABASE_URL cho E2E");
// Cho phép dùng Chromium có sẵn trên máy chủ CI (PW_CHROMIUM_EXECUTABLE)
const executablePath = process.env.PW_CHROMIUM_EXECUTABLE || undefined;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"], ["html", { open: "never" }]],
  globalSetup: "./e2e/global-setup.ts",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    launchOptions: { executablePath },
  },
  projects: [
    {
      name: "desktop-chromium",
      // Micro giả lập để kiểm thử ghi âm (không cần thiết bị thật)
      use: { ...devices["Desktop Chrome"], permissions: ["microphone"], launchOptions: { executablePath, args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] } },
      testIgnore: /mobile\.spec\.ts/,
    },
    { name: "mobile-390", use: { ...devices["Pixel 7"], viewport: { width: 390, height: 844 }, launchOptions: { executablePath } }, testMatch: /mobile\.spec\.ts/ },
    // Đa trình duyệt (v0.10.1): bật bằng PW_CROSS_BROWSER=1 (CI cài sẵn Firefox & WebKit). Chạy bộ kiểm thử khói.
    ...(process.env.PW_CROSS_BROWSER === "1"
      ? [
          { name: "firefox", use: { ...devices["Desktop Firefox"], launchOptions: {} }, testMatch: /cross-browser\.spec\.ts/ },
          { name: "webkit", use: { ...devices["Desktop Safari"], launchOptions: {} }, testMatch: /cross-browser\.spec\.ts/ },
          { name: "mobile-safari", use: { ...devices["iPhone 13"], launchOptions: {} }, testMatch: /cross-browser\.spec\.ts/ },
        ]
      : []),
  ],
  webServer: [
    // Máy chủ AI giả: kiểm thử chạy nguyên đường gọi AI mà không ra mạng, không tốn tiền
    { command: `npx tsx e2e/fake-anthropic-server.ts ${PORT + 1}`, url: `http://127.0.0.1:${PORT + 1}/`, reuseExistingServer: false, timeout: 30_000 },
    {
    // Yêu cầu đã chạy `npm run build` trước
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/api/v1/health`,
    reuseExistingServer: false,
    timeout: 60_000,
    env: { DATABASE_URL: testDb, APP_URL: `http://localhost:${PORT}`, NODE_ENV: "production", STORAGE_DIR: "storage/e2e", AI_SPEECH_PROVIDER: "", AI_SPEECH_API_KEY: "", AI_LLM_PROVIDER: "anthropic", AI_LLM_API_KEY: "e2e-fake-key", AI_LLM_MODEL: "", AI_LLM_MONTHLY_BUDGET_USD: "20", AI_LLM_TEACHER_MONTHLY_USD: "20", ANTHROPIC_BASE_URL: `http://127.0.0.1:${PORT + 1}` },
    },
  ],
});
