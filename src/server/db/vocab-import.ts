import { eq } from "drizzle-orm";
import type { DB } from "./client";
import { dictionaryEntries } from "./schema";
import { minLevel, type VocabRow } from "../../lib/vocab-import";

// Dùng đường dẫn tương đối (không dùng "@/…") vì file này chạy cả trong script seed/CLI.
/**
 * Nhập bộ từ vựng (vd. Oxford 3000) vào từ điển.
 * - Từ đã có trong bộ do nhóm biên soạn (source = null, có định nghĩa & ví dụ) → giữ nguyên, chỉ bổ sung CEFR.
 * - Từ cùng nguồn đã nhập trước đó (cùng từ + loại từ) → cập nhật.
 * - Còn lại → thêm mới, reviewed = false (chờ giáo viên rà soát).
 */
export async function importVocabulary(db: DB, rows: VocabRow[], source: string) {
  const existing = await db
    .select({ id: dictionaryEntries.id, headword: dictionaryEntries.headword, pos: dictionaryEntries.partOfSpeech, source: dictionaryEntries.source, cefr: dictionaryEntries.cefr })
    .from(dictionaryEntries);
  const curated = new Map<string, typeof existing>();
  const imported = new Map<string, (typeof existing)[number]>();
  for (const e of existing) {
    const h = e.headword.toLowerCase();
    if (e.source === null) curated.set(h, [...(curated.get(h) ?? []), e]);
    else if (e.source === source) imported.set(`${h}|${e.pos}`, e);
  }
  // Gộp các dòng trùng từ + loại từ trong file
  const merged = new Map<string, VocabRow>();
  for (const r of rows) {
    const key = `${r.headword.toLowerCase()}|${r.pos}`;
    const prev = merged.get(key);
    merged.set(key, prev ? { ...prev, meaningVi: prev.meaningVi.includes(r.meaningVi) ? prev.meaningVi : `${prev.meaningVi}; ${r.meaningVi}`, cefr: minLevel([prev.cefr, r.cefr]) } : r);
  }
  let inserted = 0;
  let updated = 0;
  let enriched = 0;
  const toInsert: (typeof dictionaryEntries.$inferInsert)[] = [];
  await db.transaction(async (tx) => {
    for (const [key, r] of merged) {
      const cur = curated.get(r.headword.toLowerCase());
      if (cur) {
        for (const e of cur) {
          if (!e.cefr) {
            await tx.update(dictionaryEntries).set({ cefr: r.cefr }).where(eq(dictionaryEntries.id, e.id));
            e.cefr = r.cefr;
            enriched++;
          }
        }
        continue;
      }
      const prev = imported.get(key);
      const values = { headword: r.headword, partOfSpeech: r.pos, ipaUk: r.ipa, meaningVi: r.meaningVi, cefr: r.cefr, source };
      if (prev) {
        await tx.update(dictionaryEntries).set({ ...values, updatedAt: new Date() }).where(eq(dictionaryEntries.id, prev.id));
        updated++;
      } else toInsert.push({ ...values, reviewed: false });
    }
    for (let i = 0; i < toInsert.length; i += 500) {
      await tx.insert(dictionaryEntries).values(toInsert.slice(i, i + 500));
    }
    inserted = toInsert.length;
  });
  return { inserted, updated, enriched, total: merged.size };
}
