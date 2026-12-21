/**
 * Kiểm thử tải trên MÔI TRƯỜNG THỬ NGHIỆM RIÊNG (v0.11.1). KHÔNG chạy với production.
 *
 *   npx tsx scripts/load-test.ts http://localhost:3100 30,50,100,200,320 20
 *
 * Mỗi "người dùng mô phỏng" lặp lại các việc của học sinh (mở trang chủ, Kho truyện, Khám phá Xứ Lạng,
 * đọc truyện, gửi tiến độ đọc, tra từ) với thời gian nghỉ 1–3 giây như người thật.
 * Dùng các tài khoản mẫu *@edulingua.local (dữ liệu giả lập). Ghi kết quả ra docs/perf/load-test-<ngày>.md.
 */
import { writeFileSync, mkdirSync } from "node:fs";

const base = process.argv[2] ?? "http://localhost:3100";
const levels = (process.argv[3] ?? "30,50,100,200,320").split(",").map(Number);
const seconds = Number(process.argv[4] ?? 20);
const host = new URL(base).hostname;
if (!["localhost", "127.0.0.1"].includes(host)) {
  console.error("Từ chối: chỉ chạy với máy chủ thử nghiệm trên localhost, không chạy với production.");
  process.exit(1);
}
const ACCOUNTS = ["hs.minhanh@edulingua.local", "hs.baokhang@edulingua.local"];
const PASSWORD = "EduLingua@2026";

async function login(email: string): Promise<string> {
  const r = await fetch(`${base}/api/v1/auth/login`, { method: "POST", headers: { "Content-Type": "application/json", Origin: base }, body: JSON.stringify({ identifier: email, password: PASSWORD }) });
  if (!r.ok) throw new Error(`Đăng nhập ${email} lỗi ${r.status}`);
  return (r.headers.getSetCookie?.() ?? []).map((c) => c.split(";")[0]).join("; ");
}

type Step = { name: string; method?: string; path: string; body?: unknown };
const STEPS: Step[] = [
  { name: "Trang chủ học sinh", path: "/student" },
  { name: "Kho truyện", path: "/student/stories" },
  { name: "Khám phá Xứ Lạng", path: "/student/discover-lang-son" },
  { name: "Đọc truyện", path: "/student/stories/the-clever-crow" },
  { name: "Gửi tiến độ đọc", method: "POST", path: "/api/v1/stories/the-clever-crow/progress", body: { sentences: [0, 1, 2], via: "view", split: 2 } },
  { name: "Tra từ", path: "/api/v1/dictionary/search?q=temple" },
];

const pct = (a: number[], p: number) => (a.length ? a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor((p / 100) * a.length))] : 0);

async function run(users: number, cookies: string[]) {
  const lat = new Map<string, number[]>();
  const errors = new Map<string, number>();
  let total = 0;
  const end = Date.now() + seconds * 1000;
  await Promise.all(
    Array.from({ length: users }, async (_, u) => {
      const cookie = cookies[u % cookies.length];
      let i = u % STEPS.length;
      await new Promise((r) => setTimeout(r, Math.random() * 1000));
      while (Date.now() < end) {
        const s = STEPS[i++ % STEPS.length];
        const t0 = performance.now();
        try {
          const r = await fetch(base + s.path, { method: s.method ?? "GET", headers: { Cookie: cookie, Origin: base, ...(s.body ? { "Content-Type": "application/json" } : {}) }, body: s.body ? JSON.stringify(s.body) : undefined, redirect: "manual" });
          await r.arrayBuffer();
          if (r.status >= 400) errors.set(`${s.name} ${r.status}`, (errors.get(`${s.name} ${r.status}`) ?? 0) + 1);
        } catch (e) {
          errors.set(`${s.name} ${(e as Error).message}`, (errors.get(`${s.name} ${(e as Error).message}`) ?? 0) + 1);
        }
        const ms = performance.now() - t0;
        lat.set(s.name, [...(lat.get(s.name) ?? []), ms]);
        total++;
        await new Promise((r) => setTimeout(r, 1000 + Math.random() * 2000));
      }
    }),
  );
  const all = [...lat.values()].flat();
  const errCount = [...errors.values()].reduce((a, b) => a + b, 0);
  return { users, total, rps: total / seconds, p50: pct(all, 50), p95: pct(all, 95), p99: pct(all, 99), errRate: total ? errCount / total : 0, errors: Object.fromEntries(errors), perStep: Object.fromEntries([...lat].map(([k, v]) => [k, { p50: pct(v, 50), p95: pct(v, 95) }])) };
}

(async () => {
  const cookies = await Promise.all(ACCOUNTS.map(login));
  const results: Awaited<ReturnType<typeof run>>[] = [];
  for (const n of levels) {
    const r = await run(n, cookies);
    results.push(r);
    console.log(`${n} người dùng: ${r.total} yêu cầu, ${r.rps.toFixed(1)} yêu cầu/giây, p50 ${r.p50.toFixed(0)} ms, p95 ${r.p95.toFixed(0)} ms, p99 ${r.p99.toFixed(0)} ms, lỗi ${(r.errRate * 100).toFixed(2)}%`, Object.keys(r.errors).length ? r.errors : "");
  }
  mkdirSync("docs/perf", { recursive: true });
  const day = new Date().toISOString().slice(0, 10);
  const md = [
    `# Kiểm thử tải – ${day}`,
    "",
    `Máy chủ thử nghiệm: \`next start\` (bản build production) trên máy kiểm thử 2 nhân CPU, PostgreSQL 16 cục bộ, dữ liệu giả lập. Mỗi mức chạy ${seconds} giây; người dùng nghỉ 1–3 giây giữa các thao tác.`,
    "Đây KHÔNG phải số đo của Vercel + Supabase (khác phần cứng, mạng, giới hạn kết nối) – dùng để so sánh tương đối và tìm điểm nghẽn.",
    "",
    "| Người dùng | Yêu cầu | Yêu cầu/giây | p50 (ms) | p95 (ms) | p99 (ms) | Tỉ lệ lỗi |",
    "|---:|---:|---:|---:|---:|---:|---:|",
    ...results.map((r) => `| ${r.users} | ${r.total} | ${r.rps.toFixed(1)} | ${r.p50.toFixed(0)} | ${r.p95.toFixed(0)} | ${r.p99.toFixed(0)} | ${(r.errRate * 100).toFixed(2)}% |`),
    "",
    "## p95 theo thao tác (ms)",
    "",
    `| Thao tác | ${results.map((r) => `${r.users} ND`).join(" | ")} |`,
    `|---|${results.map(() => "---:").join("|")}|`,
    ...STEPS.map((s) => `| ${s.name} | ${results.map((r) => (r.perStep[s.name]?.p95 ?? 0).toFixed(0)).join(" | ")} |`),
    "",
    "## Lỗi",
    "",
    ...results.map((r) => `- ${r.users} ND: ${Object.keys(r.errors).length ? JSON.stringify(r.errors) : "không có"}`),
  ].join("\n");
  writeFileSync(`docs/perf/load-test-${day}.md`, md + "\n");
  console.log(`Đã ghi docs/perf/load-test-${day}.md`);
})();
