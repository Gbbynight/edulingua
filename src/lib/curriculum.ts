/**
 * Khung chương trình Tiếng Anh 6–9 (bộ Global Success – GDPT 2018): tên Unit và
 * điểm ngữ pháp trọng tâm. Chỉ là THÔNG TIN KHUNG (không chứa nội dung sách),
 * đối chiếu từ các trang tổng hợp công khai (vietjack.com, langmaster.edu.vn,
 * prepedu.com, loigiaihay.com – tra cứu 15/12/2026). Các nguồn có chỗ không
 * thống nhất → cần giáo viên rà soát trước khi dùng chính thức.
 * Mã Unit dùng để gắn câu hỏi: "G8-U9" = Lớp 8, Unit 9.
 */
export type CurriculumUnit = { unit: number; title: string; topicVi: string; grammar: string[] };

export const CURRICULUM: Record<6 | 7 | 8 | 9, CurriculumUnit[]> = {
  6: [
    { unit: 1, title: "My new school", topicVi: "Trường mới", grammar: ["Present simple", "Adverbs of frequency"] },
    { unit: 2, title: "My house", topicVi: "Ngôi nhà", grammar: ["Possessive case", "Prepositions of place"] },
    { unit: 3, title: "My friends", topicVi: "Bạn bè", grammar: ["Present continuous"] },
    { unit: 4, title: "My neighbourhood", topicVi: "Khu phố", grammar: ["Comparative adjectives"] },
    { unit: 5, title: "Natural wonders of the world", topicVi: "Kỳ quan thiên nhiên", grammar: ["Countable & uncountable nouns", "must / mustn't"] },
    { unit: 6, title: "Our Tet holiday", topicVi: "Ngày Tết", grammar: ["should / shouldn't", "some / any"] },
    { unit: 7, title: "Television", topicVi: "Truyền hình", grammar: ["Wh-questions", "Conjunctions: and, but, so"] },
    { unit: 8, title: "Sports and games", topicVi: "Thể thao & trò chơi", grammar: ["Past simple", "Imperatives"] },
    { unit: 9, title: "Cities of the world", topicVi: "Thành phố thế giới", grammar: ["Possessive adjectives", "Possessive pronouns"] },
    { unit: 10, title: "Our houses in the future", topicVi: "Nhà tương lai", grammar: ["Future simple", "might"] },
    { unit: 11, title: "Our greener world", topicVi: "Thế giới xanh", grammar: ["Articles", "First conditional"] },
    { unit: 12, title: "Robots", topicVi: "Người máy", grammar: ["Superlative adjectives"] },
  ],
  7: [
    { unit: 1, title: "Hobbies", topicVi: "Sở thích", grammar: ["Present simple"] },
    { unit: 2, title: "Healthy living", topicVi: "Lối sống lành mạnh", grammar: ["Simple sentences"] },
    { unit: 3, title: "Community service", topicVi: "Hoạt động cộng đồng", grammar: ["Past simple"] },
    { unit: 4, title: "Music and arts", topicVi: "Âm nhạc & nghệ thuật", grammar: ["Comparisons: like, different from, (not) as … as"] },
    { unit: 5, title: "Food and drink", topicVi: "Đồ ăn & thức uống", grammar: ["some, a lot of, lots of", "How much / How many"] },
    { unit: 6, title: "A visit to a school", topicVi: "Thăm trường học", grammar: ["Prepositions of time and place"] },
    { unit: 7, title: "Traffic", topicVi: "Giao thông", grammar: ["It indicating distance", "should / shouldn't"] },
    { unit: 8, title: "Films", topicVi: "Phim ảnh", grammar: ["although / though, however"] },
    { unit: 9, title: "Festivals around the world", topicVi: "Lễ hội thế giới", grammar: ["Yes/No questions", "Wh-questions"] },
    { unit: 10, title: "Energy sources", topicVi: "Nguồn năng lượng", grammar: ["Present continuous"] },
    { unit: 11, title: "Travelling in the future", topicVi: "Đi lại trong tương lai", grammar: ["Future simple", "Possessive pronouns"] },
    { unit: 12, title: "English-speaking countries", topicVi: "Các nước nói tiếng Anh", grammar: ["Articles"] },
  ],
  8: [
    { unit: 1, title: "Leisure time", topicVi: "Thời gian rảnh", grammar: ["Verbs of liking + V-ing / to-infinitive"] },
    { unit: 2, title: "Life in the countryside", topicVi: "Cuộc sống nông thôn", grammar: ["Comparative adverbs"] },
    { unit: 3, title: "Teenagers", topicVi: "Tuổi thiếu niên", grammar: ["Simple and compound sentences"] },
    { unit: 4, title: "Ethnic groups of Viet Nam", topicVi: "Các dân tộc Việt Nam", grammar: ["Yes/No and Wh-questions", "Countable & uncountable nouns"] },
    { unit: 5, title: "Our customs and traditions", topicVi: "Phong tục & truyền thống", grammar: ["Articles: a/an, the, zero article"] },
    { unit: 6, title: "Lifestyles", topicVi: "Lối sống", grammar: ["Future simple", "First conditional"] },
    { unit: 7, title: "Environmental protection", topicVi: "Bảo vệ môi trường", grammar: ["Complex sentences with adverb clauses of time"] },
    { unit: 8, title: "Shopping", topicVi: "Mua sắm", grammar: ["Adverbs of frequency", "Present simple for future events"] },
    { unit: 9, title: "Natural disasters", topicVi: "Thiên tai", grammar: ["Past continuous"] },
    { unit: 10, title: "Communication in the future", topicVi: "Giao tiếp tương lai", grammar: ["Prepositions of place and time", "Possessive pronouns"] },
    { unit: 11, title: "Science and technology", topicVi: "Khoa học & công nghệ", grammar: ["Reported speech: statements"] },
    { unit: 12, title: "Life on other planets", topicVi: "Sự sống ngoài Trái Đất", grammar: ["Reported speech: questions"] },
  ],
  9: [
    { unit: 1, title: "Local community", topicVi: "Cộng đồng địa phương", grammar: ["Question words before to-infinitives", "Phrasal verbs"] },
    { unit: 2, title: "City life", topicVi: "Cuộc sống thành thị", grammar: ["Double comparatives", "Phrasal verbs"] },
    { unit: 3, title: "Healthy living for teens", topicVi: "Sống khỏe tuổi teen", grammar: ["Modal verbs in first conditional"] },
    { unit: 4, title: "Remembering the past", topicVi: "Nhớ về quá khứ", grammar: ["Past continuous", "wish + past simple"] },
    { unit: 5, title: "Our experiences", topicVi: "Trải nghiệm", grammar: ["Present perfect"] },
    { unit: 6, title: "Vietnamese lifestyle: then and now", topicVi: "Lối sống Việt xưa & nay", grammar: ["Verbs + to-infinitive / V-ing"] },
    { unit: 7, title: "Natural wonders of the world", topicVi: "Kỳ quan thiên nhiên thế giới", grammar: ["Reported speech: Yes/No questions"] },
    { unit: 8, title: "Tourism", topicVi: "Du lịch", grammar: ["Relative clauses"] },
    { unit: 9, title: "World Englishes", topicVi: "Tiếng Anh trên thế giới", grammar: ["Defining relative clauses"] },
    { unit: 10, title: "Planet Earth", topicVi: "Trái Đất", grammar: ["Non-defining relative clauses"] },
    { unit: 11, title: "Electronic devices", topicVi: "Thiết bị điện tử", grammar: ["suggest / advise / recommend + V-ing / should-clause"] },
    { unit: 12, title: "Career choices", topicVi: "Chọn nghề", grammar: ["Clauses of concession", "Clauses of result", "Clauses of reason"] },
  ],
};

export const CURRICULUM_SOURCES = ["vietjack.com", "langmaster.edu.vn", "prepedu.com", "loigiaihay.com"];

/** "G8-U9" → { grade: 8, unit: {...} } */
export function parseCurriculumRef(ref: string | null | undefined) {
  const m = ref?.match(/^G([6-9])-U(\d{1,2})$/);
  if (!m) return null;
  const grade = Number(m[1]) as 6 | 7 | 8 | 9;
  const unit = CURRICULUM[grade].find((u) => u.unit === Number(m[2]));
  return unit ? { grade, unit, label: `Lớp ${grade} • Unit ${unit.unit}: ${unit.title}` } : null;
}

/** Cấu trúc đề HSG 4 phần. */
export const EXAM_PARTS = [
  { key: "LISTENING", vi: "Nghe", en: "Listening" },
  { key: "LANGUAGE", vi: "Kiến thức ngôn ngữ", en: "Language focus" },
  { key: "READING", vi: "Đọc", en: "Reading" },
  { key: "WRITING", vi: "Viết", en: "Writing" },
] as const;
export type ExamPart = (typeof EXAM_PARTS)[number]["key"];
export const PART_LABEL: Record<string, string> = Object.fromEntries(EXAM_PARTS.map((p) => [p.key, `${p.vi} (${p.en})`]));
