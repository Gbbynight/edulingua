from kit8 import *

mcq = (
 mc(G, "The boys were told ___ in the yard after dark.", "not to stay|don't stay|not staying|to not staying", "be told (not) to V.", "were told not to stay.", ("Lời trực tiếp.", "Cần to V.", "Sai cấu trúc."), "Bọn con trai được dặn không ở ngoài sân khi trời tối."),
 mc(C, "“___ something to drink?” – “Yes, a glass of water, please.”", "Would you like|Do you like|Are you liking|Will you want to", "Would you like + N?: mời.", "Mời uống nước.", ("Hỏi sở thích chung.", "Sai ngữ pháp.", "Sai cấu trúc."), "“Bạn uống gì không?” – “Cho mình cốc nước.”"),
 mc(G, "Are you interested ___ taking part in the school play?", "in|on|about|with", "interested in.", "interested + in.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Bạn có hứng thú tham gia vở kịch của trường không?"),
 mc(G, "Could you tell me where ___, please?", "the lift is|is the lift|the lift be|does the lift", "Câu hỏi gián tiếp: S + V.", "where the lift is.", ("Vẫn đảo ngữ.", "Sai chia động từ.", "Thiếu động từ."), "Bạn cho mình hỏi thang máy ở đâu?"),
 mc(V, "Vietnamese is my ___ tongue, but I also speak Tay.", "mother|father|home|native of", "mother tongue: tiếng mẹ đẻ.", "mother tongue.", ("Không có cụm này.", "Không có cụm này.", "Thừa of."), "Tiếng Việt là tiếng mẹ đẻ của tôi, nhưng tôi cũng nói tiếng Tày."),
 mc(G, "It is dangerous ___ in this part of the river.", "to swim|swim|swam|for swim", "It is + adj + to V.", "dangerous to swim.", ("Thiếu to.", "Sai dạng.", "Sai cấu trúc."), "Bơi ở khúc sông này rất nguy hiểm."),
 mc(G, "My uncle ___ me to school every day when I was small.", "used to drive|is used to driving|used to driving|was used to drive", "used to V: đã từng.", "when I was small → used to drive.", ("be used to V-ing: quen.", "Sai dạng.", "Bị động, sai nghĩa."), "Hồi nhỏ ngày nào chú cũng chở tôi đi học."),
 mc(G, "Would you mind ___ for a few minutes?", "waiting|to wait|wait|waited", "mind + V-ing.", "mind waiting.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Bạn đợi vài phút được không?"),
 mc(G, "Of all my friends, Khoa speaks English ___.", "the best|better|the most good|the most well", "well → the best.", "Of all → so sánh nhất.", ("So sánh hơn.", "Sai dạng.", "Sai dạng."), "Trong đám bạn, Khoa nói tiếng Anh giỏi nhất."),
 mc(V, "I was ___ to hear that you had won first prize.", "delighted|delightful|delight|delightfully", "delighted: rất vui (cảm giác).", "I was + cảm giác → -ed.", ("delightful: thú vị (tính chất).", "Danh từ.", "Trạng từ."), "Mình rất vui khi nghe bạn đạt giải nhất."),
 """• be told not to V. • Would you like. • interested in. • where the lift is. • mother tongue. • dangerous to V. • used to V. • mind V-ing. • the best. • delighted.""")

verbs = (
 vb("They saw her ___ (water) the flowers when they passed the gate.", "watering", "see sb V-ing.", "saw her watering.", "Họ thấy bà đang tưới hoa khi đi ngang cổng."),
 vb("We had our luggage ___ (carry) up to the room by the porter.", "carried", "have sth V3.", "had our luggage carried.", "Chúng tôi nhờ người khuân vác mang hành lí lên phòng."),
 vb("Last summer my little cousin ___ (bite) by a dog, but he is fine now.", "was bitten", "bite – bit – bitten; bị động.", "was bitten.", "Hè trước em họ tôi bị chó cắn, nhưng giờ ổn rồi."),
 vb("Phong ___ (play) the drums since he was seven.", "has played || has been playing", "since → hiện tại hoàn thành.", "has played.", "Phong chơi trống từ năm bảy tuổi."),
 vb("She spends an hour ___ (travel) to work each day.", "travelling || traveling", "spend time V-ing.", "spends an hour travelling.", "Mỗi ngày cô ấy mất một tiếng đi làm."),
 """• see sb V-ing. • have sth V3. • was bitten. • has played since. • spend time V-ing.""")

wfs = (
 fw("My parents encourage me to be ___ and to cook for myself. (DEPEND)", "independent", "depend → independent: độc lập.", "be + tính từ, tự nấu ăn.", "Bố mẹ khuyến khích tôi tự lập và tự nấu ăn.", ["independent|ˌɪndɪˈpendənt|độc lập"]),
 fw("The ___ of the new swimming pool will take place in May. (OPEN)", "opening", "open → opening: lễ khai trương.", "The + danh từ + of.", "Lễ khai trương bể bơi mới diễn ra vào tháng Năm.", ["opening|ˈəʊpənɪŋ|lễ khai trương"]),
 fw("Teenagers eat too much ___ food these days. (HEALTH)", "unhealthy", "health → unhealthy: không tốt cho sức khỏe.", "too much → nghĩa xấu.", "Thanh thiếu niên ngày nay ăn quá nhiều đồ không lành mạnh.", ["unhealthy|ʌnˈhelθi|có hại sức khỏe"]),
 fw("I have no ___ with this kind of machine. Can you show me? (FAMILIAR)", "familiarity", "familiar → familiarity: sự quen thuộc.", "no + danh từ + with.", "Tôi không quen loại máy này. Bạn chỉ giúp được không?", ["familiarity|fəˌmɪliˈærəti|sự quen thuộc"]),
 fw("The two countries signed an ___ last week. (AGREE)", "agreement", "agree → agreement: hiệp định.", "an + danh từ.", "Tuần trước hai nước kí một hiệp định.", ["agreement|əˈɡriːmənt|thỏa thuận"]),
 """• independent. • opening. • unhealthy. • familiarity. • agreement.""")

errors = (
 fix("You should work [hardly] if you want to pass the exam.", "hard", "work hard: học chăm.", "hardly → hard.", "Muốn đỗ thì phải học chăm."),
 fix("Have you ever [went] to Ba Be Lake?", "been", "have been to: đã từng đến.", "went → been.", "Bạn đã đến hồ Ba Bể bao giờ chưa?"),
 fix("Hanh is very good at [speak] Korean.", "speaking", "good at + V-ing.", "speak → speaking.", "Hạnh nói tiếng Hàn rất giỏi."),
 fix("My brother is not [enough old] to drive a car.", "old enough", "adj + enough + to V.", "enough old → old enough.", "Em trai tôi chưa đủ tuổi lái ô tô."),
 fix("The longer I waited at the airport, the [angry] I became.", "angrier", "the more …, the more ….", "angry → angrier.", "Càng đợi lâu ở sân bay tôi càng bực."),
 """• work hard. • have been to. • good at V-ing. • old enough. • the longer … the angrier.""")

preps = (
 pp("The train leaves ___ ten minutes, so hurry up!", "in", "in + khoảng thời gian: … nữa.", "in ten minutes.", "Mười phút nữa tàu chạy, nhanh lên!"),
 pp("My mother is very keen ___ gardening.", "on", "keen on: thích.", "keen + on.", "Mẹ tôi rất thích làm vườn."),
 pp("Quynh is absent ___ school today because of a cold.", "from", "absent from: vắng.", "absent + from.", "Hôm nay Quỳnh nghỉ học vì cảm."),
 pp("I prefer walking ___ going by motorbike.", "to", "prefer V-ing to V-ing.", "prefer … to.", "Mình thích đi bộ hơn đi xe máy."),
 pp("The shop is open every day except ___ Sunday.", "for|on", "except for/except on.", "except for Sunday.", "Cửa hàng mở mọi ngày trừ Chủ nhật."),
 """• in ten minutes. • keen on. • absent from. • prefer … to. • except for.""")

cl = ("""In the 1940s newspapers called Hedy Lamarr the most beautiful woman in the world. She didn't think much {1} that. “Any girl can look glamorous,” she is said to have remarked. “All you have to do is stand still and look stupid.”

She had been born in Vienna in 1914, and as a small child she took a music box apart to see how it {2}. In Hollywood she made films during the day. At night she sat at a table full of drawings and invented things.

During the war she heard that the radio signals which guided torpedoes could easily be stopped by the enemy. She had an idea: the signal should jump from one frequency to {3}, so quickly that nobody could follow it. A friend of hers, the composer George Antheil, knew how to make sixteen pianos play together, and he helped her with the machine. In 1942 they {4} a patent. The navy thanked them politely and put the plan in a drawer.

Many years later engineers used the same principle, and today related ideas help Bluetooth to work. The patent had run out long before, so she never earned {5} from it. She finally received an award in 1997, when she was over eighty. Her answer on the telephone was short: “It's about time.”""", [
 ("of|for|to|at", "think much of: đánh giá cao.", "didn't think much of that.", ("Sai cụm.", "Sai cụm.", "Sai cụm.")),
 ("worked|was worked|has worked|working", "Quá khứ đơn.", "how it worked.", ("Không dùng bị động.", "Sai thì.", "Thiếu trợ động từ.")),
 ("another|other|the others|each", "from one to another: từ cái này sang cái khác.", "from one frequency to another.", ("other + N số nhiều.", "Sai nghĩa.", "Sai cụm.")),
 ("received|were received|receive|had been received", "Quá khứ đơn chủ động.", "In 1942 they received.", ("Bị động, sai nghĩa.", "Sai thì.", "Bị động, sai nghĩa.")),
 ("anything|nothing|something|everything", "never + anything.", "never earned anything.", ("Hai lần phủ định.", "Dùng trong khẳng định.", "Sai nghĩa.")),
], """• think much of. • worked. • from one to another. • received. • never … anything.""",
"""Thập niên 1940 báo chí gọi Hedy Lamarr là người phụ nữ đẹp nhất thế giới. Bà không {1} coi trọng điều đó. Người ta kể bà từng nói: “Cô gái nào cũng trông quyến rũ được. Chỉ cần đứng yên và làm mặt ngốc.”

Bà sinh ở Vienna năm 1914, và từ nhỏ đã tháo tung chiếc hộp nhạc để xem nó {2} hoạt động thế nào. Ở Hollywood, ban ngày bà đóng phim. Ban đêm bà ngồi bên chiếc bàn đầy bản vẽ và sáng chế.

Trong chiến tranh bà nghe nói tín hiệu vô tuyến dẫn ngư lôi dễ bị địch chặn. Bà nảy ra ý: tín hiệu nên nhảy từ tần số này sang {3} tần số khác, nhanh đến mức không ai theo kịp. Bạn bà, nhà soạn nhạc George Antheil, biết cách cho mười sáu cây đàn piano chơi cùng nhau, và ông giúp bà làm máy. Năm 1942 họ {4} nhận bằng sáng chế. Hải quân lịch sự cảm ơn rồi cất bản vẽ vào ngăn kéo.

Nhiều năm sau các kĩ sư dùng cùng nguyên lí ấy, và ngày nay những ý tưởng liên quan giúp Bluetooth hoạt động. Bằng sáng chế đã hết hạn từ lâu nên bà chẳng kiếm được {5} gì từ nó. Mãi năm 1997, khi ngoài tám mươi, bà mới nhận giải thưởng. Câu trả lời của bà qua điện thoại rất ngắn: “Cũng đến lúc rồi.”""")

reading = ("""Day 1. The train left Moscow just before midnight. There are four beds in our compartment: Dad, me, and two people who we don't know yet. The lady is called Galina, and she has brought enough food for a football team.

Day 2. Trees. I have never seen so many trees. Every carriage has a big water boiler, and a woman in uniform who looks after it. You can make tea whenever you like. Galina taught me my first Russian word, which means “eat”.

Day 3. We passed a white stone beside the track at the place where Europe ends and Asia begins. I had my camera ready, but the train was going so fast that I have a wonderful photo of a bush.

Day 4. The clocks are confusing. We have already crossed several time zones, and my stomach doesn't know if it's breakfast or supper. The train stopped for half an hour. Old women were selling smoked fish and hot potatoes on the platform. It was minus eighteen, and Dad ran out in his slippers.

Day 5. Lake Baikal! The train follows the shore for hours. It is the deepest lake in the world, and Galina says that it holds about a fifth of all the unfrozen fresh water on the earth's surface. Nobody in our carriage talked. We all just stood at the windows on one side. I was a little worried that the train might fall over.

Day 6. Galina got off early in the morning at a station with no town, only one lamp and an old man with a dog. I pretended to be asleep because I didn't want to cry. She left a jar of jam on my blanket.

Day 7. Vladivostok, after nine thousand two hundred and eighty-nine kilometres. I can see the ocean. The strange thing is the bed in the hotel: it doesn't move, and I can't sleep.""", [
 ask("What do we learn about Galina on the first two days?", "She likes sharing her food.|She is the writer's aunt.|She works on the train.|She speaks no words to anyone.", "Đọc ngày 1, 2.", "enough food for a football team; dạy từ “eat”.", ("Lúc đầu chưa quen.", "Người khác trông nồi nước.", "Trái ý."), "Hai ngày đầu cho biết gì về bà Galina? – Thích mời ăn."),
 ask("What is in the writer's photo from Day 3?", "Only a plant|The white stone|His father|A border guard", "Đọc ngày 3.", "I have a wonderful photo of a bush.", ("Chụp trượt.", "Bài không nói vậy.", "Bài không nói vậy."), "Ảnh ngày 3 chụp được gì? – Một bụi cây."),
 ask("Why is the writer confused on Day 4?", "The time keeps changing.|The train is going back.|There is nothing to eat.|His watch is broken.", "Đọc ngày 4.", "We have already crossed several time zones.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ngày 4 bạn ấy bối rối? – Giờ thay đổi liên tục."),
 ask("Why did the passengers stand on one side of the train?", "To look at the lake|Because it was cold|To balance the train|To say goodbye to Galina", "Đọc ngày 5.", "We all just stood at the windows on one side.", ("Bài không nói vậy.", "Chỉ là câu đùa.", "Đó là ngày 6."), "Vì sao mọi người đứng về một bên? – Để ngắm hồ."),
 ask("Why can't the writer sleep on Day 7?", "He has got used to the movement of the train.|The hotel is too noisy.|He has eaten too much jam.|He is afraid of the ocean.", "Suy luận câu cuối.", "it doesn't move, and I can't sleep.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ngày 7 không ngủ được? – Đã quen tàu lắc."),
], """Nhật kí tàu xuyên Siberia: chi tiết từng ngày, giọng hài.""",
"""Ngày 1. Tàu rời Moscow ngay trước nửa đêm. Khoang có bốn giường: bố, tôi và hai người chưa quen. Bà tên là Galina, mang đồ ăn đủ cho cả đội bóng.

Ngày 2. Cây. Tôi chưa từng thấy nhiều cây đến thế. Toa nào cũng có nồi đun nước to và một cô mặc đồng phục trông nồi. Thích uống trà lúc nào cũng được. Bà Galina dạy tôi từ tiếng Nga đầu tiên, nghĩa là “ăn đi”.

Ngày 3. Chúng tôi qua phiến đá trắng cạnh đường ray, nơi châu Âu hết và châu Á bắt đầu. Máy ảnh đã sẵn sàng, nhưng tàu chạy nhanh đến mức tôi có tấm ảnh tuyệt đẹp chụp một bụi cây.

Ngày 4. Đồng hồ thật rối. Đã qua mấy múi giờ, bụng tôi chẳng biết là bữa sáng hay bữa tối. Tàu dừng nửa tiếng. Các bà cụ bán cá hun khói và khoai nóng trên sân ga. Trời âm mười tám độ, bố chạy ra trong đôi dép lê.

Ngày 5. Hồ Baikal! Tàu chạy dọc bờ hàng giờ. Đó là hồ sâu nhất thế giới, bà Galina bảo nó chứa khoảng một phần năm nước ngọt không đóng băng trên bề mặt Trái Đất. Trong toa không ai nói gì. Tất cả đứng bên cửa sổ một phía. Tôi hơi lo tàu đổ.

Ngày 6. Sáng sớm bà Galina xuống ở một ga không có thị trấn, chỉ có một ngọn đèn và một ông cụ với con chó. Tôi giả vờ ngủ vì không muốn khóc. Bà để lại hũ mứt trên chăn tôi.

Ngày 7. Vladivostok, sau chín nghìn hai trăm tám mươi chín ki-lô-mét. Tôi thấy đại dương. Lạ nhất là chiếc giường khách sạn: nó không chuyển động, và tôi không ngủ được.""")

rws = (
 rw("Khang is too young to vote.", "Khang isn't", "old enough to vote", "adj + enough + to V.", "too young → not old enough.", "Khang chưa đủ tuổi bầu cử."),
 rw("“You should eat more vegetables, Tam,” the doctor said.", "The doctor told", "Tam to eat more vegetables || Tam {that |}{he|she} should eat more vegetables", "tell sb to V.", "You should → told … to eat.", "Bác sĩ bảo Tâm ăn nhiều rau hơn."),
 rw("We began studying English five years ago.", "We have", "{studied|been studying} English for five years", "have V3 for.", "began … ago → have studied for.", "Chúng tôi học tiếng Anh được năm năm."),
 rw("Swimming here is dangerous.", "It is", "dangerous to swim here", "It is + adj + to V.", "Swimming … is → It is … to swim.", "Bơi ở đây nguy hiểm."),
 rw("He speaks better English than I do.", "I don't", "speak English {as|so} well as {he does|him|he} || speak {as|so} good English as {he does|him|he}", "not as … as.", "better than → not as well as.", "Mình nói tiếng Anh không giỏi bằng anh ấy."),
 """• old enough. • told sb to V. • have studied for. • It is … to V. • not as well as.""")

cues = (
 cu("She / delighted / receive / a letter / her old friend.", "She was delighted to receive a letter from her old friend || She is delighted to receive a letter from her old friend", "delighted to V.", "delighted to receive … from.", "Cô ấy rất vui khi nhận thư của bạn cũ."),
 cu("He / learn / Japanese / in order / work / Tokyo.", "He is learning Japanese in order to work in Tokyo || He learnt Japanese in order to work in Tokyo || He learned Japanese in order to work in Tokyo || He learns Japanese in order to work in Tokyo", "in order to V.", "in order to work in.", "Anh ấy học tiếng Nhật để làm việc ở Tokyo."),
 cu("Do / you / mind / turn down / the music?", "Do you mind turning down the music || Do you mind turning the music down", "mind + V-ing.", "mind turning down.", "Bạn vặn nhỏ nhạc được không?"),
 cu("This / be / longest / train journey / I / ever / make.", "This is the longest train journey (that) {I have|I've} ever made", "the + so sánh nhất + hiện tại hoàn thành.", "the longest … I have ever made.", "Đây là chuyến tàu dài nhất mình từng đi."),
 cu("My sister / have / her hair / cut / yesterday.", "My sister had her hair cut yesterday", "have sth V3.", "had her hair cut.", "Hôm qua chị mình đi cắt tóc."),
 """• delighted to V. • in order to. • mind V-ing. • the longest … ever. • have sth V3.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
