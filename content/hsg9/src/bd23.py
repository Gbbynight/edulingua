from kit9 import *

mcq = ([
 mc(G, "By the time you get home, your sister ___ all the cake.", "will have eaten|will eat|has eaten|is eating", "By the time + hiện tại đơn, tương lai hoàn thành.", "Việc hoàn tất trước một mốc tương lai → will have eaten.", ("Tương lai đơn không nói được việc đã xong trước mốc.", "Hiện tại hoàn thành tính tới hiện tại.", "Hiện tại tiếp diễn không hợp."), "Lúc bạn về đến nhà thì em gái bạn đã ăn hết chiếc bánh rồi."),
 mc(G, "Our class went on a ___ trip to the national park.", "three-day|three-days|three day's|third-day", "Số + danh từ số ít, có gạch nối = tính từ ghép.", "→ a three-day trip.", ("Danh từ trong tính từ ghép để số ít.", "Sở hữu cách phải là three days'.", "third: thứ ba."), "Lớp tôi đi một chuyến ba ngày tới vườn quốc gia."),
 mc(G, "The smoke ___ from the forest could be seen thirty kilometres away.", "rising|rose|risen|rises", "Rút gọn mệnh đề quan hệ chủ động: V-ing.", "The smoke which was rising → rising.", ("Câu đã có động từ chính could be seen.", "risen là V3 của nội động từ, không rút gọn được như vậy.", "Câu đã có động từ chính could be seen."), "Khói bốc lên từ khu rừng có thể nhìn thấy từ cách xa ba mươi ki-lô-mét."),
 mc(G, "___ the doctor said made everyone feel much better.", "What|That|Which|It", "What + S + V: điều mà.", "said thiếu tân ngữ → What.", ("That không làm tân ngữ cho said.", "Which không mở đầu mệnh đề danh từ với nghĩa này.", "Câu sẽ có hai động từ chính."), "Điều bác sĩ nói khiến mọi người thấy nhẹ lòng hơn nhiều."),
 mc(G, "The wedding ___ we first met was my cousin's.", "at which|which|on which|for which", "at the wedding: ở đám cưới; đưa giới từ lên trước which.", "met at the wedding → at which.", ("Thiếu giới từ.", "Không nói on a wedding.", "for không hợp nghĩa."), "Đám cưới nơi chúng tôi gặp nhau lần đầu là của chị họ tôi."),
 mc(G, "Our PE teacher doesn't allow ___ in the changing rooms.", "running|run|to run|us run", "allow + V-ing (không có tân ngữ chỉ người); allow somebody to V.", "Sau allow không có người → running.", ("Thiếu -ing.", "to V chỉ dùng khi có tân ngữ chỉ người.", "Phải là us to run."), "Thầy thể dục không cho phép chạy trong phòng thay đồ."),
 mc(V, "The match was put off ___ the thick fog.", "on account of|instead of|in spite of|on behalf of", "on account of = because of: vì.", "Hoãn vì sương mù → on account of.", ("instead of: thay vì.", "in spite of: mặc dù.", "on behalf of: thay mặt cho."), "Trận đấu bị hoãn vì sương mù dày đặc.", ["on account of|ɒn əˈkaʊnt əv|vì, do"]),
 mc(V, "My grandparents go to the hospital twice a year for a ___.", "check-up|check-in|revision|control", "check-up: việc khám sức khỏe định kì.", "Đi bệnh viện hai lần mỗi năm → check-up.", ("check-in: thủ tục nhận phòng, lên máy bay.", "revision: ôn tập.", "control: sự kiểm soát."), "Ông bà tôi đi bệnh viện khám sức khỏe định kì mỗi năm hai lần."),
 mc(V, "The shoe factory gave a ___ of two hundred million dong to the children's hospital.", "donation|competition|decision|condition", "make/give a donation: quyên góp.", "Tặng tiền cho bệnh viện → donation.", ("competition: cuộc thi.", "decision: quyết định.", "condition: điều kiện."), "Nhà máy giày đã quyên góp hai trăm triệu đồng cho bệnh viện nhi."),
 mc(V, "There were over four hundred ___ in this year's charity run.", "participants|parties|partners|particles", "participant: người tham gia.", "Bốn trăm người tham gia → participants.", ("party: bữa tiệc, đảng.", "partner: bạn cùng nhóm, đối tác.", "particle: hạt nhỏ."), "Cuộc chạy từ thiện năm nay có hơn bốn trăm người tham gia."),
 mc(V, "I fainted on the hot, crowded train, but the cold air from the window soon brought me ___.", "round|down|forward|out", "bring somebody round: làm ai tỉnh lại (sau khi ngất).", "Đang ngất, gió lạnh làm tỉnh → brought me round.", ("bring down: hạ xuống, làm sụp đổ.", "bring forward: dời lên sớm hơn.", "bring out: phát hành, làm nổi bật."), "Tôi ngất đi trên chuyến tàu nóng nực, đông đúc, nhưng hơi lạnh từ cửa sổ nhanh chóng làm tôi tỉnh lại."),
 mc(C, "“Which would you like, noodles or rice?” – “___ I'm so hungry!”", "Either will do.|Neither, thanks.|Yes, please.|Here you are.", "Either will do: cái nào cũng được.", "Đang rất đói, món nào cũng được.", ("Từ chối cả hai, trái với câu sau.", "Câu hỏi lựa chọn không trả lời Yes.", "Nói khi đưa đồ cho ai."), "“Bạn muốn ăn mì hay cơm?” – “Món nào cũng được. Mình đói lắm rồi!”"),
], """• By the time …, will have V3. • a three-day trip. • V-ing rút gọn mệnh đề quan hệ. • What the doctor said …. • at which. • allow V-ing / allow somebody to V. • on account of: vì; check-up; donation; participant; Either will do.""")

wfs = ([
 fw("Fishing is the main ___ of the families on this island. (LIVE)", "livelihood", "live → livelihood: kế sinh nhai.", "main cần danh từ đi sau → livelihood.", "Đánh cá là kế sinh nhai chính của các gia đình trên đảo này.", ["livelihood|ˈlaɪvlihʊd|kế sinh nhai"]),
 fw("Bags that are left ___ in the station will be taken away by the police. (ATTEND)", "unattended", "attend → unattended: không có người trông.", "left + tính từ; bị công an mang đi → unattended.", "Túi xách để không có người trông ở nhà ga sẽ bị công an mang đi.", ["unattended|ˌʌnəˈtendɪd|không có người trông"]),
 fw("The coach warned us not to ___ the other team, even though they had lost three times. (ESTIMATE)", "underestimate", "estimate → underestimate: đánh giá thấp.", "Sau not to cần động từ; đừng coi thường → underestimate.", "Huấn luyện viên nhắc chúng tôi đừng coi thường đội bạn, dù họ đã thua ba trận.", ["underestimate|ˌʌndərˈestɪmeɪt|đánh giá thấp"]),
 fw("The police searched the house ___, room by room. (SYSTEM)", "systematically", "system → systematic → systematically: một cách có hệ thống.", "Bổ nghĩa cho searched → trạng từ.", "Công an khám ngôi nhà một cách có hệ thống, từng phòng một.", ["systematically|ˌsɪstəˈmætɪkli|một cách có hệ thống"]),
 fw("Since my father's accident, my mother has been the only ___ in our family. (BREAD)", "breadwinner|bread-winner", "bread → breadwinner: người kiếm tiền nuôi gia đình.", "the only + danh từ → breadwinner.", "Từ sau tai nạn của bố, mẹ là trụ cột kinh tế duy nhất trong nhà tôi.", ["breadwinner|ˈbredwɪnə|người nuôi cả nhà"]),
 fw("A secret ___ has paid for the new roof of our school. (BENEFIT)", "benefactor", "benefit → benefactor: nhà hảo tâm.", "Người trả tiền giúp → benefactor (khác beneficiary: người được hưởng).", "Một nhà hảo tâm giấu tên đã trả tiền làm mái mới cho trường tôi.", ["benefactor|ˈbenɪfæktə|nhà hảo tâm"]),
 fw("This toy is almost ___: my little brother has dropped it a hundred times. (DESTROY)", "indestructible", "destroy → destructible → indestructible: không thể phá hỏng.", "Rơi trăm lần vẫn không hỏng → indestructible.", "Món đồ chơi này gần như không thể phá hỏng: em trai tôi đã làm rơi cả trăm lần.", ["indestructible|ˌɪndɪˈstrʌktəbl|không thể phá hỏng"]),
 fw("What I love about her paintings is their ___. Nobody else paints like that. (INDIVIDUAL)", "individuality", "individual → individuality: nét riêng, cá tính.", "Sau their cần danh từ → individuality.", "Điều tôi thích ở tranh của cô ấy là nét riêng. Không ai khác vẽ như thế.", ["individuality|ˌɪndɪˌvɪdʒuˈæləti|nét riêng"]),
], """• Danh từ: livelihood, breadwinner, benefactor, individuality. • Tính từ: unattended, indestructible. • Động từ: underestimate. • Trạng từ: systematically (đuôi -ally).
Phân biệt benefactor (nhà hảo tâm) với beneficiary (người được hưởng).""")

errors = ([
 fix("[Almost] villages in this area have their own market.", "Most|Almost all|Most of the|Nearly all|Almost all the|Almost all of the", "most + danh từ = almost all + danh từ.", "almost là trạng từ, không đứng thẳng trước danh từ.", "Hầu hết các làng ở vùng này đều có chợ riêng."),
 fix("The change was [too] small that nobody noticed it.", "so", "so + tính từ + that; too + tính từ + to V.", "that → so small.", "Sự thay đổi nhỏ đến mức không ai nhận ra."),
 fix("My grandfather, together with his two dogs, [walk] along the river every morning.", "walks", "S1 + together with + S2: động từ chia theo S1.", "My grandfather (số ít) → walks.", "Ông tôi cùng hai con chó đi dạo dọc bờ sông mỗi sáng."),
 fix("That is the woman [whom] the police think stole the necklace.", "who|that", "Đại từ quan hệ làm chủ ngữ của stole → who; the police think là phần chen giữa.", "(the police think) who stole …", "Đó là người phụ nữ mà công an cho là đã lấy cắp chiếc vòng cổ."),
 fix("Silk painting is one of the most beautiful art [form] in our country.", "forms", "one of the + so sánh nhất + danh từ số nhiều.", "→ art forms.", "Tranh lụa là một trong những loại hình nghệ thuật đẹp nhất nước ta."),
], """• most = almost all. • so … that; too … to. • together with: chia động từ theo chủ ngữ đầu. • who (they think) + V. • one of the + danh từ số nhiều.""")

preps = ([
 pp("The lifeguard warned the children ___ swimming near the rocks.", "against|about|off", "warn somebody against/about + V-ing: cảnh báo ai đừng làm gì.", "warn … against swimming.", "Nhân viên cứu hộ cảnh báo lũ trẻ không bơi gần mỏm đá."),
 pp("I can vouch ___ Mai's honesty because I have known her for ten years.", "for", "vouch for: bảo đảm cho.", "vouch đi với for.", "Tôi có thể bảo đảm cho sự trung thực của Mai vì tôi quen bạn ấy mười năm rồi."),
 pp("You must hand ___ your essays before Friday.", "in", "hand in: nộp.", "Nộp bài → hand in.", "Các em phải nộp bài luận trước thứ Sáu."),
 pp("They haven't decided what to do ___ their old car yet.", "with|about", "do something with: làm gì với.", "what to do with.", "Họ chưa quyết định sẽ làm gì với chiếc xe cũ."),
 pp("The children were tired, so we put ___ our visit to the zoo until Sunday.", "off|back", "put off: hoãn.", "until Sunday → hoãn → put off.", "Lũ trẻ mệt, nên chúng tôi hoãn chuyến đi sở thú tới Chủ nhật."),
], """• warn against; vouch for: bảo đảm cho; hand in: nộp; do with; put off: hoãn.""")

cl = ("Đọc bài về lớp học máy tính cho người già và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Mrs Lien is seventy-four, and until last spring she had never touched a computer. Now she sends her grandson in Canada a message every morning. "I was afraid that I would break {1}," she laughs.

She learned at a free class {2} by a group of grade nine students in Quang Yen. Every Saturday the students bring old laptops, {3} the school no longer needs, to the community centre. Each student sits next to one learner and never touches the mouse. "If we do it for them, they won't {4} it," explains Hai, who had the idea.

The lessons go slowly. Some learners have poor eyesight, so the letters on the screen have to be made {5}. Others forget their passwords from one week to the {6}. But nobody laughs, and there is always tea. The students say that they have learned something too: how to be patient, and how to explain a hard idea {7} simple words. {8} the class started, over sixty people have finished the course, and there is a waiting list for the summer.""",
[
 ("something|anything else|nothing|everyone", "something: thứ gì đó (câu khẳng định).", "Sợ làm hỏng thứ gì đó → something.", ("anything else thường dùng trong câu phủ định, nghi vấn; chưa nói tới thứ gì khác.", "break nothing thì không có gì phải sợ.", "everyone chỉ người.")),
 ("run|running|which run|was run", "Rút gọn mệnh đề quan hệ bị động: V3 (run – ran – run).", "a class (which is) run by → run.", ("running mang nghĩa chủ động.", "which run by thiếu động từ be.", "Câu đã có động từ chính learned.")),
 ("which|that|what|whose", "Mệnh đề quan hệ không xác định: , which.", "old laptops, which the school no longer needs.", ("that không dùng sau dấu phẩy.", "what không thay cho danh từ đứng trước.", "whose cần danh từ theo sau.")),
 ("remember|remind|forget|revise", "remember: nhớ được.", "Làm hộ thì họ không nhớ → won't remember.", ("remind: nhắc ai.", "won't forget: ngược nghĩa.", "revise: ôn tập.")),
 ("bigger|big enough to|more big|biggest", "So sánh hơn của big: bigger.", "Mắt kém nên chữ phải to hơn → made bigger.", ("Thiếu động từ sau to.", "Tính từ ngắn không dùng more.", "So sánh nhất cần the.")),
 ("next|other|last|following one", "from one week to the next: từ tuần này sang tuần sau.", "Cụm cố định → next.", ("Không nói from one week to the other theo nghĩa này.", "last: trước, cuối.", "Không dùng cụm này.")),
 ("in|by|for|at", "in simple words: bằng lời lẽ đơn giản.", "words đi với in.", ("Không nói by simple words.", "Không hợp nghĩa.", "Không nói at simple words.")),
 ("Since|When|Before|After", "since + quá khứ đơn, hiện tại hoàn thành.", "have finished → Since the class started.", ("When + quá khứ đơn không đi với hiện tại hoàn thành.", "Before: ngược nghĩa.", "After + quá khứ đơn ở đây không đi với hiện tại hoàn thành để tính đến nay.")),
],
"""• V3 rút gọn mệnh đề quan hệ bị động (a class run by …); , which; remember khác remind; from one week to the next; in simple words; since + quá khứ đơn, hiện tại hoàn thành.""",
"""Bà Liên bảy mươi tư tuổi, và cho tới mùa xuân năm ngoái bà chưa từng chạm vào máy tính. Giờ sáng nào bà cũng nhắn tin cho cháu trai ở Canada. {1}"Tôi sợ mình làm hỏng thứ gì đó," bà cười.

{2}Bà học ở một lớp miễn phí do một nhóm học sinh lớp chín ở Quảng Yên tổ chức. {3}Thứ Bảy nào các bạn cũng mang những chiếc máy tính xách tay cũ mà trường không cần nữa tới nhà văn hóa. Mỗi bạn ngồi cạnh một người học và không bao giờ chạm vào chuột. {4}"Nếu bọn em làm hộ thì các ông bà sẽ không nhớ được," Hải, người nảy ra ý tưởng, giải thích.

Các buổi học diễn ra chậm rãi. {5}Một số người học mắt kém nên chữ trên màn hình phải để to hơn. {6}Người khác thì quên mật khẩu từ tuần này sang tuần sau. Nhưng không ai cười, và lúc nào cũng có trà. {7}Các bạn học sinh nói mình cũng học được điều gì đó: cách kiên nhẫn, và cách giải thích một ý khó bằng lời lẽ đơn giản. {8}Từ khi lớp mở ra, hơn sáu mươi người đã học xong, và đã có danh sách chờ cho mùa hè.""")

reading = ("Đọc bài về một ngôi làng trên núi và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Twenty years ago the village of Orla had two thousand people, three shops and a noisy school. Today it has six hundred people, one shop and a school with eleven pupils. No disaster happened there. The young simply went away to study, found work in the city and did not come back.

This is the story of many mountain villages, but Orla has decided to fight. The mayor, Pavel Dunn, noticed that empty houses frighten people more than anything else: when three families leave one street, the fourth begins to pack. So in 2019 the village offered old houses for the price of a cup of coffee. There was one condition. The buyer had to repair the house within three years and live in it for at least five.

Hundreds of emails arrived from all over the world, and forty houses were sold. Not all the stories were happy ones. Some buyers had seen only the pretty photographs and were shocked by the snow, the bad roads and the slow internet. Nine gave up. But thirty-one families stayed, among them a carpenter, two nurses and a man who makes guitars.

"People ask me whether Orla will ever be a town of two thousand again," says Dunn. "I doubt it. But last September our teacher had to order more chairs. It was the first time in fifteen years. For me, that small order was bigger news than any number.\"""",
[
 ask("Why did the population of Orla fall?", "Young people left to study and work.|A disaster destroyed the village.|The school was closed.|The houses became too expensive.", "Tìm ý: The young simply went away ….", "Người trẻ đi học, tìm việc ở thành phố rồi không về.", ("“No disaster happened there.”", "Trường vẫn còn, với mười một học sinh.", "Nhà bỏ trống, được bán với giá một cốc cà phê."), "Vì sao dân số Orla giảm? – Người trẻ rời làng để học tập và làm việc."),
 ask("What did the mayor understand about empty houses?", "They make other families want to leave.|They are too old to be repaired.|They are dangerous for children.|They cost the village a lot of money.", "Tìm ý: when three families leave one street, the fourth begins to pack.", "Nhà trống khiến người khác cũng muốn đi.", ("Người mua phải sửa nhà, tức là sửa được.", "Bài không nói tới nguy hiểm cho trẻ em.", "Bài không nói tới chi phí của làng."), "Ông trưởng làng nhận ra điều gì về những ngôi nhà trống? – Chúng khiến các gia đình khác cũng muốn rời đi."),
 ask("What did a buyer have to do?", "Mend the house and live there for some years|Pay for the repairs before buying|Bring a family with children|Find a job in the village first", "Tìm ý: There was one condition.", "“repair the house within three years and live in it for at least five.”", ("Việc sửa nhà diễn ra sau khi mua, trong ba năm.", "Bài không yêu cầu phải có con.", "Bài không yêu cầu có việc làm."), "Người mua phải làm gì? – Sửa nhà và sống ở đó vài năm."),
 ask("Why did nine buyers give up?", "Life there was harder than they had imagined.|The houses had already been sold.|They could not find Orla on the map.|The village asked them for more money.", "Tìm ý: had seen only the pretty photographs and were shocked by ….", "Sốc vì tuyết, đường xấu, mạng chậm → cuộc sống khó khăn hơn tưởng tượng.", ("Họ đã mua được nhà rồi.", "Bài không nói họ không tìm được làng.", "Bài không nói làng đòi thêm tiền."), "Vì sao chín người mua bỏ cuộc? – Cuộc sống ở đó khó khăn hơn họ tưởng."),
 ask("Why were the new chairs important to the mayor?", "They meant that there were more children.|They were made by the new carpenter.|They were very cheap.|They made the school more modern.", "Suy luận: our teacher had to order more chairs.", "Cần thêm ghế vì có thêm học sinh → làng đang có thêm trẻ em.", ("Bài không nói thợ mộc đóng ghế.", "Bài không nói tới giá ghế.", "Ghế được đặt vì thiếu chỗ, không phải để hiện đại hóa."), "Vì sao những chiếc ghế mới lại quan trọng với ông trưởng làng? – Chúng cho thấy có thêm trẻ em."),
], """• pack: thu dọn hành lí. • condition: điều kiện. • within three years: trong vòng ba năm. • I doubt it: tôi không tin là vậy.
Mẹo làm bài: chi tiết nhỏ ở cuối bài (vài cái ghế) thường nói lên ý lớn; hãy tự hỏi vì sao người viết nhắc đến nó.""",
"""Hai mươi năm trước, làng Orla có hai nghìn dân, ba cửa hàng và một ngôi trường ồn ào. Ngày nay làng còn sáu trăm người, một cửa hàng và một ngôi trường với mười một học sinh. Không có thảm họa nào xảy ra. Đơn giản là người trẻ đi học xa, tìm được việc ở thành phố rồi không trở về.

Đây là câu chuyện của nhiều ngôi làng miền núi, nhưng Orla quyết định không chịu thua. Ông trưởng làng Pavel Dunn nhận thấy nhà bỏ trống khiến người ta sợ hơn bất cứ thứ gì: khi ba gia đình rời khỏi một con phố, gia đình thứ tư bắt đầu thu dọn hành lí. Vì vậy năm 2019, làng rao bán những ngôi nhà cũ với giá một cốc cà phê. Có một điều kiện. Người mua phải sửa nhà trong vòng ba năm và sống ở đó ít nhất năm năm.

Hàng trăm email gửi đến từ khắp thế giới, và bốn mươi ngôi nhà được bán. Không phải câu chuyện nào cũng vui. Một số người mua chỉ xem những bức ảnh đẹp và bị sốc vì tuyết, đường xấu và mạng chậm. Chín người bỏ cuộc. Nhưng ba mươi mốt gia đình ở lại, trong đó có một thợ mộc, hai y tá và một người làm đàn ghi-ta.

"Người ta hỏi tôi liệu Orla có bao giờ trở lại là một thị trấn hai nghìn dân không," ông Dunn nói. "Tôi không tin là vậy. Nhưng tháng Chín vừa rồi, giáo viên của chúng tôi phải đặt mua thêm ghế. Đó là lần đầu tiên trong mười lăm năm. Với tôi, đơn hàng nhỏ ấy là tin lớn hơn mọi con số.\"""")

op = ("Đọc bài về thời tiết Đà Lạt và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Da Lat is only about three hundred kilometres {1} Ho Chi Minh City, but when you get off the bus, you may think that you are in another country. The reason {2} its height. The city lies about 1,500 metres above the sea, and the higher you go, {3} cooler the air becomes.

There are two main seasons. The rainy season lasts from about May {4} October. On most days the mornings are bright, and the rain comes in the afternoon, so take an umbrella with you if you go {5} for a walk after lunch. The dry season is popular {6} visitors, because the sky is blue and the hills are full of flowers.

It never snows in Da Lat, but the nights can be cold {7} for a thick coat. Many people from hot places pack only summer clothes and have to buy a jumper at the night market as {8} as they arrive. The sellers there are always happy to see them!""",
[
 ("from", "distance from: cách.", "three hundred kilometres from Ho Chi Minh City."),
 ("is", "Động từ chính của câu, chủ ngữ số ít The reason.", "The reason is its height."),
 ("the", "The + so sánh hơn …, the + so sánh hơn ….", "the higher …, the cooler …."),
 ("to|until|till|through", "from … to/until: từ … đến.", "from about May to October."),
 ("out|outside", "go out for a walk: ra ngoài đi dạo.", "go out for a walk."),
 ("with|among|amongst", "popular with: được ưa thích bởi.", "popular with visitors."),
 ("enough", "tính từ + enough + for: đủ … để cần.", "cold enough for a thick coat."),
 ("soon", "as soon as: ngay khi.", "as soon as they arrive.")],
"""• kilometres from; The reason is …; the higher …, the cooler …; from … to …; go out for a walk; popular with; cold enough; as soon as.""",
"""{1}Đà Lạt chỉ cách Thành phố Hồ Chí Minh khoảng ba trăm ki-lô-mét, nhưng khi bước xuống xe, bạn có thể tưởng mình đang ở một đất nước khác. {2}Lí do là độ cao của nơi này. {3}Thành phố nằm cao khoảng 1.500 mét so với mực nước biển, và càng lên cao, không khí càng mát.

Có hai mùa chính. {4}Mùa mưa kéo dài từ khoảng tháng Năm đến tháng Mười. {5}Hầu hết các ngày, buổi sáng trời nắng đẹp, còn mưa đến vào buổi chiều, nên hãy mang ô nếu bạn ra ngoài đi dạo sau bữa trưa. {6}Mùa khô được du khách ưa thích, vì trời xanh và những ngọn đồi đầy hoa.

{7}Đà Lạt không bao giờ có tuyết, nhưng ban đêm có thể lạnh đến mức phải mặc áo khoác dày. {8}Nhiều người từ xứ nóng chỉ mang quần áo mùa hè và phải mua áo len ở chợ đêm ngay khi vừa đến nơi. Những người bán hàng ở đó lúc nào cũng vui khi thấy họ!""")

rws = ([
 re_("If we leave soon, we will arrive early. → The sooner ___.", ["we leave, the earlier we will arrive", "we leave, the earlier we'll arrive", "we leave, the earlier we arrive", "we leave, the sooner we will arrive", "we leave, the sooner we'll arrive", "we leave, the sooner we arrive"], "The + so sánh hơn + S + V, the + so sánh hơn + S + V.", "soon → The sooner; early → the earlier.", "Chúng ta đi càng sớm thì đến càng sớm."),
 re_("The number of visitors has fallen sharply this year. → There has been a ___ the number of visitors this year.", ["sharp fall in", "sharp decrease in", "sharp drop in", "sharp decline in", "sharp reduction in"], "There has been a + adj + fall/decrease in: đã có sự giảm.", "has fallen sharply → a sharp fall in.", "Năm nay lượng khách tham quan giảm mạnh."),
 re_("“Why don't we make our own kites?” said Long. → Long suggested ___ own kites.", ["making our", "making their", "that we make our", "that they make their", "that we should make our", "that they should make their", "we make our", "they make their", "we should make our", "they should make their", "that we made our", "we made our", "that they made their", "they made their"], "suggest + V-ing hoặc suggest (that) + S + (should) V.", "→ making our/their.", "Long gợi ý tự làm diều."),
 re_("You may borrow my camera if you promise to be careful. → Provided ___ to be careful, you may borrow my camera.", ["you promise", "that you promise"], "Provided (that) = if: miễn là.", "→ Provided (that) you promise.", "Miễn là bạn hứa cẩn thận, bạn có thể mượn máy ảnh của tôi."),
 re_("Although he strongly dislikes flying, my boss travels a lot. → Despite ___ flying, my boss travels a lot.", ["his strong dislike of", "strongly disliking", "having a strong dislike of", "his strong dislike for", "his strongly disliking", "the fact that he strongly dislikes", "a strong dislike of", "a strong dislike for"], "Despite + danh từ/V-ing.", "strongly dislikes → his strong dislike of.", "Dù rất ghét đi máy bay, sếp tôi vẫn đi công tác nhiều."),
 re_("They think that the fire was caused by a cigarette. → The fire is thought ___ by a cigarette.", ["to have been caused"], "be thought + to have been + V3 (việc xảy ra trước).", "was caused → to have been caused.", "Người ta cho rằng vụ cháy là do một điếu thuốc lá."),
], """• The sooner …, the earlier …. • a sharp fall in. • suggest V-ing. • Provided (that): miễn là. • Despite + N/V-ing. • be thought to have been V3.""")

kws = ([
 key("I invited Ha to the picnic, but she said no. (TURNED) → Ha ___ to the picnic.", ["turned down my invitation", "turned my invitation down"], "turn down: từ chối.", "said no → turned down my invitation.", "Hà từ chối lời mời đi dã ngoại của tôi."),
 key("Please don't smoke in my car. (RATHER) → I ___ in my car.", ["would rather you didn't smoke", "would rather you did not smoke", "'d rather you didn't smoke", "'d rather you did not smoke", "would rather you not smoke"], "would rather + S + quá khứ đơn: muốn ai đừng làm gì.", "→ would rather you didn't smoke.", "Tôi muốn anh đừng hút thuốc trong xe tôi."),
 key("My friends persuaded me not to sell my guitar. (OUT) → My friends talked ___ my guitar.", ["me out of selling"], "talk somebody out of + V-ing: thuyết phục ai đừng làm gì.", "persuaded me not to sell → talked me out of selling.", "Bạn bè thuyết phục tôi đừng bán cây đàn ghi-ta."),
 key("However carefully I explained the rule, he couldn't understand it. (MATTER) → ___ I explained the rule, he couldn't understand it.", ["No matter how carefully"], "No matter how + adj/adv = However.", "→ No matter how carefully.", "Dù tôi giải thích quy tắc cẩn thận đến đâu, cậu ấy cũng không hiểu."),
 key("In dry months we should use water sparingly. (ECONOMISE) → In dry months we ___ water.", ["should economise on"], "economise on: tiết kiệm.", "use sparingly → economise on.", "Vào những tháng khô hạn, chúng ta nên tiết kiệm nước."),
], """• turn down: từ chối. • would rather + S + quá khứ đơn. • talk somebody out of V-ing. • No matter how. • economise on: tiết kiệm.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe thầy Grant dặn học sinh trước kì thi. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Mr Grant: Good morning, class. The exams begin in two weeks, and some of you look rather pale. So here is my advice.
Mr Grant: First, make a plan, but make a small one. Last year a student showed me a plan of fourteen hours a day. He gave up on the second day.
Mr Grant: Two good hours are better than six tired ones.
Mr Grant: Second, don't just read your notes again and again. It feels like work, but you forget most of it.
Mr Grant: Close the book and try to explain the lesson to somebody. Your grandmother will do very well. If she understands you, you know it.
Mr Grant: Third, put your phone in another room. Not under the book, not in your pocket. In another room.
Mr Grant: Now, the night before the exam. Many of you will want to study until two in the morning. Please don't. Sleep helps you to remember.
Mr Grant: In the exam room, read all the questions first, and start with one that you like, even if it is the last one on the page.
Mr Grant: And if you don't know an answer, leave a space and come back to it later.
Mr Grant: One more thing. The exam is not in the main hall this year. The hall is being painted, so we are using the gym. Good luck!""",
[
 lq("Why does Mr Grant talk about last year's student?", "To show that a big plan does not work|To show that hard work brings success|To praise a very good student|To explain when the exams start", "Kế hoạch mười bốn tiếng một ngày, bỏ cuộc ngay ngày thứ hai → kế hoạch quá lớn không hiệu quả.", ("Bạn học sinh đó đã bỏ cuộc.", "Thầy không khen bạn đó.", "Ngày thi được nói ở câu đầu, không liên quan."), "Vì sao thầy Grant kể về học sinh năm ngoái? – Để cho thấy kế hoạch quá lớn không hiệu quả."),
 lq("What is the best way to learn a lesson, according to Mr Grant?", "Explaining it to another person|Reading the notes many times|Studying for six hours|Copying it into a new book", "“Close the book and try to explain the lesson to somebody.”", ("Thầy nói đọc đi đọc lại thì quên gần hết.", "Thầy nói hai tiếng tập trung tốt hơn sáu tiếng mệt mỏi.", "Bài không nhắc tới việc chép lại."), "Theo thầy Grant, cách học bài tốt nhất là gì? – Giảng lại cho người khác."),
 lq("Where should students keep their phones while they study?", "In a different room|In their pocket|Under a book|In the kitchen drawer", "“put your phone in another room.”", ("“not in your pocket.”", "“Not under the book.”", "Bài không nhắc tới ngăn kéo bếp."), "Khi học, học sinh nên để điện thoại ở đâu? – Ở một phòng khác."),
 lq("What should students do first in the exam room?", "Read every question|Answer the last question|Leave a space for each answer|Write down everything they remember", "“read all the questions first.”", ("Chỉ bắt đầu bằng câu cuối nếu thích câu đó.", "Chỉ để trống câu chưa biết.", "Bài không nhắc tới điều này."), "Vào phòng thi, việc đầu tiên nên làm là gì? – Đọc hết các câu hỏi."),
 lq("Where will the exam take place?", "In the gym|In the main hall|In the classroom|In the library", "“The hall is being painted, so we are using the gym.”", ("Hội trường đang được sơn.", "Bài không nhắc tới lớp học.", "Bài không nhắc tới thư viện."), "Kì thi diễn ra ở đâu? – Trong nhà thể chất."),
], """• pale: xanh xao. • give up: bỏ cuộc. • gym: nhà thể chất.
Mẹo làm bài: với First, Second, Third, hãy ghi nhanh một từ khóa cho mỗi lời khuyên.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một cuộc phỏng vấn xin việc qua điện thoại. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Manager: Hello, is that Susan? This is Mr Reed from the Riverside Hotel.
Susan: Oh, good morning, Mr Reed. Thank you for calling.
Manager: You wrote to us about a summer job. Have you ever worked in a hotel before?
Susan: Not in a hotel, but I worked in a bookshop last summer, so I'm used to talking to customers.
Manager: Good. Do you speak any foreign languages?
Susan: I'm learning Spanish, but it isn't very good yet. My French is excellent. My grandmother is from Paris.
Manager: That's very useful. Many of our guests come from there. When could you start?
Susan: School finishes on the tenth of June, so I could start on the fifteenth.
Manager: Perfect. We need someone to welcome guests at the front desk. The hours are from seven in the morning until two.
Susan: That's fine. I like getting up early.
Manager: We give you a uniform, but you'll need black shoes. And lunch is free.
Susan: Great. Do you need anything else from me?
Manager: Yes. Please send me a letter from one of your teachers.
Susan: I'll ask my history teacher today.""",
[
 ln("Last summer she worked in a ___.", "bookshop|bookstore", "“I worked in a bookshop last summer.”", "Hè năm ngoái cô ấy làm ở hiệu sách."),
 ln("Language she speaks very well: ___", "French", "“My French is excellent.” Tiếng Tây Ban Nha thì chưa giỏi.", "Ngôn ngữ nói rất tốt: tiếng Pháp."),
 ln("She can start on the ___ of June.", "15th|fifteenth|15", "“School finishes on the tenth of June, so I could start on the fifteenth.”", "Cô ấy có thể bắt đầu vào ngày 15 tháng Sáu."),
 ln("Working hours: from seven in the morning until ___", "2|two|2 o'clock|two o'clock|2 p.m.|2 pm|2pm|two p.m.|two pm|2:00|2.00|14:00", "“The hours are from seven in the morning until two.”", "Giờ làm: từ bảy giờ sáng tới 2 giờ chiều."),
 ln("She needs to have black ___.", "shoes", "“We give you a uniform, but you'll need black shoes.”", "Cô ấy cần có giày đen."),
 ln("She must send a letter from a ___.", "teacher", "“Please send me a letter from one of your teachers.”", "Cô ấy phải gửi thư giới thiệu của một giáo viên."),
], """• be used to V-ing: quen với. • front desk: quầy lễ tân. • uniform: đồng phục.
Mẹo làm bài: hai ngày tháng cùng xuất hiện (the tenth, the fifteenth) – xem kĩ câu hỏi hỏi ngày nào.""")

build(23, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
