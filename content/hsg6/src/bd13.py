import re
from dsl import m, t, group, exam, rewrite, cues, two

g1 = group("WRITING", "Bài 1. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("That / your math teacher?", ["Is that your math teacher?", "Is that your maths teacher?"], "Is that + danh từ số ít?", "Thêm Is lên đầu câu hỏi.", "Kia có phải giáo viên Toán của bạn không?"),
 cues("There / be / many / picture / your classroom?", ["Are there many pictures in your classroom?"], "Are there many + danh từ số nhiều + in …?", "picture → pictures; Are lên đầu; thêm in.", "Trong lớp học của bạn có nhiều tranh không?"),
 cues("My sister / be / ten / and / my brother / be / fifteen.", [f"My sister is ten{a}{c} and my brother is fifteen{a}." for a in ("", " years old") for c in ("", ",")] + ["My sister is ten and my brother is fifteen years old.", "My sister is ten, and my brother is fifteen years old.", "My sister is ten years old and my brother is fifteen.", "My sister is ten years old, and my brother is fifteen."], "S + be + số tuổi (years old).", "Hai chủ ngữ số ít → is.", "Em gái tôi mười tuổi và anh trai tôi mười lăm tuổi."),
 cues("This / not be / Nam / bike.", ["This is not Nam's bike.", "This isn't Nam's bike."], "This isn't + sở hữu cách + danh từ.", "Xe của Nam → Nam's bike.", "Đây không phải xe đạp của Nam."),
 cues("Phong / live / his brother / a flat / the city center.", ["Phong lives with his brother in a flat in the city center.", "Phong lives with his brother in a flat in the city centre.", "Phong is living with his brother in a flat in the city center.", "Phong is living with his brother in a flat in the city centre."], "live with + người; in + nơi chốn.", "live → lives; thêm with và hai giới từ in.", "Phong sống với anh trai trong một căn hộ ở trung tâm thành phố."),
 cues("Mrs. Lien / and / her children / travel / Singapore / plane / now.", ["Mrs. Lien and her children are traveling to Singapore by plane now.", "Mrs. Lien and her children are travelling to Singapore by plane now."], "Hiện tại tiếp diễn: dấu hiệu now; travel to; by + phương tiện.", "Chủ ngữ số nhiều → are traveling; thêm to, by.", "Bây giờ cô Liên và các con đang đi Singapore bằng máy bay."),
 cues("My cousin / have / motorbike, / and / he / ride / it / work / every day.", ["My cousin has a motorbike, and he rides it to work every day.", "My cousin has a motorbike and he rides it to work every day."], "Hiện tại đơn: S số ít + V-s.", "have → has a; ride → rides; thêm to trước work.", "Anh họ tôi có một chiếc xe máy và ngày nào anh ấy cũng đi xe đó đi làm."),
 cues("The cats / sleep / the roof / the moment.", ["The cats are sleeping on the roof at the moment."], "Hiện tại tiếp diễn: at the moment.", "The cats số nhiều → are sleeping; thêm on, at.", "Lúc này mấy con mèo đang ngủ trên mái nhà."),
 cues("your brother / do / homework / before / dinner?", ["Does your brother do his homework before dinner?", "Does your brother do homework before dinner?"], "Does + S số ít + V + …?", "Thêm Does lên đầu và his trước homework.", "Em trai bạn có làm bài tập trước bữa tối không?"),
 cues("What / your father / cook / the kitchen / now?", ["What is your father cooking in the kitchen now?"], "What + is + S số ít + V-ing?", "now → is … cooking; thêm in.", "Bây giờ bố bạn đang nấu gì trong bếp?"),
], """Kiểm tra bốn việc khi viết câu từ gợi ý:
1. To be hoặc trợ động từ: Is that …? Are there …? Does your brother …?
2. Thì của động từ: now, at the moment → tiếp diễn; every day → hiện tại đơn.
3. Giới từ: live with, travel to, by plane, on the roof, at the moment.
4. Mạo từ, sở hữu: a motorbike, Nam's bike, his homework.""")

g2 = group("WRITING", "Bài 2. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("How old is your grandmother?", "What is", ["your grandmother's age", "the age of your grandmother", "your grandma's age"], "How old is X? = What is X's age?", "Dùng sở hữu cách + age (tuổi).", "Bà bạn bao nhiêu tuổi?", "What is your grandmother's age?", ["age|eɪdʒ|tuổi"]),
 rewrite("How many pages are there in this book?", "How many pages does", ["this book have"], "How many + N + are there in X? = How many + N + does X have?", "Đã có does nên dùng have nguyên mẫu.", "Cuốn sách này có bao nhiêu trang?", "How many pages does this book have?", ["page|peɪdʒ|trang"]),
 rewrite("What do these people do?", "What are", ["these people's jobs", "the jobs of these people", "these people's occupations"], "What do + S + do? = What are + sở hữu + jobs?", "Số nhiều: people → people's jobs.", "Những người này làm nghề gì?", "What are these people's jobs?"),
 rewrite("Mr. and Mrs. Tan have a daughter, Vy.", "Mr. and Mrs. Tan are", ["Vy's parents", "the parents of Vy", "Vy's father and mother", "Vy's mother and father"], "A and B have a daughter, C = A and B are C's parents.", "Hai người là bố mẹ của Vy → Vy's parents.", "Ông bà Tân là bố mẹ của Vy.", "Mr. and Mrs. Tan are Vy's parents.", ["parents|ˈpeərənts|bố mẹ"]),
 rewrite("My village has two schools.", "There are", ["two schools in my village", "2 schools in my village"], "X has + N = There are + N + in X.", "Thêm in my village ở cuối.", "Có hai ngôi trường ở làng tôi.", "There are two schools in my village."),
 rewrite("Nga's kite is colorful.", "Nga has", ["a colorful kite", "a colourful kite"], "S's + N + is + adj = S + has + a + adj + N.", "colorful đứng trước kite, thêm a.", "Nga có một chiếc diều nhiều màu sắc.", "Nga has a colorful kite.", ["colorful|ˈkʌləfl|nhiều màu sắc"]),
 rewrite("The bus stop is opposite the hospital.", "The hospital is", ["opposite the bus stop", "across from the bus stop", "across the street from the bus stop"], "A opposite B = B opposite A.", "opposite dùng được cho cả hai chiều.", "Bệnh viện đối diện bến xe buýt.", "The hospital is opposite the bus stop.", ["opposite|ˈɒpəzɪt|đối diện"]),
 rewrite("The film starts at ten thirty.", "The film starts at half", ["past ten", "past 10"], "giờ rưỡi = half past + giờ.", "ten thirty = half past ten.", "Bộ phim bắt đầu lúc mười rưỡi.", "The film starts at half past ten."),
], """Các cặp câu tương đương:
How old is X? ↔ What is X's age?; How many … are there in X? ↔ How many … does X have?; What do they do? ↔ What are their jobs?; have a daughter, Vy ↔ are Vy's parents; X has ↔ There are … in X; opposite dùng cho cả hai chiều; ten thirty ↔ half past ten.""")

D = "Đọc – Điền từ"
P3 = """I have a little brother. (1) ___ name is Tit, and he is eight years old. He (2) ___ (go) to school five days a week. On school days, he has lunch at school, (3) ___ at the weekend he eats at home.
For breakfast, Tit usually has noodles and (4) ___ egg. He loves ice cream, but he doesn't eat (5) ___ every day. After school, he plays football (6) ___ his friends in the yard. In the evening, he (7) ___ (do) his homework, and then he watches cartoons (8) ___ TV. He (9) ___ like vegetables, so he never eats them. He goes (10) ___ bed at nine o'clock."""
def b(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t(D, f"Điền một từ vào chỗ trống ({n}):\n{sent}", acc, rule, why, vi, None, re.sub(r"___( \(\w+\))?", acc[0], sent), skill="Reading")
g3 = group("READING", "Bài 3. Điền một từ vào đoạn văn", "Đọc đoạn văn và điền MỘT từ thích hợp vào mỗi chỗ trống. Chỗ có từ trong ngoặc thì cho dạng đúng của từ đó.", [
 b(1, "I have a little brother. ___ name is Tit, and he is eight years old.", "His", "Tính từ sở hữu: he → his.", "Tên của em trai (he) → His.", "Tôi có một em trai. Em tên là Tít, tám tuổi."),
 b(2, "He ___ (go) to school five days a week.", "goes", "Hiện tại đơn: go → goes.", "He số ít, five days a week → goes.", "Em đi học năm ngày một tuần."),
 b(3, "On school days, he has lunch at school, ___ at the weekend he eats at home.", ["but", "and", "while"], "but nối hai ý khác nhau.", "Ngày đi học khác với cuối tuần → but (and, while cũng đúng).", "Ngày đi học, em ăn trưa ở trường, nhưng cuối tuần em ăn ở nhà."),
 b(4, "Tit usually has noodles and ___ egg.", ["an", "one"], "an + âm nguyên âm.", "egg bắt đầu bằng âm nguyên âm, số ít → an.", "Tít thường ăn mì và một quả trứng."),
 b(5, "He loves ice cream, but he doesn't eat ___ every day.", "it", "it thay cho danh từ không đếm được đã nhắc đến.", "Thay cho ice cream → it.", "Em rất thích kem nhưng không ăn kem hằng ngày."),
 b(6, "After school, he plays football ___ his friends in the yard.", "with", "play with + người: chơi cùng ai.", "his friends là người chơi cùng → with.", "Sau giờ học, em chơi bóng đá với các bạn ngoài sân."),
 b(7, "In the evening, he ___ (do) his homework.", "does", "do one's homework: làm bài tập.", "he số ít → does.", "Buổi tối, em làm bài tập."),
 b(8, "He watches cartoons ___ TV.", "on", "on TV: trên ti vi.", "Cụm cố định on TV.", "Em xem phim hoạt hình trên ti vi."),
 b(9, "He ___ like vegetables, so he never eats them.", ["doesn't", "does not"], "Phủ định hiện tại đơn: S số ít + doesn't + V.", "Em không bao giờ ăn rau vì em không thích rau → doesn't.", "Em không thích rau nên không bao giờ ăn rau."),
 b(10, "He goes ___ bed at nine o'clock.", "to", "go to bed: đi ngủ.", "Cụm cố định go to bed.", "Em đi ngủ lúc chín giờ."),
], """Các cụm cần nhớ: an egg, play with friends, do homework, on TV, go to bed.
Đại từ: his (của em ấy) đứng trước danh từ; it thay cho ice cream.
Chỗ (9): đọc cả vế sau (em không bao giờ ăn rau) mới biết em không thích rau → doesn't.""", P3,
"""Tôi có một em trai. Em tên là Tít, tám tuổi. Em đi học năm ngày một tuần. Ngày đi học, em ăn trưa ở trường, nhưng cuối tuần em ăn ở nhà.
Bữa sáng, Tít thường ăn mì và một quả trứng. Em rất thích kem nhưng không ăn kem hằng ngày. Sau giờ học, em chơi bóng đá với các bạn ngoài sân. Buổi tối, em làm bài tập, rồi xem phim hoạt hình trên ti vi. Em không thích rau nên không bao giờ ăn rau. Em đi ngủ lúc chín giờ.""")

C = "Chia động từ"
TW = " – Viết hai từ, cách nhau một dấu cách."
g4 = group("LANGUAGE", "Bài 4. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "My sister and I ___ the floor at the moment. (sweep)", "are sweeping", "Hiện tại tiếp diễn: at the moment.", "My sister and I = we → are sweeping.", "Lúc này chị tôi và tôi đang quét nhà.", ["sweep|swiːp|quét"]),
 t(C, "___ your parents ___ tea or coffee in the morning? (drink)" + TW, two("Do", "drink"), "Câu hỏi hiện tại đơn: Do + S số nhiều + V?", "your parents số nhiều → Do … drink.", "Buổi sáng bố mẹ bạn uống trà hay cà phê?", None, "Do your parents drink tea or coffee in the morning?"),
 t(C, "The moon ___ around the Earth. (go)", "goes", "Hiện tại đơn diễn tả sự thật.", "The moon số ít → goes.", "Mặt trăng quay quanh Trái Đất.", ["the Earth|ði ˈɜːθ|Trái Đất"]),
 t(C, "Hoa can't come to the party because she ___ a cold. (have)", ["has", "has got", "'s got"], "have a cold: bị cảm lạnh; she + has.", "she số ít → has.", "Hoa không đến dự tiệc được vì bạn ấy bị cảm lạnh.", ["have a cold|hæv ə ˈkəʊld|bị cảm lạnh"]),
 t(C, "I ___ a new pair of shoes this Saturday. (buy)", ["am going to buy", "'m going to buy", "will buy", "'ll buy", "am buying", "'m buying"], "be going to + V: dự định.", "this Saturday, chủ ngữ I → am going to buy.", "Thứ Bảy này tôi sẽ mua một đôi giày mới.", ["a pair of shoes|ə ˌpeər əv ˈʃuːz|một đôi giày"]),
 t(C, "Don't ___ late for school! (be)", "be", "Câu mệnh lệnh phủ định: Don't + V nguyên mẫu.", "Sau Don't dùng be.", "Đừng đi học muộn!"),
 t(C, "Where ___ Mr. Hai ___ now? – To the bank. (go)" + TW, two("is", "going"), "Câu hỏi hiện tại tiếp diễn: Where + is + S + V-ing?", "now, Mr. Hai số ít → is … going.", "Bây giờ chú Hải đang đi đâu? – Đến ngân hàng.", None, "Where is Mr. Hai going now? To the bank."),
 t(C, "Lan is good at ___ stories. (tell)", "telling", "good at + V-ing.", "Sau giới từ at dùng V-ing → telling.", "Lan kể chuyện rất giỏi.", ["tell a story|ˌtel ə ˈstɔːri|kể chuyện"]),
], """• My sister and I = we → are. • Sự thật luôn đúng dùng hiện tại đơn: The moon goes around the Earth.
• this Saturday (kế hoạch) → be going to. • Don't + V nguyên mẫu: Don't be late.
• Sau giới từ (good at, interested in …) dùng V-ing.""")

G = "Chọn đáp án đúng"
g5 = group("LANGUAGE", "Bài 5. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "“Is this your brother's ruler?” – “No, it's ___.”", ["my", "mine", "me", "I"], 1, "Đại từ sở hữu mine = my + danh từ.", "Sau is không có danh từ → mine (= my ruler).", ["my cần danh từ theo sau.", "me chỉ người, không chỉ sở hữu.", "I là đại từ chủ ngữ."], "“Đây có phải thước kẻ của em trai bạn không?” – “Không, nó là của tôi.”"),
 m(G, "My mother is a good cook. She always ___ delicious meals.", ["makes", "wears", "plays", "goes"], 0, "make meals: nấu bữa ăn.", "a good cook → makes delicious meals.", ["wear (mặc, đội, đi) đi với quần áo, giày dép.", "play đi với trò chơi, nhạc cụ.", "go không có tân ngữ meals."], "Mẹ tôi nấu ăn giỏi. Mẹ luôn nấu những bữa ăn ngon.", ["meal|miːl|bữa ăn"]),
 m(G, "We don't have school ___ Sunday.", ["in", "at", "to", "on"], 3, "on + thứ trong tuần.", "Sunday là thứ → on.", ["in đi với tháng, năm, mùa, buổi.", "at đi với giờ.", "to chỉ hướng đi."], "Chúng tôi không đi học vào Chủ nhật."),
 m(G, "“___ is it from here to the post office?” – “About 500 meters.”", ["How long", "How much", "How far", "How often"], 2, "How far: hỏi khoảng cách.", "Trả lời 500 meters là khoảng cách → How far.", ["How long hỏi độ dài của vật hoặc khoảng thời gian.", "How much hỏi giá tiền, số lượng.", "How often hỏi tần suất."], "“Từ đây đến bưu điện bao xa?” – “Khoảng 500 mét.”"),
 m(G, "Would you like ___ rice, Grandpa?", ["some", "many", "a", "an"], 0, "some dùng trong lời mời.", "rice không đếm được, câu mời → some.", ["many đi với danh từ đếm được số nhiều.", "a không đi với danh từ không đếm được.", "an không đi với danh từ không đếm được."], "Ông dùng cơm không ạ?"),
 m(G, "It's eleven o'clock at night and I'm very tired. I want to go to ___.", ["work", "bed", "school", "class"], 1, "go to bed: đi ngủ.", "Khuya và mệt → muốn đi ngủ.", ["Không đi làm khi đã khuya và mệt.", "Mười một giờ đêm không đi học.", "Mười một giờ đêm không vào lớp."], "Mười một giờ đêm rồi và tôi rất mệt. Tôi muốn đi ngủ."),
 m(G, "My cousin is ___ at drawing than I am.", ["good", "best", "better", "gooder"], 2, "So sánh hơn đặc biệt: good → better.", "Có than → better.", ["good là dạng thường.", "best là so sánh nhất.", "Không có từ gooder."], "Em họ tôi vẽ giỏi hơn tôi."),
 m(G, "How about ___ our grandparents this weekend?", ["visit", "to visit", "visits", "visiting"], 3, "How about + V-ing?: gợi ý.", "Sau How about dùng V-ing → visiting.", ["Sau about không dùng động từ nguyên mẫu trong cấu trúc này.", "Không dùng How about to V.", "visits là động từ đã chia."], "Cuối tuần này mình đi thăm ông bà nhé?"),
 m(G, "“___ there a park near your flat?” – “Yes, there is.”", ["Is", "Are", "Do", "Does"], 0, "Is there + danh từ số ít?", "a park số ít, trả lời there is → Is.", ["Are đi với danh từ số nhiều.", "Do không đi với there.", "Does không đi với there."], "“Gần căn hộ của bạn có công viên không?” – “Có.”"),
 m(G, "“___ does the film start?” – “At eight o'clock.”", ["How long", "What time", "How often", "What day"], 1, "What time: hỏi giờ.", "Trả lời At eight o'clock → What time.", ["How long hỏi khoảng thời gian.", "How often hỏi tần suất.", "What day hỏi ngày, thứ."], "“Mấy giờ phim bắt đầu?” – “Lúc tám giờ.”"),
 m(G, "“Can I use your pencil?” – “___”", ["You're welcome.", "No, it isn't.", "Sure. Here you are.", "Yes, I do."], 2, "Đáp lại lời xin phép: Sure.", "Sure. Here you are. = Được chứ. Của bạn đây.", ["You're welcome đáp lại lời cảm ơn.", "No, it isn't trả lời câu hỏi Is it…?", "Yes, I do trả lời câu hỏi Do you…?"], "“Tôi dùng bút chì của bạn được không?” – “Được chứ. Của bạn đây.”"),
 m(G, "There are a lot of clouds in the sky, but it ___ now.", ["doesn't rain", "not raining", "don't rain", "isn't raining"], 3, "Phủ định hiện tại tiếp diễn: isn't + V-ing.", "Có now → isn't raining.", ["now không dùng hiện tại đơn cho việc đang diễn ra.", "Thiếu to be.", "don't không đi với it, và now cần thì tiếp diễn."], "Trên trời có nhiều mây nhưng bây giờ trời không mưa.", ["cloud|klaʊd|đám mây"]),
], """Các điểm chính:
• mine = my + danh từ. • make meals; go to bed. • on Sunday. • some trong lời mời.
• Từ hỏi: How far (khoảng cách), What time (giờ). • good → better. • How about + V-ing.
• now → hiện tại tiếp diễn: isn't raining. • Xin phép: Can I …? – Sure. Here you are.""")

exam(13, [g1, g2, g3, g4, g5], 60)
