from dsl import ph, m, t, group, exam, ask, rewrite, cues, two

g1 = group("WRITING", "Bài 1. Viết lại câu", "Viết tiếp câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", [
 rewrite("Hung's kitchen is small and clean.", "Hung has", ["a small and clean kitchen", "a small, clean kitchen", "a small clean kitchen", "a clean and small kitchen", "a clean, small kitchen"], "S's + N + is + adj = S + has + a + adj + N.", "Hai tính từ đứng trước kitchen, thêm a.", "Hùng có một căn bếp nhỏ và sạch.", "Hung has a small and clean kitchen."),
 rewrite("Vy has a brother, Long.", "Long is", ["Vy's brother", "the brother of Vy"], "A has a brother, B = B is A's brother.", "Dùng sở hữu cách: Vy's brother.", "Long là anh trai của Vy.", "Long is Vy's brother."),
 rewrite("No lake in this area is deeper than this lake.", "This lake is", ["the deepest in this area", "the deepest lake in this area", "the deepest one in this area", "the deepest of all the lakes in this area", "deeper than any other lake in this area", "deeper than all the other lakes in this area", "deeper than the other lakes in this area", "deeper than every other lake in this area", "deeper than all other lakes in this area", "deeper than other lakes in this area"], "No … deeper than X = X is the deepest.", "Đổi sang so sánh nhất: the deepest.", "Hồ này sâu nhất trong khu vực.", "This lake is the deepest in this area.", ["deep|diːp|sâu"]),
 rewrite("How many eggs does your mother want?", "How many eggs would", ["your mother like", "your mom like", "your mum like"], "want = would like.", "Đã có would nên viết your mother like.", "Mẹ bạn muốn mấy quả trứng?", "How many eggs would your mother like?"),
 rewrite("My brother is good at swimming.", "My brother can", ["swim well", "swim very well"], "be good at + V-ing = can + V + well.", "swimming → swim; good → well.", "Anh trai tôi bơi giỏi.", "My brother can swim well."),
 rewrite("This exercise is not easy.", "This exercise is", ["difficult", "hard"], "not easy = difficult.", "Câu mới không có not nên dùng từ trái nghĩa.", "Bài tập này khó.", "This exercise is difficult.", ["difficult|ˈdɪfɪkəlt|khó"]),
], """Các cặp câu tương đương trong bài:
Hung's kitchen is … ↔ Hung has a … kitchen; Vy has a brother, Long ↔ Long is Vy's brother; No lake is deeper ↔ the deepest; want ↔ would like; good at swimming ↔ can swim well; not easy ↔ difficult.""")

g2 = group("WRITING", "Bài 2. Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối.", [
 ask("My father reads the news twice a day.", "twice a day", [f"How often does {s} read the news?" for s in ("your father", "he", "your dad")] + [f"How many times {a} does {s} read the news?" for a in ("a day", "per day") for s in ("your father", "he", "your dad")] + [f"How many times does {s} read the news {a}?" for s in ("your father", "he", "your dad") for a in ("a day", "per day")], "How often: hỏi tần suất.", "twice a day là số lần → How often; my → your.", "Bố bạn đọc tin tức bao lâu một lần?", "Bố tôi đọc tin tức hai lần một ngày."),
 ask("We are going to Phu Quoc by plane.", "by plane", ["How are you going to Phu Quoc?", "How are you going to go to Phu Quoc?", "How are you going to get to Phu Quoc?", "How are you going to travel to Phu Quoc?", "How are you traveling to Phu Quoc?", "How are you travelling to Phu Quoc?", "How are you getting to Phu Quoc?", "How are we going to Phu Quoc?"], "How: hỏi phương tiện.", "by plane là phương tiện → How; we → you.", "Các bạn đi Phú Quốc bằng gì?", "Chúng tôi đi Phú Quốc bằng máy bay."),
 ask("There is some chicken soup for dinner.", "some chicken soup", ["What is there for dinner?", "What is for dinner?", "What do we have for dinner?", "What do you have for dinner?", "What food is there for dinner?", "What are we having for dinner?", "What are you having for dinner?", "What have we got for dinner?", "What have you got for dinner?"], "What is there …?: hỏi có gì.", "Phần gạch chân là món ăn → What.", "Bữa tối có món gì?", "Bữa tối có súp gà."),
 ask("Emma and Jack are Australian.", "Australian", ["What nationality are Emma and Jack?", "What nationality are they?", "What is Emma and Jack's nationality?", "What are Emma and Jack's nationalities?", "What is their nationality?", "What are their nationalities?", "Where are Emma and Jack from?", "Where are they from?", "What country are Emma and Jack from?", "Which country are Emma and Jack from?", "What country are they from?", "Which country are they from?", "Where do Emma and Jack come from?", "Where do they come from?"], "What nationality: hỏi quốc tịch.", "Australian là quốc tịch → What nationality.", "Emma và Jack là người nước nào?", "Emma và Jack là người Úc."),
 ask("Her brother is an architect.", "an architect", ["What does her brother do?", "What does he do?", "What is her brother's job?", "What is his job?", "What is her brother?", "What does her brother do for a living?", "What does he do for a living?", "What job does her brother do?", "What job does he do?", "What is her brother's occupation?"], "What does + S + do?: hỏi nghề nghiệp.", "an architect là nghề nghiệp → What … do; her giữ nguyên.", "Anh trai cô ấy làm nghề gì?", "Anh trai cô ấy là kiến trúc sư."),
], """Từ hỏi theo phần gạch chân: tần suất → How often; phương tiện → How; món ăn, đồ vật → What is there; quốc tịch → What nationality; nghề nghiệp → What … do.
Đổi ngôi khi hỏi: my → your, we → you; her giữ nguyên vì nói về người thứ ba.""")

g3 = group("WRITING", "Bài 3. Viết câu theo gợi ý", "Dùng các từ gợi ý viết thành câu hoàn chỉnh. Giữ nguyên thứ tự gợi ý, chia động từ và thêm từ cần thiết.", [
 cues("Minh / and / his father / go / the station / meet / his aunt / now.", ["Minh and his father are going to the station to meet his aunt now."], "Hiện tại tiếp diễn; to + V chỉ mục đích.", "now → are going; thêm to trước the station và trước meet.", "Bây giờ Minh và bố đang ra ga để đón dì."),
 cues("I / like / autumn / because / the weather / be / cool.", ["I like autumn because the weather is cool.", "I like autumn because the weather's cool."], "Hiện tại đơn; the weather + is.", "be → is.", "Tôi thích mùa thu vì thời tiết mát mẻ."),
 cues("Lan / usually / listen / music, / but / sometimes / she / watch / cartoons.", ["Lan usually listens to music, but sometimes she watches cartoons.", "Lan usually listens to music but sometimes she watches cartoons.", "Lan usually listens to music, but sometimes, she watches cartoons."], "Hiện tại đơn: S số ít + V-s/es; listen to.", "listen → listens to; watch → watches.", "Lan thường nghe nhạc, nhưng đôi khi bạn ấy xem phim hoạt hình."),
 cues("Mrs. Ha / going / make / some cakes / the children / tonight?", ["Is Mrs. Ha going to make some cakes for the children tonight?", "Is Mrs. Ha going to make some cakes with the children tonight?"], "Is + S + going to + V?: hỏi dự định.", "Đưa Is lên đầu; make … for + người.", "Tối nay cô Hà có định làm bánh cho bọn trẻ không?"),
 cues("We / should / plant / more trees / because / trees / make / the air / clean.", ["We should plant more trees because trees make the air clean.", "We should plant more trees because trees make the air cleaner."], "should + V nguyên mẫu; make + tân ngữ + tính từ.", "Sau should dùng plant; trees số nhiều → make.", "Chúng ta nên trồng thêm cây vì cây làm không khí trong lành."),
], """Kiểm tra: now → are going; usually, sometimes → hiện tại đơn (listens, watches); câu hỏi dự định → Is … going to …?
Giới từ dễ quên: go to the station, listen to music, make cakes for the children. to + V chỉ mục đích: to meet.""")

R = "Đọc hiểu"
P4 = """Tom: How do you go to school, Linh?
Linh: By bike. It's only two kilometers from my house.
Tom: I go by bus. The bus is faster than your bike!
Linh: That's true, but the bus is often late. And cycling is cheaper. I don't need to buy tickets.
Tom: But what do you do when it rains?
Linh: I wear a raincoat. It isn't very comfortable, but it's OK.
Tom: I think the bus is safer. The streets are very busy in the morning.
Linh: You're right. I always wear a helmet and ride slowly. And cycling is good for my health!
Tom: Hmm, I don't get much exercise. Maybe I'll cycle with you next week.
Linh: Great! Let's meet in front of the bookshop at half past six on Monday."""
def q(ques, opts, ans, rule, why, wrong, vi, full=None):
    return m(R, ques, opts, ans, rule, why, wrong, vi, None, f"{ques.replace('___', opts[ans])} {full}" if full else ques.replace("___", opts[ans]), skill="Reading")
g4 = group("READING", "Bài 4. Đọc hiểu", "Đọc hội thoại giữa Tom và Linh rồi chọn phương án đúng.", [
 q("Why is cycling cheaper than taking the bus?", ["Linh lives near the school.", "Linh doesn't need to buy tickets.", "Linh's bike is new.", "The bus is often late."], 1, "Why: hỏi lý do.", "Linh nói “cycling is cheaper. I don't need to buy tickets”.", ["Đúng trong bài nhưng không phải lý do đi xe đạp rẻ hơn.", "Bài không nói xe đạp mới.", "Đúng trong bài nhưng không liên quan đến giá tiền."], "Vì sao đi xe đạp rẻ hơn đi xe buýt? – Vì Linh không phải mua vé.", "Linh doesn't need to buy tickets."),
 q("Tom says that the bus is ___ Linh's bike.", ["slower than", "as slow as", "cheaper than", "faster than"], 3, "Tìm câu so sánh của Tom.", "Tom nói “The bus is faster than your bike”.", ["Trái với lời của Tom.", "Tom nói xe buýt nhanh hơn, không phải chậm như nhau.", "Linh nói đi xe đạp rẻ hơn."], "Tom nói xe buýt nhanh hơn xe đạp của Linh."),
 q("What does Linh wear when it rains?", ["A raincoat", "A sweater", "A school uniform", "A pair of boots"], 0, "Tìm đoạn nói về trời mưa.", "Linh trả lời “I wear a raincoat”.", ["Bài không nhắc đến áo len.", "Bài không nhắc đến đồng phục.", "Bài không nhắc đến ủng."], "Khi trời mưa Linh mặc gì? – Áo mưa.", "She wears a raincoat."),
 q("Where are Tom and Linh going to meet on Monday?", ["At Linh's house", "At the bus stop", "In front of the bookshop", "In front of the school"], 2, "Where: hỏi nơi chốn.", "Câu cuối: “Let's meet in front of the bookshop”.", ["Bài không hẹn ở nhà Linh.", "Bài không hẹn ở trạm xe buýt.", "Hai bạn gặp ở hiệu sách rồi mới đến trường."], "Thứ Hai Tom và Linh gặp nhau ở đâu? – Trước hiệu sách.", "They are going to meet in front of the bookshop."),
 q("Which sentence is NOT true?", ["The bus is often late.", "Tom gets a lot of exercise.", "The streets are busy in the morning.", "Linh lives two kilometers from the school."], 1, "Câu hỏi NOT true: tìm câu sai so với bài.", "Tom nói “I don't get much exercise” nên câu này sai.", ["Câu này đúng: Linh nói “the bus is often late”.", "Câu này đúng: Tom nói “The streets are very busy in the morning”.", "Câu này đúng: Linh nói “two kilometers from my house”."], "Câu nào KHÔNG đúng? – Tom tập thể dục nhiều.", "Tom gets a lot of exercise."),
], """Hội thoại so sánh hai cách đi học: bus (faster, safer nhưng often late) và bike (cheaper, good for health nhưng không an toàn bằng, bất tiện khi mưa).
Khi làm bài, xem ai nói câu nào: câu 2 hỏi ý của Tom. Có phương án đúng trong bài nhưng không trả lời câu hỏi (câu 1).""", P4,
"""Tom: Bạn đến trường bằng gì, Linh?
Linh: Bằng xe đạp. Trường chỉ cách nhà mình hai ki-lô-mét.
Tom: Mình đi xe buýt. Xe buýt nhanh hơn xe đạp của bạn!
Linh: Đúng vậy, nhưng xe buýt hay đến muộn. Và đi xe đạp rẻ hơn. Mình không phải mua vé.
Tom: Nhưng trời mưa thì bạn làm thế nào?
Linh: Mình mặc áo mưa. Không thoải mái lắm nhưng cũng ổn.
Tom: Mình nghĩ xe buýt an toàn hơn. Buổi sáng đường rất đông.
Linh: Bạn nói đúng. Mình luôn đội mũ bảo hiểm và đi chậm. Và đi xe đạp tốt cho sức khỏe!
Tom: Hừm, mình ít tập thể dục. Có lẽ tuần sau mình sẽ đạp xe cùng bạn.
Linh: Tuyệt! Sáu giờ rưỡi thứ Hai mình gặp nhau trước hiệu sách nhé.""")

P = "Phát âm"
g5 = group("LANGUAGE", "Bài 5. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", [
 ph(P, "f**a**n|fæn|æ|cái quạt", "j**a**m|dʒæm|æ|mứt", "h**a**lf|hɑːf|ɑː|một nửa", "**a**nimal|ˈænɪml|æ|động vật", ans=2),
 ph(P, "w**oo**l|wʊl|ʊ|len", "n**oo**n|nuːn|uː|buổi trưa", "p**oo**l|puːl|uː|bể bơi", "z**oo**|zuː|uː|sở thú", ans=0),
 ph(P, "p**ie**|paɪ|aɪ|bánh nướng", "t**ie**|taɪ|aɪ|cà vạt", "l**ie**|laɪ|aɪ|nói dối, nằm", "f**ie**ld|fiːld|iː|cánh đồng", ans=3),
 ph(P, "sou**th**|saʊθ|θ|phía nam", "wi**th**out|wɪˈðaʊt|ð|không có", "heal**th**|helθ|θ|sức khỏe", "ear**th**|ɜːθ|θ|trái đất", ans=1),
 ph(P, "**g**rass|ɡrɑːs|ɡ|cỏ", "dan**g**er|ˈdeɪndʒə(r)|dʒ|sự nguy hiểm", "oran**g**e|ˈɒrɪndʒ|dʒ|quả cam", "villa**g**e|ˈvɪlɪdʒ|dʒ|ngôi làng", ans=0),
 ph(P, "month**s**|mʌnθs|s|tháng", "lip**s**|lɪps|s|môi", "arm**s**|ɑːmz|z|cánh tay", "seat**s**|siːts|s|chỗ ngồi", ans=2),
 ph(P, "m**e**lon|ˈmelən|e|dưa", "**e**vening|ˈiːvnɪŋ|iː|buổi tối", "l**e**tter|ˈletə(r)|e|lá thư", "l**e**sson|ˈlesn|e|bài học", ans=1),
 ph(P, "d**o**lphin|ˈdɒlfɪn|ɒ|cá heo", "**o**live|ˈɒlɪv|ɒ|quả ô liu", "p**o**cket|ˈpɒkɪt|ɒ|túi áo, túi quần", "c**o**lor|ˈkʌlə(r)|ʌ|màu sắc", ans=3),
 ph(P, "s**ou**p|suːp|uː|súp", "gr**ou**nd|ɡraʊnd|aʊ|mặt đất", "tr**ou**sers|ˈtraʊzəz|aʊ|quần dài", "c**ou**nt|kaʊnt|aʊ|đếm", ans=0),
 ph(P, "kit**ch**en|ˈkɪtʃɪn|tʃ|nhà bếp", "pea**ch**|piːtʃ|tʃ|quả đào", "ma**ch**ine|məˈʃiːn|ʃ|máy móc", "**ch**ess|tʃes|tʃ|cờ vua", ans=2),
], """Điểm cần nhớ:
• g đứng trước e ở cuối từ thường đọc /dʒ/ (orange, village); trước phụ âm thường đọc /ɡ/ (grass).
• ch thường đọc /tʃ/; trong machine đọc /ʃ/. • ie cuối từ một âm tiết đọc /aɪ/ (pie, tie); trong field đọc /iː/.
• ou thường đọc /aʊ/; soup đọc /uː/. • oo thường đọc /uː/; wool đọc /ʊ/.
• Đuôi -s đọc /s/ sau /θ/, /p/, /t/ (months, lips, seats); đọc /z/ sau /m/ (arms).""")

G = "Chọn đáp án đúng"
g6 = group("LANGUAGE", "Bài 6. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", [
 m(G, "I love reading. I ___ read a book before I go to sleep.", ["never", "always", "don't", "want"], 1, "always: luôn luôn.", "love reading → luôn đọc sách.", ["never (không bao giờ) trái nghĩa với love.", "don't làm câu trái nghĩa với love.", "want cần to V."], "Tôi mê đọc sách. Tôi luôn đọc sách trước khi đi ngủ."),
 m(G, "There are ___ letters in the word “breakfast”.", ["nine", "eight", "ten", "seven"], 0, "letter: chữ cái.", "B-R-E-A-K-F-A-S-T có chín chữ cái.", ["Đếm thiếu một chữ.", "Đếm thừa một chữ.", "Đếm thiếu hai chữ."], "Từ “breakfast” có chín chữ cái."),
 m(G, "“Is your school in the city or in the countryside?” – “___”", ["Yes, it is.", "No, it isn't.", "It's on the countryside.", "It's in the countryside."], 3, "Câu hỏi lựa chọn (or) trả lời bằng một trong hai phương án.", "in the countryside: ở nông thôn.", ["Câu hỏi có or không trả lời Yes/No.", "Câu hỏi có or không trả lời Yes/No.", "Không nói on the countryside."], "“Trường bạn ở thành phố hay nông thôn?” – “Ở nông thôn.”"),
 m(G, "What food do we need ___ the picnic?", ["to", "by", "for", "of"], 2, "for: cho, dành cho.", "Đồ ăn dành cho buổi dã ngoại → for.", ["to chỉ hướng đi, không dùng để nói đồ ăn dành cho buổi dã ngoại.", "by chỉ phương tiện, vị trí bên cạnh.", "of chỉ sở hữu."], "Chúng ta cần đồ ăn gì cho buổi dã ngoại?"),
 m(G, "“What's the ___ today?” – “It's the twenty-ninth of December.”", ["day", "date", "month", "time"], 1, "date: ngày tháng; day: thứ.", "Trả lời ngày 29 tháng 12 → date.", ["What day hỏi thứ mấy.", "month chỉ hỏi tháng.", "time hỏi giờ."], "“Hôm nay là ngày bao nhiêu?” – “Ngày hai mươi chín tháng Mười hai.”"),
 m(G, "“___” – “We often go to the beach and build sandcastles.”", ["What do you do in the summer?", "Where is the beach?", "When do you go to the beach?", "What are you doing now?"], 0, "What do you do …?: hỏi hoạt động thường làm.", "Câu trả lời có often, nói về hoạt động.", ["Câu trả lời không nói vị trí bãi biển.", "Câu trả lời không nói thời gian.", "often không dùng cho việc đang làm ngay lúc này."], "“Mùa hè các bạn làm gì?” – “Chúng tôi thường ra bãi biển và xây lâu đài cát.”", ["sandcastle|ˈsændkɑːsl|lâu đài cát"]),
 m(G, "“How many ___ are there in the fridge?” – “Six.”", ["milk", "tomato", "meat", "tomatoes"], 3, "How many + danh từ đếm được số nhiều.", "tomatoes đếm được, số nhiều.", ["milk không đếm được.", "tomato là số ít.", "meat không đếm được."], "“Trong tủ lạnh có bao nhiêu quả cà chua?” – “Sáu quả.”"),
 m(G, "Does your uncle ___ his motorbike to work?", ["rides", "riding", "ride", "to ride"], 2, "Does + S + V nguyên mẫu?", "Đã có Does nên dùng ride.", ["Sau Does động từ không thêm -s.", "riding thiếu to be.", "Không có to sau chủ ngữ."], "Chú bạn có đi xe máy đi làm không?"),
 m(G, "“___ is the new stadium?” – “It's near the river.”", ["Where", "What", "Who", "When"], 0, "Where: hỏi nơi chốn.", "near the river là vị trí → Where.", ["What hỏi vật.", "Who hỏi người.", "When hỏi thời gian."], "“Sân vận động mới ở đâu?” – “Ở gần sông.”"),
 m(G, "“___” – “They're brown. And they're very big.”", ["What color is her hair?", "What color are her eyes?", "What color is her eyes?", "How old are her eyes?"], 1, "What color + are + danh từ số nhiều?", "They → danh từ số nhiều eyes, đi với are.", ["her hair số ít, trả lời bằng It's.", "eyes số nhiều không đi với is.", "How old hỏi tuổi, không hỏi màu."], "“Mắt cô ấy màu gì?” – “Màu nâu. Và mắt rất to.”"),
], """Mẹo làm câu giao tiếp: đọc kỹ câu trả lời trước.
• They're … → câu hỏi phải có danh từ số nhiều (eyes). • Câu hỏi có or không trả lời Yes/No.
• What day hỏi thứ; What's the date hỏi ngày tháng. • How many + danh từ số nhiều đếm được.""")

C = "Chia động từ"
g7 = group("LANGUAGE", "Bài 7. Chia động từ", "Cho dạng đúng của động từ trong ngoặc. Chỉ viết phần điền vào chỗ trống.", [
 t(C, "My sister ___ her room at present. (tidy)", ["is tidying", "'s tidying"], "Hiện tại tiếp diễn: at present = now.", "My sister số ít → is tidying.", "Hiện giờ chị tôi đang dọn phòng.", ["tidy|ˈtaɪdi|dọn gọn gàng"]),
 t(C, "My sister usually ___ her room on Saturday mornings. (tidy)", "tidies", "Động từ tận cùng phụ âm + y: đổi y thành ies.", "usually, chủ ngữ số ít → tidies.", "Chị tôi thường dọn phòng vào các sáng thứ Bảy."),
 t(C, "I'm thirsty, but there is nothing ___ in the fridge. (drink)", "to drink", "nothing/something + to V.", "nothing to drink: không có gì để uống.", "Tôi khát nhưng trong tủ lạnh không có gì để uống."),
 t(C, "Ba usually cycles to school, but today he ___ because it is raining. (not cycle)", ["isn't cycling", "is not cycling", "'s not cycling", "isn't going to cycle", "is not going to cycle", "won't cycle", "will not cycle"], "Hiện tại tiếp diễn: việc hôm nay khác thường lệ.", "today đối lập với usually → isn't cycling.", "Ba thường đạp xe đến trường, nhưng hôm nay bạn ấy không đạp xe vì trời mưa."),
 t(C, "We ___ our kites every Sunday afternoon. (fly)", "fly", "Hiện tại đơn: S số nhiều + V nguyên mẫu.", "every Sunday afternoon, We → fly.", "Chiều Chủ nhật nào chúng tôi cũng thả diều."),
 t(C, "What are you going to ___ this summer? (do)", "do", "be going to + V nguyên mẫu.", "Sau going to dùng do.", "Mùa hè này bạn định làm gì?"),
 t(C, "Let's ___ our seats before the show starts. (find)", "find", "Let's + V nguyên mẫu.", "Sau Let's dùng find.", "Mình tìm chỗ ngồi trước khi buổi diễn bắt đầu nhé.", ["seat|siːt|chỗ ngồi"]),
 t(C, "You mustn't ___ your phone in class. (use)", "use", "mustn't + V nguyên mẫu: không được phép.", "Sau mustn't dùng use.", "Bạn không được dùng điện thoại trong lớp."),
 t(C, "The sun ___ in the west. (set)", "sets", "Hiện tại đơn diễn tả sự thật.", "The sun số ít → sets.", "Mặt trời lặn ở phía tây.", ["set|set|lặn"]),
 t(C, "Where are your parents? – They ___ in the garden. (work)", ["are working", "'re working"], "Hiện tại tiếp diễn: việc đang diễn ra.", "Hỏi bố mẹ đang ở đâu, They → are working.", "Bố mẹ bạn đâu rồi? – Bố mẹ tôi đang làm vườn."),
], """So sánh: usually tidies (thói quen) – is tidying at present (đang làm); usually cycles – isn't cycling today.
• nothing + to V. • Sau going to, Let's, mustn't dùng động từ nguyên mẫu. • Sự thật: The sun sets in the west.""")

GT = "Giới từ"
g8 = group("LANGUAGE", "Bài 8. Giới từ", "Điền một giới từ thích hợp vào mỗi chỗ trống.", [
 t(GT, "My uncle grows vegetables ___ a small farm.", "on", "on a farm: ở trang trại.", "Trước farm dùng on.", "Chú tôi trồng rau ở một trang trại nhỏ."),
 t(GT, "In the English alphabet, the letter B comes ___ A and C.", "between", "between … and …: ở giữa hai người/vật.", "B đứng giữa A và C → between.", "Trong bảng chữ cái tiếng Anh, chữ B đứng giữa A và C.", ["alphabet|ˈælfəbet|bảng chữ cái"]),
 t(GT, "Mai would like a slice ___ cheese.", "of", "a slice of: một lát.", "Từ chỉ lượng + of.", "Mai muốn một lát pho mát.", ["slice|slaɪs|lát"]),
 t(GT, "My father comes home ___ work by bus at six.", ["from", "after"], "come home from work: đi làm về.", "Từ chỗ làm về nhà → from (after work: sau giờ làm, cũng đúng).", "Bố tôi đi làm về bằng xe buýt lúc sáu giờ."),
 t(GT, "My birthday is ___ the first of June.", "on", "on + ngày tháng.", "the first of June là ngày cụ thể → on.", "Sinh nhật tôi là ngày mồng một tháng Sáu."),
 t(GT, "Who are you talking ___? – My friend Lien. She's on the phone.", ["to", "with"], "talk to/with + người.", "Đang nói chuyện điện thoại với Liên → to.", "Bạn đang nói chuyện với ai thế? – Bạn Liên của tôi. Bạn ấy đang ở đầu dây."),
 t(GT, "This plane flies ___ Ha Noi to Da Nang every day.", "from", "from … to …: từ … đến …", "Có to Da Nang → from.", "Ngày nào máy bay này cũng bay từ Hà Nội đến Đà Nẵng."),
 t(GT, "It's cold outside. Put your coat ___.", "on", "put on: mặc vào.", "Trời lạnh nên mặc áo vào → on.", "Bên ngoài lạnh đấy. Mặc áo khoác vào đi."),
 t(GT, "Happy birthday, Mai! This present is ___ you.", "for", "for + người: dành cho ai.", "Mai là người nhận quà → for.", "Chúc mừng sinh nhật Mai! Món quà này dành cho bạn.", ["present|ˈpreznt|món quà"]),
], """Các cụm trong bài: on a farm; between A and C; a slice of; come home from work; on the first of June; talk to somebody; from … to …; put on; for you: dành cho bạn.""")

W = "Cấu tạo từ"
g9 = group("LANGUAGE", "Bài 9. Cấu tạo từ", "Cho dạng đúng của từ trong ngoặc để hoàn thành câu.", [
 t(W, "My mother buys fresh bread at the ___ near our house. (bake)", ["bakery", "baker's"], "bake → bakery: tiệm bánh.", "Nơi bán bánh mì → bakery.", "Mẹ tôi mua bánh mì mới ở tiệm bánh gần nhà.", ["bakery|ˈbeɪkəri|tiệm bánh"]),
 t(W, "My mother is a ___. She writes stories for children. (write)", "writer", "write + -r = writer: nhà văn.", "Sau a cần danh từ chỉ nghề nghiệp → writer.", "Mẹ tôi là nhà văn. Mẹ viết truyện cho trẻ em.", ["writer|ˈraɪtə(r)|nhà văn"]),
 t(W, "Can Tho is famous for its ___ market on the river. (float)", "floating", "float → floating: nổi (tính từ).", "floating market: chợ nổi.", "Cần Thơ nổi tiếng với chợ nổi trên sông.", ["floating market|ˌfləʊtɪŋ ˈmɑːkɪt|chợ nổi"]),
 t(W, "Sa Pa is one of the most ___ places in Viet Nam. (beauty)", "beautiful", "beauty → beautiful: đẹp.", "the most + tính từ dài → beautiful.", "Sa Pa là một trong những nơi đẹp nhất Việt Nam."),
 t(W, "Don't be ___! Check your answers again. (care)", "careless", "care + -less = careless: bất cẩn.", "Nhắc kiểm tra lại bài → đừng bất cẩn.", "Đừng bất cẩn! Hãy kiểm tra lại câu trả lời.", ["careless|ˈkeələs|bất cẩn"]),
 t(W, "February is the ___ month of the year. (two)", ["second", "2nd"], "two → second: thứ hai.", "the + số thứ tự → second.", "Tháng Hai là tháng thứ hai trong năm.", ["second|ˈsekənd|thứ hai"]),
 t(W, "It is ___ cold for April. Everybody is wearing a coat. (usual)", "unusually", "usual → unusual → unusually: khác thường (trạng từ).", "Bổ nghĩa cho tính từ cold cần trạng từ; tháng Tư mà lạnh là khác thường.", "Tháng Tư mà trời lạnh khác thường. Ai cũng mặc áo khoác.", ["unusually|ʌnˈjuːʒuəli|một cách khác thường"]),
 t(W, "Swimming is a ___ sport. (health)", "healthy", "health + -y = healthy: tốt cho sức khỏe.", "Trước danh từ sport cần tính từ → healthy.", "Bơi là môn thể thao tốt cho sức khỏe."),
 t(W, "There are many ___ in Hoi An, so the hotels are always busy. (tour)", "tourists", "tour + -ist = tourist: khách du lịch.", "many + danh từ số nhiều → tourists.", "Hội An có nhiều khách du lịch nên các khách sạn luôn đông.", ["tourist|ˈtʊərɪst|khách du lịch"]),
], """Các cách cấu tạo từ: -er (writer), -ist (tourist), -y (bakery, healthy), -ful (beautiful), -less (careless: thiếu, không có), -ing (floating), un- (unusually: phủ định), -ly (trạng từ).
Đọc cả câu để chọn careful hay careless, usually hay unusually.""")

A = "Mạo từ"
g10 = group("LANGUAGE", "Bài 10. Mạo từ và some, any", "Điền a, an, the, some hoặc any vào mỗi chỗ trống.", [
 t(A, "My mother wants half ___ kilo of shrimps.", "a", "half a kilo: nửa cân.", "Cụm cố định half a + đơn vị.", "Mẹ tôi muốn nửa cân tôm.", ["shrimp|ʃrɪmp|con tôm"]),
 t(A, "There is ___ umbrella behind the door. Is it yours?", "an", "an + âm nguyên âm.", "umbrella bắt đầu bằng âm /ʌ/, nhắc đến lần đầu → an.", "Sau cánh cửa có một cái ô. Nó là của bạn à?"),
 t(A, "Would you like ___ milk in your coffee?", "some", "some dùng trong lời mời.", "milk không đếm được, câu mời → some.", "Bạn có muốn cho ít sữa vào cà phê không?"),
 t(A, "I'm sorry, I don't have ___ money with me.", "any", "any dùng trong câu phủ định.", "don't have, money không đếm được → any.", "Xin lỗi, tôi không mang theo tiền."),
 t(A, "Are there ___ mistakes in my homework, Miss Lan?", "any", "any thường dùng trong câu hỏi Are there …?", "mistakes số nhiều, câu hỏi → any.", "Bài tập của em có lỗi nào không ạ, cô Lan?", ["mistake|mɪˈsteɪk|lỗi"]),
 t(A, "Linh arrives at school at ___ quarter past seven.", "a", "a quarter past: hơn 15 phút.", "Cụm cố định a quarter past/to.", "Linh đến trường lúc bảy giờ mười lăm."),
 t(A, "___ Earth goes around the sun.", "The", "the + vật duy nhất.", "Trái Đất là duy nhất → The Earth.", "Trái Đất quay quanh Mặt Trời."),
 t(A, "There are ___ flowers in the vase. They are red.", "some", "some dùng trong câu khẳng định với danh từ số nhiều.", "Câu khẳng định, flowers số nhiều → some.", "Trong lọ có mấy bông hoa. Hoa màu đỏ.", ["vase|vɑːz|lọ hoa"]),
], """• some thường dùng trong câu khẳng định và lời mời; any thường dùng trong câu phủ định và câu hỏi. • half a kilo, a quarter past: có a.
• an + âm nguyên âm (an umbrella). • the + vật duy nhất (the Earth, the sun).""")

exam(16, [g1, g2, g3, g4, g5, g6, g7, g8, g9, g10])
