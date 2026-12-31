from kit8 import *

mcq = (
 mc(G, "Please ask your friends ___ their bikes in front of the gate.", "not to leave|don't leave|to not leaving|not leave", "ask sb not to V.", "ask … not to leave.", ("Sai cấu trúc gián tiếp.", "Sai cấu trúc.", "Thiếu to."), "Làm ơn nhắc các bạn đừng để xe trước cổng."),
 mc(G, "Ms. Van Anh ___ thirteen films so far, and her latest is the best.", "has made|made|had made|was making", "so far → hiện tại hoàn thành.", "so far → has made.", ("Không đi với so far.", "Không có mốc quá khứ.", "Sai thì."), "Cô Vân Anh đến nay làm mười ba phim, phim mới nhất là hay nhất."),
 mc(G, "“The canoe trip was ___!” said the twins.", "exciting|excited|excite|excitedly", "Tính từ -ing tả tính chất sự vật.", "trip → exciting.", ("-ed tả cảm xúc người.", "excite là động từ.", "Cần tính từ."), "“Chuyến đi thuyền thật thú vị!” cặp sinh đôi nói."),
 mc(G, "It's getting late. We'd better ___ your parents.", "phone|to phone|phoning|phoned", "had better + V.", "We'd better phone.", ("Không có to.", "Cần nguyên mẫu.", "Cần nguyên mẫu."), "Muộn rồi. Ta nên gọi cho bố mẹ bạn."),
 mc(G, "Tam doesn't eat seafood, and Hoa doesn't, either. ___ seafood.", "Neither of them eats|Both of them eat|Either of them eats|None of them eat", "Neither of + hai người: không ai trong hai.", "Hai người đều không → Neither.", ("Nghĩa khẳng định.", "either cần câu phủ định.", "none dùng từ ba người."), "Tâm không ăn hải sản, Hoa cũng không. Cả hai đều không ăn hải sản."),
 mc(G, "The colour of these curtains goes well ___ the carpet.", "with|to|by|for", "go well with: hợp với.", "goes well with.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Màu rèm này hợp với tấm thảm."),
 mc(G, "Medicine should ___ in a locked cupboard.", "be kept|keep|be keeping|kept", "Bị động với should: should be V3.", "Thuốc được cất → be kept.", ("Chủ động, sai nghĩa.", "Chủ động, sai nghĩa.", "Thiếu be."), "Thuốc nên được cất trong tủ có khóa."),
 mc(G, "“Can you swim?” – “Yes, but I don't swim as ___ as my sister.”", "well|good|better|best", "swim + trạng từ; as … as.", "as well as.", ("good là tính từ.", "Không dùng so sánh hơn trong as … as.", "Không dùng so sánh nhất."), "“Bạn biết bơi không?” – “Có, nhưng không giỏi bằng chị mình.”"),
 mc(V, "The city is planting trees to improve the ___ of the air.", "quality|quantity|equality|ability", "quality: chất lượng.", "chất lượng không khí.", ("quantity: số lượng.", "equality: sự bình đẳng.", "ability: khả năng."), "Thành phố trồng cây để cải thiện chất lượng không khí."),
 mc(C, "“Would you like to go to the puppet show with me tonight?” – “___”", "I'd love to, but I'm busy.|Yes, I like.|No, I wouldn't like.|Yes, please do.", "Từ chối lịch sự: I'd love to, but ….", "Would you like to …?", ("Thiếu tân ngữ, sai cách đáp.", "Không lịch sự, sai cách đáp.", "Không hợp nghĩa."), "“Tối nay đi xem múa rối với mình nhé?” – “Thích lắm, nhưng mình bận rồi.”"),
 """• ask sb not to V. • so far. • -ing ≠ -ed. • had better V. • Neither of them + V số ít. • go well with. • should be kept.""")

verbs = (
 vb("She washed her hands before ___ (touch) the baby.", "touching", "before + V-ing.", "before → touching.", "Cô ấy rửa tay trước khi chạm vào em bé."),
 vb("When did you begin ___ (study) medicine?", "studying || to study", "begin + V-ing/to V.", "begin studying.", "Bạn bắt đầu học y khi nào?"),
 vb("If the climate ___ (keep) changing, many islands will disappear.", "keeps", "Điều kiện loại 1.", "will → keeps.", "Nếu khí hậu cứ thay đổi, nhiều hòn đảo sẽ biến mất."),
 vb("Lead ___ (add) to petrol for many years, but it is forbidden now.", "was added", "Bị động quá khứ đơn.", "Nay đã cấm → was added.", "Người ta từng pha chì vào xăng nhiều năm, nhưng giờ đã bị cấm."),
 vb("I ___ (wait) for you at the gate at five o'clock tomorrow.", "will be waiting || 'll be waiting || will wait || 'll wait", "Giờ cụ thể ở tương lai → tương lai tiếp diễn.", "at five o'clock tomorrow → will be waiting.", "Năm giờ mai mình sẽ đang đợi bạn ở cổng."),
 """• before V-ing. • begin V-ing/to V. • Điều kiện loại 1. • was added. • will be V-ing.""")

wfs = (
 fw("John couldn't go to school because of his ___. (ILL)", "illness", "ill → illness: bệnh.", "because of his + danh từ.", "John không đi học được vì bị ốm.", ["illness|ˈɪlnəs|bệnh tật"]),
 fw("Can you give me an ___ for this mess? (EXPLAIN)", "explanation", "explain → explanation (bỏ i).", "an + danh từ.", "Con giải thích cho mẹ mớ lộn xộn này được không?", ["explanation|ˌekspləˈneɪʃn|lời giải thích"]),
 fw("There is an indoor ___ pool at our school. (SWIM)", "swimming", "swimming pool: bể bơi.", "Danh từ ghép swimming pool.", "Trường tôi có bể bơi trong nhà.", ["indoor|ˈɪndɔː(r)|trong nhà"]),
 fw("A ___ breakfast gives you energy for the whole morning. (HEALTH)", "healthy", "health → healthy: lành mạnh.", "Tính từ trước breakfast.", "Bữa sáng lành mạnh cho bạn năng lượng cả buổi.", ["energy|ˈenədʒi|năng lượng"]),
 fw("The ___ of plastic toys is bad for the environment. (PRODUCE)", "production", "produce → production: việc sản xuất.", "The + danh từ + of.", "Việc sản xuất đồ chơi nhựa có hại cho môi trường.", ["production|prəˈdʌkʃn|sự sản xuất"]),
 """• illness. • explanation. • swimming pool. • healthy. • production.""")

errors = (
 fix("Our class has put a great deal of work [in] this wall newspaper.", "into", "put work/effort into.", "in → into.", "Lớp tôi đã bỏ nhiều công sức vào tờ báo tường này."),
 fix("Tom asked his sister if [was she] hungry.", "she was", "Câu hỏi gián tiếp không đảo ngữ.", "was she → she was.", "Tom hỏi em gái có đói không."),
 fix("You should learn your lessons [careful].", "carefully", "learn + trạng từ.", "careful → carefully.", "Bạn nên học bài cẩn thận."),
 fix("My birthday is [in] February 2nd.", "on", "on + ngày.", "in → on.", "Sinh nhật mình là ngày 2 tháng 2."),
 fix("Factories should not [allowed] to pour waste into the lake.", "be allowed", "should be V3.", "allowed → be allowed.", "Không nên cho phép nhà máy đổ chất thải xuống hồ."),
 """• put effort into. • asked if she was. • carefully. • on + ngày. • should be allowed.""")

preps = (
 pp("Too much smoke can lead ___ lung diseases.", "to", "lead to: dẫn đến.", "lead + to.", "Quá nhiều khói có thể dẫn đến bệnh phổi."),
 pp("The lake is filled ___ rubbish after every festival.", "with", "filled with.", "filled + with.", "Sau mỗi lễ hội hồ đầy rác."),
 pp("We must get rid ___ these old batteries safely.", "of", "get rid of: vứt bỏ.", "get rid + of.", "Ta phải bỏ mấy cục pin cũ này một cách an toàn."),
 pp("The villagers complained ___ the smell from the factory.", "about|of", "complain about.", "complained + about.", "Dân làng phàn nàn về mùi từ nhà máy."),
 pp("I'll be ready ___ a minute. Please wait for me.", "in", "in a minute: lát nữa.", "in + khoảng thời gian.", "Một phút nữa mình xong. Đợi mình nhé."),
 """• lead to. • filled with. • get rid of. • complain about. • in a minute.""")

cl = ("""The air in our homes can be dirtier than the air in the street. Paint, cleaning products and new furniture all send tiny amounts of gas {1} the room, and smoke from cooking makes things worse.

In 1989 scientists at an American space centre wanted to keep the air clean inside a spaceship. They tested common house plants and found that some of {2} could take dangerous gases out of the air. Newspapers loved the story, and millions of people bought plants for their bedrooms.

Unfortunately, there was a problem. The tests had been done in small closed boxes. In a real house you would need hundreds of plants to get the {3} result! Opening the window {4} ten minutes twice a day is far more useful.

This does not mean that you should throw your plants away. They make people feel calm, and {5} after them is a good hobby. But don't ask them to do the window's job.""", [
 ("into", "send … into.", "send gas into the room."),
 ("them", "some of them: một số trong chúng.", "them thay cho house plants."),
 ("same", "the same result: kết quả như vậy.", "get the same result."),
 ("for", "for + khoảng thời gian.", "for ten minutes."),
 ("looking", "look after; V-ing làm chủ ngữ.", "looking after them is."),
], """• into. • some of them. • the same. • for ten minutes. • looking after.""",
"""Không khí trong nhà có thể bẩn hơn ngoài phố. Sơn, chất tẩy rửa và đồ gỗ mới đều thải một lượng khí nhỏ {1} vào phòng, và khói nấu ăn làm mọi thứ tệ hơn.

Năm 1989 các nhà khoa học ở một trung tâm vũ trụ Mỹ muốn giữ không khí trong tàu vũ trụ sạch sẽ. Họ thử nghiệm các cây cảnh thông thường và thấy một số {2} trong chúng có thể hút khí độc. Báo chí mê câu chuyện này, và hàng triệu người mua cây đặt trong phòng ngủ.

Đáng tiếc là có một vấn đề. Thí nghiệm được làm trong những chiếc hộp nhỏ kín. Trong nhà thật bạn cần hàng trăm cây để có kết quả {3} như thế! Mở cửa sổ {4} trong mười phút hai lần mỗi ngày có ích hơn nhiều.

Điều đó không có nghĩa là bạn nên vứt cây đi. Cây làm người ta thấy thư thái, và {5} chăm sóc cây là sở thích tốt. Nhưng đừng bắt cây làm việc của cửa sổ.""")

reading = ("""Yakutsk, in the east of Russia, is the coldest city in the world. In January the temperature often falls to minus forty degrees, and once it reached minus sixty-four. About 350,000 people live there, and most of them say that they would never leave.

Life follows special rules. People who park their cars outside do not turn the engine off, because it might never start again. Glasses with metal frames can stick to your face, so many people wear plastic ones. If you throw a cup of hot tea into the air, it turns into a small cloud before it reaches the ground.

Schools stay open until it gets colder than minus forty-five for the youngest pupils and minus fifty-five for the oldest. “We're always disappointed when it's only minus forty-four,” laughs Aisen, who is eight.

At the market nobody needs a fridge. Frozen fish stand in boxes like sticks of wood, and milk is sold in round blocks. The houses stand on long legs above the ground, because the warmth of the rooms would melt the ice in the earth, and the buildings would sink.

Then, in June, everything changes. The sun hardly sets, and it can be thirty degrees. “Visitors complain about the cold,” says Aisen's mother, “but they have never met our mosquitoes!”""", [
 ask("Why do some drivers leave their engines on?", "The car may not start again.|It is against the law to stop.|They want warm seats.|Petrol is free there.", "Đọc đoạn 2.", "because it might never start again.", ("Bài không nói vậy.", "Bài không nêu lí do này.", "Bài không nói vậy."), "Vì sao tài xế để nổ máy? – Xe có thể không khởi động lại được."),
 ask("When can the youngest pupils stay at home?", "When it is below minus forty-five|When it is minus forty-four|When it snows|When it is minus thirty", "Đọc đoạn 3.", "colder than minus forty-five for the youngest pupils.", ("Aisen tiếc vì vẫn phải đi học.", "Bài không nói vậy.", "Chưa đủ lạnh."), "Khi nào học sinh nhỏ nhất được nghỉ? – Khi lạnh dưới âm 45 độ."),
 ask("How is milk sold at the market?", "Frozen|Hot|In bottles|In fridges", "Đọc đoạn 4.", "milk is sold in round blocks.", ("Bài không nói vậy.", "Bài không nói vậy.", "nobody needs a fridge."), "Sữa ở chợ được bán thế nào? – Đông thành khối."),
 ask("Why are the houses built on legs?", "To stop the ground from melting|To keep animals out|To see the sun|To save wood", "Đọc cuối đoạn 4.", "the warmth of the rooms would melt the ice in the earth.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao nhà có chân? – Để đất đóng băng không tan."),
 ask("What does Aisen's mother suggest about summer?", "The insects are a problem.|It is too short.|It is colder than winter.|Many visitors come.", "Đọc câu cuối.", "they have never met our mosquitoes.", ("Bài không nói vậy.", "Mùa hè có thể tới 30 độ.", "Bài không nói vậy."), "Mẹ Aisen ngụ ý gì về mùa hè? – Muỗi rất phiền."),
], """Thành phố lạnh nhất thế giới: đọc số liệu và lí do.""",
"""Yakutsk, ở miền đông nước Nga, là thành phố lạnh nhất thế giới. Tháng Giêng nhiệt độ thường xuống âm bốn mươi độ, có lần xuống âm sáu mươi tư. Khoảng 350.000 người sống ở đó, và phần lớn nói họ sẽ không bao giờ rời đi.

Cuộc sống có những quy tắc riêng. Người đỗ xe ngoài trời không tắt máy, vì xe có thể không bao giờ khởi động lại. Kính gọng kim loại có thể dính vào mặt nên nhiều người đeo kính nhựa. Nếu hất tách trà nóng lên không trung, nó biến thành đám mây nhỏ trước khi chạm đất.

Trường học vẫn mở cho đến khi lạnh hơn âm 45 độ với học sinh nhỏ nhất và âm 55 độ với học sinh lớn nhất. “Chúng em luôn thất vọng khi mới âm 44 độ,” Aisen, tám tuổi, cười.

Ở chợ chẳng ai cần tủ lạnh. Cá đông cứng dựng trong hộp như que củi, còn sữa bán thành khối tròn. Nhà đứng trên những cái chân dài, vì hơi ấm trong phòng sẽ làm tan băng trong đất và nhà sẽ lún.

Rồi đến tháng Sáu mọi thứ thay đổi. Mặt trời hầu như không lặn, và trời có thể nóng ba mươi độ. “Khách than phiền vì lạnh,” mẹ Aisen nói, “nhưng họ chưa gặp muỗi của chúng tôi!”""")

rws = (
 rw("Uncle Son was too weak to climb the stairs.", "Uncle Son wasn't", "strong enough to climb the stairs", "not + adj trái nghĩa + enough.", "too weak → not strong enough.", "Chú Sơn không đủ khỏe để leo cầu thang."),
 rw("Tom is taller than Peter.", "Peter is", "shorter than Tom || not as tall as Tom || not so tall as Tom", "So sánh trái nghĩa.", "taller → shorter.", "Peter thấp hơn Tom."),
 rw("She first drove a car ten years ago.", "She has", "driven {a car |}for ten years || been driving {a car |}for ten years", "have V3 + for.", "ten years ago → for ten years.", "Cô ấy lái xe được mười năm."),
 rw("The teacher explained the lesson so clearly that everybody understood it.", "The lesson was", "explained so clearly that everybody understood it || explained by the teacher so clearly that everybody understood it || explained so clearly by the teacher that everybody understood it || so clearly explained that everybody understood it || so clearly explained by the teacher that everybody understood it", "Bị động quá khứ đơn.", "explained → was explained.", "Bài được giảng rõ đến mức ai cũng hiểu."),
 rw("Fishing in this lake is not allowed.", "You must", "not fish in this lake || not go fishing in this lake", "mustn't: cấm.", "not allowed → must not.", "Bạn không được câu cá ở hồ này."),
 """• not strong enough. • shorter than. • has driven for. • was explained. • must not.""")

cues = (
 cu("My little brother / be / afraid / sleep / in the dark.", "My little brother is afraid {of sleeping|to sleep} in the dark", "afraid of V-ing.", "is afraid of sleeping.", "Em trai tôi sợ ngủ trong bóng tối."),
 cu("The factory / fine / because / it / pollute / the river.", "The factory was fined because it {polluted|had polluted} the river || The factory has been fined because it polluted the river || The factory has been fined because it has polluted the river", "fine (đt): phạt; bị động.", "was fined because it polluted.", "Nhà máy bị phạt vì làm ô nhiễm dòng sông."),
 cu("Both / Mai / and / her brother / keen / collect / stones.", "Both Mai and her brother are keen on collecting stones", "Both A and B + động từ số nhiều; keen on.", "are keen on collecting.", "Cả Mai và em trai đều thích sưu tầm đá."),
 cu("You / not / should / throw / rubbish / the street.", "You {should not|shouldn't} throw rubbish {in|on|into|onto} the street", "should not + V.", "shouldn't throw rubbish.", "Bạn không nên vứt rác ra đường."),
 cu("It / be / long time / since / we / last / meet.", "It is a long time since we last met || {It's|It has} been a long time since we last met", "It is … since + quá khứ đơn.", "since we last met.", "Đã lâu lắm rồi chúng ta chưa gặp nhau."),
 """• afraid of. • was fined. • Both … and. • should not. • since we last met.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
