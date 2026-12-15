/**
 * Câu hỏi mẫu do nhóm phát triển tự biên soạn (không sao chép đề thi/SGK có bản quyền).
 * Trạng thái bộ đề: IN_REVIEW – học sinh làm được ở chế độ "Bản thử nghiệm",
 * giáo viên cần rà soát trước khi xuất bản chính thức.
 * Quy ước: **chữ** = phần gạch chân trong câu hỏi ngữ âm.
 */
export type SeedQuestion = {
  section: string;
  skill: string;
  type: "MCQ" | "TEXT";
  prompt: string;
  options?: string[];
  correctIndex?: number;
  accepted?: string[];
  explanationVi: string;
};

const PRON = "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.";
const STRESS = "Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.";

export const EXAM_QUESTIONS: Record<string, SeedQuestion[]> = {
  "HSG6-01": [
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["h**ea**lth", "br**ea**d", "m**ea**t", "h**ea**vy"], correctIndex: 2,
      explanationVi: "meat /miːt/ có “ea” đọc /iː/; health /helθ/, bread /bred/, heavy /ˈhevi/ đọc /e/." },
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["want**ed**", "need**ed**", "play**ed**", "visit**ed**"], correctIndex: 2,
      explanationVi: "Đuôi -ed sau âm /t/, /d/ đọc /ɪd/ (wanted, needed, visited). played kết thúc bằng nguyên âm nên -ed đọc /d/." },
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["book**s**", "map**s**", "pen**s**", "cat**s**"], correctIndex: 2,
      explanationVi: "Đuôi -s sau âm vô thanh /k/, /p/, /t/ đọc /s/. pens kết thúc bằng âm hữu thanh /n/ nên đọc /z/." },
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["**th**ink", "**th**ree", "**th**ey", "**th**ank"], correctIndex: 2,
      explanationVi: "they /ðeɪ/ có “th” hữu thanh /ð/; think, three, thank có “th” vô thanh /θ/." },
    { section: "II. Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["teacher", "student", "machine", "picture"], correctIndex: 2,
      explanationVi: "machine /məˈʃiːn/ nhấn âm tiết 2; teacher, student, picture nhấn âm tiết 1." },
    { section: "II. Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["family", "holiday", "important", "beautiful"], correctIndex: 2,
      explanationVi: "important /ɪmˈpɔːtnt/ nhấn âm tiết 2; family, holiday, beautiful nhấn âm tiết 1." },
    { section: "III. Từ vựng & Ngữ pháp", skill: "Vocabulary", type: "MCQ", prompt: "We wear our school ___ on Mondays.", options: ["uniform", "clothes", "hat", "dress"], correctIndex: 0,
      explanationVi: "school uniform = đồng phục học sinh – cụm từ cố định." },
    { section: "III. Từ vựng & Ngữ pháp", skill: "Vocabulary", type: "MCQ", prompt: "Maths is my favourite ___.", options: ["class", "subject", "lesson", "book"], correctIndex: 1,
      explanationVi: "subject = môn học. “favourite subject” là cách nói tự nhiên về môn học yêu thích." },
    { section: "III. Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "She ___ to school by bike every day.", options: ["go", "goes", "going", "is go"], correctIndex: 1,
      explanationVi: "Hiện tại đơn diễn tả thói quen (every day); chủ ngữ ngôi 3 số ít “she” → động từ thêm -es: goes." },
    { section: "III. Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "There ___ forty students in my class.", options: ["is", "are", "be", "am"], correctIndex: 1,
      explanationVi: "There + are + danh từ số nhiều (forty students)." },
    { section: "IV. Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "Fruit is a (HEALTH) ___ snack.", accepted: ["healthy"],
      explanationVi: "Trước danh từ “snack” cần tính từ: health (n) → healthy (adj)." },
    { section: "IV. Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "My brother is good at (SWIM) ___.", accepted: ["swimming"],
      explanationVi: "Sau giới từ “at” dùng V-ing: swim → swimming (nhân đôi m)." },
  ],
  "HSG8-01": [
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["decid**ed**", "laugh**ed**", "watch**ed**", "stopp**ed**"], correctIndex: 0,
      explanationVi: "decided: -ed sau /d/ đọc /ɪd/. laughed /f/, watched /tʃ/, stopped /p/ là âm vô thanh nên -ed đọc /t/." },
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["**ch**emistry", "**ch**aracter", "**ch**ange", "s**ch**ool"], correctIndex: 2,
      explanationVi: "change /tʃeɪndʒ/ đọc /tʃ/; chemistry, character, school có “ch” đọc /k/." },
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["c**ou**ntry", "t**ou**ch", "en**ou**gh", "m**ou**se"], correctIndex: 3,
      explanationVi: "mouse /maʊs/ đọc /aʊ/; country /ˈkʌntri/, touch /tʌtʃ/, enough /ɪˈnʌf/ đọc /ʌ/." },
    { section: "I. Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["c**o**mfortable", "m**o**ther", "w**o**nder", "h**o**liday"], correctIndex: 3,
      explanationVi: "holiday /ˈhɒlədeɪ/ đọc /ɒ/; comfortable, mother, wonder có “o” đọc /ʌ/." },
    { section: "II. Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["environment", "technology", "competition", "community"], correctIndex: 2,
      explanationVi: "competition /ˌkɒmpəˈtɪʃn/ nhấn âm tiết 3 (đuôi -tion nhấn ngay trước nó); environment, technology, community nhấn âm tiết 2." },
    { section: "II. Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["receive", "prefer", "offer", "decide"], correctIndex: 2,
      explanationVi: "offer /ˈɒfə(r)/ nhấn âm tiết 1; receive, prefer, decide là động từ 2 âm tiết nhấn âm tiết 2." },
    { section: "II. Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["volunteer", "engineer", "interview", "Vietnamese"], correctIndex: 2,
      explanationVi: "interview /ˈɪntəvjuː/ nhấn âm tiết 1; đuôi -eer, -ese nhận trọng âm: volunteer, engineer, Vietnamese." },
    { section: "III. Tìm lỗi sai", skill: "Grammar", type: "MCQ", prompt: "Chọn phần có lỗi sai: “She **has lived** (A) here **since** (B) **five years** (C) and she **loves** (D) it.”", options: ["A. has lived", "B. since", "C. five years", "D. loves"], correctIndex: 1,
      explanationVi: "“five years” là một khoảng thời gian → dùng for, không dùng since. Sửa: for five years." },
    { section: "III. Tìm lỗi sai", skill: "Grammar", type: "MCQ", prompt: "Chọn phần có lỗi sai: “If I **were** (A) you, I **will take** (B) the bus **to** (C) school **every** (D) day.”", options: ["A. were", "B. will take", "C. to", "D. every"], correctIndex: 1,
      explanationVi: "Câu điều kiện loại 2 (If I were you) → mệnh đề chính dùng would + V: would take." },
    { section: "IV. Từ vựng", skill: "Vocabulary", type: "MCQ", prompt: "We should reduce our carbon ___ by cycling to school.", options: ["footprint", "footstep", "fingerprint", "footnote"], correctIndex: 0,
      explanationVi: "carbon footprint = dấu chân carbon (lượng khí thải do một người tạo ra)." },
    { section: "V. Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "The (POLLUTE) ___ of the river is getting worse.", accepted: ["pollution"],
      explanationVi: "Sau “the” và trước “of” cần danh từ: pollute (v) → pollution (n)." },
    { section: "V. Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "It is important to keep a (BALANCE) ___ diet.", accepted: ["balanced"],
      explanationVi: "Trước danh từ “diet” cần tính từ: a balanced diet = chế độ ăn cân bằng." },
  ],
};
