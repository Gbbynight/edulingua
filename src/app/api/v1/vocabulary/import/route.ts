import { NextResponse } from "next/server";
import { api, ApiError, readForm } from "@/server/http";
import { importVocabularyFile } from "@/server/services/vocab-admin.service";

export const POST = api({ permission: "content.propose" }, async ({ req, db, user }) => {
  const form = await readForm(req, 10 * 1024 * 1024);
  const file = form.get("file");
  if (!file || typeof file === "string" || !file.size) throw new ApiError(422, "VALIDATION", "Chọn file Excel (.xlsx).");
  if (!/\.xlsx$/i.test(file.name)) throw new ApiError(422, "VALIDATION", "Chỉ nhận file .xlsx.");
  return NextResponse.json(await importVocabularyFile(db, user, Buffer.from(await file.arrayBuffer())));
});
