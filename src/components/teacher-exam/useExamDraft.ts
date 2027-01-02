"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { apiFetch, ClientApiError } from "@/lib/client-api";
import { teacherExamDraftKey } from "@/lib/local-drafts";
import { sameJson } from "@/lib/teacher-exam/edit";
import { examContentSchema, type ExamContent, type ExamMeta } from "@/lib/teacher-exam/model";
import { errorText } from "@/lib/teacher-exam/upload-client";
import type { ExamView } from "@/server/services/teacher-exam.service";

export type Draft = { meta: ExamMeta; content: ExamContent };
export type SaveState = { kind: "saved" | "dirty" | "saving" | "offline" | "conflict" | "error"; text?: string };
type Backup = Draft & { version: number };

/**
 * Bản thảo đang soạn: tự lưu, hoàn tác, khôi phục khi mất mạng.
 * - Mỗi thay đổi ghi ngay một bản dự phòng trên máy; lưu lên máy chủ sau 1,5 giây.
 * - Lưu kèm `version`; máy chủ từ chối bản cũ hơn (409) → hỏi giáo viên, không bao giờ tự ghi đè.
 */
export function useExamDraft(initial: ExamView, userId: string) {
  const [draft, setDraft] = useState<Draft>({ meta: initial.meta, content: initial.content });
  const [state, setState] = useState<SaveState>({ kind: "saved" });
  const [restored, setRestored] = useState(false);
  const [history, setHistory] = useState({ undo: 0, redo: 0 });
  const live = useRef(draft);
  const saved = useRef(draft);
  const version = useRef(initial.version);
  const undo = useRef<Draft[]>([]);
  const redo = useRef<Draft[]>([]);
  const lastPush = useRef({ at: 0, tag: "" });
  const running = useRef<Promise<boolean> | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frozen = useRef(false); // đang xung đột: ngừng tự lưu
  const key = teacherExamDraftKey(userId, initial.id);

  const backup = useCallback(() => {
    try {
      if (live.current === saved.current) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify({ ...live.current, version: version.current } satisfies Backup));
    } catch {
      /* bộ nhớ trình duyệt đầy hoặc bị chặn: vẫn lưu lên máy chủ như thường */
    }
  }, [key]);

  const push = useCallback(async (): Promise<boolean> => {
    for (;;) {
      const sending = live.current;
      if (sending === saved.current) {
        setState({ kind: "saved" });
        return true;
      }
      if (frozen.current) return false;
      setState({ kind: "saving" });
      try {
        const r = await apiFetch<{ version: number }>(`/api/v1/teacher/exams/${initial.id}`, { method: "PUT", json: { version: version.current, ...sending } });
        version.current = r.version;
        saved.current = sending;
        backup();
      } catch (e) {
        if (e instanceof ClientApiError && e.code === "VERSION_CONFLICT") {
          // Lần lưu trước có thể đã tới nơi nhưng mất phản hồi: so nội dung trước khi kết luận là xung đột
          const now = await apiFetch<ExamView>(`/api/v1/teacher/exams/${initial.id}`).catch(() => null);
          if (now && sameJson({ meta: now.meta, content: now.content }, { meta: { ...sending.meta, title: sending.meta.title.trim() }, content: examContentSchema.parse(sending.content) })) {
            version.current = now.version;
            saved.current = sending;
            backup();
            continue;
          }
          if (now) {
            frozen.current = true;
            setState({ kind: "conflict" });
            return false;
          }
          setState({ kind: "offline" });
          return false;
        }
        const offline = e instanceof ClientApiError && (e.status === 0 || e.status >= 500);
        const text = e instanceof ClientApiError && e.status === 401 ? "Phiên đăng nhập đã hết. Hãy mở trang đăng nhập ở cửa sổ khác, đăng nhập lại rồi bấm “Lưu lại”." : errorText(e);
        setState(offline ? { kind: "offline", ...(e.status >= 500 ? { text: "Máy chủ đang bận. Phần vừa sửa đang giữ trên máy này, sẽ tự lưu lại." } : {}) } : { kind: "error", text });
        return false;
      }
    }
  }, [backup, initial.id]);

  /** Lưu ngay. Trả về true khi mọi thay đổi đã lên máy chủ. */
  const save = useCallback(async (): Promise<boolean> => {
    if (timer.current) clearTimeout(timer.current);
    if (running.current) await running.current;
    running.current = push().finally(() => (running.current = null));
    return running.current;
  }, [push]);

  const changed = useCallback(
    (next: Draft) => {
      live.current = next;
      setDraft(next);
      backup();
      setHistory({ undo: undo.current.length, redo: redo.current.length });
      if (frozen.current) return;
      setState((s) => (s.kind === "offline" ? s : { kind: "dirty" }));
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => void save(), 1500);
    },
    [backup, save],
  );

  /** `tag`: các lần gõ liên tiếp trong cùng một ô gộp thành một bước hoàn tác. */
  const edit = useCallback(
    (f: (d: Draft) => Draft, tag = "") => {
      const next = f(live.current);
      if (next === live.current) return;
      const now = Date.now();
      if (!tag || tag !== lastPush.current.tag || now - lastPush.current.at > 1500) undo.current = [...undo.current, live.current].slice(-60);
      lastPush.current = { at: now, tag };
      redo.current = [];
      changed(next);
    },
    [changed],
  );
  const step = useCallback(
    (from: React.RefObject<Draft[]>, to: React.RefObject<Draft[]>) => {
      const prev = from.current.pop();
      if (!prev) return;
      to.current.push(live.current);
      lastPush.current = { at: 0, tag: "" };
      changed(prev);
    },
    [changed],
  );

  /** Thay toàn bộ bằng bản từ máy chủ (sau khi đọc lại file). */
  const replace = useCallback(
    (e: ExamView) => {
      undo.current = [...undo.current, live.current].slice(-60);
      redo.current = [];
      version.current = e.version;
      frozen.current = false;
      live.current = saved.current = { meta: e.meta, content: e.content };
      setDraft(live.current);
      setHistory({ undo: undo.current.length, redo: 0 });
      setState({ kind: "saved" });
      backup();
    },
    [backup],
  );
  /** Bỏ bản dự phòng trên máy (đã chép thành đề mới, hoặc giáo viên chọn bản trên máy chủ). */
  const drop = useCallback(() => {
    saved.current = live.current;
    backup();
  }, [backup]);

  // Khôi phục phần soạn dở lần trước
  const restore = () => {
    let b: Backup | null = null;
    try {
      const raw = JSON.parse(localStorage.getItem(key) ?? "null") as Backup | null;
      if (raw) b = { version: Number(raw.version), meta: { ...initial.meta, ...raw.meta }, content: examContentSchema.parse(raw.content) };
    } catch {
      /* bản dự phòng hỏng → dùng bản trên máy chủ */
    }
    if (!b) return;
    if (sameJson({ meta: b.meta, content: b.content }, { meta: initial.meta, content: initial.content })) {
      localStorage.removeItem(key);
      return;
    }
    const mine = { meta: b.meta, content: b.content };
    undo.current = [saved.current];
    live.current = mine;
    setDraft(mine);
    setHistory({ undo: 1, redo: 0 });
    if (b.version === initial.version) {
      setRestored(true);
      setState({ kind: "dirty" });
      void save();
    } else {
      frozen.current = true;
      setState({ kind: "conflict" });
    }
  };
  useEffect(() => {
    const t = setTimeout(restore, 0);
    return () => clearTimeout(t);
    // Chỉ chạy một lần khi mở trang
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Có mạng lại thì tự lưu; cũng tự thử lại đều đặn
  useEffect(() => {
    if (state.kind !== "offline") return;
    const again = () => void save();
    const t = setInterval(again, 10_000);
    addEventListener("online", again);
    return () => {
      clearInterval(t);
      removeEventListener("online", again);
    };
  }, [state.kind, save]);
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (live.current !== saved.current) e.preventDefault();
    };
    addEventListener("beforeunload", warn);
    return () => {
      removeEventListener("beforeunload", warn);
      if (live.current !== saved.current && !frozen.current) void save(); // chuyển trang trong website
    };
  }, [save]);

  return {
    draft,
    state,
    restored,
    dismissRestored: () => setRestored(false),
    edit,
    undo: () => step(undo, redo),
    redo: () => step(redo, undo),
    canUndo: history.undo > 0,
    canRedo: history.redo > 0,
    save,
    replace,
    drop,
    version,
  };
}
export type ExamDraft = ReturnType<typeof useExamDraft>;
