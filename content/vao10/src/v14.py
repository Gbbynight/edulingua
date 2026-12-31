from kit10 import *
seed(14)

phon = ([
 p("p**ea**r|peə|eə|quả lê", "p**ea**|piː|iː|hạt đậu", "l**ea**ve|liːv|iː|rời đi", "sp**ea**k|spiːk|iː|nói"),
 p("ma**ch**ine|məˈʃiːn|ʃ|máy móc", "**ch**air|tʃeə|tʃ|cái ghế", "**ch**icken|ˈtʃɪkɪn|tʃ|gà", "ri**ch**|rɪtʃ|tʃ|giàu"),
 p("photo**s**|ˈfəʊtəʊz|z|bức ảnh", "hat**s**|hæts|s|cái mũ", "month**s**|mʌnθs|s|tháng", "chef**s**|ʃefs|s|đầu bếp"),
 p("open**ed**|ˈəʊpənd|d|đã mở", "dress**ed**|drest|t|đã mặc quần áo", "bak**ed**|beɪkt|t|đã nướng", "help**ed**|helpt|t|đã giúp"),
 p("tr**i**al|ˈtraɪəl|aɪ|sự thử", "m**i**lk|mɪlk|ɪ|sữa", "d**i**nner|ˈdɪnə|ɪ|bữa tối", "pr**i**nt|prɪnt|ɪ|in ấn"),
], """• ear trong pear, bear đọc /eə/. • ch trong machine, chef đọc /ʃ/; trong chair, rich đọc /tʃ/.
• -s đọc /z/ sau nguyên âm (photos); đọc /s/ sau /t, θ, f/. • -ed đọc /d/ sau /n/; đọc /t/ sau /s, k, p/.
• i trong trial đọc /aɪ/; trong milk, dinner, print đọc /ɪ/.""")

mcq = ([
 mc(V, "My uncle ___ up drinking coffee three months ago, and now he sleeps better.", "gave|made|took|turned", "give up + V-ing: từ bỏ.", "Bỏ cà phê nên ngủ ngon hơn → gave up.", ("make up: bịa ra; trang điểm.", "take up: bắt đầu (một sở thích), ngược ý.", "turn up: xuất hiện; vặn to."), "Ba tháng trước chú tôi bỏ uống cà phê, và giờ chú ngủ ngon hơn."),
 mc(V, "We usually eat rice, so let's have noodles today for a ___.", "change|reason|time|while", "for a change: để thay đổi không khí.", "Thường ăn cơm, hôm nay ăn mì → for a change.", ("for a reason: vì một lí do.", "for a time: trong một thời gian.", "for a while: trong một lúc."), "Chúng ta thường ăn cơm, vậy hôm nay ăn mì cho đổi món.", ["for a change|fɔːr ə tʃeɪndʒ|để thay đổi"]),
 mc(G, "If I ___ a famous singer, I would give free concerts for children.", "were|am|be|will be", "Câu điều kiện loại 2: If + were, would + V.", "would give → were.", ("am dùng trong câu loại 1.", "Động từ chưa chia.", "Mệnh đề if không dùng will."), "Nếu tôi là ca sĩ nổi tiếng, tôi sẽ hát miễn phí cho trẻ em."),
 mc(G, "The librarian asked me ___.", "which book I was looking for|which book was I looking for|which book I am looking for|I was looking for which book", "Câu hỏi gián tiếp: từ để hỏi + S + V (lùi thì), không đảo ngữ.", "“Which book are you looking for?” → which book I was looking for.", ("Sai vì đảo ngữ.", "Chưa lùi thì.", "Từ để hỏi phải đứng trước chủ ngữ."), "Cô thủ thư hỏi tôi đang tìm cuốn sách nào."),
 mc(G, "Your village sells a lot of fruit to China, ___?", "doesn't it|isn't it|don't they|didn't it", "Vế trước hiện tại đơn khẳng định → đuôi doesn't + it.", "sells → doesn't; Your village → it.", ("Vế trước không dùng is.", "Your village là số ít.", "Sai thì."), "Làng bạn bán rất nhiều hoa quả sang Trung Quốc, đúng không?"),
 mc(G, "Our teacher suggested ___ a play for the end of the year.", "putting on|put on|to put on|puts on", "suggest + V-ing.", "Sau suggested → putting on.", ("Thiếu -ing.", "suggest không đi với to V.", "Sai dạng động từ."), "Thầy giáo gợi ý dàn dựng một vở kịch cho dịp cuối năm.", ["put on a play|pʊt ɒn ə pleɪ|dàn dựng vở kịch"]),
 mc(C, "Waiter: “Would you like some ice cream?” – Lan: “___”", "Yes, please.|Yes, I am.|Yes, I would like to.|Yes, I do.", "Would you like + danh từ? → Yes, please. / No, thanks.", "Người phục vụ mời món → Yes, please.", ("Không trả lời câu hỏi Would you like.", "Thừa to: like to phải đi với động từ.", "Trả lời câu hỏi Do you …?"), "Người phục vụ: “Cháu dùng kem nhé?” – Lan: “Vâng ạ.”"),
 mc(G, "Which is ___ river in Vietnam?", "the longest|longest|longer|the most long", "So sánh nhất với tính từ ngắn: the + adj-est.", "long → the longest.", ("Thiếu the.", "So sánh hơn dùng khi so hai đối tượng.", "Tính từ ngắn không dùng most."), "Con sông nào dài nhất ở Việt Nam?"),
 mc(G, "Please don't open the box ___ your sister comes home.", "until|as soon as|while|when", "not … until: không … cho đến khi.", "Chờ chị về mới mở → until.", ("as soon as: ngay khi, không hợp với don't open.", "while: trong khi.", "when: khi, sẽ thành cấm mở lúc chị về."), "Đừng mở hộp cho đến khi chị con về nhé."),
 mc(G, "I'll never forget the morning ___ we saw the sea for the first time.", "when|which|where|whose", "when thay cho từ chỉ thời gian.", "the morning + mệnh đề đủ chủ ngữ, tân ngữ → when.", ("which phải làm chủ ngữ hoặc tân ngữ.", "where thay cho nơi chốn.", "whose chỉ sở hữu."), "Tôi sẽ không bao giờ quên buổi sáng lần đầu chúng tôi nhìn thấy biển."),
], """• give up. • for a change. • điều kiện loại 2. • câu hỏi gián tiếp. • doesn't it? • suggest + V-ing. • Yes, please. • the longest. • not … until. • the morning when.""")

wfs = ([
 fw("Two ___ students from Japan are staying with families in our town. (CHANGE)", "exchange", "ex- + change → exchange: trao đổi.", "exchange student: học sinh trao đổi.", "Hai học sinh trao đổi người Nhật đang ở cùng các gia đình trong thị trấn tôi.", ["exchange student|ɪksˈtʃeɪndʒ ˈstjuːdnt|học sinh trao đổi"]),
 fw("My parents ___ me to join the drawing contest last year. (COURAGE)", "encouraged", "courage → encourage (động từ): khuyến khích.", "last year → quá khứ đơn: encouraged.", "Năm ngoái bố mẹ khuyến khích tôi tham gia cuộc thi vẽ.", ["encourage|ɪnˈkʌrɪdʒ|khuyến khích"]),
 fw("The ___ of the local people made our trip wonderful. (FRIENDLY)", "friendliness", "friendly → friendliness (danh từ): sự thân thiện.", "The + danh từ + of → friendliness.", "Sự thân thiện của người dân địa phương làm chuyến đi của chúng tôi thật tuyệt.", ["friendliness|ˈfrendlinəs|sự thân thiện"]),
 fw("It snowed so ___ that the road to Mau Son was closed. (HEAVY)", "heavily", "heavy → heavily (trạng từ): (mưa, tuyết) nhiều, nặng hạt.", "Bổ nghĩa cho động từ snowed → trạng từ.", "Tuyết rơi dày đến nỗi đường lên Mẫu Sơn bị đóng.", ["heavily|ˈhevɪli|nhiều, nặng hạt"]),
 fw("After a noisy week in the city, I love my ___ village. (PEACE)", "peaceful", "peace → peaceful (tính từ): yên bình.", "my + tính từ + village → peaceful.", "Sau một tuần ồn ào ở thành phố, tôi yêu ngôi làng yên bình của mình.", ["peaceful|ˈpiːsfl|yên bình"]),
], """• exchange student. • encourage chia quá khứ. • -ness tạo danh từ. • rain/snow heavily. • tính từ + danh từ.""")

cl = ("""What is the most useful machine in your home? Many people would {1} you to say the television or the computer, but my grandmother always says the fridge.

When she was a child, food went bad very quickly in summer. Families had to buy fresh food every morning, and in {2}, many people could not eat meat more than twice a week. The fridge {3} families to keep food for several days. It also {4} that fish from the coast could be sold in towns far from the sea.

Doctors like the fridge too. Many medicines must be kept cold, so without it, hospitals in hot countries would have serious problems. It is not a beautiful machine, and nobody talks about it much, but {5} general, it has made our lives healthier.""", [
 ("expect|think|hope|believe that", "expect somebody to V: nghĩ rằng, mong ai sẽ làm gì.", "expect you to say.", ("Không nói think somebody to V.", "Không nói hope somebody to V.", "that phải đi với mệnh đề.")),
 ("fact|detail|short|danger", "in fact: thực ra, thực tế là.", "Bổ sung thông tin cụ thể cho câu trước → in fact.", ("in detail: một cách chi tiết.", "in short: nói ngắn gọn, dùng để kết luận.", "in danger: gặp nguy hiểm.")),
 ("allowed|let|made|had", "allow somebody to V: cho phép ai làm gì.", "Phía sau có to keep → allowed.", ("let sb + V, không có to.", "make sb + V, không có to.", "have sb + V, không có to.")),
 ("meant|means|was meant|meaning", "mean that: có nghĩa là; kể chuyện ở quá khứ → meant.", "could be sold ở quá khứ → meant.", ("Sai thì so với could be sold.", "Bị động, sai nghĩa.", "Thiếu động từ chính cho câu.")),
 ("in|on|at|of", "in general: nhìn chung.", "Cụm cố định in general.", ("Không nói on general.", "Không nói at general.", "Không nói of general.")),
], """• expect sb to V. • in fact. • allow sb to V (let/make sb V). • mean that. • in general.""",
"""Máy móc nào hữu ích nhất trong nhà bạn? Nhiều người sẽ {1} nghĩ bạn trả lời là ti vi hay máy tính, nhưng bà tôi luôn nói là tủ lạnh.

Khi bà còn nhỏ, vào mùa hè thức ăn rất nhanh hỏng. Các gia đình phải mua thức ăn tươi mỗi sáng, và {2} thực tế, nhiều người không được ăn thịt quá hai lần một tuần. Tủ lạnh {3} cho phép các gia đình giữ thức ăn trong vài ngày. Nó cũng {4} có nghĩa là cá từ vùng biển có thể được bán ở những thị trấn xa biển.

Bác sĩ cũng thích tủ lạnh. Nhiều loại thuốc phải được giữ lạnh, nên nếu không có nó, bệnh viện ở các nước nóng sẽ gặp vấn đề nghiêm trọng. Nó không phải là cỗ máy đẹp, và chẳng ai nói nhiều về nó, nhưng {5} nhìn chung, nó đã làm cuộc sống của chúng ta lành mạnh hơn.""")

reading = ("""Songkran is the traditional New Year festival of Thailand. It takes place every year from 13 to 15 April, which is the hottest time of the year there. Most offices and schools close, and many people who work in Bangkok go back to their home towns to be with their families.

Water is the most important part of the festival. In the past, young people poured a little scented water on the hands of their parents and grandparents to show respect and wish them good luck. Families also cleaned their houses and washed the statues of Buddha at the temple. These customs are still kept today.

However, Songkran is now best known for its water fights. For three days, people of all ages stand in the streets with buckets and water guns and throw water at everyone who passes by. Nobody gets angry, because the water is thought to wash away the bad luck of the old year. Thousands of tourists come to join in the fun. If you go there in April, put your phone in a plastic bag and don't wear your best clothes!""", [
 ask("When is Songkran celebrated?", "In the hottest time of the year.|At the end of December.|In the rainy season.|Every weekend in April.", "Đọc câu 2 của đoạn 1.", "Từ 13 đến 15 tháng 4, the hottest time of the year.", ("Lễ hội vào tháng 4.", "Bài không nói đến mùa mưa.", "Lễ hội kéo dài ba ngày."), "Songkran được tổ chức khi nào? – Vào thời điểm nóng nhất trong năm."),
 ask("Why did young people pour water on their grandparents' hands?", "To show respect.|To make them feel cool.|To play a joke on them.|To clean the house.", "Tìm từ poured ở đoạn 2.", "Đoạn 2: to show respect and wish them good luck.", ("Trời nóng nhưng đây không phải lí do bài nêu.", "Bài không nói là trò đùa.", "Dọn nhà là một phong tục khác."), "Vì sao người trẻ rót nước lên tay ông bà? – Để thể hiện lòng kính trọng."),
 ask("All of the following are mentioned EXCEPT ___.", "people send cards to their friends|many offices are closed|people visit the temple|tourists take part in water fights", "Tìm từng ý trong bài, ý nào không có là đáp án.", "Bài không nhắc đến việc gửi thiệp.", ("Đoạn 1: Most offices and schools close.", "Đoạn 2: washed the statues of Buddha at the temple.", "Đoạn 3: tourists come to join in the fun."), "Điều nào KHÔNG được nhắc đến? – Mọi người gửi thiệp cho bạn bè."),
 ask("People do not get angry when they get wet because ___.", "water is believed to wash away bad luck|they are wearing raincoats|the water is always warm|the police ask them not to", "Đọc mệnh đề because ở đoạn 3.", "Đoạn 3: the water is thought to wash away the bad luck of the old year.", ("Bài không nhắc áo mưa.", "Bài không nói nước ấm.", "Bài không nhắc cảnh sát."), "Mọi người không giận khi bị ướt vì tin rằng nước cuốn trôi vận xui."),
 ask("Which of the following is NOT true about Songkran?", "Only children take part in the water fights.|It lasts for three days.|Many people go back to their home towns.|It is a New Year festival.", "Đối chiếu từng phương án với bài.", "Đoạn 3: people of all ages.", ("Từ 13 đến 15 tháng 4.", "Đoạn 1 nói nhiều người về quê.", "Câu đầu bài."), "Điều nào KHÔNG đúng về Songkran? – Chỉ trẻ em tham gia té nước."),
], """Bài đọc giới thiệu lễ hội Songkran: thời gian, phong tục cũ, nét mới. Câu hỏi EXCEPT và NOT true: tìm từng ý trong bài rồi loại dần.""",
"""Songkran là lễ hội năm mới truyền thống của Thái Lan. Lễ hội diễn ra hằng năm từ ngày 13 đến 15 tháng 4, thời điểm nóng nhất trong năm ở đó. Phần lớn cơ quan và trường học đóng cửa, và nhiều người làm việc ở Bangkok về quê để ở bên gia đình.

Nước là phần quan trọng nhất của lễ hội. Ngày trước, người trẻ rót một chút nước thơm lên tay bố mẹ và ông bà để thể hiện lòng kính trọng và chúc may mắn. Các gia đình cũng dọn nhà và lau rửa tượng Phật ở chùa. Những phong tục này vẫn được giữ đến ngày nay.

Tuy vậy, Songkran hiện nổi tiếng nhất nhờ màn té nước. Trong ba ngày, người ở mọi lứa tuổi đứng trên phố với xô và súng nước, té nước vào tất cả những ai đi qua. Không ai giận, vì người ta cho rằng nước cuốn trôi vận xui của năm cũ. Hàng nghìn du khách đến hòa vào cuộc vui. Nếu bạn đến đó vào tháng 4, hãy bỏ điện thoại vào túi ni lông và đừng mặc bộ quần áo đẹp nhất!""")

rws = ([
 rw("I have never seen such a big fish before.", "This is the first", "time {|that }I have {|ever }seen such a big fish || time {|that }I've {|ever }seen such a big fish", "This is the first time + hiện tại hoàn thành.", "have never seen before → the first time I have seen.", "Đây là lần đầu tôi thấy một con cá to như vậy."),
 rw("It isn't necessary for you to bring any food.", "You", "{don't|do not} {need|have} to bring any food || {needn't|need not} bring any food", "It isn't necessary to V = don't have to / don't need to V.", "isn't necessary → don't have to.", "Bạn không cần mang đồ ăn theo."),
 rw("“Can I use your ruler, Phuong?” asked Tuan.", "Tuan asked Phuong if", "he could use {her|his} ruler || he can use {her|his} ruler", "Câu hỏi có/không gián tiếp: if + S + lùi thì.", "Can I use your → if he could use her.", "Tuấn hỏi Phương xem mình có thể dùng thước kẻ của bạn không."),
 rw("“Why don't you ask your brother for help?” Linh said to me.", "Linh suggested", "{that |}I {should ask|ask|asked} my brother for help || asking my brother for help || me asking my brother for help", "Why don't you + V? → suggested that S + (should) + V.", "Why don't you ask → suggested that I should ask.", "Linh gợi ý tôi nên nhờ anh trai giúp."),
 rw("My room isn't big enough for a desk.", "I wish", "{that |}my room {were|was} big enough for a desk", "wish + quá khứ đơn (were/was).", "isn't → were/was.", "Ước gì phòng tôi đủ rộng để kê bàn."),
], """• This is the first time + hiện tại hoàn thành. • don't have to. • asked if + could. • suggested that. • wish + were.""")

cues = ([
 cu("My mother / always / tell / us / be / polite / old people.", "My mother always {tells|told} us to be polite to old people || My mother {is always telling|has always told} us to be polite to old people", "tell somebody to V; polite to somebody.", "always tells us to be polite to.", "Mẹ luôn dặn chúng tôi phải lễ phép với người già."),
 cu("A lot / tourists / come / see / the flower festival / spring.", "A lot of tourists {come|came|will come} to see the flower festival {in|every|in the} spring", "a lot of; to V chỉ mục đích; in spring.", "come to see … in spring.", "Vào mùa xuân rất nhiều du khách đến xem lễ hội hoa."),
 cu("My cousin / keen / play / chess.", "My cousin is {|very }keen on playing chess || My cousin was keen on playing chess", "be keen on + V-ing: rất thích.", "is keen on playing.", "Em họ tôi rất thích chơi cờ vua."),
 cu("The film / we / watch / last night / be / about / a brave dog.", "The film {|which |that }we watched last night {was|is} about a brave dog", "Mệnh đề quan hệ rút gọn đại từ tân ngữ; last night → watched.", "The film we watched last night was about.", "Bộ phim chúng tôi xem tối qua kể về một chú chó dũng cảm."),
 cu("You'd better / take / a map / in case / you / get / lost.", "You'd better take a map in case you get lost || You had better take a map in case you get lost", "had better + V; in case + hiện tại đơn.", "take; in case you get lost.", "Bạn nên mang theo bản đồ phòng khi bị lạc."),
], """• tell sb to V. • to V chỉ mục đích. • keen on + V-ing. • mệnh đề quan hệ. • had better V … in case.""")

build(14, Y21, phon, mcq, wfs, cl, reading, rws, cues)
