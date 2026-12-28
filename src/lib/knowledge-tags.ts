/**
 * v0.13 – Nhãn kiến thức 2 cấp cho câu hỏi (Smart Review, phân tích điểm yếu, câu tương tự).
 *
 * Nguồn nhãn, theo thứ tự ưu tiên:
 *  1. Nhãn giáo viên đặt trong quản lý câu hỏi (cột knowledge_group / knowledge_topic của exam_questions).
 *  2. Suy ra TRỰC TIẾP từ siêu dữ liệu giáo viên đã soạn: tên mục (section) và kỹ năng (skill) của câu hỏi,
 *     theo bảng ánh xạ cố định bên dưới (so khớp chính xác tên mục, không đoán theo nội dung câu).
 *  3. Không khớp → "Chưa phân loại". Mục chung chung ("Từ vựng & Ngữ pháp", "Ngữ âm") chỉ cho biết nhóm, chủ điểm
 *     ghi "Chưa phân loại chủ điểm" cho tới khi giáo viên gắn nhãn.
 * Danh mục mở rộng được: thêm chủ điểm vào TOPICS, thêm tên mục vào SECTION_TOPIC.
 */
export const KNOWLEDGE_GROUPS = {
  GRAMMAR: "Ngữ pháp",
  VOCABULARY: "Từ vựng",
  PRONUNCIATION: "Phát âm",
  STRESS: "Trọng âm",
  READING: "Đọc hiểu",
  LISTENING: "Nghe hiểu",
  TRANSFORMATION: "Viết lại câu",
  WORD_FORMATION: "Cấu tạo từ",
  COMMUNICATION: "Giao tiếp",
  OTHER: "Chưa phân loại",
} as const;
export type KnowledgeGroup = keyof typeof KNOWLEDGE_GROUPS;
export const KNOWLEDGE_GROUP_ORDER = Object.keys(KNOWLEDGE_GROUPS) as KnowledgeGroup[];

/** Chủ điểm cấp 2: mã "NHÓM.CHỦ_ĐIỂM" → tên tiếng Việt. "*.UNSPECIFIED" = biết nhóm, chưa rõ chủ điểm. */
export const TOPICS: Record<string, string> = {
  "GRAMMAR.TENSES": "Các thì",
  "GRAMMAR.CONDITIONALS": "Câu điều kiện",
  "GRAMMAR.PASSIVE": "Câu bị động",
  "GRAMMAR.REPORTED": "Câu tường thuật",
  "GRAMMAR.RELATIVE": "Mệnh đề quan hệ",
  "GRAMMAR.COMPARISON": "So sánh",
  "GRAMMAR.PREPOSITIONS": "Giới từ",
  "GRAMMAR.ARTICLES": "Mạo từ",
  "GRAMMAR.CONJUNCTIONS": "Liên từ",
  "GRAMMAR.MODALS": "Động từ khuyết thiếu",
  "GRAMMAR.GERUND_INFINITIVE": "Danh động từ và động từ nguyên mẫu",
  "GRAMMAR.SUBJECT_VERB": "Sự hòa hợp chủ ngữ và động từ",
  "GRAMMAR.INVERSION": "Đảo ngữ",
  "GRAMMAR.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "VOCABULARY.COLLOCATIONS": "Collocations (kết hợp từ)",
  "VOCABULARY.PHRASAL_VERBS": "Phrasal verbs (cụm động từ)",
  "VOCABULARY.IDIOMS": "Idioms (thành ngữ)",
  "VOCABULARY.SYNONYMS": "Synonyms (từ đồng nghĩa)",
  "VOCABULARY.ANTONYMS": "Antonyms (từ trái nghĩa)",
  "VOCABULARY.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "PRONUNCIATION.ENDING_S": "Đuôi s/es",
  "PRONUNCIATION.ENDING_ED": "Đuôi ed",
  "PRONUNCIATION.VOWELS": "Nguyên âm",
  "PRONUNCIATION.CONSONANTS": "Phụ âm",
  "PRONUNCIATION.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "STRESS.TWO_SYLLABLE": "Từ hai âm tiết",
  "STRESS.MULTI_SYLLABLE": "Từ ba âm tiết trở lên",
  "STRESS.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "READING.COMPREHENSION": "Đọc hiểu đoạn văn",
  "READING.CLOZE": "Điền từ vào đoạn văn",
  "READING.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "LISTENING.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "TRANSFORMATION.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "WORD_FORMATION.WORD_FORM": "Dạng đúng của từ",
  "WORD_FORMATION.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "COMMUNICATION.UNSPECIFIED": "Chưa phân loại chủ điểm",
  "OTHER.UNSPECIFIED": "Chưa phân loại",
};

/** Tên mục (đã chuẩn hóa) giáo viên dùng trong đề → chủ điểm. Chỉ so khớp chính xác. */
const SECTION_TOPIC: Record<string, string> = {
  "các thì": "GRAMMAR.TENSES",
  "thì động từ": "GRAMMAR.TENSES",
  "câu điều kiện": "GRAMMAR.CONDITIONALS",
  "câu bị động": "GRAMMAR.PASSIVE",
  "bị động": "GRAMMAR.PASSIVE",
  "câu tường thuật": "GRAMMAR.REPORTED",
  "mệnh đề quan hệ": "GRAMMAR.RELATIVE",
  "mệnh đề quan hệ rút gọn": "GRAMMAR.RELATIVE",
  "so sánh": "GRAMMAR.COMPARISON",
  "giới từ": "GRAMMAR.PREPOSITIONS",
  "mạo từ": "GRAMMAR.ARTICLES",
  "liên từ": "GRAMMAR.CONJUNCTIONS",
  "động từ khuyết thiếu": "GRAMMAR.MODALS",
  "danh động từ": "GRAMMAR.GERUND_INFINITIVE",
  "động từ + to v / v-ing": "GRAMMAR.GERUND_INFINITIVE",
  "hòa hợp chủ ngữ – động từ": "GRAMMAR.SUBJECT_VERB",
  "hòa hợp chủ ngữ - động từ": "GRAMMAR.SUBJECT_VERB",
  "đảo ngữ": "GRAMMAR.INVERSION",
  "kết hợp từ": "VOCABULARY.COLLOCATIONS",
  "cụm động từ": "VOCABULARY.PHRASAL_VERBS",
  "thành ngữ": "VOCABULARY.IDIOMS",
  "từ đồng nghĩa": "VOCABULARY.SYNONYMS",
  "đồng nghĩa": "VOCABULARY.SYNONYMS",
  "từ trái nghĩa": "VOCABULARY.ANTONYMS",
  "trái nghĩa": "VOCABULARY.ANTONYMS",
  "cấu tạo từ": "WORD_FORMATION.WORD_FORM",
  "dạng đúng của từ": "WORD_FORMATION.WORD_FORM",
  "đọc hiểu": "READING.COMPREHENSION",
  "điền từ": "READING.CLOZE",
  "viết lại câu": "TRANSFORMATION.UNSPECIFIED",
  "nghe": "LISTENING.UNSPECIFIED",
  // "Ngữ âm" không khớp cố định: mục này có thể gồm cả phát âm và trọng âm → để kỹ năng của câu quyết định
  "phát âm": "PRONUNCIATION.UNSPECIFIED",
  "trọng âm": "STRESS.UNSPECIFIED",
  "giao tiếp": "COMMUNICATION.UNSPECIFIED",
  "tình huống giao tiếp": "COMMUNICATION.UNSPECIFIED",
};

/** Kỹ năng ghi trong đề → nhóm (khi tên mục không cho biết chủ điểm). */
const SKILL_GROUP: Record<string, KnowledgeGroup> = {
  grammar: "GRAMMAR",
  vocabulary: "VOCABULARY",
  pronunciation: "PRONUNCIATION",
  stress: "STRESS",
  reading: "READING",
  listening: "LISTENING",
  "word form": "WORD_FORMATION",
  communication: "COMMUNICATION",
};

export function normalizeSection(s: string): string {
  return s.normalize("NFC").trim().toLowerCase().replace(/\s+/g, " ");
}

export function isKnowledgeGroup(v: unknown): v is KnowledgeGroup {
  return typeof v === "string" && v in KNOWLEDGE_GROUPS;
}
export function isTopic(v: unknown): v is string {
  return typeof v === "string" && v in TOPICS;
}
export function groupOfTopic(topic: string): KnowledgeGroup {
  const g = topic.split(".")[0];
  return isKnowledgeGroup(g) ? g : "OTHER";
}
export function isSpecificTopic(topic: string): boolean {
  return isTopic(topic) && !topic.endsWith(".UNSPECIFIED");
}

export type KnowledgeTag = { group: KnowledgeGroup; topic: string; source: "TEACHER" | "METADATA" | "NONE" };

export type TaggableQuestion = { skill: string; section: string; type: string; knowledgeGroup?: string | null; knowledgeTopic?: string | null };

export function tagOf(q: TaggableQuestion): KnowledgeTag {
  if (q.knowledgeTopic && isTopic(q.knowledgeTopic)) return { group: groupOfTopic(q.knowledgeTopic), topic: q.knowledgeTopic, source: "TEACHER" };
  if (q.knowledgeGroup && isKnowledgeGroup(q.knowledgeGroup)) return { group: q.knowledgeGroup, topic: `${q.knowledgeGroup}.UNSPECIFIED`, source: "TEACHER" };
  const fromSection = SECTION_TOPIC[normalizeSection(q.section)];
  if (fromSection) return { group: groupOfTopic(fromSection), topic: fromSection, source: "METADATA" };
  const g = SKILL_GROUP[q.skill.trim().toLowerCase()];
  if (g) return { group: g, topic: `${g}.UNSPECIFIED`, source: "METADATA" };
  return { group: "OTHER", topic: "OTHER.UNSPECIFIED", source: "NONE" };
}

export function topicLabel(topic: string): string {
  return TOPICS[topic] ?? "Chưa phân loại";
}
export function tagLabel(tag: Pick<KnowledgeTag, "group" | "topic">): string {
  if (tag.group === "OTHER") return KNOWLEDGE_GROUPS.OTHER;
  return isSpecificTopic(tag.topic) ? `${KNOWLEDGE_GROUPS[tag.group]} – ${topicLabel(tag.topic)}` : KNOWLEDGE_GROUPS[tag.group];
}

/** Danh sách chủ điểm của một nhóm (cho ô chọn của giáo viên). */
export function topicsOf(group: KnowledgeGroup): { id: string; label: string }[] {
  return Object.entries(TOPICS)
    .filter(([id]) => id.startsWith(`${group}.`))
    .map(([id, label]) => ({ id, label }));
}

/**
 * Mức độ nắm kiến thức của một nhóm/chủ điểm (chỉ báo hỗ trợ học tập nội bộ, không phải đánh giá chính thức).
 * answered = số lượt trả lời hợp lệ (bài thi đã nộp, không tính tự luận + lượt Smart Review/luyện thêm), correct = số lượt đúng.
 *   answered < 5                         → Chưa đủ dữ liệu
 *   tỷ lệ đúng < 50%                     → Cần củng cố
 *   50% – < 70%                          → Đang tiến bộ
 *   70% – < 85%                          → Nắm khá vững
 *   ≥ 85% và answered ≥ 10 và không còn câu đang chờ ôn (mới sai/đến hạn) → Thành thạo; còn câu chờ ôn → Nắm khá vững
 */
export const MIN_ANSWERS_FOR_LEVEL = 5;
export const MIN_ANSWERS_FOR_MASTERY = 10;
export type MasteryLevel = "INSUFFICIENT" | "NEEDS_WORK" | "IMPROVING" | "GOOD" | "MASTERED";
export const MASTERY_VI: Record<MasteryLevel, string> = {
  INSUFFICIENT: "Chưa đủ dữ liệu",
  NEEDS_WORK: "Cần củng cố",
  IMPROVING: "Đang tiến bộ",
  GOOD: "Nắm khá vững",
  MASTERED: "Thành thạo",
};

export function masteryLevel(answered: number, correct: number, pendingReviews: number): MasteryLevel {
  if (answered < MIN_ANSWERS_FOR_LEVEL) return "INSUFFICIENT";
  const rate = correct / answered;
  if (rate < 0.5) return "NEEDS_WORK";
  if (rate < 0.7) return "IMPROVING";
  if (rate < 0.85) return "GOOD";
  return answered >= MIN_ANSWERS_FOR_MASTERY && pendingReviews === 0 ? "MASTERED" : "GOOD";
}

/**
 * Xu hướng: so tỷ lệ đúng 30 ngày gần nhất với trước đó, chỉ khi mỗi phần có ≥ 5 lượt.
 * Chênh ≥ 10 điểm phần trăm → tăng / giảm; còn lại → ổn định.
 */
export type Trend = "UP" | "DOWN" | "FLAT" | null;
export function trendOf(recent: { answered: number; correct: number }, earlier: { answered: number; correct: number }): Trend {
  if (recent.answered < MIN_ANSWERS_FOR_LEVEL || earlier.answered < MIN_ANSWERS_FOR_LEVEL) return null;
  const d = recent.correct / recent.answered - earlier.correct / earlier.answered;
  return d >= 0.1 ? "UP" : d <= -0.1 ? "DOWN" : "FLAT";
}
