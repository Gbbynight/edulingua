/**
 * DISCOVER LANG SON – Khám phá Xứ Lạng (v0.11.0): kiểu dữ liệu và quy tắc thuần (có unit test).
 *
 * Mỗi bài địa phương = một TRUYỆN trong Kho truyện (dùng lại chữ chạy, dịch câu, tra từ, bài tập,
 * tiến độ, ngoại tuyến, báo cáo) + phần thông tin địa phương (bảng local_lessons): địa danh, nguồn tham khảo,
 * hoạt động "Em là hướng dẫn viên".
 */
import { z } from "zod";

export const PLACE_KINDS = ["school-life", "food", "nature", "festival", "heritage", "history", "culture"] as const;
export const PLACE_KIND_VI: Record<(typeof PLACE_KINDS)[number], string> = {
  "school-life": "Đời sống học sinh",
  food: "Ẩm thực",
  nature: "Thiên nhiên",
  festival: "Lễ hội",
  heritage: "Di sản",
  history: "Lịch sử",
  culture: "Văn hóa",
};
export const GUIDE_LEVELS = ["A1", "A2", "B1", "B2"] as const;
export type GuideLevel = (typeof GUIDE_LEVELS)[number];

const httpsUrl = z.string().trim().url().max(500).refine((u) => /^https?:\/\//i.test(u), "Đường dẫn phải bắt đầu bằng http(s)://");

export const localLessonMetaSchema = z.object({
  placeKey: z.string().trim().regex(/^[a-z0-9-]{3,60}$/, "Mã địa danh: chữ thường, số, gạch nối"),
  placeName: z.string().trim().min(2).max(120),
  area: z.string().trim().min(2).max(80),
  kind: z.enum(PLACE_KINDS),
  gradeLabel: z.string().trim().min(2).max(30),
  /** Vị trí trên SƠ ĐỒ MINH HỌA (0–100, không theo tỉ lệ). */
  mapX: z.number().min(0).max(100),
  mapY: z.number().min(0).max(100),
  keywords: z.array(z.string().trim().min(1).max(40)).min(1).max(20),
  factNoteVi: z.string().trim().max(1000),
  sources: z.array(z.object({ title: z.string().trim().min(3).max(300), url: httpsUrl })).max(10),
  tourGuide: z.object({
    situationVi: z.string().trim().min(5).max(500),
    questions: z.array(z.string().trim().min(3).max(200)).min(1).max(8),
    keywords: z.array(z.string().trim().min(1).max(40)).min(1).max(20),
    patterns: z.array(z.string().trim().min(2).max(160)).min(1).max(10),
    models: z.partialRecord(z.enum(GUIDE_LEVELS), z.string().trim().min(10).max(1500)),
  }),
});
export type LocalLessonMeta = z.infer<typeof localLessonMetaSchema>;

/** Rubric chấm bài nói "Em là hướng dẫn viên" (giáo viên chấm, 1–5 mỗi tiêu chí). */
export const RUBRIC_KEYS = ["content", "vocabulary", "grammar", "pronunciation", "fluency"] as const;
export type RubricKey = (typeof RUBRIC_KEYS)[number];
export const RUBRIC_VI: Record<RubricKey, string> = {
  content: "Nội dung",
  vocabulary: "Từ vựng",
  grammar: "Ngữ pháp",
  pronunciation: "Phát âm",
  fluency: "Độ trôi chảy",
};
export const RUBRIC_HINT_VI: Record<RubricKey, string> = {
  content: "Trả lời đủ ý câu hỏi gợi ý, thông tin đúng với bài đọc và nguồn",
  vocabulary: "Dùng từ khóa của bài, đúng nghĩa, đa dạng",
  grammar: "Câu đúng cấu trúc, đúng thì",
  pronunciation: "Rõ âm, đúng trọng âm từ khóa, tên riêng dễ nghe",
  fluency: "Nói liền mạch, ít ngắt quãng, tự tin như hướng dẫn viên",
};
export const rubricSchema = z.object(Object.fromEntries(RUBRIC_KEYS.map((k) => [k, z.number().int().min(1).max(5)])) as Record<RubricKey, z.ZodNumber>);
export type Rubric = Record<RubricKey, number>;

export function rubricTotal(r: Rubric): number {
  return RUBRIC_KEYS.reduce((s, k) => s + r[k], 0);
}

/**
 * HỘ CHIẾU KHÁM PHÁ – quy tắc đóng dấu (rõ ràng, có kiểm thử):
 *  • Dấu "Khám phá" (explored): hoàn thành bài theo tiêu chí hoàn thành THỐNG NHẤT của Kho truyện
 *    (xem đủ câu + đủ thời gian đọc/nghe + bài tập đạt ngưỡng – src/lib/story-completion.ts).
 *    Chỉ mở trang hay đọc lướt KHÔNG được dấu.
 *  • Dấu "Hướng dẫn viên" (guide): có ít nhất một bài nói đã được GIÁO VIÊN chấm với tổng rubric ≥ 15/25.
 *    Nộp bài mà chưa được chấm → "đang chờ chấm", chưa có dấu.
 */
export const GUIDE_STAMP_MIN_TOTAL = 15;

export type PassportInput = {
  lessons: { slug: string; placeKey: string; placeName: string; keywords: string[] }[];
  completedSlugs: Set<string>;
  /** Bài nói đã nộp: slug → danh sách { reviewed, total } */
  talks: Map<string, { reviewed: boolean; total: number | null }[]>;
  /** Từ trong sổ từ của học sinh (headword viết thường). */
  notebookWords: Set<string>;
};

export type PassportStop = {
  slug: string;
  placeKey: string;
  placeName: string;
  explored: boolean;
  guide: "none" | "pending" | "stamped" | "retry";
  wordsSaved: number;
  wordsTotal: number;
};

export function buildPassport(input: PassportInput) {
  const stops: PassportStop[] = input.lessons.map((l) => {
    const talks = input.talks.get(l.slug) ?? [];
    const stamped = talks.some((t) => t.reviewed && (t.total ?? 0) >= GUIDE_STAMP_MIN_TOTAL);
    const pending = talks.some((t) => !t.reviewed);
    const reviewedLow = talks.some((t) => t.reviewed && (t.total ?? 0) < GUIDE_STAMP_MIN_TOTAL);
    const words = [...new Set(l.keywords.map((k) => k.toLowerCase()))];
    return {
      slug: l.slug,
      placeKey: l.placeKey,
      placeName: l.placeName,
      explored: input.completedSlugs.has(l.slug),
      guide: stamped ? "stamped" : pending ? "pending" : reviewedLow ? "retry" : "none",
      wordsSaved: words.filter((w) => input.notebookWords.has(w)).length,
      wordsTotal: words.length,
    };
  });
  const stamps = stops.reduce((n, s) => n + (s.explored ? 1 : 0) + (s.guide === "stamped" ? 1 : 0), 0);
  const maxStamps = stops.length * 2;
  return {
    stops,
    explored: stops.filter((s) => s.explored).length,
    guides: stops.filter((s) => s.guide === "stamped").length,
    wordsSaved: stops.reduce((n, s) => n + s.wordsSaved, 0),
    wordsTotal: stops.reduce((n, s) => n + s.wordsTotal, 0),
    stamps,
    maxStamps,
    percent: maxStamps ? Math.round((stamps / maxStamps) * 100) : 0,
  };
}
export type Passport = ReturnType<typeof buildPassport>;

/** Địa danh sẽ bổ sung sau (giáo viên soạn) – chỉ hiển thị trên sơ đồ dưới dạng "Sắp có", không phải nút bấm. */
export const UPCOMING_PLACES: { name: string; mapX: number; mapY: number }[] = [
  { name: "Mẫu Sơn", mapX: 84, mapY: 52 },
  { name: "Động Tam Thanh, Nhị Thanh", mapX: 62, mapY: 66 },
  { name: "Thành nhà Mạc", mapX: 70, mapY: 64 },
  { name: "Ải Chi Lăng", mapX: 48, mapY: 84 },
];

/** Ô "Nguồn gốc & bản quyền" của truyện cho bài địa phương (hiển thị ở trang duyệt của Kho truyện). */
export function discoverSourceText(meta: LocalLessonMeta): string {
  const refs = meta.sources.map((s, i) => `[${i + 1}] ${s.title} – ${s.url}`).join("\n");
  return `Khám phá Xứ Lạng – bài do nhóm phát triển EduLingua soạn với AI hỗ trợ (bản nháp, chờ giáo viên duyệt). Nhân vật và hội thoại là hư cấu.${refs ? `\nNguồn tham khảo:\n${refs}` : ""}`;
}
