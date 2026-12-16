/**
 * HỌC LIỆU TẢI VỀ ĐỂ HỌC NGOẠI TUYẾN (v0.8.9).
 *  - Nội dung truyện (văn bản, bản dịch được phép hiển thị, mốc thời gian) → IndexedDB "edulingua-packs".
 *  - Audio truyện → Cache Storage "edulingua-packs-audio" (service worker phát lại khi mất mạng, hỗ trợ tua).
 *  - KHÔNG lưu tiến độ/điểm/bài làm/bản ghi âm; tiến độ học ngoại tuyến đi qua hàng đợi riêng (progress-queue) và tự gửi khi có mạng.
 * Học sinh tự quản lý: xem dung lượng, xóa từng truyện hoặc xóa hết.
 */
import type { ReaderSync, ReaderTranslation } from "@/components/stories/StoryReader";

export const PACK_DB = "edulingua-packs";
export const PACK_AUDIO_CACHE = "edulingua-packs-audio";
const STORE = "packs";

export type StoryPack = {
  format: 1;
  slug: string;
  title: string;
  titleVi: string;
  readingLevel: number;
  cefrRange: string;
  summaryVi: string;
  source: string | null;
  body: string;
  hasAudio: boolean;
  sync: ReaderSync;
  translations: ReaderTranslation[];
  savedAt: number;
  textBytes: number;
  audioBytes: number;
};

export class PackError extends Error {}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") return reject(new PackError("Trình duyệt này không hỗ trợ lưu học liệu ngoại tuyến."));
    const req = indexedDB.open(PACK_DB, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) req.result.createObjectStore(STORE, { keyPath: "slug" });
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(new PackError("Không mở được kho lưu trữ trên máy."));
  });
}
function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void): Promise<T | undefined> {
  return openDb().then(
    (db) =>
      new Promise<T | undefined>((resolve, reject) => {
        const t = db.transaction(STORE, mode);
        const r = fn(t.objectStore(STORE));
        t.oncomplete = () => {
          db.close();
          resolve(r ? (r.result as T) : undefined);
        };
        t.onerror = () => {
          db.close();
          reject(t.error?.name === "QuotaExceededError" ? new PackError("Máy không còn đủ dung lượng. Hãy xóa bớt truyện đã tải.") : new PackError("Không lưu được trên máy."));
        };
      }),
  );
}

export const audioUrl = (slug: string) => `/api/v1/stories/${slug}/audio`;

export async function listPacks(): Promise<StoryPack[]> {
  try {
    return ((await tx<StoryPack[]>("readonly", (s) => s.getAll())) ?? []).sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return [];
  }
}
export async function getPack(slug: string): Promise<StoryPack | null> {
  return (await tx<StoryPack>("readonly", (s) => s.get(slug)).catch(() => undefined)) ?? null;
}

/** Tải một truyện về máy (nội dung + audio nếu có). */
export async function savePack(slug: string): Promise<StoryPack> {
  const res = await fetch(`/api/v1/stories/${slug}/pack`, { credentials: "same-origin" });
  if (!res.ok) throw new PackError(res.status === 401 ? "Phiên đăng nhập đã hết – em đăng nhập lại nhé." : "Không tải được truyện.");
  const data = (await res.json()) as Omit<StoryPack, "savedAt" | "textBytes" | "audioBytes">;
  let audioBytes = 0;
  if (data.hasAudio) {
    if (typeof caches === "undefined") throw new PackError("Trình duyệt này không lưu được audio ngoại tuyến.");
    const a = await fetch(audioUrl(slug), { credentials: "same-origin" });
    if (!a.ok) throw new PackError("Không tải được audio của truyện.");
    const buf = await a.arrayBuffer();
    audioBytes = buf.byteLength;
    try {
      await (await caches.open(PACK_AUDIO_CACHE)).put(
        audioUrl(slug),
        new Response(buf, { headers: { "Content-Type": a.headers.get("Content-Type") ?? "audio/mpeg", "Content-Length": String(buf.byteLength), "Accept-Ranges": "bytes" } }),
      );
    } catch (e) {
      throw (e as Error).name === "QuotaExceededError" ? new PackError("Máy không còn đủ dung lượng cho audio. Hãy xóa bớt truyện đã tải.") : new PackError("Không lưu được audio trên máy.");
    }
  }
  const pack: StoryPack = { ...data, savedAt: Date.now(), textBytes: new Blob([JSON.stringify(data)]).size, audioBytes };
  await tx("readwrite", (s) => s.put(pack));
  return pack;
}

export async function deletePack(slug: string) {
  await tx("readwrite", (s) => s.delete(slug)).catch(() => undefined);
  if (typeof caches !== "undefined") await (await caches.open(PACK_AUDIO_CACHE)).delete(audioUrl(slug));
}
export async function deleteAllPacks() {
  await tx("readwrite", (s) => s.clear()).catch(() => undefined);
  if (typeof caches !== "undefined") await caches.delete(PACK_AUDIO_CACHE);
}

export async function storageUsage(): Promise<{ usage: number; quota: number; persisted: boolean } | null> {
  if (typeof navigator === "undefined" || !navigator.storage?.estimate) return null;
  const e = await navigator.storage.estimate();
  const persisted = navigator.storage.persisted ? await navigator.storage.persisted() : false;
  return { usage: e.usage ?? 0, quota: e.quota ?? 0, persisted };
}
/** Xin trình duyệt giữ học liệu (không tự xóa khi máy thiếu chỗ). */
export async function requestPersist(): Promise<boolean> {
  return navigator.storage?.persist ? navigator.storage.persist() : false;
}

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

/**
 * Tài khoản đăng nhập gần nhất trên máy – để tiến độ học ngoại tuyến được ghi cho đúng người.
 * Chỉ lưu mã tài khoản (không tên, không mật khẩu); xóa khi đăng xuất. Máy chủ vẫn kiểm tra lại khi đồng bộ.
 */
const USER_KEY = "edulingua:offline-user";
export function setOfflineUser(id: string) {
  try {
    localStorage.setItem(USER_KEY, id);
  } catch {
    /* bỏ qua */
  }
}
export function getOfflineUser(): string | null {
  try {
    return localStorage.getItem(USER_KEY);
  } catch {
    return null;
  }
}
export function clearOfflineUser() {
  try {
    localStorage.removeItem(USER_KEY);
  } catch {
    /* bỏ qua */
  }
}
