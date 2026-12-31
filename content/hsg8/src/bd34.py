from kit8 import *

mcq = (
 mc(V, "The boy who found the purse received a ___ of 200,000 dong.", "reward|price|award ceremony|rent", "reward: tiền thưởng (vì việc tốt).", "trả lại ví → reward.", ("price: giá.", "award ceremony: lễ trao giải.", "rent: tiền thuê."), "Cậu bé nhặt được ví được thưởng 200.000 đồng."),
 mc(G, "There's no ___ in arriving early if the gates don't open until nine.", "point|aim|use of|cause", "There's no point in V-ing: vô ích.", "no point in arriving.", ("aim: mục tiêu.", "Thừa of.", "cause: nguyên nhân."), "Đến sớm cũng vô ích nếu chín giờ cổng mới mở."),
 mc(G, "Many kinds of frogs are dying ___ because the forests are disappearing.", "out|away|down|up", "die out: tuyệt chủng.", "dying out.", ("die away: nhỏ dần (âm thanh).", "die down: lắng xuống.", "Sai cụm."), "Nhiều loài ếch đang tuyệt chủng vì rừng biến mất."),
 mc(G, "No sooner ___ the house than it started to rain.", "had we left|we had left|we left|have we left", "No sooner + had + S + V3 + than.", "No sooner had we left.", ("Thiếu đảo ngữ.", "Thiếu đảo ngữ.", "Sai thì."), "Chúng tôi vừa ra khỏi nhà thì trời mưa."),
 mc(G, "On ___ that she had won, Mai jumped for joy.", "being told|telling|told|she was told", "on + being V3: ngay khi được.", "được báo tin → being told.", ("Chủ động, sai nghĩa.", "Cần being.", "Sau on không dùng mệnh đề."), "Vừa được báo tin thắng giải, Mai nhảy lên vui sướng."),
 mc(V, "The match was so dull that most of the ___ left at half time.", "spectators|listeners|passengers|customers", "spectator: khán giả thể thao.", "trận đấu → spectators.", ("listener: thính giả.", "passenger: hành khách.", "customer: khách hàng."), "Trận đấu chán đến mức phần lớn khán giả về lúc nghỉ giữa giờ."),
 mc(V, "Dr. Hien is an ___. She tries to save rare plants and animals.", "environmentalist|economist|architect|optician", "environmentalist: nhà hoạt động môi trường.", "cứu động thực vật.", ("economist: nhà kinh tế.", "architect: kiến trúc sư.", "optician: người bán kính."), "Tiến sĩ Hiền là nhà hoạt động môi trường. Cô cố cứu các loài quý hiếm."),
 mc(G, "Many small shops have closed. There are several reasons ___ this.", "for|of|to|why", "reason for sth.", "reasons for this.", ("Sai giới từ.", "Sai giới từ.", "why + mệnh đề."), "Nhiều cửa hàng nhỏ đóng cửa. Có vài lí do cho việc này."),
 mc(G, "He took my umbrella by mistake and left ___ on the bus.", "his own|himself|him|he's", "his own: của chính anh ấy.", "his own (umbrella).", ("Đại từ phản thân.", "Đại từ tân ngữ.", "he is."), "Anh ấy cầm nhầm ô của mình và để quên ô của anh ấy trên xe buýt."),
 mc(C, "“I've failed my driving test again.” – “___”", "Bad luck! You'll pass next time.|Congratulations!|That's very kind of you.|Yes, please.", "An ủi: Bad luck!", "Tin buồn → an ủi.", ("Chúc mừng.", "Đáp lời khen.", "Nhận lời mời."), "“Mình lại trượt bằng lái.” – “Đen thật! Lần sau sẽ đỗ thôi.”"),
 """• reward. • no point in V-ing. • die out. • No sooner had … than. • On being told. • spectators. • environmentalist. • reason for. • his own.""")

verbs = (
 vb("Two people are reported ___ (injure) in the accident last night.", "to have been injured", "be reported + to have been V3.", "last night → to have been injured.", "Theo tin tức, hai người bị thương trong vụ tai nạn tối qua."),
 vb("Mr. Gary prides himself on never ___ (be) late.", "being || having been", "pride oneself on V-ing.", "on never being.", "Ông Gary tự hào vì chưa bao giờ đi muộn."),
 vb("It was a waste of time ___ (write) that letter. Nobody read it.", "writing || to write", "a waste of time V-ing.", "waste of time writing.", "Viết lá thư đó thật phí thời gian. Chẳng ai đọc."),
 vb("We didn't relax until all the guests ___ (go) home.", "had gone || went", "until + had V3: việc xong trước.", "until … had gone.", "Đến khi khách về hết chúng tôi mới thư giãn."),
 vb("You should take the price into consideration before you decide ___ (buy) it.", "to buy", "decide + to V.", "decide to buy.", "Bạn nên cân nhắc giá trước khi quyết định mua."),
 """• to have been injured. • pride oneself on V-ing. • a waste of time V-ing. • until … had gone. • decide to V.""")

wfs = (
 fw("___ is one of the main reasons why wild animals disappear. (FOREST)", "Deforestation", "forest → deforestation: nạn phá rừng.", "Danh từ làm chủ ngữ.", "Nạn phá rừng là một trong những lí do chính khiến động vật hoang dã biến mất.", ["deforestation|ˌdiːˌfɒrɪˈsteɪʃn|nạn phá rừng"]),
 fw("His ___ driving caused the crash. (CARE)", "careless", "care → careless: bất cẩn.", "Tính từ trước driving.", "Việc lái xe bất cẩn của anh ta gây tai nạn.", ["careless|ˈkeələs|bất cẩn"]),
 fw("I need a ___ to this problem before tomorrow. (SOLVE)", "solution", "solve → solution: giải pháp.", "a + danh từ + to.", "Tôi cần giải pháp cho vấn đề này trước ngày mai.", ["solution|səˈluːʃn|giải pháp"]),
 fw("Please listen carefully to the safety ___ before we take off. (INSTRUCT)", "instructions", "instruct → instruction: chỉ dẫn.", "the safety + danh từ số nhiều.", "Vui lòng nghe kĩ hướng dẫn an toàn trước khi cất cánh.", ["instruction|ɪnˈstrʌkʃn|chỉ dẫn"]),
 fw("It is ___ to expect a baby to be quiet all day. (REASON)", "unreasonable", "reason → unreasonable: vô lí.", "It is + tính từ, nghĩa phủ định.", "Mong em bé im lặng cả ngày là vô lí.", ["unreasonable|ʌnˈriːznəbl|vô lí"]),
 """• deforestation. • careless. • solution. • instructions. • unreasonable.""")

errors = (
 fix("He talks so [many] that he drives everyone mad.", "much", "talk much; so much that.", "many → much.", "Ông ấy nói nhiều đến mức ai cũng phát điên."),
 fix("I wasn't in favour [with] the idea.", "of", "in favour of: ủng hộ.", "with → of.", "Tôi không ủng hộ ý tưởng đó."),
 fix("The house has a large garden [which] children can play safely.", "where|in which", "where: nơi mà.", "which → where.", "Ngôi nhà có vườn rộng nơi trẻ em chơi an toàn."),
 fix("You [needn't to] bring any food. Everything is ready.", "needn't|don't need to|don't have to", "needn't + V (không to).", "needn't to → needn't.", "Bạn không cần mang đồ ăn. Mọi thứ sẵn sàng rồi."),
 fix("Each of the houses [have] its own swimming pool.", "has", "Each of + N → động từ số ít.", "have → has.", "Mỗi ngôi nhà có bể bơi riêng."),
 """• so much that. • in favour of. • where. • needn't + V. • Each of … has.""")

preps = (
 pp("Are you getting on ___ your new boss?", "with", "get on with sb.", "getting on + with.", "Bạn có hòa hợp với sếp mới không?"),
 pp("She's not sure about the job now. She's having second thoughts ___ it.", "about", "have second thoughts about: đổi ý, do dự.", "thoughts + about.", "Giờ cô ấy không chắc về công việc. Cô ấy đang do dự."),
 pp("The village is famous ___ its silk.", "for", "famous for.", "famous + for.", "Làng nổi tiếng về lụa."),
 pp("___ my surprise, the shop was open on New Year's Day.", "To", "to one's surprise: ngạc nhiên là.", "Cụm To my surprise.", "Ngạc nhiên là cửa hàng mở cửa ngày đầu năm."),
 pp("We walked ___ the bridge and stopped in the middle to look at the boats.", "across|over|along|onto", "across/over the bridge: qua cầu.", "walked across the bridge.", "Chúng tôi đi qua cầu và dừng ở giữa ngắm thuyền."),
 """• get on with. • second thoughts about. • famous for. • to my surprise. • across the bridge.""")

cl = ("""In 1859 Thomas Austin, a rich farmer in Australia, missed the hunting trips of his youth in England. So he asked his nephew to send {1} some rabbits. Twenty-four animals arrived by ship at Christmas, and Austin set most of them free. “A few rabbits could do little harm,” he said.

He was wrong. A pair of rabbits can have thirty babies {2} year. Seventy years later there were billions of them. They ate the grass that sheep needed, and when the grass was gone, the wind {3} the soil away.

People tried everything. They built a fence more than three thousand kilometres long, but the rabbits had already got to the {4} side before it was finished. Hunters, foxes and poison did not help much. Only a disease spread by mosquitoes, in 1950, reduced their number for a time.

Today travellers who enter Australia must open their bags and show every apple. Some of them complain. They would complain {5} if they knew the story of Austin's Christmas present.""", [
 ("him|over", "send sb sth.", "send him some rabbits."),
 ("a|every|each|per", "a/every year: mỗi năm.", "thirty babies a year."),
 ("blew|carried|took|swept", "blow away: thổi bay.", "the wind blew the soil away."),
 ("other", "the other side: phía bên kia.", "the other side."),
 ("less", "complain less: phàn nàn ít hơn.", "Biết chuyện thì sẽ bớt than."),
], """• send him. • a year. • blow away. • the other side. • complain less.""",
"""Năm 1859 Thomas Austin, một chủ trại giàu ở Úc, nhớ những chuyến săn thời trẻ ở Anh. Ông nhờ cháu trai gửi cho {1} mình vài con thỏ. Hai mươi tư con đến bằng tàu dịp Giáng sinh, và Austin thả gần hết. “Vài con thỏ thì hại gì,” ông nói.

Ông đã nhầm. Một cặp thỏ có thể đẻ ba mươi con {2} mỗi năm. Bảy mươi năm sau có hàng tỉ con. Chúng ăn cỏ mà cừu cần, và khi hết cỏ, gió {3} thổi bay lớp đất.

Người ta thử mọi cách. Họ dựng hàng rào dài hơn ba nghìn ki-lô-mét, nhưng thỏ đã sang phía {4} bên kia trước khi hàng rào xong. Thợ săn, cáo và thuốc độc không giúp được mấy. Chỉ có một căn bệnh do muỗi truyền, năm 1950, làm số lượng giảm trong một thời gian.

Ngày nay khách vào Úc phải mở túi và trình từng quả táo. Vài người phàn nàn. Họ sẽ phàn nàn {5} ít hơn nếu biết chuyện món quà Giáng sinh của ông Austin.""")

reading = ("""THE LONGEST QUEUE IN THE WORLD
by our reporter Vu Ngoc Khanh

At a quarter to five in the morning there are already forty people outside a grey building in Tokyo. Nobody pushes, nobody complains. They are waiting to buy a rice ball.

The shop is called Onigiri Bongo, and it opened in 1960. Its owner, Mrs. Yumiko Ukon, came to the city as a young woman because she wanted to see something of the world. She found big buildings, lonely evenings and tasteless food. Then a friend took her to Bongo. She ate there almost every day, and in the end she married the owner, who was twenty-seven years older than she was.

There are only nine seats. The menu has more than fifty kinds of rice balls, from salmon to pickled plum, and each of them is made after you have ordered it. Mrs. Ukon, who is over seventy, still stands behind the counter. She presses the rice exactly three times. “If you press too hard, it can't breathe,” she says. “People are like that, too.”

Some customers wait for eight hours. I asked a young man from Osaka whether a rice ball could be worth that. He thought about it. “I've talked to the lady in front of me since nine o'clock,” he said. “She's told me about her divorce, and I've told her about my exams. I came for the rice. But I think I'd come again for the queue.”

I got mine at ten past three. It was warm, soft and gone in two minutes. I went to the end of the line again.""", [
 ask("What is special about the people in the queue?", "They wait calmly.|They all know each other.|They are all from Osaka.|They have free tickets.", "Đọc đoạn 1.", "Nobody pushes, nobody complains.", ("Bài không nói vậy.", "Chỉ một người.", "Bài không nói vậy."), "Người xếp hàng có gì đặc biệt? – Bình tĩnh chờ."),
 ask("How did Mrs. Ukon first come to Bongo?", "As a customer|As a cook|As a reporter|As the owner's daughter", "Đọc đoạn 2.", "a friend took her to Bongo. She ate there almost every day.", ("Bà nấu sau này.", "Bài không nói vậy.", "Bà cưới ông chủ."), "Bà Ukon lần đầu đến Bongo với tư cách gì? – Khách hàng."),
 ask("What does Mrs. Ukon compare rice to?", "People|Buildings|Salmon|The sea", "Đọc đoạn 3.", "“People are like that, too.”", ("Bài không nói vậy.", "Chỉ là loại nhân.", "Bài không nói vậy."), "Bà Ukon so sánh cơm với gì? – Con người."),
 ask("Why would the young man come again?", "He enjoyed talking to strangers.|He was still hungry.|He wanted to become a cook.|He had lost his money.", "Đọc đoạn 4.", "I think I'd come again for the queue.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao chàng trai sẽ quay lại? – Thích trò chuyện với người lạ."),
 ask("What does the last sentence tell us about the reporter?", "The reporter loved the rice ball.|The reporter was angry.|The reporter had forgotten a bag.|The reporter didn't get any food.", "Suy luận.", "I went to the end of the line again → muốn ăn nữa.", ("Bài không nói vậy.", "Bài không nói vậy.", "Đã ăn xong."), "Câu cuối cho biết gì? – Phóng viên rất thích cơm nắm."),
], """Phóng sự quán cơm nắm: chi tiết, so sánh, suy luận.""",
"""HÀNG NGƯỜI DÀI NHẤT THẾ GIỚI
Phóng viên Vũ Ngọc Khánh

Năm giờ kém mười lăm sáng đã có bốn mươi người trước một tòa nhà xám ở Tokyo. Không ai chen lấn, không ai than phiền. Họ đợi mua một nắm cơm.

Quán tên Onigiri Bongo, mở năm 1960. Bà chủ Yumiko Ukon đến thành phố hồi trẻ vì muốn biết đó biết đây. Bà gặp nhà cao tầng, những buổi tối cô đơn và đồ ăn vô vị. Rồi một người bạn đưa bà đến Bongo. Bà ăn ở đó gần như mỗi ngày, và cuối cùng cưới ông chủ, hơn bà hai mươi bảy tuổi.

Quán chỉ có chín chỗ. Thực đơn có hơn năm mươi loại cơm nắm, từ cá hồi đến mơ muối, và khách gọi mới nắm. Bà Ukon, ngoài bảy mươi, vẫn đứng sau quầy. Bà ép cơm đúng ba lần. “Ép mạnh quá cơm không thở được,” bà nói. “Con người cũng thế.”

Có khách đợi tám tiếng. Tôi hỏi một chàng trai từ Osaka liệu một nắm cơm có đáng thế không. Anh nghĩ một lúc. “Tôi nói chuyện với chị đứng trước từ chín giờ,” anh kể. “Chị kể chuyện li hôn, tôi kể chuyện thi cử. Tôi đến vì cơm. Nhưng chắc tôi sẽ quay lại vì hàng người.”

Tôi nhận phần mình lúc ba giờ mười. Cơm ấm, mềm và hết sau hai phút. Tôi lại ra cuối hàng đứng.""")

rws = (
 rw("As soon as he turned the corner, the wheel came off.", "No sooner", "had he turned the corner than the wheel came off", "No sooner had … than.", "As soon as → No sooner had he turned … than.", "Vừa rẽ ở góc phố thì bánh xe rơi ra."),
 rw("It is useless to argue with him.", "There is no", "{point|use|sense} (in) arguing with him", "There's no point in V-ing.", "useless → no point in arguing.", "Cãi với anh ta vô ích."),
 rw("They say that this tree is a thousand years old.", "This tree", "is said to be a thousand years old", "be said to V.", "They say that → is said to be.", "Người ta nói cây này nghìn tuổi."),
 rw("It wasn't necessary for you to buy that, but you did.", "You needn't", "have bought that", "needn't have V3.", "not necessary but did → needn't have bought.", "Đáng ra bạn không cần mua thứ đó."),
 rw("We only relaxed when the last guest had left.", "Only when", "the last guest had left did we relax", "Only when + mệnh đề + đảo ngữ.", "→ did we relax.", "Chỉ khi vị khách cuối cùng về chúng tôi mới thư giãn."),
 """• No sooner had … than. • no point in V-ing. • be said to be. • needn't have V3. • Only when … did.""")

cues = (
 cu("Several rare animals / die out / because / people / hunt / them.", "Several rare animals are dying out because people hunt them || Several rare animals have died out because people {hunted|have hunted} them || Several rare animals are dying out because people are hunting them || Several rare animals died out because people hunted them", "die out; hiện tại tiếp diễn.", "are dying out.", "Vài loài quý hiếm đang tuyệt chủng vì con người săn bắt."),
 cu("Do / you / have / good relationship / your classmates?", "Do you have a good relationship with your classmates", "have a good relationship with.", "a good relationship with.", "Bạn có quan hệ tốt với các bạn cùng lớp không?"),
 cu("I / not / see / any reason / change / our plan.", "I {don't|do not} see any reason to change our plan || I {don't|do not} see any reason for changing our plan", "reason to V.", "any reason to change.", "Mình không thấy lí do gì để đổi kế hoạch."),
 cu("The bag / which / he / leave / the train / be / full / money.", "The bag which he left on the train was full of money || The bag which he had left on the train was full of money", "which; full of.", "left on the train was full of.", "Chiếc túi ông ấy để quên trên tàu đầy tiền."),
 cu("She / be / so / tired / that / she / fall asleep / her book / open.", "She was so tired that she fell asleep with her book open", "so … that; with + O + adj.", "fell asleep with her book open.", "Cô ấy mệt đến mức ngủ quên khi sách còn mở."),
 """• are dying out. • relationship with. • reason to V. • full of. • so … that.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
