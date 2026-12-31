from kit8 import *

mcq = (
 mc(G, "Faraday had very ___ schooling, but he became a great scientist.", "little|few|a little|a few", "little: rất ít + không đếm được.", "very little schooling.", ("few + đếm được.", "very không đi với a little.", "very không đi với a few."), "Faraday được học rất ít nhưng trở thành nhà khoa học vĩ đại."),
 mc(G, "___ general, everyone here starts work at eight.", "In|On|At|By", "in general: nói chung.", "Cụm In general.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Nói chung ở đây mọi người bắt đầu làm lúc tám giờ."),
 mc(V, "My mother has ___ yoga to relax after work.", "taken up|taken in|given up on|turned up", "take up: bắt đầu tập.", "bắt đầu tập yoga.", ("take in: hiểu, lừa.", "give up on: từ bỏ.", "turn up: xuất hiện."), "Mẹ tôi bắt đầu tập yoga để thư giãn sau giờ làm."),
 mc(G, "It's half past nine. Dad is ___ to come home for dinner now.", "unlikely|impossible|improbable|uncertainly", "be unlikely to V: khó có khả năng.", "Dad is unlikely to.", ("Không dùng cho người với nghĩa này.", "It is improbable that.", "Trạng từ."), "Chín rưỡi rồi. Bố khó mà về ăn tối bây giờ."),
 mc(G, "___ being very tired, I helped my mother with the washing-up.", "Despite|In spite|Because|Since of", "despite + V-ing.", "Despite being.", ("Thiếu of.", "Because + mệnh đề.", "Sai cấu trúc."), "Dù rất mệt, tôi vẫn giúp mẹ rửa bát."),
 mc(G, "You ___ have told her about the party. It was meant to be a surprise!", "shouldn't|mustn't|can't|needn't", "shouldn't have V3: đáng lẽ không nên.", "đáng lẽ là bất ngờ → shouldn't have.", ("Sai cấu trúc.", "Suy đoán phủ định.", "Không cần."), "Đáng lẽ bạn không nên kể với bạn ấy về bữa tiệc. Định làm bất ngờ mà!"),
 mc(G, "At the age of two many children can say sentences ___ three or four words.", "containing|contain|contains|are containing", "Rút gọn chủ động: V-ing.", "sentences containing.", ("Câu đã có động từ chính.", "Câu đã có động từ chính.", "Câu đã có động từ chính."), "Hai tuổi nhiều trẻ nói được câu có ba bốn từ."),
 mc(G, "These tennis courts don't ___ very often in winter.", "get used|get use|used|be used", "get + V3: bị động.", "don't get used.", ("Cần V3.", "Thiếu get.", "Sai: aren't used."), "Mùa đông mấy sân quần vợt này ít khi được dùng."),
 mc(G, "Do you want ___ with you, or do you want to go alone?", "me to come|that I come|me coming|I come", "want sb to V.", "want me to come.", ("Sai cấu trúc.", "Cần to V.", "Sai cấu trúc."), "Bạn muốn mình đi cùng hay muốn đi một mình?"),
 mc(C, "“How do you do? I'm Mrs. Hanh.” – “___”", "How do you do? Nice to meet you.|I'm doing my homework.|I do it by myself.|Very often.", "Chào trang trọng: How do you do?", "Đáp lại bằng chính câu đó.", ("Hiểu sai câu.", "Hiểu sai câu.", "Hiểu sai câu."), "“Xin chào. Tôi là Hạnh.” – “Xin chào. Rất vui được gặp cô.”"),
 """• little. • in general. • take up. • unlikely to V. • Despite V-ing. • shouldn't have V3. • V-ing rút gọn. • get + V3. • want sb to V. • How do you do?""")

verbs = (
 vb("I'd rather ___ (do) nothing than read that book again.", "do", "would rather V than V.", "would rather do.", "Mình thà không làm gì còn hơn đọc lại cuốn đó."),
 vb("The first living things probably ___ (appear) in the sea billions of years ago.", "appeared", "ago → quá khứ đơn.", "ago → appeared.", "Sinh vật đầu tiên có lẽ xuất hiện dưới biển hàng tỉ năm trước."),
 vb("After he ___ (wait) for an hour, he decided to walk home.", "had waited || had been waiting || waited", "Xảy ra trước → had V3.", "had waited.", "Sau khi đợi một tiếng, ông ấy quyết định đi bộ về."),
 vb("Nobody knew where the treasure ___ (hide).", "was hidden || had been hidden", "Bị động quá khứ.", "was hidden.", "Không ai biết kho báu được giấu ở đâu."),
 vb("Hurry up! The film ___ (start) by the time we get there.", "will have started", "by the time + hiện tại → tương lai hoàn thành.", "will have started.", "Nhanh lên! Lúc ta đến phim đã bắt đầu mất."),
 """• would rather V. • appeared ago. • had waited. • was hidden. • will have started.""")

wfs = (
 fw("The clown's ___ made the children laugh all evening. (PERFORM)", "performance", "perform → performance: màn biểu diễn.", "'s + danh từ.", "Màn diễn của chú hề làm bọn trẻ cười cả tối.", ["performance|pəˈfɔːməns|màn biểu diễn"]),
 fw("The ___ of the island live mainly on fishing. (INHABIT)", "inhabitants", "inhabit → inhabitant: cư dân.", "The + danh từ số nhiều + live.", "Cư dân trên đảo sống chủ yếu bằng nghề cá.", ["inhabitant|ɪnˈhæbɪtənt|cư dân"]),
 fw("The horse is a very ___ animal. It can pull a heavy cart. (POWER)", "powerful", "power → powerful: khỏe.", "very + tính từ.", "Ngựa rất khỏe. Nó kéo được xe nặng.", ["cart|kɑːt|xe kéo"]),
 fw("Drinking dirty water can lead to serious ___. (ILL)", "illness|illnesses", "ill → illness: bệnh.", "serious + danh từ.", "Uống nước bẩn có thể gây bệnh nặng.", ["illness|ˈɪlnəs|bệnh tật"]),
 fw("I'm afraid your answer is ___. Try again. (CORRECT)", "incorrect", "correct → incorrect: sai.", "Try again → nghĩa phủ định.", "Câu trả lời của bạn sai rồi. Thử lại nhé.", ["incorrect|ˌɪnkəˈrekt|sai"]),
 """• performance. • inhabitants. • powerful. • illness. • incorrect.""")

errors = (
 fix("Draft horses are the tallest and [heavy] of all horses.", "heaviest", "Song song so sánh nhất.", "heavy → heaviest.", "Ngựa kéo cao và nặng nhất trong các loài ngựa."),
 fix("Not only the students but also their teacher [were] late.", "was", "Not only A but also B → theo B.", "were → was.", "Không chỉ học sinh mà cả cô giáo cũng muộn."),
 fix("A butterfly has a thin body and four [colour] wings.", "coloured|colourful|colorful|colored", "Tính từ trước danh từ.", "colour → colourful.", "Bướm có thân mảnh và bốn cánh sặc sỡ."),
 fix("Vitamin C [it is] found in oranges and lemons.", "is", "Thừa chủ ngữ.", "it is → is.", "Vitamin C có trong cam và chanh."),
 fix("The dentist told her to stop [to eat] so many sweets.", "eating", "stop + V-ing: thôi.", "to eat → eating.", "Nha sĩ bảo cô ấy thôi ăn nhiều kẹo."),
 """• the heaviest. • not only … but also. • colourful. • thừa chủ ngữ. • stop V-ing.""")

preps = (
 pp("The story is based ___ facts.", "on|upon", "based on.", "based + on.", "Câu chuyện dựa trên sự thật."),
 pp("I'm tired ___ listening to the same jokes.", "of", "tired of V-ing: chán.", "tired + of.", "Mình chán nghe mãi mấy chuyện cười đó."),
 pp("The temperature fell ___ zero last night, and the pond froze.", "below|to", "below zero: dưới không độ.", "ao đóng băng → below zero.", "Đêm qua nhiệt độ xuống dưới không, và ao đóng băng."),
 pp("Bees and wasps belong ___ the same order of insects.", "to", "belong to.", "belong + to.", "Ong mật và ong bắp cày thuộc cùng một bộ côn trùng."),
 pp("Who will take care ___ your cat while you are away?", "of", "take care of: chăm sóc.", "take care + of.", "Ai sẽ chăm mèo khi bạn đi vắng?"),
 """• based on. • tired of. • below zero. • belong to. • take care of.""")

cl = ("""Michael Faraday was the son of a poor blacksmith. He left school at thirteen and began to work in a bookshop in London, where he learnt how to put covers on books. He did not only cover them. He read them {1}.

One day a customer gave him tickets for four lectures by Humphry Davy, the most famous chemist in England. Faraday listened, made notes, drew pictures and turned them into a book of three hundred pages. Then he sent it to Davy and asked {2} a job. Davy kindly told him to stay in the bookshop. But a few months later Davy {3} his eyes in an explosion and needed someone to write for him. He remembered the young man with the notes.

Faraday became the greater scientist of the two. He showed that a magnet and a wire can produce electricity, and almost every power station in the world still works {4} this way. A politician is said to have asked him what use it was. “What is the use of a newborn baby?” he replied.

He never forgot the tickets. In 1825 he started science lectures for children at Christmas. They {5} place every year, and now you can watch them on television.""", [
 ("too|also not|either|neither", "too: cũng.", "read them, too.", ("Sai cấu trúc.", "either cho phủ định.", "neither cho phủ định.")),
 ("for|about|to|at", "ask for: xin.", "asked for a job.", ("ask about: hỏi về.", "Sai giới từ.", "Sai giới từ.")),
 ("hurt|hurted|was hurt|harming", "hurt – hurt – hurt.", "Davy hurt his eyes.", ("hurt bất quy tắc.", "Bị động, sai nghĩa.", "Sai dạng.")),
 ("in|on|by|with", "in this way: theo cách này.", "in this way.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("take|have|make|find", "take place: diễn ra.", "They take place.", ("Sai cụm.", "Sai cụm.", "Sai cụm.")),
], """• too. • ask for. • hurt. • in this way. • take place.""",
"""Michael Faraday là con một thợ rèn nghèo. Ông nghỉ học năm mười ba tuổi và làm ở một hiệu sách ở London, nơi ông học đóng bìa sách. Ông không chỉ đóng bìa. Ông {1} cũng đọc chúng.

Một hôm một khách hàng tặng ông vé nghe bốn bài giảng của Humphry Davy, nhà hóa học nổi tiếng nhất nước Anh. Faraday nghe, ghi chép, vẽ hình và làm thành cuốn sách ba trăm trang. Rồi ông gửi cho Davy và {2} xin việc. Davy tử tế khuyên ông ở lại hiệu sách. Nhưng vài tháng sau Davy {3} bị thương ở mắt trong một vụ nổ và cần người viết hộ. Ông nhớ đến chàng trai với tập ghi chép.

Faraday trở thành nhà khoa học lớn hơn trong hai người. Ông chứng minh nam châm và dây dẫn có thể tạo ra điện, và hầu hết nhà máy điện trên thế giới vẫn hoạt động {4} theo cách này. Người ta kể một chính trị gia hỏi ông cái đó để làm gì. “Trẻ sơ sinh thì để làm gì?” ông đáp.

Ông không bao giờ quên những tấm vé. Năm 1825 ông mở các bài giảng khoa học cho trẻ em dịp Giáng sinh. Chúng {5} diễn ra hằng năm, và nay bạn có thể xem trên ti vi.""")

reading = ("""Would you like to sleep for half the year? Then you should ask a bear how it's done.

In autumn a brown bear eats for up to twenty hours a day. It may put on more than a kilo every day until it is as round as a barrel. When the snow comes, it goes into its den and lies down. Its heart slows from fifty beats a minute to about ten. For five or six months it does not eat, drink or go to the toilet.

If you lay in bed that long, your muscles would become weak, your bones would become thin, and all that fat would make you ill. None of this happens to a bear. In spring it stands up, stretches and walks out, thinner but strong. How?

Doctors are very interested in the answer. Swedish researchers visit sleeping bears in February, crawl into the den with a torch on their heads, and take some blood. (They give the bear an injection first. One of them says it's still the quickest work he ever does.) They have already learnt that bears hardly ever have dangerous blood clots, although they lie still for months, and they have found out which protein is the reason. This may one day help people who must stay in hospital for a long time.

It could also help us to travel to Mars. The journey takes about seven months. Imagine a crew that sleeps all the way: they would need less food and less room, and nobody would argue about the music. There is only one difficulty. Before you go to sleep, you have to become as round as a barrel.""", [
 ask("What does a bear do in autumn?", "It eats almost all the time.|It sleeps a lot.|It walks to the south.|It looks for other bears.", "Đọc đoạn 2.", "eats for up to twenty hours a day.", ("Ngủ vào mùa đông.", "Bài không nói vậy.", "Bài không nói vậy."), "Mùa thu gấu làm gì? – Ăn gần như suốt ngày."),
 ask("What is surprising about bears in spring?", "They are still strong.|They are fatter than before.|They have thin bones.|They cannot stand.", "Đọc đoạn 3.", "walks out, thinner but strong.", ("Gầy hơn.", "Đó là ở người.", "Trái ý."), "Điều gì đáng ngạc nhiên về gấu mùa xuân? – Vẫn khỏe."),
 ask("Why does one researcher work so quickly?", "He is afraid that the bear might wake up.|It is too cold.|He has no torch.|The bear is ill.", "Suy luận.", "Lấy máu gấu trong hang, dù đã tiêm thuốc.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao nhà nghiên cứu làm nhanh thế? – Sợ gấu tỉnh."),
 ask("Who might be helped by this research?", "Patients who lie in bed for months|People who sleep badly|Children who don't eat|Animals in zoos", "Đọc đoạn 4.", "help people who must stay in hospital for a long time.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Ai có thể được giúp? – Bệnh nhân nằm lâu."),
 ask("What advantage would a sleeping crew have on the way to Mars?", "They would use less food and space.|They would travel faster.|They would hear more music.|They would become stronger.", "Đọc đoạn cuối.", "they would need less food and less room.", ("Bài không nói vậy.", "Không ai cãi nhau về nhạc.", "Bài không nói vậy."), "Phi hành đoàn ngủ có lợi gì? – Tốn ít thức ăn và chỗ."),
], """Gấu ngủ đông và y học: sự thật, nghiên cứu, ứng dụng.""",
"""Bạn có muốn ngủ nửa năm không? Vậy hãy hỏi gấu cách làm.

Mùa thu gấu nâu ăn tới hai mươi tiếng mỗi ngày. Mỗi ngày nó có thể tăng hơn một cân cho đến khi tròn như cái thùng. Khi tuyết rơi, nó vào hang nằm xuống. Tim chậm từ năm mươi nhịp một phút còn khoảng mười. Suốt năm sáu tháng nó không ăn, không uống, không đi vệ sinh.

Nếu bạn nằm lâu thế, cơ sẽ yếu, xương sẽ mỏng, và lớp mỡ kia sẽ làm bạn bệnh. Gấu chẳng sao cả. Mùa xuân nó đứng dậy, vươn vai rồi bước ra, gầy hơn nhưng khỏe. Bằng cách nào?

Bác sĩ rất muốn biết. Các nhà nghiên cứu Thụy Điển thăm gấu đang ngủ vào tháng Hai, đội đèn bò vào hang lấy máu. (Họ tiêm thuốc cho gấu trước. Một người nói đó vẫn là việc anh làm nhanh nhất đời.) Họ đã biết gấu hầu như không bị cục máu đông nguy hiểm dù nằm im hàng tháng, và tìm ra loại protein là nguyên nhân. Một ngày nào đó điều này có thể giúp người phải nằm viện lâu.

Nó cũng có thể giúp ta lên Sao Hỏa. Chuyến đi mất khoảng bảy tháng. Hãy tưởng tượng phi hành đoàn ngủ suốt đường: họ cần ít thức ăn, ít chỗ hơn, và không ai cãi nhau về nhạc. Chỉ có một khó khăn. Trước khi ngủ bạn phải tròn như cái thùng.""")

rws = (
 rw("I'm sure he isn't at home, because the lights are off.", "He can't", "be at home, because the lights are off || be at home", "can't + V: chắc chắn không.", "I'm sure … isn't → can't be.", "Chắc anh ấy không ở nhà vì đèn tắt."),
 rw("Fewer people came to the concert than we had expected.", "We had expected", "more people to come to the concert || that more people would come to the concert || more people at the concert || more people would come to the concert", "expect sb to V.", "Fewer than expected → expected more.", "Chúng tôi tưởng nhiều người đến buổi hòa nhạc hơn."),
 rw("She finds it easy to make new friends.", "She has", "no {difficulty|trouble|problem} (in) making new friends", "have no difficulty V-ing.", "easy → no difficulty.", "Cô ấy dễ kết bạn mới."),
 rw("I advise you to put your money in the bank.", "If I", "were you, I would put my money in the bank || were you, I'd put my money in the bank", "If I were you + would.", "I advise you → If I were you.", "Nếu là bạn, tôi sẽ gửi tiền ngân hàng."),
 rw("He was so busy that he forgot my birthday.", "He was too", "busy to remember my birthday", "too + adj + to V.", "so … that forgot → too busy to remember.", "Anh ấy bận quá không nhớ sinh nhật tôi."),
 """• can't be. • expect sb to V. • no difficulty V-ing. • If I were you. • too … to.""")

cues = (
 cu("He / leave / school / the age / thirteen / help / his family.", "He left school at the age of thirteen to help his family", "at the age of; to V mục đích.", "left … at the age of … to help.", "Ông nghỉ học năm mười ba tuổi để giúp gia đình."),
 cu("It / not / certain / that / they / will / arrive / time.", "It {is not|isn't} certain that they will arrive {on|in} time", "It is certain that; on time.", "isn't certain that … on time.", "Chưa chắc họ sẽ đến đúng giờ."),
 cu("Everybody / hear / that joke / too / often.", "Everybody has heard that joke too often", "Everybody số ít; hiện tại hoàn thành.", "has heard.", "Ai cũng nghe chuyện cười đó quá nhiều lần rồi."),
 cu("What / people / your country / do / the New Year?", "What do people in your country do at (the) New Year || What do people in your country do on New Year's Day || What do people in your country do for (the) New Year || What do people in your country do during (the) New Year", "Câu hỏi hiện tại đơn.", "do people … do.", "Người dân nước bạn làm gì vào năm mới?"),
 cu("The more / you / exercise, / the healthier / you / become.", "The more you exercise, the healthier you become || The more you exercise, the healthier you will become", "The more …, the healthier …", "the more … the healthier.", "Càng tập thể dục bạn càng khỏe."),
 """• at the age of. • It isn't certain that. • has heard. • do people do. • the more … the healthier.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
