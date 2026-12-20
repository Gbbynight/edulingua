import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { sentenceNumberingOk } from "@/lib/sentence-remap";
import { SENTENCE_SPLIT_VERSION } from "@/lib/story-text";
import { STORY_BODIES } from "@/server/db/seed-data/story-bodies";
import { clearLocalDrafts, lessonDraftKey, placementDraftKey } from "@/lib/local-drafts";

const sw = readFileSync("public/sw.js", "utf8");
const pkg = JSON.parse(readFileSync("package.json", "utf8")) as { version: string };

describe("Service worker (v0.10.1)", () => {
  it("phiên bản bộ đệm = phiên bản ứng dụng → bộ đệm của bản cũ bị xóa khi cập nhật", () => {
    expect(/const VERSION = "([^"]+)";/.exec(sw)?.[1]).toBe(pkg.version);
    expect(sw).toMatch(/startsWith\("edulingua-"\) && !keep\.has\(k\)\) await caches\.delete\(k\)/);
  });
  it("không lưu đệm API riêng tư, yêu cầu ghi dữ liệu, bản ghi âm", () => {
    expect(sw).toContain('if (req.method !== "GET") return;');
    expect(sw).toContain('if (url.pathname.startsWith("/api/")) return;');
    expect(sw).not.toMatch(/recordings/);
    // Trang HTML chỉ lưu /offline và /install
    expect(sw).toMatch(/url\.pathname === "\/offline" \|\| url\.pathname === "\/install"\) && res\.ok\) \(await caches\.open\(SHELL_CACHE\)\)/);
  });
});

describe("Chỉ số câu theo phiên bản cách chia câu", () => {
  const changed = STORY_BODIES["green-eco-market"].body;
  const same = Object.values(STORY_BODIES).find((s) => sentenceNumberingOk(s.body, undefined, SENTENCE_SPLIT_VERSION))!.body;
  it("đúng phiên bản → nhận", () => {
    expect(sentenceNumberingOk(changed, SENTENCE_SPLIT_VERSION, SENTENCE_SPLIT_VERSION)).toBe(true);
  });
  it("phiên bản cũ → từ chối, kể cả truyện không đổi cách chia", () => {
    expect(sentenceNumberingOk(changed, 1, SENTENCE_SPLIT_VERSION)).toBe(false);
    expect(sentenceNumberingOk(same, 1, SENTENCE_SPLIT_VERSION)).toBe(false);
  });
  it("không ghi phiên bản (mã/tín hiệu cũ) → chỉ từ chối ở truyện đã đổi cách chia", () => {
    expect(sentenceNumberingOk(changed, undefined, SENTENCE_SPLIT_VERSION)).toBe(false);
    expect(sentenceNumberingOk(same, null, SENTENCE_SPLIT_VERSION)).toBe(true);
  });
});

describe("Bài làm dở trên máy dùng chung", () => {
  function store(init: Record<string, string>) {
    const m = new Map(Object.entries(init));
    return { m, length: 0, get size() { return m.size; }, key: (i: number) => [...m.keys()][i] ?? null, removeItem: (k: string) => void m.delete(k) };
  }
  it("khóa gắn với tài khoản: hai em cùng máy không thấy bài của nhau", () => {
    expect(lessonDraftKey("u1", "L", 2)).not.toBe(lessonDraftKey("u2", "L", 2));
    expect(placementDraftKey("u1", "P")).not.toBe(placementDraftKey("u2", "P"));
  });
  it("đăng xuất xóa mọi bài làm dở (cả khóa kiểu cũ), giữ thiết lập khác", () => {
    const s = store({ "edulingua:lesson:L:1": "{}", [lessonDraftKey("u1", "L", 1)]: "{}", [placementDraftKey("u1", "P")]: "{}", "edulingua:prefs": "x" });
    Object.defineProperty(s, "length", { get: () => s.m.size });
    expect(clearLocalDrafts(s)).toBe(3);
    expect([...s.m.keys()]).toEqual(["edulingua:prefs"]);
  });
});
