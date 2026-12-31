from kit7 import *

mcq = (
 mc(V, "Phuong is very ___. She enjoys talking to people and going to parties.", "sociable|social|shy|selfish", "sociable: hòa đồng.", "Thích trò chuyện, dự tiệc.", ("social: thuộc xã hội.", "shy: nhút nhát.", "selfish: ích kỉ."), "Phương rất hòa đồng. Bạn ấy thích trò chuyện và đi dự tiệc.", ["sociable|ˈsəʊʃəbl|hòa đồng"]),
 mc(G, "You can ___ me by phone until ten o'clock.", "reach|arrive|come|go", "reach sb by phone: liên lạc.", "reach me by phone.", ("arrive không có tân ngữ.", "Sai cấu trúc.", "Sai cấu trúc."), "Bạn có thể liên lạc với mình qua điện thoại đến mười giờ."),
 mc(G, "The new girl has ___ hair.", "long curly brown|brown curly long|curly brown long|brown long curly", "Trật tự: kích cỡ, hình dáng, màu.", "long – curly – brown.", ("Sai trật tự.", "Sai trật tự.", "Màu đứng sau cùng."), "Bạn gái mới có mái tóc nâu xoăn dài."),
 mc(V, "Students can get a ten per cent ___ on tickets if they show their cards.", "discount|account|amount|money", "discount: giảm giá.", "ten per cent discount.", ("account: tài khoản.", "amount: số lượng.", "money: tiền."), "Học sinh được giảm mười phần trăm giá vé nếu xuất trình thẻ.", ["discount|ˈdɪskaʊnt|giảm giá"]),
 mc(G, "Nobody phoned while I was out, ___?", "did they|didn't they|did he|was it", "Nobody → đuôi khẳng định với they.", "phoned → did they.", ("Nobody đã phủ định.", "Nobody thay bằng they.", "Sai trợ động từ."), "Lúc tôi ra ngoài không ai gọi, đúng không?"),
 mc(G, "The twins look so alike that I can't tell one from ___.", "the other|another|others|other", "one … the other: trong hai.", "Có hai người → the other.", ("another: một cái khác.", "others số nhiều.", "Thiếu the."), "Cặp sinh đôi giống nhau đến mức tôi không phân biệt được."),
 mc(G, "Grandma taught me ___ to make spring rolls.", "how|what|which|who", "how to V: cách làm.", "how to make.", ("Không hợp nghĩa.", "which cần danh từ.", "Không hợp nghĩa."), "Bà dạy tôi cách làm nem rán."),
 mc(G, "The baby is sleeping, so please speak ___.", "more quietly|more quiet|quiet|quietest", "speak + trạng từ.", "more quietly: khẽ hơn.", ("Cần trạng từ.", "Cần trạng từ.", "Cần trạng từ."), "Em bé đang ngủ, xin nói khẽ hơn."),
 mc(V, "The bus ran ___ of petrol in the middle of the forest.", "out|off|away|over", "run out of: hết.", "ran out of petrol.", ("run off: chạy mất.", "run away: chạy trốn.", "run over: cán."), "Xe buýt hết xăng giữa rừng."),
 mc(C, "“What does your brother look like?” – “___”", "He's tall and thin.|He likes football.|He's fine, thank you.|He looks at the sky.", "look like? hỏi ngoại hình.", "tall and thin.", ("Trả lời What … like (thích).", "Trả lời How is he.", "Không hợp nghĩa."), "“Anh trai bạn trông thế nào?” – “Anh ấy cao và gầy.”"),
 """• sociable. • reach by phone. • long curly brown. • discount. • Nobody …, did they? • one … the other. • how to V. • speak more quietly. • run out of. • look like?""")

verbs = (
 vb("The old theatre ___ (pull) down next year.", "will be pulled || is going to be pulled || is being pulled", "Bị động tương lai: will be V3.", "next year → will be pulled.", "Năm sau nhà hát cũ sẽ bị phá."),
 vb("I'm sorry, but I ___ (not / have) time to talk now.", "don't have || do not have || haven't got || have not got", "have chỉ sở hữu → hiện tại đơn.", "now, nhưng have không dùng tiếp diễn.", "Xin lỗi, giờ mình không có thời gian nói chuyện."),
 vb("After she ___ (lock) the door, she went to bed.", "had locked || locked", "After + quá khứ hoàn thành.", "went → had locked.", "Sau khi khóa cửa, cô ấy đi ngủ."),
 vb("Hoang doesn't mind ___ (help) his sister with her maths.", "helping", "mind + V-ing.", "doesn't mind → helping.", "Hoàng không ngại giúp em học toán."),
 vb("I saw a snake while I ___ (walk) in the woods.", "was walking", "while + quá khứ tiếp diễn.", "saw → was walking.", "Tôi thấy con rắn khi đang đi trong rừng."),
 """• will be pulled. • don't have. • After had V3. • mind V-ing. • was walking.""")

wfs = (
 fw("Nobody believed the boy, but he was telling the ___. (TRUE)", "truth", "true → truth: sự thật.", "tell the + danh từ.", "Không ai tin cậu bé, nhưng cậu nói thật.", ["truth|truːθ|sự thật"]),
 fw("Penguins are birds, but they are ___ to fly. (ABLE)", "unable", "able → unable: không thể.", "but → nghĩa phủ định.", "Chim cánh cụt là chim nhưng không bay được.", ["unable|ʌnˈeɪbl|không thể"]),
 fw("Thank you for your letter of ___. (INVITE)", "invitation", "invite → invitation: lời mời.", "letter of + danh từ.", "Cảm ơn thư mời của bạn.", ["invitation|ˌɪnvɪˈteɪʃn|lời mời"]),
 fw("My sister works as a ___ for a newspaper. (JOURNAL)", "journalist", "journal → journalist: nhà báo.", "as a + danh từ chỉ người.", "Chị tôi là nhà báo.", ["journalist|ˈdʒɜːnəlɪst|nhà báo"]),
 fw("The exam was ___ easy; everyone passed. (SURPRISE)", "surprisingly", "surprise → surprisingly: đáng ngạc nhiên.", "trạng từ + tính từ.", "Bài thi dễ đến bất ngờ; ai cũng đỗ.", ["surprisingly|səˈpraɪzɪŋli|đáng ngạc nhiên"]),
 """• true → truth. • unable. • invitation. • journalist. • surprisingly.""")

errors = (
 fix("My brother has [play] the violin since he was five.", "played|been playing", "has + V3.", "play → played.", "Anh tôi chơi vĩ cầm từ năm tuổi."),
 fix("Neither my mother [or] my father can drive.", "nor", "Neither … nor.", "or → nor.", "Cả bố và mẹ tôi đều không biết lái xe."),
 fix("We enjoyed [us] very much at the party.", "ourselves", "enjoy oneself: vui vẻ.", "us → ourselves.", "Chúng tôi rất vui ở bữa tiệc."),
 fix("There are [thousand] of birds on this island.", "thousands", "thousands of: hàng nghìn.", "thousand of → thousands of.", "Trên đảo này có hàng nghìn con chim."),
 fix("I'd rather [to stay] at home tonight.", "stay", "would rather + V.", "to stay → stay.", "Tối nay tôi thích ở nhà hơn."),
 """• has played. • Neither … nor. • enjoy ourselves. • thousands of. • 'd rather V.""")

preps = (
 pp("I met an old friend ___ my way home from school.", "on", "on one's way home.", "on my way home.", "Trên đường đi học về tôi gặp bạn cũ."),
 pp("This song reminds me ___ my childhood.", "of", "remind sb of.", "reminds me of.", "Bài hát này làm tôi nhớ tuổi thơ."),
 pp("The ball rolled ___ the table, and I had to lie down to get it.", "under|beneath|underneath|below", "under: dưới.", "Phải nằm xuống để lấy → under.", "Quả bóng lăn xuống gầm bàn, tôi phải nằm xuống lấy."),
 pp("The meeting lasted ___ two hours.", "for|about|over|around", "for + khoảng thời gian.", "two hours → for.", "Cuộc họp kéo dài hai tiếng."),
 pp("We are all ___ favour of a longer break.", "in", "in favour of: ủng hộ.", "Cụm in favour of.", "Tất cả chúng tôi ủng hộ giờ nghỉ dài hơn."),
 """• on my way home • remind of • under • for two hours • in favour of""")

cl = ("""Giraffes are the tallest animals on land. A baby giraffe is already taller than most men when it is born, and it falls nearly two metres to the ground, because its mother gives birth standing {1}. Less than an hour later it can walk.

You may think that such a long neck must have many bones. In fact, it has only seven, exactly the {2} number as yours. Each bone, however, is as long as a man's lower arm.

A long neck is useful for eating leaves from high trees, but drinking is a problem. A giraffe has to {3} its front legs wide apart to reach the water, and in that position it is easy for a lion to catch it. Luckily, it gets most of its water from leaves, so it needs to drink only once {4} two or three days.

Giraffes hardly ever lie down. They sleep for {5} two hours a day, often for only five minutes at a time.""", [
 ("up|upright", "stand up: đứng.", "gives birth standing up."),
 ("same", "the same … as.", "the same number as yours."),
 ("spread|keep|put|open|move|place|stand", "spread … apart: dạng ra.", "spread its front legs wide apart."),
 ("every|in", "once every two or three days.", "cứ hai, ba ngày một lần."),
 ("about|almost|approximately|only|around|just|roughly|nearly|under", "about + số lượng.", "about two hours a day."),
], """• stand up. • the same … as. • spread … apart. • once every. • about two hours.""",
"""Hươu cao cổ là loài vật cao nhất trên cạn. Hươu con mới sinh đã cao hơn hầu hết đàn ông, và nó rơi từ độ cao gần hai mét xuống đất, vì mẹ nó {1} đứng khi sinh. Chưa đầy một tiếng sau nó đi được.

Bạn có thể nghĩ cái cổ dài thế phải có nhiều xương. Thật ra nó chỉ có bảy đốt, đúng {2} bằng số đốt của bạn. Tuy nhiên mỗi đốt dài bằng cẳng tay đàn ông.

Cổ dài có ích khi ăn lá cây cao, nhưng uống nước là cả vấn đề. Hươu phải {3} dạng rộng hai chân trước để với tới nước, và ở tư thế ấy sư tử dễ bắt nó. May là nó lấy phần lớn nước từ lá cây, nên {4} cứ hai, ba ngày mới cần uống một lần.

Hươu cao cổ hầu như không nằm. Chúng ngủ {5} khoảng hai tiếng mỗi ngày, thường mỗi lần chỉ năm phút.""")

reading = ("""Dear Editor,

I read your article about teenagers and mobile phones, and I would like to tell you what happened in our house.

Last summer our family of five decided to live without screens for one week. Nobody was forced to do it. It was my little brother's idea: he had counted, and on Sunday evening there were seven screens on in our flat, and nobody was talking.

We put everything into a rice basket and tied it shut. The first two days were awful. My mother got lost on her way to a new shop. I did not know what time it was, because I had always looked at my phone. My sister walked round the kitchen like a tiger.

On the third day it rained, and Dad found a box of old photographs. We sat on the floor until midnight while he told us about each of them. On the fifth day we learnt a card game from the family next door. We had lived beside them for six years and did not know their names.

On Sunday we opened the basket. I had 214 messages. I read them all in twenty minutes, and only three were important.

We did not give up our phones for ever. But now the basket stands by the door, and from seven to nine every evening it is full.

Yours sincerely,
Nguyen Thu Ha, 13""", [
 ask("Whose idea was the week without screens?", "Ha's younger brother's|Ha's mother's|The editor's|The neighbours'", "Tìm my little brother's idea.", "It was my little brother's idea.", ("Mẹ bị lạc đường.", "Người nhận thư.", "Họ dạy trò chơi bài."), "Tuần không màn hình là ý của ai? – Em trai của Hà."),
 ask("Why was the first part of the week difficult?", "They depended on their phones for many things.|It rained every day.|They quarrelled with the neighbours.|They had nothing to eat.", "Đọc đoạn 3.", "Mẹ lạc đường, Hà không biết giờ.", ("Ngày thứ ba mới mưa.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao mấy ngày đầu khó khăn? – Họ phụ thuộc điện thoại trong nhiều việc."),
 ask("What did they do on the rainy day?", "They looked at family pictures.|They learnt a card game.|They opened the basket.|They went shopping.", "Tìm On the third day it rained.", "Dad found a box of old photographs.", ("Đó là ngày thứ năm.", "Đó là Chủ nhật.", "Bài không nói vậy."), "Ngày mưa họ làm gì? – Xem ảnh gia đình."),
 ask("What did Ha discover about her messages?", "Very few of them mattered.|They had all disappeared.|They took a week to read.|They were from her neighbours.", "Tìm only three were important.", "214 messages … only three were important.", ("Hà có 214 tin.", "Hà đọc trong hai mươi phút.", "Bài không nói vậy."), "Hà nhận ra điều gì về tin nhắn? – Rất ít tin quan trọng."),
 ask("What does the family do now?", "They put their phones away for two hours each evening.|They never use phones.|They use the basket for rice.|They write to the newspaper every week.", "Đọc đoạn cuối.", "from seven to nine every evening it is full.", ("We did not give up our phones for ever.", "Giỏ đựng điện thoại.", "Bài không nói vậy."), "Giờ gia đình làm gì? – Mỗi tối cất điện thoại hai tiếng."),
], """Thư bạn đọc kể về một tuần không màn hình.""",
"""Kính gửi Ban biên tập,

Cháu đã đọc bài báo về thanh thiếu niên và điện thoại di động, và muốn kể chuyện xảy ra ở nhà cháu.

Hè năm ngoái, gia đình năm người của cháu quyết định sống một tuần không màn hình. Không ai bị ép. Đó là ý của em trai cháu: em đếm thấy tối Chủ nhật trong nhà có bảy màn hình đang bật mà không ai nói chuyện.

Nhà cháu bỏ hết vào một chiếc thúng đựng gạo rồi buộc lại. Hai ngày đầu thật kinh khủng. Mẹ cháu lạc đường khi đến một cửa hàng mới. Cháu không biết mấy giờ, vì xưa nay cháu toàn xem điện thoại. Chị cháu đi quanh bếp như con hổ.

Ngày thứ ba trời mưa, và bố tìm thấy một hộp ảnh cũ. Cả nhà ngồi trên sàn đến nửa đêm nghe bố kể về từng tấm. Ngày thứ năm nhà cháu học một trò chơi bài từ gia đình bên cạnh. Nhà cháu sống cạnh họ sáu năm mà không biết tên.

Chủ nhật nhà cháu mở thúng. Cháu có 214 tin nhắn. Cháu đọc hết trong hai mươi phút, và chỉ ba tin quan trọng.

Nhà cháu không bỏ điện thoại mãi mãi. Nhưng giờ chiếc thúng để cạnh cửa, và từ bảy đến chín giờ mỗi tối nó đầy.

Trân trọng,
Nguyễn Thu Hà, 13 tuổi""")

rws = (
 rw("My father started driving a lorry when he was twenty.", "My father has", "{driven|been driving} a lorry since he was twenty", "started when = has V3 since.", "→ has driven since.", "Bố tôi lái xe tải từ năm hai mươi tuổi."),
 rw("Is there a park in your town?", "Does your town", "have a park", "There is = have.", "→ Does your town have.", "Thị trấn của bạn có công viên không?"),
 rw("Jack couldn't sleep because of the noise.", "The noise prevented", "Jack from sleeping || Jack sleeping", "prevent sb from V-ing.", "→ prevented Jack from sleeping.", "Tiếng ồn làm Jack không ngủ được."),
 rw("“I will ring you tomorrow,” she said to Peter.", "She told Peter that she", "would {ring|phone|call} him {the next day|the following day}", "Gián tiếp: will → would; you → him; tomorrow → the next day.", "→ would ring him the next day.", "Cô ấy bảo Peter hôm sau sẽ gọi cho cậu."),
 rw("Whose is this umbrella?", "Who does", "this umbrella belong to", "Whose is …? = Who does … belong to?", "→ belong to.", "Chiếc ô này của ai?"),
 """• has driven since. • Does … have. • prevent sb from V-ing. • would ring … the next day. • belong to.""")

cues = (
 cu("The National Library / be / one / old / libraries / our country.", "The National Library is one of the oldest libraries in our country", "one of the + so sánh nhất + N số nhiều.", "one of the oldest libraries.", "Thư viện Quốc gia là một trong những thư viện lâu đời nhất nước ta."),
 cu("My best friend / and I / know / each other / since / we / be / four.", "My best friend and I have known each other since we were four", "have V3 since + quá khứ đơn.", "have known each other since.", "Tôi và bạn thân quen nhau từ khi bốn tuổi."),
 cu("Children / should / not / spend / too much time / play / computer games.", "Children {should not|shouldn't} spend too much time playing computer games", "spend time + V-ing.", "spend too much time playing.", "Trẻ em không nên dành quá nhiều thời gian chơi điện tử."),
 cu("She / write / her name / clearly / so that / everyone / can / read / it.", "She wrote her name clearly so that everyone could read it || She writes her name clearly so that everyone can read it", "so that + mệnh đề.", "so that everyone could read it.", "Cô ấy viết tên rõ ràng để ai cũng đọc được."),
 cu("How much / you / pay / those shoes / yesterday?", "How much did you pay for those shoes yesterday", "pay for; quá khứ đơn did.", "did you pay for.", "Hôm qua bạn mua đôi giày đó bao nhiêu tiền?"),
 """• one of the oldest. • have known since. • spend time V-ing. • so that. • pay for.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
