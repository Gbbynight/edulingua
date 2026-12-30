from kit9 import *

mcq = ([
 mc(G, "I don't remember ___ about the change of room, so I went to the wrong place.", "being told|to be told|telling|to tell", "remember + being + V3: nhớ đã được/bị ….", "Tôi không nhớ là đã được ai báo → being told.", ("remember to V: nhớ phải làm gì.", "telling là chủ động.", "remember to V: nhớ phải làm gì."), "Tôi không nhớ đã được báo về việc đổi phòng nên tôi đến nhầm chỗ."),
 mc(G, "___ honey never goes bad has been known since ancient times.", "That|What|Which|It", "That + S + V: mệnh đề danh từ làm chủ ngữ (việc … là).", "honey never goes bad đã đủ thành phần → That.", ("What dùng khi mệnh đề thiếu chủ ngữ hoặc tân ngữ.", "Which để hỏi hoặc nối mệnh đề quan hệ.", "It làm câu có hai chủ ngữ."), "Việc mật ong không bao giờ hỏng đã được biết đến từ thời cổ đại."),
 mc(G, "The street is empty and all the lights are off. Everybody ___ to bed.", "must have gone|should have gone|must go|can have gone", "must have + V3: chắc hẳn đã.", "Dấu hiệu hiện tại (phố vắng, đèn tắt) cho phép suy luận chắc chắn → must have gone.", ("should have gone: đáng lẽ nên đi.", "must go: phải đi.", "can have + V3 không dùng để suy luận khẳng định."), "Phố vắng tanh và đèn tắt hết. Chắc hẳn mọi người đã đi ngủ cả rồi."),
 mc(G, "He owns two boats, the larger of ___ can carry forty people.", "which|them|that|those", "so sánh + of which: đại từ quan hệ chỉ vật sau of.", "Thay cho boats → which.", ("them không nối được hai mệnh đề.", "Sau giới từ không dùng that.", "those không nối được hai mệnh đề."), "Ông ấy có hai chiếc thuyền, chiếc lớn hơn chở được bốn mươi người."),
 mc(G, "___ the exams are over, we can finally clean our desks.", "Now that|So that|As though|Even if", "Now that + S + V: vì giờ đây.", "Thi xong nên có thời gian → Now that.", ("So that: để mà.", "As though: như thể.", "Even if: ngay cả khi."), "Giờ thi xong rồi, cuối cùng chúng mình cũng có thể dọn bàn học."),
 mc(G, "It was my doctor's recommendation that I ___ less coffee.", "drink|drinks|to drink|drinking", "recommendation that + S + (should) + V nguyên mẫu.", "→ drink.", ("Chủ ngữ I không đi với drinks; thể giả định dùng động từ nguyên mẫu.", "Sau that + S cần động từ, không dùng to V.", "Sau that + S cần động từ, không dùng V-ing."), "Bác sĩ khuyên tôi nên uống ít cà phê hơn."),
 mc(V, "The haystack burst into ___ only seconds after the lightning struck.", "flames|fires|heat|smokes", "burst into flames: bốc cháy dữ dội.", "Cụm cố định → flames.", ("Không nói burst into fires.", "Không nói burst into heat.", "smoke không đếm được và không đi với burst into theo nghĩa này."), "Đống rơm bốc cháy chỉ vài giây sau khi sét đánh.", ["burst into flames|bɜːst ˈɪntə fleɪmz|bốc cháy"]),
 mc(V, "I used to play the guitar well, but now I'm out of ___.", "practice|order|date|reach", "out of practice: lâu không luyện tập nên kém đi.", "Trước chơi giỏi, giờ thì không → out of practice.", ("out of order: hỏng (máy).", "out of date: lỗi thời, quá hạn.", "out of reach: ngoài tầm với."), "Trước đây tôi chơi ghi-ta giỏi, nhưng giờ lâu không tập nên kém rồi.", ["out of practice|aʊt əv ˈpræktɪs|lâu không luyện tập"]),
 mc(V, "Thank you for coming to help us ___ such short notice.", "at|in|under|by", "at short notice: gấp, không được báo trước lâu.", "Cụm cố định → at.", ("Không nói in short notice.", "Không nói under short notice.", "Không nói by short notice."), "Cảm ơn bạn đã đến giúp dù chúng tôi báo quá gấp.", ["at short notice|ət ʃɔːt ˈnəʊtɪs|gấp, không báo trước lâu"]),
 mc(V, "My walking boots finally wore ___ after six years of hard use.", "out|off|down with|up", "wear out: mòn, hỏng vì dùng nhiều.", "Dùng sáu năm nên hỏng → wore out.", ("wear off: (cảm giác, tác dụng) hết dần.", "down with không đi với wear.", "Không có cụm wear up."), "Đôi giày đi bộ của tôi cuối cùng cũng mòn hỏng sau sáu năm dùng nhiều.", ["wear out|weər ˈaʊt|mòn, hỏng"]),
 mc(V, "She ___ in for water sports: sailing in summer and swimming all year round.", "goes|takes|gets|looks", "go in for: thích, tham gia (môn thể thao, sở thích).", "Đi với in for → goes.", ("take in: hiểu; lừa.", "get in: vào, đến nơi.", "look in: ghé thăm nhanh."), "Cô ấy thích các môn thể thao dưới nước: mùa hè đi thuyền buồm, còn bơi thì quanh năm.", ["go in for|ɡəʊ ˈɪn fə|thích, tham gia"]),
 mc(C, "“Would you like some more soup?” – “___ It was delicious, but I'm full.”", "No, thank you.|Yes, I like it.|No, I don't like.|You're welcome.", "Từ chối lịch sự lời mời: No, thank you.", "I'm full → từ chối → No, thank you.", ("Yes, I like it không trả lời lời mời Would you like.", "Câu này thiếu tân ngữ và không lịch sự.", "You're welcome đáp lại lời cảm ơn."), "“Bạn dùng thêm súp nhé?” – “Không, cảm ơn. Súp ngon lắm nhưng mình no rồi.”"),
], """• remember being told. • That + S + V làm chủ ngữ. • must have + V3. • the larger of which. • Now that: vì giờ đây. • recommendation that + S + V nguyên mẫu.
• burst into flames; out of practice; at short notice; wear out (khác wear off); go in for.""")

wfs = ([
 fw("Waiting for the doctor's call was a time of great ___ for the family. (ANXIOUS)", ["anxiety", "anxiousness"], "anxious → anxiety: sự lo lắng.", "Sau great cần danh từ → anxiety.", "Chờ điện thoại của bác sĩ là quãng thời gian vô cùng lo lắng với cả gia đình.", ["anxiety|æŋˈzaɪəti|sự lo lắng"]),
 fw("My grandfather is a keen coin ___. He owns coins from forty countries. (COLLECT)", "collector", "collect → collector: người sưu tầm.", "Chỉ người → collector.", "Ông tôi là người say mê sưu tầm tiền xu. Ông có tiền xu của bốn mươi nước.", ["collector|kəˈlektə(r)|người sưu tầm"]),
 fw("___, the plan should work, but nobody has ever tried it. (THEORY)", "Theoretically", "theory → theoretical → theoretically: về mặt lí thuyết.", "Đứng đầu câu, bổ nghĩa cho cả câu → trạng từ.", "Về lí thuyết thì kế hoạch này sẽ thành công, nhưng chưa ai từng thử.", ["theoretically|ˌθɪəˈretɪkli|về mặt lí thuyết"]),
 fw("The scientists could not find any reason for the light in the sky. It remains ___. (EXPLAIN)", ["inexplicable", "unexplained", "unexplainable"], "explain → explicable → inexplicable: không giải thích được.", "Không tìm ra lý do → nghĩa phủ định.", "Các nhà khoa học không tìm ra lý do của luồng sáng trên trời. Nó vẫn không thể giải thích được.", ["inexplicable|ˌɪnɪkˈsplɪkəbl|không giải thích được"]),
 fw("Heating a big house with electric fires is slow and ___. Your bills will be huge. (ECONOMY)", "uneconomical|uneconomic", "un- + economical = uneconomical: tốn kém.", "Hóa đơn rất lớn → không tiết kiệm → uneconomical.", "Sưởi ấm ngôi nhà lớn bằng lò sưởi điện vừa chậm vừa tốn kém. Hóa đơn sẽ rất lớn.", ["uneconomical|ˌʌniːkəˈnɒmɪkl|tốn kém"]),
 fw("The country will hold its next ___ election in two years. (PRESIDENT)", "presidential", "president → presidential: thuộc về tổng thống.", "Trước election cần tính từ → presidential.", "Đất nước sẽ tổ chức cuộc bầu cử tổng thống tiếp theo sau hai năm nữa.", ["presidential|ˌprezɪˈdenʃl|thuộc về tổng thống"]),
 fw("His excuse was so ___ that the teacher simply laughed. (CONVINCE)", "unconvincing", "un- + convincing = unconvincing: thiếu thuyết phục.", "Cô giáo bật cười → unconvincing.", "Lời bào chữa của cậu ấy thiếu thuyết phục đến mức cô giáo chỉ biết cười.", ["unconvincing|ˌʌnkənˈvɪnsɪŋ|thiếu thuyết phục"]),
 fw("The climbers were ___ in their first attempt, but they reached the top the next day. (SUCCEED)", "unsuccessful", "succeed → successful → unsuccessful: không thành công.", "but they reached the top → lần đầu thất bại.", "Các nhà leo núi không thành công trong lần đầu, nhưng hôm sau họ đã lên đến đỉnh."),
], """• Danh từ: anxiety, collector (người). • Trạng từ: theoretically. • Tính từ: presidential. • Phủ định: inexplicable, uneconomical, unconvincing, unsuccessful.""")

errors = ([
 fix("If you want to [do] progress, you must practise every day.", "make", "make progress: tiến bộ.", "progress đi với make.", "Muốn tiến bộ thì bạn phải luyện tập mỗi ngày."),
 fix("If the driver had seen the sign, he [will stop].", "would have stopped|might have stopped|could have stopped|'d have stopped|would've stopped", "Câu điều kiện loại 3: If + had + V3, would have + V3.", "had seen → would have stopped.", "Nếu người lái xe nhìn thấy biển báo thì anh ta đã dừng lại."),
 fix("Going by train is not as tiring [than] going by coach.", "as", "not as + adj + as: không … bằng.", "as tiring → as.", "Đi tàu hỏa không mệt bằng đi xe khách."),
 fix("Before she became a writer, she [has worked] as a nurse for ten years.", "had worked|worked|had been working|'d worked", "Quá khứ hoàn thành cho việc xảy ra trước một việc quá khứ.", "Before she became → had worked.", "Trước khi thành nhà văn, bà đã làm y tá mười năm."),
 fix("Do you know what time [does the library close]?", "the library closes|the library will close|the library is closing", "Câu hỏi gián tiếp: từ hỏi + S + V (không đảo ngữ).", "→ the library closes.", "Bạn có biết mấy giờ thư viện đóng cửa không?"),
], """• make progress. • If + had + V3, would have + V3. • not as … as. • Việc trước việc quá khứ → had + V3. • Câu hỏi gián tiếp không đảo ngữ.""")

preps = ([
 pp("My cousin is obsessed ___ football. He talks about nothing else.", "with|by", "obsessed with/by: bị ám ảnh, quá say mê.", "obsessed đi với with.", "Anh họ tôi mê bóng đá quá mức. Anh ấy chẳng nói chuyện gì khác."),
 pp("People who never eat fruit may be deficient ___ vitamin C.", "in", "deficient in: thiếu (chất).", "deficient đi với in.", "Người không bao giờ ăn trái cây có thể bị thiếu vitamin C."),
 pp("Lan was ___ the moon when she heard that she had passed.", "over", "over the moon: vô cùng sung sướng.", "Thành ngữ → over.", "Lan sung sướng vô cùng khi nghe tin mình đã đỗ."),
 pp("Could you keep an eye ___ my bag while I buy the tickets?", "on", "keep an eye on: trông chừng.", "keep an eye đi với on.", "Bạn trông giúp mình cái túi trong lúc mình mua vé nhé?"),
 pp("The boy pleaded ___ his parents to let him keep the puppy.", "with", "plead with somebody to V: nài nỉ ai.", "pleaded đi với with + người.", "Cậu bé nài nỉ bố mẹ cho nuôi chú chó con."),
], """• obsessed with; deficient in; over the moon; keep an eye on; plead with somebody.""")

cl = ("Đọc bài về cách chuẩn bị hành lí gọn nhẹ và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Most travellers have made the same mistake at least once: they have carried a heavy suitcase for two weeks and worn only half of {1} was in it. Packing light is not difficult, but it takes a little planning.

Begin a few days before you {2} off. Write a list and put everything on your bed. Then remove one third of it. The clothes you take should all go {3} one another, so that three shirts and two pairs of trousers can make six different outfits. Shoes take {4} a lot of space, so wear the heaviest pair on the journey and pack only one more.

Remember that shops exist in other places too. There is no {5} in carrying a large bottle of shampoo across the country when you can buy a small one on arrival. A light bag also {6} you money, because many airlines charge extra for large suitcases. Above {7}, it gives you freedom. When the bus breaks down or the lift is out of {8}, you will be glad that you can pick up your bag and walk.""",
[
 ("what|that|which|it", "what = the things that: những thứ mà.", "half of + mệnh đề danh từ → what.", ("that cần danh từ đứng trước.", "Không có danh từ đứng trước để which thay thế.", "it làm câu thừa chủ ngữ.")),
 ("set|turn|put|give", "set off: khởi hành.", "Trước khi lên đường → set off.", ("turn off: tắt.", "put off: hoãn.", "give off: tỏa ra.")),
 ("with|on|by|off", "go with: hợp với.", "Quần áo phối được với nhau → go with.", ("go on: tiếp tục.", "go by: trôi qua.", "go off: nổ, hỏng (đồ ăn).")),
 ("up|in|out|over", "take up space: chiếm chỗ.", "Giày chiếm nhiều chỗ → take up.", ("take in: hiểu, tiếp nhận.", "take out: lấy ra.", "take over: tiếp quản.")),
 ("point|reason why|use of|worth", "There is no point in + V-ing: chẳng ích gì khi.", "Có in carrying → point.", ("reason why cần mệnh đề.", "use of không đi với in.", "Phải là It is not worth + V-ing.")),
 ("saves|spends|earns to|wins", "save somebody money: giúp ai tiết kiệm tiền.", "Hãng bay thu thêm tiền vali lớn → saves.", ("spend: tiêu.", "earn không đi với to.", "win: thắng, giành được.")),
 ("all|anything|most|every", "above all: trên hết.", "Cụm cố định → all.", ("Không có cụm above anything với nghĩa “trên hết” ở đầu câu.", "Không có above most.", "Không có above every.")),
 ("order|practice|date|stock", "out of order: hỏng (máy móc).", "Thang máy hỏng → out of order.", ("out of practice: lâu không luyện.", "out of date: lỗi thời.", "out of stock: hết hàng.")),
],
"""• what = the things that. • set off; go with; take up space; no point in + V-ing; save somebody money; above all; out of order.""",
"""Hầu hết người đi du lịch đều từng mắc cùng một lỗi: kéo theo chiếc vali nặng suốt hai tuần mà {1}chỉ mặc đến một nửa những thứ trong đó. Chuẩn bị hành lí gọn nhẹ không khó, nhưng cần lên kế hoạch một chút.

{2}Hãy bắt đầu vài ngày trước khi khởi hành. Viết danh sách và bày mọi thứ lên giường. Sau đó bỏ bớt một phần ba. {3}Quần áo mang theo nên hợp với nhau, để ba áo và hai quần có thể tạo thành sáu bộ khác nhau. {4}Giày chiếm nhiều chỗ, nên hãy đi đôi nặng nhất khi lên đường và chỉ mang thêm một đôi.

Hãy nhớ rằng nơi khác cũng có cửa hàng. {5}Chẳng ích gì khi mang chai dầu gội to đi khắp đất nước trong khi bạn có thể mua chai nhỏ khi đến nơi. {6}Túi nhẹ còn giúp bạn tiết kiệm tiền, vì nhiều hãng hàng không thu thêm phí vali lớn. {7}Trên hết, nó cho bạn sự tự do. {8}Khi xe buýt hỏng giữa đường hay thang máy không chạy, bạn sẽ mừng vì có thể xách túi lên và đi bộ.""")

reading = ("Đọc lời kể của một người chuyên thu âm thanh thiên nhiên và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""People laugh when I tell them that I am paid to listen. I record natural sounds for films, museums and computer games: rain on banana leaves, frogs after a storm, a river at four in the morning. What I love most is that no two days are alike.

I did not plan this career. I studied engineering, and I was working for a telephone company when my daughter, who was then five, asked me what a tiger sounded like. I found a recording on the internet and played it to her. She listened politely and said, “That's a man.” She was right. It had been made by an actor in a studio. I began to wonder how many of the sounds we think we know are real.

The work needs patience more than expensive equipment. Last spring I spent nine nights in a forest hoping to record a certain owl. On the first eight I got nothing but mosquitoes. On the ninth the owl sang for forty seconds, and then a motorbike went past. I kept the recording anyway, motorbike and all, because it is honest. In fact, the most difficult thing to find nowadays is not a rare animal but ten minutes without an engine.

Young people often write to ask me how to get started. I tell them not to buy a microphone. Sit outside with your eyes shut for a quarter of an hour, and write down everything you hear. Most people list four or five sounds on the first day and more than twenty by the end of the month. The sounds were there all the time. Once you can hear them, the machine is the easy part.""",
[
 ask("What does the writer like best about the job?", "Every day is different.|It is very well paid.|He can work at home.|He meets famous actors.", "Đoạn 1: What I love most is that no two days are alike.", "Không ngày nào giống ngày nào → Every day is different.", ("Bài không nói lương cao.", "Người viết làm việc ngoài trời.", "Bài không nói gặp diễn viên nổi tiếng."), "Người viết thích nhất điều gì ở công việc? – Mỗi ngày mỗi khác."),
 ask("How did the daughter's remark affect the writer?", "It made him question whether familiar sounds were real.|It made him angry with the actor.|It made him look for work in a zoo.|It made him stop using the internet.", "Đoạn 2: I began to wonder how many of the sounds we think we know are real.", "Câu nói của con khiến anh đặt câu hỏi về độ thật của âm thanh.", ("Bài không nói anh giận.", "Bài không nhắc đến sở thú như nơi làm việc.", "Bài không nói anh thôi dùng mạng."), "Lời nhận xét của con gái ảnh hưởng đến người viết thế nào? – Khiến anh tự hỏi những âm thanh quen thuộc có thật hay không."),
 ask("Why did the writer keep the recording with the motorbike?", "It showed what the forest is really like.|He was too tired to delete it.|The motorbike sounded like an owl.|A film company had asked for a motorbike.", "Đoạn 3: because it is honest.", "Bản thu trung thực phản ánh khu rừng ngày nay có cả tiếng xe.", ("Bài không nói anh mệt.", "Bài không nói tiếng xe giống tiếng cú.", "Bài không nhắc yêu cầu này."), "Vì sao người viết giữ lại bản thu có tiếng xe máy? – Vì nó cho thấy khu rừng thật sự ra sao."),
 ask("According to the writer, what is hardest to find today?", "A short time without any engine noise|A good and cheap microphone|A rare animal that sings at night|A forest without mosquitoes", "Đoạn 3: not a rare animal but ten minutes without an engine.", "Mười phút không có tiếng động cơ.", ("Bài nói công việc cần kiên nhẫn hơn thiết bị.", "Bài nói rõ không phải động vật hiếm.", "Muỗi chỉ là chi tiết vui."), "Theo người viết, ngày nay điều gì khó tìm nhất? – Một khoảng thời gian ngắn không có tiếng động cơ."),
 ask("What is the writer's main advice to beginners?", "Learn to listen before you buy anything.|Choose the best machine you can afford.|Study engineering at university.|Write a list of rare animals.", "Đoạn 4: I tell them not to buy a microphone … Once you can hear them, the machine is the easy part.", "Tập lắng nghe trước, thiết bị tính sau.", ("Anh khuyên đừng mua micro vội.", "Anh từng học kĩ thuật nhưng không khuyên điều này.", "Danh sách cần viết là những âm thanh nghe được."), "Lời khuyên chính của người viết cho người mới bắt đầu là gì? – Hãy học cách lắng nghe trước khi mua bất cứ thứ gì."),
],
"""• no two days are alike = every day is different. • Cấu trúc not A but B: ý chính nằm ở B. • Lời khuyên chính thường ở đoạn cuối. • Bài kể ngôi thứ nhất: chú ý cảm xúc và lý do của người kể.""",
"""Mọi người bật cười khi tôi nói rằng tôi được trả lương để lắng nghe. Tôi thu âm thanh thiên nhiên cho phim, bảo tàng và trò chơi máy tính: mưa trên lá chuối, tiếng ếch sau cơn bão, dòng sông lúc bốn giờ sáng. Điều tôi thích nhất là không có hai ngày nào giống nhau.

Tôi không định theo nghề này. Tôi học kĩ thuật và đang làm cho một công ty điện thoại thì con gái tôi, khi đó năm tuổi, hỏi con hổ kêu thế nào. Tôi tìm được một bản thu trên mạng và bật cho con nghe. Con lịch sự lắng nghe rồi nói: “Đó là tiếng một người đàn ông.” Con nói đúng. Đó là tiếng một diễn viên làm trong phòng thu. Tôi bắt đầu tự hỏi bao nhiêu âm thanh ta tưởng mình biết là thật.

Công việc này cần kiên nhẫn hơn là thiết bị đắt tiền. Mùa xuân năm ngoái, tôi ở trong rừng chín đêm với hi vọng thu được tiếng một loài cú. Tám đêm đầu tôi chẳng được gì ngoài muỗi. Đêm thứ chín, con cú kêu bốn mươi giây, rồi một chiếc xe máy chạy qua. Tôi vẫn giữ bản thu đó, cả tiếng xe máy, vì nó trung thực. Thật ra thứ khó tìm nhất ngày nay không phải là động vật hiếm mà là mười phút không có tiếng động cơ.

Các bạn trẻ thường viết thư hỏi tôi bắt đầu thế nào. Tôi bảo họ đừng mua micro. Hãy ngồi ngoài trời, nhắm mắt mười lăm phút và viết ra mọi thứ bạn nghe thấy. Ngày đầu phần lớn mọi người ghi được bốn, năm âm thanh, và đến cuối tháng là hơn hai mươi. Những âm thanh ấy vẫn luôn ở đó. Khi bạn đã nghe được chúng rồi thì máy móc là phần dễ.""")

op = ("Đọc đoạn văn về “thư viện đồ dùng”. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""How often do you use a ladder? If you are like most people, the answer is once {1} twice a year. The rest of the time it stands in a corner and gathers dust. That is {2} a group of young people in our town opened a library of things. Instead of books, it lends ladders, tents, drills and even a machine for {3} ice cream.

Joining is simple. Each member pays a small amount of money {4} month and can borrow three things at a time. If something is damaged, the member has to pay {5} the repair, but this rarely happens. People seem to look {6} borrowed things better than their own.

The library has another advantage that nobody had thought {7}. Members who come to borrow a drill often stay to ask how to use it, and there is always {8} who is happy to show them. In this way, neighbours who had lived on the same street for years have finally learned each other's names.""",
[
 ("or", "once or twice: một hoặc hai lần.", "once … twice → or."),
 ("why", "That is why + mệnh đề: đó là lý do.", "Vế trước là nguyên nhân, vế sau là kết quả → why."),
 ("making|producing|preparing", "for + V-ing: dùng để.", "a machine for … ice cream → making."),
 ("a|every|each|per", "a/every/per month: mỗi tháng.", "pays money … month → a hoặc every."),
 ("for", "pay for: trả tiền cho.", "pay … the repair → for."),
 ("after", "look after: giữ gìn, chăm sóc.", "look … better → after."),
 ("of|about", "think of: nghĩ ra.", "nobody had thought … → of."),
 ("someone|somebody|one", "someone who: ai đó mà.", "is always … who is happy → someone."),
],
"""• once or twice; That is why; for + V-ing (công dụng); a/every month; pay for; look after; think of; someone who.""",
"""Bao lâu bạn dùng thang một lần? Nếu bạn giống hầu hết mọi người, {1}câu trả lời là một hoặc hai lần mỗi năm. Thời gian còn lại nó đứng ở góc nhà và phủ bụi. {2}Đó là lý do một nhóm bạn trẻ ở thị trấn tôi mở thư viện đồ dùng. Thay vì sách, thư viện cho mượn thang, lều, máy khoan và {3}thậm chí cả máy làm kem.

Tham gia rất đơn giản. {4}Mỗi thành viên đóng một khoản tiền nhỏ mỗi tháng và được mượn ba món mỗi lần. {5}Nếu đồ bị hỏng, thành viên phải trả tiền sửa, nhưng chuyện này hiếm khi xảy ra. {6}Dường như mọi người giữ gìn đồ đi mượn cẩn thận hơn đồ của mình.

{7}Thư viện còn có một lợi thế nữa mà chưa ai nghĩ ra. Thành viên đến mượn máy khoan thường nán lại hỏi cách dùng, và {8}lúc nào cũng có người vui lòng chỉ cho họ. Nhờ vậy, những hàng xóm sống cùng phố nhiều năm cuối cùng cũng biết tên nhau.""")

rws = ([
 re_("It wasn't until the next morning that we heard the news. → We didn't hear the news ___.", "until the next morning|until the following morning|till the next morning|till the following morning|until next morning|before the next morning", "It wasn't until … that + S + V = S + didn't V + until ….", "→ until the next morning.", "Mãi đến sáng hôm sau chúng tôi mới nghe tin."),
 re_("People think that the actor is writing a book about his childhood. → The actor is ___ a book about his childhood.", "thought to be writing|believed to be writing|said to be writing", "be thought to be + V-ing: được cho là đang làm gì.", "is writing → thought to be writing.", "Người ta cho rằng nam diễn viên đang viết sách về tuổi thơ của mình."),
 re_("“I'm sorry I broke your umbrella,” Phuc said to me. → Phuc apologised to me ___ my umbrella.", "for breaking|for having broken|for the fact that he had broken|because he had broken|because he broke", "apologise to somebody for + V-ing: xin lỗi ai vì.", "I broke → for breaking.", "Phúc xin lỗi tôi vì làm hỏng ô của tôi."),
 re_("It doesn't matter how much it costs; I'm going to buy that dictionary. → No matter ___, I'm going to buy that dictionary.", ["how much it costs", "how much that dictionary costs", "how much the dictionary costs", "how expensive it is", "how expensive that dictionary is", "how much it is", "how much it may cost", "how much it will cost", "what it costs", "what the price is", "the cost", "the price", "what the cost", "what the price", "what the cost is", "how expensive the dictionary is", "how much it might cost", "how high the price is"], "No matter how much + S + V: dù … bao nhiêu.", "→ how much it costs.", "Dù giá bao nhiêu tôi cũng sẽ mua cuốn từ điển đó."),
 re_("You ought to learn how to cook, but you still haven't. → It's high time you ___ to cook.", ["learned", "learnt", "started learning", "learned how", "learnt how", "started to learn", "began to learn", "began learning", "started learning how", "started to learn how", "were learning", "knew how"], "It's high time + S + quá khứ đơn: đã đến lúc.", "→ learned.", "Đã đến lúc bạn phải học nấu ăn rồi."),
 re_("She hardly ever eats out on weekdays. → She isn't in the habit ___ on weekdays.", ["of eating out", "of eating in restaurants", "of dining out", "of having meals out", "of going out to eat"], "be in the habit of + V-ing: có thói quen.", "hardly ever eats out → isn't in the habit of eating out.", "Cô ấy không có thói quen đi ăn ngoài vào ngày thường."),
], """• not … until. • be thought to be + V-ing. • apologise to somebody for + V-ing. • No matter how much. • It's high time + S + quá khứ đơn. • be in the habit of + V-ing.""")

kws = ([
 key("I'm sure you noticed the smell; it filled the whole house. (HAVE) → You ___ the smell; it filled the whole house.", ["must have noticed", "must surely have noticed", "will have noticed", "'ll have noticed", "can't have missed", "cannot have missed", "couldn't have missed", "could not have missed", "can't have failed to notice", "cannot have failed to notice"], "must have + V3: chắc hẳn đã.", "I'm sure you noticed → must have noticed.", "Chắc hẳn bạn đã để ý thấy mùi đó; nó bay khắp nhà."),
 key("The witness never said that he was certain. (TIME) → At ___ that he was certain.", ["no time did the witness say", "no time did he say", "no time had the witness said", "no time had he said"], "At no time + trợ động từ + S + V: không lúc nào (đảo ngữ).", "never said → At no time did the witness say.", "Không lúc nào nhân chứng nói rằng mình chắc chắn."),
 key("No swimmer in the province is better than Dung. (SECOND) → As a swimmer, Dung is ___ in the province.", "second to none|second to no one|second to nobody|second to no other|second to no-one", "second to none: không ai sánh bằng, giỏi nhất.", "No … better → second to none.", "Về bơi lội, cả tỉnh không ai giỏi bằng Dũng."),
 key("I don't feel like watching a horror film tonight. (MOOD) → I'm not ___ a horror film tonight.", ["in the mood for watching", "in the mood to watch", "in the mood for", "really in the mood for watching", "really in the mood to watch", "really in the mood for", "in a mood to watch", "in a mood for watching", "in the mood to see", "in the mood for seeing"], "be in the mood for + N/V-ing: có hứng làm gì.", "don't feel like → not in the mood for.", "Tối nay tôi không có hứng xem phim kinh dị."),
 key("Don't say anything about the surprise to Mum. (WORD) → Don't ___ about the surprise to Mum.", ["breathe a word", "say a word", "utter a word", "speak a word", "breathe a single word", "say a single word", "say one word", "mention a word"], "not breathe/say a word (about something to somebody): không hé răng nửa lời.", "Don't say anything → Don't breathe a word.", "Đừng hé răng với mẹ về điều bất ngờ này."),
], """• must have + V3. • At no time + đảo ngữ. • second to none. • be in the mood for. • not breathe a word.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn Nora, người từng sống một năm trên hòn đảo nhỏ. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Nora, you spent a whole year on an island with only nine other people. Why?
Nora: I'm a nurse, and I was tired of the city. I saw that the island needed someone to look after the birds. It was my chance.
Host: What was the house like?
Nora: It was made of stone, and it had no electricity after eight in the evening. I read a lot of books by candlelight.
Host: Were you ever lonely?
Nora: I had expected to be, but I wasn't. We had dinner together every night. In the city, I didn't even know my neighbours.
Host: What did you eat?
Nora: Fish, potatoes, and more fish. A boat brought flour and fruit once a month, when the sea was calm.
Host: And if it wasn't calm?
Nora: Then we waited. Once we had no sugar and no tea for seven weeks. People became quite bad-tempered!
Host: What was the hardest thing about the life there?
Nora: It wasn't the cold, and it wasn't the work. My sister had a baby, and I couldn't go home to see her.
Host: Did the island change you?
Nora: Yes. I used to buy things all the time. When I came back, I looked at my clothes and gave half of them away.
Host: Would you go back?
Nora: For a holiday, yes. But not to live. I love that place, but I also love hot baths!""",
[
 lq("What did Nora do on the island?", "She took care of the birds.|She worked as a nurse.|She taught children.|She built a stone house.", "“the island needed someone to look after the birds. It was my chance.”", ("Nora là y tá khi còn ở thành phố.", "Bài không nhắc tới việc dạy học.", "Ngôi nhà đá đã có sẵn."), "Nora làm gì trên đảo? – Chăm sóc chim."),
 lq("What does Nora say about the people on the island?", "They spent time together every day.|They were not friendly.|They did not know one another.|They wanted to leave.", "“We had dinner together every night.”", ("Họ chỉ cáu kỉnh khi hết đường và trà.", "Người không quen hàng xóm là Nora khi ở thành phố.", "Bài không nói vậy."), "Nora nói gì về người trên đảo? – Ngày nào họ cũng quây quần với nhau."),
 lq("Why did the islanders sometimes have no tea?", "The boat could not come.|They sold all of it.|Tea was too expensive.|The shop was closed.", "Thuyền chỉ đến “when the sea was calm”; biển động thì họ phải chờ.", ("Bài không nói họ bán trà.", "Bài không nhắc tới giá trà.", "Bài không nhắc tới cửa hàng."), "Vì sao đôi khi dân đảo không có trà? – Thuyền không đến được."),
 lq("What was most difficult for Nora?", "Being away from her family|The cold weather|The hard work|Eating fish every day", "“My sister had a baby, and I couldn't go home to see her.”", ("“It wasn't the cold.”", "“it wasn't the work.”", "Nora kể ăn nhiều cá nhưng không nói đó là điều khó nhất."), "Điều khó khăn nhất với Nora là gì? – Phải xa gia đình."),
 lq("How is Nora different now?", "She owns fewer things.|She lives alone.|She buys more clothes.|She never takes holidays.", "“I looked at my clothes and gave half of them away.”", ("Bài không nói Nora sống một mình.", "Trước đây Nora mới hay mua sắm.", "Nora muốn quay lại đảo để nghỉ."), "Bây giờ Nora khác trước thế nào? – Cô có ít đồ đạc hơn."),
], """• by candlelight: dưới ánh nến. • bad-tempered: cáu kỉnh. • give away: cho đi. • calm: lặng, êm.
Mẹo làm bài: It wasn't …, and it wasn't … loại bỏ phương án sai trước khi nêu đáp án.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người đăng kí thẻ thành viên bể bơi. Hoàn thành phiếu đăng kí, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Woman: Hello. Welcome to Sunny Side Swimming Pool.
Martin: Hi. I'd like to become a member, please.
Woman: Lovely. We have a card for a month, and one for a year. The year card is cheaper in the end.
Martin: I'm only here until the winter, so I'll take the card for a month.
Woman: Fine. That's twenty-four pounds. Are you a student?
Martin: Yes, I am. I'm studying law.
Woman: Then it's only eighteen for you. May I see your student card?
Martin: Here it is. When is the pool quiet?
Woman: Early in the morning. In the afternoon the schools use it.
Martin: I see. Can I leave my things somewhere?
Woman: Yes. There are lockers in the changing room, but you need a coin to use them.
Martin: OK. Do I have to wear a cap?
Woman: Yes, everybody does. If you forget yours, you can buy one from the machine.
Martin: And are you open every day?
Woman: Every day except Tuesday. That's when we clean the pool.
Martin: Great. Do you have a sauna as well?
Woman: No, but there's a nice café upstairs.""",
[
 ln("Martin will buy a card for one ___.", "month", "“I'll take the card for a month.”", "Martin sẽ mua thẻ một tháng."),
 ln("Martin pays ___ pounds, because he is a student.", "18|eighteen", "“Then it's only eighteen for you.” Hai mươi tư là giá thường.", "Martin trả 18 bảng vì là sinh viên."),
 ln("In the afternoon the pool is used by ___.", "schools", "“In the afternoon the schools use it.”", "Buổi chiều, các trường học dùng bể bơi."),
 ln("To use a locker, you need a ___.", "coin", "“you need a coin to use them.” them = lockers.", "Muốn dùng tủ đựng đồ cần một đồng xu."),
 ln("Every swimmer must wear a ___.", "cap", "“Do I have to wear a cap?” – “Yes, everybody does.”", "Người bơi nào cũng phải đội mũ bơi."),
 ln("The pool is closed on ___.", "Tuesday|Tuesdays", "“Every day except Tuesday. That's when we clean the pool.”", "Bể bơi đóng cửa vào thứ Ba."),
], """• member: thành viên. • locker: tủ có khóa. • law: luật. • except: trừ.
Mẹo làm bài: open every day except Tuesday = closed on Tuesday.""")

build(14, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
