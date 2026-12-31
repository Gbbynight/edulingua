from kit9 import *

mcq = ([
 mc(G, "___ in 1912, the little theatre still has its first curtain.", "Built|Building|It was built|To build", "Rút gọn mệnh đề bị động → V3 đứng đầu câu.", "= As it was built.", ("Nhà hát được xây, không tự xây.", "Hai mệnh đề mà thiếu từ nối.", "to build chỉ mục đích."), "Được xây năm 1912, nhà hát nhỏ vẫn giữ tấm màn đầu tiên của mình."),
 mc(G, "___ you need any help, just ring this bell.", "Should|Would|Do|Shall", "Should + S + V = If: đảo ngữ điều kiện.", "→ Should you need.", ("Would không thay cho If như vậy.", "Do mở đầu câu hỏi.", "Shall không dùng trong cấu trúc này."), "Nếu cần giúp gì, bạn cứ rung chuông này."),
 mc(G, "By next Friday, Hana ___ here for exactly ten years.", "will have been working|will be working|has been working|worked", "Tương lai hoàn thành tiếp diễn: tính tới một mốc tương lai.", "By next Friday … for ten years.", ("Thiếu ý kéo dài tính tới mốc.", "Không đi với by next Friday.", "Quá khứ đơn, sai thì."), "Tính đến thứ Sáu tới, Hana sẽ làm việc ở đây tròn mười năm."),
 mc(G, "My bag is the same colour ___ yours.", "as|like|than|with", "the same … as: giống như.", "→ the same colour as.", ("Không nói the same … like.", "than đi với so sánh hơn.", "Không nói the same … with."), "Túi của tôi cùng màu với túi của bạn."),
 mc(G, "We need a room in ___ forty people can sit.", "which|that|where|it", "Giới từ + which: thay cho vật.", "sit in the room → in which.", ("that không đứng sau giới từ.", "where không đi sau in.", "it không nối mệnh đề."), "Chúng tôi cần một căn phòng ngồi được bốn mươi người."),
 mc(V, "A week by the sea will ___ you good.", "do|make|get|give", "do somebody good: tốt cho ai.", "→ do you good.", ("Không nói make you good với nghĩa này.", "Không nói get you good.", "Không nói give you good."), "Một tuần ở biển sẽ tốt cho bạn."),
 mc(V, "I'm trying to put ___ a little money every week for a new bike.", "aside|off|out|on", "put aside: để dành.", "money → put aside.", ("put off: hoãn.", "put out: dập tắt.", "put on: mặc vào."), "Tôi đang cố mỗi tuần để dành một ít tiền mua xe đạp mới."),
 mc(V, "Don't be taken ___ by his smile. He never pays his debts.", "in|up|over|off", "be taken in: bị lừa.", "→ taken in by his smile.", ("take up: bắt đầu (sở thích).", "take over: tiếp quản.", "take off: cất cánh, cởi."), "Đừng để nụ cười của anh ta đánh lừa. Anh ta chẳng bao giờ trả nợ."),
 mc(V, "Hello, this is room 12. Could you put me ___ to the kitchen, please?", "through|across|over|along", "put somebody through: nối máy.", "Gọi điện → put through.", ("put across: truyền đạt.", "Không dùng để nói nối máy.", "Không dùng để nói nối máy."), "Alô, phòng 12 đây. Anh nối máy giúp tôi tới nhà bếp được không?"),
 mc(V, "I was sure I heard my name, but my ears were playing ___ on me.", "tricks|games|jokes|fun", "play tricks on somebody: đánh lừa.", "→ playing tricks on me.", ("play games: chơi trò chơi.", "play jokes không nói về tai, mắt.", "have fun, không nói play fun."), "Tôi chắc là nghe ai gọi tên mình, nhưng tai đã đánh lừa tôi."),
 mc(V, "There will be a fifteen-minute ___ between the two halves of the play.", "interval|space|distance|gap year", "interval: giờ nghỉ giữa buổi diễn.", "the play → interval.", ("space: khoảng không.", "distance: khoảng cách.", "gap year: năm nghỉ trước đại học."), "Giữa hai phần của vở kịch sẽ có mười lăm phút nghỉ.", ["interval|ˈɪntəvl|giờ nghỉ giữa buổi"]),
 mc(C, "“What's the capital of Mongolia?” – “___”", "I haven't a clue.|Don't mention it.|It's up to you.|I couldn't help it.", "I haven't a clue: tôi không biết chút nào.", "Câu hỏi kiến thức → không biết.", ("Đáp lại lời cảm ơn.", "Tùy bạn quyết định.", "Tôi không kìm được."), "“Thủ đô Mông Cổ là gì nhỉ?” – “Mình chịu, không biết.”"),
], """• Built in 1912 (V3 đầu câu). • Should you need. • By next Friday … will have been V-ing. • the same … as. • in which. • do somebody good; put aside; be taken in; put through; play tricks on; interval; I haven't a clue.""")

wfs = ([
 fw("Her brother is a ___ musician who never had a lesson. (GIFT)", "gifted", "gift → gifted: có năng khiếu.", "Trước musician cần tính từ.", "Anh trai cô ấy là một nhạc công có năng khiếu mà chưa từng học buổi nào.", ["gifted|ˈɡɪftɪd|có năng khiếu"]),
 fw("In 1945 most people in our village were ___; they could not write their own names. (LITERATE)", "illiterate", "literate → illiterate: mù chữ.", "were + tính từ; không viết nổi tên → phủ định.", "Năm 1945, hầu hết người trong làng tôi mù chữ; họ không viết nổi tên mình.", ["illiterate|ɪˈlɪtərət|mù chữ"]),
 fw("The children always ___ when their mother is away. (BEHAVE)", "misbehave", "behave → misbehave: cư xử không ngoan.", "Chủ ngữ số nhiều + động từ hiện tại.", "Bọn trẻ luôn quậy phá khi mẹ đi vắng.", ["misbehave|ˌmɪsbɪˈheɪv|cư xử hư"]),
 fw("The two families looked at each other with ___. (HATE)", "hatred|hate", "hate → hatred: lòng căm ghét.", "with + danh từ.", "Hai gia đình nhìn nhau với lòng căm ghét.", ["hatred|ˈheɪtrɪd|lòng căm ghét"]),
 fw("His ___ cost him his place in the team. He never did what the coach said. (OBEY)", "disobedience", "obey → obedience → disobedience: sự không vâng lời.", "His + danh từ; không nghe lời → phủ định.", "Tính không vâng lời khiến cậu mất chỗ trong đội. Cậu chẳng bao giờ làm theo lời huấn luyện viên.", ["disobedience|ˌdɪsəˈbiːdiəns|sự không vâng lời"]),
 fw("The view from the top was so ___ that nobody spoke. (BREATH)", "breathtaking", "breath → breathtaking: đẹp đến nín thở.", "so + tính từ + that.", "Quang cảnh từ trên đỉnh đẹp đến mức chẳng ai nói gì.", ["breathtaking|ˈbreθteɪkɪŋ|đẹp đến nín thở"]),
 fw("There is no ___ that the letter was ever sent. (EVIDENT)", "evidence", "evident → evidence: bằng chứng.", "no + danh từ.", "Không có bằng chứng nào cho thấy lá thư đã được gửi đi.", ["evidence|ˈevɪdəns|bằng chứng"]),
 fw("Let me know your ___ before Friday, please. (DECIDE)", "decision", "decide → decision: quyết định.", "your + danh từ.", "Hãy cho tôi biết quyết định của bạn trước thứ Sáu.", ["decision|dɪˈsɪʒn|quyết định"]),
], """• gifted, illiterate, breathtaking. • misbehave. • hatred, disobedience, evidence, decision.""")

errors = ([
 fix("Somebody must have [take] the wrong coat by mistake.", "taken", "must have + V3.", "take → taken.", "Chắc ai đó đã lấy nhầm áo khoác."),
 fix("Hardly had the bus stopped [than] the children jumped out.", "when|before", "Hardly … when; No sooner … than.", "Hardly → when.", "Xe buýt vừa dừng thì bọn trẻ nhảy xuống."),
 fix("With [its] long necks, giraffes can eat leaves that no other animal can reach.", "their", "giraffes số nhiều → their.", "→ their long necks.", "Với cái cổ dài, hươu cao cổ ăn được những chiếc lá mà không con vật nào với tới."),
 fix("The farmer, together with his two sons, [sell] fruit at the market.", "sells", "S1, together with S2: V chia theo S1.", "The farmer → sells.", "Bác nông dân cùng hai con trai bán hoa quả ở chợ."),
 fix("[Learn] a new language after sixty is not impossible.", "Learning|To learn", "Chủ ngữ là hành động → V-ing/to V.", "→ Learning a new language.", "Học một ngôn ngữ mới sau tuổi sáu mươi không phải là không thể."),
], """• must have V3. • Hardly … when. • giraffes … their. • S1, together with S2 + V theo S1. • V-ing làm chủ ngữ.""")

preps = ([
 pp("Watch ___! There's a car coming.", "out", "watch out: coi chừng.", "→ Watch out!", "Coi chừng! Có xe đang tới."),
 pp("We set ___ before sunrise to avoid the heat.", "off|out", "set off: khởi hành.", "→ set off.", "Chúng tôi khởi hành trước lúc mặt trời mọc để tránh nóng."),
 pp("I picked ___ a little Thai during my month in Bangkok.", "up", "pick up: học lỏm được.", "→ picked up.", "Tôi học lỏm được ít tiếng Thái trong một tháng ở Băng Cốc."),
 pp("The bakery is so busy that they are going to take ___ two more people.", "on", "take on: tuyển thêm.", "two more people → take on.", "Tiệm bánh đông khách đến mức họ sắp tuyển thêm hai người."),
 pp("The teacher put Minh in charge ___ the class library.", "of", "in charge of: phụ trách.", "→ in charge of.", "Cô giáo giao Minh phụ trách thư viện lớp."),
], """• watch out; set off; pick up; take on; in charge of.""")

cl = ("Đọc bài về cuộc đi tìm kho báu trong thị trấn và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Last Sunday our town became a game. Forty teams stood in front of the town hall, and each of them was {1} an envelope. Inside there was a strange little poem and a map with no street names. The first team to find the treasure would win it.

The poem told us to look for “a lion that never eats”. We ran to the zoo, {2} was closed. Then my sister remembered the stone lion outside the bank. There was a number {3} under its foot. The number was a bus, the bus took us to the harbour, and in the harbour we had to ask a fisherman what time he usually {4} up. He said half past three, and he did not look happy about it.

By four o'clock my father wanted to {5} up. His shoes were full of water, and we had been to the bank three times. But my little brother, who had been very quiet, said that he {6} the answer. “The poem says that the treasure is where the game began,” he said. “We were standing {7} it.”

He was right. The treasure was a box of chocolates under the steps of the town hall. It would have been even better {8} two other teams had not been sitting there already, eating them.""",
[
 ("given|giving|gave|to give", "Bị động: be given something.", "each of them was … an envelope → given.", ("Chủ động, sai nghĩa.", "Cần V3 sau was.", "was to give: sẽ phải đưa, ngược nghĩa.")),
 ("which|that|where|it", "Mệnh đề quan hệ sau dấu phẩy: which.", "the zoo, which was closed.", ("that không đứng sau dấu phẩy.", "Sau chỗ trống thiếu chủ ngữ.", "it không nối hai mệnh đề.")),
 ("painted|paint|painting|to paint", "Rút gọn bị động: được sơn.", "a number (which was) painted.", ("Động từ nguyên mẫu, sai cấu trúc.", "Con số không tự sơn.", "to paint chỉ việc sắp làm.")),
 ("got|made|put|took", "get up: thức dậy.", "what time → got up.", ("make up: bịa, trang điểm.", "put up: dựng lên.", "take up: bắt đầu sở thích.")),
 ("give|end|turn|break", "give up: bỏ cuộc.", "→ wanted to give up.", ("end up: cuối cùng thành ra.", "turn up: xuất hiện.", "break up: chia tay.")),
 ("knew|has known|knows|is knowing", "Lùi thì trong lời nói gián tiếp.", "said that he knew.", ("Chưa lùi thì.", "Chưa lùi thì.", "know không chia tiếp diễn.")),
 ("on|over it|onto of|above of", "stand on: đứng trên.", "Kho báu nằm dưới bậc thềm → on it.", ("Thừa it.", "Sai cụm giới từ.", "above không đi với of.")),
 ("if|unless|whether|so", "would have been … if … had not: điều kiện loại 3.", "→ if two other teams had not.", ("unless đã mang nghĩa phủ định.", "whether không dùng cho điều kiện như vậy.", "so: vì vậy.")),
],
"""• was given; , which; painted (rút gọn); get up; give up; lùi thì: knew; stand on; would have … if … had not.""",
"""Chủ nhật vừa rồi, thị trấn của chúng tôi biến thành một trò chơi. {1}Bốn mươi đội đứng trước tòa thị chính, và mỗi đội được phát một chiếc phong bì. Bên trong có một bài thơ nhỏ kì lạ và một tấm bản đồ không ghi tên phố. Đội đầu tiên tìm thấy kho báu sẽ được nhận nó.

Bài thơ bảo chúng tôi tìm “con sư tử không bao giờ ăn”. {2}Chúng tôi chạy tới sở thú, nơi này đóng cửa. Rồi chị tôi nhớ ra con sư tử đá trước ngân hàng. {3}Có một con số được sơn dưới chân nó. {4}Con số là tuyến xe buýt, xe buýt đưa chúng tôi ra bến cảng, và ở bến cảng chúng tôi phải hỏi một ngư dân xem bác thường dậy lúc mấy giờ. Bác bảo ba rưỡi, và trông bác chẳng vui vẻ gì.

{5}Đến bốn giờ, bố tôi muốn bỏ cuộc. Giày bố đầy nước, và chúng tôi đã tới ngân hàng ba lần. {6}Nhưng em trai tôi, nãy giờ rất im lặng, nói rằng em biết câu trả lời. “Bài thơ nói kho báu nằm ở nơi trò chơi bắt đầu,” em nói. {7}“Lúc đó mình đang đứng trên nó.”

Em nói đúng. Kho báu là một hộp sô-cô-la dưới bậc thềm tòa thị chính. {8}Sẽ còn tuyệt hơn nữa nếu hai đội khác không ngồi sẵn ở đó mà ăn chúng.""")

reading = ("Đọc bài về một ngôi làng màu xanh và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Júzcar is a tiny village in the hills of southern Spain, and for centuries it looked exactly like its neighbours. Its houses were white, because white walls keep out the heat, and very few tourists ever stopped there. They were on their way to other white villages with better restaurants.

Then, in 2011, a film company had an idea. It was looking for a place to advertise a new film about the Smurfs, those small blue creatures with white hats, and it offered to paint the whole village blue. The company promised that when everything was over, it would paint the village white again. The people of Júzcar, who numbered just over two hundred, talked it over and agreed. It would be fun, they thought, and it would last a few months.

It took about four thousand litres of paint. The church was blue. The town hall was blue. Even some of the graves in the cemetery were blue. And then the tourists arrived, in numbers that nobody had imagined. Tens of thousands came in the first half-year to a village that used to see about three hundred visitors in twelve months. Suddenly there were jobs. People who had been planning to move to the city opened small cafés instead.

So when the film company came back, politely, with its white paint, the village held a vote. The result was not close. Júzcar has stayed blue ever since, although a few years later it lost the right to use the Smurfs themselves and had to take down their pictures. The visitors did not seem to mind very much. It turned out that they had come for the colour.

I like to imagine the oldest people in the village, sitting outside their blue doors in the evening. Someone once asked a woman there if she missed the white walls. She thought about it. "In summer, a little," she said. "Blue is hotter.\"""",
[
 ask("Why did few tourists visit Júzcar before 2011?", "It was nothing special.|It was too expensive.|Its people didn't want visitors.|There was no road to it.", "Tìm ý: “it looked exactly like its neighbours”.", "Làng giống hệt các làng trắng khác, quán ăn lại kém hơn.", ("Bài không nói về giá cả.", "Bài không nói vậy.", "Du khách vẫn đi qua đó."), "Vì sao trước 2011 ít khách tới Júzcar? – Làng không có gì đặc biệt."),
 ask("What did the villagers expect at first?", "That the blue walls would be temporary|That they would become rich|That the film would be made there|That young people would leave", "Tìm ý: “it would last a few months”.", "Công ty hứa sẽ sơn trắng trở lại.", ("Lượng khách khiến ai cũng bất ngờ.", "Công ty chỉ quảng cáo phim.", "Đó là chuyện trước khi có việc làm."), "Lúc đầu dân làng nghĩ gì? – Màu xanh chỉ là tạm thời."),
 ask("How did the blue paint change life in the village?", "People could earn a living there.|The church had to close.|The film company bought the cafés.|People became tired of tourists.", "Tìm ý: “Suddenly there were jobs.”", "Có việc làm nên người dân ở lại mở quán.", ("Nhà thờ chỉ được sơn xanh.", "Người dân tự mở quán.", "Bài không nói vậy."), "Màu sơn xanh thay đổi cuộc sống ở làng thế nào? – Người dân kiếm sống được ở đó."),
 ask("What does “The result was not close” mean?", "Most people voted the same way.|The vote took a long time.|Few people voted.|Nobody knew the result.", "Đoán nghĩa: not close = chênh lệch lớn.", "Júzcar giữ màu xanh vì đa số đồng ý.", ("close ở đây không nói về thời gian.", "Bài không nói số người bỏ phiếu ít.", "Kết quả rất rõ ràng."), "“The result was not close” nghĩa là gì? – Đa số bỏ phiếu giống nhau."),
 ask("What does the old woman's answer show?", "She sees one practical problem with blue walls.|She hates the new colour.|She wants to leave the village.|She has forgotten the white walls.", "Suy luận: “In summer, a little. Blue is hotter.”", "Tường trắng cản nóng tốt hơn.", ("Bà chỉ nói nhớ một chút vào mùa hè.", "Bài không nói vậy.", "Bà vẫn nhớ tường trắng."), "Câu trả lời của bà cụ cho thấy gì? – Bà thấy tường xanh có một điểm bất tiện."),
], """• neighbour: hàng xóm, làng bên. • advertise: quảng cáo. • litre: lít. • grave: ngôi mộ. • hold a vote: tổ chức bỏ phiếu. • take down: gỡ xuống.
Mẹo làm bài: đoạn 1 nói tường trắng “keep out the heat”; chi tiết đầu bài thường giúp hiểu câu đùa cuối bài.""",
"""Júzcar là một ngôi làng tí hon trên vùng đồi miền nam Tây Ban Nha, và suốt nhiều thế kỉ nó trông y hệt các làng bên. Nhà cửa màu trắng, vì tường trắng cản được nóng, và rất ít du khách dừng chân ở đó. Họ đang trên đường tới những ngôi làng trắng khác có quán ăn ngon hơn.

Rồi năm 2011, một công ty phim nảy ra ý tưởng. Họ đang tìm nơi quảng cáo cho bộ phim mới về Xì Trum, những sinh vật bé nhỏ màu xanh đội mũ trắng, và họ ngỏ ý sơn xanh cả làng. Công ty hứa khi mọi việc xong xuôi sẽ sơn trắng trở lại. Người dân Júzcar, chỉ hơn hai trăm người, bàn bạc rồi đồng ý. Họ nghĩ sẽ vui đấy, mà cũng chỉ kéo dài vài tháng.

Việc này tốn khoảng bốn nghìn lít sơn. Nhà thờ màu xanh. Tòa thị chính màu xanh. Ngay cả một số ngôi mộ trong nghĩa trang cũng màu xanh. Và rồi du khách kéo đến, đông tới mức không ai tưởng tượng nổi. Hàng chục nghìn người tới trong nửa năm đầu, ở một ngôi làng trước kia cả năm chỉ đón khoảng ba trăm khách. Bỗng nhiên có việc làm. Những người đang định chuyển lên thành phố lại mở quán cà phê nhỏ.

Vì thế, khi công ty phim lịch sự quay lại với sơn trắng, làng tổ chức bỏ phiếu. Kết quả chênh lệch rất rõ. Júzcar vẫn giữ màu xanh từ đó, dù vài năm sau làng mất quyền dùng hình Xì Trum và phải gỡ các bức tranh xuống. Du khách có vẻ không bận tâm lắm. Hóa ra họ đến vì màu sắc.

Tôi thích hình dung những cụ già nhất làng, buổi tối ngồi trước cánh cửa xanh của mình. Có người từng hỏi một bà cụ ở đó có nhớ những bức tường trắng không. Bà nghĩ một lát. "Mùa hè thì cũng hơi nhớ," bà nói. "Màu xanh nóng hơn.\"""")

op = ("Đọc bài về buổi học bơi của ông và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My grandfather was a sailor for thirty years, but he could not swim. Nobody knew this {1} last summer, when he fell off a boat in the park. The lake was only one metre {2}. He was not hurt, but he was very angry with himself.

The next day he went to the swimming pool and asked for lessons. The only class that had a free place was for beginners {3} the age of eight. “I don't mind,” he said, “if they {4}.”

So every Saturday he stood in the shallow end {5} eleven small children. They showed him how to put his face in the water. He told them stories about sharks, which did {6} help. After two months he could swim across the pool, and the teacher gave him a certificate with a picture {7} a duck on it.

He has put it on the wall, next {8} his medals from the navy. Visitors always ask about the medals. He prefers to talk about the duck.""",
[
 ("until|till|before", "not … until: mãi đến khi.", "Nobody knew this until last summer."),
 ("deep", "Số đo + tính từ: one metre deep.", "lake → deep."),
 ("under|below", "under the age of eight: dưới tám tuổi.", "beginners → under."),
 ("don't", "Lặp ý với trợ động từ: if they don't (mind).", "I don't mind if they don't."),
 ("with|beside|among|alongside", "cùng với mười một em nhỏ.", "→ with eleven small children."),
 ("not", "did not help: chẳng giúp được gì.", "Chuyện cá mập làm trẻ sợ → not."),
 ("of", "a picture of: bức hình (vẽ gì).", "→ a picture of a duck."),
 ("to", "next to: bên cạnh.", "→ next to his medals."),
],
"""• not … until; one metre deep; under the age of; if they don't; with; did not help; a picture of; next to.""",
"""Ông tôi làm thủy thủ ba mươi năm, nhưng ông không biết bơi. {1}Không ai biết điều này mãi tới mùa hè vừa rồi, khi ông ngã khỏi thuyền trong công viên. {2}Hồ chỉ sâu có một mét. Ông không bị thương, nhưng rất giận mình.

Hôm sau, ông tới bể bơi xin học. {3}Lớp duy nhất còn chỗ là lớp vỡ lòng cho trẻ dưới tám tuổi. {4}“Tôi không ngại,” ông nói, “nếu các cháu không ngại.”

{5}Thế là thứ Bảy nào ông cũng đứng ở đầu nông của bể cùng mười một em nhỏ. Các em chỉ cho ông cách úp mặt xuống nước. {6}Ông kể cho các em nghe chuyện cá mập, việc này chẳng giúp được gì. {7}Sau hai tháng, ông bơi được ngang bể, và thầy giáo tặng ông một tờ giấy chứng nhận có hình con vịt.

{8}Ông treo nó lên tường, cạnh những tấm huy chương hải quân. Khách tới nhà lúc nào cũng hỏi về huy chương. Ông thì thích nói về con vịt hơn.""")

rws = ([
 re_("They know that the king was fond of cheese. → The king is known ___ fond of cheese.", ["to have been"], "is known + to have V3.", "was → to have been.", "Người ta biết rằng nhà vua thích ăn phô mai."),
 re_("It was wrong of you to laugh at the clown's shoes. → I'd rather you ___ at the clown's shoes.", ["hadn't laughed", "had not laughed"], "I'd rather + S + quá khứ hoàn thành (việc đã qua).", "→ hadn't laughed.", "Giá mà bạn đừng cười đôi giày của chú hề."),
 re_("Somebody has suggested that the park should be closed at night. → It ___ that the park should be closed at night.", ["has been suggested"], "Bị động khách quan: It has been suggested that.", "→ has been suggested.", "Có đề nghị cho rằng công viên nên đóng cửa ban đêm."),
 re_("We could buy the house only because my uncle lent us money. → But for my uncle's money, we ___ the house.", ["couldn't have bought", "could not have bought", "wouldn't have bought", "would not have bought", "wouldn't have been able to buy", "would not have been able to buy"], "But for + N, S would/could (not) have V3.", "→ couldn't have bought.", "Nếu không có tiền của chú, chúng tôi đã không mua được ngôi nhà."),
 re_("When Trinh arrived at the station, she found no taxis. → On ___ at the station, Trinh found no taxis.", ["arriving", "arrival", "her arrival"], "On + V-ing/danh từ = khi.", "→ arriving/her arrival.", "Khi tới nhà ga, Trinh không thấy chiếc taxi nào."),
 re_("It's time for you to learn how to cook rice. → It's high time you ___ how to cook rice.", ["learned", "learnt"], "It's high time + S + quá khứ đơn.", "→ learned.", "Đã đến lúc em phải học nấu cơm."),
], """• is known to have been. • I'd rather you hadn't V3. • It has been suggested that. • But for + N. • On V-ing. • It's high time + quá khứ.""")

kws = ([
 key("Mr Khang lost his job in March. (OUT) → Mr Khang has been ___ since March.", ["out of work", "out of a job"], "out of work: thất nghiệp.", "→ out of work.", "Ông Khang thất nghiệp từ tháng Ba."),
 key("Nobody is allowed to feed the bears for any reason. (NO) → Under ___ anybody feed the bears.", ["no circumstances should", "no circumstances must", "no circumstances may", "no circumstances can"], "Under no circumstances + đảo ngữ.", "→ no circumstances should.", "Dù với lí do gì cũng không ai được cho gấu ăn."),
 key("I'm not feeling very well today. (WEATHER) → I'm feeling a bit ___ today.", ["under the weather"], "under the weather: hơi mệt, không khỏe.", "→ under the weather.", "Hôm nay tôi thấy hơi mệt."),
 key("That singer is famous, but I've forgotten her name. (WHOSE) → That singer, ___ I've forgotten, is famous.", ["whose name"], "whose + danh từ: chỉ sở hữu.", "→ whose name.", "Cô ca sĩ đó, tên cô ấy tôi quên mất, rất nổi tiếng."),
 key("Don't decide too quickly that he is guilty. (CONCLUSION) → Don't ___ that he is guilty.", ["jump to the conclusion", "come to the conclusion", "rush to the conclusion", "leap to the conclusion"], "jump to the conclusion: vội kết luận.", "too quickly → jump to the conclusion.", "Đừng vội kết luận là anh ấy có tội."),
], """• out of work. • Under no circumstances + đảo ngữ. • under the weather. • whose name. • jump to the conclusion.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Lucy kể cho Daniel nghe về buổi đi mua quần áo cùng em trai. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Daniel: Nice jacket, Lucy! Is it new?
Lucy: Yes. My brother chose it. I hate shopping, so I just stand there and Max brings me things.
Daniel: Your little brother? He's twelve!
Lucy: I know, but he's good at it. Our cousin's getting married in June, and Mum said we couldn't go in our football shirts.
Daniel: So where did you go?
Lucy: To that big shop in the square. As soon as we walked in, a woman asked us lots of questions. What sports did we play? What did we eat for breakfast? She said it helped her to understand us.
Daniel: That's strange. And did she?
Lucy: Well, she brought me a yellow dress with birds on it. Max laughed so much that he had to sit down. I usually wear grey, you see. He's the one who likes bright colours.
Daniel: Did you buy much?
Lucy: She showed us about twenty things. We bought two. This jacket, and a hat for Max.
Daniel: A hat? For a wedding?
Lucy: He hasn't taken it off since Saturday. He even wore it in the bath.""",
[
 lq("What does Lucy usually do when she goes shopping?", "She lets her brother choose for her.|She asks her mother for help.|She buys things very quickly.|She looks for sports clothes.", "“I just stand there and Max brings me things.”", ("Mẹ chỉ nói không được mặc áo bóng đá.", "Bài không nói vậy.", "Áo bóng đá là thứ họ có sẵn."), "Lucy thường làm gì khi đi mua sắm? – Để em trai chọn hộ."),
 lq("Why did they need new clothes?", "They were going to a wedding.|It was Max's birthday.|Their old clothes were too small.|They had joined a football team.", "“Our cousin's getting married in June”", ("Bài không nhắc tới sinh nhật.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao họ cần quần áo mới? – Họ sắp đi dự đám cưới."),
 lq("What did the shop assistant do first?", "She asked about their lives.|She offered them breakfast.|She showed them twenty hats.|She measured them.", "“a woman asked us lots of questions”", ("Cô chỉ hỏi họ ăn gì vào bữa sáng.", "Hai mươi món là chuyện sau đó, và không phải toàn mũ.", "Bài không nhắc tới việc đo."), "Cô bán hàng làm gì đầu tiên? – Hỏi về cuộc sống của họ."),
 lq("Why did Max laugh?", "The dress was not Lucy's style.|The dress was too big for Lucy.|The assistant fell over.|Lucy put on his hat.", "“I usually wear grey, you see.”", ("Bài không nói về cỡ váy.", "Max mới là người phải ngồi xuống.", "Bài không nói vậy."), "Vì sao Max cười? – Chiếc váy không hợp phong cách của Lucy."),
 lq("How many things did they buy?", "Two|One|Twelve|Twenty", "“She showed us about twenty things. We bought two.”", ("Họ mua áo khoác và mũ.", "Đó là tuổi của Max.", "Đó là số món được xem."), "Họ mua mấy món? – Hai món."),
], """• football shirt: áo bóng đá. • get married: kết hôn. • as soon as: ngay khi. • bright colours: màu sặc sỡ. • take off: cởi ra.
Mẹo làm bài: bài có nhiều con số (twelve, twenty, two); hãy ghi mỗi số kèm việc nó nói tới.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người đàn ông gọi điện tới khách sạn hỏi chỗ tổ chức buổi họp lớp. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Clara: Good afternoon, Flanders Hotel. Clara speaking.
Man: Hello. I'm planning a party for my old school class. We finished thirty years ago.
Clara: How lovely! When would you like to come?
Man: The first weekend in February, if you're free.
Clara: We are. How many people will there be?
Man: Sixty-five. Is there a room that's big enough?
Clara: Yes, the Garden Room. It's got its own piano, too.
Man: Wonderful. Our old music teacher's coming. She's ninety-one.
Clara: And would you like a hot dinner or a cold one?
Man: Hot, please. How much is that?
Clara: It's twenty-four pounds each, and that includes coffee.
Man: Good. Is it easy to park?
Clara: There's a free car park behind the hotel. Is there anything else?
Man: Yes. Could you put everybody's name on a badge, in big letters?
Clara: Of course. So that you can recognise each other?
Man: No. So that we can read them without our glasses.""",
[
 ln("Date: first weekend in ___", "February", "“The first weekend in February”", "Thời gian: cuối tuần đầu tiên của tháng Hai."),
 ln("Number of guests: ___", "65|sixty-five|sixty five", "“Sixty-five.”", "Số khách: 65."),
 ln("The reunion will be in the ___ Room.", "Garden", "“Yes, the Garden Room.”", "Phòng: phòng Garden."),
 ln("There is a ___ in the room.", "piano", "“It's got its own piano, too.”", "Trong phòng có đàn piano."),
 ln("Hot dinner: £___ each", "24|twenty-four|twenty four", "“It's twenty-four pounds each”", "Bữa tối nóng: 24 bảng mỗi người."),
 ln("Free car park ___ the hotel", "behind", "“There's a free car park behind the hotel.”", "Bãi đỗ xe miễn phí phía sau khách sạn."),
], """• include: bao gồm. • car park: bãi đỗ xe. • badge: thẻ tên. • recognise: nhận ra.
Mẹo làm bài: chỗ trống trước danh từ có the thường là tên riêng; chỗ trống giữa hai danh từ có thể là giới từ.""")

build(47, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
