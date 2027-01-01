import { NextResponse } from "next/server";
import { api, clientIp, readJson } from "@/server/http";
import { importExam, previewImport } from "@/server/services/exam-import.service";
import { previewExamUpdate, updateExamExplanations } from "@/server/services/exam-update.service";

export const maxDuration = 60;

const MAX = 1_500_000; // ~1,5 MB JSON cho 1 bộ đề (dưới giới hạn 4,5 MB của Vercel)

/** Xem trước file nhập đề: lỗi khuôn, câu trùng – KHÔNG ghi gì. ?dryRun=1 hoặc mặc định. */
export const POST = api({ permission: "content.moderate" }, async ({ req, db, user }) => {
  let body: unknown;
  try {
    body = await readJson(req, MAX);
  } catch (e) {
    if (e instanceof SyntaxError) return NextResponse.json({ ok: false, errors: ["File không phải JSON hợp lệ."] }, { status: 422 });
    throw e;
  }
  if (req.nextUrl.searchParams.get("update") === "1") return NextResponse.json(await updateExamExplanations(db, body, user.id, clientIp(req), { listeningOnly: req.nextUrl.searchParams.get("only") === "listening" }));
  if (req.nextUrl.searchParams.get("commit") === "1") {
    const expect = req.nextUrl.searchParams.get("expect");
    const expectedKept = expect && /^\d{1,4}$/.test(expect) ? Number(expect) : undefined;
    return NextResponse.json(await importExam(db, body, user.id, clientIp(req), { replaceDraft: req.nextUrl.searchParams.get("replace") === "1", expectedKept }), { status: 201 });
  }
  const p = await previewImport(db, body);
  if (!p.ok) return NextResponse.json(p, { status: 422 });
  const update = p.codeExists ? await previewExamUpdate(db, p.exam) : null;
  return NextResponse.json({ ok: true, code: p.exam.code, title: p.exam.title, codeExists: p.codeExists, replaceable: p.replaceable, update, total: p.total, kept: p.kept, duplicates: p.duplicates });
});
