import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { vocabPatchSchema } from "@/lib/validation";
import { updateVocabEntry } from "@/server/services/vocab-admin.service";

export const PATCH = api<{ entryId: string }>({ permission: "content.propose" }, async ({ req, db, user, params }) => {
  const patch = vocabPatchSchema.parse(await readJson(req));
  return NextResponse.json(await updateVocabEntry(db, user, params.entryId, patch));
});
