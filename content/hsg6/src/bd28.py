import re
from dsl import ph, m, t, group, exam, rewrite, cues, two

G = "Chọn đáp án đúng"
g1 = group("LANGUAGE", "Bài 1. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "___ sport does your cousin like best?", ["Who", "How", "Which", "When"], 2, "Which + danh từ: hỏi lựa chọn.", "Hỏi môn thể thao nào → Which.", ["Who hỏi người.", "How không đứng trước danh từ sport.", "When hỏi thời gian."], "Anh họ bạn thích môn thể thao nào nhất?"),
 m(G, "Dad needs strong boots because he often goes ___ in the mountains.", ["hiking", "swimming", "sailing", "shopping"], 0, "go hiking: đi bộ đường dài.", "Ủng chắc, trên núi → hiking.", ["Đi bơi không cần ủng.", "Chèo thuyền buồm không diễn ra trên núi.", "Đi mua sắm không cần ủng chắc."], "Bố cần đôi ủng chắc vì bố thường đi bộ đường dài trên núi."),
 m(G, "My mother ___ aerobics in the park every morning.", ["plays", "goes", "do", "does"], 3, "do aerobics: tập thể dục nhịp điệu.", "My mother số ít → does.", ["aerobics không đi với play.", "aerobics không đi với go.", "do không đi với chủ ngữ số ít."], "Sáng nào mẹ tôi cũng tập thể dục nhịp điệu ở công viên.", ["aerobics|eəˈrəʊbɪks|thể dục nhịp điệu"]),
 m(G, "“Why don't we play cards?” – “___”", ["You're welcome.", "Good idea!", "Yes, we do.", "No, we aren't."], 1, "Đáp lại lời gợi ý: Good idea!", "Why don't we …? là lời gợi ý.", ["Câu này đáp lại lời cảm ơn.", "Lời gợi ý không trả lời bằng Yes, we do.", "Lời gợi ý không trả lời bằng to be."], "“Mình chơi bài nhé?” – “Ý hay đấy!”"),
 m(G, "Carlos can speak three ___: Spanish, English and French.", ["countries", "nationalities", "languages", "speeches"], 2, "language: ngôn ngữ.", "Spanish, English, French là ngôn ngữ → languages.", ["countries: các nước.", "nationalities: các quốc tịch.", "speeches: các bài phát biểu."], "Carlos nói được ba thứ tiếng: Tây Ban Nha, Anh và Pháp."),
 m(G, "People are cutting down many ___, so animals are losing their homes.", ["trees", "roads", "bridges", "houses"], 0, "cut down trees: chặt cây.", "Mất cây thì động vật mất chỗ ở → trees.", ["Không nói cut down roads.", "Không nói cut down bridges.", "Không nói cut down houses."], "Con người đang chặt nhiều cây nên động vật mất chỗ ở.", ["cut down|ˌkʌt ˈdaʊn|chặt, đốn"]),
 m(G, "There are ___ chairs in this room, so many people have to stand.", ["little", "a little", "a lot of", "few"], 3, "few + danh từ đếm được số nhiều: rất ít, không đủ.", "Nhiều người phải đứng → rất ít ghế → few.", ["little đi với danh từ không đếm được.", "a little đi với danh từ không đếm được.", "Có nhiều ghế thì mọi người không phải đứng."], "Phòng này có rất ít ghế nên nhiều người phải đứng."),
 m(G, "“Can I help you?” – “___, please. I'd like a kilo of grapes.”", ["No", "Yes", "Sorry", "Thanks"], 1, "Đáp lại người bán hàng: Yes, please.", "Khách muốn mua nho → Yes, please.", ["No trái với ý muốn mua hàng.", "Không nói Sorry, please.", "Không nói Thanks, please."], "“Tôi giúp gì được cho bạn?” – “Vâng. Cho tôi một cân nho.”", ["grape|ɡreɪp|quả nho"]),
 m(G, "My father ___ drinks coffee. He hates it.", ["never", "always", "often", "usually"], 0, "never: không bao giờ.", "Ghét cà phê → không bao giờ uống.", ["always: luôn luôn, trái với câu sau.", "often: thường, trái với câu sau.", "usually: thường xuyên, trái với câu sau."], "Bố tôi không bao giờ uống cà phê. Bố ghét nó.", ["hate|heɪt|ghét"]),
 m(G, "The library is open every day except Sunday. It is open ___ days a week.", ["one", "five", "six", "seven"], 2, "Một tuần có bảy ngày.", "7 – 1 (Chủ nhật) = 6 → six.", ["one là số ngày đóng cửa.", "five thiếu một ngày.", "seven là cả tuần, tính cả Chủ nhật."], "Thư viện mở cửa hằng ngày trừ Chủ nhật. Thư viện mở cửa sáu ngày một tuần."),
], """• Which + danh từ; go hiking; do aerobics. • Gợi ý Why don't we …? → Good idea! • Người bán hỏi Can I help you? → Yes, please.
• few (rất ít, đếm được) khác little (rất ít, không đếm được). • never ↔ always.""")

P = "Phát âm"
g2 = group("LANGUAGE", "Bài 2. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "pot**a**to|pəˈteɪtəʊ|eɪ|khoai tây", "tom**a**to|təˈmɑːtəʊ|ɑː|cà chua", "lemon**a**de|ˌleməˈneɪd|eɪ|nước chanh", "educ**a**tion|ˌedʒuˈkeɪʃn|eɪ|giáo dục", ans=1),
 ph(P, "cook**s**|kʊks|s|đầu bếp, nấu ăn", "artist**s**|ˈɑːtɪsts|s|nghệ sĩ", "farmer**s**|ˈfɑːməz|z|nông dân", "guest**s**|ɡests|s|khách", ans=2),
 ph(P, "**c**ircus|ˈsɜːkəs|s|rạp xiếc", "**c**amel|ˈkæml|k|lạc đà", "**c**arrot|ˈkærət|k|cà rốt", "**c**lass|klɑːs|k|lớp học", ans=0),
 ph(P, "fea**th**er|ˈfeðə(r)|ð|lông vũ", "ga**th**er|ˈɡæðə(r)|ð|tụ họp", "ano**th**er|əˈnʌðə(r)|ð|một … khác", "four**th**|fɔːθ|θ|thứ tư", ans=3),
 ph(P, "en**g**ine|ˈendʒɪn|dʒ|động cơ", "ti**g**er|ˈtaɪɡə(r)|ɡ|con hổ", "oran**g**e|ˈɒrɪndʒ|dʒ|quả cam", "villa**g**e|ˈvɪlɪdʒ|dʒ|ngôi làng", ans=1),
], """Điểm cần nhớ:
• a trong tomato (Anh–Anh) đọc /ɑː/, trong potato đọc /eɪ/. • Đuôi -s đọc /s/ sau /k/, /t/; đọc /z/ sau nguyên âm (farmers).
• c trước i, e thường đọc /s/ (circus); trước a, l đọc /k/. • th giữa hai nguyên âm thường đọc /ð/ (feather); cuối từ fourth đọc /θ/.
• g trước i, e có khi đọc /dʒ/ (engine), có khi đọc /ɡ/ (tiger).""")

g3 = group("WRITING", "Bài 3. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Lan's eyes are big and black.", "Lan has", ["big black eyes", "big, black eyes", "big and black eyes", "got big black eyes", "got big, black eyes", "got big and black eyes"], "S's + N + are + adj = S has + adj + N.", "eyes số nhiều nên không dùng a.", "Lan có đôi mắt đen to.", "Lan has big black eyes."),
 rewrite("My brother rides his motorbike to work.", "My brother goes", ["to work by motorbike", "by motorbike to work", "to work on his motorbike", "to work by motorcycle", "to work on a motorbike", "on his motorbike to work", "to work on a motorcycle", "by motorcycle to work", "on a motorbike to work"], "ride a motorbike to = go to … by motorbike.", "Sau goes thêm to work by motorbike.", "Anh trai tôi đi làm bằng xe máy.", "My brother goes to work by motorbike."),
 rewrite("Are there thirty students in your class?", "Does", ["your class have thirty students", "your class have 30 students"], "Are there + N + in X? = Does X have + N?", "your class số ít → Does … have.", "Lớp bạn có ba mươi học sinh phải không?", "Does your class have thirty students?"),
 rewrite("Nobody in my family is younger than Minh.", "Minh is the", [f"youngest {x}" for x in ("in my family", "person in my family", "member of my family", "member in my family", "child in my family", "one in my family", "of my family", "in the family", "boy in my family", "girl in my family", "person in the family", "member of the family")], "Nobody … younger than X = X is the youngest.", "So sánh nhất: the youngest + in my family.", "Minh ít tuổi nhất nhà tôi.", "Minh is the youngest person in my family."),
 rewrite("Let's watch a cartoon.", "Shall we", ["watch a cartoon"], "Let's + V = Shall we + V?", "Giữ nguyên động từ nguyên mẫu watch.", "Mình xem phim hoạt hình nhé?", "Shall we watch a cartoon?", ["cartoon|kɑːˈtuːn|phim hoạt hình"]),
 rewrite("The bookstore is in front of the bank.", "The bank is", ["behind the bookstore", "in back of the bookstore"], "in front of ↔ behind.", "Đổi vị trí hai nơi.", "Ngân hàng ở phía sau hiệu sách.", "The bank is behind the bookstore."),
 rewrite("I like history best.", "History is", ["my favorite subject", "my favorite", "the subject I like best", "the subject that I like best", "the subject I like most", "the subject I like the most", "the subject that I like most", "the subject which I like best", "my favorite school subject"], "like … best = favorite.", "history là môn học → my favorite subject.", "Lịch sử là môn tôi thích nhất.", "History is my favorite subject."),
 rewrite("Mrs. Oanh has two daughters, Vy and My.", "Vy and My are", ["Mrs. Oanh's daughters", "Mrs. Oanh's two daughters", "the daughters of Mrs. Oanh", "the two daughters of Mrs. Oanh", "daughters of Mrs. Oanh", "two daughters of Mrs. Oanh"], "X has two daughters, A and B = A and B are X's daughters.", "Dùng sở hữu cách: Mrs. Oanh's.", "Vy và My là con gái của cô Oanh.", "Vy and My are Mrs. Oanh's daughters."),
 rewrite("How high is Mount Fuji?", "What is", ["the height of Mount Fuji", "Mount Fuji's height"], "How high is X? = What is the height of X?", "high → height.", "Độ cao của núi Phú Sĩ là bao nhiêu?", "What is the height of Mount Fuji?", ["height|haɪt|chiều cao, độ cao"]),
 rewrite("That girl is clever.", "She is", ["a clever girl", "a smart girl", "an intelligent girl"], "That + N + is + adj = She is a + adj + N.", "Thêm a, tính từ đứng trước danh từ.", "Cô bé đó là một cô bé thông minh.", "She is a clever girl."),
], """Các cặp câu tương đương:
Lan's eyes are big ↔ Lan has big eyes; ride a motorbike ↔ go by motorbike; Are there … in ↔ Does … have; Nobody … younger than ↔ the youngest; Let's ↔ Shall we; in front of ↔ behind; like best ↔ favorite; high ↔ height.""")

W = "Cấu tạo từ"
g4 = group("LANGUAGE", "Bài 4. Cấu tạo từ", "Cho dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(W, "There are many ___ beaches in Phu Yen. (beauty)", "beautiful", "beauty → beautiful: đẹp.", "Trước beaches cần tính từ → beautiful.", "Phú Yên có nhiều bãi biển đẹp."),
 t(W, "Mr. Ha and his brother are ___. They have a big company. (business)", ["businessmen", "businesspeople", "business people", "businesspersons"], "businessman → businessmen (số nhiều).", "are, hai người → businessmen.", "Ông Hà và em trai là doanh nhân. Họ có một công ty lớn."),
 t(W, "It isn't ___ to swim in this river. The water is very deep. (safety)", "safe", "safety (danh từ) → safe (tính từ): an toàn.", "Sau isn't cần tính từ → safe.", "Bơi ở con sông này không an toàn. Nước rất sâu."),
 t(W, "Our ___ are very kind. They live next door to us. (neighbor)", ["neighbors", "neighbours"], "Danh từ số nhiều: thêm -s.", "are, They → neighbors.", "Hàng xóm của chúng tôi rất tốt. Họ sống ngay cạnh nhà."),
 t(W, "Anna is from Rome. She is ___. (Italy)", ["Italian", "an Italian"], "Italy → Italian: người Ý, thuộc nước Ý.", "Nói về quốc tịch → Italian.", "Anna đến từ Rô-ma. Cô ấy là người Ý.", ["Italian|ɪˈtæliən|người Ý"]),
 t(W, "Thank you for carrying my bags. You are very ___. (help)", "helpful", "help + -ful = helpful: hay giúp đỡ.", "Sau are very cần tính từ → helpful.", "Cảm ơn cháu đã xách túi giúp. Cháu thật tốt bụng.", ["helpful|ˈhelpfl|hay giúp đỡ"]),
 t(W, "Mr. Phong is a ___. He drives a taxi in Hue. (drive)", "driver", "drive + -er = driver: tài xế.", "Sau a cần danh từ chỉ người → driver.", "Ông Phong là tài xế. Ông lái taxi ở Huế."),
 t(W, "It is very ___ today. You can't see the sun. (cloud)", "cloudy", "cloud + -y = cloudy: nhiều mây.", "Sau is very cần tính từ → cloudy.", "Hôm nay trời nhiều mây. Bạn không nhìn thấy mặt trời."),
], """• Tính từ: beautiful, safe, helpful, cloudy. • Chỉ người: businessmen (số nhiều), driver. • Số nhiều: neighbors. • Quốc tịch: Italian.""")

GT = "Giới từ"
def pre(sent, acc, rule, why, vi, voc=None):
    acc = [acc] if isinstance(acc, str) else acc
    return t(GT, f"Điền một giới từ:\n{sent}", acc, rule, why, vi, voc, sent.replace("___", acc[0]))
g5 = group("LANGUAGE", "Bài 5. Giới từ", "Điền một giới từ thích hợp vào mỗi chỗ trống.", [
 pre("Many wild animals are ___ danger.", "in", "in danger: gặp nguy hiểm.", "Cụm cố định in danger.", "Nhiều động vật hoang dã đang gặp nguy hiểm.", ["wild|waɪld|hoang dã"]),
 pre("September comes ___ August and October.", "between", "between A and B: ở giữa A và B.", "Có hai tháng nối bằng and → between.", "Tháng Chín nằm giữa tháng Tám và tháng Mười."),
 pre("The museum is open ___ eight o'clock to five o'clock.", "from", "from … to …: từ … đến …", "Có to nối hai mốc giờ → from.", "Bảo tàng mở cửa từ tám giờ đến năm giờ."),
 pre("We don't go to school ___ New Year's Day.", "on", "on + ngày cụ thể.", "New Year's Day là ngày → on.", "Chúng tôi không đi học vào ngày mồng một Tết Dương lịch."),
 pre("My cousin lives ___ 24 Hang Bac Street.", "at", "at + số nhà.", "24 Hang Bac Street có số nhà → at.", "Anh họ tôi sống ở số nhà 24 phố Hàng Bạc."),
 pre("Please put the milk back ___ the fridge.", ["in", "into", "inside"], "in: ở bên trong.", "Sữa để trong tủ lạnh → in.", "Hãy cất sữa lại vào tủ lạnh."),
 pre("A lot of people come here ___ all over the world.", "from", "come from: đến từ.", "all over the world là nơi xuất phát → from.", "Nhiều người từ khắp nơi trên thế giới đến đây."),
], """• in danger, in the fridge. • between A and B. • from … to …; come from. • on + ngày cụ thể; at + số nhà.""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g6 = group("LANGUAGE", "Bài 6. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "What ___ your parents ___ now? – They're reading. (do)" + TW, two("are", "doing"), "What + are + S số nhiều + doing?", "now, your parents số nhiều → are … doing.", "Bây giờ bố mẹ bạn đang làm gì? – Bố mẹ tôi đang đọc sách.", None, "What are your parents doing now? They're reading."),
 t(C, "Can your brother ___ a motorbike? – No, he's only twelve. (ride)", "ride", "can + V nguyên mẫu.", "Câu hỏi có Can → ride.", "Em trai bạn biết đi xe máy không? – Không, em ấy mới mười hai tuổi."),
 t(C, "Grandpa is tired. He'd like ___ down. (lie)", "to lie", "would like + to V.", "He'd like = He would like → to lie.", "Ông mệt. Ông muốn nằm nghỉ.", ["lie down|ˌlaɪ ˈdaʊn|nằm xuống"]),
 t(C, "My grandparents ___ meat. They only eat vegetables. (not eat)", ["don't eat", "do not eat"], "Phủ định hiện tại đơn: S số nhiều + don't + V.", "Câu sau dùng hiện tại đơn → don't eat.", "Ông bà tôi không ăn thịt. Ông bà chỉ ăn rau."),
 t(C, "Look! The plane ___ now. (land)", ["is landing", "'s landing", "is going to land"], "Hiện tại tiếp diễn: dấu hiệu Look!, now", "The plane số ít → is landing.", "Nhìn kìa! Bây giờ máy bay đang hạ cánh.", ["land|lænd|hạ cánh"]),
 t(C, "Cows ___ grass. (eat)", "eat", "Sự thật → hiện tại đơn.", "Cows số nhiều → eat.", "Bò ăn cỏ."),
 t(C, "Next Sunday, our team ___ a match against class 6C. (play)", ["is going to play", "will play", "is playing", "are going to play", "are playing", "will be playing", "plays"], "be going to + V: dự định.", "Next Sunday, our team → is going to play.", "Chủ nhật tới đội chúng tôi sẽ đấu một trận với lớp 6C."),
 t(C, "My uncle ___ in the garden at the moment. (work)", ["is working", "'s working"], "Hiện tại tiếp diễn: dấu hiệu at the moment.", "My uncle số ít → is working.", "Lúc này chú tôi đang làm vườn."),
], """• now, Look!, at the moment → hiện tại tiếp diễn. • Sự thật và thói quen → hiện tại đơn: Cows eat grass. • Next Sunday → be going to.
• can + V nguyên mẫu; would like + to V.""")

D = "Đọc – Điền từ"
P7 = """Dear Mr. Lam,
My parents and I (1) ___ going to visit Da Lat this summer. We are traveling (2) ___ bus, and we are going to arrive (3) ___ about five o'clock in the afternoon on July 3rd. We want to stay (4) ___ four nights.
(5) ___ you have two quiet rooms? How (6) ___ do they cost? If possible, we would like rooms (7) ___ a view of the lake. My mother doesn't (8) ___ meat, but she loves fish and vegetables. Is your hotel far (9) ___ the bus station?
Thank you very much. I look forward to (10) ___ from you.
Yours sincerely,
Phong"""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")
g7 = group("READING", "Bài 7. Điền một từ vào lá thư", "Đọc lá thư Phong gửi khách sạn và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "My parents and I ___ going to visit Da Lat this summer.", "are", "be going to + V: dự định.", "My parents and I = we → are.", "Mùa hè này bố mẹ cháu và cháu sẽ đi thăm Đà Lạt."),
 b(2, "We are traveling ___ bus.", "by", "by + phương tiện.", "by bus: bằng xe khách.", "Nhà cháu đi bằng xe khách."),
 b(3, "We are going to arrive ___ about five o'clock in the afternoon on July 3rd.", ["at", "by", "around"], "at + giờ.", "five o'clock là giờ → at.", "Nhà cháu sẽ đến vào khoảng năm giờ chiều ngày 3 tháng Bảy."),
 b(4, "We want to stay ___ four nights.", ["for", "only", "just", "about", "around"], "for + khoảng thời gian.", "four nights là khoảng thời gian → for.", "Nhà cháu muốn ở bốn đêm."),
 b(5, "___ you have two quiet rooms?", ["Do", "Will", "Would"], "Do + you + V nguyên mẫu?", "Câu hỏi với động từ thường have → Do.", "Khách sạn có hai phòng yên tĩnh không ạ?"),
 b(6, "How ___ do they cost?", "much", "How much … cost?: hỏi giá.", "cost: có giá → much.", "Giá phòng là bao nhiêu ạ?"),
 b(7, "If possible, we would like rooms ___ a view of the lake.", ["with", "having"], "with: có.", "Phòng có cảnh hồ → with.", "Nếu được, nhà cháu muốn phòng nhìn ra hồ."),
 b(8, "My mother doesn't ___ meat, but she loves fish and vegetables.", ["eat", "like", "enjoy", "have", "want", "love"], "doesn't + V nguyên mẫu.", "Món thịt → eat.", "Mẹ cháu không ăn thịt nhưng rất thích cá và rau."),
 b(9, "Is your hotel far ___ the bus station?", "from", "far from: xa.", "far đi với from.", "Khách sạn có xa bến xe không ạ?"),
 b(10, "I look forward to ___ from you.", ["hearing", "news"], "look forward to + V-ing: mong chờ.", "hear from: nhận được tin của → hearing.", "Cháu mong nhận được hồi âm."),
], """Từ cần điền trong thư đặt phòng:
• are going to; Do you have; How much do they cost? • Giới từ: by bus, at about five, for four nights, with a view, far from.
• Câu kết thư: I look forward to hearing from you (sau to dùng V-ing).""", P7,
"""Kính gửi ông Lâm,
Mùa hè này bố mẹ cháu và cháu sẽ đi thăm Đà Lạt. Nhà cháu đi bằng xe khách và sẽ đến vào khoảng năm giờ chiều ngày 3 tháng Bảy. Nhà cháu muốn ở bốn đêm.
Khách sạn có hai phòng yên tĩnh không ạ? Giá phòng là bao nhiêu ạ? Nếu được, nhà cháu muốn phòng nhìn ra hồ. Mẹ cháu không ăn thịt nhưng rất thích cá và rau. Khách sạn có xa bến xe không ạ?
Cháu cảm ơn ông rất nhiều. Cháu mong nhận được hồi âm.
Trân trọng,
Phong""")

SS = "So sánh"
def c(sent, acc, rule, why, vi, voc=None):
    acc = [acc] if isinstance(acc, str) else acc
    return t(SS, sent, acc, rule, why, vi, voc, re.sub(r"___(.*?) \([a-z]+\)", lambda x: acc[0] + x.group(1), sent))
g8 = group("LANGUAGE", "Bài 8. So sánh của tính từ", "Cho dạng so sánh đúng của tính từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 c("Which is the ___ of the three: Earth, Mars or Jupiter? (big)", "biggest", "So sánh nhất: the + adj-est (gấp đôi g).", "Sau the, chọn trong ba → biggest.", "Trong ba hành tinh Trái Đất, Sao Hỏa và Sao Mộc, hành tinh nào to nhất?"),
 c("In Ha Noi, spring is ___ than winter. (warm)", "warmer", "So sánh hơn: adj-er + than.", "Có than → warmer.", "Ở Hà Nội, mùa xuân ấm hơn mùa đông."),
 c("Summer is the ___ season of the year. (hot)", "hottest", "So sánh nhất: the + adj-est (gấp đôi t).", "Sau the, phạm vi of the year → hottest.", "Mùa hè là mùa nóng nhất trong năm."),
 c("Phuc is the ___ singer in our school. (good)", "best", "good → better → best.", "Sau the, phạm vi in our school → best.", "Phúc là người hát hay nhất trường tôi."),
 c("The city is ___ than the countryside. (noisy)", ["noisier", "more noisy"], "Tính từ đuôi -y: đổi y thành i, thêm -er.", "Có than → noisier.", "Thành phố ồn ào hơn nông thôn."),
 c("English is ___ to me than history. I love it! (interesting)", "more interesting", "So sánh hơn với tính từ dài: more + adj + than.", "interesting là tính từ dài, có than → more interesting.", "Với tôi, tiếng Anh thú vị hơn lịch sử. Tôi rất thích!"),
 c("My cold is ___ today than yesterday. I need to see a doctor. (bad)", "worse", "bad → worse → worst.", "Có than và cần đi khám → worse.", "Hôm nay tôi cảm nặng hơn hôm qua. Tôi cần đi khám."),
], """• Có than → so sánh hơn: warmer, noisier, more interesting, worse. • Có the và phạm vi → so sánh nhất: biggest, hottest, best.
• Gấp đôi phụ âm cuối: big → biggest, hot → hottest. • Bất quy tắc: good → better → best; bad → worse → worst.""")

def cm(s): return [s] + ([s.replace(",", "")] if "," in s else [])
g9 = group("WRITING", "Bài 9. Viết câu theo gợi ý", "Dùng từ gợi ý viết sáu câu về thời tiết ở quê em. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("My hometown / have / four / season.", ["My hometown has four seasons."], "S số ít + has + danh từ số nhiều.", "have → has; season → seasons.", "Quê tôi có bốn mùa."),
 cues("Spring / be / warm, / and / there / be / many / flower.", cm("Spring is warm, and there are many flowers."), "There are many + danh từ số nhiều.", "be → is, are; flower → flowers.", "Mùa xuân ấm áp và có nhiều hoa."),
 cues("It / be / often / hot / the summer, / so / I / go swimming / my friends.", [x for p in ("in", "during") for x in cm(f"It is often hot {p} the summer, so I go swimming with my friends.")], "often đứng sau to be; in + mùa; with + người.", "be → is; thêm in, with.", "Mùa hè trời thường nóng nên tôi đi bơi với bạn bè."),
 cues("the fall, / we / usually / fly / kite / the afternoon.", [x for p in ("In", "During") for k in ("kites", "a kite") for x in cm(f"{p} the fall, we usually fly {k} in the afternoon.")], "in + mùa; in + buổi; danh từ số nhiều.", "Thêm In, in; kite → kites.", "Mùa thu, chúng tôi thường thả diều vào buổi chiều."),
 cues("Winter / be / cold / season / the year.", ["Winter is the coldest season of the year.", "Winter is the coldest season in the year."], "So sánh nhất: the + adj-est + of the year.", "cold → the coldest; thêm of.", "Mùa đông là mùa lạnh nhất trong năm."),
 cues("I / like / spring / best / because / I / can / visit / my grandparents / Tet.", [f"I like spring {q} because I can visit my grandparents {p} Tet." for q in ("best", "the best") for p in ("at", "during", "on", "for")], "like … best: thích nhất; can + V; at Tet: vào dịp Tết.", "Thêm at.", "Tôi thích mùa xuân nhất vì tôi được về thăm ông bà dịp Tết."),
], """Sáu câu ghép lại thành đoạn văn về bốn mùa: thời tiết và việc em làm trong mỗi mùa.
Từ hay thiếu: in the summer, with my friends, in the afternoon, the coldest, of the year, at Tet.
Dùng so (kết quả), because (lý do), and để nối ý.""")

exam(28, [g1, g2, g3, g4, g5, g6, g7, g8, g9])
