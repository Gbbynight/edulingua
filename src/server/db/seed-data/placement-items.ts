/**
 * Ngân hàng câu kiểm tra đầu vào theo KHỐI (6–9) và ĐỘ KHÓ (1 dễ – 3 khó) – v0.10.1.
 *
 * NGUỒN: bản nháp do AI soạn (quyết định 3B, 18/12/2026). Tất cả nạp vào CSDL ở trạng thái
 * IN_REVIEW (chờ duyệt) và KHÔNG được dùng trong bài kiểm tra cho tới khi giáo viên duyệt
 * ở trang "Ngân hàng câu đầu vào". Từ vựng vẫn sinh tự động từ từ điển (lib/placement.ts).
 * Bài đọc/nghe lấy bối cảnh gần gũi với học sinh THCS vùng miền núi.
 */
import type { PlacementSkill } from "@/lib/placement";

export type BankGroupSeed = {
  key: string;
  grade: number;
  skill: Extract<PlacementSkill, "READING" | "LISTENING">;
  difficulty: 1 | 2 | 3;
  title: string;
  instructions: string;
  passage?: string;
  transcript?: string;
};
export type BankItemSeed = {
  code: string;
  grade: number;
  skill: PlacementSkill;
  difficulty: 1 | 2 | 3;
  kind: "MCQ" | "TEXT";
  prompt: string;
  options?: string[];
  answer: { correctIndex?: number; accepted?: string[] };
  explanationVi: string;
  groupKey?: string;
};

const PRON = "Chọn từ có phần in đậm được phát âm khác các từ còn lại:";
const STRESS = "Chọn từ có trọng âm chính rơi vào âm tiết khác các từ còn lại:";

export const PLACEMENT_GROUPS: BankGroupSeed[] = [
  {
    key: "g6-read",
    grade: 6,
    skill: "READING",
    difficulty: 1,
    title: "Đọc: Một ngày của Linh",
    instructions: "Đọc đoạn văn rồi chọn đáp án đúng.",
    passage:
      "My name is Linh. I am in grade 6. I live in a small village in Lang Son. Every morning, I get up at 5:30 and help my mother feed the chickens. Then I walk to school with my friend Mai. The school is two kilometres from my house. My favourite subject is English because the teacher sings songs with us. After school, I do my homework and play badminton with my brother.",
  },
  {
    key: "g6-listen",
    grade: 6,
    skill: "LISTENING",
    difficulty: 1,
    title: "Nghe: Ở cửa hàng",
    instructions: "Nghe đoạn hội thoại rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.",
    transcript:
      "Shop assistant: Good morning. Can I help you?\nNam: Yes, please. I want a notebook and two pens.\nShop assistant: Here you are. The notebook is fifteen thousand dong, and the pens are five thousand dong each.\nNam: So that's twenty-five thousand dong. Here you are.\nShop assistant: Thank you. Have a nice day!",
  },
  {
    key: "g7-read",
    grade: 7,
    skill: "READING",
    difficulty: 2,
    title: "Đọc: Phiên chợ vùng cao",
    instructions: "Đọc đoạn văn rồi chọn đáp án đúng.",
    passage:
      "Every Sunday, people from the villages around Dong Van go to the market. They start walking very early, some of them before 4 a.m. At the market, they sell vegetables, honey and colourful clothes made by hand. Young people also go there to meet their friends. The market is not only a place for buying and selling; it is also a place where people share news and keep their traditions. Tourists love the market because it is noisy, bright and friendly. However, many old people say the market was even busier twenty years ago.",
  },
  {
    key: "g7-listen",
    grade: 7,
    skill: "LISTENING",
    difficulty: 2,
    title: "Nghe: Kế hoạch cuối tuần",
    instructions: "Nghe đoạn hội thoại rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.",
    transcript:
      "Hoa: What are you going to do this weekend, Tuan?\nTuan: On Saturday morning I'm going to help my grandparents on their farm. In the afternoon I'm going to play football.\nHoa: That sounds fun. Are you free on Sunday?\nTuan: Yes, I am. Why?\nHoa: Our class is going to clean the river bank. Would you like to join us?\nTuan: Sure. What time should we meet?\nHoa: At seven o'clock, in front of the school gate.",
  },
  {
    key: "g8-read",
    grade: 8,
    skill: "READING",
    difficulty: 2,
    title: "Đọc: Homestay trên ruộng bậc thang",
    instructions: "Đọc đoạn văn rồi chọn đáp án đúng.",
    passage:
      "In recent years, more and more tourists have visited the rice terraces in the northern mountains. Many families in the villages have opened homestays. Guests sleep in traditional stilt houses, eat local food and learn how farmers grow rice. This kind of tourism brings extra money to the villagers, so young people do not have to move to big cities to find jobs. However, there are also problems. Some visitors leave rubbish on the paths, and loud music can disturb the quiet life of the village. Local leaders now ask every homestay to teach guests simple rules to protect the environment.",
  },
  {
    key: "g8-listen",
    grade: 8,
    skill: "LISTENING",
    difficulty: 2,
    title: "Nghe: Câu lạc bộ tiếng Anh",
    instructions: "Nghe thông báo rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.",
    transcript:
      "Good afternoon, everyone. The English Club will meet every Thursday from four to five p.m. in Room 12. This term we will practise speaking through games and short plays. At the end of the term, each group will perform a play for the whole school. If you want to join, please write your name on the list at the library before Friday. Membership is free, but please bring a notebook to every meeting.",
  },
  {
    key: "g9-read",
    grade: 9,
    skill: "READING",
    difficulty: 3,
    title: "Đọc: Đèn năng lượng mặt trời",
    instructions: "Đọc đoạn văn rồi chọn đáp án đúng.",
    passage:
      "Until three years ago, students in Pa Vi village did their homework by the light of oil lamps, which were dim and produced smoke. Then a volunteer group installed solar lamps on every house. During the day, small panels on the roofs collect energy from the sun; at night, the lamps provide clean, bright light for about eight hours. Teachers report that students now finish more homework and their marks have improved. The lamps have also reduced the cost of oil for each family. The only difficulty is that, after several cloudy days in a row, the batteries cannot be fully charged, so families have learned to use the light carefully in the rainy season.",
  },
  {
    key: "g9-listen",
    grade: 9,
    skill: "LISTENING",
    difficulty: 3,
    title: "Nghe: Lễ hội văn hóa các dân tộc",
    instructions: "Nghe bản tin rồi chọn đáp án đúng. Em được nghe tối đa 2 lần.",
    transcript:
      "Welcome to Highland Radio. The Ethnic Culture Festival will take place in the town square from the fifteenth to the seventeenth of March. Visitors can watch traditional dances, try local dishes and join a bamboo dancing competition. This year, for the first time, students from five secondary schools will guide tourists in English. The organisers hope that this will help young people practise the language and introduce their culture to the world. Entrance is free, but visitors are asked to bring their own water bottles to reduce plastic waste.",
  },
];

export const PLACEMENT_ITEMS: BankItemSeed[] = [
  // ===================== KHỐI 6 =====================
  { code: "6-GR-1a", grade: 6, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "My sister ___ a teacher.", options: ["is", "are", "am", "be"], answer: { correctIndex: 0 }, explanationVi: "Chủ ngữ số ít (my sister) đi với “is”." },
  { code: "6-GR-1b", grade: 6, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "There ___ two books on the table.", options: ["is", "are", "am", "be"], answer: { correctIndex: 1 }, explanationVi: "“There are” + danh từ số nhiều (two books)." },
  { code: "6-GR-2a", grade: 6, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "She usually ___ to school by bike.", options: ["go", "goes", "going", "is go"], answer: { correctIndex: 1 }, explanationVi: "Hiện tại đơn với trạng từ tần suất “usually”, chủ ngữ ngôi thứ ba số ít → goes." },
  { code: "6-GR-2b", grade: 6, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "Look! The children ___ in the garden.", options: ["play", "plays", "are playing", "played"], answer: { correctIndex: 2 }, explanationVi: "“Look!” báo hiệu hành động đang diễn ra → hiện tại tiếp diễn." },
  { code: "6-GR-3a", grade: 6, skill: "GRAMMAR", difficulty: 3, kind: "MCQ", prompt: "Fansipan is ___ mountain in Viet Nam.", options: ["high", "higher", "the highest", "more high"], answer: { correctIndex: 2 }, explanationVi: "So sánh nhất với tính từ ngắn: the + adj-est (the highest)." },
  { code: "6-GR-3b", grade: 6, skill: "GRAMMAR", difficulty: 3, kind: "TEXT", prompt: "Viết dạng đúng của động từ trong ngoặc: Hoa ___ (not like) milk.", answer: { accepted: ["doesn't like", "does not like"] }, explanationVi: "Phủ định hiện tại đơn, ngôi thứ ba số ít: doesn't + động từ nguyên mẫu." },
  { code: "6-PR-1", grade: 6, skill: "PRONUNCIATION", difficulty: 1, kind: "MCQ", prompt: PRON, options: ["c**a**t", "h**a**t", "m**a**p", "n**a**me"], answer: { correctIndex: 3 }, explanationVi: "“name” đọc /eɪ/, các từ còn lại đọc /æ/." },
  { code: "6-PR-2", grade: 6, skill: "PRONUNCIATION", difficulty: 2, kind: "MCQ", prompt: PRON, options: ["d**o**g", "h**o**t", "h**o**me", "b**o**x"], answer: { correctIndex: 2 }, explanationVi: "“home” đọc /əʊ/, các từ còn lại đọc /ɒ/." },
  { code: "6-PR-3", grade: 6, skill: "PRONUNCIATION", difficulty: 3, kind: "MCQ", prompt: STRESS, options: ["teacher", "student", "about", "pencil"], answer: { correctIndex: 2 }, explanationVi: "“about” nhấn âm tiết thứ hai; các từ còn lại nhấn âm tiết thứ nhất." },
  { code: "6-WR-1", grade: 6, skill: "WRITING", difficulty: 1, kind: "TEXT", prompt: "Sắp xếp thành câu đúng: name / my / is / Lan", answer: { accepted: ["My name is Lan"] }, explanationVi: "Câu giới thiệu tên: My name is + tên." },
  { code: "6-WR-2", grade: 6, skill: "WRITING", difficulty: 2, kind: "TEXT", prompt: "Hoàn thành câu sao cho nghĩa không đổi: My classroom has thirty desks. → There ___ thirty desks in my classroom.", answer: { accepted: ["are"] }, explanationVi: "“There are” + danh từ số nhiều." },
  { code: "6-WR-3", grade: 6, skill: "WRITING", difficulty: 3, kind: "TEXT", prompt: "Hoàn thành câu sao cho nghĩa không đổi: Nam is taller than Minh. → Minh is ___ than Nam.", answer: { accepted: ["shorter"] }, explanationVi: "Đảo vị trí so sánh: Nam cao hơn → Minh thấp hơn (shorter)." },
  { code: "6-RD-1", grade: 6, skill: "READING", difficulty: 1, kind: "MCQ", groupKey: "g6-read", prompt: "Where does Linh live?", options: ["In a big city", "In a small village", "Near the sea", "At her school"], answer: { correctIndex: 1 }, explanationVi: "“I live in a small village in Lang Son.”" },
  { code: "6-RD-2", grade: 6, skill: "READING", difficulty: 1, kind: "MCQ", groupKey: "g6-read", prompt: "How does Linh go to school?", options: ["By bike", "By bus", "On foot", "By motorbike"], answer: { correctIndex: 2 }, explanationVi: "“I walk to school with my friend Mai.” – walk = đi bộ (on foot)." },
  { code: "6-RD-3", grade: 6, skill: "READING", difficulty: 2, kind: "MCQ", groupKey: "g6-read", prompt: "Why does Linh like English?", options: ["Because it is easy", "Because her friend likes it", "Because the teacher sings songs with the class", "Because she has no homework"], answer: { correctIndex: 2 }, explanationVi: "“…because the teacher sings songs with us.”" },
  { code: "6-LS-1", grade: 6, skill: "LISTENING", difficulty: 1, kind: "MCQ", groupKey: "g6-listen", prompt: "What does Nam want to buy?", options: ["A notebook and a pen", "A notebook and two pens", "Two notebooks", "Two pens and a ruler"], answer: { correctIndex: 1 }, explanationVi: "“I want a notebook and two pens.”" },
  { code: "6-LS-2", grade: 6, skill: "LISTENING", difficulty: 1, kind: "MCQ", groupKey: "g6-listen", prompt: "How much is one pen?", options: ["Five thousand dong", "Fifteen thousand dong", "Ten thousand dong", "Twenty-five thousand dong"], answer: { correctIndex: 0 }, explanationVi: "“…the pens are five thousand dong each.”" },
  { code: "6-LS-3", grade: 6, skill: "LISTENING", difficulty: 2, kind: "MCQ", groupKey: "g6-listen", prompt: "How much does Nam pay in total?", options: ["15,000 dong", "20,000 dong", "25,000 dong", "30,000 dong"], answer: { correctIndex: 2 }, explanationVi: "15.000 + 2 × 5.000 = 25.000 đồng (“twenty-five thousand dong”)." },

  // ===================== KHỐI 7 =====================
  { code: "7-GR-1a", grade: 7, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "We ___ to Ha Long Bay last summer.", options: ["go", "went", "goes", "going"], answer: { correctIndex: 1 }, explanationVi: "“last summer” → quá khứ đơn: went." },
  { code: "7-GR-1b", grade: 7, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "How ___ milk do you drink every day?", options: ["many", "much", "few", "lot"], answer: { correctIndex: 1 }, explanationVi: "“milk” là danh từ không đếm được → How much." },
  { code: "7-GR-2a", grade: 7, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "I ___ my homework when my mother came home.", options: ["did", "was doing", "am doing", "do"], answer: { correctIndex: 1 }, explanationVi: "Hành động đang diễn ra (quá khứ tiếp diễn) thì hành động khác xen vào (quá khứ đơn)." },
  { code: "7-GR-2b", grade: 7, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "You ___ wear a helmet when you ride a motorbike.", options: ["must", "mustn't", "needn't", "can't"], answer: { correctIndex: 0 }, explanationVi: "Bắt buộc theo luật → must." },
  { code: "7-GR-3a", grade: 7, skill: "GRAMMAR", difficulty: 3, kind: "MCQ", prompt: "This is the ___ film I have ever seen.", options: ["more interesting", "most interesting", "interestingest", "much interesting"], answer: { correctIndex: 1 }, explanationVi: "So sánh nhất với tính từ dài: the most + adj." },
  { code: "7-GR-3b", grade: 7, skill: "GRAMMAR", difficulty: 3, kind: "TEXT", prompt: "Viết dạng đúng của từ trong ngoặc: He is good at ___ (play) the guitar.", answer: { accepted: ["playing"] }, explanationVi: "Sau giới từ “at” dùng V-ing." },
  { code: "7-PR-1", grade: 7, skill: "PRONUNCIATION", difficulty: 1, kind: "MCQ", prompt: PRON, options: ["play**ed**", "clean**ed**", "open**ed**", "want**ed**"], answer: { correctIndex: 3 }, explanationVi: "“wanted” đọc /ɪd/ (sau âm /t/); các từ còn lại đọc /d/." },
  { code: "7-PR-2", grade: 7, skill: "PRONUNCIATION", difficulty: 2, kind: "MCQ", prompt: PRON, options: ["b**ea**ch", "t**ea**ch", "br**ea**d", "s**ea**t"], answer: { correctIndex: 2 }, explanationVi: "“bread” đọc /e/; các từ còn lại đọc /iː/." },
  { code: "7-PR-3", grade: 7, skill: "PRONUNCIATION", difficulty: 3, kind: "MCQ", prompt: STRESS, options: ["festival", "holiday", "computer", "family"], answer: { correctIndex: 2 }, explanationVi: "“computer” nhấn âm tiết thứ hai; các từ còn lại nhấn âm tiết thứ nhất." },
  { code: "7-WR-1", grade: 7, skill: "WRITING", difficulty: 1, kind: "TEXT", prompt: "Sắp xếp thành câu đúng: often / I / go / swimming", answer: { accepted: ["I often go swimming"] }, explanationVi: "Trạng từ tần suất đứng trước động từ thường." },
  { code: "7-WR-2", grade: 7, skill: "WRITING", difficulty: 2, kind: "TEXT", prompt: "Hoàn thành câu sao cho nghĩa không đổi: It is not necessary for you to come early. → You ___ come early.", answer: { accepted: ["don't have to", "do not have to", "needn't", "need not", "don't need to", "do not need to"] }, explanationVi: "Không cần thiết → don't have to / needn't." },
  { code: "7-WR-3", grade: 7, skill: "WRITING", difficulty: 3, kind: "TEXT", prompt: "Hoàn thành câu sao cho nghĩa không đổi: My house is smaller than Lan's house. → Lan's house is ___ than my house.", answer: { accepted: ["bigger", "larger"] }, explanationVi: "Đảo vị trí so sánh: nhỏ hơn → lớn hơn (bigger / larger)." },
  { code: "7-RD-1", grade: 7, skill: "READING", difficulty: 2, kind: "MCQ", groupKey: "g7-read", prompt: "When do people go to the market?", options: ["Every day", "Every Saturday", "Every Sunday", "Once a month"], answer: { correctIndex: 2 }, explanationVi: "“Every Sunday, people … go to the market.”" },
  { code: "7-RD-2", grade: 7, skill: "READING", difficulty: 2, kind: "MCQ", groupKey: "g7-read", prompt: "Which thing is NOT mentioned as being sold at the market?", options: ["Vegetables", "Honey", "Clothes", "Rice"], answer: { correctIndex: 3 }, explanationVi: "Đoạn văn nhắc rau, mật ong và quần áo, không nhắc gạo." },
  { code: "7-RD-3", grade: 7, skill: "READING", difficulty: 3, kind: "MCQ", groupKey: "g7-read", prompt: "According to old people, the market twenty years ago was ___.", options: ["quieter", "busier", "smaller", "more expensive"], answer: { correctIndex: 1 }, explanationVi: "“…the market was even busier twenty years ago.”" },
  { code: "7-LS-1", grade: 7, skill: "LISTENING", difficulty: 1, kind: "MCQ", groupKey: "g7-listen", prompt: "What is Tuan going to do on Saturday morning?", options: ["Play football", "Help his grandparents on the farm", "Clean the river bank", "Go to school"], answer: { correctIndex: 1 }, explanationVi: "“On Saturday morning I'm going to help my grandparents on their farm.”" },
  { code: "7-LS-2", grade: 7, skill: "LISTENING", difficulty: 2, kind: "MCQ", groupKey: "g7-listen", prompt: "What is the class going to do on Sunday?", options: ["Play football", "Visit a farm", "Clean the river bank", "Have a party"], answer: { correctIndex: 2 }, explanationVi: "“Our class is going to clean the river bank.”" },
  { code: "7-LS-3", grade: 7, skill: "LISTENING", difficulty: 2, kind: "MCQ", groupKey: "g7-listen", prompt: "Where will they meet?", options: ["At the river bank", "At Tuan's house", "In front of the school gate", "At the farm"], answer: { correctIndex: 2 }, explanationVi: "“At seven o'clock, in front of the school gate.”" },

  // ===================== KHỐI 8 =====================
  { code: "8-GR-1a", grade: 8, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "I have lived in this village ___ 2015.", options: ["for", "since", "in", "at"], answer: { correctIndex: 1 }, explanationVi: "Hiện tại hoàn thành + since + mốc thời gian." },
  { code: "8-GR-1b", grade: 8, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "If it rains tomorrow, we ___ at home.", options: ["stay", "will stay", "stayed", "would stay"], answer: { correctIndex: 1 }, explanationVi: "Câu điều kiện loại 1: If + hiện tại đơn, will + V." },
  { code: "8-GR-2a", grade: 8, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "The new bridge ___ last year.", options: ["built", "was built", "is built", "has built"], answer: { correctIndex: 1 }, explanationVi: "Bị động quá khứ đơn (last year): was/were + V3." },
  { code: "8-GR-2b", grade: 8, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "She asked me where I ___.", options: ["live", "lived", "am living", "will live"], answer: { correctIndex: 1 }, explanationVi: "Câu hỏi gián tiếp, động từ tường thuật ở quá khứ → lùi thì: lived." },
  { code: "8-GR-3a", grade: 8, skill: "GRAMMAR", difficulty: 3, kind: "MCQ", prompt: "He suggested ___ to the museum by bus.", options: ["go", "to go", "going", "went"], answer: { correctIndex: 2 }, explanationVi: "suggest + V-ing." },
  { code: "8-GR-3b", grade: 8, skill: "GRAMMAR", difficulty: 3, kind: "TEXT", prompt: "Viết dạng đúng của từ trong ngoặc: Our village is famous for the ___ (beautiful) of its rice terraces.", answer: { accepted: ["beauty"] }, explanationVi: "Sau “the” và trước “of” cần danh từ: beautiful → beauty." },
  { code: "8-PR-1", grade: 8, skill: "PRONUNCIATION", difficulty: 1, kind: "MCQ", prompt: PRON, options: ["c**ou**ntry", "m**ou**ntain", "h**ou**se", "ab**ou**t"], answer: { correctIndex: 0 }, explanationVi: "“country” đọc /ʌ/; các từ còn lại đọc /aʊ/." },
  { code: "8-PR-2", grade: 8, skill: "PRONUNCIATION", difficulty: 2, kind: "MCQ", prompt: PRON, options: ["**ch**emistry", "**ch**orus", "**ch**ildren", "s**ch**ool"], answer: { correctIndex: 2 }, explanationVi: "“children” đọc /tʃ/; các từ còn lại đọc /k/." },
  { code: "8-PR-3", grade: 8, skill: "PRONUNCIATION", difficulty: 3, kind: "MCQ", prompt: STRESS, options: ["tradition", "important", "festival", "together"], answer: { correctIndex: 2 }, explanationVi: "“festival” nhấn âm tiết thứ nhất; các từ còn lại nhấn âm tiết thứ hai." },
  { code: "8-WR-1", grade: 8, skill: "WRITING", difficulty: 1, kind: "TEXT", prompt: "Hoàn thành câu bị động: They grow rice on the terraces. → Rice ___ on the terraces.", answer: { accepted: ["is grown"] }, explanationVi: "Bị động hiện tại đơn: is/are + V3." },
  { code: "8-WR-2", grade: 8, skill: "WRITING", difficulty: 2, kind: "TEXT", prompt: "Hoàn thành câu gián tiếp: “I am tired,” she said. → She said that she ___ tired.", answer: { accepted: ["was"] }, explanationVi: "Lùi thì: am → was." },
  { code: "8-WR-3", grade: 8, skill: "WRITING", difficulty: 3, kind: "TEXT", prompt: "Hoàn thành câu sao cho nghĩa không đổi: Although it was raining, they went to the market. → Despite ___, they went to the market.", answer: { accepted: ["the rain", "the rain,", "it raining", "the fact that it was raining"] }, explanationVi: "Despite + danh từ / V-ing: Despite the rain." },
  { code: "8-RD-1", grade: 8, skill: "READING", difficulty: 2, kind: "MCQ", groupKey: "g8-read", prompt: "What can guests do at the homestays?", options: ["Stay in hotels in the city", "Learn how farmers grow rice", "Buy cheap clothes", "Play loud music"], answer: { correctIndex: 1 }, explanationVi: "“…eat local food and learn how farmers grow rice.”" },
  { code: "8-RD-2", grade: 8, skill: "READING", difficulty: 2, kind: "MCQ", groupKey: "g8-read", prompt: "How does tourism help young people in the villages?", options: ["They can travel abroad", "They do not have to move to big cities to find jobs", "They can stop going to school", "They get free stilt houses"], answer: { correctIndex: 1 }, explanationVi: "“…so young people do not have to move to big cities to find jobs.”" },
  { code: "8-RD-3", grade: 8, skill: "READING", difficulty: 3, kind: "MCQ", groupKey: "g8-read", prompt: "The word “disturb” in the passage is closest in meaning to ___.", options: ["protect", "improve", "interrupt", "decorate"], answer: { correctIndex: 2 }, explanationVi: "disturb = làm phiền, quấy rầy ≈ interrupt." },
  { code: "8-LS-1", grade: 8, skill: "LISTENING", difficulty: 1, kind: "MCQ", groupKey: "g8-listen", prompt: "When does the English Club meet?", options: ["Every Tuesday", "Every Thursday", "Every Friday", "Every Saturday"], answer: { correctIndex: 1 }, explanationVi: "“…every Thursday from four to five p.m.”" },
  { code: "8-LS-2", grade: 8, skill: "LISTENING", difficulty: 2, kind: "MCQ", groupKey: "g8-listen", prompt: "What will each group do at the end of the term?", options: ["Take a test", "Perform a play", "Visit the library", "Write a story"], answer: { correctIndex: 1 }, explanationVi: "“…each group will perform a play for the whole school.”" },
  { code: "8-LS-3", grade: 8, skill: "LISTENING", difficulty: 3, kind: "MCQ", groupKey: "g8-listen", prompt: "What should members bring to every meeting?", options: ["Money", "A notebook", "A dictionary", "A costume"], answer: { correctIndex: 1 }, explanationVi: "“Membership is free, but please bring a notebook to every meeting.”" },

  // ===================== KHỐI 9 =====================
  { code: "9-GR-1a", grade: 9, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "I wish I ___ more free time.", options: ["have", "had", "will have", "having"], answer: { correctIndex: 1 }, explanationVi: "Ước điều trái hiện tại: wish + quá khứ đơn." },
  { code: "9-GR-1b", grade: 9, skill: "GRAMMAR", difficulty: 1, kind: "MCQ", prompt: "The girl ___ is sitting next to Mai is my cousin.", options: ["who", "which", "whom", "whose"], answer: { correctIndex: 0 }, explanationVi: "Đại từ quan hệ chỉ người, làm chủ ngữ → who." },
  { code: "9-GR-2a", grade: 9, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "If I were you, I ___ that bike.", options: ["buy", "will buy", "would buy", "bought"], answer: { correctIndex: 2 }, explanationVi: "Câu điều kiện loại 2 (lời khuyên): If I were you, I would + V." },
  { code: "9-GR-2b", grade: 9, skill: "GRAMMAR", difficulty: 2, kind: "MCQ", prompt: "She is used to ___ up early.", options: ["get", "getting", "got", "gets"], answer: { correctIndex: 1 }, explanationVi: "be used to + V-ing (quen với việc gì)." },
  { code: "9-GR-3a", grade: 9, skill: "GRAMMAR", difficulty: 3, kind: "MCQ", prompt: "Hardly ___ the station when the train left.", options: ["I had reached", "had I reached", "I reached", "did I reached"], answer: { correctIndex: 1 }, explanationVi: "Đảo ngữ với “Hardly … when”: Hardly + had + S + V3." },
  { code: "9-GR-3b", grade: 9, skill: "GRAMMAR", difficulty: 3, kind: "TEXT", prompt: "Viết dạng đúng của từ trong ngoặc: The ___ (develop) of tourism has changed our village.", answer: { accepted: ["development"] }, explanationVi: "Sau “The”, trước “of” cần danh từ: develop → development." },
  { code: "9-PR-1", grade: 9, skill: "PRONUNCIATION", difficulty: 1, kind: "MCQ", prompt: PRON, options: ["book**s**", "map**s**", "pen**s**", "cat**s**"], answer: { correctIndex: 2 }, explanationVi: "“pens” đọc /z/; các từ còn lại đọc /s/ (sau âm vô thanh)." },
  { code: "9-PR-2", grade: 9, skill: "PRONUNCIATION", difficulty: 2, kind: "MCQ", prompt: PRON, options: ["**th**ink", "**th**ank", "**th**ough", "**th**ree"], answer: { correctIndex: 2 }, explanationVi: "“though” đọc /ð/; các từ còn lại đọc /θ/." },
  { code: "9-PR-3", grade: 9, skill: "PRONUNCIATION", difficulty: 3, kind: "MCQ", prompt: STRESS, options: ["economy", "environment", "photography", "education"], answer: { correctIndex: 3 }, explanationVi: "“education” nhấn âm tiết thứ ba; các từ còn lại nhấn âm tiết thứ hai." },
  { code: "9-WR-1", grade: 9, skill: "WRITING", difficulty: 1, kind: "TEXT", prompt: "Hoàn thành câu sao cho nghĩa không đổi: I'm sorry I can't help you. → I wish I ___ help you.", answer: { accepted: ["could"] }, explanationVi: "wish + could + V cho điều không thể ở hiện tại." },
  { code: "9-WR-2", grade: 9, skill: "WRITING", difficulty: 2, kind: "TEXT", prompt: "Hoàn thành câu bị động: People say that he is a good doctor. → He is said ___ a good doctor.", answer: { accepted: ["to be"] }, explanationVi: "Bị động với động từ tường thuật: S + is said + to V." },
  { code: "9-WR-3", grade: 9, skill: "WRITING", difficulty: 3, kind: "TEXT", prompt: "Hoàn thành câu sao cho nghĩa không đổi: Lan didn't come to class because she was ill. → Because of ___, Lan didn't come to class.", answer: { accepted: ["her illness", "being ill", "her being ill"] }, explanationVi: "Because of + danh từ / V-ing: her illness." },
  { code: "9-RD-1", grade: 9, skill: "READING", difficulty: 2, kind: "MCQ", groupKey: "g9-read", prompt: "What did students use for light before the solar lamps?", options: ["Candles", "Oil lamps", "Electric bulbs", "Torches"], answer: { correctIndex: 1 }, explanationVi: "“…by the light of oil lamps, which were dim and produced smoke.”" },
  { code: "9-RD-2", grade: 9, skill: "READING", difficulty: 3, kind: "MCQ", groupKey: "g9-read", prompt: "Which is NOT mentioned as a benefit of the solar lamps?", options: ["Students finish more homework", "Families spend less on oil", "Houses become warmer", "Light is clean and bright"], answer: { correctIndex: 2 }, explanationVi: "Đoạn văn không nhắc việc nhà ấm hơn." },
  { code: "9-RD-3", grade: 9, skill: "READING", difficulty: 3, kind: "MCQ", groupKey: "g9-read", prompt: "Why do families have to use the light carefully in the rainy season?", options: ["The lamps are often broken", "The batteries cannot be fully charged after cloudy days", "Oil is more expensive", "The volunteers take the lamps away"], answer: { correctIndex: 1 }, explanationVi: "“…after several cloudy days in a row, the batteries cannot be fully charged…”" },
  { code: "9-LS-1", grade: 9, skill: "LISTENING", difficulty: 2, kind: "MCQ", groupKey: "g9-listen", prompt: "How long does the festival last?", options: ["One day", "Two days", "Three days", "One week"], answer: { correctIndex: 2 }, explanationVi: "Từ ngày 15 đến ngày 17 tháng 3 → 3 ngày." },
  { code: "9-LS-2", grade: 9, skill: "LISTENING", difficulty: 3, kind: "MCQ", groupKey: "g9-listen", prompt: "What is new at the festival this year?", options: ["A bamboo dancing competition", "Students guide tourists in English", "Free entrance", "Local dishes"], answer: { correctIndex: 1 }, explanationVi: "“This year, for the first time, students … will guide tourists in English.”" },
  { code: "9-LS-3", grade: 9, skill: "LISTENING", difficulty: 3, kind: "MCQ", groupKey: "g9-listen", prompt: "Why are visitors asked to bring their own water bottles?", options: ["Water is not sold there", "To reduce plastic waste", "Because it is very hot", "To get free entrance"], answer: { correctIndex: 1 }, explanationVi: "“…to reduce plastic waste.”" },
];
