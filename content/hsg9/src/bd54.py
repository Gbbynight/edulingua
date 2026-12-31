from kit9 import *

mcq = ([
 mc(G, "Had the farmer not dug a well there, the old coins ___.", "would never have been found|would never be found|will never be found|had never been found", "Đảo ngữ điều kiện loại 3: Had … not V3, would have been V3.", "→ would never have been found.", ("Điều kiện loại 2.", "Điều kiện loại 1.", "Thiếu would."), "Nếu người nông dân không đào giếng ở đó thì những đồng xu cổ đã không bao giờ được tìm thấy."),
 mc(G, "___ in the sea before, the children were afraid of the waves.", "Not having swum|Having not swim|Not swim|Haven't swum", "Not having V3: vì chưa từng.", "before → Not having swum.", ("Sai dạng động từ.", "Thiếu dạng phân từ.", "Không mở đầu mệnh đề phân từ."), "Vì chưa từng bơi ở biển, bọn trẻ sợ sóng."),
 mc(G, "Please keep your voices ___; the baby has just fallen asleep.", "low|lowly|lowness|to low", "keep + O + tính từ.", "→ keep your voices low.", ("lowly: thấp kém.", "Danh từ.", "Sai cấu trúc."), "Xin nói nhỏ thôi; em bé vừa ngủ."),
 mc(G, "I'll wait here while you ___ the tickets.", "are buying|will buy|will be buying|bought", "Sau while chỉ tương lai: dùng thì hiện tại.", "→ while you are buying.", ("Không dùng will sau while.", "Không dùng will sau while.", "Sai thì."), "Tôi sẽ đợi ở đây trong lúc bạn mua vé."),
 mc(G, "It is thought ___ too much sugar makes children noisy, but scientists disagree.", "that|which|what|of", "It is thought that + mệnh đề.", "→ that.", ("which không dùng sau It is thought.", "what không nối được mệnh đề đầy đủ.", "of + danh từ."), "Người ta cho rằng ăn nhiều đường làm trẻ con ồn ào, nhưng các nhà khoa học không đồng ý."),
 mc(G, "The lifeguard warned us ___ swimming near the rocks.", "against|not|out|away", "warn somebody against V-ing.", "→ warned us against swimming.", ("Phải là warned us not to swim.", "Sai giới từ.", "Sai giới từ."), "Nhân viên cứu hộ cảnh báo chúng tôi đừng bơi gần những tảng đá."),
 mc(V, "Somebody has ___ my bicycle! It was here a minute ago.", "stolen|robbed|thieved of|burgled", "steal something.", "Lấy trộm vật → stolen.", ("rob somebody/a bank (of something).", "Sai cụm từ.", "burgle a house."), "Ai đó đã lấy trộm xe đạp của tôi! Một phút trước nó còn ở đây."),
 mc(V, "An elder sister should ___ a good example to the younger ones.", "set|do|make|put", "set an example: làm gương.", "→ set a good example.", ("Không nói do an example.", "Không nói make an example to theo nghĩa này.", "Không nói put an example."), "Chị cả nên làm gương tốt cho các em."),
 mc(V, "The salesman was so charming that we were all taken ___ by his lies.", "in|off|up|after", "take somebody in: lừa.", "lies → taken in.", ("take off: cởi, cất cánh.", "take up: bắt đầu (sở thích).", "take after: giống."), "Người bán hàng quyến rũ đến mức tất cả chúng tôi đều bị lời nói dối của anh ta đánh lừa."),
 mc(V, "It is hard for a small shop to ___ pace with the big stores.", "keep|hold|take|stay", "keep pace with: theo kịp.", "→ keep pace with.", ("Không nói hold pace with.", "Không nói take pace with.", "Không nói stay pace with."), "Một cửa hàng nhỏ khó mà theo kịp các cửa hàng lớn."),
 mc(V, "His silence ___ me to believe that he knew the answer.", "led|made|let|kept", "lead somebody to V: khiến ai.", "+ to believe → led.", ("make + O + V không to.", "let + O + V không to.", "keep + O + V-ing."), "Sự im lặng của anh ấy khiến tôi tin rằng anh biết câu trả lời."),
 mc(C, "“Do you think that the match will be cancelled?” – “___ I've bought a new shirt for it.”", "I hope not.|I don't hope so.|I hope no.|I'm not hoping it.", "Mong điều đó không xảy ra: I hope not.", "→ I hope not.", ("Người Anh không nói I don't hope so.", "Sai: phải là not.", "Sai cách nói."), "“Bạn nghĩ trận đấu có bị hủy không?” – “Mong là không. Mình đã mua áo mới để đi xem rồi.”"),
], """• Had … not V3, would have been V3. • Not having V3. • keep + O + adj. • while + hiện tại. • It is thought that. • warn against V-ing. • steal/rob; set an example; take in; keep pace with; lead somebody to V; I hope not.""")

wfs = ([
 fw("Sherlock Holmes was very ___ about poisons and cigars. (KNOW)", "knowledgeable", "know → knowledge → knowledgeable: am hiểu.", "very + tính từ + about.", "Sherlock Holmes rất am hiểu về chất độc và xì gà.", ["knowledgeable|ˈnɒlɪdʒəbl|am hiểu"]),
 fw("Our players were ___: they had eleven and we had only nine. (NUMBER)", "outnumbered", "number → outnumber: đông hơn.", "were + V3.", "Cầu thủ của chúng tôi bị áp đảo về số lượng: họ có mười một người còn chúng tôi chỉ có chín.", ["outnumber|ˌaʊtˈnʌmbə|đông hơn"]),
 fw("I had the ___ to break my leg on the first day of the holiday. (FORTUNE)", "misfortune", "fortune → misfortune: điều không may.", "the + danh từ; gãy chân → không may.", "Tôi không may bị gãy chân ngay ngày đầu kì nghỉ.", ["misfortune|ˌmɪsˈfɔːtʃuːn|điều không may"]),
 fw("My brother is famous for his ___. There is a sandwich under his bed. (TIDY)", "untidiness", "tidy → untidy → untidiness: sự bừa bộn.", "his + danh từ; bánh dưới giường → phủ định.", "Anh tôi nổi tiếng bừa bộn. Dưới giường anh ấy có một cái bánh mì kẹp.", ["untidiness|ʌnˈtaɪdinəs|sự bừa bộn"]),
 fw("The fastest runner was ___ for starting too early. (QUALIFY)", "disqualified", "qualify → disqualify: loại khỏi cuộc thi.", "was + V3.", "Người chạy nhanh nhất bị loại vì xuất phát quá sớm.", ["disqualify|dɪsˈkwɒlɪfaɪ|loại khỏi cuộc thi"]),
 fw("___ are worried about the plastic in our rivers. (ENVIRONMENT)", "Environmentalists", "environment → environmentalist: nhà hoạt động môi trường.", "are → danh từ số nhiều chỉ người.", "Các nhà hoạt động môi trường lo lắng về rác nhựa trên sông.", ["environmentalist|ɪnˌvaɪrənˈmentəlɪst|nhà hoạt động môi trường"]),
 fw("The young doctor was kind but completely ___. It was his first day. (EXPERIENCE)", "inexperienced", "experience → experienced → inexperienced: thiếu kinh nghiệm.", "Ngày đầu tiên → phủ định.", "Vị bác sĩ trẻ tử tế nhưng hoàn toàn chưa có kinh nghiệm. Đó là ngày đầu tiên của anh.", ["inexperienced|ˌɪnɪkˈspɪəriənst|thiếu kinh nghiệm"]),
 fw("The storm hit the town quite ___; nobody was ready. (EXPECT)", "unexpectedly", "expect → unexpected → unexpectedly: bất ngờ.", "Bổ nghĩa cho hit → trạng từ.", "Cơn bão ập vào thị trấn khá bất ngờ; không ai kịp chuẩn bị.", ["unexpectedly|ˌʌnɪkˈspektɪdli|bất ngờ"]),
], """• knowledgeable, inexperienced. • outnumbered, disqualified. • misfortune, untidiness, environmentalists. • unexpectedly.""")

errors = ([
 fix("I'm [boring]. Let's go out and play football.", "bored", "Người cảm thấy → -ed.", "→ bored.", "Mình chán quá. Ra ngoài đá bóng đi."),
 fix("His [absent] from the meeting surprised everyone.", "absence", "his + danh từ.", "→ absence.", "Việc ông ấy vắng mặt ở cuộc họp làm ai cũng ngạc nhiên."),
 fix("This is a [careful] planned robbery, said the detective.", "carefully", "Bổ nghĩa cho planned → trạng từ.", "→ carefully planned.", "Thám tử nói đây là một vụ cướp được lên kế hoạch cẩn thận."),
 fix("A huge [number] of money was collected for the hospital.", "amount|sum", "amount/sum of + danh từ không đếm được.", "money → amount.", "Một số tiền khổng lồ đã được quyên góp cho bệnh viện."),
 fix("The ferry can carry sixty cars and [crossing] the lake in ten minutes.", "cross|crosses", "can carry … and cross: song song.", "→ cross.", "Phà có thể chở sáu mươi ô tô và qua hồ trong mười phút."),
], """• bored/boring. • absence. • carefully planned. • amount of money. • can V and V.""")

preps = ([
 pp("There is a serious lack ___ clean water in the camp.", "of", "a lack of: sự thiếu.", "→ lack of.", "Trong trại thiếu nước sạch trầm trọng."),
 pp("Our coach has resigned ___ his job at the club.", "from", "resign from: từ chức khỏi.", "→ resigned from.", "Huấn luyện viên của chúng tôi đã từ chức ở câu lạc bộ."),
 pp("Please keep ___ mind that the shop closes early today.", "in", "keep in mind: ghi nhớ.", "→ keep in mind.", "Xin nhớ rằng hôm nay cửa hàng đóng cửa sớm."),
 pp("The police are looking ___ the disappearance of the painting.", "into", "look into: điều tra.", "→ looking into.", "Cảnh sát đang điều tra vụ bức tranh biến mất."),
 pp("Mum was not surprised ___ the state of our kitchen.", "at|by", "surprised at/by.", "→ surprised at/by.", "Mẹ không ngạc nhiên về tình trạng căn bếp của chúng tôi."),
], """• a lack of; resign from; keep in mind; look into; surprised at/by.""")

cl = ("Đọc bài về chiếc thùng hàng làm thay đổi thế giới và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Your shoes, your phone and perhaps your breakfast have probably travelled in a large metal box. It is not an exciting object, {1} it has changed the world more than many famous inventions.

Before the 1950s, loading a ship was slow and expensive. Every sack, barrel and wooden case had to be carried on board {2} hand. A ship could spend as much time in port as at sea, and a {3} number of things were dropped, broken or stolen on the way.

Malcom McLean, an American, owned a lorry company. He is said to have had his idea one day while he was sitting in his lorry at the docks, waiting for {4} to unload it. Why not lift the whole box off the lorry and put it on the ship? It {5} him nearly twenty years to try it. In April 1956 an old oil ship left New Jersey {6} fifty-eight of his boxes on its deck.

The cost of loading fell from almost six dollars a ton to {7} than twenty cents. Later the boxes were all made the same size, so that any crane in any port could lift them. Suddenly it hardly {8} how far away a factory was. That is why a toy can cross two oceans and still cost less than a sandwich.""",
[
 ("but|so|because|unless", "but: nhưng.", "not exciting ↔ changed the world → but.", ("so: vì vậy.", "because: bởi vì.", "unless: trừ khi.")),
 ("by|with|on|in", "by hand: bằng tay.", "→ carried by hand.", ("Không nói with hand.", "on hand: có sẵn.", "in hand: đang có trong tay.")),
 ("large|much|big deal|lots", "a large number of: rất nhiều.", "→ a large number of things.", ("much không đi với number.", "Sai cụm từ.", "Không nói a lots number.")),
 ("somebody|nobody|whoever|them all", "wait for somebody to V.", "→ waiting for somebody to unload it.", ("nobody: không ai, sai nghĩa.", "whoever cần mệnh đề.", "Không rõ them là ai, sai văn cảnh.")),
 ("took|spent|lasted|passed", "It takes somebody + thời gian + to V.", "→ It took him nearly twenty years.", ("somebody spends time V-ing.", "last không đi với cấu trúc này.", "Thời gian trôi qua, sai cấu trúc.")),
 ("with|by|has|having been", "with + O + trên …: mang theo.", "→ with fifty-eight boxes on its deck.", ("by: bởi.", "Câu đã có động từ chính.", "Sai cấu trúc.")),
 ("less|fewer|least|lower", "less than + số tiền.", "→ less than twenty cents.", ("Với tiền, giá cả dùng less than.", "So sánh nhất.", "lower không đi với than twenty cents ở vị trí này.")),
 ("mattered|minded|cared|worried", "It hardly matters: hầu như không quan trọng.", "→ it hardly mattered how far.", ("mind cần chủ ngữ là người.", "care cần chủ ngữ là người.", "worry không hợp cấu trúc.")),
],
"""• by hand; a large number of; wait for somebody to V; It took him … to; with … on its deck; less than; it hardly matters.""",
"""Giày, điện thoại và có khi cả bữa sáng của bạn có lẽ đã đi trong một chiếc hộp kim loại lớn. {1}Nó không phải vật gì thú vị, nhưng nó đã thay đổi thế giới nhiều hơn nhiều phát minh nổi tiếng.

Trước những năm 1950, việc xếp hàng lên tàu chậm và tốn kém. {2}Từng bao tải, từng thùng, từng hòm gỗ phải khuân lên tàu bằng tay. {3}Một con tàu có thể nằm ở cảng lâu ngang thời gian đi biển, và rất nhiều thứ bị rơi, vỡ hoặc mất trộm dọc đường.

Malcom McLean, một người Mỹ, có một công ti xe tải. {4}Người ta kể rằng ông nảy ra ý tưởng vào một ngày đang ngồi trong xe tải ở bến cảng, đợi ai đó dỡ hàng. Sao không nhấc cả chiếc hộp ra khỏi xe và đặt lên tàu? {5}Ông mất gần hai mươi năm mới thử được. {6}Tháng Tư năm 1956, một con tàu chở dầu cũ rời New Jersey với năm mươi tám chiếc hộp của ông trên boong.

{7}Chi phí xếp hàng giảm từ gần sáu đô la một tấn xuống chưa tới hai mươi xu. Sau đó các hộp đều được làm cùng một cỡ để cần cẩu ở cảng nào cũng nhấc được. {8}Bỗng nhiên nhà máy ở xa bao nhiêu gần như không còn quan trọng. Đó là lí do một món đồ chơi có thể vượt hai đại dương mà vẫn rẻ hơn một chiếc bánh mì kẹp.""")

reading = ("Đọc bài về một bác sĩ và một chiếc máy bơm nước rồi chọn phương án đúng nhất cho mỗi câu hỏi.",
"""At the end of August 1854, people in one small part of London began to die. The disease was cholera. In ten days it killed more than five hundred people who lived within a few minutes' walk of each other, and those who could leave ran away.

Most doctors believed that cholera was carried by bad air. There was plenty of that in London, so the idea seemed reasonable. John Snow, who lived nearby, did not agree. If the air was the cause, he asked, why did the illness begin in the stomach and not in the lungs? He thought that the answer was in the water, but he needed to prove it.

So he went from door to door. He asked who had died and where they had got their water, and later he marked each death on a map. The marks were crowded around one place: a public water pump in Broad Street.

It was the exceptions that interested him most. Seventy men worked in a brewery next to the pump, and none of them had died. Snow learned that they were given free beer and hardly ever drank water. An old lady had died miles away, in a part of London where there was no cholera at all. Her sons told Snow that she had once lived in Broad Street, and liked the taste of the water so much that she had a bottle of it brought to her every day.

Snow took what he had learned to the local council. They did not really believe him, but they were frightened, and they agreed to take the handle off the pump. The number of new cases, which was already falling, soon dropped to almost nothing.

It would make a good ending to say that everybody thanked him. In fact the council put the handle back, and it was years before most doctors accepted that he had been right. Today there is a pump without a handle in the same street. A few steps away is a pub with Snow's name on it, which is a little unfortunate, because for most of his life he did not drink.""",
[
 ask("Why did Snow disagree with the other doctors?", "The first signs of the illness were not in the lungs.|There was no bad air in London.|He had been ill himself.|They had never visited the area.", "Tìm ý: “why did the illness begin in the stomach and not in the lungs?”", "Nếu do không khí thì phải bắt đầu ở phổi.", ("“There was plenty of that in London”", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Snow không đồng ý với các bác sĩ khác? – Dấu hiệu đầu tiên không ở phổi."),
 ask("What did the map show?", "Most of the dead had lived near the pump.|The disease was moving across London.|The brewery had dirty water.|Every house had its own pump.", "Tìm ý: “The marks were crowded around one place”.", "Các ca tử vong dồn quanh máy bơm.", ("Bệnh chỉ ở một khu nhỏ.", "Bài không nói vậy.", "Đó là máy bơm công cộng."), "Tấm bản đồ cho thấy gì? – Phần lớn người chết sống gần máy bơm."),
 ask("Why were the brewery workers safe?", "They did not usually drink water.|They lived in another part of the city.|They were given medicine.|They had left the area.", "Tìm ý: “they were given free beer and hardly ever drank water”.", "Họ uống bia, hầu như không uống nước.", ("Bài chỉ nói họ làm việc cạnh máy bơm.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao công nhân nhà máy bia an toàn? – Họ thường không uống nước."),
 ask("Why was the case of the old lady important?", "It connected the illness with the water and not with the place.|It proved that cholera was carried by air.|It showed that old people were in more danger.|It was the first death in London.", "Suy luận: bà sống nơi không có bệnh nhưng uống nước Broad Street.", "Bà ở xa mà vẫn mắc → do nước.", ("Ngược lại.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao trường hợp bà cụ quan trọng? – Nó cho thấy bệnh gắn với nước chứ không phải nơi ở."),
 ask("What happened after the danger had passed?", "The pump was used again.|The council thanked Snow.|Snow opened a pub.|A new pump was built miles away.", "Tìm ý: “In fact the council put the handle back”.", "Lắp lại tay bơm → dùng lại.", ("“It would make a good ending to say that …” – thực tế không phải.", "Quán rượu chỉ mang tên ông.", "Bài không nói vậy."), "Hết nguy hiểm, chuyện gì xảy ra? – Máy bơm được dùng lại."),
], """• cholera: bệnh tả. • lung: phổi. • stomach: dạ dày, bụng. • pump: máy bơm. • handle: tay cầm. • exception: ngoại lệ. • brewery: nhà máy bia. • council: hội đồng.
Mẹo làm bài: “It would make a good ending to say that …” báo trước rằng thực tế khác hẳn.""",
"""Cuối tháng Tám năm 1854, người dân ở một khu nhỏ của London bắt đầu chết. Đó là bệnh tả. Trong mười ngày, nó giết chết hơn năm trăm người sống cách nhau chỉ vài phút đi bộ, và ai đi được thì bỏ chạy.

Phần lớn bác sĩ tin rằng bệnh tả lan theo không khí bẩn. Ở London không thiếu thứ đó, nên ý kiến này nghe hợp lí. John Snow, sống gần đấy, không đồng ý. Ông hỏi, nếu nguyên nhân là không khí thì sao bệnh lại bắt đầu ở bụng chứ không ở phổi? Ông nghĩ câu trả lời nằm trong nước, nhưng ông cần chứng minh.

Thế là ông đi từng nhà. Ông hỏi ai đã chết và họ lấy nước ở đâu, rồi sau đó đánh dấu từng ca tử vong lên bản đồ. Các dấu chen chúc quanh một chỗ: máy bơm nước công cộng ở phố Broad.

Điều ông quan tâm nhất là những ngoại lệ. Bảy mươi người làm việc trong nhà máy bia cạnh máy bơm, và không ai chết. Snow được biết họ được uống bia miễn phí và hầu như không bao giờ uống nước. Một bà cụ chết ở cách đó nhiều dặm, nơi hoàn toàn không có bệnh tả. Các con trai bà kể với Snow rằng trước kia bà sống ở phố Broad, và thích vị nước ở đó đến mức ngày nào cũng cho người mang tới một chai.

Snow mang những gì mình tìm hiểu được tới hội đồng địa phương. Họ không thật sự tin ông, nhưng họ sợ, nên đồng ý tháo tay cầm của máy bơm. Số ca mới vốn đang giảm, chẳng bao lâu còn gần như bằng không.

Nếu nói rằng mọi người đều cảm ơn ông thì sẽ là một cái kết đẹp. Thực ra hội đồng đã lắp lại tay bơm, và phải nhiều năm sau phần lớn bác sĩ mới chấp nhận rằng ông đúng. Ngày nay trên con phố ấy có một máy bơm không tay cầm. Cách đó vài bước là một quán rượu mang tên Snow, hơi trớ trêu một chút, vì gần như cả đời ông không uống rượu.""")

op = ("Đọc bài về người bà mê bóng đá và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My grandmother is seventy-eight and has never kicked a ball. All the same, she has not missed a home match {1} 1995. She has her own seat, her own cushion and her own opinion of every referee.

It began by accident. Grandpa had two tickets, and his friend was ill, {2} he asked her to come. She took her knitting. By half-time she {3} dropped it under the seat and was standing up, shouting at the goalkeeper.

After Grandpa died, we thought she would stop going. She did stay at home for two matches. {4} one Saturday the bell rang, and there were four large men in red shirts at the door. They sat in the row behind her, and they had come to see {5} she was all right. One of them had brought her cushion.

Now they pick her {6} before every match. She makes sandwiches for all of them and tells them to wear scarves.

Last season the team lost eleven games one after {7} other. I asked her why she still went. She looked at me as if I had asked why people breathe. “Anyone can love a team that wins,” she said. “It's {8} they're losing that they need their grandmother.\"""",
[
 ("since", "has not missed … since + mốc.", "→ since 1995."),
 ("so", "so: vì vậy.", "Bạn ông ốm → so he asked her."),
 ("had", "By half-time + quá khứ hoàn thành.", "→ she had dropped it."),
 ("Then|But|Until", "Then: rồi.", "Trình tự câu chuyện → Then one Saturday."),
 ("if|whether|that", "see if/whether: xem có … không.", "→ to see if she was all right."),
 ("up", "pick somebody up: đón.", "→ pick her up."),
 ("the", "one after the other: liên tiếp.", "→ one after the other."),
 ("when|because|while", "It's when … that: nhấn mạnh thời gian.", "→ It's when they're losing that."),
],
"""• has not missed since; so; By half-time … had V3; see if; pick somebody up; one after the other; It's when … that.""",
"""Bà tôi bảy mươi tám tuổi và chưa từng đá bóng. {1}Dẫu vậy, từ năm 1995 bà không bỏ lỡ trận sân nhà nào. Bà có ghế riêng, đệm riêng và ý kiến riêng về từng trọng tài.

Mọi chuyện bắt đầu tình cờ. {2}Ông có hai vé, bạn ông lại ốm, nên ông rủ bà đi. Bà mang theo đồ đan. {3}Đến giờ nghỉ giữa hiệp, bà đã làm rơi nó dưới ghế và đang đứng hét thủ môn.

Sau khi ông mất, chúng tôi nghĩ bà sẽ thôi đi xem. Đúng là bà ở nhà hai trận. {4}Rồi một ngày thứ Bảy, chuông cửa reo, và có bốn người đàn ông to lớn mặc áo đỏ đứng ở cửa. {5}Họ ngồi hàng ghế sau bà, và họ đến xem bà có ổn không. Một người mang theo chiếc đệm của bà.

{6}Giờ trước mỗi trận họ đều đến đón bà. Bà làm bánh mì kẹp cho tất cả và nhắc họ quàng khăn.

{7}Mùa trước, đội thua mười một trận liên tiếp. Tôi hỏi bà sao bà vẫn đi. Bà nhìn tôi như thể tôi vừa hỏi vì sao người ta phải thở. "Đội thắng thì ai chẳng yêu được," bà nói. {8}"Chính lúc thua chúng nó mới cần bà.\"""")

rws = ([
 re_("I wasn't surprised to hear that Vy had won. → It came ___ to me to hear that Vy had won.", ["as no surprise", "as no great surprise"], "come as no surprise: không gây bất ngờ.", "→ as no surprise.", "Tôi không ngạc nhiên khi nghe tin Vy thắng."),
 re_("“Shall I carry your bag, Grandma?” said Huy. → Huy offered ___ bag.", ["to carry his grandma's", "to carry his grandmother's", "to carry Grandma's", "to carry her"], "offer to V: ngỏ ý giúp.", "→ to carry his grandma's.", "Huy ngỏ ý xách túi giúp bà."),
 re_("“Your garden is lovely, Mrs Hoa,” said the visitor. → The visitor complimented Mrs Hoa ___.", ["on her garden", "on her beautiful garden", "on how lovely her garden was", "on her lovely garden", "on having a lovely garden"], "compliment somebody on something: khen.", "→ on her garden.", "Vị khách khen khu vườn của cô Hoa."),
 re_("We couldn't start eating until Dad came home. → Only when Dad came home ___ eating.", ["could we start", "could we begin", "were we able to begin", "were we able to start"], "Only when … + đảo ngữ.", "→ could we start.", "Chỉ khi bố về chúng tôi mới được bắt đầu ăn."),
 re_("The rain began immediately after we left the house. → No sooner ___ the house than the rain began.", ["had we left"], "No sooner had S V3 than.", "→ had we left.", "Chúng tôi vừa ra khỏi nhà thì trời mưa."),
 re_("“Why can't you be more careful, Dat?” said his mother. → Dat's mother criticised him ___ more careful.", ["for not being", "for not having been"], "criticise somebody for (not) V-ing.", "→ for not being.", "Mẹ trách Đạt vì không cẩn thận hơn."),
], """• come as no surprise. • offer to V. • compliment on. • Only when … could we. • No sooner had … than. • criticise for not V-ing.""")

kws = ([
 key("The school has postponed the trip until May. (OFF) → The trip ___ until May.", ["has been put off", "has been put off by the school"], "put off: hoãn; bị động has been put off.", "→ has been put off.", "Chuyến đi đã bị hoãn tới tháng Năm."),
 key("A long walk would make you feel better. (DO) → A long walk would ___.", ["do you good", "do you a world of good", "do you some good", "do you a lot of good"], "do somebody good: có lợi cho.", "→ do you good.", "Đi bộ một quãng dài sẽ tốt cho bạn."),
 key("I should have listened more carefully in class. (ATTENTION) → I wish I ___ in class.", ["had paid more attention", "had paid better attention", "had paid attention", "had paid closer attention"], "wish + had V3; pay attention.", "→ had paid more attention.", "Giá mà tôi chú ý hơn trong lớp."),
 key("Mr Long often drives me to school. (LIFT) → Mr Long often ___ to school.", ["gives me a lift"], "give somebody a lift: cho đi nhờ.", "→ gives me a lift.", "Chú Long hay cho tôi đi nhờ xe tới trường."),
 key("Trinh can't decide whether to study music or medicine. (MINDS) → Trinh is ___ whether to study music or medicine.", ["in two minds about", "of two minds about", "of two minds", "in two minds", "in two minds as to"], "be in two minds: phân vân.", "→ in two minds about.", "Trinh phân vân không biết nên học nhạc hay học y."),
], """• put off. • do somebody good. • wish + had paid attention. • give somebody a lift. • be in two minds.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe giám đốc một trung tâm thể thao giới thiệu trung tâm mới. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Director: Good evening, and thank you for coming to our new sports centre. Ten years ago this building was a potato warehouse. If you breathe in deeply near the showers, you can still tell.
Director: Many of you have asked why the pool is so small. We had enough money for a big pool or for a small pool and a gym. We asked the people of the town, and they voted for the gym.
Director: The centre is open to everybody, but on Tuesday mornings it's only for people over sixty. Please don't laugh. Last Tuesday a lady of eighty-two beat me at table tennis.
Director: If you want to join, you don't have to pay for a whole year. You can pay month by month, and the first week is free. Most people stop coming after the second week, so think about it carefully.
Director: What we need now is helpers. We've got plenty of teachers and plenty of equipment, but we have nobody to look after the children while their parents exercise. If you can give us two hours a week, please talk to me.
Director: And now there's food in the café. I'm told that it's healthy. I'm sorry about that.""",
[
 lq("What was the building used for in the past?", "Storing potatoes|Making sports equipment|Growing vegetables|Washing clothes", "“Ten years ago this building was a potato warehouse.”", ("Bài không nói vậy.", "Khoai được cất chứ không trồng ở đây.", "Phòng tắm là của trung tâm bây giờ."), "Trước đây toà nhà dùng làm gì? – Chứa khoai tây."),
 lq("Why is the pool small?", "People in the town preferred to have a gym as well.|There was no more space.|The builders made a mistake.|Few people can swim.", "“We asked the people of the town, and they voted for the gym.”", ("Vấn đề là tiền.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bể bơi nhỏ? – Người dân muốn có thêm phòng tập."),
 lq("What happens on Tuesday mornings?", "Only older people can use the centre.|There is a table tennis match for children.|The centre is closed.|Entrance is free.", "“on Tuesday mornings it's only for people over sixty”", ("Người chơi là một bà cụ.", "Trung tâm vẫn mở cho người lớn tuổi.", "Chỉ tuần đầu là miễn phí."), "Sáng thứ Ba có gì? – Chỉ người lớn tuổi được dùng trung tâm."),
 lq("What does the director say about paying?", "The first week costs nothing.|You must pay for a year.|The second week is free.|It is cheaper in the mornings.", "“the first week is free”", ("“you don't have to pay for a whole year”", "Tuần thứ hai là lúc nhiều người bỏ.", "Bài không nói vậy."), "Giám đốc nói gì về việc trả tiền? – Tuần đầu miễn phí."),
 lq("Who does the centre need?", "People to take care of children|Teachers of gymnastics|Cooks for the café|Swimming champions", "“we have nobody to look after the children”", ("“We've got plenty of teachers”", "Bài không nói vậy.", "Bài không nói vậy."), "Trung tâm cần ai? – Người trông trẻ."),
], """• warehouse: nhà kho. • vote: bỏ phiếu. • beat: đánh bại. • equipment: thiết bị. • month by month: theo từng tháng. • exercise: tập thể dục.
Mẹo làm bài: “plenty of … but nobody to …” – điều cần nằm sau but.""")

lb = ("Nghe và điền từ", "Em sẽ nghe Ryan gọi điện đặt chỗ ở một nhà trọ. Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Carol: Mountain View Hostel. Can I help you?
Ryan: Hi. I'd like to book some beds for our walking club.
Carol: How many beds do you need?
Ryan: Sixteen, please. Nine boys and seven girls.
Carol: And which night?
Ryan: The third of October.
Carol: Yes, that's fine. It's eleven pounds each, and breakfast is included.
Ryan: Great. Do we need to bring sleeping bags?
Carol: No, we give you sheets and blankets. But please bring a towel. We've only got two, and one belongs to the dog.
Ryan: OK, towels. What time do you lock the door at night?
Carol: At half past ten. If you're late, you'll sleep with the sheep.
Ryan: We won't be late! How do we get there from the station?
Carol: Follow the river for two miles until you come to a church. The hostel's just behind it.
Ryan: Behind the church. And is there a shop near you?
Carol: No, but we sell bread and soup.
Ryan: What kind of soup?
Carol: Today it's onion. Yesterday it was onion, too.""",
[
 ln("Number of beds: ___", "16|sixteen", "“Sixteen, please.”", "Số giường: 16."),
 ln("Date: 3rd ___", "October", "“The third of October.”", "Ngày: 3 tháng Mười."),
 ln("Price: £___ each, with breakfast", "11|eleven", "“It's eleven pounds each, and breakfast is included.”", "Giá: 11 bảng mỗi người, có bữa sáng."),
 ln("Each person should bring a ___.", "towel", "“But please bring a towel.”", "Mỗi người mang theo một chiếc khăn tắm."),
 ln("The hostel is behind a ___.", "church", "“until you come to a church. The hostel's just behind it”", "Nhà trọ ở phía sau một nhà thờ."),
 ln("The hostel sells bread and ___.", "soup", "“we sell bread and soup”", "Nhà trọ bán bánh mì và xúp."),
], """• hostel: nhà trọ. • sheet: ga trải giường. • blanket: chăn. • towel: khăn tắm. • lock: khóa. • sheep: con cừu.
Mẹo làm bài: “Sixteen. Nine boys and seven girls.” – phiếu hỏi tổng số, đừng chép số thành phần.""")

build(54, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
