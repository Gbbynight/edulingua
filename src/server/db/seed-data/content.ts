import type { VocabItem } from "../schema";

/**
 * Học liệu khởi tạo theo BRD mục 3.3 (3 chủ đề luyện nói) và 4.1 (kho truyện).
 * Từ vựng/cụm từ lấy đúng danh mục BRD; IPA & nghĩa do nhóm phát triển biên
 * soạn → trạng thái IN_REVIEW, chờ giáo viên rà soát chuyên môn.
 */
export const SPEAKING_TOPICS: {
  slug: string;
  titleEn: string;
  titleVi: string;
  descriptionVi: string;
  imageKey: string;
  levels: { band: "A1_A2" | "B1_B2" | "C1_C2"; focusVi: string; inMvp: boolean; vocabulary: VocabItem[] }[];
}[] = [
  {
    slug: "technology-study-habits",
    titleEn: "Technology & Study Habits",
    titleVi: "Công nghệ & Thói quen học tập",
    descriptionVi: "Nói về thiết bị công nghệ khi học, lợi ích – tác hại và cách tự kiểm soát xao nhãng.",
    imageKey: "topic-technology",
    levels: [
      {
        band: "A1_A2",
        inMvp: true,
        focusVi: "Kể tên thiết bị công nghệ hay dùng khi học (smartphone, laptop), thời gian sử dụng và lợi ích cơ bản.",
        vocabulary: [
          { term: "laptop", ipa: "/ˈlæptɒp/", meaningVi: "máy tính xách tay" },
          { term: "smartphone", ipa: "/ˈsmɑːtfəʊn/", meaningVi: "điện thoại thông minh" },
          { term: "study online", ipa: "/ˈstʌdi ˌɒnˈlaɪn/", meaningVi: "học trực tuyến" },
          { term: "search information", ipa: "/sɜːtʃ ˌɪnfəˈmeɪʃn/", meaningVi: "tìm kiếm thông tin" },
          { term: "practise listening skills", ipa: "/ˈpræktɪs ˈlɪsənɪŋ skɪlz/", meaningVi: "luyện kỹ năng nghe" },
        ],
      },
      {
        band: "B1_B2",
        inMvp: true,
        focusVi: "Thảo luận tác động hai mặt của AI và thiết bị thông minh trong giáo dục; đề xuất giải pháp kiểm soát xao nhãng.",
        vocabulary: [
          { term: "double-edged sword", ipa: "/ˌdʌbl ˈedʒd sɔːd/", meaningVi: "con dao hai lưỡi" },
          { term: "digital distraction", ipa: "/ˌdɪdʒɪtl dɪˈstrækʃn/", meaningVi: "sự xao nhãng do thiết bị số" },
          { term: "self-discipline", ipa: "/ˌself ˈdɪsəplɪn/", meaningVi: "tính tự giác, kỷ luật bản thân" },
          { term: "leverage technology effectively", ipa: "/ˈliːvərɪdʒ tekˈnɒlədʒi ɪˈfektɪvli/", meaningVi: "tận dụng công nghệ hiệu quả" },
        ],
      },
      {
        band: "C1_C2",
        inMvp: false,
        focusVi: "Phân tích chiều sâu tác động của AI đến tư duy phản biện và đạo đức trong nghiên cứu học thuật (giai đoạn mở rộng).",
        vocabulary: [
          { term: "cognitive reliance", ipa: "/ˈkɒɡnətɪv rɪˈlaɪəns/", meaningVi: "sự phụ thuộc về nhận thức" },
          { term: "academic integrity", ipa: "/ˌækəˈdemɪk ɪnˈteɡrəti/", meaningVi: "liêm chính học thuật" },
          { term: "algorithmic bias", ipa: "/ˌælɡəˈrɪðmɪk ˈbaɪəs/", meaningVi: "thiên lệch thuật toán" },
          { term: "paradigm shift in education", ipa: "/ˈpærədaɪm ʃɪft ɪn ˌedʒuˈkeɪʃn/", meaningVi: "sự thay đổi mô hình giáo dục" },
        ],
      },
    ],
  },
  {
    slug: "environment-green-living",
    titleEn: "Environment & Green Living",
    titleVi: "Môi trường & Sống xanh",
    descriptionVi: "Nói về việc làm bảo vệ môi trường hằng ngày, hậu quả ô nhiễm và lối sống bền vững.",
    imageKey: "topic-environment",
    levels: [
      {
        band: "A1_A2",
        inMvp: true,
        focusVi: "Nêu các việc làm đơn giản hằng ngày bảo vệ môi trường ở trường học/gia đình.",
        vocabulary: [
          { term: "turn off lights", ipa: "/tɜːn ɒf laɪts/", meaningVi: "tắt đèn" },
          { term: "save water", ipa: "/seɪv ˈwɔːtə(r)/", meaningVi: "tiết kiệm nước" },
          { term: "pick up trash", ipa: "/pɪk ʌp træʃ/", meaningVi: "nhặt rác" },
          { term: "recycle bins", ipa: "/ˌriːˈsaɪkl bɪnz/", meaningVi: "thùng rác tái chế" },
          { term: "raise environmental awareness", ipa: "/reɪz ɪnˌvaɪrənˈmentl əˈweənəs/", meaningVi: "nâng cao nhận thức về môi trường" },
        ],
      },
      {
        band: "B1_B2",
        inMvp: true,
        focusVi: "Phân tích hậu quả ô nhiễm và biến đổi khí hậu; đề xuất chính sách sống xanh bền vững cho thế hệ trẻ.",
        vocabulary: [
          { term: "carbon footprint", ipa: "/ˌkɑːbən ˈfʊtprɪnt/", meaningVi: "dấu chân carbon" },
          { term: "eco-friendly habits", ipa: "/ˌiːkəʊ ˈfrendli ˈhæbɪts/", meaningVi: "thói quen thân thiện với môi trường" },
          { term: "sustainable development", ipa: "/səˈsteɪnəbl dɪˈveləpmənt/", meaningVi: "phát triển bền vững" },
          { term: "combat climate change", ipa: "/ˈkɒmbæt ˈklaɪmət tʃeɪndʒ/", meaningVi: "chống biến đổi khí hậu" },
        ],
      },
      {
        band: "C1_C2",
        inMvp: false,
        focusVi: "Tranh luận về trách nhiệm của các tập đoàn công nghiệp đối với khủng hoảng sinh thái toàn cầu (giai đoạn mở rộng).",
        vocabulary: [
          { term: "ecological footprint", ipa: "/ˌiːkəˈlɒdʒɪkl ˈfʊtprɪnt/", meaningVi: "dấu chân sinh thái" },
          { term: "greenwashing", ipa: "/ˈɡriːnwɒʃɪŋ/", meaningVi: "tẩy xanh (quảng cáo xanh giả tạo)" },
          { term: "environmental stewardship", ipa: "/ɪnˌvaɪrənˈmentl ˈstjuːədʃɪp/", meaningVi: "trách nhiệm quản lý môi trường" },
          { term: "circular economy", ipa: "/ˈsɜːkjələ(r) ɪˈkɒnəmi/", meaningVi: "kinh tế tuần hoàn" },
        ],
      },
    ],
  },
  {
    slug: "school-life-academic-pressure",
    titleEn: "School Life & Academic Pressure",
    titleVi: "Đời sống học đường & Áp lực học tập",
    descriptionVi: "Giới thiệu trường lớp, môn học yêu thích; chia sẻ cách quản lý thời gian và giải tỏa áp lực thi cử.",
    imageKey: "topic-school-life",
    levels: [
      {
        band: "A1_A2",
        inMvp: true,
        focusVi: "Giới thiệu trường lớp, môn học yêu thích, thời khóa biểu và các hoạt động ngoại khóa.",
        vocabulary: [
          { term: "favourite subject", ipa: "/ˈfeɪvərɪt ˈsʌbdʒɪkt/", meaningVi: "môn học yêu thích" },
          { term: "classmate", ipa: "/ˈklɑːsmeɪt/", meaningVi: "bạn cùng lớp" },
          { term: "school uniform", ipa: "/skuːl ˈjuːnɪfɔːm/", meaningVi: "đồng phục học sinh" },
          { term: "extracurricular activities", ipa: "/ˌekstrəkəˈrɪkjələ(r) ækˈtɪvətiz/", meaningVi: "hoạt động ngoại khóa" },
          { term: "prepare for exams", ipa: "/prɪˈpeə(r) fə(r) ɪɡˈzæmz/", meaningVi: "ôn thi, chuẩn bị cho kỳ thi" },
        ],
      },
      {
        band: "B1_B2",
        inMvp: true,
        focusVi: "Đánh giá thực trạng áp lực thi cử và kỳ vọng từ gia đình; chia sẻ kỹ năng quản lý thời gian và giải tỏa căng thẳng.",
        vocabulary: [
          { term: "academic pressure", ipa: "/ˌækəˈdemɪk ˈpreʃə(r)/", meaningVi: "áp lực học tập" },
          { term: "peer pressure", ipa: "/ˈpɪə ˌpreʃə(r)/", meaningVi: "áp lực từ bạn bè đồng trang lứa" },
          { term: "time management", ipa: "/ˈtaɪm ˌmænɪdʒmənt/", meaningVi: "quản lý thời gian" },
          { term: "achieve work-life balance", ipa: "/əˈtʃiːv ˌwɜːk laɪf ˈbæləns/", meaningVi: "cân bằng học tập và cuộc sống" },
          { term: "high expectations", ipa: "/haɪ ˌekspekˈteɪʃnz/", meaningVi: "kỳ vọng cao" },
        ],
      },
      {
        band: "C1_C2",
        inMvp: false,
        focusVi: "Đề xuất cải cách phương pháp đánh giá giáo dục nhằm giảm áp lực thành tích (giai đoạn mở rộng).",
        vocabulary: [
          { term: "holistic assessment", ipa: "/həʊˈlɪstɪk əˈsesmənt/", meaningVi: "đánh giá toàn diện" },
          { term: "performance anxiety", ipa: "/pəˈfɔːməns æŋˈzaɪəti/", meaningVi: "lo âu về thành tích" },
          { term: "educational reform", ipa: "/ˌedʒuˈkeɪʃənl rɪˈfɔːm/", meaningVi: "cải cách giáo dục" },
          { term: "intrinsic motivation", ipa: "/ɪnˈtrɪnsɪk ˌməʊtɪˈveɪʃn/", meaningVi: "động lực nội tại" },
        ],
      },
    ],
  },
];

/**
 * 5 truyện MVP. Nội dung chính văn + audio sẽ nhập ở Giai đoạn 4 (trạng thái DRAFT).
 * Lưu ý bản quyền: tên "The Boy Who Harnessed the Wind" trong Stitch là hồi ký có
 * bản quyền → thay bằng truyện tự biên soạn "The Windmill Dream".
 */
export const STORIES = [
  {
    slug: "the-clever-crow",
    title: "The Clever Crow",
    titleVi: "Chú quạ thông minh",
    readingLevel: 1,
    cefrRange: "A1–A2",
    targetWords: "150–250",
    summaryVi: "Phỏng theo ngụ ngôn Aesop (phạm vi công cộng): chú quạ khát nước nghĩ ra cách uống nước trong chiếc bình cao.",
    imageKey: "story-clever-crow",
  },
  {
    slug: "green-eco-market",
    title: "Green Eco Market",
    titleVi: "Phiên chợ Xanh",
    readingLevel: 1,
    cefrRange: "A2",
    targetWords: "150–250",
    summaryVi: "Truyện tự biên soạn: lớp 7A tổ chức phiên chợ đổi đồ tái chế để quyên góp cho thư viện trường.",
    imageKey: "story-eco-market",
  },
  {
    slug: "the-secret-of-the-lighthouse",
    title: "The Secret of the Lighthouse",
    titleVi: "Bí mật ngọn hải đăng",
    readingLevel: 2,
    cefrRange: "A2–B1",
    targetWords: "300–450",
    summaryVi: "Truyện tự biên soạn: hai bạn nhỏ trên đảo phát hiện cuốn nhật ký cũ trong ngọn hải đăng bỏ hoang.",
    imageKey: "story-lighthouse",
  },
  {
    slug: "the-windmill-dream",
    title: "The Windmill Dream",
    titleVi: "Giấc mơ cối xay gió",
    readingLevel: 2,
    cefrRange: "B1",
    targetWords: "300–450",
    summaryVi: "Truyện tự biên soạn: cậu học sinh vùng cao tự làm cối xay gió từ phụ tùng xe đạp cũ để thắp sáng góc học tập.",
    imageKey: "story-windmill",
  },
  {
    slug: "the-gift-of-the-magi",
    title: "The Gift of the Magi",
    titleVi: "Món quà của các nhà thông thái",
    readingLevel: 3,
    cefrRange: "B1–B2 (C1 mở rộng)",
    targetWords: "500–700",
    summaryVi: "Trích đoạn phỏng theo truyện ngắn O. Henry (1905, phạm vi công cộng) về món quà Giáng sinh của đôi vợ chồng trẻ.",
    imageKey: "story-gift-magi",
  },
] as const;

/** 10 bộ đề mẫu (khung). Câu hỏi, đáp án, giải thích nhập ở Giai đoạn 4. */
export const EXAM_SETS = [
  { code: "HSG6-01", title: "Đề luyện Lớp 6 – Đề số 1 (Nghe, Kiến thức ngôn ngữ, Đọc, Viết)", grade: 6, skills: ["Listening", "Language", "Reading", "Writing"], difficulty: "THONG_HIEU", durationMinutes: 60, plannedQuestions: 30 },
  { code: "HSG6-02", title: "Đề luyện Lớp 6 – Nghe & Đọc hiểu", grade: 6, skills: ["Listening", "Reading"], difficulty: "THONG_HIEU", durationMinutes: 45, plannedQuestions: 35 },
  { code: "HSG7-01", title: "Đề luyện Lớp 7 – Ngữ pháp trọng tâm", grade: 7, skills: ["Use of English", "Writing"], difficulty: "THONG_HIEU", durationMinutes: 60, plannedQuestions: 45 },
  { code: "HSG7-02", title: "Đề luyện Lớp 7 – 4 kỹ năng tổng hợp", grade: 7, skills: ["Listening", "Reading", "Writing", "Speaking"], difficulty: "VAN_DUNG", durationMinutes: 60, plannedQuestions: 45 },
  { code: "HSG8-01", title: "Đề HSG Lớp 8 – Đề số 1 (Nghe, Kiến thức ngôn ngữ, Đọc, Viết)", grade: 8, skills: ["Listening", "Language", "Reading", "Writing"], difficulty: "VAN_DUNG", durationMinutes: 90, plannedQuestions: 38 },
  { code: "HSG8-02", title: "Đề HSG Lớp 8 – Đọc điền từ & Tìm lỗi sai", grade: 8, skills: ["Reading", "Use of English"], difficulty: "VAN_DUNG", durationMinutes: 60, plannedQuestions: 50 },
  { code: "HSG8-03", title: "Đề HSG Lớp 8 – Cấp Huyện (mô phỏng cấu trúc)", grade: 8, skills: ["Listening", "Reading", "Writing"], difficulty: "VAN_DUNG_CAO", durationMinutes: 120, plannedQuestions: 80 },
  { code: "HSG9-01", title: "Đề HSG Lớp 9 – Viết lại câu & Word form", grade: 9, skills: ["Use of English", "Writing"], difficulty: "VAN_DUNG_CAO", durationMinutes: 90, plannedQuestions: 60 },
  { code: "HSG9-02", title: "Đề HSG Lớp 9 – Cấp Tỉnh (mô phỏng cấu trúc)", grade: 9, skills: ["Listening", "Reading", "Writing", "Speaking"], difficulty: "VAN_DUNG_CAO", durationMinutes: 150, plannedQuestions: 90 },
  { code: "CHUYEN-01", title: "Đề luyện thi vào lớp 10 Chuyên Anh", grade: 9, skills: ["Listening", "Reading", "Writing"], difficulty: "VAN_DUNG_CAO", durationMinutes: 150, plannedQuestions: 90 },
] as const;
