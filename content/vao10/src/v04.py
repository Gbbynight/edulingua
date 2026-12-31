from kit10 import *

phon = ([
 p("y**ou**ng|jʌŋ|ʌ|trẻ", "h**ou**se|haʊs|aʊ|ngôi nhà", "m**ou**th|maʊθ|aʊ|miệng", "cl**ou**dy|ˈklaʊdi|aʊ|nhiều mây"),
 p("cit**y**|ˈsɪti|i|thành phố", "sh**y**|ʃaɪ|aɪ|nhút nhát", "tr**y**|traɪ|aɪ|cố gắng", "wh**y**|waɪ|aɪ|tại sao"),
 p("h**ea**vy|ˈhevi|e|nặng", "t**ea**cher|ˈtiːtʃə|iː|giáo viên", "s**ea**t|siːt|iː|chỗ ngồi", "sp**ea**k|spiːk|iː|nói"),
 p("**ch**orus|ˈkɔːrəs|k|điệp khúc, dàn đồng ca", "**ch**air|tʃeə|tʃ|ghế", "lun**ch**|lʌntʃ|tʃ|bữa trưa", "**ch**eese|tʃiːz|tʃ|phô mai"),
 p("farm**s**|fɑːmz|z|trang trại", "map**s**|mæps|s|bản đồ", "desk**s**|desks|s|bàn học", "cough**s**|kɒfs|s|ho"),
], """• ou thường đọc /aʊ/, nhưng trong young, country, cousin đọc /ʌ/.
• ea thường đọc /iː/, nhưng trong heavy, bread, head, ready đọc /e/.
• ch thường đọc /tʃ/; trong từ gốc Hy Lạp đọc /k/: chorus, chemistry, school.
• Đuôi -s đọc /s/ sau /p, t, k, f, θ/ (cough kết thúc bằng âm /f/).""")

mcq = ([
 mc(G, "If I had enough money, I ___ a new bicycle.", "would buy|will buy|buy|bought", "Câu điều kiện loại 2: If + quá khứ đơn, would + V.", "Mệnh đề if có had → would buy.", ("will dùng cho điều kiện loại 1.", "Thiếu would.", "Mệnh đề chính cần would + V."), "Nếu có đủ tiền, tôi sẽ mua một chiếc xe đạp mới."),
 mc(V, "My brother is very good ___ drawing pictures.", "at|on|in|of", "good at + V-ing: giỏi làm gì.", "Cụm cố định good at → at.", ("Không nói good on.", "Không nói good in + V-ing.", "good of dùng để khen lòng tốt."), "Anh trai tôi rất giỏi vẽ tranh.", ["good at|ɡʊd æt|giỏi về"]),
 mc(G, "The laptop ___ she bought last week doesn't work any more.", "which|who|where|whom", "which thay cho vật.", "the laptop là vật, làm tân ngữ của bought → which.", ("who thay cho người.", "where chỉ nơi chốn.", "whom thay cho người."), "Chiếc máy tính xách tay bạn ấy mua tuần trước không chạy nữa."),
 mc(G, "You look much ___ today than you did yesterday.", "better|good|well|best", "much + so sánh hơn + than.", "Có than; good/well → better.", ("good là dạng nguyên.", "well là dạng nguyên.", "best là so sánh nhất."), "Hôm nay trông bạn khỏe hơn hẳn hôm qua."),
 mc(G, "My mother enjoys ___, but she rarely has time for a good book.", "reading|read|to read|reads", "enjoy + V-ing.", "Sau enjoys → reading.", ("Thiếu -ing.", "enjoy không đi với to V.", "Không dùng hai động từ chia liền nhau."), "Mẹ tôi thích đọc sách, nhưng hiếm khi mẹ có thời gian cho một cuốn sách hay."),
 mc(G, "We stayed at home ___ it was raining heavily.", "because|because of|although|so", "because + mệnh đề chỉ lí do; because of + danh từ.", "it was raining là mệnh đề, nêu lí do → because.", ("because of đi với danh từ.", "although nêu ý trái ngược.", "so nêu kết quả."), "Chúng tôi ở nhà vì trời mưa to."),
 mc(G, "The concert was wonderful, ___?", "wasn't it|isn't it|didn't it|weren't they", "Vế trước khẳng định thì đuôi phủ định, cùng thì.", "was, the concert → wasn't it.", ("isn't là hiện tại.", "didn't dùng với động từ thường.", "the concert là số ít."), "Buổi hòa nhạc thật tuyệt, phải không?"),
 mc(C, "Mai: “Here is a little present for you. Happy birthday!” – Lan: “___”", "How nice of you! Thank you.|The same to you!|What a shame!|Yes, I'd like to.", "Nhận quà thì khen và cảm ơn.", "Mai tặng quà → Lan cảm ơn.", ("Đáp lại lời chúc chung như Happy New Year.", "Dùng khi nghe tin buồn.", "Nhận lời mời làm gì."), "Mai: “Tặng cậu món quà nhỏ. Chúc mừng sinh nhật!” – Lan: “Cậu tốt quá! Cảm ơn nhé.”"),
 mc(V, "The children are very ___ about the school trip next week.", "excited|exciting|interested|fond", "excited about: háo hức về; -ed tả cảm xúc của người.", "The children cảm thấy háo hức, có about → excited.", ("exciting tả sự việc.", "interested đi với in.", "fond đi với of."), "Bọn trẻ rất háo hức về chuyến đi của trường tuần tới.", ["excited|ɪkˈsaɪtɪd|háo hức"]),
 mc(V, "I don't need a drink, thanks. I'm not ___.", "thirsty|hungry|tired|sleepy", "thirsty: khát; hungry: đói; tired: mệt; sleepy: buồn ngủ.", "Không cần đồ uống → không khát.", ("Đói thì cần đồ ăn.", "Mệt thì cần nghỉ.", "Buồn ngủ thì cần ngủ."), "Tôi không cần đồ uống đâu, cảm ơn. Tôi không khát.", ["thirsty|ˈθɜːsti|khát"]),
], """• điều kiện loại 2. • good at. • which thay cho vật. • much better than. • enjoy + V-ing. • because + mệnh đề. • was → wasn't it. • cảm ơn khi nhận quà. • excited about. • thirsty.""")

wfs = ([
 fw("You can save ___ by using LED lights. (ELECTRIC)", "electricity", "electric (tính từ) → electricity (danh từ): điện.", "save + danh từ → electricity.", "Bạn có thể tiết kiệm điện bằng cách dùng đèn LED.", ["electricity|ɪˌlekˈtrɪsəti|điện"]),
 fw("He left the meeting early without any ___. (EXPLAIN)", "explanation", "explain → explanation (danh từ).", "any + danh từ → explanation.", "Anh ấy rời cuộc họp sớm mà không có lời giải thích nào.", ["explanation|ˌekspləˈneɪʃn|lời giải thích"]),
 fw("The old factory has been ___ with new machines. (MODERN)", "modernised|modernized", "modern (tính từ) → modernise (động từ): hiện đại hóa.", "has been + quá khứ phân từ → modernised.", "Nhà máy cũ đã được hiện đại hóa bằng máy móc mới.", ["modernise|ˈmɒdənaɪz|hiện đại hóa"]),
 fw("It was cloudy in the morning, but the afternoon was warm and ___. (SUN)", "sunny", "sun (danh từ) → sunny (tính từ): có nắng.", "warm and … cần tính từ → sunny.", "Buổi sáng nhiều mây nhưng buổi chiều ấm và có nắng.", ["sunny|ˈsʌni|có nắng"]),
 fw("You should visit your dentist ___, at least twice a year. (REGULAR)", "regularly", "regular (tính từ) → regularly (trạng từ): đều đặn.", "Bổ nghĩa cho động từ visit → trạng từ.", "Bạn nên đi khám răng đều đặn, ít nhất hai lần một năm.", ["regularly|ˈreɡjələli|đều đặn"]),
], """• save + danh từ. • any + danh từ. • has been + V3. • tính từ and tính từ. • động từ + trạng từ.""")

cl = ("""Last March, my family took part in Earth Hour for the first time. This event began in 2007, {1} more than two million people in Sydney, Australia, turned off their lights for one hour. The people {2} started it wanted everyone to think about climate change. They believed that our planet was in {3}.

Now Earth Hour takes place in many countries, usually {4} the last Saturday of March. We sat in the garden, told stories and looked at the stars. My father says that saving energy does not depend {5} money. It starts with small actions at home.""", [
 ("when|where|which|how", "when thay cho thời gian trong mệnh đề quan hệ.", "2007 là thời gian → when.", ("where thay cho nơi chốn.", "which làm chủ ngữ hoặc tân ngữ, ở đây câu sau đã đủ.", "how không nối với 2007.")),
 ("who|which|whose|whom", "who thay cho người làm chủ ngữ.", "The people làm chủ ngữ của started → who.", ("which thay cho vật.", "whose phải có danh từ theo sau.", "whom làm tân ngữ.")),
 ("danger|dangerous|endangered|dangerously", "in danger: đang gặp nguy hiểm.", "Sau giới từ in cần danh từ → danger.", ("Tính từ.", "Tính từ: có nguy cơ tuyệt chủng.", "Trạng từ.")),
 ("on|in|at|to", "on + ngày, thứ.", "the last Saturday → on.", ("in + tháng, năm.", "at + giờ.", "to không chỉ thời điểm.")),
 ("on|in|at|with", "depend on: phụ thuộc vào.", "Cụm cố định → on.", ("Không nói depend in.", "Không nói depend at.", "Không nói depend with.")),
], """• when thay cho thời gian; who thay cho người. • in danger. • on + ngày. • depend on.""",
"""Tháng Ba năm ngoái, gia đình tôi lần đầu tham gia Giờ Trái Đất. Sự kiện này bắt đầu năm 2007, {1} khi hơn hai triệu người ở Sydney, Úc, tắt đèn trong một giờ. Những người {2} khởi xướng muốn mọi người suy nghĩ về biến đổi khí hậu. Họ tin rằng hành tinh của chúng ta đang gặp {3} nguy hiểm.

Ngày nay Giờ Trái Đất diễn ra ở nhiều nước, thường {4} vào thứ Bảy cuối cùng của tháng Ba. Chúng tôi ngồi trong vườn, kể chuyện và ngắm sao. Bố tôi nói rằng tiết kiệm năng lượng không phụ thuộc {5} vào tiền bạc. Nó bắt đầu từ những việc nhỏ ở nhà.""")

reading = ("""Many young people have a sweet drink every day, but these drinks can be bad for their health. A large glass of cola or milk tea may contain more sugar than a person should have in one day. Too much sugar is the main cause of bad teeth. People who often have sweet drinks may also become overweight and get diabetes when they are older.

Children often copy their parents. When parents keep cola in the fridge, their children drink it more often. When parents drink water or fresh milk, their children usually do the same. So a healthy change for one person can be good for the whole family.

It is not easy to stop at once. Doctors say you should change slowly. First, order a small cup and ask for less sugar. Then have a sweet drink only once a week. After about a month, you may find that water tastes better than you thought.""", [
 ask("According to the passage, what is the main cause of bad teeth?", "Too much sugar.|Cold water.|Fresh milk.|Old age.", "Tìm cụm bad teeth ở đoạn 1.", "Đoạn 1: Too much sugar is the main cause of bad teeth.", ("Nước lọc được khuyên dùng.", "Sữa tươi được nêu như lựa chọn tốt.", "Bài không nói vậy."), "Theo bài đọc, nguyên nhân chính làm hỏng răng là gì? – Quá nhiều đường."),
 ask("What may happen to people who often have sweet drinks?", "They may become overweight.|They may grow taller.|They may sleep better.|They may lose weight quickly.", "Tìm câu nói về người hay uống đồ ngọt.", "Đoạn 1: may also become overweight and get diabetes.", ("Bài không nói về chiều cao.", "Bài không nói về giấc ngủ.", "Ngược với nội dung bài."), "Điều gì có thể xảy ra với người hay uống đồ ngọt? – Họ có thể bị thừa cân."),
 ask("The word “it” in the second paragraph refers to ___.", "cola|the fridge|water|the family", "Đại từ it thường thay cho danh từ số ít vừa nhắc đến; thử thay vào câu.", "keep cola in the fridge, their children drink it → it = cola.", ("Không thể uống tủ lạnh.", "Nước lọc được nhắc ở câu sau.", "Không hợp nghĩa."), "Từ “it” ở đoạn hai chỉ nước cola."),
 ask("What do doctors advise people to do?", "Change slowly.|Stop drinking sweet drinks in one day.|Drink milk tea every morning.|Buy a bigger fridge.", "Tìm Doctors say ở đoạn 3.", "Đoạn 3: Doctors say you should change slowly.", ("Bài nói không dễ bỏ ngay lập tức.", "Ngược với lời khuyên.", "Bài không nói vậy."), "Bác sĩ khuyên mọi người làm gì? – Thay đổi từ từ."),
 ask("Which children are likely to drink water more often?", "Children whose parents drink water.|Children who live in big cities.|Children whose parents buy cola.|Children who have a fridge at home.", "Đọc đoạn 2: con cái làm theo bố mẹ.", "Đoạn 2: When parents drink water or fresh milk, their children usually do the same.", ("Bài không so sánh nơi ở.", "Những em này uống cola nhiều hơn.", "Bài không nói vậy."), "Những trẻ em nào thường uống nước lọc nhiều hơn? – Trẻ có bố mẹ uống nước lọc."),
], """Bài đọc nói về tác hại của đồ uống nhiều đường, ảnh hưởng của bố mẹ tới con cái và cách giảm dần. Câu hỏi đại từ (it): đọc lại câu chứa từ đó, thử thay từng phương án vào xem có hợp nghĩa không.""",
"""Nhiều bạn trẻ uống đồ ngọt mỗi ngày, nhưng những đồ uống này có thể có hại cho sức khỏe. Một cốc lớn cola hoặc trà sữa có thể chứa nhiều đường hơn mức một người nên dùng trong một ngày. Quá nhiều đường là nguyên nhân chính làm hỏng răng. Người hay uống đồ ngọt cũng có thể bị thừa cân và mắc bệnh tiểu đường khi lớn tuổi hơn.

Trẻ em thường bắt chước bố mẹ. Khi bố mẹ để cola trong tủ lạnh, con cái uống nó thường xuyên hơn. Khi bố mẹ uống nước lọc hoặc sữa tươi, con cái thường cũng làm như vậy. Vì thế một thay đổi lành mạnh của một người có thể tốt cho cả gia đình.

Không dễ gì bỏ ngay lập tức. Các bác sĩ nói bạn nên thay đổi từ từ. Đầu tiên, hãy gọi cốc nhỏ và yêu cầu ít đường hơn. Sau đó chỉ uống đồ ngọt mỗi tuần một lần. Sau khoảng một tháng, có thể bạn sẽ thấy nước lọc ngon hơn bạn nghĩ.""")

rws = ([
 rw("Mr Nam has looked after this garden since last year.", "This garden", "has been looked after {|by Mr Nam }since last year || has been looked after since last year by Mr Nam", "Bị động hiện tại hoàn thành: has/have been + quá khứ phân từ; giữ giới từ after.", "has looked after → has been looked after.", "Khu vườn này được ông Nam chăm sóc từ năm ngoái."),
 rw("He eats too much fast food, so he can't lose weight.", "If he", "{didn't|did not} eat {too|so} much fast food, he {could|would|would be able to} lose weight || ate less fast food, he {could|would|would be able to} lose weight", "Câu điều kiện loại 2: nói điều trái với hiện tại.", "eats → didn't eat; can't → could.", "Nếu anh ấy không ăn quá nhiều đồ ăn nhanh, anh ấy đã có thể giảm cân."),
 rw("“Why don't you join the English club, Nga?” Minh said.", "Minh suggested", "{|that }Nga {should join|join|joined} the English club || {Nga|Nga's} joining the English club", "Why don't you + V? → suggested (that) sb (should) V.", "Lời gợi ý dành cho Nga → suggested that Nga should join.", "Minh gợi ý Nga tham gia câu lạc bộ tiếng Anh."),
 rw("She spent two hours cleaning the house.", "It took", "her {two|2} hours to clean the house || {two|2} hours for her to clean the house", "S + spend + thời gian + V-ing = It takes sb + thời gian + to V.", "spent two hours cleaning → took her two hours to clean.", "Cô ấy mất hai tiếng để dọn nhà."),
 rw("Although his arm was painful, he went on playing.", "In spite of", "{his painful arm|the pain in his arm|his arm being painful|having a painful arm|the pain in the arm|the fact that his arm was painful}, he went on playing", "In spite of + danh từ/V-ing = Although + mệnh đề.", "his arm was painful → his painful arm.", "Mặc dù cánh tay bị đau, cậu ấy vẫn chơi tiếp."),
], """• bị động has been + V3. • điều kiện loại 2. • suggest that sb should V. • It took sb + thời gian + to V. • In spite of + cụm danh từ.""")

cues = ([
 cu("We / arrive / the airport / 6 a.m. / last Sunday.", "We {arrived at|got to} the airport at {6 a.m.|6 am|6 a.m|6a.m.|6am|6 o'clock} last Sunday", "arrive at + sân bay, nhà ga; at + giờ; last Sunday không cần giới từ.", "arrive → arrived at.", "Chủ nhật tuần trước chúng tôi đến sân bay lúc 6 giờ sáng."),
 cu("It / very dangerous / swim / this river.", "It {is|was} very dangerous to swim in this river", "It is + tính từ + to V.", "Thêm is, to và in.", "Bơi ở con sông này rất nguy hiểm."),
 cu("She / happy / receive / your / email / yesterday.", "She was {|very }happy to {receive|get} your {email|e-mail} yesterday", "be + tính từ cảm xúc + to V.", "yesterday → was happy to receive.", "Hôm qua cô ấy rất vui khi nhận được email của bạn."),
 cu("My father / used / take / me / the park / when / I / be / small.", "My father used to take me to the park when I was small", "used to + V: thói quen trong quá khứ.", "used to take; when I was small.", "Bố từng đưa tôi ra công viên khi tôi còn nhỏ."),
 cu("The film / so boring / we / leave / the cinema / early.", "The film was so boring {that |}we left the cinema early", "so + tính từ + that + mệnh đề: quá … đến nỗi ….", "was so boring that we left.", "Bộ phim chán đến nỗi chúng tôi rời rạp sớm."),
], """• arrive at + địa điểm; at + giờ. • It is + tính từ + to V. • happy to V. • used to V. • so + tính từ + that.""")

build(4, "năm học 2017–2018 (Lạng Sơn, đề thứ nhất)", phon, mcq, wfs, cl, reading, rws, cues)
