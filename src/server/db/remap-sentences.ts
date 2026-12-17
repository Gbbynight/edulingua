import { eq, sql } from "drizzle-orm";
import type { DB } from "./client";
import { appSettings, auditLogs, stories, storyProgress, storyRecordings, storyTranslations } from "./schema";
import { SENTENCE_SPLIT_VERSION } from "../../lib/story-text";
import { buildSentenceRemap, remapIndexSet, type SentenceRemap } from "../../lib/sentence-remap";

/**
 * Chuyển dữ liệu gắn theo CHỈ SỐ CÂU sang quy tắc tách câu hiện tại (v0.8.11).
 *
 * Quy tắc v2 chỉ GỘP lời dẫn thoại vào lời thoại (vd. `"Reduce, reuse, recycle!" he shouted…`), nên các câu sau đó lùi chỉ số.
 * Bảng bị ảnh hưởng và cách chuyển:
 *  - story_translations: gộp bản dịch các câu cũ thành một; chỉ giữ "đã duyệt" khi MỌI phần đều đã duyệt và còn khớp câu gốc.
 *  - story_progress: câu mới được tính "đã xem/đã nghe" khi mọi câu cũ tạo nên nó đã xem/đã nghe; cập nhật tổng số câu.
 *  - story_recordings: đổi chỉ số câu (chỉ số từ là chỉ số toàn truyện – không đổi). File ghi âm không bị động tới.
 *  - story_audio_timings: không sửa; mốc có số câu khác truyện bị coi là cần căn lại (story-sync.service).
 * Không xóa dữ liệu học tập; không đổi nội dung truyện. Chạy trong MỘT giao dịch; dryRun → hủy giao dịch, chỉ báo cáo.
 * Chạy lại an toàn: đã chuyển (dấu `content.sentenceSplitVersion`) → không làm gì.
 */
export const SPLIT_VERSION_KEY = "content.sentenceSplitVersion";

export type RemapStoryReport = {
  slug: string;
  oldCount: number;
  newCount: number;
  merged: { index: number; text: string }[];
  translations: { merged: number; shifted: number; keptApproved: number; needsReview: number };
  progressRows: number;
  recordings: number;
  skipped?: string;
};
export type RemapReport = { dryRun: boolean; alreadyDone: boolean; fromVersion: number; toVersion: number; stories: RemapStoryReport[] };

class DryRunRollback extends Error {}

export async function readSplitVersion(db: DB): Promise<number> {
  const [r] = await db.select({ value: appSettings.value }).from(appSettings).where(eq(appSettings.key, SPLIT_VERSION_KEY)).limit(1);
  return typeof r?.value === "number" ? r.value : 1;
}

export async function remapSentences(db: DB, opts: { dryRun?: boolean; log?: (...a: unknown[]) => void } = {}): Promise<RemapReport> {
  const log = opts.log ?? (() => {});
  const report: RemapReport = { dryRun: !!opts.dryRun, alreadyDone: false, fromVersion: 1, toVersion: SENTENCE_SPLIT_VERSION, stories: [] };
  try {
    await db.transaction(async (txRaw) => {
      const tx = txRaw as unknown as DB;
      // Khóa để hai lần chạy đồng thời không cùng chuyển.
      await tx.execute(sql`select pg_advisory_xact_lock(hashtext('edulingua.remap-sentences'))`);
      report.fromVersion = await readSplitVersion(tx);
      if (report.fromVersion >= SENTENCE_SPLIT_VERSION) {
        report.alreadyDone = true;
        log(`Dữ liệu đã theo quy tắc tách câu v${report.fromVersion} – không cần chuyển.`);
        return;
      }
      const list = await tx.select({ id: stories.id, slug: stories.slug, body: stories.body }).from(stories).orderBy(stories.slug);
      for (const s of list) {
        if (!s.body) continue;
        const m = buildSentenceRemap(s.body);
        if (!m.changed) continue;
        report.stories.push(await remapStory(tx, s.id, s.slug, m, log));
      }
      await tx
        .insert(appSettings)
        .values({ key: SPLIT_VERSION_KEY, value: SENTENCE_SPLIT_VERSION, updatedAt: new Date() })
        .onConflictDoUpdate({ target: appSettings.key, set: { value: SENTENCE_SPLIT_VERSION, updatedAt: new Date() } });
      await tx.insert(auditLogs).values({
        action: "content.sentence_remap",
        subject: `split-v${report.fromVersion}-to-v${SENTENCE_SPLIT_VERSION}`,
        meta: { stories: report.stories.map((r) => ({ slug: r.slug, oldCount: r.oldCount, newCount: r.newCount, ...r.translations, progressRows: r.progressRows, recordings: r.recordings })) },
      });
      if (opts.dryRun) throw new DryRunRollback();
    });
  } catch (e) {
    if (!(e instanceof DryRunRollback)) throw e;
  }
  return report;
}

async function remapStory(tx: DB, storyId: string, slug: string, m: SentenceRemap, log: (...a: unknown[]) => void): Promise<RemapStoryReport> {
  const r: RemapStoryReport = {
    slug,
    oldCount: m.oldCount,
    newCount: m.newCount,
    merged: m.groups.flatMap((g, j) => (g.length > 1 ? [{ index: j, text: m.newTexts[j] }] : [])),
    translations: { merged: 0, shifted: 0, keptApproved: 0, needsReview: 0 },
    progressRows: 0,
    recordings: 0,
  };

  // ---- Bản dịch
  const rows = await tx.select().from(storyTranslations).where(eq(storyTranslations.storyId, storyId));
  const byOld = new Map(rows.map((t) => [t.sentenceIndex, t]));
  // Dữ liệu đã ở dạng mới (vd. vừa nạp học liệu mẫu bằng chỉ số mới) → không động vào.
  const looksNew = rows.length > 0 && rows.every((t) => t.sourceText === m.newTexts[t.sentenceIndex]) && rows.some((t) => t.sourceText !== m.oldTexts[t.sentenceIndex]);
  if (looksNew) {
    r.skipped = "Bản dịch đã theo chỉ số câu mới.";
  } else if (rows.length) {
    const next: (typeof storyTranslations.$inferInsert)[] = [];
    m.groups.forEach((g, j) => {
      const parts = g.map((i) => byOld.get(i)).filter((x): x is NonNullable<typeof x> => !!x);
      if (!parts.length) return;
      const first = parts[0];
      if (g.length === 1) {
        if (g[0] !== j) r.translations.shifted++;
        next.push({ ...first, id: undefined, sentenceIndex: j });
        return;
      }
      r.translations.merged++;
      const complete = parts.length === g.length;
      const allApproved = complete && parts.every((p) => p.status === "APPROVED");
      const sourceMatches = complete && g.every((i) => byOld.get(i)!.sourceText === m.oldTexts[i]);
      const approved = allApproved && sourceMatches;
      if (approved) r.translations.keptApproved++;
      else r.translations.needsReview++;
      const latest = parts.reduce((a, b) => ((a.approvedAt?.getTime() ?? 0) >= (b.approvedAt?.getTime() ?? 0) ? a : b));
      next.push({
        storyId,
        sentenceIndex: j,
        // Phần nào chưa khớp câu gốc → giữ câu gốc cũ đã ghép để bản dịch hiện "cần duyệt lại".
        sourceText: sourceMatches ? m.newTexts[j] : parts.map((p) => p.sourceText).join(" "),
        textVi: parts.map((p) => p.textVi.trim()).join(" "),
        status: approved ? "APPROVED" : "DRAFT",
        origin: parts.some((p) => p.origin === "teacher") ? "teacher" : first.origin,
        updatedBy: latest.updatedBy,
        approvedBy: approved ? latest.approvedBy : null,
        approvedAt: approved ? latest.approvedAt : null,
        createdAt: first.createdAt,
        updatedAt: new Date(),
      });
    });
    await tx.delete(storyTranslations).where(eq(storyTranslations.storyId, storyId));
    if (next.length) await tx.insert(storyTranslations).values(next);
  }

  // ---- Tiến độ đọc (chỉ những dòng còn theo số câu cũ)
  const progress = await tx.select().from(storyProgress).where(eq(storyProgress.storyId, storyId));
  for (const p of progress) {
    if (p.totalSentences !== m.oldCount) continue;
    await tx
      .update(storyProgress)
      .set({ sentencesRead: remapIndexSet(p.sentencesRead, m), sentencesListened: remapIndexSet(p.sentencesListened, m), totalSentences: m.newCount })
      .where(sql`${storyProgress.userId} = ${p.userId} and ${storyProgress.storyId} = ${storyId}`);
    r.progressRows++;
  }

  // ---- Bản ghi đọc câu (file không đổi)
  if (!r.skipped) {
    const recs = await tx.select({ id: storyRecordings.id, sentenceIndex: storyRecordings.sentenceIndex }).from(storyRecordings).where(eq(storyRecordings.storyId, storyId));
    for (const rec of recs) {
      const j = m.oldToNew[rec.sentenceIndex];
      if (j === undefined || j === rec.sentenceIndex) continue;
      await tx.update(storyRecordings).set({ sentenceIndex: j }).where(eq(storyRecordings.id, rec.id));
      r.recordings++;
    }
  }

  log(
    `${slug}: ${m.oldCount} → ${m.newCount} câu; gộp ${r.merged.length} chỗ; bản dịch gộp ${r.translations.merged} (giữ đã duyệt ${r.translations.keptApproved}, cần duyệt lại ${r.translations.needsReview}), lùi chỉ số ${r.translations.shifted}; tiến độ ${r.progressRows} học sinh; bản ghi ${r.recordings}${r.skipped ? ` (${r.skipped})` : ""}`,
  );
  for (const x of r.merged) log(`   câu ${x.index + 1}: ${x.text}`);
  return r;
}
