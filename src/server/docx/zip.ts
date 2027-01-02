import { inflateRawSync } from "node:zlib";

/**
 * Đọc file .zip (file .docx là một file zip) chỉ bằng thư viện có sẵn của Node.
 * Có giới hạn để file "bom nén" không làm treo máy chủ: số mục, cỡ từng mục và tổng cỡ sau giải nén.
 */
export class ZipError extends Error {}

export type ZipLimits = { maxEntries: number; maxEntryBytes: number; maxTotalBytes: number };
const DEFAULT: ZipLimits = { maxEntries: 2000, maxEntryBytes: 30 * 1024 * 1024, maxTotalBytes: 80 * 1024 * 1024 };

export function openZip(buf: Buffer, limits: ZipLimits = DEFAULT) {
  // End of central directory: cuối file, sau đó có thể có ghi chú tối đa 65535 byte
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 65_535); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) throw new ZipError("not a zip");
  const count = buf.readUInt16LE(eocd + 10);
  if (count > limits.maxEntries) throw new ZipError("too many entries");
  let p = buf.readUInt32LE(eocd + 16);
  const entries = new Map<string, { method: number; size: number; csize: number; offset: number }>();
  for (let i = 0; i < count; i++) {
    if (p + 46 > buf.length || buf.readUInt32LE(p) !== 0x02014b50) throw new ZipError("bad directory");
    const flags = buf.readUInt16LE(p + 8);
    if (flags & 1) throw new ZipError("encrypted");
    const nameLen = buf.readUInt16LE(p + 28);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLen).replace(/\\/g, "/").replace(/^\//, "");
    entries.set(name, { method: buf.readUInt16LE(p + 10), csize: buf.readUInt32LE(p + 20), size: buf.readUInt32LE(p + 24), offset: buf.readUInt32LE(p + 42) });
    p += 46 + nameLen + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  let total = 0;
  return {
    names: () => [...entries.keys()],
    has: (name: string) => entries.has(name),
    read(name: string): Buffer | null {
      const e = entries.get(name);
      if (!e) return null;
      if (e.size > limits.maxEntryBytes) throw new ZipError("entry too large");
      if (e.offset + 30 > buf.length || buf.readUInt32LE(e.offset) !== 0x04034b50) throw new ZipError("bad entry");
      const start = e.offset + 30 + buf.readUInt16LE(e.offset + 26) + buf.readUInt16LE(e.offset + 28);
      const raw = buf.subarray(start, start + e.csize);
      let out: Buffer;
      if (e.method === 0) out = raw;
      else if (e.method === 8) {
        try {
          // maxOutputLength: không tin cỡ ghi trong file, chặn ngay khi giải nén vượt mức
          out = inflateRawSync(raw, { maxOutputLength: limits.maxEntryBytes });
        } catch {
          throw new ZipError("bad data");
        }
      } else throw new ZipError("unsupported method");
      total += out.length;
      if (total > limits.maxTotalBytes) throw new ZipError("archive too large");
      return out;
    },
  };
}
export type Zip = ReturnType<typeof openZip>;
