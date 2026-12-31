from kit10 import *
seed(13)

phon = ([
 p("c**o**mpany|ˈkʌmpəni|ʌ|công ti", "p**o**cket|ˈpɒkɪt|ɒ|túi áo, túi quần", "h**o**bby|ˈhɒbi|ɒ|sở thích", "b**o**dy|ˈbɒdi|ɒ|cơ thể"),
 p("vill**a**ge|ˈvɪlɪdʒ|ɪ|ngôi làng", "m**a**ze|meɪz|eɪ|mê cung", "b**a**ker|ˈbeɪkə|eɪ|thợ làm bánh", "p**a**per|ˈpeɪpə|eɪ|giấy"),
 p("**th**ief|θiːf|θ|kẻ trộm", "o**th**er|ˈʌðə|ð|khác", "smoo**th**|smuːð|ð|nhẵn, mượt", "ba**th**e|beɪð|ð|tắm"),
 p("mu**s**eum|mjuˈziːəm|z|bảo tàng", "**s**ingle|ˈsɪŋɡl|s|đơn, một mình", "ba**s**ic|ˈbeɪsɪk|s|cơ bản", "in**s**ide|ˌɪnˈsaɪd|s|bên trong"),
 p("laugh**ed**|lɑːft|t|đã cười", "rain**ed**|reɪnd|d|đã mưa", "clos**ed**|kləʊzd|d|đã đóng", "borrow**ed**|ˈbɒrəʊd|d|đã mượn"),
], """• o trong company, mother đọc /ʌ/; trong pocket, hobby đọc /ɒ/. • a trong maze, baker, paper đọc /eɪ/; trong village đọc /ɪ/.
• th trong thief đọc /θ/; trong other, smooth, bathe đọc /ð/. • s trong museum đọc /z/.
• -ed đọc /t/ sau âm vô thanh /f/ (laughed); đọc /d/ sau âm hữu thanh.""")

mcq = ([
 mc(V, "You can trust Mai with your keys. She is honest and ___.", "reliable|careless|smooth|selfish", "reliable: đáng tin cậy.", "trust, honest → reliable.", ("careless: bất cẩn, trái nghĩa.", "smooth: nhẵn, mượt, không tả tính đáng tin.", "selfish: ích kỉ."), "Bạn có thể giao chìa khóa cho Mai. Bạn ấy trung thực và đáng tin cậy.", ["reliable|rɪˈlaɪəbl|đáng tin cậy"]),
 mc(V, "The market was full ___ people when we got there.", "of|with|by|in", "full of: đầy.", "Cụm cố định full of.", ("crowded with nhưng full of.", "Không nói full by.", "Không nói full in."), "Khi chúng tôi đến, chợ đã đông nghịt người.", ["full of|fʊl əv|đầy"]),
 mc(V, "They offered him a job in Paris, but he ___ it down because his parents were ill.", "turned|put|got|cut", "turn down: từ chối.", "Bố mẹ ốm nên không nhận việc → turned it down.", ("put down: đặt xuống.", "get down: làm chán nản; đi xuống.", "cut down: chặt; cắt giảm."), "Họ mời anh ấy làm việc ở Paris, nhưng anh từ chối vì bố mẹ đang ốm.", ["turn down|tɜːn daʊn|từ chối"]),
 mc(G, "The new motorbike costs ___ the old one.", "twice as much as|twice as many as|twice much than|as twice as", "twice as much as: gấp đôi (tiền là không đếm được).", "cost + twice as much as.", ("many đi với danh từ đếm được số nhiều.", "Sai cấu trúc so sánh.", "Sai trật tự từ và thiếu much."), "Chiếc xe máy mới đắt gấp đôi chiếc cũ."),
 mc(G, "Please write your name clearly ___ everyone can read it.", "so that|so as to|although|in order to", "so that + mệnh đề: để mà.", "Theo sau là mệnh đề everyone can read it → so that.", ("so as to + động từ nguyên mẫu.", "although: mặc dù.", "in order to + động từ nguyên mẫu."), "Hãy viết tên rõ ràng để mọi người đọc được."),
 mc(V, "Before you laugh at him, try to put yourself in his ___.", "shoes|hands|clothes|eyes", "put yourself in somebody's shoes: đặt mình vào vị trí của ai.", "Thành ngữ cố định → shoes.", ("in his hands: trong tay anh ấy.", "Không có thành ngữ này.", "in his eyes: trong mắt anh ấy, khác nghĩa."), "Trước khi cười cậu ấy, hãy thử đặt mình vào vị trí của cậu ấy.", ["in sb's shoes|ɪn ʃuːz|ở vị trí của ai"]),
 mc(V, "The cost ___ living in the countryside is quite low.", "of|for|on|with", "the cost of living: chi phí sinh hoạt.", "Cụm cố định the cost of living.", ("Không nói the cost for living.", "Không nói the cost on living.", "Không nói the cost with living."), "Chi phí sinh hoạt ở nông thôn khá thấp.", ["the cost of living|ðə kɒst əv ˈlɪvɪŋ|chi phí sinh hoạt"]),
 mc(G, "At the meeting last Monday, Huy told me that he had lost his phone ___.", "the day before|yesterday|tomorrow|this day", "Câu tường thuật: yesterday → the day before.", "“I lost my phone yesterday” → had lost … the day before.", ("Chưa đổi trạng ngữ thời gian.", "Việc đã xảy ra, không dùng tomorrow.", "this day → that day."), "Ở cuộc họp thứ Hai tuần trước, Huy nói với tôi là hôm trước cậu ấy đã mất điện thoại."),
 mc(G, "My aunt said that she ___ bring some fruit the following day.", "would|will|can|is going to", "Câu tường thuật: will → would.", "the following day → câu gốc dùng will … tomorrow → would.", ("Chưa lùi thì.", "can → could.", "Chưa lùi thì: phải là was going to."), "Dì tôi nói hôm sau dì sẽ mang ít hoa quả đến."),
 mc(G, "My father ___ by motorbike to work, but now he takes the bus.", "used to go|is used to go|used to going|gets used to go", "used to + V: trước đây thường làm (nay không còn).", "but now he takes the bus → used to go.", ("be used to + V-ing: quen với.", "Sau used to là động từ nguyên mẫu.", "get used to + V-ing."), "Trước đây bố tôi đi làm bằng xe máy, nhưng bây giờ bố đi xe buýt."),
], """• reliable. • full of. • turn down. • twice as much as. • so that + mệnh đề. • in sb's shoes. • the cost of living. • yesterday → the day before; will → would. • used to + V.""")

wfs = ([
 fw("I love Vietnamese food, ___ spring rolls. (ESPECIAL)", "especially", "especially (trạng từ): đặc biệt là.", "Nêu ví dụ nổi bật → especially.", "Tôi thích đồ ăn Việt Nam, đặc biệt là món nem.", ["especially|ɪˈspeʃəli|đặc biệt là"]),
 fw("Bees make honey from flowers. It is a completely ___ food. (NATURE)", "natural", "nature → natural (tính từ): tự nhiên.", "completely + tính từ + food → natural.", "Ong làm mật từ hoa. Đó là thực phẩm hoàn toàn tự nhiên.", ["natural|ˈnætʃrəl|tự nhiên"]),
 fw("The results were better than our ___. (EXPECT)", "expectations|expectation", "expect → expectation (danh từ): sự mong đợi.", "Sau our cần danh từ → expectations.", "Kết quả tốt hơn mong đợi của chúng tôi.", ["expectation|ˌekspekˈteɪʃn|sự mong đợi"]),
 fw("Reading good books every day will improve your ___ skills. (WRITE)", "writing", "write → writing: việc viết.", "writing skills: kĩ năng viết.", "Đọc sách hay mỗi ngày sẽ cải thiện kĩ năng viết của bạn.", ["writing skill|ˈraɪtɪŋ skɪl|kĩ năng viết"]),
 fw("The baby was ill, so his parents had a ___ night. (SLEEP)", "sleepless", "sleep → sleepless (tính từ): mất ngủ.", "a + tính từ + night; con ốm → mất ngủ.", "Em bé bị ốm nên bố mẹ em có một đêm mất ngủ.", ["sleepless|ˈsliːpləs|mất ngủ"]),
], """• especially. • tính từ + danh từ. • our + danh từ. • writing skills. • hậu tố -less: không có.""")

cl = ("""School life in Vietnam today {1} a lot from school life fifty years ago. In my grandmother's time, children walked several kilometres to school, {2} many students now ride electric bicycles or take a bus. There was only one book for two or three children, so they had to share.

Classrooms have changed as well. They were {3} built of wood and leaves, but most of them are now made of brick and have electric lights. Today screens and projectors {4} a large part of the money which schools spend on equipment.

Some things, however, are still the same. Students stand up to welcome their teacher {5} the classroom, and they give flowers to their teachers on 20 November. My grandmother says that a good teacher is still more important than a good machine.""", [
 ("differs|compares|changes into|offers", "differ from: khác với.", "differs a lot from.", ("compare … with/to, không hợp cấu trúc.", "change into: biến thành.", "offer: đề nghị, cung cấp.")),
 ("whereas|therefore|so|because of", "whereas: trong khi (nêu hai ý tương phản).", "Ngày xưa đi bộ, ngày nay đi xe → whereas.", ("therefore nêu kết quả.", "so nêu kết quả.", "because of + danh từ, nêu lí do.")),
 ("traditionally|suddenly|recently|hardly", "traditionally: theo cách truyền thống trước đây.", "Trước đây lớp học thường làm bằng gỗ và lá.", ("suddenly: đột nhiên.", "recently: gần đây, trái ý.", "hardly: hầu như không, trái ý.")),
 ("account for|ask for|look for|wait for", "account for: chiếm (bao nhiêu phần).", "account for a large part of the money.", ("ask for: xin, hỏi.", "look for: tìm kiếm.", "wait for: chờ đợi.")),
 ("to|at|on|for", "welcome somebody to + nơi chốn.", "welcome their teacher to the classroom.", ("Không nói welcome sb at the classroom với nghĩa này.", "on không đi với classroom.", "for không chỉ nơi đến.")),
], """• differ from. • whereas: trong khi. • traditionally. • account for: chiếm. • welcome sb to.""",
"""Đời sống học đường ở Việt Nam ngày nay {1} khác nhiều so với năm mươi năm trước. Thời bà tôi, trẻ em đi bộ vài ki-lô-mét đến trường, {2} trong khi nhiều học sinh bây giờ đi xe đạp điện hoặc xe buýt. Hai ba em mới có một cuốn sách nên các em phải dùng chung.

Lớp học cũng đã thay đổi. {3} Trước đây lớp học thường được dựng bằng gỗ và lá, nhưng nay phần lớn xây bằng gạch và có đèn điện. Ngày nay màn hình và máy chiếu {4} chiếm một phần lớn số tiền các trường chi cho thiết bị.

Tuy vậy, một số điều vẫn như cũ. Học sinh đứng dậy chào đón thầy cô {5} vào lớp, và tặng hoa thầy cô vào ngày 20 tháng 11. Bà tôi nói một người thầy giỏi vẫn quan trọng hơn một cỗ máy tốt.""")

reading = ("""Have you ever studied hard for a test and then forgotten almost everything a week later? You are not alone. A German scientist called Hermann Ebbinghaus studied this problem in the 1880s. He learned long lists of short, meaningless syllables and then tested himself. He found that he lost more than half of the new information within a day if he did not review it.

The reason is quite simple. Our brain receives thousands of messages every day, so it only keeps the ones that seem important. If you read something once and never use it again, your brain decides that you do not need it.

So how can you remember more? First, review your notes on the same day, then again after three days and after a week. Second, close your book and ask yourself questions instead of reading the same page many times. Third, explain the lesson to a friend. If you cannot explain it in simple words, you have not really understood it yet. Finally, sleep well, because your brain puts new information in order while you are asleep.""", [
 ask("What did Ebbinghaus find?", "People forget a lot in one day without review.|People remember words better than numbers.|People never forget important things.|People learn best at night.", "Tìm từ found ở đoạn 1.", "Đoạn 1: he lost more than half of the new information within a day if he did not review it.", ("Bài không so sánh từ và số.", "Bài không khẳng định điều này.", "Bài chỉ nói ngủ ngon giúp ghi nhớ."), "Ebbinghaus phát hiện điều gì? – Người ta quên rất nhiều trong một ngày nếu không ôn lại."),
 ask("The word “simple” in the second paragraph is opposite in meaning to ___.", "complicated|easy|short|strange", "simple: đơn giản >< complicated: phức tạp.", "Tìm từ trái nghĩa → complicated.", ("easy đồng nghĩa với simple.", "short trái nghĩa với long.", "strange trái nghĩa với normal."), "Từ “simple” trái nghĩa với: phức tạp."),
 ask("According to the passage, the brain keeps information which ___.", "seems important|is very long|is read only once|comes from friends", "Đọc đoạn 2.", "Đoạn 2: it only keeps the ones that seem important.", ("Bài không nói về độ dài thông tin.", "Chỉ đọc một lần thì dễ quên.", "Bài không nói thông tin từ bạn bè dễ nhớ hơn."), "Theo bài đọc, bộ não giữ lại thông tin có vẻ quan trọng."),
 ask("The word “review” in the third paragraph is closest in meaning to ___.", "look at again|write quickly|throw away|borrow", "review = look at again: xem lại.", "Xem lại ghi chép trong ngày → look at again.", ("write quickly: viết nhanh.", "throw away: vứt đi.", "borrow: mượn."), "Từ “review” gần nghĩa nhất với: xem lại."),
 ask("Why does the writer advise you to explain the lesson to a friend?", "To check whether you really understand it.|To make your friend pass the test.|To save time for sleeping.|To learn simple words.", "Đọc câu ngay sau lời khuyên thứ ba.", "Câu sau: If you cannot explain it in simple words, you have not really understood it yet.", ("Mục đích là giúp chính bạn.", "Bài không nói vậy.", "Dùng từ đơn giản là cách, không phải mục đích."), "Vì sao nên giảng lại bài cho bạn? – Để kiểm tra mình đã thật sự hiểu chưa."),
], """Bài đọc giải thích vì sao ta quên và nêu bốn cách nhớ lâu. Chú ý câu hỏi về từ trái nghĩa (opposite) và gần nghĩa (closest).""",
"""Đã bao giờ bạn học rất chăm cho một bài kiểm tra rồi một tuần sau quên gần hết chưa? Không chỉ mình bạn như vậy. Nhà khoa học người Đức Hermann Ebbinghaus đã nghiên cứu vấn đề này vào những năm 1880. Ông học thuộc những danh sách từ dài rồi tự kiểm tra. Ông nhận thấy mình quên hơn một nửa thông tin mới chỉ trong một ngày nếu không ôn lại.

Lí do khá đơn giản. Bộ não nhận hàng nghìn thông tin mỗi ngày nên chỉ giữ lại những thông tin có vẻ quan trọng. Nếu bạn đọc điều gì một lần rồi không bao giờ dùng lại, bộ não cho rằng bạn không cần nó.

Vậy làm sao để nhớ nhiều hơn? Thứ nhất, xem lại ghi chép ngay trong ngày, rồi xem lại sau ba ngày và sau một tuần. Thứ hai, gấp sách lại và tự đặt câu hỏi thay vì đọc đi đọc lại một trang. Thứ ba, giảng lại bài cho một người bạn. Nếu bạn không giải thích được bằng lời đơn giản, nghĩa là bạn chưa thật sự hiểu. Cuối cùng, hãy ngủ ngon, vì bộ não sắp xếp thông tin mới trong lúc bạn ngủ.""")

rws = ([
 rw("Don't leave the tap on after you wash your hands.", "Remember to turn", "off the tap after you wash your hands || off the tap after washing your hands || the tap off after you wash your hands || the tap off after washing your hands", "not leave … on = turn off: tắt, khóa.", "Đừng để vòi mở → nhớ khóa vòi: turn off.", "Nhớ khóa vòi nước sau khi rửa tay."),
 rw("She practises every day because she wants to win the race.", "She practises every day in order", "to win the race || that she {can|will|may} win the race", "in order to + V: để làm gì.", "because she wants to win → in order to win.", "Cô ấy tập luyện mỗi ngày để thắng cuộc đua."),
 rw("“Where should I put these flowers?” Lan asked.", "Lan wondered", "where {she should|to} put {those|these|the} flowers", "Câu hỏi gián tiếp: từ để hỏi + chủ ngữ + động từ, không đảo ngữ.", "should I put → she should put.", "Lan băn khoăn nên đặt những bông hoa ở đâu."),
 rw("Mr Tam grew up in a fishing village, so he knows a lot about boats.", "Mr Tam knows a lot about boats because", "he grew up in a fishing village", "so + kết quả = because + lí do.", "Lí do: he grew up in a fishing village.", "Ông Tám biết nhiều về thuyền vì ông lớn lên ở làng chài."),
 rw("Russia is larger than any other country in the world.", "Russia is the", "largest country in the world", "So sánh hơn với any other = so sánh nhất.", "larger than any other → the largest.", "Nga là đất nước lớn nhất thế giới."),
], """• turn off. • in order to V. • wondered where + S + V. • so ↔ because. • larger than any other = the largest.""")

cues = ([
 cu("It / be / necessary / wear / seat belt / the car.", "{It is|It's} necessary to wear {a|your|the} seat belt in {the|a} car || {It is|It's} necessary to wear {a|your|the} seat belt when you are in the car", "It is + tính từ + to V.", "necessary to wear.", "Cần phải thắt dây an toàn khi đi ô tô."),
 cu("Many farmers / this area / have / problems / water / at the moment.", "Many farmers in this area are having problems with {|the }water at the moment || Many farmers in this area have problems with water at the moment", "at the moment → hiện tại tiếp diễn; have problems with.", "are having problems with water.", "Hiện nay nhiều nông dân vùng này đang gặp khó khăn về nước."),
 cu("She / say / she / phone / me / the next day.", "She said {that |}she would phone me the next day || She said {that |}she would phone me {the following day}".replace(" {the following day}", " the following day"), "Câu tường thuật: will → would; tomorrow → the next day.", "said she would phone.", "Cô ấy nói hôm sau sẽ gọi điện cho tôi."),
 cu("If / I / have / more free time, / I / learn / cook.", "If I had more free time, I would learn {how |}to cook || If I have more free time, I will learn {how |}to cook", "Câu điều kiện loại 2: If + quá khứ đơn, would + V.", "had; would learn to cook.", "Nếu có nhiều thời gian rảnh hơn, tôi sẽ học nấu ăn."),
 cu("The students / proud / their school's / long history.", "The students are {very |}proud of their school's long history || The students were proud of their school's long history", "be proud of: tự hào về.", "are proud of.", "Học sinh tự hào về lịch sử lâu đời của trường."),
], """• necessary to V. • hiện tại tiếp diễn với at the moment. • would trong câu tường thuật. • điều kiện loại 2. • proud of.""")

build(13, Y21, phon, mcq, wfs, cl, reading, rws, cues)
