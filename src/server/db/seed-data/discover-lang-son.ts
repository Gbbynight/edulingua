import type { StoryExercises } from "../../../lib/story-exercises";
import type { LocalLessonMeta } from "../../../lib/discover";

/**
 * DISCOVER LANG SON – Khám phá Xứ Lạng (v0.11.0): 5 bài mẫu.
 *
 * NGUỒN GỐC: nhóm phát triển soạn với AI hỗ trợ, phát triển từ bản mẫu giáo viên gửi (20/12/2026).
 * Nhân vật, trường học và hội thoại là HƯ CẤU. Thông tin về địa danh, lễ hội, di sản được đối chiếu
 * với nguồn ghi trong `sources` của từng bài.
 * Chỗ nguồn không nói rõ thì bài viết không khẳng định. Ví dụ: trang lễ hội Lạng Sơn không ghi ngày rước về
 * riêng, nên bài chỉ viết "lễ hội kết thúc ngày 27" chứ không viết "rước về ngày 27".
 * TRẠNG THÁI: nạp vào CSDL ở "Chờ duyệt" (IN_REVIEW). Học sinh chỉ thấy bài sau khi giáo viên duyệt và xuất bản.
 */
export type DiscoverSeed = {
  slug: string;
  title: string;
  titleVi: string;
  readingLevel: 1 | 2 | 3;
  cefrRange: string;
  targetWords: string;
  summaryVi: string;
  body: string;
  /** Bản dịch từng câu (đúng thứ tự câu theo parseStory). */
  translations: string[];
  exercises: StoryExercises;
  meta: LocalLessonMeta;
};

const SRC_GUIDE = {
  title: "Sổ tay hướng dẫn viên du lịch Lạng Sơn (Sở KH&CN Lạng Sơn, duyệt 22/04/2022)",
  url: "https://sokhcn.langson.gov.vn/upload/105367/fck/skhvcn/Guidebook%20DL%20L%E1%BA%A1ng%20S%C6%A1n%20TV%20%28%C4%90%C3%A3%20duy%E1%BB%87t%2022_04_2022%29.pdf#page=42",
};

export const DISCOVER_LESSONS: DiscoverSeed[] = [
  {
    slug: "ls-welcome-to-hung-son",
    title: "Welcome to Hung Son",
    titleVi: "Chào mừng đến trường Hùng Sơn",
    readingLevel: 1,
    cefrRange: "A1",
    targetWords: "120–160",
    summaryVi: "Mai làm hướng dẫn viên nhỏ, đưa một vị khách nước ngoài đi thăm trường em ở Tràng Định bằng một tấm bản đồ không có chữ.",
    body: [
      "My name is Mai. I am in grade 6 at Hung Son School in Trang Dinh. Today our school has a special guest. Her name is Anna, and she is from Australia.",
      "My teacher asks me to be a guide. I am a little nervous, but I want to try. I give Anna a map of our school. The map has no words on it. It only has small pictures.",
      "A book is next to the library. A ball is next to the playground. A plate of rice is next to the canteen. Anna looks at the map and smiles. She can understand it without any words.",
      "We walk around the school together. I tell her about my classroom and my favourite teacher. At the end of the tour, Anna draws a star next to the school gate. Now we both know where to meet tomorrow!",
    ].join("\n\n"),
    translations: [
      "Mình tên là Mai.",
      "Mình học lớp 6 ở trường Hùng Sơn, Tràng Định.",
      "Hôm nay trường mình có một vị khách đặc biệt.",
      "Cô ấy tên là Anna, đến từ nước Úc.",
      "Cô giáo bảo mình làm hướng dẫn viên.",
      "Mình hơi hồi hộp nhưng mình muốn thử.",
      "Mình đưa cho cô Anna một tấm bản đồ của trường.",
      "Trên bản đồ không có chữ nào.",
      "Nó chỉ có những hình vẽ nhỏ.",
      "Hình quyển sách nằm cạnh thư viện.",
      "Hình quả bóng nằm cạnh sân chơi.",
      "Hình đĩa cơm nằm cạnh nhà ăn.",
      "Cô Anna nhìn bản đồ và mỉm cười.",
      "Cô ấy hiểu được bản đồ mà không cần chữ.",
      "Chúng mình cùng đi một vòng quanh trường.",
      "Mình kể cho cô về lớp học và cô giáo mình yêu quý nhất.",
      "Cuối chuyến tham quan, cô Anna vẽ một ngôi sao cạnh cổng trường.",
      "Giờ thì cả hai đều biết ngày mai sẽ gặp nhau ở đâu!",
    ],
    exercises: {
      comprehension: [
        { id: "c1", kind: "MCQ", prompt: "Where is Anna from?", options: ["England", "Australia", "Viet Nam", "America"], answer: 1, explanationVi: "Bài viết: Anna đến từ nước Úc (Australia).", evidence: "Her name is Anna, and she is from Australia." },
        { id: "c2", kind: "MCQ", prompt: "What is special about Mai's map?", options: ["It is very big.", "It has no words, only small pictures.", "It is in English.", "It is a map of Lang Son."], answer: 1, explanationVi: "Bản đồ không có chữ, chỉ có hình vẽ nhỏ.", evidence: "The map has no words on it." },
        { id: "c3", kind: "MCQ", prompt: "Which picture shows the canteen?", options: ["A book", "A ball", "A plate of rice", "A star"], answer: 2, explanationVi: "Hình đĩa cơm nằm cạnh nhà ăn (canteen).", evidence: "A plate of rice is next to the canteen." },
        { id: "c4", kind: "MCQ", prompt: "Why does Anna draw a star next to the gate?", options: ["To show a meeting place", "To show the library", "To play a game", "To give Mai a prize"], answer: 0, explanationVi: "Ngôi sao đánh dấu chỗ hẹn gặp nhau ngày mai.", evidence: "Now we both know where to meet tomorrow!" },
      ],
      vocabulary: [
        { id: "v1", kind: "MCQ", prompt: "“guest” nghĩa là:", options: ["hướng dẫn viên", "vị khách", "giáo viên", "bạn cùng lớp"], answer: 1, explanationVi: "guest (n) = vị khách.", evidence: "Today our school has a special guest." },
        { id: "v2", kind: "GAP", prompt: "My teacher asks me to be a ___.", hintVi: "hướng dẫn viên", accepted: ["guide"], explanationVi: "guide (n) = hướng dẫn viên.", evidence: "My teacher asks me to be a guide." },
        { id: "v3", kind: "MCQ", prompt: "“nervous” nghĩa là:", options: ["hồi hộp, lo lắng", "vui vẻ", "mệt mỏi", "tức giận"], answer: 0, explanationVi: "nervous (adj) = hồi hộp, lo lắng.", evidence: "I am a little nervous, but I want to try." },
      ],
      retell: { promptVi: "Kể lại chuyến tham quan của Mai và Anna (khoảng 30–60 từ).", guide: ["Who is Anna?", "What is special about the map?", "What do they do together?", "Where will they meet tomorrow?"], keywords: ["guide", "guest", "map", "gate"], minWords: 30 },
    },
    meta: {
      placeKey: "trang-dinh-school",
      placeName: "Trường học ở Tràng Định",
      area: "Tràng Định",
      kind: "school-life",
      gradeLabel: "Lớp 6",
      mapX: 30,
      mapY: 16,
      keywords: ["guide", "guest", "map", "library", "playground", "canteen", "gate"],
      factNoteVi: "Bài đọc hư cấu về đời sống học sinh, không chứa thông tin lịch sử – địa lý cần kiểm chứng. Tên trường do giáo viên đề xuất.",
      sources: [],
      tourGuide: {
        situationVi: "Một đoàn học sinh nước ngoài đến thăm trường em. Em dẫn các bạn đi một vòng quanh trường.",
        questions: ["What is the name of your school?", "What places are there in your school?", "Where is your favourite place? Why?", "Where should your guests meet you after the tour?"],
        keywords: ["classroom", "library", "playground", "canteen", "gate", "next to", "behind"],
        patterns: ["Welcome to …", "This is our …", "The … is next to the …", "My favourite place is … because …", "Let's meet at …"],
        models: {
          A1: "Welcome to my school! This is our classroom. The library is next to the classroom. My favourite place is the playground. Let's meet at the gate after the tour.",
          A2: "Hello and welcome to Hung Son School! Our school has a library, a playground and a canteen. The library is my favourite place because it is quiet and has many books. After the tour, please meet me at the school gate.",
        },
      },
    },
  },
  {
    slug: "ls-a-bowl-of-grass-jelly",
    title: "A Bowl of Grass Jelly",
    titleVi: "Bát thạch đen Tràng Định",
    readingLevel: 1,
    cefrRange: "A2",
    targetWords: "140–180",
    summaryVi: "Ở chợ Tràng Định, Linh mời bạn Ben ăn thạch đen và giới thiệu loại cây nông dân địa phương trồng để làm món này.",
    body: [
      "It is a hot summer day in Trang Dinh. My friend Ben is visiting from England. I take him to the market to try a local dessert.",
      "I order two bowls of black grass jelly. Ben looks at the dark cubes in his bowl. He is not sure about the colour. I tell him to try it with a little sugar and ice.",
      "Ben takes a spoonful. Then he smiles and takes another one. He wants to know how people make it.",
      "I point to a stall nearby. It sells bunches of dried plants. People in Trang Dinh grow this plant, and its name is the grass jelly plant. After the harvest, they dry it in the sun. Later, people cook the dried plant to make the jelly.",
      "Ben buys a small bag of dried plants for his family. He says that grass jelly is his favourite memory of Trang Dinh.",
    ].join("\n\n"),
    translations: [
      "Hôm nay là một ngày hè nóng nực ở Tràng Định.",
      "Bạn Ben của mình từ nước Anh sang chơi.",
      "Mình đưa bạn ấy ra chợ để ăn thử một món tráng miệng địa phương.",
      "Mình gọi hai bát thạch đen.",
      "Ben nhìn những miếng thạch màu sẫm trong bát.",
      "Bạn ấy còn băn khoăn về màu sắc.",
      "Mình bảo bạn ấy ăn thử với một chút đường và đá.",
      "Ben múc một thìa.",
      "Rồi bạn ấy mỉm cười và múc thêm thìa nữa.",
      "Bạn ấy muốn biết người ta làm món này như thế nào.",
      "Mình chỉ vào một quầy hàng gần đó.",
      "Quầy bán những bó cây phơi khô.",
      "Người dân Tràng Định trồng loại cây này, tên của nó là cây thạch đen.",
      "Sau khi thu hoạch, họ phơi khô cây dưới nắng.",
      "Sau đó, người ta nấu cây khô để làm thạch.",
      "Ben mua một túi nhỏ cây khô làm quà cho gia đình.",
      "Bạn ấy nói thạch đen là kỷ niệm đáng nhớ nhất của mình về Tràng Định.",
    ],
    exercises: {
      comprehension: [
        { id: "c1", kind: "MCQ", prompt: "Where does the writer take Ben?", options: ["To a school", "To the market", "To a temple", "To a cave"], answer: 1, explanationVi: "Linh đưa Ben ra chợ.", evidence: "I take him to the market to try a local dessert." },
        { id: "c2", kind: "MCQ", prompt: "Why is Ben not sure at first?", options: ["The jelly is too hot.", "He does not like sugar.", "The jelly is a dark colour.", "The bowl is too big."], answer: 2, explanationVi: "Ben băn khoăn về màu sẫm của thạch.", evidence: "He is not sure about the colour." },
        { id: "c3", kind: "MCQ", prompt: "What do people do after the harvest?", options: ["They sell the plant fresh.", "They dry the plant in the sun.", "They plant it again.", "They give it to tourists."], answer: 1, explanationVi: "Sau thu hoạch, người ta phơi khô cây dưới nắng.", evidence: "After the harvest, they dry it in the sun." },
        { id: "c4", kind: "MCQ", prompt: "What does Ben buy?", options: ["A bowl of jelly", "A bag of dried plants", "A map", "Some ice"], answer: 1, explanationVi: "Ben mua một túi cây thạch đen khô làm quà.", evidence: "Ben buys a small bag of dried plants for his family." },
      ],
      vocabulary: [
        { id: "v1", kind: "MCQ", prompt: "“dessert” nghĩa là:", options: ["món tráng miệng", "món canh", "đồ uống", "bữa sáng"], answer: 0, explanationVi: "dessert (n) = món tráng miệng.", evidence: "I take him to the market to try a local dessert." },
        { id: "v2", kind: "GAP", prompt: "After the ___, they dry it in the sun.", hintVi: "vụ thu hoạch", accepted: ["harvest"], explanationVi: "harvest (n) = vụ thu hoạch.", evidence: "After the harvest, they dry it in the sun." },
        { id: "v3", kind: "MCQ", prompt: "“stall” trong “a stall nearby” là:", options: ["cái bát", "quầy hàng", "con đường", "cánh đồng"], answer: 1, explanationVi: "stall (n) = quầy hàng ở chợ.", evidence: "I point to a stall nearby." },
      ],
      retell: { promptVi: "Kể lại câu chuyện và cách làm thạch đen (khoảng 40–70 từ).", guide: ["Who visits Trang Dinh?", "What do they eat?", "How do people make grass jelly?", "What does Ben buy?"], keywords: ["market", "grass jelly", "dry", "harvest"], minWords: 40 },
    },
    meta: {
      placeKey: "trang-dinh-grass-jelly",
      placeName: "Thạch đen Tràng Định",
      area: "Tràng Định",
      kind: "food",
      gradeLabel: "Lớp 6–7",
      mapX: 58,
      mapY: 22,
      keywords: ["dessert", "market", "stall", "harvest", "dry", "plant"],
      factNoteVi: "Tràng Định nổi tiếng với cây thạch đen. Bài chỉ nêu ý chung (trồng – thu hoạch – phơi khô – nấu thành thạch), không nêu số liệu diện tích, sản lượng.",
      sources: [
        { title: "Trang giới thiệu sản phẩm nông nghiệp tỉnh Lạng Sơn – thạch đen (nntm.langson.gov.vn)", url: "https://nntm.langson.gov.vn/dn-ducquy/" },
        SRC_GUIDE,
      ],
      tourGuide: {
        situationVi: "Em dẫn một du khách nước ngoài đi chợ Tràng Định và mời họ ăn thử thạch đen.",
        questions: ["What is grass jelly?", "Where do people grow the plant?", "How do people make the jelly?", "How do you like to eat it?"],
        keywords: ["dessert", "plant", "harvest", "dry", "cook", "sugar", "ice"],
        patterns: ["Would you like to try …?", "It is made from …", "First, … Then, … Finally, …", "I like it with …"],
        models: {
          A1: "Would you like to try grass jelly? It is a dessert from Trang Dinh. It is black and cool. I like it with sugar and ice.",
          A2: "Welcome to Trang Dinh market! Would you like to try grass jelly? Farmers here grow the grass jelly plant. After the harvest, they dry it in the sun, and then people cook it to make the jelly. It is great on a hot day.",
        },
      },
    },
  },
  {
    slug: "ls-a-postcard-from-bac-son",
    title: "A Postcard from Bac Son",
    titleVi: "Tấm bưu thiếp từ Bắc Sơn",
    readingLevel: 2,
    cefrRange: "A2",
    targetWords: "150–190",
    summaryVi: "Từ đỉnh Nà Lay, Hoa ngắm thung lũng Bắc Sơn. Điện thoại hết pin, bạn vẽ phong cảnh lên bưu thiếp gửi chị gái.",
    body: [
      "Dear Lan,",
      "I am writing to you from Bac Son. This morning, I climbed to the top of Na Lay with my uncle. The path was steep, and I stopped many times to catch my breath.",
      "From the top, I could see the whole valley. The rice fields looked like a big carpet. Some fields were still green, but others were turning gold. Small houses stood between the fields, and green mountains were all around them.",
      "I wanted to send you a photo, but my phone battery was dead. So I took out my coloured pencils and drew the view on this postcard. I only had two pencils with me. Can you guess which two colours I chose?",
      "My uncle says that the valley is very busy at harvest time. I hope we can come back together next year.",
      "Love, Hoa",
    ].join("\n\n"),
    translations: [
      "Lan thân mến,",
      "Em viết thư cho chị từ Bắc Sơn.",
      "Sáng nay em cùng chú leo lên đỉnh Nà Lay.",
      "Đường dốc lắm, em phải dừng lại nhiều lần để lấy hơi.",
      "Từ trên đỉnh, em nhìn thấy cả thung lũng.",
      "Những cánh đồng lúa trông như một tấm thảm lớn.",
      "Có thửa ruộng vẫn còn xanh, có thửa đang chuyển vàng.",
      "Những ngôi nhà nhỏ nằm giữa các cánh đồng, xung quanh là núi xanh.",
      "Em muốn gửi ảnh cho chị nhưng điện thoại hết pin.",
      "Vì thế em lấy bút chì màu ra và vẽ phong cảnh lên tấm bưu thiếp này.",
      "Em chỉ mang theo hai chiếc bút chì.",
      "Chị đoán được em chọn hai màu nào không?",
      "Chú em bảo vào mùa gặt thung lũng rất nhộn nhịp.",
      "Em mong năm sau hai chị em mình cùng quay lại đây.",
      "Thương chị, Hoa",
    ],
    exercises: {
      comprehension: [
        { id: "c1", kind: "MCQ", prompt: "Who did Hoa climb Na Lay with?", options: ["Her sister", "Her uncle", "Her teacher", "Her friends"], answer: 1, explanationVi: "Hoa leo núi cùng chú (uncle).", evidence: "This morning, I climbed to the top of Na Lay with my uncle." },
        { id: "c2", kind: "MCQ", prompt: "What did the rice fields look like from the top?", options: ["A big carpet", "A river", "A small house", "A map"], answer: 0, explanationVi: "Cánh đồng trông như một tấm thảm lớn.", evidence: "The rice fields looked like a big carpet." },
        { id: "c3", kind: "MCQ", prompt: "Why couldn't Hoa send a photo?", options: ["She had no phone.", "Her phone battery was dead.", "It was too dark.", "She forgot her camera."], answer: 1, explanationVi: "Điện thoại hết pin.", evidence: "I wanted to send you a photo, but my phone battery was dead." },
        { id: "c4", kind: "MCQ", prompt: "Which two colours did Hoa most likely choose?", options: ["Red and blue", "Black and white", "Green and gold (yellow)", "Pink and purple"], answer: 2, explanationVi: "Thửa ruộng xanh và thửa đang vàng → xanh lá và vàng.", evidence: "Some fields were still green, but others were turning gold." },
      ],
      vocabulary: [
        { id: "v1", kind: "MCQ", prompt: "“valley” nghĩa là:", options: ["thung lũng", "dòng sông", "ngọn đồi", "hang động"], answer: 0, explanationVi: "valley (n) = thung lũng.", evidence: "From the top, I could see the whole valley." },
        { id: "v2", kind: "GAP", prompt: "The path was ___, and I stopped many times.", hintVi: "dốc", accepted: ["steep"], explanationVi: "steep (adj) = dốc.", evidence: "The path was steep, and I stopped many times to catch my breath." },
        { id: "v3", kind: "MCQ", prompt: "“view” trong “drew the view” là:", options: ["quang cảnh", "bức thư", "chiếc bút", "con đường"], answer: 0, explanationVi: "view (n) = quang cảnh nhìn thấy.", evidence: "So I took out my coloured pencils and drew the view on this postcard." },
      ],
      retell: { promptVi: "Viết lại bưu thiếp của Hoa bằng lời của em (khoảng 40–80 từ).", guide: ["Where was Hoa?", "What did she see?", "What problem did she have?", "What did she do?"], keywords: ["valley", "rice fields", "postcard", "colours"], minWords: 40 },
    },
    meta: {
      placeKey: "bac-son-valley",
      placeName: "Thung lũng Bắc Sơn",
      area: "Bắc Sơn",
      kind: "nature",
      gradeLabel: "Lớp 7",
      mapX: 18,
      mapY: 50,
      keywords: ["valley", "steep", "view", "field", "postcard", "harvest"],
      factNoteVi: "Đỉnh Nà Lay là điểm ngắm toàn cảnh thung lũng Bắc Sơn (theo sổ tay hướng dẫn viên du lịch Lạng Sơn). Màu xanh, vàng của lúa tùy mùa; bài không nêu tháng cụ thể.",
      sources: [SRC_GUIDE],
      tourGuide: {
        situationVi: "Em đứng cùng một nhóm du khách trên đỉnh Nà Lay và giới thiệu thung lũng Bắc Sơn.",
        questions: ["Where are we now?", "What can we see from here?", "What colours can you see? Why?", "What is the best thing to do here?"],
        keywords: ["valley", "rice fields", "mountains", "view", "green", "gold"],
        patterns: ["From here, we can see …", "The fields look like …", "In … , the fields are …", "Don't forget to …"],
        models: {
          A2: "We are on the top of Na Lay. From here, we can see the whole Bac Son valley. The rice fields look like a big carpet. Some are green and some are gold. Don't forget to take a photo!",
          B1: "Welcome to the top of Na Lay! Below us is Bac Son valley, surrounded by green mountains. The colour of the rice fields changes with the seasons, from green to gold. If you visit at harvest time, you will see the valley at its busiest.",
        },
      },
    },
  },
  {
    slug: "ls-following-the-festival",
    title: "Following the Festival",
    titleVi: "Theo chân lễ hội Kỳ Cùng – Tả Phủ",
    readingLevel: 2,
    cefrRange: "A2–B1",
    targetWords: "160–200",
    summaryVi: "Hai anh em làm bản đồ lễ hội cho du khách: đoàn rước đi từ đền Kỳ Cùng lên đền Tả Phủ ngày 22 tháng Giêng và lễ hội kết thúc ngày 27.",
    body: [
      "Every spring, people in Lang Son city celebrate the Ky Cung – Ta Phu festival. This year, my cousin Duc and I want to make a simple map for visitors.",
      "On the twenty-second day of the first lunar month, a procession leaves Ky Cung Temple and goes up to Ta Phu Temple. Duc draws one arrow from the first temple to the second temple. Then he puts down his pen.",
      "I tell him that the map is not finished yet. After the festival games, the procession goes back to Ky Cung Temple. So I add a second arrow in the opposite direction. We also write that the festival ends on the twenty-seventh day of the month.",
      "Next, we draw small pictures for the activities. There is a lion dance, a game of human chess and traditional singing. We also draw people trying to catch the firecracker head. Many people believe that this brings good luck for the new year.",
      "When the map is ready, we give a copy to a tourist from Japan. She thanks us and follows the arrows all the way.",
    ].join("\n\n"),
    translations: [
      "Mỗi mùa xuân, người dân thành phố Lạng Sơn mở hội Kỳ Cùng – Tả Phủ.",
      "Năm nay, mình và em họ là Đức muốn làm một tấm bản đồ đơn giản cho du khách.",
      "Ngày 22 tháng Giêng âm lịch, đoàn rước rời đền Kỳ Cùng và đi lên đền Tả Phủ.",
      "Đức vẽ một mũi tên từ ngôi đền thứ nhất đến ngôi đền thứ hai.",
      "Rồi em ấy đặt bút xuống.",
      "Mình bảo em ấy rằng bản đồ vẫn chưa xong.",
      "Sau các trò chơi của lễ hội, đoàn rước quay về đền Kỳ Cùng.",
      "Vì vậy mình vẽ thêm mũi tên thứ hai theo chiều ngược lại.",
      "Chúng mình cũng ghi rằng lễ hội kết thúc vào ngày 27 của tháng.",
      "Tiếp theo, chúng mình vẽ những hình nhỏ cho các hoạt động.",
      "Có múa sư tử, cờ người và hát dân ca truyền thống.",
      "Chúng mình còn vẽ cảnh mọi người cướp đầu pháo.",
      "Nhiều người tin rằng điều đó mang lại may mắn cho năm mới.",
      "Khi bản đồ xong, chúng mình tặng một bản cho một du khách đến từ Nhật Bản.",
      "Cô ấy cảm ơn và đi theo các mũi tên suốt chặng đường.",
    ],
    exercises: {
      comprehension: [
        { id: "c1", kind: "MCQ", prompt: "Where does the procession go on the 22nd day?", options: ["From Ta Phu Temple to Ky Cung Temple", "From Ky Cung Temple to Ta Phu Temple", "From the market to the school", "Around the lake"], answer: 1, explanationVi: "Ngày 22 tháng Giêng: từ đền Kỳ Cùng lên đền Tả Phủ.", evidence: "On the twenty-second day of the first lunar month, a procession leaves Ky Cung Temple and goes up to Ta Phu Temple." },
        { id: "c2", kind: "MCQ", prompt: "Why does the writer add a second arrow?", options: ["To show a shortcut", "To show the way back to Ky Cung Temple", "To show a different festival", "To make the map pretty"], answer: 1, explanationVi: "Mũi tên thứ hai là đường rước quay về đền Kỳ Cùng.", evidence: "After the festival games, the procession goes back to Ky Cung Temple." },
        { id: "c3", kind: "MCQ", prompt: "When does the festival end?", options: ["On the 22nd day", "On the 25th day", "On the 27th day", "On the 30th day"], answer: 2, explanationVi: "Lễ hội kết thúc ngày 27.", evidence: "We also write that the festival ends on the twenty-seventh day of the month." },
        { id: "c4", kind: "MCQ", prompt: "What do many people believe about catching the firecracker head?", options: ["It brings good luck.", "It is dangerous.", "It is only for children.", "It ends the festival."], answer: 0, explanationVi: "Người ta tin cướp đầu pháo đem lại may mắn cho năm mới.", evidence: "Many people believe that this brings good luck for the new year." },
      ],
      vocabulary: [
        { id: "v1", kind: "MCQ", prompt: "“procession” nghĩa là:", options: ["đoàn rước", "buổi hòa nhạc", "phiên chợ", "trận đấu"], answer: 0, explanationVi: "procession (n) = đoàn rước.", evidence: "On the twenty-second day of the first lunar month, a procession leaves Ky Cung Temple and goes up to Ta Phu Temple." },
        { id: "v2", kind: "GAP", prompt: "I add a second arrow in the ___ direction.", hintVi: "ngược lại", accepted: ["opposite"], explanationVi: "opposite (adj) = ngược lại, đối diện.", evidence: "So I add a second arrow in the opposite direction." },
        { id: "v3", kind: "MCQ", prompt: "“temple” nghĩa là:", options: ["đền", "chợ", "cầu", "núi"], answer: 0, explanationVi: "temple (n) = đền.", evidence: "After the festival games, the procession goes back to Ky Cung Temple." },
      ],
      retell: { promptVi: "Giải thích bản đồ lễ hội cho một du khách (khoảng 50–90 từ).", guide: ["When does the procession start?", "Where does it go?", "What happens after the games?", "What activities can visitors see?"], keywords: ["procession", "temple", "arrow", "festival"], minWords: 50 },
    },
    meta: {
      placeKey: "ky-cung-ta-phu",
      placeName: "Đền Kỳ Cùng – Tả Phủ",
      area: "TP Lạng Sơn",
      kind: "festival",
      gradeLabel: "Lớp 8",
      mapX: 70,
      mapY: 54,
      keywords: ["festival", "procession", "temple", "arrow", "opposite", "luck"],
      factNoteVi: "Theo trang lễ hội của tỉnh: đoàn rước từ đền Kỳ Cùng lên đền Tả Phủ ngày 22 tháng Giêng, lễ hội kết thúc ngày 27; có múa sư tử, cờ người, hát sli/lượn, cướp đầu pháo. Nguồn không ghi ngày rước về riêng nên bài không nêu.",
      sources: [{ title: "Lễ hội Đầu Pháo Kỳ Lừa – Cổng thông tin Lạng Sơn", url: "https://lspa.langson.gov.vn/le-hoi/le-hoi-dau-phao-ky-lua-339223" }],
      tourGuide: {
        situationVi: "Em đứng ở cổng đền Kỳ Cùng, giải thích lộ trình đoàn rước cho du khách quốc tế.",
        questions: ["When is the festival?", "Where does the procession go?", "What can visitors see and do?", "What do people believe about the firecracker head?"],
        keywords: ["lunar month", "procession", "temple", "lion dance", "human chess", "good luck"],
        patterns: ["The festival takes place on …", "The procession goes from … to …", "Visitors can watch …", "People believe that …"],
        models: {
          A2: "This is Ky Cung Temple. On the twenty-second day of the first lunar month, the procession goes from here to Ta Phu Temple. You can watch the lion dance and human chess. The festival ends on the twenty-seventh.",
          B1: "Welcome to the Ky Cung – Ta Phu festival, one of the biggest spring festivals in Lang Son city. On the twenty-second day of the first lunar month, a procession goes from Ky Cung Temple to Ta Phu Temple. After the games, it returns here. Many people try to catch the firecracker head, because they believe it brings good luck.",
        },
      },
    },
  },
  {
    slug: "ls-more-than-a-song",
    title: "More Than a Song",
    titleVi: "Không chỉ là một bài hát – Di sản Then",
    readingLevel: 3,
    cefrRange: "B1",
    targetWords: "170–210",
    summaryVi: "Nhóm học sinh chuẩn bị bài thuyết trình về Then cho Ngày hội Tiếng Anh và hiểu ra Then là một thực hành tín ngưỡng, không chỉ là âm nhạc.",
    body: [
      "For English Day, our group has to give a short talk about a local tradition. We choose Then, because many of us have heard it at family events.",
      "Our first slide says that Then is a kind of folk music. When we show it to Grandma, she shakes her head gently. She tells us to look deeper.",
      "So we start to read. We learn that Then is part of the spiritual life of the Tay, Nung and Thai communities in Viet Nam. In 2019, UNESCO added the practices of Then to its list of the intangible cultural heritage of humanity.",
      "During a Then ritual, a practitioner sings, plays a tinh lute and sometimes dances. The songs tell a story about a journey to the world of the spirits. People take part in Then to pray for peace, good health and a good harvest.",
      "Grandma explains that the words, the music and the meaning cannot be separated. We realise that our first title was too simple. In the end, we change it to More Than a Song.",
    ].join("\n\n"),
    translations: [
      "Nhân Ngày hội Tiếng Anh, nhóm chúng mình phải thuyết trình ngắn về một truyền thống địa phương.",
      "Chúng mình chọn Then vì nhiều bạn đã từng nghe Then trong các dịp của gia đình.",
      "Trang trình chiếu đầu tiên viết rằng Then là một loại nhạc dân gian.",
      "Khi chúng mình cho bà xem, bà khẽ lắc đầu.",
      "Bà bảo chúng mình tìm hiểu sâu hơn.",
      "Thế là chúng mình bắt đầu đọc.",
      "Chúng mình biết rằng Then là một phần đời sống tâm linh của cộng đồng người Tày, Nùng và Thái ở Việt Nam.",
      "Năm 2019, UNESCO đã ghi danh Thực hành Then vào Danh sách di sản văn hóa phi vật thể đại diện của nhân loại.",
      "Trong nghi lễ Then, người thực hành Then hát, chơi đàn tính và đôi khi múa.",
      "Lời Then kể về một cuộc hành trình đến thế giới thần linh.",
      "Người ta tham gia nghi lễ Then để cầu bình an, sức khỏe và mùa màng bội thu.",
      "Bà giải thích rằng lời, nhạc và ý nghĩa không thể tách rời nhau.",
      "Chúng mình nhận ra tên bài thuyết trình ban đầu quá đơn giản.",
      "Cuối cùng, chúng mình đổi tên thành Không chỉ là một bài hát.",
    ],
    exercises: {
      comprehension: [
        { id: "c1", kind: "MCQ", prompt: "Why does Grandma shake her head?", options: ["The slide is too long.", "The slide says Then is only folk music.", "The group chooses the wrong topic.", "The slide has no pictures."], answer: 1, explanationVi: "Trang đầu chỉ gọi Then là nhạc dân gian – chưa đủ.", evidence: "Our first slide says that Then is a kind of folk music." },
        { id: "c2", kind: "MCQ", prompt: "Which communities practise Then?", options: ["Kinh, Hoa and Cham", "Tay, Nung and Thai", "Mong, Dao and Tay", "Only the Nung"], answer: 1, explanationVi: "Then của người Tày, Nùng, Thái.", evidence: "We learn that Then is part of the spiritual life of the Tay, Nung and Thai communities in Viet Nam." },
        { id: "c3", kind: "MCQ", prompt: "What happened in 2019?", options: ["The first Then song was written.", "UNESCO added the practices of Then to its list.", "English Day started.", "Grandma learned Then."], answer: 1, explanationVi: "Năm 2019 UNESCO ghi danh Thực hành Then.", evidence: "In 2019, UNESCO added the practices of Then to its list of the intangible cultural heritage of humanity." },
        { id: "c4", kind: "MCQ", prompt: "What instrument does the practitioner play?", options: ["A piano", "A drum", "A tinh lute", "A flute"], answer: 2, explanationVi: "Người thực hành Then chơi đàn tính.", evidence: "During a Then ritual, a practitioner sings, plays a tinh lute and sometimes dances." },
        { id: "c5", kind: "MCQ", prompt: "What is the main idea of the story?", options: ["Then is an easy song to learn.", "Then is more than music; it has spiritual meaning.", "Grandma does not like music.", "English Day is difficult."], answer: 1, explanationVi: "Lời, nhạc và ý nghĩa tâm linh không tách rời → không chỉ là bài hát.", evidence: "Grandma explains that the words, the music and the meaning cannot be separated." },
      ],
      vocabulary: [
        { id: "v1", kind: "MCQ", prompt: "“ritual” nghĩa là:", options: ["nghi lễ", "bài hát", "lớp học", "chuyến đi"], answer: 0, explanationVi: "ritual (n) = nghi lễ.", evidence: "During a Then ritual, a practitioner sings, plays a tinh lute and sometimes dances." },
        { id: "v2", kind: "GAP", prompt: "Then is part of the ___ life of the Tay, Nung and Thai communities.", hintVi: "tâm linh", accepted: ["spiritual"], explanationVi: "spiritual (adj) = thuộc về tâm linh.", evidence: "We learn that Then is part of the spiritual life of the Tay, Nung and Thai communities in Viet Nam." },
        { id: "v3", kind: "MCQ", prompt: "“heritage” nghĩa là:", options: ["di sản", "lễ hội", "nhạc cụ", "cộng đồng"], answer: 0, explanationVi: "heritage (n) = di sản.", evidence: "In 2019, UNESCO added the practices of Then to its list of the intangible cultural heritage of humanity." },
      ],
      retell: { promptVi: "Giới thiệu Then cho bạn bè quốc tế (khoảng 60–100 từ): Then là gì, của dân tộc nào, nghi lễ có gì, vì sao quan trọng.", guide: ["What is Then?", "Which communities practise it?", "What happens during a ritual?", "Why is it more than a song?"], keywords: ["ritual", "spiritual", "tinh lute", "heritage", "UNESCO"], minWords: 60 },
    },
    meta: {
      placeKey: "then-heritage",
      placeName: "Di sản Then",
      area: "Các dân tộc Tày, Nùng",
      kind: "heritage",
      gradeLabel: "Lớp 8–9",
      mapX: 42,
      mapY: 38,
      keywords: ["ritual", "spiritual", "heritage", "community", "practitioner", "lute"],
      factNoteVi: "Theo UNESCO: Thực hành Then của người Tày, Nùng, Thái ở Việt Nam được ghi danh năm 2019 vào Danh sách di sản văn hóa phi vật thể đại diện của nhân loại. Giáo viên nên đối chiếu thêm mô tả nghi lễ với nghệ nhân địa phương.",
      sources: [{ title: "UNESCO – Practices of Then by Tày, Nùng and Thái ethnic groups in Viet Nam (2019)", url: "https://ich.unesco.org/en/RL/practices-of-then-by-tay-nung-and-thai-ethnic-groups-in-viet-nam-01379" }],
      tourGuide: {
        situationVi: "Trong Ngày hội Tiếng Anh, em giới thiệu di sản Then với một nhóm khách quốc tế.",
        questions: ["What is Then?", "Who practises Then?", "What happens during a Then ritual?", "Why is Then important to local people?"],
        keywords: ["ritual", "spiritual", "practitioner", "tinh lute", "heritage", "community"],
        patterns: ["Then is more than …", "It is part of …", "During a ritual, …", "In 2019, …", "It is important because …"],
        models: {
          A2: "Then is a tradition of the Tay, Nung and Thai people. In a Then ritual, a practitioner sings and plays a tinh lute. In 2019, UNESCO recognised Then as world heritage.",
          B1: "Let me introduce Then, a living heritage of the Tay, Nung and Thai communities. It is more than music: it is part of their spiritual life. During a ritual, the practitioner sings, plays the tinh lute and tells the story of a journey to the spirit world, praying for peace and a good harvest. In 2019, UNESCO added it to the list of the intangible cultural heritage of humanity.",
        },
      },
    },
  },
];
