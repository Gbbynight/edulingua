from kit10 import *
seed(15)

phon = ([
 p("w**or**k|wɜːk|ɜː|làm việc", "sp**or**t|spɔːt|ɔː|thể thao", "m**or**ning|ˈmɔːnɪŋ|ɔː|buổi sáng", "f**or**ty|ˈfɔːti|ɔː|bốn mươi"),
 p("gr**a**ss|ɡrɑːs|ɑː|cỏ", "pl**a**stic|ˈplæstɪk|æ|nhựa", "h**a**bit|ˈhæbɪt|æ|thói quen", "tr**a**ffic|ˈtræfɪk|æ|giao thông"),
 p("g**i**ve|ɡɪv|ɪ|cho", "s**i**lent|ˈsaɪlənt|aɪ|im lặng", "p**i**lot|ˈpaɪlət|aɪ|phi công", "sm**i**le|smaɪl|aɪ|mỉm cười"),
 p("plea**s**e|pliːz|z|làm ơn", "ca**s**e|keɪs|s|trường hợp", "promi**s**e|ˈprɒmɪs|s|lời hứa", "ba**s**e|beɪs|s|cơ sở, đáy"),
 p("han**d**some|ˈhænsəm|âm câm|đẹp trai", "**d**esert|ˈdezət|d|sa mạc", "me**d**al|ˈmedl|d|huy chương", "or**d**er|ˈɔːdə|d|trật tự; đặt hàng"),
], """• or thường đọc /ɔː/, nhưng sau w thường đọc /ɜː/: work, word. • a trong grass, class đọc /ɑː/; trong plastic, habit đọc /æ/.
• i trong give, live đọc /ɪ/. • se cuối từ có thể đọc /z/ (please) hoặc /s/ (case). • d câm trong handsome, Wednesday.""")

mcq = ([
 mc(V, "Our teacher always tells us to ___ our dreams and not to give up.", "follow|chase up|walk|run", "follow your dreams: theo đuổi ước mơ.", "Kết hợp từ → follow our dreams.", ("chase up: thúc giục, nhắc nhở.", "Không nói walk our dreams.", "Không nói run our dreams."), "Cô giáo luôn dặn chúng tôi theo đuổi ước mơ và đừng bỏ cuộc.", ["follow one's dream|ˈfɒləʊ driːm|theo đuổi ước mơ"]),
 mc(G, "___ this old tree is more than five hundred years old.", "It is said that|She is said that|They are said that|There is said that", "It is said that + mệnh đề: người ta nói rằng.", "Chủ ngữ giả It → It is said that.", ("Không dùng She với cấu trúc này.", "Không dùng They với cấu trúc này.", "Không dùng There với cấu trúc này."), "Người ta nói cái cây cổ thụ này hơn năm trăm tuổi."),
 mc(V, "These jeans are too tight for me now. I've ___ weight during the holiday.", "put on|put off|held up|brought up", "put on weight: tăng cân.", "Quần bị chật → tăng cân.", ("put off: trì hoãn.", "hold up: làm chậm trễ.", "bring up: nuôi nấng."), "Chiếc quần này giờ chật quá. Mình đã tăng cân trong kì nghỉ.", ["put on weight|pʊt ɒn weɪt|tăng cân"]),
 mc(G, "Your grandmother used to live in Hue, ___?", "didn't she|did she|wasn't she|doesn't she", "used to là quá khứ → đuôi didn't.", "used to live → didn't she.", ("Vế trước khẳng định nên đuôi phải phủ định.", "used to không đi với was.", "Sai thì."), "Trước đây bà bạn sống ở Huế, đúng không?"),
 mc(G, "Someone knocked at the door ___ we were having lunch.", "while|because|so|or", "while + mệnh đề tiếp diễn: trong khi.", "Việc đang diễn ra ở quá khứ → while.", ("because nêu lí do, không hợp nghĩa.", "so nêu kết quả.", "or nêu sự lựa chọn."), "Có người gõ cửa khi chúng tôi đang ăn trưa."),
 mc(G, "Your father grows orchids at home, ___?", "doesn't he|isn't he|didn't he|does he", "Vế trước hiện tại đơn khẳng định → đuôi doesn't.", "grows → doesn't he.", ("Vế trước không dùng is.", "Sai thì.", "Vế trước khẳng định nên đuôi phải phủ định."), "Bố bạn trồng lan ở nhà, đúng không?"),
 mc(G, "If you happen ___ Nam, please give him this letter.", "to see|see|seeing|seen", "happen to V: tình cờ làm gì.", "Sau happen → to see.", ("Thiếu to.", "happen không đi với V-ing.", "Sai dạng động từ."), "Nếu bạn tình cờ gặp Nam, làm ơn đưa cậu ấy lá thư này.", ["happen to do sth|ˈhæpən|tình cờ làm gì"]),
 mc(G, "___ Red River flows into the sea in the north of Vietnam.", "The|A|An|One", "Tên sông, biển, đại dương dùng với the.", "Red River → The Red River.", ("a không dùng với tên riêng của sông.", "an không dùng với tên riêng của sông.", "One không dùng thay mạo từ ở đây."), "Sông Hồng chảy ra biển ở miền Bắc Việt Nam."),
 mc(G, "___ my brother passed the exam made the whole family happy.", "That|What|Which|When", "Mệnh đề danh từ bắt đầu bằng That làm chủ ngữ.", "Mệnh đề my brother passed the exam đã đủ thành phần → That.", ("What phải làm chủ ngữ hoặc tân ngữ trong mệnh đề.", "Which dùng để hỏi hoặc trong mệnh đề quan hệ.", "When chỉ thời gian, không làm cho câu đủ nghĩa ở đây."), "Việc anh tôi thi đỗ làm cả nhà vui."),
 mc(G, "The book was very interesting, ___ I read it twice.", "so|because|but|although", "so + kết quả.", "Sách hay → vì vậy đọc hai lần.", ("because nêu lí do.", "but nêu ý trái ngược.", "although: mặc dù."), "Cuốn sách rất hay nên tôi đọc hai lần."),
], """• follow one's dreams. • It is said that. • put on weight. • used to → didn't. • while. • happen to V. • the + tên sông. • That + mệnh đề làm chủ ngữ. • so.""")

wfs = ([
 fw("A few ___ people gave money to build the new school. (WEALTH)", "wealthy", "wealth → wealthy (tính từ): giàu có.", "Đứng trước people → tính từ.", "Vài người giàu có đã góp tiền xây trường mới.", ["wealthy|ˈwelθi|giàu có"]),
 fw("Sa Pa is famous for its ___ rice terraces. (PICTURE)", "picturesque", "picture → picturesque (tính từ): đẹp như tranh.", "its + tính từ + rice terraces.", "Sa Pa nổi tiếng với ruộng bậc thang đẹp như tranh.", ["picturesque|ˌpɪktʃəˈresk|đẹp như tranh"]),
 fw("The family kept rice in a big ___ jar. (EARTH)", "earthen|earthenware", "earth → earthen (tính từ): bằng đất.", "Đứng trước jar, chỉ chất liệu → earthen.", "Gia đình đựng gạo trong một cái chum đất lớn.", ["earthen|ˈɜːθn|bằng đất"]),
 fw("Free evening classes have helped to reduce ___ in poor areas. (LITERATE)", "illiteracy", "literate → illiterate → illiteracy (danh từ): nạn mù chữ.", "reduce + danh từ, nghĩa xấu → illiteracy.", "Các lớp học buổi tối miễn phí đã giúp giảm nạn mù chữ ở vùng nghèo.", ["illiteracy|ɪˈlɪtərəsi|nạn mù chữ"]),
 fw("From the top of Fansipan, you can enjoy a ___ view of the mountains. (BREATH)", "breathtaking", "breath + taking → breathtaking (tính từ): đẹp đến ngỡ ngàng.", "a + tính từ + view.", "Từ đỉnh Phan Xi Păng, bạn có thể ngắm cảnh núi non đẹp ngỡ ngàng.", ["breathtaking|ˈbreθteɪkɪŋ|đẹp ngỡ ngàng"]),
], """• wealthy. • picturesque. • earthen. • il- + literacy. • breathtaking.""")

cl = ("""World Cleanup Day is an event in which people in many countries have one thing {1} common: they all pick up rubbish on the same day. The idea began in Estonia in 2008. In {2} to clean the whole country, fifty thousand people worked together for just five hours and collected about ten thousand tonnes of rubbish.

After that success, other countries wanted to try. Since 2018, a cleanup day {3} in September every year, and millions of people take part. Schools often join because children learn that their village will be a {4} place to live if they look after it.

The organisers say that picking up rubbish is only the first step. They also want to persuade shops and factories {5} less plastic, because the easiest rubbish to clean up is the rubbish that we never make.""", [
 ("in|on|at|with", "have something in common: có điểm chung.", "Cụm cố định in common.", ("Không nói on common.", "Không nói at common.", "Không nói with common.")),
 ("an effort|a case|a reason|a moment", "in an effort to V: trong nỗ lực làm gì.", "In an effort to clean.", ("in case: phòng khi, không có in a case to V.", "Không nói in a reason to V.", "in a moment: một lát nữa.")),
 ("has been held|held|is holding|was holding", "Since + mốc thời gian → hiện tại hoàn thành; bị động: has been V3.", "Since 2018, a cleanup day … được tổ chức → has been held.", ("Quá khứ đơn, chủ động; không đi với since như vậy.", "Hiện tại tiếp diễn, chủ động.", "Quá khứ tiếp diễn, chủ động.")),
 ("better|best|more good|much", "So sánh hơn của good: better.", "a better place (so với hiện nay).", ("best cần the.", "good không so sánh với more.", "much không đứng trước danh từ đếm được số ít.")),
 ("to use|using|use|used", "persuade somebody to V: thuyết phục ai làm gì.", "persuade shops and factories to use.", ("persuade không đi với V-ing ở đây.", "Thiếu to.", "Sai dạng động từ.")),
], """• in common. • in an effort to V. • Since → has been V3. • a better place. • persuade sb to V.""",
"""Ngày Dọn dẹp Thế giới là sự kiện mà người dân ở nhiều nước có một điểm {1} chung: họ cùng nhặt rác vào một ngày. Ý tưởng bắt đầu ở Estonia năm 2008. {2} Trong nỗ lực dọn sạch cả đất nước, năm mươi nghìn người cùng làm việc chỉ trong năm giờ và thu gom khoảng mười nghìn tấn rác.

Sau thành công đó, các nước khác cũng muốn thử. Từ năm 2018, ngày dọn dẹp {3} được tổ chức vào tháng Chín hằng năm, và hàng triệu người tham gia. Các trường học thường tham gia vì trẻ em học được rằng làng mình sẽ là nơi sống {4} tốt hơn nếu các em chăm sóc nó.

Ban tổ chức nói nhặt rác chỉ là bước đầu tiên. Họ còn muốn thuyết phục các cửa hàng và nhà máy {5} dùng ít nhựa hơn, vì loại rác dễ dọn nhất là loại rác ta không bao giờ tạo ra.""")

reading = ("""Not everyone has time to sit down with a book, but more and more people are “reading” with their ears. An audiobook is a recording of someone reading a book aloud. The first ones were made in the 1930s for blind people, and they were kept on large records. A single novel often needed more than ten records.

Today you can keep hundreds of audiobooks on your phone. This makes them very handy, because you can listen while you are cooking, travelling by bus or feeding the chickens. Many language learners like them as well. They listen to a story and follow the words in the paper book at the same time, so they learn how the words are pronounced.

Some people worry that listening is not “real” reading. Teachers say that both ways are useful, but they are not the same. When you listen, you cannot easily stop and think about a difficult sentence, and it is easy to start dreaming about something else. So perhaps the best answer is to do both: take an audiobook on your next long trip, and keep a paper book beside your bed.""", [
 ask("What is the passage mainly about?", "Audiobooks and their uses.|How to write a novel.|Blind people's lives.|The best books for travellers.", "Hỏi ý chính: cả ba đoạn cùng nói về điều gì?", "Lịch sử, lợi ích và hạn chế của sách nói.", ("Bài không dạy viết tiểu thuyết.", "Người khiếm thị chỉ được nhắc ở đoạn 1.", "Bài không giới thiệu tên sách."), "Bài đọc chủ yếu nói về điều gì? – Sách nói và ích lợi của chúng."),
 ask("The word “handy” in the second paragraph is closest in meaning to ___.", "convenient|expensive|heavy|difficult", "handy: tiện lợi = convenient.", "Câu sau giải thích: có thể vừa nghe vừa làm việc khác.", ("expensive: đắt.", "heavy: nặng.", "difficult: khó."), "Từ “handy” gần nghĩa nhất với: tiện lợi."),
 ask("Why were the first audiobooks made?", "To help blind people.|To teach foreign languages.|To sell more paper books.|To make long trips more fun.", "Tìm từ first ở đoạn 1.", "Đoạn 1: The first ones were made in the 1930s for blind people.", ("Người học ngoại ngữ dùng sách nói ngày nay.", "Bài không nói vậy.", "Đó là gợi ý ở cuối bài."), "Những cuốn sách nói đầu tiên được làm để giúp người khiếm thị."),
 ask("The word “they” in the last sentence of paragraph 2 refers to ___.", "language learners|audiobooks|words|chickens", "Xem chủ ngữ của các câu ngay trước.", "Many language learners like them … They listen …, so they learn.", ("audiobooks là them trong câu trước.", "words là thứ được học.", "chickens không liên quan."), "Từ “they” chỉ người học ngoại ngữ."),
 ask("According to the passage, what is a problem with listening to a book?", "You may stop paying attention.|It takes too much space.|It is bad for your ears.|You need ten records.", "Đọc đoạn 3.", "Đoạn 3: it is easy to start dreaming about something else.", ("Ngày nay sách nói lưu trong điện thoại.", "Bài không nói đến hại tai.", "Đó là chuyện của những năm 1930."), "Theo bài đọc, nghe sách có hạn chế gì? – Bạn có thể mất tập trung."),
], """Bài đọc giới thiệu sách nói: lịch sử → lợi ích → hạn chế → lời khuyên. Câu hỏi đại từ: tìm danh từ phù hợp ở câu ngay trước.""",
"""Không phải ai cũng có thời gian ngồi đọc sách, nhưng ngày càng nhiều người “đọc” bằng tai. Sách nói là bản ghi âm một người đọc to cuốn sách. Những bản đầu tiên được làm vào những năm 1930 cho người khiếm thị và được lưu trên đĩa than lớn. Một cuốn tiểu thuyết thường cần hơn mười đĩa.

Ngày nay bạn có thể giữ hàng trăm cuốn sách nói trong điện thoại. Điều này làm chúng rất tiện, vì bạn có thể nghe khi đang nấu ăn, đi xe buýt hay cho gà ăn. Nhiều người học ngoại ngữ cũng thích sách nói. Họ vừa nghe truyện vừa dò theo chữ trong sách giấy, nhờ đó học được cách phát âm.

Một số người lo rằng nghe không phải là đọc “thật”. Giáo viên nói cả hai cách đều có ích, nhưng không giống nhau. Khi nghe, bạn khó dừng lại để suy nghĩ về một câu khó, và rất dễ mơ màng sang chuyện khác. Vì vậy có lẽ cách tốt nhất là làm cả hai: mang theo sách nói trong chuyến đi dài sắp tới, và để một cuốn sách giấy cạnh giường.""")

rws = ([
 rw("Must we wear uniforms on Saturdays?", "We must", "wear uniforms on Saturdays, mustn't we?", "Câu hỏi đuôi: must → mustn't + đại từ.", "We must …, mustn't we?", "Chúng ta phải mặc đồng phục vào thứ Bảy, đúng không?"),
 rw("I'm sorry I can't stay longer.", "I wish", "{that |}I could stay longer || {that |}I {were|was} able to stay longer", "wish + could: ước có thể làm điều hiện không thể.", "can't → could.", "Ước gì tôi có thể ở lại lâu hơn."),
 rw("“I must water the plants now,” said Trang.", "Trang said", "{that |}she {had to|must} water the plants {then|now|at that time|at that moment|at once|immediately}", "Câu tường thuật: must → had to; now → then.", "I must → she had to; now → then.", "Trang nói lúc đó cô ấy phải tưới cây."),
 rw("The old man spends half an hour cleaning his yard every morning.", "It takes", "the old man {half an hour|30 minutes|thirty minutes} to clean his yard every morning || the old man {half an hour|30 minutes|thirty minutes} every morning to clean his yard || {half an hour|30 minutes|thirty minutes} for the old man to clean his yard every morning", "It takes + sb + thời gian + to V.", "cleaning → to clean.", "Mỗi sáng ông cụ mất nửa tiếng để quét sân."),
 rw("Let's go camping by the lake this weekend.", "How about", "going camping by the lake this weekend?", "How about + V-ing? dùng để gợi ý.", "Let's go → How about going?", "Hay là cuối tuần này mình đi cắm trại bên hồ nhé?"),
], """• mustn't we? • wish + could. • must → had to; now → then. • It takes sb … to V. • How about + V-ing?""")

cues = ([
 cu("It / say / this pagoda / be / build / in the 11th century.", "It is said that this pagoda was built in the {11th|eleventh} century || It's said that this pagoda was built in the {11th|eleventh} century || It was said that this pagoda was built in the {11th|eleventh} century", "It is said that; bị động quá khứ was built.", "is said that … was built.", "Người ta nói ngôi chùa này được xây vào thế kỉ 11."),
 cu("The test / easy / than / we / expect.", "The test was easier than we {expected|had expected|'d expected} || The test is easier than we {expected|had expected}", "So sánh hơn: easy → easier; kể việc đã qua → expected.", "was easier than we expected.", "Bài kiểm tra dễ hơn chúng tôi nghĩ."),
 cu("Read / in poor light / be / one / main causes / tired eyes.", "Reading in poor light is one of the main causes of tired eyes", "V-ing làm chủ ngữ + động từ số ít; one of the + danh từ số nhiều.", "Reading … is one of the main causes of.", "Đọc sách nơi thiếu ánh sáng là một trong những nguyên nhân chính gây mỏi mắt."),
 cu("Smoking / affect / not only / your lungs / but also / your heart.", "Smoking affects not only your lungs but also your heart || Smoking not only affects your lungs but also your heart", "not only … but also: không những … mà còn.", "affects not only … but also.", "Hút thuốc không chỉ ảnh hưởng đến phổi mà còn ảnh hưởng đến tim."),
 cu("Women's Day / Vietnam / fall / October 20 / every year.", "Women's Day in Vietnam falls on {|the }{October 20|October 20th|20 October|20th October|20th of October} every year".replace("{|the }{October 20|October 20th|20 October|20th October|20th of October}", "{October 20|October 20th|the 20th of October|20 October|20th October|October the 20th}"), "fall on + ngày: rơi vào ngày.", "falls on October 20.", "Ngày Phụ nữ Việt Nam rơi vào ngày 20 tháng 10 hằng năm."),
], """• It is said that. • easier than. • V-ing làm chủ ngữ; one of the + số nhiều. • not only … but also. • fall on + ngày.""")

build(15, Y20, phon, mcq, wfs, cl, reading, rws, cues)
