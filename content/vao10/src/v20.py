from kit10 import *
seed(20)

phon = ([
 p("join**ed**|dʒɔɪnd|d|đã tham gia", "danc**ed**|dɑːnst|t|đã nhảy múa", "miss**ed**|mɪst|t|đã lỡ; đã nhớ", "dropp**ed**|drɒpt|t|đã làm rơi"),
 p("c**u**be|kjuːb|juː|khối lập phương", "br**u**sh|brʌʃ|ʌ|bàn chải", "d**u**ck|dʌk|ʌ|con vịt", "s**u**dden|ˈsʌdn|ʌ|đột ngột"),
 p("c**ou**ntry|ˈkʌntri|ʌ|đất nước", "p**ou**nd|paʊnd|aʊ|đồng bảng Anh", "sh**ou**t|ʃaʊt|aʊ|hét", "r**ou**nd|raʊnd|aʊ|tròn"),
 p("s**a**fety|ˈseɪfti|eɪ|sự an toàn", "cott**a**ge|ˈkɒtɪdʒ|ɪ|nhà nhỏ ở quê", "lugg**a**ge|ˈlʌɡɪdʒ|ɪ|hành lí", "langu**a**ge|ˈlæŋɡwɪdʒ|ɪ|ngôn ngữ"),
 p("nei**th**er|ˈnaɪðə|ð|cả hai đều không", "pa**th**|pɑːθ|θ|con đường mòn", "**th**in|θɪn|θ|gầy, mỏng", "bir**th**day|ˈbɜːθdeɪ|θ|sinh nhật"),
], """• -ed đọc /d/ sau /n/; đọc /t/ sau /s, p/. • u trong cube đọc /juː/; trong brush, duck đọc /ʌ/.
• ou trong country, young đọc /ʌ/; trong pound, round đọc /aʊ/. • -age cuối từ thường đọc /ɪdʒ/. • th trong neither đọc /ð/.""")

mcq = ([
 mc(G, "Last night Phuc washed the dishes, fed the dog and ___ to bed.", "went|go|goes|has gone", "Các động từ nối tiếp trong một câu kể phải cùng thì.", "washed, fed → went.", ("Sai thì.", "Sai thì.", "Hiện tại hoàn thành không đi với last night."), "Tối qua Phúc rửa bát, cho chó ăn rồi đi ngủ."),
 mc(G, "The coach asked me if I ___ football every weekend.", "played|play|am playing|have played", "Câu hỏi gián tiếp: hiện tại đơn → quá khứ đơn.", "“Do you play …?” → asked me if I played.", ("Chưa lùi thì.", "Sai thì, thói quen không dùng tiếp diễn.", "Chưa lùi thì."), "Huấn luyện viên hỏi tôi có chơi bóng mỗi cuối tuần không."),
 mc(G, "Lan finished the race ___ she had hurt her foot.", "although|despite|in case|so that", "although + mệnh đề: mặc dù.", "Đau chân nhưng vẫn về đích → although.", ("despite + danh từ/V-ing.", "in case: phòng khi.", "so that: để mà."), "Lan về đến đích mặc dù bị đau chân."),
 mc(G, "This is the hospital ___ I was born.", "where|which|when|that", "where thay cho nơi chốn (= in which).", "I was born ở bệnh viện → where.", ("which cần giới từ in.", "when thay cho thời gian.", "that cần giới từ in ở cuối."), "Đây là bệnh viện nơi tôi sinh ra."),
 mc(G, "If you left now, you ___ there before dark.", "would get|will get|got|get", "Câu điều kiện loại 2: If + quá khứ đơn, would + V.", "left → would get.", ("will dùng trong câu loại 1.", "Mệnh đề chính cần would.", "Mệnh đề chính cần would."), "Nếu bạn đi bây giờ, bạn sẽ đến đó trước khi trời tối."),
 mc(V, "My great-grandmother was ___, but she knew hundreds of poems by heart.", "illiterate|creative|healthy|famous", "illiterate: mù chữ.", "but: tuy … nhưng thuộc hàng trăm bài thơ → illiterate.", ("creative: sáng tạo, không tạo ý trái ngược.", "healthy: khỏe mạnh, không hợp ý.", "famous: nổi tiếng, không hợp ý."), "Cụ tôi không biết chữ, nhưng cụ thuộc lòng hàng trăm bài thơ.", ["illiterate|ɪˈlɪtərət|mù chữ"]),
 mc(G, "The bus is full. I suggest ___ for the next one.", "waiting|wait|to wait|waited", "suggest + V-ing.", "Sau suggest → waiting.", ("Thiếu -ing.", "suggest không đi với to V.", "Sai dạng động từ."), "Xe buýt đông quá. Tôi đề nghị đợi chuyến sau."),
 mc(C, "Mr Brown: “Enjoy your holiday!” – Mrs Green: “___”", "Thanks. You too!|Yes, I do.|I'm afraid not.|Not at all.", "Đáp lại lời chúc: Thanks. You too! / Same to you.", "Ông Brown chúc kì nghỉ vui → cảm ơn và chúc lại.", ("Trả lời câu hỏi Do you …?", "Dùng khi đáp lại câu hỏi theo hướng phủ định.", "Đáp lại lời cảm ơn."), "Ông Brown: “Chúc bà nghỉ lễ vui!” – Bà Green: “Cảm ơn ông. Ông cũng vậy nhé!”"),
 mc(G, "Don't tell anyone our secret, ___?", "will you|do you|shall we|don't you", "Câu mệnh lệnh (kể cả phủ định) → đuôi will you.", "Don't tell … → will you.", ("Câu mệnh lệnh không dùng do you.", "shall we dùng với Let's.", "Câu mệnh lệnh không dùng don't you."), "Đừng kể bí mật của chúng ta cho ai nhé?"),
 mc(V, "It's warm in here. You can take ___ your coat.", "off|up|down|after", "take off: cởi ra; cất cánh.", "Trong phòng ấm → cởi áo khoác.", ("take up: bắt đầu một sở thích.", "take down: gỡ xuống, ghi lại.", "take after: giống (bố, mẹ)."), "Trong này ấm. Bạn cởi áo khoác ra đi."),
], """• động từ nối tiếp cùng thì. • asked if + lùi thì. • although. • where. • điều kiện loại 2. • illiterate. • suggest + V-ing. • You too! • câu mệnh lệnh → will you? • take off.""")

wfs = ([
 fw("Snow was falling ___ on the roofs. (SOFT)", "softly", "soft → softly (trạng từ): nhẹ nhàng.", "Bổ nghĩa cho động từ falling → trạng từ.", "Tuyết rơi nhẹ nhàng trên những mái nhà.", ["softly|ˈsɒftli|nhẹ nhàng"]),
 fw("My brother is ___ in the history of old coins. (INTEREST)", "interested", "be interested in: quan tâm, thích thú (tả người).", "is … in → interested.", "Anh trai tôi quan tâm đến lịch sử tiền xu cổ.", ["interested in|ˈɪntrəstɪd ɪn|quan tâm đến"]),
 fw("The brothers met again after a long ___. (SEPARATE)", "separation", "separate → separation (danh từ): sự xa cách.", "a long + danh từ → separation.", "Hai anh em gặp lại nhau sau một thời gian dài xa cách.", ["separation|ˌsepəˈreɪʃn|sự xa cách"]),
 fw("Short hair is ___ among young women this year. (FASHION)", "fashionable", "fashion → fashionable (tính từ): hợp thời trang.", "is + tính từ → fashionable.", "Năm nay tóc ngắn là mốt của phụ nữ trẻ.", ["fashionable|ˈfæʃnəbl|hợp thời trang"]),
 fw("The view of the bay was so ___ that we stood there for an hour. (IMPRESS)", "impressive", "impress → impressive (tính từ): ấn tượng.", "was so + tính từ + that → impressive.", "Cảnh vịnh ấn tượng đến nỗi chúng tôi đứng đó cả tiếng.", ["impressive|ɪmˈpresɪv|ấn tượng"]),
], """• động từ + trạng từ. • interested in. • a long + danh từ. • is + tính từ. • so + tính từ + that.""")

cl = ("""Travelling between Hanoi and Ho Chi Minh City {1} greatly from what it was a hundred years ago. In the past, the trip took many days by boat or on foot, {2} today you can fly there in about two hours.

People {3} travelled only for work, to visit family or to go to a festival. Now many go just for fun. About a hundred million people live in Vietnam, and motorbikes {4} most of the vehicles on its roads.

Some things have not changed. Travellers still carry gifts for their relatives, and families still wait at the gate to welcome them back {5} their home town. My grandfather says that the roads are better now, but the feeling of coming home is exactly the same.""", [
 ("differs|compares|becomes|follows", "differ from: khác với.", "differs greatly from.", ("compare with/to, không hợp nghĩa.", "become không đi với from.", "follow không đi với from.")),
 ("while|because|so that|unless", "while: trong khi (đối chiếu hai ý).", "Ngày xưa nhiều ngày, ngày nay hai giờ → while.", ("because nêu lí do.", "so that nêu mục đích.", "unless: trừ khi.")),
 ("traditionally|suddenly|nearly|completely", "traditionally: theo truyền thống, trước nay.", "Trước đây chỉ đi vì công việc, thăm gia đình, lễ hội.", ("suddenly: đột nhiên.", "nearly: gần như.", "completely: hoàn toàn, không hợp nghĩa.")),
 ("account for|make up for|look after|give up", "account for: chiếm (tỉ lệ).", "motorbikes account for most of the vehicles.", ("make up for: bù đắp cho.", "look after: chăm sóc.", "give up: từ bỏ.")),
 ("to|at|of|by", "welcome somebody back to + nơi chốn.", "welcome them back to their home town.", ("at không đi với welcome back + nơi trở về.", "of không hợp cấu trúc.", "by không hợp cấu trúc.")),
], """• differ from. • while: trong khi. • traditionally. • account for. • welcome sb back to.""",
"""Việc đi lại giữa Hà Nội và Thành phố Hồ Chí Minh {1} khác rất nhiều so với một trăm năm trước. Ngày xưa, chuyến đi mất nhiều ngày bằng thuyền hoặc đi bộ, {2} trong khi ngày nay bạn có thể bay đến đó trong khoảng hai giờ.

{3} Trước đây, người ta chỉ đi lại vì công việc, để thăm gia đình hoặc dự lễ hội. Bây giờ nhiều người đi chỉ để vui chơi. Khoảng một trăm triệu người sống ở Việt Nam, và xe máy {4} chiếm phần lớn số xe cộ trên đường.

Một số điều không thay đổi. Người đi xa vẫn mang quà về cho họ hàng, và gia đình vẫn đứng đợi ở cổng để chào đón họ trở {5} về quê. Ông tôi nói đường sá bây giờ tốt hơn, nhưng cảm giác được về nhà thì vẫn y như xưa.""")

reading = ("""Louis Braille was born in 1809 in a small town near Paris. His father made leather goods. When Louis was three, he was playing with one of his father's sharp tools and hurt his eye. The other eye became infected, and by the age of five he was completely blind.

At ten, Louis went to a special school in Paris. The school had only a few books for blind people. Their letters were large and raised, so students could feel them, but the books were heavy and reading was very slow. One day a soldier visited the school and showed the students a way of writing messages with raised dots, which soldiers could read in the dark. Louis thought the idea was excellent but too difficult, so he decided to make it simpler.

He worked on it in his free time for three years. By 1824, when he was only fifteen, he had finished a system that used no more than six dots for each letter. Other students loved it, but the school did not use it officially for many years. Louis became a teacher and a good musician, and he died in 1852 at the age of forty-three. Two years later, France finally accepted his system. Today, blind people all over the world read braille with their fingers.""", [
 ask("Why did Louis Braille become blind?", "He had an accident with a tool.|He was born blind.|He read too many books.|He was a soldier.", "Đọc đoạn 1.", "Đoạn 1: he was playing with one of his father's sharp tools and hurt his eye.", ("Ông bị mù từ năm lên năm.", "Bài không nói vậy.", "Người lính là người đến thăm trường."), "Vì sao Louis Braille bị mù? – Vì tai nạn với dụng cụ của bố."),
 ask("What was the problem with the books at the school?", "They were heavy and slow to read.|They had no letters.|They were too cheap.|They were written by soldiers.", "Tìm từ books ở đoạn 2.", "Đoạn 2: the books were heavy and reading was very slow.", ("Sách có chữ nổi, to.", "Bài không nói về giá.", "Người lính chỉ giới thiệu cách viết bằng chấm nổi."), "Sách ở trường có vấn đề gì? – Nặng và đọc rất chậm."),
 ask("The word “it” in “he decided to make it simpler” refers to ___.", "the soldier's way of writing|the school|a heavy book|his father's tool", "Đọc hai câu ngay trước.", "a way of writing messages with raised dots → it.", ("Trường học không hợp nghĩa.", "Sách không hợp nghĩa.", "Dụng cụ của bố ở đoạn 1."), "Từ “it” chỉ cách viết của người lính."),
 ask("How old was Louis when he finished his system?", "Fifteen.|Ten.|Five.|Forty-three.", "Tìm năm 1824 ở đoạn 3.", "Đoạn 3: By 1824, when he was only fifteen.", ("10 tuổi ông vào trường đặc biệt.", "5 tuổi ông bị mù hoàn toàn.", "43 tuổi ông qua đời."), "Louis bao nhiêu tuổi khi hoàn thành hệ thống chữ? – Mười lăm."),
 ask("Which of the following statements is NOT true?", "France accepted the system while Louis was alive.|Louis could play music well.|Each letter in his system uses up to six dots.|Louis was a teacher.", "Đối chiếu từng phương án với đoạn 3.", "Ông mất năm 1852, hai năm sau Pháp mới công nhận.", ("Đoạn 3: a good musician.", "Đoạn 3: no more than six dots for each letter.", "Đoạn 3: Louis became a teacher."), "Điều nào KHÔNG đúng? – Pháp công nhận hệ thống chữ khi Louis còn sống."),
], """Bài đọc là tiểu sử, kể theo trình tự thời gian. Chú ý các mốc năm và tuổi; có thể tính tuổi từ hai mốc năm.""",
"""Louis Braille sinh năm 1809 ở một thị trấn nhỏ gần Paris. Bố ông làm đồ da. Năm ba tuổi, Louis nghịch một dụng cụ sắc nhọn của bố và làm bị thương một mắt. Mắt kia bị nhiễm trùng, và đến năm tuổi ông bị mù hoàn toàn.

Mười tuổi, Louis vào học một trường đặc biệt ở Paris. Trường chỉ có vài cuốn sách cho người mù. Chữ trong sách to và nổi lên để học sinh sờ được, nhưng sách nặng và đọc rất chậm. Một hôm, có người lính đến thăm trường và cho học sinh xem cách viết thư bằng những chấm nổi, thứ mà binh lính có thể đọc trong bóng tối. Louis thấy ý tưởng rất hay nhưng quá khó, nên ông quyết định làm cho nó đơn giản hơn.

Ông làm việc này trong thời gian rảnh suốt ba năm. Đến năm 1824, khi mới mười lăm tuổi, ông hoàn thành hệ thống chỉ dùng tối đa sáu chấm cho mỗi chữ cái. Các học sinh khác rất thích, nhưng nhiều năm sau trường vẫn chưa chính thức dùng. Louis trở thành giáo viên và là một nhạc công giỏi; ông mất năm 1852 ở tuổi bốn mươi ba. Hai năm sau, nước Pháp cuối cùng cũng công nhận hệ thống của ông. Ngày nay, người khiếm thị trên khắp thế giới đọc chữ nổi braille bằng ngón tay.""")

rws = ([
 rw("It's two months since I last spoke to my cousin.", "I haven't", "{spoken|talked} to my cousin {for|in} {two|2} months", "It's + thời gian + since = haven't + V3 + for.", "since I last spoke → haven't spoken … for two months.", "Hai tháng rồi tôi chưa nói chuyện với em họ."),
 rw("“I will plant some roses here tomorrow,” said Mrs Ha.", "Mrs Ha said", "{that |}she would plant some roses there {the next day|the following day|the day after} || {that |}she will plant some roses here tomorrow", "Câu tường thuật: will → would, here → there, tomorrow → the next day.", "I will plant → she would plant.", "Bà Hà nói hôm sau bà sẽ trồng mấy cây hoa hồng ở đó."),
 rw("In spite of his old age, Mr Tu runs five kilometres every day.", "Although", "Mr Tu is {|very }old, he runs {five|5} kilometres every day || he is {|very }old, Mr Tu runs {five|5} kilometres every day", "In spite of + danh từ = Although + mệnh đề.", "his old age → he is old.", "Mặc dù đã già, ông Tư vẫn chạy năm ki-lô-mét mỗi ngày."),
 rw("I prefer reading at home to going to the cinema.", "I'd rather", "read at home than go to the cinema", "prefer V-ing to V-ing = would rather V than V.", "prefer reading to going → would rather read than go.", "Tôi thích đọc sách ở nhà hơn đi xem phim."),
 rw("“Why don't we grow some vegetables on the roof?” he said.", "He suggested", "growing some vegetables on the roof || {that |}{we|they} {should grow|grow|grew} some vegetables on the roof", "Why don't we + V? → suggested + V-ing.", "Why don't we grow → suggested growing.", "Anh ấy gợi ý trồng ít rau trên mái nhà."),
], """• haven't V3 for. • said + would; here → there. • Although + mệnh đề. • would rather V than V. • suggested + V-ing.""")

cues = ([
 cu("It / take / my mother / an hour / make / this cake / yesterday.", "It took my mother {an|one} hour to make this cake yesterday", "It takes + sb + thời gian + to V; yesterday → took.", "took my mother an hour to make.", "Hôm qua mẹ tôi mất một tiếng để làm chiếc bánh này."),
 cu("It / not / safe / ride / a bicycle / without / lights / at night.", "It {is not|isn't} safe to ride a bicycle without lights at night || It's not safe to ride a bicycle without lights at night", "It is (not) + tính từ + to V.", "is not safe to ride.", "Đi xe đạp ban đêm không có đèn thì không an toàn."),
 cu("A new park / open / in our town / next spring.", "A new park {will be|is going to be} opened in our town next spring || A new park {will open|is going to open|is opening|is being opened} in our town next spring", "next spring → tương lai; bị động will be + V3.", "will be opened.", "Mùa xuân tới một công viên mới sẽ được mở ở thị trấn tôi."),
 cu("If / it / be / sunny / tomorrow, / we / dry / the rice / the yard.", "If {it is|it's} sunny tomorrow, {we will|we'll} dry the rice in the yard", "Câu điều kiện loại 1: If + hiện tại đơn, will + V.", "is; will dry.", "Nếu mai trời nắng, chúng tôi sẽ phơi thóc ở sân."),
 cu("He / not / do / exercise / regularly, / so / he / often / feel / tired.", "He {does not|doesn't} do exercise regularly, so he often feels tired || He {did not|didn't} do exercise regularly, so he often felt tired", "do exercise: tập thể dục; so + kết quả.", "doesn't do exercise; often feels tired.", "Anh ấy không tập thể dục đều đặn nên thường thấy mệt."),
], """• It took sb … to V. • It is not safe to V. • will be V3. • điều kiện loại 1. • so + kết quả.""")

build(20, Y20, phon, mcq, wfs, cl, reading, rws, cues)
