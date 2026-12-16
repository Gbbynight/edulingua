import type { StoryExercises } from "../../../lib/story-exercises";

/**
 * Bài tập sau truyện – nhóm phát triển tự biên soạn theo nội dung 5 truyện mẫu.
 * Trạng thái chuyên môn: chờ giáo viên rà soát. Seed chỉ điền khi truyện CHƯA có bài tập (không ghi đè).
 */
export const STORY_EXERCISES: Record<string, StoryExercises> = {
  "the-clever-crow": {
    comprehension: [
      { id: "c1", kind: "MCQ", prompt: "Why was the crow so thirsty?", options: ["He ate too much salt.", "There was no rain for many weeks.", "He flew through a storm.", "He lived far from the city."], answer: 1, explanationVi: "Đầu truyện: “There was no rain for many weeks, and the fields were dry and brown.”", evidence: "There was no rain for many weeks, and the fields were dry and brown." },
      { id: "c2", kind: "MCQ", prompt: "Where did the crow find the pitcher?", options: ["On a tree", "By a river", "In a garden", "In a kitchen"], answer: 2, explanationVi: "“At last, he saw a tall pitcher in a garden.”", evidence: "At last, he saw a tall pitcher in a garden." },
      { id: "c3", kind: "MCQ", prompt: "Why couldn't the crow drink at first?", options: ["The water was too low.", "The pitcher was empty.", "The water was dirty.", "A boy took the pitcher away."], answer: 0, explanationVi: "Trong truyện: “…the water was too low. He could not reach it.” (nước quá thấp, quạ không với tới).", evidence: "The crow put his beak into the pitcher, but the water was too low." },
      { id: "c4", kind: "MCQ", prompt: "What did the crow drop into the pitcher?", options: ["Leaves", "Bread", "Sticks", "Small stones"], answer: 3, explanationVi: "Chú quạ thả từng viên sỏi nhỏ (small stones) để nước dâng lên.", evidence: "He picked up a small stone and dropped it into the pitcher." },
      { id: "c5", kind: "MCQ", prompt: "What is the lesson of the story?", options: ["Crows are the cleverest birds.", "Little by little, we can solve a big problem.", "We should not drink from a pitcher.", "Summer is too hot for birds."], answer: 1, explanationVi: "Câu cuối: “Little by little, we can solve a big problem.”", evidence: "Little by little, we can solve a big problem." },
    ],
    vocabulary: [
      { id: "v1", kind: "MCQ", prompt: "“thirsty” nghĩa là gì?", options: ["đói", "khát nước", "mệt mỏi", "buồn bã"], answer: 1, explanationVi: "thirsty (adj) = khát nước.", evidence: "He was very thirsty, but he could not find any water." },
      { id: "v2", kind: "GAP", prompt: "He put his beak into the pitcher, but he could not ___ the water.", hintVi: "với tới", accepted: ["reach"], explanationVi: "reach = với tới, chạm tới.", evidence: "He could not reach it." },
      { id: "v3", kind: "MCQ", prompt: "Từ trái nghĩa với “low” là:", options: ["small", "slow", "high", "dry"], answer: 2, explanationVi: "low (thấp) ↔ high (cao).", evidence: "The crow put his beak into the pitcher, but the water was too low." },
      { id: "v4", kind: "GAP", prompt: "The pitcher was heavy, but the crow did not give ___.", hintVi: "bỏ cuộc = give …", accepted: ["up"], explanationVi: "give up = bỏ cuộc.", evidence: "He did not give up." },
    ],
    retell: { promptVi: "Kể lại câu chuyện bằng tiếng Anh (khoảng 40–80 từ) theo thứ tự các ý gợi ý.", guide: ["What was the crow's problem?", "What did he find?", "What did he do?", "What happened in the end? What is the lesson?"], keywords: ["thirsty", "pitcher", "stones", "water", "idea"], minWords: 40 },
  },
  "green-eco-market": {
    comprehension: [
      { id: "c1", kind: "MCQ", prompt: "Whose idea was the Green Eco Market?", options: ["Minh's", "The librarian's", "Nam's", "Lan's"], answer: 3, explanationVi: "Lan, lớp trưởng, đề xuất: “Let's have a Green Eco Market.”", evidence: "This year, class 7A had a different idea. \"Let's have a Green Eco Market,\" said Lan, the class monitor." },
      { id: "c2", kind: "MCQ", prompt: "What did Nam make for the market?", options: ["Pencil holders from old plastic bottles", "Comic books", "Small clothes", "A football"], answer: 0, explanationVi: "“Nam made pencil holders from old plastic bottles.”", evidence: "Nam made pencil holders from old plastic bottles." },
      { id: "c3", kind: "MCQ", prompt: "When did the market take place?", options: ["On Monday afternoon", "On Saturday morning", "On Sunday evening", "After the exams"], answer: 1, explanationVi: "“On Saturday morning, the school yard was full of colourful tables.”", evidence: "On Saturday morning, the school yard was full of colourful tables." },
      { id: "c4", kind: "MCQ", prompt: "How much money did class 7A collect?", options: ["Five thousand dong", "About one million dong", "More than two million dong", "Thirty thousand dong"], answer: 2, explanationVi: "“They had more than two million dong!”", evidence: "They had more than two million dong!" },
      { id: "c5", kind: "MCQ", prompt: "What did the librarian do with the money?", options: ["She bought thirty new books.", "She bought new computers.", "She gave it back to the class.", "She bought new tables."], answer: 0, explanationVi: "“…she bought thirty new books.”", evidence: "They gave it to the school librarian, and she bought thirty new books." },
    ],
    vocabulary: [
      { id: "v1", kind: "MCQ", prompt: "“swap” trong câu “You could also swap one thing for another.” nghĩa là:", options: ["vứt bỏ", "đổi", "sửa chữa", "mua"], answer: 1, explanationVi: "swap = trao đổi (đồ này lấy đồ kia).", evidence: "You could also swap one thing for another." },
      { id: "v2", kind: "GAP", prompt: "“Reduce, reuse, ___!” he shouted.", hintVi: "tái chế", accepted: ["recycle"], explanationVi: "Khẩu hiệu 3R: reduce – reuse – recycle (tái chế).", evidence: "\"Reduce, reuse, recycle!\" he shouted with a big smile." },
      { id: "v3", kind: "MCQ", prompt: "“environment” nghĩa là:", options: ["môi trường", "thư viện", "chợ phiên", "lớp học"], answer: 0, explanationVi: "environment (n) = môi trường.", evidence: "People loved his pencil holders because they were cheap, useful and good for the environment." },
      { id: "v4", kind: "GAP", prompt: "The students collected things they did not use any ___.", hintVi: "không … nữa = not … any …", accepted: ["more"], explanationVi: "not … any more = không … nữa.", evidence: "For two weeks, the students collected things they did not use any more." },
    ],
    retell: { promptVi: "Kể lại câu chuyện (khoảng 50–90 từ): lớp 7A đã làm gì, mọi người mang gì đến, kết quả ra sao.", guide: ["Why did the library need help?", "What was the class's idea?", "What did the students bring or make?", "What happened at the end?"], keywords: ["library", "market", "swap", "recycle", "books"], minWords: 50 },
  },
  "the-secret-of-the-lighthouse": {
    comprehension: [
      { id: "c1", kind: "MCQ", prompt: "Where was the old lighthouse?", options: ["In the mountains", "On a small island in the south", "Next to the school", "In a big city"], answer: 1, explanationVi: "“On a small island in the south, there was an old lighthouse.”", evidence: "On a small island in the south, there was an old lighthouse." },
      { id: "c2", kind: "MCQ", prompt: "How are Mai and Tuan related?", options: ["They are cousins.", "They are classmates.", "They are sisters.", "They are neighbours."], answer: 0, explanationVi: "“Mai and her cousin Tuan…”", evidence: "Mai and her cousin Tuan were spending their summer holiday on the island." },
      { id: "c3", kind: "MCQ", prompt: "What did the children find at the top of the lighthouse?", options: ["A box of gold", "An old map", "A dusty notebook", "A broken lamp"], answer: 2, explanationVi: "“On the desk, there was a dusty notebook.” – nhật ký của ông Bảo.", evidence: "On the desk, there was a dusty notebook." },
      { id: "c4", kind: "MCQ", prompt: "Who was Mr Bao to the children's grandfather?", options: ["His brother", "His teacher", "His neighbour", "His best friend"], answer: 3, explanationVi: "Ông nội nói: “Mr Bao was my best friend.”", evidence: "\"Mr Bao was my best friend,\" he said." },
      { id: "c5", kind: "MCQ", prompt: "How long did it take the village to repair the lighthouse?", options: ["Three days", "Three weeks", "Three months", "Three years"], answer: 2, explanationVi: "“It took three months…”", evidence: "It took three months, but finally the light was shining over the sea again." },
    ],
    vocabulary: [
      { id: "v1", kind: "MCQ", prompt: "“Mai hesitated for a moment.” – “hesitated” nghĩa là:", options: ["do dự", "chạy nhanh", "cười lớn", "ngủ quên"], answer: 0, explanationVi: "hesitate = do dự, ngập ngừng.", evidence: "Mai hesitated for a moment, and then she nodded." },
      { id: "v2", kind: "GAP", prompt: "“The light keeps sailors ___.”", hintVi: "an toàn", accepted: ["safe"], explanationVi: "keep somebody safe = giữ ai an toàn.", evidence: "\"The light keeps sailors safe." },
      { id: "v3", kind: "MCQ", prompt: "Từ đồng nghĩa với “repair” là:", options: ["break", "fix", "build", "paint"], answer: 1, explanationVi: "repair = fix = sửa chữa.", evidence: "They decided to repair the lighthouse together." },
      { id: "v4", kind: "MCQ", prompt: "“a dusty notebook” là cuốn sổ:", options: ["mới tinh", "bị ướt", "phủ đầy bụi", "rất dày"], answer: 2, explanationVi: "dusty (adj) = phủ bụi.", evidence: "On the desk, there was a dusty notebook." },
    ],
    retell: { promptVi: "Kể lại câu chuyện (khoảng 60–100 từ): hai bạn phát hiện gì, ông Bảo là ai, cả làng đã làm gì.", guide: ["Who were the main characters?", "What did they find in the lighthouse?", "What did their grandfather say?", "What did the village decide to do?"], keywords: ["lighthouse", "diary", "grandfather", "village", "repair"], minWords: 60 },
  },
  "the-windmill-dream": {
    comprehension: [
      { id: "c1", kind: "MCQ", prompt: "Why did Khoa do his homework by the light of an oil lamp?", options: ["He liked oil lamps.", "His house had no electricity.", "His lamp was broken.", "His parents were asleep."], answer: 1, explanationVi: "“His house had no electricity…”", evidence: "His house had no electricity, so every evening he did his homework by the light of an oil lamp." },
      { id: "c2", kind: "MCQ", prompt: "Where did Khoa learn about windmills?", options: ["From a TV show", "From his father", "In a science magazine in the school library", "On the Internet"], answer: 2, explanationVi: "“…in the school library, Khoa found a science magazine with a picture of a windmill.”", evidence: "One day, in the school library, Khoa found a science magazine with a picture of a windmill." },
      { id: "c3", kind: "MCQ", prompt: "What did Khoa use to make the blades?", options: ["Plastic pipes", "Pieces of glass", "Old books", "Metal plates"], answer: 0, explanationVi: "“He cut the pipes into blades…”", evidence: "He cut the pipes into blades and used the bicycle wheel to turn the generator." },
      { id: "c4", kind: "MCQ", prompt: "Who encouraged Khoa after his windmill failed?", options: ["His friends", "His little sister", "A neighbour", "Ms Linh, his science teacher"], answer: 3, explanationVi: "Cô Linh nói: “Every mistake teaches you something.”", evidence: "Khoa was disappointed, but his science teacher, Ms Linh, encouraged him." },
      { id: "c5", kind: "MCQ", prompt: "What happened at the end of the story?", options: ["Khoa moved to the city.", "Several houses in the village had light at night.", "The windmill fell down again.", "Khoa sold his windmill."], answer: 1, explanationVi: "“…several houses in the village had light at night.”", evidence: "He taught them what he had learned, and before long several houses in the village had light at night." },
    ],
    vocabulary: [
      { id: "v1", kind: "MCQ", prompt: "“Khoa was determined.” – “determined” nghĩa là:", options: ["lười biếng", "sợ hãi", "quyết tâm", "bối rối"], answer: 2, explanationVi: "determined (adj) = quyết tâm.", evidence: "But Khoa was determined." },
      { id: "v2", kind: "GAP", prompt: "“Every mistake ___ you something,” she said.", hintVi: "dạy (động từ chia ngôi thứ 3)", accepted: ["teaches"], explanationVi: "Chủ ngữ “every mistake” số ít → teaches.", evidence: "\"Every mistake teaches you something,\" she said." },
      { id: "v3", kind: "MCQ", prompt: "“disappointed” nghĩa là:", options: ["thất vọng", "hào hứng", "tự hào", "ngạc nhiên"], answer: 0, explanationVi: "disappointed (adj) = thất vọng.", evidence: "Khoa was disappointed, but his science teacher, Ms Linh, encouraged him." },
      { id: "v4", kind: "MCQ", prompt: "Bộ phận nào biến chuyển động quay thành điện?", options: ["blade", "tower", "generator", "pipe"], answer: 2, explanationVi: "generator = máy phát điện.", evidence: "The article explained how wind could turn a blade, and how the blade could turn a small generator to make electricity." },
    ],
    retell: { promptVi: "Kể lại câu chuyện (khoảng 60–100 từ): khó khăn của Khoa, cậu đã làm gì, ai giúp đỡ, kết quả.", guide: ["What was Khoa's problem?", "Where did he get the idea?", "What happened to his first windmills?", "How did the story end?"], keywords: ["electricity", "windmill", "bicycle", "mistake", "light"], minWords: 60 },
  },
  "the-gift-of-the-magi": {
    comprehension: [
      { id: "c1", kind: "MCQ", prompt: "How much money did Della have on the day before Christmas?", options: ["Twenty dollars", "One dollar and eighty-seven cents", "Twenty-one dollars", "Eight dollars"], answer: 1, explanationVi: "“One dollar and eighty-seven cents. That was all the money Della had…”", evidence: "One dollar and eighty-seven cents." },
      { id: "c2", kind: "MCQ", prompt: "What were the young couple's two treasures?", options: ["Jim's gold watch and Della's long hair", "Their flat and their car", "A chain and some combs", "Money and jewellery"], answer: 0, explanationVi: "Hai báu vật: chiếc đồng hồ vàng của Jim và mái tóc dài của Della.", evidence: "One was Jim's gold watch, which had belonged to his father and his grandfather." },
      { id: "c3", kind: "MCQ", prompt: "What present did Della buy for Jim?", options: ["A new coat", "A gold watch", "A chain for his watch", "A set of combs"], answer: 2, explanationVi: "“…a simple but elegant chain for Jim's gold watch.”", evidence: "…she found the perfect present: a simple but elegant chain for Jim's gold watch." },
      { id: "c4", kind: "MCQ", prompt: "How did Jim get money for Della's present?", options: ["He borrowed it.", "He worked overtime.", "He sold his coat.", "He sold his watch."], answer: 3, explanationVi: "Jim: “I sold my watch to buy your combs.”", evidence: "He smiled gently and said, \"I sold my watch to buy your combs.\"" },
      { id: "c5", kind: "MCQ", prompt: "Why does the writer call Della and Jim “the wisest”?", options: ["They bought the most expensive gifts.", "Each gave up their greatest treasure for the other.", "They saved money for months.", "They never argued."], answer: 1, explanationVi: "Mỗi người hy sinh báu vật lớn nhất vì người kia – đó là món quà quý nhất.", evidence: "Each of them had given up their greatest treasure for the other." },
    ],
    vocabulary: [
      { id: "v1", kind: "MCQ", prompt: "“treasure” nghĩa là:", options: ["kho báu, báu vật", "món quà", "tiền tiết kiệm", "cửa hàng"], answer: 0, explanationVi: "treasure (n) = báu vật, thứ quý giá.", evidence: "However, they owned two treasures which they were very proud of." },
      { id: "v2", kind: "GAP", prompt: "Della ___ her hair to buy a present for Jim.", hintVi: "bán (quá khứ)", accepted: ["sold"], explanationVi: "sell – sold – sold.", evidence: "\"I sold my hair to buy you a present,\" she said quickly." },
      { id: "v3", kind: "MCQ", prompt: "“a simple but elegant chain” – “elegant” nghĩa là:", options: ["đắt tiền", "cũ kỹ", "thanh lịch, trang nhã", "nặng nề"], answer: 2, explanationVi: "elegant (adj) = thanh lịch.", evidence: "…a simple but elegant chain for Jim's gold watch." },
      { id: "v4", kind: "MCQ", prompt: "“Their presents were now useless.” – “useless” trái nghĩa với:", options: ["useful", "careless", "helpless", "endless"], answer: 0, explanationVi: "useless (vô dụng) ↔ useful (hữu ích).", evidence: "Their presents were now useless, but the young couple understood something more valuable." },
    ],
    retell: { promptVi: "Kể lại câu chuyện (khoảng 80–120 từ) và nêu suy nghĩ của em về ý nghĩa món quà.", guide: ["What was Della's problem?", "What did she do to get money?", "What did Jim do?", "What do you learn from the story?"], keywords: ["Della", "Jim", "hair", "watch", "combs", "chain"], minWords: 80 },
  },
};
