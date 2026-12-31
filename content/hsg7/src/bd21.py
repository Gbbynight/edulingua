from kit7 import *

mcq = (
 mc(G, "It was ___ dark to see the path, so we used our phones as torches.", "too|enough|so|such", "too + adj + to V.", "too dark to see.", ("enough đứng sau tính từ.", "so đi với that.", "such + danh từ."), "Trời tối quá không thấy đường nên chúng tôi dùng điện thoại làm đèn pin."),
 mc(G, "Ha Linh repaired the fan ___, without any help.", "herself|hers|she|her", "Đại từ phản thân: herself.", "Ha Linh … without any help → herself.", ("hers: cái của cô ấy.", "she là chủ ngữ.", "her là tân ngữ."), "Hà Linh tự sửa quạt mà không cần ai giúp."),
 mc(G, "There aren't ___ chairs for everybody. Could you bring two more?", "enough|much|too|plenty", "enough + danh từ: đủ.", "Cần thêm hai ghế → không đủ.", ("much + danh từ không đếm được.", "too + tính từ.", "plenty cần of."), "Không đủ ghế cho mọi người. Bạn mang thêm hai cái được không?"),
 mc(G, "For dessert you can have ___ ice cream or fruit, but not both.", "either|neither|both|not only", "either … or …: hoặc … hoặc ….", "or, but not both → either.", ("neither … nor ….", "both … and ….", "not only … but also …."), "Tráng miệng bạn có thể chọn kem hoặc hoa quả, không được cả hai."),
 mc(G, "Excuse the noise. We are having our kitchen ___.", "painted|paint|painting|to paint", "have sth + V3.", "Bếp được sơn → painted.", ("Dùng khi tân ngữ là người.", "Bếp không tự sơn.", "have không đi với to V như vậy."), "Xin lỗi vì ồn. Nhà tôi đang sơn lại bếp."),
 mc(G, "I couldn't print the report because the printer ___ the day before.", "had broken down|has broken down|breaks down|was broken down", "the day before → quá khứ hoàn thành.", "Máy hỏng trước → had broken down.", ("Không dùng hiện tại hoàn thành trong quá khứ.", "Câu ở quá khứ.", "break down không dùng bị động."), "Tôi không in được báo cáo vì hôm trước máy in bị hỏng."),
 mc(G, "“Where's your blue shirt?” – “It ___ at the moment.”", "is being washed|is washing|washes|was washed", "Bị động hiện tại tiếp diễn: is being V3.", "Áo đang được giặt.", ("Áo không tự giặt.", "Áo không tự giặt.", "at the moment là hiện tại."), "“Áo xanh của bạn đâu?” – “Đang được giặt.”"),
 mc(V, "I closed my eyes because the film was so ___.", "horrifying|horrified|horribly|horrify", "horrifying: gây kinh hoàng (tính chất).", "the film was + -ing.", ("horrified: người cảm thấy.", "Cần tính từ.", "Cần tính từ."), "Tôi nhắm mắt vì phim quá kinh hoàng.", ["horrifying|ˈhɒrɪfaɪɪŋ|gây kinh hoàng"]),
 mc(G, "Your phone is quite different ___ mine.", "from|with|as|like", "different from: khác với.", "different + from.", ("Sai giới từ.", "the same as.", "like: giống như."), "Điện thoại của bạn khá khác điện thoại của tôi."),
 mc(C, "“How long will it take to get there?” – “___”", "Less than an hour.|Ten kilometres.|At six o'clock.|By train, I think.", "How long … take? hỏi thời gian.", "Trả lời khoảng thời gian.", ("Trả lời How far.", "Trả lời What time.", "Trả lời How."), "“Đến đó mất bao lâu?” – “Chưa đến một giờ.”"),
 """• too … to V. • herself. • enough + N. • either … or. • have sth V3. • had broken down. • is being V3. • horrifying. • different from. • How long?""")

verbs = (
 vb("Dave used ___ (be) frightened of spiders, but now he keeps one as a pet!", "to be", "used to V: đã từng.", "used → to be.", "Dave từng sợ nhện, nhưng giờ cậu nuôi một con!"),
 vb("If you show me your essay, I ___ (help) you with the grammar.", "will help || 'll help || can help", "Điều kiện loại 1: will + V.", "If you show → will help.", "Nếu bạn cho mình xem bài văn, mình sẽ giúp phần ngữ pháp."),
 vb("When I came in, somebody ___ (look) through the window.", "was looking", "Quá khứ tiếp diễn bị việc khác xen vào.", "came in → was looking.", "Khi tôi vào, có ai đó đang nhìn qua cửa sổ."),
 vb("The librarian asked us ___ (not take) food into the reading room.", "not to take", "ask sb not to V.", "asked us → not to take.", "Cô thủ thư yêu cầu chúng tôi không mang đồ ăn vào phòng đọc."),
 vb("My uncle ___ (work) as a tour guide since he left university.", "{has|'s} worked || {has|'s} been working", "since + quá khứ → hiện tại hoàn thành.", "since he left → has worked.", "Chú tôi làm hướng dẫn viên từ khi tốt nghiệp đại học."),
 """• used to V. • If loại 1. • was looking when. • ask sb not to V. • has worked since.""")

wfs = (
 fw("Life in this village is slow and ___. (PEACE)", "peaceful", "peace → peaceful: yên bình.", "slow and + tính từ.", "Cuộc sống ở làng này chậm rãi và yên bình.", ["peaceful|ˈpiːsfl|yên bình"]),
 fw("The ___ of the house took nearly two years. (BUILD)", "building", "build → building: việc xây dựng.", "The + danh từ + of.", "Việc xây ngôi nhà mất gần hai năm.", ["building|ˈbɪldɪŋ|việc xây dựng"]),
 fw("My uncle grows vegetables without using any ___. (CHEMISTRY)", "chemicals", "chemistry → chemical (danh từ): hóa chất.", "any + danh từ số nhiều.", "Chú tôi trồng rau không dùng hóa chất.", ["chemical|ˈkemɪkl|hóa chất"]),
 fw("The map was not very ___, and we got lost. (USE)", "useful", "use → useful: hữu ích.", "not very + tính từ.", "Bản đồ không hữu ích lắm và chúng tôi bị lạc.", ["useful|ˈjuːsfl|hữu ích"]),
 fw("We all need love and ___. (KIND)", "kindness", "kind → kindness: lòng tốt.", "love and + danh từ.", "Ai cũng cần tình yêu và lòng tốt.", ["kindness|ˈkaɪndnəs|lòng tốt"]),
 """• peace → peaceful. • build → building. • chemistry → chemicals. • use → useful. • kind → kindness.""")

errors = (
 fix("My uncle asked me if I [can] drive a tractor.", "could", "Gián tiếp: can → could.", "asked → could.", "Chú hỏi tôi có biết lái máy cày không."),
 fix("Ann isn't at home. She has [been] to the market and will be back soon.", "gone", "have gone to: đã đi, chưa về.", "will be back → gone.", "Ann không có nhà. Bạn ấy đi chợ và sắp về."),
 fix("Tom took his umbrella so that he [won't] get wet.", "wouldn't|didn't|would not|did not", "so that + would/could khi câu ở quá khứ.", "took → wouldn't.", "Tom mang ô để khỏi bị ướt."),
 fix("We are both [exciting] about the school trip.", "excited", "Người cảm thấy → -ed.", "exciting → excited.", "Cả hai chúng tôi đều háo hức về chuyến đi của trường."),
 fix("The girl's hair is much [long] than it was last year.", "longer", "much + so sánh hơn.", "than → longer.", "Tóc cô bé dài hơn năm ngoái nhiều."),
 """• asked if I could. • has gone to. • so that … wouldn't. • excited about. • much longer.""")

preps = (
 pp("My day usually begins ___ a glass of warm water.", "with", "begin with: bắt đầu bằng.", "begins + with.", "Ngày của tôi thường bắt đầu bằng một cốc nước ấm."),
 pp("At seven fifteen I leave home ___ school.", "for", "leave A for B: rời A đến B.", "leave home for school.", "Bảy giờ mười lăm tôi rời nhà đến trường."),
 pp("We usually have lunch ___ noon.", "at", "at noon: lúc giữa trưa.", "at + noon.", "Chúng tôi thường ăn trưa lúc mười hai giờ."),
 pp("He turned ___ the invitation because he was busy.", "down", "turn down: từ chối.", "Vì bận → từ chối.", "Anh ấy từ chối lời mời vì bận."),
 pp("My shoes are made ___ leather.", "of|from", "made of: làm bằng.", "made of leather.", "Giày của tôi làm bằng da."),
 """• begin with • leave for • at noon • turn down • made of""")

cl = ("""Most teenagers need about nine hours of sleep a night, but many get only six or seven. Doctors in several countries have looked into the reasons. One of them is light. When we use a phone in bed, the blue light from the screen tells our brain that it is {1} daytime.

Another reason is that our body clock changes when we are teenagers. We begin to feel sleepy much {2} than we did as children, but school still starts early. {3} a result, many students are half asleep in their first lesson.

What can you do? Put your phone in another room an hour before bedtime. Do not drink coffee or cola {4} the evening. Try to go to bed and get up at the same time every day, even at weekends. If you sleep well, you will learn faster, play better and {5} angry less often.""", [
 ("still|yet|too|ever", "still: vẫn.", "não tưởng vẫn là ban ngày.", ("yet dùng cuối câu phủ định.", "too: cũng, quá.", "ever: từng.")),
 ("later|late|latest|lately", "much + so sánh hơn + than.", "sleepy later than.", ("Có than nên cần so sánh hơn.", "latest là so sánh nhất.", "lately: gần đây.")),
 ("As|In|For|With", "As a result: kết quả là.", "Cụm cố định.", ("Sai cụm.", "Sai cụm.", "Sai cụm.")),
 ("in|on|at|to", "in the evening.", "in + buổi.", ("on + ngày.", "at night mới dùng at.", "Sai giới từ.")),
 ("be|are|being|been", "will learn …, play … and be: cùng dạng nguyên mẫu.", "will … be angry less often.", ("Sau will cần nguyên mẫu.", "Sau will cần nguyên mẫu.", "Sau will cần nguyên mẫu.")),
], """• still. • much later than. • As a result. • in the evening. • will … and be.""",
"""Hầu hết thiếu niên cần ngủ khoảng chín giờ mỗi đêm, nhưng nhiều bạn chỉ ngủ sáu, bảy giờ. Bác sĩ ở nhiều nước đã tìm hiểu lí do. Một trong số đó là ánh sáng. Khi ta dùng điện thoại trên giường, ánh sáng xanh từ màn hình báo cho não rằng {1} vẫn đang là ban ngày.

Lí do khác là đồng hồ cơ thể thay đổi khi ta ở tuổi thiếu niên. Ta bắt đầu buồn ngủ {2} muộn hơn nhiều so với hồi nhỏ, nhưng trường vẫn vào học sớm. {3} Kết quả là nhiều học sinh nửa tỉnh nửa mê trong tiết đầu.

Bạn có thể làm gì? Để điện thoại ở phòng khác một giờ trước khi ngủ. Đừng uống cà phê hay cô-la {4} vào buổi tối. Cố đi ngủ và thức dậy cùng một giờ mỗi ngày, cả cuối tuần. Nếu ngủ ngon, bạn sẽ học nhanh hơn, chơi tốt hơn và {5} ít cáu hơn.""")

reading = ("""Time plays strange tricks on people who fly from one country to another. There are twenty-four time zones on our planet. If you fly west from Tokyo to Hanoi, you have to put your watch back two hours. If you fly east, you put it forward.

In the middle of the Pacific Ocean there is an imaginary line where one day changes into the next. A plane that leaves New Zealand on Monday morning can land in Hawaii on Sunday. The passengers live through the same Sunday twice! One woman from Auckland had two birthday parties in this way, one on each side of the line.

Long journeys can make you feel ill for a few days. Your watch says that it is time for lunch, but your body thinks that it is the middle of the night. Doctors call this “jet lag”. They advise travellers to drink plenty of water, to walk in the sunlight and not to sleep during the day after they arrive.

Astronauts have an even bigger problem. The space station goes around the earth so fast that they see the sun rise sixteen times a day. Luckily, they have a clock on the wall.""", [
 ask("What should you do with your watch when you fly from Tokyo to Hanoi?", "Move it back two hours|Move it forward two hours|Stop it|Change nothing", "Tìm from Tokyo to Hanoi.", "Đoạn 1: put your watch back two hours.", ("Bay về phía đông mới vặn tới.", "Bài không nói vậy.", "Hai nơi lệch hai giờ."), "Bay từ Tokyo đến Hà Nội phải chỉnh đồng hồ thế nào? – Vặn lùi hai giờ."),
 ask("How could the woman from Auckland have two birthday parties?", "She crossed the line where the day changes.|She was born on two different days.|She invited too many friends.|She lost her watch.", "Tìm two birthday parties ở đoạn 2.", "one on each side of the line.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Sao người phụ nữ có hai tiệc sinh nhật? – Bà bay qua đường đổi ngày."),
 ask("What is “jet lag”?", "Feeling unwell after a long flight|A kind of fast plane|A late flight|A line in the ocean", "Tìm jet lag ở đoạn 3.", "Long journeys can make you feel ill … Doctors call this “jet lag”.", ("Đó không phải máy bay.", "Bài không nói về trễ chuyến.", "Đường đổi ngày là ý khác."), "“Jet lag” là gì? – Mệt mỏi sau chuyến bay dài."),
 ask("Which advice do doctors give travellers?", "Go for a walk in the sun|Sleep all day|Eat a big lunch|Drink coffee on the plane", "Tìm They advise.", "to walk in the sunlight.", ("not to sleep during the day.", "Bài không nói vậy.", "Bác sĩ khuyên uống nước."), "Bác sĩ khuyên du khách điều gì? – Đi bộ dưới nắng."),
 ask("What is unusual about a day on the space station?", "The sun rises many times.|It is always dark.|It is longer than on earth.|There are no clocks.", "Tìm sixteen times ở đoạn 4.", "they see the sun rise sixteen times a day.", ("Họ thấy mặt trời mọc.", "Bài không nói vậy.", "Có đồng hồ trên tường."), "Một ngày trên trạm vũ trụ có gì lạ? – Mặt trời mọc nhiều lần."),
], """Bài đọc nói về múi giờ, đường đổi ngày và mệt mỏi sau chuyến bay.""",
"""Thời gian trêu đùa những người bay từ nước này sang nước khác. Hành tinh của chúng ta có hai mươi bốn múi giờ. Nếu bay về phía tây từ Tokyo đến Hà Nội, bạn phải vặn đồng hồ lùi hai giờ. Nếu bay về phía đông, bạn vặn tới.

Giữa Thái Bình Dương có một đường tưởng tượng nơi ngày này chuyển sang ngày khác. Máy bay rời New Zealand sáng thứ Hai có thể hạ cánh ở Hawaii vào Chủ nhật. Hành khách sống cùng một Chủ nhật hai lần! Một phụ nữ ở Auckland đã có hai tiệc sinh nhật theo cách này, mỗi bên đường một bữa.

Những chuyến đi dài có thể làm bạn khó chịu vài ngày. Đồng hồ báo giờ ăn trưa, nhưng cơ thể tưởng đang nửa đêm. Bác sĩ gọi đó là “jet lag”. Họ khuyên du khách uống nhiều nước, đi bộ dưới nắng và không ngủ ban ngày sau khi đến nơi.

Phi hành gia còn gặp vấn đề lớn hơn. Trạm vũ trụ bay quanh trái đất nhanh đến mức họ thấy mặt trời mọc mười sáu lần một ngày. May là họ có đồng hồ trên tường.""")

rws = (
 rw("I prefer staying at home to going out in the rain.", "I'd rather", "stay at home than go out in the rain", "prefer V-ing to V-ing = would rather V than V.", "→ stay … than go.", "Tôi thích ở nhà hơn ra ngoài trời mưa."),
 rw("Their new flat is smaller than their old one.", "Their old flat", "{was|is} {bigger|larger} than their new {one|flat}", "A smaller than B = B bigger than A.", "smaller → bigger.", "Căn hộ cũ của họ rộng hơn căn hộ mới."),
 rw("People must not park cars in front of this gate.", "Cars", "{must not|mustn't} be parked in front of this gate", "Bị động với must not.", "park → be parked.", "Không được đỗ ô tô trước cổng này."),
 rw("Lan is a fluent speaker of Japanese.", "Lan speaks", "Japanese fluently || fluent Japanese", "adj + N = V + adv.", "fluent speaker → speaks fluently.", "Lan nói tiếng Nhật trôi chảy."),
 rw("“How old is your brother, Vy?” Mr. Ha asked.", "Mr. Ha asked Vy how", "old her brother {was|is}", "Hỏi gián tiếp: how old + S + V.", "your → her; is → was.", "Ông Hà hỏi Vy em trai bao nhiêu tuổi."),
 """• would rather V than V. • bigger than. • must not be V3. • speaks fluently. • asked how old … was.""")

cues = (
 cu("We / love / go / swim / when / the weather / be / hot.", "We love going swimming when the weather is hot || We love to go swimming when the weather is hot", "love + V-ing; go swimming.", "love going swimming.", "Chúng tôi thích đi bơi khi trời nóng."),
 cu("My uncle / live / farm / until / he / be / eighteen.", "My uncle lived on a farm until he was eighteen", "live on a farm; until + quá khứ đơn.", "lived on a farm until.", "Chú tôi sống ở trang trại đến năm mười tám tuổi."),
 cu("How much / rice / your family / eat / every month?", "How much rice does your family eat every month", "How much + N không đếm được + does S V?", "does your family eat.", "Mỗi tháng nhà bạn ăn bao nhiêu gạo?"),
 cu("The children / be / tired / but / they / go on / walk.", "The children were tired but they went on walking || The children are tired but they go on walking", "go on + V-ing: tiếp tục.", "went on walking.", "Bọn trẻ mệt nhưng vẫn tiếp tục đi bộ."),
 cu("Neither / Tom / nor / his sisters / can / speak / Chinese.", "Neither Tom nor his sisters can speak Chinese", "Neither … nor …: không … cũng không.", "Neither Tom nor his sisters.", "Cả Tom lẫn các chị đều không nói được tiếng Trung."),
 """• love V-ing. • live on a farm. • How much rice. • go on V-ing. • Neither … nor.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
