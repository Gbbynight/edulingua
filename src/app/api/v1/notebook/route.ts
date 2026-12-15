import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { listNotebook, notebookCounts, removeFromNotebook, saveToNotebook } from "@/server/services/dictionary.service";

const body = z.object({ entryId: z.uuid("Mã từ không hợp lệ") });

export const GET = api({ permission: "notebook.manage_own" }, async ({ db, user }) => {
  const [items, counts] = await Promise.all([listNotebook(db, user.id), notebookCounts(db, user.id)]);
  return NextResponse.json({ items, counts });
});

const saveBody = body.extend({ source: z.enum(["DICTIONARY", "STORY", "SPEAKING"]).optional() });

export const POST = api({ permission: "notebook.manage_own" }, async ({ req, db, user }) => {
  const { entryId, source } = saveBody.parse(await readJson(req));
  const r = await saveToNotebook(db, user.id, entryId, source);
  return NextResponse.json(r, { status: r.alreadySaved ? 200 : 201 });
});

export const DELETE = api({ permission: "notebook.manage_own" }, async ({ req, db, user }) => {
  const { entryId } = body.parse(await readJson(req));
  await removeFromNotebook(db, user.id, entryId);
  return NextResponse.json({ ok: true });
});
