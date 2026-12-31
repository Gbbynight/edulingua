from kit8 import *

mcq = (
 mc(G, "Do you know ___ the sandwich?", "who invented|who did invent|who was invented|whom invented", "who làm chủ ngữ + V; không cần trợ động từ.", "who invented.", ("Thừa did.", "Bị động, sai nghĩa.", "whom làm tân ngữ."), "Bạn có biết ai phát minh ra bánh mì kẹp không?"),
 mc(G, "Lan told me that she ___ that film already.", "had seen|has seen|sees|saw yet", "Câu gián tiếp: hiện tại hoàn thành → quá khứ hoàn thành.", "told … had seen.", ("Chưa lùi thì.", "Chưa lùi thì.", "yet không dùng ở câu khẳng định."), "Lan nói với tôi bạn ấy đã xem phim đó rồi."),
 mc(G, "Does he speak Korean ___ to get the job?", "well enough|enough well|good enough|enough good", "speak + trạng từ + enough.", "speak well enough.", ("enough đứng sau trạng từ.", "good là tính từ.", "enough đứng sau."), "Anh ấy nói tiếng Hàn có đủ giỏi để được nhận không?"),
 mc(G, "Our baby is ten months old, but she ___ to walk yet.", "hasn't started|not started|doesn't start|hadn't started", "yet → hiện tại hoàn thành phủ định.", "yet → hasn't started.", ("Thiếu trợ động từ.", "yet cần hiện tại hoàn thành.", "Không có mốc quá khứ."), "Em bé nhà tôi mười tháng rồi mà chưa biết đi."),
 mc(V, "We stayed in the ___, 1,500 metres above the sea, so the nights were cool even in July.", "highlands|lowlands|harbour|bay", "highlands: vùng cao nguyên.", "mát cả tháng Bảy → vùng cao.", ("lowlands: vùng đất thấp.", "harbour: bến cảng.", "bay: vịnh."), "Chúng tôi ở vùng cao nguyên, cao hơn mặt biển 1.500 mét, nên đêm mát cả trong tháng Bảy."),
 mc(G, "My grandma ___ my sister and me while my parents are at work.", "looks after|looks for|looks up|looks into", "look after: chăm sóc.", "Bố mẹ đi làm → bà trông.", ("look for: tìm kiếm.", "look up: tra cứu.", "look into: điều tra."), "Bà trông hai chị em tôi khi bố mẹ đi làm."),
 mc(V, "Glass bottles can be washed and ___.", "reused|broken|refused|removed", "reuse: dùng lại.", "washed and reused.", ("broken: vỡ.", "refuse: từ chối.", "remove: loại bỏ."), "Chai thủy tinh có thể rửa sạch và dùng lại."),
 mc(C, "“Would you mind if I opened the window?” – “___”", "No, of course not.|Yes, of course.|No, I can't.|Yes, I'd like to.", "Đồng ý: No, of course not (không phiền).", "Cho phép mở cửa sổ.", ("Nghĩa là có phiền.", "Không hợp câu hỏi.", "Không hợp câu hỏi."), "“Mình mở cửa sổ có phiền không?” – “Không phiền gì đâu.”"),
 mc(G, "Which ___ do I press to turn on the radio?", "button|roll|plug|wire", "press a button: bấm nút.", "press → button.", ("roll: cuộn.", "plug: phích cắm.", "wire: dây điện."), "Mình bấm nút nào để bật đài?"),
 mc(G, "They are ___ getting into trouble at school!", "always|ever|yet|still not", "be always V-ing: phàn nàn.", "are always getting.", ("ever: từng.", "yet không dùng ở câu khẳng định.", "Sai nghĩa."), "Chúng nó lúc nào cũng gây rắc rối ở trường!"),
 """• who + V. • told … had V3. • well enough. • hasn't V3 yet. • look after. • reuse. • No, of course not. • be always V-ing.""")

verbs = (
 vb("Both English and French ___ (speak) in Canada.", "are spoken", "Both A and B + are + V3.", "are spoken.", "Ở Canada người ta nói cả tiếng Anh và tiếng Pháp."),
 vb("I'd rather Hoa ___ (work) harder at maths.", "worked", "would rather + S + quá khứ đơn.", "Hoa → worked.", "Tôi mong Hoa học toán chăm hơn."),
 vb("At this time yesterday we ___ (lie) on the beach.", "were lying", "At this time yesterday → quá khứ tiếp diễn; lie → lying.", "were lying.", "Giờ này hôm qua chúng tôi đang nằm trên bãi biển."),
 vb("She decided ___ (help) him with his maths.", "to help", "decide + to V.", "decided to help.", "Cô ấy quyết định giúp cậu ấy học toán."),
 vb("I haven't eaten seafood since I ___ (be) ill last summer.", "was", "since + quá khứ đơn.", "last summer → was.", "Tôi chưa ăn hải sản từ khi bị ốm hè năm ngoái."),
 """• are spoken. • would rather S + quá khứ. • At this time yesterday. • decide to V. • since + quá khứ đơn.""")

wfs = (
 fw("___ has brought many changes to our province. (INDUSTRY)", "Industrialization|Industrialisation", "industry → industrialization: công nghiệp hóa.", "Danh từ làm chủ ngữ.", "Công nghiệp hóa mang lại nhiều thay đổi cho tỉnh ta.", ["industrialization|ɪnˌdʌstriəlaɪˈzeɪʃn|công nghiệp hóa"]),
 fw("The hotel is old, but its ___ are beautiful. (SURROUND)", "surroundings", "surround → surroundings: khung cảnh xung quanh.", "its + danh từ số nhiều.", "Khách sạn cũ nhưng cảnh xung quanh rất đẹp.", ["surroundings|səˈraʊndɪŋz|môi trường xung quanh"]),
 fw("___, it started to rain just as we sat down for our picnic. (FORTUNE)", "Unfortunately", "fortune → unfortunately: không may.", "Trạng từ đầu câu, nghĩa xấu.", "Không may, trời mưa ngay khi chúng tôi ngồi xuống dã ngoại.", ["unfortunately|ʌnˈfɔːtʃənətli|không may"]),
 fw("Many people are worried about ___ problems. (ENVIRONMENT)", "environmental", "environment → environmental: thuộc môi trường.", "Tính từ trước problems.", "Nhiều người lo lắng về các vấn đề môi trường.", ["environmental|ɪnˌvaɪrənˈmentl|thuộc môi trường"]),
 fw("She works for a large ___ in Hai Phong. (ORGANIZE)", "organization|organisation", "organize → organization: tổ chức.", "a large + danh từ.", "Cô ấy làm việc cho một tổ chức lớn ở Hải Phòng.", ["organization|ˌɔːɡənaɪˈzeɪʃn|tổ chức"]),
 """• industrialization. • surroundings. • unfortunately. • environmental. • organization.""")

errors = (
 fix("My sister is studying hard in order [get] a scholarship.", "to get", "in order to V.", "get → to get.", "Chị tôi học chăm để giành học bổng."),
 fix("I come from a city [locating] in the south of the country.", "located|which is located|that is located", "located in: nằm ở (V3).", "locating → located.", "Tôi quê ở một thành phố nằm ở miền nam."),
 fix("If someone gets an electric shock, don't give them [many] water to drink.", "much|any", "much + danh từ không đếm được.", "many → much.", "Nếu ai bị điện giật, đừng cho họ uống nhiều nước."),
 fix("Did you ever [learnt] to play an instrument as a child?", "learn", "Did + S + V nguyên mẫu.", "learnt → learn.", "Hồi nhỏ bạn có từng học chơi nhạc cụ không?"),
 fix("Today seems as [hotter] as yesterday.", "hot", "as + tính từ nguyên + as.", "hotter → hot.", "Hôm nay có vẻ nóng như hôm qua."),
 """• in order to V. • located in. • much water. • Did … V. • as hot as.""")

preps = (
 pp("Dad promised to pick us ___ at the station at nine.", "up", "pick sb up: đón.", "pick us up.", "Bố hứa đón chúng tôi ở ga lúc chín giờ."),
 pp("My backpack is different ___ yours. Mine has a red zip.", "from|to|than", "different from.", "different + from.", "Ba lô của mình khác của bạn. Của mình có khóa đỏ."),
 pp("They live less than a hundred metres ___ the beach.", "from", "khoảng cách + from.", "a hundred metres from.", "Họ sống cách biển chưa đến trăm mét."),
 pp("Cover the wound ___ a clean towel and press on it.", "with", "cover sth with.", "cover … with.", "Phủ khăn sạch lên vết thương và ấn chặt."),
 pp("Mother's Day in Viet Nam is ___ the second Sunday in May.", "on", "on + ngày.", "on the second Sunday.", "Ngày của Mẹ ở Việt Nam là Chủ nhật thứ hai của tháng Năm."),
 """• pick up. • different from. • metres from. • cover with. • on + ngày.""")

cl = ("""In 1908 an American woman called Anna Jarvis gave out five hundred white flowers at a church. She wanted to remember her mother, {1} had died three years before, and to thank all the mothers in the town.

The idea was so popular that in 1914 the president made Mother's Day a national holiday. It should have been the happiest day of Anna's life. But soon the shops were full of expensive cards and boxes of chocolates, and she was {2}. “A printed card means that you are too {3} to write to the woman who has done more for you than anyone else in the world,” she said.

She spent the rest of her life, and all her money, fighting {4} the holiday that she had started. She was even arrested once for shouting at people who were selling flowers.

What did she really want? A visit, or a long letter written by hand. So next May, before you go to the flower shop, take out a pen and a {5} of paper.""", [
 ("who|that|whom|she", "who sau dấu phẩy, chỉ người, làm chủ ngữ.", "her mother, who had died.", ("Không dùng sau dấu phẩy.", "whom làm tân ngữ.", "Thiếu từ nối.")),
 ("angry|proud|hungry|pleased", "Bà phản đối thiệp in sẵn → angry.", "But soon … → cảm xúc xấu.", ("proud: tự hào.", "hungry: đói.", "pleased: hài lòng.")),
 ("lazy|careful|kind|early", "too lazy to V: lười đến mức không.", "too lazy to write.", ("careful: cẩn thận.", "kind: tốt bụng.", "early: sớm.")),
 ("against|for|with|from", "fight against: đấu tranh chống lại.", "fighting against the holiday.", ("fight for: đấu tranh cho.", "Sai nghĩa trong ngữ cảnh.", "Sai giới từ.")),
 ("piece|bar|slice|loaf", "a piece of paper: một tờ giấy.", "piece of paper.", ("a bar of soap/chocolate.", "a slice of bread.", "a loaf of bread.")),
], """• who. • angry. • too lazy to. • fight against. • a piece of paper.""",
"""Năm 1908 một phụ nữ Mỹ tên Anna Jarvis phát năm trăm bông hoa trắng ở nhà thờ. Bà muốn tưởng nhớ mẹ mình, {1} người đã mất ba năm trước, và cảm ơn tất cả các bà mẹ trong thị trấn.

Ý tưởng được yêu thích đến mức năm 1914 tổng thống biến Ngày của Mẹ thành ngày lễ quốc gia. Đáng lẽ đó phải là ngày hạnh phúc nhất đời Anna. Nhưng chẳng bao lâu các cửa hàng đầy thiệp đắt tiền và hộp sô-cô-la, và bà {2} tức giận. “Tấm thiệp in sẵn nghĩa là bạn quá {3} lười để viết cho người phụ nữ đã làm cho bạn nhiều hơn bất cứ ai trên đời,” bà nói.

Bà dành cả phần đời còn lại và toàn bộ tiền bạc đấu tranh {4} chống lại ngày lễ do chính mình khởi xướng. Bà thậm chí từng bị bắt một lần vì quát những người bán hoa.

Bà thật sự muốn gì? Một chuyến thăm, hay một lá thư dài viết tay. Vì vậy tháng Năm tới, trước khi ra tiệm hoa, hãy lấy một cây bút và một {5} tờ giấy.""")

reading = ("""John Logie Baird was a clever boy with bad health and wild ideas. At twelve he built a telephone line between his bedroom and his friends' houses. One stormy night the wire pulled a driver off his seat, and that was the end of the telephone company.

As a young man he sold socks that kept feet dry, and then jam. Neither business lasted long. But he could not stop thinking about sending pictures through the air. In 1923 he rented a small room and began to build a machine from things that he found: a tea box, a hat box, some bicycle lights, needles and a lot of glue.

In October 1925 it worked at last. Baird could see the face of a wooden doll on a screen in the next room. He was so excited that he ran downstairs and pulled a twenty-year-old office worker, William Taynton, in front of the camera. The lights were terribly hot, and William ran away. Baird gave him some money to come back. So the first person who ever appeared on television was paid to do it!

Baird's system was used for only a few years, because another company developed a better one. Still, when we sit down in front of a screen tonight, we should say thank you to a man with a tea box.""", [
 ask("Why did Baird's telephone company stop?", "It caused an accident.|It cost too much.|His friends moved away.|His mother was angry.", "Đọc đoạn 1.", "the wire pulled a driver off his seat.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao “công ty điện thoại” của Baird chấm dứt? – Vì gây tai nạn."),
 ask("What does “Neither business lasted long” mean?", "Both the sock and the jam businesses ended soon.|He sold only one thing.|He became rich quickly.|He worked for a long time in Scotland.", "neither: cả hai đều không.", "Bán tất và bán mứt đều không lâu.", ("Ông bán hai thứ.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu đó nghĩa là gì? – Cả hai việc kinh doanh đều sớm chấm dứt."),
 ask("What was the first machine made from?", "Everyday objects|Gold and glass|Parts of a telephone|New materials from a shop", "Đọc đoạn 2.", "a tea box, a hat box, some bicycle lights.", ("Bài không nói vậy.", "Bài không nói vậy.", "things that he found."), "Chiếc máy đầu tiên làm từ gì? – Đồ vật thường ngày."),
 ask("What did Baird see on the screen first?", "A doll|A young man|His own face|A bicycle", "Đọc đoạn 3.", "Baird could see the face of a wooden doll.", ("William xuất hiện sau.", "Bài không nói vậy.", "Đèn xe đạp là bộ phận máy."), "Baird thấy gì đầu tiên trên màn hình? – Con búp bê."),
 ask("Why did William run away?", "He was too hot.|He was too excited.|He wanted more money.|He was afraid of the doll.", "Đọc đoạn 3.", "The lights were terribly hot, and William ran away.", ("Baird là người phấn khích.", "Baird đưa tiền để cậu quay lại.", "Bài không nói vậy."), "Vì sao William bỏ chạy? – Vì quá nóng."),
], """Người phát minh ti vi: trình tự sự kiện và chi tiết hài hước.""",
"""John Logie Baird là cậu bé thông minh, sức khỏe kém và đầy ý tưởng táo bạo. Mười hai tuổi, cậu dựng đường dây điện thoại từ phòng ngủ sang nhà bạn. Một đêm giông bão, sợi dây kéo một người đánh xe văng khỏi ghế, và công ty điện thoại kết thúc từ đó.

Khi còn trẻ, ông bán loại tất giữ khô chân, rồi bán mứt. Cả hai đều chẳng được lâu. Nhưng ông không thôi nghĩ về việc truyền hình ảnh qua không trung. Năm 1923 ông thuê một phòng nhỏ và bắt đầu làm chiếc máy từ những thứ nhặt được: hộp trà, hộp đựng mũ, vài cái đèn xe đạp, kim khâu và rất nhiều keo.

Tháng 10 năm 1925 cuối cùng máy chạy. Baird thấy được mặt con búp bê gỗ trên màn hình ở phòng bên. Ông phấn khích đến mức chạy xuống lầu kéo một nhân viên văn phòng hai mươi tuổi, William Taynton, đến trước máy quay. Đèn nóng khủng khiếp và William bỏ chạy. Baird đưa cậu ít tiền để quay lại. Vậy là người đầu tiên xuất hiện trên truyền hình được trả tiền để làm việc đó!

Hệ thống của Baird chỉ được dùng vài năm, vì công ty khác phát triển hệ thống tốt hơn. Dù vậy, tối nay khi ngồi trước màn hình, ta nên cảm ơn người đàn ông có chiếc hộp trà.""")

rws = (
 rw("I haven't ridden a horse for three years.", "The last time", "I rode a horse was three years ago || that I rode a horse was three years ago", "The last time + quá khứ đơn + was … ago.", "haven't ridden for → last rode … ago.", "Lần cuối tôi cưỡi ngựa là ba năm trước."),
 rw("“We are decorating the classroom,” Hoa said.", "Hoa said that", "they were decorating the classroom", "Lùi thì: are → were; we → they.", "are decorating → were decorating.", "Hoa nói họ đang trang trí lớp học."),
 rw("Vinh got up at four because he wanted to see the sunrise.", "Vinh got up at four so", "as to see the sunrise || that he could see the sunrise", "so as to V.", "because he wanted to → so as to.", "Vinh dậy lúc bốn giờ để ngắm mặt trời mọc."),
 rw("No other bridge in our province is longer than this one.", "This is", "the longest bridge in our province || the longest bridge of our province", "So sánh nhất.", "No other … longer → the longest.", "Đây là cây cầu dài nhất tỉnh tôi."),
 rw("She will be pleased to see her grandparents soon.", "She is looking", "forward to seeing her grandparents {soon|}", "look forward to V-ing.", "pleased to see soon → looking forward to seeing.", "Cô ấy mong sớm gặp ông bà."),
 """• The last time … was. • said … were V-ing. • so as to. • the longest. • look forward to V-ing.""")

cues = (
 cu("Dave / and / I / have / the best holiday / our lives / at the moment.", "Dave and I are having the best holiday of our lives at the moment", "Hiện tại tiếp diễn; of our lives.", "are having the best holiday of.", "Dave và mình đang có kì nghỉ tuyệt nhất đời."),
 cu("Although / the island / be / small, / there / be / a lot / things / do.", "Although the island is small, there are a lot of things to do || Although the island was small, there were a lot of things to do", "Although; things to do.", "is small, there are … to do.", "Dù đảo nhỏ, có rất nhiều thứ để làm."),
 cu("The hotel / be / comfortable / than / any other hotel / the island.", "The hotel is more comfortable than any other hotel on the island || The hotel was more comfortable than any other hotel on the island", "more … than any other + N; on the island.", "more comfortable than any other.", "Khách sạn thoải mái hơn mọi khách sạn khác trên đảo."),
 cu("We / spend / a lot / time / swim / the sea.", "We {spend|spent|are spending|have spent} a lot of time swimming in the sea", "spend time V-ing.", "spend … swimming.", "Chúng tôi dành nhiều thời gian bơi ở biển."),
 cu("I / wish / you / be / here / us / now.", "I wish you were here with us now", "wish + quá khứ đơn (were).", "wish you were here.", "Ước gì giờ này bạn ở đây với chúng mình."),
 """• are having. • Although. • more … than any other. • spend time V-ing. • wish … were.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
