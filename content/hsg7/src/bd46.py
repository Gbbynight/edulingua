from kit7 import *

mcq = (
 mc(G, "My uncle has always been interested ___ old coins.", "in|on|with|about", "interested in.", "interested + in.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Chú tôi luôn thích tiền xu cổ."),
 mc(V, "Mr. Quy is a stamp ___. He has thousands of them.", "collector|collection|collect|collective", "collector: người sưu tầm.", "Chỉ người → collector.", ("collection: bộ sưu tập.", "collect là động từ.", "collective: tập thể."), "Ông Quý là người sưu tầm tem. Ông có hàng nghìn con.", ["collector|kəˈlektə(r)|người sưu tầm"]),
 mc(V, "Coal, oil and gas are important natural ___.", "resources|sources|results|services", "natural resources: tài nguyên thiên nhiên.", "Cụm natural resources.", ("source: nguồn.", "result: kết quả.", "service: dịch vụ."), "Than, dầu và khí là tài nguyên thiên nhiên quan trọng.", ["natural resources|ˌnætʃrəl rɪˈsɔːsɪz|tài nguyên thiên nhiên"]),
 mc(G, "This table is made ___ wood from old boats.", "of|by|in|with", "made of: làm bằng (thấy rõ chất liệu).", "made of wood.", ("made by + người.", "made in + nơi.", "Sai giới từ."), "Chiếc bàn này làm bằng gỗ thuyền cũ."),
 mc(G, "Farmers have to work ___ at harvest time.", "hard|hardly|badly|hardness", "work hard: làm việc vất vả.", "work + trạng từ hard.", ("hardly: hầu như không.", "badly: tệ, không hợp nghĩa.", "hardness là danh từ."), "Mùa gặt, nông dân phải làm việc vất vả."),
 mc(V, "More than fifty schools ___ part in the science fair.", "took|made|did|had", "take part in: tham gia.", "took part in.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Hơn năm mươi trường tham gia hội chợ khoa học."),
 mc(G, "The coat was too expensive, so I ___ buy it.", "didn't|wasn't|haven't|don't", "Quá khứ đơn phủ định: didn't + V.", "was → didn't buy.", ("wasn't không đi với V.", "haven't + V3.", "Câu ở quá khứ."), "Chiếc áo khoác quá đắt nên tôi không mua."),
 mc(G, "Kim's parents are very proud ___ her.", "of|on|for|with", "proud of: tự hào về.", "proud + of.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Bố mẹ Kim rất tự hào về bạn ấy."),
 mc(G, "We'll have to walk ___ the bus comes in the next five minutes.", "unless|if|when|because", "unless = if … not.", "Trừ khi xe đến.", ("if làm câu trái nghĩa.", "Trái nghĩa.", "Không hợp nghĩa."), "Chúng ta sẽ phải đi bộ trừ khi xe buýt đến trong năm phút tới."),
 mc(C, "“How far is it from here to the beach?” – “___”", "About two kilometres.|By bus.|Two hours ago.|It's a beautiful beach.", "How far? hỏi khoảng cách.", "About two kilometres.", ("Trả lời How.", "Trả lời When.", "Trả lời What … like."), "“Từ đây ra biển bao xa?” – “Khoảng hai cây số.”"),
 """• interested in. • collector. • natural resources. • made of. • work hard. • take part in. • didn't V. • proud of. • unless. • How far?""")

verbs = (
 vb("The Earth ___ (go) round the Sun once a year.", "goes", "Sự thật → hiện tại đơn.", "The Earth → goes.", "Trái Đất quay quanh Mặt Trời mỗi năm một vòng."),
 vb("My mother ___ (cook) dinner when the guests arrived.", "was cooking || had cooked", "Quá khứ tiếp diễn + when.", "arrived → was cooking.", "Mẹ đang nấu bữa tối thì khách đến."),
 vb("I have never ___ (ride) an elephant.", "ridden", "have never + V3: ride – ridden.", "have never → ridden.", "Tôi chưa bao giờ cưỡi voi."),
 vb("Would you like ___ (come) to my birthday party?", "to come", "would like + to V.", "Would you like → to come.", "Bạn đến dự tiệc sinh nhật mình nhé?"),
 vb("This street ___ (clean) every morning.", "is cleaned", "Bị động hiện tại đơn.", "every morning → is cleaned.", "Con phố này được quét dọn mỗi sáng."),
 """• goes round. • was cooking when. • have never ridden. • would like to V. • is cleaned.""")

wfs = (
 fw("Fast food is ___ if you eat it too often. (HEALTH)", "unhealthy", "health → unhealthy: không lành mạnh.", "Ăn quá nhiều → nghĩa phủ định.", "Đồ ăn nhanh không tốt cho sức khỏe nếu ăn quá thường xuyên.", ["unhealthy|ʌnˈhelθi|không lành mạnh"]),
 fw("The magician waved his hand and the coin ___. (APPEAR)", "disappeared", "appear → disappear; quá khứ đơn.", "waved → disappeared.", "Ảo thuật gia vẫy tay và đồng xu biến mất.", ["disappear|ˌdɪsəˈpɪə(r)|biến mất"]),
 fw("What ___ is your new teacher? – She's Australian. (NATION)", "nationality", "nation → nationality: quốc tịch.", "What + danh từ.", "Cô giáo mới của bạn quốc tịch gì? – Cô là người Úc.", ["nationality|ˌnæʃəˈnæləti|quốc tịch"]),
 fw("You must make a ___ before Friday. (DECIDE)", "decision", "decide → decision; make a decision.", "make a + danh từ.", "Bạn phải quyết định trước thứ Sáu.", ["decision|dɪˈsɪʒn|quyết định"]),
 fw("Women wear ___ clothes at the village festival. (TRADITION)", "traditional", "tradition → traditional: truyền thống.", "tính từ + clothes.", "Phụ nữ mặc trang phục truyền thống trong hội làng.", ["traditional|trəˈdɪʃənl|truyền thống"]),
 """• unhealthy. • disappear. • nationality. • make a decision. • traditional.""")

errors = (
 fix("My cousin [is speaking] three languages fluently.", "speaks|can speak", "Khả năng → hiện tại đơn.", "is speaking → speaks.", "Anh họ tôi nói thạo ba thứ tiếng."),
 fix("He has so [much] toys that he can't play with them all.", "many", "so many + danh từ đếm được số nhiều.", "toys → many.", "Cậu ấy có nhiều đồ chơi đến mức không chơi hết được."),
 fix("There is a good film [in] TV tonight.", "on", "on TV.", "in → on.", "Tối nay có phim hay trên ti-vi."),
 fix("Her hair is [more long] than mine.", "longer", "long → longer.", "more long → longer.", "Tóc cô ấy dài hơn tóc tôi."),
 fix("Do you know the man [which] is standing by the door?", "who|that", "Chỉ người dùng who/that.", "which → who.", "Bạn có biết người đàn ông đứng cạnh cửa không?"),
 """• speaks three languages. • so many. • on TV. • longer than. • the man who.""")

preps = (
 pp("Please write your name ___ capital letters.", "in", "in capital letters: bằng chữ in hoa.", "Cụm in capital letters.", "Hãy viết tên bằng chữ in hoa."),
 pp("My brother goes to work ___ foot.", "on", "on foot: đi bộ.", "Cụm on foot.", "Anh tôi đi bộ đi làm."),
 pp("The shop is ___ the bank and the school.", "between", "between A and B: giữa hai.", "between … and ….", "Cửa hàng ở giữa ngân hàng và trường học."),
 pp("He was late ___ school three times last week.", "for|to", "late for: muộn.", "late for school.", "Tuần trước cậu ấy đi học muộn ba lần."),
 pp("We went for a walk ___ breakfast, and then we came back to eat.", "before", "before: trước.", "Sau đó mới về ăn → before.", "Chúng tôi đi dạo trước bữa sáng rồi về ăn."),
 """• in capital letters • on foot • between … and • late for • before""")

cl = ("""How long can you write with one pencil? If you never stopped, you could draw a line about fifty-five kilometres long! Pencils are cheap and simple, but their story is {1}.

In the 1560s a storm blew down a big tree in the north of England. Under it farmers found a soft black material. They used it {2} their sheep, so that they knew which animals were theirs. It was graphite, but people thought that it was a kind of lead. That is why we still talk about the “lead” in a pencil, although there has never been {3} lead in it.

Graphite was so valuable that guards watched the mine day and night. Because it was soft and dirty, people wrapped it in string or put it {4} two pieces of wood.

And the yellow colour? In the 1890s the best graphite came from near China, where yellow was the colour of kings. A company painted its pencils yellow to show how good they {5}.""", [
 ("surprising|surprised|surprise|surprisingly", "Tính chất → -ing.", "their story is surprising.", ("surprised: người cảm thấy.", "Cần tính từ.", "Cần tính từ.")),
 ("to mark|marking|marked|mark", "use sth to V: dùng để.", "used it to mark their sheep.", ("Cần to V.", "Cần to V.", "Thiếu to.")),
 ("any|no|some|none", "never + any.", "there has never been any lead.", ("Hai lần phủ định.", "some dùng câu khẳng định.", "none là đại từ.")),
 ("between|among|under|through", "between two pieces.", "giữa hai miếng gỗ.", ("among: giữa nhiều.", "Sai nghĩa.", "Sai nghĩa.")),
 ("were|are|have been|was", "Lùi thì theo painted.", "how good they were.", ("Đoạn ở quá khứ.", "Đoạn ở quá khứ.", "they + were.")),
], """• surprising. • use sth to V. • never … any. • between two. • how good they were.""",
"""Bạn viết được bao lâu với một cây bút chì? Nếu không bao giờ dừng, bạn có thể vẽ một đường dài khoảng năm mươi lăm cây số! Bút chì rẻ và đơn giản, nhưng câu chuyện của nó thật {1} bất ngờ.

Những năm 1560, một cơn bão thổi đổ cây lớn ở miền bắc nước Anh. Dưới gốc cây nông dân tìm thấy một chất mềm màu đen. Họ dùng nó {2} để đánh dấu cừu, để biết con nào của mình. Đó là than chì, nhưng người ta tưởng là một loại chì. Vì thế ta vẫn gọi là “ruột chì”, dù trong đó chưa bao giờ có {3} chút chì nào.

Than chì quý đến mức lính gác canh mỏ ngày đêm. Vì nó mềm và bẩn, người ta quấn dây quanh nó hoặc kẹp {4} giữa hai miếng gỗ.

Còn màu vàng? Những năm 1890, than chì tốt nhất đến từ vùng gần Trung Quốc, nơi màu vàng là màu của vua chúa. Một công ty sơn bút chì màu vàng để cho thấy chúng {5} tốt thế nào.""")

reading = ("""Mrs. Tham has driven the number 12 bus for nineteen years. She knows which old man is deaf, which little girl gets off by the blue gate, and which student always forgets his bag.

One foggy morning in January, she noticed that Mr. Dinh was not at his stop. Mr. Dinh was eighty-two and lived alone. Every day he took the bus to the market, bought a newspaper and two buns, and gave one of the buns to her. He had never missed a day, not even at Tet.

Mrs. Tham waited one minute, and then two. Some passengers looked at their watches. “I'm sorry,” she told them, “but something is wrong.” She stopped the engine and asked a young man called Phuc to come with her. They ran down the lane and knocked. There was no answer, but they could hear a radio. Phuc climbed over the wall.

Mr. Dinh was lying in the kitchen. He had fallen the evening before and could not get up. When the ambulance had taken him away, Mrs. Tham went back to her bus. She was twenty-three minutes late, and nobody complained.

Six weeks later the old man was at his stop again, with a stick in one hand and a paper bag in the other. That day there were buns for everyone.""", [
 ask("Why was Mrs. Tham worried?", "Mr. Dinh was not in his usual place.|The fog was too thick.|Her bus had broken down.|A student had lost his bag.", "Đọc đoạn 2.", "Mr. Dinh was not at his stop; He had never missed a day.", ("Sương mù không phải lí do.", "Bài không nói vậy.", "Bài chỉ nói cậu hay quên cặp."), "Vì sao cô Thắm lo lắng? – Ông Định không ở chỗ quen thuộc."),
 ask("How did they get into the house?", "Phuc went over the wall.|They broke a window.|Mr. Dinh opened the door.|A neighbour had a key.", "Tìm Phuc climbed over the wall.", "Phuc climbed over the wall.", ("Bài không nói vậy.", "Ông đang nằm trong bếp.", "Bài không nói vậy."), "Họ vào nhà bằng cách nào? – Phúc trèo tường."),
 ask("When had Mr. Dinh fallen?", "The previous evening|That morning|Two days before|At Tet", "Tìm the evening before.", "He had fallen the evening before.", ("Sáng đó ông được tìm thấy.", "Bài không nói vậy.", "Bài không nói vậy."), "Ông Định ngã khi nào? – Tối hôm trước."),
 ask("How did the passengers feel about being late?", "They understood.|They were angry.|They wanted their money back.|They got off and walked.", "Tìm nobody complained.", "nobody complained.", ("Không ai phàn nàn.", "Bài không nói vậy.", "Bài không nói vậy."), "Hành khách thấy sao khi bị muộn? – Họ thông cảm."),
 ask("Why did Mr. Dinh bring buns for everyone?", "To say thank you|To sell them|Because they were cheap|Because it was Tet", "Suy luận từ đoạn cuối.", "Ông được cứu nhờ chuyến xe ấy nên mang bánh cảm ơn mọi người.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông Định mang bánh cho mọi người? – Để cảm ơn."),
], """Câu chuyện về cô lái xe buýt số 12 và ông Định.""",
"""Cô Thắm lái xe buýt số 12 đã mười chín năm. Cô biết ông cụ nào nặng tai, cô bé nào xuống ở cánh cổng xanh, và cậu học sinh nào luôn quên cặp.

Một buổi sáng mù sương tháng Giêng, cô nhận thấy ông Định không có ở bến. Ông Định tám mươi hai tuổi và sống một mình. Ngày nào ông cũng đi xe buýt ra chợ, mua tờ báo và hai chiếc bánh bao, rồi cho cô một chiếc. Ông chưa từng vắng ngày nào, kể cả Tết.

Cô Thắm đợi một phút, rồi hai phút. Vài hành khách nhìn đồng hồ. “Tôi xin lỗi,” cô nói, “nhưng có chuyện không ổn.” Cô tắt máy và nhờ một thanh niên tên Phúc đi cùng. Họ chạy vào ngõ và gõ cửa. Không ai trả lời, nhưng họ nghe thấy tiếng đài. Phúc trèo qua tường.

Ông Định đang nằm trong bếp. Ông ngã từ tối hôm trước và không dậy được. Khi xe cứu thương đã đưa ông đi, cô Thắm quay lại xe buýt. Cô muộn hai mươi ba phút, và không ai phàn nàn.

Sáu tuần sau ông cụ lại có mặt ở bến, một tay cầm gậy, tay kia cầm túi giấy. Hôm ấy có bánh bao cho tất cả mọi người.""")

rws = (
 rw("The students are cleaning the classroom.", "The classroom", "is being cleaned || is being cleaned by the students", "Bị động hiện tại tiếp diễn.", "are cleaning → is being cleaned.", "Lớp học đang được học sinh dọn dẹp."),
 rw("It's a pity I can't speak Japanese.", "I wish I", "could speak Japanese", "wish + could V: ước trái hiện tại.", "can't → could.", "Ước gì tôi nói được tiếng Nhật."),
 rw("Mai is more hard-working than any other student in her group.", "Mai is", "the most {hard-working|hardworking} {student |}in her group || the {hardest-working|hardest working} {student |}in her group", "Hơn mọi người khác = so sánh nhất.", "→ the most hard-working.", "Mai chăm nhất nhóm."),
 rw("We didn't go sailing because the wind was too strong.", "The wind was too strong", "for us to go sailing", "too + adj + for sb + to V.", "→ too strong for us to go.", "Gió quá mạnh nên chúng tôi không đi thuyền buồm được."),
 rw("“Bring me some water, please,” the sick man said to the nurse.", "The sick man asked the nurse", "to bring him some water", "ask sb to V; me → him.", "Bring me → to bring him.", "Người bệnh nhờ y tá mang nước."),
 """• is being cleaned. • I wish I could. • the most hard-working. • too … for sb to V. • ask sb to V.""")

cues = (
 cu("Which / subject / you / like / best / school?", "Which subject do you like best at school", "Which + N + do you like best?", "do you like best at school.", "Ở trường bạn thích môn nào nhất?"),
 cu("My family / live / the countryside / before / we / move / the city.", "My family {lived|had lived} in the countryside before we moved to the city", "before + quá khứ đơn; in the countryside.", "lived … before we moved to.", "Gia đình tôi sống ở quê trước khi chuyển lên thành phố."),
 cu("He / be / such / kind man / everyone / like / him.", "He is such a kind man that everyone likes him || He was such a kind man that everyone liked him", "such a + adj + N + that.", "such a kind man that.", "Ông ấy tốt bụng đến mức ai cũng quý."),
 cu("Learning / English / be / not / as / difficult / I / think.", "Learning English {is not|isn't} as difficult as I thought || Learning English {is not|isn't} as difficult as I think", "not as + adj + as.", "isn't as difficult as.", "Học tiếng Anh không khó như tôi nghĩ."),
 cu("Remember / turn off / lights / before / leave / the room.", "Remember to turn off the lights before {leaving|you leave} the room || Remember to turn the lights off before {leaving|you leave} the room || Remember to turn off {all the |}lights before {leaving|you leave} the room", "remember to V; before + V-ing.", "Remember to turn off … before leaving.", "Nhớ tắt đèn trước khi rời phòng."),
 """• Which … like best. • lived before we moved. • such a … that. • not as … as. • remember to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
