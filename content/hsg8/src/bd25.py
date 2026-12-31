from kit8 import *

mcq = (
 mc(V, "The Internet is now the main ___ of information for most students.", "source|course|resource of|cause", "source of information: nguồn thông tin.", "source of information.", ("course: khóa học.", "resource: tài nguyên, thừa of.", "cause: nguyên nhân."), "Internet nay là nguồn thông tin chính của phần lớn học sinh."),
 mc(V, "Our group must ___ a new idea before Friday's competition.", "come up with|come across to|put up with|get on with", "come up with: nghĩ ra.", "nghĩ ra ý tưởng.", ("Sai cụm.", "put up with: chịu đựng.", "get on with: hòa thuận, tiếp tục."), "Nhóm mình phải nghĩ ra ý tưởng mới trước cuộc thi thứ Sáu."),
 mc(G, "Would it be ___ for you to come half an hour earlier?", "possible|able|probable that|capable", "Would it be possible for sb to V?", "possible for you to come.", ("Người mới able to.", "Thừa that.", "capable of."), "Bạn đến sớm hơn nửa tiếng được không?"),
 mc(V, "Her company does ___ with several countries in Asia.", "business|economy|trade fair|money", "do business with: làm ăn với.", "Cụm do business with.", ("economy: nền kinh tế.", "trade fair: hội chợ.", "Sai cụm."), "Công ty của cô ấy làm ăn với vài nước châu Á."),
 mc(V, "The long ___ of the clock shows the minutes.", "hand|finger|arm|leg", "hand (of a clock): kim đồng hồ.", "the hand of a clock.", ("finger: ngón tay.", "arm: cánh tay.", "leg: chân."), "Kim dài của đồng hồ chỉ phút."),
 mc(V, "The question of the school uniform was ___ at the meeting last night.", "raised|risen|rose|arisen", "raise a question: nêu vấn đề.", "Bị động của ngoại động từ raise.", ("rise không có tân ngữ.", "Quá khứ của rise.", "arise không dùng bị động."), "Vấn đề đồng phục được nêu ra ở cuộc họp tối qua."),
 mc(G, "I know everyone here ___ from the girl by the window.", "apart|except|beside|other", "apart from: ngoại trừ.", "apart + from.", ("except không đi với from.", "Sai cụm.", "other than."), "Mình biết mọi người ở đây trừ bạn gái bên cửa sổ."),
 mc(V, "Half of our class went ___ with flu last week.", "down|out|off|over", "go down with: mắc bệnh.", "went down with flu.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Tuần trước nửa lớp mình bị cúm."),
 mc(V, "Wait, don't tell me! The answer is on the ___ of my tongue.", "tip|top|end|edge", "on the tip of my tongue: sắp nhớ ra.", "Thành ngữ tip of my tongue.", ("Sai thành ngữ.", "Sai thành ngữ.", "Sai thành ngữ."), "Khoan, đừng nói! Mình sắp nhớ ra câu trả lời rồi."),
 mc(C, "“I've got my driving test tomorrow.” – “___”", "Good luck!|Well done!|Never mind.|Cheers for that.", "Chúc trước kì thi: Good luck!", "Chúc may mắn.", ("Khen sau khi làm xong.", "An ủi khi có chuyện.", "Lời cảm ơn."), "“Mai mình thi lấy bằng lái.” – “Chúc may mắn!”"),
 """• source of information. • come up with. • possible for sb to V. • do business with. • hand of a clock. • raise a question. • apart from. • go down with. • tip of my tongue.""")

verbs = (
 vb("Lan was the last person ___ (hear) about the change of plan.", "to hear", "the last + N + to V.", "the last person to hear.", "Lan là người cuối cùng nghe về thay đổi kế hoạch."),
 vb("My father objects to people ___ (call) him after ten o'clock.", "calling", "object to sb + V-ing.", "objects to people calling.", "Bố tôi không thích người khác gọi điện sau mười giờ."),
 vb("This old bicycle isn't worth ___ (repair).", "repairing", "be worth + V-ing.", "worth → repairing.", "Chiếc xe đạp cũ này không đáng sửa."),
 vb("The painting is thought ___ (steal) last Saturday night.", "to have been stolen", "be thought + to have been V3.", "Việc đã xảy ra, bị động.", "Người ta cho rằng bức tranh bị lấy trộm tối thứ Bảy tuần trước."),
 vb("I'd rather you ___ (not / tell) anyone about this.", "didn't tell || did not tell", "I'd rather sb + quá khứ đơn.", "I'd rather you didn't tell.", "Mình mong bạn đừng kể với ai chuyện này."),
 """• the last … to V. • object to V-ing. • worth V-ing. • to have been stolen. • I'd rather you didn't.""")

wfs = (
 fw("An ___ teacher knows how to keep a class quiet. (EXPERIENCE)", "experienced", "experience → experienced: có kinh nghiệm.", "An + tính từ + danh từ.", "Giáo viên giàu kinh nghiệm biết cách giữ lớp trật tự.", ["experienced|ɪkˈspɪəriənst|có kinh nghiệm"]),
 fw("The twins look ___ alike. (REMARK)", "remarkably", "remark → remarkably: đáng kinh ngạc.", "Trạng từ bổ nghĩa cho alike.", "Cặp song sinh trông giống nhau lạ thường.", ["remarkably|rɪˈmɑːkəbli|đáng chú ý"]),
 fw("He sat ___ on the bench and waited for the results. (NERVE)", "nervously", "nerve → nervously: lo lắng.", "sat + trạng từ.", "Cậu ấy ngồi lo lắng trên ghế chờ kết quả.", ["nervously|ˈnɜːvəsli|một cách lo lắng"]),
 fw("They cut ticket prices to ___ more young people to the theatre. (ATTRACTION)", "attract", "attraction → attract: thu hút.", "to + V.", "Họ giảm giá vé để thu hút thêm người trẻ đến nhà hát.", ["attract|əˈtrækt|thu hút"]),
 fw("Smoking is ___ to your lungs. (HARM)", "harmful", "harm → harmful: có hại.", "be + tính từ + to.", "Hút thuốc có hại cho phổi.", ["harmful|ˈhɑːmfl|có hại"]),
 """• experienced. • remarkably. • nervously. • attract. • harmful.""")

errors = (
 fix("It was [so] bad weather that the match was cancelled.", "such", "such + (adj) + N + that.", "weather là danh từ → such.", "Thời tiết xấu đến mức trận đấu bị hủy."),
 fix("Only by working together [we can] finish on time.", "can we", "Only by … + đảo ngữ.", "we can → can we.", "Chỉ khi làm cùng nhau ta mới xong đúng giờ."),
 fix("No matter [what] clever you are, you must check your work.", "how", "No matter how + tính từ.", "what → how.", "Dù bạn giỏi đến đâu cũng phải soát lại bài."),
 fix("The hotel [where] we booked has a swimming pool.", "which|that", "book sth → which/that.", "where → which.", "Khách sạn chúng tôi đặt có hồ bơi."),
 fix("If I were you, I would ask her [firstly] before using her computer.", "first", "ask first: hỏi trước.", "firstly: thứ nhất (liệt kê).", "Nếu là bạn, mình sẽ hỏi bạn ấy trước khi dùng máy tính."),
 """• such bad weather. • Only by … can we. • no matter how. • which/that. • ask first.""")

preps = (
 pp("The mother took the baby ___ her arms and smiled.", "in|into", "take sb in one's arms: ôm vào lòng.", "in her arms.", "Người mẹ bế em bé vào lòng và mỉm cười."),
 pp("The new library blends in well ___ the old houses around it.", "with", "blend in with: hài hòa với.", "blend in + with.", "Thư viện mới hài hòa với những ngôi nhà cổ xung quanh."),
 pp("He is thinking ___ giving up his job in the city.", "of|about", "think of/about V-ing.", "thinking + of.", "Anh ấy đang nghĩ đến việc bỏ công việc ở thành phố."),
 pp("There is something wrong ___ my phone. The screen keeps going black.", "with", "something wrong with.", "wrong + with.", "Điện thoại mình bị sao ấy. Màn hình cứ tối đi."),
 pp("I was surprised ___ the number of people at the concert.", "at|by", "surprised at/by.", "surprised + at.", "Tôi ngạc nhiên vì số người ở buổi hòa nhạc."),
 """• in her arms. • blend in with. • think of. • wrong with. • surprised at.""")

cl = ("""Every year on 21 June the people of Siglufjörður in Iceland do not go to bed. The sun goes down for only a few minutes, and it is {1} light at midnight that you can read a newspaper outside.

It sounds wonderful, but not everybody enjoys it. Visitors often complain that they cannot sleep, so most hotels {2} thick black curtains. Farmers have the opposite problem: they forget to stop. “Last summer I was cutting grass,” one of them told me, “and I thought it was about seven in the evening. Then my neighbour shouted {3} me. It was half past one!”

In December the town pays for the light it has borrowed. For seventy-four days the sun does not rise {4} the mountains at all. Children go to school with small lights on their coats. When the sun comes back at the end of January, the children sing on the church steps, and {5} family eats special pancakes. They are round and yellow, of course.""", [
 ("so", "so + adj + that.", "so light that you can read."),
 ("have|provide|offer|use|supply", "have thick curtains: có rèm dày.", "hotels have thick black curtains."),
 ("at|to", "shout at/to sb.", "shouted at/to me."),
 ("above|over", "rise above: lên khỏi.", "above the mountains."),
 ("every|each", "every/each + N số ít.", "every family eats."),
], """• so … that. • have. • shout at. • above. • every + N số ít.""",
"""Mỗi năm vào ngày 21 tháng 6, người dân Siglufjörður ở Iceland không đi ngủ. Mặt trời chỉ lặn vài phút, và nửa đêm trời {1} sáng đến mức có thể đọc báo ngoài trời.

Nghe thật tuyệt, nhưng không phải ai cũng thích. Du khách hay than không ngủ được, nên phần lớn khách sạn {2} có rèm đen dày. Nông dân thì ngược lại: họ quên dừng tay. “Hè năm ngoái tôi đang cắt cỏ,” một người kể, “và tưởng mới bảy giờ tối. Rồi ông hàng xóm {3} hét gọi tôi. Đã một rưỡi sáng!”

Tháng Mười hai thị trấn trả lại ánh sáng đã vay. Suốt bảy mươi tư ngày mặt trời không hề lên {4} khỏi dãy núi. Trẻ em đến trường với đèn nhỏ gắn trên áo. Khi mặt trời trở lại vào cuối tháng Giêng, bọn trẻ hát trên bậc thềm nhà thờ, và {5} mỗi gia đình ăn bánh kếp đặc biệt. Tất nhiên là bánh tròn và vàng.""")

reading = ("""Dear Aunt Linh,

You asked me to be honest about my new school, so I will be.

I hated the first week. The building is so big that I got lost four times, and once I sat through ten minutes of a chemistry lesson for grade eleven before anybody noticed. At lunch I ate alone and pretended to read my phone. It had no battery.

Things changed because of a broken shoe. On the second Tuesday the sole of my left trainer came off in the middle of the basketball court. Everybody laughed, and I wanted to disappear. Then a girl called Tra My took off one of her own shoes and threw it to me. “Now we've both got one,” she said. “Let's play.” We hopped around like two chickens and lost by thirty points, and I haven't eaten alone since.

The lessons are harder than at my old school. I got four out of ten for my first maths test, and I didn't tell Mum until Sunday. She wasn't angry. She just asked who could help me. It turns out that Tra My is terrible at English and brilliant at maths, so now we meet every Thursday at the library and exchange homework problems. We explain, we don't copy. (I know you were going to ask.)

I still miss my old friends, but it doesn't hurt as much. Please come and see us in the holidays. I'll show you the basketball court.

Love,
Bao Chau

P.S. Thank you for the money. I bought new shoes. Two of them.""", [
 ask("What happened during a chemistry lesson?", "Bao Chau was in the wrong room.|Bao Chau broke something.|Bao Chau fell asleep.|Bao Chau met Tra My.", "Đọc đoạn 2.", "I sat through ten minutes of a chemistry lesson for grade eleven.", ("Bài không nói vậy.", "Bài không nói vậy.", "Gặp ở sân bóng rổ."), "Chuyện gì xảy ra trong giờ Hóa? – Vào nhầm phòng."),
 ask("Why did Bao Chau look at the phone at lunch?", "To hide that nobody was there to talk to|To read a message from Aunt Linh|To check the battery|To find the way", "Suy luận: máy hết pin.", "pretended to read my phone. It had no battery.", ("Máy hết pin.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Bảo Châu nhìn điện thoại lúc ăn trưa? – Để giấu việc không có ai nói chuyện."),
 ask("How did Tra My help on the basketball court?", "She lent one of her shoes.|She repaired the trainer.|She called the teacher.|She won the game.", "Đọc đoạn 3.", "took off one of her own shoes and threw it to me.", ("Bài không nói vậy.", "Bài không nói vậy.", "Hai bạn thua."), "Trà My giúp thế nào? – Cho mượn một chiếc giày."),
 ask("What do the two friends do on Thursdays?", "They teach each other.|They copy each other's homework.|They play basketball.|They have an English test.", "Đọc đoạn 4.", "We explain, we don't copy.", ("Thư nói không chép.", "Bài không nói vậy.", "Bài không nói vậy."), "Thứ Năm hai bạn làm gì? – Dạy lẫn nhau."),
 ask("How does Bao Chau feel about the school now?", "Better than in the first week|Worse than before|As lonely as at the beginning|Angry with everybody", "Suy luận từ cả bức thư.", "I still miss my old friends, but it doesn't hurt as much.", ("Trái ý.", "Nay đã có bạn.", "Bài không nói vậy."), "Giờ Bảo Châu thấy trường thế nào? – Tốt hơn tuần đầu."),
], """Thư kể về trường mới: chi tiết, suy luận, cảm xúc.""",
"""Cô Linh yêu quý,

Cô bảo cháu nói thật về trường mới, nên cháu sẽ nói thật.

Cháu ghét tuần đầu tiên. Trường rộng đến mức cháu lạc bốn lần, có lần ngồi mười phút trong tiết Hóa lớp mười một mới có người phát hiện. Giờ ăn trưa cháu ngồi một mình và giả vờ đọc điện thoại. Máy hết pin.

Mọi chuyện thay đổi nhờ một chiếc giày hỏng. Thứ Ba tuần thứ hai, đế giày trái của cháu bong ra giữa sân bóng rổ. Mọi người cười, cháu chỉ muốn biến mất. Rồi một bạn nữ tên Trà My cởi một chiếc giày của mình ném cho cháu. “Giờ mỗi đứa một chiếc,” bạn ấy nói. “Chơi thôi.” Hai đứa nhảy lò cò như hai con gà, thua ba mươi điểm, và từ đó cháu không ăn trưa một mình nữa.

Bài vở khó hơn trường cũ. Bài kiểm tra toán đầu tiên cháu được bốn điểm, mãi đến Chủ nhật mới dám nói với mẹ. Mẹ không giận. Mẹ chỉ hỏi ai có thể giúp cháu. Hóa ra Trà My rất kém tiếng Anh nhưng giỏi toán tuyệt vời, nên giờ thứ Năm nào hai đứa cũng gặp ở thư viện để trao đổi bài khó. Bọn cháu giảng cho nhau chứ không chép. (Cháu biết cô định hỏi mà.)

Cháu vẫn nhớ bạn cũ, nhưng không còn buồn như trước. Kì nghỉ cô đến chơi nhé. Cháu sẽ dẫn cô xem sân bóng rổ.

Thương cô,
Bảo Châu

Tái bút: Cảm ơn cô đã cho tiền. Cháu mua giày mới rồi. Hai chiếc.""")

rws = (
 rw("Although he is very intelligent, he should be careful about this.", "No matter", "how intelligent he {may be|is }, he should be careful about this", "No matter how + adj.", "Although … very → No matter how.", "Dù thông minh đến đâu cậu ấy cũng nên cẩn thận việc này."),
 rw("People think that the thieves took the car.", "The car is thought", "to have been taken by the thieves", "be thought to have been V3.", "took → to have been taken.", "Người ta cho rằng bọn trộm đã lấy chiếc xe."),
 rw("I don't like it when people laugh at me.", "I object to", "being laughed at || people laughing at me || being laughed at by people", "object to being V3.", "people laugh at me → being laughed at.", "Tôi không thích bị cười nhạo."),
 rw("The lesson was so interesting that nobody heard the bell.", "It was", "such an interesting lesson that nobody heard the bell", "such a/an + adj + N + that.", "so + adj → such an … lesson.", "Tiết học hay đến mức không ai nghe thấy chuông."),
 rw("You can only pass the exam if you study hard.", "Only by", "studying hard can you pass the exam", "Only by V-ing + đảo ngữ.", "→ Only by studying … can you.", "Chỉ khi học chăm bạn mới đỗ."),
 """• No matter how. • to have been V3. • object to being V3. • such an. • Only by … can.""")

cues = (
 cu("The price / winter clothes / usually / drop / the end / winter.", "The price of winter clothes usually drops at the end of winter", "price số ít; at the end of.", "The price … drops at the end of.", "Giá quần áo mùa đông thường giảm vào cuối đông."),
 cu("She / quit / her job / last month / because / it / be / too / stressful.", "She quit her job last month because it was too stressful", "quit – quit – quit.", "quit … was.", "Tháng trước cô ấy nghỉ việc vì quá căng thẳng."),
 cu("Smile / happily, / the boy / open / his present.", "Smiling happily, the boy opened his present", "V-ing chỉ hành động đồng thời.", "Smiling …, … opened.", "Cậu bé mỉm cười hạnh phúc mở quà."),
 cu("The school / raise / more money / than / its target / two thousand dollars.", "The school {raised|has raised} more money than its target of two thousand dollars", "target of + số tiền.", "raised more … than its target of.", "Trường quyên được nhiều hơn mục tiêu hai nghìn đô la."),
 cu("Who / be / the first person / reach / the South Pole?", "Who was the first person to reach the South Pole", "the first + N + to V.", "the first person to reach.", "Ai là người đầu tiên đến Nam Cực?"),
 """• at the end of. • quit. • V-ing đầu câu. • target of. • the first … to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
