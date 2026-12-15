import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { dictionarySearchSchema } from "@/lib/validation";
import { savedEntryIds, searchDictionary } from "@/server/services/dictionary.service";
import { recordActivity } from "@/server/services/activity.service";

export const GET = api({ permission: "learning.use" }, async ({ req, db, user }) => {
  const { q } = dictionarySearchSchema.parse({ q: req.nextUrl.searchParams.get("q") ?? "" });
  const results = await searchDictionary(db, q);
  const saved = user.role === "STUDENT" ? await savedEntryIds(db, user.id, results.map((r) => r.id)) : new Set<string>();
  // Ghi nhận hoạt động tra cứu (chỉ khi người dùng chủ động tra – tham số log=1)
  if (req.nextUrl.searchParams.get("log") === "1" && results.length) {
    await recordActivity(db, user.id, "DICTIONARY", "dictionary.lookup", { resourceRef: results[0].headword });
  }
  return NextResponse.json({ results: results.map((r) => ({ ...r, saved: saved.has(r.id) })) });
});
