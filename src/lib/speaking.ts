export const SPEAKING_STEPS = [
  { n: 1, title: "Từ vựng, cụm từ & nghe mẫu", en: "Scaffolding & Model Listening", ready: true },
  { n: 2, title: "Câu hỏi & gợi ý dàn ý", en: "Prompts & Outlines", ready: false },
  { n: 3, title: "Luyện nói theo mẫu & nói độc lập", en: "Shadowing & Independent Speaking", ready: false },
  { n: 4, title: "AI phân tích lỗi & gợi ý nâng cấp", en: "AI Feedback & Enhancement", ready: false },
  { n: 5, title: "Luyện nói lại & so sánh kết quả", en: "Re-speaking & Mastery", ready: false },
] as const;

export const BAND_LABEL: Record<string, { label: string; cls: string }> = {
  A1_A2: { label: "A1–A2 Standard", cls: "bg-emerald-50 text-emerald-800 border-emerald-200" },
  B1_B2: { label: "B1–B2 HSG", cls: "bg-blue-50 text-blue-800 border-blue-200" },
  C1_C2: { label: "C1–C2 Mastery", cls: "bg-purple-50 text-purple-800 border-purple-200" },
};

export function defaultBand(level: string | null | undefined) {
  return level === "B1" || level === "B2" ? "B1_B2" : "A1_A2";
}
