from kit7 import *

mcq = (
 mc(G, "My cousin is interested ___ collecting old coins.", "in|on|at|of", "be interested in + V-ing: thích, quan tâm đến.", "interested + in.", ("on không đi với interested.", "at không đi với interested.", "of không đi với interested."), "Anh họ tôi thích sưu tầm tiền xu cổ."),
 mc(C, "“___ having lunch at the new noodle shop?” – “Great idea!”", "How about|Why don't we|Let's|Would you like", "How about + V-ing: gợi ý.", "Theo sau là having → How about.", ("Why don't we + V nguyên mẫu.", "Let's + V nguyên mẫu.", "Would you like + to V."), "“Ăn trưa ở quán phở mới nhé?” – “Ý hay đấy!”"),
 mc(V, "Mai studies very ___, so her teachers are pleased with her.", "hard|hardly|good|careful", "hard (trạng từ): chăm chỉ; hardly: hầu như không.", "studies hard → thầy cô hài lòng.", ("hardly: hầu như không, trái nghĩa.", "Cần trạng từ, không dùng tính từ good.", "Cần trạng từ carefully."), "Mai học rất chăm nên thầy cô hài lòng về bạn ấy."),
 mc(G, "This stone bridge ___ more than a hundred years ago.", "was built|built|is built|has been built", "Bị động quá khứ đơn: was/were + V3.", "more than a hundred years ago → was built.", ("Cây cầu không tự xây.", "Có ago nên cần quá khứ đơn.", "Hiện tại hoàn thành không đi với ago."), "Cây cầu đá này được xây hơn một trăm năm trước."),
 mc(G, "Of the four seasons, my grandfather likes autumn ___.", "best|better|well|the better", "like … best: thích nhất.", "Of the four seasons → so sánh nhất.", ("better so sánh hai đối tượng.", "well không phải so sánh nhất.", "the better dùng cho hai đối tượng."), "Trong bốn mùa, ông tôi thích mùa thu nhất."),
 mc(G, "Would you mind if I ___ the fan?", "turned on|turn on|to turn on|turning on", "Would you mind if + S + quá khứ đơn.", "Would you mind if I turned on.", ("turn on dùng với Do you mind if.", "Sau I cần động từ chia thì.", "turning dùng với Would you mind + V-ing."), "Bạn có phiền không nếu tôi bật quạt?"),
 mc(V, "It's ___ to swim in this river because the water is very deep.", "dangerous|danger|dangerously|endanger", "It is + tính từ + to V.", "It's + tính từ → dangerous.", ("danger là danh từ.", "dangerously là trạng từ.", "endanger là động từ."), "Bơi ở con sông này nguy hiểm vì nước rất sâu."),
 mc(G, "Her new dress is the same colour ___ mine.", "as|like|with|to", "the same … as: giống như.", "the same colour + as.", ("like không đi với the same.", "with không đi với the same.", "to đi với similar."), "Váy mới của bạn ấy cùng màu với váy của tôi."),
 mc(G, "We must save water because our natural ___ are not endless.", "resources|disasters|scenes|habits", "natural resources: tài nguyên thiên nhiên.", "Nước là tài nguyên thiên nhiên → resources.", ("natural disasters: thiên tai.", "scene: cảnh.", "habit: thói quen."), "Chúng ta phải tiết kiệm nước vì tài nguyên thiên nhiên không vô tận.", ["natural resources|ˌnætʃrəl rɪˈzɔːsɪz|tài nguyên thiên nhiên"]),
 mc(V, "Every student in my class ___ part in the clean-up day last Sunday.", "took|made|did|had", "take part in: tham gia.", "took part in.", ("make không đi với part in.", "do không đi với part in.", "have không đi với part in theo nghĩa này."), "Mọi học sinh lớp tôi đều tham gia ngày dọn vệ sinh Chủ nhật vừa rồi.", ["take part in|teɪk ˈpɑːt ɪn|tham gia"]),
 """• interested in V-ing. • How about V-ing? • hard khác hardly. • was built … ago. • like best. • Would you mind if + quá khứ đơn. • the same … as. • take part in.""")

verbs = (
 vb("Many useful things ___ (invent) by young people every year.", "are invented", "Bị động hiện tại đơn: am/is/are + V3.", "every year; things … by people → are invented.", "Mỗi năm nhiều đồ vật hữu ích được người trẻ phát minh."),
 vb("It is important ___ (drink) enough water in hot weather.", "to drink", "It is + tính từ + to V.", "important → to drink.", "Uống đủ nước khi trời nóng là việc quan trọng."),
 vb("The girl ___ (sit) next to Hoa at the moment is my cousin.", "sitting || who is sitting || who's sitting || that is sitting", "Rút gọn mệnh đề quan hệ chủ động bằng V-ing.", "The girl who is sitting → sitting.", "Cô bé đang ngồi cạnh Hoa là em họ tôi."),
 vb("I ___ (not see) my old classmates for two years.", "{have not|haven't} seen", "for + khoảng thời gian → hiện tại hoàn thành.", "for two years → haven't seen.", "Tôi chưa gặp lại các bạn học cũ hai năm rồi."),
 vb("The sports hall can ___ (use) by all students after school.", "be used", "Bị động với can: can be + V3.", "Nhà thể thao được dùng → be used.", "Mọi học sinh đều có thể dùng nhà thể thao sau giờ học."),
 """• are V3 (bị động). • It is important to V. • V-ing rút gọn mệnh đề quan hệ. • haven't V3 for …. • can be V3.""")

wfs = (
 fw("The shop offers free home ___ on Saturdays. (DELIVER)", "delivery|deliveries", "deliver → delivery (danh từ): sự giao hàng.", "free home + danh từ.", "Cửa hàng giao hàng miễn phí tận nhà vào thứ Bảy.", ["delivery|dɪˈlɪvəri|sự giao hàng"]),
 fw("She left the party early without any ___. (EXPLAIN)", "explanation", "explain → explanation (danh từ), bỏ chữ i.", "any + danh từ.", "Cô ấy rời bữa tiệc sớm mà không giải thích gì.", ["explanation|ˌekspləˈneɪʃn|lời giải thích"]),
 fw("There is no easy ___ to the problem of traffic jams. (SOLVE)", "solution", "solve → solution (danh từ); solution to.", "no easy + danh từ + to.", "Không có giải pháp dễ dàng cho nạn tắc đường.", ["solution|səˈluːʃn|giải pháp"]),
 fw("My father always drives more ___ when it is foggy. (CARE)", "carefully", "care → careful → carefully (trạng từ).", "drives + trạng từ.", "Bố tôi luôn lái xe cẩn thận hơn khi có sương mù."),
 fw("Mr. Tu is a ___ carpenter; his tables are beautiful. (SKILL)", "skilful|skillful|skilled", "skill → skilful/skilled (tính từ): khéo tay.", "a + tính từ + carpenter.", "Bác Tư là thợ mộc khéo tay; bàn bác làm rất đẹp.", ["skilful|ˈskɪlfl|khéo léo"]),
 """• deliver → delivery. • explain → explanation. • solve → solution. • careful + -ly. • skill → skilful.""")

errors = (
 fix("Last summer we [have gone] to a mountain village in Ha Giang.", "went", "Last summer → quá khứ đơn.", "have gone → went.", "Mùa hè trước, chúng tôi đến một bản vùng núi ở Hà Giang."),
 fix("The path goes through a forest [among] two villages.", "between", "between: giữa hai; among: giữa nhiều.", "two villages → between.", "Con đường đi qua khu rừng giữa hai ngôi làng."),
 fix("We stayed there [since] six weeks and made many friends.", "for", "for + khoảng thời gian.", "six weeks là khoảng thời gian → for.", "Chúng tôi ở đó sáu tuần và kết bạn với nhiều người."),
 fix("It was one of the [wetter] places I have ever visited.", "wettest", "one of the + so sánh nhất + danh từ số nhiều.", "wet → wettest.", "Đó là một trong những nơi mưa nhiều nhất tôi từng đến."),
 fix("It was a very [interested] holiday for all of us.", "interesting", "Tính từ -ing tả tính chất của vật; -ed tả cảm xúc của người.", "holiday → interesting.", "Đó là kì nghỉ rất thú vị với tất cả chúng tôi."),
 """• last summer + quá khứ đơn. • between two. • for + khoảng thời gian. • one of the + nhất. • interesting khác interested.""")

preps = (
 pp("My alarm clock didn't go ___ this morning, so I was late.", "off", "go off: (chuông) reo.", "Chuông không reo → didn't go off.", "Sáng nay đồng hồ báo thức không reo nên tôi bị muộn."),
 pp("Could you help me ___ these heavy bags?", "with", "help sb with sth: giúp ai việc gì.", "help me + with + danh từ.", "Bạn giúp mình mấy cái túi nặng này được không?"),
 pp("Mum picks me ___ from school at five every afternoon.", "up", "pick sb up: đón ai.", "picks me up.", "Mẹ đón tôi ở trường lúc năm giờ mỗi chiều."),
 pp("The boy slipped and fell ___ the lake, but a man pulled him out.", "into|in", "fall into: ngã xuống, rơi vào.", "Ngã xuống hồ → into.", "Cậu bé trượt chân ngã xuống hồ, nhưng một người đàn ông đã kéo lên."),
 pp("I'm going to invite some friends over ___ dinner tonight.", "for|to", "invite sb over for + bữa ăn.", "for dinner.", "Tối nay tôi định mời vài người bạn đến ăn tối."),
 """• go off • help sb with • pick up • fall into • for dinner""")

cl = ("""Learning a language is a little like learning to swim. You cannot do it only {1} reading a book. A book can tell you where to put your arms and legs, but you must jump into the water and try. In the same way, a grammar book can explain the rules, but you will not speak well unless you {2} with other people.

Many learners are afraid of making mistakes. They stay quiet in class because they think their friends will laugh {3} them. In fact, mistakes are useful. They show you {4} you need to work on. Good learners listen a lot, repeat aloud, and use new words as soon as they can. If you do these things for fifteen minutes a day, you will be surprised at {5} quickly you improve.""", [
 ("by", "by + V-ing: bằng cách.", "by reading a book."),
 ("talk|speak|practise|practice|chat|communicate|converse", "unless + hiện tại đơn; talk/speak with sb.", "talk/practise with other people."),
 ("at", "laugh at sb: cười nhạo ai.", "laugh at them."),
 ("what", "what + mệnh đề: điều mà.", "show you what you need to work on."),
 ("how", "how + trạng từ + S + V: … đến mức nào.", "how quickly you improve."),
], """• by V-ing. • unless + hiện tại đơn. • laugh at. • what you need. • how + trạng từ.""",
"""Học một ngôn ngữ hơi giống học bơi. Bạn không thể học chỉ {1} bằng cách đọc sách. Sách có thể cho bạn biết đặt tay chân ở đâu, nhưng bạn phải nhảy xuống nước và thử. Cũng như vậy, sách ngữ pháp có thể giải thích quy tắc, nhưng bạn sẽ không nói tốt nếu không {2} trò chuyện với người khác.

Nhiều người học sợ mắc lỗi. Họ im lặng trong lớp vì nghĩ bạn bè sẽ {3} cười mình. Thật ra lỗi sai rất có ích. Chúng cho bạn thấy {4} điều mình cần rèn thêm. Người học giỏi nghe nhiều, nhắc lại thành tiếng và dùng từ mới ngay khi có thể. Nếu làm những việc này mười lăm phút mỗi ngày, bạn sẽ ngạc nhiên vì mình tiến bộ {5} nhanh thế nào.""")

reading = ("""Every August, students in Bao's town hold an Inventors' Day. Anyone under sixteen can bring something they have made, and there is only one rule: it must solve a real problem at home or at school.

Last year, Bao's idea came from his grandmother. She often forgot to take her medicine, so Bao put a small light and a bell in an old lunch box. At eight in the morning and eight in the evening, the box rings and the light turns red. When his grandmother opens the lid, the noise stops. It cost him less than fifty thousand dong because most of the parts came from broken toys.

The judges liked the box, but they gave first prize to two sisters who had made a raincoat from old umbrellas. Bao was not sad. A nurse at the fair asked him to make ten more boxes for her patients, and he spent the rest of the summer building them with his uncle. This year he is working on something new: a shoe with a light for people who walk home in the dark.""", [
 ask("Who can bring an invention to Inventors' Day?", "Children younger than sixteen|Only girls|Teachers and nurses|Anyone in the country", "Tìm Anyone under sixteen ở đoạn 1.", "Đoạn 1: Anyone under sixteen can bring something.", ("Bài không giới hạn nữ.", "Y tá chỉ đến xem.", "Chỉ học sinh trong thị trấn."), "Ai được mang phát minh đến Ngày hội? – Trẻ dưới mười sáu tuổi."),
 ask("Why did Bao make the box?", "To help his grandmother remember her medicine|To keep his lunch warm|To win some money|To mend his broken toys", "Tìm grandmother ở đoạn 2.", "Đoạn 2: She often forgot to take her medicine.", ("Hộp cơm chỉ là vật liệu.", "Bài không nói vậy.", "Đồ chơi hỏng chỉ là nguồn linh kiện."), "Vì sao Bảo làm chiếc hộp? – Để giúp bà nhớ uống thuốc."),
 ask("What happens when the lid is opened?", "The bell stops ringing.|The light turns red.|The box becomes hot.|The medicine falls out.", "Tìm the lid ở đoạn 2.", "Đoạn 2: When his grandmother opens the lid, the noise stops.", ("Đèn đỏ khi đến giờ uống thuốc.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì xảy ra khi mở nắp? – Chuông ngừng reo."),
 ask("What did the first-prize winners make?", "A raincoat|A lunch box|An umbrella|A shoe with a light", "Tìm first prize ở đoạn 3.", "Đoạn 3: two sisters who had made a raincoat from old umbrellas.", ("Hộp là của Bảo.", "Ô cũ chỉ là vật liệu.", "Đó là ý tưởng mới của Bảo."), "Người đoạt giải nhất làm gì? – Một chiếc áo mưa."),
 ask("How did Bao probably feel after the fair?", "Happy because his box was useful|Angry with the judges|Bored with inventing|Worried about his grandmother", "Suy luận từ đoạn 3.", "Đoạn 3: Bao was not sad; y tá đặt thêm mười hộp và cậu tiếp tục sáng chế.", ("Bài nói cậu không buồn.", "Cậu đang làm phát minh mới.", "Bài không nói vậy."), "Sau hội chợ, có lẽ Bảo cảm thấy thế nào? – Vui vì chiếc hộp có ích."),
], """Bài đọc kể về ngày hội sáng chế và chiếc hộp nhắc uống thuốc của Bảo. Chú ý ai làm ra vật gì để không nhầm.""",
"""Tháng Tám hằng năm, học sinh ở thị trấn của Bảo tổ chức Ngày hội Nhà sáng chế. Bất cứ ai dưới mười sáu tuổi đều có thể mang đến thứ mình đã làm, và chỉ có một quy định: nó phải giải quyết một vấn đề có thật ở nhà hoặc ở trường.

Năm ngoái, ý tưởng của Bảo đến từ bà. Bà hay quên uống thuốc, nên Bảo lắp một bóng đèn nhỏ và một cái chuông vào hộp cơm cũ. Tám giờ sáng và tám giờ tối, chiếc hộp reo và đèn chuyển sang màu đỏ. Khi bà mở nắp, tiếng chuông dừng. Bảo tốn chưa đến năm mươi nghìn đồng vì hầu hết linh kiện lấy từ đồ chơi hỏng.

Ban giám khảo thích chiếc hộp, nhưng trao giải nhất cho hai chị em làm áo mưa từ ô cũ. Bảo không buồn. Một cô y tá ở hội chợ nhờ cậu làm thêm mười hộp cho bệnh nhân, và cậu dành phần còn lại của mùa hè làm chúng cùng chú. Năm nay cậu đang làm một thứ mới: chiếc giày có đèn cho người đi bộ về nhà trong đêm tối.""")

rws = (
 rw("My mother jogs every morning because she wants to stay healthy.", "My mother jogs every morning so", "as to stay healthy || {that|} she {can|will} stay healthy || she {stays|can stay} healthy || that she stays healthy", "so as to + V: để làm gì.", "because she wants to → so as to.", "Mẹ tôi chạy bộ mỗi sáng để giữ sức khỏe."),
 rw("Keeping the river clean is very important.", "It is", "very important to keep the river clean", "V-ing làm chủ ngữ = It is + tính từ + to V.", "Keeping → to keep.", "Giữ sạch dòng sông là việc rất quan trọng."),
 rw("It's four years since I last wrote to him.", "I haven't", "written {to him|him a letter} for four years || written to him in four years", "It's + thời gian + since … last V2 = haven't V3 for + thời gian.", "wrote → written; for four years.", "Đã bốn năm tôi không viết thư cho anh ấy."),
 rw("“Please water the flowers for me,” said Mrs. Lan to Tuan.", "Mrs. Lan asked", "Tuan to water the flowers for her", "ask sb to V: nhờ ai làm gì.", "me → her.", "Cô Lan nhờ Tuấn tưới hoa giúp cô."),
 rw("People use old glass bottles to make lamps.", "Old glass bottles", "are used to make lamps {|by people} || are used by people to make lamps || are used for making lamps", "Bị động hiện tại đơn: are + V3.", "use → are used.", "Chai thủy tinh cũ được dùng để làm đèn."),
 """• so as to V. • It is important to V. • haven't V3 for. • ask sb to V. • are used to make.""")

cues = (
 cu("I / not go / school / tomorrow, / so / we / can / go / somewhere.", "I {am not|'m not} going to school tomorrow, so we can go somewhere || I {will not|won't} go to school tomorrow, so we can go somewhere", "Kế hoạch tương lai: be + V-ing.", "am not going … can go.", "Mai tôi không đến trường nên chúng ta có thể đi đâu đó."),
 cu("Khoa / collect / postcards / since / he / start / school.", "Khoa {has|'s} {collected|been collecting} postcards since he started school", "hiện tại hoàn thành + since + quá khứ đơn.", "has collected … started.", "Khoa sưu tầm bưu thiếp từ khi bắt đầu đi học."),
 cu("They / be / going / move / a new house / two months' time.", "They {are|'re} going to move {to|into} a new house in two months' time", "be going to + V; in two months' time.", "are going to move to … in.", "Hai tháng nữa họ sẽ chuyển đến nhà mới."),
 cu("The Internet / not only / useful / but also / fun.", "The Internet is not only useful but also fun", "not only … but also ….", "is not only useful but also fun.", "Internet không chỉ có ích mà còn vui."),
 cu("Life / the countryside / more peaceful / life / the city.", "Life in the countryside is more peaceful than life in the city || Life in the countryside is more peaceful than {that|} in the city", "So sánh hơn với tính từ dài: more + adj + than.", "is more peaceful than.", "Cuộc sống ở nông thôn yên bình hơn ở thành phố."),
 """• am not going. • has collected since. • in two months' time. • not only … but also. • more … than.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
