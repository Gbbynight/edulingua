import { describe, expect, it } from "vitest";
import { IDBFactory } from "fake-indexeddb";
import { createProgressQueue, idbBackend, type Sender } from "@/lib/progress-queue";
import { ClientApiError } from "@/lib/client-api";

const A = "11111111-1111-4111-8111-111111111111";
const B = "22222222-2222-4222-8222-222222222222";

/** Máy chủ giả: ghi lại các yêu cầu; có thể "mất mạng". */
function server() {
  const calls: { slug: string; body: Record<string, unknown> }[] = [];
  const s = { online: true, status: 200 as number, calls, session: null as string | null };
  const send: Sender = async (slug, body) => {
    if (!s.online) throw new ClientApiError(0, "NETWORK", "offline");
    if (s.status !== 200) throw new ClientApiError(s.status, "X", "từ chối");
    // Giống máy chủ thật: userId khác tài khoản đang đăng nhập → 409
    if (s.session && body.userId !== s.session) throw new ClientApiError(409, "SESSION_CHANGED", "đổi phiên");
    calls.push({ slug, body });
    return {};
  };
  return { s, send };
}
/** Khóa giả (giống Web Locks): các tác vụ cùng tên chạy lần lượt. */
function fakeLocks() {
  const chains = new Map<string, Promise<void>>();
  return {
    request(name: string, cb: () => Promise<void>) {
      const p = (chains.get(name) ?? Promise.resolve()).then(cb);
      chains.set(name, p.catch(() => {}));
      return p;
    },
  };
}

describe("Hàng đợi tiến độ lưu tạm (IndexedDB)", () => {
  it("mất mạng giữa bài: lưu tạm trên máy; có mạng lại: gửi đủ, xóa hàng đợi", async () => {
    const backend = idbBackend(new IDBFactory());
    const { s, send } = server();
    let t = 1_000_000;
    const q = createProgressQueue({ userId: A, backend, send, now: () => t, locks: null });
    s.online = false;
    await q.enqueue({ slug: "crow", kind: "open" });
    await q.enqueue({ slug: "crow", kind: "view", sentence: 0 });
    await q.enqueue({ slug: "crow", kind: "view", sentence: 1 });
    await q.enqueue({ slug: "crow", kind: "view", sentence: 1 }); // trùng → không nhân bản
    t += 30_000;
    await q.enqueue({ slug: "crow", kind: "seconds", seconds: 30 });
    t += 30_000;
    await q.enqueue({ slug: "crow", kind: "seconds", seconds: 30 });
    await q.flush();
    expect(q.status().state).toBe("offline");
    expect(q.status().pending).toBe(5);
    expect(s.calls).toEqual([]);
    // Tải lại trang (hàng đợi mới, cùng IndexedDB) rồi có mạng
    t += 60_000;
    s.online = true;
    const q2 = createProgressQueue({ userId: A, backend, send, now: () => t, locks: null });
    await q2.flush();
    expect(s.calls.map((c) => c.body)).toEqual([
      { event: "open", userId: A },
      { sentences: [0, 1], via: "view", userId: A },
      { seconds: 30, ageMs: 90_000, userId: A },
      { seconds: 30, ageMs: 60_000, userId: A },
    ]);
    expect(q2.status()).toMatchObject({ pending: 0, state: "idle" });
    await q2.flush();
    expect(s.calls).toHaveLength(4); // không gửi lại
  });

  it("đăng xuất & chuyển tài khoản: mục của A không bao giờ gửi dưới tài khoản B", async () => {
    const backend = idbBackend(new IDBFactory());
    const { s, send } = server();
    s.session = A;
    s.online = false;
    const qa = createProgressQueue({ userId: A, backend, send, locks: null });
    await qa.enqueue({ slug: "crow", kind: "view", sentence: 3 });
    await qa.flush();
    // A đăng xuất, B đăng nhập trên cùng máy; tab cũ của A vẫn mở
    s.session = B;
    s.online = true;
    const qb = createProgressQueue({ userId: B, backend, send, locks: null });
    await qb.enqueue({ slug: "crow", kind: "view", sentence: 7 });
    await qb.flush();
    await qa.flush(); // tab A thử gửi → máy chủ từ chối vì phiên là B
    expect(s.calls.map((c) => c.body)).toEqual([{ sentences: [7], via: "view", userId: B }]);
    expect(qa.status().state).toBe("session");
    expect(qa.status().pending).toBe(1); // vẫn giữ cho A
    expect(qb.status().pending).toBe(0);
    // A đăng nhập lại → mục của A được gửi đúng tài khoản
    s.session = A;
    await qa.flush();
    expect(s.calls.at(-1)!.body).toEqual({ sentences: [3], via: "view", userId: A });
    expect(qa.status().pending).toBe(0);
  });

  it("nhiều tab cùng đồng bộ: mỗi mục chỉ gửi một lần", async () => {
    const backend = idbBackend(new IDBFactory());
    const { s, send } = server();
    const locks = fakeLocks();
    s.online = false;
    const tab1 = createProgressQueue({ userId: A, backend, send, locks });
    const tab2 = createProgressQueue({ userId: A, backend, send, locks });
    for (let i = 0; i < 5; i++) await (i % 2 ? tab1 : tab2).enqueue({ slug: "crow", kind: "listen", sentence: i });
    s.online = true;
    await Promise.all([tab1.flush(), tab2.flush(), tab1.flush()]);
    const sent = s.calls.flatMap((c) => c.body.sentences as number[]);
    expect(sent.sort()).toEqual([0, 1, 2, 3, 4]);
  });

  it("máy chủ từ chối vĩnh viễn (404): bỏ mục đó, báo lỗi rõ – không nuốt lỗi", async () => {
    const backend = idbBackend(new IDBFactory());
    const { s, send } = server();
    const q = createProgressQueue({ userId: A, backend, send, locks: null });
    s.status = 404;
    await q.enqueue({ slug: "removed-story", kind: "view", sentence: 0 });
    await q.flush();
    expect(q.status().state).toBe("error");
    expect(q.status().message).toMatch(/không được ghi nhận/);
    expect(q.status().pending).toBe(0);
  });

  it("máy chủ lỗi 5xx: giữ lại để gửi sau", async () => {
    const backend = idbBackend(new IDBFactory());
    const { s, send } = server();
    const q = createProgressQueue({ userId: A, backend, send, locks: null });
    s.status = 503;
    await q.enqueue({ slug: "crow", kind: "view", sentence: 2 });
    await q.flush();
    expect(q.status().state).toBe("error");
    expect(q.status().pending).toBe(1);
  });

  it("chỉ lưu slug, số câu, số giây, thời điểm – không lưu âm thanh hay nội dung", async () => {
    const backend = idbBackend(new IDBFactory());
    const { s, send } = server();
    s.online = false;
    const q = createProgressQueue({ userId: A, backend, send, locks: null });
    await q.enqueue({ slug: "crow", kind: "seconds", seconds: 30 });
    const [item] = await backend.list(A);
    expect(Object.keys(item).sort()).toEqual(["createdAt", "key", "kind", "seconds", "slug", "userId"]);
  });
});
