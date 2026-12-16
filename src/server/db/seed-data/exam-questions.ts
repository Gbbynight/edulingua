/**
 * Đề mẫu đủ 4 phần (Nghe – Kiến thức ngôn ngữ – Đọc – Viết) do nhóm phát triển
 * TỰ BIÊN SOẠN, bám khung chương trình (mã Unit, vd "G8-U9"). Không sao chép
 * đề thi, sách giáo khoa hay tài liệu có bản quyền. Trạng thái: chờ giáo viên rà soát.
 * Quy ước: **chữ** = phần gạch chân. Bài đọc dạng điền từ dùng (1), (2)… trong passage.
 */
export type SeedQuestion = {
  section: string;
  skill: string;
  type: "MCQ" | "TEXT" | "ESSAY";
  prompt: string;
  options?: string[];
  correctIndex?: number;
  accepted?: string[];
  explanationVi: string;
  curriculumRef?: string;
  points?: number;
  rubric?: string;
};
export type SeedGroup = {
  part: "LISTENING" | "LANGUAGE" | "READING" | "WRITING";
  title: string;
  instructions: string;
  passage?: string;
  transcript?: string;
  audioUrl?: string;
  maxPlays?: number;
  questions: SeedQuestion[];
};

const PRON = "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.";
const STRESS = "Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.";
const TF = ["True", "False"];

export const EXAM_CONTENT: Record<string, SeedGroup[]> = {
  "HSG6-01": [
    {
      part: "LISTENING",
      title: "Part 1. A new school",
      instructions: "Nghe đoạn hội thoại giữa Anna và Minh trong ngày đầu tiên ở trường mới (được nghe tối đa 2 lần), chọn đáp án đúng.",
      maxPlays: 2,
      transcript: [
        "Anna: Hi, I'm Anna. Is this your first day at Green Valley School?",
        "Minh: Yes, it is. I'm Minh. I'm in class 6B.",
        "Anna: Me too! Do you like our new school?",
        "Minh: Yes, I do. The classrooms are big, and there is a nice library next to the gym.",
        "Anna: What is your favourite subject?",
        "Minh: I love science. We have science on Tuesdays and Thursdays. How about you?",
        "Anna: My favourite subject is art. I usually draw pictures after school.",
        "Minh: Do you walk to school?",
        "Anna: No, I don't. My dad takes me to school by motorbike. And you?",
        "Minh: I ride my bike. It only takes ten minutes.",
      ].join("\n"),
      questions: [
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "Which class is Minh in?", options: ["6A", "6B", "6C", "7B"], correctIndex: 1, explanationVi: "Minh nói: “I'm in class 6B.”", curriculumRef: "G6-U1" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "Where is the library?", options: ["next to the gym", "next to the canteen", "behind the classrooms", "opposite the gym"], correctIndex: 0, explanationVi: "“there is a nice library next to the gym.”", curriculumRef: "G6-U2" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "What is Minh's favourite subject?", options: ["art", "maths", "science", "English"], correctIndex: 2, explanationVi: "Minh: “I love science.” – art là môn yêu thích của Anna.", curriculumRef: "G6-U1" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "When does Minh have science?", options: ["on Mondays and Wednesdays", "on Tuesdays and Thursdays", "every day", "on Fridays"], correctIndex: 1, explanationVi: "“We have science on Tuesdays and Thursdays.”", curriculumRef: "G6-U1" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "How does Minh go to school?", options: ["by bike", "on foot", "by motorbike", "by bus"], correctIndex: 0, explanationVi: "Minh: “I ride my bike.” – Anna mới là người đi xe máy với bố.", curriculumRef: "G6-U1" },
      ],
    },
    {
      part: "LANGUAGE",
      title: "Part 2. Pronunciation & stress",
      instructions: "Chọn đáp án A, B, C hoặc D.",
      questions: [
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["h**ea**lth", "br**ea**d", "m**ea**t", "h**ea**vy"], correctIndex: 2, explanationVi: "meat /miːt/ có “ea” đọc /iː/; health /helθ/, bread /bred/, heavy /ˈhevi/ đọc /e/." },
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["want**ed**", "need**ed**", "play**ed**", "visit**ed**"], correctIndex: 2, explanationVi: "Đuôi -ed sau âm /t/, /d/ đọc /ɪd/ (wanted, needed, visited). played kết thúc bằng nguyên âm nên -ed đọc /d/.", curriculumRef: "G6-U8" },
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["book**s**", "map**s**", "pen**s**", "cat**s**"], correctIndex: 2, explanationVi: "Đuôi -s sau âm vô thanh /k/, /p/, /t/ đọc /s/. pens kết thúc bằng âm hữu thanh /n/ nên đọc /z/.", curriculumRef: "G6-U2" },
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["**th**ink", "**th**ree", "**th**ey", "**th**ank"], correctIndex: 2, explanationVi: "they /ðeɪ/ có “th” hữu thanh /ð/; think, three, thank có “th” vô thanh /θ/.", curriculumRef: "G6-U7" },
        { section: "Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["teacher", "student", "machine", "picture"], correctIndex: 2, explanationVi: "machine /məˈʃiːn/ nhấn âm tiết 2; teacher, student, picture nhấn âm tiết 1." },
        { section: "Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["family", "holiday", "important", "beautiful"], correctIndex: 2, explanationVi: "important /ɪmˈpɔːtnt/ nhấn âm tiết 2; family, holiday, beautiful nhấn âm tiết 1." },
      ],
    },
    {
      part: "LANGUAGE",
      title: "Part 3. Vocabulary & grammar",
      instructions: "Chọn đáp án đúng để hoàn thành câu.",
      questions: [
        { section: "Từ vựng & Ngữ pháp", skill: "Vocabulary", type: "MCQ", prompt: "We wear our school ___ on Mondays.", options: ["uniform", "clothes", "hat", "dress"], correctIndex: 0, explanationVi: "school uniform = đồng phục học sinh.", curriculumRef: "G6-U1" },
        { section: "Từ vựng & Ngữ pháp", skill: "Vocabulary", type: "MCQ", prompt: "Maths is my favourite ___.", options: ["class", "subject", "lesson", "book"], correctIndex: 1, explanationVi: "subject = môn học.", curriculumRef: "G6-U1" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "She ___ to school by bike every day.", options: ["go", "goes", "going", "is go"], correctIndex: 1, explanationVi: "Hiện tại đơn diễn tả thói quen (every day); chủ ngữ ngôi 3 số ít → goes.", curriculumRef: "G6-U1" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "There ___ forty students in my class.", options: ["is", "are", "be", "am"], correctIndex: 1, explanationVi: "There are + danh từ số nhiều.", curriculumRef: "G6-U2" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "Look! The children ___ football in the playground.", options: ["play", "plays", "are playing", "played"], correctIndex: 2, explanationVi: "“Look!” báo hiệu hành động đang diễn ra → hiện tại tiếp diễn: are playing.", curriculumRef: "G6-U3" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "Ha Noi is ___ than Hue.", options: ["big", "bigger", "biggest", "more big"], correctIndex: 1, explanationVi: "So sánh hơn của tính từ ngắn: big → bigger (nhân đôi g).", curriculumRef: "G6-U4" },
      ],
    },
    {
      part: "LANGUAGE",
      title: "Part 4. Word form",
      instructions: "Viết dạng đúng của từ in hoa trong ngoặc.",
      questions: [
        { section: "Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "Fruit is a (HEALTH) ___ snack.", accepted: ["healthy"], explanationVi: "Trước danh từ “snack” cần tính từ: health (n) → healthy (adj).", curriculumRef: "G6-U6" },
        { section: "Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "My brother is good at (SWIM) ___.", accepted: ["swimming"], explanationVi: "Sau giới từ “at” dùng V-ing: swim → swimming (nhân đôi m).", curriculumRef: "G6-U8" },
      ],
    },
    {
      part: "READING",
      title: "Part 5. Reading – My neighbourhood",
      instructions: "Đọc đoạn văn và chọn đáp án đúng (câu cuối chọn True/False).",
      passage: [
        "My name is Lan and I live in a small town near the sea. My neighbourhood is quiet and friendly. There is a park at the end of my street, and many children play there in the afternoon. Next to the park, there is a small market. My mum buys fresh fish and vegetables there every morning.",
        "My school is about one kilometre from my house, so I usually walk there with my best friend, Hoa. I like my neighbourhood because the people are kind and the air is fresh. However, the streets are narrow, and there isn't a cinema, so we sometimes go to the city at weekends to watch films.",
      ].join("\n\n"),
      questions: [
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "Where does Lan live?", options: ["in a big city", "in a small town near the sea", "in a village in the mountains", "near a river"], correctIndex: 1, explanationVi: "Câu đầu: “I live in a small town near the sea.”", curriculumRef: "G6-U4" },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "What is next to the park?", options: ["Lan's school", "a cinema", "a small market", "a hospital"], correctIndex: 2, explanationVi: "“Next to the park, there is a small market.”", curriculumRef: "G6-U2" },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "How does Lan go to school?", options: ["She walks.", "She goes by bike.", "She goes by bus.", "Her mum drives her."], correctIndex: 0, explanationVi: "“I usually walk there with my best friend, Hoa.”" },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "Why does Lan sometimes go to the city at weekends?", options: ["to buy fish", "to watch films", "to visit Hoa", "to go to school"], correctIndex: 1, explanationVi: "“there isn't a cinema, so we sometimes go to the city at weekends to watch films.”" },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "The streets in Lan's neighbourhood are wide.", options: TF, correctIndex: 1, explanationVi: "Sai – bài viết nói “the streets are narrow” (hẹp).", curriculumRef: "G6-U4" },
      ],
    },
    {
      part: "WRITING",
      title: "Part 6. Sentence transformation",
      instructions: "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ gõ phần còn thiếu sau phần gợi ý.",
      questions: [
        { section: "Viết lại câu", skill: "Writing", type: "TEXT", prompt: "Nam is taller than Minh.\n→ Minh is …", accepted: ["shorter than Nam", "shorter than nam is", "not as tall as Nam", "not so tall as Nam"], explanationVi: "Đảo so sánh: Minh is shorter than Nam / Minh is not as tall as Nam.", curriculumRef: "G6-U4" },
        { section: "Viết lại câu", skill: "Writing", type: "TEXT", prompt: "There are four rooms in my house.\n→ My house …", accepted: ["has four rooms", "has 4 rooms"], explanationVi: "There are + N in my house = My house has + N.", curriculumRef: "G6-U2" },
        { section: "Viết lại câu", skill: "Writing", type: "TEXT", prompt: "What about going to the cinema?\n→ Let's …", accepted: ["go to the cinema"], explanationVi: "What about + V-ing? = Let's + V (nguyên mẫu)." },
      ],
    },
    {
      part: "WRITING",
      title: "Part 7. Paragraph writing",
      instructions: "Viết một đoạn văn ngắn theo yêu cầu. Giáo viên chấm phần này.",
      questions: [
        {
          section: "Viết đoạn văn", skill: "Writing", type: "ESSAY", points: 5, curriculumRef: "G6-U1",
          prompt: "Write a paragraph (60–80 words) about your new school. You can write about: its name and location, your classes and teachers, your favourite subject, and what you like about it.",
          explanationVi: "Gợi ý dàn ý: (1) giới thiệu tên trường, vị trí; (2) lớp học, thầy cô, bạn bè; (3) môn học yêu thích và lý do; (4) cảm nghĩ. Dùng thì hiện tại đơn và trạng từ tần suất.",
          rubric: "Nội dung đủ ý (2đ) • Bố cục, liên kết câu (1đ) • Từ vựng phù hợp (1đ) • Ngữ pháp, chính tả (1đ)",
        },
      ],
    },
  ],

  "HSG8-01": [
    {
      part: "LISTENING",
      title: "Part 1. A school recycling project",
      instructions: "Nghe cuộc trò chuyện giữa Nam và cô Hoa về dự án tái chế của lớp (được nghe tối đa 2 lần), chọn đáp án đúng.",
      maxPlays: 2,
      transcript: [
        "Ms Hoa: Good morning, Nam. Are you ready to tell me about your group's recycling project?",
        "Nam: Yes, Ms Hoa. We started it three weeks ago. Every Friday afternoon, we collect paper and plastic bottles from all the classrooms.",
        "Ms Hoa: How much have you collected so far?",
        "Nam: About forty kilograms of paper and two hundred bottles. We sell them to a recycling shop near the market.",
        "Ms Hoa: That's great. What do you do with the money?",
        "Nam: We are going to buy new books for the school library. Our goal is to buy fifty books by the end of the term.",
        "Ms Hoa: Do you have any problems?",
        "Nam: Yes. Some students still throw bottles in the normal bins, so we have to sort the rubbish again. We plan to make colourful posters to remind them.",
        "Ms Hoa: Good idea. I'll ask the head teacher to talk about your project at the Monday flag ceremony.",
        "Nam: Thank you, Ms Hoa!",
      ].join("\n"),
      questions: [
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "When does the group collect paper and bottles?", options: ["every Monday morning", "every Friday afternoon", "every day after school", "at weekends"], correctIndex: 1, explanationVi: "“Every Friday afternoon, we collect paper and plastic bottles…”", curriculumRef: "G8-U7" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "How many bottles have they collected so far?", options: ["40", "50", "200", "400"], correctIndex: 2, explanationVi: "“About forty kilograms of paper and two hundred bottles.” – 40 là số kg giấy, 50 là số sách.", curriculumRef: "G8-U7" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "What will they buy with the money?", options: ["new bins", "posters", "books for the school library", "sports equipment"], correctIndex: 2, explanationVi: "“We are going to buy new books for the school library.”", curriculumRef: "G8-U7" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "What problem does the group have?", options: ["Nobody gives them paper.", "The recycling shop is closed.", "Some students put bottles in the normal bins.", "They don't have enough members."], correctIndex: 2, explanationVi: "“Some students still throw bottles in the normal bins…”", curriculumRef: "G8-U7" },
        { section: "Nghe", skill: "Listening", type: "MCQ", prompt: "What will Ms Hoa do?", options: ["ask the head teacher to talk about the project", "buy fifty books", "make posters", "sell the bottles"], correctIndex: 0, explanationVi: "“I'll ask the head teacher to talk about your project at the Monday flag ceremony.”", curriculumRef: "G8-U6" },
      ],
    },
    {
      part: "LANGUAGE",
      title: "Part 2. Pronunciation & stress",
      instructions: "Chọn đáp án A, B, C hoặc D.",
      questions: [
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["decid**ed**", "laugh**ed**", "watch**ed**", "stopp**ed**"], correctIndex: 0, explanationVi: "decided: -ed sau /d/ đọc /ɪd/. laughed /f/, watched /tʃ/, stopped /p/ là âm vô thanh nên -ed đọc /t/." },
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["**ch**emistry", "**ch**aracter", "**ch**ange", "s**ch**ool"], correctIndex: 2, explanationVi: "change /tʃeɪndʒ/ đọc /tʃ/; chemistry, character, school có “ch” đọc /k/." },
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["c**ou**ntry", "t**ou**ch", "en**ou**gh", "m**ou**se"], correctIndex: 3, explanationVi: "mouse /maʊs/ đọc /aʊ/; country, touch, enough đọc /ʌ/." },
        { section: "Ngữ âm", skill: "Pronunciation", type: "MCQ", prompt: PRON, options: ["c**o**mfortable", "m**o**ther", "w**o**nder", "h**o**liday"], correctIndex: 3, explanationVi: "holiday /ˈhɒlədeɪ/ đọc /ɒ/; comfortable, mother, wonder có “o” đọc /ʌ/." },
        { section: "Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["environment", "technology", "competition", "community"], correctIndex: 2, explanationVi: "competition /ˌkɒmpəˈtɪʃn/ nhấn âm tiết 3; các từ còn lại nhấn âm tiết 2." },
        { section: "Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["receive", "prefer", "offer", "decide"], correctIndex: 2, explanationVi: "offer /ˈɒfə(r)/ nhấn âm tiết 1; receive, prefer, decide nhấn âm tiết 2." },
        { section: "Trọng âm", skill: "Stress", type: "MCQ", prompt: STRESS, options: ["volunteer", "engineer", "interview", "Vietnamese"], correctIndex: 2, explanationVi: "interview /ˈɪntəvjuː/ nhấn âm tiết 1; đuôi -eer, -ese nhận trọng âm." },
      ],
    },
    {
      part: "LANGUAGE",
      title: "Part 3. Vocabulary & grammar",
      instructions: "Chọn đáp án đúng để hoàn thành câu.",
      questions: [
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "I enjoy ___ my grandparents in the countryside at weekends.", options: ["visit", "to visiting", "visiting", "visited"], correctIndex: 2, explanationVi: "enjoy + V-ing: enjoy visiting.", curriculumRef: "G8-U1" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "City life is noisy, but people in the countryside live more ___.", options: ["peaceful", "peacefully", "peace", "most peaceful"], correctIndex: 1, explanationVi: "Bổ nghĩa cho động từ “live” cần trạng từ; so sánh hơn của trạng từ dài: more peacefully.", curriculumRef: "G8-U2" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "While we ___ dinner, the storm suddenly hit our village.", options: ["had", "were having", "are having", "have"], correctIndex: 1, explanationVi: "Hành động đang diễn ra (quá khứ tiếp diễn) thì hành động khác xen vào (quá khứ đơn).", curriculumRef: "G8-U9" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "If we plant more trees, the air ___ cleaner.", options: ["is", "will be", "would be", "was"], correctIndex: 1, explanationVi: "Câu điều kiện loại 1: If + hiện tại đơn, S + will + V.", curriculumRef: "G8-U6" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "Lan said that she ___ a new smartphone the week before.", options: ["buys", "has bought", "had bought", "will buy"], correctIndex: 2, explanationVi: "Câu tường thuật lùi thì: quá khứ đơn → quá khứ hoàn thành; “last week” → “the week before”.", curriculumRef: "G8-U11" },
        { section: "Từ vựng & Ngữ pháp", skill: "Grammar", type: "MCQ", prompt: "The students asked the scientist ___ life on Mars.", options: ["if there was", "is there", "was there", "if was there"], correctIndex: 0, explanationVi: "Tường thuật câu hỏi Yes/No: asked + if/whether + S + V (không đảo ngữ).", curriculumRef: "G8-U12" },
        { section: "Từ vựng & Ngữ pháp", skill: "Vocabulary", type: "MCQ", prompt: "We should reduce our carbon ___ by cycling to school.", options: ["footprint", "footstep", "fingerprint", "footnote"], correctIndex: 0, explanationVi: "carbon footprint = dấu chân carbon.", curriculumRef: "G8-U7" },
      ],
    },
    {
      part: "LANGUAGE",
      title: "Part 4. Word form & error identification",
      instructions: "Câu 1–3: viết dạng đúng của từ in hoa. Câu 4–5: chọn phần có lỗi sai.",
      questions: [
        { section: "Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "The (POLLUTE) ___ of the river is getting worse.", accepted: ["pollution"], explanationVi: "Sau “the”, trước “of” cần danh từ: pollution.", curriculumRef: "G8-U7" },
        { section: "Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "It is important to keep a (BALANCE) ___ diet.", accepted: ["balanced"], explanationVi: "Trước danh từ “diet” cần tính từ: a balanced diet.", curriculumRef: "G8-U6" },
        { section: "Dạng đúng của từ", skill: "Word form", type: "TEXT", prompt: "The (TRADITION) ___ costume of the Hmong people is very colourful.", accepted: ["traditional"], explanationVi: "Trước danh từ “costume” cần tính từ: tradition → traditional.", curriculumRef: "G8-U4" },
        { section: "Tìm lỗi sai", skill: "Grammar", type: "MCQ", prompt: "Chọn phần có lỗi sai: “She **has lived** (A) here **since** (B) **five years** (C) and she **loves** (D) it.”", options: ["A. has lived", "B. since", "C. five years", "D. loves"], correctIndex: 1, explanationVi: "“five years” là khoảng thời gian → dùng for." },
        { section: "Tìm lỗi sai", skill: "Grammar", type: "MCQ", prompt: "Chọn phần có lỗi sai: “**While** (A) I **walked** (B) home, it **started** (C) **to rain** (D).”", options: ["A. While", "B. walked", "C. started", "D. to rain"], correctIndex: 1, explanationVi: "Hành động đang diễn ra khi hành động khác xen vào → quá khứ tiếp diễn: was walking.", curriculumRef: "G8-U9" },
      ],
    },
    {
      part: "READING",
      title: "Part 5. Reading – Preparing for typhoons",
      instructions: "Đọc bài và chọn đáp án đúng (câu cuối chọn True/False).",
      passage: [
        "Typhoons often hit the central coast of Viet Nam between September and November. A typhoon is a powerful storm with strong winds and heavy rain, and it can cause floods and landslides. Although we cannot stop typhoons, we can reduce the damage they cause.",
        "Before a typhoon arrives, families should listen to the weather forecast on the radio or television. They should store enough drinking water, dry food, candles and medicine for at least three days. People who live near rivers or in low areas are often asked to move to schools or community halls, which are safer places.",
        "During the storm, everyone should stay indoors and keep away from windows. It is dangerous to go out to catch fish or to look at the rising water.",
        "After the typhoon, local people and volunteers work together to clean up the streets, repair houses and help families who have lost their homes. Thanks to better warning systems and the spirit of helping one another, fewer people are hurt by typhoons today than in the past.",
      ].join("\n\n"),
      questions: [
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "When do typhoons often hit the central coast of Viet Nam?", options: ["between June and August", "between September and November", "in spring", "all year round"], correctIndex: 1, explanationVi: "Câu đầu bài đọc.", curriculumRef: "G8-U9" },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "Families should store supplies for at least ___.", options: ["one day", "two days", "three days", "a week"], correctIndex: 2, explanationVi: "“…for at least three days.”", curriculumRef: "G8-U9" },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "Where are people in low areas often asked to go?", options: ["to the beach", "to schools or community halls", "to the river", "to the market"], correctIndex: 1, explanationVi: "“…are often asked to move to schools or community halls…”" },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "The word “which” in paragraph 2 refers to ___.", options: ["rivers", "low areas", "schools or community halls", "families"], correctIndex: 2, explanationVi: "“which are safer places” bổ nghĩa cho “schools or community halls”." },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "What is the passage mainly about?", options: ["Typhoons only happen in Viet Nam.", "How people prepare for and recover from typhoons.", "Why fishing is dangerous.", "How to build a strong house."], correctIndex: 1, explanationVi: "Bài đọc đi theo trình tự trước – trong – sau cơn bão." },
        { section: "Đọc hiểu", skill: "Reading", type: "MCQ", prompt: "Fewer people are hurt by typhoons today than in the past.", options: TF, correctIndex: 0, explanationVi: "Đúng – câu cuối bài: “fewer people are hurt by typhoons today than in the past.”" },
      ],
    },
    {
      part: "READING",
      title: "Part 6. Open cloze – Shopping online",
      instructions: "Điền MỘT từ thích hợp vào mỗi chỗ trống (1)–(4).",
      passage:
        "Shopping online is becoming more and more popular (1) ___ teenagers. You can buy almost everything, from clothes (2) ___ books, without leaving your home. However, you should be careful. Some websites sell products of poor quality, (3) ___ you should read the reviews before you buy. You should also never share your password (4) ___ anyone.",
      questions: [
        { section: "Điền từ", skill: "Reading", type: "TEXT", prompt: "(1)", accepted: ["among", "with"], explanationVi: "popular among/with + nhóm người.", curriculumRef: "G8-U8" },
        { section: "Điền từ", skill: "Reading", type: "TEXT", prompt: "(2)", accepted: ["to"], explanationVi: "Cấu trúc from … to … (từ … đến …).", curriculumRef: "G8-U8" },
        { section: "Điền từ", skill: "Reading", type: "TEXT", prompt: "(3)", accepted: ["so"], explanationVi: "Liên từ chỉ kết quả trong câu ghép: …, so … (…, vì vậy …).", curriculumRef: "G8-U3" },
        { section: "Điền từ", skill: "Reading", type: "TEXT", prompt: "(4)", accepted: ["with"], explanationVi: "share something with someone.", curriculumRef: "G8-U8" },
      ],
    },
    {
      part: "WRITING",
      title: "Part 7. Sentence transformation",
      instructions: "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ gõ phần còn thiếu sau phần gợi ý.",
      questions: [
        { section: "Viết lại câu", skill: "Writing", type: "TEXT", prompt: "Mai said, “I am preparing for the English competition.”\n→ Mai said that she …", accepted: ["was preparing for the English competition"], explanationVi: "Tường thuật: am preparing → was preparing; I → she.", curriculumRef: "G8-U11" },
        { section: "Viết lại câu", skill: "Writing", type: "TEXT", prompt: "My brother runs faster than me.\n→ I don't run …", accepted: ["as fast as my brother", "as fast as my brother does", "so fast as my brother", "so fast as my brother does"], explanationVi: "So sánh không bằng: not as + adv + as.", curriculumRef: "G8-U2" },
        { section: "Viết lại câu", skill: "Writing", type: "TEXT", prompt: "Tom asked me, “Do you like living in the countryside?”\n→ Tom asked me …", accepted: ["if I liked living in the countryside", "whether I liked living in the countryside"], explanationVi: "Tường thuật câu hỏi Yes/No: if/whether + S + V lùi thì; you → I.", curriculumRef: "G8-U12" },
      ],
    },
    {
      part: "WRITING",
      title: "Part 8. Paragraph writing",
      instructions: "Viết đoạn văn theo yêu cầu. Giáo viên chấm phần này.",
      questions: [
        {
          section: "Viết đoạn văn", skill: "Writing", type: "ESSAY", points: 5, curriculumRef: "G8-U7",
          prompt: "Write a paragraph (100–120 words) about what students can do to protect the environment at school.",
          explanationVi: "Gợi ý: câu chủ đề → 2–3 việc làm cụ thể (phân loại rác, tiết kiệm điện nước, trồng cây, dùng bình nước cá nhân) kèm lý do/ví dụ → câu kết. Dùng câu phức với mệnh đề thời gian (when, before, after).",
          rubric: "Nội dung đủ ý, có ví dụ (2đ) • Bố cục, liên kết (1đ) • Từ vựng chủ đề môi trường (1đ) • Ngữ pháp, chính tả (1đ)",
        },
      ],
    },
  ],
};
