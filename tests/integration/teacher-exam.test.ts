import { readFileSync } from "node:fs";
import { createHash, randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { freshDatabase } from "../helpers/db";
import { makeDocx, type WBlock } from "../../scripts/lib/docx-writer";
import type { DB } from "@/server/db/client";
import { allQuestions, blankGroup, blankQuestion, DEFAULT_META } from "@/lib/teacher-exam/model";
import { PART_BYTES } from "@/lib/teacher-exam/uploads";

let db: DB;
let svc: typeof import("@/server/services/teacher-exam.service");
let store: typeof import("@/server/storage");
const ids: Record<string, string> = {};
const T = () => ids["gv.lananh"];
const T2 = () => ids["gv.quanghuy"];

beforeAll(async () => {
  db = await freshDatabase();
  svc = await import("@/server/services/teacher-exam.service");
  store = await import("@/server/storage");
  for (const row of (await db.execute(sql`select id, email from users`)).rows as { id: string; email: string }[]) ids[row.email.split("@")[0]] = row.id;
});
afterAll(async () => {
  const { closeDb } = await import("@/server/db/client");
  await closeDb();
});

const EXAM: WBlock[] = ["ĐỀ KIỂM TRA LỚP 8", ...[1, 2, 3].flatMap((n) => [`${n}. Question ${n} is ______ today.`, `A. a${n}\tB. b${n}\tC. c${n}\tD. d${n}`])];
const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const MP3 = Buffer.concat([Buffer.from("ID3\x04\x00\x00\x00\x00\x00\x00", "latin1"), Buffer.alloc(PART_BYTES + 5000, 1)]);

async function upload(owner: string, examId: string, name: string, data: Buffer, role?: "EXAM" | "ANSWER") {
  const uploadId = randomUUID();
  const total = Math.ceil(data.length / PART_BYTES);
  for (let index = total - 1; index >= 0; index--) await svc.putFilePart(db, owner, examId, { uploadId, index, total, data: data.subarray(index * PART_BYTES, (index + 1) * PART_BYTES) });
  return svc.finishFile(db, owner, examId, { uploadId, total, name, role, sha256: createHash("sha256").update(data).digest("hex") });
}
const create = (owner = T(), title = "Đề thử") => svc.createExam(db, owner, { clientKey: randomUUID(), method: "WORD", meta: { title } });
const status = (p: Promise<unknown>) => p.then(() => 200, (e: { status?: number; code?: string }) => `${e.status} ${e.code}`);

describe("Tạo và lưu bản thảo", () => {
  it("bấm Đăng nhiều lần cùng lúc chỉ tạo một đề", async () => {
    const clientKey = randomUUID();
    const r = await Promise.all(Array.from({ length: 5 }, () => svc.createExam(db, T(), { clientKey, method: "MANUAL", meta: { title: "Một đề" } })));
    expect(new Set(r.map((x) => x.id)).size).toBe(1);
    expect(r.filter((x) => x.created)).toHaveLength(1);
    expect((await svc.listExams(db, T())).filter((e) => e.title === "Một đề")).toHaveLength(1);
    // Giáo viên khác gửi trùng mã vẫn có đề riêng
    expect((await svc.createExam(db, T2(), { clientKey, method: "MANUAL" })).id).not.toBe(r[0].id);
  });

  it("bản thảo chưa đủ vẫn lưu được; bản cũ không ghi đè bản mới", async () => {
    const { id, version } = await create();
    const content = { notes: [], groups: [blankGroup("LANGUAGE", { questions: [blankQuestion("MCQ", "1"), blankQuestion("TEXT", "2", { prompt: "a ______", accepted: ["b"] })] })] };
    const meta = { ...DEFAULT_META, title: "", grade: 8 };
    const a = await svc.saveExam(db, T(), id, { version, meta, content });
    expect(a.version).toBe(version + 1);
    expect(await status(svc.saveExam(db, T(), id, { version, meta, content: { groups: [], notes: [] } }))).toBe("409 VERSION_CONFLICT");
    const e = await svc.getExam(db, T(), id);
    expect(allQuestions(e.content)).toHaveLength(2);
    expect(e.meta.title).toBe("");
    const two = await Promise.all([1, 2].map(() => status(svc.saveExam(db, T(), id, { version: a.version, meta, content }))));
    expect(two.sort()).toEqual([200, "409 VERSION_CONFLICT"]);
    expect((await svc.listExams(db, T())).find((x) => x.id === id)).toMatchObject({ questionCount: 2, issueCount: 1 });
  });

  it("lưu trữ rồi mới xóa được; xóa đề thì xóa luôn file", async () => {
    const { id, version } = await create();
    const { file } = await upload(T(), id, "hinh.png", PNG);
    const key = (await svc.fileForReading(db, T(), id, file.id)).storageKey;
    expect(await status(svc.deleteExam(db, T(), id))).toBe("409 NOT_ARCHIVED");
    await svc.setArchived(db, T(), id, true);
    expect(await status(svc.saveExam(db, T(), id, { version, meta: DEFAULT_META, content: { groups: [], notes: [] } }))).toBe("409 ARCHIVED");
    await svc.deleteExam(db, T(), id);
    expect(await status(svc.getExam(db, T(), id))).toBe("404 NOT_FOUND");
    await expect(store.storage().get(key)).rejects.toThrow();
  });
});

describe("Đề của người khác", () => {
  it("giáo viên khác không đọc, sửa, chép, xóa, tải file được", async () => {
    const { id, version } = await create();
    const { file } = await upload(T(), id, "de.docx", makeDocx(EXAM));
    const other = T2();
    const empty = { groups: [], notes: [] };
    const tries = [
      svc.getExam(db, other, id),
      svc.saveExam(db, other, id, { version, meta: DEFAULT_META, content: empty }),
      svc.setArchived(db, other, id, true),
      svc.deleteExam(db, other, id),
      svc.copyExam(db, other, { clientKey: randomUUID(), from: "mine", id }),
      svc.analyzeExam(db, other, id, { version }),
      svc.fileForReading(db, other, id, file.id),
      svc.setFileRole(db, other, id, file.id, "ANSWER"),
      svc.removeFile(db, other, id, file.id),
      svc.putFilePart(db, other, id, { uploadId: randomUUID(), index: 0, total: 1, data: PNG }),
      svc.finishFile(db, other, id, { uploadId: randomUUID(), total: 1, name: "a.png", sha256: "0".repeat(64) }),
      svc.getExam(db, other, "khong-phai-ma"),
    ];
    expect([...new Set(await Promise.all(tries.map(status)))]).toEqual(["404 NOT_FOUND"]);
    expect((await svc.listExams(db, other)).some((e) => e.id === id)).toBe(false);
    // Không gắn được file của đề khác vào đề của mình
    const mine = await create(other);
    const stolen = { notes: [], groups: [blankGroup("LANGUAGE", { questions: [blankQuestion("TEXT", "1", { imageIds: [file.id] })] })] };
    expect(await status(svc.saveExam(db, other, mine.id, { version: mine.version, meta: DEFAULT_META, content: stolen }))).toBe("422 BAD_FILE");
  });
});

describe("Tải file", () => {
  it("ghép nhiều phần, nhận đúng loại; tải lại cùng file không nhân đôi", async () => {
    const { id } = await create();
    const a = await upload(T(), id, "Track 1.mp3", MP3);
    expect(a.file).toMatchObject({ role: "AUDIO", mime: "audio/mpeg", sizeBytes: MP3.length });
    expect(await store.storage().get((await svc.fileForReading(db, T(), id, a.file.id)).storageKey)).toEqual(MP3);
    const b = await upload(T(), id, "Track 1.mp3", MP3);
    expect(b).toMatchObject({ duplicate: true, file: { id: a.file.id } });
    const both = await Promise.all([1, 2].map(() => upload(T(), id, "hinh.png", PNG)));
    expect(both[0].file.id).toBe(both[1].file.id);
    expect((await svc.getExam(db, T(), id)).files).toHaveLength(2);
    expect(await status(svc.setFileRole(db, T(), id, a.file.id, "EXAM"))).toBe("422 BAD_ROLE");
  });

  it("kiểm tra định dạng thật, không tin tên file", async () => {
    const { id } = await create();
    for (const [name, data] of [["de.docx", Buffer.from("MZ\x90\x00 chương trình")], ["nghe.mp3", Buffer.from("<html><script>")], ["de.docx", Buffer.from("%PDF-1.7 abc")], ["de.docx", Buffer.concat([Buffer.from("d0cf11e0a1b11ae1", "hex"), Buffer.alloc(600)])], ["de.docx", makeDocx(EXAM, { extra: { "word/vbaProject.bin": "x" } })]] as [string, Buffer][])
      expect(await status(upload(T(), id, name, data)), name).toBe("422 BAD_FILE");
    expect((await svc.getExam(db, T(), id)).files).toHaveLength(0);
    expect((await upload(T(), id, "thuc-ra-la-hinh.docx", PNG)).file.role).toBe("IMAGE");
  });

  it("thiếu phần hoặc sai mã kiểm tra thì báo lỗi", async () => {
    const { id } = await create();
    const uploadId = randomUUID();
    await svc.putFilePart(db, T(), id, { uploadId, index: 0, total: 2, data: PNG });
    expect(await status(svc.finishFile(db, T(), id, { uploadId, total: 2, name: "a.png", sha256: "0".repeat(64) }))).toBe("409 MISSING_PARTS");
    await svc.putFilePart(db, T(), id, { uploadId, index: 1, total: 2, data: PNG });
    expect(await status(svc.finishFile(db, T(), id, { uploadId, total: 2, name: "a.png", sha256: "0".repeat(64) }))).toBe("422 CHECKSUM");
    expect(await status(svc.putFilePart(db, T(), id, { uploadId, index: 0, total: 1, data: Buffer.alloc(PART_BYTES + 1) }))).toBe("413 TOO_LARGE");
  });
});

describe("Đọc đề", () => {
  it("đề và đáp án ở hai file: điền thông tin còn trống, giữ thông tin giáo viên đã nhập", async () => {
    const { id, version } = await create(T(), "Tên tôi đặt");
    await upload(T(), id, "de so 1.docx", makeDocx([...EXAM.slice(0, 1), { runs: ["Xem hình"], image: 1 }, ...EXAM.slice(1)], { images: [PNG] }));
    await upload(T(), id, "dap an de so 1.docx", makeDocx(["1. A", "2. C"]));
    const r = await svc.analyzeExam(db, T(), id, { version, auto: ["grade", "schoolYear"] });
    expect(r.exam.meta).toMatchObject({ title: "Tên tôi đặt", grade: 8 });
    const qs = allQuestions(r.exam.content);
    expect(qs.map((q) => q.correct)).toEqual([[0], [2], []]);
    expect(qs.every((q) => q.points !== null)).toBe(true);
    expect(r.exam.files.filter((f) => f.extracted)).toHaveLength(1);
    expect((await svc.listExams(db, T())).find((x) => x.id === id)).toMatchObject({ questionCount: 3, issueCount: 1 });
    // Đọc lại: không nhân đôi hình; version cũ bị từ chối
    const again = await svc.analyzeExam(db, T(), id, { version: r.exam.version });
    expect(again.exam.files).toHaveLength(r.exam.files.length);
    expect(await status(svc.analyzeExam(db, T(), id, { version }))).toBe("409 VERSION_CONFLICT");
  });

  it("xóa file Word: hình lấy ra từ đó được xóa theo, hình đề còn dùng thì giữ; bản sao lưu có đủ file", async () => {
    const { id, version } = await create();
    const up = await upload(T(), id, "de.docx", makeDocx([{ runs: ["Xem hình"], image: 1 }, ...EXAM], { images: [PNG] }));
    const r = await svc.analyzeExam(db, T(), id, { version });
    const img = r.exam.files.find((f) => f.extracted)!;
    expect(JSON.stringify(r.exam.content)).toContain(img.id);
    const { referencedKeys } = await import("@/server/storage-backup");
    const keyOf = async (f: string) => (await svc.fileForReading(db, T(), id, f)).storageKey;
    const [wordKey, imgKey] = [await keyOf(up.file.id), await keyOf(img.id)];
    expect((await referencedKeys(db)).filter((k) => k.key === wordKey || k.key === imgKey)).toHaveLength(2);
    await svc.removeFile(db, T(), id, up.file.id);
    expect((await svc.getExam(db, T(), id)).files).toMatchObject([{ id: img.id, extracted: false, name: "Hình 1 trong de.docx" }]);

    const again = await upload(T(), id, "de 2.docx", makeDocx([{ runs: ["Xem hình"], image: 1 }, ...EXAM], { images: [PNG] }));
    const r2 = await svc.analyzeExam(db, T(), id, { version: r.exam.version });
    const saved = await svc.saveExam(db, T(), id, { version: r2.exam.version, meta: r2.exam.meta, content: { groups: [], notes: [] } });
    expect(saved.version).toBeGreaterThan(r2.exam.version);
    const extracted = r2.exam.files.find((f) => f.extracted)!;
    const gone = (await svc.fileForReading(db, T(), id, extracted.id)).storageKey;
    await svc.removeFile(db, T(), id, again.file.id);
    expect((await svc.getExam(db, T(), id)).files.map((f) => f.id)).toEqual([img.id]);
    await expect(store.storage().get(gone)).rejects.toThrow();
  });

  it("tải, đọc rồi xóa cùng một file Word hai lần vẫn được", async () => {
    const { id } = await create();
    const word = makeDocx([{ runs: ["Xem hình"], image: 1 }, ...EXAM], { images: [PNG] });
    for (const count of [1, 2]) {
      const up = await upload(T(), id, "de.docx", word);
      const r = await svc.analyzeExam(db, T(), id, { version: (await svc.getExam(db, T(), id)).version });
      expect(JSON.stringify(r.exam.content)).toContain(r.exam.files.find((f) => f.extracted)!.id);
      await svc.removeFile(db, T(), id, up.file.id);
      expect((await svc.getExam(db, T(), id)).files.at(-1)!.name).toBe(`Hình ${count} trong de.docx`);
    }
  });

  it("phần dán; chưa có file đề thì báo", async () => {
    const { id, version } = await create();
    expect(await status(svc.analyzeExam(db, T(), id, { version }))).toBe("422 NO_EXAM");
    const p = (t: string) => ({ k: "p" as const, runs: [{ t }] });
    const r = await svc.analyzeExam(db, T(), id, { version, paste: { exam: [p("1. He ______ tall."), p("A. is  B. are  C. am  D. be")], answers: [p("1. A")] } });
    expect(allQuestions(r.exam.content)[0]).toMatchObject({ options: ["is", "are", "am", "be"], correct: [0] });
  });
});

describe("Nhân bản", () => {
  it("bản sao độc lập, dùng được file; xóa bản gốc không mất file của bản sao", async () => {
    const { id, version } = await create();
    const { file } = await upload(T(), id, "Track 1.mp3", MP3);
    await svc.saveExam(db, T(), id, { version, meta: { ...DEFAULT_META, title: "Gốc" }, content: { notes: [], groups: [blankGroup("LISTENING", { audioId: file.id, questions: [blankQuestion("TEXT", "1", { prompt: "x" })] })] } });
    const clientKey = randomUUID();
    const [c1, c2] = await Promise.all([1, 2].map(() => svc.copyExam(db, T(), { clientKey, from: "mine", id })));
    expect(c1.id).toBe(c2.id);
    const copy = await svc.getExam(db, T(), c1.id);
    expect(copy.meta.title).toBe("Gốc (bản sao)");
    expect(copy.files).toHaveLength(1);
    const audioId = copy.content.groups[0].audioId!;
    expect(audioId).not.toBe(file.id);
    expect(await status(svc.removeFile(db, T(), copy.id, audioId))).toBe("409 IN_USE");
    await svc.setArchived(db, T(), id, true);
    await svc.deleteExam(db, T(), id);
    expect((await store.storage().get((await svc.fileForReading(db, T(), copy.id, audioId)).storageKey)).length).toBe(MP3.length);
  });

  it("từ kho đề đã phát hành: đủ câu, đáp án; đề chưa phát hành thì không", async () => {
    const imp = await import("@/server/services/exam-import.service");
    const sample = JSON.parse(readFileSync("tests/fixtures/hsg-import-sample.json", "utf8"));
    await imp.importExam(db, { ...sample, code: "LIB-1" }, ids["admin"]);
    expect(await svc.listLibrary(db)).toEqual([]);
    await db.execute(sql`update exam_sets set status = 'PUBLISHED' where code = 'LIB-1'`);
    const lib = await svc.listLibrary(db);
    expect(lib.length).toBeGreaterThan(0);
    const r = await svc.copyExam(db, T(), { clientKey: randomUUID(), from: "library", code: lib[0].code });
    const e = await svc.getExam(db, T(), r.id);
    expect(allQuestions(e.content)).toHaveLength(lib[0].questionCount);
    await db.execute(sql`update exam_sets set status = 'DRAFT' where code = ${lib[0].code}`);
    expect(await status(svc.copyExam(db, T(), { clientKey: randomUUID(), from: "library", code: lib[0].code }))).toBe("404 NOT_FOUND");
  });
});
