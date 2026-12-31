from kit9 import *

mcq = ([
 mc(G, "Grandpa put a net over the pond ___ the ducklings from being eaten.", "to prevent|so that prevent|in order prevent|for preventing of", "to V chỉ mục đích; prevent … from.", "→ to prevent.", ("so that + mệnh đề.", "Thiếu to.", "Sai cấu trúc."), "Ông giăng lưới trên ao để vịt con không bị ăn thịt."),
 mc(G, "___ your map, we would still be walking round in circles.", "But for|Apart|Except|As for", "But for + N, would …: nếu không có.", "→ But for your map.", ("apart cần from.", "except: ngoại trừ.", "as for: còn về."), "Nếu không có bản đồ của bạn thì chúng tôi vẫn đang đi lòng vòng."),
 mc(G, "Neither the teacher nor the pupils ___ the answer to the riddle.", "know|knows|is knowing|has known", "Neither A nor B: động từ chia theo B.", "the pupils → know.", ("Chia theo chủ ngữ gần nhất, số nhiều.", "know không dùng tiếp diễn.", "Phải là have."), "Cả giáo viên lẫn học sinh đều không biết lời giải câu đố."),
 mc(G, "___ arriving at the airport, she found that her passport was at home.", "On|At|During|With", "On + V-ing: ngay khi.", "→ On arriving.", ("Không nói at arriving.", "during + danh từ.", "Không hợp nghĩa."), "Vừa tới sân bay, cô phát hiện hộ chiếu để ở nhà."),
 mc(G, "He gave me a ___ watch for my birthday.", "beautiful old Swiss|Swiss old beautiful|old beautiful Swiss|Swiss beautiful old", "Trật tự tính từ: ý kiến – tuổi – xuất xứ.", "→ beautiful old Swiss watch.", ("Sai trật tự.", "Ý kiến đứng trước tuổi.", "Sai trật tự."), "Anh ấy tặng tôi một chiếc đồng hồ Thụy Sĩ cũ rất đẹp nhân dịp sinh nhật."),
 mc(G, "That was ___ ride of my life. I kept my eyes shut the whole time.", "the most frightening|the most frightened|more frightening|most frightened", "So sánh nhất; vật gây cảm xúc → -ing.", "→ the most frightening ride.", ("-ed tả người.", "Thiếu so sánh nhất với of my life.", "Thiếu the, sai -ed."), "Đó là chuyến đi đáng sợ nhất đời tôi. Tôi nhắm mắt suốt."),
 mc(V, "A good night's sleep can ___ all the difference before an exam.", "make|do|give|take", "make a/all the difference: tạo khác biệt.", "→ make all the difference.", ("Không nói do the difference.", "Không nói give the difference.", "Không nói take the difference."), "Một giấc ngủ ngon có thể tạo nên khác biệt lớn trước kì thi."),
 mc(V, "I've got a driving test today. Keep your ___ crossed for me!", "fingers|hands|toes and|arms", "keep one's fingers crossed: cầu chúc may mắn.", "Thành ngữ → fingers.", ("Không có thành ngữ này.", "Sai cụm từ.", "arms crossed: khoanh tay."), "Hôm nay mình thi lái xe. Chúc mình may mắn nhé!"),
 mc(V, "Many frogs are in danger of ___ because their ponds are drying up.", "extinction|extinct|extinguish|existing", "in danger of + danh từ: extinction (sự tuyệt chủng).", "→ in danger of extinction.", ("Tính từ.", "extinguish: dập lửa.", "existing: đang tồn tại, ngược nghĩa."), "Nhiều loài ếch có nguy cơ tuyệt chủng vì ao của chúng đang cạn.", ["extinction|ɪkˈstɪŋkʃn|sự tuyệt chủng"]),
 mc(V, "She was a clever pupil, but she never really fulfilled her ___.", "potential|possible|power of|probability", "fulfil one's potential: phát huy hết tiềm năng.", "→ potential.", ("possible là tính từ.", "Sai cụm từ.", "probability: xác suất."), "Cô là một học sinh thông minh, nhưng chưa bao giờ thật sự phát huy hết tiềm năng.", ["potential|pəˈtenʃl|tiềm năng"]),
 mc(V, "His handwriting is completely ___; even he can't read it.", "illegible|eligible|invisible of|unread", "illegible: không đọc nổi (chữ viết).", "even he can't read it → illegible.", ("eligible: đủ điều kiện.", "Thừa of.", "unread: chưa được đọc."), "Chữ viết của anh ấy không tài nào đọc nổi; ngay cả anh cũng không đọc được.", ["illegible|ɪˈledʒəbl|không đọc nổi"]),
 mc(C, "“I'll pay for lunch.” – “___ You paid last time.”", "No, this is on me.|No, it's on you.|No, don't mention it.|No, I'm on it lunch.", "This is on me: để tôi trả.", "You paid last time → lần này tôi trả.", ("it's on you: bạn trả, ngược nghĩa.", "Đáp lại lời cảm ơn.", "Sai ngữ pháp."), "“Để tớ trả tiền bữa trưa.” – “Không, bữa này tớ mời. Lần trước cậu trả rồi.”"),
], """• to prevent … from. • But for + N. • Neither … nor + V theo chủ ngữ gần. • On V-ing. • trật tự tính từ. • the most frightening. • make all the difference; fingers crossed; extinction; fulfil one's potential; illegible; This is on me.""")

wfs = ([
 fw("Our manager is quite ___: if she doesn't like your work, she tells you. (SPEAK)", "outspoken", "speak → outspoken: thẳng thắn.", "quite + tính từ.", "Quản lí của chúng tôi khá thẳng thắn: không thích việc bạn làm là chị nói ngay.", ["outspoken|aʊtˈspəʊkən|thẳng thắn"]),
 fw("After ten years of ___, he walked out of the gate a free man. (PRISON)", "imprisonment", "prison → imprison → imprisonment: sự bỏ tù.", "years of + danh từ.", "Sau mười năm tù, ông bước ra khỏi cổng là một người tự do.", ["imprisonment|ɪmˈprɪznmənt|sự bỏ tù"]),
 fw("The telephone was ___ because nobody had paid the bill. (CONNECT)", "disconnected", "connect → disconnect: cắt, ngắt.", "was + V3; không trả tiền → bị cắt.", "Điện thoại bị cắt vì không ai trả tiền.", ["disconnect|ˌdɪskəˈnekt|ngắt kết nối"]),
 fw("Close your eyes and ___ a quiet beach. (VISUAL)", "visualize|visualise", "visual → visualize: hình dung.", "Câu mệnh lệnh → động từ nguyên mẫu.", "Hãy nhắm mắt và hình dung một bãi biển yên tĩnh.", ["visualize|ˈvɪʒuəlaɪz|hình dung"]),
 fw("The coach had a ___ on the mountain road, and we walked the last mile. (BREAK)", "breakdown", "break → breakdown: sự hỏng xe.", "had a + danh từ.", "Xe khách bị hỏng trên đường núi, và chúng tôi đi bộ dặm cuối.", ["breakdown|ˈbreɪkdaʊn|sự hỏng hóc"]),
 fw("The hotel was dirty because of the ___ of its manager. (COMPETENT)", "incompetence|incompetency", "competent → incompetent → incompetence: sự kém cỏi.", "the … of → danh từ; bẩn → phủ định.", "Khách sạn bẩn vì người quản lí kém cỏi.", ["incompetence|ɪnˈkɒmpɪtəns|sự kém cỏi"]),
 fw("Lan is very ___; she even got Dad to join the choir. (PERSUADE)", "persuasive", "persuade → persuasive: có sức thuyết phục.", "very + tính từ.", "Lan rất có tài thuyết phục; bạn ấy còn khiến bố tham gia dàn hợp xướng.", ["persuasive|pəˈsweɪsɪv|có sức thuyết phục"]),
 fw("If everybody drives to work, traffic jams are ___. (AVOID)", "unavoidable", "avoid → avoidable → unavoidable: không tránh khỏi.", "are + tính từ; ai cũng lái xe → không tránh được.", "Nếu ai cũng lái xe đi làm thì tắc đường là không tránh khỏi.", ["unavoidable|ˌʌnəˈvɔɪdəbl|không tránh khỏi"]),
], """• outspoken, persuasive, unavoidable. • imprisonment, breakdown, incompetence. • disconnected, visualize.""")

errors = ([
 fix("Never before [has] so many people visited our village.", "have", "Đảo ngữ: động từ chia theo so many people.", "→ have so many people visited.", "Chưa bao giờ có nhiều người đến thăm làng tôi như vậy."),
 fix("The two rooms are the same size, but they are [different] decorated.", "differently", "Bổ nghĩa cho decorated → trạng từ.", "→ differently decorated.", "Hai căn phòng cùng cỡ nhưng được trang trí khác nhau."),
 fix("The higher we climbed, the [cold] it became.", "colder", "The + so sánh hơn, the + so sánh hơn.", "→ the colder.", "Càng lên cao trời càng lạnh."),
 fix("It was not until 1994 [when] our street got electric lights.", "that", "It was not until … that.", "→ that.", "Mãi đến năm 1994, phố tôi mới có đèn điện."),
 fix("Do you have any difficulty [for] reading small letters?", "in|with", "difficulty (in) V-ing / with.", "→ difficulty in reading.", "Bạn có gặp khó khăn khi đọc chữ nhỏ không?"),
], """• Never before have so many people. • differently decorated. • The higher …, the colder. • It was not until … that. • difficulty in V-ing.""")

preps = ([
 pp("Pocket money hasn't kept up ___ the price of ice cream.", "with", "keep up with: theo kịp.", "→ kept up with.", "Tiền tiêu vặt không theo kịp giá kem."),
 pp("The zoo is ___ threat of closure unless it finds more money.", "under", "under threat of: bị đe dọa.", "→ under threat.", "Sở thú có nguy cơ đóng cửa nếu không tìm thêm được tiền."),
 pp("What lesson can we draw ___ this story?", "from", "draw a lesson/conclusion from: rút ra từ.", "→ draw … from.", "Chúng ta rút ra được bài học gì từ câu chuyện này?"),
 pp("A good hat protects you ___ the sun.", "from|against", "protect somebody from/against.", "→ protects you from.", "Một chiếc mũ tốt bảo vệ bạn khỏi nắng."),
 pp("Mr Quang was brought ___ by his two aunts in Hue.", "up", "bring up: nuôi dưỡng.", "→ brought up.", "Chú Quang được hai người cô ở Huế nuôi lớn."),
], """• keep up with; under threat of; draw … from; protect from/against; bring up.""")

cl = ("Đọc bài về lịch sử của quần jean và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""The most popular trousers in the world were invented {1} a woman was tired of mending. Her husband was a big man who cut wood in Nevada, and his pockets were always tearing. In 1870 she went to a tailor called Jacob Davis and asked him to make a pair that would not fall {2}.

Davis had some strong cloth on his table and some small copper rivets, {3} he used for horse blankets. On a sudden idea, he put a rivet at each corner of the pockets. The trousers did {4} tear. Soon other workmen wanted them, and in eighteen months he had sold two hundred pairs.

He was afraid that somebody would steal his idea, but he could not {5} to pay for a patent. So he wrote to the man who sold him the cloth, a shopkeeper in San Francisco called Levi Strauss, and suggested that they {6} the cost and the profits. The patent was given to both men on the twentieth of May 1873.

At first the trousers were only for work. Film cowboys made them look romantic, and in the 1950s teenagers wore them to {7} their parents. Some schools would not let them in. These days presidents wear jeans, and people pay extra for a pair with holes in it. One can only wonder {8} the woodcutter's wife would say.""",
[
 ("because|although|so that|until", "because: vì.", "Vì mệt mỏi với việc vá → because.", ("although: mặc dù.", "so that: để cho.", "until: cho tới khi.")),
 ("apart|part|away of|aside of", "fall apart: rách bung, vỡ tung.", "→ would not fall apart.", ("part là danh từ/động từ khác.", "Sai cụm từ.", "Sai cụm từ.")),
 ("which|that|what|whose", "Mệnh đề quan hệ sau dấu phẩy.", "→ rivets, which he used.", ("that không đứng sau dấu phẩy.", "what không thay cho danh từ đứng trước.", "whose chỉ sở hữu.")),
 ("not|no|never been|nothing", "did not + V.", "→ did not tear.", ("no đứng trước danh từ.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("afford|spend|cost|allow", "can't afford to V: không đủ tiền.", "→ could not afford to pay.", ("spend money on.", "cost: có giá.", "allow somebody to V.")),
 ("share|divide up of|spare|part", "share the cost: chia sẻ chi phí.", "→ share the cost and the profits.", ("Sai cụm từ.", "spare: để dành, tha.", "part: chia tay.")),
 ("annoy|angry|annoying|bored", "to + V: để chọc tức.", "→ to annoy their parents.", ("Tính từ.", "Tính từ/V-ing.", "Tính từ.")),
 ("what|that|which one|if", "wonder what + S + V: tự hỏi … gì.", "say cần tân ngữ → what.", ("wonder không đi với that ở nghĩa này.", "Không hợp nghĩa.", "say sẽ thiếu tân ngữ.")),
],
"""• because; fall apart; , which; did not; afford to V; share the cost; to annoy; wonder what.""",
"""{1}Chiếc quần được ưa chuộng nhất thế giới ra đời vì một người phụ nữ đã chán vá đồ. Chồng bà là một người to lớn làm nghề đốn gỗ ở Nevada, và túi quần ông lúc nào cũng rách. {2}Năm 1870, bà đến gặp người thợ may tên Jacob Davis và nhờ ông may một chiếc không bị bung ra.

{3}Trên bàn Davis có ít vải bền và vài chiếc đinh tán nhỏ bằng đồng mà ông dùng cho chăn ngựa. Ông chợt nảy ra ý tưởng và đóng đinh tán vào mỗi góc túi. {4}Chiếc quần không rách. Chẳng bao lâu, những người thợ khác cũng muốn có, và trong mười tám tháng ông đã bán được hai trăm chiếc.

{5}Ông sợ có người đánh cắp ý tưởng, nhưng ông không đủ tiền trả cho bằng sáng chế. {6}Vì vậy ông viết thư cho người bán vải cho mình, một chủ tiệm ở San Francisco tên Levi Strauss, và đề nghị hai người cùng chia chi phí và lợi nhuận. Bằng sáng chế được trao cho cả hai vào ngày 20 tháng Năm năm 1873.

Lúc đầu chiếc quần chỉ dùng khi làm việc. {7}Các chàng cao bồi trên phim khiến nó trông lãng mạn, và vào những năm 1950 thanh thiếu niên mặc nó để chọc tức bố mẹ. Một số trường không cho các em mặc quần này vào. Ngày nay tổng thống cũng mặc quần jean, và người ta trả thêm tiền để mua chiếc có lỗ thủng. {8}Chẳng biết bà vợ của người đốn gỗ sẽ nói gì.""")

reading = ("Đọc bài về những người giao cơm trưa ở Mumbai và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""At half past eleven the train pulls into Churchgate Station in Mumbai, and a man in a white cap jumps off with forty lunches on his head. He is a dabbawala, which means a person who carries boxes. There are about five thousand of them in the city, and every working day they deliver something like two hundred thousand home-cooked meals to people in offices.

The system began around 1890, when a banker wanted to eat food from his own kitchen and paid a man to bring it. It is still based on the same simple idea. Office workers leave home very early, before lunch is ready. Later in the morning a dabbawala calls at the house, takes the metal box and rides to the station on a bicycle. There the boxes are sorted, put on a train, sorted again, and carried by cart, bicycle or head to the right desk. After lunch the empty box makes the whole journey in the other direction.

One box may pass through the hands of six different men, yet mistakes are rare. You might expect to find computers behind all this. There are none. On the lid of each box there are a few painted letters, numbers and colours, which show the station where it starts, the station where it must get off, the building and the floor. Many of the men left school early, and the code was invented so that nobody would need to read an address.

Business schools send their students to learn from them. When Prince Charles visited the city and asked to meet some dabbawalas, they were pleased to accept, but they explained that he would have to fit in with their timetable. They could not be late with the lunches. He came to the station and talked to them for twenty minutes.

I once asked an old dabbawala whether he worried about the new companies that bring restaurant food to your door when you touch your phone. He thought about it while he tied up his boxes. "They bring what you order," he said. "We bring what your mother thinks you should eat." Then he looked at the station clock and ran.""",
[
 ask("Why do office workers need the dabbawalas?", "Their lunch isn't ready when they go to work.|There are no restaurants near their offices.|They are not allowed to bring food on the train.|They forget their lunch boxes.", "Tìm ý: “Office workers leave home very early, before lunch is ready.”", "Đi làm sớm, cơm chưa nấu xong.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao dân văn phòng cần dabbawala? – Khi họ đi làm, bữa trưa chưa nấu xong."),
 ask("What happens to the boxes after lunch?", "They are taken back to the homes.|They are washed at the station.|They are kept in the office.|They are thrown away.", "Tìm ý: “the empty box makes the whole journey in the other direction”.", "Hộp rỗng quay về nhà.", ("Bài không nói vậy.", "Hộp đi ngược trở lại.", "Hộp bằng kim loại, dùng lại."), "Sau bữa trưa, những chiếc hộp đi đâu? – Được mang trả về nhà."),
 ask("What is special about the marks on the lids?", "They can be understood by men who can't read well.|They are changed every day.|They are read by a computer.|They show the name of the cook.", "Tìm ý: “the code was invented so that nobody would need to read an address”.", "Kí hiệu dành cho người ít chữ.", ("Bài không nói vậy.", "“There are none.”", "Kí hiệu chỉ ga, tòa nhà, tầng."), "Kí hiệu trên nắp hộp có gì đặc biệt? – Người không đọc thạo cũng hiểu được."),
 ask("What does the story about Prince Charles show?", "The men put their work first.|The men were not interested in him.|He had ordered a lunch.|He was late for the meeting.", "Tìm ý: “They could not be late with the lunches.”", "Công việc được đặt lên hàng đầu.", ("“they were pleased to accept”", "Bài không nói vậy.", "Bài không nói vậy."), "Câu chuyện về Thái tử Charles cho thấy điều gì? – Họ đặt công việc lên trên hết."),
 ask("What does the old man think about the new companies?", "They can't give people the same thing as he does.|They will soon take his job.|Their food is too expensive.|They are faster than the trains.", "Suy luận: “We bring what your mother thinks you should eat.”", "Đồ ăn nhà nấu không thể thay thế.", ("Bài không cho thấy ông lo lắng.", "Bài không nói vậy.", "Bài không nói vậy."), "Ông già nghĩ gì về các công ti mới? – Họ không thể mang tới thứ mà ông mang tới."),
], """• deliver: giao hàng. • sort: phân loại. • cart: xe kéo. • lid: nắp. • code: mã, kí hiệu. • timetable: lịch, thời gian biểu. • order: đặt hàng.
Mẹo làm bài: câu nói trực tiếp cuối bài thường là chỗ thể hiện thái độ của nhân vật.""",
"""Mười một rưỡi, đoàn tàu vào ga Churchgate ở Mumbai, và một người đội mũ trắng nhảy xuống với bốn mươi suất ăn trưa trên đầu. Ông là một dabbawala, nghĩa là người mang hộp. Thành phố có khoảng năm nghìn người như thế, và mỗi ngày làm việc họ giao chừng hai trăm nghìn bữa cơm nhà nấu tới những người làm văn phòng.

Hệ thống này bắt đầu khoảng năm 1890, khi một ông chủ ngân hàng muốn ăn đồ từ chính bếp nhà mình và trả tiền cho một người mang tới. Đến nay nó vẫn dựa trên ý tưởng đơn giản ấy. Dân văn phòng rời nhà rất sớm, trước khi bữa trưa nấu xong. Muộn hơn trong buổi sáng, một dabbawala ghé nhà, lấy chiếc hộp kim loại rồi đạp xe ra ga. Ở đó các hộp được phân loại, đưa lên tàu, phân loại lần nữa, rồi được chở bằng xe kéo, xe đạp hoặc đội đầu tới đúng bàn làm việc. Sau bữa trưa, chiếc hộp rỗng đi lại toàn bộ hành trình theo chiều ngược lại.

Một chiếc hộp có thể qua tay sáu người khác nhau, vậy mà hiếm khi nhầm. Bạn có thể nghĩ phía sau phải có máy tính. Không có chiếc nào. Trên nắp mỗi hộp có vài chữ cái, con số và màu sơn, cho biết ga đi, ga đến, tòa nhà và tầng. Nhiều người trong số họ nghỉ học sớm, và bộ kí hiệu được nghĩ ra để không ai phải đọc địa chỉ.

Các trường kinh doanh cử sinh viên tới học hỏi họ. Khi Thái tử Charles thăm thành phố và ngỏ ý muốn gặp vài dabbawala, họ vui vẻ nhận lời, nhưng giải thích rằng ông phải theo lịch của họ. Họ không thể giao cơm trễ. Ông đến nhà ga và nói chuyện với họ hai mươi phút.

Có lần tôi hỏi một dabbawala già xem ông có lo về những công ti mới, chỉ cần chạm vào điện thoại là họ mang đồ ăn nhà hàng tới tận cửa không. Ông vừa nghĩ vừa buộc các hộp lại. "Họ mang tới thứ anh đặt," ông nói. "Chúng tôi mang tới thứ mà mẹ anh nghĩ anh nên ăn." Rồi ông nhìn đồng hồ nhà ga và chạy đi.""")

op = ("Đọc bài về lần đầu thắt cà vạt và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""I was chosen to speak at the school's fiftieth birthday, and Mum said that I would have to wear a tie. I had never worn {1} before. Nor, it turned {2}, did anybody in my family know how to tie it.

Dad had one in his cupboard. He had worn it at his wedding, but his uncle had tied it {3} him, and he had kept it tied, like a rope, for sixteen years. We looked {4} it. Nobody dared to undo it.

In the end I went next {5} to Mr Khanh. He is eighty-four, and he used {6} work in a bank. He undid the knot in one second. Then he stood behind me in front of the mirror and did it slowly, saying the steps aloud, {7} over left, under, up and through.

I did it wrong eleven times. He did not laugh once. He only said that his son had needed twenty.

The speech lasted four minutes, and I do not think that anybody noticed my tie. But Mr Khanh had come to listen. He was sitting in the front row in a grey suit, and when I looked at him, he touched his collar very lightly, {8} if to say, “It's perfect.\"""",
[
 ("one|ties", "one thay cho a tie.", "→ never worn one before."),
 ("out", "it turned out: hóa ra.", "→ it turned out."),
 ("for", "do something for somebody: làm giúp ai.", "→ tied it for him."),
 ("at", "look at: nhìn.", "→ looked at it."),
 ("door", "next door: nhà bên cạnh.", "→ went next door."),
 ("to", "used to V: trước đây từng.", "→ used to work."),
 ("right", "right over left: phải đè lên trái.", "Đối với left → right."),
 ("as", "as if to say: như muốn nói.", "→ as if to say."),
],
"""• never worn one; it turned out; for him; look at; next door; used to; right over left; as if to say.""",
"""Tôi được chọn phát biểu trong lễ kỉ niệm năm mươi năm thành lập trường, và mẹ nói tôi sẽ phải thắt cà vạt. {1}Trước đó tôi chưa từng đeo cái nào. {2}Mà hóa ra nhà tôi cũng chẳng ai biết thắt.

Bố có một chiếc trong tủ. {3}Bố đeo nó hôm cưới, nhưng ông chú đã thắt giúp bố, và bố để nguyên nút như sợi thừng suốt mười sáu năm. {4}Chúng tôi nhìn nó. Không ai dám tháo ra.

{5}Cuối cùng tôi sang nhà bên cạnh gặp ông Khánh. {6}Ông tám mươi tư tuổi, trước đây từng làm ở ngân hàng. Ông tháo nút trong một giây. {7}Rồi ông đứng sau tôi trước gương và làm thật chậm, vừa làm vừa đọc to từng bước: phải đè lên trái, luồn xuống, vòng lên rồi xuyên qua.

Tôi làm sai mười một lần. Ông không cười lần nào. Ông chỉ nói rằng con trai ông phải mất hai mươi lần.

Bài phát biểu kéo dài bốn phút, và tôi không nghĩ có ai để ý cà vạt của tôi. Nhưng ông Khánh đã đến nghe. {8}Ông ngồi hàng đầu trong bộ vét xám, và khi tôi nhìn ông, ông chạm rất nhẹ vào cổ áo, như muốn nói: "Hoàn hảo.\"""")

rws = ([
 re_("Please don't sit on that chair. → Would you mind ___ on that chair?", ["not sitting"], "Would you mind (not) V-ing?", "→ not sitting.", "Bạn vui lòng đừng ngồi lên cái ghế đó nhé?"),
 re_("Everybody was relieved when the dog came home. → To ___, the dog came home.", ["everybody's relief", "the relief of everybody", "the relief of everyone", "everyone's relief"], "To somebody's relief: ai cũng nhẹ nhõm.", "relieved → relief.", "Ai cũng nhẹ nhõm khi con chó trở về."),
 re_("When he was asked about the broken window, Duy went red. → On ___ about the broken window, Duy went red.", ["being asked"], "On being V3: khi được/bị.", "→ being asked.", "Khi bị hỏi về cửa sổ vỡ, Duy đỏ mặt."),
 re_("As I get older, I need less sleep. → The older I get, ___ sleep I need.", ["the less"], "The + so sánh hơn, the + so sánh hơn.", "→ the less sleep.", "Càng lớn tuổi, tôi càng cần ít ngủ."),
 re_("She stopped singing because her voice was weak. → If her voice ___, she wouldn't have stopped singing.", ["hadn't been weak", "weren't weak", "wasn't weak", "were not weak", "was not weak", "had not been weak", "had been stronger", "had been strong", "had not been so weak", "hadn't been so weak"], "Điều kiện loại 3.", "→ hadn't been weak.", "Nếu giọng cô không yếu thì cô đã không thôi hát."),
 re_("Visitors must keep to the path. → It is essential ___ to the path.", ["that visitors keep", "that visitors should keep", "for visitors to keep", "visitors keep"], "It is essential that S V / for S to V.", "→ that visitors keep.", "Khách tham quan nhất thiết phải đi đúng lối."),
], """• Would you mind not V-ing. • To everybody's relief. • On being asked. • The older …, the less. • If … hadn't been. • It is essential that S V.""")

kws = ([
 key("The rain started just after we had put up the tent. (HARDLY) → ___ put up the tent when the rain started.", ["Hardly had we"], "Hardly had S V3 when.", "→ Hardly had we.", "Chúng tôi vừa dựng lều xong thì trời mưa."),
 key("Although he ran all the way, Khang missed the train. (SPITE) → In ___ all the way, Khang missed the train.", ["spite of running", "spite of the fact that he ran", "spite of the fact that he had run", "spite of having run"], "in spite of V-ing: mặc dù.", "→ spite of running.", "Dù chạy suốt quãng đường, Khang vẫn lỡ tàu."),
 key("My sister said that I had broken the vase. (BLAMED) → My sister ___ the vase.", ["blamed me for breaking", "blamed me for having broken"], "blame somebody for V-ing.", "→ blamed me for breaking.", "Chị tôi đổ lỗi cho tôi làm vỡ bình hoa."),
 key("Aunt Nga doesn't plan to sell her shop. (INTENTION) → Aunt Nga ___ her shop.", ["has no intention of selling", "doesn't have any intention of selling", "does not have any intention of selling"], "have no intention of V-ing.", "→ has no intention of selling.", "Cô Nga không có ý định bán cửa hàng."),
 key("We'll probably see some dolphins on the trip. (LIKELY) → We ___ some dolphins on the trip.", ["are likely to see", "will likely see", "'ll likely see", "will most likely see", "are quite likely to see", "are very likely to see", "will be likely to see", "'re likely to see"], "be likely to V: có khả năng.", "→ are likely to see.", "Có khả năng chúng ta sẽ thấy cá heo trong chuyến đi."),
], """• Hardly had … when. • in spite of V-ing. • blame somebody for V-ing. • have no intention of V-ing. • be likely to V.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Megan phỏng vấn thầy Harding cho tạp chí của trường. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Megan: Mr Harding, thank you for talking to the school magazine. You're leaving us this summer after thirty years. How do you feel?
Mr Harding: A little sad, and very hungry. I was told that there would be biscuits.
Megan: They're coming! Did you always want to be a science teacher?
Mr Harding: No, I wanted to be a magician. I still do the trick with the egg and the bottle. That's science, but don't tell the little ones.
Megan: What's changed most since you started?
Mr Harding: People say the computers. For me, it's the questions. Children used to be afraid to ask. Now they never stop, and I love it.
Megan: What was your worst day here?
Mr Harding: The day I set the curtains on fire. I was teaching a lesson about safety.
Megan: Oh no! Was anybody hurt?
Mr Harding: Only my eyebrows. They came back in a month.
Megan: And what are you going to do now?
Mr Harding: My wife thinks that I'm going to paint the house. In fact I've bought a small boat. I'll tell her on Friday.
Megan: But the magazine comes out on Wednesday, sir.
Mr Harding: Ah. Then I'd better go home early today.""",
[
 lq("What did Mr Harding want to be when he was young?", "A magician|A sailor|A scientist|A cook", "“No, I wanted to be a magician.”", ("Thầy chỉ mới mua thuyền.", "Megan hỏi về nghề dạy khoa học, thầy trả lời No.", "Bài không nói vậy."), "Hồi trẻ thầy Harding muốn làm gì? – Ảo thuật gia."),
 lq("What does he think is the biggest change at the school?", "Pupils ask more questions.|There are more computers.|The lessons are shorter.|Children are more afraid.", "“For me, it's the questions. Children used to be afraid to ask. Now they never stop”", ("Đó là ý của người khác.", "Bài không nói vậy.", "Ngược lại: trước đây mới sợ."), "Theo thầy, thay đổi lớn nhất là gì? – Học sinh hỏi nhiều hơn."),
 lq("What happened on his worst day?", "He started a fire.|He lost his glasses.|A pupil was hurt.|He broke a bottle.", "“The day I set the curtains on fire.”", ("Bài không nói vậy.", "“Only my eyebrows.”", "Cái chai ở trong trò ảo thuật."), "Chuyện gì xảy ra vào ngày tệ nhất của thầy? – Thầy gây ra đám cháy."),
 lq("What does his wife expect him to do?", "Paint the house|Buy a boat|Write a book|Go on teaching", "“My wife thinks that I'm going to paint the house.”", ("Đó là bí mật của thầy.", "Bài không nói vậy.", "Thầy sắp nghỉ."), "Vợ thầy nghĩ thầy sẽ làm gì? – Sơn nhà."),
 lq("Why does Mr Harding decide to go home early?", "To tell his wife the truth before she reads it|To finish painting|To fetch some biscuits|To write for the magazine", "“But the magazine comes out on Wednesday, sir.” – “Then I'd better go home early today.”", ("Bài không nói vậy.", "Bánh quy sắp được mang tới.", "Bài do Megan viết."), "Vì sao thầy quyết định về sớm? – Để nói thật với vợ trước khi cô đọc báo."),
], """• magician: ảo thuật gia. • trick: trò ảo thuật. • curtain: rèm cửa. • safety: an toàn. • eyebrow: lông mày. • come out: (báo) phát hành.
Mẹo làm bài: “My wife thinks … In fact …” phân biệt điều người khác nghĩ và sự thật.""")

lb = ("Nghe và điền từ", "Em sẽ nghe Kevin đến một trung tâm giới thiệu việc làm. Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Sophie: Good afternoon. Quick Jobs. Please sit down. What kind of work are you looking for?
Kevin: Anything, really, but only for the summer. I'm a student.
Sophie: What are you studying?
Kevin: History, in my second year.
Sophie: And have you had a job before?
Kevin: Yes. I was a waiter in a pizza restaurant. I left after six weeks.
Sophie: Why did you leave?
Kevin: I ate too much pizza.
Sophie: I see. Can you drive?
Kevin: No, but I can ride a horse. My parents have a farm.
Sophie: That's interesting. Let me look. There's a job at a summer camp, looking after ponies. It's by a lake.
Kevin: That sounds wonderful! What's the pay?
Sophie: Nine pounds an hour, and a free tent to sleep in.
Kevin: And when would I start?
Sophie: On the fifth of July. Can you give me your phone number?
Kevin: My phone fell into a pizza oven. Can I give you my mother's?
Sophie: Of course. And Kevin, there's no pizza at the camp.
Kevin: Thank goodness.""",
[
 ln("Subject at university: ___", "history", "“History, in my second year.”", "Ngành học: lịch sử."),
 ln("Last job: ___ in a pizza restaurant", "waiter", "“I was a waiter in a pizza restaurant.”", "Công việc trước: bồi bàn ở quán pizza."),
 ln("He can't drive, but he can ride a ___.", "horse", "“I can ride a horse”", "Cậu không biết lái xe nhưng biết cưỡi ngựa."),
 ln("New job: at a summer camp near a ___", "lake", "“There's a job at a summer camp … It's by a lake.”", "Việc mới: ở một trại hè gần hồ."),
 ln("Pay: £___ an hour", "9|nine", "“Nine pounds an hour”", "Lương: 9 bảng một giờ."),
 ln("Starting date: 5th ___", "July", "“On the fifth of July.”", "Ngày bắt đầu: 5 tháng Bảy."),
], """• waiter: bồi bàn. • pony: ngựa nhỏ. • summer camp: trại hè. • pay: tiền lương. • tent: lều. • oven: lò nướng.
Mẹo làm bài: by a lake trong bài nghe được viết thành near a ___ trong phiếu.""")

build(56, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
