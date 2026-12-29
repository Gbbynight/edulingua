from dsl import ph, m, t, group, exam, fix, rewrite, order

G = "Đọc – Điền từ"
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(G, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")

P1 = """Mr. Khanh is (1) ___ engineer in a big factory. He is tall and very (2) ___, so he can lift heavy boxes. He (3) ___ morning exercise every day because he wants to keep fit. He lives (4) ___ a small flat in Hai Phong with his wife and two children. The factory is far (5) ___ his flat, so he travels to work (6) ___ bus. Every morning, he (7) ___ home at half past six and arrives at the factory at seven fifteen. He works from Monday (8) ___ Friday. (9) ___ Sundays, he often plays tennis with his friends. Tennis is his favorite (10) ___."""
g1 = group("READING", "Bài 1. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "Mr. Khanh is ___ engineer in a big factory.", "an", "an + danh từ bắt đầu bằng âm nguyên âm.", "engineer bắt đầu bằng âm nguyên âm → an.", "Ông Khánh là kỹ sư trong một nhà máy lớn."),
 b(2, "He is tall and very ___, so he can lift heavy boxes.", ["strong", "fit", "muscular", "powerful"], "strong: khỏe, có sức mạnh.", "Nâng được thùng nặng nên phải khỏe → strong.", "Ông cao và rất khỏe nên có thể nâng những thùng nặng."),
 b(3, "He ___ morning exercise every day because he wants to keep fit.", ["does", "takes"], "do morning exercise: tập thể dục buổi sáng.", "every day, chủ ngữ He → does.", "Ngày nào ông cũng tập thể dục buổi sáng vì muốn giữ dáng khỏe mạnh."),
 b(4, "He lives ___ a small flat in Hai Phong.", "in", "live in + nhà, căn hộ, thành phố.", "Trước a small flat dùng in.", "Ông sống trong một căn hộ nhỏ ở Hải Phòng."),
 b(5, "The factory is far ___ his flat.", "from", "far from: xa.", "far đi với from.", "Nhà máy ở xa căn hộ của ông."),
 b(6, "He travels to work ___ bus.", "by", "by + phương tiện.", "bus không có mạo từ → by.", "Ông đi làm bằng xe buýt."),
 b(7, "Every morning, he ___ home at half past six and arrives at the factory at seven fifteen.", "leaves", "leave home: rời nhà.", "Trước khi đến nhà máy phải rời nhà; chủ ngữ he → leaves.", "Mỗi sáng, ông rời nhà lúc sáu rưỡi và đến nhà máy lúc bảy giờ mười lăm."),
 b(8, "He works from Monday ___ Friday.", ["to", "till", "until", "through"], "from … to …: từ … đến …", "Đã có from nên dùng to.", "Ông làm việc từ thứ Hai đến thứ Sáu."),
 b(9, "___ Sundays, he often plays tennis with his friends.", "On", "on + ngày trong tuần.", "Sundays là ngày → On.", "Vào các Chủ nhật, ông thường chơi quần vợt với bạn bè."),
 b(10, "Tennis is his favorite ___.", ["sport", "game", "hobby", "activity", "pastime"], "tennis (quần vợt) là một môn thể thao.", "Sau tính từ favorite cần danh từ → sport.", "Quần vợt là môn thể thao yêu thích của ông."),
], """Đoạn văn kể về ông Khánh: nghề nghiệp, sức khỏe, nơi ở, cách đi làm, ngày làm việc và sở thích.
Các cụm cần thuộc: do morning exercise, keep fit, far from, by bus, leave home, arrive at, from … to …, on Sundays.
Mẹo: câu trước hoặc sau thường có gợi ý, ví dụ lift heavy boxes → strong; Tennis → sport.""", P1,
"""Ông Khánh là kỹ sư trong một nhà máy lớn. Ông cao và rất khỏe nên có thể nâng những thùng nặng. Ngày nào ông cũng tập thể dục buổi sáng vì muốn giữ dáng khỏe mạnh. Ông sống trong một căn hộ nhỏ ở Hải Phòng cùng vợ và hai con. Nhà máy ở xa căn hộ nên ông đi làm bằng xe buýt. Mỗi sáng, ông rời nhà lúc sáu rưỡi và đến nhà máy lúc bảy giờ mười lăm. Ông làm việc từ thứ Hai đến thứ Sáu. Vào các Chủ nhật, ông thường chơi quần vợt với bạn bè. Quần vợt là môn thể thao yêu thích của ông.""")

g2 = group("LANGUAGE", "Bài 2. Tìm và sửa lỗi sai", "Các câu sau kể về cô Linh. Mỗi câu có một lỗi sai. Tìm và viết lại phần đã sửa đúng.", [
 fix("Miss Linh work as a nurse in Hue.", "work", "works", "Hiện tại đơn: he/she/it + V-s.", "Miss Linh số ít → works.", "Cô Linh làm y tá ở Huế.", "Miss Linh works as a nurse in Hue."),
 fix("She is an tall woman with long black hair.", "an", "a", "a + từ bắt đầu bằng âm phụ âm.", "tall bắt đầu bằng âm phụ âm → a.", "Cô là một phụ nữ cao, có mái tóc đen dài.", "She is a tall woman with long black hair."),
 fix("She gets up in five thirty every morning.", "in", "at", "at + giờ.", "five thirty là giờ → at.", "Sáng nào cô cũng dậy lúc năm rưỡi.", "She gets up at five thirty every morning."),
 fix("She usually have breakfast with her parents.", "have", "has", "he/she/it + has; usually không làm đổi cách chia.", "She số ít → has.", "Cô thường ăn sáng cùng bố mẹ.", "She usually has breakfast with her parents."),
 fix("She goes to the hospital with bus.", "with", "by", "by + phương tiện.", "bus không có mạo từ → by.", "Cô đến bệnh viện bằng xe buýt.", "She goes to the hospital by bus.", more=[("on the", "She goes to the hospital on the bus."), ("on a", "She goes to the hospital on a bus.")]),
 fix("There are a lot of patient in the hospital.", "patient", "patients", "a lot of + danh từ đếm được số nhiều.", "There are và a lot of → patients.", "Có rất nhiều bệnh nhân trong bệnh viện.", "There are a lot of patients in the hospital."),
 fix("She always talks to they kindly.", "they", "them", "Sau giới từ dùng đại từ tân ngữ: me, him, her, us, them.", "Sau to dùng them.", "Cô luôn nói chuyện với họ một cách tử tế.", "She always talks to them kindly."),
 fix("She doesn't works on Sundays.", "works", "work", "doesn't + động từ nguyên mẫu.", "Đã có doesn't → work.", "Cô không làm việc vào Chủ nhật.", "She doesn't work on Sundays."),
 fix("In the evening, she reads books or listen to music.", "listen", "listens", "Hai động từ nối bằng or, and phải chia giống nhau.", "She reads … or listens ….", "Buổi tối, cô đọc sách hoặc nghe nhạc.", "In the evening, she reads books or listens to music."),
 fix("She is going visit her grandparents next week.", "going visit", ["going to visit"], "be going to + V: dự định tương lai.", "Thiếu to giữa going và visit.", "Tuần tới cô sẽ đi thăm ông bà.", "She is going to visit her grandparents next week.", more=[("to", "She is going to visit her grandparents next week."), ("is visiting", "She is visiting her grandparents next week."), ("will visit", "She will visit her grandparents next week.")]),
], """Các lỗi trong bài:
• Chia động từ: works, has, listens; sau doesn't dùng work. • Mạo từ: a tall woman. • Giới từ: at five thirty, by bus.
• Danh từ số nhiều: a lot of patients. • Đại từ tân ngữ: talks to them. • Cấu trúc: is going to visit.
Mẹo: đọc chủ ngữ trước, rồi kiểm tra động từ ngay sau đó, kể cả khi có usually, always đứng giữa.""")

A = "Phát âm"
g3 = group("LANGUAGE", "Bài 3. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(A, "**ch**emistry|ˈkemɪstri|k|môn Hóa học", "**ch**ild|tʃaɪld|tʃ|đứa trẻ", "tea**ch**|tiːtʃ|tʃ|dạy", "mu**ch**|mʌtʃ|tʃ|nhiều", ans=0),
 ph(A, "bro**th**er|ˈbrʌðə(r)|ð|anh, em trai", "**th**ink|θɪŋk|θ|nghĩ", "wea**th**er|ˈweðə(r)|ð|thời tiết", "**th**at|ðæt|ð|cái kia", ans=1),
 ph(A, "kn**ow**|nəʊ|əʊ|biết", "c**ow**|kaʊ|aʊ|con bò", "d**ow**n|daʊn|aʊ|xuống", "br**ow**n|braʊn|aʊ|màu nâu", ans=0),
 ph(A, "**c**at|kæt|k|con mèo", "**c**old|kəʊld|k|lạnh", "**c**inema|ˈsɪnəmə|s|rạp chiếu phim", "**c**ake|keɪk|k|bánh ngọt", ans=2),
 ph(A, "wash**es**|ˈwɒʃɪz|ɪz|rửa, giặt", "danc**es**|ˈdɑːnsɪz|ɪz|nhảy, múa", "go**es**|ɡəʊz|z|đi", "teach**es**|ˈtiːtʃɪz|ɪz|dạy", ans=2),
 ph(A, "**g**ame|ɡeɪm|ɡ|trò chơi", "**g**arden|ˈɡɑːdn|ɡ|khu vườn", "**g**irl|ɡɜːl|ɡ|cô gái", "**g**iraffe|dʒəˈrɑːf|dʒ|hươu cao cổ", ans=3),
 ph(A, "r**i**ce|raɪs|aɪ|cơm, gạo", "f**i**sh|fɪʃ|ɪ|cá", "k**i**te|kaɪt|aɪ|cái diều", "b**i**ke|baɪk|aɪ|xe đạp", ans=1),
 ph(A, "r**ai**n|reɪn|eɪ|mưa", "w**ai**t|weɪt|eɪ|chờ đợi", "s**ai**d|sed|e|đã nói", "tr**ai**n|treɪn|eɪ|tàu hỏa", ans=2),
 ph(A, "fl**y**|flaɪ|aɪ|bay", "m**y**|maɪ|aɪ|của tôi", "wh**y**|waɪ|aɪ|tại sao", "bus**y**|ˈbɪzi|i|bận rộn", ans=3),
 ph(A, "sh**ow**|ʃəʊ|əʊ|cho xem", "sl**ow**|sləʊ|əʊ|chậm", "wind**ow**|ˈwɪndəʊ|əʊ|cửa sổ", "n**ow**|naʊ|aʊ|bây giờ", ans=3),
], """Quy tắc trong bài:
• g đứng trước a, o, u đọc /ɡ/ (game, garden); trước e, i, y có thể đọc /dʒ/ (giraffe, orange).
• ow thường có hai cách đọc: /əʊ/ (know, slow, window) và /aʊ/ (now, cow, down, brown).
• ai thường đọc /eɪ/ (rain, wait); ngoại lệ said đọc /e/.
• Đuôi -es: đọc /ɪz/ sau âm /s/, /z/, /ʃ/, /tʃ/, /dʒ/ (washes, dances, teaches); goes đọc /z/.
• i trong âm tiết có e câm ở cuối thường đọc /aɪ/ (rice, kite, bike).""")

P4 = """Hi, I'm Vy. I live (1) ___ 25 Nguyen Du Street in a small town. I like my neighborhood (2) ___ there are many shops, a park and a stadium near my house. The bakery is right (3) ___ to my house, so I can buy fresh bread every morning. (4) ___ is also a big lake behind the stadium.
(5) ___ Sundays, my friends and I often ride our bikes around the lake. We also use our phones to (6) ___ photos of the birds and flowers there. My street is usually quiet, but it is noisy (7) ___ the morning because many people go to the market. I love my neighborhood and I don't want (8) ___ move to a big city."""
g4 = group("READING", "Bài 4. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống.", [
 b(1, "I live ___ 25 Nguyen Du Street in a small town.", "at", "at + số nhà và tên đường; on (in) + tên đường không có số nhà.", "Có số nhà 25 → at.", "Mình sống ở số 25 phố Nguyễn Du, trong một thị trấn nhỏ."),
 b(2, "I like my neighborhood ___ there are many shops, a park and a stadium near my house.", ["because", "as", "since"], "because + lý do.", "Vế sau nêu lý do thích khu phố → because.", "Mình thích khu phố của mình vì gần nhà có nhiều cửa hàng, một công viên và một sân vận động."),
 b(3, "The bakery is right ___ to my house.", "next", "next to: bên cạnh; right next to: ngay cạnh.", "Có to theo sau và right (ngay) → next.", "Tiệm bánh ở ngay cạnh nhà mình."),
 b(4, "___ is also a big lake behind the stadium.", "There", "There is + danh từ số ít: có.", "Giới thiệu sự tồn tại của cái hồ → There.", "Phía sau sân vận động còn có một cái hồ lớn."),
 b(5, "___ Sundays, my friends and I often ride our bikes around the lake.", "On", "on + ngày trong tuần.", "Sundays → On.", "Vào các Chủ nhật, mình và các bạn thường đạp xe quanh hồ."),
 b(6, "We also use our phones to ___ photos of the birds and flowers there.", "take", "take photos: chụp ảnh.", "Cụm cố định take photos; sau to dùng nguyên mẫu.", "Chúng mình cũng dùng điện thoại để chụp ảnh chim và hoa ở đó."),
 b(7, "My street is usually quiet, but it is noisy ___ the morning.", ["in", "during"], "in the morning: vào buổi sáng.", "Cụm chỉ buổi trong ngày dùng in.", "Phố của mình thường yên tĩnh nhưng buổi sáng thì ồn ào."),
 b(8, "I don't want ___ move to a big city.", "to", "want + to V.", "Trước động từ move cần to.", "Mình không muốn chuyển đến một thành phố lớn."),
], """Đoạn văn của Vy tả khu phố nơi bạn ấy sống.
Các cụm nên học để viết về nơi ở: live at 25 … Street, right next to, behind the stadium, ride bikes around the lake, take photos, quiet – noisy.
Khi giới thiệu những thứ có trong khu phố, dùng There is + số ít và There are + số nhiều.""", P4,
"""Chào bạn, mình là Vy. Mình sống ở số 25 phố Nguyễn Du, trong một thị trấn nhỏ. Mình thích khu phố của mình vì gần nhà có nhiều cửa hàng, một công viên và một sân vận động. Tiệm bánh ở ngay cạnh nhà nên sáng nào mình cũng mua được bánh mì mới. Phía sau sân vận động còn có một cái hồ lớn.
Vào các Chủ nhật, mình và các bạn thường đạp xe quanh hồ. Chúng mình cũng dùng điện thoại để chụp ảnh chim và hoa ở đó. Phố của mình thường yên tĩnh nhưng buổi sáng thì ồn ào vì nhiều người đi chợ. Mình yêu khu phố của mình và không muốn chuyển đến một thành phố lớn.""")

g5 = group("WRITING", "Bài 5. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("The boy's eyes are blue.", "The boy", ["has blue eyes", "has got blue eyes"], "N's + noun + be + adj = S + has + adj + noun.", "The boy số ít → has; blue đứng trước eyes.", "Cậu bé có đôi mắt xanh.", "The boy has blue eyes."),
 rewrite("Are there fifteen rooms in this hotel?", "Does", ["this hotel have fifteen rooms", "this hotel have 15 rooms"], "Are there + N + in S? = Does S have + N?", "this hotel số ít → Does … have.", "Khách sạn này có mười lăm phòng phải không?", "Does this hotel have fifteen rooms?"),
 rewrite("My bag is more expensive than your bag.", "Your bag is", ["cheaper than my bag", "cheaper than mine", "not as expensive as my bag", "not as expensive as mine", "not so expensive as my bag", "not so expensive as mine", "less expensive than my bag", "less expensive than mine"], "A is more expensive than B = B is cheaper than A.", "Đổi vị trí hai chiếc túi nên expensive → cheap.", "Túi của bạn rẻ hơn túi của tôi.", "Your bag is cheaper than my bag."),
 rewrite("Nobody in my family is taller than my father.", "My father is", ["the tallest in my family", "the tallest person in my family", "the tallest one in my family", "the tallest member of my family", "the tallest of my family", "the tallest member in my family", "taller than anyone else in my family", "taller than everyone else in my family", "taller than anybody else in my family", "taller than everybody else in my family", "taller than any other person in my family", "taller than any other member of my family"], "Nobody is … than = so sánh nhất.", "Không ai cao hơn bố nghĩa là bố cao nhất.", "Bố tôi cao nhất nhà.", "My father is the tallest person in my family."),
 rewrite("She would like three tickets.", "She wants", ["three tickets", "3 tickets", "to have three tickets", "to buy three tickets"], "would like + danh từ = want + danh từ.", "Giữ nguyên three tickets sau wants.", "Cô ấy muốn ba tấm vé.", "She wants three tickets."),
 rewrite("It is fun to learn English.", "Learning English", ["is fun"], "It is + adj + to V = V-ing + is + adj.", "Learning English làm chủ ngữ số ít → is fun.", "Học tiếng Anh thật vui.", "Learning English is fun."),
 rewrite("My uncle is a careful driver.", "My uncle drives", ["carefully"], "be + a/an + adj + người = V + trạng từ.", "careful → carefully để bổ nghĩa cho drives.", "Chú tôi lái xe cẩn thận.", "My uncle drives carefully."),
 rewrite("How about going fishing on Saturday?", "Let's", ["go fishing on Saturday"], "How about + V-ing? = Let's + V.", "Sau Let's dùng go.", "Thứ Bảy mình đi câu cá đi.", "Let's go fishing on Saturday."),
 rewrite("What does this pen cost?", "How much", ["is this pen", "does this pen cost"], "What does … cost? = How much is…?", "Hỏi giá một chiếc bút → is this pen.", "Chiếc bút này giá bao nhiêu?", "How much is this pen?"),
 rewrite("It takes me ten minutes to walk to school.", "I can walk to school in", ["ten minutes", "10 minutes"], "It takes + người + thời gian + to V = S + can + V + in + thời gian.", "in + khoảng thời gian: trong vòng.", "Tôi có thể đi bộ đến trường trong mười phút.", "I can walk to school in ten minutes."),
], """Các cặp viết lại câu trong bài:
• The boy's eyes are blue ↔ The boy has blue eyes. • Are there … in S? ↔ Does S have …? • more expensive than ↔ cheaper than.
• Nobody is taller than ↔ the tallest. • would like ↔ want. • It is fun to learn ↔ Learning is fun. • a careful driver ↔ drives carefully.
• How about + V-ing? ↔ Let's + V. • What does it cost? ↔ How much is it?""")

g6 = group("WRITING", "Bài 6. Sắp xếp câu", "Sắp xếp các từ thành câu có nghĩa. Viết cả câu, dùng hết các từ đã cho, không thêm, không bớt.", [
 order("park / a / there / the / lake / beautiful / is / in (câu kể)", ["There is a beautiful lake in the park.", "In the park there is a beautiful lake.", "In the park, there is a beautiful lake.", "There is a lake in the beautiful park.", "In the beautiful park there is a lake.", "In the beautiful park, there is a lake."], "There is + a + danh từ số ít + nơi chốn.", "a beautiful lake và in the park.", "Trong công viên có một cái hồ đẹp."),
 order("cinema / of / the / is / left / hotel / to / the / the (câu kể)", ["The cinema is to the left of the hotel.", "The hotel is to the left of the cinema.", "To the left of the hotel is the cinema.", "To the left of the cinema is the hotel."], "to the left of: ở bên trái của.", "Hai địa điểm có thể đổi chỗ, câu vẫn đúng.", "Rạp chiếu phim ở bên trái khách sạn (hoặc ngược lại)."),
 order("famous / brother / a / works / in / my / restaurant (câu kể)", ["My brother works in a famous restaurant.", "My famous brother works in a restaurant."], "S + V + nơi chốn; tính từ đứng trước danh từ.", "famous bổ nghĩa cho restaurant (cũng có thể cho brother).", "Anh trai tôi làm việc trong một nhà hàng nổi tiếng."),
 order("have / rooms / your / how / does / many / house", ["How many rooms does your house have?"], "How many + danh từ số nhiều + does + S + have?", "does đứng trước chủ ngữ your house.", "Nhà bạn có bao nhiêu phòng?"),
 order("dinner / the / my / cooking / kitchen / is / mother / in (câu kể)", ["My mother is cooking dinner in the kitchen.", "In the kitchen my mother is cooking dinner.", "In the kitchen, my mother is cooking dinner.", "My mother is in the kitchen cooking dinner.", "My mother is in the kitchen, cooking dinner."], "S + is + V-ing + tân ngữ + nơi chốn.", "cooking dinner, in the kitchen.", "Mẹ tôi đang nấu bữa tối trong bếp."),
 order("to / do / time / bed / what / go / you", ["What time do you go to bed?"], "What time + do + S + V?: hỏi giờ.", "go to bed: đi ngủ.", "Bạn đi ngủ lúc mấy giờ?"),
], """Cụm từ cần ghép trước: to the left of, go to bed, cook dinner, in the kitchen.
Có does, do hoặc từ hỏi (how, what) thì viết câu hỏi: từ hỏi + trợ động từ + chủ ngữ + động từ nguyên mẫu.""")

B = "Từ vựng – Ngữ pháp"
g7 = group("LANGUAGE", "Bài 7. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành mỗi câu.", [
 m(B, "We use our ___ to smell the flowers.", ["nose", "ears", "eyes", "teeth"], 0, "nose: mũi, dùng để ngửi.", "smell (ngửi) bằng mũi → nose.", ["ears dùng để nghe.", "eyes dùng để nhìn.", "teeth dùng để nhai."], "Chúng ta dùng mũi để ngửi hoa.", ["nose|nəʊz|mũi", "smell|smel|ngửi"]),
 m(B, "How ___ bottles of milk does Mum need?", ["much", "many", "any", "often"], 1, "How many + danh từ đếm được số nhiều.", "Đếm số chai (bottles) → many.", ["much đi với danh từ không đếm được; ở đây hỏi số chai.", "any không ghép với How.", "How often hỏi tần suất."], "Mẹ cần bao nhiêu chai sữa?", ["bottle|ˈbɒtl|chai"]),
 m(B, "All the students are listening ___ the teacher.", ["at", "with", "to", "on"], 2, "listen to: lắng nghe.", "listen đi với to.", ["listen không đi với at.", "listen không đi với with theo nghĩa này.", "listen không đi với on."], "Tất cả học sinh đang lắng nghe thầy cô.", ["listen to|ˈlɪsn tuː|lắng nghe"]),
 m(B, "“The bike of my sister” means “___”. (I have one sister.)", ["my sister's bike", "my sisters' bike", "my sister bike", "my bike's sister"], 0, "Sở hữu cách với danh từ số ít: thêm 's.", "Một người chị → my sister's bike.", ["sisters' là của nhiều chị em.", "Thiếu 's.", "Sai nghĩa: chị của chiếc xe đạp."], "“The bike of my sister” nghĩa là “xe đạp của chị tôi”. (Tôi có một chị gái.)", ["bike|baɪk|xe đạp"], "The bike of my sister means my sister's bike."),
 m(B, "There is ___ cheese in the fridge, but there aren't ___ eggs.", ["any / some", "some / any", "a / any", "some / a"], 1, "some trong câu khẳng định; any trong câu phủ định.", "Vế đầu khẳng định → some; vế sau có aren't → any.", ["Đảo ngược cách dùng some và any.", "cheese không đếm được nên không dùng a.", "a không đi với danh từ số nhiều eggs."], "Trong tủ lạnh có một ít pho mát nhưng không có quả trứng nào.", ["cheese|tʃiːz|pho mát"]),
 m(B, "Let's walk. The market isn't far ___ here.", ["of", "to", "at", "from"], 3, "far from: xa.", "far đi với from.", ["far không đi với of.", "far không đi với to khi nói khoảng cách.", "far không đi với at."], "Mình đi bộ đi. Chợ cách đây không xa.", ["far from|fɑː frɒm|xa"]),
 m(B, "Look! Who ___ with our teacher?", ["talks", "talk", "is talking", "talking"], 2, "Hiện tại tiếp diễn: dấu hiệu Look!", "Việc đang diễn ra → is talking.", ["Hiện tại đơn không hợp với Look!", "Who đi với động từ số ít, và cần tiếp diễn.", "Thiếu to be."], "Nhìn kìa! Ai đang nói chuyện với thầy cô của chúng ta thế?", ["talk with|tɔːk wɪð|nói chuyện với"]),
 m(B, "“___ to the beach with us this afternoon?” – “I'd love to.”", ["Why don't you", "Let's go", "How about", "Would you like to go"], 3, "Would you like to V? – I'd love to.", "Sau chỗ trống là to the beach nên cần có go; đáp I'd love to → Would you like to go.", ["Thiếu động từ go.", "Let's go không dùng để hỏi, và không hợp với with us.", "Thiếu động từ going."], "“Chiều nay bạn có muốn đi biển với chúng tôi không?” – “Mình thích lắm.”", ["beach|biːtʃ|bãi biển"], "Would you like to go to the beach with us this afternoon? I'd love to."),
 m(B, "American people say “fall”, but British people say “___”.", ["autumn", "summer", "spring", "winter"], 0, "Mùa thu: fall (Anh – Mỹ), autumn (Anh – Anh).", "fall = autumn.", ["summer là mùa hè.", "spring là mùa xuân.", "winter là mùa đông."], "Người Mỹ nói “fall”, còn người Anh nói “autumn”.", ["autumn|ˈɔːtəm|mùa thu"]),
 m(B, "Please buy two ___ of bread on your way home.", ["bars", "loaves", "tubes", "bunches"], 1, "a loaf of bread – two loaves of bread.", "Bánh mì đi với loaf, số nhiều là loaves.", ["bar đi với soap, chocolate.", "tube đi với toothpaste.", "bunch đi với bananas, flowers."], "Trên đường về nhà, con mua hai ổ bánh mì nhé.", ["loaf|ləʊf|ổ (bánh mì)"]),
 m(B, "I have some apples, but I have ___ oranges.", ["any", "not", "no", "none"], 2, "no + danh từ = not … any + danh từ.", "Động từ have ở dạng khẳng định nên dùng no.", ["any cần có not ở động từ: I don't have any.", "not không đứng trực tiếp trước danh từ ở đây.", "none đứng một mình, không đi với danh từ."], "Tôi có vài quả táo nhưng không có quả cam nào.", ["orange|ˈɒrɪndʒ|quả cam"]),
 m(B, "Miss Nga always arrives ___ school at a quarter to seven.", ["to", "at", "on", "with"], 1, "arrive at + địa điểm nhỏ (school, the station); arrive in + thành phố, nước.", "school là địa điểm nhỏ → at.", ["arrive không đi với to.", "arrive không đi với on trước nơi chốn.", "arrive không đi với with trước nơi chốn."], "Cô Nga luôn đến trường lúc bảy giờ kém mười lăm.", ["arrive at|əˈraɪv æt|đến"]),
 m(B, "My hair is long, so I ___ it carefully every morning.", ["wear", "ride", "comb", "peel"], 2, "comb one's hair: chải tóc.", "Đi với hair → comb.", ["wear là mặc, đội.", "ride là cưỡi, đi xe.", "peel là gọt, bóc vỏ."], "Tóc tôi dài nên sáng nào tôi cũng chải cẩn thận.", ["comb|kəʊm|chải (tóc)"]),
 m(B, "Hurry! There is only ___ juice left in the bottle.", ["a few", "a little", "many", "a lot"], 1, "a little + danh từ không đếm được: một ít.", "juice không đếm được, only (chỉ còn) → a little.", ["a few đi với danh từ đếm được.", "many đi với danh từ đếm được số nhiều.", "a lot phải có of, và không hợp với only."], "Nhanh lên! Trong chai chỉ còn một ít nước quả thôi.", ["juice|dʒuːs|nước quả"]),
 m(B, "I'm bored. There isn't ___ interesting on TV tonight.", ["nothing", "any", "anything", "anywhere"], 2, "anything dùng trong câu phủ định, chỉ vật; tính từ đứng sau anything.", "isn't và nói về chương trình TV → anything interesting.", ["isn't + nothing là phủ định hai lần.", "any cần có danh từ theo sau.", "anywhere chỉ nơi chốn."], "Chán quá. Tối nay trên TV không có gì hay cả.", ["bored|bɔːd|chán"]),
 m(B, "Both Mai and I ___ English at the moment.", ["am learning", "is learning", "learning", "are learning"], 3, "Both A and B + động từ số nhiều.", "Hai người, at the moment → are learning.", ["am chỉ đi với I một mình.", "is đi với chủ ngữ số ít.", "Thiếu to be."], "Lúc này cả Mai và tôi đều đang học tiếng Anh.", ["both|bəʊθ|cả hai"]),
], """Kiến thức chính:
• Giới từ đi kèm: listen to, far from, arrive at. • some / any / no: have no oranges = don't have any oranges. • a little (không đếm được) khác a few (đếm được).
• Sở hữu cách: my sister's bike (một chị), my parents' car (bố và mẹ). • Both A and B + are.
• Đơn vị: loaf → loaves. • Would you like to go…? – I'd love to.""")

T = "Tình huống giao tiếp"
def say(prompt_vi, prompt, opts, ans, rule, wrong, vi):
    return m(T, prompt, opts, ans, rule, f"Câu này đúng mục đích: {prompt_vi}.", wrong, f"{prompt_vi[0].upper() + prompt_vi[1:]}: “{vi}”", None, opts[ans])
g8 = group("LANGUAGE", "Bài 8. Tình huống giao tiếp", "Bạn nói gì trong mỗi tình huống sau? Chọn câu phù hợp nhất.", [
 say("hỏi đường đến nhà ga", "You want to know the way to the station. What do you say?", ["Do you often go to the station?", "Could you tell me the way to the station, please?", "Is the station very big?", "What time does the station open?"], 1, "Hỏi đường: Could you tell me the way to…? / How can I get to…?", ["Câu này hỏi mức độ thường xuyên.", "Câu này hỏi về kích thước.", "Câu này hỏi giờ mở cửa."], "Làm ơn chỉ giúp tôi đường đến nhà ga được không ạ?"),
 say("xin phép ra ngoài trong giờ học", "You are in class and you want to go out. What do you say to your teacher?", ["May I go out, please?", "You must go out.", "Are you going out?", "Let's go out."], 0, "Xin phép: May I / Can I + V, please?", ["Câu này ra lệnh cho người khác, không lịch sự.", "Câu này hỏi người khác có ra ngoài không.", "Câu này rủ người khác cùng ra ngoài."], "Thưa thầy/cô, em xin phép ra ngoài được không ạ?"),
 say("hỏi giá chiếc mũ", "You are in a shop and you want to know the price of a cap. What do you say?", ["How many caps are there?", "What color is this cap?", "Whose cap is this?", "How much is this cap?"], 3, "Hỏi giá: How much is…?", ["Câu này hỏi số lượng.", "Câu này hỏi màu sắc.", "Câu này hỏi chủ của chiếc mũ."], "Chiếc mũ này giá bao nhiêu ạ?"),
 say("hỏi giờ", "You don't have a watch and you want to know the time. What do you say?", ["What time do you get up?", "How long does it take?", "What time is it, please?", "When is your birthday?"], 2, "Hỏi giờ: What time is it? / What's the time?", ["Câu này hỏi giờ thức dậy.", "Câu này hỏi mất bao lâu.", "Câu này hỏi ngày sinh nhật."], "Làm ơn cho hỏi mấy giờ rồi ạ?"),
 say("hỏi thời tiết hôm nay", "You are on the phone with a friend in Da Lat. You want to know about the weather there. What do you say?", ["What's the weather like there today?", "What day is it today?", "Do you live in Da Lat?", "What's your favorite season?"], 0, "Hỏi thời tiết: What's the weather like?", ["Câu này hỏi hôm nay là thứ mấy.", "Câu này hỏi nơi ở.", "Câu này hỏi mùa yêu thích."], "Thời tiết ở đó hôm nay thế nào?"),
 say("mời bạn đến ăn tối", "You want to invite your friend to have dinner at your house. What do you say?", ["What do you have for dinner?", "Who cooks dinner in your family?", "When do you have dinner?", "Would you like to come to my house for dinner?"], 3, "Mời: Would you like to + V?", ["Câu này hỏi bữa tối ăn gì.", "Câu này hỏi ai nấu bữa tối.", "Câu này hỏi giờ ăn tối."], "Bạn đến nhà mình ăn tối nhé?"),
 say("mượn thước kẻ", "You forgot your ruler and you want to use your friend's. What do you say?", ["Can you borrow my ruler?", "Can I borrow your ruler, please?", "Is this your new ruler?", "How long is your ruler?"], 1, "Mượn đồ: Can I borrow your…, please?", ["Sai chiều: hỏi bạn có mượn thước của mình không.", "Câu này hỏi thước có phải của bạn không.", "Câu này hỏi chiều dài."], "Cho mình mượn thước kẻ của bạn được không?"),
 say("hỏi số điện thoại", "You want to call your new friend this evening, but you don't have the number. What do you say?", ["Is this your phone?", "Where is your phone?", "What's your phone number?", "Is your phone expensive?"], 2, "Hỏi số điện thoại: What's your phone number?", ["Câu này hỏi điện thoại có phải của bạn không.", "Câu này hỏi vị trí điện thoại.", "Câu này hỏi điện thoại có đắt không."], "Số điện thoại của bạn là gì?"),
 say("đề nghị giúp đỡ", "An old woman is carrying a heavy bag. You want to help her. What do you say?", ["Can you help me?", "Can I help you?", "Do you have any help?", "Who helps you?"], 1, "Đề nghị giúp: Can I help you?", ["Câu này nhờ người khác giúp mình.", "Câu này không phải lời đề nghị giúp đỡ.", "Câu này hỏi ai giúp bà."], "Cháu giúp bà được không ạ?"),
 say("hỏi khoảng cách từ Hà Nội đến Huế", "You want to know the distance between Ha Noi and Hue. What do you say?", ["How far is it from Ha Noi to Hue?", "How do you go from Ha Noi to Hue?", "How often do you go to Hue?", "How long are you going to stay in Hue?"], 0, "Hỏi khoảng cách: How far is it from … to …?", ["Câu này hỏi phương tiện đi lại.", "Câu này hỏi tần suất.", "Câu này hỏi thời gian ở lại."], "Từ Hà Nội đến Huế bao xa?"),
], """Mẫu câu giao tiếp cần thuộc:
• Hỏi đường: Could you tell me the way to…? • Xin phép: May I…? • Hỏi giá: How much is…? • Hỏi giờ: What time is it?
• Hỏi thời tiết: What's the weather like? • Mời: Would you like to…? • Mượn đồ: Can I borrow…? • Đề nghị giúp: Can I help you? • Hỏi khoảng cách: How far is it from … to …?
Thêm please để lịch sự hơn. Phân biệt Can I help you? (mình giúp) và Can you help me? (nhờ giúp).""")

D = "Cấu tạo từ"
g9 = group("LANGUAGE", "Bài 9. Cấu tạo từ", "Dùng dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(D, "Today is the ___ of December. (twenty)", "twentieth", "Số thứ tự: twenty → twentieth (y → ie).", "Ngày trong tháng dùng số thứ tự.", "Hôm nay là ngày 20 tháng Mười hai.", ["twentieth|ˈtwentiəθ|thứ hai mươi"]),
 t(D, "There are two ___ in my living room. (bookshelf)", "bookshelves", "shelf → shelves (f → ves).", "two nên cần số nhiều.", "Trong phòng khách nhà tôi có hai giá sách.", ["bookshelves|ˈbʊkʃelvz|những giá sách"]),
 t(D, "The lotus is our ___ flower. (nation)", "national", "Danh từ + -al → tính từ: nation → national.", "Trước danh từ flower cần tính từ.", "Hoa sen là quốc hoa của chúng ta.", ["national|ˈnæʃnəl|thuộc quốc gia", "lotus|ˈləʊtəs|hoa sen"]),
 t(D, "There is a park, a bakery and a post office in my ___. (neighbor)", ["neighborhood", "neighbourhood"], "neighbor (hàng xóm) + -hood → neighborhood (khu vực lân cận).", "Có công viên, tiệm bánh nên là nơi chốn → neighborhood.", "Khu tôi ở có một công viên, một tiệm bánh và một bưu điện.", ["neighborhood|ˈneɪbəhʊd|khu lân cận"]),
 t(D, "There are many outdoor ___ at our summer camp. (act)", "activities", "act → activity (hoạt động); số nhiều y → ies.", "many nên cần số nhiều → activities.", "Trại hè của chúng tôi có nhiều hoạt động ngoài trời.", ["activity|ækˈtɪvəti|hoạt động", "outdoor|ˈaʊtdɔː(r)|ngoài trời"]),
 t(D, "The children are playing ___ in the yard. (happy)", "happily", "Tính từ + -ly → trạng từ: happy → happily (y → i).", "Bổ nghĩa cho động từ playing cần trạng từ.", "Bọn trẻ đang chơi đùa vui vẻ trong sân.", ["happily|ˈhæpɪli|một cách vui vẻ"]),
 t(D, "Fansipan is ___ than any other mountain in Viet Nam. (high)", "higher", "So sánh hơn với tính từ ngắn: adj-er + than.", "Có than → higher.", "Phan Xi Păng cao hơn mọi ngọn núi khác ở Việt Nam.", ["high|haɪ|cao"]),
 t(D, "My mother goes ___ at the supermarket on Saturdays. (shop)", "shopping", "go + V-ing: go shopping (gấp đôi p).", "Sau goes dùng shopping.", "Mẹ tôi đi mua sắm ở siêu thị vào các thứ Bảy.", ["go shopping|ɡəʊ ˈʃɒpɪŋ|đi mua sắm"]),
 t(D, "Mr. Hai and Miss Lan are English ___ at my school. (teach)", "teachers", "V + -er → người; hai người nên thêm -s.", "Chủ ngữ là hai người → teachers.", "Thầy Hải và cô Lan là giáo viên tiếng Anh ở trường tôi.", ["teacher|ˈtiːtʃə(r)|giáo viên"]),
 t(D, "I have English lessons ___ a week: on Mondays and Thursdays. (two)", "twice", "one → once; two → twice (số lần).", "Hai ngày một tuần → twice a week.", "Tôi học tiếng Anh hai lần một tuần: vào thứ Hai và thứ Năm.", ["twice|twaɪs|hai lần"]),
 t(D, "He is a ___ boy. He often breaks things. (care)", "careless", "Danh từ + -less → tính từ mang nghĩa thiếu, không có: care → careless.", "Hay làm vỡ đồ nên là bất cẩn → careless.", "Cậu bé ấy bất cẩn. Cậu ấy hay làm vỡ đồ.", ["careless|ˈkeələs|bất cẩn", "break|breɪk|làm vỡ"]),
 t(D, "This book is so ___ that I can't stop reading it. (interest)", "interesting", "interesting tả sự vật thú vị; interested tả cảm giác của người.", "Chủ ngữ là quyển sách → interesting.", "Quyển sách này hay đến mức tôi không thể ngừng đọc.", ["interesting|ˈɪntrəstɪŋ|thú vị"]),
 t(D, "There are six hundred ___ in my school. (study)", "students", "study (học) → student (học sinh); số nhiều thêm -s.", "six hundred nên cần số nhiều.", "Trường tôi có sáu trăm học sinh.", ["student|ˈstjuːdnt|học sinh"]),
 t(D, "My brother plays football, tennis and badminton. He is very ___. (sport)", "sporty", "Danh từ + -y → tính từ: sport → sporty (giỏi, thích thể thao).", "Sau is very cần tính từ.", "Anh trai tôi chơi bóng đá, quần vợt và cầu lông. Anh ấy rất giỏi thể thao.", ["sporty|ˈspɔːti|yêu, giỏi thể thao"]),
 t(D, "We live on the ___ floor of that building. (three)", "third", "Số thứ tự: three → third.", "Tầng thứ mấy dùng số thứ tự.", "Chúng tôi sống ở tầng ba của tòa nhà kia.", ["third|θɜːd|thứ ba"]),
 t(D, "I can't go out today. I have a bad ___. (head)", "headache", "Một số từ chỉ bộ phận cơ thể + -ache → chứng đau: head → headache.", "Không ra ngoài được vì bị đau đầu → headache.", "Hôm nay tôi không ra ngoài được. Tôi bị đau đầu nặng.", ["headache|ˈhedeɪk|chứng đau đầu"]),
 t(D, "Nam ___ his bike to school every day. (rider)", "rides", "rider (người đi xe) → động từ ride.", "Câu thiếu động từ; Nam số ít, every day → rides.", "Ngày nào Nam cũng đạp xe đến trường.", ["ride a bike|raɪd ə baɪk|đi xe đạp"]),
 t(D, "Lan's English is ___ than mine. (good)", "better", "So sánh hơn bất quy tắc: good → better → the best.", "Có than → better.", "Tiếng Anh của Lan tốt hơn của tôi.", ["better|ˈbetə(r)|tốt hơn"]),
 t(D, "There are three ___ in the car: my father and my two uncles. (man)", "men", "Số nhiều bất quy tắc: man → men.", "three nên cần số nhiều → men.", "Trong ô tô có ba người đàn ông: bố và hai chú của tôi.", ["men|men|đàn ông (số nhiều)"]),
 t(D, "He has ten big houses and a plane. He is a ___. (million)", "millionaire", "million (triệu) → millionaire (triệu phú).", "Sau a cần danh từ chỉ người.", "Ông ấy có mười ngôi nhà lớn và một chiếc máy bay. Ông ấy là triệu phú.", ["millionaire|ˌmɪljəˈneə(r)|triệu phú"]),
], """Nhóm biến đổi cần nhớ:
• Tính từ: nation → national; care → careless; sport → sporty; interest → interesting. • Trạng từ: happy → happily.
• Danh từ: act → activity; neighbor → neighborhood; head → headache; million → millionaire.
• Số nhiều đặc biệt: bookshelves, activities, men. • Số: twenty → twentieth; three → third; two → twice.
• So sánh: high → higher; good → better.
careful (cẩn thận) và careless (bất cẩn) trái nghĩa nhau, phải đọc câu sau để chọn.""")

exam(5, [g1, g2, g3, g4, g5, g6, g7, g8, g9])
