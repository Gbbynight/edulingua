import re
from dsl import ph, t, group, exam, ask, rewrite, fix, order

P = "Phát âm"
g1 = group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "cup**s**|kʌps|s|cái cốc", "lake**s**|leɪks|s|hồ nước", "tree**s**|triːz|z|cái cây", "clock**s**|klɒks|s|đồng hồ", ans=2),
 ph(P, "st**u**dent|ˈstjuːdnt|juː|học sinh", "S**u**nday|ˈsʌndeɪ|ʌ|Chủ nhật", "s**u**pper|ˈsʌpə(r)|ʌ|bữa tối", "m**u**shroom|ˈmʌʃrʊm|ʌ|cây nấm", ans=0),
 ph(P, "ch**ea**p|tʃiːp|iː|rẻ", "l**ea**ther|ˈleðə(r)|e|da thuộc", "wh**ea**t|wiːt|iː|lúa mì", "sp**ea**k|spiːk|iː|nói", ans=1),
 ph(P, "sh**y**|ʃaɪ|aɪ|nhút nhát", "repl**y**|rɪˈplaɪ|aɪ|trả lời", "tr**y**|traɪ|aɪ|cố gắng", "cand**y**|ˈkændi|i|kẹo", ans=3),
 ph(P, "toge**th**er|təˈɡeðə(r)|ð|cùng nhau", "**th**ose|ðəʊz|ð|những … kia", "heal**th**y|ˈhelθi|θ|khỏe mạnh", "clo**th**ing|ˈkləʊðɪŋ|ð|quần áo", ans=2),
 ph(P, "b**oo**ts|buːts|uː|đôi ủng", "h**oo**k|hʊk|ʊ|cái móc", "sp**oo**n|spuːn|uː|cái thìa", "m**oo**n|muːn|uː|mặt trăng", ans=1),
 ph(P, "p**a**rty|ˈpɑːti|ɑː|bữa tiệc", "st**a**mp|stæmp|æ|con tem", "p**a**nda|ˈpændə|æ|gấu trúc", "m**a**tter|ˈmætə(r)|æ|vấn đề", ans=0),
 ph(P, "cl**i**mb|klaɪm|aɪ|leo, trèo", "n**i**ght|naɪt|aɪ|ban đêm", "w**i**fe|waɪf|aɪ|người vợ", "s**i**ck|sɪk|ɪ|ốm", ans=3),
 ph(P, "sh**or**t|ʃɔːt|ɔː|ngắn, thấp", "w**or**k|wɜːk|ɜː|làm việc", "m**or**ning|ˈmɔːnɪŋ|ɔː|buổi sáng", "sp**or**t|spɔːt|ɔː|thể thao", ans=1),
 ph(P, "**g**ift|ɡɪft|ɡ|món quà", "**g**oat|ɡəʊt|ɡ|con dê", "ve**g**etable|ˈvedʒtəbl|dʒ|rau củ", "ti**g**er|ˈtaɪɡə(r)|ɡ|con hổ", ans=2),
], """Điểm cần nhớ:
• Đuôi -s đọc /s/ sau /p/, /t/, /k/, /f/, /θ/ (cups, lakes, clocks); đọc /z/ sau nguyên âm (trees).
• -y cuối từ một âm tiết thường đọc /aɪ/ (shy, try); cuối từ hai âm tiết thường đọc /i/ (candy), trừ một số từ như reply đọc /aɪ/.
• ea thường đọc /iː/, nhưng leather đọc /e/. • oo đứng trước k thường đọc /ʊ/ (hook).
• or thường đọc /ɔː/ (short, sport); đứng sau w thường đọc /ɜː/ (work). • g có thể đọc /ɡ/ (gift, goat) hoặc /dʒ/ (vegetable).""")

A = "Mạo từ"
g2 = group("LANGUAGE", "Bài 2. Mạo từ", "Điền a, an hoặc the vào mỗi chỗ trống.", [
 t(A, "There is ___ blue bag on your desk. Is it yours?", "a", "a + danh từ số ít bắt đầu bằng âm phụ âm.", "blue bắt đầu bằng /b/, cái túi nhắc đến lần đầu → a.", "Trên bàn bạn có một cái túi màu xanh. Nó là của bạn à?"),
 t(A, "My aunt wants to work in ___ office, not in a factory.", "an", "an + danh từ số ít bắt đầu bằng âm nguyên âm.", "office bắt đầu bằng /ɒ/ → an.", "Dì tôi muốn làm việc ở văn phòng, không phải ở nhà máy.", ["office|ˈɒfɪs|văn phòng", "factory|ˈfæktri|nhà máy"]),
 t(A, "Look at ___ moon! It is very bright tonight.", "the", "the + vật chỉ có một: the moon, the sun, the sky.", "Mặt trăng là duy nhất → the.", "Nhìn mặt trăng kìa! Tối nay trăng rất sáng.", ["bright|braɪt|sáng"]),
 t(A, "It takes about ___ hour to drive to the beach.", "an", "an + âm nguyên âm; chữ h trong hour câm.", "hour đọc /ˈaʊə(r)/, bắt đầu bằng âm nguyên âm → an.", "Lái xe đến bãi biển mất khoảng một tiếng.", ["hour|ˈaʊə(r)|giờ, tiếng"]),
 t(A, "My cousin is ___ university student.", "a", "Chọn a/an theo âm, không theo chữ viết.", "university đọc /ˌjuːnɪˈvɜːsəti/, bắt đầu bằng âm phụ âm /j/ → a.", "Chị họ tôi là một sinh viên đại học.", ["university|ˌjuːnɪˈvɜːsəti|trường đại học"]),
 t(A, "Can you play ___ piano?", "the", "play the + nhạc cụ.", "piano là nhạc cụ → the.", "Bạn biết chơi đàn piano không?"),
 t(A, "There is an old tree in the school yard. ___ tree is over one hundred years old.", "The", "the + danh từ đã được nhắc đến.", "Cái cây đã nhắc ở câu trước → The.", "Trong sân trường có một cái cây cổ thụ. Cái cây đã hơn một trăm tuổi."),
 t(A, "She eats ___ orange after lunch every day.", "an", "an + danh từ số ít bắt đầu bằng âm nguyên âm.", "orange bắt đầu bằng /ɒ/ → an.", "Ngày nào ăn trưa xong cô ấy cũng ăn một quả cam."),
 t(A, "The sun rises in ___ east.", "the", "in the + phương hướng: in the east, in the north.", "east là phương hướng → the.", "Mặt trời mọc ở phía đông.", ["rise|raɪz|mọc, lên", "east|iːst|phía đông"]),
 t(A, "We have a swimming lesson three times ___ week.", "a", "số lần + a + week/month/year: … một tuần/tháng/năm.", "three times a week: ba lần một tuần → a.", "Chúng tôi học bơi ba lần một tuần."),
], """Cách chọn mạo từ:
• a + âm phụ âm (a blue bag, a university); an + âm nguyên âm (an office, an hour, an orange). Chọn theo âm đọc, không theo chữ viết.
• the: vật duy nhất (the moon), vật đã nhắc đến (The tree), nhạc cụ (play the piano), phương hướng (in the east).
• a trong three times a week nghĩa là “mỗi”.
Nhiều cụm quen thuộc không dùng mạo từ: go to school, go to work, on foot, by bus, have lunch.""")

g3 = group("WRITING", "Bài 3. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Our library has more than two thousand books.", "There are", [f"{m} {n} books in our library" for m in ("more than", "over") for n in ("two thousand", "2,000", "2000", "2.000")], "X has + N = There are + N + in X.", "Thêm in our library ở cuối.", "Có hơn hai nghìn cuốn sách trong thư viện của chúng tôi.", "There are more than two thousand books in our library."),
 rewrite("Miss Hoa's hair is long. It is black.", "Miss Hoa has", ["long black hair", "long, black hair"], "S's hair is + adj = S has + adj + hair.", "Tính từ độ dài đứng trước tính từ màu sắc: long black hair.", "Cô Hoa có mái tóc đen dài.", "Miss Hoa has long black hair."),
 rewrite("Our teacher often goes to the market on foot.", "Our teacher often walks", ["to the market"], "go … on foot = walk.", "walks đã có nghĩa đi bộ, không cần on foot.", "Cô giáo chúng tôi thường đi bộ đến chợ.", "Our teacher often walks to the market."),
 rewrite("What is your height?", "How tall", ["are you"], "What is one's height? = How tall + be + S?", "your → chủ ngữ you, đi với are.", "Bạn cao bao nhiêu?", "How tall are you?", ["height|haɪt|chiều cao"]),
 rewrite("The train leaves at seven forty-five.", "The train leaves at a quarter", ["to eight", "to 8", "before eight", "of eight"], "a quarter to + giờ kế tiếp: kém 15 phút.", "7 giờ 45 = 8 giờ kém 15 → to eight.", "Tàu chạy lúc tám giờ kém mười lăm.", "The train leaves at a quarter to eight."),
 rewrite("What does your uncle do?", "What is", ["your uncle's job", "the job of your uncle", "your uncle's occupation"], "What do/does + S + do? = What is + sở hữu + job?", "Dùng sở hữu cách your uncle's.", "Chú bạn làm nghề gì?", "What is your uncle's job?"),
 rewrite("Why don't we have a picnic by the lake?", "What about", ["having a picnic by the lake", "a picnic by the lake", "going on a picnic by the lake", "going for a picnic by the lake"], "Why don't we + V? = What about + V-ing?", "have → having (bỏ e).", "Mình đi dã ngoại bên hồ nhé?", "What about having a picnic by the lake?", ["picnic|ˈpɪknɪk|buổi dã ngoại"]),
 rewrite("The cat is under the table.", "The table is", ["above the cat", "over the cat"], "under (dưới) trái nghĩa với above, over (trên).", "Đổi vị trí hai danh từ nên đổi giới từ.", "Cái bàn ở phía trên con mèo.", "The table is above the cat."),
 rewrite("My father's office isn't near our house.", "My father's office is", ["far from our house", "far away from our house", "a long way from our house"], "not near = far from.", "Câu mới không có not nên dùng từ trái nghĩa far from.", "Văn phòng của bố tôi xa nhà chúng tôi.", "My father's office is far from our house."),
 rewrite("I clean my room on Mondays, Wednesdays and Fridays.", "I clean my room three", ["times a week", "times every week", "times each week", "times per week", "days a week", "days every week", "days per week", "days each week", "times weekly"], "three times a week: ba lần một tuần.", "Ba ngày trong tuần = ba lần một tuần.", "Tôi dọn phòng ba lần một tuần.", "I clean my room three times a week."),
], """Các cặp câu tương đương trong bài:
X has ↔ There are … in X; hair is long ↔ has long hair; on foot ↔ walk; height ↔ How tall; seven forty-five ↔ a quarter to eight; What does he do? ↔ What is his job?; Why don't we ↔ What about + V-ing; under ↔ above; not near ↔ far from; ba ngày trong tuần ↔ three times a week.""")

P4 = """(1) Mr. Phuc drive a taxi in Hai Phong. (2) He lives with his family in a apartment near the sea. (3) He has breakfast in half past five every morning. (4) He starts work early because there is many people on the streets. (5) At noon, he usually eat lunch at home with his wife. (6) They has two children, a boy and a girl. (7) The boy, Khoi, is twelve year old. (8) The girl, Ngan, is more young than Khoi. (9) On Sundays, Mr. Phuc don't work. (10) He takes his children to the beach and teaches they to swim."""
g4 = group("READING", "Bài 4. Tìm và sửa lỗi sai", "Đoạn văn sau có 10 lỗi sai, mỗi câu một lỗi. Tìm và viết lại từ hoặc cụm từ đã sửa đúng.", [
 fix("Mr. Phuc drive a taxi in Hai Phong.", "drive", "drives", "Hiện tại đơn: he/she/it + V-s.", "Mr. Phuc số ít → drives.", "Chú Phúc lái taxi ở Hải Phòng.", "Mr. Phuc drives a taxi in Hai Phong."),
 fix("He lives with his family in a apartment near the sea.", "a", "an", "an + âm nguyên âm.", "apartment bắt đầu bằng âm nguyên âm → an.", "Chú sống cùng gia đình trong một căn hộ gần biển.", "He lives with his family in an apartment near the sea."),
 fix("He has breakfast in half past five every morning.", "in", "at", "at + giờ.", "half past five là giờ → at.", "Sáng nào chú cũng ăn sáng lúc năm rưỡi.", "He has breakfast at half past five every morning."),
 fix("He starts work early because there is many people on the streets.", "is", "are", "There are + danh từ số nhiều.", "many people số nhiều → are.", "Chú bắt đầu làm việc sớm vì trên đường có nhiều người.", "He starts work early because there are many people on the streets."),
 fix("At noon, he usually eat lunch at home with his wife.", "eat", "eats", "Hiện tại đơn: he/she/it + V-s.", "usually không làm đổi cách chia: he → eats.", "Buổi trưa, chú thường ăn cơm ở nhà với vợ.", "At noon, he usually eats lunch at home with his wife."),
 fix("They has two children, a boy and a girl.", "has", "have", "they + have.", "They số nhiều → have.", "Cô chú có hai con, một trai và một gái.", "They have two children, a boy and a girl."),
 fix("The boy, Khoi, is twelve year old.", "year", "years", "số từ + years old.", "twelve + danh từ số nhiều → years.", "Bạn trai tên Khôi, mười hai tuổi.", "The boy, Khoi, is twelve years old.", more=[("12 years", "The boy, Khoi, is 12 years old.")]),
 fix("The girl, Ngan, is more young than Khoi.", "more young", "younger", "Tính từ ngắn: adj-er + than.", "young là tính từ ngắn → younger.", "Bạn gái tên Ngân, ít tuổi hơn Khôi.", "The girl, Ngan, is younger than Khoi."),
 fix("On Sundays, Mr. Phuc don't work.", "don't", ["doesn't", "does not"], "S số ít + doesn't + V.", "Mr. Phuc số ít → doesn't.", "Chủ nhật, chú Phúc không làm việc.", "On Sundays, Mr. Phuc doesn't work."),
 fix("He takes his children to the beach and teaches they to swim.", "they", "them", "Sau động từ dùng đại từ tân ngữ.", "teaches + them.", "Chú đưa các con ra bãi biển và dạy các con bơi.", "He takes his children to the beach and teaches them to swim."),
], """Mười lỗi thuộc năm nhóm:
1. Chủ ngữ – động từ: drives, eats, have, are, doesn't work.
2. Mạo từ: an apartment. 3. Giới từ: at + giờ. 4. Số nhiều: twelve years old.
5. So sánh và đại từ: younger than; teaches them.
Trạng từ như usually không làm thay đổi cách chia động từ.""", P4,
"""Chú Phúc lái taxi ở Hải Phòng. Chú sống cùng gia đình trong một căn hộ gần biển. Sáng nào chú cũng ăn sáng lúc năm rưỡi. Chú bắt đầu làm việc sớm vì trên đường có nhiều người. Buổi trưa, chú thường ăn cơm ở nhà với vợ. Cô chú có hai con, một trai và một gái. Bạn trai tên Khôi, mười hai tuổi. Bạn gái tên Ngân, ít tuổi hơn Khôi. Chủ nhật, chú Phúc không làm việc. Chú đưa các con ra bãi biển và dạy các con bơi.""")

D = "Đọc – Điền từ"
P5 = """My cousin Nhung is a dancer. She isn't very tall, (1) ___ she is strong. She can dance very (2) ___ (beautiful). She has singing lessons, too: (3) ___ Tuesdays and Thursdays. In her bedroom, there is a big mirror and (4) ___ lot of photos of famous dancers.
Every morning, Nhung gets (5) ___ early and goes running in the park. After that, she (6) ___ a shower and has breakfast. She practices at the theater from eight (7) ___ half past eleven. (8) ___ the afternoon, she teaches children to dance. The children love (9) ___ because she is kind and patient.
It is seven in the evening now, and Nhung is (10) ___ (watch) a show with her friends."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, re.sub(r"___( \(\w+\))?", acc[0], sent), skill="Reading")
g5 = group("READING", "Bài 5. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống. Chỗ có từ trong ngoặc thì cho dạng đúng của từ đó.", [
 b(1, "She isn't very tall, ___ she is strong.", ["but", "yet", "though", "although"], "but nối hai ý trái ngược.", "Không cao lắm nhưng khỏe → but.", "Chị ấy không cao lắm nhưng khỏe."),
 b(2, "She can dance very ___ (beautiful).", "beautifully", "Trạng từ: beautiful → beautifully.", "Bổ nghĩa cho động từ dance cần trạng từ.", "Chị ấy múa rất đẹp."),
 b(3, "She has singing lessons, too: ___ Tuesdays and Thursdays.", "on", "on + thứ trong tuần.", "Tuesdays, Thursdays là thứ → on.", "Chị ấy cũng học hát vào thứ Ba và thứ Năm."),
 b(4, "In her bedroom, there is a big mirror and ___ lot of photos of famous dancers.", "a", "a lot of: nhiều.", "Trước lot of cần a.", "Trong phòng ngủ của chị có một chiếc gương lớn và nhiều ảnh các vũ công nổi tiếng."),
 b(5, "Every morning, Nhung gets ___ early and goes running in the park.", "up", "get up: thức dậy.", "gets … early buổi sáng → up.", "Sáng nào chị Nhung cũng dậy sớm và chạy bộ trong công viên."),
 b(6, "After that, she ___ a shower and has breakfast.", ["takes", "has"], "take/have a shower: tắm vòi sen.", "she số ít, thói quen → takes (hoặc has).", "Sau đó, chị ấy tắm rồi ăn sáng."),
 b(7, "She practices at the theater from eight ___ half past eleven.", ["to", "till", "until"], "from … to …: từ … đến …", "Có from ở trước → to.", "Chị ấy tập ở nhà hát từ tám giờ đến mười một rưỡi."),
 b(8, "___ the afternoon, she teaches children to dance.", ["In", "During"], "in the + buổi trong ngày.", "the afternoon là buổi → In.", "Buổi chiều, chị ấy dạy trẻ em múa."),
 b(9, "The children love ___ because she is kind and patient.", "her", "Sau động từ dùng đại từ tân ngữ.", "Thay cho Nhung (she) → her.", "Bọn trẻ quý chị ấy vì chị ấy tốt bụng và kiên nhẫn."),
 b(10, "It is seven in the evening now, and Nhung is ___ (watch) a show with her friends.", "watching", "Hiện tại tiếp diễn: is + V-ing.", "Có now, sau is → watching.", "Bây giờ là bảy giờ tối và chị Nhung đang xem biểu diễn với bạn bè."),
], """Các nhóm từ cần điền:
• Giới từ: on Tuesdays, from … to …, in the afternoon. • Cụm từ cố định: a lot of, get up, take a shower.
• Dạng từ: dance beautifully (trạng từ), is watching (tiếp diễn). • Đại từ tân ngữ: love her. • Từ nối: but.""", P5,
"""Chị họ Nhung của tôi là diễn viên múa. Chị ấy không cao lắm nhưng khỏe. Chị ấy múa rất đẹp. Chị ấy cũng học hát vào thứ Ba và thứ Năm. Trong phòng ngủ của chị có một chiếc gương lớn và nhiều ảnh các vũ công nổi tiếng.
Sáng nào chị Nhung cũng dậy sớm và chạy bộ trong công viên. Sau đó, chị ấy tắm rồi ăn sáng. Chị ấy tập ở nhà hát từ tám giờ đến mười một rưỡi. Buổi chiều, chị ấy dạy trẻ em múa. Bọn trẻ quý chị ấy vì chị ấy tốt bụng và kiên nhẫn.
Bây giờ là bảy giờ tối và chị Nhung đang xem biểu diễn với bạn bè.""")

def both(a, c):
    """Hai vế đổi chỗ được cho nhau, có hoặc không có dấu phẩy."""
    return [a, c, c.replace(",", "")]
g6 = group("WRITING", "Bài 6. Sắp xếp câu", "Sắp xếp các từ thành câu hoàn chỉnh. Câu có ghi (câu kể) thì viết câu kể, (câu hỏi) thì viết câu hỏi.", [
 order("by / a / has / my / the / aunt / sea / house", ["My aunt has a house by the sea."], "S + has + tân ngữ + nơi chốn.", "by the sea: bên bờ biển.", "Dì tôi có một ngôi nhà bên bờ biển."),
 order("cook / your / how / does / often / father / dinner", ["How often does your father cook dinner?"], "How often + does + S số ít + V?", "How often đứng đầu; cook nguyên mẫu.", "Bố bạn nấu bữa tối bao lâu một lần?"),
 order("twice / we / month / play / a / chess (câu kể)", both("We play chess twice a month.", "Twice a month, we play chess."), "S + V + tân ngữ + số lần.", "twice a month: hai lần một tháng.", "Chúng tôi chơi cờ hai lần một tháng."),
 order("is / in / the / your / like / autumn / what / weather / in / country", ["What is the weather like in your country in autumn?", "What is the weather like in autumn in your country?", "In autumn, what is the weather like in your country?", "In your country, what is the weather like in autumn?", "In autumn what is the weather like in your country?", "In your country what is the weather like in autumn?", "What is the weather in your country like in autumn?", "What is the weather in autumn like in your country?", "In autumn, what is the weather in your country like?", "In autumn what is the weather in your country like?", "In your country, what is the weather in autumn like?", "In your country what is the weather in autumn like?"], "What is the weather like + in + nơi chốn + in + mùa?", "Cụm in your country và in autumn.", "Mùa thu ở nước bạn thời tiết thế nào?"),
 order("oldest / the / street / is / house / this / the / in (câu kể)", ["This is the oldest house in the street.", "This house is the oldest in the street.", "The house in this street is the oldest."], "the + so sánh nhất + (danh từ) + in + phạm vi.", "in the street: trong phố.", "Đây là ngôi nhà cổ nhất trong phố."),
 order("dark / she / has / eyes / big", ["She has big dark eyes.", "She has big, dark eyes."], "Trật tự: kích cỡ + màu sắc + danh từ.", "big (kích cỡ) đứng trước dark (màu sắc).", "Cô ấy có đôi mắt to đen."),
 order("when / we / raining / inside / it / play / is (câu kể)", both("We play inside when it is raining.", "When it is raining, we play inside."), "when + mệnh đề: khi.", "it is raining; we play inside.", "Khi trời mưa, chúng tôi chơi trong nhà."),
 order("these / are / sister's / your / glasses / reading (câu hỏi)", ["Are these your sister's reading glasses?", "Are these reading glasses your sister's?"], "Are these + sở hữu + danh từ số nhiều?", "reading glasses: kính đọc sách, luôn ở số nhiều → Are these.", "Đây có phải kính đọc sách của chị bạn không?"),
 order("a / and / Mr. Tam / forty / is / he / doctor / is (câu kể)", ["Mr. Tam is a doctor and he is forty.", "Mr. Tam is a doctor, and he is forty.", "Mr. Tam is forty and he is a doctor.", "Mr. Tam is forty, and he is a doctor."], "Hai mệnh đề nối bằng and.", "a doctor; he is forty.", "Chú Tâm là bác sĩ và chú bốn mươi tuổi."),
 order("next / going / new / are / month / flat / to / they / a / buy (câu kể)", both("They are going to buy a new flat next month.", "Next month, they are going to buy a new flat."), "be going to + V: dự định.", "are going to buy; a new flat; next month.", "Tháng sau họ sẽ mua một căn hộ mới."),
], """Các cụm nên ghép trước khi viết câu: by the sea, How often, twice a month, What is the weather like, the oldest house in the street, big dark eyes, are going to buy.
Trạng ngữ thời gian có thể đứng đầu hoặc cuối câu. Tính từ kích cỡ đứng trước tính từ màu sắc.""")

g7 = group("LANGUAGE", "Bài 7. Tìm và sửa lỗi sai", "Mỗi câu có một lỗi sai. Viết lại từ hoặc cụm từ đã sửa đúng.", [
 fix("There are five box under the table.", "box", "boxes", "Danh từ tận cùng -x: thêm -es.", "five + danh từ số nhiều → boxes.", "Dưới gầm bàn có năm cái hộp.", "There are five boxes under the table."),
 fix("Mr. Hung isn't live in the city.", "isn't live", ["doesn't live", "does not live"], "Phủ định hiện tại đơn: S số ít + doesn't + V.", "live là động từ thường, không dùng isn't.", "Chú Hùng không sống ở thành phố.", "Mr. Hung doesn't live in the city.", more=[("doesn't", "Mr. Hung doesn't live in the city."), ("does not", "Mr. Hung does not live in the city."), ("isn't living", "Mr. Hung isn't living in the city."), ("living", "Mr. Hung isn't living in the city.")]),
 fix("My grandfather is ninty years old.", "ninty", ["ninety", "90"], "Chính tả: nine → ninety (giữ e).", "Viết đúng là ninety.", "Ông tôi chín mươi tuổi.", "My grandfather is ninety years old."),
 fix("Her shoes are new. It's white.", "It's", ["They're", "They are"], "Thay cho danh từ số nhiều dùng they.", "Her shoes số nhiều → They're.", "Đôi giày của cô ấy còn mới. Chúng màu trắng.", "Her shoes are new. They're white."),
 fix("We live on the twelve floor of that tall building.", "twelve", ["twelfth", "12th"], "the + số thứ tự + floor: tầng thứ mấy.", "twelve → twelfth.", "Chúng tôi sống ở tầng mười hai của tòa nhà cao kia.", "We live on the twelfth floor of that tall building."),
 fix("This is Lan friend, Mary.", "Lan", "Lan's", "Sở hữu cách: tên người + 's + danh từ.", "Bạn của Lan → Lan's friend.", "Đây là bạn của Lan, Mary.", "This is Lan's friend, Mary."),
 fix("Our new flat are on the top floor.", "are", "is", "Chủ ngữ số ít + is.", "Our new flat số ít → is.", "Căn hộ mới của chúng tôi ở tầng trên cùng.", "Our new flat is on the top floor.", more=[("flats", "Our new flats are on the top floor.")]),
 fix("He practices the guitar every evenings.", "evenings", "evening", "every + danh từ số ít.", "every evening: mỗi buổi tối.", "Tối nào anh ấy cũng tập đàn ghi-ta.", "He practices the guitar every evening."),
 fix("Minh speaks English very good.", "good", "well", "Trạng từ của good là well.", "Bổ nghĩa cho động từ speaks → well.", "Minh nói tiếng Anh rất tốt.", "Minh speaks English very well.", more=[("very good English", "Minh speaks very good English."), ("speaks very good English", "Minh speaks very good English.")]),
 fix("How much does these apples cost?", "does", "do", "How much + do + S số nhiều + cost?", "these apples số nhiều → do.", "Những quả táo này giá bao nhiêu?", "How much do these apples cost?", more=[("this apple", "How much does this apple cost?")]),
], """Các lỗi hay gặp:
• Số nhiều: five boxes; every + danh từ số ít. • Trợ động từ: doesn't live, không phải isn't live; do these apples.
• Chính tả và số thứ tự: ninety, twelfth. • Sở hữu cách: Lan's friend. • good là tính từ, well là trạng từ: speak well.
• her shoes → they, không phải it.""")

def pl(orig, acc, rule, why, vi):
    return t("Chuyển sang số nhiều", f"Chuyển câu sau sang số nhiều:\n{orig}", acc, rule, why, vi, None, acc[0], skill="Writing")
g8 = group("WRITING", "Bài 8. Chuyển câu sang số nhiều", "Viết lại cả câu ở dạng số nhiều.", [
 pl("This is a knife.", ["These are knives.", "These are some knives."], "This → These; is → are; knife → knives.", "Đổi cả từ chỉ định, động từ, danh từ và bỏ a.", "Đây là những con dao."),
 pl("That woman is a nurse.", ["Those women are nurses."], "That → Those; woman → women.", "is → are; a nurse → nurses.", "Những người phụ nữ kia là y tá."),
 pl("Is it a new dictionary?", ["Are they new dictionaries?"], "it → they; phụ âm + y: đổi y thành ies.", "Is → Are; dictionary → dictionaries.", "Chúng có phải là từ điển mới không?"),
 pl("The child has a toy.", ["The children have toys.", "The children have some toys."], "child → children; has → have.", "toy có nguyên âm trước y nên chỉ thêm -s: toys.", "Bọn trẻ có đồ chơi."),
 pl("There is a mouse in the kitchen.", ["There are mice in the kitchen.", "There are some mice in the kitchen.", "There are mice in the kitchens.", "There are some mice in the kitchens."], "There is → There are; mouse → mice.", "mouse là danh từ có số nhiều đặc biệt.", "Trong bếp có chuột."),
 pl("I am a student.", ["We are students."], "I → we; am → are.", "a student → students, bỏ a.", "Chúng tôi là học sinh."),
], """Khi chuyển câu sang số nhiều, đổi lần lượt:
1. Từ chỉ định, đại từ: this → these; that → those; it → they; I → we.
2. Động từ: is, am → are; has → have.
3. Danh từ: knife → knives, woman → women, child → children, mouse → mice, dictionary → dictionaries.
4. Bỏ a/an (có thể thêm some).""")

g9 = group("WRITING", "Bài 9. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("Mr. Long is fine this morning.", "fine", ["How is Mr. Long this morning?", "How is he this morning?", "How does Mr. Long feel this morning?", "How is Mr. Long feeling this morning?", "How does he feel this morning?", "How is he feeling this morning?"], "How + be + S?: hỏi thăm sức khỏe.", "fine là tình trạng sức khỏe → How.", "Sáng nay chú Long thế nào?", "Sáng nay chú Long khỏe."),
 ask("The man in the blue shirt is our headmaster.", "our headmaster", ["Who is the man in the blue shirt?"], "Who: hỏi người.", "Phần gạch chân chỉ người → Who.", "Người đàn ông mặc áo sơ mi xanh là ai?", "Người đàn ông mặc áo sơ mi xanh là thầy hiệu trưởng của chúng tôi."),
 ask("There is a dictionary in my bag.", "a dictionary", ["What is there in your bag?", "What is in your bag?", "What do you have in your bag?", "What have you got in your bag?"], "What is (there) in …?: hỏi có gì.", "a dictionary là đồ vật → What; my → your.", "Trong cặp của bạn có gì?", "Trong cặp của tôi có một cuốn từ điển."),
 ask("My uncle's family lives in the countryside.", "in the countryside", ["Where does your uncle's family live?", "Where do your uncle's family live?", "Where do they live?"], "Where: hỏi nơi chốn.", "Phần gạch chân là nơi ở → Where; lives → does … live; my → your.", "Gia đình chú bạn sống ở đâu?", "Gia đình chú tôi sống ở nông thôn."),
 ask("They are waiting for the school bus.", "the school bus", ["What are they waiting for?"], "What … wait for?: hỏi đang đợi gì.", "the school bus là vật → What; giữ for ở cuối câu.", "Họ đang đợi gì?", "Họ đang đợi xe buýt của trường."),
 ask("The boys play marbles at break time.", "at break time", ["When do the boys play marbles?", "When do they play marbles?", "What time do the boys play marbles?", "What time do they play marbles?"], "When: hỏi thời gian.", "at break time là thời gian → When; mượn do.", "Khi nào các bạn nam chơi bi?", "Các bạn nam chơi bi vào giờ ra chơi."),
 ask("My mother goes to the market with my aunt.", "my aunt", [f"{w} does {s} go to the market with?" for w in ("Who", "Whom") for s in ("your mother", "she")] + [f"With whom does {s} go to the market?" for s in ("your mother", "she")] + ["Who does your mom go to the market with?", "Who does your mum go to the market with?", "Who does your mother go with to the market?", "Who does she go with to the market?"] + [f"Who goes to the market with {s}?" for s in ("your mother", "her", "your mom", "your mum")], "Who … with?: hỏi cùng với ai.", "my aunt chỉ người → Who; giữ with ở cuối câu.", "Mẹ bạn đi chợ với ai?", "Mẹ tôi đi chợ với dì tôi."),
 ask("These shoes cost two hundred thousand dong.", "two hundred thousand dong", ["How much do these shoes cost?", "How much are these shoes?", "How much do they cost?", "How much are they?", "What is the price of these shoes?", "What do these shoes cost?"], "How much: hỏi giá tiền.", "these shoes số nhiều → do … cost hoặc are.", "Đôi giày này giá bao nhiêu?", "Đôi giày này giá hai trăm nghìn đồng."),
 ask("Ba is 1.6 meters tall.", "1.6 meters tall", ["How tall is Ba?", "How tall is he?", "What is Ba's height?", "What is his height?"], "How tall: hỏi chiều cao.", "1.6 meters tall là chiều cao → How tall.", "Ba cao bao nhiêu?", "Ba cao 1,6 mét."),
 ask("He goes fishing three times a month.", "three times a month", ["How often does he go fishing?", "How many times a month does he go fishing?", "How many times per month does he go fishing?", "How many times does he go fishing a month?", "How many times does he go fishing in a month?"], "How often: hỏi tần suất.", "three times a month là số lần → How often; goes → does … go.", "Anh ấy đi câu cá bao lâu một lần?", "Anh ấy đi câu cá ba lần một tháng."),
], """Chọn từ hỏi theo phần gạch chân: sức khỏe → How; người → Who; vật → What; nơi ở → Where; thời gian → When; giá tiền → How much; chiều cao → How tall; tần suất → How often.
Giữ giới từ ở cuối câu hỏi: What are they waiting for? Who does she go to the market with?
Nhớ đổi my → your khi hỏi.""")

exam(12, [g1, g2, g3, g4, g5, g6, g7, g8, g9], 120)
