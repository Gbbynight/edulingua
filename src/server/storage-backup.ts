import "server-only";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { isNotNull } from "drizzle-orm";
import type { DB } from "./db/client";
import { localLessons, stories, storyExerciseAttempts, storyRecordings, teacherExamFiles, teacherExamRecordings, teacherExamReleaseFiles, tourGuideTalks, wordRecordings } from "./db/schema";
import type { StorageDriver } from "./storage";

export type BackupManifest = { createdAt: string; driver: string; files: { key: string; size: number; sha256: string; kind: string }[]; missing: string[] };

/** Tất cả file đang được CSDL tham chiếu (audio truyện, bản ghi đọc, luyện từ, kể lại, bài nói hướng dẫn viên, ảnh bìa bài địa phương, file đề của giáo viên, bài nói của học sinh). */
export async function referencedKeys(db: DB) {
  const [a, b, c, d, e, f, g, h] = await Promise.all([
    db.select({ k: stories.audioPath }).from(stories).where(isNotNull(stories.audioPath)),
    db.select({ k: storyRecordings.filePath }).from(storyRecordings),
    db.select({ k: wordRecordings.filePath }).from(wordRecordings),
    db.select({ k: storyExerciseAttempts.retellAudioPath }).from(storyExerciseAttempts).where(isNotNull(storyExerciseAttempts.retellAudioPath)),
    db.select({ k: tourGuideTalks.filePath }).from(tourGuideTalks),
    db.select({ k: localLessons.coverPath }).from(localLessons).where(isNotNull(localLessons.coverPath)),
    // đề nhân bản, bản đã giao dùng chung file; union tự bỏ khóa trùng
    db.select({ k: teacherExamFiles.storageKey }).from(teacherExamFiles).union(db.select({ k: teacherExamReleaseFiles.storageKey }).from(teacherExamReleaseFiles)),
    db.select({ k: teacherExamRecordings.filePath }).from(teacherExamRecordings),
  ]);
  const out: { key: string; kind: string }[] = [];
  for (const [rows, kind] of [[a, "story-audio"], [b, "reading"], [c, "word"], [d, "retell"], [e, "tour-guide"], [f, "discover-cover"], [g, "teacher-exam"], [h, "exam-speaking"]] as const) for (const r of rows) if (r.k) out.push({ key: r.k, kind });
  return out;
}

/**
 * Sao lưu: tải mọi file được tham chiếu về thư mục đích, giữ nguyên tên khóa.
 * Bản ghi âm vẫn ở dạng MÃ HÓA (cần RECORDING_ENCRYPTION_KEY để mở) → bản sao lưu an toàn khi lưu trữ.
 */
export async function backupStorage(db: DB, src: StorageDriver, dir: string): Promise<BackupManifest> {
  const keys = await referencedKeys(db);
  await mkdir(dir, { recursive: true });
  const manifest: BackupManifest = { createdAt: new Date().toISOString(), driver: src.name, files: [], missing: [] };
  for (const { key, kind } of keys) {
    let data: Buffer;
    try {
      data = await src.get(key);
    } catch {
      manifest.missing.push(key);
      continue;
    }
    const out = path.join(dir, key);
    await mkdir(path.dirname(out), { recursive: true });
    await writeFile(out, data);
    manifest.files.push({ key, size: data.length, sha256: createHash("sha256").update(data).digest("hex"), kind });
  }
  await writeFile(path.join(dir, "manifest.json"), JSON.stringify(manifest, null, 2));
  return manifest;
}

/** Khôi phục từ thư mục sao lưu lên bộ lưu trữ đích (kiểm tra SHA-256 từng file). */
export async function restoreStorage(dest: StorageDriver, dir: string) {
  const manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8")) as BackupManifest;
  let restored = 0;
  const bad: string[] = [];
  for (const f of manifest.files) {
    const data = await readFile(path.join(dir, f.key));
    if (createHash("sha256").update(data).digest("hex") !== f.sha256) {
      bad.push(f.key);
      continue;
    }
    await dest.put(f.key, data, f.kind === "story-audio" ? undefined : "application/octet-stream");
    restored++;
  }
  return { restored, corrupted: bad };
}
