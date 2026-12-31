from kit7 import *

mcq = (
 mc(G, "We have PE on Monday and Thursday; that means we have it ___ a week.", "twice|two|once|three times", "twice: hai lần.", "Monday and Thursday → twice.", ("Thiếu times; hai lần là twice.", "once: một lần.", "three times: ba lần."), "Chúng tôi học Thể dục thứ Hai và thứ Năm; nghĩa là hai lần một tuần."),
 mc(V, "Don't worry about the result. Just ___ your best.", "do|make|give|work", "do one's best: cố hết sức.", "do your best.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Đừng lo về kết quả. Cứ cố hết sức."),
 mc(G, "Uncle Ba grows flowers ___ vegetables in his garden.", "as well as|also|too|but also", "as well as: cũng như.", "flowers as well as vegetables.", ("also không nối hai danh từ.", "too đứng cuối câu.", "but also cần not only."), "Bác Ba trồng cả hoa lẫn rau trong vườn."),
 mc(G, "Would you be ___ to hold this ladder for me?", "kind enough|so kind|enough kind|too kind", "adj + enough + to V: đủ tốt để.", "Lời nhờ lịch sự: be kind enough to.", ("so kind as to mới đúng.", "enough đứng sau tính từ.", "too … to V: quá … không thể."), "Bạn làm ơn giữ giúp tôi cái thang này được không?"),
 mc(G, "I have never come ___ such an old coin before.", "across|along|off|through", "come across: tình cờ gặp, thấy.", "come across a coin.", ("come along: đi cùng.", "come off: rời ra.", "come through: vượt qua."), "Tôi chưa từng thấy đồng xu nào cổ như vậy."),
 mc(G, "Your sister isn't going to walk home alone, ___ she?", "is|isn't|does|will", "Câu phủ định → đuôi khẳng định.", "isn't going → is she?", ("Câu đã phủ định.", "Động từ là be.", "be going to dùng be."), "Chị bạn sẽ không đi bộ về một mình, phải không?"),
 mc(G, "Grandma hasn't answered my letter ___.", "yet|already|still|never", "yet: chưa (cuối câu phủ định).", "hasn't … yet.", ("already dùng câu khẳng định.", "still đứng trước hasn't.", "Hai phủ định."), "Bà vẫn chưa trả lời thư tôi."),
 mc(G, "The secretary asked the visitors ___ in the hall.", "to wait|wait|waiting|waited", "ask sb to V.", "asked the visitors to wait.", ("Thiếu to.", "ask không đi với V-ing.", "Cần to V."), "Cô thư kí mời khách đợi ở sảnh."),
 mc(V, "In winter the ___ goes down to five degrees in Lang Son.", "temperature|weather|climate|season", "temperature: nhiệt độ.", "five degrees → nhiệt độ.", ("weather: thời tiết.", "climate: khí hậu.", "season: mùa."), "Mùa đông ở Lạng Sơn nhiệt độ xuống năm độ.", ["temperature|ˈtemprətʃə(r)|nhiệt độ"]),
 mc(C, "“How do you like your new school?” – “___”", "It's great. Everyone is friendly.|I go there by bus.|Yes, I like it to be.|It's in Tran Phu Street.", "How do you like …? hỏi cảm nhận.", "Nêu cảm nhận về trường.", ("Trả lời phương tiện.", "Sai cấu trúc.", "Trả lời Where."), "“Bạn thấy trường mới thế nào?” – “Tuyệt lắm. Ai cũng thân thiện.”"),
 """• twice a week. • do your best. • as well as. • kind enough to. • come across. • isn't …, is she? • not … yet. • ask sb to V. • temperature. • How do you like …?""")

verbs = (
 vb("My uncle ___ (not go) fishing since he sold his boat.", "{has not|hasn't} gone || {has not|hasn't} been", "since + quá khứ → hiện tại hoàn thành.", "since he sold → hasn't gone.", "Chú tôi chưa đi câu cá từ khi bán thuyền."),
 vb("Tell her ___ (bring) her swimsuit tomorrow.", "to bring", "tell sb to V.", "Tell her → to bring.", "Bảo bạn ấy mai mang đồ bơi."),
 vb("Viet's hands are dirty because he ___ (just / repair) his bicycle.", "{has|'s} just repaired || has just been repairing", "just → hiện tại hoàn thành.", "just → has just repaired.", "Tay Việt bẩn vì bạn ấy vừa sửa xe."),
 vb("If he ___ (not hurry), he will be late for the interview.", "{does not|doesn't} hurry", "Điều kiện loại 1: If + hiện tại đơn.", "will be → doesn't hurry.", "Nếu không nhanh lên, anh ấy sẽ muộn buổi phỏng vấn."),
 vb("A new road to our village ___ (open) last month.", "was opened || opened", "Bị động quá khứ đơn.", "last month → was opened.", "Tháng trước con đường mới vào làng được khánh thành."),
 """• hasn't gone since. • tell sb to V. • has just V3. • If + doesn't V. • was opened.""")

wfs = (
 fw("The salesman gave us a ___ of the new washing machine. (DEMONSTRATE)", "demonstration", "demonstrate → demonstration: sự trình diễn.", "a + danh từ + of.", "Người bán hàng trình diễn cho chúng tôi xem máy giặt mới.", ["demonstration|ˌdemənˈstreɪʃn|sự trình diễn"]),
 fw("The shop ___ helped me to find the right size. (ASSIST)", "assistant", "assist → assistant: người phụ giúp, nhân viên.", "shop assistant: nhân viên bán hàng.", "Nhân viên cửa hàng giúp tôi tìm đúng cỡ.", ["assistant|əˈsɪstənt|người phụ giúp"]),
 fw("The actor changed his ___ with a wig and a beard. (APPEAR)", "appearance", "appear → appearance: vẻ ngoài.", "his + danh từ.", "Diễn viên thay đổi vẻ ngoài bằng tóc giả và bộ râu.", ["appearance|əˈpɪərəns|vẻ ngoài"]),
 fw("We had an ___ journey because the bus was hot and dirty. (PLEASE)", "unpleasant", "please → pleasant → unpleasant: khó chịu.", "hot and dirty → nghĩa phủ định; an + nguyên âm.", "Chuyến đi khó chịu vì xe nóng và bẩn.", ["unpleasant|ʌnˈpleznt|khó chịu"]),
 fw("The food at this restaurant is cheap and ___. (TASTE)", "tasty", "taste → tasty: ngon.", "cheap and + tính từ.", "Đồ ăn ở nhà hàng này rẻ và ngon.", ["tasty|ˈteɪsti|ngon"]),
 """• demonstrate → demonstration. • assist → assistant. • appear → appearance. • unpleasant. • taste → tasty.""")

errors = (
 fix("She plays the piano very [good].", "well", "plays + trạng từ.", "good → well.", "Cô ấy chơi piano rất hay."),
 fix("There is [a hour] left before the train goes.", "an hour", "hour bắt đầu bằng nguyên âm (h câm) → an.", "a → an.", "Còn một giờ nữa tàu mới chạy."),
 fix("My father has given up [smoke].", "smoking", "give up + V-ing.", "smoke → smoking.", "Bố tôi đã bỏ thuốc lá."),
 fix("He can't come because he has [many] work to do.", "a lot of|lots of|much|plenty of", "work không đếm được, không dùng many.", "many → a lot of.", "Anh ấy không đến được vì có nhiều việc phải làm."),
 fix("What [did] you doing at this time yesterday?", "were", "at this time yesterday → quá khứ tiếp diễn.", "did → were.", "Giờ này hôm qua bạn đang làm gì?"),
 """• play well. • an hour. • give up V-ing. • a lot of work. • were you doing.""")

preps = (
 pp("The dictionary is ___ the top shelf, next to the atlas.", "on", "on the shelf: trên giá.", "on + bề mặt.", "Từ điển ở giá trên cùng, cạnh tập bản đồ."),
 pp("He insisted ___ paying for the meal.", "on", "insist on + V-ing: khăng khăng.", "insisted on paying.", "Anh ấy khăng khăng trả tiền bữa ăn."),
 pp("Our plane arrived ___ Tokyo at midnight.", "in", "arrive in + thành phố, nước.", "Tokyo → in.", "Máy bay của chúng tôi đến Tokyo lúc nửa đêm."),
 pp("Take your shoes ___ before you come in.", "off", "take off: cởi.", "Vào nhà → cởi giày.", "Hãy cởi giày trước khi vào."),
 pp("The story is ___ a boy who can talk to animals.", "about", "about: về.", "The story is about.", "Truyện kể về một cậu bé nói chuyện được với động vật."),
 """• on the shelf • insist on • arrive in + thành phố • take off • about""")

cl = ("""The umbrella is much {1} than most people think. More than three thousand years ago servants in Egypt held big paper and feather umbrellas over their kings. But these were for the sun, not for the rain.

In England, for a long time, only women carried umbrellas. A man called Jonas Hanway was the first Londoner {2} use one regularly. That was in the 1750s. People laughed at him in the street, and coach drivers were angry with him. If everybody had an umbrella, they thought, nobody {3} need a coach on rainy days! Hanway took no notice of them, and thirty years later every gentleman had one.

Today over a billion umbrellas are made every year, and a great {4} of them are lost on trains and buses. In Japan the lost property offices keep hundreds of thousands. Most owners never come back, perhaps because a new umbrella costs less {5} the ticket to the office.""", [
 ("older", "much + so sánh hơn + than.", "much older than."),
 ("to", "the first + N + to V.", "the first Londoner to use one."),
 ("would", "Điều kiện loại 2: If + quá khứ đơn, would + V.", "nobody would need a coach."),
 ("many|number", "a great many/a great number of: rất nhiều.", "a great many of them."),
 ("than", "less than: ít hơn.", "costs less than the ticket."),
], """• much older than. • the first … to V. • would (loại 2). • a great many of. • less than.""",
"""Chiếc ô {1} lâu đời hơn nhiều so với mọi người nghĩ. Hơn ba nghìn năm trước, người hầu ở Ai Cập che những chiếc ô lớn bằng giấy và lông chim cho nhà vua. Nhưng chúng để che nắng, không phải che mưa.

Ở Anh, trong thời gian dài chỉ phụ nữ mang ô. Một người tên Jonas Hanway là người Luân Đôn đầu tiên {2} dùng ô thường xuyên. Đó là vào những năm 1750. Mọi người cười ông trên phố, và những người đánh xe ngựa tức giận. Họ nghĩ nếu ai cũng có ô thì chẳng ai {3} sẽ cần xe ngựa vào ngày mưa! Hanway không để ý, và ba mươi năm sau quý ông nào cũng có một chiếc.

Ngày nay mỗi năm hơn một tỉ chiếc ô được sản xuất, và rất {4} nhiều chiếc bị bỏ quên trên tàu xe. Ở Nhật, các phòng giữ đồ thất lạc giữ hàng trăm nghìn chiếc. Hầu hết chủ nhân không bao giờ quay lại, có lẽ vì mua ô mới rẻ {5} hơn tiền vé đến đó.""")

reading = ("""Everybody in Class 7B knew that Phuc could not sing. Phuc knew it, too. So when Miss Lan said that the whole class would sing at the school concert, he raised his hand and offered to move the chairs.

“Good,” said Miss Lan. “But I also need someone to turn the pages for the pianist.” Phuc agreed. It sounded easy. He sat next to Ngoc at the piano every Tuesday and Friday for six weeks. At first he watched her face and turned the page when she nodded. Later he began to follow the notes with his finger. By the fifth week he turned the pages before she nodded.

On the night of the concert the lights went out in the middle of the second song. Ngoc stopped. She could not see the music. In the dark a voice whispered, “Left hand G, right hand B and D. Then the same again.” Ngoc began to play. Line by line, Phuc told her the notes until the lights came back.

Afterwards Miss Lan asked him, “How did you remember all that?” Phuc thought about it. “I didn't try to,” he said. “I only listened.” The following Tuesday he had his first piano lesson.""", [
 ask("Why did Phuc offer to move the chairs?", "He did not want to sing.|He was the strongest boy.|Miss Lan asked him to do it.|He wanted to sit near the piano.", "Đọc đoạn 1.", "Phúc biết mình không hát được nên xin kê ghế.", ("Bài không nói vậy.", "Bạn ấy tự xin.", "Bài không nói vậy."), "Vì sao Phúc xin kê ghế? – Bạn ấy không muốn hát."),
 ask("How did Phuc change during the six weeks?", "He learnt to read the music.|He became a good singer.|He stopped looking at the notes.|He began to play for the class.", "Tìm By the fifth week.", "began to follow the notes … turned the pages before she nodded.", ("Bài không nói vậy.", "Bạn ấy dõi theo nốt nhạc.", "Ngọc mới là người đàn."), "Sáu tuần qua Phúc thay đổi thế nào? – Bạn ấy học được cách đọc nhạc."),
 ask("What was the problem at the concert?", "There was no light.|Ngoc was ill.|The piano was broken.|A page was missing.", "Tìm the lights went out.", "Đoạn 3: the lights went out in the middle of the second song.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Buổi hòa nhạc gặp vấn đề gì? – Mất điện."),
 ask("How did Phuc help Ngoc?", "He told her which notes to play.|He held a lamp for her.|He played the piano himself.|He sang the song.", "Tìm whispered ở đoạn 3.", "Phuc told her the notes until the lights came back.", ("Bài không nói vậy.", "Ngọc vẫn đàn.", "Phúc nói thầm, không hát."), "Phúc giúp Ngọc thế nào? – Đọc cho bạn các nốt nhạc."),
 ask("What does the story teach us?", "People may have a talent they do not know about.|Everybody should learn to sing.|Concerts should be held in the daytime.|It is easy to play the piano.", "Suy luận từ cả bài.", "Phúc không hát được nhưng nhớ nhạc rất giỏi.", ("Phúc không cần hát.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu chuyện dạy ta điều gì? – Ta có thể có tài năng mà chính mình không biết."),
], """Câu chuyện về Phúc và tài năng nhớ nhạc của bạn ấy.""",
"""Cả lớp 7B đều biết Phúc không hát được. Phúc cũng biết. Nên khi cô Lan nói cả lớp sẽ hát ở buổi hòa nhạc của trường, bạn ấy giơ tay xin kê ghế.

“Tốt,” cô Lan nói. “Nhưng cô cũng cần người lật trang cho bạn chơi piano.” Phúc đồng ý. Nghe có vẻ dễ. Bạn ấy ngồi cạnh Ngọc bên đàn mỗi thứ Ba và thứ Sáu trong sáu tuần. Lúc đầu bạn ấy nhìn mặt Ngọc và lật trang khi Ngọc gật đầu. Sau đó bạn ấy bắt đầu lấy ngón tay dò theo nốt nhạc. Đến tuần thứ năm, bạn ấy lật trang trước khi Ngọc gật đầu.

Đêm hòa nhạc, đèn tắt giữa bài thứ hai. Ngọc dừng lại. Bạn ấy không nhìn thấy bản nhạc. Trong bóng tối một giọng thì thầm: “Tay trái Sol, tay phải Si và Rê. Rồi lặp lại y như thế.” Ngọc bắt đầu đàn. Từng dòng một, Phúc đọc nốt cho đến khi đèn sáng lại.

Sau đó cô Lan hỏi: “Sao em nhớ được hết?” Phúc nghĩ một lúc. “Em không cố nhớ,” bạn ấy nói. “Em chỉ lắng nghe.” Thứ Ba tuần sau, Phúc học buổi piano đầu tiên.""")

rws = (
 rw("The weather was fine, so we ate outside.", "Because", "the weather was fine, we ate outside || of the fine weather, we ate outside", "so (kết quả) = because (lí do).", "→ Because the weather was fine.", "Vì trời đẹp nên chúng tôi ăn ngoài trời."),
 rw("My grandmother told me many interesting stories.", "I was", "told many interesting stories by my grandmother", "Bị động quá khứ đơn: was V3.", "told me → I was told.", "Tôi được bà kể nhiều chuyện hay."),
 rw("He is the most intelligent student I have ever taught.", "I have", "never taught {such an intelligent student|a more intelligent student|a student more intelligent than him|a more intelligent student than him} {|before}", "the most … ever = never … such a.", "→ never taught such an intelligent student.", "Tôi chưa từng dạy học sinh nào thông minh như vậy."),
 rw("Thu can sew very well.", "Thu is very", "good at sewing", "can V well = be good at V-ing.", "→ good at sewing.", "Thu may vá rất giỏi."),
 rw("“You can borrow my bicycle, Ha,” said Dat.", "Dat told Ha that", "she could borrow his bicycle || he could borrow his bicycle", "Gián tiếp: can → could; my → his.", "you → she/he.", "Đạt bảo Hà có thể mượn xe đạp của mình."),
 """• Because + mệnh đề. • I was told. • never … such an. • good at V-ing. • told Ha that … could.""")

cues = (
 cu("Turn off / the lights / save / electricity / when / you / leave / the room.", "Turn off the lights to save electricity when you leave the room || Turn the lights off to save electricity when you leave the room", "Mệnh lệnh; to V chỉ mục đích.", "to save electricity.", "Hãy tắt đèn để tiết kiệm điện khi ra khỏi phòng."),
 cu("My father / be / a farmer / but / he / want / me / be / a doctor.", "My father is a farmer but he wants me to be a doctor || My father is a farmer, but he wants me to be a doctor", "want sb to V.", "wants me to be.", "Bố tôi là nông dân nhưng muốn tôi làm bác sĩ."),
 cu("Which / be / longer, / the Red River / or / the Perfume River?", "Which is longer, the Red River or the Perfume River", "Which is + so sánh hơn, A or B?", "Which is longer.", "Sông nào dài hơn, sông Hồng hay sông Hương?"),
 cu("People / not allow / take / photos / this museum.", "People {are not|aren't} allowed to take photos in this museum", "be allowed to V (bị động).", "aren't allowed to take.", "Không được chụp ảnh trong bảo tàng này."),
 cu("Tam / fall / ill / last night / so / he / be / absent / school / today.", "Tam fell ill last night so he is absent from school today || Tam fell ill last night, so he is absent from school today", "fall ill; absent from.", "is absent from school.", "Tối qua Tâm bị ốm nên hôm nay nghỉ học."),
 """• to save. • want sb to V. • Which is longer, A or B? • be allowed to V. • absent from.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
