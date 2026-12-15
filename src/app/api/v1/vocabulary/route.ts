import { NextResponse } from "next/server";
import { api, readJson } from "@/server/http";
import { parseVocabListParams as listParams, vocabEntrySchema } from "@/lib/validation";
import { createVocabEntry, listVocabulary } from "@/server/services/vocab-admin.service";

export const GET = api({ permission: "content.propose" }, async ({ req, db, user }) => NextResponse.json(await listVocabulary(db, user, listParams(req.nextUrl.searchParams))));

export const POST = api({ permission: "content.propose" }, async ({ req, db, user }) => {
  const input = vocabEntrySchema.parse(await readJson(req));
  return NextResponse.json(await createVocabEntry(db, user, input), { status: 201 });
});
