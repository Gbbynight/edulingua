from kit8 import *

mcq = (
 mc(V, "If you want a new wooden table, you should talk to a ___.", "carpenter|plumber|mechanic|florist", "carpenter: thợ mộc.", "bàn gỗ → carpenter.", ("plumber: thợ sửa ống nước.", "mechanic: thợ máy.", "florist: người bán hoa."), "Muốn có bàn gỗ mới, bạn nên tìm thợ mộc."),
 mc(G, "___ delicious noodles! Did you make them yourself?", "What|What a|How|So", "What + adj + N số nhiều!", "What delicious noodles!", ("What a + N số ít.", "How + adj + S + V.", "Không mở đầu câu cảm này."), "Mì ngon quá! Bạn tự làm à?"),
 mc(G, "___ happens, I'll be on your side.", "Whatever|What|Which|That", "Whatever: bất cứ điều gì.", "Whatever happens.", ("Không mở đầu mệnh đề nhượng bộ.", "Sai cấu trúc.", "Sai cấu trúc."), "Dù chuyện gì xảy ra, mình vẫn ủng hộ bạn."),
 mc(G, "This is a quiet town, so ___ tourists come here.", "few|a few|little|a little", "few: rất ít (nghĩa phủ định).", "quiet → few tourists.", ("a few: một vài (nghĩa khẳng định).", "little + không đếm được.", "a little + không đếm được."), "Thị trấn này yên tĩnh nên ít khách đến."),
 mc(G, "Nobody is ready to leave, ___?", "are they|aren't they|is he|isn't he", "Nobody → they, đuôi khẳng định.", "Nobody is → are they.", ("Đã phủ định.", "Thay bằng they.", "Sai cả hai."), "Chưa ai sẵn sàng đi, phải không?"),
 mc(V, "My wife's mother is my ___.", "mother-in-law|stepmother|godmother|grandmother", "mother-in-law: mẹ vợ/chồng.", "mẹ của vợ.", ("stepmother: mẹ kế.", "godmother: mẹ đỡ đầu.", "grandmother: bà."), "Mẹ của vợ tôi là mẹ vợ tôi."),
 mc(G, "Your handwriting is quite ___ mine.", "different from|different than of|similar with|alike", "different from: khác.", "different + from.", ("Sai cấu trúc.", "similar to.", "alike không có tân ngữ."), "Chữ viết của bạn khá khác chữ mình."),
 mc(G, "Lan and her cousin look ___. People often take them for twins.", "alike|like|the same as|likely", "look alike: trông giống nhau.", "Không có tân ngữ → alike.", ("like + tân ngữ.", "the same as + tân ngữ.", "likely: có khả năng."), "Lan và chị họ trông giống nhau. Người ta hay tưởng là sinh đôi."),
 mc(G, "Canberra is ___ capital of Australia.", "the|a|an|–", "the capital of.", "the capital of Australia.", ("Chỉ có một thủ đô.", "Chỉ có một thủ đô.", "Cần the."), "Canberra là thủ đô của Úc."),
 mc(C, "“Would you mind moving your bag a little?” – “___”", "No, of course not.|Yes, I would like to.|No, I don't move it.|That's a good bag.", "Đồng ý với Would you mind: No, of course not.", "Không phiền → No, of course not.", ("Nghĩa là có phiền/không hợp.", "Từ chối thiếu lịch sự.", "Không hợp nghĩa."), "“Bạn dịch cái túi ra một chút được không?” – “Được chứ.”"),
 """• carpenter. • What + N số nhiều! • Whatever. • few. • Nobody …, are they. • mother-in-law. • different from. • look alike. • the capital. • No, of course not.""")

verbs = (
 vb("Look at those boys! They ___ (climb) the neighbour's mango tree.", "are climbing || 're climbing", "Look at …! → hiện tại tiếp diễn.", "Look → are climbing.", "Nhìn mấy cậu bé kìa! Các cậu đang trèo cây xoài nhà hàng xóm."),
 vb("Jeans ___ (sell) in more than a hundred countries nowadays.", "are sold", "Bị động hiện tại đơn.", "nowadays → are sold.", "Ngày nay quần bò được bán ở hơn một trăm nước."),
 vb("We ___ (not / hear) from Uncle Bay since he moved to Hue.", "haven't heard || have not heard", "since → hiện tại hoàn thành.", "since → haven't heard.", "Từ khi chú Bảy chuyển vào Huế chúng tôi chưa nhận tin."),
 vb("She avoided ___ (answer) my question.", "answering", "avoid + V-ing.", "avoided answering.", "Cô ấy tránh trả lời câu hỏi của tôi."),
 vb("He has little free time, so he ___ (rarely / watch) television.", "rarely watches", "Trạng từ tần suất → hiện tại đơn.", "rarely watches.", "Anh ấy ít thời gian rảnh nên hiếm khi xem ti vi."),
 """• are climbing. • are sold. • haven't heard since. • avoid V-ing. • rarely watches.""")

wfs = (
 fw("Vinh is always leaving things behind. His ___ makes his mother angry. (FORGETFUL)", "forgetfulness", "forgetful → forgetfulness: tính hay quên.", "His + danh từ.", "Vinh hay để quên đồ. Tính hay quên làm mẹ bạn ấy bực.", ["forgetfulness|fəˈɡetflnəs|tính hay quên"]),
 fw("Teenagers often follow the latest ___ in clothes. (FASHIONABLE)", "fashion|fashions", "fashionable → fashion: thời trang.", "the latest + danh từ.", "Thanh thiếu niên hay theo mốt quần áo mới nhất.", ["fashion|ˈfæʃn|thời trang"]),
 fw("The first jeans were strong and ___ trousers for workers. (COMFORT)", "comfortable", "comfort → comfortable: thoải mái.", "strong and + tính từ.", "Quần bò đầu tiên là loại quần bền và thoải mái cho công nhân.", ["comfortable|ˈkʌmftəbl|thoải mái"]),
 fw("The price of clothes ___ on the material. (DEPENDENT)", "depends", "dependent → depend on: phụ thuộc.", "Động từ số ít + on.", "Giá quần áo phụ thuộc vào chất liệu.", ["depend|dɪˈpend|phụ thuộc"]),
 fw("That actor is very ___. All my friends have his picture. (HANDSOMELY)", "handsome", "handsomely → handsome: đẹp trai.", "very + tính từ.", "Diễn viên đó rất đẹp trai. Bạn mình ai cũng có ảnh anh ấy.", ["handsome|ˈhænsəm|đẹp trai"]),
 """• forgetfulness. • fashion. • comfortable. • depends on. • handsome.""")

errors = (
 fix("Having a holiday abroad [are] very interesting.", "is", "V-ing làm chủ ngữ → số ít.", "are → is.", "Đi nghỉ ở nước ngoài rất thú vị."),
 fix("Ha Long is one of the most beautiful [bay] in the world.", "bays", "one of the + N số nhiều.", "bay → bays.", "Hạ Long là một trong những vịnh đẹp nhất thế giới."),
 fix("She asked me [where was the post office].", "where the post office was", "Câu hỏi gián tiếp không đảo ngữ.", "→ where the post office was.", "Cô ấy hỏi tôi bưu điện ở đâu."),
 fix("I don't like to work [with] my father-in-law's company.", "for|in|at", "work for a company.", "with → for.", "Tôi không thích làm cho công ti của bố vợ."),
 fix("There [is] a lot of people at the bus stop this morning.", "are|were", "a lot of people → số nhiều.", "is → are.", "Sáng nay có nhiều người ở bến xe buýt."),
 """• V-ing + is. • one of the + Ns. • Câu hỏi gián tiếp. • work for. • There are.""")

preps = (
 pp("Jeans are popular with young people all ___ the world.", "over|around|round|across", "all over the world: khắp thế giới.", "all + over.", "Quần bò được giới trẻ khắp thế giới ưa chuộng."),
 pp("He made the box ___ a piece of old wood.", "from|out of|with", "make sth from: làm từ.", "made + from.", "Anh ấy làm chiếc hộp từ một mẩu gỗ cũ."),
 pp("The shop is open every day ___ Mondays.", "except|but|except for|except on", "except: trừ.", "every day except Mondays.", "Cửa hàng mở mỗi ngày trừ thứ Hai."),
 pp("The girl ___ the long black hair is my sister.", "with", "with: có (đặc điểm).", "with long hair.", "Cô gái có mái tóc đen dài là chị tôi."),
 pp("They arrived ___ Singapore late at night.", "in", "arrive in + nước, thành phố.", "arrived + in.", "Họ đến Singapore lúc đêm khuya."),
 """• all over the world. • made from. • except. • with + đặc điểm. • arrive in.""")

cl = ("""In 1853 a young man called Levi Strauss sailed to San Francisco. Thousands of people were looking for gold in California, and Levi had a better idea: he sold things {1} the gold-diggers.

One of his customers was a tailor, Jacob Davis. A woman had asked Davis to make a pair of working trousers for her husband, a large man {2} trousers were always falling to pieces. Davis looked around his workshop. On the table there were some small copper pins that he used for horse blankets. He {3} them to hold the pockets on.

The trousers did not tear, and soon every worker in the town wanted a pair. Davis was afraid that somebody would steal his idea, but he hadn't got enough money to protect it, so he wrote a letter {4} Levi. In 1873 the two men became partners.

For eighty years jeans were for cowboys and miners. Then James Dean wore them in a film, and teenagers fell in love with them. Some schools {5} jeans, which only made them more popular. Today many people buy trousers with holes already in them. I wonder what the large man's wife would say.""", [
 ("to|with|by|at", "sell sth to sb.", "sold things to.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("whose|who|which|that", "whose: của người mà.", "a man whose trousers.", ("Không chỉ sở hữu.", "Chỉ vật.", "Không chỉ sở hữu.")),
 ("used|uses|was used|using", "Quá khứ đơn.", "He used them.", ("Sai thì.", "Bị động, sai nghĩa.", "Thiếu động từ chính.")),
 ("to|for|at|by", "write a letter to sb.", "a letter to Levi.", ("for: hộ, cho.", "Sai giới từ.", "by: bởi.")),
 ("banned|allowed|bought|washed", "ban: cấm.", "Cấm nên càng được thích.", ("Trái nghĩa.", "Không hợp nghĩa.", "Không hợp nghĩa.")),
], """• sell to. • whose. • quá khứ đơn. • write to. • ban.""",
"""Năm 1853 một chàng trai tên Levi Strauss đi tàu đến San Francisco. Hàng nghìn người đang tìm vàng ở California, còn Levi có ý hay hơn: anh bán đồ {1} cho người đào vàng.

Một khách hàng của ông là thợ may Jacob Davis. Một phụ nữ nhờ Davis may quần lao động cho chồng, một người to lớn {2} mà quần lúc nào cũng rách tơi tả. Davis nhìn quanh xưởng. Trên bàn có mấy chiếc đinh tán đồng nhỏ ông dùng cho chăn ngựa. Ông {3} dùng chúng để giữ túi quần.

Chiếc quần không rách, và chẳng mấy chốc công nhân nào trong thị trấn cũng muốn một chiếc. Davis sợ có người ăn cắp ý tưởng nhưng không đủ tiền bảo hộ, nên ông viết thư {4} cho Levi. Năm 1873 hai người thành đối tác.

Suốt tám mươi năm quần bò dành cho cao bồi và thợ mỏ. Rồi James Dean mặc nó trong phim, và thanh thiếu niên mê tít. Vài trường học {5} cấm quần bò, điều đó chỉ làm nó thêm được ưa chuộng. Ngày nay nhiều người mua quần có sẵn lỗ thủng. Tôi tự hỏi vợ của người đàn ông to lớn kia sẽ nói gì.""")

reading = ("""Dear Diary,

Today I became the captain of a football team that has never won a match.

It happened because nobody else put up a hand. Our school has had a girls' team since September, and we have lost six games. In the last one, against Tran Phu School, the score was 9–0. Their goalkeeper was eating an apple.

Mr. Luong, our coach, asked us to write down one thing that we do well. Thuy wrote, “We are never late.” Kim wrote, “We don't fight.” I couldn't think of anything, so I wrote, “We come back.” Mr. Luong read them aloud, and nobody laughed. Then he stuck my piece of paper on the door of the changing room.

After training I asked him what a captain has to do. “Run to the player who has made the mistake,” he said. “Not the one who has scored.” I've been thinking about that all evening.

Saturday, 4 p.m.
We lost again. 3–1! But look at that ONE. Thuy got the ball near the middle, closed her eyes (she told me later) and kicked. When it went in, we didn't know what to do. We had never practised that part. In the end all ten of us fell on top of her, and the referee had to ask us politely to get up.

In the second half Kim gave the ball away, and they scored. I ran to her. She looked at me and said, “What do I do now?” I said, “We come back.”

I've got a big bruise on my knee, and I can't stop smiling. We play Tran Phu again in May. I hope their goalkeeper has had breakfast.""", [
 ask("Why did the writer become captain?", "Nobody else wanted to.|She was the best player.|The coach was her father.|She had scored a goal.", "Đọc đoạn 2.", "because nobody else put up a hand.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bạn ấy thành đội trưởng? – Không ai khác xung phong."),
 ask("What does the detail about the apple show?", "The other goalkeeper had nothing to do.|The other goalkeeper was ill.|The match was in the morning.|The goalkeeper was kind.", "Suy luận.", "Tỉ số 9–0, thủ môn rảnh rỗi.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Chi tiết quả táo cho thấy gì? – Thủ môn đội bạn quá rảnh."),
 ask("What is a captain's job, according to Mr. Luong?", "To support a player who is in trouble|To score goals|To shout at the team|To talk to the referee", "Đọc đoạn 4.", "Run to the player who has made the mistake.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Theo thầy Lương, đội trưởng làm gì? – Động viên bạn mắc lỗi."),
 ask("What was new for the team on Saturday?", "They scored a goal.|They won the match.|They played with eleven players.|They were late.", "Đọc đoạn 5.", "look at that ONE. … We had never practised that part.", ("Họ thua 3–1.", "Bài không nói là mới.", "Họ không bao giờ muộn."), "Thứ Bảy có gì mới? – Ghi được bàn."),
 ask("What does “I hope their goalkeeper has had breakfast” mean?", "The goalkeeper will be busy this time.|The writer is worried about the goalkeeper.|The match will be early.|The writer is hungry.", "Hiểu câu đùa.", "Lần tới thủ môn sẽ không có thời gian ăn táo.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu cuối nghĩa là gì? – Lần này thủ môn sẽ bận rộn."),
], """Nhật kí đội trưởng: suy luận, câu đùa, tinh thần đồng đội.""",
"""Nhật kí thân mến,

Hôm nay mình thành đội trưởng của một đội bóng chưa thắng trận nào.

Chuyện là vì không ai khác giơ tay. Trường mình có đội nữ từ tháng Chín, và bọn mình đã thua sáu trận. Trận gần nhất gặp trường Trần Phú, tỉ số 9–0. Thủ môn của họ đứng ăn táo.

Thầy Lương, huấn luyện viên, bảo mỗi đứa viết ra một điều đội làm tốt. Thúy viết: “Bọn em không bao giờ đến muộn.” Kim viết: “Bọn em không đánh nhau.” Mình không nghĩ ra gì nên viết: “Bọn em luôn quay lại.” Thầy đọc to lên, không ai cười. Rồi thầy dán tờ giấy của mình lên cửa phòng thay đồ.

Sau buổi tập mình hỏi thầy đội trưởng phải làm gì. “Chạy đến chỗ bạn vừa mắc lỗi,” thầy nói. “Không phải bạn vừa ghi bàn.” Mình nghĩ về điều đó cả tối.

Thứ Bảy, 4 giờ chiều.
Lại thua. 3–1! Nhưng nhìn con số MỘT kia đi. Thúy có bóng gần giữa sân, nhắm mắt lại (sau này bạn ấy kể) và sút. Bóng vào, bọn mình chẳng biết làm gì. Phần đó chưa tập bao giờ. Cuối cùng cả mười đứa còn lại đè lên người Thúy, trọng tài phải lịch sự mời bọn mình đứng dậy.

Hiệp hai Kim để mất bóng và họ ghi bàn. Mình chạy đến. Bạn ấy nhìn mình hỏi: “Giờ làm sao?” Mình nói: “Bọn mình quay lại.”

Đầu gối mình bầm một mảng lớn, mà mình cười mãi không thôi. Tháng Năm lại gặp Trần Phú. Hi vọng thủ môn của họ ăn sáng rồi.""")

rws = (
 rw("How beautiful the flowers in your garden are!", "What", "beautiful flowers {in your garden|you have in your garden|there are in your garden|your garden has} || beautiful flowers you have got in your garden", "What + adj + N số nhiều!", "How beautiful … are → What beautiful flowers.", "Hoa trong vườn nhà bạn đẹp quá!"),
 rw("It is interesting to grow your own vegetables.", "Growing", "your own vegetables is interesting", "V-ing làm chủ ngữ.", "It is … to grow → Growing … is.", "Tự trồng rau rất thú vị."),
 rw("They will take the children to the zoo on Sunday.", "The children", "will be taken to the zoo on Sunday", "Bị động tương lai.", "will take → will be taken.", "Chủ nhật bọn trẻ sẽ được đưa đi sở thú."),
 rw("I started collecting stamps three years ago.", "I have", "{collected|been collecting} stamps for three years", "have V3 for.", "started … ago → have collected for.", "Mình sưu tầm tem được ba năm."),
 rw("“Where do you live, Khanh?” asked the policeman.", "The policeman asked", "Khanh where {he|she} lived", "Câu hỏi gián tiếp wh-.", "do you live → he lived.", "Chú công an hỏi Khánh sống ở đâu."),
 """• What + tính từ + N số nhiều! • V-ing chủ ngữ. • will be V3. • have V3 for. • asked where.""")

cues = (
 cu("Jeans / not / always / be / popular / teenagers.", "Jeans {haven't|have not} always been popular with teenagers || Jeans have not always been popular among teenagers || Jeans {are|were} not always popular {with|among} teenagers", "popular with; hiện tại hoàn thành.", "haven't always been popular with.", "Quần bò không phải lúc nào cũng được thiếu niên ưa chuộng."),
 cu("If / you / want / have / a dress / make, / you / should / go / a tailor.", "If you want to have a dress made, you should go to a tailor", "have sth V3.", "have a dress made.", "Nếu muốn may váy, bạn nên đến tiệm may."),
 cu("My hat / be / not / as / expensive / yours.", "My hat {is not|isn't} as expensive as yours || My hat {is not|isn't} so expensive as yours", "not as … as.", "isn't as expensive as yours.", "Mũ của mình không đắt bằng mũ của bạn."),
 cu("Why / you / not / wear / a coat / yesterday?", "Why {didn't you|did you not} wear a coat yesterday", "Câu hỏi phủ định quá khứ.", "Why didn't you wear.", "Sao hôm qua bạn không mặc áo khoác?"),
 cu("It / be / a long time / since / I / last / eat / ice cream.", "It is a long time since I last ate ice cream || {It's|It has} been a long time since I last ate ice cream", "It is … since + quá khứ đơn.", "since I last ate.", "Lâu lắm rồi mình chưa ăn kem."),
 """• popular with. • have sth V3. • not as … as. • Why didn't you. • It is a long time since.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
