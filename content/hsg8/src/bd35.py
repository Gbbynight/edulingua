from kit8 import *

mcq = (
 mc(G, "The cheapest way to get to the island is ___ boat.", "by|on|with|in", "by + phương tiện.", "by boat.", ("on a boat (có mạo từ).", "Sai giới từ.", "in a boat (có mạo từ)."), "Cách rẻ nhất đến đảo là đi thuyền."),
 mc(G, "All her friends came to the station to ___ her off.", "see|say|show|look", "see sb off: tiễn.", "see her off.", ("Sai cụm.", "show off: khoe.", "Sai cụm."), "Tất cả bạn bè ra ga tiễn cô ấy."),
 mc(C, "“There's someone at the door!” – “___, I'm on the phone.”", "Just a minute|Never better|At any minute|Once a minute", "Just a minute: đợi chút.", "Đang nghe điện thoại → bảo đợi.", ("Khỏe hơn bao giờ hết.", "Bất cứ lúc nào.", "Mỗi phút một lần."), "“Có ai ở cửa kìa!” – “Đợi chút, tôi đang nghe điện thoại.”"),
 mc(G, "Is there anything in this shop ___ costs less than ten thousand dong?", "that|what|who|where", "anything + that.", "anything that costs.", ("what không đi sau anything.", "Chỉ người.", "Chỉ nơi chốn."), "Trong cửa hàng này có gì giá dưới mười nghìn đồng không?"),
 mc(G, "A true friendship should be based ___ trust.", "on|in|at|with", "be based on: dựa trên.", "based + on.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Tình bạn thật sự nên dựa trên lòng tin."),
 mc(G, "It's time you ___ to your grandparents. You haven't written for months.", "wrote|write|have written|will write", "It's time + S + quá khứ đơn.", "It's time you wrote.", ("Cần quá khứ đơn.", "Cần quá khứ đơn.", "Cần quá khứ đơn."), "Đã đến lúc bạn viết thư cho ông bà. Mấy tháng nay bạn chưa viết."),
 mc(G, "I'm sure he's ___ of running ten kilometres. He trains every day.", "capable|able|possible|likely", "capable of V-ing.", "capable + of.", ("able to V.", "possible không dùng cho người.", "likely to V."), "Mình chắc cậu ấy chạy được mười cây số. Ngày nào cậu cũng tập."),
 mc(V, "The factory is going to ___ twenty new workers next month.", "employ|enjoy|explain|export", "employ: thuê, tuyển.", "employ workers.", ("enjoy: thích.", "explain: giải thích.", "export: xuất khẩu."), "Tháng tới nhà máy sẽ tuyển hai mươi công nhân mới."),
 mc(G, "He wouldn't feel cold if he ___ thicker clothes.", "wore|wears|had worn|would wear", "Điều kiện loại 2.", "wouldn't feel … wore.", ("Loại 1.", "Loại 3.", "Không dùng would sau if."), "Nếu mặc áo dày hơn thì cậu ấy đã không thấy lạnh."),
 mc(G, "The lift operator ___ us not to touch the gate.", "warned|suggested|said|insisted", "warn sb not to V.", "warned us not to touch.", ("suggest + V-ing.", "say to sb.", "insist on V-ing."), "Người trực thang máy cảnh báo chúng tôi đừng chạm vào cửa."),
 """• by boat. • see sb off. • Just a minute. • anything that. • based on. • It's time you V2. • capable of. • employ. • Điều kiện loại 2. • warn sb not to.""")

verbs = (
 vb("By next July my father ___ (work) at this school for twenty-five years.", "will have worked || will have been working", "By + tương lai, for + khoảng → tương lai hoàn thành.", "By next July → will have worked.", "Đến tháng Bảy tới bố tôi đã dạy ở trường này hai mươi lăm năm."),
 vb("If I ___ (eat) breakfast this morning, I wouldn't be hungry now.", "had eaten", "Điều kiện hỗn hợp.", "this morning → had eaten.", "Nếu sáng nay ăn sáng thì giờ mình đã không đói."),
 vb("The teacher noticed two boys ___ (climb) over the wall.", "climbing || climb", "notice sb V-ing/V.", "noticed … climbing.", "Cô giáo để ý thấy hai cậu bé đang trèo tường."),
 vb("The children were made ___ (tidy) their room.", "to tidy", "be made + to V.", "were made to tidy.", "Bọn trẻ bị bắt dọn phòng."),
 vb("I'm delighted ___ (hear) that you have made so much progress.", "to hear", "delighted + to V.", "delighted to hear.", "Tôi rất vui khi nghe bạn tiến bộ nhiều đến thế."),
 """• will have worked by. • Điều kiện hỗn hợp. • notice sb V-ing. • be made to V. • delighted to V.""")

wfs = (
 fw("Fast food is popular because it is very ___ for busy people. (CONVENIENCE)", "convenient", "convenience → convenient: tiện lợi.", "very + tính từ.", "Đồ ăn nhanh được ưa chuộng vì rất tiện cho người bận rộn.", ["convenient|kənˈviːniənt|tiện lợi"]),
 fw("The company has ten thousand new phone ___. (SUBSCRIBE)", "subscribers|subscriptions", "subscribe → subscriber: thuê bao.", "Số nhiều sau ten thousand.", "Công ti có mười nghìn thuê bao điện thoại mới.", ["subscriber|səbˈskraɪbə(r)|thuê bao"]),
 fw("Friends need mutual ___ and respect. (UNDERSTAND)", "understanding", "understand → understanding: sự thấu hiểu.", "mutual + danh từ.", "Bạn bè cần thấu hiểu và tôn trọng lẫn nhau.", ["mutual|ˈmjuːtʃuəl|lẫn nhau"]),
 fw("Thousands of students work ___ in mountain villages every summer. (VOLUNTEER)", "voluntarily", "volunteer → voluntarily: tự nguyện.", "work + trạng từ.", "Mỗi hè hàng nghìn sinh viên tình nguyện làm việc ở các bản vùng cao.", ["voluntarily|ˈvɒləntrəli|tự nguyện"]),
 fw("Coal and oil are ___ that cannot be replaced quickly. (RESOURCEFUL)", "resources", "resourceful → resource: tài nguyên.", "are + danh từ số nhiều.", "Than và dầu là tài nguyên không thể thay thế nhanh.", ["replace|rɪˈpleɪs|thay thế"]),
 """• convenient. • subscribers. • understanding. • voluntarily. • resources.""")

errors = (
 fix("You can be proud of yourself for [have done] such a good job.", "having done|doing", "for + V-ing.", "have done → having done.", "Bạn có thể tự hào vì đã làm tốt như vậy."),
 fix("They spent their holidays [to teach] children in the mountains.", "teaching", "spend time V-ing.", "to teach → teaching.", "Họ dành kì nghỉ dạy trẻ em vùng cao."),
 fix("My old phone is incapable [in] storing so many photos.", "of", "incapable of.", "in → of.", "Điện thoại cũ của tôi không chứa nổi nhiều ảnh thế."),
 fix("Mark wishes he [is] good at mathematics like his sister.", "were|was", "wish + quá khứ đơn.", "is → were.", "Mark ước mình giỏi toán như chị."),
 fix("I accused him [for] reading my diary.", "of", "accuse sb of.", "for → of.", "Mình buộc tội cậu ấy đọc nhật kí của mình."),
 """• for having done. • spend time V-ing. • incapable of. • wish + V2. • accuse of.""")

preps = (
 pp("Phone networks have spread ___ the whole country.", "across|over|throughout|through|to", "spread across: lan khắp.", "spread + across.", "Mạng điện thoại đã phủ khắp cả nước."),
 pp("I congratulated her ___ passing the exam.", "on", "congratulate sb on V-ing.", "congratulated + on.", "Tôi chúc mừng cô ấy thi đỗ."),
 pp("Plastic bottles can be made ___ warm jackets.", "into", "make A into B.", "bottles → jackets: into.", "Chai nhựa có thể được làm thành áo ấm."),
 pp("The plane was diverted ___ Hue because of the fog in Da Nang.", "to", "divert to: chuyển hướng đến.", "diverted + to.", "Máy bay chuyển hướng ra Huế vì Đà Nẵng có sương mù."),
 pp("There are over five hundred words ___ this small dictionary.", "in", "in a dictionary.", "in this dictionary.", "Cuốn từ điển nhỏ này có hơn năm trăm từ."),
 """• spread across. • congratulate on. • make into. • divert to. • in a dictionary.""")

cl = ("""Every spring something strange happens in Kyoto: people run to work a little more slowly. The cherry trees are in flower, and nobody wants to miss them, because the blossom {1} for only about a week.

Monks and emperors have written about the flowers in their diaries {2} more than a thousand years. They noted the day when the hills turned pink and the parties began. They were thinking about poems and rice wine, not about science. But today their diaries {3} very useful.

Professor Yasuyuki Aono spent years reading them. He had to learn to read old Japanese handwriting first. When he put all the dates together, he saw that for eight hundred years the trees had flowered around the middle of April. Then, about 1830, the line on his graph began to go {4}. In 2021 the flowers opened fully on 26 March, earlier than ever before. The city has become warmer, and the trees know it.

“An emperor who described a party has helped us {5} the climate,” said one scientist. So keep a diary. You never know who will need it.""", [
 ("lasts|ends|spends|leaves", "last: kéo dài.", "lasts for about a week.", ("end: kết thúc.", "spend: dành.", "leave: rời.")),
 ("for|since|during|from", "for + khoảng thời gian.", "for more than a thousand years.", ("since + mốc.", "Không đi với have written như vậy.", "from … to.")),
 ("are|is|were|be", "today, diaries số nhiều → are.", "today their diaries are.", ("Số ít.", "Quá khứ.", "Nguyên thể.")),
 ("down|up|high|away", "Hoa nở sớm hơn → ngày giảm: down.", "từ giữa tháng Tư về tháng Ba.", ("Trái nghĩa.", "Sai cụm.", "Sai nghĩa.")),
 ("to understand|understanding|understood|for understand", "help sb (to) V.", "helped us to understand.", ("Cần to V.", "Cần to V.", "Sai cấu trúc.")),
], """• last. • for + khoảng thời gian. • diaries are. • go down. • help sb to V.""",
"""Mỗi mùa xuân ở Kyoto có chuyện lạ: người ta đi làm chậm hơn một chút. Hoa anh đào nở, và không ai muốn bỏ lỡ, vì hoa chỉ {1} kéo dài khoảng một tuần.

Các nhà sư và hoàng đế đã viết về hoa trong nhật kí {2} suốt hơn một nghìn năm. Họ ghi lại ngày đồi chuyển hồng và tiệc bắt đầu. Họ nghĩ đến thơ và rượu, không nghĩ đến khoa học. Nhưng ngày nay những cuốn nhật kí ấy {3} rất hữu ích.

Giáo sư Yasuyuki Aono dành nhiều năm đọc chúng. Trước hết ông phải học đọc chữ viết tay tiếng Nhật cổ. Khi ghép mọi ngày lại, ông thấy suốt tám trăm năm hoa nở vào khoảng giữa tháng Tư. Rồi khoảng năm 1830, đường trên biểu đồ bắt đầu đi {4} xuống. Năm 2021 hoa nở rộ ngày 26 tháng 3, sớm hơn bao giờ hết. Thành phố ấm lên, và cây biết điều đó.

“Một vị hoàng đế tả bữa tiệc đã giúp chúng ta {5} hiểu khí hậu,” một nhà khoa học nói. Vậy hãy viết nhật kí. Biết đâu có người cần đến.""")

reading = ("""Peat looks like wet black earth. It is made of plants that died thousands of years ago but never rotted completely, because they were lying in cold water without air. In Ireland people have cut it, dried it and burnt it in their fireplaces for centuries.

It is a perfect place to hide things. In 1950 two brothers were cutting peat near Tollund in Denmark when they found a dead man with a rope around his neck. They could see the hairs on his chin. The brothers thought that he had been murdered a few days before, and they called the police. In fact he had died about two thousand four hundred years ago. The scientists even found out what his last meal was: porridge with some fish.

Farmers have dug up stranger things. In Ireland pots of butter are discovered almost every year. People buried it, probably to keep it cool or to hide it from thieves, and then forgot where it was. One piece was three thousand years old. A cook who tasted a little old butter said that it was like strong cheese. Scientists do not recommend this.

But the most important thing hidden in the peat is carbon. Peatlands cover only three per cent of the land on earth, and they hold more carbon than all the world's forests together. When they are dried out for farming, the carbon goes into the air and makes the planet warmer. That is why Ireland's power stations have stopped burning peat, and why some men who used to cut it are now paid to make the land wet again.""", [
 ask("Why do dead plants not disappear in peat?", "There is cold water and no air.|There are no animals.|It is too hot.|People remove them.", "Đọc đoạn 1.", "they were lying in cold water without air.", ("Bài không nói vậy.", "Bài nói nước lạnh.", "Bài không nói vậy."), "Vì sao cây chết không phân hủy? – Nước lạnh, không có không khí."),
 ask("Why did the two brothers call the police?", "They believed it was a recent crime.|They had lost a rope.|They found some butter.|They saw a thief.", "Đọc đoạn 2.", "thought that he had been murdered a few days before.", ("Bài không nói vậy.", "Chuyện ở Ireland.", "Bài không nói vậy."), "Vì sao hai anh em gọi cảnh sát? – Tưởng án mạng mới xảy ra."),
 ask("What was the old butter probably put in the ground for?", "To keep it cool and safe|To feed animals|To make cheese|To make the land wet", "Đọc đoạn 3.", "to keep it cool or to hide it from thieves.", ("Bài không nói vậy.", "Chỉ so sánh vị.", "Bài không nói vậy."), "Bơ được chôn để làm gì? – Giữ mát và an toàn."),
 ask("What is true about peatlands?", "They store a lot of carbon.|They cover a third of the earth.|They are found only in Ireland.|They grow very fast.", "Đọc đoạn cuối.", "they hold more carbon than all the world's forests together.", ("Chỉ ba phần trăm.", "Bài nhắc cả Đan Mạch.", "Bài không nói vậy."), "Điều gì đúng về đất than bùn? – Chứa rất nhiều carbon."),
 ask("What do some former peat cutters do now?", "They repair the peatlands.|They work in power stations.|They sell butter.|They grow forests.", "Đọc câu cuối.", "are now paid to make the land wet again.", ("Nhà máy thôi đốt than bùn.", "Bài không nói vậy.", "Bài không nói vậy."), "Một số người cắt than bùn giờ làm gì? – Phục hồi đất."),
], """Than bùn: khái niệm, phát hiện, vai trò với khí hậu.""",
"""Than bùn trông như đất đen ướt. Nó hình thành từ cây chết hàng nghìn năm trước nhưng không phân hủy hết, vì nằm trong nước lạnh không có không khí. Ở Ireland người ta cắt, phơi và đốt nó trong lò sưởi hàng thế kỉ nay.

Đó là nơi giấu đồ hoàn hảo. Năm 1950 hai anh em cắt than bùn gần Tollund ở Đan Mạch thì thấy một người chết với sợi dây quanh cổ. Họ nhìn thấy cả râu trên cằm. Hai anh em tưởng ông bị giết vài ngày trước nên gọi cảnh sát. Thật ra ông chết khoảng hai nghìn bốn trăm năm trước. Các nhà khoa học còn biết bữa ăn cuối của ông: cháo với ít cá.

Nông dân còn đào được thứ lạ hơn. Ở Ireland gần như năm nào người ta cũng tìm thấy những hũ bơ. Người xưa chôn bơ, có lẽ để giữ mát hoặc giấu kẻ trộm, rồi quên mất chỗ. Có miếng ba nghìn năm tuổi. Một đầu bếp nếm thử chút bơ cổ nói nó như phô mai nặng mùi. Các nhà khoa học không khuyến khích việc này.

Nhưng thứ quan trọng nhất giấu trong than bùn là carbon. Đất than bùn chỉ phủ ba phần trăm đất liền nhưng chứa nhiều carbon hơn mọi khu rừng trên thế giới cộng lại. Khi bị rút nước để làm ruộng, carbon thoát vào không khí và làm hành tinh nóng lên. Vì thế nhà máy điện của Ireland đã thôi đốt than bùn, và vài người từng cắt than nay được trả tiền để làm đất ướt trở lại.""")

rws = (
 rw("They made the children stay inside.", "The children were", "made to stay inside", "be made to V.", "made … stay → were made to stay.", "Bọn trẻ bị bắt ở trong nhà."),
 rw("If the plane hadn't been late, we would have caught the train.", "Had", "the plane not been late, we would have caught the train", "Đảo ngữ điều kiện loại 3.", "If the plane hadn't → Had the plane not.", "Nếu máy bay không trễ thì chúng tôi đã kịp tàu."),
 rw("I know this town well, but I lost my way.", "Although", "I know this town well, I lost my way || I knew this town well, I lost my way", "Although + mệnh đề.", "but → Although.", "Dù biết rõ thị trấn, tôi vẫn lạc đường."),
 rw("“You took my dictionary,” Lan said to me.", "Lan accused", "me of taking her dictionary || me of having taken her dictionary", "accuse sb of V-ing.", "→ accused me of taking.", "Lan buộc tội mình lấy từ điển của bạn ấy."),
 rw("While he was crossing the road, I noticed him.", "I noticed", "him crossing the road || him {while|as} he was crossing the road", "notice sb V-ing.", "→ noticed him crossing.", "Tôi để ý thấy anh ấy đang qua đường."),
 """• be made to V. • Had … not V3. • although. • accuse of V-ing. • notice sb V-ing.""")

cues = (
 cu("This / be / the first time / my sister / see / snow.", "This is the first time my sister has seen snow || This was the first time my sister had seen snow || This is the first time that my sister has seen snow || This was the first time that my sister had seen snow", "the first time + hiện tại hoàn thành.", "has seen snow.", "Đây là lần đầu em gái tôi thấy tuyết."),
 cu("Coal and oil / must / use / economically / before / they / run out.", "Coal and oil must be used economically before they run out", "must be V3; run out.", "must be used … run out.", "Than và dầu phải được dùng tiết kiệm trước khi cạn."),
 cu("We / congratulate / Hoang / win / first prize / yesterday.", "We congratulated Hoang on winning first prize yesterday || We congratulated Hoang on winning the first prize yesterday", "congratulate sb on V-ing.", "congratulated … on winning.", "Hôm qua chúng tôi chúc mừng Hoàng đoạt giải nhất."),
 cu("Mobile phones / become / cheaper / and / cheaper / these days.", "Mobile phones are becoming cheaper and cheaper these days || Mobile phones have become cheaper and cheaper these days", "these days → hiện tại tiếp diễn; càng ngày càng.", "are becoming cheaper and cheaper.", "Dạo này điện thoại di động càng ngày càng rẻ."),
 cu("Not until / her mother / tell / her / Mai / remember / the appointment.", "Not until her mother told her did Mai remember the appointment || Not until her mother had told her did Mai remember the appointment", "Not until + mệnh đề + đảo ngữ.", "Not until … told … did Mai remember.", "Mãi đến khi mẹ nhắc Mai mới nhớ lịch hẹn."),
 """• the first time + has V3. • must be used. • congratulate on. • cheaper and cheaper. • Not until … did.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
