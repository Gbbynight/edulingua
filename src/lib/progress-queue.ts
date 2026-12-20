/**
 * Hàng đợi tiến độ đọc lưu tạm trên máy (IndexedDB) – v0.8.5.
 *
 * - Mỗi tín hiệu (mở truyện, câu đã xem/đã nghe, thời gian đọc) được ghi vào IndexedDB TRƯỚC khi gửi,
 *   gửi xong mới xóa → mất mạng, tải lại trang hay đóng tab không làm mất tiến độ.
 * - Phân tách theo tài khoản: mọi mục gắn userId; chỉ gửi mục của đúng người đang dùng trang,
 *   kèm userId để máy chủ từ chối (409) nếu phiên đăng nhập đã đổi sang người khác.
 * - Chống gửi trùng: câu đã xem/đã nghe & "mở truyện" dùng khóa cố định (ghi đè, không nhân bản);
 *   Web Locks bảo đảm chỉ một tab đồng bộ tại một thời điểm; máy chủ cũng idempotent
 *   (gộp tập câu; thời gian tính theo thời điểm xảy ra – gửi lại không được cộng lần 2).
 * - KHÔNG lưu bản ghi âm hay dữ liệu nhạy cảm: chỉ slug truyện, số thứ tự câu, số giây, thời điểm.
 */
import { apiFetch, ClientApiError } from "./client-api";
import { SENTENCE_SPLIT_VERSION } from "./story-text";

export type ProgressKind = "open" | "view" | "listen" | "seconds" | "review";
/**
 * Một tín hiệu tiến độ. Truyện: slug + sentence/seconds. Ôn flashcard (kind = "review"): entryId + remembered.
 * slug của mục "review" là "notebook" (chỉ để nhóm khi gửi).
 */
export type ProgressItem = {
  key: string; userId: string; slug: string; kind: ProgressKind; sentence?: number; seconds?: number;
  entryId?: string; remembered?: boolean; createdAt: number;
  /** Phiên bản cách chia câu lúc ghi (v0.10.1). Mục cũ không có → máy chủ tự kiểm tra truyện có đổi cách chia không. */
  split?: number;
};
export type QueueState = "idle" | "syncing" | "offline" | "session" | "error";
export type QueueStatus = { pending: number; state: QueueState; message: string | null; /** Thông báo cần người dùng biết (vd. tín hiệu quá hạn không được tính) – KHÔNG xóa âm thầm. */ notice: string | null };

export interface QueueBackend {
  put(item: ProgressItem): Promise<void>;
  list(userId: string): Promise<ProgressItem[]>;
  remove(keys: string[]): Promise<void>;
}

/** Máy chủ chỉ CỘNG thời gian đọc cho tín hiệu trong 72 giờ; mục cũ hơn vẫn được gửi để máy chủ xác nhận và người dùng được báo rõ. */
export const MAX_AGE_MS = 72 * 3600 * 1000;
const DB_NAME = "edulingua-progress";
const STORE = "queue";
export const DB_VERSION = 2;

function req<T>(r: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

export function idbBackend(factory: IDBFactory = indexedDB): QueueBackend {
  let dbp: Promise<IDBDatabase> | null = null;
  const db = () =>
    (dbp ??= new Promise((resolve, reject) => {
      // Phiên bản 2: tự sửa nếu CSDL cục bộ tồn tại nhưng thiếu kho (bị tạo dở/hỏng) – không làm hàng đợi hỏng vĩnh viễn
      const r = factory.open(DB_NAME, DB_VERSION);
      r.onupgradeneeded = () => {
        const d = r.result;
        if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE, { keyPath: "key" }).createIndex("userId", "userId");
      };
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    }));
  const tx = async (mode: IDBTransactionMode) => (await db()).transaction(STORE, mode);
  const done = (t: IDBTransaction) =>
    new Promise<void>((resolve, reject) => {
      t.oncomplete = () => resolve();
      t.onerror = () => reject(t.error);
      t.onabort = () => reject(t.error);
    });
  return {
    async put(item) {
      const t = await tx("readwrite");
      t.objectStore(STORE).put(item);
      await done(t);
    },
    async list(userId) {
      const t = await tx("readonly");
      return req(t.objectStore(STORE).index("userId").getAll(userId)) as Promise<ProgressItem[]>;
    },
    async remove(keys) {
      if (!keys.length) return;
      const t = await tx("readwrite");
      const s = t.objectStore(STORE);
      keys.forEach((k) => s.delete(k));
      await done(t);
    },
  };
}

/** Dự phòng khi trình duyệt không có IndexedDB (chế độ riêng tư cũ): giữ trong bộ nhớ của tab. */
export function memoryBackend(): QueueBackend {
  const m = new Map<string, ProgressItem>();
  return {
    async put(i) {
      m.set(i.key, i);
    },
    async list(u) {
      return [...m.values()].filter((i) => i.userId === u);
    },
    async remove(keys) {
      keys.forEach((k) => m.delete(k));
    },
  };
}

/** Gửi một yêu cầu: url đích + nội dung JSON. */
export type Sender = (url: string, body: Record<string, unknown>) => Promise<unknown>;
const defaultSender: Sender = (url, body) => apiFetch(url, { method: "POST", json: body });
const storyUrl = (slug: string) => `/api/v1/stories/${encodeURIComponent(slug)}/progress`;
export const REVIEW_URL = "/api/v1/notebook/review";

type LockManager = { request: (name: string, cb: () => Promise<void>) => Promise<void> };

export function itemKey(i: Omit<ProgressItem, "key">): string {
  // Giữ mọi lần "mở" (không ghi đè) để gửi mốc mở SỚM NHẤT – thời gian đọc tính từ đó
  if (i.kind === "open") return `${i.userId}|${i.slug}|open|${i.createdAt}`;
  if (i.kind === "seconds") return `${i.userId}|${i.slug}|sec|${i.createdAt}|${Math.random().toString(36).slice(2, 8)}`;
  if (i.kind === "review") return `${i.userId}|review|${i.entryId}|${i.createdAt}`;
  return `${i.userId}|${i.slug}|${i.kind}|${i.sentence}`;
}

export function createProgressQueue(opts: { userId: string; backend?: QueueBackend; send?: Sender; now?: () => number; locks?: LockManager | null }) {
  const { userId } = opts;
  const backend = opts.backend ?? (typeof indexedDB !== "undefined" ? idbBackend() : memoryBackend());
  const send = opts.send ?? defaultSender;
  const now = opts.now ?? (() => Date.now());
  const locks: LockManager | null =
    opts.locks !== undefined ? opts.locks : typeof navigator !== "undefined" && "locks" in navigator ? (navigator.locks as unknown as LockManager) : null;
  let status: QueueStatus = { pending: 0, state: "idle", message: null, notice: null };
  const listeners = new Set<(s: QueueStatus) => void>();
  const setStatus = (s: Partial<QueueStatus>) => {
    status = { ...status, ...s };
    listeners.forEach((l) => l(status));
  };
  let running: Promise<void> | null = null;

  async function enqueue(i: { slug: string; kind: ProgressKind; sentence?: number; seconds?: number; entryId?: string; remembered?: boolean }) {
    const base = { userId, createdAt: now(), ...i, ...(i.kind === "view" || i.kind === "listen" ? { split: SENTENCE_SPLIT_VERSION } : {}) };
    const item = { ...base, key: itemKey(base) };
    try {
      await backend.put(item);
    } catch (e) {
      // Không lưu được vào máy (hết dung lượng/bị chặn) → vẫn thử gửi ngay, báo rõ cho người dùng
      setStatus({ state: "error", message: "Không lưu tạm được tiến độ trên máy này – cần có mạng để lưu." });
      console.warn("[progress] lưu tạm thất bại", e);
      await sendItems([item], { persisted: false });
      return;
    }
    await refreshPending();
    void flush();
  }

  async function refreshPending() {
    setStatus({ pending: (await backend.list(userId)).length });
  }

  /** Gửi danh sách mục (đã sắp theo thời gian). Dừng ở lỗi mạng/phiên; mục bị máy chủ từ chối vĩnh viễn thì bỏ và báo. */
  async function sendItems(items: ProgressItem[], o = { persisted: true }): Promise<"ok" | "stop"> {
    const batches: { url: string; body: Record<string, unknown>; keys: string[] }[] = [];
    // Ôn flashcard: gửi lần lượt theo thời điểm ôn (máy chủ bỏ qua bản trùng/cũ hơn – không áp dụng 2 lần)
    for (const i of items.filter((x) => x.kind === "review").sort((a, b) => a.createdAt - b.createdAt)) {
      batches.push({ url: REVIEW_URL, body: { entryId: i.entryId, remembered: i.remembered, reviewedAt: new Date(i.createdAt).toISOString() }, keys: [i.key] });
    }
    const bySlug = new Map<string, ProgressItem[]>();
    for (const i of items.filter((x) => x.kind !== "review")) bySlug.set(i.slug, [...(bySlug.get(i.slug) ?? []), i]);
    for (const [slug, list] of bySlug) {
      const url = storyUrl(slug);
      const open = list.filter((i) => i.kind === "open");
      // Mốc mở truyện sớm nhất còn chờ: thời gian đọc được tính từ mốc này (máy chủ giới hạn 72 giờ)
      if (open.length) batches.push({ url, body: { event: "open", ageMs: Math.max(0, now() - Math.min(...open.map((i) => i.createdAt))) }, keys: open.map((i) => i.key) });
      for (const via of ["view", "listen"] as const) {
        // Tách theo phiên bản cách chia câu: mục ghi theo cách đánh số cũ không gửi chung với mục mới
        const parts = new Map<number | undefined, ProgressItem[]>();
        for (const i of list.filter((x) => x.kind === via)) parts.set(i.split, [...(parts.get(i.split) ?? []), i]);
        for (const [split, part] of parts)
          for (let k = 0; k < part.length; k += 500) {
            const chunk = part.slice(k, k + 500);
            batches.push({ url, body: { sentences: chunk.map((i) => i.sentence), via, ...(split ? { split } : {}) }, keys: chunk.map((i) => i.key) });
          }
      }
      for (const i of list.filter((x) => x.kind === "seconds").sort((a, b) => a.createdAt - b.createdAt)) {
        // Không cắt ở máy: tín hiệu quá 72 giờ vẫn gửi (ageMs có thể lớn) để máy chủ trả lời rõ "không cộng"
        batches.push({ url, body: { seconds: i.seconds, ageMs: Math.max(0, now() - i.createdAt) }, keys: [i.key] });
      }
    }
    let expired = 0;
    for (const b of batches) {
      try {
        const res = (await send(b.url, { ...b.body, userId })) as { ignored?: boolean; reason?: string } | null;
        if (res && res.ignored && res.reason === "TOO_OLD") expired++;
        if (o.persisted) await backend.remove(b.keys);
      } catch (e) {
        const err = e instanceof ClientApiError ? e : null;
        if (!err || err.status === 0) {
          setStatus({ state: "offline", message: "Mất kết nối – tiến độ được lưu tạm trên máy và tự gửi khi có mạng." });
          return "stop";
        }
        if (err.status === 401 || err.status === 403 || err.status === 409) {
          setStatus({ state: "session", message: "Phiên đăng nhập đã thay đổi – tiến độ được giữ lại cho đúng tài khoản, sẽ gửi khi tài khoản này đăng nhập lại." });
          return "stop";
        }
        if (err.status >= 500 || err.status === 429) {
          setStatus({ state: "error", message: "Máy chủ đang bận – tiến độ được lưu tạm, sẽ thử gửi lại." });
          return "stop";
        }
        // 4xx khác (truyện đã gỡ, câu không tồn tại…) → không thể gửi lại được: bỏ mục này và ghi rõ lý do
        console.warn(`[progress] máy chủ từ chối (${err.status} ${err.code}): ${err.message}`, b.body);
        if (o.persisted) await backend.remove(b.keys);
        setStatus({ state: "error", message: `Một phần tiến độ không được ghi nhận: ${err.message}` });
      }
    }
    if (expired) {
      const msg = `${expired} lần ghi thời gian đọc lưu trên máy quá 72 giờ nên không được cộng vào thời gian học (các câu đã xem/đã nghe vẫn được ghi nhận).`;
      console.warn("[progress] " + msg);
      setStatus({ notice: msg });
    }
    return "ok";
  }

  async function doFlush() {
    // KHÔNG tự xóa mục cũ: mọi mục đều được gửi, máy chủ quyết định và trả lời rõ (xem sendItems)
    const items = (await backend.list(userId)).sort((a, b) => a.createdAt - b.createdAt);
    if (!items.length) {
      setStatus({ pending: 0, state: "idle", message: null });
      return;
    }
    setStatus({ state: "syncing", message: null });
    const r = await sendItems(items);
    await refreshPending();
    if (r === "ok" && status.state === "syncing") setStatus({ state: "idle", message: null });
  }

  function flush(): Promise<void> {
    if (running) return running;
    const run = async () => {
      try {
        if (locks) await locks.request(`edulingua-progress-${userId}`, doFlush);
        else await doFlush();
      } catch (e) {
        console.warn("[progress] đồng bộ lỗi", e);
        setStatus({ state: "error", message: "Chưa đồng bộ được tiến độ – sẽ thử lại." });
      }
    };
    running = run().finally(() => (running = null));
    return running;
  }

  return {
    enqueue,
    flush,
    status: () => status,
    subscribe(l: (s: QueueStatus) => void) {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    refreshPending,
  };
}
export type ProgressQueue = ReturnType<typeof createProgressQueue>;
