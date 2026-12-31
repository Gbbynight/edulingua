from kit8 import *

mcq = (
 mc(V, "A desert is ___ as a place that gets very little rain.", "defined|declared|delivered|decorated", "be defined as: được định nghĩa là.", "defined as.", ("declared: tuyên bố.", "delivered: giao hàng.", "decorated: trang trí."), "Sa mạc được định nghĩa là nơi có rất ít mưa."),
 mc(G, "I'm sure you are capable ___ winning this match.", "of|for|in|to", "capable of V-ing.", "capable + of.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Mình chắc bạn đủ khả năng thắng trận này."),
 mc(G, "Many learners have difficulty ___ long English words.", "pronouncing|to pronounce|pronounce|pronounced", "have difficulty (in) V-ing.", "difficulty pronouncing.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Nhiều người học khó phát âm từ tiếng Anh dài."),
 mc(G, "It was not until the next morning ___ we heard the good news.", "that|when|which|before", "It was not until … that.", "not until … that.", ("Phải dùng that.", "Phải dùng that.", "Phải dùng that."), "Mãi đến sáng hôm sau chúng tôi mới nghe tin vui."),
 mc(G, "Countries all around ___ world are trying to save water.", "the|a|an|–", "the world: duy nhất.", "around the world.", ("world là duy nhất.", "Sai mạo từ.", "Cần the."), "Các nước trên khắp thế giới đang cố tiết kiệm nước."),
 mc(V, "The team worked hard and made every ___ to finish the bridge on time.", "effort|affair|afford|offer", "make an effort: nỗ lực.", "made every effort.", ("affair: sự việc.", "afford: đủ khả năng chi.", "offer: lời đề nghị."), "Cả đội làm việc chăm chỉ và nỗ lực hết sức để xong cầu đúng hạn."),
 mc(G, "___ the heavy rain all day, everybody enjoyed the trip.", "Despite|Although|Because|In spite", "despite + danh từ.", "Despite the heavy rain.", ("Although + mệnh đề.", "Because + mệnh đề.", "Thiếu of."), "Dù mưa to cả ngày, ai cũng thích chuyến đi."),
 mc(V, "The signs were ___, so we took the wrong road twice.", "confusing|confused|confuse|clear", "confusing: gây rối.", "Biển báo khó hiểu.", ("Chỉ cảm giác.", "Động từ.", "Trái nghĩa."), "Biển chỉ đường khó hiểu nên chúng tôi đi nhầm đường hai lần."),
 mc(G, "I'd rather walk ___ sit in this traffic jam.", "than|to|or|as", "would rather V than V.", "rather … than.", ("prefer … to.", "Sai cấu trúc.", "Sai cấu trúc."), "Mình thà đi bộ còn hơn ngồi trong đám kẹt xe này."),
 mc(C, "“Would you like some more rice?” – “___ I'm full.”", "No, thanks.|Yes, please.|I don't like.|Never mind.", "Từ chối lịch sự: No, thanks.", "I'm full → từ chối.", ("Mâu thuẫn I'm full.", "Thiếu tân ngữ, bất lịch sự.", "Đáp lời xin lỗi."), "“Bạn ăn thêm cơm nhé?” – “Thôi, cảm ơn. Mình no rồi.”"),
 """• defined as. • capable of. • have difficulty V-ing. • It was not until … that. • the world. • make an effort. • despite. • confusing. • would rather … than.""")

verbs = (
 vb("The number of tigers in the wild ___ (fall) sharply since 1900.", "has fallen || has been falling", "since → hiện tại hoàn thành; the number số ít.", "The number → has fallen.", "Số hổ hoang dã giảm mạnh từ năm 1900."),
 vb("When we arrived, the farmer ___ (milk) his goats, so we waited.", "was milking", "Đang diễn ra trong quá khứ.", "was milking.", "Khi chúng tôi đến, bác nông dân đang vắt sữa dê nên chúng tôi đợi."),
 vb("Our teacher wants us ___ (call) her by her first name.", "to call", "want sb to V.", "wants us to call.", "Cô giáo muốn chúng mình gọi cô bằng tên."),
 vb("The parks must ___ (protect) from people who cut down trees.", "be protected", "Bị động với must.", "must be protected.", "Các vườn quốc gia phải được bảo vệ khỏi người chặt cây."),
 vb("It's very good of you ___ (volunteer) to help the old people.", "to volunteer", "It's good of sb to V.", "good of you to volunteer.", "Bạn thật tốt khi tình nguyện giúp người già."),
 """• has fallen since. • was milking. • want sb to V. • must be protected. • good of sb to V.""")

wfs = (
 fw("The ___ of plastic bags is a problem for the sea. (USEFUL)", "use|overuse", "useful → use: việc dùng.", "The + danh từ + of.", "Việc dùng túi nhựa là vấn đề với biển.", ["plastic bag|ˈplæstɪk bæɡ|túi nhựa"]),
 fw("Doctors are looking for a new ___ for this illness. (TREAT)", "treatment", "treat → treatment: cách điều trị.", "a new + danh từ + for.", "Bác sĩ đang tìm cách điều trị mới cho bệnh này.", ["treatment|ˈtriːtmənt|cách điều trị"]),
 fw("Mr. Hoa took early ___ and moved to the country. (RETIRE)", "retirement", "retire → retirement: việc nghỉ hưu.", "early + danh từ.", "Ông Hòa nghỉ hưu sớm và về quê.", ["retirement|rɪˈtaɪəmənt|sự nghỉ hưu"]),
 fw("He sat in the corner and made no ___ to the conversation. (CONTRIBUTE)", "contribution|contributions", "contribute → contribution: sự đóng góp.", "no + danh từ + to.", "Anh ấy ngồi trong góc và chẳng góp lời nào vào cuộc trò chuyện.", ["contribution|ˌkɒntrɪˈbjuːʃn|sự đóng góp"]),
 fw("Tigers and elephants are ___ animals. We must protect them. (DANGER)", "endangered", "danger → endangered: có nguy cơ tuyệt chủng.", "Tính từ trước animals.", "Hổ và voi là động vật có nguy cơ tuyệt chủng. Ta phải bảo vệ chúng.", ["endangered|ɪnˈdeɪndʒəd|bị đe dọa"]),
 """• use. • treatment. • retirement. • contribution. • endangered.""")

errors = (
 fix("He is not aware [with] the danger of crossing here.", "of", "aware of.", "with → of.", "Anh ấy không ý thức được nguy hiểm khi qua đường ở đây."),
 fix("She always gets [as well with] small children.", "on well with|along well with", "get on well with.", "gets on well with.", "Cô ấy luôn hòa hợp với trẻ nhỏ."),
 fix("We were made [wait] outside for an hour.", "to wait", "be made + to V.", "wait → to wait.", "Chúng tôi bị bắt đợi ngoài trời một tiếng."),
 fix("The more you practise, the [good] you become.", "better", "The more …, the + so sánh hơn.", "good → better.", "Càng luyện tập bạn càng giỏi."),
 fix("Football is the most popular sport [of] the world.", "in", "so sánh nhất + in the world.", "of → in.", "Bóng đá là môn thể thao phổ biến nhất thế giới."),
 """• aware of. • get on well with. • be made to V. • the more … the better. • in the world.""")

preps = (
 pp("The zoo depends ___ visitors for most of its money.", "on|upon", "depend on.", "depends + on.", "Sở thú phụ thuộc vào khách tham quan cho phần lớn kinh phí."),
 pp("I hope you won't be angry ___ me if I tell you the truth.", "with|at", "angry with sb.", "angry + with.", "Mình mong bạn không giận nếu mình nói thật."),
 pp("The government is trying to deal ___ the problem of dirty air.", "with", "deal with: giải quyết.", "deal + with.", "Chính phủ đang cố giải quyết vấn đề không khí bẩn."),
 pp("What's the difference ___ a crocodile and an alligator?", "between", "difference between A and B.", "between … and.", "Cá sấu crocodile và alligator khác nhau thế nào?"),
 pp("There has been an increase ___ the price of petrol.", "in", "an increase in.", "increase + in.", "Giá xăng tăng."),
 """• depend on. • angry with. • deal with. • difference between. • increase in.""")

cl = ("""For seventy years there were no wolves in Yellowstone National Park in the United States. Hunters had killed the last ones in the 1920s, and people thought that the park was {1} without them.

It wasn't. The deer, called elk, had no enemies any more, so their number grew. They stood by the rivers all day and ate the young trees before they {2} grow. The birds left because there was nowhere to build a nest, and the beavers left because there was no wood.

In 1995 fourteen wolves were brought from Canada. They hunted some elk, of course, but the {3} important change of all was that the others became careful. They stopped standing in the open valleys. In some places willow trees grew tall again, songbirds returned and beavers {4} new dams. Fish liked the cool, deep water behind them.

Scientists still argue about how much of this was due {5} the wolves alone. Nature is seldom so simple. But one thing is clear: when you take one animal away, you never lose only one.""", [
 ("safer|safest|safe than|safely", "So sánh hơn (ngầm: than before).", "safer without them.", ("Thiếu the, không hợp nghĩa.", "Sai dạng.", "Trạng từ.")),
 ("could|must|should|need", "could: có thể (quá khứ).", "before they could grow.", ("must: phải.", "should: nên.", "Sai cấu trúc.")),
 ("most|more|much|very", "the most + tính từ dài.", "the most important.", ("of all → so sánh nhất.", "Sai cấu trúc.", "Không đi với of all.")),
 ("built|did|caught|wrote", "build a dam: xây đập.", "beavers built dams.", ("Sai cụm.", "catch: bắt.", "write: viết.")),
 ("to|of|for|from", "due to: do, nhờ.", "due to the wolves.", ("because of.", "Sai giới từ.", "Sai giới từ.")),
], """• safer. • could. • the most important. • build dams. • due to.""",
"""Suốt bảy mươi năm không có sói ở Vườn quốc gia Yellowstone, Mĩ. Thợ săn đã giết những con cuối cùng vào những năm 1920, và người ta nghĩ không có sói thì vườn {1} an toàn hơn.

Không phải vậy. Loài hươu gọi là nai sừng xám không còn kẻ thù nên số lượng tăng. Chúng đứng bên sông cả ngày và ăn cây non trước khi cây {2} có thể lớn. Chim bỏ đi vì không có chỗ làm tổ, hải li bỏ đi vì không có gỗ.

Năm 1995 mười bốn con sói được đưa từ Canada về. Tất nhiên chúng săn một số nai, nhưng thay đổi quan trọng {3} nhất là những con còn lại trở nên cẩn thận. Chúng thôi đứng ở thung lũng trống. Ở vài nơi cây liễu lại cao lớn, chim hót trở về và hải li {4} xây đập mới. Cá thích làn nước mát sâu phía sau đập.

Các nhà khoa học vẫn tranh luận bao nhiêu phần là {5} nhờ sói. Thiên nhiên hiếm khi đơn giản thế. Nhưng một điều rõ ràng: khi lấy đi một loài, ta không bao giờ chỉ mất một.""")

reading = ("""My name is Lam and I am fourteen. I can't see, and I would like to tell you how to walk with me, because most people do it wrong.

Please don't grab my arm and pull me across the road. It feels like being arrested. Ask me first. Perhaps I don't want to cross the road at all! Last month a very kind man took me to the other side while I was waiting for my mother. I had to ask someone else to take me back.

If I say yes, let me hold your elbow and walk half a step in front of me. Then I can feel when you turn or slow down. When we get to stairs, tell me whether they go up or down. It's surprising how often people just say “Stairs!”

You don't have to shout. I hear better than you do. You needn't be afraid of words like “look” and “see” either. I “watch” football every weekend, with my ear next to the radio.

When you leave, tell me. Once I talked to a boy in the canteen for five minutes about a computer game. He had gone to get a spoon.

And please don't say that I'm brave because I go to school. Going to school isn't brave. My sister's cooking – eating that is brave. If you want to be friends, just say hello and tell me your name. I'll recognise your voice next time, I promise. I'm terrible at names, though. That has nothing to do with my eyes.""", [
 ask("What is the purpose of the text?", "To explain how to treat a blind person|To complain about traffic|To advertise a school|To describe a football match", "Đọc đoạn 1.", "I would like to tell you how to walk with me.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Mục đích bài viết? – Giải thích cách cư xử với người khiếm thị."),
 ask("What was the kind man's mistake?", "He didn't ask before helping.|He walked too fast.|He shouted at Lam.|He took Lam's stick.", "Đọc đoạn 2.", "Ask me first. … took me to the other side while I was waiting for my mother.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Người đàn ông tốt bụng sai ở đâu? – Không hỏi trước."),
 ask("How should you guide Lam?", "Walk a little in front and offer your elbow|Push Lam gently from behind|Hold Lam's hand tightly|Walk behind and give orders", "Đọc đoạn 3.", "let me hold your elbow and walk half a step in front of me.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Nên dẫn Lâm thế nào? – Đi trước nửa bước, đưa khuỷu tay."),
 ask("What happened in the canteen?", "Lam was talking to nobody.|Lam lost a spoon.|A boy was rude to Lam.|Lam played a computer game.", "Đọc đoạn 5.", "talked to a boy … He had gone to get a spoon.", ("Bài không nói vậy.", "Bài không nói vậy.", "Chỉ nói về trò chơi."), "Chuyện gì xảy ra ở căng tin? – Lâm nói chuyện một mình."),
 ask("How would you describe Lam?", "Friendly and funny|Sad and lonely|Angry and rude|Shy and frightened", "Suy luận giọng văn.", "Nhiều câu đùa, mời kết bạn.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Lâm là người thế nào? – Thân thiện, hài hước."),
], """Lời khuyên của một bạn khiếm thị: mục đích, chi tiết, giọng văn.""",
"""Mình tên Lâm, mười bốn tuổi. Mình không nhìn thấy, và muốn kể cho bạn cách đi cùng mình, vì phần lớn mọi người làm sai.

Đừng túm tay kéo mình qua đường. Cảm giác như bị bắt vậy. Hãy hỏi trước. Biết đâu mình chẳng muốn qua đường! Tháng trước một chú rất tốt bụng dẫn mình sang bên kia trong khi mình đang đợi mẹ. Mình phải nhờ người khác dẫn về.

Nếu mình đồng ý, hãy để mình nắm khuỷu tay bạn và đi trước nửa bước. Như thế mình cảm nhận được khi bạn rẽ hay chậm lại. Đến cầu thang, hãy nói là đi lên hay đi xuống. Lạ là nhiều người chỉ kêu “Cầu thang!”

Không cần hét. Mình nghe rõ hơn bạn. Cũng đừng ngại từ “nhìn” hay “thấy”. Cuối tuần nào mình cũng “xem” bóng đá, tai áp vào đài.

Khi đi, hãy nói với mình. Có lần mình nói chuyện với một bạn ở căng tin năm phút về trò chơi điện tử. Bạn ấy đã đi lấy thìa từ lúc nào.

Và đừng khen mình dũng cảm vì đi học. Đi học thì có gì dũng cảm. Món chị mình nấu, ăn được mới là dũng cảm. Nếu muốn kết bạn, chỉ cần chào và nói tên. Lần sau mình sẽ nhận ra giọng bạn, mình hứa. Dù vậy mình nhớ tên rất kém. Chuyện đó chẳng liên quan gì đến mắt.""")

rws = (
 rw("Tam didn't find his glasses until bedtime.", "It was not", "until bedtime that Tam found his glasses", "It was not until … that.", "didn't … until → It was not until … that.", "Mãi đến giờ đi ngủ Tâm mới tìm thấy kính."),
 rw("She doesn't find it difficult to talk to strangers.", "She has", "no difficulty (in) talking to strangers || no trouble {in |}talking to strangers || no problem {in |}talking to strangers", "have no difficulty (in) V-ing.", "→ has no difficulty talking.", "Cô ấy không thấy khó khi nói chuyện với người lạ."),
 rw("We lost our way because the map was wrong.", "The map was wrong, which", "made us lose our way || caused us to lose our way || was why we lost our way || is why we lost our way || made us get lost", "which thay cả mệnh đề; make sb V.", "→ which made us lose.", "Bản đồ sai làm chúng tôi lạc đường."),
 rw("Even though it was cold, they went swimming.", "In spite", "of the cold, they went swimming || of the cold weather, they went swimming || of the fact that it was cold, they went swimming", "in spite of + N.", "Even though → In spite of the cold.", "Dù lạnh họ vẫn đi bơi."),
 rw("My sister and I have a good relationship.", "I get", "{on|along} well with my sister", "get on well with.", "good relationship → get on well with.", "Tôi và chị rất hòa hợp."),
 """• It was not until … that. • have no difficulty V-ing. • which made us V. • in spite of. • get on well with.""")

cues = (
 cu("He / be / fluent / English / but / not / good / write / it.", "He is fluent in English but not good at writing it || He is fluent in English but he {isn't|is not} good at writing it || {He is|He's} fluent in English, but {is not|isn't} good at writing it", "fluent in; good at V-ing.", "fluent in … good at writing.", "Anh ấy nói tiếng Anh trôi chảy nhưng viết không giỏi."),
 cu("I / be / sorry / keep / you / wait / so long.", "I am sorry to keep you waiting so long || I am sorry for keeping you waiting so long || I am sorry to have kept you waiting so long || I am sorry to keep you waiting for so long || I am sorry for keeping you waiting for so long || I am sorry to have kept you waiting for so long", "sorry to V; keep sb V-ing.", "sorry to keep you waiting.", "Xin lỗi vì để bạn đợi lâu."),
 cu("Some countries / spend / a lot / money / create / new forests.", "Some countries {spend|have spent|are spending} a lot of money (on) creating new forests || Some countries {spend|have spent|are spending} a lot of money to create new forests", "spend money V-ing.", "spend a lot of money creating.", "Một số nước chi nhiều tiền tạo rừng mới."),
 cu("Smoking / not / allow / anywhere / the hospital.", "Smoking {is not|isn't} allowed anywhere in the hospital", "Bị động is not allowed.", "is not allowed.", "Không được hút thuốc ở bất cứ đâu trong bệnh viện."),
 cu("You / better / take / a map / case / you / get lost.", "You {had|'d} better take a map in case you get lost", "had better V; in case.", "had better take … in case.", "Bạn nên mang bản đồ phòng khi lạc đường."),
 """• fluent in. • sorry to keep sb V-ing. • spend money V-ing. • is not allowed. • had better … in case.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
