from kit7 import *

mcq = (
 mc(G, "Trung was sad ___ an invitation to the party.", "not to get|not get|don't get|didn't get", "adj + (not) to V.", "sad not to get.", ("Cần to V sau tính từ.", "Cần to V sau tính từ.", "Cần to V sau tính từ."), "Trung buồn vì không nhận được lời mời dự tiệc."),
 mc(G, "Horses live ___ grass and hay.", "on|with|by|in", "live on: sống bằng (thức ăn).", "live on grass.", ("live with: sống cùng.", "live by: sống bằng nghề, theo nguyên tắc.", "live in: sống ở."), "Ngựa sống bằng cỏ tươi và cỏ khô."),
 mc(G, "___ turning the music down a little? I'm on the phone.", "Would you mind|Could you|Would you please|Can you", "Would you mind + V-ing?", "turning → Would you mind.", ("Could you + V.", "Would you please + V.", "Can you + V."), "Bạn vặn nhỏ nhạc một chút được không? Mình đang nghe điện thoại."),
 mc(G, "Millions of flowers ___ to other countries from Da Lat every year.", "are sent|send|are sending|was sent", "Bị động hiện tại đơn: are + V3.", "every year; flowers số nhiều.", ("Hoa không tự gửi.", "Chủ động, sai nghĩa.", "Sai thì và số."), "Mỗi năm hàng triệu bông hoa từ Đà Lạt được gửi sang nước khác."),
 mc(G, "What can we do to prevent children ___ playing in the road?", "from|of|to|against", "prevent sb from V-ing.", "prevent … from playing.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Ta có thể làm gì để ngăn trẻ em chơi dưới lòng đường?"),
 mc(G, "She found a wallet while she ___ her dog in the park.", "was walking|walked|walks|has walked", "while + quá khứ tiếp diễn.", "found xen vào → was walking.", ("Việc đang diễn ra nên dùng tiếp diễn.", "Câu ở quá khứ.", "Không dùng hoàn thành."), "Cô ấy nhặt được ví khi đang dắt chó đi dạo trong công viên."),
 mc(V, "When I ___ school, I am going to train as a nurse.", "leave|begin|miss|enter", "leave school: học xong, rời trường.", "Học xong mới đi học nghề.", ("begin: bắt đầu, không hợp nghĩa.", "miss school: nghỉ học.", "enter: vào trường."), "Học xong phổ thông, tôi sẽ học làm y tá."),
 mc(V, "This path is very ___. Only one person can walk on it at a time.", "narrow|wide|deep|broad", "narrow: hẹp.", "Chỉ một người đi được → hẹp.", ("wide: rộng.", "deep: sâu.", "broad: rộng."), "Lối này rất hẹp. Mỗi lần chỉ một người đi được."),
 mc(G, "The harder it rained, ___ we ran.", "the faster|faster|the fastest|the fast", "The + so sánh hơn, the + so sánh hơn.", "fast → the faster.", ("Thiếu the.", "Không dùng so sánh nhất.", "Cần so sánh hơn."), "Mưa càng to, chúng tôi chạy càng nhanh."),
 mc(C, "“I passed my driving test yesterday!” – “___”", "Congratulations!|Good luck!|Bad luck!|Never mind.", "Congratulations!: chúc mừng.", "Chúc mừng người vừa thi đỗ.", ("Good luck: chúc may mắn trước khi thi.", "Bad luck: thật không may.", "Never mind: không sao."), "“Hôm qua mình thi đỗ bằng lái rồi!” – “Chúc mừng bạn!”"),
 """• sad not to V. • live on: sống bằng. • Would you mind V-ing. • are sent. • prevent from V-ing. • while was V-ing. • leave school. • narrow. • The harder …, the faster …. • Congratulations!""")

verbs = (
 vb("This is the first time my father ___ (cook) for us.", "{has|'s} cooked", "This is the first time + hiện tại hoàn thành.", "the first time → has cooked.", "Đây là lần đầu bố nấu ăn cho chúng tôi."),
 vb("The telephone ___ (invent) by a Scotsman in 1876.", "was invented", "Bị động quá khứ đơn.", "in 1876 → was invented.", "Điện thoại được một người Scotland phát minh năm 1876."),
 vb("We ___ (not see) our cousins since last Tet.", "{have not|haven't} seen", "since last Tet → hiện tại hoàn thành.", "haven't seen.", "Từ Tết năm ngoái chúng tôi chưa gặp anh em họ."),
 vb("My grandfather enjoys ___ (listen) to birds in the morning.", "listening", "enjoy + V-ing.", "enjoys → listening.", "Ông tôi thích nghe chim hót buổi sáng."),
 vb("Hurry up! They ___ (wait) for us outside.", "{are|'re} waiting || {have|'ve} been waiting", "Việc đang diễn ra → hiện tại tiếp diễn.", "Hurry up! → are waiting.", "Nhanh lên! Họ đang đợi chúng ta bên ngoài."),
 """• the first time + has V3. • was invented. • haven't seen since. • enjoy V-ing. • are waiting.""")

wfs = (
 fw("Smoke from the factory is a cause of ___ in the area. (ILL)", "illness", "ill → illness: bệnh tật.", "a cause of + danh từ.", "Khói từ nhà máy là nguyên nhân gây bệnh trong vùng.", ["illness|ˈɪlnəs|bệnh tật"]),
 fw("The students listened to the speaker ___. (ATTENTION)", "attentively", "attention → attentive → attentively: chăm chú.", "listened + trạng từ.", "Học sinh chăm chú lắng nghe diễn giả.", ["attentively|əˈtentɪvli|một cách chăm chú"]),
 fw("There was heavy ___ in the north last night. (SNOW)", "snowfall|snow", "snow → snowfall: lượng tuyết rơi.", "heavy + danh từ.", "Tối qua miền Bắc có tuyết rơi dày.", ["snowfall|ˈsnəʊfɔːl|tuyết rơi"]),
 fw("I'd like to make a ___. This soup is cold. (COMPLAIN)", "complaint", "complain → complaint: lời phàn nàn.", "make a + danh từ.", "Tôi muốn phàn nàn. Món súp này nguội.", ["complaint|kəmˈpleɪnt|lời phàn nàn"]),
 fw("The old bridge is not ___ enough for heavy lorries. (STRENGTH)", "strong", "strength → strong: vững chắc.", "is not + tính từ + enough.", "Cây cầu cũ không đủ vững cho xe tải nặng.", ["strong|strɒŋ|khỏe, vững chắc"]),
 """• ill → illness. • attentive → attentively. • snowfall. • complain → complaint. • strength → strong.""")

errors = (
 fix("You should take a coat [although] it is very cold outside.", "because|as|since", "because: vì.", "Trời lạnh là lí do → because.", "Bạn nên mang áo khoác vì ngoài trời rất lạnh."),
 fix("It is difficult to answer all of the [question] in ten minutes.", "questions", "all of the + danh từ số nhiều.", "question → questions.", "Khó trả lời hết các câu hỏi trong mười phút."),
 fix("Lots of information [are] stored in this small card.", "is", "information không đếm được → số ít.", "are → is.", "Nhiều thông tin được lưu trong chiếc thẻ nhỏ này."),
 fix("Either Nam or his sister [know] how to use the printer.", "knows", "Either A or B: động từ chia theo B.", "his sister → knows.", "Hoặc Nam hoặc chị bạn ấy biết dùng máy in."),
 fix("It has been a very cold winter so far, [isn't] it?", "hasn't", "Câu đuôi lặp trợ động từ: has → hasn't.", "It has been → hasn't it.", "Mùa đông đến giờ rất lạnh nhỉ?"),
 """• because: vì. • all of the questions. • information is. • Either … or + chia theo B. • It has …, hasn't it?""")

preps = (
 pp("The children threw stones ___ the pond to frighten the frogs.", "into|in", "throw into: ném xuống.", "threw … into the pond.", "Bọn trẻ ném đá xuống ao dọa ếch."),
 pp("My uncle lives ___ a small island in the south.", "on", "on an island: trên đảo.", "on + đảo.", "Chú tôi sống trên một hòn đảo nhỏ ở phía nam."),
 pp("Can you see the plane flying ___ our house?", "over|above", "over: phía trên.", "bay trên nhà.", "Bạn có thấy máy bay đang bay trên nhà mình không?"),
 pp("I got this scarf from my aunt ___ my birthday.", "for|on", "for my birthday: làm quà sinh nhật.", "for my birthday.", "Tôi được dì tặng chiếc khăn này nhân sinh nhật."),
 pp("He was sent ___ hospital after the crash.", "to", "send to: đưa đến.", "sent to hospital.", "Sau vụ va chạm anh ấy được đưa đến bệnh viện."),
 """• throw into • on an island • over • for my birthday • send to""")

cl = ("""Paper money was first used in China about a thousand years ago. Before that, people paid with metal coins that had a square hole in the middle, so that they could be carried on a string. A long string of coins was very heavy, {1} traders began to leave their coins with a shopkeeper and take a piece of paper instead.

When Marco Polo, a traveller {2} Italy, saw people buying food with paper, he could not believe his eyes. At home nobody believed his story, {3}. It took Europe four hundred more years to print its own notes.

Now paper money itself may be disappearing. In Sweden, {4} than one person in ten pays with cash. People simply touch a machine with a card or a phone. It is quick and easy, but some old people find it difficult, and nobody can pay when the electricity goes {5}!""", [
 ("so|but|because|although", "so: vì vậy.", "Nặng nên thương nhân gửi tiền.", ("but: nhưng.", "because: vì, ngược quan hệ.", "although: mặc dù.")),
 ("from|of|at|by", "from + nơi: đến từ.", "a traveller from Italy.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("either|too|also|neither", "either: cũng (câu phủ định).", "nobody believed …, either.", ("too dùng câu khẳng định.", "also không đứng cuối câu phủ định.", "Hai phủ định.")),
 ("fewer|few|little|fewest", "fewer than one person in ten: chưa đến.", "than → fewer.", ("Cần so sánh hơn.", "Cần so sánh hơn.", "Có than nên không dùng so sánh nhất.")),
 ("off|on|up|over", "go off: (điện) mất.", "the electricity goes off.", ("go on: tiếp tục.", "go up: tăng.", "go over: xem lại.")),
], """• so. • from Italy. • not …, either. • fewer than. • go off: mất điện.""",
"""Tiền giấy được dùng đầu tiên ở Trung Quốc khoảng một nghìn năm trước. Trước đó, người ta trả bằng tiền xu kim loại có lỗ vuông ở giữa để có thể xâu vào dây. Một xâu tiền dài rất nặng, {1} vì vậy thương nhân bắt đầu gửi tiền xu ở chủ cửa hàng và lấy một mảnh giấy thay thế.

Khi Marco Polo, một nhà du hành {2} đến từ Ý, thấy người ta mua đồ ăn bằng giấy, ông không tin vào mắt mình. Ở quê nhà {3} cũng không ai tin chuyện của ông. Phải bốn trăm năm nữa châu Âu mới in tiền giấy.

Giờ chính tiền giấy có thể đang biến mất. Ở Thụy Điển, {4} chưa đến một phần mười số người trả tiền mặt. Người ta chỉ chạm thẻ hoặc điện thoại vào máy. Nhanh và dễ, nhưng một số người già thấy khó, và không ai trả được tiền khi {5} mất điện!""")

reading = ("""If you visit the town of Hallstatt in Austria, you will see green water, high mountains and a very old church. You will also see many tourists: about ten thousand of them on a summer day. Only seven hundred and fifty people live there.

The town became famous when pictures of it were shared on the internet. In 2012 a Chinese company even built a copy of the whole town in the south of China. After that, more visitors than ever wanted to see the real one.

Tourism has brought money. The school is still open because young families can find work, and old houses have been repaired. But there are problems, too. Some tourists walk into private gardens and look through windows. The parking places are full by nine, and the noise of suitcases on the stone streets starts at six in the morning.

In 2020 the town made new rules. Only a limited number of buses may enter each day, and a sign at the lake asks visitors to be quiet. “We are happy that people love our town,” the owner of a small café says. “We only want them to remember that it is not a museum. It is our home.”""", [
 ask("What is surprising about the number of tourists in Hallstatt?", "It is much larger than the population.|It is smaller every summer.|It is the same as in China.|It changes every hour.", "So sánh 10.000 và 750.", "ten thousand tourists, 750 người dân.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Số du khách ở Hallstatt có gì đáng ngạc nhiên? – Đông hơn dân số rất nhiều."),
 ask("What happened after the copy of the town was built?", "The real town became even more popular.|People stopped visiting Austria.|The real town was closed.|The internet pictures were removed.", "Tìm After that ở đoạn 2.", "more visitors than ever wanted to see the real one.", ("Khách đông hơn.", "Bài không nói vậy.", "Bài không nói vậy."), "Sau khi xây bản sao, chuyện gì xảy ra? – Thị trấn thật càng nổi tiếng."),
 ask("Which is an advantage of tourism for the town?", "There are jobs for young families.|The streets are quieter.|There is more space for cars.|Houses are cheaper.", "Tìm lợi ích ở đoạn 3.", "young families can find work.", ("Có tiếng va-li ồn ào.", "Chỗ đỗ xe hết trước chín giờ.", "Bài không nói vậy."), "Du lịch có lợi gì cho thị trấn? – Có việc cho gia đình trẻ."),
 ask("What did the town do in 2020?", "It limited the number of buses.|It closed the school.|It built a new car park.|It sold the old church.", "Tìm In 2020 ở đoạn 4.", "Only a limited number of buses may enter each day.", ("Trường vẫn mở.", "Bài không nói vậy.", "Bài không nói vậy."), "Năm 2020 thị trấn làm gì? – Hạn chế số xe buýt."),
 ask("What does the café owner want tourists to do?", "Respect the people who live there|Visit the museum|Stay longer|Buy more coffee", "Đọc câu cuối.", "it is not a museum. It is our home.", ("Thị trấn không phải bảo tàng.", "Bài không nói vậy.", "Bài không nói vậy."), "Chủ quán cà phê muốn du khách làm gì? – Tôn trọng người dân ở đó."),
], """Bài đọc nói về mặt lợi và mặt hại của du lịch ở một thị trấn nhỏ.""",
"""Nếu đến thị trấn Hallstatt ở Áo, bạn sẽ thấy nước xanh, núi cao và một nhà thờ rất cổ. Bạn cũng sẽ thấy nhiều du khách: khoảng mười nghìn người trong một ngày hè. Chỉ có bảy trăm năm mươi người sống ở đó.

Thị trấn nổi tiếng khi ảnh của nó được chia sẻ trên mạng. Năm 2012, một công ty Trung Quốc còn xây bản sao cả thị trấn ở miền nam Trung Quốc. Sau đó, càng nhiều du khách muốn xem thị trấn thật.

Du lịch đã mang lại tiền. Trường học vẫn mở vì các gia đình trẻ tìm được việc, và nhà cổ được sửa chữa. Nhưng cũng có vấn đề. Một số du khách đi vào vườn riêng và nhìn qua cửa sổ. Chỗ đỗ xe hết trước chín giờ, và tiếng va-li trên đường đá bắt đầu từ sáu giờ sáng.

Năm 2020 thị trấn đặt ra quy định mới. Mỗi ngày chỉ một số xe buýt nhất định được vào, và một tấm biển bên hồ yêu cầu du khách giữ yên lặng. “Chúng tôi vui vì mọi người yêu thị trấn,” chủ một quán cà phê nhỏ nói. “Chúng tôi chỉ muốn họ nhớ đây không phải bảo tàng. Đây là nhà của chúng tôi.”""")

rws = (
 rw("My father doesn't smoke any more.", "My father used", "to smoke", "not … any more = used to V.", "→ used to smoke.", "Bố tôi từng hút thuốc."),
 rw("They are going to build a new market here.", "A new market", "is going to be built here", "Bị động của be going to.", "→ is going to be built.", "Một khu chợ mới sắp được xây ở đây."),
 rw("It was very cold, but the children played outside.", "Although", "it was very cold, the children played outside", "but = Although + mệnh đề.", "Bỏ but.", "Dù trời rất lạnh, bọn trẻ vẫn chơi ngoài trời."),
 rw("Nobody in the office works harder than Mrs. Yen.", "Mrs. Yen works", "{the hardest|hardest} in the office || harder than {anyone|anybody|everyone|everybody} else in the office", "Nobody … harder than X = X works the hardest.", "→ works the hardest.", "Bà Yến làm việc chăm nhất văn phòng."),
 rw("“Don't be late for the exam,” the teacher told us.", "The teacher warned", "us not to be late for the exam || us against being late for the exam", "warn sb not to V.", "Don't be → not to be.", "Cô giáo nhắc chúng tôi không được đến thi muộn."),
 """• used to V. • is going to be V3. • Although. • works the hardest. • warn sb not to V.""")

cues = (
 cu("Last summer / my family / spend / two weeks / the seaside.", "Last summer my family spent two weeks {at|by} the seaside", "Last summer → quá khứ đơn; at the seaside.", "spent two weeks at.", "Hè năm ngoái gia đình tôi nghỉ hai tuần ở bờ biển."),
 cu("Don't / forget / lock / the door / when / you / go out.", "Don't forget to lock the door when you go out", "forget to V: quên phải làm.", "forget to lock.", "Đừng quên khóa cửa khi ra ngoài."),
 cu("My brother / play / tennis / better / me.", "My brother plays tennis better than {me|I do} || My brother plays tennis better than I", "better than.", "plays … better than me.", "Anh tôi chơi quần vợt giỏi hơn tôi."),
 cu("Many kinds / birds / see / this forest / every spring.", "Many kinds of birds {are|can be} seen in this forest every spring", "Bị động hiện tại đơn; kinds of.", "are seen in this forest.", "Mùa xuân nào người ta cũng thấy nhiều loài chim trong khu rừng này."),
 cu("You / better / see / a doctor / if / the pain / not / go away.", "You {had|'d} better see a doctor if the pain {does not|doesn't} go away", "had better + V.", "had better see.", "Bạn nên đi khám nếu không hết đau."),
 """• spent … at the seaside. • forget to V. • better than. • kinds of birds are seen. • had better V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
