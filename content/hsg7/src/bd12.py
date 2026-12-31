from kit7 import *

mcq = (
 mc(G, "Nowadays the ___ of bicycles is common again in many big cities.", "use|using|used|user", "the + danh từ + of: việc sử dụng.", "the use of bicycles.", ("the using of không tự nhiên.", "used là động từ quá khứ/tính từ.", "user: người dùng."), "Ngày nay việc dùng xe đạp lại phổ biến ở nhiều thành phố lớn."),
 mc(G, "Most of my friends prefer swimming ___ running.", "to|than|from|with", "prefer A to B: thích A hơn B.", "prefer swimming to running.", ("than không đi với prefer A … B.", "Sai giới từ.", "Sai giới từ."), "Hầu hết bạn tôi thích bơi hơn chạy."),
 mc(G, "If my room ___ bigger, I would put a piano in it.", "were|is|will be|has been", "Điều kiện loại 2: If + quá khứ đơn, would + V.", "would put → were.", ("Loại 1 không đi với would.", "Sau if không dùng will.", "Không dùng hoàn thành."), "Nếu phòng tôi rộng hơn, tôi sẽ đặt một cây đàn piano."),
 mc(G, "The deer ran away because it knew it was ___ by the hunter.", "being followed|following|followed it|to follow", "Bị động quá khứ tiếp diễn: was being V3.", "Con nai bị theo dõi.", ("Chủ động, sai nghĩa.", "Thừa it.", "Sai cấu trúc."), "Con nai bỏ chạy vì biết mình đang bị thợ săn theo dõi."),
 mc(V, "My grandmother wants to get ___ of her old television.", "rid|away|out|off", "get rid of: bỏ đi.", "Cụm get rid of.", ("get away: trốn thoát.", "get out of: ra khỏi.", "get off: xuống xe."), "Bà tôi muốn bỏ chiếc ti-vi cũ.", ["get rid of|ˌɡet ˈrɪd əv|bỏ đi, vứt bỏ"]),
 mc(G, "Hardly had the show begun ___ the lights went out.", "when|than|then|that", "Hardly … when: vừa mới … thì.", "Hardly → when.", ("than đi với No sooner.", "then: sau đó.", "that không đi cặp với hardly."), "Buổi diễn vừa bắt đầu thì đèn tắt."),
 mc(G, "Mrs. Lien has two sons; one is a pilot and ___ is a cook.", "the other|another|other|the others", "one … the other: trong hai.", "two sons → the other.", ("another: một cái khác chưa xác định.", "other cần danh từ.", "the others: số nhiều."), "Bà Liên có hai con trai; một người là phi công, người kia là đầu bếp."),
 mc(V, "The fire ___ a lot of trees in the national park last summer.", "destroyed|fell|lost|hurt", "destroy: phá hủy.", "Cháy phá hủy cây.", ("fall không có tân ngữ.", "lose: đánh mất.", "hurt dùng cho người, động vật."), "Mùa hè trước đám cháy đã phá hủy nhiều cây ở vườn quốc gia."),
 mc(G, "He speaks slowly ___ everyone can understand him.", "so that|so as to|in order to|because of", "so that + mệnh đề: để.", "everyone can understand là mệnh đề.", ("so as to + V.", "in order to + V.", "because of + danh từ."), "Anh ấy nói chậm để mọi người hiểu."),
 mc(C, "“Do you mind if I open the window?” – “___”", "Not at all.|Yes, please do.|No, I don't like it.|I'm fine, thanks.", "Not at all: không phiền đâu.", "Đồng ý cho mở cửa sổ.", ("Yes nghĩa là có phiền, mâu thuẫn với please do.", "Không trả lời đúng câu hỏi.", "Đáp câu hỏi sức khỏe."), "“Mình mở cửa sổ có phiền bạn không?” – “Không phiền đâu.”"),
 """• the use of. • prefer A to B. • If … were, would. • was being V3. • get rid of. • Hardly … when. • one … the other. • so that + mệnh đề. • Not at all.""")

verbs = (
 vb("Nobody likes ___ (laugh) at in public.", "being laughed || to be laughed", "like + being V3 (bị động).", "bị cười nhạo → being laughed at.", "Không ai thích bị cười nhạo trước đám đông."),
 vb("By the time the doctor arrived, the pain ___ (stop).", "had stopped", "By the time + quá khứ đơn, quá khứ hoàn thành.", "arrived → had stopped.", "Khi bác sĩ đến thì cơn đau đã hết."),
 vb("This is the first time my father ___ (cook) Thai food for us.", "{has|'s} cooked", "This is the first time + hiện tại hoàn thành.", "the first time → has cooked.", "Đây là lần đầu bố nấu món Thái cho chúng tôi."),
 vb("My uncle is thinking of ___ (move) to the countryside.", "moving", "think of + V-ing.", "of → moving.", "Chú tôi đang nghĩ đến việc chuyển về nông thôn."),
 vb("The students ___ (tell) to wait outside ten minutes ago.", "were told", "Bị động quá khứ đơn: were + V3.", "ten minutes ago; học sinh được bảo → were told.", "Mười phút trước học sinh được bảo đợi bên ngoài."),
 """• being laughed at. • By the time …, had V3. • the first time + have V3. • think of V-ing. • were told to V.""")

wfs = (
 fw("Children often have a wonderful ___. (IMAGINE)", "imagination", "imagine → imagination: trí tưởng tượng.", "a wonderful + danh từ.", "Trẻ em thường có trí tưởng tượng tuyệt vời.", ["imagination|ɪˌmædʒɪˈneɪʃn|trí tưởng tượng"]),
 fw("Air ___ is a serious problem in many big cities. (POLLUTE)", "pollution", "pollute → pollution: sự ô nhiễm.", "Air + danh từ.", "Ô nhiễm không khí là vấn đề nghiêm trọng ở nhiều thành phố lớn.", ["pollution|pəˈluːʃn|sự ô nhiễm"]),
 fw("My uncle showed us his ___ of old coins. (COLLECT)", "collection", "collect → collection: bộ sưu tập.", "his + danh từ + of.", "Chú tôi cho chúng tôi xem bộ sưu tập tiền xu cổ.", ["collection|kəˈlekʃn|bộ sưu tập"]),
 fw("Using old light bulbs is ___; they waste a lot of electricity. (ECONOMY)", "uneconomical", "economy → economical → uneconomical: không tiết kiệm.", "waste electricity → nghĩa phủ định.", "Dùng bóng đèn cũ không tiết kiệm; chúng tốn nhiều điện.", ["uneconomical|ˌʌniːkəˈnɒmɪkl|không tiết kiệm"]),
 fw("The sudden ___ of her cat made the little girl cry. She looked for it everywhere. (APPEAR)", "disappearance", "appear → disappear → disappearance: sự biến mất.", "Bé đi tìm khắp nơi → mèo biến mất.", "Con mèo đột nhiên biến mất làm cô bé khóc. Bé tìm nó khắp nơi.", ["disappearance|ˌdɪsəˈpɪərəns|sự biến mất"]),
 """• -tion: imagination, pollution, collection. • uneconomical: tốn kém. • disappear → disappearance.""")

errors = (
 fix("My brother prefers reading [than] watching television.", "to", "prefer A to B.", "than → to.", "Anh tôi thích đọc sách hơn xem ti-vi."),
 fix("Vy draws [more beautiful] than anyone else in her class.", "more beautifully", "draws + trạng từ.", "beautiful → beautifully.", "Vy vẽ đẹp hơn mọi bạn khác trong lớp."),
 fix("There is too [many] traffic in this street at five o'clock.", "much", "traffic không đếm được → much.", "too many + danh từ đếm được.", "Lúc năm giờ phố này quá đông xe."),
 fix("I wish I [can] fly like a bird.", "could", "wish + could: ước ở hiện tại.", "can → could.", "Ước gì tôi có thể bay như chim."),
 fix("Each of the students [have] a locker.", "has", "Each of + danh từ số nhiều + động từ số ít.", "Each → has.", "Mỗi học sinh có một tủ đồ."),
 """• prefer A to B. • sing beautifully. • too much traffic. • wish … could. • Each of … has.""")

preps = (
 pp("I agree ___ you. We should leave early.", "with", "agree with sb: đồng ý với ai.", "agree + with + người.", "Tôi đồng ý với bạn. Chúng ta nên đi sớm."),
 pp("The house is full ___ old books.", "of", "full of: đầy.", "full + of.", "Ngôi nhà đầy sách cũ."),
 pp("You can keep warm ___ wearing two pairs of socks.", "by", "by + V-ing: bằng cách.", "by wearing.", "Bạn có thể giữ ấm bằng cách đi hai đôi tất."),
 pp("The concert was put ___ until next Saturday because of the storm.", "off|back", "put off: hoãn.", "Vì bão → hoãn.", "Buổi hòa nhạc bị hoãn đến thứ Bảy tới vì bão."),
 pp("We walked ___ the forest and came out on the other side.", "through", "through: xuyên qua.", "Ra ở phía bên kia → through.", "Chúng tôi đi xuyên rừng và ra ở phía bên kia."),
 """• agree with • full of • by V-ing • put off • through""")

cl = ("""Salt is cheap today, but long ago it was as valuable {1} gold in some places. People often say that Roman soldiers received money to buy salt, and the English word “salary” comes {2} the Latin word for salt. In parts of Africa, people even used blocks of salt as money.

Why was it so important? Before there were fridges, salt was the best way to {3} meat and fish from going bad. A family with enough salt could eat well all winter.

There are two ways to get it. Some salt is dug out of the ground, and some is {4} from sea water. On the coast of Nghe An, workers let sea water onto flat fields early in the morning. The sun dries the water, and only the white salt is {5}. It is hot and difficult work, so remember that when you pass the salt at dinner.""", [
 ("as", "as + adj + as: bằng.", "as valuable as gold."),
 ("from", "come from: bắt nguồn từ.", "comes from the Latin word."),
 ("stop|keep|prevent|protect|save", "stop/keep/prevent sth from V-ing: ngăn.", "from going bad."),
 ("made|taken|produced|obtained|got|collected|extracted", "Bị động: is + V3.", "muối được làm từ nước biển."),
 ("left", "be left: còn lại.", "nước khô, chỉ còn muối trắng."),
], """• as valuable as. • come from. • stop … from V-ing. • is made from. • is left: còn lại.""",
"""Ngày nay muối rẻ, nhưng ngày xưa ở một số nơi nó quý {1} như vàng. Người ta thường kể rằng lính La Mã nhận tiền để mua muối, và từ tiếng Anh “salary” bắt nguồn {2} từ từ La-tinh chỉ muối. Ở vài vùng châu Phi, người ta còn dùng những khối muối làm tiền.

Vì sao muối quan trọng thế? Trước khi có tủ lạnh, muối là cách tốt nhất để {3} ngăn thịt và cá bị hỏng. Gia đình có đủ muối có thể ăn no đủ cả mùa đông.

Có hai cách lấy muối. Một số muối được đào từ lòng đất, và một số được {4} làm từ nước biển. Ở bờ biển Nghệ An, diêm dân cho nước biển vào ruộng phẳng từ sáng sớm. Mặt trời làm khô nước, và chỉ còn {5} lại muối trắng. Đó là công việc nóng nực và vất vả, nên hãy nhớ điều đó khi bạn chuyền lọ muối trong bữa tối.""")

reading = ("""Minh's bicycle was ten years old. It had belonged to his cousin and then to his brother. The paint was gone, the bell did not work, and one pedal was made of wood. His friends all had shiny bikes with gears, so Minh usually left his behind the school wall, where nobody could see it.

One Saturday the class went on a trip to a waterfall twelve kilometres away. Minh wanted to stay at home, but his father said, “A bicycle is for riding, not for looking at.” So he went, and he stayed at the back of the group.

After an hour the road became steep and stony. First Tung's chain broke. Then Hai's electric gears stopped working. Nobody knew what to do, except Minh. He had repaired his old bike so many times that he always carried a small bag of tools. In twenty minutes both bikes were ready.

On the way home Minh rode at the front. “You lead,” Tung said. “If anything breaks, we want you near us.” The next Monday Minh parked his bicycle in the middle of the school yard.""", [
 ask("Why did Minh hide his bicycle?", "He was ashamed of it.|Somebody wanted to steal it.|His brother needed it.|The school did not allow bikes.", "Suy luận từ đoạn 1.", "Bạn bè có xe mới, xe Minh cũ nên bạn ấy để chỗ không ai thấy.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bạn bè đều đi xe đến trường."), "Vì sao Minh giấu xe đạp? – Bạn ấy xấu hổ vì nó."),
 ask("What did Minh's father mean?", "What a bicycle can do matters more than its look.|Minh should buy a better bicycle.|Minh should clean his bicycle.|Riding a bicycle is dangerous.", "Đọc lời bố ở đoạn 2.", "A bicycle is for riding, not for looking at.", ("Bố không bảo mua xe mới.", "Bố không nói về việc rửa xe.", "Bố khuyên Minh đi."), "Bố Minh có ý gì? – Công dụng của xe quan trọng hơn vẻ ngoài."),
 ask("Why could Minh repair the other bikes?", "He had often repaired his own.|Tung showed him how.|He worked in a bike shop.|The bikes had a tool bag.", "Tìm repaired ở đoạn 3.", "Đoạn 3: He had repaired his old bike so many times.", ("Tung không biết sửa.", "Bài không nói vậy.", "Túi đồ là của Minh."), "Vì sao Minh sửa được xe của bạn? – Bạn ấy đã nhiều lần sửa xe mình."),
 ask("How many bikes had problems on the trip?", "Two|One|Three|None", "Đếm xe hỏng ở đoạn 3.", "Xe của Tùng và xe của Hải.", ("Có hai xe hỏng.", "Xe Minh không hỏng.", "Có hai xe hỏng."), "Có mấy xe bị hỏng trong chuyến đi? – Hai."),
 ask("What does the last sentence show?", "Minh was now proud of his bicycle.|Minh had a new bicycle.|The school wall was broken.|Minh was late for school.", "So sánh với đoạn 1.", "Trước giấu sau tường, giờ để giữa sân trường.", ("Vẫn là chiếc xe cũ.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu cuối cho thấy gì? – Minh giờ tự hào về chiếc xe."),
], """Câu chuyện về chiếc xe đạp cũ và sự tự tin của Minh.""",
"""Chiếc xe đạp của Minh đã mười năm tuổi. Nó từng là của anh họ rồi của anh trai bạn ấy. Sơn đã bong hết, chuông không kêu, và một bàn đạp làm bằng gỗ. Bạn bè đều có xe bóng loáng nhiều số, nên Minh thường để xe sau tường trường, nơi không ai nhìn thấy.

Một thứ Bảy, cả lớp đi chơi thác nước cách đó mười hai cây số. Minh muốn ở nhà, nhưng bố nói: “Xe đạp là để đi, không phải để ngắm.” Thế là bạn ấy đi, và luôn ở cuối nhóm.

Sau một giờ, đường trở nên dốc và nhiều đá. Đầu tiên xích xe của Tùng đứt. Rồi bộ số điện của Hải ngừng chạy. Không ai biết phải làm gì, trừ Minh. Bạn ấy đã sửa chiếc xe cũ nhiều lần đến mức lúc nào cũng mang theo một túi đồ nghề nhỏ. Hai mươi phút sau cả hai xe đã sẵn sàng.

Trên đường về Minh đi đầu. “Cậu dẫn đường đi,” Tùng nói. “Nếu có gì hỏng, bọn tớ muốn cậu ở gần.” Thứ Hai tuần sau, Minh dựng xe ở giữa sân trường.""")

rws = (
 rw("It isn't necessary to bring your own lunch.", "You needn't", "bring your own lunch", "It isn't necessary to = needn't + V.", "→ needn't bring.", "Bạn không cần mang bữa trưa."),
 rw("The film started before we got to the cinema.", "When we got to the cinema, the film", "had {already started|started|already begun|begun}", "Quá khứ hoàn thành: việc xảy ra trước.", "started before → had started.", "Khi chúng tôi đến rạp, phim đã bắt đầu."),
 rw("I don't have enough money, so I can't buy that jacket.", "If I had", "enough money, I {could|would|'d} buy that jacket", "Điều kiện loại 2: trái hiện tại.", "don't have → had; can't → could.", "Nếu đủ tiền, tôi có thể mua chiếc áo khoác đó."),
 rw("My father started working at this factory in 2010.", "My father has", "{worked|been working} at this factory since 2010", "started in = has V3 since.", "in 2010 → since 2010.", "Bố tôi làm ở nhà máy này từ năm 2010."),
 rw("“Let's go to the beach,” said Hoa.", "Hoa suggested", "going to the beach || that {we|they} {should |}go to the beach", "Let's → suggest + V-ing.", "→ suggested going.", "Hoa đề nghị đi biển."),
 """• needn't V. • had started. • If loại 2. • has worked since. • suggest V-ing.""")

cues = (
 cu("Trees / must / plant / along / this road.", "Trees must be planted along this road", "Bị động với must: must be + V3.", "must be planted.", "Phải trồng cây dọc con đường này."),
 cu("My mother / prefer / cook / eat out.", "My mother {prefers|preferred} cooking to eating out || My mother prefers to cook rather than eat out", "prefer V-ing to V-ing.", "prefers cooking to eating out.", "Mẹ tôi thích nấu ăn hơn ăn ngoài."),
 cu("The boy / sit / next / me / be / my cousin.", "The boy sitting next to me is my cousin || The boy {who|that} {is sitting|sits} next to me is my cousin", "V-ing rút gọn mệnh đề quan hệ; next to.", "The boy sitting next to me.", "Cậu bé ngồi cạnh tôi là em họ tôi."),
 cu("We / not have / a holiday / together / since 2022.", "We {have not|haven't} had a holiday together since 2022", "have V3 since.", "haven't had … since 2022.", "Từ năm 2022 chúng tôi chưa đi nghỉ cùng nhau."),
 cu("It / be / very kind / you / help / me / yesterday.", "It was very kind of you to help me yesterday", "It is/was kind of sb to V.", "was kind of you to help.", "Hôm qua bạn thật tốt khi giúp tôi."),
 """• must be V3. • prefer V-ing to V-ing. • sitting next to me. • haven't had since. • It was kind of you to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
