/* EduLingua 6–9 – Service Worker (v0.8.9, cập nhật v0.8.11)
 *
 * NGUYÊN TẮC (bảo vệ dữ liệu học sinh THCS):
 *  - KHÔNG lưu đệm trang cá nhân (HTML các trang đăng nhập), API riêng tư (/api/*), thông tin đăng nhập, bản ghi âm.
 *  - Chỉ lưu: tệp tĩnh của ứng dụng (/_next/static, biểu tượng, ảnh minh họa), trang /offline & /install (không chứa dữ liệu cá nhân)
 *    và AUDIO TRUYỆN mà học sinh chủ động tải về để học ngoại tuyến (bộ đệm "edulingua-packs-audio", do trang quản lý tải/xóa).
 *  - Mất mạng khi mở trang → hiện trang "Học ngoại tuyến".
 */
// Phiên bản bộ nhớ đệm = phiên bản ứng dụng (package.json). Đổi phiên bản → bộ đệm cũ bị xóa ở bước activate.
// tests/unit/pwa-safety.test.ts bắt buộc hai số này khớp nhau.
const VERSION = "0.13.10";
const STATIC_CACHE = `edulingua-static-${VERSION}`;
const SHELL_CACHE = `edulingua-shell-${VERSION}`;
const PACK_AUDIO_CACHE = "edulingua-packs-audio";
const SHELL_URLS = ["/offline", "/install", "/manifest.webmanifest", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/apple-touch-icon.png", "/icons/favicon-32.png"];

/**
 * Cài bản mới (v0.11.1): tải ĐỦ trang /offline cùng mọi tệp JS/CSS của nó vào bộ đệm MỚI rồi mới kích hoạt.
 * Thiếu bất kỳ tệp bắt buộc nào (mất mạng giữa chừng, máy hết dung lượng) → cài đặt thất bại, trình duyệt
 * GIỮ NGUYÊN bản cũ đang chạy (bộ đệm cũ không bị xóa) và thử lại lần sau. Biểu tượng/trang /install: không bắt buộc.
 */
const REQUIRED_SHELL = new Set(["/offline", "/manifest.webmanifest"]);

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const shell = await caches.open(SHELL_CACHE);
      const stat = await caches.open(STATIC_CACHE);
      for (const url of SHELL_URLS) {
        const required = REQUIRED_SHELL.has(url);
        try {
          const res = await fetch(url, { credentials: "omit", cache: "no-store" });
          if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
          await shell.put(url, res.clone());
          // Tệp JS/CSS cần để trang /offline chạy được khi mất mạng
          if (url === "/offline" || url === "/install") {
            const html = await res.text();
            const assets = [...new Set(html.match(/\/_next\/static\/[^"'\s)]+/g) || [])];
            if (url === "/offline") await stat.addAll(assets);
            else await Promise.all(assets.map((a) => stat.add(a).catch(() => undefined)));
          }
        } catch (e) {
          // Không xóa bộ đệm dở ở đây: nếu trùng tên với bản đang chạy sẽ xóa nhầm. Bản cài thành công sau sẽ dọn.
          if (required) throw e;
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([STATIC_CACHE, SHELL_CACHE, PACK_AUDIO_CACHE]);
      for (const k of await caches.keys()) if (k.startsWith("edulingua-") && !keep.has(k)) await caches.delete(k);
      // Audio lưu bởi bản cũ (không có mã phiên bản ?v=) không chắc khớp mốc chữ chạy → bỏ; học sinh tải lại truyện
      const packs = await caches.open(PACK_AUDIO_CACHE);
      for (const r of await packs.keys()) if (!new URL(r.url).searchParams.get("v")) await packs.delete(r);
      await self.clients.claim();
    })(),
  );
});

const AUDIO_RE = /^\/api\/v1\/stories\/[a-z0-9-]+\/audio$/;

/** Trả audio đã tải về (hỗ trợ tua – HTTP Range) từ bộ đệm học liệu. */
async function serveRange(cached, request) {
  const range = request.headers.get("range");
  if (!range) return cached;
  const buf = await cached.arrayBuffer();
  const size = buf.byteLength;
  const m = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!m) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  let start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  let end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (start >= size || start > end) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      "Content-Type": cached.headers.get("Content-Type") || "audio/mpeg",
      "Content-Range": `bytes ${start}-${end}/${size}`,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
    },
  });
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Audio truyện: ưu tiên bản học sinh đã tải về; chưa tải → lấy qua mạng (không tự lưu)
  if (AUDIO_RE.test(url.pathname)) {
    event.respondWith(
      (async () => {
        // Chỉ dùng bản đã tải khi ĐÚNG phiên bản được yêu cầu (?v=…) – không bao giờ phát audio cũ cho mốc chữ chạy mới
        const v = url.searchParams.get("v");
        if (v) {
          const cache = await caches.open(PACK_AUDIO_CACHE);
          const hit = await cache.match(url.pathname + "?v=" + v);
          if (hit) return serveRange(hit, req);
        }
        return fetch(req);
      })(),
    );
    return;
  }
  // Mọi API khác: KHÔNG lưu đệm (dữ liệu riêng tư)
  if (url.pathname.startsWith("/api/")) return;

  // Tệp tĩnh (tên có mã băm – không đổi): lấy từ bộ đệm trước
  if (url.pathname.startsWith("/_next/static/") || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/images/")) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(STATIC_CACHE);
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok && res.type === "basic") cache.put(req, res.clone());
        return res;
      })(),
    );
    return;
  }

  // Trang: luôn lấy mới qua mạng (KHÔNG lưu trang cá nhân). Mất mạng → trang "Học ngoại tuyến".
  if (req.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const res = await fetch(req);
          if ((url.pathname === "/offline" || url.pathname === "/install") && res.ok) (await caches.open(SHELL_CACHE)).put(url.pathname, res.clone());
          return res;
        } catch {
          const shell = await caches.open(SHELL_CACHE);
          return (await shell.match(url.pathname === "/install" ? "/install" : "/offline")) || new Response("Mất kết nối mạng.", { status: 503, headers: { "Content-Type": "text/plain; charset=utf-8" } });
        }
      })(),
    );
  }
});
