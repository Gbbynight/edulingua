/**
 * v0.13 – kiểm tra tương thích v0.12.1 ↔ CSDL đã migration, và rollback → kích hoạt lại v0.13.
 * Chạy trên CSDL DIỄN TẬP (dữ liệu mẫu) với hai bản build chạy lần lượt trên cùng CSDL:
 *
 *   BASE=http://localhost:3301 REHEARSAL_DATABASE_URL=... node scripts/compat-rollback-v013.mjs old1   # bản cũ, CSDL đã migration
 *   BASE=http://localhost:3300 ... new1   # bản mới: ôn, lên mốc
 *   BASE=http://localhost:3301 ... old2   # rollback: bản cũ ghi câu sai lại
 *   BASE=http://localhost:3300 ... new2   # kích hoạt lại v0.13: tiến độ phải đúng
 */
import pg from "pg";
import { readFileSync, writeFileSync } from "node:fs";

const BASE = process.env.BASE;
const pool = new pg.Pool({ connectionString: process.env.REHEARSAL_DATABASE_URL });
const STATE = "/tmp/compat-v013-state.json";
const phase = process.argv[2];
const q = (t, p = []) => pool.query(t, p).then((r) => r.rows);
let cookie = "";
const fail = (m) => {
  console.error("✘ " + m);
  process.exitCode = 1;
};
const ok = (m) => console.log("✔ " + m);
const check = (cond, okMsg, failMsg) => {
  if (cond) ok(okMsg);
  else fail(failMsg);
};

async function req(path, { method = "GET", json } = {}) {
  const res = await fetch(BASE + path, {
    method,
    redirect: "manual",
    headers: { cookie, origin: BASE, ...(json ? { "content-type": "application/json" } : {}) },
    body: json ? JSON.stringify(json) : undefined,
  });
  const sc = res.headers.getSetCookie?.() ?? [];
  if (sc.length) cookie = sc.map((c) => c.split(";")[0]).join("; ");
  return res;
}
async function login(email) {
  cookie = "";
  const r = await req("/api/v1/auth/login", { method: "POST", json: { identifier: email, password: "EduLingua@2026" } });
  if (!r.ok) throw new Error("đăng nhập thất bại " + r.status);
}
async function pages(list) {
  for (const p of list) {
    const r = await req(p);
    check(r.status === 200, `${p} → 200`, `${p} → ${r.status}`);
  }
}
async function submitBlank(code) {
  const s = await req(`/api/v1/exams/${code}/attempts`, { method: "POST" });
  if (!s.ok) return fail(`bắt đầu bài ${code} → ${s.status}`);
  const { attemptId } = await s.json();
  const r = await req(`/api/v1/attempts/${attemptId}/submit`, { method: "POST", json: { answers: {} } });
  check(r.ok, `nộp bài ${code} (bỏ trống) → ${r.status}`, `nộp bài → ${r.status}`);
}
const minhanh = async () => (await q(`select id from users where email = 'hs.minhanh@edulingua.local'`))[0].id;
const snap = async (uid) =>
  Object.fromEntries((await q(`select question_id, review_stage, lapse_count, wrong_count, synced_wrong_count, mastered_at is not null mastered from mistake_entries where user_id = $1`, [uid])).map((r) => [r.question_id, r]));

if (phase === "old1" || phase === "old2") {
  await login("hs.minhanh@edulingua.local");
  const h = await (await req("/api/v1/health")).json();
  console.log(`Bản đang chạy: ${h.version}`);
  await pages(["/student", "/student/hsg", "/student/hsg/mistakes", "/api/v1/mistakes"]);
  const uid = await minhanh();
  const before = await q(`select count(*)::int n, sum(wrong_count)::int w from mistake_entries where user_id = $1`, [uid]);
  await submitBlank("HSG8-01");
  const after = await q(`select count(*)::int n, sum(wrong_count)::int w from mistake_entries where user_id = $1`, [uid]);
  console.log(`Kho câu sai (bản cũ ghi): ${before[0].n} → ${after[0].n} dòng, tổng số lần sai ${before[0].w} → ${after[0].w}`);
} else if (phase === "new1") {
  await login("hs.minhanh@edulingua.local");
  const h = await (await req("/api/v1/health")).json();
  console.log(`Bản đang chạy: ${h.version}`);
  await pages(["/student", "/student/review", "/student/hsg/mistakes", "/api/v1/review/summary"]);
  const uid = await minhanh();
  // Ôn đúng 3 câu HSG8-01 đang cần ôn → lên mốc 1
  const due = await q(
    `select m.question_id, q.type, q.answer from mistake_entries m join exam_questions q on q.id = m.question_id join exam_sets s on s.id = q.exam_set_id
     where m.user_id = $1 and s.code = 'HSG8-01' and q.type = 'MCQ' and m.review_stage = 0 and m.mastered_at is null and m.resolved = false order by q.position limit 3`,
    [uid],
  );
  const advanced = [];
  for (const d of due) {
    const r = await req("/api/v1/review/answer", { method: "POST", json: { questionId: d.question_id, given: d.answer.correctIndex, requestId: crypto.randomUUID(), mode: "REVIEW" } });
    const { feedback } = await r.json();
    if (feedback?.advanced) advanced.push(d.question_id);
    else fail(`ôn câu ${d.question_id} không lên mốc: ${JSON.stringify(feedback ?? null)}`);
  }
  ok(`ôn đúng ${advanced.length} câu → mốc 1`);
  writeFileSync(STATE, JSON.stringify({ advanced, snap: await snap(uid) }));
} else if (phase === "new2") {
  await login("hs.minhanh@edulingua.local");
  const h = await (await req("/api/v1/health")).json();
  console.log(`Bản đang chạy: ${h.version}`);
  await pages(["/student", "/student/review", "/student/hsg/mistakes"]);
  const sum = (await (await req("/api/v1/review/summary")).json()).summary;
  console.log(`Số liệu sau khi kích hoạt lại: ${JSON.stringify({ toReview: sum.toReview, new: sum.newCount, learning: sum.learningCount, total: sum.total })}`);
  const uid = await minhanh();
  const { advanced, snap: prev } = JSON.parse(readFileSync(STATE, "utf8"));
  const now = await snap(uid);
  for (const id of advanced) {
    const a = prev[id], b = now[id];
    check(b.review_stage === 0 && b.lapse_count === a.lapse_count && b.synced_wrong_count === b.wrong_count && b.wrong_count === a.wrong_count + 1, `câu ${id.slice(0, 8)}…: bản cũ ghi sai khi rollback → mốc ${a.review_stage} → 0, số lần sai ${a.wrong_count} → ${b.wrong_count} (đã đồng bộ, không đếm hai lần)`, `câu ${id.slice(0, 8)}… sai: trước ${JSON.stringify(a)} sau ${JSON.stringify(b)}`);
  }
  // Câu không bị bản cũ đụng tới (bộ đề khác) giữ nguyên tiến độ
  const untouched = Object.keys(prev).filter((id) => prev[id].wrong_count === now[id]?.wrong_count && !advanced.includes(id));
  const changed = untouched.filter((id) => JSON.stringify(prev[id]) !== JSON.stringify(now[id]));
  check(changed.length === 0, `${untouched.length} câu không bị bản cũ ghi: tiến độ giữ nguyên`, `câu bị đổi ngoài ý muốn: ${changed.join(", ")}`);
  const unsynced = await q(`select count(*)::int n from mistake_entries where user_id = $1 and wrong_count <> synced_wrong_count`, [uid]);
  check(unsynced[0].n === 0, "không còn dòng chưa đồng bộ", `${unsynced[0].n} dòng chưa đồng bộ`);
} else {
  throw new Error("phase: old1 | new1 | old2 | new2");
}
await pool.end();
