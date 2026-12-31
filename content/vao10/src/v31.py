from kit10 import *
seed(31)

phon = ([
 p("open**ed**|ˈəʊpənd|d|đã mở", "ask**ed**|ɑːskt|t|đã hỏi", "miss**ed**|mɪst|t|đã nhớ, đã lỡ", "work**ed**|wɜːkt|t|đã làm việc"),
 p("song**s**|sɒŋz|z|bài hát", "ticket**s**|ˈtɪkɪts|s|vé", "park**s**|pɑːks|s|công viên", "shop**s**|ʃɒps|s|cửa hàng"),
 p("f**a**ce|feɪs|eɪ|khuôn mặt", "p**a**ck|pæk|æ|xếp đồ", "l**a**mp|læmp|æ|đèn", "c**a**mel|ˈkæml|æ|lạc đà"),
 p("**ch**ef|ʃef|ʃ|đầu bếp", "s**ch**ool|skuːl|k|trường học", "**ch**emist|ˈkemɪst|k|nhà hóa học", "e**ch**o|ˈekəʊ|k|tiếng vang"),
 p("deci**sion**|dɪˈsɪʒn|ʒn|quyết định", "direc**tion**|dəˈrekʃn|ʃn|phương hướng", "atten**tion**|əˈtenʃn|ʃn|sự chú ý", "condi**tion**|kənˈdɪʃn|ʃn|điều kiện"),
], """• -ed đọc /t/ sau /k, s/; opened tận cùng /n/ → /d/. • -s đọc /s/ sau /t, k, p/; songs tận cùng /ŋ/ → /z/.
• a trong face đọc /eɪ/; trong pack, lamp, camel đọc /æ/. • ch trong chef đọc /ʃ/; trong school, chemist, echo đọc /k/. • -sion trong decision đọc /ʒn/; -tion đọc /ʃn/.""")

mcq = ([
 mc(G, "The policeman asked me where ___.", "I lived|did I live|do I live|I live in", "Câu hỏi gián tiếp: từ hỏi + S + V (lùi thì).", "where I lived.", ("Câu gián tiếp không đảo trợ động từ.", "Câu gián tiếp không đảo trợ động từ.", "where … in thừa giới từ và chưa lùi thì."), "Chú công an hỏi tôi sống ở đâu."),
 mc(V, "Water, wind and sunlight are sources of ___ energy.", "renewable|renew|reusable bag|recycle", "renewable energy: năng lượng tái tạo.", "tính từ + energy → renewable.", ("renew là động từ.", "Sai cấu trúc.", "recycle là động từ."), "Nước, gió và ánh sáng mặt trời là các nguồn năng lượng tái tạo.", ["renewable energy|rɪˈnjuːəbl ˈenədʒi|năng lượng tái tạo"]),
 mc(G, "You can't join the club ___ you fill in this form.", "unless|if|because|although", "unless: trừ khi.", "Không vào được trừ khi điền đơn → unless.", ("if làm sai nghĩa.", "because nêu lí do, sai nghĩa.", "although: mặc dù."), "Bạn không vào câu lạc bộ được trừ khi điền vào đơn này."),
 mc(G, "Tuan sings badly, but his brother sings even ___.", "worse|badly|more badly|the worst", "badly – worse – the worst.", "even + so sánh hơn → worse.", ("even cần dạng so sánh hơn.", "Dạng so sánh của badly là worse.", "Chỉ so hai người, không dùng so sánh nhất."), "Tuấn hát dở, nhưng em trai cậu ấy còn hát dở hơn."),
 mc(V, "Don't forget to ___ the gas after cooking.", "turn off|turn up|turn into|turn over", "turn off: tắt, khóa.", "Nấu xong → khóa ga: turn off.", ("turn up: vặn to.", "turn into: biến thành.", "turn over: lật."), "Đừng quên khóa ga sau khi nấu ăn."),
 mc(G, "Her Japanese is perfect. She speaks Japanese ___.", "fluently|fluent|fluency|more fluent", "Trạng từ bổ nghĩa cho động từ.", "speaks + trạng từ → fluently.", ("fluent là tính từ.", "fluency là danh từ.", "Tính từ so sánh không bổ nghĩa cho speaks."), "Tiếng Nhật của chị ấy rất chuẩn. Chị nói tiếng Nhật trôi chảy."),
 mc(G, "He is the only boy in the class who ___ poems.", "enjoys writing|enjoy writing|enjoys to write|enjoy to write", "who thay cho the only boy → động từ số ít; enjoy + V-ing.", "enjoys writing.", ("Thiếu -s.", "enjoy không đi với to V.", "Thiếu -s và enjoy không đi với to V."), "Cậu ấy là bạn trai duy nhất trong lớp thích làm thơ."),
 mc(C, "“What a lovely garden you have, Mrs Lan!” – “___”", "Thank you. It's kind of you to say so.|Congratulations!|Yes, let's.|You're welcome.", "Đáp lại lời khen: cảm ơn.", "Lời khen khu vườn → Thank you.", ("Lời chúc mừng.", "Đáp lại lời rủ.", "Đáp lại lời cảm ơn."), "“Vườn nhà bác đẹp quá, bác Lan ơi!” – “Cảm ơn cháu đã khen.”"),
 mc(G, "Do you know the boy ___ bicycle was stolen yesterday?", "whose|who|whom|which", "whose + danh từ: chỉ sở hữu.", "bicycle của cậu bé → whose.", ("who không đứng trước danh từ.", "whom làm tân ngữ.", "which thay cho vật."), "Bạn có biết cậu bé bị mất xe đạp hôm qua không?"),
 mc(G, "My grandfather isn't used to ___ a mobile phone.", "using|use|used|be used", "be used to + V-ing: quen với.", "isn't used to using.", ("Dễ nhầm với used to + V.", "Sai dạng.", "Sai dạng bị động."), "Ông tôi không quen dùng điện thoại di động."),
], """• câu hỏi gián tiếp không đảo. • renewable energy. • unless. • badly – worse. • turn off. • trạng từ. • enjoy + V-ing. • Thank you. • whose. • be used to V-ing.""")

wfs = ([
 fw("The visitors were welcomed ___ by the villagers. (WARM)", "warmly", "warm → warmly (trạng từ): nồng nhiệt.", "Bổ nghĩa cho were welcomed → trạng từ.", "Khách được dân làng đón tiếp nồng nhiệt.", ["warmly|ˈwɔːmli|nồng nhiệt"]),
 fw("My grandmother is still very ___ at the age of eighty. (ACT)", "active", "act → active (tính từ): năng động.", "is very + tính từ → active.", "Bà tôi vẫn rất nhanh nhẹn ở tuổi tám mươi.", ["active|ˈæktɪv|năng động"]),
 fw("Smartphones are a popular means of ___. (COMMUNICATE)", "communication", "communicate → communication (danh từ): giao tiếp.", "means of + danh từ → communication.", "Điện thoại thông minh là phương tiện giao tiếp phổ biến.", ["communication|kəˌmjuːnɪˈkeɪʃn|giao tiếp"]),
 fw("Our school saves ___ by using solar panels. (ELECTRIC)", "electricity", "electric → electricity (danh từ): điện.", "saves + danh từ → electricity.", "Trường tôi tiết kiệm điện bằng cách dùng pin mặt trời.", ["electricity|ɪˌlekˈtrɪsəti|điện"]),
 fw("My uncle works as an ___ for a wildlife charity. (EDUCATE)", "educator", "educate → educator (danh từ chỉ người): nhà giáo dục.", "an + danh từ chỉ người → educator.", "Chú tôi làm nhà giáo dục cho một tổ chức bảo vệ động vật hoang dã.", ["educator|ˈedʒukeɪtə|nhà giáo dục"]),
], """• -ly trạng từ. • -ive tính từ. • -ation, -ity danh từ. • -or chỉ người.""")

cl = ("""Vending machines sell drinks and snacks in stations, schools and hospitals all over the world. The idea is very old. About two thousand years ago, a machine that gave out holy water {1} used in temples in Egypt. When someone put in a coin, a little water came out.

A vending machine is different {2} a shop because it needs no shop assistant and never closes. {3} simply put in money or pay by phone, press a button and take what they want.

Japan is famous for its vending machines. They sell all kinds of things: {4} example, hot soup, umbrellas, fresh flowers and even eggs. Some of the machines have batteries inside. After an earthquake, they can give free water to people {5} need it.

However, the machines use electricity day and night, and most of the drinks come in plastic bottles. For this reason, some schools now offer drinking water taps instead.""", [
 ("was|is|has been|were", "Bị động quá khứ đơn: was + V3; a machine là số ít.", "two thousand years ago → was used.", ("ago cần quá khứ.", "ago không đi với hiện tại hoàn thành.", "a machine là số ít.")),
 ("from|with|than|of", "different from: khác với.", "Cụm cố định different from.", ("Không nói different with.", "than đi với so sánh hơn.", "Không nói different of.")),
 ("Customers|Managers|Sellers|Assistants", "customer: khách hàng.", "Người trả tiền và lấy đồ là khách hàng.", ("manager: quản lí.", "seller: người bán.", "assistant: người bán hàng.")),
 ("for|in|with|as", "for example: ví dụ.", "Cụm cố định for example.", ("Không nói in example.", "Không nói with example.", "Không nói as example.")),
 ("who|which|whom|whose", "who thay cho người, làm chủ ngữ.", "people who need it.", ("which thay cho vật.", "whom làm tân ngữ.", "whose + danh từ.")),
], """• was + V3. • different from. • customer. • for example. • people who.""",
"""Máy bán hàng tự động bán đồ uống và đồ ăn vặt ở nhà ga, trường học và bệnh viện khắp thế giới. Ý tưởng này rất lâu đời. Khoảng hai nghìn năm trước, một chiếc máy phát nước thánh {1} được dùng trong các đền ở Ai Cập. Khi có người bỏ vào một đồng xu, một ít nước chảy ra.

Máy bán hàng khác {2} với cửa hàng vì không cần người bán và không bao giờ đóng cửa. {3} Khách hàng chỉ cần bỏ tiền hoặc trả bằng điện thoại, bấm nút và lấy thứ mình muốn.

Nhật Bản nổi tiếng về máy bán hàng tự động. Chúng bán đủ loại: {4} ví dụ như súp nóng, ô, hoa tươi và cả trứng. Một số máy có pin bên trong. Sau động đất, chúng có thể phát nước miễn phí cho những người {5} cần.

Tuy nhiên, các máy này dùng điện cả ngày lẫn đêm, và phần lớn đồ uống đựng trong chai nhựa. Vì thế, một số trường nay lắp vòi nước uống thay cho máy.""")

reading = ("""The Eiffel Tower is the most famous sight in Paris, but at first many people hated it. It was built for a world fair in 1889, one hundred years after the French Revolution. The company of the engineer Gustave Eiffel won a competition to design something special for the fair.

About three hundred workers put the tower together in just over two years. They used more than 18,000 pieces of iron and 2.5 million rivets. When it was finished, it was the tallest building in the world, and it kept that record for about forty years.

While it was going up, a group of famous writers and artists wrote an angry letter to a newspaper. They said that the tower was ugly and useless. It was only supposed to stand for twenty years, but scientists found that it was a perfect place for radio signals. This saved it.

Today the tower is 330 metres high, and almost seven million people visit it every year. It has to be painted about every seven years to protect the iron. In hot weather, the metal grows, so the tower can be up to fifteen centimetres taller in summer than in winter!""", [
 ask("Why was the Eiffel Tower built?", "For a world fair|For a radio station|For the king of France|For a group of artists", "Tìm was built for ở đoạn 1.", "Đoạn 1: It was built for a world fair in 1889.", ("Sóng radio là công dụng về sau.", "Bài không nói vậy.", "Nhóm nghệ sĩ phản đối tháp."), "Tháp Eiffel được xây để làm gì? – Cho hội chợ thế giới."),
 ask("How long did it take to put the tower together?", "A little more than two years|Seven years|Twenty years|About forty years", "Tìm khoảng thời gian ở đoạn 2.", "Đoạn 2: in just over two years.", ("Bảy năm là chu kì sơn lại.", "Hai mươi năm là thời gian dự định cho tháp đứng.", "Bốn mươi năm là thời gian giữ kỉ lục."), "Dựng tháp mất bao lâu? – Hơn hai năm một chút."),
 ask("What did some famous writers and artists think of the tower?", "It was ugly.|It was too expensive.|It was very useful.|It was too short.", "Tìm writers and artists ở đoạn 3.", "Đoạn 3: the tower was ugly and useless.", ("Bài không nhắc giá tiền.", "Họ nói useless.", "Bài không nói vậy."), "Vài nhà văn, nghệ sĩ nghĩ gì về tháp? – Tháp xấu xí."),
 ask("Why was the tower not taken down after twenty years?", "It was useful for radio signals.|It was too heavy to move.|The artists changed their minds.|Tourists paid for it.", "Tìm twenty years ở đoạn 3.", "Đoạn 3: a perfect place for radio signals. This saved it.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao sau hai mươi năm tháp không bị dỡ? – Vì hữu ích cho sóng radio."),
 ask("When is the tower a little taller?", "In summer|In winter|After it is painted|At night", "Tìm taller ở đoạn cuối.", "Đoạn 4: taller in summer than in winter.", ("Mùa đông tháp thấp hơn.", "Sơn chỉ để bảo vệ sắt.", "Bài không nói vậy."), "Khi nào tháp cao hơn một chút? – Vào mùa hè."),
], """Bài đọc kể lịch sử tháp Eiffel. Có nhiều khoảng thời gian: ghi rõ mỗi con số nói về việc gì.""",
"""Tháp Eiffel là cảnh nổi tiếng nhất Paris, nhưng lúc đầu nhiều người ghét nó. Tháp được xây cho hội chợ thế giới năm 1889, một trăm năm sau Cách mạng Pháp. Công ti của kĩ sư Gustave Eiffel thắng cuộc thi thiết kế một công trình đặc biệt cho hội chợ.

Khoảng ba trăm công nhân lắp ráp tháp trong hơn hai năm. Họ dùng hơn 18.000 thanh sắt và 2,5 triệu đinh tán. Khi hoàn thành, đó là công trình cao nhất thế giới, và giữ kỉ lục ấy khoảng bốn mươi năm.

Khi tháp đang được dựng, một nhóm nhà văn và nghệ sĩ nổi tiếng viết thư giận dữ gửi báo. Họ nói tháp xấu xí và vô dụng. Tháp chỉ được dự định đứng hai mươi năm, nhưng các nhà khoa học thấy đây là nơi lí tưởng để phát sóng radio. Điều đó đã cứu tháp.

Ngày nay tháp cao 330 mét, và mỗi năm gần bảy triệu người đến thăm. Cứ khoảng bảy năm tháp phải được sơn lại để bảo vệ sắt. Khi trời nóng, kim loại nở ra, nên mùa hè tháp có thể cao hơn mùa đông tới mười lăm xăng-ti-mét!""")

rws = ([
 rw("Hoa spent two hours making this cake.", "It took", "Hoa {two|2} hours to make this cake || {two|2} hours for Hoa to make this cake", "spend + thời gian + V-ing = It takes sb + thời gian + to V.", "spent … making → took … to make.", "Hoa mất hai tiếng làm chiếc bánh này."),
 rw("Minh drives more carefully than his brother.", "Minh's brother", "drives less carefully than {Minh|him|he does|Minh does} || {doesn't|does not} drive as carefully as {Minh|him|he does|Minh does} || {doesn't|does not} drive so carefully as {Minh|him|he does|Minh does} || drives more carelessly than {Minh|him|he does|Minh does}", "more … than ↔ less … than / not as … as.", "Đổi chủ ngữ → not as carefully as.", "Anh trai Minh không lái xe cẩn thận bằng Minh."),
 rw("People used to wash all their clothes by hand.", "All clothes", "used to be washed by hand {|by people}", "Bị động với used to: used to be + V3.", "used to wash → used to be washed.", "Ngày trước mọi quần áo đều được giặt bằng tay."),
 rw("We haven't been to the cinema for six months.", "The last time", "we went to the cinema was {six|6} months ago", "haven't V3 for … = The last time + quá khứ đơn + was … ago.", "haven't been → went; for six months → six months ago.", "Lần cuối chúng tôi đi xem phim là sáu tháng trước."),
 rw("In spite of his old age, my grandfather goes jogging every day.", "Although", "my grandfather is {|very }old, he goes jogging every day || he is {|very }old, my grandfather goes jogging every day", "In spite of + danh từ = Although + mệnh đề.", "his old age → my grandfather is old.", "Mặc dù già, ông tôi vẫn chạy bộ hằng ngày."),
], """• It took sb … to V. • not as … as. • used to be V3. • The last time … ago. • Although + mệnh đề.""")

cues = ([
 cu("The story / about / the brave dog / make / me / cry.", "The story about the brave dog {made|makes} me cry", "make sb + V (không to).", "made me cry.", "Câu chuyện về chú chó dũng cảm khiến tôi khóc."),
 cu("My grandfather / used / be / a soldier / when / he / young.", "My grandfather used to be a soldier when he was young", "used to + V.", "used to be; was young.", "Hồi trẻ, ông tôi từng là bộ đội."),
 cu("My sister / fond / cook / for / the whole family.", "My sister is {|very }fond of cooking for the whole family", "be fond of + V-ing.", "is fond of cooking.", "Chị tôi thích nấu ăn cho cả nhà."),
 cu("Hung / hungry / now / because / he / not have / breakfast / this morning.", "Hung is hungry now because he {didn't|did not} have {|any }breakfast this morning || Hung is hungry now because he {hasn't|has not} had {|any }breakfast this morning", "now → is; this morning (đã qua) → quá khứ đơn.", "is hungry; didn't have.", "Giờ Hùng đói vì sáng nay chưa ăn sáng."),
 cu("If / I / be / rich, / I / build / a library / for / my village.", "If I {were|was} rich, I {would|'d} build a library for my village", "Điều kiện loại 2.", "were → would build.", "Nếu giàu, tôi sẽ xây thư viện cho làng mình."),
], """• make sb V. • used to be. • fond of V-ing. • now / this morning. • điều kiện loại 2.""")

build(31, Y20, phon, mcq, wfs, cl, reading, rws, cues)
