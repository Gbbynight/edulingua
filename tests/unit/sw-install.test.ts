import { readFileSync } from "node:fs";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

/** Chạy public/sw.js trong môi trường giả lập Service Worker để kiểm tra quy trình cài bản mới. */
function loadSw(fetchImpl: (url: string) => Promise<Response>) {
  const caches = new Map<string, Map<string, unknown>>();
  const cacheApi = {
    open: async (name: string) => {
      if (!caches.has(name)) caches.set(name, new Map());
      const c = caches.get(name)!;
      return {
        put: async (k: string, v: unknown) => void c.set(k, v),
        add: async (k: string) => { const r = await fetchImpl(k); if (!r.ok) throw new Error("fail " + k); c.set(k, r); },
        addAll: async (ks: string[]) => { for (const k of ks) { const r = await fetchImpl(k); if (!r.ok) throw new Error("fail " + k); } for (const k of ks) c.set(k, true); },
        keys: async () => [],
        delete: async (k: string) => c.delete(k),
        match: async (k: string) => c.get(k),
      };
    },
    keys: async () => [...caches.keys()],
    delete: async (n: string) => caches.delete(n),
  };
  const listeners: Record<string, (e: { waitUntil: (p: Promise<unknown>) => void }) => void> = {};
  let skipped = false;
  const self = { addEventListener: (t: string, fn: (typeof listeners)[string]) => (listeners[t] = fn), skipWaiting: async () => void (skipped = true), clients: { claim: async () => {} }, location: { origin: "https://x" } };
  vm.runInNewContext(readFileSync("public/sw.js", "utf8"), { self, caches: cacheApi, fetch: fetchImpl, URL, Response, Set, Promise, console });
  async function install() {
    let p: Promise<unknown> = Promise.resolve();
    listeners.install({ waitUntil: (x) => (p = x) });
    await p;
  }
  return { install, caches, skipped: () => skipped };
}

const html = '<script src="/_next/static/chunks/app.js"></script><link href="/_next/static/css/a.css">';
const ok = (body = "") => new Response(body, { status: 200 });

describe("Service worker – cập nhật an toàn khi mạng chập chờn (v0.11.1)", () => {
  it("tải đủ → kích hoạt, trang ngoại tuyến và tệp JS/CSS của nó nằm trong bộ đệm", async () => {
    const sw = loadSw(async (u) => ok(u === "/offline" ? html : ""));
    await sw.install();
    expect(sw.skipped()).toBe(true);
    const stat = [...sw.caches.entries()].find(([k]) => k.startsWith("edulingua-static-"))![1];
    expect([...stat.keys()].sort()).toEqual(["/_next/static/chunks/app.js", "/_next/static/css/a.css"]);
  });
  it("mất mạng khi tải trang ngoại tuyến → cài thất bại, KHÔNG kích hoạt (giữ bản đang chạy)", async () => {
    const sw = loadSw(async (u) => (u === "/offline" ? Promise.reject(new Error("offline")) : ok()));
    await expect(sw.install()).rejects.toThrow();
    expect(sw.skipped()).toBe(false);
  });
  it("thiếu một tệp JS của trang ngoại tuyến (tải dở) → cài thất bại, không kích hoạt", async () => {
    const sw = loadSw(async (u) => (u === "/offline" ? ok(html) : u.endsWith("a.css") ? new Response("", { status: 503 }) : ok()));
    await expect(sw.install()).rejects.toThrow();
    expect(sw.skipped()).toBe(false);
  });
  it("chỉ thiếu biểu tượng (không bắt buộc) → vẫn kích hoạt", async () => {
    const sw = loadSw(async (u) => (u.startsWith("/icons/") ? new Response("", { status: 404 }) : ok(u === "/offline" ? html : "")));
    await sw.install();
    expect(sw.skipped()).toBe(true);
  });
});
