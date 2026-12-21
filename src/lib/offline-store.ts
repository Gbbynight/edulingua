/**
 * Lưu tạm trên máy học sinh bằng IndexedDB (BRD 6.1): bài làm không mất khi
 * mất mạng, tải lại trang hoặc tắt trình duyệt. Không khả dụng → bỏ qua êm.
 */
const DB_NAME = "edulingua-offline";
const STORE = "drafts";

function open(): Promise<IDBDatabase | null> {
  return new Promise((resolve) => {
    if (typeof indexedDB === "undefined") return resolve(null);
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

export async function draftGet<T>(key: string): Promise<T | null> {
  const db = await open();
  if (!db) return null;
  return new Promise((resolve) => {
    const req = db.transaction(STORE, "readonly").objectStore(STORE).get(key);
    req.onsuccess = () => resolve((req.result as T) ?? null);
    req.onerror = () => resolve(null);
  });
}

export async function draftSet<T>(key: string, value: T): Promise<boolean> {
  const db = await open();
  if (!db) return false;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).put(value, key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

export async function draftDelete(key: string): Promise<void> {
  const db = await open();
  if (!db) return;
  db.transaction(STORE, "readwrite").objectStore(STORE).delete(key);
}

/** Xóa mọi bản nháp có khóa bắt đầu bằng `prefix` (vd. bản ghi bài nói chưa nộp khi đăng xuất). Trả về số mục đã xóa. */
export async function draftDeletePrefix(prefix: string): Promise<number> {
  const db = await open();
  if (!db) return 0;
  return new Promise((resolve) => {
    const tx = db.transaction(STORE, "readwrite");
    const store = tx.objectStore(STORE);
    let n = 0;
    const req = store.openCursor();
    req.onsuccess = () => {
      const c = req.result;
      if (!c) return;
      if (String(c.key).startsWith(prefix)) {
        c.delete();
        n++;
      }
      c.continue();
    };
    tx.oncomplete = () => resolve(n);
    tx.onerror = () => resolve(n);
  });
}
