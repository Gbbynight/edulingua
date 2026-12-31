from kit10 import *
seed(17)

phon = ([
 p("knock**ed**|nɒkt|t|đã gõ", "liv**ed**|lɪvd|d|đã sống", "chang**ed**|tʃeɪndʒd|d|đã thay đổi", "show**ed**|ʃəʊd|d|đã cho xem"),
 p("br**ea**d|bred|e|bánh mì", "s**ea**son|ˈsiːzn|iː|mùa", "p**ea**k|piːk|iː|đỉnh núi", "r**ea**son|ˈriːzn|iː|lí do"),
 p("**ch**orus|ˈkɔːrəs|k|dàn hợp xướng", "**ch**eck|tʃek|tʃ|kiểm tra", "mar**ch**|mɑːtʃ|tʃ|diễu hành", "lun**ch**|lʌntʃ|tʃ|bữa trưa"),
 p("r**e**turn|rɪˈtɜːn|ɪ|trở về", "y**e**llow|ˈjeləʊ|e|màu vàng", "g**e**neral|ˈdʒenrəl|e|chung", "ch**e**ss|tʃes|e|cờ vua"),
 p("clo**th**es|kləʊðz|ð|quần áo", "**th**under|ˈθʌndə|θ|sấm", "mon**th**|mʌnθ|θ|tháng", "me**th**od|ˈmeθəd|θ|phương pháp"),
], """• -ed đọc /t/ sau /k/; đọc /d/ sau âm hữu thanh và nguyên âm. • ea trong bread, head đọc /e/; trong season, reason đọc /iː/.
• ch trong chorus, chemistry đọc /k/. • e ở âm tiết không trọng âm của return đọc /ɪ/. • th trong clothes đọc /ð/; trong thunder, month đọc /θ/.""")

mcq = ([
 mc(G, "My mother ___ English at this school since 2012.", "has taught|taught|is teaching|teaches", "since + mốc thời gian → hiện tại hoàn thành.", "since 2012 → has taught.", ("Quá khứ đơn không đi với since như vậy.", "Hiện tại tiếp diễn không đi với since.", "Hiện tại đơn không đi với since."), "Mẹ tôi dạy tiếng Anh ở trường này từ năm 2012."),
 mc(G, "Would you mind ___ your bag off the chair?", "taking|to take|take|took", "Would you mind + V-ing?", "Sau mind → taking.", ("mind không đi với to V.", "Thiếu -ing.", "Sai dạng động từ."), "Bạn có thể bỏ túi ra khỏi ghế được không?"),
 mc(G, "They have never eaten durian, ___?", "have they|haven't they|do they|did they", "never mang nghĩa phủ định → đuôi khẳng định.", "have never eaten → have they.", ("Vế trước có never nên đuôi phải khẳng định.", "Vế trước dùng have, không dùng do.", "Sai thì."), "Họ chưa bao giờ ăn sầu riêng, đúng không?"),
 mc(G, "Ta Xua, ___ is a mountain in the north-west, is famous for its sea of clouds.", "which|that|who|whose", "which thay cho vật, sau dấu phẩy.", "Ta Xua là ngọn núi → which.", ("that không dùng sau dấu phẩy.", "who thay cho người.", "whose cần danh từ theo sau."), "Tà Xùa, ngọn núi ở vùng Tây Bắc, nổi tiếng với biển mây."),
 mc(G, "If I had a bigger garden, I ___ more fruit trees.", "could grow|can grow|grew|must grow", "Câu điều kiện loại 2: would/could + V.", "had → could grow.", ("can dùng trong câu loại 1.", "Mệnh đề chính cần would/could.", "must không dùng trong câu loại 2."), "Nếu có khu vườn rộng hơn, tôi có thể trồng nhiều cây ăn quả hơn."),
 mc(V, "I've lost my keys. Can you help me ___ them?", "look for|look up|look after|look like", "look for: tìm kiếm.", "Mất chìa khóa → tìm: look for.", ("look up: tra cứu.", "look after: chăm sóc.", "look like: trông giống."), "Mình mất chìa khóa rồi. Bạn tìm giúp mình nhé?", ["look for|lʊk fɔː|tìm kiếm"]),
 mc(G, "The boys kept playing football ___ it was getting dark.", "though|because|so|despite", "though + mệnh đề: mặc dù.", "Trời tối nhưng vẫn chơi → though.", ("because nêu lí do.", "so nêu kết quả.", "despite + danh từ/V-ing."), "Các cậu bé vẫn chơi bóng mặc dù trời đang tối dần."),
 mc(C, "Linh: “Shall we make a card for Grandma?” – Minh: “___”", "That's a great idea.|That's a great card.|Never mind.|It's my pleasure.", "Đồng ý với lời gợi ý: That's a great idea.", "Linh gợi ý làm thiệp → Minh đồng ý.", ("Khen tấm thiệp, nhưng thiệp chưa làm.", "Đáp lại lời xin lỗi.", "Đáp lại lời cảm ơn."), "Linh: “Mình làm thiệp tặng bà nhé?” – Minh: “Ý hay đấy.”"),
 mc(V, "My sister is fond ___ taking photos of birds.", "of|in|on|about", "be fond of: thích.", "Cụm cố định fond of.", ("interested in, không phải fond in.", "keen on, không phải fond on.", "excited about, không phải fond about."), "Chị tôi thích chụp ảnh các loài chim."),
 mc(V, "Tourism ___ for more than half of the island's income.", "accounts|applies|looks|asks", "account for: chiếm (tỉ lệ).", "accounts for more than half → chiếm hơn một nửa.", ("apply for: nộp đơn xin.", "look for: tìm kiếm.", "ask for: xin, yêu cầu."), "Du lịch chiếm hơn một nửa thu nhập của hòn đảo.", ["account for|əˈkaʊnt fɔː|chiếm"]),
], """• since → hiện tại hoàn thành. • mind + V-ing. • never → đuôi khẳng định. • which sau dấu phẩy. • điều kiện loại 2. • look for. • though. • fond of. • account for.""")

wfs = ([
 fw("The wheel is one of the oldest and most useful ___. (INVENT)", "inventions", "invent → invention (danh từ): phát minh.", "one of the + danh từ số nhiều → inventions.", "Bánh xe là một trong những phát minh lâu đời và hữu ích nhất.", ["invention|ɪnˈvenʃn|phát minh"]),
 fw("The hotel owner plans to ___ all the rooms this winter. (MODERN)", "modernise|modernize", "modern → modernise (động từ): hiện đại hóa.", "plans to + động từ nguyên mẫu → modernise.", "Chủ khách sạn định hiện đại hóa toàn bộ phòng trong mùa đông này.", ["modernise|ˈmɒdənaɪz|hiện đại hóa"]),
 fw("If you water the plants ___, they will grow well. (REGULAR)", "regularly", "regular → regularly (trạng từ): đều đặn.", "Bổ nghĩa cho động từ water → trạng từ.", "Nếu bạn tưới cây đều đặn, chúng sẽ lớn tốt.", ["regularly|ˈreɡjələli|đều đặn"]),
 fw("Hai Phong is an important ___ city in the north. (INDUSTRY)", "industrial", "industry → industrial (tính từ): thuộc công nghiệp.", "Đứng trước danh từ city → tính từ.", "Hải Phòng là thành phố công nghiệp quan trọng ở miền Bắc.", ["industrial|ɪnˈdʌstriəl|thuộc công nghiệp"]),
 fw("Our ___ to Phu Quoc was two hours late because of the storm. (FLY)", "flight", "fly → flight (danh từ): chuyến bay.", "Our + danh từ → flight.", "Chuyến bay của chúng tôi đến Phú Quốc bị trễ hai tiếng vì bão.", ["flight|flaɪt|chuyến bay"]),
], """• one of the + danh từ số nhiều. • to + động từ. • động từ + trạng từ. • tính từ + danh từ. • fly → flight.""")

cl = ("""Hi! I'm Ellie, and I live in a small town by the sea in the west of Ireland. There are only two thousand people here, so everybody knows everybody. After school, my friends and I often {1} swimming, or we walk along the beach with our dogs. At the weekend, we sometimes {2} volunteer work at the animal centre.

Life in a small town is not perfect. There {3} only one bus a day to the nearest city, and there is no cinema. In winter, the evenings are long, and there is not much {4} young people to do.

Still, the air is clean and the streets are safe. My older brother has moved to Dublin, and he says that his neighbours there never say hello. I may study in a big city one day, but I will always come back to the {5}, because I would miss the sound of the waves.""", [
 ("go|do|play|make", "go + V-ing: đi (bơi, câu cá, mua sắm…).", "go swimming.", ("Không nói do swimming với nghĩa đi bơi.", "play + tên môn bóng.", "Không nói make swimming.")),
 ("do|make|play|go", "do volunteer work: làm việc tình nguyện.", "Kết hợp từ do work.", ("Không nói make work với nghĩa này.", "Không nói play work.", "Không nói go volunteer work.")),
 ("is|are|be|am", "There is + danh từ số ít.", "only one bus → is.", ("are đi với danh từ số nhiều.", "Động từ chưa chia.", "am chỉ đi với I.")),
 ("for|of|at|with", "for somebody to do: để ai làm.", "not much for young people to do.", ("Không nói much of people to do.", "at không hợp cấu trúc.", "with không hợp cấu trúc.")),
 ("coast|desert|university|factory", "coast: vùng bờ biển.", "Nhớ tiếng sóng → trở lại vùng biển.", ("desert: sa mạc, không có sóng.", "university: trường đại học.", "factory: nhà máy.")),
], """• go swimming. • do volunteer work. • There is + số ít. • for sb to V. • coast: vùng bờ biển.""",
"""Chào các bạn! Mình là Ellie, sống ở một thị trấn nhỏ ven biển phía tây Ireland. Ở đây chỉ có hai nghìn người nên ai cũng biết nhau. Sau giờ học, mình và các bạn thường {1} đi bơi, hoặc dắt chó dạo dọc bãi biển. Cuối tuần, thỉnh thoảng bọn mình {2} làm tình nguyện ở trung tâm động vật.

Cuộc sống ở thị trấn nhỏ không hoàn hảo. Mỗi ngày chỉ {3} có một chuyến xe buýt đến thành phố gần nhất, và không có rạp chiếu phim. Mùa đông, buổi tối rất dài, và không có nhiều việc {4} cho người trẻ làm.

Dù vậy, không khí trong lành và đường phố an toàn. Anh trai mình đã chuyển đến Dublin, và anh nói hàng xóm ở đó chẳng bao giờ chào nhau. Có thể một ngày nào đó mình sẽ học ở thành phố lớn, nhưng mình sẽ luôn trở về {5} vùng biển này, vì mình sẽ nhớ tiếng sóng.""")

reading = ("""I grew up on a small island where there were no shops, only a boat that came twice a week. If the boat was late, we ate what we had. So my grandmother planned everything by the moon and the tides, and I learned to do the same.

In spring, we collected seaweed from the rocks and dried it on the roof. In summer, my uncles caught so many fish that we had to salt them in big jars. Autumn was my favourite season because the sweet potatoes were ready, and we baked them in the sand under a fire. In winter, the sea was rough, so we stayed inside, repaired the nets and listened to my grandmother's stories.

Now I live in a tall building in the city. There is a supermarket downstairs, and I can buy fish at midnight if I want to. My children think that my childhood was hard. Perhaps it was. But when I taste a sweet potato from the supermarket, I know that something is missing. We did not have much, but we always knew where our food came from.""", [
 ask("How did food from outside get to the island?", "By boat.|By plane.|By bus.|By train.", "Đọc câu đầu đoạn 1.", "Đoạn 1: only a boat that came twice a week.", ("Bài không nhắc máy bay.", "Đảo không có xe buýt.", "Đảo không có tàu hỏa."), "Thức ăn từ bên ngoài đến đảo bằng cách nào? – Bằng thuyền."),
 ask("Which season did the writer like best?", "Autumn.|Spring.|Summer.|Winter.", "Tìm từ favourite ở đoạn 2.", "Đoạn 2: Autumn was my favourite season.", ("Mùa xuân lấy rong biển.", "Mùa hè đánh nhiều cá.", "Mùa đông ở trong nhà."), "Tác giả thích mùa nào nhất? – Mùa thu."),
 ask("What does the word “them” in “we had to salt them” refer to?", "Fish.|Jars.|Uncles.|Nets.", "Tìm danh từ số nhiều ngay trước them.", "caught so many fish that we had to salt them → fish.", ("Lọ là nơi đựng cá.", "Các chú là người đánh cá.", "Lưới được nhắc đến vào mùa đông."), "Từ “them” chỉ cá."),
 ask("Why did the family stay inside in winter?", "Because the sea was rough.|Because there was no food.|Because the children were at school.|Because the boat was new.", "Đọc câu về winter ở đoạn 2.", "Đoạn 2: the sea was rough, so we stayed inside.", ("Bài không nói thiếu thức ăn.", "Bài không nhắc đến trường học.", "Bài không nói thuyền mới."), "Vì sao mùa đông gia đình ở trong nhà? – Vì biển động."),
 ask("What does the writer miss about life on the island?", "Knowing where the food came from.|Buying fish at midnight.|Living in a tall building.|Having many shops.", "Đọc câu cuối bài.", "Câu cuối: we always knew where our food came from.", ("Đó là cuộc sống ở thành phố.", "Đó là cuộc sống ở thành phố.", "Đảo không có cửa hàng."), "Tác giả nhớ điều gì ở đảo? – Biết rõ thức ăn từ đâu mà có."),
], """Bài đọc hồi tưởng tuổi thơ trên đảo theo bốn mùa, rồi so sánh với cuộc sống hiện nay. Câu hỏi về cảm xúc: thường nằm ở đoạn cuối.""",
"""Tôi lớn lên trên một hòn đảo nhỏ không có cửa hàng, chỉ có một chiếc thuyền ghé hai lần mỗi tuần. Nếu thuyền đến muộn, chúng tôi ăn những gì mình có. Vì vậy bà tôi tính toán mọi thứ theo trăng và thủy triều, và tôi cũng học cách làm như thế.

Mùa xuân, chúng tôi lấy rong biển trên đá rồi phơi trên mái nhà. Mùa hè, các chú tôi đánh được nhiều cá đến nỗi phải ướp muối trong những cái chum lớn. Mùa thu là mùa tôi thích nhất vì khoai lang đã đến lúc thu hoạch, và chúng tôi vùi khoai trong cát dưới đống lửa. Mùa đông, biển động nên chúng tôi ở trong nhà, vá lưới và nghe bà kể chuyện.

Giờ tôi sống trong một tòa nhà cao tầng ở thành phố. Dưới nhà có siêu thị, và nếu muốn tôi có thể mua cá lúc nửa đêm. Các con tôi nghĩ tuổi thơ của tôi vất vả. Có lẽ vậy. Nhưng khi nếm củ khoai lang mua ở siêu thị, tôi biết có gì đó thiếu thiếu. Chúng tôi không có nhiều, nhưng luôn biết thức ăn của mình từ đâu mà có.""")

rws = ([
 rw("Tom felt ill, so he went home early.", "Because", "Tom felt ill, he went home early || he felt ill, Tom went home early || he felt ill, he went home early", "so + kết quả = Because + lí do.", "Lí do: Tom felt ill.", "Vì Tom thấy không khỏe nên cậu ấy về nhà sớm."),
 rw("They put off the football match because of the storm.", "The football match", "was put off {|by them }because of the storm", "Bị động của cụm động từ: was put off.", "put off (quá khứ) → was put off.", "Trận bóng bị hoãn vì bão."),
 rw("It was such a funny story that everybody laughed.", "The story was", "so funny that {everybody|everyone} laughed", "such + a + adj + N + that = so + adj + that.", "such a funny story → so funny.", "Câu chuyện buồn cười đến nỗi mọi người đều cười."),
 rw("Unless you hurry, you will miss the last boat.", "If you", "{don't|do not} hurry, you will miss the last boat || {don't|do not} hurry, you'll miss the last boat", "Unless = If … not.", "Unless you hurry → If you don't hurry.", "Nếu không nhanh lên, bạn sẽ lỡ chuyến thuyền cuối."),
 rw("“There aren't any eggs in the fridge,” Mum said to Dad.", "Mum told Dad", "{that |}there {weren't|were not|aren't|are not} any eggs in the fridge || {that |}there were no eggs in the fridge", "Câu tường thuật: lùi một thì.", "aren't → weren't.", "Mẹ nói với bố là trong tủ lạnh không còn quả trứng nào."),
], """• Because. • was put off. • so … that. • Unless = If … not. • told sb (that) + lùi thì.""")

cues = ([
 cu("You / should / avoid / eat / too much / sugar.", "You should avoid eating too much sugar", "avoid + V-ing: tránh làm gì.", "avoid eating.", "Bạn nên tránh ăn quá nhiều đường."),
 cu("We / not / meet / Mr Son / since / he / move / to Hue.", "We {have not|haven't} met Mr Son since he moved to Hue", "Hiện tại hoàn thành + since + quá khứ đơn.", "haven't met … since he moved.", "Chúng tôi chưa gặp chú Sơn từ khi chú chuyển vào Huế."),
 cu("It / be / better / use / cloth bags / instead / plastic bags.", "{It is|It's} better to use cloth bags instead of plastic bags", "It is + tính từ + to V; instead of: thay vì.", "better to use … instead of.", "Dùng túi vải thay cho túi ni lông thì tốt hơn."),
 cu("While / my sister / cook / dinner / the lights / go out.", "While my sister was cooking dinner, the lights went out", "While + quá khứ tiếp diễn, quá khứ đơn.", "was cooking; went out.", "Khi chị tôi đang nấu bữa tối thì đèn tắt."),
 cu("Alexander Fleming, / a Scottish doctor, / discover / penicillin / 1928.", "Alexander Fleming, a Scottish doctor, discovered penicillin in 1928", "in + năm quá khứ → quá khứ đơn.", "discovered … in 1928.", "Alexander Fleming, một bác sĩ người Scotland, phát hiện ra penicillin năm 1928."),
], """• avoid + V-ing. • haven't met … since. • instead of. • While + quá khứ tiếp diễn. • in + năm → quá khứ đơn.""")

build(17, Y21, phon, mcq, wfs, cl, reading, rws, cues)
