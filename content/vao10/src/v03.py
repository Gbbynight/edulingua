from kit10 import *

phon = ([
 p("p**i**cnic|ˈpɪknɪk|ɪ|buổi dã ngoại", "r**i**ce|raɪs|aɪ|gạo, cơm", "h**i**de|haɪd|aɪ|trốn, giấu", "pr**i**ze|praɪz|aɪ|giải thưởng"),
 p("c**a**pital|ˈkæpɪtl|æ|thủ đô", "f**a**ce|feɪs|eɪ|khuôn mặt", "l**a**te|leɪt|eɪ|muộn", "pl**a**ne|pleɪn|eɪ|máy bay"),
 p("b**e**gin|bɪˈɡɪn|ɪ|bắt đầu", "r**e**st|rest|e|nghỉ ngơi", "sp**e**nd|spend|e|tiêu, dành", "n**e**ver|ˈnevə|e|không bao giờ"),
 p("**th**irsty|ˈθɜːsti|θ|khát", "**th**ey|ðeɪ|ð|họ", "**th**eir|ðeə|ð|của họ", "**th**is|ðɪs|ð|này"),
 p("laugh**ed**|lɑːft|t|cười", "play**ed**|pleɪd|d|chơi", "call**ed**|kɔːld|d|gọi", "open**ed**|ˈəʊpənd|d|mở"),
], """• Đuôi -ed đọc /t/ sau âm vô thanh: laugh kết thúc bằng âm /f/ nên laughed đọc /lɑːft/.
• Các từ chức năng như they, their, this đọc th là /ð/; thirsty, think, thank đọc /θ/.
• Chữ e ở âm tiết đầu không nhấn thường đọc /ɪ/: begin, become.""")

mcq = ([
 mc(G, "Mr Long, ___ speaks four languages, often works with foreign tourists.", "who|which|where|whose", "who thay cho người, làm chủ ngữ của mệnh đề quan hệ.", "Mr Long là người, làm chủ ngữ của speaks → who.", ("which thay cho vật.", "where chỉ nơi chốn.", "whose phải có danh từ theo sau."), "Ông Long, người nói được bốn thứ tiếng, thường làm việc với khách du lịch nước ngoài."),
 mc(G, "Hung suggests ___ our bikes to the lake.", "riding|to ride|ride|rode", "suggest + V-ing: gợi ý cùng làm gì.", "Sau suggests là V-ing → riding.", ("suggest không đi với to V.", "Thiếu -ing.", "Không dùng quá khứ sau suggests."), "Hùng gợi ý chúng tôi đạp xe ra hồ."),
 mc(G, "I'd love to come to your party, ___ I have to look after my little sister.", "but|so|because|or", "but nối hai ý trái ngược.", "Muốn đến nhưng phải trông em → but.", ("so chỉ kết quả.", "because chỉ lí do.", "or: hoặc."), "Mình rất muốn đến dự tiệc của bạn, nhưng mình phải trông em gái."),
 mc(V, "The book is divided ___ ten short chapters.", "into|from|with|at", "divide into: chia thành.", "Cụm be divided into → into.", ("Không nói divided from ten chapters.", "Sai giới từ.", "Sai giới từ."), "Cuốn sách được chia thành mười chương ngắn.", ["divide into|dɪˈvaɪd ˈɪntuː|chia thành"]),
 mc(G, "She hasn't finished her homework yet, ___?", "has she|hasn't she|did she|does she", "Vế trước phủ định thì câu hỏi đuôi khẳng định, cùng trợ động từ.", "hasn't finished → has she.", ("Vế trước đã phủ định nên đuôi không phủ định.", "did dùng cho quá khứ đơn.", "does dùng cho hiện tại đơn."), "Bạn ấy chưa làm xong bài tập về nhà, phải không?"),
 mc(G, "This village is more ___ than the city we used to live in.", "peaceful|peace|peacefully|most peaceful", "more + tính từ dài + than; sau is cần tính từ.", "is more … than → tính từ peaceful.", ("peace là danh từ.", "peacefully là trạng từ, không đứng sau is như vậy.", "Không dùng more cùng most."), "Ngôi làng này yên bình hơn thành phố nơi chúng tôi từng sống."),
 mc(V, "My grandfather ___ up smoking five years ago.", "gave|gives|has given|will give", "give up + V-ing: từ bỏ; ago đi với quá khứ đơn.", "five years ago → gave up.", ("Hiện tại đơn không đi với ago.", "Hiện tại hoàn thành không đi với ago.", "will dùng cho tương lai."), "Ông tôi bỏ thuốc lá năm năm trước.", ["give up|ɡɪv ʌp|từ bỏ"]),
 mc(C, "Waiter: “Would you like some more tea?” – Linh: “___”", "Yes, please.|Yes, I do.|Yes, I like.|Yes, I am.", "Would you like …? là lời mời; nhận lời: Yes, please; từ chối: No, thanks.", "Nhận lời mời uống thêm trà → Yes, please.", ("Yes, I do trả lời Do you …?", "like phải có tân ngữ.", "Yes, I am trả lời Are you …?"), "Bồi bàn: “Chị dùng thêm trà nhé?” – Linh: “Vâng, cho tôi xin.”"),
 mc(G, "My father is ___ his car repaired at the garage.", "having|doing|making|letting", "have something done: nhờ hoặc thuê người khác làm việc gì.", "his car repaired → having.", ("Không có cấu trúc do sth done.", "make sth done không dùng cho dịch vụ.", "let + tân ngữ + động từ nguyên mẫu."), "Bố tôi đang đưa xe ô tô đi sửa ở ga-ra."),
 mc(V, "We usually ___ television together after dinner.", "watch|look|hear|listen", "watch television: xem ti vi.", "Kết hợp từ cố định → watch.", ("look phải có at.", "hear: nghe thấy.", "listen phải có to."), "Chúng tôi thường xem ti vi cùng nhau sau bữa tối."),
], """• who thay cho người. • suggest + V-ing. • but nối ý trái ngược. • divide into. • hasn't → has she. • more + tính từ. • give up. • Yes, please khi nhận lời mời. • have sth done. • watch television.""")

wfs = ([
 fw("Many people fought to end ___ in America. (SLAVE)", "slavery", "slave (nô lệ) → slavery (danh từ): chế độ nô lệ.", "end + danh từ chỉ sự việc → slavery.", "Nhiều người đã đấu tranh để chấm dứt chế độ nô lệ ở Mỹ.", ["slavery|ˈsleɪvəri|chế độ nô lệ"]),
 fw("There are several ___ for this strange event. (EXPLAIN)", "explanations", "explain → explanation (danh từ): lời giải thích.", "several + danh từ số nhiều → explanations.", "Có vài cách giải thích cho sự việc kì lạ này.", ["explanation|ˌekspləˈneɪʃn|lời giải thích"]),
 fw("High prices may ___ people from buying new cars. (COURAGE)", "discourage", "courage → discourage (động từ): làm nản lòng; discourage sb from V-ing.", "may + động từ nguyên mẫu; giá cao, có from → discourage.", "Giá cao có thể khiến người dân ngại mua ô tô mới.", ["discourage|dɪsˈkʌrɪdʒ|làm nản lòng, ngăn cản"]),
 fw("The second of September is Vietnam's ___ Day. (NATION)", "National", "nation (danh từ) → national (tính từ): thuộc về quốc gia.", "National Day: ngày Quốc khánh.", "Ngày mồng hai tháng Chín là ngày Quốc khánh của Việt Nam.", ["national|ˈnæʃnəl|thuộc về quốc gia"]),
 fw("Buses to the city centre run ___, about every ten minutes. (FREQUENT)", "frequently", "frequent (tính từ) → frequently (trạng từ): thường xuyên.", "Bổ nghĩa cho động từ run → trạng từ.", "Xe buýt vào trung tâm thành phố chạy thường xuyên, khoảng mười phút một chuyến.", ["frequently|ˈfriːkwəntli|thường xuyên"]),
], """• end + danh từ. • several + danh từ số nhiều. • may + động từ nguyên mẫu; tiền tố dis-. • National Day. • động từ + trạng từ.""")

cl = ("""Some people say that the bicycle is one of the most useful inventions in history. You might {1} people to choose the car or the plane, but in {2}, the bicycle has changed the lives of millions.

It {3} ordinary people to travel further than ever before without paying for a horse or a train ticket. In the villages, this {4} that farmers could take their vegetables to the market and children could get to school on time. Today, cycling is also good for our health and for the environment in {5}.""", [
 ("expect|think|say|suggest", "expect somebody to V: nghĩ rằng ai sẽ làm gì.", "Có people to choose → expect.", ("think không đi với sb to V như vậy.", "say không đi với sb to V.", "suggest không đi với sb to V.")),
 ("fact|detail|case|order", "in fact: thật ra.", "Nêu sự thật trái với điều người ta nghĩ → in fact.", ("in detail: một cách chi tiết.", "in case + mệnh đề: phòng khi.", "in order to: để.")),
 ("allowed|let|made|had", "allow somebody to V; let/make/have + sb + động từ nguyên mẫu.", "Có people to travel → allowed.", ("let + sb + V, không có to.", "make + sb + V, không có to.", "have + sb + V, không có to.")),
 ("meant|was meant|meaning|mean", "Quá khứ đơn; this means that …: điều này có nghĩa là.", "Cả đoạn kể chuyện quá khứ (could take) → meant.", ("Không dùng bị động ở đây.", "Thiếu động từ chính.", "Chủ ngữ this số ít, và đoạn dùng quá khứ.")),
 ("general|common|usual|normal", "in general: nói chung.", "Cụm cố định → in general.", ("in common: chung nhau.", "as usual: như thường lệ, không nói in usual.", "Không nói in normal.")),
], """• expect sb to V. • in fact. • allow sb to V, let / make sb V. • meant that ở quá khứ. • in general.""",
"""Một số người nói rằng xe đạp là một trong những phát minh hữu ích nhất trong lịch sử. Bạn có thể {1} nghĩ mọi người sẽ chọn ô tô hay máy bay, nhưng {2} thật ra xe đạp đã thay đổi cuộc sống của hàng triệu người.

Nó {3} cho phép người bình thường đi xa hơn bao giờ hết mà không phải trả tiền mua ngựa hay vé tàu. Ở các làng quê, điều này {4} có nghĩa là nông dân có thể mang rau ra chợ và trẻ em có thể đến trường đúng giờ. Ngày nay, đạp xe còn tốt cho sức khỏe và cho môi trường {5} nói chung.""")

reading = ("""Thu Ha is only twenty-six, but she already has her own restaurant, and many people wait for weeks to get a table. "I'm lucky," says Ha. "I do what I love every day. Many people want to become chefs, but they don't have a grandmother who teaches them to cook at the age of six!"

For most of her customers, however, Ha is more than just lucky. She started as a dishwasher in a hotel. She worked fourteen hours a day and spent her free time reading about food. Her first restaurant closed after only five months, but she did not give up. She borrowed some money, wrote a better menu and tried again.

I met Ha in her kitchen last week. She was friendly, she listened to everyone, and she laughed a lot. When I asked about the future, she did not talk about money. "I'm still learning," she said. "Next year I want to open a free cooking class for young people from poor families."

Ha's success comes from hard work and a strong will. She knew what she wanted, and she never stopped trying.""", [
 ask("What is the main purpose of the passage?", "To describe how Ha became a successful chef.|To advertise a cooking course.|To tell readers how to open a restaurant.|To complain about a restaurant.", "Hỏi mục đích: xem cả bài nói về ai, về điều gì.", "Cả bài kể con đường thành công của Hà.", ("Lớp nấu ăn chỉ là dự định ở cuối bài.", "Bài không hướng dẫn mở nhà hàng.", "Người viết khen, không phàn nàn."), "Mục đích chính của bài là gì? – Kể Hà đã trở thành đầu bếp thành công như thế nào."),
 ask("Why does Ha think she is lucky?", "Her grandmother taught her to cook.|She was born in a rich family.|She won a lot of money.|She has a big kitchen.", "Tìm từ lucky ở đoạn 1 và đọc tiếp lời của Hà.", "Hà nói người khác không có người bà dạy nấu ăn từ lúc sáu tuổi.", ("Bài không nói gia đình Hà giàu.", "Hà phải vay tiền.", "Bài không nói điều này là may mắn."), "Vì sao Hà nghĩ mình may mắn? – Bà đã dạy cô nấu ăn."),
 ask("The phrase “give up” in the second paragraph is closest in meaning to ___.", "stop trying|start again|get angry|ask for help", "give up: từ bỏ.", "Nhà hàng đầu tiên đóng cửa nhưng cô vẫn làm lại → không từ bỏ.", ("Ngược nghĩa.", "Bài không nói về sự tức giận.", "Không đúng nghĩa của cụm từ."), "Cụm “give up” ở đoạn hai gần nghĩa nhất với: thôi không cố gắng nữa."),
 ask("The writer thinks that Ha is ___.", "a pleasant person|a shy person|a person who only likes money|a person who never listens", "Tìm các tính từ tả Hà ở đoạn 3.", "Đoạn 3: She was friendly, she listened to everyone, and she laughed a lot.", ("Bài nói cô thân thiện, hay cười.", "Cô không nói về tiền.", "Bài nói cô lắng nghe mọi người."), "Người viết nghĩ Hà là một người dễ mến."),
 ask("According to the passage, Ha is successful because of ___.", "hard work and a strong will|good luck and rich friends|her job at the hotel|her free cooking class", "Tìm câu nói về success ở đoạn cuối.", "Đoạn cuối: Ha's success comes from hard work and a strong will.", ("Người viết nói cô không chỉ nhờ may mắn.", "Đó chỉ là công việc đầu tiên.", "Lớp học này chưa mở."), "Theo bài đọc, Hà thành công nhờ chăm chỉ và ý chí mạnh mẽ."),
], """Bài đọc kể về nữ đầu bếp Thu Hà (nhân vật tưởng tượng): khởi đầu, thất bại, tính cách và lí do thành công. Chú ý phân biệt lời của Hà (I'm lucky) với ý của người viết (more than just lucky).""",
"""Thu Hà mới hai mươi sáu tuổi, nhưng cô đã có nhà hàng riêng, và nhiều người phải đợi hàng tuần mới đặt được bàn. "Tôi may mắn," Hà nói. "Ngày nào tôi cũng làm điều mình yêu thích. Nhiều người muốn trở thành đầu bếp, nhưng họ không có một người bà dạy nấu ăn từ lúc sáu tuổi!"

Tuy nhiên, với hầu hết khách hàng, Hà không chỉ may mắn. Cô bắt đầu bằng việc rửa bát ở một khách sạn. Cô làm việc mười bốn tiếng mỗi ngày và dành thời gian rảnh để đọc về ẩm thực. Nhà hàng đầu tiên của cô đóng cửa chỉ sau năm tháng, nhưng cô không từ bỏ. Cô vay một ít tiền, viết một thực đơn hay hơn và thử lại.

Tuần trước tôi gặp Hà trong bếp của cô. Cô thân thiện, lắng nghe mọi người và cười rất nhiều. Khi tôi hỏi về tương lai, cô không nói về tiền. "Tôi vẫn đang học," cô nói. "Năm tới tôi muốn mở một lớp nấu ăn miễn phí cho các bạn trẻ nhà nghèo."

Thành công của Hà đến từ sự chăm chỉ và ý chí mạnh mẽ. Cô biết mình muốn gì, và cô không bao giờ ngừng cố gắng.""")

rws = ([
 rw("I am busy, so I can't go to the cinema with you.", "If I were not", "busy, I {could|would|would be able to} go to the cinema with you", "Câu điều kiện loại 2: If + quá khứ đơn (were), would/could + V; nói điều trái với hiện tại.", "am busy → were not busy; can't go → could go.", "Nếu tôi không bận, tôi đã có thể đi xem phim với bạn."),
 rw("We planned the trip carefully in our class.", "The trip", "was {planned carefully|carefully planned} {|by us }in our class || was {planned carefully|carefully planned} in our class by us", "Bị động quá khứ đơn: was/were + quá khứ phân từ.", "planned → was planned.", "Chuyến đi được lên kế hoạch cẩn thận trong lớp chúng tôi."),
 rw("“Shall I carry this box for you?” the boy said to her.", "The boy offered", "to carry {the|that|this} box for her", "offer to V: đề nghị giúp làm gì.", "Shall I …? (lời đề nghị giúp) → offered to carry.", "Cậu bé đề nghị mang giúp cô ấy chiếc hộp."),
 rw("They have invited us to dinner. We met them on holiday.", "The people whom", "we met on holiday have invited us to dinner", "whom thay cho người làm tân ngữ; bỏ them trong mệnh đề quan hệ.", "met them → whom we met.", "Những người chúng tôi gặp trong kì nghỉ đã mời chúng tôi ăn tối."),
 rw("The house is old, but it is very comfortable.", "Although", "the house is old, it is {|still }very comfortable || it is old, the house is {|still }very comfortable", "Although + mệnh đề, mệnh đề; không dùng but.", "Bỏ but, thêm Although.", "Mặc dù ngôi nhà cũ, nó rất thoải mái."),
], """• điều kiện loại 2. • bị động was + V3. • offer to V. • whom làm tân ngữ. • Although không đi với but.""")

cues = ([
 cu("Our parents / always / encourage / us / do / morning exercises.", "Our parents always {encourage|encouraged} us to do {|our }morning {exercises|exercise}", "encourage somebody to V: khuyến khích ai làm gì.", "encourage us → to do.", "Bố mẹ luôn khuyến khích chúng tôi tập thể dục buổi sáng."),
 cu("Many children / learn / play chess / the summer holiday.", "Many children {learn|learned|learnt|are learning|will learn} {|how }to play chess {in|during|over} the summer holiday", "learn (how) to V: học làm gì.", "learn → to play; in/during the summer holiday.", "Nhiều trẻ em học chơi cờ vua trong kì nghỉ hè."),
 cu("She / be / fond / read / detective stories.", "She {is|was} {|very }fond of reading detective stories", "be fond of + V-ing: thích làm gì.", "fond of → reading.", "Bạn ấy thích đọc truyện trinh thám."),
 cu("The man / you / talk / yesterday / be / good / repair / computers.", "The man {|who |whom |that }you {talked|were talking} {to|with} yesterday is {|very }good at repairing computers || The man {to|with} whom you talked yesterday is good at repairing computers", "Mệnh đề quan hệ có thể bỏ whom; talk to; be good at + V-ing.", "The man (whom) you talked to → is good at repairing.", "Người đàn ông bạn nói chuyện hôm qua giỏi sửa máy tính."),
 cu("You'd better / bring / umbrella / in case / it / rain.", "{You'd|You had} better bring {an|your|the} umbrella in case it {rains|should rain}", "had better + động từ nguyên mẫu; in case + hiện tại đơn.", "bring giữ nguyên; it rains.", "Bạn nên mang ô phòng khi trời mưa."),
], """• encourage sb to V. • learn to V. • fond of V-ing. • good at V-ing. • had better + V; in case + hiện tại đơn.""")

build(3, "năm học 2016–2017 (Lạng Sơn, đề dự bị)", phon, mcq, wfs, cl, reading, rws, cues)
