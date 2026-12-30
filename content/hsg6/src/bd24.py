from dsl import ph, m, t, group, exam, ask, order, cues, two

P = "Phát âm"
g1 = group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "h**i**ke|haɪk|aɪ|đi bộ đường dài", "l**i**ne|laɪn|aɪ|đường kẻ, hàng", "k**i**ng|kɪŋ|ɪ|nhà vua", "m**i**le|maɪl|aɪ|dặm", ans=2),
 ph(P, "m**a**tch|mætʃ|æ|trận đấu, que diêm", "c**a**ke|keɪk|eɪ|bánh ngọt", "l**a**mp|læmp|æ|đèn", "h**a**nd|hænd|æ|bàn tay", ans=1),
 ph(P, "m**ou**th|maʊθ|aʊ|miệng", "c**ow**|kaʊ|aʊ|bò cái", "**ou**t|aʊt|aʊ|ra ngoài", "sn**ow**|snəʊ|əʊ|tuyết", ans=3),
 ph(P, "pen**s**|penz|z|bút", "map**s**|mæps|s|bản đồ", "clock**s**|klɒks|s|đồng hồ", "boat**s**|bəʊts|s|thuyền", ans=0),
 ph(P, "n**o**te|nəʊt|əʊ|ghi chú", "ph**o**ne|fəʊn|əʊ|điện thoại", "b**o**x|bɒks|ɒ|cái hộp", "h**o**me|həʊm|əʊ|nhà", ans=2),
 ph(P, "br**ea**d|bred|e|bánh mì", "m**ea**l|miːl|iː|bữa ăn", "h**ea**vy|ˈhevi|e|nặng", "d**e**sk|desk|e|bàn học", ans=1),
], """Điểm cần nhớ:
• Nguyên âm đứng trước phụ âm + e câm thường đọc dài: hike /aɪ/, cake /eɪ/, note /əʊ/. • ow đọc /aʊ/ (cow) hoặc /əʊ/ (snow).
• Đuôi -s đọc /s/ sau /p/, /k/, /t/ (maps, clocks, boats); đọc /z/ sau /n/ (pens).
• ea thường đọc /iː/ (meal), có khi đọc /e/ (bread, heavy).""")

G = "Chọn đáp án đúng"
g2 = group("LANGUAGE", "Bài 2. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "There ___ a lot of rice in this bowl.", ["are", "have", "has", "is"], 3, "There is + a lot of + danh từ không đếm được.", "rice không đếm được → is.", ["are đi với danh từ số nhiều.", "Không dùng have sau There để nói “có”.", "Không dùng has sau There để nói “có”."], "Trong bát này có nhiều cơm."),
 m(G, "“___ sugar do we need?” – “Just one kilo.”", ["How many", "How much", "How old", "How long"], 1, "How much + danh từ không đếm được.", "sugar không đếm được → How much.", ["How many đi với danh từ đếm được số nhiều.", "How old hỏi tuổi.", "How long hỏi chiều dài, khoảng thời gian."], "“Chúng ta cần bao nhiêu đường?” – “Chỉ một cân thôi.”"),
 m(G, "My aunt ___ to Ha Noi by train every summer.", ["goes", "drives", "lives", "go"], 0, "go to … by train: đi … bằng tàu hỏa.", "My aunt số ít → goes.", ["drive là tự lái xe, không đi với by train.", "live không đi với to.", "go không đi với chủ ngữ số ít."], "Mùa hè nào dì tôi cũng đi Hà Nội bằng tàu hỏa."),
 m(G, "The cinema is ___ the bank and the library.", ["in", "under", "between", "on"], 2, "between A and B: ở giữa A và B.", "Có hai nơi nối bằng and → between.", ["Rạp phim không nằm trong ngân hàng và thư viện.", "under: ở dưới.", "on: ở trên."], "Rạp chiếu phim ở giữa ngân hàng và thư viện."),
 m(G, "This suitcase isn't heavy. It's very ___.", ["light", "noisy", "hungry", "sunny"], 0, "heavy trái nghĩa với light.", "Không nặng → nhẹ → light.", ["noisy: ồn ào.", "hungry: đói.", "sunny: có nắng."], "Chiếc va li này không nặng. Nó rất nhẹ.", ["suitcase|ˈsuːtkeɪs|va li"]),
 m(G, "Please be quiet! The students ___ a test.", ["does", "is doing", "do", "are doing"], 3, "Hiện tại tiếp diễn: việc đang diễn ra.", "Cần yên lặng ngay lúc này; The students số nhiều → are doing.", ["does đi với chủ ngữ số ít.", "is đi với chủ ngữ số ít.", "Việc đang diễn ra không dùng hiện tại đơn."], "Xin giữ yên lặng! Học sinh đang làm bài kiểm tra."),
 m(G, "“___ do your cousins live?” – “On Le Loi Street.”", ["What", "Where", "Who", "When"], 1, "Where: hỏi nơi chốn.", "On Le Loi Street là nơi chốn → Where.", ["What hỏi vật, việc.", "Who hỏi người.", "When hỏi thời gian."], "“Các anh chị họ của bạn sống ở đâu?” – “Ở phố Lê Lợi.”"),
 m(G, "My little brothers ___ their teeth twice a day.", ["brushes", "brushing", "brush", "to brush"], 2, "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "My little brothers số nhiều → brush.", ["brushes đi với chủ ngữ số ít.", "brushing thiếu to be.", "to brush không làm động từ chính của câu."], "Các em trai tôi đánh răng hai lần một ngày."),
], """• There is + danh từ không đếm được. • How much + không đếm được. • go by train; between … and …
• heavy ↔ light. • Be quiet! → hiện tại tiếp diễn. • Where hỏi nơi chốn. • twice a day → hiện tại đơn.""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g3 = group("LANGUAGE", "Bài 3. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "In the evening, my grandfather usually ___ the newspaper. (read)", "reads", "Hiện tại đơn: S số ít + V-s.", "usually, my grandfather → reads.", "Buổi tối ông tôi thường đọc báo."),
 t(C, "My cousins ___ chess after dinner every day. (play)", "play", "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "every day, My cousins → play.", "Ngày nào các anh họ tôi cũng chơi cờ sau bữa tối."),
 t(C, "___ you ___ pineapple juice? – Yes, I do. (like)" + TW, two("Do", "like"), "Do + you + V nguyên mẫu?", "Trả lời Yes, I do → Do … like.", "Bạn có thích nước dứa không? – Có.", ["pineapple|ˈpaɪnæpl|quả dứa"], "Do you like pineapple juice? Yes, I do."),
 t(C, "There ___ any butter in the fridge. Let's buy some. (not be)", ["isn't", "is not"], "There isn't any + danh từ không đếm được.", "butter không đếm được → isn't.", "Trong tủ lạnh không có bơ. Mình mua ít bơ đi.", ["butter|ˈbʌtə(r)|bơ"]),
 t(C, "There ___ some oranges on the table. (be)", "are", "There are + danh từ số nhiều.", "some oranges số nhiều → are.", "Trên bàn có mấy quả cam."),
 t(C, "Khanh ___ in Da Lat, but his sister doesn't. (live)", "lives", "Hiện tại đơn: S số ít + V-s.", "Khanh số ít → lives.", "Khánh sống ở Đà Lạt, còn chị gái cậu ấy thì không."),
 t(C, "I ___ fish very much, so I eat it only once a month. (not like)", ["don't like", "do not like"], "Phủ định hiện tại đơn: I + don't + V.", "I → don't like.", "Tôi không thích cá lắm nên mỗi tháng chỉ ăn một lần."),
 t(C, "Be careful! A motorbike ___. (come)", ["is coming", "'s coming"], "Hiện tại tiếp diễn: dấu hiệu Be careful!", "A motorbike số ít → is coming (bỏ e).", "Cẩn thận! Có xe máy đang tới."),
], """• usually, every day → hiện tại đơn: reads, play. • Be careful! → việc đang diễn ra: is coming.
• There isn't any butter (không đếm được); There are some oranges (số nhiều). • Do you like …? – Yes, I do.""")

A = "Mạo từ"
def art(sent, ans, rule, why, vi, voc=None):
    return t(A, f"Điền a, an, some hoặc any:\n{sent}", ans, rule, why, vi, voc, sent.replace("___", ans))
g4 = group("LANGUAGE", "Bài 4. A, an, some, any", "Điền a, an, some hoặc any vào chỗ trống.", [
 art("There is ___ orange and two bananas on the plate.", "an", "an + âm nguyên âm.", "orange số ít, bắt đầu bằng âm nguyên âm → an.", "Trên đĩa có một quả cam và hai quả chuối."),
 art("There isn't ___ bread for breakfast.", "any", "any thường dùng trong câu phủ định.", "bread không đếm được, câu phủ định → any.", "Không có bánh mì cho bữa sáng."),
 art("My uncle is ___ architect in a big city.", "an", "an + danh từ chỉ nghề bắt đầu bằng âm nguyên âm.", "architect bắt đầu bằng âm nguyên âm → an.", "Chú tôi là kiến trúc sư ở một thành phố lớn.", ["architect|ˈɑːkɪtekt|kiến trúc sư"]),
 art("We have ___ eggs. Let's make a cake!", "some", "some + danh từ số nhiều trong câu khẳng định.", "eggs số nhiều, câu khẳng định → some.", "Nhà mình có mấy quả trứng. Mình làm bánh đi!"),
 art("Vy has ___ round face and long hair.", "a", "a + âm phụ âm.", "face số ít; round bắt đầu bằng âm phụ âm → a.", "Vy có khuôn mặt tròn và mái tóc dài."),
 art("Do you have ___ brothers or sisters?", "any", "any thường dùng trong câu hỏi.", "Câu hỏi, danh từ số nhiều → any.", "Bạn có anh chị em không?"),
 art("My sister plays the piano for ___ hour every day.", "an", "an + âm nguyên âm; hour có h câm.", "hour đọc /ˈaʊə(r)/, bắt đầu bằng âm nguyên âm → an.", "Ngày nào chị tôi cũng chơi đàn pi-a-nô một tiếng."),
 art("There is ___ university near my house.", "a", "a + âm phụ âm; university đọc bắt đầu bằng /j/.", "/j/ là âm phụ âm → a.", "Gần nhà tôi có một trường đại học.", ["university|ˌjuːnɪˈvɜːsəti|trường đại học"]),
], """• a/an chọn theo âm đầu, không theo chữ cái: an hour (h câm), a university (/j/).
• some thường dùng trong câu khẳng định; any thường dùng trong câu phủ định và câu hỏi.""")

S = "Tình huống giao tiếp"
def rep(ques, opts, ans, rule, why, wrong, vi):
    return m(S, f"Chọn câu trả lời phù hợp:\n“{ques}” – “___”", opts, ans, rule, why, wrong, vi, None, f"{ques} {opts[ans]}")
g5 = group("LANGUAGE", "Bài 5. Tình huống giao tiếp", "Chọn câu trả lời phù hợp nhất cho mỗi câu hỏi.", [
 rep("How old is your grandfather?", ["He's a farmer.", "He's very tall.", "He's seventy.", "He's fine, thanks."], 2, "How old: hỏi tuổi.", "Trả lời bằng số tuổi → He's seventy.", ["Câu này trả lời What does he do?", "Câu này trả lời What does he look like?", "Câu này trả lời How is he?"], "“Ông bạn bao nhiêu tuổi?” – “Ông tôi bảy mươi tuổi.”"),
 rep("What does your mother do?", ["She's cooking dinner.", "She's a nurse.", "She's at the hospital.", "She's very kind."], 1, "What does … do?: hỏi nghề nghiệp.", "a nurse là nghề nghiệp.", ["Câu này trả lời What is she doing?", "Câu này trả lời Where is she?", "Câu này trả lời What is she like?"], "“Mẹ bạn làm nghề gì?” – “Mẹ tôi là y tá.”"),
 rep("How do you get to the station?", ["By taxi.", "At six o'clock.", "Near the park.", "Twice a day."], 0, "How: hỏi phương tiện.", "By taxi là phương tiện.", ["Câu này trả lời What time …?", "Câu này trả lời Where …?", "Câu này trả lời How often …?"], "“Bạn đến nhà ga bằng gì?” – “Bằng taxi.”"),
 rep("Does your brother play chess?", ["Yes, he is.", "No, he isn't.", "Yes, he do.", "No, he doesn't."], 3, "Câu hỏi Does …? trả lời bằng does/doesn't.", "Does → No, he doesn't.", ["is không dùng để trả lời Does.", "isn't không dùng để trả lời Does.", "he đi với does, không đi với do."], "“Anh trai bạn có chơi cờ không?” – “Không.”"),
 rep("Would you like a hot drink?", ["Yes, I do.", "You're welcome.", "Yes, please. I'm very cold.", "No, I'm not."], 2, "Nhận lời mời: Yes, please.", "Đang lạnh nên nhận đồ uống nóng.", ["Lời mời Would you like không trả lời bằng do.", "Câu này đáp lại lời cảm ơn.", "Lời mời Would you like không trả lời bằng to be."], "“Bạn uống gì nóng nhé?” – “Vâng, cho tôi xin. Tôi lạnh quá.”"),
 rep("What's your favorite food?", ["It's on the table.", "I like seafood best.", "It's five dollars.", "Yes, I'm hungry."], 1, "What's your favorite …?: hỏi thứ thích nhất.", "like … best = favorite.", ["Câu này trả lời Where is it?", "Câu này trả lời How much is it?", "Câu hỏi What không trả lời bằng Yes."], "“Món ăn bạn thích nhất là gì?” – “Tôi thích hải sản nhất.”"),
 rep("Where is the bookstore?", ["It's opposite the park.", "It opens at nine.", "It's very big.", "I buy books there."], 0, "Where: hỏi vị trí.", "opposite the park là vị trí.", ["Câu này trả lời What time does it open?", "Câu này tả kích thước, không cho biết vị trí.", "Câu này nói việc làm ở đó, không cho biết vị trí."], "“Hiệu sách ở đâu?” – “Ở đối diện công viên.”"),
 rep("What do you do in your free time?", ["I'm a student.", "I'm free now.", "At the weekend.", "I listen to music."], 3, "What do you do in your free time?: hỏi hoạt động lúc rảnh.", "listen to music là hoạt động.", ["Câu này trả lời What do you do? (nghề nghiệp).", "Câu này cho biết bây giờ đang rảnh.", "Câu này trả lời When …?"], "“Lúc rảnh bạn làm gì?” – “Tôi nghe nhạc.”"),
], """Đọc từ để hỏi trước khi chọn: How old → tuổi; What does … do → nghề nghiệp; How → phương tiện; Where → vị trí.
Does …? trả lời bằng does/doesn't. Would you like …? nhận lời: Yes, please; từ chối: No, thanks.""")

D = "Đọc – Điền từ"
P6 = """It is Saturday morning, and Mr. Hai (1) ___ to the supermarket with his daughter, Mi. They always go there (2) ___ foot because it is near their house. They (3) ___ a lot of things today. First, Mr. Hai wants (4) ___ watermelon and two kilos of potatoes. Mi (5) ___ like potatoes, but her brother loves them. Then they look for (6) ___ biscuits for the children. Mr. Hai also buys a (7) ___ of soap and a box of tea. They have to be home (8) ___ eleven o'clock to cook lunch."""
def q(n, sent, opts, ans, rule, why, wrong, vi):
    return m(D, f"Chỗ trống ({n}): {sent}", opts, ans, rule, why, wrong, vi, None, sent.replace("___", opts[ans]), skill="Reading")
g6 = group("READING", "Bài 6. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn về một buổi đi siêu thị và chọn phương án đúng cho mỗi chỗ trống.", [
 q(1, "It is Saturday morning, and Mr. Hai ___ to the supermarket with his daughter, Mi.", ["go", "are going", "is going", "going"], 2, "Hiện tại tiếp diễn: S số ít + is + V-ing.", "Mr. Hai số ít, việc đang diễn ra → is going.", ["go không đi với chủ ngữ số ít.", "are đi với chủ ngữ số nhiều; chủ ngữ ở đây là Mr. Hai.", "going thiếu to be."], "Sáng thứ Bảy, ông Hải đang đi siêu thị với con gái là Mi."),
 q(2, "They always go there ___ foot because it is near their house.", ["on", "by", "in", "with"], 0, "on foot: đi bộ.", "Cụm cố định on foot.", ["by đi với phương tiện: by bus, by car.", "Không nói in foot.", "Không nói with foot."], "Hai bố con luôn đi bộ đến đó vì siêu thị gần nhà."),
 q(3, "They ___ a lot of things today.", ["needs", "to need", "needing", "need"], 3, "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "They → need.", ["needs đi với chủ ngữ số ít.", "to need không làm động từ chính của câu.", "needing thiếu to be, và need thường không chia tiếp diễn."], "Hôm nay họ cần nhiều thứ."),
 q(4, "First, Mr. Hai wants ___ watermelon and two kilos of potatoes.", ["an", "a", "any", "many"], 1, "a + âm phụ âm.", "watermelon số ít, bắt đầu bằng âm phụ âm → a.", ["an đứng trước âm nguyên âm.", "any thường dùng trong câu phủ định, câu hỏi.", "many đi với danh từ số nhiều."], "Đầu tiên ông Hải muốn mua một quả dưa hấu và hai cân khoai tây."),
 q(5, "Mi ___ like potatoes, but her brother loves them.", ["isn't", "don't", "doesn't", "not"], 2, "Phủ định hiện tại đơn: S số ít + doesn't + V.", "Mi số ít → doesn't.", ["isn't không đi với động từ thường like.", "don't đi với I, you, số nhiều.", "not thiếu trợ động từ."], "Mi không thích khoai tây nhưng em trai của bạn ấy rất thích."),
 q(6, "Then they look for ___ biscuits for the children.", ["some", "any", "a", "an"], 0, "some + danh từ số nhiều trong câu khẳng định.", "biscuits số nhiều → some.", ["any thường dùng trong câu phủ định, câu hỏi.", "a đi với danh từ số ít.", "an đi với danh từ số ít."], "Sau đó họ tìm mua ít bánh quy cho bọn trẻ."),
 q(7, "Mr. Hai also buys a ___ of soap and a box of tea.", ["loaf", "slice", "tube", "bar"], 3, "a bar of soap: một bánh xà phòng.", "soap đi với bar.", ["loaf đi với bread.", "slice đi với bread, cake.", "tube đi với toothpaste."], "Ông Hải cũng mua một bánh xà phòng và một hộp trà."),
 q(8, "They have to be home ___ eleven o'clock to cook lunch.", ["on", "at", "in", "to"], 1, "at + giờ.", "eleven o'clock là giờ → at.", ["on đi với ngày, thứ.", "in đi với tháng, năm, mùa, buổi.", "to không chỉ giờ ở đây."], "Họ phải về nhà lúc mười một giờ để nấu bữa trưa."),
], """• on foot (đi bộ), at + giờ. • a watermelon, some biscuits, a bar of soap, a box of tea.
• Mi doesn't like, They need: chú ý chủ ngữ số ít hay số nhiều. • Mr. Hai is going: chủ ngữ là Mr. Hai, with his daughter không làm chủ ngữ thành số nhiều.""", P6,
"""Sáng thứ Bảy, ông Hải đang đi siêu thị với con gái là Mi. Hai bố con luôn đi bộ đến đó vì siêu thị gần nhà. Hôm nay họ cần nhiều thứ. Đầu tiên ông Hải muốn mua một quả dưa hấu và hai cân khoai tây. Mi không thích khoai tây nhưng em trai của bạn ấy rất thích. Sau đó họ tìm mua ít bánh quy cho bọn trẻ. Ông Hải cũng mua một bánh xà phòng và một hộp trà. Họ phải về nhà lúc mười một giờ để nấu bữa trưa.""")

P7 = """My cousin Khoi is twelve years old. He lives with his parents and two sisters in a wooden house by a lake. He gets up at half past five and waters the vegetables in the garden. At ten past six, he has breakfast. He usually has noodles, but he never drinks milk. His school is only three hundred meters from his house, so he walks there. Lessons begin at seven, and he finishes school at half past eleven.
After lunch, he helps his mother in the garden, and later he goes fishing with his friend Bach. After dinner, the family often play cards together. Khoi goes to bed at half past nine."""
def tf(sent, true, why, wrong, vi):
    return m("Đọc hiểu", f"Đọc bài và cho biết câu sau đúng (True) hay sai (False):\n{sent}", ["True", "False"], 0 if true else 1, "Đối chiếu từng chi tiết của câu với bài đọc: số người, giờ, nơi chốn, hoạt động.", why, [wrong], vi, None, sent, skill="Reading")
g7 = group("READING", "Bài 7. Đọc và chọn đúng hoặc sai", "Đọc đoạn văn, sau đó chọn True (đúng) hoặc False (sai) cho mỗi câu.", [
 tf("There are five people in Khoi's family.", True, "Khoi, bố mẹ (2) và hai chị em gái (2): 1 + 2 + 2 = 5 → True.", "Cộng đủ các thành viên là năm người.", "Gia đình Khôi có năm người. (Đúng)"),
 tf("Khoi gets up at six o'clock.", False, "Bài viết “at half past five” → False.", "Khôi dậy lúc năm rưỡi.", "Khôi dậy lúc sáu giờ. (Sai: năm rưỡi)"),
 tf("He drinks milk every morning.", False, "Bài viết “he never drinks milk” → False.", "never nghĩa là không bao giờ.", "Sáng nào bạn ấy cũng uống sữa. (Sai: không bao giờ uống)"),
 tf("His school is near his house.", True, "Bài viết “only three hundred meters from his house” → True.", "Ba trăm mét là rất gần.", "Trường của bạn ấy gần nhà. (Đúng)"),
 tf("He finishes school at 11.30.", True, "half past eleven = 11 giờ 30 → True.", "Giờ này đúng với bài.", "Bạn ấy tan học lúc 11 giờ 30. (Đúng)"),
 tf("He goes fishing in the morning.", False, "Bài viết “After lunch … later he goes fishing” → False.", "Sau bữa trưa là buổi chiều, không phải buổi sáng.", "Bạn ấy đi câu cá vào buổi sáng. (Sai: buổi chiều)"),
 tf("Bach is Khoi's brother.", False, "Bài viết “his friend Bach” → False.", "Bách là bạn của Khôi.", "Bách là anh em của Khôi. (Sai: là bạn)"),
 tf("Khoi goes to bed before ten o'clock.", True, "half past nine (9 giờ 30) là trước 10 giờ → True.", "9 giờ 30 sớm hơn 10 giờ.", "Khôi đi ngủ trước mười giờ. (Đúng)"),
], """Có câu trả lời trực tiếp trong bài (never drinks milk), có câu phải tính hoặc suy luận: số người trong nhà, three hundred meters = near, half past nine = before ten.
Giờ: half past five = 5.30; ten past six = 6.10; half past eleven = 11.30.""", P7,
"""Khôi, em họ tôi, mười hai tuổi. Bạn ấy sống cùng bố mẹ và hai chị em gái trong một ngôi nhà gỗ bên hồ. Bạn ấy dậy lúc năm rưỡi và tưới rau trong vườn. Sáu giờ mười, bạn ấy ăn sáng. Bạn ấy thường ăn mì nhưng không bao giờ uống sữa. Trường chỉ cách nhà ba trăm mét nên bạn ấy đi bộ. Giờ học bắt đầu lúc bảy giờ và bạn ấy tan học lúc mười một rưỡi.
Sau bữa trưa, bạn ấy giúp mẹ làm vườn, sau đó đi câu cá với bạn là Bách. Sau bữa tối, cả nhà thường chơi bài cùng nhau. Khôi đi ngủ lúc chín rưỡi.""")

g8 = group("WRITING", "Bài 8. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("My pen pal lives on Green Street.", "on Green Street", ["Where does your pen pal live?", "Which street does your pen pal live on?", "What street does your pen pal live on?", "Which street does your pen pal live in?", "Where does he live?", "Where does she live?", "On which street does your pen pal live?", "On what street does your pen pal live?", "Which street does he live on?", "Which street does she live on?", "What street does he live on?", "What street does she live on?", "On which street does he live?", "On which street does she live?", "On what street does he live?", "On what street does she live?"], "Where: hỏi nơi chốn.", "on Green Street là nơi chốn → Where; My → your; lives → does … live.", "Bạn qua thư của bạn sống ở đâu?", "Bạn qua thư của tôi sống ở phố Green."),
 ask("Nhi goes to her dance class by bus.", "by bus", ["How does Nhi go to her dance class?", "How does Nhi get to her dance class?", "How does Nhi travel to her dance class?", "How does she go to her dance class?", "How does she get to her dance class?", "How does she travel to her dance class?"], "How: hỏi phương tiện.", "by bus là phương tiện → How; goes → does … go.", "Nhi đến lớp học múa bằng gì?", "Nhi đến lớp học múa bằng xe buýt."),
 ask("I'm in class 6C.", "6C", ["Which class are you in?", "What class are you in?", "In which class are you?", "In what class are you?"], "Which class: hỏi lớp nào.", "Giữ giới từ in ở cuối câu; I'm → are you.", "Bạn học lớp nào?", "Tôi học lớp 6C."),
 ask("The children are making a kite.", "a kite", ["What are the children making?", "What are they making?"], "What: hỏi vật.", "a kite là vật → What; đảo are lên trước chủ ngữ.", "Bọn trẻ đang làm cái gì?", "Bọn trẻ đang làm một chiếc diều."),
 ask("My mother likes the market because the food is fresh there.", "because the food is fresh there", ["Why does your mother like the market?", "Why does she like the market?"], "Why: hỏi lý do.", "because … chỉ lý do → Why; My → your; likes → does … like.", "Vì sao mẹ bạn thích đi chợ?", "Mẹ tôi thích đi chợ vì đồ ăn ở đó tươi."),
 ask("Duong practices judo three times a week.", "three times a week", ["How often does Duong practice judo?", "How often does he practice judo?", "How often does she practice judo?", "How often does Duong practise judo?", "How often does he practise judo?", "How often does she practise judo?", "How many times a week does Duong practice judo?", "How many times does Duong practice judo a week?", "How many times per week does Duong practice judo?", "How many times does Duong practice judo per week?", "How many times a week does Duong practise judo?", "How many times does Duong practise judo a week?", "How many times per week does Duong practise judo?", "How many times does Duong practise judo per week?", "How many times a week does he practice judo?", "How many times does he practice judo a week?", "How many times per week does he practice judo?", "How many times does he practice judo per week?", "How many times a week does he practise judo?", "How many times does he practise judo a week?", "How many times per week does he practise judo?", "How many times does he practise judo per week?", "How many times a week does she practice judo?", "How many times does she practice judo a week?", "How many times per week does she practice judo?", "How many times does she practice judo per week?", "How many times a week does she practise judo?", "How many times does she practise judo a week?", "How many times per week does she practise judo?", "How many times does she practise judo per week?"], "How often: hỏi tần suất.", "three times a week là tần suất → How often.", "Dương tập judo bao lâu một lần?", "Dương tập judo ba lần một tuần."),
], """Từ hỏi theo phần gạch chân: nơi chốn → Where; phương tiện → How; lớp → Which class; vật → What; lý do → Why; tần suất → How often.
Có trợ động từ does thì động từ chính về nguyên mẫu: does … live, does … go, does … practice.""")

g9 = group("WRITING", "Bài 9. Sắp xếp câu", "Sắp xếp các từ thành câu hoàn chỉnh, dùng hết các từ. Cuối mỗi dòng có ghi câu kể hoặc câu hỏi.", [
 order("players / are / how / in / many / there / team / your (câu hỏi)", ["How many players are there in your team?", "How many players in your team are there?", "In your team, how many players are there?", "In your team how many players are there?"], "How many + danh từ số nhiều + are there …?", "in your team đứng cuối câu.", "Đội của bạn có bao nhiêu cầu thủ?"),
 order("a / nose / has / small / and / Vy / thin / lips (câu kể)", ["Vy has a small nose and thin lips.", "Vy has thin lips and a small nose.", "Vy has a thin nose and small lips.", "Vy has small lips and a thin nose."], "S số ít + has + a + adj + N.", "nose số ít cần a; lips số nhiều không có a.", "Vy có chiếc mũi nhỏ và đôi môi mỏng."),
 order("by / sister / university / bike / my / goes / to (câu kể)", ["My sister goes to university by bike.", "My sister goes by bike to university.", "By bike, my sister goes to university."], "go to … by bike.", "to university; by bike.", "Chị tôi đến trường đại học bằng xe đạp."),
 order("thirsty / are / the / not / children / now (câu kể)", ["The children are not thirsty now.", "Now the children are not thirsty.", "Now, the children are not thirsty.", "The children are now not thirsty.", "The children now are not thirsty."], "S + are + not + tính từ.", "are not thirsty.", "Bây giờ bọn trẻ không khát."),
 order("your / what / do / uncle / does (câu hỏi)", ["What does your uncle do?"], "What + does + S số ít + do?: hỏi nghề nghiệp.", "does đứng trước chủ ngữ, do đứng cuối câu.", "Chú bạn làm nghề gì?"),
 order("radio / not / to / the / Hai / listen / does / often (câu kể)", ["Hai does not often listen to the radio.", "Hai does not listen to the radio often.", "Hai does not listen often to the radio.", "Hai often does not listen to the radio.", "Often Hai does not listen to the radio.", "Often, Hai does not listen to the radio."], "S số ít + does not + often + V.", "listen to the radio.", "Hải không hay nghe đài."),
 order("in / is / she / pool / the / swimming (câu kể)", ["She is swimming in the pool.", "She is in the swimming pool.", "In the pool, she is swimming.", "She is in the pool swimming.", "In the pool she is swimming."], "S + is + V-ing + nơi chốn.", "is swimming; in the pool.", "Cô ấy đang bơi trong bể."),
 order("bottles / how / water / does / many / want / of / she (câu hỏi)", ["How many bottles of water does she want?"], "How many + danh từ số nhiều + does + S + V?", "bottles of water là một cụm.", "Cô ấy muốn mấy chai nước?"),
], """Câu hỏi: từ hỏi (+ danh từ) + trợ động từ + chủ ngữ + động từ: How many bottles of water does she want?
Câu phủ định: does not listen, are not thirsty. Cụm cần giữ liền: listen to, bottles of water, in your team, by bike.""")

FU = ("is going to", "will", "are going to")
def fut(sent, forms): return [sent.replace("@", f) for f in forms]
g10 = group("WRITING", "Bài 10. Viết câu theo gợi ý", "Dùng từ gợi ý viết sáu câu về kế hoạch đi nghỉ của một gia đình. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("My family / visit / Phu Quoc / next month.", fut("My family @ Phu Quoc next month.", ["is going to visit", "are going to visit", "will visit", "is visiting", "are visiting", "will be visiting"]), "next month → be going to + V.", "visit → is going to visit.", "Tháng sau gia đình tôi sẽ thăm Phú Quốc."),
 cues("We / travel / there / plane.", fut("We @ there by plane.", ["are going to travel", "will travel", "are traveling", "will be traveling", "are travelling", "will be travelling"]), "by + phương tiện; kế hoạch → be going to + V.", "travel → are going to travel; thêm by.", "Chúng tôi sẽ đến đó bằng máy bay."),
 cues("We / stay / a small hotel / the beach / four days.", [f"We {v} {p} a small hotel {n} the beach for four days." for v in ("are going to stay", "will stay", "are staying", "will be staying") for p in ("in", "at") for n in ("near", "by", "on", "next to", "close to", "beside", "at")], "stay in/at + khách sạn; near the beach; for + khoảng thời gian.", "Thêm are going to, in, near, for.", "Chúng tôi sẽ ở một khách sạn nhỏ gần bãi biển trong bốn ngày."),
 cues("First, / my brother and I / swim / the sea.", [f"First{c} my brother and I {v} in the sea." for c in (",", "") for v in ("are going to swim", "will swim", "are swimming", "are going to go swimming", "will go swimming", "are going swimming", "will be swimming")], "Kế hoạch → be going to + V; swim in the sea.", "swim → are going to swim; thêm in.", "Đầu tiên hai anh em tôi sẽ bơi ở biển."),
 cues("After that, / we / eat / seafood / a restaurant.", [f"After that{c} we {v} seafood {p} a restaurant." for c in (",", "") for v in ("are going to eat", "will eat", "are eating", "will be eating") for p in ("at", "in")], "Kế hoạch → be going to + V; at a restaurant.", "eat → are going to eat; thêm at.", "Sau đó chúng tôi sẽ ăn hải sản ở nhà hàng."),
 cues("My parents / take / a lot / photos / the island.", [f"My parents {v} a lot of photos {p} the island." for v in ("are going to take", "will take", "are taking", "will be taking") for p in ("of", "on", "around")], "take photos of: chụp ảnh; a lot of + danh từ số nhiều.", "take → are going to take; thêm of.", "Bố mẹ tôi sẽ chụp nhiều ảnh hòn đảo."),
], """Sáu câu ghép lại thành đoạn văn kể kế hoạch: đi đâu, đi bằng gì, ở đâu, ở bao lâu và làm gì.
Kế hoạch trong tương lai dùng be going to + V. Từ hay thiếu: by plane, stay in, for four days, swim in the sea, a lot of photos.
Dùng First, After that để nối các hoạt động theo thứ tự.""")

exam(24, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10])
