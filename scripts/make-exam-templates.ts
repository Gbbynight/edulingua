/**
 * Tạo lại đề Word mẫu và đáp án mẫu cho trang "Đăng đề" của giáo viên (public/mau-de).
 * Chạy: npx tsx scripts/make-exam-templates.ts
 * Nội dung tự soạn, không lấy từ tài liệu có bản quyền.
 */
import { writeFileSync } from "node:fs";
import { makeDocx, type WBlock } from "./lib/docx-writer";

const b = (t: string) => ({ t, b: true });
const u = (t: string) => ({ t, u: true });
const title = (t: string): WBlock => ({ runs: [b(t)], center: true });

const EXAM: WBlock[] = [
  title("ĐỀ KIỂM TRA THƯỜNG XUYÊN MÔN TIẾNG ANH LỚP 8"),
  title("Năm học 2026 - 2027"),
  { runs: ["Thời gian làm bài: 45 phút. Thang điểm: 10"], center: true },
  "",
  [b("Part 1. Choose the word whose underlined part is pronounced differently from the others. (1 điểm)")],
  ["1. ", "A. cl", u("ea"), "n\tB. br", u("ea"), "d\tC. t", u("ea"), "ch\tD. s", u("ea"), "t"],
  ["2. ", "A. want", u("ed"), "\tB. need", u("ed"), "\tC. visit", u("ed"), "\tD. help", u("ed")],
  "",
  [b("Part 2. Choose the best answer A, B, C or D to complete each sentence. (4 điểm)")],
  "3. My brother enjoys ________ models in his free time.",
  "A. make\tB. makes\tC. making\tD. to making",
  "4. Lan runs ________ than any other girl in her class.",
  "A. fast\tB. faster\tC. fastest\tD. the fastest",
  "5. We ________ dinner when the lights went out last night.",
  "A. have\tB. are having\tC. were having\tD. have had",
  "6. You ________ wear a helmet when you ride a motorbike. It is the law.",
  "A. must\tB. might\tC. needn't\tD. would",
  "7. Minh was tired, ________ he finished all his homework.",
  "A. because\tB. so\tC. or\tD. but",
  "8. If it ________ tomorrow, we will cancel the picnic.",
  "A. rain\tB. rains\tC. will rain\tD. rained",
  "9. The villagers are very ________. They always welcome visitors.",
  "A. friend\tB. friendship\tC. friendly\tD. unfriendly",
  "10. “Would you like to come to my birthday party?” – “________”",
  "A. Yes, I'd love to.\tB. Yes, I like.\tC. No, I don't like.\tD. Never mind.",
  "",
  [b("Part 3. Write the correct form of the word in brackets. (1,5 điểm)")],
  "11. Living in the countryside is very ________. (PEACE)",
  "12. She sings ________ and everyone loves listening to her. (BEAUTIFUL)",
  "13. Air ________ is a serious problem in many big cities. (POLLUTE)",
  "",
  [b("Part 4. Read the passage and choose the correct answer A, B, C or D. (2 điểm)")],
  "Hoa lives in a small village in Lang Son. Every Saturday morning, she goes to the local market with her grandmother. Her grandmother sells vegetables and honey there. Hoa likes the market because she can meet people from many ethnic groups and see their colourful clothes. In the afternoon, she helps her parents feed the chickens. In the evening, she reads books or video calls her cousin in Ha Noi.",
  "14. When does Hoa go to the local market?",
  "A. On Saturday morning\tB. On Saturday afternoon\tC. On Sunday morning\tD. Every day",
  "15. What does her grandmother sell?",
  "A. Clothes\tB. Chickens\tC. Vegetables and honey\tD. Books",
  "16. Why does Hoa like the market?",
  "A. Because she can buy books there.",
  "B. Because she can meet people from many ethnic groups.",
  "C. Because it is near her cousin's house.",
  "D. Because she can feed the chickens there.",
  "17. What does Hoa do in the afternoon?",
  "A. She sells honey.\tB. She calls her cousin.\tC. She reads books.\tD. She helps her parents.",
  "",
  [b("Part 5. Rewrite the sentences so that they have the same meaning as the first ones. (1,5 điểm)")],
  "18. No house in the village is older than this house.",
  "→ This house is ________________________________",
  "19. I started learning English five years ago.",
  "→ I have ________________________________",
  "20. Nam is too short to reach the shelf.",
  "→ Nam is not ________________________________",
  { runs: ["--- THE END ---"], center: true },
];

const KEY: WBlock[] = [
  title("ĐÁP ÁN ĐỀ KIỂM TRA THƯỜNG XUYÊN MÔN TIẾNG ANH LỚP 8"),
  "",
  {
    table: [
      ["Câu", "1", "2", "3", "4", "5", "6", "7"],
      ["Đáp án", "B", "D", "C", "B", "C", "A", "D"],
      ["Câu", "8", "9", "10", "14", "15", "16", "17"],
      ["Đáp án", "B", "C", "A", "A", "C", "B", "D"],
    ],
  },
  "",
  "11. peaceful",
  "Giải thích: Sau “very” cần tính từ: peace → peaceful (yên bình).",
  "12. beautifully",
  "Giải thích: Trạng từ bổ nghĩa cho động từ “sings”.",
  "13. pollution",
  "Giải thích: “Air pollution” (ô nhiễm không khí) là cụm danh từ.",
  "18. the oldest house in the village / the oldest in the village",
  "19. learnt English for five years / learned English for five years / been learning English for five years",
  "20. tall enough to reach the shelf",
];

writeFileSync("public/mau-de/de-mau.docx", makeDocx(EXAM));
writeFileSync("public/mau-de/dap-an-mau.docx", makeDocx(KEY));
console.log("✔ public/mau-de/de-mau.docx, public/mau-de/dap-an-mau.docx");
