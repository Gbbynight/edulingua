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

export type ProgressKind = "open" | "view" | "listen" | "seconds";
export type ProgressItem = { key: string; userId: string; slug: string; kind: ProgressKind; sentence?: number; seconds?: number; createdAt: number };
export type QueueState = "idle" | "syncing" | "offline" | "session" | "error";
export type QueueStatus = { pending: number; state: QueueState; message: string | null };

export interface QueueBackend {
  put(item: ProgressItem): Promise<void>;
  list(userId: string): Promise<ProgressItem[]>;
  remove(keys: string[]): Promise<void>;
}

/** Bỏ mục quá 72 giờ (máy chủ cũng không nhận) để hàng đợi không phình to. */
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

export type Sender = (slug: string, body: Record<string, unknown>) => Promise<unknown>;
const defaultSender: Sender = (slug, body) => apiFetch(`/api/v1/stories/${encodeURIComponent(slug)}/progress`, { method: "POST", json: body });

type LockManager = { request: (name: string, cb: () => Promise<void>) => Promise<void> };

export function itemKey(i: Omit<ProgressItem, "key">): string {
  if (i.kind === "open") return `${i.userId}|${i.slug}|open`;
  if (i.kind === "seconds") return `${i.userId}|${i.slug}|sec|${i.createdAt}|${Math.random().toString(36).slice(2, 8)}`;
  return `${i.userId}|${i.slug}|${i.kind}|${i.sentence}`;
}

export function createProgressQueue(opts: { userId: string; backend?: QueueBackend; send?: Sender; now?: () => number; locks?: LockManager | null }) {
  const { userId } = opts;
  const backend = opts.backend ?? (typeof indexedDB !== "undefined" ? idbBackend() : memoryBackend());
  const send = opts.send ?? defaultSender;
  const now = opts.now ?? (() => Date.now());
  const locks: LockManager | null =
    opts.locks !== undefined ? opts.locks : typeof navigator !== "undefined" && "locks" in navigator ? (navigator.locks as unknown as LockManager) : null;
  let status: QueueStatus = { pending: 0, state: "idle", message: null };
  const listeners = new Set<(s: QueueStatus) => void>();
  const setStatus = (s: Partial<QueueStatus>) => {
    status = { ...status, ...s };
    listeners.forEach((l) => l(status));
  };
  let running: Promise<void> | null = null;

  async function enqueue(i: { slug: string; kind: ProgressKind; sentence?: number; seconds?: number }) {
    const base = { userId, createdAt: now(), ...i };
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
    const bySlug = new Map<string, ProgressItem[]>();
    for (const i of items) bySlug.set(i.slug, [...(bySlug.get(i.slug) ?? []), i]);
    for (const [slug, list] of bySlug) {
      const batches: { body: Record<string, unknown>; keys: string[] }[] = [];
      const open = list.filter((i) => i.kind === "open");
      if (open.length) batches.push({ body: { event: "open" }, keys: open.map((i) => i.key) });
      for (const via of ["view", "listen"] as const) {
        const part = list.filter((i) => i.kind === via);
        for (let k = 0; k < part.length; k += 500) {
          const chunk = part.slice(k, k + 500);
          batches.push({ body: { sentences: chunk.map((i) => i.sentence), via }, keys: chunk.map((i) => i.key) });
        }
      }
      for (const i of list.filter((x) => x.kind === "seconds").sort((a, b) => a.createdAt - b.createdAt)) {
        batches.push({ body: { seconds: i.seconds, ageMs: Math.max(0, now() - i.createdAt) }, keys: [i.key] });
      }
      for (const b of batches) {
        try {
          await send(slug, { ...b.body, userId });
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
    }
    return "ok";
  }

  async function doFlush() {
    const all = (await backend.list(userId)).sort((a, b) => a.createdAt - b.createdAt);
    const expired = all.filter((i) => now() - i.createdAt > MAX_AGE_MS);
    if (expired.length) await backend.remove(expired.map((i) => i.key));
    const items = all.filter((i) => now() - i.createdAt <= MAX_AGE_MS);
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
