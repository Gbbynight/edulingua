from kit7 import *

mcq = (
 mc(V, "Uncle Ben has a great sense of ___; he makes everyone laugh.", "humour|smile|laugh|joke", "a sense of humour: khiếu hài hước.", "Cụm cố định sense of humour.", ("smile: nụ cười.", "laugh: tiếng cười, không đi với a sense of.", "joke: chuyện cười."), "Chú Ben rất hài hước; chú làm mọi người đều cười.", ["sense of humour|ˌsens əv ˈhjuːmə|khiếu hài hước"]),
 mc(G, "Life on this island is very similar ___ life in my hometown.", "to|with|as|like", "similar to: tương tự như.", "similar + to.", ("with không đi với similar.", "as đi với the same.", "like đứng một mình, không theo sau similar."), "Cuộc sống trên đảo này rất giống ở quê tôi."),
 mc(G, "Please make ___ that all the windows are closed before you leave.", "sure|surely|certain of|ensure", "make sure (that): đảm bảo, kiểm tra chắc chắn.", "make sure that.", ("surely là trạng từ.", "Thừa of trước that.", "ensure là động từ, không đi sau make."), "Hãy kiểm tra chắc chắn mọi cửa sổ đã đóng trước khi về."),
 mc(V, "Nam hurt his leg, so he has to walk on ___ for a month.", "crutches|foot|wheels|bandages", "walk on crutches: đi bằng nạng.", "Đau chân → đi nạng.", ("on foot: đi bộ, không hợp với đau chân.", "wheel: bánh xe.", "bandage: băng gạc."), "Nam bị đau chân nên phải đi nạng một tháng.", ["crutches|ˈkrʌtʃɪz|cái nạng"]),
 mc(G, "This is the village ___ my father was born.", "where|which|that|when", "where thay cho nơi chốn, theo sau là mệnh đề đủ.", "born in the village → where.", ("which cần giới từ in.", "that cần giới từ in ở cuối.", "when thay cho thời gian."), "Đây là ngôi làng nơi bố tôi sinh ra."),
 mc(G, "A new swimming pool ___ in our town recently.", "has been opened|is opened|opens|was opening", "Bị động hiện tại hoàn thành: has been + V3; recently.", "Hồ bơi được mở gần đây → has been opened.", ("recently không đi với hiện tại đơn.", "recently không đi với hiện tại đơn.", "Hồ bơi không tự đang mở."), "Gần đây một hồ bơi mới được mở ở thị trấn chúng tôi."),
 mc(G, "The film was ___ boring that half of the audience left early.", "so|such|too|very", "so + tính từ + that: quá … đến nỗi.", "boring là tính từ → so.", ("such + (a) + tính từ + danh từ.", "too … to V.", "very không đi với that."), "Bộ phim chán đến mức một nửa khán giả về sớm."),
 mc(G, "“How long ___ the guitar?” – “Since I was ten.”", "have you played|do you play|did you play|are you playing", "How long + hiện tại hoàn thành; since.", "Since I was ten → have you played.", ("Hiện tại đơn không đi với since.", "Quá khứ đơn không diễn tả việc còn tiếp tục.", "Hiện tại tiếp diễn không đi với since."), "“Bạn chơi ghi-ta bao lâu rồi?” – “Từ khi mình mười tuổi.”"),
 mc(G, "The coach helped the team by ___ them to try again.", "encouraging|encourage|encouraged|to encourage", "by + V-ing: bằng cách.", "by → encouraging.", ("Sau giới từ không dùng V nguyên mẫu.", "Sau giới từ không dùng quá khứ.", "Sau giới từ không dùng to V."), "Huấn luyện viên giúp đội bằng cách động viên họ thử lại."),
 mc(V, "Television ___ both news and entertainment to people in faraway villages.", "brings|gets|goes|keeps", "bring sth to sb: mang … đến cho ai.", "brings … to people.", ("get sth to sb không dùng nghĩa này.", "go không có tân ngữ.", "keep: giữ."), "Ti-vi mang cả tin tức và giải trí đến người dân ở làng xa."),
 """• sense of humour. • similar to; the same as. • make sure that. • where + mệnh đề. • has been V3. • so + adj + that. • How long + have you V3? • by V-ing.""")

verbs = (
 vb("Nearly three quarters of the Earth's surface ___ (cover) with water.", "is covered", "Bị động hiện tại đơn, sự thật hiển nhiên.", "surface (số ít) … with water → is covered.", "Gần ba phần tư bề mặt Trái Đất được nước bao phủ."),
 vb("The first village fair ___ (hold) in 1998.", "was held", "Bị động quá khứ đơn: was + V3.", "in 1998 → was held.", "Hội làng đầu tiên được tổ chức năm 1998."),
 vb("My grandparents ___ (not visit) us since they moved to Da Lat.", "{have not|haven't} visited", "hiện tại hoàn thành + since + quá khứ đơn.", "since they moved → haven't visited.", "Ông bà chưa đến thăm chúng tôi từ khi chuyển đến Đà Lạt."),
 vb("When we arrived, the children ___ (do) an experiment in the lab.", "were doing", "Việc đang diễn ra khi việc khác xen vào → quá khứ tiếp diễn.", "When we arrived → were doing.", "Khi chúng tôi đến, bọn trẻ đang làm thí nghiệm trong phòng thực hành."),
 vb("Look at the sky! It ___ (get) darker and darker.", "is getting", "Look! + hiện tại tiếp diễn; so sánh kép.", "Look at the sky → is getting.", "Nhìn trời kìa! Trời mỗi lúc một tối hơn."),
 """• is covered with. • was held in + năm. • haven't V3 since. • were doing when. • is getting darker and darker.""")

wfs = (
 fw("Eating too much sweet food is ___. (HEALTH)", "unhealthy", "health → healthy → unhealthy: không tốt cho sức khỏe.", "too much → nghĩa tiêu cực → unhealthy.", "Ăn quá nhiều đồ ngọt không tốt cho sức khỏe.", ["unhealthy|ʌnˈhelθi|không lành mạnh"]),
 fw("There are many cultural ___ between the two countries. (DIFFER)", "differences", "differ → difference (danh từ), số nhiều sau many.", "many + danh từ số nhiều.", "Có nhiều khác biệt văn hóa giữa hai nước.", ["difference|ˈdɪfrəns|sự khác biệt"]),
 fw("I took some medicine and my headache soon ___. (APPEAR)", "disappeared", "appear → disappear: biến mất; quá khứ đơn.", "Uống thuốc nên hết đau đầu → disappeared.", "Tôi uống thuốc và cơn đau đầu nhanh chóng biến mất.", ["disappear|ˌdɪsəˈpɪə|biến mất"]),
 fw("Everyone clapped loudly after her wonderful ___. (PERFORM)", "performance|performances", "perform → performance (danh từ): màn biểu diễn.", "her wonderful + danh từ.", "Mọi người vỗ tay thật to sau màn biểu diễn tuyệt vời của cô ấy.", ["performance|pəˈfɔːməns|màn biểu diễn"]),
 fw("My sister plays the piano for ___, not for money. (PLEASE)", "pleasure", "please → pleasure (danh từ): niềm vui.", "for + danh từ.", "Chị tôi chơi piano vì niềm vui, không phải vì tiền.", ["pleasure|ˈpleʒə|niềm vui"]),
 """• un-, dis- mang nghĩa trái ngược. • differ → difference. • perform → performance. • please → pleasure.""")

errors = (
 fix("My little brother enjoys [draw] pictures of animals.", "drawing", "enjoy + V-ing.", "enjoys → drawing.", "Em trai tôi thích vẽ tranh con vật."),
 fix("You ought [go] to bed earlier on school nights.", "to go", "ought to + V.", "ought → to go.", "Em nên đi ngủ sớm hơn vào những tối trước ngày đi học."),
 fix("The driver was taken to hospital because he was [serious] hurt.", "seriously", "Trạng từ bổ nghĩa cho tính từ/phân từ hurt.", "serious → seriously.", "Người lái xe được đưa đến bệnh viện vì bị thương nặng."),
 fix("Three [childs] were waiting outside the library.", "children", "child → children (số nhiều bất quy tắc).", "Three → children.", "Ba đứa trẻ đang đợi bên ngoài thư viện."),
 fix("This lake is [more deep] than the one in our village.", "deeper", "Tính từ ngắn: deep → deeper.", "Không dùng more với deep.", "Hồ này sâu hơn hồ ở làng tôi."),
 """• enjoy V-ing. • ought to V. • seriously hurt. • children. • deeper.""")

preps = (
 pp("Some people are not happy ___ the plan to cut down the old trees.", "with|about", "happy with/about: hài lòng về.", "happy + with/about.", "Một số người không hài lòng với kế hoạch chặt cây cổ thụ."),
 pp("The prince fell in love ___ a farmer's daughter.", "with", "fall in love with: phải lòng.", "in love + with.", "Hoàng tử phải lòng con gái một bác nông dân."),
 pp("The rescue team was looking ___ two lost walkers all night.", "for", "look for: tìm kiếm.", "Tìm người lạc → look for.", "Đội cứu hộ tìm hai người đi bộ bị lạc suốt đêm."),
 pp("We usually have a big family meal ___ Christmas Eve.", "on", "on + ngày cụ thể (Christmas Eve).", "Đêm Giáng sinh là một ngày cụ thể → on.", "Chúng tôi thường ăn bữa cơm gia đình đông đủ vào đêm Giáng sinh."),
 pp("The Eiffel Tower is visited ___ millions of people every year.", "by", "Bị động: by + người thực hiện.", "is visited + by.", "Mỗi năm có hàng triệu người đến thăm tháp Eiffel."),
 """• happy with • in love with • look for • on Christmas Eve • visited by""")

cl = ("""Sa Pa is a popular place for walking holidays, but the mountains can be dangerous if you are not careful. The weather changes quickly there, and thick fog often covers the paths. Before you set {1}, tell someone which way you are going and when you plan to come back.

Wear strong shoes, because many paths are {2} and covered with small stones. You should carry a map, warm clothes and {3} food and water for the whole day. A whistle is also useful. If you get lost, stay where you are and blow it six {4} every minute. Finally, never walk alone. A local guide knows the mountain well and can {5} you stories about the people who live there.""", [
 ("off|up|on|in", "set off: khởi hành.", "Trước khi lên đường → set off.", ("set up: thành lập, dựng.", "set on không có nghĩa khởi hành.", "set in: bắt đầu (thời tiết xấu).")),
 ("narrow|thin|slim|lean", "narrow: hẹp (đường).", "paths are narrow.", ("thin: mỏng, gầy.", "slim: thon thả.", "lean: gầy, nạc.")),
 ("enough|many|few|a lot", "enough + danh từ: đủ.", "enough food and water for the whole day.", ("many không đi với food không đếm được.", "few đi với danh từ đếm được và trái nghĩa.", "Thiếu of.")),
 ("times|turns|hours|rounds", "số đếm + times: … lần.", "six times every minute.", ("turns: lượt chơi.", "hours: giờ.", "rounds: vòng, hiệp.")),
 ("tell|say|talk|speak", "tell sb stories: kể chuyện cho ai.", "tell you stories.", ("say không có tân ngữ chỉ người trực tiếp.", "talk to sb about.", "speak to sb about.")),
], """• set off. • narrow path. • enough food. • six times. • tell sb stories.""",
"""Sa Pa là nơi nhiều người chọn để đi bộ dã ngoại, nhưng núi có thể nguy hiểm nếu bạn không cẩn thận. Thời tiết ở đó thay đổi nhanh, và sương mù dày thường phủ kín lối đi. Trước khi {1} lên đường, hãy cho ai đó biết bạn đi lối nào và dự định khi nào về.

Hãy đi giày chắc chắn, vì nhiều lối đi {2} hẹp và phủ đầy đá nhỏ. Bạn nên mang bản đồ, quần áo ấm và {3} đủ đồ ăn, nước uống cho cả ngày. Một chiếc còi cũng có ích. Nếu bị lạc, hãy ở yên tại chỗ và thổi còi sáu {4} lần mỗi phút. Cuối cùng, đừng bao giờ đi một mình. Hướng dẫn viên địa phương biết rõ ngọn núi và có thể {5} kể cho bạn những câu chuyện về người dân sống ở đó.""")

reading = ("""Last Sunday my class went to Mr. Phuc's farm, about ten kilometres from our school. We cycled there early in the morning, when the air was still cool. Mr. Phuc met us at the gate with his two dogs and showed us around.

First we saw the fish pond, and then we went to the mushroom house. It was dark and wet inside, and rows of white mushrooms were growing on bags of rice straw. Mr. Phuc told us that he used to burn the straw after every harvest. The smoke made people cough, and it was a waste. Now he grows mushrooms on it, and when the mushrooms are finished, he puts the old straw on his vegetable garden.

For lunch we cooked mushroom soup and grilled fish over a small fire. Phong burnt the first fish, so we gave it to the dogs, who did not mind at all. In the afternoon it rained, so we sat in the kitchen and learnt to make baskets from bamboo. Mine was not very round, but my mother keeps eggs in it now. We got home at five, wet, tired and very happy.""", [
 ask("How did the class get to the farm?", "By bicycle|On foot|By bus|By motorbike", "Tìm cách đi ở đoạn 1.", "Đoạn 1: We cycled there early in the morning.", ("Bài nói đạp xe.", "Bài không nhắc xe buýt.", "Bài không nhắc xe máy."), "Cả lớp đến trang trại bằng gì? – Bằng xe đạp."),
 ask("What was it like inside the mushroom house?", "Dark and wet|Hot and bright|Cold and noisy|Dry and clean", "Tìm mushroom house ở đoạn 2.", "Đoạn 2: It was dark and wet inside.", ("Trái với dark.", "Bài không nói vậy.", "Trái với wet."), "Trong nhà trồng nấm thế nào? – Tối và ẩm."),
 ask("What did Mr. Phuc do with rice straw in the past?", "He burnt it.|He sold it.|He made baskets from it.|He gave it to his dogs.", "used to burn: việc trong quá khứ.", "Đoạn 2: he used to burn the straw after every harvest.", ("Bài không nói vậy.", "Giỏ làm từ tre.", "Chó ăn cá cháy."), "Trước đây ông Phúc làm gì với rơm? – Đốt đi."),
 ask("Why did the class stay in the kitchen in the afternoon?", "Because it was raining|Because lunch was late|Because they were cold|Because the dogs were outside", "Tìm in the afternoon ở đoạn 3.", "Đoạn 3: it rained, so we sat in the kitchen.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao buổi chiều cả lớp ở trong bếp? – Vì trời mưa."),
 ask("Which sentence is TRUE about the writer's basket?", "It is used for keeping eggs.|It is perfectly round.|It is made of straw.|It was given to Mr. Phuc.", "Tìm Mine was not very round.", "Đoạn 3: my mother keeps eggs in it now.", ("Bài nói không tròn lắm.", "Giỏ làm từ tre.", "Mẹ tác giả đang dùng."), "Câu nào đúng về chiếc giỏ của tác giả? – Nó được dùng đựng trứng."),
], """Bài đọc kể chuyến thăm trang trại: đạp xe đi, xem nhà nấm, nấu ăn, đan giỏ. used to V chỉ thói quen đã bỏ.""",
"""Chủ nhật vừa rồi lớp tôi đến trang trại của chú Phúc, cách trường khoảng mười cây số. Chúng tôi đạp xe đi từ sáng sớm, khi trời còn mát. Chú Phúc cùng hai chú chó đón chúng tôi ở cổng và dẫn đi tham quan.

Đầu tiên chúng tôi xem ao cá, rồi đến nhà trồng nấm. Bên trong tối và ẩm, từng hàng nấm trắng mọc trên những bịch rơm. Chú Phúc kể trước đây chú thường đốt rơm sau mỗi vụ gặt. Khói làm mọi người ho, và như thế thật lãng phí. Giờ chú trồng nấm trên rơm, và khi hái hết nấm, chú bón rơm cũ cho vườn rau.

Bữa trưa chúng tôi nấu canh nấm và nướng cá trên bếp lửa nhỏ. Phong làm cháy con cá đầu tiên nên chúng tôi cho chó ăn, và chúng chẳng chê chút nào. Buổi chiều trời mưa nên chúng tôi ngồi trong bếp học đan giỏ tre. Giỏ của tôi không tròn lắm, nhưng giờ mẹ tôi dùng nó đựng trứng. Chúng tôi về nhà lúc năm giờ, ướt, mệt và rất vui.""")

rws = (
 rw("It was such a good book that I read it twice.", "The book was", "so good that I read it twice", "such a + adj + N + that = so + adj + that.", "such a good book → so good.", "Cuốn sách hay đến mức tôi đọc hai lần."),
 rw("Lang Son won the final match.", "The final match", "was won by Lang Son", "Bị động quá khứ đơn: was + V3 + by.", "won → was won.", "Đội Lạng Sơn đã thắng trận chung kết."),
 rw("Hung was too tired to finish his homework.", "Hung was so", "tired that he {could not|couldn't|did not|didn't} finish his homework || tired that he was unable to finish his homework", "too … to V = so … that … not.", "too tired to finish → so tired that he couldn't finish.", "Hùng mệt đến mức không làm xong bài tập."),
 rw("“Do you want some milk, Hoa?” asked her mother.", "Hoa's mother asked her", "{if|whether} she wanted some milk", "Tường thuật câu hỏi Yes/No: asked + O + if/whether + S + V lùi thì.", "Do you want → if she wanted.", "Mẹ hỏi Hoa có muốn uống sữa không."),
 rw("Drivers ought to wear seat belts.", "Seat belts", "ought to be worn {|by drivers}", "Bị động với ought to: ought to be + V3.", "wear → be worn.", "Người lái xe nên thắt dây an toàn."),
 """• such a … that = so … that. • was won by. • so … that he couldn't. • asked if/whether. • ought to be V3.""")

cues = (
 cu("You / ought / go / the library / borrow / some science books.", "You ought to go to the library to borrow some science books || You ought to go to the library and borrow some science books", "ought to + V; to V chỉ mục đích.", "ought to go … to borrow.", "Bạn nên đến thư viện mượn vài cuốn sách khoa học."),
 cu("It / impossible / watch / two films / the same time.", "{It is|It's} impossible to watch two films at the same time", "It is + adj + to V; at the same time.", "to watch … at the same time.", "Không thể xem hai bộ phim cùng lúc."),
 cu("How old / your sister / when / she / start / school?", "How old was your sister when she started school?", "Câu hỏi quá khứ với be: was.", "How old was … started.", "Chị bạn mấy tuổi khi bắt đầu đi học?"),
 cu("People / worried / the new road / for / a few months.", "People {have|'ve} been worried about the new road for a few months", "for + khoảng thời gian → have been; worried about.", "have been worried about … for.", "Người dân lo lắng về con đường mới mấy tháng nay."),
 cu("What / your mother / going / do / this weekend?", "What is your mother going to do this weekend? || What's your mother going to do this weekend?", "be going to + V: dự định.", "is … going to do.", "Cuối tuần này mẹ bạn định làm gì?"),
 """• ought to V. • at the same time. • How old was …? • have been worried about. • What is … going to do?""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
