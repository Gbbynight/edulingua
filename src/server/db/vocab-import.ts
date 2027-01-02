import { and, eq, isNull, or, sql } from "drizzle-orm";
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
/** Điều kiện "ô còn trống" kiểm tra NGAY TRONG câu UPDATE – giáo viên lưu xen giữa thì không bị ghi đè. */
const stillEmpty = (f: keyof typeof dictionaryEntries.$inferSelect) => {
  const col = dictionaryEntries[f as "example"];
  return or(isNull(col), sql`${col}::text = ''`)!;
};

export type ImportOptions = {
  /** Cập nhật học liệu tự động: bỏ qua mục giáo viên/quản trị đã sửa tay (edited_at) hoặc đã duyệt (reviewed). */
  skipStaffEdited?: boolean;
  /** Bỏ qua từ loại đã có ở bất kỳ mục nào của từ đó, kể cả mục giáo viên tự thêm hoặc đã sửa từ loại. */
  skipCovered?: boolean;
};

export async function importVocabulary(db: DB, rows: VocabRow[], source: string, opts: ImportOptions = {}): Promise<ImportReport> {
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
    merged.set(key, prev ? { ...r, ...prev, meaningVi: prev.meaningVi.includes(r.meaningVi) ? prev.meaningVi : `${prev.meaningVi}; ${r.meaningVi}`, cefr: minLevel([prev.cefr, r.cefr].filter((c) => c !== null)) ?? null } : r);
  }
  const report: ImportReport = { total: merged.size, inserted: 0, filled: 0, enriched: 0, unchanged: 0, conflicts: [] };
  const toInsert: (typeof dictionaryEntries.$inferInsert)[] = [];

  await db.transaction(async (tx) => {
    for (const r of merged.values()) {
      const same = byHead.get(r.headword.toLowerCase()) ?? [];
      const exact = same.find((e) => e.partOfSpeech === r.pos);
      if (exact) {
        if (opts.skipStaffEdited && (exact.editedAt || exact.reviewed)) {
          report.unchanged++;
          continue;
        }
        const patch: Partial<typeof dictionaryEntries.$inferInsert> = {};
        if (!exact.cefr && r.cefr) patch.cefr = r.cefr;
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
          const conds = [eq(dictionaryEntries.id, exact.id), ...Object.keys(patch).map((k) => stillEmpty(k as never))];
          if (opts.skipStaffEdited) conds.push(isNull(dictionaryEntries.editedAt), eq(dictionaryEntries.reviewed, false));
          const done = await tx.update(dictionaryEntries).set({ ...patch, updatedAt: new Date() }).where(and(...conds)).returning({ id: dictionaryEntries.id });
          if (done.length) {
            Object.assign(exact, patch);
            report.filled++;
          } else report.unchanged++; // đã có người sửa trong lúc nhập → giữ bản của họ
        } else report.unchanged++;
        continue;
      }
      const curated = same.filter((e) => opts.skipCovered || e.source === null);
      if (curated.length) {
        const covered = new Set(curated.flatMap((e) => [...posParts(e.partOfSpeech)]));
        const missing = [...posParts(r.pos)].filter((p) => !covered.has(p));
        // Bổ sung CEFR (trình độ thấp nhất của từ) cho mục biên soạn còn trống
        let touched = false;
        for (const e of curated) {
          if (!e.cefr && r.cefr && !(opts.skipStaffEdited && (e.editedAt || e.reviewed))) {
            const conds = [eq(dictionaryEntries.id, e.id), stillEmpty("cefr")];
            if (opts.skipStaffEdited) conds.push(isNull(dictionaryEntries.editedAt));
            const done = await tx.update(dictionaryEntries).set({ cefr: r.cefr }).where(and(...conds)).returning({ id: dictionaryEntries.id });
            if (done.length) {
              e.cefr = r.cefr;
              touched = true;
            }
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
      byHead.set(r.headword.toLowerCase(), [...same, { ...values, id: "", grade: null, createdAt: new Date(), updatedAt: new Date(), reviewedAt: null, reviewedBy: null, editedAt: null, editedBy: null } as never]);
    }
    for (let i = 0; i < toInsert.length; i += 500) await tx.insert(dictionaryEntries).values(toInsert.slice(i, i + 500));
    report.inserted = toInsert.length;
  });
  return report;
}
