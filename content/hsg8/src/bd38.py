from kit8 import *

mcq = (
 mc(G, "At first I found ___ difficult to get used to eating with chopsticks.", "it|this|that|–", "find it + adj + to V.", "found it difficult to.", ("Cần it giả.", "Cần it giả.", "Thiếu tân ngữ giả."), "Lúc đầu tôi thấy khó quen việc ăn bằng đũa."),
 mc(G, "Had we known your new address, we ___ to see you.", "would have come|will come|would come|came", "Đảo ngữ điều kiện loại 3.", "Had we known → would have come.", ("Sai loại.", "Loại 2.", "Sai cấu trúc."), "Nếu biết địa chỉ mới của bạn thì chúng mình đã đến chơi."),
 mc(G, "I don't believe him. I think he made ___ the whole story.", "up|out|off|for", "make up: bịa ra.", "bịa chuyện.", ("make out: nhìn ra, hiểu.", "make off: chuồn.", "make for: đi về phía."), "Mình không tin cậu ta. Mình nghĩ cậu ta bịa hết."),
 mc(G, "My sister warned me ___ swimming after a big meal.", "against|for|to|of not", "warn sb against V-ing.", "warned me against swimming.", ("Sai giới từ.", "warn sb (not) to V.", "Sai cấu trúc."), "Chị cảnh báo tôi đừng bơi sau khi ăn no."),
 mc(G, "___ had we recovered from the first storm when the second one arrived.", "Hardly|No sooner|Never|Just", "Hardly had … when.", "Hardly … when.", ("No sooner … than.", "Không đi với when như vậy.", "Không đảo ngữ."), "Chúng tôi vừa hồi phục sau cơn bão đầu thì cơn thứ hai đến."),
 mc(G, "The teacher had Nam ___ the paragraph three times.", "rewrite|rewrites|to rewrite|rewriting to", "have sb V: bảo ai làm gì.", "had Nam rewrite.", ("Cần nguyên thể.", "Không có to.", "Sai cấu trúc."), "Cô bảo Nam viết lại đoạn văn ba lần."),
 mc(G, "The problems ___ last year have now been solved.", "discovered|were discovered|discovering|which discovered", "Rút gọn bị động: V3.", "problems (that were) discovered.", ("Câu đã có động từ chính.", "Chủ động, sai nghĩa.", "Thiếu were."), "Các vấn đề phát hiện năm ngoái nay đã được giải quyết."),
 mc(G, "Either you or your brother ___ to feed the dog tonight.", "has|have|are|were", "Either A or B → động từ theo B.", "your brother → has.", ("brother số ít.", "Sai cấu trúc.", "Sai cấu trúc."), "Tối nay bạn hoặc em trai bạn phải cho chó ăn."),
 mc(V, "They are going to ___ a new hospital in our district next year.", "set up|set off|set in|put off", "set up: thành lập.", "lập bệnh viện mới.", ("set off: khởi hành.", "set in: bắt đầu (thời tiết).", "put off: hoãn."), "Năm tới họ sẽ lập bệnh viện mới ở huyện tôi."),
 mc(C, "“Thank you for the lovely evening.” – “___”", "I'm glad you enjoyed it.|Yes, it's evening.|Never again.|The same as yesterday.", "Đáp lời cảm ơn của khách.", "I'm glad you enjoyed it.", ("Không hợp nghĩa.", "Không lịch sự.", "Không hợp nghĩa."), "“Cảm ơn vì buổi tối tuyệt vời.” – “Mình vui vì bạn thích.”"),
 """• find it difficult to. • Had we known. • make up. • warn against. • Hardly had … when. • have sb V. • V3 rút gọn. • Either … or. • set up.""")

verbs = (
 vb("By the time she joined our firm, she ___ (work) for a newspaper for seven years.", "had worked || had been working", "By the time + quá khứ đơn → had V3.", "By the time she joined → had worked.", "Trước khi vào công ti chúng tôi, cô ấy đã làm báo bảy năm."),
 vb("This time next week we ___ (lie) on the beach in Nha Trang.", "will be lying || 'll be lying", "This time next week → tương lai tiếp diễn.", "will be lying.", "Giờ này tuần sau chúng mình đang nằm trên bãi biển Nha Trang."),
 vb("It is forbidden ___ (hunt) these birds.", "to hunt", "It is forbidden to V.", "forbidden to hunt.", "Cấm săn những loài chim này."),
 vb("I would rather ___ (stay) at home than go out in this rain.", "stay", "would rather + V.", "would rather stay … than go.", "Mình thà ở nhà còn hơn ra ngoài mưa thế này."),
 vb("The man denied ___ (break) the window, although three people had seen him.", "breaking || having broken", "deny + V-ing.", "denied breaking.", "Người đàn ông chối không làm vỡ cửa sổ dù ba người đã thấy."),
 """• had worked before. • will be lying. • forbidden to V. • would rather V. • deny V-ing.""")

wfs = (
 fw("My uncle has one of the biggest stamp ___ in the city. (COLLECT)", "collections", "collect → collection: bộ sưu tập.", "one of the + N số nhiều.", "Chú tôi có một trong những bộ sưu tập tem lớn nhất thành phố.", ["stamp|stæmp|con tem"]),
 fw("It is ___ to drive a car after drinking beer. (RESPONSIBLE)", "irresponsible", "responsible → irresponsible: vô trách nhiệm.", "Hành động xấu → tiền tố ir-.", "Lái xe sau khi uống bia là vô trách nhiệm.", ["irresponsible|ˌɪrɪˈspɒnsəbl|vô trách nhiệm"]),
 fw("The keys were locked in the car. ___, one window was open. (LUCK)", "Luckily", "luck → luckily: may mắn thay.", "Trạng từ đầu câu.", "Chìa khóa bị khóa trong xe. May mà một cửa sổ còn mở.", ["luckily|ˈlʌkɪli|may mắn thay"]),
 fw("The government is spending money on the fight against ___. (LITERATE)", "illiteracy", "literate → illiteracy: nạn mù chữ.", "against + danh từ, nghĩa xấu.", "Chính phủ đang chi tiền chống nạn mù chữ.", ["illiteracy|ɪˈlɪtərəsi|nạn mù chữ"]),
 fw("These boots look smart, but they're terribly ___. (COMFORT)", "uncomfortable", "comfort → uncomfortable: không thoải mái.", "but → nghĩa phủ định.", "Đôi bốt này trông đẹp nhưng đi rất khó chịu.", ["uncomfortable|ʌnˈkʌmftəbl|khó chịu"]),
 """• collections. • irresponsible. • luckily. • illiteracy. • uncomfortable.""")

errors = (
 fix("Burning coal is a cheap [mean] of heating a house.", "means|way", "a means of: phương tiện (số ít có s).", "mean → means.", "Đốt than là cách rẻ để sưởi nhà."),
 fix("He drove so fast that nobody could keep up [to] him.", "with", "keep up with: theo kịp.", "to → with.", "Anh ấy lái nhanh đến mức không ai theo kịp."),
 fix("I look forward to [see] you in Hanoi.", "seeing", "look forward to V-ing.", "see → seeing.", "Mình mong gặp bạn ở Hà Nội."),
 fix("My father, [that] is a doctor, often works at night.", "who", "Mệnh đề không xác định: who.", "that → who.", "Bố tôi, là bác sĩ, thường làm đêm."),
 fix("The children enjoyed [themself] at the zoo.", "themselves", "Đại từ phản thân số nhiều.", "themself → themselves.", "Bọn trẻ chơi vui ở sở thú."),
 """• a means of. • keep up with. • look forward to V-ing. • who. • enjoy themselves.""")

preps = (
 pp("Three firms are competing ___ the same job.", "for", "compete for: cạnh tranh giành.", "competing + for.", "Ba công ti cạnh tranh cùng một việc."),
 pp("He was banned ___ driving for a year.", "from", "ban sb from V-ing.", "banned + from.", "Ông ấy bị cấm lái xe một năm."),
 pp("The book is divided ___ ten chapters.", "into", "divide into: chia thành.", "divided + into.", "Cuốn sách chia thành mười chương."),
 pp("Mrs. Lan insisted ___ paying for everybody's lunch.", "on|upon", "insist on V-ing.", "insisted + on.", "Cô Lan khăng khăng trả tiền bữa trưa cho mọi người."),
 pp("The train was forty minutes ___ schedule because of the snow.", "behind", "behind schedule: trễ lịch.", "Cụm behind schedule.", "Tàu trễ bốn mươi phút vì tuyết."),
 """• compete for. • ban from. • divide into. • insist on. • behind schedule.""")

cl = ("""In 1666 a small fire started in a bakery in Pudding Lane, London. The baker thought that he had put out his oven before going to bed. He {1} not. When the mayor was woken up at three in the morning, he looked at the flames, said that it was nothing and went back to sleep.

It was one of the worst decisions in English history. The summer had been dry, the houses were made of {2}, and a strong wind was blowing. The fire burnt for four days and destroyed more than thirteen thousand houses. People ran to the river with everything they {3} carry. One man, Samuel Pepys, buried his wine and an expensive cheese in the garden to save them.

The strange thing is that only a few deaths were written {4}. The real number was probably higher, because nobody counted the poor.

Afterwards the king made a law: new houses had to be built of brick or stone, and streets had to be wider. An architect, Christopher Wren, designed fifty new churches, and today a tall column stands near the place {5} the fire began. You can climb to the top. There are three hundred and eleven steps, and no bakery.""", [
 ("had|did|has|was", "had (put it out) → had not.", "He had not (put out his oven).", ("had put → had.", "Sai thì.", "Sai cấu trúc.")),
 ("wood|glass|paper|metal", "Nhà gỗ dễ cháy.", "made of wood.", ("Không hợp lí.", "Không hợp lí.", "Khó cháy.")),
 ("could|can|must|should", "could: có thể (quá khứ).", "everything they could carry.", ("Hiện tại.", "Sai nghĩa.", "Sai nghĩa.")),
 ("down|up|off|over", "write down: ghi lại.", "were written down.", ("Sai cụm.", "write off: xóa nợ.", "Sai cụm.")),
 ("where|which|when|that", "the place where.", "the place where the fire began.", ("Cần in which.", "Chỉ thời gian.", "Cần giới từ.")),
], """• had not. • made of wood. • could. • write down. • the place where.""",
"""Năm 1666 một đám cháy nhỏ bắt đầu ở tiệm bánh trên phố Pudding Lane, London. Người thợ bánh tưởng mình đã dập lò trước khi đi ngủ. Ông {1} chưa làm thế. Khi thị trưởng bị gọi dậy lúc ba giờ sáng, ông nhìn ngọn lửa, bảo chẳng có gì rồi ngủ tiếp.

Đó là một trong những quyết định tệ nhất lịch sử nước Anh. Mùa hè khô hạn, nhà làm bằng {2} gỗ, và gió thổi mạnh. Lửa cháy bốn ngày, thiêu hơn mười ba nghìn ngôi nhà. Người ta chạy ra sông mang theo mọi thứ {3} có thể mang. Một người tên Samuel Pepys chôn rượu và miếng phô mai đắt tiền trong vườn để cứu chúng.

Điều lạ là chỉ vài cái chết được ghi {4} lại. Con số thật có lẽ cao hơn, vì không ai đếm người nghèo.

Sau đó nhà vua ra luật: nhà mới phải xây bằng gạch hoặc đá, và đường phải rộng hơn. Kiến trúc sư Christopher Wren thiết kế năm mươi nhà thờ mới, và nay một cột tháp cao đứng gần {5} nơi lửa bắt đầu. Bạn có thể leo lên đỉnh. Có ba trăm mười một bậc, và không có tiệm bánh nào.""")

reading = ("""The best teacher I ever had taught me for only one day. It was the first week of July, and I was ten.

My parents had sent me to stay with Great-uncle Sau, who made fishing nets in a village near Ca Mau. He was a man of few words. On the first evening he gave me a knife, a ball of string and an old net with a hole in it as big as a football. “Tomorrow,” he said, and went to bed.

I started at six. By eight I had made such a mess that I could hardly see the hole. By ten I was crying. My great-uncle sat two metres away and worked on his own net. He must have seen everything, but he said nothing, and that made me furious. At noon he put down a bowl of rice next to me. Then he took my string, tied one knot very slowly, undid it, and gave the string back.

That was the whole lesson. I looked at his fingers, not at the string, and suddenly I understood. I finished as it was getting dark. My knots were ugly. He held the net up against the last light, pulled it hard with both hands and nodded. The next morning he took it out to sea.

He could have used any of his own nets. I've thought about that often. I'm a teacher myself now, and when a child is struggling with a sum, I feel the answer jumping in my mouth. Then I remember the bowl of rice, and I wait until noon.""", [
 ask("What did Great-uncle Sau want the writer to do?", "Repair an old net|Buy a new net|Catch some fish|Cook lunch", "Đọc đoạn 2.", "gave me a knife, a ball of string and an old net with a hole.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Ông Sáu muốn người viết làm gì? – Vá lưới cũ."),
 ask("Why did the writer become angry in the morning?", "The great-uncle didn't offer any help.|The great-uncle laughed.|There was nothing to eat.|The knife was not sharp.", "Đọc đoạn 3.", "he said nothing, and that made me furious.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao người viết tức giận? – Ông không giúp gì."),
 ask("How did the great-uncle finally help?", "He showed how to tie one knot.|He explained every step.|He finished the net himself.|He bought better string.", "Đọc cuối đoạn 3.", "tied one knot very slowly, undid it, and gave the string back.", ("Ông hầu như không nói.", "Người viết tự làm xong.", "Bài không nói vậy."), "Ông giúp thế nào? – Chỉ cách thắt một nút."),
 ask("Why was it important that he took the net out to sea?", "It showed that he trusted the child's work.|His other nets were lost.|He wanted to throw it away.|He needed a big net.", "Suy luận.", "He could have used any of his own nets.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao việc ông mang lưới ra biển quan trọng? – Ông tin vào việc cháu làm."),
 ask("What does the writer do now when a child has a problem?", "Gives the child time to try|Gives the answer at once|Brings some rice|Goes home at noon", "Hiểu nghĩa bóng câu cuối.", "I remember the bowl of rice, and I wait until noon.", ("Trái ý.", "Chỉ là hình ảnh.", "Chỉ là hình ảnh."), "Giờ người viết làm gì khi trẻ gặp khó? – Cho trẻ thời gian thử."),
], """Người thầy một ngày: diễn biến, cảm xúc, bài học.""",
"""Người thầy giỏi nhất đời tôi chỉ dạy tôi đúng một ngày. Đó là tuần đầu tháng Bảy, tôi mười tuổi.

Bố mẹ gửi tôi đến ở với ông Sáu, ông trẻ của tôi, người đan lưới ở một làng gần Cà Mau. Ông ít nói. Tối đầu tiên ông đưa tôi con dao, cuộn dây và tấm lưới cũ thủng một lỗ to bằng quả bóng. “Mai,” ông nói rồi đi ngủ.

Tôi bắt đầu lúc sáu giờ. Đến tám giờ tôi làm rối tung đến mức hầu như không thấy cái lỗ đâu. Mười giờ tôi khóc. Ông ngồi cách hai mét, đan lưới của mình. Hẳn ông thấy hết, nhưng không nói gì, và điều đó làm tôi tức điên. Trưa, ông đặt bát cơm cạnh tôi. Rồi ông cầm dây của tôi, thắt một nút thật chậm, tháo ra, và trả lại.

Cả bài học chỉ có thế. Tôi nhìn ngón tay ông chứ không nhìn sợi dây, và bỗng hiểu ra. Trời sẩm tối thì tôi xong. Nút của tôi xấu xí. Ông giơ lưới lên trước ánh sáng cuối ngày, kéo mạnh bằng hai tay rồi gật đầu. Sáng hôm sau ông mang nó ra biển.

Ông có thể dùng bất cứ tấm lưới nào của ông. Tôi nghĩ mãi về điều đó. Giờ tôi cũng là giáo viên, và khi một đứa trẻ vật lộn với bài toán, tôi thấy đáp án chực nhảy khỏi miệng. Rồi tôi nhớ bát cơm, và đợi đến trưa.""")

rws = (
 rw("You ought to see a dentist.", "You had", "better see a dentist", "had better + V.", "ought to → had better.", "Bạn nên đi khám răng."),
 rw("The last time I saw Hoa was at the end-of-year party.", "I haven't", "seen Hoa since the end-of-year party", "hasn't/haven't V3 since.", "The last time → haven't seen since.", "Từ tiệc cuối năm mình chưa gặp Hoa."),
 rw("He was so frightened that he couldn't move.", "He was too", "frightened to move", "too + adj + to V.", "so … that couldn't → too … to.", "Anh ấy sợ đến mức không cử động được."),
 rw("“I didn't break the vase,” said Tung.", "Tung denied", "breaking the vase || having broken the vase", "deny + V-ing.", "I didn't break → denied breaking.", "Tùng chối không làm vỡ lọ hoa."),
 rw("As soon as I got into the bath, the phone rang.", "Hardly", "had I got into the bath when the phone rang || had I gotten into the bath when the phone rang", "Hardly had S V3 when.", "As soon as → Hardly had I got … when.", "Vừa vào bồn tắm thì điện thoại reo."),
 """• had better. • haven't seen since. • too … to. • deny V-ing. • Hardly had … when.""")

cues = (
 cu("If / I / be / you, / I / not / believe / everything / he / say.", "If I were you, I {wouldn't|would not} believe everything (that) he says", "If I were you + would.", "were … wouldn't believe.", "Nếu là bạn, mình sẽ không tin mọi điều cậu ta nói."),
 cu("The old man / find / it / hard / climb / the stairs.", "The old man {finds|found} it hard to climb the stairs", "find it adj to V.", "finds it hard to climb.", "Cụ già thấy khó leo cầu thang."),
 cu("Neither / my parents / know / how / use / a computer.", "Neither of my parents {knows|know|knew} how to use a computer", "Neither of + N số nhiều; how to V.", "Neither of my parents knows.", "Cả bố lẫn mẹ tôi đều không biết dùng máy tính."),
 cu("After / finish / her homework, / Lan / go / to bed.", "After finishing her homework, Lan went to bed || After having finished her homework, Lan went to bed || After finishing her homework, Lan goes to bed || After she {had finished|finished} her homework, Lan went to bed", "After + V-ing.", "After finishing … went.", "Sau khi làm xong bài, Lan đi ngủ."),
 cu("It / be / generous / Mr. Phu / give / us / so many books.", "It {was|is} generous of Mr. Phu to give us so many books", "It's adj of sb to V.", "generous of … to give.", "Ông Phú thật hào phóng khi tặng chúng tôi nhiều sách thế."),
 """• If I were you. • find it hard to V. • Neither of. • After V-ing. • generous of sb to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
