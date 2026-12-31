from kit9 import *

mcq = ([
 mc(G, "The most beautiful photos ___ by the judges will hang in the town hall.", "chosen|are chosen|choosing|having chosen", "Rút gọn mệnh đề quan hệ bị động → V3.", "= which are chosen → chosen.", ("Thừa động từ chia.", "choosing mang nghĩa chủ động.", "having chosen mang nghĩa chủ động."), "Những bức ảnh đẹp nhất được ban giám khảo chọn sẽ treo ở tòa thị chính."),
 mc(G, "However ___ after the match, the players signed every shirt.", "tired they were|tired were they|they were tired|tiring they were", "However + adj + S + V.", "→ However tired they were.", ("Không đảo ngữ.", "Tính từ phải đứng ngay sau However.", "tiring tả sự việc, không tả người."), "Dù sau trận đấu mệt đến đâu, các cầu thủ vẫn kí lên mọi chiếc áo."),
 mc(G, "The number of visitors to the caves ___ gone up again this spring.", "has|have|are|were", "The number of + N số nhiều + V số ít.", "→ has gone up.", ("Dùng với A number of.", "are không đi với gone up ở đây.", "Sai thì và sai số."), "Mùa xuân này số khách tới các hang động lại tăng."),
 mc(G, "___ enough sleep is the best preparation for an exam.", "Getting|Get|Gets|To getting", "V-ing làm chủ ngữ.", "→ Getting enough sleep is ….", ("Động từ nguyên mẫu không to không làm chủ ngữ.", "Động từ chia không làm chủ ngữ.", "Sai cấu trúc."), "Ngủ đủ giấc là cách chuẩn bị tốt nhất cho kì thi."),
 mc(G, "The driver insisted ___ our bags to the hotel door.", "on carrying|to carry|carrying|for carrying", "insist on V-ing: khăng khăng.", "→ insisted on carrying.", ("insist không đi với to V.", "Thiếu on.", "insist on, không phải for."), "Bác tài khăng khăng xách túi của chúng tôi tới tận cửa khách sạn."),
 mc(V, "___ to a passing fisherman, the two swimmers were saved.", "Thanks|Owing it|Because|Despite", "thanks to: nhờ có.", "+ to a passing fisherman → Thanks.", ("Thừa it.", "because of, không phải because to.", "despite không có to."), "Nhờ một ngư dân đi ngang qua, hai người bơi đã được cứu."),
 mc(V, "Which cartoon ___ would you choose for a school T-shirt?", "character|person|personality|role", "cartoon character: nhân vật hoạt hình.", "Cụm cố định → character.", ("person: người thật.", "personality: tính cách.", "role: vai trò."), "Bạn sẽ chọn nhân vật hoạt hình nào để in lên áo phông của trường?"),
 mc(V, "Why would he sell a car that he bought yesterday? It doesn't make ___.", "sense|reason|meaning|truth", "make sense: hợp lí.", "Cụm cố định → sense.", ("Không nói make reason.", "Không nói make meaning.", "Không nói make truth."), "Sao anh ta lại bán chiếc xe mới mua hôm qua? Thật vô lí."),
 mc(V, "She read the angry letter twice, ___ it up and threw it into the fire.", "tore|filled|put|worked", "tear up: xé vụn.", "Xé rồi ném vào lửa → tore up.", ("fill up: đổ đầy.", "put up: dựng lên.", "work up: khơi dậy."), "Bà đọc lá thư giận dữ hai lần, xé vụn rồi ném vào lửa."),
 mc(V, "The school ___ every new student with a map and a timetable.", "provides|gives|offers|lends", "provide somebody with something.", "+ with → provides.", ("give somebody something, không có with.", "offer somebody something, không có with.", "lend somebody something, không có with."), "Trường phát cho mỗi học sinh mới một tấm bản đồ và thời khóa biểu."),
 mc(V, "The pianist's playing was ___; there wasn't a single wrong note.", "faultless|worthless|careless|helpless", "faultless: không lỗi, hoàn hảo.", "Không sai nốt nào → faultless.", ("worthless: vô giá trị.", "careless: bất cẩn.", "helpless: bất lực."), "Tiếng đàn của nghệ sĩ hoàn hảo; không sai một nốt nào.", ["faultless|ˈfɔːltləs|hoàn hảo, không có lỗi"]),
 mc(C, "“Oh no! I've left my phone on the bus!” – “___”", "Calm down. Let's ring the number.|What a lovely surprise!|You're welcome.|Thanks for the call.", "Trấn an và đề nghị giúp.", "Bạn mất điện thoại → trấn an, gọi thử vào số đó.", ("Dùng khi có tin vui.", "Dùng đáp lại lời cảm ơn.", "Không ai gọi điện cả."), "“Ôi không! Mình để quên điện thoại trên xe buýt rồi!” – “Bình tĩnh. Mình gọi thử vào số đó xem.”"),
], """• chosen by (rút gọn bị động). • However + adj + S + V. • The number of … + V số ít. • V-ing làm chủ ngữ. • insist on V-ing. • thanks to; cartoon character; make sense; tear up; provide somebody with; faultless.""")

wfs = ([
 fw("Thin shoes are ___ for walking in the mountains. (SUIT)", "unsuitable", "suit → suitable → unsuitable: không phù hợp.", "Giày mỏng không hợp đi núi.", "Giày mỏng không phù hợp để đi bộ trên núi.", ["unsuitable|ʌnˈsuːtəbl|không phù hợp"]),
 fw("In the ___ of the head teacher, Mrs Loan will open the meeting. (ABSENT)", "absence", "absent → absence: sự vắng mặt.", "in the absence of: khi … vắng mặt.", "Khi hiệu trưởng vắng mặt, cô Loan sẽ khai mạc cuộc họp.", ["absence|ˈæbsəns|sự vắng mặt"]),
 fw("___, the museum was closed, so we went to the park instead. (FORTUNE)", "Unfortunately", "fortune → fortunate → unfortunately: đáng tiếc.", "Đứng đầu câu, nghĩa tiêu cực → Unfortunately.", "Đáng tiếc là bảo tàng đóng cửa, nên chúng tôi ra công viên.", ["unfortunately|ʌnˈfɔːtʃənətli|đáng tiếc"]),
 fw("The view from the top of the pass is ___. (SPECTACLE)", "spectacular", "spectacle → spectacular: hùng vĩ, ngoạn mục.", "is + tính từ.", "Quang cảnh nhìn từ đỉnh đèo thật ngoạn mục.", ["spectacular|spekˈtækjələ|ngoạn mục"]),
 fw("Can you give us a ___ of the man who took your bag? (DESCRIBE)", "description", "describe → description: sự mô tả.", "a … of → danh từ.", "Bạn có thể mô tả người đàn ông lấy túi của bạn không?", ["description|dɪˈskrɪpʃn|sự mô tả"]),
 fw("My first ___ of the city was one of noise and light. (IMPRESS)", "impression", "impress → impression: ấn tượng.", "first impression: ấn tượng đầu tiên.", "Ấn tượng đầu tiên của tôi về thành phố là tiếng ồn và ánh sáng.", ["impression|ɪmˈpreʃn|ấn tượng"]),
 fw("The hotel stands in beautiful ___, with a lake on one side. (SURROUND)", "surroundings", "surround → surroundings: khung cảnh xung quanh.", "in beautiful + danh từ, luôn số nhiều.", "Khách sạn nằm giữa khung cảnh đẹp, một bên là hồ.", ["surroundings|səˈraʊndɪŋz|khung cảnh xung quanh"]),
 fw("His story was so ___ that not even his mother believed it. (CREDIBLE)", "incredible", "credible → incredible: khó tin.", "Mẹ cũng không tin → incredible.", "Câu chuyện của cậu khó tin đến mức mẹ cậu cũng không tin.", ["incredible|ɪnˈkredəbl|khó tin"]),
], """• unsuitable, spectacular, incredible. • absence, description, impression, surroundings. • Unfortunately.""")

errors = ([
 fix("I wish I [can] play the drums as well as you do.", "could", "wish + quá khứ (hiện tại không có thật).", "→ I wish I could.", "Ước gì tôi chơi trống giỏi như bạn."),
 fix("We are having our kitchen [paint] this weekend.", "painted", "have something done: thuê làm.", "→ having our kitchen painted.", "Cuối tuần này chúng tôi thuê người sơn bếp."),
 fix("The woman [who] car blocked the gate has come to say sorry.", "whose", "whose + danh từ.", "car của người phụ nữ → whose.", "Người phụ nữ có chiếc xe chắn cổng đã đến xin lỗi."),
 fix("I'd rather [to stay] in and read than go out in this wind.", "stay", "would rather + V nguyên mẫu.", "→ I'd rather stay.", "Tôi thà ở nhà đọc sách còn hơn ra ngoài trong gió này."),
 fix("It was [too] dark that we couldn't read the road signs.", "so", "so + adj + that.", "→ so dark that.", "Trời tối đến nỗi chúng tôi không đọc được biển báo."),
], """• wish + quá khứ. • have something done. • whose + N. • would rather V. • so … that.""")

preps = ([
 pp("It's ___ time you learned to iron your own shirts.", "about|high", "It's about time + S + quá khứ: đã đến lúc.", "→ It's about time.", "Đã đến lúc em phải học cách tự là áo rồi."),
 pp("Doctors who are ___ call must keep their phones switched on.", "on", "be on call: đang trực.", "→ on call.", "Bác sĩ đang trực phải luôn mở điện thoại."),
 pp("Go ahead, I'll catch ___ with you at the corner.", "up", "catch up with: đuổi kịp.", "→ catch up with you.", "Cứ đi trước đi, mình sẽ đuổi kịp cậu ở góc phố."),
 pp("Taking pictures here is ___ the law.", "against", "against the law: trái luật.", "→ against the law.", "Chụp ảnh ở đây là trái luật."),
 pp("The old town is well known ___ its lanterns.", "for", "well known for: nổi tiếng về.", "→ known for.", "Phố cổ nổi tiếng với những chiếc đèn lồng."),
], """• It's about time; on call; catch up with; against the law; well known for.""")

cl = ("Đọc bài về một lớp học làm máy ảnh từ hộp bánh và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Our physics teacher, Mr Dai, says that anybody can take a photograph with a biscuit tin. We laughed, {1} he made us do it.

First we painted the inside of the tin black. Then we made a tiny hole in the lid with a needle and covered it {2} tape. In a dark room, Mr Dai put a piece of special paper inside. That was our camera. It had no glass, no buttons and no screen.

You have to be {3}. We put the tin on a wall, took off the tape and waited for a whole minute, because so {4} light comes through the hole. People who walked past do not appear in the picture at all; they were moving too {5}. My friend Hanh sat perfectly still, and she looks {6} a ghost in an empty street.

Of the thirty pictures that we made, only eleven were any {7}. But I have three thousand photos on my phone and I never look at them. The one from the biscuit tin is {8} on my bedroom wall.""",
[
 ("so|because|unless|although", "so: vì vậy.", "Chúng tôi cười, nên thầy bắt làm thử → so.", ("because chỉ nguyên nhân, ngược nghĩa.", "unless: trừ khi.", "although: mặc dù.")),
 ("with|by|of|on", "cover something with: phủ, dán bằng.", "→ covered it with tape.", ("cover không đi với by ở thể chủ động.", "Không nói cover something of.", "Sai giới từ.")),
 ("patient|patience|impatient|patiently", "be + tính từ: kiên nhẫn.", "Phải chờ cả phút → patient.", ("Danh từ, không hợp với You have to be.", "Trái nghĩa.", "Trạng từ không đứng sau be ở đây.")),
 ("little|few|much|small", "little + danh từ không đếm được.", "Ánh sáng lọt qua rất ít → so little light.", ("few + danh từ đếm được.", "Trái nghĩa: phải chờ lâu vì ít ánh sáng.", "small không tả lượng ánh sáng.")),
 ("fast|slow|hardly|still", "move fast: di chuyển nhanh.", "Đi quá nhanh nên không hiện lên ảnh.", ("Trái nghĩa.", "hardly: hầu như không.", "Trái nghĩa.")),
 ("like|as|similar|alike", "look like + danh từ: trông như.", "→ looks like a ghost.", ("look as không đi với danh từ như vậy.", "similar to.", "alike không đứng trước danh từ.")),
 ("good|well|better|best", "any good: ra gì, đạt.", "Cụm cố định → any good.", ("well là trạng từ.", "Câu không so sánh.", "Câu không so sánh.")),
 ("hanging|hung up it|hang|hangs", "be + V-ing: đang treo.", "is hanging on the wall.", ("Thừa it.", "Cần V-ing sau is.", "Không chia hai động từ liền nhau.")),
],
"""• so; cover … with; patient; so little light; move fast; look like; any good; be hanging.""",
"""Thầy Đại dạy vật lí của chúng tôi nói rằng ai cũng chụp được ảnh bằng hộp bánh quy. {1}Chúng tôi cười, thế là thầy bắt chúng tôi làm thử.

Đầu tiên, chúng tôi sơn đen bên trong hộp. {2}Rồi chúng tôi dùng kim chọc một lỗ bé xíu trên nắp và dán băng dính lên. Trong phòng tối, thầy Đại đặt một tờ giấy đặc biệt vào trong. Đó là máy ảnh của chúng tôi. Nó không có kính, không có nút bấm và không có màn hình.

{3}Bạn phải kiên nhẫn. {4}Chúng tôi đặt hộp lên bờ tường, bóc băng dính và đợi trọn một phút, vì ánh sáng lọt qua lỗ rất ít. {5}Những người đi ngang qua không hề xuất hiện trong ảnh; họ di chuyển quá nhanh. {6}Bạn Hạnh của tôi ngồi yên phăng phắc, và trông bạn ấy như một bóng ma giữa con phố vắng.

{7}Trong ba mươi bức ảnh chúng tôi làm, chỉ có mười một bức là tạm được. Nhưng tôi có ba nghìn bức ảnh trong điện thoại mà chẳng bao giờ xem. {8}Bức ảnh từ hộp bánh quy thì đang treo trên tường phòng ngủ của tôi.""")

reading = ("Đọc bài về một hiệu ảnh ở thị trấn nhỏ và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Mr Thuan's photo shop is the oldest business in our town. In the front window there is a row of wedding pictures, and under it a sign: "If you are in the window and you don't like it, please tell me."

When he opened the shop in 1981, a photograph was an event. Families came down from the hills in their best clothes. Mr Thuan had only twelve pictures on each film, and film was expensive, so he took his time. He moved an elbow here, a chair there, and told a joke just before he pressed the button. Most people went home with a single photograph and kept it all their lives.

Then everybody got a phone. "I thought I was finished," he says. For two years he sold more umbrellas than pictures. His son wanted him to turn the place into a café.

What saved him was a flood. In 2017 the river came into hundreds of houses, and afterwards people began to arrive with plastic bags. Inside were wet, dirty photographs, often stuck together. They asked if he could do anything. He washed the pictures in clean water, hung them up like socks, and spent his evenings repairing faces on an old computer. He charged almost nothing. "Nobody cried about the television," he says. "They cried about these."

Now the work comes from all over the province. Last year a woman brought a picture that had been folded in a wallet for forty years. The fold went right through her father's face. Mr Thuan searched his own boxes, because he never throws a film away, and there was the same man, a second later, laughing at the joke. She had never seen her father laugh.""",
[
 ask("What does the sign in the window tell us about Mr Thuan?", "He cares about how people feel.|He is proud of his prices.|He wants to sell the shop.|He doesn't like weddings.", "Suy luận: “If you are in the window and you don't like it, please tell me.”", "Ông sẵn sàng gỡ ảnh nếu người trong ảnh không thích.", ("Tấm biển không nói về giá.", "Con trai ông mới muốn đổi cửa hàng.", "Ông trưng bày ảnh cưới."), "Tấm biển cho biết gì về ông Thuận? – Ông quan tâm tới cảm xúc của mọi người."),
 ask("Why did Mr Thuan work slowly in the 1980s?", "He couldn't afford to waste film.|His camera was broken.|His customers were always late.|He was still learning his job.", "Tìm ý: “only twelve pictures on each film, and film was expensive”.", "Phim đắt nên ông chụp cẩn thận từng kiểu.", ("Bài không nói máy hỏng.", "Bài không nói khách tới muộn.", "Bài không nói ông mới học nghề."), "Vì sao ngày đó ông làm chậm rãi? – Ông không thể phí phim."),
 ask("What happened after everyone got a phone?", "He almost lost his business.|He opened a café.|He sold phones.|He moved to another town.", "Tìm ý: “I thought I was finished”; bán ô nhiều hơn ảnh.", "Việc kinh doanh gần như chấm dứt.", ("Con trai chỉ muốn vậy thôi.", "Ông bán ô, không bán điện thoại.", "Ông vẫn ở thị trấn."), "Chuyện gì xảy ra khi ai cũng có điện thoại? – Ông suýt mất cửa hàng."),
 ask("What does Mr Thuan mean by “Nobody cried about the television”?", "Photographs mattered more to people than expensive things.|The televisions were not damaged.|People had already bought new televisions.|Televisions were cheap to repair.", "Suy luận: “They cried about these.”", "Tivi mua lại được, ảnh gia đình thì không.", ("Bài không nói tivi còn nguyên.", "Bài không nhắc tới.", "Bài không nhắc tới việc sửa tivi."), "Câu nói của ông nghĩa là gì? – Với mọi người, ảnh quý hơn đồ đắt tiền."),
 ask("How was Mr Thuan able to help the woman with the folded picture?", "He had kept his old films.|He remembered her father's name.|He bought a new computer.|He drew her father's face again.", "Tìm ý: “he never throws a film away”.", "Ông tìm thấy kiểu ảnh khác trong hộp phim cũ.", ("Bài không nói ông nhớ tên.", "Ông dùng máy tính cũ.", "Ông tìm được ảnh khác, không vẽ lại."), "Nhờ đâu ông giúp được người phụ nữ? – Ông giữ lại các cuộn phim cũ."),
], """• event: sự kiện. • take one's time: thong thả. • elbow: khuỷu tay. • flood: trận lụt. • stuck together: dính vào nhau. • fold: gấp, nếp gấp. • charge: tính tiền.
Mẹo làm bài: đoạn cuối nhắc lại chi tiết “a joke just before he pressed the button” ở đoạn hai; hãy nối các chi tiết với nhau.""",
"""Hiệu ảnh của ông Thuận là cửa hàng lâu đời nhất thị trấn tôi. Ở cửa kính phía trước có một hàng ảnh cưới, và bên dưới là tấm biển: "Nếu bạn có mặt trong cửa kính này mà không thích, xin hãy cho tôi biết."

Khi ông mở cửa hàng năm 1981, chụp một tấm ảnh là cả một sự kiện. Các gia đình từ trên núi xuống trong bộ quần áo đẹp nhất. Mỗi cuộn phim ông Thuận chỉ chụp được mười hai kiểu, mà phim thì đắt, nên ông làm thong thả. Ông chỉnh khuỷu tay chỗ này, cái ghế chỗ kia, và kể một câu chuyện cười ngay trước khi bấm máy. Hầu hết mọi người về nhà với một tấm ảnh duy nhất và giữ nó suốt đời.

Rồi ai cũng có điện thoại. "Tôi tưởng mình hết thời," ông nói. Suốt hai năm, ông bán ô nhiều hơn bán ảnh. Con trai muốn ông biến nơi này thành quán cà phê.

Thứ cứu ông là một trận lụt. Năm 2017, nước sông tràn vào hàng trăm ngôi nhà, và sau đó người ta bắt đầu mang túi ni lông tới. Bên trong là những tấm ảnh ướt, bẩn, nhiều tấm dính vào nhau. Họ hỏi ông có làm gì được không. Ông rửa ảnh bằng nước sạch, phơi lên như phơi tất, và dành các buổi tối sửa lại từng khuôn mặt trên chiếc máy tính cũ. Ông gần như không lấy tiền. "Chẳng ai khóc vì cái tivi," ông nói. "Họ khóc vì những tấm này."

Giờ đây người khắp tỉnh gửi ảnh tới. Năm ngoái, một phụ nữ mang tới tấm ảnh đã gấp trong ví bốn mươi năm. Nếp gấp chạy ngang qua đúng khuôn mặt bố cô. Ông Thuận lục lại các hộp của mình, vì ông không bao giờ vứt cuộn phim nào, và ở đó có đúng người đàn ông ấy, một giây sau, đang cười vì câu chuyện cười. Cô chưa bao giờ thấy bố cười.""")

op = ("Đọc bài về bệnh cảm lạnh và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""“Put on your coat or you'll catch {1} cold!” Every child has heard this. But can cold weather really make you ill?

A cold is caused {2} a virus. If there is no virus around you, you can stand in the snow all day and you will not catch one. (You will, of course, be very unhappy.) So why do more people {3} ill in winter? One reason is simple. When the weather is bad, we stay indoors with the windows closed, and we sit close to each {4}. If one person coughs, everybody else breathes the same air.

There may be another reason. Some scientists think that when the nose gets cold, it is not so good {5} fighting viruses. In that case your grandmother was {6} completely wrong.

What can you do? Wash your hands often, open the windows from {7} to time, and get enough sleep. And wear the coat anyway. It will make your grandmother happy, {8} is a good thing in any weather.""",
[
 ("a", "catch a cold: bị cảm lạnh.", "→ catch a cold.",),
 ("by", "be caused by: do … gây ra.", "→ caused by a virus."),
 ("get|become|fall|feel|are", "get ill: bị ốm.", "→ get ill in winter."),
 ("other", "each other: nhau.", "→ close to each other."),
 ("at", "good at + V-ing.", "→ good at fighting."),
 ("not", "not completely wrong: không hẳn là sai.", "Lí do thứ hai cho thấy bà cũng có phần đúng → not."),
 ("time", "from time to time: thỉnh thoảng.", "Cụm cố định → time."),
 ("which", "…, which: thay cho cả ý trước.", "Làm bà vui, điều đó là tốt → which."),
],
"""• catch a cold; caused by; get ill; each other; good at; not completely; from time to time; …, which.""",
"""{1}“Mặc áo khoác vào không là cảm lạnh đấy!” Đứa trẻ nào cũng từng nghe câu này. Nhưng trời lạnh có thật sự làm bạn ốm không?

{2}Cảm lạnh do vi-rút gây ra. Nếu quanh bạn không có vi-rút, bạn có thể đứng trong tuyết cả ngày mà không bị cảm. (Tất nhiên, bạn sẽ rất khổ sở.) {3}Vậy tại sao mùa đông nhiều người bị ốm hơn? Một lí do rất đơn giản. {4}Khi thời tiết xấu, chúng ta ở trong nhà đóng kín cửa sổ và ngồi gần nhau. Nếu một người ho, mọi người khác hít cùng bầu không khí ấy.

Có thể còn lí do khác. {5}Một số nhà khoa học cho rằng khi mũi bị lạnh, nó chống vi-rút không còn tốt nữa. {6}Nếu vậy thì bà bạn không hẳn là sai.

Bạn có thể làm gì? {7}Hãy rửa tay thường xuyên, thỉnh thoảng mở cửa sổ và ngủ đủ giấc. Và cứ mặc áo khoác vào. {8}Bà bạn sẽ vui, mà điều đó thì thời tiết nào cũng tốt.""")

rws = ([
 re_("I didn't know that you were ill, so I didn't visit you. → If I ___ that you were ill, I would have visited you.", ["had known"], "Điều kiện loại 3: If + had V3.", "didn't know → had known.", "Nếu biết bạn ốm thì tôi đã đến thăm bạn."),
 re_("When she opened the box, she found a tiny kitten. → On ___ the box, she found a tiny kitten.", ["opening"], "On + V-ing = When + S + V.", "→ On opening.", "Khi mở hộp ra, cô thấy một chú mèo con bé xíu."),
 re_("After three tries, Dung managed to start the engine. → After three tries, Dung succeeded ___ the engine.", ["in starting"], "succeed in V-ing: thành công.", "managed to start → succeeded in starting.", "Sau ba lần thử, Dũng đã nổ được máy."),
 re_("They did not realise that the bridge was closed. → Little ___ that the bridge was closed.", ["did they realise", "did they realize"], "Little + trợ động từ + S + V.", "→ did they realise.", "Họ đâu có biết là cây cầu đã đóng."),
 re_("Her joy was so great that she started to dance. → Such ___ that she started to dance.", ["was her joy"], "Such + be + N + that: đảo ngữ.", "→ Such was her joy.", "Cô vui đến mức bắt đầu nhảy múa."),
 re_("There are no seats left on the night train. → All the seats on the night train ___.", ["have been sold", "are reserved", "have been reserved", "are occupied", "are full", "have been booked", "have been taken", "are taken", "are sold", "are booked", "have already been sold", "have already been booked", "have already been taken", "are sold out", "have been sold out", "have gone", "are gone"], "Bị động hiện tại hoàn thành.", "no seats left → have been sold.", "Vé chuyến tàu đêm đã bán hết."),
], """• If … had known. • On V-ing. • succeed in V-ing. • Little did …. • Such was …. • have been sold.""")

kws = ([
 key("I still haven't decided which club to join. (MIND) → I still haven't ___ about which club to join.", ["made up my mind", "made my mind up"], "make up one's mind: quyết định.", "decided → made up my mind.", "Tôi vẫn chưa quyết định vào câu lạc bộ nào."),
 key("My neighbours and I are good friends. (GET) → I ___ my neighbours.", ["get on well with", "get along well with", "get on very well with", "get along very well with", "get on really well with", "get on with", "get along with"], "get on well with: hòa hợp với.", "good friends → get on well with.", "Tôi rất hòa hợp với hàng xóm."),
 key("She forgets people's faces very easily. (MEMORY) → She ___ faces.", ["has a bad memory for", "has a poor memory for", "has a terrible memory for", "has a very bad memory for", "has a very poor memory for", "doesn't have a good memory for", "does not have a good memory for", "hasn't got a good memory for", "has no memory for"], "have a bad memory for: nhớ kém.", "→ has a bad memory for.", "Cô ấy nhớ mặt người rất kém."),
 key("Stop avoiding the subject and tell me what happened! (BUSH) → Stop ___ and tell me what happened!", ["beating about the bush", "beating around the bush"], "beat about the bush: nói vòng vo.", "→ beating about the bush.", "Đừng vòng vo nữa, kể tớ nghe chuyện gì đã xảy ra đi!"),
 key("Mr Tan was once the village postman. (USED) → Mr Tan ___ the village postman.", ["used to be"], "used to be: đã từng là.", "→ used to be.", "Ông Tân từng là người đưa thư của làng."),
], """• make up one's mind. • get on well with. • have a bad memory for. • beat about the bush. • used to be.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe một cuộc phỏng vấn trên đài với Philip, một tay đua xe đạp chuyên nghiệp. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Presenter: Philip, you've been a professional cyclist for four years now. Did you always dream of this?
Philip: Not at all. I was a swimmer. I hurt my shoulder, and the doctor told me to ride a bike to stay fit. I never went back to the pool.
Presenter: What does a normal day look like?
Philip: People imagine that we ride all day. In fact, it's four hours on the road, then an hour with the team doctor. And then I sleep. Sleeping is part of the job!
Presenter: And the food?
Philip: Rice for breakfast, rice for lunch, rice for dinner. I don't mind the rice. What I miss is choosing for myself.
Presenter: What's the hardest thing about your life?
Philip: It isn't the mountains, and it isn't the rain. It's my daughter's birthday. She's five, and I've been at home for only one of them.
Presenter: That must be difficult. And what about next season? Do you want to win a big race?
Philip: Everyone asks me that. My job is to help our leader win. I ride in front of him and keep the wind off. If he wins, I've won.
Presenter: Don't you ever want to be the leader?
Philip: No, thanks. He has to talk to journalists every day!""",
[
 lq("Why did Philip start cycling?", "He had an injury.|His parents were cyclists.|He lost a swimming race.|He couldn't swim.", "“I hurt my shoulder, and the doctor told me to ride a bike to stay fit.”", ("Bài không nhắc tới bố mẹ.", "Anh nghỉ bơi vì đau vai, không phải vì thua.", "Anh từng là vận động viên bơi."), "Vì sao Philip bắt đầu đạp xe? – Anh bị chấn thương."),
 lq("How long does Philip ride on a normal day?", "Four hours|One hour|Five hours|All day", "“it's four hours on the road”", ("Một tiếng là gặp bác sĩ của đội.", "Bốn tiếng đạp xe cộng một tiếng gặp bác sĩ.", "Đó là điều mọi người tưởng."), "Ngày thường Philip đạp xe bao lâu? – Bốn tiếng."),
 lq("What does Philip dislike about his meals?", "He can't decide what to eat.|He hates rice.|They are too small.|He has to cook them.", "“What I miss is choosing for myself.”", ("Anh nói không ngại ăn cơm.", "Bài không nói bữa ăn ít.", "Bài không nói anh phải nấu."), "Philip không thích điều gì ở bữa ăn? – Không được tự chọn món."),
 lq("What does he find most difficult?", "Being away from his family|Climbing mountains|Riding in the rain|Getting up early", "“It's my daughter's birthday… I've been at home for only one of them.”", ("“It isn't the mountains”.", "“it isn't the rain”.", "Bài không nhắc tới dậy sớm."), "Điều gì khó khăn nhất với anh? – Phải xa gia đình."),
 lq("What does Philip say about winning?", "He is happy when his leader wins.|He wants to be the leader next season.|He has won several big races.|He thinks winning is not important.", "“My job is to help our leader win… If he wins, I've won.”", ("Anh trả lời “No, thanks.”", "Bài không nói vậy.", "Anh coi chiến thắng của đội trưởng là của mình."), "Philip nói gì về chiến thắng? – Anh vui khi đội trưởng thắng."),
], """• professional: chuyên nghiệp. • shoulder: vai. • stay fit: giữ sức khỏe. • mind: ngại, thấy phiền. • keep the wind off: chắn gió.
Mẹo làm bài: “It isn't …, and it isn't … It's …” – đáp án nằm sau It's.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một chương trình phát thanh giới thiệu ngày mở cửa vườn. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Presenter: This Sunday, thirty families in the town of Ashby are opening their gardens to visitors.
Presenter: You can go in any time from ten until four. Start at the church, where you'll get a map with all the gardens on it.
Presenter: The map costs three pounds, and it's your ticket too, so don't lose it. The money goes to the children's hospital.
Presenter: Don't miss number nine, Mill Lane. Mrs Potter has the tallest roses in the county. She waters them with cold tea.
Presenter: In the garden behind the school you can see old farm machines, and there's a small boat that children can play in.
Presenter: Tea and cakes are on sale at the fire station. You'll find toilets there as well.
Presenter: Please leave your cars in the field next to the river, because the streets are very narrow.
Presenter: And no ball games in the gardens, please. Last year Mrs Potter lost three roses and a window.""",
[
 ln("Get your map at the ___.", "church", "“Start at the church, where you'll get a map”", "Nhận bản đồ ở nhà thờ."),
 ln("Price of the map: £___", "3|three|3.00", "“The map costs three pounds”", "Giá bản đồ: 3 bảng."),
 ln("The money goes to the children's ___.", "hospital", "“The money goes to the children's hospital.”", "Tiền được chuyển cho bệnh viện nhi."),
 ln("9, Mill Lane: the tallest ___", "roses", "“Mrs Potter has the tallest roses in the county.”", "Số 9, Mill Lane: hoa hồng cao nhất."),
 ln("Tea, cakes and toilets: at the ___ station", "fire", "“Tea and cakes are on sale at the fire station.”", "Trà, bánh và nhà vệ sinh: ở trạm cứu hỏa."),
 ln("Car park: a field near the ___", "river", "“Please leave your cars in the field next to the river”", "Chỗ đỗ xe: bãi đất gần sông."),
], """• county: hạt, quận. • water (v): tưới. • on sale: được bán. • narrow: hẹp.
Mẹo làm bài: xem trước ghi chú để biết thứ tự thông tin; các chỗ trống luôn theo đúng thứ tự bài nghe.""")

build(38, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
