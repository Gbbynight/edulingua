from kit7 import *

mcq = (
 mc(V, "The hotel price includes ___ and breakfast, but not lunch or dinner.", "accommodation|vacation|transportation|location", "accommodation: chỗ ở.", "Giá khách sạn gồm chỗ ở và bữa sáng.", ("vacation: kì nghỉ.", "transportation: đi lại.", "location: vị trí."), "Giá khách sạn gồm chỗ ở và bữa sáng, không gồm bữa trưa và tối."),
 mc(G, "The film was so sad that ___ everyone in the cinema cried.", "nearly|near|nearby|nearest", "nearly = almost: gần như.", "nearly everyone.", ("near: gần (vị trí).", "nearby: gần đó.", "nearest: gần nhất."), "Phim buồn đến mức gần như mọi người trong rạp đều khóc."),
 mc(G, "“I can't swim very well.” – “___.”", "Neither can I|So can I|Neither I can|I can't, too", "Neither + trợ động từ + S: cũng không.", "can't → Neither can I.", ("So dùng cho câu khẳng định.", "Thiếu đảo ngữ.", "too dùng câu khẳng định."), "“Mình bơi không giỏi lắm.” – “Mình cũng vậy.”"),
 mc(G, "The boy fell asleep while his father ___ him a story.", "was reading|has read|reads|is reading", "while + quá khứ tiếp diễn.", "fell → was reading.", ("Không dùng hiện tại hoàn thành.", "Câu ở quá khứ.", "Câu ở quá khứ."), "Cậu bé ngủ thiếp đi trong lúc bố đọc truyện."),
 mc(G, "It was the ___ exam I had ever taken.", "most difficult|more difficult|difficultest|difficult", "the + so sánh nhất + ever.", "the most difficult … ever.", ("Cần so sánh nhất.", "difficult dùng most.", "Cần so sánh nhất."), "Đó là kì thi khó nhất tôi từng làm."),
 mc(G, "Do you know the girl ___ I was talking to?", "that|which|whose|where", "Đại từ quan hệ chỉ người làm tân ngữ: that/who(m).", "the girl that I was talking to.", ("which chỉ vật.", "whose + danh từ.", "where chỉ nơi chốn."), "Bạn có biết cô gái mình vừa nói chuyện không?"),
 mc(V, "The shop is having a sale. Everything is thirty per cent ___.", "off|away|under|out", "… per cent off: giảm giá.", "thirty per cent off.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Cửa hàng đang giảm giá. Mọi thứ giảm ba mươi phần trăm."),
 mc(G, "Hung ___ to have a dog, but he gave it to his cousin.", "used|is used|was used|uses", "used to V: đã từng.", "but he gave it → đã từng nuôi.", ("be used to + V-ing.", "Sai cấu trúc.", "Không có uses to theo nghĩa này."), "Hùng từng nuôi một con chó, nhưng đã cho em họ."),
 mc(V, "Children under five travel ___ on the city buses. They don't have to pay.", "free|cheaply|full|lonely", "free: miễn phí.", "don't have to pay → free.", ("cheaply: rẻ, vẫn phải trả.", "full: đầy.", "lonely: cô đơn."), "Trẻ dưới năm tuổi đi xe buýt miễn phí."),
 mc(C, "“I'm sorry to hear that your cat is ill.” – “___”", "Thank you. She's getting better.|Congratulations!|You're welcome.|Yes, let's.", "Cảm ơn người hỏi thăm.", "Đáp lại lời chia buồn.", ("Dùng chúc mừng.", "Đáp lời cảm ơn.", "Dùng đồng ý lời rủ."), "“Mình rất tiếc khi nghe mèo của bạn ốm.” – “Cảm ơn bạn. Nó đang đỡ rồi.”"),
 """• accommodation. • nearly everyone. • Neither can I. • while + was V-ing. • the most … ever. • the girl that. • per cent off. • used to V. • travel free.""")

verbs = (
 vb("The police ___ (look) for the missing boy since last night.", "have been looking || have looked", "since → hoàn thành; police số nhiều.", "since last night → have been looking.", "Cảnh sát tìm cậu bé mất tích từ tối qua."),
 vb("I'd rather ___ (walk) than take a taxi. It isn't far.", "walk", "would rather + V than V.", "'d rather → walk.", "Tôi thích đi bộ hơn đi taxi. Không xa đâu."),
 vb("The museum ___ (visit) by two million people every year.", "is visited", "Bị động hiện tại đơn.", "every year → is visited.", "Mỗi năm hai triệu người đến thăm bảo tàng."),
 vb("What would you do if you ___ (find) a wallet in the street?", "found", "Điều kiện loại 2: If + quá khứ đơn.", "would → found.", "Bạn sẽ làm gì nếu nhặt được ví trên đường?"),
 vb("My grandfather remembers ___ (see) the first train come to the town.", "seeing", "remember + V-ing: nhớ đã làm.", "Việc đã xảy ra → seeing.", "Ông tôi nhớ đã thấy chuyến tàu đầu tiên đến thị trấn."),
 """• have been looking since. • 'd rather V than V. • is visited by. • If loại 2. • remember V-ing: nhớ đã làm.""")

wfs = (
 fw("The ___ of the bus gave us ten minutes to buy some bread. (LATE)", "lateness", "late → lateness: sự muộn.", "The + danh từ + of.", "Xe buýt đến muộn nên chúng tôi có mười phút mua bánh mì.", ["lateness|ˈleɪtnəs|sự muộn"]),
 fw("My brother gave up his job because it was badly ___. (PAY)", "paid", "badly-paid: lương thấp.", "was badly + V3.", "Anh tôi bỏ việc vì lương thấp.", ["paid|peɪd|được trả công"]),
 fw("You need a lot of ___ to climb this mountain. (ENERGETIC)", "energy", "energetic → energy: năng lượng.", "a lot of + danh từ.", "Bạn cần nhiều sức lực để leo ngọn núi này.", ["energy|ˈenədʒi|năng lượng"]),
 fw("This year the garden has produced some ___ large pumpkins. (USUAL)", "unusually", "usual → unusually: khác thường.", "trạng từ + tính từ large.", "Năm nay vườn cho vài quả bí ngô to khác thường.", ["unusually|ʌnˈjuːʒuəli|một cách khác thường"]),
 fw("The ___ told us where to put our tents. (FARM)", "farmer", "farm → farmer: nông dân.", "The + danh từ chỉ người.", "Bác nông dân chỉ chỗ cho chúng tôi dựng lều.", ["farmer|ˈfɑːmə(r)|nông dân"]),
 """• late → lateness. • badly paid. • energetic → energy. • unusually large. • farm → farmer.""")

errors = (
 fix("Lan is the girl [who's] mother works at the post office.", "whose", "whose: của người mà; who's = who is.", "who's → whose.", "Lan là bạn gái có mẹ làm ở bưu điện."),
 fix("There are too [much] cars in the city centre.", "many", "too many + danh từ đếm được số nhiều.", "cars → many.", "Trung tâm thành phố có quá nhiều ô tô."),
 fix("He was [very] frightened to open his eyes.", "too", "too + adj + to V.", "very → too.", "Cậu ấy sợ đến mức không dám mở mắt."),
 fix("I'd like to exchange this shirt [with] a bigger one.", "for", "exchange sth for sth: đổi lấy.", "with → for.", "Tôi muốn đổi chiếc áo này lấy cỡ to hơn."),
 fix("My cousins [has gone] back to their village.", "have gone", "Chủ ngữ số nhiều → have.", "has → have.", "Các em họ tôi đã về làng."),
 """• whose. • too many cars. • too … to V. • exchange for. • cousins have gone.""")

preps = (
 pp("We drove ___ the coast for two hours and saw many fishing villages.", "along|down|up", "along: dọc theo.", "along the coast.", "Chúng tôi lái xe dọc bờ biển hai giờ và thấy nhiều làng chài."),
 pp("The lift is ___ of order, so we have to use the stairs.", "out", "out of order: hỏng.", "Cụm out of order.", "Thang máy hỏng nên phải đi cầu thang."),
 pp("My mother is always busy ___ the housework.", "with", "busy with sth.", "busy + with.", "Mẹ tôi luôn bận việc nhà."),
 pp("I got this book ___ a very low price.", "at|for", "at a price: với giá.", "at a low price.", "Tôi mua cuốn sách này với giá rất rẻ."),
 pp("The boy hid ___ the curtain, but we could see his feet.", "behind", "behind: phía sau.", "Thấy chân → trốn sau rèm.", "Cậu bé trốn sau rèm nhưng chúng tôi thấy chân cậu."),
 """• along the coast • out of order • busy with • at a price • behind""")

cl = ("""Chocolate comes from the seeds of the cacao tree, and for most of its history it was a drink. The Maya people of Central America mixed the seeds with water and chilli. It was strong and bitter, and they {1} sugar, because they did not know it.

The seeds were so valuable that they were used {2} money. A rabbit cost about ten of them. When the Spanish took chocolate to Europe, somebody had the idea of adding sugar, and it became the {3} drink of kings and queens.

The first chocolate bar was not made {4} 1847. Since then the world has gone chocolate-mad. The people of Switzerland eat about nine kilos each every year. Yet many farmers who grow cacao have never {5} a bar of chocolate, because it is too expensive for them.""", [
 ("never used|always used|used|were using", "never + quá khứ đơn.", "Vì họ chưa biết đường.", ("always trái nghĩa.", "Trái với because they did not know it.", "Trái nghĩa.")),
 ("as|like|for|to", "used as: được dùng làm.", "used as money.", ("like: giống như.", "used for + V-ing.", "used to + V.")),
 ("favourite|favour|favourably|favouring", "the + tính từ + drink.", "favourite drink: đồ uống ưa thích.", ("Cần tính từ.", "Cần tính từ.", "Sai từ loại.")),
 ("until|since|for|when", "not … until: mãi đến.", "was not made until 1847.", ("since đi với hoàn thành.", "for + khoảng thời gian.", "when cần mệnh đề.")),
 ("tasted|taste|tasting|tastes", "have never + V3.", "have never tasted.", ("Cần V3.", "Cần V3.", "Cần V3.")),
], """• never used. • used as. • favourite drink. • not … until. • have never tasted.""",
"""Sô-cô-la làm từ hạt cây ca cao, và trong phần lớn lịch sử nó là đồ uống. Người Maya ở Trung Mỹ trộn hạt với nước và ớt. Nó đậm và đắng, và họ {1} không bao giờ dùng đường, vì chưa biết đến đường.

Hạt ca cao quý đến mức được dùng {2} làm tiền. Một con thỏ giá khoảng mười hạt. Khi người Tây Ban Nha mang sô-cô-la về châu Âu, có người nảy ra ý thêm đường, và nó trở thành đồ uống {3} ưa thích của vua chúa.

{4} Mãi đến năm 1847 thanh sô-cô-la đầu tiên mới được làm ra. Từ đó cả thế giới mê sô-cô-la. Mỗi người Thụy Sĩ ăn khoảng chín cân mỗi năm. Vậy mà nhiều nông dân trồng ca cao chưa từng {5} nếm một thanh sô-cô-la, vì nó quá đắt với họ.""")

reading = ("""If you live in a town, you probably cross a bridge without thinking about it. For people in poor country areas, however, a bridge can mean the difference between life and death. Nobody understands this better than a Swiss man called Toni Rüttimann.

He was nineteen when he saw pictures of an earthquake in Ecuador on television. As soon as he finished school, he flew there with his savings and some money from his neighbours. He met people who could not reach a doctor because their bridge had been destroyed. He knew nothing about building, but a Dutch engineer helped him, and together with the villagers they put up a new one.

After that he never stopped. He asks big companies for old steel cables from ski lifts and oil fields, and the villagers give their time, sand and stones. Nobody is paid. More than eight hundred bridges have been finished in this way in Latin America and Southeast Asia, Viet Nam included.

In 2002 an illness left him unable to walk for months. From his hospital bed he taught his team to work without him by computer. He has no home, and everything he owns fits into two bags. But more than two million people can now cross a river safely because of him.""", [
 ask("Why did Toni go to Ecuador?", "He wanted to help after an earthquake.|He had a job there.|He was going to study building.|He wanted to make a film.", "Đọc đoạn 2.", "saw pictures of an earthquake in Ecuador.", ("Bài không nói vậy.", "He knew nothing about building.", "Bài không nói vậy."), "Vì sao Toni đến Ecuador? – Anh muốn giúp sau trận động đất."),
 ask("What was the problem for the people he met?", "They could not get to a doctor.|They had no food.|They had no school.|Their doctor was ill.", "Tìm could not reach a doctor.", "because their bridge had been destroyed.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Những người anh gặp có khó khăn gì? – Không đến được chỗ bác sĩ."),
 ask("What do the villagers give?", "Work and materials|Money|Steel cables|Computers", "Tìm the villagers give.", "their time, sand and stones.", ("Nobody is paid; không nói góp tiền.", "Cáp thép do công ty cho.", "Bài không nói vậy."), "Dân làng đóng góp gì? – Công sức và vật liệu."),
 ask("What did Toni do when he was ill?", "He went on with his work in another way.|He gave up building bridges.|He walked in the mountains.|He bought a house.", "Tìm From his hospital bed.", "taught his team to work without him by computer.", ("Anh không bao giờ dừng.", "Anh không đi lại được.", "He has no home."), "Khi ốm Toni làm gì? – Tiếp tục công việc theo cách khác."),
 ask("What do we learn about Toni from the last paragraph?", "He owns very little but has helped many people.|He would like to be rich.|He has stopped building bridges.|He lives in Switzerland now.", "Đọc hai câu cuối.", "everything he owns fits into two bags; two million people.", ("Bài không nói vậy.", "Khi ốm anh vẫn làm việc.", "He has no home."), "Đoạn cuối cho biết gì về Toni? – Anh có rất ít của cải nhưng đã giúp nhiều người."),
], """Bài đọc kể về Toni Rüttimann, người xây cầu cho dân nghèo.""",
"""Nếu sống ở thành phố, bạn có lẽ đi qua cầu mà chẳng nghĩ ngợi gì. Nhưng với người dân vùng quê nghèo, một cây cầu có thể là ranh giới giữa sống và chết. Không ai hiểu điều này rõ hơn một người Thụy Sĩ tên Toni Rüttimann.

Anh mười chín tuổi khi thấy hình ảnh trận động đất ở Ecuador trên ti-vi. Vừa học xong phổ thông, anh bay đến đó với tiền tiết kiệm và ít tiền hàng xóm góp cho. Anh gặp những người không đến được chỗ bác sĩ vì cầu đã bị phá hủy. Anh không biết gì về xây dựng, nhưng một kĩ sư Hà Lan giúp anh, và cùng với dân làng họ dựng cây cầu mới.

Từ đó anh không bao giờ dừng. Anh xin các công ty lớn những sợi cáp thép cũ từ cáp treo trượt tuyết và mỏ dầu, còn dân làng góp công, cát và đá. Không ai được trả tiền. Hơn tám trăm cây cầu đã hoàn thành theo cách này ở Mỹ La-tinh và Đông Nam Á, trong đó có Việt Nam.

Năm 2002 một căn bệnh khiến anh không đi lại được nhiều tháng. Từ giường bệnh, anh dạy nhóm của mình qua máy tính cách làm việc khi không có anh. Anh không có nhà, và mọi thứ anh có vừa trong hai chiếc túi. Nhưng giờ hơn hai triệu người có thể qua sông an toàn nhờ anh.""")

rws = (
 rw("This computer is not as cheap as that one.", "That computer is", "cheaper than this {one|computer}", "not as … as → so sánh hơn.", "→ cheaper than.", "Chiếc máy tính kia rẻ hơn chiếc này."),
 rw("The gardener cuts the grass once a week.", "The grass", "is cut {by the gardener once a week|once a week by the gardener|once a week}", "Bị động hiện tại đơn; cut – cut.", "cuts → is cut.", "Cỏ được người làm vườn cắt mỗi tuần một lần."),
 rw("My aunt began to teach at this school ten years ago.", "My aunt has", "{taught|been teaching} at this school for ten years || been a teacher at this school for ten years", "began … ago = has V3 for.", "ten years ago → for ten years.", "Dì tôi dạy ở trường này mười năm rồi."),
 rw("“Will you be at home tomorrow, Ly?” Ben asked.", "Ben asked Ly", "{if|whether} she would be at home {the next day|the following day}", "Gián tiếp: will → would; tomorrow → the next day.", "→ if she would be.", "Ben hỏi Ly ngày mai có ở nhà không."),
 rw("Mr. Dat works in the bank. He lives next door to us.", "Mr. Dat, who", "lives next door to us, works in the bank || works in the bank, lives next door to us", "Mệnh đề quan hệ không xác định với who.", "He → who, đặt trong dấu phẩy.", "Ông Đạt, người sống cạnh nhà chúng tôi, làm ở ngân hàng."),
 """• cheaper than. • is cut. • has taught for. • asked if she would … the next day. • , who ….""")

cues = (
 cu("It / be / the first time / Mai / travel / by plane.", "It is the first time Mai has {travelled|traveled} by plane || It was the first time Mai had {travelled|traveled} by plane || It is the first time that Mai has {travelled|traveled} by plane || It was the first time that Mai had {travelled|traveled} by plane", "It is the first time + hiện tại hoàn thành.", "has travelled by plane.", "Đây là lần đầu Mai đi máy bay."),
 cu("The room / be / not / large enough / hold / fifty people.", "The room {is not|isn't|was not|wasn't} large enough to hold fifty people", "adj + enough + to V.", "large enough to hold.", "Căn phòng không đủ rộng để chứa năm mươi người."),
 cu("Although / he / be / rich, / he / live / a simple life.", "Although he is rich, he lives a simple life || Although he was rich, he lived a simple life", "Although + mệnh đề.", "he lives a simple life.", "Dù giàu, ông ấy sống giản dị."),
 cu("Where / you / go / if / you / have / a free ticket?", "Where would you go if you had a free ticket || Where will you go if you have a free ticket", "Điều kiện loại 2: would + V, If + quá khứ.", "would you go if you had.", "Bạn sẽ đi đâu nếu có vé miễn phí?"),
 cu("My sister / take care / the baby / while / our mother / be / work.", "My sister takes care of the baby while our mother is at work || My sister took care of the baby while our mother was at work || My sister {is taking|will take} care of the baby while our mother is at work", "take care of; at work.", "takes care of … at work.", "Chị tôi chăm em bé khi mẹ đi làm."),
 """• the first time + has V3. • large enough to V. • Although. • would you go if. • take care of.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
