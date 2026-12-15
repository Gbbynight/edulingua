import "server-only";
import { createCipheriv, createDecipheriv, randomBytes, randomUUID } from "node:crypto";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { ApiError } from "./http";

/**
 * Lưu file trên đĩa của máy chủ (thư mục STORAGE_DIR, mặc định ./storage – không
 * nằm trong thư mục public nên không truy cập trực tiếp qua URL).
 * Bản ghi âm học sinh được mã hóa AES-256-GCM bằng khóa RECORDING_ENCRYPTION_KEY
 * (64 ký tự hex), chỉ đọc ở server.
 */
function root() {
  return path.resolve(process.env.STORAGE_DIR || "storage");
}

function resolveSafe(rel: string) {
  const full = path.resolve(root(), rel);
  if (!full.startsWith(root() + path.sep)) throw new Error("Invalid storage path");
  return full;
}

export async function saveFile(folder: string, ext: string, data: Buffer): Promise<string> {
  const rel = path.posix.join(folder, `${randomUUID()}.${ext}`);
  const full = resolveSafe(rel);
  await mkdir(path.dirname(full), { recursive: true });
  await writeFile(full, data);
  return rel;
}

export async function readStoredFile(rel: string): Promise<Buffer> {
  return readFile(resolveSafe(rel));
}

export async function deleteStoredFile(rel: string) {
  await rm(resolveSafe(rel), { force: true });
}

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

export async function readEncrypted(rel: string): Promise<Buffer> {
  return decrypt(await readStoredFile(rel), requireKey());
}
