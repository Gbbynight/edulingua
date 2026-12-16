/**
 * Đo thời gian phản hồi THỰC TẾ của từng API (v0.8.5).
 *   npm run perf:api -- http://localhost:3000            (mặc định 5 lần/API, lấy trung vị)
 *   PERF_RUNS=10 npm run perf:api -- https://<website>   (cần tài khoản thử nghiệm *@edulingua.local trên website đó)
 * Mỗi dòng: thời gian phía trình duyệt (gồm mạng), thời gian máy chủ & số truy vấn CSDL (header Server-Timing), dung lượng.
 * Chỉ ĐỌC dữ liệu, trừ 2 API ghi tiến độ đọc của tài khoản học sinh thử nghiệm.
 */
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const RUNS = Number(process.env.PERF_RUNS ?? 5);
const PASSWORD = process.env.PERF_PASSWORD ?? "EduLingua@2026";

async function login(identifier: string): Promise<string> {
  const r = await fetch(`${base}/api/v1/auth/login`, { method: "POST", headers: { "Content-Type": "application/json", Origin: base }, body: JSON.stringify({ identifier, password: PASSWORD }) });
  if (!r.ok) throw new Error(`Đăng nhập ${identifier} thất bại (${r.status}).`);
  return (r.headers.getSetCookie?.() ?? [r.headers.get("set-cookie") ?? ""]).map((c) => c.split(";")[0]).join("; ");
}

type Row = { api: string; ms: number; serverMs: number | null; queries: number | null; kb: number; status: number };
async function measure(label: string, cookie: string, path: string, init: RequestInit = {}): Promise<Row> {
  const times: number[] = [];
  let last: Response | null = null;
  let bytes = 0;
  for (let i = 0; i < RUNS; i++) {
    const t0 = performance.now();
    const r = await fetch(base + path, { ...init, headers: { Cookie: cookie, Origin: base, ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers } });
    bytes = (await r.arrayBuffer()).byteLength;
    times.push(performance.now() - t0);
    last = r;
  }
  times.sort((a, b) => a - b);
  const st = last!.headers.get("server-timing") ?? "";
  const q = st.match(/desc="(\d+) truy van"/);
  const total = st.match(/total;dur=([\d.]+)/);
  return { api: label, ms: times[Math.floor(times.length / 2)], serverMs: total ? Number(total[1]) : null, queries: q ? Number(q[1]) : null, kb: bytes / 1024, status: last!.status };
}

async function main() {
  const hs = await login("hs.minhanh@edulingua.local");
  const gv = await login("gv.lananh@edulingua.local");
  const ad = await login("admin@edulingua.local");
  const classes = (await (await fetch(`${base}/api/v1/teacher/classes`, { headers: { Cookie: gv } })).json()) as { classes?: { id: string }[] } | { id: string }[];
  const cls = (Array.isArray(classes) ? classes : (classes.classes ?? []))[0]?.id;
  const rows: Row[] = [];
  const S = (label: string, path: string, init?: RequestInit) => measure(label, hs, path, init).then((r) => rows.push(r));
  const T = (label: string, path: string) => measure(label, gv, path).then((r) => rows.push(r));
  const A = (label: string, path: string) => measure(label, ad, path).then((r) => rows.push(r));
  await measure("health", "", "/api/v1/health").then((r) => rows.push(r));
  await S("HS: auth/me", "/api/v1/auth/me");
  await S("HS: student/dashboard", "/api/v1/student/dashboard");
  await S("HS: stories (danh sách)", "/api/v1/stories");
  await S("HS: stories/[slug]/exercises", "/api/v1/stories/the-clever-crow/exercises");
  await S("HS: progress – ghi 1 câu đã xem", "/api/v1/stories/the-clever-crow/progress", { method: "POST", body: JSON.stringify({ sentenceIndex: 0, via: "view" }) });
  await S("HS: progress – ghi 10 câu (lô)", "/api/v1/stories/the-clever-crow/progress", { method: "POST", body: JSON.stringify({ sentences: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], via: "view" }) });
  await S("HS: progress – thời gian đọc", "/api/v1/stories/the-clever-crow/progress", { method: "POST", body: JSON.stringify({ seconds: 30 }) });
  await S("HS: dictionary/search", "/api/v1/dictionary/search?q=book");
  await S("HS: dictionary/suggest", "/api/v1/dictionary/suggest?q=bo");
  await S("HS: dictionary/browse", "/api/v1/dictionary/browse?page=1");
  await S("HS: notebook", "/api/v1/notebook");
  await S("HS: mistakes", "/api/v1/mistakes");
  await T("GV: teacher/classes", "/api/v1/teacher/classes");
  if (cls) {
    await T("GV: lớp (chi tiết)", `/api/v1/teacher/classes/${cls}`);
    await T("GV: báo cáo đọc truyện (50 HS/trang)", `/api/v1/teacher/classes/${cls}/stories`);
    await T("GV: xuất Excel đọc truyện (cả lớp)", `/api/v1/teacher/classes/${cls}/stories/export`);
    await T("GV: báo cáo bài thi HSG8-01", `/api/v1/teacher/classes/${cls}/report?exam=HSG8-01`);
  }
  await T("GV: vocabulary/stats", "/api/v1/vocabulary/stats");
  await T("GV: vocabulary (trang 1)", "/api/v1/vocabulary?page=1");
  await A("QT: admin/users", "/api/v1/admin/users");
  await A("QT: admin/audit-logs", "/api/v1/admin/audit-logs");
  console.log(`Máy chủ: ${base} • ${RUNS} lần/API, trung vị\n`);
  console.log("| API | Trình duyệt (ms) | Máy chủ (ms) | Truy vấn CSDL | KB | HTTP |\n|---|---:|---:|---:|---:|---:|");
  for (const r of rows) console.log(`| ${r.api} | ${r.ms.toFixed(0)} | ${r.serverMs?.toFixed(0) ?? "–"} | ${r.queries ?? "–"} | ${r.kb.toFixed(1)} | ${r.status} |`);
}
main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
