/**
 * HỌC LIỆU TẢI VỀ ĐỂ HỌC NGOẠI TUYẾN (v0.8.9).
 *  - Nội dung truyện (văn bản, bản dịch được phép hiển thị, mốc thời gian) → IndexedDB "edulingua-packs".
 *  - Audio truyện → Cache Storage "edulingua-packs-audio" (service worker phát lại khi mất mạng, hỗ trợ tua).
 *  - KHÔNG lưu tiến độ/điểm/bài làm/bản ghi âm; tiến độ học ngoại tuyến đi qua hàng đợi riêng (progress-queue) và tự gửi khi có mạng.
 * Học sinh tự quản lý: xem dung lượng, xóa từng truyện hoặc xóa hết.
 */
import type { ReaderSync, ReaderTranslation } from "@/components/stories/StoryReader";
import { SENTENCE_SPLIT_VERSION } from "./story-text";
import { buildSentenceRemap } from "./sentence-remap";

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
  /** Mã phiên bản audio – nằm trong đường dẫn audio, nên audio mới KHÔNG BAO GIỜ bị thay bằng bản cũ trong bộ đệm. */
  audioVersion: string | null;
  /** Mã phiên bản toàn bộ nội dung gói (lời, audio, mốc, bản dịch) – khác máy chủ → "có bản mới". Gói cũ (trước khi có mã) = undefined. */
  contentVersion?: string;
  sync: ReaderSync;
  translations: ReaderTranslation[];
  /** Quy tắc tách câu lúc tải (v0.8.11). Gói cũ (không có) = v1 → tự chuyển chỉ số câu khi đọc (upgradePack). */
  splitVersion?: number;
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
        const quota = (e: unknown) => (e as { name?: string } | null)?.name === "QuotaExceededError";
        const fail = (e: unknown) => {
          db.close();
          reject(quota(e) ? new PackError("Máy không còn đủ dung lượng. Hãy xóa bớt truyện đã tải.") : new PackError("Không lưu được trên máy."));
        };
        let t: IDBTransaction;
        let r: IDBRequest<T> | void;
        try {
          t = db.transaction(STORE, mode);
          r = fn(t.objectStore(STORE));
        } catch (e) {
          return fail(e);
        }
        t.oncomplete = () => {
          db.close();
          resolve(r ? (r.result as T) : undefined);
        };
        t.onerror = () => fail(t.error);
        t.onabort = () => fail(t.error);
      }),
  );
}

/** Đường dẫn audio CÓ mã phiên bản (?v=…): bộ đệm theo đúng phiên bản, không lẫn bản cũ/mới. */
export const audioUrl = (slug: string, version?: string | null) => `/api/v1/stories/${slug}/audio${version ? `?v=${version}` : ""}`;

/** Gói đã tải có còn khớp bản trên máy chủ? (gói tải trước khi có mã phiên bản → coi là cần cập nhật) */
export const isOutdated = (pack: Pick<StoryPack, "contentVersion"> | null | undefined, current: string | null | undefined) =>
  Boolean(pack && current && pack.contentVersion !== current);

/** Xóa MỌI bản audio của truyện trong bộ đệm, trừ phiên bản cần giữ. */
async function removeAudio(slug: string, keepVersion?: string | null) {
  if (typeof caches === "undefined") return;
  const cache = await caches.open(PACK_AUDIO_CACHE);
  const base = `/api/v1/stories/${slug}/audio`;
  for (const req of await cache.keys()) {
    const u = new URL(req.url);
    if (u.pathname === base && (!keepVersion || u.searchParams.get("v") !== keepVersion)) await cache.delete(req);
  }
}

/**
 * Gói tải trước v0.8.11 lưu bản dịch & mốc câu theo quy tắc tách câu cũ. Khi đọc, chuyển sang chỉ số câu hiện tại
 * (gộp lời dẫn thoại vào lời thoại) để chữ, bản dịch và chữ chạy vẫn khớp nhau cho tới khi học sinh cập nhật gói.
 * Mốc từng từ đánh số theo cả truyện – không đổi.
 */
export function upgradePack(p: StoryPack): StoryPack {
  if ((p.splitVersion ?? 1) >= SENTENCE_SPLIT_VERSION) return p;
  let m: ReturnType<typeof buildSentenceRemap>;
  try {
    m = buildSentenceRemap(p.body);
  } catch {
    return { ...p, translations: [], splitVersion: SENTENCE_SPLIT_VERSION };
  }
  if (!m.changed) return { ...p, splitVersion: SENTENCE_SPLIT_VERSION };
  const byOld = new Map(p.translations.map((t) => [t.index, t]));
  const translations: ReaderTranslation[] = m.groups.flatMap((g, j) => {
    const parts = g.map((i) => byOld.get(i));
    if (parts.some((x) => !x)) return [];
    return [{ index: j, textVi: parts.map((x) => x!.textVi.trim()).join(" "), status: parts.every((x) => x!.status === "APPROVED") ? "APPROVED" : "DRAFT" }];
  });
  const t = p.sync.timings;
  const sync: ReaderSync = t
    ? {
        ...p.sync,
        timings: {
          ...t,
          sentences: m.groups.map((g) => {
            const a = t.sentences[g[0]];
            const b = t.sentences[g[g.length - 1]];
            return a && b ? { startMs: a.startMs, endMs: b.endMs } : null;
          }),
        },
      }
    : p.sync;
  return { ...p, translations, sync, splitVersion: SENTENCE_SPLIT_VERSION };
}

export async function listPacks(): Promise<StoryPack[]> {
  try {
    return ((await tx<StoryPack[]>("readonly", (s) => s.getAll())) ?? []).map(upgradePack).sort((a, b) => b.savedAt - a.savedAt);
  } catch {
    return [];
  }
}
export async function getPack(slug: string): Promise<StoryPack | null> {
  const p = (await tx<StoryPack>("readonly", (s) => s.get(slug)).catch(() => undefined)) ?? null;
  return p ? upgradePack(p) : null;
}

/** Lỗi tạm thời: giáo viên vừa thay audio giữa lúc đang tải – tải lại thông tin truyện rồi thử lần nữa. */
class AudioChanged extends Error {}

const offlineMsg = "Mất kết nối khi đang tải. Bản đã tải trước đó (nếu có) vẫn dùng được – em thử lại khi có mạng nhé.";

/**
 * Tải một truyện về máy (nội dung + audio nếu có) – AN TOÀN (v0.8.11):
 *  - Bản cũ trên máy chỉ bị thay khi bản mới đã tải ĐỦ (audio đã nằm trong bộ đệm + nội dung ghi xong).
 *    Mất mạng, hết dung lượng hay lỗi giữa chừng → bản cũ còn nguyên, audio dở dang bị dọn.
 *  - Giáo viên thay audio đúng lúc đang tải (máy chủ trả 409) → tải lại thông tin truyện, lấy audio mới cùng mốc mới.
 */
export async function savePack(slug: string): Promise<StoryPack> {
  for (let attempt = 0; ; attempt++) {
    try {
      return await savePackOnce(slug);
    } catch (e) {
      if (e instanceof AudioChanged && attempt < 2) continue;
      if (e instanceof AudioChanged) throw new PackError("Giọng đọc của truyện đang được cập nhật – em thử tải lại sau ít phút nhé.");
      throw e;
    }
  }
}

async function savePackOnce(slug: string): Promise<StoryPack> {
  let res: Response;
  try {
    res = await fetch(`/api/v1/stories/${slug}/pack`, { credentials: "same-origin", cache: "no-store" });
  } catch {
    throw new PackError(offlineMsg);
  }
  if (!res.ok) throw new PackError(res.status === 401 ? "Phiên đăng nhập đã hết – em đăng nhập lại nhé." : "Không tải được truyện.");
  const data = (await res.json().catch(() => {
    throw new PackError(offlineMsg);
  })) as Omit<StoryPack, "savedAt" | "textBytes" | "audioBytes">;
  const previous = await getPack(slug);
  let audioBytes = 0;
  let cachedNewAudio = false;
  try {
    if (data.hasAudio) {
      if (typeof caches === "undefined") throw new PackError("Trình duyệt này không lưu được audio ngoại tuyến.");
      const url = audioUrl(slug, data.audioVersion);
      const cache = await caches.open(PACK_AUDIO_CACHE);
      const have = await cache.match(url);
      if (have) {
        // Đúng phiên bản này đã có trên máy (chỉ lời/bản dịch đổi) – không tải lại audio
        audioBytes = Number(have.headers.get("Content-Length")) || (previous?.audioVersion === data.audioVersion ? previous.audioBytes : 0);
      } else {
        let a: Response;
        let buf: ArrayBuffer;
        try {
          // Tải thẳng từ máy chủ (không lấy bản trong bộ đệm HTTP của trình duyệt)
          a = await fetch(url, { credentials: "same-origin", cache: "no-store" });
          if (a.status === 409) throw new AudioChanged();
          if (!a.ok) throw new PackError("Không tải được audio của truyện.");
          buf = await a.arrayBuffer();
        } catch (e) {
          throw e instanceof PackError || e instanceof AudioChanged ? e : new PackError(offlineMsg);
        }
        audioBytes = buf.byteLength;
        try {
          await cache.put(
            url,
            new Response(buf, { headers: { "Content-Type": a.headers.get("Content-Type") ?? "audio/mpeg", "Content-Length": String(buf.byteLength), "Accept-Ranges": "bytes" } }),
          );
          cachedNewAudio = true;
        } catch (e) {
          throw (e as Error).name === "QuotaExceededError" ? new PackError("Máy không còn đủ dung lượng cho audio. Hãy xóa bớt truyện đã tải.") : new PackError("Không lưu được audio trên máy.");
        }
      }
    }
    const pack: StoryPack = { ...data, splitVersion: SENTENCE_SPLIT_VERSION, savedAt: Date.now(), textBytes: new Blob([JSON.stringify(data)]).size, audioBytes };
    await tx("readwrite", (s) => s.put(pack));
    // Bản mới đã lưu xong → mới bỏ audio các phiên bản cũ của truyện này (giải phóng dung lượng, tránh phát nhầm)
    await removeAudio(slug, data.hasAudio ? data.audioVersion : null).catch(() => undefined);
    return pack;
  } catch (e) {
    // Thất bại giữa chừng: dọn audio MỚI vừa lưu (nếu bản cũ không dùng nó); bản cũ giữ nguyên
    if (cachedNewAudio && previous?.audioVersion !== data.audioVersion) {
      await caches
        .open(PACK_AUDIO_CACHE)
        .then((c) => c.delete(audioUrl(slug, data.audioVersion)))
        .catch(() => undefined);
    }
    throw e;
  }
}

export async function deletePack(slug: string) {
  await tx("readwrite", (s) => s.delete(slug)).catch(() => undefined);
  await removeAudio(slug);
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
