import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { fileForReading, removeFile, setFileRole } from "@/server/services/teacher-exam.service";
import { serveExamFile } from "@/server/serve-exam-file";
import { FILE_ROLES } from "@/lib/teacher-exam/model";

type P = { id: string; fileId: string };

/** Xem hình, nghe bài nghe (có tua), tải lại file gốc. Chỉ người soạn đề. */
export const GET = api<P>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  return serveExamFile(req, await fileForReading(db, user.id, params.id, params.fileId));
});

export const PATCH = api<P>({ permission: "exam.author" }, async ({ req, db, user, params }) => {
  const { role } = z.object({ role: z.enum(FILE_ROLES) }).strict().parse(await readJson(req));
  return NextResponse.json({ file: await setFileRole(db, user.id, params.id, params.fileId, role) });
});

export const DELETE = api<P>({ permission: "exam.author" }, async ({ db, user, params }) => {
  await removeFile(db, user.id, params.id, params.fileId);
  return NextResponse.json({ ok: true });
});
