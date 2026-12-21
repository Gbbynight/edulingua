import { describe, expect, it, vi } from "vitest";
import { partCount, sendParts, sha256Hex, slicePart, TALK_CHUNK_BYTES, TALK_MAX_PARTS, VERCEL_BODY_LIMIT, wavBytesFor } from "@/lib/chunked-upload";
import { encodeWav } from "@/lib/wav";

describe("Kích thước bản ghi bài nói và giới hạn Vercel 4,5 MB", () => {
  it("xác minh lỗi: WAV 16 kHz mono 16-bit 180 giây = 5 760 044 byte > 4,5 MB → nộp một lần bị chặn", () => {
    expect(wavBytesFor(180)).toBe(5_760_044);
    expect(encodeWav(new Float32Array(16_000 * 180)).length).toBe(5_760_044);
    expect(wavBytesFor(180)).toBeGreaterThan(VERCEL_BODY_LIMIT);
    // ngưỡng: từ ~140,6 giây trở lên đã vượt
    expect(wavBytesFor(140)).toBeLessThan(VERCEL_BODY_LIMIT);
    expect(wavBytesFor(141)).toBeGreaterThan(VERCEL_BODY_LIMIT);
  });
  for (const sec of [5, 30, 60, 120, 150, 180]) {
    it(`${sec} giây → mỗi phần ≤ 1 MB (dưới giới hạn), đủ phần, ≤ ${TALK_MAX_PARTS} phần`, () => {
      const bytes = wavBytesFor(sec);
      const n = partCount(bytes);
      expect(n).toBeLessThanOrEqual(TALK_MAX_PARTS);
      const data = new Uint8Array(bytes);
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const p = slicePart(data, i);
        expect(p.length).toBeGreaterThan(0);
        expect(p.length).toBeLessThanOrEqual(TALK_CHUNK_BYTES);
        expect(p.length + 2048).toBeLessThan(VERCEL_BODY_LIMIT);
        sum += p.length;
      }
      expect(sum).toBe(bytes);
    });
  }
});

describe("Gửi từng phần: thử lại khi mạng chập chờn, dừng khi dữ liệu sai", () => {
  const data = new Uint8Array(wavBytesFor(150));
  it("lỗi mạng tạm thời → thử lại rồi thành công, đúng thứ tự, báo tiến độ", async () => {
    const seen: number[] = [];
    let fails = 2;
    const send = vi.fn(async (i: number) => {
      if (i === 1 && fails-- > 0) throw Object.assign(new Error("offline"), { status: 0 });
      seen.push(i);
    });
    const prog: string[] = [];
    const n = await sendParts(data, send, { wait: async () => {}, onProgress: (d, t) => prog.push(`${d}/${t}`) });
    expect(n).toBe(5);
    expect(seen).toEqual([0, 1, 2, 3, 4]);
    expect(prog.at(-1)).toBe("5/5");
  });
  it("mất mạng hẳn → ném lỗi sau số lần thử (bản ghi vẫn còn ở máy để nộp lại)", async () => {
    await expect(sendParts(data, async () => { throw Object.assign(new Error("offline"), { status: 0 }); }, { retries: 2, wait: async () => {} })).rejects.toThrow("offline");
  });
  it("lỗi 4xx (dữ liệu sai/hết phiên) → không thử lại", async () => {
    const send = vi.fn(async () => { throw Object.assign(new Error("bad"), { status: 422 }); });
    await expect(sendParts(data, send, { wait: async () => {} })).rejects.toThrow("bad");
    expect(send).toHaveBeenCalledTimes(1);
  });
  it("SHA-256 khớp với Node crypto", async () => {
    const { createHash } = await import("node:crypto");
    const d = new Uint8Array([1, 2, 3, 250]);
    expect(await sha256Hex(d)).toBe(createHash("sha256").update(d).digest("hex"));
  });
});

describe("Mã lượt nộp trên trình duyệt cũ", () => {
  it("không có crypto.randomUUID → vẫn tạo UUID v4 hợp lệ", async () => {
    const { newUploadId } = await import("@/lib/chunked-upload");
    const orig = globalThis.crypto.randomUUID;
    Object.defineProperty(globalThis.crypto, "randomUUID", { value: undefined, configurable: true });
    try {
      const id = newUploadId();
      expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
      expect(newUploadId()).not.toBe(id);
    } finally {
      Object.defineProperty(globalThis.crypto, "randomUUID", { value: orig, configurable: true });
    }
  });
});
