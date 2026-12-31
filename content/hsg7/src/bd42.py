from kit7 import *

mcq = (
 mc(V, "My sister is very ___. She cries whenever someone says something unkind.", "sensitive|sensible|careless|noisy", "sensitive: nhạy cảm.", "Dễ khóc → nhạy cảm.", ("sensible: khôn ngoan, hợp lí.", "careless: bất cẩn.", "noisy: ồn ào."), "Em gái tôi rất nhạy cảm. Ai nói gì không hay là khóc.", ["sensitive|ˈsensətɪv|nhạy cảm"]),
 mc(V, "There is a ___ of clean water in many parts of Africa.", "shortage|short|length|wealth", "shortage: sự thiếu hụt.", "a shortage of water.", ("short là tính từ.", "length: chiều dài.", "wealth: sự giàu có."), "Nhiều nơi ở châu Phi thiếu nước sạch.", ["shortage|ˈʃɔːtɪdʒ|sự thiếu hụt"]),
 mc(G, "___ of the students in my class come to school by bike.", "Two thirds|Two third|Second three|Two of three", "Phân số: tử số đếm, mẫu số thứ tự có s.", "Two thirds: hai phần ba.", ("Tử số lớn hơn 1 thì mẫu thêm s.", "Sai trật tự.", "Sai cấu trúc."), "Hai phần ba học sinh lớp tôi đi học bằng xe đạp."),
 mc(G, "She was carrying a ___ bag.", "small old brown leather|leather brown old small|brown small old leather|old leather small brown", "Trật tự: kích cỡ, tuổi, màu, chất liệu.", "small – old – brown – leather.", ("Sai trật tự.", "Kích cỡ đứng trước màu.", "Chất liệu đứng cuối."), "Cô ấy mang chiếc túi da nâu cũ nhỏ."),
 mc(G, "The guard didn't allow us ___ photographs in the museum.", "to take|take|taking|took", "allow sb to V.", "allow us to take.", ("Thiếu to.", "allow V-ing khi không có tân ngữ.", "Cần to V."), "Bảo vệ không cho chúng tôi chụp ảnh trong bảo tàng."),
 mc(V, "As we came round the corner, we caught ___ of the lake.", "sight|look|view|eye", "catch sight of: bắt gặp, nhìn thấy.", "Cụm caught sight of.", ("Sai cụm.", "Sai cụm.", "catch sb's eye."), "Khi rẽ qua góc đường, chúng tôi nhìn thấy cái hồ."),
 mc(G, "Farmers are used ___ early in the morning.", "to working|to work|working|work", "be used to + V-ing: quen.", "are used to working.", ("used to V không có are.", "Thiếu to.", "Thiếu to và -ing."), "Nông dân quen làm việc từ sáng sớm."),
 mc(G, "It rained heavily, ___ the match was not cancelled.", "but|so|because|or", "but: nhưng.", "Hai ý trái ngược.", ("so chỉ kết quả.", "because chỉ nguyên nhân.", "or: hoặc."), "Trời mưa to nhưng trận đấu không bị hủy."),
 mc(G, "Of the four seasons, I like autumn ___.", "best|better|good|more", "Of + nhiều đối tượng → so sánh nhất.", "like … best.", ("better so hai đối tượng.", "Cần trạng từ so sánh nhất.", "more so hai đối tượng."), "Trong bốn mùa, tôi thích mùa thu nhất."),
 mc(C, "“I've left my lunch at home!” – “___”", "Don't worry. You can share mine.|Well done!|I'm glad to hear that.|Yes, please.", "An ủi và đề nghị giúp.", "You can share mine.", ("Dùng khen ngợi.", "Dùng khi nghe tin vui.", "Dùng nhận lời mời."), "“Mình để quên bữa trưa ở nhà rồi!” – “Đừng lo. Ăn chung với mình nhé.”"),
 """• sensitive ≠ sensible. • shortage of. • Two thirds. • Trật tự tính từ. • allow sb to V. • catch sight of. • be used to V-ing. • but. • like best.""")

verbs = (
 vb("The children ___ (play) chess for an hour when their father came home.", "had been playing || had played", "Quá khứ hoàn thành tiếp diễn: for … when + quá khứ.", "came → had been playing.", "Khi bố về, bọn trẻ đã chơi cờ được một tiếng."),
 vb("My uncle is too weak ___ (lift) the box.", "to lift", "too + adj + to V.", "too weak to lift.", "Chú tôi yếu quá không nhấc nổi chiếc hộp."),
 vb("The film ___ (start) before we found our seats.", "started || had started", "Quá khứ đơn/hoàn thành.", "found → had started.", "Phim đã bắt đầu trước khi chúng tôi tìm được chỗ."),
 vb("Everyone ___ (have) a smartphone these days.", "has", "Everyone + động từ số ít.", "Everyone → has.", "Ngày nay ai cũng có điện thoại thông minh."),
 vb("I can't go with you because my bike ___ (repair) at the moment.", "is being repaired", "Bị động hiện tại tiếp diễn: is being V3.", "at the moment → is being repaired.", "Mình không đi cùng được vì xe đạp đang được sửa."),
 """• had been playing for. • too … to V. • had started before. • Everyone has. • is being repaired.""")

wfs = (
 fw("___ are worried about the ice at the North Pole. (SCIENCE)", "Scientists", "science → scientist; are → số nhiều.", "Danh từ số nhiều làm chủ ngữ.", "Các nhà khoa học lo lắng về băng ở Bắc Cực.", ["scientist|ˈsaɪəntɪst|nhà khoa học"]),
 fw("My cousin is a very ___ boy. He is always running and jumping. (ACT)", "active", "act → active: năng động.", "very + tính từ.", "Em họ tôi rất hiếu động. Lúc nào cũng chạy nhảy.", ["active|ˈæktɪv|năng động"]),
 fw("I couldn't sleep because the bed was so ___. (COMFORT)", "uncomfortable", "comfort → uncomfortable: không thoải mái.", "couldn't sleep → nghĩa phủ định.", "Tôi không ngủ được vì giường quá khó chịu.", ["uncomfortable|ʌnˈkʌmftəbl|không thoải mái"]),
 fw("Regular ___ is good for your heart. (SWIM)", "swimming", "swim → swimming: môn bơi.", "Regular + danh từ.", "Bơi thường xuyên tốt cho tim.", ["swimming|ˈswɪmɪŋ|môn bơi"]),
 fw("The ___ of this tree is about twenty metres. (HIGH)", "height", "high → height: chiều cao.", "The + danh từ + of.", "Chiều cao của cây này khoảng hai mươi mét.", ["height|haɪt|chiều cao"]),
 """• scientist. • active. • uncomfortable. • swimming. • high → height.""")

errors = (
 fix("My sister is good [in] drawing animals.", "at", "good at.", "in → at.", "Em tôi vẽ con vật giỏi."),
 fix("He is the [more] intelligent student in our group.", "most", "the + most: so sánh nhất.", "more → most.", "Cậu ấy là học sinh thông minh nhất nhóm."),
 fix("I would like [having] a glass of orange juice.", "to have", "would like + to V.", "having → to have.", "Tôi muốn một cốc nước cam."),
 fix("There were not [much] cars on the road that morning.", "many", "many + danh từ đếm được.", "much → many.", "Sáng đó trên đường không có nhiều ô tô."),
 fix("My father can't cook, and my brother can't [too].", "either", "either ở cuối câu phủ định.", "too → either.", "Bố tôi không biết nấu ăn, anh tôi cũng không."),
 """• good at. • the most. • would like to V. • not many. • can't … either.""")

preps = (
 pp("The school is a long way ___ my house.", "from", "a long way from: xa.", "a long way from.", "Trường cách nhà tôi khá xa."),
 pp("My brother gets angry ___ me when I use his computer.", "with|at", "angry with sb.", "angry with me.", "Anh tôi giận tôi khi tôi dùng máy tính của anh."),
 pp("We usually have a big party ___ New Year's Eve.", "on", "on + ngày cụ thể.", "on New Year's Eve.", "Chúng tôi thường mở tiệc lớn vào đêm giao thừa."),
 pp("The water in the bottle has turned ___ ice.", "into|to", "turn into: biến thành.", "turned into ice.", "Nước trong chai đã biến thành đá."),
 pp("The lion looked ___ the rabbit but did not move.", "at", "look at: nhìn.", "looked at.", "Con sư tử nhìn con thỏ nhưng không nhúc nhích."),
 """• a long way from • angry with • on New Year's Eve • turn into • look at""")

cl = ("""Dolphins are not fish. They are mammals, which means that they breathe air and feed their babies {1} milk. They live in groups, and they help each other. If a dolphin is hurt, others push it up to the surface so that it can {2}.

They talk with clicks and whistles. Scientists have discovered that every dolphin has its own special whistle, which it {3} when it is very young. The others use this whistle to call it, just as we use names.

A dolphin never sleeps completely. One half of its brain rests {4} the other half stays awake and watches for sharks. It even keeps one eye open.

Sadly, thousands of these animals die every year because they are caught in fishing nets. Some fishermen now put small machines on their nets. The machines make a sound that dolphins do not like, so they keep {5}.""", [
 ("on|by|from|at", "feed sb on sth: nuôi bằng.", "feed their babies on milk.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("breathe|breath|breathing|breathed", "can + V nguyên mẫu.", "can breathe.", ("breath là danh từ.", "Cần nguyên mẫu.", "Cần nguyên mẫu.")),
 ("learns|teaches|tells|spends", "learn: học được.", "learns its own whistle.", ("teach: dạy.", "tell: kể.", "spend: tiêu, dành.")),
 ("while|during|because|until", "while: trong khi.", "one half rests while the other stays awake.", ("during + danh từ.", "Không hợp nghĩa.", "Không hợp nghĩa.")),
 ("away|awake|along|up", "keep away: tránh xa.", "they keep away.", ("awake: thức.", "Sai cụm.", "keep up: theo kịp.")),
], """• feed on. • can breathe. • learn. • while. • keep away.""",
"""Cá heo không phải là cá. Chúng là động vật có vú, nghĩa là chúng thở bằng không khí và nuôi con {1} bằng sữa. Chúng sống theo đàn và giúp đỡ nhau. Nếu một con bị thương, những con khác đẩy nó lên mặt nước để nó có thể {2} thở.

Chúng nói chuyện bằng tiếng tách và tiếng huýt. Các nhà khoa học phát hiện mỗi con cá heo có tiếng huýt riêng, mà nó {3} học được khi còn rất nhỏ. Những con khác dùng tiếng huýt này để gọi nó, giống như ta dùng tên.

Cá heo không bao giờ ngủ hoàn toàn. Một nửa bộ não nghỉ {4} trong khi nửa kia thức và canh chừng cá mập. Nó còn mở một mắt.

Đáng buồn là hàng nghìn con chết mỗi năm vì mắc lưới đánh cá. Một số ngư dân giờ gắn máy nhỏ vào lưới. Máy phát ra âm thanh cá heo không thích, nên chúng {5} tránh xa.""")

reading = ("""Two years ago, Lam's family moved from a village to a flat on the ninth floor. Lam missed three things: his friends, the river and the noise of frogs. At night he heard only cars.

His father suggested keeping goldfish, but Lam said that fish did not talk. His mother gave him a CD with sounds of nature. It was not the same: the frogs on the CD sang the same song every seven minutes.

Then, one evening in May, Lam met Mr. Khanh, an old man who lived on the top floor and had a key to the roof. On the roof there was a large old bath, full of rainwater and lotus plants. “Sit down and be quiet,” said Mr. Khanh. They waited. The sky grew dark. Then something said, “Ribbit.” Something else answered.

“How did they get up here?” whispered Lam. “I brought four of them from my village in my hat,” said the old man. “That was eleven years ago. Now I can't count them.”

Lam goes to the roof twice a week. He feeds the frogs and changes some of the water, and Mr. Khanh tells him the names of the stars. Lam still misses the river. But when his old friends phone him, he holds the phone out over the bath and says, “Listen!”""", [
 ask("What was the problem with the CD?", "The sounds were always repeated.|It was broken.|It had only car noises.|It was too expensive.", "Tìm the same song every seven minutes.", "the frogs sang the same song every seven minutes.", ("Bài không nói vậy.", "Tiếng ô tô là ngoài phố.", "Bài không nói vậy."), "Đĩa CD có vấn đề gì? – Âm thanh cứ lặp lại."),
 ask("What was the bath on the roof used for?", "A home for plants and frogs|Washing clothes|Keeping goldfish|Collecting water for the flats", "Đọc đoạn 3.", "full of rainwater and lotus plants; có ếch.", ("Bài không nói vậy.", "Cá vàng là gợi ý của bố.", "Bài không nói vậy."), "Chiếc bồn tắm trên mái dùng làm gì? – Nơi ở của cây và ếch."),
 ask("How did the first frogs get to the roof?", "Mr. Khanh carried them.|They climbed up the wall.|Lam's father bought them.|They came with the rain.", "Tìm in my hat.", "I brought four of them from my village in my hat.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Những con ếch đầu tiên lên mái bằng cách nào? – Ông Khánh mang lên."),
 ask("What does “I can't count them” suggest?", "There are now a lot of frogs.|Mr. Khanh is bad at maths.|The frogs have gone.|It is too dark on the roof.", "Suy luận từ eleven years ago.", "Từ bốn con, giờ nhiều không đếm xuể.", ("Bài không nói vậy.", "Vẫn nghe tiếng ếch.", "Không phải ý của ông."), "“Ông không đếm được” ý nói gì? – Giờ có rất nhiều ếch."),
 ask("Why does Lam hold out the phone?", "To let his friends hear the frogs|To take a photo|To hear his friends better|To show them the river", "Đọc câu cuối.", "holds the phone out over the bath and says, “Listen!”", ("Bài không nói vậy.", "Bạn ấy bảo bạn bè lắng nghe.", "Sông ở quê."), "Vì sao Lâm đưa điện thoại ra? – Để bạn bè nghe tiếng ếch."),
], """Câu chuyện về Lâm và những con ếch trên mái nhà.""",
"""Hai năm trước, gia đình Lâm chuyển từ làng quê đến căn hộ tầng chín. Lâm nhớ ba thứ: bạn bè, dòng sông và tiếng ếch. Ban đêm bạn ấy chỉ nghe tiếng ô tô.

Bố gợi ý nuôi cá vàng, nhưng Lâm bảo cá không biết nói. Mẹ tặng Lâm đĩa CD âm thanh thiên nhiên. Không giống: ếch trong đĩa cứ bảy phút lại hát đúng một bài.

Rồi một tối tháng Năm, Lâm gặp ông Khánh, một ông cụ sống ở tầng trên cùng và có chìa khóa sân thượng. Trên mái có một bồn tắm cũ lớn, đầy nước mưa và cây sen. “Ngồi xuống và im lặng nhé,” ông Khánh nói. Hai ông cháu đợi. Trời tối dần. Rồi có tiếng kêu “Ộp”. Có tiếng khác đáp lại.

“Sao chúng lên được đây ạ?” Lâm thì thầm. “Ông mang bốn con từ làng lên trong mũ,” ông cụ nói. “Mười một năm trước rồi. Giờ ông không đếm được nữa.”

Mỗi tuần Lâm lên mái hai lần. Bạn ấy cho ếch ăn và thay bớt nước, còn ông Khánh kể tên các vì sao. Lâm vẫn nhớ dòng sông. Nhưng khi bạn cũ gọi điện, bạn ấy đưa điện thoại ra phía trên bồn và nói: “Nghe này!”""")

rws = (
 rw("Although he was tired, he finished the race.", "In spite of", "being tired, he finished the race || his tiredness, he finished the race || the fact that he was tired, he finished the race || tiredness, he finished the race || feeling tired, he finished the race", "In spite of + V-ing/danh từ.", "was tired → being tired.", "Dù mệt, anh ấy vẫn hoàn thành cuộc đua."),
 rw("My brother doesn't play the drums as well as Hai.", "Hai plays the drums", "better than my brother || better than my brother does", "not as well as → better than.", "well → better.", "Hải chơi trống giỏi hơn anh tôi."),
 rw("The cake was so delicious that we ate all of it.", "It was such", "a delicious cake that we ate all of it", "so + adj → such a + adj + N.", "→ such a delicious cake.", "Chiếc bánh ngon đến mức chúng tôi ăn hết."),
 rw("“Please don't tell my parents,” Vinh said to me.", "Vinh asked me", "not to tell his parents", "ask sb not to V; my → his.", "don't tell → not to tell.", "Vinh xin tôi đừng kể với bố mẹ cậu ấy."),
 rw("A famous architect designed the new library.", "The new library", "was designed by a famous architect", "Bị động quá khứ đơn.", "designed → was designed.", "Thư viện mới do một kiến trúc sư nổi tiếng thiết kế."),
 """• In spite of V-ing. • better than. • such a … that. • ask sb not to V. • was designed by.""")

cues = (
 cu("My house / be / opposite / the post office.", "My house is opposite the post office", "opposite + danh từ (không to).", "is opposite the post office.", "Nhà tôi đối diện bưu điện."),
 cu("Last week / we / invite / a party / by / our neighbours.", "Last week we were invited to a party by our neighbours || Last week, we were invited to a party by our neighbours", "Bị động: be invited to.", "were invited to a party.", "Tuần trước chúng tôi được hàng xóm mời dự tiệc."),
 cu("It / be / hard / find / a taxi / when / it / rain.", "It is hard to find a taxi when it {rains|is raining} || It was hard to find a taxi when it {rained|was raining}", "It is + adj + to V.", "hard to find.", "Khó tìm taxi khi trời mưa."),
 cu("He / spend / most / his money / books.", "He {spends|spent} most of his money on books", "spend money on sth; most of.", "most of his money on books.", "Anh ấy tiêu phần lớn tiền vào sách."),
 cu("I / rather / stay / home / than / go / the party.", "I would rather stay {at |}home than go to the party || I'd rather stay {at |}home than go to the party", "would rather V than V.", "would rather stay than go.", "Tôi thích ở nhà hơn đi dự tiệc."),
 """• opposite + N. • be invited to. • It is hard to V. • spend money on. • would rather V than V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
