import { NextResponse } from "next/server";
import { z } from "zod";
import { api, readJson } from "@/server/http";
import { reviewNotebookEntry } from "@/server/services/dictionary.service";

const body = z.object({ entryId: z.uuid("Mã từ không hợp lệ"), remembered: z.boolean() });

export const POST = api({ permission: "notebook.manage_own" }, async ({ req, db, user }) => {
  const { entryId, remembered } = body.parse(await readJson(req));
  const r = await reviewNotebookEntry(db, user.id, entryId, remembered);
  return NextResponse.json({ stage: r.stage, nextReviewAt: r.nextReviewAt.toISOString() });
});
