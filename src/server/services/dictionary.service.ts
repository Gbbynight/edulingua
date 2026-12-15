import { and, asc, count, eq, inArray, sql } from "drizzle-orm";
import type { DB } from "../db/client";
import { dictionaryEntries, notebookEntries } from "../db/schema";
import { ApiError } from "../http";
import { firstReviewAt, nextReview } from "@/lib/learning";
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


/**
 * Ghi nhận kết quả ôn 1 thẻ: Nhớ → lên bậc (1→3→7→30 ngày), Chưa nhớ → về 1 ngày.
 */
export async function reviewNotebookEntry(db: DB, userId: string, entryId: string, remembered: boolean) {
  const [row] = await db
    .select({ stage: notebookEntries.stage, headword: dictionaryEntries.headword })
    .from(notebookEntries)
    .innerJoin(dictionaryEntries, eq(dictionaryEntries.id, notebookEntries.entryId))
    .where(and(eq(notebookEntries.userId, userId), eq(notebookEntries.entryId, entryId)))
    .limit(1);
  if (!row) throw new ApiError(404, "NOT_FOUND", "Từ này không có trong sổ tay của bạn.");
  const next = nextReview(row.stage, remembered);
  await db
    .update(notebookEntries)
    .set({ stage: next.stage, nextReviewAt: next.nextReviewAt, lastReviewedAt: new Date() })
    .where(and(eq(notebookEntries.userId, userId), eq(notebookEntries.entryId, entryId)));
  await recordActivity(db, userId, "UTILITIES", remembered ? "flashcard.remembered" : "flashcard.forgot", { resourceRef: row.headword, durationSeconds: 8 });
  return next;
}

/** Thẻ cần ôn: đến hạn; nếu `includeNotDue` thì lấy toàn bộ (ôn sớm). */
export async function listReviewCards(db: DB, userId: string, includeNotDue = false) {
  const items = await listNotebook(db, userId);
  const now = Date.now();
  return includeNotDue ? items : items.filter((i) => i.nextReviewAt.getTime() <= now);
}

export { importVocabulary } from "../db/vocab-import";
