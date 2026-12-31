from kit10 import *
seed(16)

phon = ([
 p("touch**ed**|tʌtʃt|t|đã chạm", "land**ed**|ˈlændɪd|ɪd|đã hạ cánh", "report**ed**|rɪˈpɔːtɪd|ɪd|đã báo cáo", "want**ed**|ˈwɒntɪd|ɪd|đã muốn"),
 p("sc**i**ence|ˈsaɪəns|aɪ|khoa học", "pol**i**tics|ˈpɒlətɪks|ɪ|chính trị", "act**i**vity|ækˈtɪvəti|ɪ|hoạt động", "v**i**sit|ˈvɪzɪt|ɪ|thăm"),
 p("sh**y**|ʃaɪ|aɪ|nhút nhát", "ugl**y**|ˈʌɡli|i|xấu xí", "nois**y**|ˈnɔɪzi|i|ồn ào", "health**y**|ˈhelθi|i|khỏe mạnh"),
 p("c**o**ntact|ˈkɒntækt|ɒ|liên lạc", "c**o**mpare|kəmˈpeə|ə|so sánh", "c**o**mplete|kəmˈpliːt|ə|hoàn thành", "c**o**ntrol|kənˈtrəʊl|ə|kiểm soát"),
 p("**th**ose|ðəʊz|ð|những cái đó", "**th**umb|θʌm|θ|ngón tay cái", "**th**eatre|ˈθɪətə|θ|nhà hát", "heal**th**|helθ|θ|sức khỏe"),
], """• -ed đọc /ɪd/ sau /t, d/; đọc /t/ sau /tʃ/ (touched). • i trong science, quiet đọc /aɪ/.
• y cuối từ một âm tiết đọc /aɪ/ (shy, sky); cuối từ nhiều âm tiết đọc /i/.
• o ở âm tiết có trọng âm đọc /ɒ/ (contact); ở âm tiết không trọng âm đọc /ə/ (compare, control). • th trong those đọc /ð/.""")

mcq = ([
 mc(G, "Listen! Someone ___ the violin next door.", "is playing|plays|played|was playing", "Listen! → hành động đang xảy ra: hiện tại tiếp diễn.", "Listen! → is playing.", ("Hiện tại đơn tả thói quen.", "Quá khứ đơn không đi với Listen!", "Quá khứ tiếp diễn không đi với Listen!"), "Nghe kìa! Có ai đó đang chơi vĩ cầm ở nhà bên."),
 mc(V, "A high temperature and a sore throat are common ___ of flu.", "symptoms|medicines|hospitals|materials", "symptom: triệu chứng.", "Sốt cao, đau họng là triệu chứng của bệnh cúm.", ("medicine: thuốc.", "hospital: bệnh viện.", "material: chất liệu."), "Sốt cao và đau họng là những triệu chứng thường gặp của bệnh cúm.", ["symptom|ˈsɪmptəm|triệu chứng"]),
 mc(G, "The kite ___ my grandfather made for me is still hanging on the wall.", "which|who|whom|whose", "which thay cho vật, làm tân ngữ.", "The kite là vật, làm tân ngữ của made → which.", ("who thay cho người.", "whom thay cho người.", "whose chỉ sở hữu."), "Con diều ông làm cho tôi vẫn treo trên tường."),
 mc(G, "The shop is going to close early today, ___?", "isn't it|is it|doesn't it|won't it", "Vế trước dùng is → đuôi isn't + it.", "The shop is → isn't it.", ("Vế trước khẳng định nên đuôi phải phủ định.", "Vế trước dùng is, không dùng does.", "Vế trước không có will."), "Hôm nay cửa hàng sẽ đóng cửa sớm, đúng không?"),
 mc(G, "Remember ___ the gas before you leave the house.", "to turn off|turning off|turn off|turned off", "remember to V: nhớ phải làm; remember V-ing: nhớ đã làm.", "Việc cần làm trước khi ra khỏi nhà → to turn off.", ("remember V-ing: nhớ lại việc đã làm.", "Thiếu to.", "Sai dạng động từ."), "Nhớ tắt bếp ga trước khi ra khỏi nhà."),
 mc(G, "He has lived with his aunt ___ he started secondary school.", "since|for|until|before", "Hiện tại hoàn thành + since + quá khứ đơn.", "since he started → từ khi.", ("for + khoảng thời gian.", "until: cho đến khi, không hợp với has lived.", "before: trước khi, không hợp nghĩa."), "Cậu ấy sống cùng cô từ khi bắt đầu học cấp hai."),
 mc(G, "Lan can't join the trip. She wishes she ___ enough money for the ticket.", "had|has|will have|has had", "wish + quá khứ đơn: ước trái với hiện tại.", "Hiện tại không đủ tiền → had.", ("Sau wish không dùng hiện tại đơn.", "Sau wish không dùng will.", "Sau wish không dùng hiện tại hoàn thành."), "Lan không thể đi cùng. Bạn ấy ước có đủ tiền mua vé."),
 mc(G, "The museum is open from 8 a.m. ___ 5 p.m.", "to|at|in|on", "from … to …: từ … đến …", "from 8 a.m. to 5 p.m.", ("at + một thời điểm.", "in + buổi, tháng, năm.", "on + ngày, thứ."), "Bảo tàng mở cửa từ 8 giờ sáng đến 5 giờ chiều."),
 mc(G, "Dr Nga, ___ works at the town hospital, is my mother's best friend.", "who|that|which|whose", "Mệnh đề quan hệ có dấu phẩy: dùng who cho người, không dùng that.", "Dr Nga, … works → who.", ("that không dùng sau dấu phẩy.", "which thay cho vật.", "whose cần danh từ theo sau."), "Bác sĩ Nga, người làm ở bệnh viện thị trấn, là bạn thân của mẹ tôi."),
 mc(G, "Asia is ___ continent in the world.", "the largest|larger|the larger|largest than", "So sánh nhất: the + adj-est … in the world.", "in the world → the largest.", ("So sánh hơn cần than và một đối tượng khác.", "the larger dùng khi có hai đối tượng.", "So sánh nhất không đi với than."), "Châu Á là châu lục lớn nhất thế giới."),
], """• Listen! → hiện tại tiếp diễn. • symptom. • which. • isn't it? • remember to V. • since + quá khứ đơn. • wish + quá khứ đơn. • from … to. • who sau dấu phẩy. • the largest.""")

wfs = ([
 fw("My uncle has a large ___ of old cameras. (COLLECT)", "collection", "collect → collection (danh từ): bộ sưu tập.", "a large + danh từ + of → collection.", "Chú tôi có một bộ sưu tập máy ảnh cổ rất lớn.", ["collection|kəˈlekʃn|bộ sưu tập"]),
 fw("This machine is used for ___ clothes quickly. (DRY)", "drying", "be used for + V-ing: dùng để làm gì.", "Sau giới từ for → drying.", "Chiếc máy này dùng để làm khô quần áo nhanh.", ["dry|draɪ|làm khô"]),
 fw("I read an ___ article about life in space. (INTEREST)", "interesting", "interest → interesting (tính từ): thú vị (tả vật).", "article là vật → -ing.", "Tôi đọc một bài báo thú vị về cuộc sống trong vũ trụ.", ["interesting|ˈɪntrəstɪŋ|thú vị"]),
 fw("It was too ___ to put up the tent on the beach. (WIND)", "windy", "wind → windy (tính từ): có gió.", "was too + tính từ → windy.", "Trời quá nhiều gió nên không dựng được lều trên bãi biển.", ["windy|ˈwɪndi|có gió"]),
 fw("Thank you for your kind ___ to the wedding. (INVITE)", "invitation", "invite → invitation (danh từ): lời mời.", "your kind + danh từ → invitation.", "Cảm ơn lời mời dự đám cưới tử tế của bạn.", ["invitation|ˌɪnvɪˈteɪʃn|lời mời"]),
], """• -ion, -ation tạo danh từ. • be used for + V-ing. • -ing tả vật. • danh từ + -y tả thời tiết. • your + danh từ.""")

cl = ("""The Red River begins in Yunnan, {1} the south of China, and enters Vietnam in Lao Cai province. It is more than 1,100 kilometres {2}, and nearly half of it is in Vietnam. The river gets its name from the red-brown soil which it carries.

This soil is very good for growing rice. Over thousands of years, the river has built a wide, flat area of land, {3} is called the Red River Delta. Millions of people live there. The river also gives water to the fields and fish to the markets. In the rainy season, however, it can be dangerous, so people have built long dykes to protect their homes {4} floods. The delta is {5} to many old craft villages, such as Bat Trang, where people have made pottery for hundreds of years.""", [
 ("in|on|at|by", "in + vùng, miền.", "in the south of China.", ("on không đi với the south of China khi nằm bên trong.", "at + điểm cụ thể.", "by: bên cạnh.")),
 ("long|length|lengthen|longest", "số đo + tính từ: 1,100 kilometres long.", "It is … kilometres + tính từ → long.", ("length là danh từ: … in length.", "lengthen là động từ.", "So sánh nhất cần the.")),
 ("which|that|where|whom", "which thay cho vật, sau dấu phẩy.", "a wide, flat area of land, which is called.", ("that không dùng sau dấu phẩy.", "where không làm chủ ngữ.", "whom thay cho người.")),
 ("from|with|to|of", "protect … from: bảo vệ khỏi.", "protect their homes from floods.", ("protect with: bảo vệ bằng cái gì.", "Không nói protect to.", "Không nói protect of.")),
 ("home|house|family|country", "be home to: là nơi có, là quê hương của.", "The delta is home to many old craft villages.", ("Không nói be house to.", "Không nói be family to.", "Không nói be country to.")),
], """• in the south of. • số đo + long. • which sau dấu phẩy. • protect … from. • be home to.""",
"""Sông Hồng bắt nguồn từ Vân Nam, {1} ở phía nam Trung Quốc, và chảy vào Việt Nam ở tỉnh Lào Cai. Con sông {2} dài hơn 1.100 ki-lô-mét, và gần một nửa nằm ở Việt Nam. Sông có tên như vậy vì mang theo phù sa màu nâu đỏ.

Loại đất này rất tốt cho việc trồng lúa. Qua hàng nghìn năm, con sông đã bồi đắp nên một vùng đất rộng và bằng phẳng, {3} được gọi là đồng bằng sông Hồng. Hàng triệu người sống ở đó. Con sông còn cho nước tưới ruộng và cá cho các chợ. Tuy nhiên, vào mùa mưa, sông có thể nguy hiểm, nên người dân đã đắp những con đê dài để bảo vệ nhà cửa {4} khỏi lũ lụt. Đồng bằng này là {5} nơi có nhiều làng nghề lâu đời, như Bát Tràng, nơi người dân làm gốm hàng trăm năm nay.""")

reading = ("""More people have travelled into space than to the deepest part of the ocean. This place is called the Challenger Deep, and it lies in the Pacific Ocean, almost eleven kilometres under the sea. If you put Mount Everest there, its top would still be about two kilometres below the water.

The first two people to reach the bottom were Jacques Piccard and Don Walsh. In January 1960, they went down in a small, strong ship called the Trieste. The journey down took nearly five hours, but they stayed on the bottom for only about twenty minutes. In 2012, the film director James Cameron became the first person to go there alone.

It is completely dark at that depth, the water is very cold, and it presses on everything with great force. A normal submarine would be crushed. However, scientists have found living things even there. They believe that we still have a lot to learn, because most of the ocean floor has never been seen by human eyes. Robots can help, but Cameron says that nothing is as good as seeing it for yourself.""", [
 ask("Where is the Challenger Deep?", "In the Pacific Ocean.|On Mount Everest.|In space.|In the Atlantic Ocean.", "Tìm địa danh ở đoạn 1.", "Đoạn 1: it lies in the Pacific Ocean.", ("Everest chỉ dùng để so sánh độ cao.", "Vũ trụ chỉ dùng để so sánh số người đến.", "Bài không nhắc Đại Tây Dương."), "Challenger Deep ở đâu? – Ở Thái Bình Dương."),
 ask("How long did Piccard and Walsh stay on the bottom?", "About twenty minutes.|Nearly five hours.|Two days.|Twelve years.", "Tìm từ stayed ở đoạn 2.", "Đoạn 2: they stayed on the bottom for only about twenty minutes.", ("Gần năm tiếng là thời gian lặn xuống.", "Bài không nói vậy.", "Bài không nói vậy."), "Piccard và Walsh ở dưới đáy bao lâu? – Khoảng hai mươi phút."),
 ask("What did James Cameron do in 2012?", "He went to the bottom alone.|He made the first submarine.|He climbed Mount Everest.|He travelled with Don Walsh.", "Tìm năm 2012 ở đoạn 2.", "Đoạn 2: the first person to go there alone.", ("Bài không nói vậy.", "Bài không nói ông leo Everest.", "Don Walsh đi cùng Piccard năm 1960."), "James Cameron làm gì năm 2012? – Một mình xuống tới đáy."),
 ask("A normal submarine cannot go to the Challenger Deep because ___.", "the force of the water is too great|it is too expensive|there is no light|it has no robots", "Đọc hai câu đầu đoạn 3.", "Nước ép với lực rất lớn: A normal submarine would be crushed.", ("Bài không nói về giá tiền.", "Bóng tối không làm hỏng tàu.", "Bài không nêu lí do này."), "Tàu ngầm thường không xuống được vì sức ép của nước quá lớn."),
 ask("Which of the following statements is NOT true?", "Nothing can live in the Challenger Deep.|Most of the ocean floor has never been seen.|The water there is very cold.|The Trieste went down in 1960.", "Đối chiếu từng phương án với bài.", "Đoạn 3: scientists have found living things even there.", ("Có trong đoạn 3.", "Có trong đoạn 3.", "Có trong đoạn 2."), "Điều nào KHÔNG đúng? – Không gì sống được ở Challenger Deep."),
], """Bài đọc nói về nơi sâu nhất đại dương và những người từng đến đó. Câu hỏi con số: phân biệt thời gian lặn xuống và thời gian ở dưới đáy.""",
"""Số người từng bay vào vũ trụ nhiều hơn số người từng đến nơi sâu nhất đại dương. Nơi này gọi là Challenger Deep, nằm ở Thái Bình Dương, sâu gần mười một ki-lô-mét dưới mặt biển. Nếu đặt đỉnh Everest vào đó, đỉnh núi vẫn còn cách mặt nước khoảng hai ki-lô-mét.

Hai người đầu tiên xuống tới đáy là Jacques Piccard và Don Walsh. Tháng 1 năm 1960, họ lặn xuống trong một con tàu nhỏ và chắc chắn tên là Trieste. Hành trình xuống mất gần năm tiếng, nhưng họ chỉ ở dưới đáy khoảng hai mươi phút. Năm 2012, đạo diễn phim James Cameron trở thành người đầu tiên một mình đến đó.

Ở độ sâu ấy trời hoàn toàn tối, nước rất lạnh và ép lên mọi vật với một lực rất lớn. Một chiếc tàu ngầm bình thường sẽ bị bẹp nát. Thế nhưng các nhà khoa học vẫn tìm thấy sinh vật sống ở đó. Họ tin rằng chúng ta còn nhiều điều phải học, vì phần lớn đáy đại dương chưa từng được con người nhìn thấy. Rô-bốt có thể giúp, nhưng Cameron nói không gì bằng tự mắt mình nhìn thấy.""")

rws = ([
 rw("They gave my brother a new schoolbag on his first day at school.", "My brother was", "given a new schoolbag {|by them }on his first day at school", "Bị động với hai tân ngữ: người + was given + vật.", "gave my brother → My brother was given.", "Anh trai tôi được tặng một chiếc cặp mới vào ngày đầu đi học."),
 rw("Watching the sunrise on the beach is wonderful.", "It is", "wonderful to watch the sunrise on the beach || wonderful watching the sunrise on the beach", "V-ing + is + tính từ = It is + tính từ + to V.", "Watching … is wonderful → It is wonderful to watch.", "Ngắm bình minh trên bãi biển thật tuyệt."),
 rw("It is raining, so we can't play outside.", "If it", "{weren't|wasn't|were not|was not} raining, we could play outside || {weren't|wasn't|were not|was not} raining, we would be able to play outside || {didn't|did not} rain, we could play outside", "Câu điều kiện loại 2: trái với hiện tại.", "is raining → weren't raining; can't → could.", "Nếu trời không mưa, chúng tôi có thể chơi ngoài trời."),
 rw("I haven't been to the dentist for a year.", "The last time I", "{went to|visited|saw} the dentist was {a|one} year ago || was at the dentist was {a|one} year ago", "The last time + quá khứ đơn + was + … ago.", "haven't been … for a year → went … a year ago.", "Lần cuối tôi đi khám răng là một năm trước."),
 rw("“Please open your books,” the teacher said to the class.", "The teacher told", "the class to open their books || them to open their books", "Câu mệnh lệnh gián tiếp: told somebody to V.", "open your books → to open their books.", "Cô giáo bảo cả lớp mở sách."),
], """• was given. • It is + adj + to V. • điều kiện loại 2. • The last time … ago. • told sb to V.""")

cues = ([
 cu("I / not / hear / from / my cousin / a long time.", "I {have not|haven't} heard from my cousin {for|in} a long time", "hear from; for a long time → hiện tại hoàn thành.", "haven't heard from … for a long time.", "Lâu rồi tôi không nhận được tin của em họ."),
 cu("The book fair / take place / our school / from / 10 to 15 March.", "The book fair {will take|takes|took|is going to take} place {at|in} our school from 10 to 15 March || The book fair {will take|takes|took} place {at|in} our school from {|the }10th to {|the }15th {|of }March", "take place: diễn ra; from … to.", "will take place at our school.", "Hội sách sẽ diễn ra ở trường tôi từ ngày 10 đến 15 tháng 3."),
 cu("She / be / too / tired / finish / her homework / last night.", "She was too tired to finish her homework last night", "too + tính từ + to V: quá … nên không thể.", "was too tired to finish.", "Tối qua cô ấy quá mệt nên không làm xong bài tập."),
 cu("My father / used to / work / a factory / when / he / be / twenty.", "My father used to work {in|at|for} a factory when he was {twenty|20}", "used to + V: đã từng (thói quen, việc trong quá khứ).", "used to work; when he was twenty.", "Bố tôi từng làm việc ở nhà máy khi hai mươi tuổi."),
 cu("It / be / kind / you / carry / this bag / me.", "{It is|It's|It was} {|very |so }kind of you to carry this bag for me", "It is kind of somebody to V.", "kind of you to carry.", "Bạn thật tốt bụng khi xách túi này giúp tôi."),
], """• haven't heard … for a long time. • take place. • too … to V. • used to V. • kind of sb to V.""")

build(16, Y20, phon, mcq, wfs, cl, reading, rws, cues)
