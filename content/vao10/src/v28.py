from kit10 import *
seed(28)

phon = ([
 p("photo**s**|ˈfəʊtəʊz|z|ảnh", "month**s**|mʌnθs|s|tháng", "roof**s**|ruːfs|s|mái nhà", "clinic**s**|ˈklɪnɪks|s|phòng khám"),
 p("trad**ed**|ˈtreɪdɪd|ɪd|đã buôn bán", "danc**ed**|dɑːnst|t|đã nhảy múa", "reach**ed**|riːtʃt|t|đã đến", "dropp**ed**|drɒpt|t|đã đánh rơi"),
 p("h**ea**r|hɪə|ɪə|nghe", "b**ea**n|biːn|iː|đậu", "l**ea**f|liːf|iː|lá", "p**ea**ce|piːs|iː|hòa bình"),
 p("ques**tion**|ˈkwestʃən|tʃən|câu hỏi", "sec**tion**|ˈsekʃn|ʃn|phần", "na**tion**|ˈneɪʃn|ʃn|quốc gia", "posi**tion**|pəˈzɪʃn|ʃn|vị trí"),
 p("br**ea**kfast|ˈbrekfəst|e|bữa sáng", "cl**ea**n|kliːn|iː|sạch", "b**ea**ch|biːtʃ|iː|bãi biển", "r**ea**son|ˈriːzn|iː|lí do"),
], """• -s đọc /s/ sau âm vô thanh /θ, f, k/; photos tận cùng nguyên âm → /z/. • -ed đọc /ɪd/ sau /d/: traded; đọc /t/ sau /s, tʃ, p/.
• ea trong bean, leaf, peace, clean đọc /iː/; hear đọc /ɪə/; breakfast đọc /e/. • tion đọc /ʃn/, nhưng sau s đọc /tʃən/: question.""")

mcq = ([
 mc(G, "Vatican City is ___ country in the world.", "the smallest|smaller|smallest|the smaller", "So sánh nhất: the + tính từ ngắn + -est.", "in the world → the smallest.", ("Dạng so sánh hơn.", "Thiếu the.", "in the world cần so sánh nhất."), "Thành Vatican là nước nhỏ nhất thế giới."),
 mc(G, "Alexander Fleming, ___ discovered penicillin, was born in Scotland.", "who|that|whom|whose", "Mệnh đề không xác định (có dấu phẩy) chỉ người làm chủ ngữ: who.", "Có dấu phẩy, làm chủ ngữ của discovered → who.", ("Không dùng that sau dấu phẩy.", "whom làm tân ngữ.", "whose + danh từ."), "Alexander Fleming, người phát hiện ra penicillin, sinh ở Scotland."),
 mc(V, "It's getting dark. Could you ___ the lights, please?", "turn on|turn off|turn into|turn back", "turn on: bật.", "Trời tối → bật đèn: turn on.", ("turn off: tắt.", "turn into: biến thành.", "turn back: quay lại."), "Trời sắp tối rồi. Bạn bật đèn giúp mình được không?"),
 mc(G, "It's three years ___ my uncle moved to Da Lat.", "since|when|for|ago", "It's + khoảng thời gian + since + quá khứ đơn.", "It's three years since ….", ("Không dùng when trong mẫu này.", "for + khoảng thời gian.", "ago đứng sau khoảng thời gian, không nối mệnh đề."), "Đã ba năm kể từ khi chú tôi chuyển đến Đà Lạt."),
 mc(C, "Mai: “Let's make a card for our teacher.” – Her friends: “___”", "That's a great idea.|Yes, please.|You're welcome.|I'm sorry to hear that.", "Đồng ý với lời gợi ý: That's a great idea.", "Let's … là lời rủ → That's a great idea.", ("Dùng khi được mời đồ.", "Đáp lại lời cảm ơn.", "Dùng khi nghe tin buồn."), "Mai: “Chúng mình làm thiệp tặng cô giáo đi.” – Các bạn: “Ý hay đấy.”"),
 mc(G, "The baby looked very ___ after her long sleep.", "happy|happily|happiness|happier than", "look + tính từ: trông thế nào.", "looked very + tính từ → happy.", ("Sau look (trông có vẻ) không dùng trạng từ.", "Danh từ không đứng sau very.", "very không đi với dạng so sánh hơn."), "Em bé trông rất vui sau giấc ngủ dài."),
 mc(G, "It was raining hard. ___, the match went on.", "However|Therefore|Because|So", "However: tuy nhiên.", "Mưa to nhưng trận đấu vẫn tiếp tục → However.", ("Therefore: vì thế.", "because không đứng riêng với dấu phẩy như vậy.", "So nêu kết quả."), "Trời mưa to. Tuy nhiên, trận đấu vẫn tiếp tục."),
 mc(G, "The room is hot. I suggest ___ the fan.", "using|to use|use to|used", "suggest + V-ing.", "suggest using.", ("suggest không đi với to V.", "Sai cấu trúc.", "Sai dạng động từ."), "Phòng nóng quá. Tôi đề nghị dùng quạt."),
 mc(G, "My grandmother is teaching me how ___ a scarf.", "to knit|knit|knitting|knitted", "how + to V: cách làm gì.", "teach sb how to knit.", ("Thiếu to.", "Sau how cần to V.", "Sau how cần to V."), "Bà đang dạy tôi cách đan khăn.", ["knit|nɪt|đan"]),
 mc(G, "I wish there ___ more trees in our street.", "were|are|will be|have been", "wish + quá khứ: were.", "Trái với hiện tại → were.", ("Sau wish không dùng hiện tại.", "Sau wish không dùng will be.", "Sau wish không dùng hiện tại hoàn thành."), "Ước gì phố nhà mình có nhiều cây hơn."),
], """• the + -est. • who sau dấu phẩy. • turn on. • It's … since. • That's a great idea. • look + tính từ. • However. • suggest + V-ing. • how to V. • wish + were.""")

wfs = ([
 fw("Everyone was ___ when the picnic was cancelled. (DISAPPOINT)", "disappointed", "disappoint → disappointed: thất vọng (tả cảm xúc của người).", "Everyone là người → đuôi -ed.", "Mọi người thất vọng khi buổi dã ngoại bị hủy.", ["disappointed|ˌdɪsəˈpɔɪntɪd|thất vọng"]),
 fw("Taking photos is ___ inside this museum. (FORBID)", "forbidden", "forbid – forbade – forbidden: cấm.", "is + V3 → forbidden.", "Cấm chụp ảnh bên trong bảo tàng này.", ["forbid|fəˈbɪd|cấm"]),
 fw("The government is trying to control the growth of the ___. (POPULATE)", "population", "populate → population (danh từ): dân số.", "the growth of the + danh từ → population.", "Chính phủ đang cố kiểm soát sự tăng dân số.", ["population|ˌpɒpjuˈleɪʃn|dân số"]),
 fw("After the factory closed, ___ in the town rose quickly. (EMPLOY)", "unemployment", "employ → unemployment (danh từ): tình trạng thất nghiệp.", "Nhà máy đóng cửa → thất nghiệp tăng: unemployment.", "Sau khi nhà máy đóng cửa, tình trạng thất nghiệp ở thị trấn tăng nhanh.", ["unemployment|ˌʌnɪmˈplɔɪmənt|tình trạng thất nghiệp"]),
 fw("The students decorated the hall ___ for the concert. (BEAUTY)", "beautifully", "beauty → beautiful → beautifully (trạng từ).", "Bổ nghĩa cho decorated → trạng từ.", "Học sinh trang trí hội trường rất đẹp cho buổi hòa nhạc.", ["beautifully|ˈbjuːtɪfli|một cách đẹp đẽ"]),
], """• -ed tả người. • is + V3 (forbidden). • -ation tạo danh từ. • un- + employment. • trạng từ -ly.""")

cl = ("""Many students ask, “When will I ever use Maths?” In fact, Maths is a {1} that we use every day. You use it when you count your change in a shop, share a pizza {2} your friends, or plan how long a bus trip will take.

Maths also teaches us {3} think clearly. To solve a hard problem, you have to break it into small steps and check each one. This way of thinking is useful in many jobs. Doctors, builders and even musicians need it, and computer games are {4} by people who enjoy working with numbers.

Of course, nobody is good at Maths in one day. You need patience and a lot of {5}. If you make a mistake, don't give up. Every mistake shows you what to learn next.""", [
 ("subject|subjects|object|reason", "subject: môn học; a + danh từ số ít.", "Maths is a subject.", ("a không đi với danh từ số nhiều.", "object: đồ vật.", "reason: lí do.")),
 ("with|to|at|by", "share something with somebody: chia sẻ cái gì với ai.", "share a pizza with your friends.", ("share không đi với to ở nghĩa này.", "share không đi với at.", "share không đi với by.")),
 ("how to|how|to how|what to", "teach sb how to V: dạy ai cách làm gì.", "teaches us how to think.", ("Thiếu to.", "Sai trật tự.", "what to think: nghĩ gì, không hợp với clearly.")),
 ("made|make|making|makes", "Bị động hiện tại đơn: are + V3.", "are made by people.", ("Sau are không dùng nguyên thể.", "Trò chơi không tự làm ra.", "Sai dạng.")),
 ("practice|practise|practical|practically", "a lot of + danh từ: practice (sự luyện tập).", "a lot of practice.", ("practise là động từ.", "practical là tính từ.", "practically là trạng từ.")),
], """• a + danh từ số ít. • share with. • teach sb how to V. • are made by. • practice (danh từ) khác practise (động từ).""",
"""Nhiều học sinh hỏi: “Bao giờ mình mới dùng đến môn Toán?” Thật ra, Toán là một {1} môn học ta dùng hằng ngày. Bạn dùng nó khi đếm tiền thừa ở cửa hàng, chia một chiếc pizza {2} với bạn bè, hay tính xem một chuyến xe buýt mất bao lâu.

Toán còn dạy ta {3} cách suy nghĩ rõ ràng. Để giải một bài khó, bạn phải chia nó thành các bước nhỏ và kiểm tra từng bước. Cách suy nghĩ này có ích cho nhiều nghề. Bác sĩ, thợ xây và cả nhạc sĩ đều cần nó, và trò chơi máy tính {4} được làm ra bởi những người thích làm việc với con số.

Tất nhiên, không ai giỏi Toán trong một ngày. Bạn cần kiên nhẫn và {5} luyện tập nhiều. Nếu mắc lỗi, đừng bỏ cuộc. Mỗi lỗi sai cho bạn biết cần học gì tiếp theo.""")

reading = ("""If you like both mountains and the sea, Cat Ba is the island for you. It is the largest island in Lan Ha Bay and belongs to the city of Hai Phong. From Hanoi, visitors can get there in three or four hours by bus and boat.

More than half of the island is covered by Cat Ba National Park. Its forests are home to the Cat Ba langur, a golden-headed monkey that lives nowhere else on Earth. There are fewer than a hundred of them left, so visitors must keep quiet and never leave rubbish behind.

Summer is the busiest season. The beaches near the town are crowded then, and hotel rooms are expensive. If you come in autumn, from September to November, the sky is usually clear, the sea is still warm and prices are lower. Winter can be cold and foggy, but it is a good time for walking.

Try kayaking between the limestone rocks, or cycle to Viet Hai, a tiny village in the middle of the park. For dinner, have fresh seafood on a floating restaurant. Before you leave, buy a bottle of the island's fish sauce, which local families have made for generations.""", [
 ask("Where is Cat Ba?", "In the city of Hai Phong.|In the city of Hanoi.|In the middle of a lake.|In the south of Viet Nam.", "Tìm thông tin nơi chốn ở đoạn 1.", "Đoạn 1: belongs to the city of Hai Phong.", ("Hà Nội là nơi xuất phát.", "Đảo ở vịnh Lan Hạ.", "Hải Phòng ở miền Bắc."), "Cát Bà ở đâu? – Thuộc thành phố Hải Phòng."),
 ask("What is special about the Cat Ba langur?", "It lives only on this island.|It lives on the beaches.|It is not afraid of noise.|There are thousands of them.", "Tìm từ langur ở đoạn 2.", "Đoạn 2: lives nowhere else on Earth.", ("Chúng sống trong rừng.", "Khách phải giữ yên lặng.", "Chỉ còn chưa đến một trăm con."), "Voọc Cát Bà có gì đặc biệt? – Chỉ sống ở đảo này."),
 ask("Why might autumn be a good time to visit?", "The weather is fine and it costs less.|The beaches are full of people.|It is the best time to see fog.|The national park is free.", "Tìm autumn ở đoạn 3.", "Đoạn 3: the sky is usually clear … prices are lower.", ("Đó là mùa hè.", "Sương mù là vào mùa đông.", "Bài không nói vậy."), "Vì sao nên đi vào mùa thu? – Thời tiết đẹp và chi phí thấp hơn."),
 ask("The word “tiny” in the last paragraph is closest in meaning to ___.", "very small|very old|very busy|very rich", "Đoán nghĩa: a tiny village in the middle of the park.", "tiny = very small: rất nhỏ.", ("very old: rất cổ.", "very busy: rất đông đúc.", "very rich: rất giàu."), "tiny: rất nhỏ."),
 ask("Which of the following statements is NOT true?", "Hotel rooms are cheapest in summer.|Visitors can go kayaking.|People on the island make fish sauce.|More than half of Cat Ba is a national park.", "Đối chiếu từng phương án với bài.", "Đoạn 3: vào mùa hè hotel rooms are expensive.", ("Có trong đoạn 4.", "Có trong đoạn 4.", "Có trong đoạn 2."), "Điều nào KHÔNG đúng? – Phòng khách sạn rẻ nhất vào mùa hè."),
], """Bài đọc giới thiệu đảo Cát Bà: vị trí, vườn quốc gia, mùa du lịch, hoạt động. Câu NOT true: đối chiếu từng phương án.""",
"""Nếu bạn thích cả núi và biển, Cát Bà là hòn đảo dành cho bạn. Đây là đảo lớn nhất ở vịnh Lan Hạ và thuộc thành phố Hải Phòng. Từ Hà Nội, du khách đi xe buýt và tàu mất ba đến bốn tiếng.

Hơn một nửa diện tích đảo là Vườn quốc gia Cát Bà. Rừng ở đây là nhà của voọc Cát Bà, loài khỉ đầu vàng không sống ở nơi nào khác trên Trái Đất. Chúng chỉ còn chưa đến một trăm con, nên du khách phải giữ yên lặng và không bao giờ để lại rác.

Mùa hè là mùa đông khách nhất. Khi đó các bãi biển gần thị trấn rất đông và phòng khách sạn đắt. Nếu bạn đến vào mùa thu, từ tháng Chín đến tháng Mười Một, trời thường trong, biển vẫn ấm và giá thấp hơn. Mùa đông có thể lạnh và có sương mù, nhưng là lúc thích hợp để đi bộ.

Hãy thử chèo thuyền kayak giữa những núi đá vôi, hoặc đạp xe đến Việt Hải, một ngôi làng rất nhỏ ở giữa vườn quốc gia. Bữa tối, hãy ăn hải sản tươi ở nhà hàng nổi. Trước khi về, hãy mua một chai nước mắm của đảo, loại nước mắm các gia đình địa phương đã làm qua nhiều thế hệ.""")

rws = ([
 rw("They sell a lot of fresh fish at this market.", "A lot of", "fresh fish is sold at this market", "Bị động hiện tại đơn: is/are + V3; fish không đếm được → is.", "sell → is sold.", "Rất nhiều cá tươi được bán ở chợ này."),
 rw("“Do you live near the school, Nga?” said the teacher.", "The teacher asked Nga", "{if|whether} she {lived|lives} near the school", "Câu hỏi có/không gián tiếp: if/whether + lùi thì.", "Do you live → if she lived.", "Cô giáo hỏi Nga có sống gần trường không."),
 rw("My cousin learns Korean. She wants to work in Seoul.", "Because", "my cousin wants to work in Seoul, she learns Korean || she wants to work in Seoul, my cousin learns Korean", "Because + lí do, + kết quả.", "Lí do: wants to work in Seoul.", "Vì muốn làm việc ở Seoul, chị họ tôi học tiếng Hàn."),
 rw("Go to bed early and you will feel better.", "If you", "go to bed early, you {will|'ll} feel better", "Mệnh lệnh + and + will = If + hiện tại đơn, will.", "Go to bed → If you go to bed.", "Nếu đi ngủ sớm, bạn sẽ thấy khỏe hơn."),
 rw("My brother is very interested in astronomy.", "My brother is keen", "on astronomy || on learning about astronomy || on studying astronomy", "be interested in = be keen on.", "interested in → keen on.", "Anh tôi rất thích thiên văn học.", ),
], """• is sold. • asked … if/whether. • Because + lí do. • If + hiện tại đơn, will. • keen on.""")

cues = ([
 cu("My mother / usually / go / the market / foot.", "My mother usually goes to the market on foot", "on foot: đi bộ; hiện tại đơn ngôi thứ ba số ít.", "goes to the market on foot.", "Mẹ tôi thường đi bộ ra chợ."),
 cu("If / we / leave / now, / we / catch / the last bus.", "If we leave now, we {will|'ll|can} catch the last bus", "Câu điều kiện loại 1.", "leave → will catch.", "Nếu đi bây giờ, chúng ta sẽ kịp chuyến xe cuối."),
 cu("Tuan / wish / he / can / play / the guitar / well.", "Tuan wishes {that |}he could play the guitar well", "wish + could + V.", "can → could.", "Tuấn ước mình chơi ghi-ta giỏi."),
 cu("Lan / suggest / we / should / clean / the classroom / every Friday.", "Lan {suggests|suggested} {that |}we should clean the classroom every Friday", "suggest (that) + S + should + V.", "suggests that we should clean.", "Lan gợi ý chúng tôi nên dọn lớp mỗi thứ Sáu."),
 cu("I / want / keep / fit, / so / I / go / swimming / three times / week.", "I want to keep fit, so I go swimming three times a week", "want to V; go + V-ing; three times a week.", "want to keep fit; three times a week.", "Tôi muốn giữ dáng khỏe nên đi bơi ba lần một tuần."),
], """• on foot. • If + hiện tại đơn, will. • wish + could. • suggest that … should. • three times a week.""")

build(28, Y21, phon, mcq, wfs, cl, reading, rws, cues)
