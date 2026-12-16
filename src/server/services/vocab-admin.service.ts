import { and, asc, count, eq, isNotNull, isNull, ne, or, sql, type SQL } from "drizzle-orm";
import type { DB } from "../db/client";
import type { AnyPgColumn } from "drizzle-orm/pg-core";
import { dictionaryEntries, users } from "../db/schema";
import { ApiError } from "../http";
import { audit } from "./audit";
import { importVocabulary } from "../db/vocab-import";
import { exportVocabWorkbook, parseVocabWorkbook } from "../vocab-excel";
import { foldVi, posSql } from "./dictionary.service";
import { can, type Role } from "@/lib/rbac";
import type { VocabEntryInput, VocabListInput } from "@/lib/validation";

type Actor = { id: string; role: Role };
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const E = dictionaryEntries;
const blank = (c: SQL | AnyPgColumn) => sql`coalesce(trim(${c}), '') = ''`;

function assertPropose(a: Actor) {
  if (!can(a.role, "content.propose")) throw new ApiError(403, "FORBIDDEN", "Bạn không có quyền quản lý từ vựng.");
}

function filters(input: Omit<VocabListInput, "page" | "pageSize">): SQL | undefined {
  const c: SQL[] = [];
  const term = input.q.trim().toLowerCase().replace(/[%_\\]/g, "");
  if (term) c.push(or(sql`lower(${E.headword}) like ${term + "%"}`, sql`translate(lower(${E.meaningVi}), 'àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ', 'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd') like ${"%" + foldVi(term) + "%"}`)!);
  if (input.cefr === "none") c.push(isNull(E.cefr));
  else if (input.cefr) c.push(eq(E.cefr, input.cefr));
  if (input.pos) c.push(posSql(input.pos));
  if (input.reviewed) c.push(eq(E.reviewed, input.reviewed === "yes"));
  if (input.source === "curated") c.push(isNull(E.source));
  else if (input.source === "oxford3000") c.push(eq(E.source, "oxford3000"));
  else if (input.source === "other") c.push(and(isNotNull(E.source), ne(E.source, "oxford3000"))!);
  const m = {
    definition: blank(E.definitionEn),
    example: blank(E.example),
    exampleVi: blank(E.exampleVi),
    ipaUs: blank(E.ipaUs),
    cefr: isNull(E.cefr),
  };
  if (input.missing === "any") c.push(or(...Object.values(m))!);
  else if (input.missing) c.push(m[input.missing]);
  return c.length ? and(...c) : undefined;
}

export async function listVocabulary(db: DB, actor: Actor, input: VocabListInput) {
  assertPropose(actor);
  const where = filters(input);
  const [{ n }] = await db.select({ n: count() }).from(E).where(where);
  const rows = await db
    .select({
      id: E.id, headword: E.headword, partOfSpeech: E.partOfSpeech, ipaUk: E.ipaUk, ipaUs: E.ipaUs, meaningVi: E.meaningVi,
      definitionEn: E.definitionEn, example: E.example, exampleVi: E.exampleVi, cefr: E.cefr, reviewed: E.reviewed, source: E.source,
      reviewedAt: E.reviewedAt, reviewedByName: users.fullName, updatedAt: E.updatedAt,
    })
    .from(E)
    .leftJoin(users, eq(users.id, E.reviewedBy))
    .where(where)
    .orderBy(asc(sql`lower(${E.headword})`), asc(E.partOfSpeech))
    .limit(input.pageSize)
    .offset((input.page - 1) * input.pageSize);
  return { rows, total: Number(n), page: input.page, pageSize: input.pageSize };
}

/** Tỷ lệ hoàn thiện học liệu. */
export async function vocabularyStats(db: DB) {
  const pct = (a: number, b: number) => (b ? Math.round((a / b) * 1000) / 10 : 0);
  const [r] = await db
    .select({
      total: count(),
      reviewed: sql<number>`count(*) filter (where ${E.reviewed})`.mapWith(Number),
      definition: sql<number>`count(*) filter (where not ${blank(E.definitionEn)})`.mapWith(Number),
      example: sql<number>`count(*) filter (where not ${blank(E.example)})`.mapWith(Number),
      exampleVi: sql<number>`count(*) filter (where not ${blank(E.exampleVi)})`.mapWith(Number),
      ipaUs: sql<number>`count(*) filter (where not ${blank(E.ipaUs)})`.mapWith(Number),
      cefr: sql<number>`count(*) filter (where ${E.cefr} is not null)`.mapWith(Number),
      complete: sql<number>`count(*) filter (where not ${blank(E.definitionEn)} and not ${blank(E.example)} and not ${blank(E.exampleVi)} and ${E.cefr} is not null)`.mapWith(Number),
    })
    .from(E);
  const total = Number(r.total);
  const byLevel = await db
    .select({ cefr: E.cefr, n: count(), reviewed: sql<number>`count(*) filter (where ${E.reviewed})`.mapWith(Number) })
    .from(E)
    .groupBy(E.cefr)
    .orderBy(sql`coalesce(${E.cefr}, 'Z')`);
  return {
    total,
    counts: { reviewed: r.reviewed, definition: r.definition, example: r.example, exampleVi: r.exampleVi, ipaUs: r.ipaUs, cefr: r.cefr, complete: r.complete },
    percent: {
      reviewed: pct(r.reviewed, total), definition: pct(r.definition, total), example: pct(r.example, total), exampleVi: pct(r.exampleVi, total),
      ipaUs: pct(r.ipaUs, total), cefr: pct(r.cefr, total), complete: pct(r.complete, total),
    },
    byLevel: byLevel.map((b) => ({ cefr: b.cefr ?? "—", total: Number(b.n), reviewed: b.reviewed })),
  };
}

async function dupCheck(db: DB, headword: string, pos: string, exceptId?: string) {
  const [d] = await db
    .select({ id: E.id })
    .from(E)
    .where(and(sql`lower(${E.headword}) = ${headword.toLowerCase()}`, eq(E.partOfSpeech, pos), exceptId ? ne(E.id, exceptId) : undefined))
    .limit(1);
  if (d) throw new ApiError(409, "DUPLICATE", "Từ này với loại từ này đã có trong từ điển.", { headword: "Đã có mục từ trùng (cùng từ và loại từ)." });
}

export async function createVocabEntry(db: DB, actor: Actor, input: VocabEntryInput) {
  assertPropose(actor);
  await dupCheck(db, input.headword, input.partOfSpeech);
  const [row] = await db.insert(E).values({ ...input, source: "manual", reviewed: false, editedAt: new Date(), editedBy: actor.id }).returning();
  await audit(db, { actorId: actor.id, action: "vocab.create", subject: `${row.headword} (${row.partOfSpeech})` });
  return row;
}

const EDITABLE = ["headword", "partOfSpeech", "ipaUk", "ipaUs", "meaningVi", "definitionEn", "example", "exampleVi", "cefr"] as const;

/**
 * Sửa mục từ. Giáo viên sửa mục đã duyệt → mục trở về "chờ duyệt" để quản trị viên xác nhận lại.
 * Mọi thay đổi ghi nhật ký kèm giá trị cũ/mới.
 */
export async function updateVocabEntry(db: DB, actor: Actor, id: string, patch: Partial<VocabEntryInput>) {
  assertPropose(actor);
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy mục từ.");
  const [cur] = await db.select().from(E).where(eq(E.id, id)).limit(1);
  if (!cur) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy mục từ.");
  const changes: Record<string, { from: unknown; to: unknown }> = {};
  const set: Record<string, unknown> = {};
  for (const k of EDITABLE) {
    if (!(k in patch)) continue;
    const v = patch[k] ?? null;
    if ((cur[k] ?? null) !== v) {
      changes[k] = { from: cur[k], to: v };
      set[k] = v;
    }
  }
  if (!Object.keys(set).length) return cur;
  if (set.headword !== undefined || set.partOfSpeech !== undefined) await dupCheck(db, (set.headword as string) ?? cur.headword, (set.partOfSpeech as string) ?? cur.partOfSpeech, id);
  const reset = cur.reviewed && !can(actor.role, "content.moderate");
  const [row] = await db
    .update(E)
    .set({ ...set, ...(reset ? { reviewed: false, reviewedAt: null, reviewedBy: null } : {}), updatedAt: new Date(), editedAt: new Date(), editedBy: actor.id })
    .where(eq(E.id, id))
    .returning();
  await audit(db, { actorId: actor.id, action: "vocab.update", subject: `${row.headword} (${row.partOfSpeech})`, meta: { changes, reviewReset: reset } });
  return row;
}

export async function reviewVocabEntry(db: DB, actor: Actor, id: string, reviewed: boolean) {
  if (!can(actor.role, "content.moderate")) throw new ApiError(403, "FORBIDDEN", "Chỉ quản trị viên được duyệt học liệu.");
  if (!UUID_RE.test(id)) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy mục từ.");
  const [row] = await db
    .update(E)
    .set({ reviewed, reviewedAt: reviewed ? new Date() : null, reviewedBy: reviewed ? actor.id : null })
    .where(eq(E.id, id))
    .returning({ id: E.id, headword: E.headword, partOfSpeech: E.partOfSpeech, reviewed: E.reviewed });
  if (!row) throw new ApiError(404, "NOT_FOUND", "Không tìm thấy mục từ.");
  await audit(db, { actorId: actor.id, action: reviewed ? "vocab.approve" : "vocab.unapprove", subject: `${row.headword} (${row.partOfSpeech})` });
  return row;
}

export async function exportVocabulary(db: DB, actor: Actor, input: Omit<VocabListInput, "page" | "pageSize">) {
  assertPropose(actor);
  const rows = await db.select().from(E).where(filters(input)).orderBy(asc(sql`lower(${E.headword})`), asc(E.partOfSpeech));
  await audit(db, { actorId: actor.id, action: "vocab.export", meta: { count: rows.length } });
  return { buffer: await exportVocabWorkbook(rows), count: rows.length };
}

/** Nhập Excel từ giao diện – cùng nguyên tắc bảo toàn với lệnh CLI. */
export async function importVocabularyFile(db: DB, actor: Actor, data: Buffer) {
  assertPropose(actor);
  let parsed;
  try {
    parsed = await parseVocabWorkbook(data);
  } catch (e) {
    throw new ApiError(422, "BAD_FILE", e instanceof Error ? e.message : "Không đọc được file Excel.");
  }
  const report = await importVocabulary(db, parsed.rows, "excel");
  await audit(db, { actorId: actor.id, action: "vocab.import", meta: { rows: parsed.rows.length, skipped: parsed.skipped.length, inserted: report.inserted, filled: report.filled, conflicts: report.conflicts.length } });
  return { ...report, conflicts: report.conflicts.slice(0, 200), conflictCount: report.conflicts.length, skipped: parsed.skipped };
}
