/**
 * Câu lệnh SQL nạp 5 bài Khám phá Xứ Lạng (v0.11.0) cho Supabase SQL Editor – giống update-content:
 * truyện CHỜ DUYỆT + thông tin địa phương + bản dịch nháp; ON CONFLICT DO NOTHING (không ghi đè, không xóa).
 */
import { DISCOVER_LESSONS } from "./seed-data/discover-lang-son";
import { lit } from "./placement-bank-sql";
import { discoverSourceText } from "../../lib/discover";
import { parseStory } from "../../lib/story-text";

const json = (v: unknown) => `${lit(JSON.stringify(v))}::jsonb`;

export function discoverInsertSql(): string[] {
  const out: string[] = [];
  for (const [i, l] of DISCOVER_LESSONS.entries()) {
    const sid = `(SELECT id FROM stories WHERE slug = ${lit(l.slug)})`;
    out.push(
      `INSERT INTO "stories" ("slug", "title", "title_vi", "reading_level", "cefr_range", "target_words", "summary_vi", "status", "body", "source", "rights_confirmed", "exercises") VALUES (${lit(l.slug)}, ${lit(l.title)}, ${lit(l.titleVi)}, ${l.readingLevel}, ${lit(l.cefrRange)}, ${lit(l.targetWords)}, ${lit(l.summaryVi)}, 'IN_REVIEW', ${lit(l.body)}, ${lit(discoverSourceText(l.meta))}, false, ${json(l.exercises)}) ON CONFLICT ("slug") DO NOTHING;`,
    );
    out.push(`INSERT INTO "local_lessons" ("story_id", "place_key", "position", "meta", "origin") SELECT ${sid}, ${lit(l.meta.placeKey)}, ${(i + 1) * 10}, ${json(l.meta)}, 'AI_DRAFT' ON CONFLICT DO NOTHING;`);
    const sentences = parseStory(l.body).sentences;
    if (sentences.length !== l.translations.length) throw new Error(`${l.slug}: số câu dịch không khớp`);
    out.push(
      `INSERT INTO "story_translations" ("story_id", "sentence_index", "source_text", "text_vi", "status", "origin") SELECT s.id, v.i, v.src, v.vi, 'DRAFT', 'seed' FROM stories s, (VALUES ${sentences.map((x) => `(${x.index}, ${lit(x.text)}, ${lit(l.translations[x.index])})`).join(", ")}) AS v(i, src, vi) WHERE s.slug = ${lit(l.slug)} AND s.body = ${lit(l.body)} ON CONFLICT DO NOTHING;`,
    );
  }
  return out;
}
