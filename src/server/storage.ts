import "server-only";
import { createCipheriv, createDecipheriv, randomBytes, randomUUID } from "node:crypto";
import { mkdir, readFile, readdir, rm, stat, writeFile, open } from "node:fs/promises";
import path from "node:path";
import { DeleteObjectCommand, GetObjectCommand, HeadObjectCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { ApiError } from "./http";

/**
 * Lưu trữ file (audio truyện, bản ghi âm học sinh) – 2 bộ lưu trữ:
 * - local: thư mục STORAGE_DIR (mặc định ./storage) – dùng cho máy chủ có ổ đĩa (VPS, máy trường).
 * - s3: Object Storage tương thích S3 (AWS S3, Cloudflare R2, Supabase Storage, MinIO…) – BẮT BUỘC khi chạy Vercel
 *   (Vercel không có ổ đĩa lâu dài).
 * File luôn ở chế độ riêng tư: chỉ đọc qua API của website sau khi kiểm tra quyền, không có URL công khai.
 * Bản ghi âm học sinh còn được mã hóa AES-256-GCM ở máy chủ web TRƯỚC khi gửi lên bộ lưu trữ
 * (nhà cung cấp lưu trữ không đọc được nội dung).
 */
export type StorageDriver = {
  name: "local" | "s3";
  put(key: string, data: Buffer, contentType?: string): Promise<void>;
  get(key: string): Promise<Buffer>;
  getRange(key: string, start: number, end: number): Promise<Buffer>;
  size(key: string): Promise<number>;
  remove(key: string): Promise<void>;
  list(prefix?: string): Promise<string[]>;
};

function checkKey(key: string) {
  if (!/^[a-z0-9-]+\/[A-Za-z0-9._-]+$/.test(key)) throw new Error(`Invalid storage key: ${key}`);
  return key;
}

export function localDriver(dir = process.env.STORAGE_DIR || "storage"): StorageDriver {
  const root = path.resolve(/*turbopackIgnore: true*/ dir);
  const full = (key: string) => {
    const p = path.resolve(root, checkKey(key));
    if (!p.startsWith(root + path.sep)) throw new Error("Invalid storage path");
    return p;
  };
  return {
    name: "local",
    async put(key, data) {
      const p = full(key);
      await mkdir(/*turbopackIgnore: true*/ path.dirname(p), { recursive: true });
      await writeFile(/*turbopackIgnore: true*/ p, data);
    },
    get: (key) => readFile(/*turbopackIgnore: true*/ full(key)),
    async getRange(key, start, end) {
      const fh = await open(/*turbopackIgnore: true*/ full(key), "r");
      try {
        const buf = Buffer.alloc(end - start + 1);
        const { bytesRead } = await fh.read(buf, 0, buf.length, start);
        return buf.subarray(0, bytesRead);
      } finally {
        await fh.close();
      }
    },
    size: async (key) => (await stat(/*turbopackIgnore: true*/ full(key))).size,
    remove: (key) => rm(/*turbopackIgnore: true*/ full(key), { force: true }),
    async list(prefix = "") {
      const out: string[] = [];
      let folders: string[] = [];
      try {
        folders = await readdir(/*turbopackIgnore: true*/ root);
      } catch {
        return out;
      }
      for (const f of folders) {
        let files: string[] = [];
        try {
          files = await readdir(/*turbopackIgnore: true*/ path.join(root, f));
        } catch {
          continue;
        }
        for (const name of files) {
          const key = `${f}/${name}`;
          if (key.startsWith(prefix)) out.push(key);
        }
      }
      return out.sort();
    },
  };
}

export type S3Config = { bucket: string; region: string; endpoint?: string; accessKeyId: string; secretAccessKey: string; forcePathStyle?: boolean; prefix?: string };

export function s3Config(): S3Config | null {
  const e = process.env;
  if (!e.S3_BUCKET || !e.S3_ACCESS_KEY_ID || !e.S3_SECRET_ACCESS_KEY) return null;
  return {
    bucket: e.S3_BUCKET,
    region: e.S3_REGION || "auto",
    endpoint: e.S3_ENDPOINT || undefined,
    accessKeyId: e.S3_ACCESS_KEY_ID,
    secretAccessKey: e.S3_SECRET_ACCESS_KEY,
    forcePathStyle: e.S3_FORCE_PATH_STYLE === "true",
    prefix: (e.S3_PREFIX || "").replace(/^\/+|\/+$/g, ""),
  };
}

export function s3Driver(cfg: S3Config): StorageDriver {
  const client = new S3Client({
    region: cfg.region,
    endpoint: cfg.endpoint,
    forcePathStyle: cfg.forcePathStyle,
    credentials: { accessKeyId: cfg.accessKeyId, secretAccessKey: cfg.secretAccessKey },
  });
  const k = (key: string) => (cfg.prefix ? `${cfg.prefix}/${checkKey(key)}` : checkKey(key));
  const unk = (key: string) => (cfg.prefix ? key.slice(cfg.prefix.length + 1) : key);
  const body = async (r: { Body?: unknown }) => Buffer.from(await (r.Body as { transformToByteArray(): Promise<Uint8Array> }).transformToByteArray());
  return {
    name: "s3",
    async put(key, data, contentType = "application/octet-stream") {
      await client.send(new PutObjectCommand({ Bucket: cfg.bucket, Key: k(key), Body: data, ContentType: contentType }));
    },
    get: async (key) => body(await client.send(new GetObjectCommand({ Bucket: cfg.bucket, Key: k(key) }))),
    getRange: async (key, start, end) => body(await client.send(new GetObjectCommand({ Bucket: cfg.bucket, Key: k(key), Range: `bytes=${start}-${end}` }))),
    size: async (key) => Number((await client.send(new HeadObjectCommand({ Bucket: cfg.bucket, Key: k(key) }))).ContentLength ?? 0),
    async remove(key) {
      await client.send(new DeleteObjectCommand({ Bucket: cfg.bucket, Key: k(key) }));
    },
    async list(prefix = "") {
      const out: string[] = [];
      let token: string | undefined;
      do {
        const r = await client.send(new ListObjectsV2Command({ Bucket: cfg.bucket, Prefix: cfg.prefix ? `${cfg.prefix}/${prefix}` : prefix, ContinuationToken: token }));
        for (const o of r.Contents ?? []) if (o.Key) out.push(unk(o.Key));
        token = r.IsTruncated ? r.NextContinuationToken : undefined;
      } while (token);
      return out.sort();
    },
  };
}

let override: StorageDriver | null = null;
/** Dùng trong kiểm thử để thay bộ lưu trữ. */
export function setStorageDriver(d: StorageDriver | null) {
  override = d;
}

export function storageStatus(): { driver: "local" | "s3"; ok: boolean; message: string } {
  const want = (process.env.STORAGE_DRIVER || "local").toLowerCase();
  if (want === "s3") {
    return s3Config()
      ? { driver: "s3", ok: true, message: `Object Storage (S3) – bucket ${process.env.S3_BUCKET}` }
      : { driver: "s3", ok: false, message: "STORAGE_DRIVER=s3 nhưng thiếu S3_BUCKET / S3_ACCESS_KEY_ID / S3_SECRET_ACCESS_KEY." };
  }
  if (process.env.VERCEL) return { driver: "local", ok: false, message: "Đang chạy trên Vercel nhưng dùng ổ đĩa cục bộ – file sẽ mất. Cần cấu hình STORAGE_DRIVER=s3." };
  return { driver: "local", ok: true, message: `Ổ đĩa máy chủ – thư mục ${process.env.STORAGE_DIR || "storage"}` };
}

export function storage(): StorageDriver {
  if (override) return override;
  const st = storageStatus();
  if (!st.ok) throw new ApiError(503, "STORAGE_NOT_CONFIGURED", `Chưa cấu hình nơi lưu file: ${st.message} Vui lòng báo quản trị viên.`);
  return st.driver === "s3" ? s3Driver(s3Config()!) : localDriver();
}

export async function saveFile(folder: string, ext: string, data: Buffer, contentType?: string): Promise<string> {
  const key = `${folder}/${randomUUID()}.${ext}`;
  await storage().put(key, data, contentType);
  return key;
}

export const readStoredFile = (key: string) => storage().get(key);
export const deleteStoredFile = (key: string) => storage().remove(key);

export function recordingKey(): Buffer | null {
  const hex = process.env.RECORDING_ENCRYPTION_KEY ?? "";
  return /^[0-9a-fA-F]{64}$/.test(hex) ? Buffer.from(hex, "hex") : null;
}

function requireKey(): Buffer {
  const key = recordingKey();
  if (!key) throw new ApiError(503, "STORAGE_NOT_CONFIGURED", "Máy chủ chưa cấu hình khóa mã hóa bản ghi âm (RECORDING_ENCRYPTION_KEY). Vui lòng báo quản trị viên.");
  return key;
}

const MAGIC = Buffer.from("ELR1");

export function encrypt(data: Buffer, key: Buffer): Buffer {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key, iv);
  const enc = Buffer.concat([cipher.update(data), cipher.final()]);
  return Buffer.concat([MAGIC, iv, cipher.getAuthTag(), enc]);
}

export function decrypt(blob: Buffer, key: Buffer): Buffer {
  if (!blob.subarray(0, 4).equals(MAGIC)) throw new Error("Not an encrypted recording");
  const iv = blob.subarray(4, 16);
  const tag = blob.subarray(16, 32);
  const decipher = createDecipheriv("aes-256-gcm", key, iv);
  decipher.setAuthTag(tag);
  return Buffer.concat([decipher.update(blob.subarray(32)), decipher.final()]);
}

export async function saveEncrypted(folder: string, data: Buffer): Promise<string> {
  return saveFile(folder, "bin", encrypt(data, requireKey()));
}

export async function readEncrypted(key: string): Promise<Buffer> {
  return decrypt(await readStoredFile(key), requireKey());
}
