import { and, asc, count, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { dictionaryEntries, notebookEntries } from "../db/schema";
import { ApiError } from "../http";
import { firstReviewAt } from "@/lib/learning";
import { recordActivity } from "./activity.service";

export async function searchDictionary(db: DB, q: string, limit = 20) {
  const term = q.trim().toLowerCase().replace(/[%_\\]/g, "");
  if (!term) return [];
  return db
    .select()
    .from(dictionaryEntries)
    .where(sql`lower(${dictionaryEntries.headword}) like ${term + "%"} or lower(${dictionaryEntries.meaningVi}) like ${"%" + term + "%"}`)
    .orderBy(sql`case when lower(${dictionaryEntries.headword}) = ${term} then 0 when lower(${dictionaryEntries.headword}) like ${term + "%"} then 1 else 2 end`, asc(dictionaryEntries.headword))
    .limit(limit);
}

export async function dictionaryStats(db: DB) {
  const [row] = await db.select({ n: count() }).from(dictionaryEntries);
  return { total: Number(row?.n ?? 0) };
}

export async function saveToNotebook(db: DB, userId: string, entryId: string, source: "DICTIONARY" | "STORY" | "SPEAKING" = "DICTIONARY") {
  const [entry] = await db.select({ id: dictionaryEntries.id, headword: dictionaryEntries.headword }).from(dictionaryEntries).where(eq(dictionaryEntries.id, entryId)).limit(1);
  if (!entry) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy từ vựng.");
  const inserted = await db
    .insert(notebookEntries)
    .values({ userId, entryId, source, stage: 0, nextReviewAt: firstReviewAt() })
    .onConflictDoNothing()
    .returning({ entryId: notebookEntries.entryId });
  if (inserted.length) await recordActivity(db, userId, "DICTIONARY", "notebook.save", { resourceRef: entry.headword });
  return { saved: true, alreadySaved: inserted.length === 0 };
}

export async function removeFromNotebook(db: DB, userId: string, entryId: string) {
  await db.delete(notebookEntries).where(and(eq(notebookEntries.userId, userId), eq(notebookEntries.entryId, entryId)));
}

export async function listNotebook(db: DB, userId: string) {
  return db
    .select({
      entryId: notebookEntries.entryId,
      headword: dictionaryEntries.headword,
      partOfSpeech: dictionaryEntries.partOfSpeech,
      ipaUk: dictionaryEntries.ipaUk,
      ipaUs: dictionaryEntries.ipaUs,
      meaningVi: dictionaryEntries.meaningVi,
      stage: notebookEntries.stage,
      nextReviewAt: notebookEntries.nextReviewAt,
      createdAt: notebookEntries.createdAt,
    })
    .from(notebookEntries)
    .innerJoin(dictionaryEntries, eq(dictionaryEntries.id, notebookEntries.entryId))
    .where(eq(notebookEntries.userId, userId))
    .orderBy(asc(notebookEntries.nextReviewAt));
}

export async function notebookCounts(db: DB, userId: string) {
  const [row] = await db
    .select({
      total: sql<number>`count(*)::int`,
      due: sql<number>`count(*) filter (where ${notebookEntries.nextReviewAt} <= now())::int`,
    })
    .from(notebookEntries)
    .where(eq(notebookEntries.userId, userId));
  return { total: row?.total ?? 0, due: row?.due ?? 0 };
}

export async function savedEntryIds(db: DB, userId: string, entryIds: string[]) {
  if (entryIds.length === 0) return new Set<string>();
  const rows = await db
    .select({ id: notebookEntries.entryId })
    .from(notebookEntries)
    .where(and(eq(notebookEntries.userId, userId), inArray(notebookEntries.entryId, entryIds)));
  return new Set(rows.map((r) => r.id));
}

