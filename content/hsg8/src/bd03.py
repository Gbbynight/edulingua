from kit8 import *

mcq = (
 mc(G, "Would you mind my ___ the window? It's very hot in here.", "opening|open|opened|to open", "Would you mind + tính từ sở hữu + V-ing?", "mind my opening.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Mình mở cửa sổ có phiền bạn không? Trong này nóng quá."),
 mc(V, "We ___ you to be at the airport with us. Where were you?", "expected|hoped|waited|looked", "expect sb to V: mong ai làm gì.", "expected you to be.", ("hope không đi với tân ngữ + to V.", "wait for sb to V.", "look forward to V-ing."), "Chúng tôi cứ tưởng bạn sẽ ra sân bay cùng. Bạn đã ở đâu thế?"),
 mc(G, "Hang said that she ___ back before dinner.", "would be|will be|is|has been", "Câu gián tiếp lùi thì: will → would.", "said → would be.", ("Chưa lùi thì.", "Chưa lùi thì.", "Sai thì."), "Hằng nói bạn ấy sẽ về trước bữa tối."),
 mc(G, "Three boys fell off the wall, but only one ___ to hospital.", "was taken|took|has taken|was taking", "Bị động quá khứ đơn.", "Cậu bé được đưa đi → was taken.", ("Chủ động sai nghĩa.", "Chủ động sai nghĩa.", "Chủ động sai nghĩa."), "Ba cậu bé ngã từ tường xuống nhưng chỉ một cậu phải vào viện."),
 mc(G, "A kind woman explained to us ___ to get to the old market.", "how|how can|what|how we", "how + to V.", "how to get.", ("Thừa can.", "what to get sai nghĩa.", "how we + động từ, không có to."), "Một cô tốt bụng chỉ cho chúng tôi cách đi tới chợ cổ."),
 mc(V, "I checked the timetable again to make ___ of the time of the bus.", "sure|true|right|real", "make sure of: chắc chắn về.", "Cụm make sure of.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Tôi xem lại lịch để chắc chắn giờ xe chạy."),
 mc(V, "The museum was robbed last night, and three ___ paintings are missing.", "valuable|helpful|careful|worthless", "valuable: có giá trị.", "Tranh bị trộm → có giá trị.", ("helpful: hữu ích.", "careful: cẩn thận.", "worthless: vô giá trị."), "Đêm qua bảo tàng bị trộm, mất ba bức tranh quý."),
 mc(G, "The road was full of water, ___ the school bus came an hour late.", "so|although|because|but", "so: vì vậy.", "Kết quả → so.", ("Chỉ nhượng bộ.", "Chỉ lí do.", "Chỉ đối lập."), "Đường ngập nước nên xe trường đến muộn một tiếng."),
 mc(G, "Surely your little brother isn't going to swim here, ___ he?", "is|isn't|does|will", "Câu hỏi đuôi: isn't → is.", "isn't going → is he?", ("Vế trước đã phủ định.", "Phải dùng be.", "Phải dùng be."), "Chắc em trai bạn không định bơi ở đây chứ?"),
 mc(C, "“Could you pass me the ruler, please?” – “___”", "Here you are.|It doesn't matter.|Yes, please.|The same to you.", "Đưa đồ cho ai: Here you are.", "Đưa thước → Here you are.", ("Đáp lời xin lỗi.", "Đáp lời mời.", "Đáp lời chúc."), "“Cho mình cái thước nhé?” – “Đây này.”"),
 """• mind my V-ing. • expect sb to V. • said … would. • was taken. • how to V. • make sure of. • Câu hỏi đuôi trái với vế trước.""")

verbs = (
 vb("We try to avoid ___ (travel) at rush hour.", "travelling || traveling", "avoid + V-ing.", "avoid → travelling.", "Chúng tôi cố tránh đi lại vào giờ cao điểm."),
 vb("My mother had her hair ___ (cut) at the new salon yesterday.", "cut", "have sth + V3: nhờ làm gì.", "cut – cut – cut.", "Hôm qua mẹ tôi cắt tóc ở tiệm mới."),
 vb("He spends most of his pocket money ___ (buy) comic books.", "buying", "spend + tiền + V-ing.", "spends … buying.", "Cậu ấy dành phần lớn tiền tiêu vặt mua truyện tranh."),
 vb("Not until the rain stopped ___ (do) we go out.", "did", "Not until … + trợ động từ + S + V.", "stopped → did we go.", "Mãi đến khi tạnh mưa chúng tôi mới ra ngoài."),
 vb("The witch made the children ___ (work) in her kitchen.", "work", "make sb + V nguyên mẫu.", "made … work.", "Mụ phù thủy bắt lũ trẻ làm việc trong bếp."),
 """• avoid V-ing. • have sth V3. • spend … V-ing. • Not until + đảo ngữ. • make sb V.""")

wfs = (
 fw("Most of the ___ have lived here since they were born. (VILLAGE)", "villagers", "village → villager: dân làng.", "Most of the + danh từ số nhiều.", "Phần lớn dân làng sống ở đây từ khi sinh ra.", ["villager|ˈvɪlɪdʒə(r)|dân làng"]),
 fw("The house still has its ___ wooden doors. (ORIGIN)", "original", "origin → original: ban đầu, gốc.", "its + tính từ.", "Ngôi nhà vẫn còn những cánh cửa gỗ ban đầu.", ["original|əˈrɪdʒənl|nguyên bản"]),
 fw("Our shop sells cheaper bread than our ___ do. (COMPETE)", "competitors", "compete → competitor: đối thủ.", "our + danh từ số nhiều (do).", "Tiệm chúng tôi bán bánh rẻ hơn các đối thủ.", ["competitor|kəmˈpetɪtə(r)|đối thủ"]),
 fw("Dr. Lien is a ___ in children's diseases. (SPECIAL)", "specialist", "special → specialist: chuyên gia.", "a + danh từ chỉ người.", "Bác sĩ Liên là chuyên gia về bệnh trẻ em.", ["specialist|ˈspeʃəlɪst|chuyên gia"]),
 fw("The two villages are ___ by a wide river. (SEPARATION)", "separated", "separation → separated: bị ngăn cách.", "are + V3.", "Hai ngôi làng bị một con sông rộng ngăn cách.", ["separate|ˈsepəreɪt|ngăn cách"]),
 """• villager. • original. • competitor. • specialist. • separated.""")

errors = (
 fix("If I [am] you, I would join the English club.", "were|was", "Điều kiện loại 2: If I were you.", "am → were.", "Nếu là bạn, mình sẽ tham gia câu lạc bộ tiếng Anh."),
 fix("It's time we [go] home. It's nearly midnight.", "went", "It's time + S + quá khứ đơn.", "go → went.", "Đến lúc về nhà rồi. Gần nửa đêm rồi."),
 fix("She told me [don't] forget my umbrella.", "not to", "tell sb not to V.", "don't forget → not to forget.", "Cô ấy dặn tôi đừng quên ô."),
 fix("Despite [he is old], Mr. Loc swims every morning.", "his age|being old|his old age|the fact that he is old|his being old", "despite + danh từ/V-ing.", "he is old → his age.", "Dù tuổi cao, ông Lộc vẫn bơi mỗi sáng."),
 fix("The last time I [have seen] him was at Tet.", "saw", "The last time + quá khứ đơn.", "have seen → saw.", "Lần cuối tôi gặp anh ấy là dịp Tết."),
 """• If I were you. • It's time we went. • told me not to. • despite + danh từ. • The last time + quá khứ đơn.""")

preps = (
 pp("Many young people leave the village to look ___ jobs in the city.", "for", "look for: tìm.", "look for jobs.", "Nhiều người trẻ rời làng tìm việc ở thành phố."),
 pp("My family lives ___ the third floor of that building.", "on", "on the + số thứ tự + floor.", "on the third floor.", "Nhà tôi ở tầng ba tòa nhà đó."),
 pp("The plane left Hanoi on time but arrived ___ Da Nang two hours late.", "in|at", "arrive in + thành phố.", "arrived in Da Nang.", "Máy bay rời Hà Nội đúng giờ nhưng đến Đà Nẵng muộn hai tiếng."),
 pp("He was sent home because he was suffering ___ a bad headache.", "from|with", "suffer from: bị (bệnh).", "suffering from.", "Cậu ấy được cho về vì đau đầu nặng."),
 pp("Please don't forget to hand ___ your homework before Friday.", "in", "hand in: nộp.", "hand in homework.", "Đừng quên nộp bài tập trước thứ Sáu."),
 """• look for. • on the third floor. • arrive in. • suffer from. • hand in.""")

cl = ("""The first Christmas tree with electric lights stood in the house of an American businessman in 1882. Before that, families had {1} small candles on the branches, which was beautiful but very dangerous. Many people kept a bucket of water {2} to the tree in case it caught fire.

The new lights were a great success, but they were far {3} expensive for most families. A set of sixteen bulbs cost as much as a worker earned in a week, {4} some shops began to rent them out for a few days.

Prices fell little by little, and today even the poorest streets shine in December. In some towns neighbours hold a competition to see {5} house has the most lights. The electricity bill arrives in January, of course!""", [
 ("put|placed|fixed|lit|fastened|hung|used|attached|stuck|set", "Quá khứ hoàn thành: had + V3.", "had put candles."),
 ("next|close", "next to: bên cạnh.", "next to the tree."),
 ("too", "far too + adj: quá.", "far too expensive for."),
 ("so|and", "so: vì vậy.", "Quá đắt → cửa hàng cho thuê."),
 ("whose|which", "whose house: nhà của ai.", "see whose house has."),
], """• had put. • next to. • far too. • so. • whose house.""",
"""Những cây thông Noel đầu tiên có đèn điện đứng trong nhà một thương gia Mỹ năm 1882. Trước đó, các gia đình đã {1} đặt nến nhỏ lên cành, trông đẹp nhưng rất nguy hiểm. Nhiều người để một xô nước {2} cạnh cây phòng khi cháy.

Đèn mới rất thành công, nhưng {3} quá đắt đối với phần lớn gia đình. Một bộ mười sáu bóng giá bằng cả tuần lương công nhân, {4} vì vậy vài cửa hàng bắt đầu cho thuê trong mấy ngày.

Giá giảm dần, và ngày nay cả những con phố nghèo nhất cũng rực sáng vào tháng Mười hai. Ở một số thị trấn, hàng xóm thi xem nhà {5} của ai nhiều đèn nhất. Dĩ nhiên hóa đơn tiền điện sẽ tới vào tháng Giêng!""")

reading = ("""Pollution is not only something that we can see or smell. In many cities one of the most common kinds of pollution today is noise. Traffic, loudspeakers and building work go on from early morning until late at night, and doctors say that the result is more than a headache.

Scientists in Germany studied people who lived near a busy airport. Children there had more trouble with reading than children in quiet areas, and their parents slept badly even when they thought that they had got used to the planes. When the airport was moved to another place, the children's reading improved within two years.

Animals suffer as well. In some parks birds have started to sing at night because it is the only time when they can hear one another. Whales, which “talk” over hundreds of kilometres, cannot find their families when the sea is full of ships.

The good news is that noise, unlike plastic or oil, disappears the moment we stop making it. Cities can plant rows of trees along main roads, close some streets to cars on Sundays and use electric buses. And each of us can do something even simpler: turn the volume down.""", [
 ask("According to doctors, noise can ___.", "harm people's health|help people wake up early|make people deaf at once|only cause headaches", "Đọc đoạn 1.", "the result is more than a headache.", ("Bài không nói vậy.", "Bài không nói vậy.", "more than a headache: không chỉ đau đầu."), "Theo bác sĩ, tiếng ồn có thể gây hại sức khỏe."),
 ask("What happened after the airport was moved?", "Children read better.|Parents became noisier.|More planes came.|The school was closed.", "Đọc cuối đoạn 2.", "the children's reading improved within two years.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Sau khi dời sân bay thì sao? – Trẻ đọc tốt hơn."),
 ask("Why do some birds sing at night?", "It is quieter then.|They are afraid of people.|They sleep in the daytime.|There is more food.", "Đọc đoạn 3.", "it is the only time when they can hear one another.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao có loài chim hót ban đêm? – Lúc đó yên tĩnh hơn."),
 ask("How is noise different from plastic?", "It goes away when we stop making it.|It is more expensive.|It is found only in cities.|It cannot hurt animals.", "Đọc đoạn cuối.", "noise … disappears the moment we stop making it.", ("Bài không nói vậy.", "Biển cũng có tiếng ồn.", "Đoạn 3 nói ngược lại."), "Tiếng ồn khác nhựa ở điểm nào? – Mất ngay khi ta ngừng gây ra."),
 ask("What does the writer ask readers to do?", "Make less noise themselves|Move to the countryside|Stop using buses|Buy a car", "Đọc câu cuối.", "turn the volume down.", ("Bài không nói vậy.", "Bài khuyên dùng xe buýt điện.", "Trái với ý bài."), "Tác giả kêu gọi người đọc làm gì? – Tự bớt gây ồn."),
], """Ô nhiễm tiếng ồn: tác hại với người, với động vật, và cách giảm.""",
"""Ô nhiễm không chỉ là thứ ta nhìn thấy hay ngửi thấy. Ở nhiều thành phố, một trong những loại ô nhiễm phổ biến nhất hiện nay là tiếng ồn. Xe cộ, loa và công trình xây dựng ồn từ sáng sớm đến khuya, và bác sĩ nói hậu quả không chỉ là đau đầu.

Các nhà khoa học Đức nghiên cứu những người sống gần một sân bay đông đúc. Trẻ em ở đó đọc kém hơn trẻ ở nơi yên tĩnh, còn bố mẹ các em ngủ không ngon ngay cả khi họ nghĩ mình đã quen với máy bay. Khi sân bay dời đi nơi khác, việc đọc của các em tốt lên trong vòng hai năm.

Động vật cũng khổ sở. Ở vài công viên, chim bắt đầu hót ban đêm vì đó là lúc duy nhất chúng nghe được nhau. Cá voi, loài “nói chuyện” qua hàng trăm cây số, không tìm được gia đình khi biển đầy tàu.

Tin tốt là tiếng ồn, khác với nhựa hay dầu, biến mất ngay khi ta ngừng gây ra nó. Các thành phố có thể trồng những hàng cây dọc đường lớn, cấm ô tô ở một số phố vào Chủ nhật và dùng xe buýt điện. Và mỗi chúng ta có thể làm một việc còn đơn giản hơn: vặn nhỏ âm lượng.""")

rws = (
 rw("He didn't start cooking until his guests arrived.", "Not until his guests", "arrived did he start cooking", "Not until + mệnh đề + đảo ngữ.", "Not until … did he start.", "Mãi khi khách đến anh ấy mới bắt đầu nấu."),
 rw("When people laugh at him, he hates it.", "He hates", "being laughed at || it when people laugh at him || people laughing at him", "hate being + V3 (bị động).", "people laugh at him → being laughed at.", "Cậu ấy ghét bị cười nhạo."),
 rw("The guards made the visitors leave their bags outside.", "The visitors", "were made to leave their bags outside || were made to leave their bags outside by the guards || were made by the guards to leave their bags outside", "be made to V.", "made sb leave → were made to leave.", "Khách tham quan bị yêu cầu để túi bên ngoài."),
 rw("I haven't been to the zoo for three years.", "The last time", "I {went to|was at|visited} the zoo was three years ago", "The last time + S + quá khứ đơn + was … ago.", "haven't been for → The last time I went … was.", "Lần cuối tôi đi sở thú là ba năm trước."),
 rw("Although he is rich, he never wastes money.", "In spite of", "being rich, he never wastes money || his {riches|wealth}, he never wastes money || the fact that {he is|he's} rich, he never wastes money", "in spite of + V-ing/danh từ.", "Although he is → In spite of being.", "Dù giàu, ông ấy không bao giờ phung phí."),
 """• Not until + đảo ngữ. • hate being V3. • be made to V. • The last time … was. • in spite of V-ing.""")

cues = (
 cu("Thank you / much / the alarm clock / you / send / me / my birthday.", "Thank you very much for the alarm clock {you sent|that you sent|which you sent} me {on|for} my birthday || Thank you so much for the alarm clock {you sent|that you sent|which you sent} me {on|for} my birthday", "Thank you for + N; on my birthday.", "for the clock you sent me.", "Cảm ơn bạn nhiều vì chiếc đồng hồ báo thức bạn gửi tặng sinh nhật mình."),
 cu("I / look / forward / see / you / Christmas.", "I am looking forward to seeing you at Christmas || I look forward to seeing you at Christmas", "look forward to V-ing.", "looking forward to seeing.", "Tôi mong gặp bạn vào dịp Giáng sinh."),
 cu("Factories / should / not / allow / put / waste / rivers.", "Factories {should not|shouldn't} be allowed to put waste {into|in} rivers", "should be + V3; allow to V.", "shouldn't be allowed to.", "Không nên cho phép các nhà máy xả rác thải xuống sông."),
 cu("My grandmother / prefer / live / the countryside / live / the city.", "My grandmother prefers living in the countryside to living in the city || My grandmother prefers to live in the countryside rather than live in the city || My grandmother prefers to live in the countryside rather than in the city", "prefer V-ing to V-ing.", "prefers living … to living.", "Bà tôi thích sống ở quê hơn ở thành phố."),
 cu("It / be / kind / you / help / me / my project.", "It {is|was} kind of you to help me with my project", "It is kind of sb to V.", "kind of you to help me with.", "Bạn thật tốt khi giúp mình làm dự án."),
 """• Thank you for. • look forward to V-ing. • should be allowed to. • prefer V-ing to V-ing. • kind of you to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
