import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import type { DB } from "@/server/db/client";
import { DICTIONARY_SEED } from "@/server/db/seed-data/dictionary";

/** Hồi quy v0.8.5: cập nhật học liệu không ghi đè nội dung giáo viên đang/đã chỉnh sửa. */
let db: DB;
let upd: typeof import("@/server/db/update-content");
let vocab: typeof import("@/server/services/vocab-admin.service");
const ids: Record<string, string> = {};
const entry = (i: number) => ({ head: DICTIONARY_SEED[i][0], pos: DICTIONARY_SEED[i][1] });
const row = async (i: number) =>
  (await db.execute(sql`select id, example, definition_en, edited_at from dictionary_entries where lower(headword) = ${entry(i).head.toLowerCase()} and part_of_speech = ${entry(i).pos}`)).rows[0] as {
    id: string; example: string | null; definition_en: string | null; edited_at: Date | null;
  };
const crowEx = async () => ((await db.execute(sql`select exercises from stories where slug = 'the-clever-crow'`)).rows[0] as { exercises: { comprehension: { id: string; evidence?: string; explanationVi: string }[]; vocabulary: { evidence?: string }[] } }).exercises;

beforeAll(async () => {
  db = await freshDatabase();
  upd = await import("@/server/db/update-content");
  vocab = await import("@/server/services/vocab-admin.service");
  for (const r of (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[]) ids[r.email.split("@")[0]] = r.id;
}, 120_000);
afterAll(async () => (await import("@/server/db/client")).closeDb());

describe("Giáo viên chỉnh sửa học liệu", () => {
  it("giáo viên cố ý xóa trắng ví dụ của mục từ → cập nhật học liệu KHÔNG điền lại", async () => {
    const r = await row(2);
    expect(r.example).toBeTruthy();
    await vocab.updateVocabEntry(db, { id: ids["gv.lananh"], role: "TEACHER" }, r.id, { example: null });
    expect((await row(2)).edited_at).not.toBeNull();
    const rep = await upd.updateContent(db);
    expect((await row(2)).example).toBeNull();
    expect(rep.changes.find((c) => c.key === `${entry(2).head} (${entry(2).pos})`)).toBeUndefined();
  });

  it("giáo viên lưu mục từ ĐÚNG LÚC đang cập nhật → giữ bản của giáo viên, báo 'đang được chỉnh sửa'", async () => {
    await db.execute(sql`update dictionary_entries set definition_en = null where id = ${(await row(3)).id}`);
    const key = `${entry(3).head} (${entry(3).pos})`;
    const rep = await upd.updateContent(db, {
      _afterRead: async (kind, k) => {
        // kết nối RIÊNG (ngoài giao dịch cập nhật) – mô phỏng giáo viên bấm Lưu
        if (kind === "dictionary" && k === key) await db.execute(sql`update dictionary_entries set definition_en = 'Định nghĩa giáo viên vừa nhập' where id = ${(await row(3)).id}`);
      },
    });
    expect((await row(3)).definition_en).toBe("Định nghĩa giáo viên vừa nhập");
    expect(rep.changes).toContainEqual(expect.objectContaining({ action: "bỏ qua (đang được chỉnh sửa)", key }));
  });

  it("bài tập truyện bị sửa ĐÚNG LÚC đang bổ sung dẫn chứng → không ghi đè bài tập vừa sửa", async () => {
    const ex = await crowEx();
    const noEvidence = <T extends { evidence?: string }>(x: T) => Object.fromEntries(Object.entries(x).filter(([k]) => k !== "evidence")) as Omit<T, "evidence">;
    const stripped = { ...ex, comprehension: ex.comprehension.map(noEvidence), vocabulary: ex.vocabulary.map(noEvidence) };
    await db.execute(sql`update stories set exercises = ${JSON.stringify(stripped)}::jsonb where slug = 'the-clever-crow'`);
    const teacherVersion = { ...stripped, comprehension: stripped.comprehension.map((x, i) => (i === 0 ? { ...x, explanationVi: "Giải thích giáo viên vừa sửa." } : x)) };
    const rep = await upd.updateContent(db, {
      _afterRead: async (kind, k) => {
        if (kind === "story" && k === "the-clever-crow") await db.execute(sql`update stories set exercises = ${JSON.stringify(teacherVersion)}::jsonb where slug = 'the-clever-crow'`);
      },
    });
    const after = await crowEx();
    expect(after.comprehension[0].explanationVi).toBe("Giải thích giáo viên vừa sửa.");
    expect(after.comprehension.every((x) => !x.evidence)).toBe(true);
    expect(rep.changes).toContainEqual(expect.objectContaining({ action: "bỏ qua (đang được chỉnh sửa)", key: "the-clever-crow" }));
    // Lần chạy sau (không ai sửa nữa) → bổ sung dẫn chứng, vẫn giữ phần giáo viên sửa
    await upd.updateContent(db);
    const later = await crowEx();
    expect(later.comprehension[0].explanationVi).toBe("Giải thích giáo viên vừa sửa.");
    expect(later.comprehension.every((x) => x.evidence)).toBe(true);
  });

  it("mục đã duyệt không bị điền thêm (chưa ai duyệt nội dung điền)", async () => {
    const r = await row(4);
    await db.execute(sql`update dictionary_entries set definition_en = null, reviewed = true where id = ${r.id}`);
    await upd.updateContent(db);
    expect((await row(4)).definition_en).toBeNull();
  });
});
