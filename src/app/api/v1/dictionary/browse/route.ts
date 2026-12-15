import { NextResponse } from "next/server";
import { api } from "@/server/http";
import { dictionaryBrowseSchema } from "@/lib/validation";
import { browseDictionary, savedEntryIds } from "@/server/services/dictionary.service";
import { recordActivity } from "@/server/services/activity.service";

/** Tra & duyệt từ điển: ?q=&dir=en|vi&cefr=A1&cefr=A2&pos=n&page=1 */
export const GET = api({ permission: "learning.use" }, async ({ req, db, user }) => {
  const sp = req.nextUrl.searchParams;
  const input = dictionaryBrowseSchema.parse({ q: sp.get("q") ?? "", dir: sp.get("dir") ?? undefined, cefr: sp.getAll("cefr"), pos: sp.get("pos") || undefined, page: sp.get("page") ?? undefined, pageSize: sp.get("pageSize") ?? undefined });
  const r = await browseDictionary(db, input);
  const saved = user.role === "STUDENT" ? await savedEntryIds(db, user.id, r.results.map((x) => x.id)) : new Set<string>();
  if (sp.get("log") === "1" && input.q && r.results.length) await recordActivity(db, user.id, "DICTIONARY", "dictionary.lookup", { resourceRef: r.results[0].headword });
  return NextResponse.json({ ...r, results: r.results.map((x) => ({ ...x, saved: saved.has(x.id) })) });
});
