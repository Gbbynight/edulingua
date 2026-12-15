import { eq } from "drizzle-orm";
import type { DB } from "./client";
import { dictionaryEntries } from "./schema";
import { minLevel, posParts, type VocabRow } from "../../lib/vocab-import";

// Dùng đường dẫn tương đối (không dùng "@/…") vì file này chạy cả trong script seed/CLI.

export type ImportReport = {
  total: number;
  inserted: number;
  filled: number;
  enriched: number;
  unchanged: number;
  conflicts: { headword: string; pos: string; field: string; current: string; incoming: string }[];
};

const OPTIONAL = ["ipaUs", "definitionEn", "example", "exampleVi"] as const;

/**
 * Nhập bộ từ vựng – nguyên tắc BẢO TOÀN dữ liệu:
 * 1. Cùng từ + cùng từ loại đã có → chỉ ĐIỀN các ô đang trống (IPA Mỹ, định nghĩa, ví dụ, nghĩa ví dụ, CEFR).
 *    Ô đã có mà khác file nhập → KHÔNG ghi đè, ghi vào danh sách "khác biệt" để giáo viên xem.
 * 2. Từ đã có trong bộ biên soạn (từ loại viết khác, vd "noun" vs "n.") và đã phủ hết các từ loại của dòng nhập
 *    → giữ nguyên, chỉ bổ sung CEFR nếu đang trống.
 * 3. Còn lại (từ mới, hoặc có từ loại/nghĩa chưa có) → thêm mục mới, reviewed = false.
 * Nhập lại cùng một file không tạo bản trùng và không làm mất nghĩa.
 */
export async function importVocabulary(db: DB, rows: VocabRow[], source: string): Promise<ImportReport> {
  const existing = await db.select().from(dictionaryEntries);
  const byHead = new Map<string, (typeof existing)[number][]>();
  for (const e of existing) {
    const h = e.headword.toLowerCase();
    byHead.set(h, [...(byHead.get(h) ?? []), e]);
  }
  // Gộp dòng trùng (cùng từ + từ loại) trong file: giữ CEFR thấp nhất, nối nghĩa khác nhau
  const merged = new Map<string, VocabRow>();
  for (const r of rows) {
    const key = `${r.headword.toLowerCase()}|${r.pos}`;
    const prev = merged.get(key);
    merged.set(key, prev ? { ...r, ...prev, meaningVi: prev.meaningVi.includes(r.meaningVi) ? prev.meaningVi : `${prev.meaningVi}; ${r.meaningVi}`, cefr: minLevel([prev.cefr, r.cefr]) } : r);
  }
  const report: ImportReport = { total: merged.size, inserted: 0, filled: 0, enriched: 0, unchanged: 0, conflicts: [] };
  const toInsert: (typeof dictionaryEntries.$inferInsert)[] = [];

  await db.transaction(async (tx) => {
    for (const r of merged.values()) {
      const same = byHead.get(r.headword.toLowerCase()) ?? [];
      const exact = same.find((e) => e.partOfSpeech === r.pos);
      if (exact) {
        const patch: Partial<typeof dictionaryEntries.$inferInsert> = {};
        if (!exact.cefr) patch.cefr = r.cefr;
        for (const f of OPTIONAL) {
          const incoming = r[f];
          if (!incoming) continue;
          if (!exact[f]) patch[f] = incoming;
          else if (exact[f] !== incoming) report.conflicts.push({ headword: r.headword, pos: r.pos, field: f, current: exact[f]!, incoming });
        }
        for (const f of ["ipaUk", "meaningVi"] as const) {
          const incoming = f === "ipaUk" ? r.ipa : r.meaningVi;
          if (exact[f] !== incoming) report.conflicts.push({ headword: r.headword, pos: r.pos, field: f, current: exact[f], incoming });
        }
        if (Object.keys(patch).length) {
          await tx.update(dictionaryEntries).set({ ...patch, updatedAt: new Date() }).where(eq(dictionaryEntries.id, exact.id));
          Object.assign(exact, patch);
          report.filled++;
        } else report.unchanged++;
        continue;
      }
      const curated = same.filter((e) => e.source === null);
      if (curated.length) {
        const covered = new Set(curated.flatMap((e) => [...posParts(e.partOfSpeech)]));
        const missing = [...posParts(r.pos)].filter((p) => !covered.has(p));
        // Bổ sung CEFR (trình độ thấp nhất của từ) cho mục biên soạn còn trống
        let touched = false;
        for (const e of curated) {
          if (!e.cefr) {
            await tx.update(dictionaryEntries).set({ cefr: r.cefr }).where(eq(dictionaryEntries.id, e.id));
            e.cefr = r.cefr;
            touched = true;
          }
        }
        if (!missing.length) {
          if (touched) report.enriched++;
          else report.unchanged++;
          continue;
        }
        if (touched) report.enriched++;
      }
      const values = {
        headword: r.headword, partOfSpeech: r.pos, ipaUk: r.ipa, meaningVi: r.meaningVi, cefr: r.cefr, source, reviewed: false,
        ipaUs: r.ipaUs ?? null, definitionEn: r.definitionEn ?? null, example: r.example ?? null, exampleVi: r.exampleVi ?? null,
      };
      toInsert.push(values);
      byHead.set(r.headword.toLowerCase(), [...same, { ...values, id: "", grade: null, createdAt: new Date(), updatedAt: new Date(), reviewedAt: null, reviewedBy: null } as never]);
    }
    for (let i = 0; i < toInsert.length; i += 500) await tx.insert(dictionaryEntries).values(toInsert.slice(i, i + 500));
    report.inserted = toInsert.length;
  });
  return report;
}
