from kit10 import *

phon = ([
 p("w**a**ter|ˈwɔːtə|ɔː|nước", "n**a**me|neɪm|eɪ|tên", "g**a**me|ɡeɪm|eɪ|trò chơi", "p**a**per|ˈpeɪpə|eɪ|giấy"),
 p("villa**g**e|ˈvɪlɪdʒ|dʒ|ngôi làng", "su**g**ar|ˈʃʊɡə|ɡ|đường", "**g**irl|ɡɜːl|ɡ|cô gái", "a**g**ain|əˈɡen|ɡ|lại, lần nữa"),
 p("sh**i**p|ʃɪp|ɪ|con tàu", "dr**i**ve|draɪv|aɪ|lái xe", "n**i**ce|naɪs|aɪ|đẹp, tốt", "sm**i**le|smaɪl|aɪ|mỉm cười"),
 p("ar**ch**itect|ˈɑːkɪtekt|k|kiến trúc sư", "**ch**eck|tʃek|tʃ|kiểm tra", "tea**ch**|tiːtʃ|tʃ|dạy", "**ch**ocolate|ˈtʃɒklət|tʃ|sô-cô-la"),
 p("**c**entre|ˈsentə|s|trung tâm", "**c**ook|kʊk|k|nấu ăn", "**c**areful|ˈkeəfl|k|cẩn thận", "**c**oat|kəʊt|k|áo khoác"),
], """• c đọc /s/ khi đứng trước e, i, y (centre, city); đọc /k/ trước a, o, u và phụ âm.
• g cuối từ trong -ge đọc /dʒ/: village, orange. • ch trong architect, school đọc /k/.
• a + phụ âm + e câm thường đọc /eɪ/: name, game; trong water đọc /ɔː/.""")

mcq = ([
 mc(G, "My grandparents ___ us last weekend.", "visited|visit|have visited|will visit", "last + thời gian → quá khứ đơn.", "last weekend → visited.", ("Hiện tại đơn.", "Hiện tại hoàn thành không đi với last weekend.", "will dùng cho tương lai."), "Cuối tuần trước ông bà đến thăm chúng tôi."),
 mc(G, "The boy ___ is talking to the teacher is our class monitor.", "who|which|whom|whose", "who thay cho người làm chủ ngữ.", "The boy làm chủ ngữ của is talking → who.", ("which thay cho vật.", "whom làm tân ngữ.", "whose phải có danh từ theo sau."), "Bạn nam đang nói chuyện với cô giáo là lớp trưởng lớp tôi."),
 mc(G, "If I knew her phone number, I ___ her now.", "would call|will call|called|call", "Câu điều kiện loại 2: If + quá khứ đơn, would + V.", "Mệnh đề if có knew → would call.", ("will dùng cho điều kiện loại 1.", "Mệnh đề chính cần would + V.", "Thiếu would."), "Nếu biết số điện thoại của bạn ấy, tôi sẽ gọi ngay bây giờ."),
 mc(V, "My best friend is very fond ___ playing chess.", "of|in|about|with", "fond of + V-ing: thích làm gì.", "Cụm cố định → of.", ("interested in, không phải fond in.", "Không nói fond about.", "Không nói fond with."), "Bạn thân của tôi rất thích chơi cờ vua.", ["fond of|fɒnd əv|thích"]),
 mc(G, "He studied hard, ___ he got good marks in the final test.", "so|but|although|unless", "so + mệnh đề chỉ kết quả.", "Học chăm → được điểm cao: so.", ("but nối ý trái ngược.", "although chỉ sự trái ngược.", "unless: trừ khi."), "Bạn ấy học chăm nên được điểm cao trong bài kiểm tra cuối kì."),
 mc(G, "After a long discussion, they decided ___ the old house.", "to sell|selling|sell|sold", "decide + to V: quyết định làm gì.", "Sau decided → to sell.", ("decide không đi với V-ing.", "Thiếu to.", "Không dùng quá khứ sau decided."), "Sau khi bàn bạc lâu, họ quyết định bán ngôi nhà cũ."),
 mc(V, "Because of the fog, the plane ___ at Noi Bai Airport an hour late.", "arrived|reached|visited|went", "arrive at + địa điểm; reach + địa điểm (không có giới từ).", "Có at → arrived.", ("reach không đi với at.", "visit không đi với at.", "go đi với to."), "Vì sương mù, máy bay đến sân bay Nội Bài muộn một tiếng."),
 mc(V, "A(n) ___ is a mountain which can send out hot rock and smoke.", "volcano|typhoon|tornado|earthquake", "volcano: núi lửa.", "a mountain, hot rock and smoke → volcano.", ("typhoon: bão.", "tornado: lốc xoáy.", "earthquake: động đất."), "Núi lửa là ngọn núi có thể phun ra đá nóng và khói.", ["volcano|vɒlˈkeɪnəʊ|núi lửa"]),
 mc(V, "Literature and Maths are ___ subjects. All students have to study them.", "compulsory|optional|foreign|favourite", "compulsory: bắt buộc; optional: tự chọn.", "All students have to study them → compulsory.", ("optional: tự chọn, ngược nghĩa.", "foreign: nước ngoài.", "favourite: yêu thích."), "Ngữ văn và Toán là các môn bắt buộc. Mọi học sinh đều phải học.", ["compulsory|kəmˈpʌlsəri|bắt buộc"]),
 mc(C, "An: “It's hot in here. Could you open the window, please?” – Binh: “___”", "Sure, no problem.|Yes, please.|You're welcome.|No, I'm not.", "Đáp lại lời nhờ: Sure, Certainly, Of course.", "An nhờ mở cửa sổ → Bình nhận lời.", ("Dùng khi nhận lời mời.", "Đáp lại lời cảm ơn.", "Trả lời Are you …?"), "An: “Trong này nóng quá. Bạn mở cửa sổ giúp mình nhé?” – Bình: “Được, không vấn đề gì.”"),
], """• last weekend → quá khứ đơn. • who. • điều kiện loại 2. • fond of. • so chỉ kết quả. • decide to V. • arrive at ≠ reach. • volcano. • compulsory ≠ optional. • Sure khi nhận lời giúp.""")

wfs = ([
 fw("The ___ of the train was announced at eight o'clock. (ARRIVE)", "arrival", "arrive → arrival (danh từ): sự đến nơi.", "The + danh từ + of → arrival.", "Thông báo tàu đến được đọc lúc tám giờ.", ["arrival|əˈraɪvl|sự đến nơi"]),
 fw("His ___ to remember names is amazing. (ABLE)", "ability", "able (tính từ) → ability (danh từ): khả năng.", "Sau tính từ sở hữu His cần danh từ → ability.", "Khả năng nhớ tên của anh ấy thật đáng kinh ngạc.", ["ability|əˈbɪləti|khả năng"]),
 fw("The forest fire ___ hundreds of trees last summer. (DESTRUCTION)", "destroyed", "destruction (danh từ) → destroy (động từ): phá hủy.", "last summer → quá khứ đơn: destroyed.", "Mùa hè năm ngoái, vụ cháy rừng đã phá hủy hàng trăm cây.", ["destroy|dɪˈstrɔɪ|phá hủy"]),
 fw("The people in this village are very kind and ___ to visitors. (FRIEND)", "friendly", "friend (danh từ) → friendly (tính từ): thân thiện.", "kind and … cần tính từ → friendly.", "Người dân trong làng này rất tốt bụng và thân thiện với du khách.", ["friendly|ˈfrendli|thân thiện"]),
 fw("She answered all the questions ___ and got the job. (CONFIDENT)", "confidently", "confident (tính từ) → confidently (trạng từ): tự tin.", "Bổ nghĩa cho động từ answered → trạng từ.", "Cô ấy trả lời tự tin mọi câu hỏi và được nhận vào làm.", ["confidently|ˈkɒnfɪdəntli|một cách tự tin"]),
], """• The + danh từ + of. • his + danh từ. • last summer → V-ed. • friendly là tính từ dù có đuôi -ly. • động từ + trạng từ.""")

cl = ("""Life in my grandfather's fishing village has changed a lot. Fifty years ago there were more than a hundred fishing boats, but now there are {1} twenty. Many young people leave the village because they cannot catch enough fish to {2}. The families that stay often earn extra money by renting rooms {3} tourists.

The beach has changed, too. It {4} to be quiet, with wild flowers near the sand and birds singing in the trees. Some of the trees were cut down to {5} people to build hotels. My grandfather says he misses the old days, but he is happy that the village has a new school and a better road.""", [
 ("only|even|yet|ever", "only + số lượng: chỉ có.", "Trước kia hơn một trăm, nay chỉ còn hai mươi → only.", ("even: thậm chí, không hợp nghĩa.", "yet dùng cuối câu phủ định, nghi vấn.", "ever: đã từng.")),
 ("survive|outlive|arrive|revise", "survive: sống sót, tồn tại.", "Không bắt đủ cá để sống → survive.", ("outlive + tân ngữ: sống lâu hơn ai.", "arrive: đến nơi.", "revise: ôn tập.")),
 ("to|of|at|from", "rent something to somebody: cho ai thuê.", "Cho khách du lịch thuê phòng → to.", ("of chỉ sở hữu.", "at chỉ địa điểm.", "rent from: thuê của ai, ngược nghĩa.")),
 ("used|use|uses|is used", "used to + V: đã từng (nay không còn).", "Trước kia bãi biển yên tĩnh → used to be.", ("Phải là used.", "Phải là used.", "be used to V: được dùng để.")),
 ("allow|let|make|stop", "allow somebody to V: cho phép ai làm gì.", "Có people to build → allow.", ("let + sb + V, không có to.", "make + sb + V, không có to.", "stop + sb + from V-ing.")),
], """• only twenty. • survive. • rent sth to sb. • used to V. • allow sb to V, let sb V.""",
"""Cuộc sống ở làng chài của ông tôi đã thay đổi nhiều. Năm mươi năm trước có hơn một trăm thuyền đánh cá, nhưng giờ {1} chỉ còn hai mươi chiếc. Nhiều người trẻ rời làng vì họ không đánh bắt đủ cá để {2} sống. Những gia đình ở lại thường kiếm thêm tiền bằng cách {3} cho khách du lịch thuê phòng.

Bãi biển cũng đã thay đổi. Nơi đây {4} từng yên tĩnh, có hoa dại gần bãi cát và chim hót trên cây. Một số cây đã bị chặt để {5} cho phép người ta xây khách sạn. Ông tôi nói ông nhớ ngày xưa, nhưng ông vui vì làng có trường học mới và con đường tốt hơn.""")

reading = ("""Online learning has become popular with students of all ages. To join a class, you only need a computer or a phone and an Internet connection. Online lessons save time because students do not have to travel. Many courses are recorded, so you can watch a difficult part again as many times as you like. Some courses are free, and you can choose teachers from other cities or even other countries.

However, online learning also has some disadvantages. It depends on the Internet, so when the connection is slow, students may miss part of the lesson. Looking at a screen for hours is bad for the eyes. The main disadvantage is that students have fewer chances to talk and work with their classmates. Some feel lonely and soon stop paying attention.

Teachers believe that the best way is to use both. Students can learn new words or watch videos at home, and then practise speaking and do group work in class. In this way, they enjoy the benefits of both kinds of learning.""", [
 ask("What does the passage mainly discuss?", "Advantages and disadvantages of online learning.|How to choose a good computer.|The price of online courses.|Why schools should be closed.", "Hỏi ý chính: xem mỗi đoạn nói về điều gì.", "Đoạn 1 nêu ưu điểm, đoạn 2 nêu nhược điểm, đoạn 3 nêu cách kết hợp.", ("Máy tính chỉ là một chi tiết.", "Bài chỉ nhắc một số khóa miễn phí.", "Bài không nói nên đóng cửa trường."), "Bài đọc chủ yếu bàn về điều gì? – Ưu và nhược điểm của học trực tuyến."),
 ask("Which of the following is NOT mentioned as an advantage of online learning?", "Students get higher marks.|Students save travelling time.|Students can watch lessons again.|Students can learn from teachers in other places.", "Câu hỏi NOT: tìm ba ý có trong bài.", "Bài không nói học trực tuyến giúp điểm cao hơn.", ("Đoạn 1: save time because students do not have to travel.", "Đoạn 1: watch a difficult part again.", "Đoạn 1: teachers from other cities or even other countries."), "Điều nào KHÔNG được nêu là ưu điểm của học trực tuyến? – Học sinh được điểm cao hơn."),
 ask("The word “It” in the second paragraph refers to ___.", "online learning|the Internet|a screen|the lesson", "It đứng đầu câu thường thay cho chủ ngữ của câu trước.", "Câu trước: online learning also has … It depends on the Internet → It = online learning.", ("Internet không thể phụ thuộc vào chính nó.", "Màn hình được nhắc ở câu sau.", "Không hợp nghĩa."), "Từ “It” ở đoạn hai chỉ việc học trực tuyến."),
 ask("According to the passage, why do some students feel lonely?", "They do not work with their classmates very often.|Their teachers live in other countries.|Their eyes hurt.|They have no computer.", "Tìm từ lonely ở đoạn 2 và đọc câu ngay trước.", "Đoạn 2: fewer chances to talk and work with their classmates.", ("Đây là chi tiết nêu trong phần ưu điểm.", "Đau mắt là nhược điểm khác.", "Muốn học trực tuyến thì phải có thiết bị."), "Vì sao một số học sinh thấy cô đơn? – Các em không thường xuyên làm việc cùng bạn học."),
 ask("The word “benefits” in the last paragraph is closest in meaning to ___.", "advantages|problems|prices|exercises", "benefit: lợi ích.", "enjoy the benefits: hưởng lợi ích → advantages.", ("problems: vấn đề, trái nghĩa.", "prices: giá cả.", "exercises: bài tập."), "Từ “benefits” ở đoạn cuối gần nghĩa nhất với: lợi ích, ưu điểm."),
], """Bài đọc nêu ưu điểm, nhược điểm của học trực tuyến và cách kết hợp với học trên lớp. However báo hiệu chuyển sang nhược điểm. Câu hỏi NOT: loại các ý có trong bài.""",
"""Học trực tuyến đã trở nên phổ biến với học sinh mọi lứa tuổi. Để tham gia lớp học, bạn chỉ cần máy tính hoặc điện thoại và kết nối Internet. Các bài học trực tuyến tiết kiệm thời gian vì học sinh không phải đi lại. Nhiều khóa học được ghi lại nên bạn có thể xem lại phần khó bao nhiêu lần tùy thích. Một số khóa học miễn phí, và bạn có thể chọn giáo viên ở thành phố khác, thậm chí ở nước khác.

Tuy nhiên, học trực tuyến cũng có một số nhược điểm. Nó phụ thuộc vào Internet, vì vậy khi mạng chậm, học sinh có thể bỏ lỡ một phần bài học. Nhìn màn hình nhiều giờ có hại cho mắt. Nhược điểm chính là học sinh có ít cơ hội nói chuyện và làm việc với bạn cùng lớp hơn. Một số em thấy cô đơn và nhanh chóng mất tập trung.

Các giáo viên tin rằng cách tốt nhất là dùng cả hai. Học sinh có thể học từ mới hoặc xem video ở nhà, rồi luyện nói và làm việc nhóm trên lớp. Bằng cách này, các em được hưởng lợi ích của cả hai cách học.""")

rws = ([
 rw("If only I could speak French.", "I wish", "{that |}I could speak French", "If only = I wish: giá mà; động từ sau đó lùi về quá khứ.", "If only I could → I wish I could.", "Ước gì tôi nói được tiếng Pháp."),
 rw("We can finish this work tomorrow.", "This work", "can be finished {|by us }tomorrow || can be finished tomorrow by us", "Bị động với động từ khuyết thiếu: can be + quá khứ phân từ.", "can finish → can be finished.", "Công việc này có thể được hoàn thành vào ngày mai."),
 rw("“I live in a small town near the sea,” Hung said.", "Hung said that he", "{lived|lives} in a small town near the sea", "Câu tường thuật: lùi một thì, hiện tại đơn → quá khứ đơn.", "I live → he lived.", "Hùng nói cậu ấy sống ở một thị trấn nhỏ gần biển."),
 rw("He is too weak to carry that box.", "He isn't", "strong enough to carry that box", "too + tính từ + to V = not + tính từ trái nghĩa + enough to V.", "too weak → not strong enough.", "Anh ấy không đủ khỏe để mang chiếc hộp đó."),
 rw("In spite of the heavy traffic, we arrived on time.", "Although", "{the traffic was heavy|the traffic was very heavy|there was heavy traffic|there was a lot of traffic}, we {|still }arrived on time", "In spite of + danh từ = Although + mệnh đề.", "the heavy traffic → the traffic was heavy.", "Mặc dù đường đông xe, chúng tôi vẫn đến đúng giờ."),
], """• If only = I wish. • can be + V3. • tường thuật lùi thì. • too weak = not strong enough. • Although + mệnh đề, In spite of + danh từ.""")

cues = ([
 cu("My sister / enjoy / take / photos / flowers.", "My sister {enjoys|enjoyed} taking photos of flowers", "enjoy + V-ing; take photos of.", "Chủ ngữ số ít → enjoys taking; photos of flowers.", "Chị tôi thích chụp ảnh hoa."),
 cu("He / often / take part / voluntary work / his school.", "He often {takes|took} part in voluntary work {at|in|for} his school", "take part in: tham gia.", "Chủ ngữ số ít, often → takes part in.", "Cậu ấy thường tham gia công việc tình nguyện ở trường."),
 cu("There / always / a lot of / people / the market / Sundays.", "There {are|were} always a lot of people {at|in} the market on Sundays", "There are + danh từ số nhiều; on + ngày trong tuần.", "people số nhiều → are; on Sundays.", "Chủ nhật nào ở chợ cũng có nhiều người."),
 cu("Our teacher / suggest / go / the library / find / information.", "Our teacher {suggested|suggests} going to the library to find {|some |the |more }information || Our teacher {suggested|suggests} {that |}we {should |}go to the library to find {|some |the }information", "suggest + V-ing; to V chỉ mục đích.", "suggested going …; to find.", "Thầy giáo gợi ý đến thư viện để tìm thông tin."),
 cu("The cake / I / eat / yesterday / make / my grandmother.", "The cake {|which |that }I ate yesterday was made by my grandmother", "Mệnh đề quan hệ có thể bỏ which; bị động was made by.", "I ate yesterday; bánh được làm → was made by.", "Chiếc bánh tôi ăn hôm qua do bà tôi làm."),
], """• enjoy + V-ing. • take part in. • There are … on Sundays. • suggest + V-ing; to V chỉ mục đích. • was made by.""")

build(7, "năm học 2019–2020 (Lạng Sơn)", phon, mcq, wfs, cl, reading, rws, cues)
