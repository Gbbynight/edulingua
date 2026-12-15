import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { freshDatabase } from "../helpers/db";
import { startS3 } from "../helpers/s3";
import type { DB } from "@/server/db/client";
import { encodeWav } from "@/lib/wav";

let db: DB;
let s3: Awaited<ReturnType<typeof startS3>>;
let st: typeof import("@/server/storage");
let entryId: string;
let student: string;
const tmp: string[] = [];
const wav = () => Buffer.from(encodeWav(new Float32Array(16000).fill(0.05)));
const mk = async () => {
  const d = await mkdtemp(path.join(tmpdir(), "edulingua-st-"));
  tmp.push(d);
  return d;
};

beforeAll(async () => {
  process.env.RECORDING_ENCRYPTION_KEY = randomBytes(32).toString("hex");
  db = await freshDatabase();
  s3 = await startS3();
  st = await import("@/server/storage");
  const e = await db.execute(sql`select id from dictionary_entries where headword = 'think' limit 1`);
  entryId = (e.rows[0] as { id: string }).id;
  const u = await db.execute(sql`select id from users where email = 'hs.minhanh@edulingua.local'`);
  student = (u.rows[0] as { id: string }).id;
});
afterAll(async () => {
  st.setStorageDriver(null);
  await s3.stop();
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
  for (const d of tmp) await rm(d, { recursive: true, force: true });
});

describe("Object Storage (S3) – bộ lưu trữ cho Vercel", () => {
  it("ghi / đọc / đọc một đoạn (tua audio) / kích thước / liệt kê / xóa", async () => {
    const d = st.s3Driver(s3.config);
    await d.put("story-audio/a.mp3", Buffer.from("0123456789"), "audio/mpeg");
    expect((await d.get("story-audio/a.mp3")).toString()).toBe("0123456789");
    expect((await d.getRange("story-audio/a.mp3", 2, 5)).toString()).toBe("2345");
    expect(await d.size("story-audio/a.mp3")).toBe(10);
    expect(await d.list("story-audio/")).toEqual(["story-audio/a.mp3"]);
    await d.remove("story-audio/a.mp3");
    await expect(d.get("story-audio/a.mp3")).rejects.toThrow();
    await expect(d.put("../etc/passwd", Buffer.from("x"))).rejects.toThrow(/Invalid storage key/);
  });

  it("bản ghi âm lưu trên S3 đã MÃ HÓA; chỉ chủ bản ghi đọc được; xóa thì mất object", async () => {
    const d = st.s3Driver(s3.config);
    st.setStorageDriver(d);
    const svc = await import("@/server/services/pronunciation.service");
    const r = await svc.saveWordRecording(db, student, entryId, { wav: wav() }, null);
    const keys = await d.list("recordings/");
    expect(keys).toHaveLength(1);
    const raw = await d.get(keys[0]);
    expect(raw.subarray(0, 4).toString()).toBe("ELR1");
    expect(raw.includes(Buffer.from("RIFF"))).toBe(false);
    expect((await svc.wordRecordingAudio(db, student, r.id)).subarray(0, 4).toString()).toBe("RIFF");
    await svc.deleteWordRecording(db, student, r.id);
    expect(await d.list("recordings/")).toHaveLength(0);
  });

  it("sao lưu từ S3 về thư mục rồi khôi phục sang bộ lưu trữ khác (kiểm tra SHA-256)", async () => {
    const d = st.s3Driver(s3.config);
    st.setStorageDriver(d);
    const svc = await import("@/server/services/pronunciation.service");
    await svc.saveWordRecording(db, student, entryId, { wav: wav() }, null);
    const { backupStorage, restoreStorage } = await import("@/server/storage-backup");
    const dir = await mk();
    const m = await backupStorage(db, d, dir);
    expect(m.files).toHaveLength(1);
    expect(m.missing).toEqual([]);
    const target = st.localDriver(await mk());
    const res = await restoreStorage(target, dir);
    expect(res).toEqual({ restored: 1, corrupted: [] });
    expect((await target.get(m.files[0].key)).equals(await d.get(m.files[0].key))).toBe(true);
  });

  it("trên Vercel mà chưa cấu hình S3 → báo lỗi rõ, không ghi vào ổ đĩa tạm", async () => {
    st.setStorageDriver(null);
    const prev = { ...process.env };
    process.env.VERCEL = "1";
    delete process.env.STORAGE_DRIVER;
    expect(st.storageStatus()).toMatchObject({ driver: "local", ok: false });
    expect(() => st.storage()).toThrow(/STORAGE_DRIVER=s3/);
    process.env.STORAGE_DRIVER = "s3";
    expect(st.storageStatus().ok).toBe(false);
    Object.assign(process.env, { S3_BUCKET: "b", S3_ACCESS_KEY_ID: "k", S3_SECRET_ACCESS_KEY: "s" });
    expect(st.storageStatus()).toMatchObject({ driver: "s3", ok: true });
    process.env = prev;
  });
});
