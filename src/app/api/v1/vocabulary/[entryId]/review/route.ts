import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { vocabReviewSchema } from "@/lib/validation";
import { reviewVocabEntry } from "@/server/services/vocab-admin.service";

export const POST = api<{ entryId: string }>({ permission: "content.moderate" }, async ({ req, db, user, params }) => {
  const { reviewed } = vocabReviewSchema.parse(await readJson(req));
  return NextResponse.json(await reviewVocabEntry(db, user, params.entryId, reviewed));
});
