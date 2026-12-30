import { and, asc, count, eq, inArray, isNull, not, or, sql, type SQL } from "drizzle-orm";
import type { DictionaryBrowseInput } from "@/lib/validation";
import type { DB } from "../db/client";
import { dictionaryEntries, notebookEntries } from "../db/schema";
import { ApiError } from "../http";
import { firstReviewAt, nextReview } from "@/lib/learning";
import { recordActivity } from "./activity.service";

const VI_FROM = "àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ";
const VI_TO = "aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd";

/** Bỏ dấu tiếng Việt (để tìm "nha bep" ra "nhà bếp"). */
export function foldVi(s: string) {
  const lower = s.toLowerCase();
  let out = "";
  for (const ch of lower) {
    const i = VI_FROM.indexOf(ch);
    out += i >= 0 ? VI_TO[i] : ch;
  }
  return out;
}
const foldedMeaning = sql`translate(lower(${dictionaryEntries.meaningVi}), ${VI_FROM}, ${VI_TO})`;

const POS_SQL: Record<"n" | "v" | "adj" | "adv", SQL> = {
  n: sql`${dictionaryEntries.partOfSpeech} ~* '(^|[ ,/])(n\\.|noun)'`,
  v: sql`${dictionaryEntries.partOfSpeech} ~* '(^|[ ,/])(v\\.|verb)'`,
  adj: sql`${dictionaryEntries.partOfSpeech} ~* '(adj\\.|adjective)'`,
  adv: sql`${dictionaryEntries.partOfSpeech} ~* '(^|[ ,/])(adv\\.|adverb)'`,
};

export function posSql(k: "n" | "v" | "adj" | "adv" | "other"): SQL {
  return k === "other" ? not(or(...Object.values(POS_SQL))!) : POS_SQL[k];
}

function escapeLike(s: string) {
  return s.replace(/[%_\\]/g, "");
}

/**
 * Tra & duyệt từ điển có phân trang. dir=en: tìm theo từ tiếng Anh (bắt đầu bằng);
 * dir=vi: tìm theo nghĩa tiếng Việt (có hoặc không dấu). q rỗng = duyệt theo bộ lọc.
 */
export async function browseDictionary(db: DB, input: DictionaryBrowseInput) {
  const term = escapeLike(input.q.trim().toLowerCase());
  const conds: SQL[] = [];
  if (term) {
    if (input.dir === "en") conds.push(sql`lower(${dictionaryEntries.headword}) like ${term + "%"}`);
    else conds.push(sql`${foldedMeaning} like ${"%" + foldVi(term) + "%"}`);
  }
  const levels = input.cefr.filter((c) => c !== "none");
  if (input.cefr.length) {
    const parts: SQL[] = [];
    if (levels.length) parts.push(inArray(dictionaryEntries.cefr, levels));
    if (input.cefr.includes("none")) parts.push(isNull(dictionaryEntries.cefr));
    conds.push(parts.length === 1 ? parts[0] : or(...parts)!);
  }
  if (input.pos === "other") conds.push(not(or(...Object.values(POS_SQL))!));
  else if (input.pos) conds.push(POS_SQL[input.pos]);
  const where = conds.length ? and(...conds) : undefined;
  const order = term
    ? input.dir === "en"
      ? [sql`case when lower(${dictionaryEntries.headword}) = ${term} then 0 else 1 end`, sql`length(${dictionaryEntries.headword})`, asc(dictionaryEntries.headword)]
      : [sql`case when ${foldedMeaning} = ${foldVi(term)} then 0 when ${foldedMeaning} like ${foldVi(term) + "%"} then 1 else 2 end`, asc(dictionaryEntries.headword)]
    : [sql`coalesce(${dictionaryEntries.cefr}, 'Z')`, asc(dictionaryEntries.headword)];
  const [{ n }] = await db.select({ n: count() }).from(dictionaryEntries).where(where);
  const results = await db
    .select()
    .from(dictionaryEntries)
    .where(where)
    .orderBy(...order)
    .limit(input.pageSize)
    .offset((input.page - 1) * input.pageSize);
  const total = Number(n);
  return { results, total, page: input.page, pageSize: input.pageSize, hasMore: input.page * input.pageSize < total };
}

/** Gợi ý khi gõ: tối đa 8 mục, ưu tiên từ tiếng Anh bắt đầu bằng chuỗi nhập. */
export async function suggestWords(db: DB, q: string, dir: "en" | "vi" = "en") {
  const term = escapeLike(q.trim().toLowerCase());
  if (!term) return [];
  const where = dir === "en" ? sql`lower(${dictionaryEntries.headword}) like ${term + "%"}` : sql`${foldedMeaning} like ${"%" + foldVi(term) + "%"}`;
  return db
    .select({ id: dictionaryEntries.id, headword: dictionaryEntries.headword, partOfSpeech: dictionaryEntries.partOfSpeech, meaningVi: dictionaryEntries.meaningVi, cefr: dictionaryEntries.cefr })
    .from(dictionaryEntries)
    .where(where)
    .orderBy(sql`case when lower(${dictionaryEntries.headword}) = ${term} then 0 else 1 end`, sql`length(${dictionaryEntries.headword})`, asc(dictionaryEntries.headword))
    .limit(8);
}

/** Tra nhanh (dùng cho bảng tra từ trong truyện): từ tiếng Anh bắt đầu bằng q, hoặc nghĩa chứa q. */
export async function searchDictionary(db: DB, q: string, limit = 20) {
  const term = escapeLike(q.trim().toLowerCase());
  if (!term) return [];
  return db
    .select()
    .from(dictionaryEntries)
    .where(sql`lower(${dictionaryEntries.headword}) like ${term + "%"} or ${foldedMeaning} like ${"%" + foldVi(term) + "%"}`)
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
/**
 * Ghi kết quả ôn một thẻ (v0.8.7: an toàn đồng thời & gửi lại ngoại tuyến).
 * - Khóa dòng trong giao dịch → hai yêu cầu cùng lúc không làm tăng bậc 2 lần dựa trên cùng một giá trị cũ.
 * - `reviewedAt` (thời điểm học sinh bấm, có thể là lúc mất mạng): kết quả TRÙNG (cùng thời điểm) hoặc CŨ HƠN lần ôn
 *   đã ghi → không áp dụng lại (trả `applied: false`); lịch ôn tính từ thời điểm ôn thật, không muộn hơn hiện tại.
 */
export async function reviewNotebookEntry(db: DB, userId: string, entryId: string, remembered: boolean, reviewedAtInput?: Date) {
  const now = new Date();
  const reviewedAt = reviewedAtInput && reviewedAtInput.getTime() <= now.getTime() ? reviewedAtInput : now;
  const result = await db.transaction(async (txRaw) => {
    const tx = txRaw as unknown as DB;
    const [row] = await tx
      .select({ stage: notebookEntries.stage, nextReviewAt: notebookEntries.nextReviewAt, lastReviewedAt: notebookEntries.lastReviewedAt, headword: dictionaryEntries.headword })
      .from(notebookEntries)
      .innerJoin(dictionaryEntries, eq(dictionaryEntries.id, notebookEntries.entryId))
      .where(and(eq(notebookEntries.userId, userId), eq(notebookEntries.entryId, entryId)))
      .for("update", { of: notebookEntries });
    if (!row) throw new ApiError(404, "NOT_FOUND", "Từ này không có trong sổ tay của bạn.");
    if (reviewedAtInput && row.lastReviewedAt && reviewedAt.getTime() <= row.lastReviewedAt.getTime()) {
      return { stage: row.stage, nextReviewAt: row.nextReviewAt, applied: false, headword: row.headword };
    }
    const next = nextReview(row.stage, remembered, reviewedAt);
    await tx
      .update(notebookEntries)
      .set({ stage: next.stage, nextReviewAt: next.nextReviewAt, lastReviewedAt: reviewedAt })
      .where(and(eq(notebookEntries.userId, userId), eq(notebookEntries.entryId, entryId)));
    return { ...next, applied: true, headword: row.headword };
  });
  if (result.applied) await recordActivity(db, userId, "UTILITIES", remembered ? "flashcard.remembered" : "flashcard.forgot", { resourceRef: result.headword, durationSeconds: 8 });
  return { stage: result.stage, nextReviewAt: result.nextReviewAt, applied: result.applied };
}

/** Thẻ cần ôn: đến hạn; nếu `includeNotDue` thì lấy toàn bộ (ôn sớm). */
export async function listReviewCards(db: DB, userId: string, includeNotDue = false) {
  const items = await listNotebook(db, userId);
  const now = Date.now();
  return includeNotDue ? items : items.filter((i) => i.nextReviewAt.getTime() <= now);
}

export { importVocabulary } from "../db/vocab-import";

/** Mục từ điển của các từ cho sẵn (trùng khớp cả từ), để mở "Chạm để Nói" từ trang bảng âm. Một từ nhiều mục → lấy mục do nhóm biên soạn trước. */
export async function entriesByHeadword(db: DB, words: readonly string[]) {
  if (!words.length) return new Map<string, { id: string; headword: string; ipaUk: string; ipaUs: string | null }>();
  const rows = await db
    .select({ id: dictionaryEntries.id, headword: dictionaryEntries.headword, ipaUk: dictionaryEntries.ipaUk, ipaUs: dictionaryEntries.ipaUs })
    .from(dictionaryEntries)
    .where(inArray(sql`lower(${dictionaryEntries.headword})`, [...words]))
    .orderBy(sql`${dictionaryEntries.source} is not null`, asc(dictionaryEntries.partOfSpeech), asc(dictionaryEntries.id));
  const out = new Map<string, (typeof rows)[number]>();
  for (const r of rows) if (!out.has(r.headword.toLowerCase())) out.set(r.headword.toLowerCase(), r);
  return out;
}
