from kit10 import *

phon = ([
 p("fl**oo**d|flʌd|ʌ|lũ lụt", "f**oo**d|fuːd|uː|thức ăn", "m**oo**n|muːn|uː|mặt trăng", "sch**oo**l|skuːl|uː|trường học"),
 p("**g**iraffe|dʒəˈrɑːf|dʒ|hươu cao cổ", "**g**arden|ˈɡɑːdn|ɡ|khu vườn", "**g**ift|ɡɪft|ɡ|món quà", "to**g**ether|təˈɡeðə|ɡ|cùng nhau"),
 p("h**o**me|həʊm|əʊ|nhà", "h**o**t|hɒt|ɒ|nóng", "st**o**p|stɒp|ɒ|dừng lại", "sh**o**p|ʃɒp|ɒ|cửa hàng"),
 p("m**u**sic|ˈmjuːzɪk|juː|âm nhạc", "b**u**tter|ˈbʌtə|ʌ|bơ", "h**u**ngry|ˈhʌŋɡri|ʌ|đói", "**u**nder|ˈʌndə|ʌ|ở dưới"),
 p("visit**ed**|ˈvɪzɪtɪd|ɪd|thăm", "watch**ed**|wɒtʃt|t|xem", "ask**ed**|ɑːskt|t|hỏi", "jump**ed**|dʒʌmpt|t|nhảy"),
], """• oo thường đọc /uː/ hoặc /ʊ/; riêng blood và flood đọc /ʌ/.
• g thường đọc /ɡ/; trong giraffe, village, orange đọc /dʒ/.
• o + phụ âm + e câm thường đọc /əʊ/: home, phone.
• -ed đọc /ɪd/ sau /t, d/: visited, needed.""")

mcq = ([
 mc(G, "My family ___ in Lang Son since 2010.", "has lived|lives|lived|is living", "since + mốc thời gian → hiện tại hoàn thành.", "since 2010 → has lived.", ("Hiện tại đơn không đi với since.", "Quá khứ đơn không đi với since 2010.", "Hiện tại tiếp diễn không đi với since."), "Gia đình tôi sống ở Lạng Sơn từ năm 2010."),
 mc(G, "My father suggests ___ a small garden behind the house.", "making|to make|make|made", "suggest + V-ing: gợi ý làm gì.", "Sau suggests → making.", ("suggest không đi với to V.", "Thiếu -ing.", "Sai dạng động từ."), "Bố tôi gợi ý làm một khu vườn nhỏ sau nhà."),
 mc(G, "He is going to sell his motorbike, ___?", "isn't he|is he|doesn't he|won't he", "Vế trước có is thì câu hỏi đuôi dùng isn't.", "He is going to … → isn't he.", ("Vế trước khẳng định nên đuôi phủ định.", "doesn't dùng cho hiện tại đơn.", "won't dùng khi vế trước có will."), "Anh ấy sắp bán xe máy, phải không?"),
 mc(G, "Yesterday we visited the ___ cave in the area.", "biggest|bigger|most big|big than", "So sánh nhất với tính từ ngắn: the + tính từ-est.", "the … in the area → biggest.", ("bigger dùng khi so sánh hai vật.", "big là tính từ ngắn, không dùng most.", "Sai dạng so sánh."), "Hôm qua chúng tôi thăm hang động lớn nhất vùng."),
 mc(G, "If I ___ you, I would tell the teacher the truth.", "were|am|will be|have been", "If I were you, I would + V: khuyên ai.", "Có would tell → were.", ("am dùng cho điều có thật.", "Mệnh đề if không dùng will.", "Hiện tại hoàn thành không dùng ở đây."), "Nếu tôi là bạn, tôi sẽ nói thật với cô giáo."),
 mc(G, "People ___ live in big cities often miss the fresh air of the countryside.", "who|whom|which|whose", "who thay cho người làm chủ ngữ.", "People làm chủ ngữ của live → who.", ("whom làm tân ngữ.", "which thay cho vật.", "whose phải có danh từ theo sau."), "Người sống ở thành phố lớn thường nhớ không khí trong lành ở nông thôn."),
 mc(G, "We cancelled the match ___ the heavy rain.", "because of|because|although|so", "because of + danh từ; because + mệnh đề.", "the heavy rain là cụm danh từ, nêu lí do → because of.", ("because đi với mệnh đề.", "although đi với mệnh đề, chỉ sự trái ngược.", "so đi với mệnh đề, chỉ kết quả."), "Chúng tôi hủy trận đấu vì mưa to."),
 mc(C, "Nga: “I think we should take showers instead of baths to save water.” – Ha: “___”", "I agree with you.|No, thanks.|How much is it?|It's over there.", "Đáp lại ý kiến: I agree with you; That's a good idea.", "Nga nêu ý kiến → Hà đồng tình.", ("Từ chối lời mời.", "Hỏi giá tiền.", "Chỉ vị trí."), "Nga: “Tớ nghĩ chúng ta nên tắm vòi sen thay vì tắm bồn để tiết kiệm nước.” – Hà: “Tớ đồng ý với cậu.”"),
 mc(V, "My little sister is afraid ___ the dark.", "of|with|to|on", "afraid of: sợ.", "Cụm cố định → of.", ("Không nói afraid with.", "afraid to + động từ.", "Không nói afraid on."), "Em gái tôi sợ bóng tối.", ["afraid of|əˈfreɪd əv|sợ"]),
 mc(V, "The plane will take ___ in ten minutes, so please fasten your seat belts.", "off|after|up|over", "take off: cất cánh.", "Máy bay sắp bay → take off.", ("take after: giống (người thân).", "take up: bắt đầu một sở thích.", "take over: tiếp quản."), "Mười phút nữa máy bay cất cánh, xin quý khách thắt dây an toàn.", ["take off|teɪk ɒf|cất cánh"]),
], """• since + hiện tại hoàn thành. • suggest + V-ing. • is → isn't he. • the biggest. • If I were you. • who. • because of + danh từ. • I agree with you. • afraid of. • take off.""")

wfs = ([
 fw("Be ___ when you cross this busy road. (CARE)", "careful", "care → careful (tính từ): cẩn thận.", "Sau Be cần tính từ → careful.", "Hãy cẩn thận khi qua con đường đông xe này.", ["careful|ˈkeəfl|cẩn thận"]),
 fw("We ran to the station. ___, the last train had already left. (LUCK)", "Unluckily", "luck → lucky → luckily → unluckily (trạng từ): không may.", "Đứng đầu câu, bổ nghĩa cả câu, ý không may → Unluckily.", "Chúng tôi chạy đến nhà ga. Không may, chuyến tàu cuối đã chạy rồi.", ["unluckily|ʌnˈlʌkɪli|không may"]),
 fw("Who was the ___ of the telephone? (INVENT)", "inventor", "invent → inventor (danh từ chỉ người): nhà phát minh.", "Who hỏi về người → inventor.", "Ai là người phát minh ra điện thoại?", ["inventor|ɪnˈventə|nhà phát minh"]),
 fw("People left the village because the volcano might ___ at any time. (ERUPTION)", "erupt", "eruption (danh từ) → erupt (động từ): phun trào.", "might + động từ nguyên mẫu → erupt.", "Người dân rời làng vì núi lửa có thể phun trào bất cứ lúc nào.", ["erupt|ɪˈrʌpt|phun trào"]),
 fw("Marie Curie was a famous ___ who won two Nobel Prizes. (SCIENCE)", "scientist", "science → scientist (danh từ): nhà khoa học.", "a famous + danh từ chỉ người → scientist.", "Marie Curie là nhà khoa học nổi tiếng từng đoạt hai giải Nobel.", ["scientist|ˈsaɪəntɪst|nhà khoa học"]),
], """• Be + tính từ. • trạng từ đứng đầu câu. • hậu tố -or, -ist chỉ người. • might + V.""")

cl = ("""Tet is the most important festival of the year {1} Vietnam. Before Tet, people clean their houses and do their {2}, buying new clothes, food and flowers. In the north, families often have a peach tree {3} in pink flowers, while people in the south prefer yellow apricot flowers.

On New Year's Eve, many people stay up late to {4} the fireworks. On the first day of Tet, children put on their new clothes and visit {5} grandparents, who usually give them lucky money in small red envelopes.""", [
 ("in|on|at|from", "in + tên nước.", "Vietnam là tên nước → in.", ("on dùng cho ngày hoặc bề mặt.", "at dùng cho địa điểm nhỏ.", "from: từ, không hợp nghĩa.")),
 ("shopping|washing|cooking|gardening", "do the shopping: đi mua sắm.", "Sau đó là buying new clothes, food → shopping.", ("washing: giặt giũ.", "cooking: nấu ăn.", "gardening: làm vườn.")),
 ("covered|sealed|shared|celebrated", "covered in: phủ đầy.", "Cây đào phủ đầy hoa → covered.", ("sealed: được dán kín.", "shared: được chia sẻ.", "celebrated: được tổ chức, ăn mừng.")),
 ("watch|look|listen|see at", "watch fireworks: xem pháo hoa.", "Có tân ngữ trực tiếp the fireworks → watch.", ("look phải có at.", "listen phải có to.", "see không đi với at.")),
 ("their|its|his|her", "Tính từ sở hữu phải hợp với chủ ngữ.", "children số nhiều → their.", ("its dùng cho vật số ít.", "his dùng cho một người nam.", "her dùng cho một người nữ.")),
], """• in + tên nước. • do the shopping. • covered in. • watch fireworks. • children → their.""",
"""Tết là lễ hội quan trọng nhất trong năm {1} ở Việt Nam. Trước Tết, mọi người dọn dẹp nhà cửa và {2} đi mua sắm, mua quần áo mới, thức ăn và hoa. Ở miền Bắc, các gia đình thường có một cây đào {3} phủ đầy hoa màu hồng, còn người miền Nam thích hoa mai vàng hơn.

Đêm giao thừa, nhiều người thức khuya để {4} xem pháo hoa. Vào ngày mồng một Tết, trẻ em mặc quần áo mới và đến thăm ông bà {5} của mình, và ông bà thường mừng tuổi các em trong những phong bao đỏ nhỏ.""")

reading = ("""Last September, heavy rain fell for three days and the river near Ban Mai village rose very fast. By midnight, water was running through the streets. A small bridge fell down, and the village had no electricity or clean water. Luckily, everyone moved to the school on the hill in time.

The next morning, people began to work together. Young men used boats to bring food and medicine to old people. Teachers cooked rice for more than two hundred villagers. A group of students looked after the small children while their parents cleaned the mud out of their houses.

Help also came from outside. Doctors from the city gave free check-ups, and a team of soldiers built a new bridge in five days. Some volunteers came from Japan and Australia. They brought machines that make dirty water safe to drink.

Today, life in Ban Mai is normal again. But the villagers still remember those hard days and the people who helped them.""", [
 ask("What happened to Ban Mai village last September?", "There was a flood.|There was a fire.|There was an earthquake.|There was a snowstorm.", "Đọc đoạn 1: heavy rain, river rose, water in the streets.", "Mưa to, nước sông dâng, nước tràn vào đường → lũ lụt.", ("Bài không nhắc đến lửa.", "Bài không nhắc đến động đất.", "Bài nói mưa, không nói tuyết."), "Chuyện gì xảy ra ở làng Bản Mai tháng Chín năm ngoái? – Có lũ lụt."),
 ask("Who looked after the small children?", "A group of students.|The doctors.|The soldiers.|The teachers.", "Tìm looked after the small children ở đoạn 2.", "Đoạn 2: A group of students looked after the small children.", ("Bác sĩ khám bệnh miễn phí.", "Bộ đội xây cầu.", "Giáo viên nấu cơm."), "Ai trông các em nhỏ? – Một nhóm học sinh."),
 ask("The word “They” in the third paragraph refers to ___.", "the volunteers|the soldiers|the doctors|the villagers", "They thường thay cho danh từ số nhiều ở câu ngay trước.", "Câu trước: Some volunteers came from Japan and Australia → They = the volunteers.", ("Bộ đội được nhắc ở câu trước nữa.", "Bác sĩ được nhắc ở câu trước nữa.", "Dân làng là người được giúp."), "Từ “They” ở đoạn ba chỉ các tình nguyện viên."),
 ask("The team of soldiers ___.", "built a bridge|brought machines|cooked rice|gave check-ups", "Tìm từ soldiers ở đoạn 3.", "Đoạn 3: a team of soldiers built a new bridge in five days.", ("Tình nguyện viên mang máy đến.", "Giáo viên nấu cơm.", "Bác sĩ khám bệnh."), "Đội bộ đội đã xây một cây cầu."),
 ask("What is the best title for the passage?", "Working together after a flood|How to build a bridge|A holiday in Ban Mai|Teachers and their students", "Tiêu đề phải bao quát cả bài, không chỉ một chi tiết.", "Cả bài kể mọi người cùng nhau vượt qua lũ lụt.", ("Xây cầu chỉ là một chi tiết.", "Bài không nói về kì nghỉ.", "Giáo viên, học sinh chỉ là một phần của câu chuyện."), "Tiêu đề phù hợp nhất cho bài đọc là gì? – Cùng nhau vượt qua lũ lụt."),
], """Bài đọc kể dân làng Bản Mai (tên tưởng tượng) cùng nhau vượt qua trận lũ. Khi có nhiều nhóm người, hãy ghi nhanh ai làm việc gì để khỏi nhầm. Tiêu đề phải bao quát cả bài.""",
"""Tháng Chín năm ngoái, mưa to suốt ba ngày và con sông gần làng Bản Mai dâng lên rất nhanh. Đến nửa đêm, nước chảy tràn qua các con đường. Một cây cầu nhỏ bị sập, và cả làng không có điện và nước sạch. May mắn thay, mọi người đã kịp chuyển đến ngôi trường trên đồi.

Sáng hôm sau, mọi người bắt đầu làm việc cùng nhau. Thanh niên dùng thuyền chở thức ăn và thuốc cho người già. Các thầy cô giáo nấu cơm cho hơn hai trăm dân làng. Một nhóm học sinh trông các em nhỏ trong khi bố mẹ các em dọn bùn ra khỏi nhà.

Sự giúp đỡ cũng đến từ bên ngoài. Các bác sĩ từ thành phố khám bệnh miễn phí, và một đội bộ đội xây cây cầu mới trong năm ngày. Một số tình nguyện viên đến từ Nhật Bản và Úc. Họ mang theo những chiếc máy biến nước bẩn thành nước uống an toàn.

Ngày nay, cuộc sống ở Bản Mai đã trở lại bình thường. Nhưng dân làng vẫn nhớ những ngày khó khăn đó và những người đã giúp họ.""")

rws = ([
 rw("I last saw my aunt two years ago.", "I haven't", "{seen|met} my aunt {for|in} {two|2} years", "S + last + V quá khứ + … ago = S + have/has not + V3 + for + khoảng thời gian.", "last saw … two years ago → haven't seen … for two years.", "Đã hai năm rồi tôi chưa gặp cô."),
 rw("The students must finish the project this week.", "The project", "must be finished {|by the students }this week || must be finished this week by the students", "Bị động với động từ khuyết thiếu: must be + quá khứ phân từ.", "must finish → must be finished.", "Dự án phải được học sinh hoàn thành trong tuần này."),
 rw("Nam is too short to reach the top shelf.", "Nam is not", "tall enough to reach the top shelf", "too + tính từ + to V = not + tính từ trái nghĩa + enough to V.", "too short → not tall enough.", "Nam không đủ cao để với tới giá trên cùng."),
 rw("It took my father two days to paint the house.", "My father spent", "{two|2} days painting the house", "It takes sb + thời gian + to V = S + spend + thời gian + V-ing.", "took … to paint → spent … painting.", "Bố tôi mất hai ngày để sơn nhà."),
 rw("“I'm sorry I broke your cup,” Lan said to her sister.", "Lan apologised", "to her sister for {breaking|having broken} {her|the} cup || for {breaking|having broken} her sister's cup", "apologise to somebody for V-ing: xin lỗi ai vì đã làm gì.", "I'm sorry I broke → apologised … for breaking.", "Lan xin lỗi chị vì đã làm vỡ cốc của chị."),
], """• haven't + V3 + for. • must be + V3. • too short = not tall enough. • spend + thời gian + V-ing. • apologise to sb for V-ing.""")

cues = ([
 cu("It / be / such / interesting book / I / read / it / twice.", "It {was|is} such an interesting book {that |}I {read|have read} it twice || {It's|It was|It is} such an interesting book {that |}{I've|I have} read it twice", "such + a/an + tính từ + danh từ + that + mệnh đề.", "such an interesting book that …", "Cuốn sách hay đến nỗi tôi đã đọc hai lần."),
 cu("A new supermarket / build / our town / next year.", "A new supermarket {will be|is going to be|is being} built in our town next year", "Bị động tương lai: will be + quá khứ phân từ.", "Siêu thị được xây, next year → will be built.", "Năm sau một siêu thị mới sẽ được xây ở thị trấn chúng tôi."),
 cu("I / suggest / visit / the museum / this weekend.", "I suggest visiting the museum this weekend || I suggest {that |}{we|you} {should |}visit the museum this weekend", "suggest + V-ing hoặc suggest (that) sb (should) V.", "visit → visiting.", "Tôi gợi ý đi thăm bảo tàng cuối tuần này."),
 cu("She / begin / play / the piano / 2019.", "She began {to play|playing} the piano in 2019", "in 2019 → quá khứ đơn; begin to V hoặc V-ing.", "begin → began; in 2019.", "Cô ấy bắt đầu chơi đàn piano năm 2019."),
 cu("The songs / write / Trinh Cong Son / be / popular / many people.", "The songs {|which were |that were |which are |that are }written by Trinh Cong Son {are|were} {|very }popular {with|among} many people || The songs {which|that|} Trinh Cong Son wrote {are|were} {|very }popular {with|among} many people", "Quá khứ phân từ (written by) rút gọn mệnh đề quan hệ bị động; popular with.", "write → written by; songs số nhiều → are.", "Các bài hát do Trịnh Công Sơn viết được nhiều người yêu thích."),
], """• such an … that. • will be + V3. • suggest V-ing. • began in 2019. • written by; popular with.""")

build(6, "năm học 2018–2019 (Lạng Sơn)", phon, mcq, wfs, cl, reading, rws, cues)
