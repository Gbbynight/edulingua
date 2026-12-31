from kit9 import *

mcq = ([
 mc(G, "The school received two hundred old computers, most of ___ still worked.", "which|them|that|whom", "most of which: phần lớn trong số đó (vật).", "Hai mệnh đề nối bằng dấu phẩy → which.", ("Thiếu từ nối hai mệnh đề.", "that không đứng sau giới từ.", "whom chỉ người."), "Trường nhận được hai trăm máy tính cũ, phần lớn vẫn chạy được."),
 mc(G, "It was my grandmother ___ taught me how to tell the time.", "who|which|whom|she", "Câu chẻ nhấn mạnh chủ ngữ chỉ người: It was … who/that.", "→ who taught.", ("which chỉ vật.", "whom làm tân ngữ.", "Câu chẻ cần who/that."), "Chính bà tôi là người dạy tôi xem giờ."),
 mc(G, "The boy ___ bicycle was stolen has just got it back.", "whose|who|who's|his", "whose + N: của người mà.", "bicycle của cậu bé → whose.", ("who cần làm chủ ngữ/tân ngữ.", "who's = who is/has.", "Thiếu từ nối."), "Cậu bé bị mất xe đạp vừa lấy lại được xe."),
 mc(G, "When ___ to cold milk, this powder makes a thick cream.", "added|adding|it adds|is added", "Rút gọn mệnh đề bị động: When (it is) added.", "→ When added.", ("Chủ động: bột không tự thêm.", "Chủ động, sai nghĩa.", "Thiếu chủ ngữ it."), "Khi cho vào sữa lạnh, loại bột này tạo thành kem đặc."),
 mc(G, "Everything ___ you see in this shop was made by hand.", "that|what|who|whose", "Everything that: đại từ quan hệ that sau everything.", "→ that.", ("what không đi sau danh từ, đại từ.", "who chỉ người.", "whose + danh từ."), "Mọi thứ bạn thấy trong cửa hàng này đều làm thủ công."),
 mc(G, "Nobody but the two pilots ___ what really happened that night.", "knows|know|are knowing|have known", "Nobody but + N: động từ chia theo Nobody (số ít).", "→ knows.", ("Không chia theo the two pilots.", "know không chia tiếp diễn; sai số.", "Nobody đi với has."), "Không ai ngoài hai phi công biết chuyện gì thực sự xảy ra đêm đó."),
 mc(V, "The lecture was so difficult that I couldn't take it all ___.", "in|on|over|up", "take in: hiểu, tiếp thu.", "Bài giảng khó → không tiếp thu hết.", ("take on: đảm nhận.", "take over: tiếp quản.", "take up: bắt đầu (sở thích)."), "Bài giảng khó đến nỗi tôi không tiếp thu hết được."),
 mc(V, "“Come and see the film with us tonight.” – “Sorry, I've got a cold. Could I take a rain ___?”", "check|coat|ticket|day", "take a rain check: xin hẹn dịp khác.", "Thành ngữ → rain check.", ("raincoat: áo mưa.", "Không có thành ngữ này.", "a rainy day: ngày mưa."), "“Tối nay đi xem phim với bọn mình nhé.” – “Xin lỗi, mình bị cảm. Để dịp khác được không?”"),
 mc(V, "You should book a table in ___ if you want to eat there on Saturday.", "advance|front|before|early", "in advance: trước.", "Cụm cố định → in advance.", ("in front: ở phía trước.", "Không nói in before.", "Không nói in early."), "Bạn nên đặt bàn trước nếu muốn ăn ở đó vào thứ Bảy."),
 mc(V, "Ask Mr Tu about the old engine. He knows all the ins and ___ of it.", "outs|offs|downs|ups", "the ins and outs: mọi ngóc ngách, chi tiết.", "Thành ngữ → outs.", ("Không có thành ngữ này.", "ups and downs: thăng trầm.", "Không nói ins and ups."), "Hãy hỏi ông Tú về cái động cơ cũ. Ông biết mọi chi tiết của nó."),
 mc(V, "She is a well-___ woman who can speak four languages.", "educated|education|educating|educational", "well-educated: có học thức.", "well + V3 → tính từ ghép.", ("education là danh từ.", "Cần nghĩa bị động: được giáo dục.", "educational: mang tính giáo dục."), "Bà là một người phụ nữ có học thức, nói được bốn thứ tiếng."),
 mc(C, "“My sister had a baby girl this morning!” – “___”", "Congratulations! You're an uncle now.|What a pity!|Good luck next time.|Never mind.", "Chúc mừng tin vui: Congratulations!", "Tin em bé chào đời → chúc mừng.", ("Dùng khi có tin buồn.", "An ủi khi thất bại.", "An ủi, bỏ qua."), "“Sáng nay chị tôi sinh một bé gái!” – “Chúc mừng! Giờ cậu làm cậu rồi nhé.”"),
], """• most of which. • It was … who. • whose + N. • When added (rút gọn bị động). • Everything that. • Nobody but … + V số ít. • take in; take a rain check; in advance; the ins and outs; well-educated.""")

wfs = ([
 fw("You can trust this website; its information is always ___. (RELY)", "reliable", "rely → reliable: đáng tin cậy.", "is always + tính từ → reliable.", "Bạn có thể tin trang web này; thông tin ở đó luôn đáng tin cậy.", ["reliable|rɪˈlaɪəbl|đáng tin cậy"]),
 fw("The notebook is full of the scientist's ___ of birds. (OBSERVE)", "observations", "observe → observation → observations.", "Nhiều ghi chép → danh từ số nhiều.", "Cuốn sổ ghi đầy những quan sát của nhà khoa học về chim.", ["observation|ˌɒbzəˈveɪʃn|sự quan sát"]),
 fw("The wheel is one of the most important ___ in history. (INVENT)", "inventions", "invent → invention → inventions.", "one of the most … + danh từ số nhiều.", "Bánh xe là một trong những phát minh quan trọng nhất lịch sử.", ["invention|ɪnˈvenʃn|phát minh"]),
 fw("What is the ___ of the Red River? – About 1,150 kilometres. (LONG)", "length", "long → length: chiều dài.", "the … of → danh từ.", "Sông Hồng dài bao nhiêu? – Khoảng 1.150 ki-lô-mét.", ["length|leŋθ|chiều dài"]),
 fw("Jeans and trainers are ___ clothes for a wedding. (APPROPRIATE)", "inappropriate", "appropriate → inappropriate: không phù hợp.", "Quần bò đi dự đám cưới → không phù hợp.", "Quần bò và giày thể thao là trang phục không phù hợp để dự đám cưới.", ["inappropriate|ˌɪnəˈprəʊpriət|không phù hợp"]),
 fw("Our teacher often reminds us of the ___ of telling the truth. (IMPORTANT)", "importance", "important → importance: tầm quan trọng.", "the … of → danh từ.", "Cô giáo thường nhắc chúng tôi về tầm quan trọng của việc nói thật.", ["importance|ɪmˈpɔːtns|tầm quan trọng"]),
 fw("There is great ___ in finishing a job that you have started. (SATISFY)", "satisfaction", "satisfy → satisfaction: sự hài lòng.", "Sau great cần danh từ → satisfaction.", "Hoàn thành một việc mình đã bắt đầu mang lại sự hài lòng lớn.", ["satisfaction|ˌsætɪsˈfækʃn|sự hài lòng"]),
 fw("The report was checked for ___ by three experts. (ACCURATE)", "accuracy", "accurate → accuracy: độ chính xác.", "Sau for cần danh từ → accuracy.", "Bản báo cáo được ba chuyên gia kiểm tra độ chính xác.", ["accuracy|ˈækjərəsi|độ chính xác"]),
], """• reliable, inappropriate. • observations, inventions, satisfaction. • length, importance, accuracy.""")

errors = ([
 fix("Every [opportunities] to speak English should be taken.", "opportunity", "Every + danh từ số ít.", "→ Every opportunity.", "Nên tận dụng mọi cơ hội nói tiếng Anh."),
 fix("I found the museum rather [bored], so I left after an hour.", "boring", "Tính từ -ing tả tính chất của vật.", "the museum → boring.", "Tôi thấy bảo tàng khá chán nên ra về sau một tiếng."),
 fix("The post office [is used to be] next to the bank, but it has moved.", "used to be", "used to V: đã từng.", "→ used to be.", "Bưu điện từng ở cạnh ngân hàng, nhưng đã chuyển đi rồi."),
 fix("My cousin has decided [learning] Korean next year.", "to learn", "decide to V.", "→ to learn.", "Chị họ tôi đã quyết định sang năm học tiếng Hàn."),
 fix("They have been friends [for] they were at primary school.", "since", "since + mốc thời gian/mệnh đề quá khứ.", "they were at primary school → since.", "Họ là bạn từ hồi học tiểu học."),
], """• Every + N số ít. • boring (vật) khác bored (người). • used to V. • decide to V. • since + mệnh đề.""")

preps = ([
 pp("The whole family went ___ with food poisoning after the party.", "down", "go down with: mắc (bệnh).", "→ went down with.", "Cả nhà bị ngộ độc thực phẩm sau bữa tiệc."),
 pp("I came ___ this old photo while I was cleaning my desk.", "across|upon", "come across: tình cờ thấy.", "→ came across.", "Tôi tình cờ thấy bức ảnh cũ này khi đang dọn bàn."),
 pp("___ what grounds did the referee stop the match?", "On", "on … grounds: dựa trên lí do.", "→ On what grounds.", "Trọng tài dừng trận đấu vì lí do gì?"),
 pp("___ all due respect, sir, I think you are mistaken.", "With", "with all due respect: với tất cả sự kính trọng.", "→ With all due respect.", "Thưa ông, với tất cả sự kính trọng, tôi nghĩ ông nhầm."),
 pp("Ha is very fond ___ detective stories.", "of", "fond of: thích.", "→ fond of.", "Hà rất thích truyện trinh thám."),
], """• go down with; come across; on what grounds; with all due respect; fond of.""")

cl = ("Đọc bài về những điều học được ở câu lạc bộ cờ vua và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""I joined the chess club because it was raining and the football match had been {1}. I stayed for four years. When people ask me what I learned there, they expect me to talk {2} openings and endings. In fact, I have forgotten most of them.

What I remember is how to lose. In football you can {3} the weather, the referee or your friends. In chess there is nobody else on your side of the board. If you lose, you made a mistake somewhere, and your job is to go back and find {4} it was.

I also learned to sit still. At first I moved my pieces as {5} as I could. Then an older girl told me to sit on my hands. “When you see a good move,” she said, “wait, and look for a {6} one.” It is the best advice I have ever been {7}, and I use it in exams, in shops and before I send angry messages.

I was never a champion. But I know a lot of people who play better than I {8}, and we are still friends.""",
[
 ("called off|called for|called up|calling off", "call off: hủy.", "Trời mưa nên trận bóng bị hủy.", ("call for: đòi hỏi.", "call up: gọi điện, gọi nhập ngũ.", "Cần V3 sau had been.")),
 ("about|for|at|over to", "talk about: nói về.", "→ talk about openings.", ("Không nói talk for openings.", "Không nói talk at với nghĩa này.", "Sai cấu trúc.")),
 ("blame|accuse|complain|fault for", "blame somebody/something: đổ lỗi cho.", "Đổ lỗi cho thời tiết, trọng tài.", ("accuse … of, và chỉ dùng với người.", "complain about.", "Sai cấu trúc.")),
 ("where|who|whose|that", "find where it was: tìm xem nó ở đâu.", "a mistake somewhere → where.", ("who chỉ người.", "whose: của ai.", "Mệnh đề thiếu nghĩa nơi chốn.")),
 ("quickly|quick|quicker|quickness", "as + trạng từ + as I could.", "Bổ nghĩa cho moved → quickly.", ("quick là tính từ.", "as … as không dùng so sánh hơn.", "quickness là danh từ.")),
 ("better|good|best|well", "Tìm nước đi tốt hơn: a better one.", "Đã có a good move → tìm a better one.", ("Đã có nước đi tốt rồi.", "a best one là sai.", "well là trạng từ.")),
 ("given|giving|gave|give", "Bị động hiện tại hoàn thành: have been given.", "Lời khuyên tôi được cho → given.", ("Cần V3.", "Cần V3.", "Cần V3.")),
 ("do|am|have|play it", "Trợ động từ thay cho động từ: better than I do.", "play → do.", ("play dùng trợ động từ do.", "Không khớp thì hiện tại đơn.", "Thừa it.")),
],
"""• call off; talk about; blame; as quickly as I could; a better one; have been given; better than I do.""",
"""{1}Tôi vào câu lạc bộ cờ vua vì trời mưa và trận bóng đá bị hủy. Tôi ở lại bốn năm. {2}Khi mọi người hỏi tôi học được gì ở đó, họ chờ tôi nói về khai cuộc và tàn cuộc. Thật ra, tôi đã quên gần hết.

Điều tôi nhớ là cách thua. {3}Trong bóng đá, bạn có thể đổ lỗi cho thời tiết, trọng tài hay bạn bè. Trong cờ vua, phía bên bạn không có ai khác. {4}Nếu thua tức là bạn đã mắc lỗi ở đâu đó, và việc của bạn là quay lại tìm xem lỗi ở chỗ nào.

Tôi cũng học được cách ngồi yên. {5}Lúc đầu tôi đi quân nhanh hết mức có thể. Rồi một chị lớn hơn bảo tôi ngồi lên hai bàn tay. {6}“Khi em thấy một nước đi tốt,” chị nói, “hãy đợi, và tìm một nước tốt hơn.” {7}Đó là lời khuyên hay nhất tôi từng được nhận, và tôi áp dụng nó trong phòng thi, trong cửa hàng và trước khi gửi những tin nhắn giận dữ.

Tôi chưa bao giờ là nhà vô địch. {8}Nhưng tôi quen nhiều người chơi giỏi hơn tôi, và chúng tôi vẫn là bạn bè.""")

reading = ("Đọc bài về người đàn ông sưu tầm găng tay lạc và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Mr Willow never threw anything away, but there was only one thing that he collected on purpose. He collected gloves. Not pairs of gloves, which anyone can buy, but single ones: the lost gloves that lie on pavements in winter, looking like small tired animals.

He washed each glove, dried it by the fire and wrote a label for it. "Red, wool, child's left hand. Station Road, 9th January." Then he hung it on a string in his front window. By the time I moved into the street, there were strings from one side of the window to the other, and neighbours told their children not to stare. Some said that he had lost his wife. Others said that he had lost his mind.

One icy morning I dropped a glove of my own, a green one that my grandmother had made. I looked everywhere for it. Two days later it was in the window, clean and dry, with its label. I stood there for quite some time before I rang the bell.

He was delighted. He took it down with great care and refused the box of biscuits that I had brought. "You're number two hundred and six," he said, and he showed me a thick book. In it were the names of all the people who had come back for a glove. It turned out that hardly anyone in the street knew about the book. They had only ever looked at the window.

"I found a lot of gloves the winter after my wife died," he told me over tea. "I walked a good deal then. I thought, there must be somebody looking for this. It was nice to think of someone being pleased." He filled my cup. "One glove is no use to anybody, you know. But it's only half lost.\"""",
[
 ask("What did Mr Willow collect?", "Gloves that people had lost|Pairs of new gloves|Small animals|Old labels", "Tìm ý: “the lost gloves that lie on pavements in winter”.", "Ông sưu tầm những chiếc găng lẻ bị đánh rơi.", ("“Not pairs of gloves, which anyone can buy”.", "“small tired animals” là hình ảnh so sánh.", "Nhãn do ông tự viết."), "Ông Willow sưu tầm gì? – Những chiếc găng người ta đánh rơi."),
 ask("What did most of the neighbours think of him?", "He was strange.|He was very rich.|He was a thief.|He was a good shopkeeper.", "Suy luận: “told their children not to stare”, “he had lost his mind”.", "Họ nghĩ ông kì quặc.", ("Bài không nói ông giàu.", "Không ai nói ông trộm găng.", "Ông không bán hàng."), "Hầu hết hàng xóm nghĩ gì về ông? – Ông kì quặc."),
 ask("Why did the writer ring Mr Willow's bell?", "To get a glove back|To buy some gloves|To complain about the window|To invite him to tea", "Tìm ý: chiếc găng xanh ở trong cửa sổ.", "Người viết đánh rơi găng và thấy nó ở cửa sổ nhà ông.", ("Ông không bán găng.", "Bài không nói người viết phàn nàn.", "Chính ông mời trà."), "Vì sao người viết bấm chuông? – Để lấy lại chiếc găng."),
 ask("What did the thick book show?", "Many people had got their gloves back.|Mr Willow had bought the gloves.|His wife had made the gloves.|The gloves were very old.", "Tìm ý: “the names of all the people who had come back for a glove”.", "Người viết là người thứ 206 lấy lại găng.", ("Ông nhặt găng trên đường.", "Bà của người viết đan chiếc găng xanh.", "Bài không nói vậy."), "Cuốn sổ dày cho thấy điều gì? – Nhiều người đã lấy lại được găng."),
 ask("Why did Mr Willow start collecting gloves?", "Making others happy helped him when he was sad.|He needed gloves for the winter.|He wanted to be famous.|His neighbours asked him to do it.", "Suy luận: “the winter after my wife died… It was nice to think of someone being pleased.”", "Vợ mất, ông buồn; nghĩ tới niềm vui của người khác giúp ông khuây khỏa.", ("Găng lẻ không dùng được.", "Bài không nói ông muốn nổi tiếng.", "Hàng xóm không hề biết về cuốn sổ."), "Vì sao ông bắt đầu nhặt găng? – Làm người khác vui giúp ông vơi buồn."),
], """• on purpose: có chủ ý. • pavement: vỉa hè. • stare: nhìn chằm chằm. • lose one's mind: mất trí. • delighted: vui mừng. • a good deal: nhiều.
Mẹo làm bài: chú ý câu “They had only ever looked at the window”: hàng xóm chỉ nhìn bề ngoài mà không hiểu ông.""",
"""Ông Willow không bao giờ vứt thứ gì đi, nhưng chỉ có một thứ ông cố ý sưu tầm. Ông sưu tầm găng tay. Không phải những đôi găng mà ai cũng mua được, mà là những chiếc lẻ: những chiếc găng bị đánh rơi nằm trên vỉa hè mùa đông, trông như những con vật nhỏ mệt mỏi.

Ông giặt từng chiếc, hong khô bên lò sưởi và viết nhãn cho nó. "Đỏ, len, tay trái trẻ em. Đường Nhà Ga, ngày 9 tháng Một." Rồi ông treo nó lên một sợi dây ở cửa sổ trước nhà. Lúc tôi chuyển tới phố này, dây đã giăng từ bên này sang bên kia cửa sổ, và hàng xóm bảo con cái đừng nhìn chằm chằm. Có người nói ông mất vợ. Có người nói ông mất trí.

Một buổi sáng băng giá, tôi đánh rơi một chiếc găng của mình, chiếc màu xanh lá do bà tôi đan. Tôi tìm khắp nơi. Hai ngày sau, nó ở trong khung cửa sổ, sạch sẽ và khô ráo, có cả nhãn. Tôi đứng đó khá lâu rồi mới bấm chuông.

Ông rất vui. Ông gỡ nó xuống hết sức cẩn thận và không nhận hộp bánh quy tôi mang tới. "Cháu là người thứ hai trăm linh sáu," ông nói, và cho tôi xem một cuốn sổ dày. Trong đó là tên của tất cả những người đã quay lại lấy găng. Hóa ra hầu như không ai trong phố biết về cuốn sổ. Họ chỉ mới nhìn cái cửa sổ.

"Mùa đông sau khi vợ ông mất, ông nhặt được nhiều găng lắm," ông kể trong lúc uống trà. "Hồi đó ông đi bộ nhiều. Ông nghĩ, chắc phải có ai đang tìm chiếc này. Nghĩ đến việc có người được vui cũng thấy dễ chịu." Ông rót thêm trà cho tôi. "Một chiếc găng thì chẳng ích gì cho ai, cháu biết đấy. Nhưng nó mới chỉ lạc mất một nửa thôi.\"""")

op = ("Đọc bài về chuyện cà rốt giúp nhìn trong bóng tối và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""“Eat your carrots and you will be able to see {1} the dark.” Millions of children have heard this from their parents. Is there {2} truth in it?

There is a little. Carrots help the body to make vitamin A, and people who do {3} get enough of it can lose their sight at night. However, if you already have a normal diet, eating more carrots will {4} no difference to your eyes. If you eat too many, your skin may even {5} orange!

The story became popular {6} the Second World War. British pilots were suddenly very good {7} finding enemy planes at night, and the newspapers said that they ate a lot of carrots. In fact, the pilots had a new machine called radar, {8} the government wanted to keep secret. So eat your carrots because they are good for you, but take a torch as well.""",
[
 ("in", "in the dark: trong bóng tối.", "→ see in the dark."),
 ("any|some|much", "any trong câu hỏi.", "→ any truth."),
 ("not", "do not + V.", "Thiếu vitamin A thì mới kém mắt → not."),
 ("make", "make no difference to: không có tác dụng gì với.", "Cụm cố định → make."),
 ("turn|go|become|look", "turn + màu sắc: chuyển thành màu.", "→ turn orange."),
 ("during|in", "during + khoảng thời gian.", "→ during the Second World War."),
 ("at", "good at + V-ing: giỏi.", "→ good at finding."),
 ("which", "which trong mệnh đề không xác định.", "radar, which the government wanted to keep secret."),
],
"""• in the dark; any truth; make no difference; turn orange; during the war; good at V-ing; …, which.""",
"""{1}“Ăn cà rốt đi rồi con sẽ nhìn được trong bóng tối.” Hàng triệu đứa trẻ đã nghe bố mẹ nói câu này. {2}Liệu có chút sự thật nào trong đó không?

Có một chút. {3}Cà rốt giúp cơ thể tạo ra vitamin A, và những người không có đủ vitamin này có thể mất thị lực vào ban đêm. {4}Tuy nhiên, nếu bạn đã ăn uống bình thường thì ăn thêm cà rốt cũng không tạo ra khác biệt gì cho mắt. {5}Nếu ăn quá nhiều, da bạn thậm chí có thể chuyển sang màu cam!

{6}Câu chuyện này trở nên phổ biến trong Thế chiến thứ hai. {7}Phi công Anh bỗng nhiên rất giỏi tìm máy bay địch ban đêm, và báo chí nói rằng họ ăn nhiều cà rốt. {8}Thật ra, các phi công có một thiết bị mới tên là ra-đa, thứ mà chính phủ muốn giữ bí mật. Vì vậy, hãy ăn cà rốt vì nó tốt cho bạn, nhưng nhớ mang theo cả đèn pin nữa.""")

rws = ([
 re_("I left my key at school, so I'm sitting outside now. → If I ___ my key at school, I wouldn't be sitting outside now.", ["hadn't left", "had not left"], "Điều kiện hỗn hợp: If + had V3, would V.", "left → hadn't left.", "Nếu không để quên chìa khóa ở trường thì giờ tôi đã không ngồi ngoài này."),
 re_("“What is the price of this kite?” Bich asked. → Bich asked ___.", ["how much the kite was", "how much the kite cost", "how much that kite was", "how much that kite cost", "what the price of the kite was", "what the price of that kite was", "how much this kite was", "how much this kite cost", "what the kite cost", "what that kite cost", "what the price of this kite was"], "Câu hỏi gián tiếp: từ hỏi + S + V lùi thì.", "→ how much the kite was.", "Bích hỏi chiếc diều giá bao nhiêu."),
 re_("Although the tiger looked fierce, it was very gentle. → Fierce ___, the tiger was very gentle.", ["as it looked", "though it looked"], "Adj + as/though + S + V: mặc dù.", "→ as it looked.", "Dù trông dữ tợn, con hổ rất hiền."),
 re_("“You should have waited for me, Phuc,” said Mai. → Mai criticized Phuc for ___ for her.", ["not waiting", "not having waited"], "criticize somebody for not V-ing.", "→ not waiting.", "Mai trách Phúc vì đã không đợi mình."),
 re_("If we use more plastic, the sea will become dirtier. → The more plastic we use, ___ the sea will become.", ["the dirtier"], "The more …, the + so sánh hơn ….", "→ the dirtier.", "Càng dùng nhiều nhựa, biển càng bẩn."),
 re_("The number of students learning Chinese has risen sharply. → There has been ___ in the number of students learning Chinese.", ["a sharp rise", "a sharp increase", "a dramatic rise", "a dramatic increase", "a steep rise", "a steep increase"], "There has been a sharp rise in.", "risen sharply → a sharp rise.", "Số học sinh học tiếng Trung đã tăng mạnh."),
], """• Điều kiện hỗn hợp. • asked how much + S + V. • Adj + as + S + V. • for not V-ing. • The more …, the dirtier …. • a sharp rise in.""")

kws = ([
 key("Many people think that Son is the best singer in the school. (REGARDED) → Son ___ the best singer in the school.", ["is widely regarded as", "is regarded as", "is generally regarded as", "is regarded by many people as", "is regarded by many as"], "be regarded as: được coi là.", "→ is widely regarded as.", "Nhiều người coi Sơn là ca sĩ hay nhất trường."),
 key("Can you explain why your shoes are wet? (ACCOUNT) → Can you ___ your wet shoes?", ["account for"], "account for: giải thích.", "→ account for.", "Em giải thích thế nào về đôi giày ướt?"),
 key("Remember that he's still a beginner. (ALLOWANCES) → You should ___ still a beginner.", ["make allowances for the fact that he is", "make allowances for his being", "make allowances for him being", "make allowances for the fact he is", "make allowances for the fact he's", "make allowances because he's", "make allowances because he is", "make allowances for the fact that he's", "make allowances as he's", "make allowances as he is"], "make allowances for: châm chước cho.", "→ make allowances for the fact that he is.", "Bạn nên châm chước vì cậu ấy vẫn là người mới."),
 key("Fewer people read newspapers now than ten years ago. (FALL) → There has been ___ the number of people who read newspapers over the last ten years.", ["a fall in", "a big fall in", "a sharp fall in"], "a fall in: sự giảm về.", "Fewer → a fall in.", "Số người đọc báo đã giảm trong mười năm qua."),
 key("I'd prefer to stay at home tonight. (RATHER) → I ___ at home tonight.", ["would rather stay", "'d rather stay", "d rather stay", "had rather stay"], "would rather + V nguyên mẫu.", "→ would rather stay.", "Tối nay tôi thích ở nhà hơn."),
], """• be regarded as. • account for. • make allowances for. • a fall in. • would rather V.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe một buổi tối ông Hughes sang gõ cửa nhà hàng xóm trẻ tên Megan. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Megan: Oh, hello, Mr Hughes. Is something wrong?
Mr Hughes: Good evening, Megan. It's about the trumpet.
Megan: Oh no. Can you hear it?
Mr Hughes: Everybody can hear it, my dear. My wife has put a pillow over her head.
Megan: I'm so sorry. I've got a concert on Saturday, and I have to practise. I thought you were away this week.
Mr Hughes: We came back this morning. The hotel was too noisy.
Megan: Oh dear, and now this! I could stop at eight o'clock every evening.
Mr Hughes: Eight would be fine. We watch the news at eight. But that isn't really why I came.
Megan: It isn't?
Mr Hughes: No. You see, in the third line, you always play a wrong note. It should be lower.
Megan: Really? How do you know?
Mr Hughes: I played the trumpet in the army band for twenty years. That note is driving me mad.
Megan: You're joking! Could you show me?
Mr Hughes: I'd love to. May I come in? Just ten minutes.
Megan: Please do! And what about Mrs Hughes?
Mr Hughes: She's got her pillow. She's used to it. She's been married to a trumpet player for forty-one years.""",
[
 lq("Why is Megan practising so much?", "She is going to play in a concert soon.|She has an army exam.|She has just bought a trumpet.|She wants to annoy her neighbours.", "“I've got a concert on Saturday, and I have to practise.”", ("Ông Hughes mới là người từng ở trong quân đội.", "Bài không nói cô mới mua kèn.", "Cô xin lỗi vì làm ồn."), "Vì sao Megan tập nhiều vậy? – Cô sắp biểu diễn."),
 lq("Why did the Hugheses come home?", "Their hotel was not quiet.|Their holiday had finished.|Mrs Hughes was ill.|They wanted to hear the concert.", "“The hotel was too noisy.”", ("Megan tưởng họ đi cả tuần.", "Bà Hughes chỉ úp gối lên đầu.", "Bài không nói họ muốn nghe hòa nhạc."), "Vì sao ông bà Hughes về nhà? – Khách sạn không yên tĩnh."),
 lq("What does Megan offer to do?", "Finish playing at eight o'clock|Play in another room|Stop playing for a week|Buy Mrs Hughes a pillow", "“I could stop at eight o'clock every evening.”", ("Bài không nhắc tới phòng khác.", "Cô phải tập cho buổi diễn thứ Bảy.", "Bà Hughes đã có gối."), "Megan đề nghị điều gì? – Ngừng chơi lúc tám giờ."),
 lq("What is the real reason for Mr Hughes's visit?", "He wants to correct a mistake.|He wants to watch the news.|He wants to borrow the trumpet.|He wants to sell his trumpet.", "“in the third line, you always play a wrong note.”", ("Ông xem tin tức ở nhà lúc tám giờ.", "Ông muốn chỉ cho cô, không mượn kèn.", "Bài không nói ông bán kèn."), "Lí do thật sự ông Hughes sang là gì? – Ông muốn sửa một lỗi sai."),
 lq("Why isn't Mr Hughes worried about his wife?", "She has lived with trumpet music for years.|She is watching television.|She is still at the hotel.|She can't hear anything.", "“She's used to it. She's been married to a trumpet player for forty-one years.”", ("Tin tức chưa bắt đầu và bà đang úp gối.", "Cả hai đã về sáng nay.", "Bà nghe thấy nên mới úp gối."), "Vì sao ông không lo cho vợ? – Bà đã sống với tiếng kèn nhiều năm."),
], """• trumpet: kèn trumpet. • pillow: gối. • note: nốt nhạc. • drive somebody mad: làm ai phát điên. • Please do!: xin mời!
Mẹo làm bài: “That isn't really why I came” báo rằng lí do thật sẽ được nói ngay sau đó.""")

lb = ("Nghe và điền từ", "Em sẽ nghe hướng dẫn viên dặn khách trước chuyến tham quan bảo tàng sô-cô-la. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Guide: Good morning, everyone, and welcome aboard. My name's Chris, and this coach is going to the chocolate museum in York.
Guide: The journey takes about ninety minutes. We'll stop once, at a petrol station, so you can use the toilets there.
Guide: When we arrive, please stay together, because I've got all the tickets. The tour of the museum starts at eleven.
Guide: You'll see how chocolate is made, and then you can make your own bar. You may put nuts in it, but tell us first if they make you ill.
Guide: Lunch isn't included. There's a cheap market nearby, and the soup there is excellent.
Guide: In the afternoon you're free. I'd walk along the old city walls. They're free, too.
Guide: Two important things. Don't leave chocolate on the coach, because it gets very warm in here. Last month somebody sat on a chocolate rabbit.
Guide: And please be back by half past four. The coach will be waiting outside the theatre, not the museum. My phone number is on the back of your ticket.""",
[
 ln("The journey takes about ___ minutes.", "90|ninety", "“The journey takes about ninety minutes.”", "Chuyến đi mất khoảng 90 phút."),
 ln("The tour of the museum starts at ___ a.m.", "11|eleven|11:00|11.00", "“The tour of the museum starts at eleven.”", "Buổi tham quan bắt đầu lúc 11 giờ sáng."),
 ln("Tell the staff if ___ make you ill.", "nuts", "“You may put nuts in it, but tell us first if they make you ill.”", "Hãy báo nhân viên nếu bạn bị dị ứng với các loại hạt."),
 ln("Good, cheap lunch: ___ at the market", "soup", "“There's a cheap market nearby, and the soup there is excellent.”", "Bữa trưa ngon, rẻ: súp ở chợ."),
 ln("Free activity: a walk along the old city ___", "walls", "“I'd walk along the old city walls. They're free, too.”", "Hoạt động miễn phí: đi dạo dọc tường thành cổ."),
 ln("Meeting place for the coach: outside the ___", "theatre|theater", "“The coach will be waiting outside the theatre, not the museum.”", "Điểm đón: trước nhà hát."),
], """• coach: xe khách. • petrol station: trạm xăng. • included: đã bao gồm. • nearby: gần đó.
Mẹo làm bài: “outside the theatre, not the museum” – phần sau not là bẫy.""")

build(36, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
