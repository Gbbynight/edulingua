import re
from dsl import ph, m, t, group, exam, ask, cues, pick, two

P = "Phát âm"
g1 = group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "b**a**ll|bɔːl|ɔː|quả bóng", "h**a**ll|hɔːl|ɔː|hội trường", "t**a**ll|tɔːl|ɔː|cao", "s**a**lad|ˈsæləd|æ|món rau trộn", ans=3),
 ph(P, "sh**ow**er|ˈʃaʊə(r)|aʊ|vòi hoa sen", "gr**ow**|ɡrəʊ|əʊ|trồng, lớn lên", "p**ow**er|ˈpaʊə(r)|aʊ|sức mạnh", "eyebr**ow**|ˈaɪbraʊ|aʊ|lông mày", ans=1),
 ph(P, "**th**irteen|ˌθɜːˈtiːn|θ|mười ba", "**th**eir|ðeə(r)|ð|của họ", "ano**th**er|əˈnʌðə(r)|ð|một … khác", "clo**th**es|kləʊðz|ð|quần áo", ans=0),
 ph(P, "fork**s**|fɔːks|s|cái dĩa", "plate**s**|pleɪts|s|cái đĩa", "spoon**s**|spuːnz|z|cái thìa", "chopstick**s**|ˈtʃɒpstɪks|s|đôi đũa", ans=2),
 ph(P, "gl**o**ve|ɡlʌv|ʌ|găng tay", "b**o**ne|bəʊn|əʊ|cái xương", "m**o**nth|mʌnθ|ʌ|tháng", "n**o**thing|ˈnʌθɪŋ|ʌ|không gì cả", ans=1),
], """Điểm cần nhớ:
• a trong cụm -all thường đọc /ɔː/ (ball, hall, tall); salad đọc /æ/.
• ow có hai cách đọc hay gặp: /aʊ/ (shower, power) và /əʊ/ (grow).
• th đọc /θ/ (thirteen) hoặc /ð/ (their, another). • Đuôi -s đọc /s/ sau /k/, /t/ (forks, plates), đọc /z/ sau /n/ (spoons).
• o đọc /ʌ/ trong một số từ quen thuộc: glove, month, nothing.""")

G = "Chọn đáp án đúng"
g2 = group("LANGUAGE", "Bài 2. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "Grandpa waters the flowers in the morning and in the evening. He waters them ___ a day.", ["once", "twice", "second", "two time"], 1, "twice a day: hai lần một ngày.", "Buổi sáng và buổi tối là hai lần → twice.", ["once là một lần.", "second là số thứ tự.", "two đi với danh từ số nhiều: two times."], "Ông tưới hoa vào buổi sáng và buổi tối. Ông tưới hoa hai lần một ngày.", ["water|ˈwɔːtə(r)|tưới"]),
 m(G, "My cousins often play video games in ___ free time.", ["his", "her", "them", "their"], 3, "Tính từ sở hữu: they → their.", "My cousins = they → their.", ["his chỉ của một người nam.", "her chỉ của một người nữ.", "them là đại từ tân ngữ, không đứng trước danh từ để chỉ sở hữu."], "Anh chị em họ của tôi thường chơi điện tử lúc rảnh."),
 m(G, "Lan hates spicy food. She ___ eats it.", ["never", "always", "usually", "often"], 0, "never: không bao giờ.", "hates (ghét) → không bao giờ ăn.", ["always (luôn luôn) trái nghĩa với hates.", "usually (thường xuyên) trái nghĩa với hates.", "often (thường) trái nghĩa với hates."], "Lan ghét đồ ăn cay. Bạn ấy không bao giờ ăn.", ["spicy|ˈspaɪsi|cay"]),
 m(G, "Would you like ___ a doctor in the future?", ["be", "being", "to be", "are"], 2, "would like + to V.", "Sau would like → to be.", ["Thiếu to.", "would like không đi với V-ing.", "are là động từ đã chia."], "Tương lai bạn có muốn làm bác sĩ không?", ["in the future|ɪn ðə ˈfjuːtʃə(r)|trong tương lai"]),
 m(G, "It's late. I need ___ home now.", ["go", "to go", "to going", "going"], 1, "need + to V: cần làm gì.", "Chủ ngữ I, sau need → to go.", ["Thiếu to.", "Sau to dùng động từ nguyên mẫu.", "Người cần làm gì thì dùng need to V."], "Muộn rồi. Bây giờ tôi cần về nhà."),
 m(G, "Please buy a ___ of jam for breakfast.", ["bar", "loaf", "slice", "jar"], 3, "a jar of jam: một lọ mứt.", "Mứt đựng trong lọ thủy tinh → jar.", ["bar đi với chocolate, soap.", "loaf đi với bread.", "slice đi với bread, cheese, cake."], "Mua giúp một lọ mứt cho bữa sáng nhé.", ["jar|dʒɑː(r)|cái lọ", "jam|dʒæm|mứt"]),
 m(G, "“What ___ your new neighbors like?” – “They're very kind.”", ["are", "is", "do", "does"], 0, "What + be + S + like?: hỏi tính cách, đặc điểm.", "neighbors số nhiều, trả lời về tính cách → are.", ["is đi với chủ ngữ số ít.", "What do … like? hỏi sở thích, không khớp với câu trả lời.", "does đi với chủ ngữ số ít và hỏi sở thích."], "“Hàng xóm mới của bạn là người thế nào?” – “Họ rất tốt bụng.”"),
 m(G, "Why ___ ask the teacher for help?", ["you don't", "not you", "don't you", "you not"], 2, "Why don't you + V?: gợi ý, khuyên.", "Câu hỏi đảo trợ động từ → don't you.", ["Câu hỏi phải đảo trợ động từ lên trước chủ ngữ.", "Thiếu trợ động từ do.", "Thiếu trợ động từ do."], "Sao bạn không nhờ thầy cô giúp?"),
 m(G, "“How ___ is this schoolbag?” – “It's about two kilos.”", ["much", "heavy", "many", "long"], 1, "How heavy: hỏi cân nặng.", "two kilos là cân nặng → heavy.", ["How much is…? hỏi giá tiền.", "How many đi với danh từ số nhiều.", "How long hỏi chiều dài, thời gian."], "“Cặp sách này nặng bao nhiêu?” – “Khoảng hai cân.”"),
 m(G, "“___ turn is it now, yours or mine?”", ["Who's", "Who", "Where", "Whose"], 3, "Whose + danh từ: của ai.", "yours or mine chỉ sở hữu → Whose turn.", ["Who's = Who is, không đứng trước danh từ turn.", "Who hỏi người, không chỉ sở hữu.", "Where hỏi nơi chốn."], "“Bây giờ đến lượt ai, bạn hay tôi?”", ["turn|tɜːn|lượt"]),
 m(G, "Each student ___ a locker at school.", ["has", "have", "having", "to have"], 0, "Each + danh từ số ít + động từ số ít.", "Each student số ít → has.", ["have đi với chủ ngữ số nhiều.", "having thiếu to be.", "to have không làm động từ chính của câu."], "Mỗi học sinh có một tủ đồ ở trường.", ["locker|ˈlɒkə(r)|tủ đồ cá nhân"]),
 m(G, "I'm going to have some soup. What ___ you, Linh?", ["for", "with", "about", "of"], 2, "What about you?: còn bạn thì sao.", "Hỏi lại người nghe → What about you.", ["Không nói What for you trong trường hợp này.", "Không nói What with you trong trường hợp này.", "Không nói What of you trong giao tiếp thông thường."], "Tôi sẽ ăn súp. Còn bạn thì sao, Linh?"),
 m(G, "There are ___ people at the market on Sunday mornings.", ["hundred of", "hundreds of", "hundreds", "two hundreds"], 1, "hundreds of + danh từ số nhiều: hàng trăm.", "Số lượng không chính xác → hundreds of.", ["Khi có of phải dùng hundreds.", "Thiếu of trước people.", "Sau số từ không thêm -s: two hundred."], "Sáng Chủ nhật có hàng trăm người ở chợ."),
 m(G, "“___ are you going to sit next to on the bus?” – “My friend Mai.”", ["Where", "What", "When", "Who"], 3, "Who … next to?: ngồi cạnh ai.", "Trả lời My friend Mai là người → Who.", ["Where hỏi nơi chốn.", "What hỏi vật.", "When hỏi thời gian."], "“Bạn sẽ ngồi cạnh ai trên xe buýt?” – “Bạn Mai của tôi.”"),
 m(G, "It is raining heavily today. The weather today is ___ than usual.", ["worse", "bad", "worst", "badder"], 0, "So sánh hơn đặc biệt: bad → worse.", "Có than → worse.", ["bad là dạng thường.", "worst là so sánh nhất.", "Không dùng badder."], "Hôm nay trời mưa to. Thời tiết hôm nay xấu hơn mọi khi.", ["than usual|ðən ˈjuːʒuəl|so với mọi khi"]),
 m(G, "They usually travel to Ha Noi ___.", ["with train", "in train", "by train", "by a train"], 2, "by + phương tiện, không có mạo từ.", "by train: bằng tàu hỏa.", ["with không chỉ phương tiện đi lại.", "in train thiếu mạo từ và không chỉ cách đi.", "Sau by không dùng a trước tên phương tiện."], "Họ thường đi Hà Nội bằng tàu hỏa."),
 m(G, "Which is ___, a plane or a car?", ["fastest", "faster", "the fastest", "more fast"], 1, "So sánh hai vật: adj-er.", "Chỉ có hai vật → faster.", ["fastest dùng khi so sánh từ ba vật trở lên.", "the fastest dùng khi so sánh từ ba vật trở lên.", "fast là tính từ ngắn, không dùng more."], "Cái nào nhanh hơn, máy bay hay ô tô?"),
 m(G, "The cinema is ___ the supermarket. You only need to cross the street.", ["between", "in", "far", "opposite"], 3, "opposite + nơi chốn: đối diện.", "Chỉ cần sang đường là tới → opposite.", ["between cần hai đối tượng.", "in: ở trong, không hợp với việc sang đường.", "far thiếu from và trái nghĩa."], "Rạp chiếu phim đối diện siêu thị. Bạn chỉ cần sang đường."),
 m(G, "There is only ___ butter left, so we can't make a big cake.", ["a little", "a few", "many", "any"], 0, "a little + danh từ không đếm được.", "butter không đếm được → a little.", ["a few đi với danh từ đếm được số nhiều.", "many đi với danh từ đếm được số nhiều.", "Không nói only any."], "Chỉ còn một ít bơ nên chúng ta không làm được bánh to.", ["butter|ˈbʌtə(r)|bơ"]),
 m(G, "My aunt has ___ hair.", ["brown short", "a short brown", "short brown", "short a brown"], 2, "Trật tự: độ dài + màu sắc + danh từ; hair (mái tóc) không dùng a.", "short đứng trước brown.", ["Màu sắc đứng sau độ dài.", "hair không đếm được, không dùng a.", "a không đứng giữa hai tính từ."], "Dì tôi có mái tóc nâu ngắn."),
], """Các điểm chính trong bài:
• Tần suất: twice a day, never. • would like / need + to V. • What are they like? hỏi tính cách.
• Whose + danh từ; Each + danh từ số ít. • a little + danh từ không đếm được; hundreds of + danh từ số nhiều.
• So sánh: bad → worse; hai vật → faster. • by train, opposite, a jar of jam. • Tính từ: short brown hair.""")

W = "Cấu tạo từ"
g3 = group("LANGUAGE", "Bài 3. Cấu tạo từ", "Cho dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(W, "Her brother is a famous ___. He is in many films. (act)", "actor", "act + -or = actor: nam diễn viên.", "Sau a famous cần danh từ chỉ người, he → actor.", "Anh trai cô ấy là diễn viên nổi tiếng. Anh ấy đóng nhiều phim.", ["actor|ˈæktə(r)|nam diễn viên"]),
 t(W, "My cousin wants to be a ___. She goes to ballet class every day. (dance)", "dancer", "dance + -r = dancer: diễn viên múa.", "Sau a cần danh từ chỉ người → dancer.", "Em họ tôi muốn làm diễn viên múa. Ngày nào em cũng đi học múa ba lê.", ["dancer|ˈdɑːnsə(r)|diễn viên múa"]),
 t(W, "What ___ are your new classmates? – They are Korean. (nation)", "nationality", "nation → nationality: quốc tịch.", "Trả lời Korean là quốc tịch → nationality.", "Các bạn mới cùng lớp của bạn quốc tịch gì? – Các bạn ấy là người Hàn Quốc.", ["nationality|ˌnæʃəˈnæləti|quốc tịch"]),
 t(W, "It is very ___ this morning, so we can't see the sun. (cloud)", "cloudy", "cloud + -y = cloudy: nhiều mây.", "is very + tính từ → cloudy.", "Sáng nay trời nhiều mây nên chúng tôi không nhìn thấy mặt trời.", ["cloudy|ˈklaʊdi|nhiều mây"]),
 t(W, "My cold is gone. I feel ___ now, thank you. (good)", ["better", "well"], "good → better: khỏe hơn; well: khỏe.", "Nói về sức khỏe sau khi khỏi ốm → better.", "Tôi khỏi cảm lạnh rồi. Bây giờ tôi thấy khỏe hơn, cảm ơn bạn."),
 t(W, "All my ___ come to our house at Tet: my uncles, my aunts and my cousins. (relate)", ["relatives", "relations"], "relate → relative: họ hàng.", "Sau All my cần danh từ số nhiều → relatives.", "Tất cả họ hàng đến nhà tôi dịp Tết: chú bác, cô dì và anh chị em họ.", ["relative|ˈrelətɪv|họ hàng"]),
 t(W, "There are thirty-five desks in our ___. (class)", "classroom", "class → classroom: phòng học.", "Bàn đặt trong phòng học → classroom.", "Trong phòng học của chúng tôi có ba mươi lăm cái bàn.", ["classroom|ˈklɑːsruːm|phòng học"]),
 t(W, "Our teacher is very ___. She always smiles at us. (friend)", "friendly", "friend + -ly = friendly: thân thiện (tính từ).", "is very + tính từ → friendly.", "Cô giáo chúng tôi rất thân thiện. Cô luôn mỉm cười với chúng tôi.", ["friendly|ˈfrendli|thân thiện"]),
 t(W, "Hoa is the ___ of our English club. (lead)", "leader", "lead + -er = leader: người lãnh đạo, trưởng nhóm.", "Sau the và trước of cần danh từ → leader.", "Hoa là trưởng câu lạc bộ tiếng Anh của chúng tôi.", ["leader|ˈliːdə(r)|trưởng nhóm"]),
], """Các hậu tố trong bài:
• Chỉ người: -er/-or (dancer, leader, actor). • Tính từ: -y (cloudy), -ly (friendly là tính từ, không phải trạng từ).
• Danh từ: nationality, relatives, classroom. • good → better khi nói đã khỏe hơn.""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g4 = group("LANGUAGE", "Bài 4. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "There ___ a lot of books on this shelf. (be)", "are", "There are + danh từ số nhiều.", "books số nhiều → are.", "Trên giá này có nhiều sách."),
 t(C, "The twins ___ a snowman in the garden at the moment. (make)", "are making", "Hiện tại tiếp diễn: at the moment.", "The twins số nhiều → are making (bỏ e).", "Lúc này cặp song sinh đang đắp người tuyết trong vườn.", ["twins|twɪnz|cặp song sinh"]),
 t(C, "___ your sister ___ a horse? – Yes, she can. (ride)" + TW, two("Can", "ride"), "Câu hỏi với can: Can + S + V nguyên mẫu?", "Trả lời Yes, she can → Can … ride.", "Chị bạn biết cưỡi ngựa không? – Có.", None, "Can your sister ride a horse? Yes, she can."),
 t(C, "My mother ___ to work on Saturdays. (not go)", ["doesn't go", "does not go"], "Phủ định hiện tại đơn: S số ít + doesn't + V.", "on Saturdays chỉ thói quen → doesn't go.", "Mẹ tôi không đi làm vào các thứ Bảy."),
 t(C, "You should ___ more water on hot days. (drink)", "drink", "should + V nguyên mẫu: nên.", "Sau should dùng drink.", "Bạn nên uống nhiều nước hơn vào những ngày nóng."),
 t(C, "Don't ___ your bag on the floor. (put)", "put", "Câu mệnh lệnh phủ định: Don't + V nguyên mẫu.", "Sau Don't dùng put.", "Đừng để túi trên sàn nhà."),
 t(C, "What ___ your brother ___ for lunch every day? (have)" + TW, two("does", "have"), "What + does + S số ít + V nguyên mẫu?", "every day, your brother số ít → does … have.", "Hằng ngày em trai bạn ăn gì vào bữa trưa?", None, "What does your brother have for lunch every day?"),
 t(C, "___ you ___ near the sea? – Yes, I do. (live)" + TW, two("Do", "live"), "Do + you + V nguyên mẫu?", "Trả lời Yes, I do → Do … live.", "Bạn có sống gần biển không? – Có.", None, "Do you live near the sea? Yes, I do."),
 t(C, "How often ___ they ___ their aunt? – Once a month. (visit)" + TW, two("do", "visit"), "How often + do + S số nhiều + V?", "they số nhiều → do … visit.", "Họ đến thăm dì bao lâu một lần? – Mỗi tháng một lần.", None, "How often do they visit their aunt? Once a month."),
 t(C, "Mai isn't going to watch TV tonight. She ___ her grandmother with the cooking. (help)", ["is going to help", "'s going to help", "will help", "'ll help", "is helping", "'s helping"], "be going to + V: dự định.", "tonight, câu trước dùng be going to → is going to help.", "Tối nay Mai sẽ không xem ti vi. Bạn ấy sẽ giúp bà nấu ăn."),
], """• Sau can, should, Don't dùng động từ nguyên mẫu. • Câu hỏi hiện tại đơn: Do/Does + S + V nguyên mẫu.
• Nhìn câu trả lời ngắn để chọn trợ động từ: Yes, she can → Can; Yes, I do → Do.
• at the moment → tiếp diễn; tonight (dự định) → be going to.""")

g5 = group("LANGUAGE", "Bài 5. Tìm phần gạch chân sai", "Mỗi câu có bốn phần gạch chân, trong đó có một phần sai. Chọn phần sai.", [
 pick("Our **school** **have** **a** big **playground**.", 1, "has", "S số ít + has.", "Our school số ít.", "Trường chúng tôi có một sân chơi rộng.", ["playground|ˈpleɪɡraʊnd|sân chơi"]),
 pick("**What** is your house? – **It** is **opposite** **the** bank.", 0, "Where", "Where: hỏi nơi chốn.", "Câu trả lời nói về vị trí.", "Nhà bạn ở đâu? – Đối diện ngân hàng."),
 pick("They **often** **go** jogging **at** **the** morning.", 2, "in", "in the morning: vào buổi sáng.", "Trước the morning dùng in.", "Họ thường chạy bộ vào buổi sáng.", ["go jogging|ˌɡəʊ ˈdʒɒɡɪŋ|đi chạy bộ"]),
 pick("There **are** **a lot of** **bird** **in** the tree.", 2, "birds", "a lot of + danh từ đếm được số nhiều.", "Có are nên danh từ phải ở số nhiều.", "Trên cây có nhiều chim."),
 pick("**Who** **does** she **go** to school? – **By** bus.", 0, "How", "How: hỏi phương tiện.", "Trả lời By bus là phương tiện.", "Cô ấy đến trường bằng gì? – Bằng xe buýt."),
 pick("My father **is** **talking** **to** **he** on the phone.", 3, "him", "Sau giới từ dùng đại từ tân ngữ.", "to + him.", "Bố tôi đang nói chuyện điện thoại với chú ấy."),
 pick("There **is** **some** **potatoes** **in** the basket.", 0, "are", "There are + danh từ số nhiều.", "potatoes số nhiều.", "Trong giỏ có mấy củ khoai tây.", ["basket|ˈbɑːskɪt|cái giỏ"]),
 pick("Nam **cleans** **his** room **two** **a** week.", 2, "twice", "twice a week: hai lần một tuần.", "Chỉ số lần dùng twice.", "Nam dọn phòng hai lần một tuần."),
 pick("**Does** **your** parents **get up** **early**?", 0, "Do", "Do + S số nhiều + V?", "your parents số nhiều.", "Bố mẹ bạn có dậy sớm không?"),
 pick("She **can** **speaks** English **and** **a little** French.", 1, "speak", "can + V nguyên mẫu.", "Sau can động từ không thêm -s.", "Cô ấy nói được tiếng Anh và một chút tiếng Pháp."),
], """Các nhóm lỗi: hòa hợp chủ ngữ – động từ (school has, potatoes are, Do your parents); từ hỏi (Where, How); giới từ (in the morning); số nhiều (birds); đại từ tân ngữ (to him); số lần (twice); động từ sau can (speak).""")

GT = "Giới từ"
g6 = group("LANGUAGE", "Bài 6. Giới từ", "Điền một giới từ thích hợp vào mỗi chỗ trống.", [
 t(GT, "What ___ going to the zoo tomorrow, Nga?", "about", "What about + V-ing?: gợi ý.", "Rủ đi sở thú → about.", "Ngày mai đi sở thú nhé, Nga?"),
 t(GT, "We have an English test ___ Monday morning.", "on", "on + buổi của một ngày cụ thể.", "Monday morning có tên thứ → on.", "Chúng tôi có bài kiểm tra tiếng Anh vào sáng thứ Hai."),
 t(GT, "Hurry up! We don't want to be late ___ the concert.", "for", "late for: muộn, trễ.", "late đi với for.", "Nhanh lên! Chúng ta không muốn đến buổi hòa nhạc muộn.", ["concert|ˈkɒnsət|buổi hòa nhạc"]),
 t(GT, "Where are you from? – I'm ___ Korea.", "from", "be from + nơi chốn: đến từ.", "Trả lời câu hỏi Where … from? → from.", "Bạn đến từ đâu? – Tôi đến từ Hàn Quốc."),
 t(GT, "This book is full ___ beautiful pictures.", "of", "full of: đầy.", "full đi với of.", "Cuốn sách này có đầy tranh đẹp."),
], """Năm cụm cần nhớ: What about + V-ing; on Monday morning (có tên thứ thì dùng on, không dùng in); late for; be from; full of.""")

D = "Đọc – Điền từ"
P7 = """Shop assistant: Good morning. Can I (1) ___ you?
Nam: Yes, please. I'd (2) ___ some fruit for my grandmother.
Shop assistant: We have oranges, apples and mangoes today. What (3) ___ you want?
Nam: Some mangoes, please. How (4) ___ are they?
Shop assistant: They are sixty thousand dong (5) ___ kilo.
Nam: Two kilos, please.
Shop assistant: Here you (6) ___. Do you need anything (7) ___?
Nam: Yes. Are (8) ___ any grapes?
Shop assistant: I'm sorry. We don't have (9) ___ grapes today.
Nam: That's all right. How much is it altogether?
Shop assistant: One hundred and twenty thousand dong.
Nam: Here is the money. (10) ___ you very much.
Shop assistant: You're welcome. Goodbye!"""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, re.sub(r"___( \(\w+\))?", acc[0], sent), skill="Reading")
g7 = group("READING", "Bài 7. Điền một từ vào hội thoại", "Đọc hội thoại ở cửa hàng hoa quả và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "Good morning. Can I ___ you?", "help", "Can I help you?: Tôi giúp gì được cho bạn?", "Câu chào khách ở cửa hàng.", "Chào em. Cô giúp gì được cho em?"),
 b(2, "I'd ___ some fruit for my grandmother.", "like", "I'd like = I would like: tôi muốn.", "Sau I'd là like.", "Em muốn mua ít hoa quả cho bà."),
 b(3, "What ___ you want?", "do", "Câu hỏi hiện tại đơn: What + do + you + V?", "want là động từ thường, you → do.", "Em muốn mua gì?"),
 b(4, "Some mangoes, please. How ___ are they?", "much", "How much: hỏi giá tiền.", "Câu trả lời là giá tiền → much.", "Cho em ít xoài. Xoài giá bao nhiêu ạ?"),
 b(5, "They are sixty thousand dong ___ kilo.", ["a", "per", "each"], "a kilo: mỗi cân.", "Chỉ giá mỗi cân → a (hoặc per).", "Sáu mươi nghìn đồng một cân."),
 b(6, "Two kilos, please. – Here you ___.", ["are", "go"], "Here you are: của bạn đây.", "Nói khi đưa đồ cho ai.", "Cho em hai cân. – Của em đây."),
 b(7, "Do you need anything ___?", ["else", "more"], "anything else: thêm gì khác.", "Hỏi khách có mua thêm không → else.", "Em có cần gì nữa không?"),
 b(8, "Yes. Are ___ any grapes?", "there", "Are there + danh từ số nhiều?", "Hỏi có nho không → there.", "Dạ có. Có nho không ạ?"),
 b(9, "I'm sorry. We don't have ___ grapes today.", "any", "any dùng trong câu phủ định.", "don't have, grapes số nhiều → any.", "Cô xin lỗi. Hôm nay không có nho."),
 b(10, "Here is the money. ___ you very much.", "Thank", "Thank you very much: cảm ơn nhiều.", "Người bán đáp You're welcome → câu trước là lời cảm ơn.", "Em gửi tiền ạ. Em cảm ơn cô nhiều."),
], """Các câu hay dùng khi mua hàng:
• Người bán: Can I help you? Do you need anything else? Here you are. You're welcome.
• Người mua: I'd like … How much are they? Are there any …? Thank you very much.
Tính tiền: 2 × 60.000 = 120.000 đồng.""", P7,
"""Người bán: Chào em. Cô giúp gì được cho em?
Nam: Dạ vâng. Em muốn mua ít hoa quả cho bà.
Người bán: Hôm nay có cam, táo và xoài. Em muốn mua gì?
Nam: Cho em ít xoài. Xoài giá bao nhiêu ạ?
Người bán: Sáu mươi nghìn đồng một cân.
Nam: Cho em hai cân.
Người bán: Của em đây. Em có cần gì nữa không?
Nam: Dạ có. Có nho không ạ?
Người bán: Cô xin lỗi. Hôm nay không có nho.
Nam: Không sao ạ. Tất cả hết bao nhiêu tiền ạ?
Người bán: Một trăm hai mươi nghìn đồng.
Nam: Em gửi tiền ạ. Em cảm ơn cô nhiều.
Người bán: Không có gì. Chào em!""")

P8 = """Ben is a student at a secondary school in Canada. He (1) ___ lessons from Monday to Friday. His favorite subject is science because he likes doing (2) ___. After school, he has many things (3) ___. On Mondays, he (4) ___ the piano. On Wednesdays, he takes part (5) ___ the chess club. (6) ___ Saturdays, he goes to the swimming pool with his sister. On Sundays, he stays at home and (7) ___ a good rest.
It is ten o'clock on Friday morning now. Ben and his classmates (8) ___ in the science lab. They are looking (9) ___ some small plants. Everybody is (10) ___ carefully."""
def q(n, sent, opts, ans, rule, why, wrong, vi):
    return m(D, f"Chỗ trống ({n}): {sent}", opts, ans, rule, why, wrong, vi, None, sent.replace("___", opts[ans]), skill="Reading")
g8 = group("READING", "Bài 8. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn và chọn phương án đúng cho mỗi chỗ trống.", [
 q(1, "He ___ lessons from Monday to Friday.", ["have", "having", "has", "to have"], 2, "Hiện tại đơn: he + has.", "He số ít → has.", ["have đi với chủ ngữ số nhiều, I, you.", "having thiếu to be.", "to have không làm động từ chính của câu."], "Bạn ấy có tiết học từ thứ Hai đến thứ Sáu."),
 q(2, "His favorite subject is science because he likes doing ___.", ["experiments", "meals", "songs", "stories"], 0, "do experiments: làm thí nghiệm.", "Môn khoa học → làm thí nghiệm.", ["meals đi với make, cook.", "songs đi với sing.", "stories đi với tell, read, write."], "Môn yêu thích của bạn ấy là khoa học vì bạn ấy thích làm thí nghiệm."),
 q(3, "After school, he has many things ___.", ["do", "to do", "doing", "does"], 1, "things + to V: những việc phải làm.", "Sau things dùng to do.", ["Thiếu to.", "Không dùng V-ing sau things trong nghĩa này.", "does là động từ đã chia."], "Sau giờ học, bạn ấy có nhiều việc để làm."),
 q(4, "On Mondays, he ___ the piano.", ["does", "makes", "listens", "practices"], 3, "practice the piano: tập đàn piano.", "piano là nhạc cụ → practices.", ["do không đi với the piano.", "makes the piano là làm ra đàn, không hợp nghĩa.", "listen cần giới từ to."], "Thứ Hai, bạn ấy tập đàn piano."),
 q(5, "On Wednesdays, he takes part ___ the chess club.", ["in", "at", "on", "with"], 0, "take part in: tham gia.", "Cụm cố định take part in.", ["Không nói take part at.", "Không nói take part on.", "Trước tên hoạt động, câu lạc bộ dùng in."], "Thứ Tư, bạn ấy tham gia câu lạc bộ cờ vua."),
 q(6, "___ Saturdays, he goes to the swimming pool with his sister.", ["In", "To", "On", "At"], 2, "on + thứ trong tuần.", "Saturdays là thứ → On.", ["in đi với tháng, năm, mùa, buổi.", "to chỉ hướng đi.", "at đi với giờ."], "Thứ Bảy, bạn ấy đi bể bơi với em gái."),
 q(7, "On Sundays, he stays at home and ___ a good rest.", ["does", "has", "makes", "goes"], 1, "have a rest: nghỉ ngơi.", "he số ít → has a good rest.", ["Không nói do a rest.", "Không nói make a rest.", "go không có tân ngữ a rest."], "Chủ nhật, bạn ấy ở nhà nghỉ ngơi."),
 q(8, "It is ten o'clock on Friday morning now. Ben and his classmates ___ in the science lab.", ["is sitting", "sitting", "sits", "are sitting"], 3, "Hiện tại tiếp diễn: dấu hiệu now.", "Ben and his classmates số nhiều → are sitting.", ["is đi với chủ ngữ số ít.", "Thiếu to be.", "sits đi với chủ ngữ số ít."], "Bây giờ là mười giờ sáng thứ Sáu. Ben và các bạn cùng lớp đang ngồi trong phòng thí nghiệm."),
 q(9, "They are looking ___ some small plants.", ["at", "to", "on", "of"], 0, "look at: nhìn, quan sát.", "Quan sát cây nhỏ → at.", ["Không nói look to với nghĩa quan sát.", "Không nói look on với nghĩa quan sát.", "Không nói look of."], "Các bạn đang quan sát mấy cây nhỏ."),
 q(10, "Everybody is ___ carefully.", ["work", "working", "works", "to work"], 1, "Hiện tại tiếp diễn: is + V-ing.", "Sau is, việc đang diễn ra → working.", ["Sau is không dùng động từ nguyên mẫu.", "Sau is không dùng động từ thêm -s.", "Không dùng is to work cho việc đang diễn ra."], "Mọi người đang làm việc cẩn thận."),
], """Đoạn một nói thói quen (hiện tại đơn: has, practices). Đoạn hai có now (hiện tại tiếp diễn: are sitting, are looking, is working).
Các cụm cần nhớ: do experiments, things to do, take part in, on Saturdays, have a rest, look at.""", P8,
"""Ben là học sinh một trường trung học cơ sở ở Ca-na-đa. Bạn ấy có tiết học từ thứ Hai đến thứ Sáu. Môn yêu thích của bạn ấy là khoa học vì bạn ấy thích làm thí nghiệm. Sau giờ học, bạn ấy có nhiều việc để làm. Thứ Hai, bạn ấy tập đàn piano. Thứ Tư, bạn ấy tham gia câu lạc bộ cờ vua. Thứ Bảy, bạn ấy đi bể bơi với em gái. Chủ nhật, bạn ấy ở nhà nghỉ ngơi.
Bây giờ là mười giờ sáng thứ Sáu. Ben và các bạn cùng lớp đang ngồi trong phòng thí nghiệm. Các bạn đang quan sát mấy cây nhỏ. Mọi người đang làm việc cẩn thận.""")

R = "Đọc hiểu"
P9 = """Dawa is a ten-year-old girl from a small village in Nepal. Her village is high in the mountains, and there are no roads there. She gets up at five o'clock and feeds the goats. Then she walks to school with her brother. It takes them an hour because the path is long and steep.
There are only two classrooms in her school, but the students love learning. After school, Dawa helps her father on the farm. In the evening, she does her homework by the fire. Dawa wants to be a doctor because there isn't a hospital near her village."""
def sa(ques, acc, rule, why, vi, full):
    return t(R, f"Trả lời câu hỏi, dùng từ trong bài:\n{ques}", acc, rule, why, vi, None, f"{ques} {full}", skill="Reading")
pl = ["in a small village in Nepal", "in a village in Nepal", "in Nepal", "in a small village", "in the mountains of Nepal", "in a small village in the mountains", "in a small village high in the mountains", "in a small village in the mountains of Nepal", "in a small village in the mountains in Nepal", "in the mountains", "in the mountains in Nepal", "in a village", "in a village in the mountains"]
g9 = group("READING", "Bài 9. Đọc và trả lời câu hỏi", "Đọc đoạn văn và trả lời câu hỏi bằng từ ngữ trong bài. Có thể trả lời ngắn gọn hoặc viết cả câu.", [
 sa("Where does Dawa live?", pl + ["a small village in Nepal", "Nepal"] + [f"{s} lives {x}." for s in ("She", "Dawa") for x in pl], "Where: hỏi nơi chốn.", "Bài viết “from a small village in Nepal”.", "Dawa sống ở đâu? – Ở một ngôi làng nhỏ ở Nê-pan.", "She lives in a small village in Nepal."),
 sa("What animals does Dawa feed in the morning?", ["goats", "the goats", "her goats", "They are goats."] + [f"{s} feeds {x}goats{e}." for s in ("She", "Dawa") for x in ("", "the ", "her ") for e in ("", " in the morning")], "What animals: hỏi con vật nào.", "Bài viết “feeds the goats”.", "Buổi sáng Dawa cho con gì ăn? – Dê.", "She feeds the goats."),
 sa("How long does it take Dawa to walk to school?", ["an hour", "one hour", "1 hour", "It takes an hour.", "It takes one hour.", "It takes 1 hour."] + [f"It takes {w} {h}{e}." for w in ("her", "Dawa") for h in ("an hour", "one hour", "1 hour") for e in ("", " to walk to school")] + ["It takes them an hour.", "It takes them one hour.", "It takes them 1 hour.", "It takes an hour to walk to school.", "It takes one hour to walk to school.", "It takes 1 hour to walk to school.", "It takes them an hour to walk to school.", "It takes them one hour to walk to school.", "It takes them 1 hour to walk to school."], "How long: hỏi khoảng thời gian.", "Bài viết “It takes them an hour”.", "Dawa đi bộ đến trường mất bao lâu? – Một tiếng.", "It takes her an hour."),
 sa("How many classrooms are there in her school?", ["two", "2", "two classrooms", "2 classrooms", "only two", "only two classrooms", "There are two.", "There are only two.", "Her school has two classrooms.", "Her school has only two classrooms.", "There are 2.", "There are only 2.", "only 2", "only 2 classrooms", "Her school has 2 classrooms.", "Her school has only 2 classrooms."] + [f"There are {o}{n} classrooms{e}." for o in ("", "only ") for n in ("two", "2") for e in ("", " in her school")], "How many: hỏi số lượng.", "Bài viết “There are only two classrooms in her school”.", "Trường của Dawa có mấy phòng học? – Hai phòng.", "There are two classrooms."),
 sa("Is there a hospital near her village?", ["No, there isn't.", "No, there is not.", "No", "No there isn't", "No, there isn't a hospital near her village.", "No, there is not a hospital near her village.", "There isn't a hospital near her village.", "No there is not", "No, there isn't a hospital.", "There is no hospital near her village.", "No, there is no hospital near her village.", "No, there is no hospital.", "No, there isn't one."], "Is there …? → Yes, there is / No, there isn't.", "Bài viết “there isn't a hospital near her village”.", "Gần làng của Dawa có bệnh viện không? – Không.", "No, there isn't."),
], """Mỗi câu hỏi ứng với một chi tiết: nơi sống (a small village in Nepal), con vật (goats), thời gian đi bộ (an hour), số phòng học (two), bệnh viện (isn't).
Câu hỏi Is there …? trả lời bằng Yes, there is hoặc No, there isn't.""", P9,
"""Dawa là một cô bé mười tuổi ở một ngôi làng nhỏ ở Nê-pan. Làng của em nằm trên núi cao và ở đó không có đường lớn. Em dậy lúc năm giờ và cho dê ăn. Sau đó em đi bộ đến trường với anh trai. Hai anh em đi mất một tiếng vì con đường mòn dài và dốc.
Trường của em chỉ có hai phòng học nhưng học sinh rất thích học. Sau giờ học, Dawa giúp bố làm ruộng. Buổi tối, em làm bài tập bên bếp lửa. Dawa muốn làm bác sĩ vì gần làng em không có bệnh viện.""")

g10 = group("WRITING", "Bài 10. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("My parents are fine, thank you.", "fine", ["How are your parents?", "How are they?", "How are your mom and dad?", "How are your mum and dad?"], "How + be + S?: hỏi thăm sức khỏe.", "fine là sức khỏe → How; my → your.", "Bố mẹ bạn có khỏe không?", "Bố mẹ tôi khỏe, cảm ơn bạn."),
 ask("The cats are black and white.", "black and white", ["What color are the cats?", "What color are they?", "What colors are the cats?", "What colors are they?", "What colour are the cats?", "What colour are they?", "What colours are the cats?", "What colours are they?", "What is the color of the cats?"], "What color: hỏi màu sắc.", "black and white là màu sắc → What color.", "Mấy con mèo màu gì?", "Mấy con mèo màu đen trắng."),
 ask("The keys are on the table.", "on the table", ["Where are the keys?", "Where are they?"], "Where: hỏi nơi chốn.", "Phần gạch chân là vị trí → Where.", "Chùm chìa khóa ở đâu?", "Chùm chìa khóa ở trên bàn."),
 ask("Hoa plays tennis every weekend.", "plays tennis", ["What does Hoa do every weekend?", "What does she do every weekend?"], "What + does + S + do?: hỏi hoạt động thường làm.", "plays tennis là hoạt động → What … do.", "Cuối tuần nào Hoa cũng làm gì?", "Cuối tuần nào Hoa cũng chơi quần vợt."),
 ask("The students are cleaning the classroom.", "cleaning the classroom", ["What are the students doing?", "What are they doing?"], "What + are + S + doing?: hỏi việc đang làm.", "Hoạt động đang diễn ra → doing.", "Các bạn học sinh đang làm gì?", "Các bạn học sinh đang dọn lớp."),
], """Phân biệt hai câu hỏi về hoạt động: What does Hoa do every weekend? (thói quen) và What are the students doing? (đang làm).
Các từ hỏi khác: sức khỏe → How; màu sắc → What color; vị trí → Where.""")

g11 = group("WRITING", "Bài 11. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("My brother / not want / go out / because / he / be / tired.", ["My brother doesn't want to go out because he is tired."], "want + to V; doesn't + V.", "not want → doesn't want; thêm to; be → is.", "Em trai tôi không muốn ra ngoài vì em mệt."),
 cues("How many / kilo / potatoes / your mother / need?", ["How many kilos of potatoes does your mother need?"], "How many kilos of + N + does + S + V?", "kilo → kilos, thêm of; mượn does.", "Mẹ bạn cần mấy cân khoai tây?"),
 cues("Thuy / and / her cousins / play / chess / the living room / now.", ["Thuy and her cousins are playing chess in the living room now."], "Hiện tại tiếp diễn: dấu hiệu now.", "Chủ ngữ số nhiều → are playing; thêm in.", "Bây giờ Thủy và các em họ đang chơi cờ trong phòng khách."),
 cues("Phong / feed / his fish / twice / day.", ["Phong feeds his fish twice a day.", "Phong feeds his fish twice per day."], "Hiện tại đơn; số lần + a + day.", "feed → feeds; thêm a.", "Phong cho cá ăn hai lần một ngày."),
 cues("There / be / two / tall tree / front / my house.", ["There are two tall trees in front of my house."], "There are + danh từ số nhiều; in front of.", "tree → trees; thêm in … of.", "Trước nhà tôi có hai cái cây cao."),
], """Các từ hay bị thiếu: to sau want; of sau kilos; a trong twice a day; in … of trong in front of.
Nhớ chia động từ theo dấu hiệu: now → are playing; twice a day → feeds.""")

exam(15, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10, g11], 120)
