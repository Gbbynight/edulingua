from kit8 import *

mcq = (
 mc(V, "We booked a ___ holiday: the flight, the hotel and all the meals were included.", "package|party|group|team", "package holiday: kì nghỉ trọn gói.", "Gồm vé, khách sạn, ăn uống.", ("party: bữa tiệc.", "group: nhóm.", "team: đội."), "Chúng tôi đặt kì nghỉ trọn gói: vé máy bay, khách sạn và mọi bữa ăn."),
 mc(G, "“How are you feeling today?” – “___ better, thank you.”", "Much|Very|More|Many", "much + so sánh hơn.", "much better.", ("very không đi với so sánh hơn.", "Không nói more better.", "many + danh từ."), "“Hôm nay bạn thấy thế nào?” – “Đỡ nhiều rồi, cảm ơn.”"),
 mc(C, "“I haven't met our new librarian yet. ___” – “She's friendly and very tall.”", "What's she like?|How is she?|What does she like?|How does she like?", "What's she like?: người ấy thế nào?", "Đáp án tả tính cách, ngoại hình.", ("Hỏi sức khỏe.", "Hỏi sở thích.", "Sai cấu trúc."), "“Mình chưa gặp cô thủ thư mới. Cô ấy thế nào?” – “Cô thân thiện và rất cao.”"),
 mc(G, "___ my friend's help, I would never have found the house.", "But for|Except|Instead of|Thanks to", "But for + N: nếu không có (điều kiện loại 3).", "would never have found → But for.", ("except: ngoại trừ.", "instead of: thay vì.", "thanks to: nhờ có, trái ý."), "Nếu không có bạn giúp, tôi đã chẳng tìm ra ngôi nhà."),
 mc(G, "___ Richard is a quiet farmer, his twin brother is a rock singer.", "Whereas|However|Despite|Therefore", "whereas: trong khi (đối lập).", "Nối hai mệnh đề đối lập.", ("however không nối trực tiếp hai mệnh đề.", "despite + danh từ.", "therefore: vì vậy."), "Trong khi Richard là nông dân trầm tính thì em sinh đôi lại là ca sĩ nhạc rock."),
 mc(V, "In strong sunlight the water in the bowl slowly ___.", "evaporates|melts|floats|freezes", "evaporate: bay hơi.", "nước + nắng → bay hơi.", ("melt: tan chảy (băng).", "float: nổi.", "freeze: đóng băng."), "Dưới nắng gắt, nước trong bát bay hơi dần."),
 mc(V, "The new restaurant is ___ on the corner of a busy street.", "located|placed at|stood|lied", "be located: nằm ở, tọa lạc.", "is located on the corner.", ("Thừa at.", "stand không dùng bị động.", "Sai dạng."), "Nhà hàng mới nằm ở góc một con phố đông đúc."),
 mc(V, "She offered a ___ of fifty dollars to anyone who found her cat.", "reward|receipt|price|bill", "reward: tiền thưởng.", "Tìm được mèo → thưởng.", ("receipt: biên lai.", "price: giá.", "bill: hóa đơn."), "Cô ấy treo thưởng năm mươi đô la cho ai tìm thấy con mèo."),
 mc(G, "You can borrow my camera ___ you look after it.", "provided that|even if|in case of|except that", "provided that: miễn là.", "Điều kiện → provided that.", ("even if: ngay cả khi.", "in case of + N.", "except that: trừ việc."), "Bạn có thể mượn máy ảnh của mình miễn là giữ cẩn thận."),
 mc(G, "Minh got full marks. He ___ very hard last week.", "must have studied|should have studied|must study|can't have studied", "must have V3: chắc hẳn đã.", "Điểm tối đa → chắc hẳn đã học.", ("Đáng lẽ nên học (nhưng không).", "Hiện tại.", "Chắc chắn không học, trái ý."), "Minh được điểm tối đa. Chắc tuần trước bạn ấy học chăm lắm."),
 """• package holiday. • much better. • What's she like? • But for. • whereas. • evaporate. • reward. • provided that. • must have V3.""")

verbs = (
 vb("You can go home if you ___ (finish) your work.", "have finished || finish", "if + hiện tại hoàn thành: việc đã xong.", "if you have finished.", "Bạn có thể về nếu đã làm xong việc."),
 vb("I have no intention of ___ (come) back to that terrible place.", "coming", "intention of + V-ing.", "of → coming.", "Tôi không định quay lại nơi kinh khủng đó."),
 vb("By the age of thirty, he ___ (write) two best-selling novels.", "had written", "By + mốc quá khứ → quá khứ hoàn thành.", "By the age of thirty → had written.", "Đến năm ba mươi tuổi, ông đã viết hai tiểu thuyết bán chạy."),
 vb("The windows need ___ (clean). I can't see through them.", "cleaning || to be cleaned", "need + V-ing = need to be V3.", "need cleaning.", "Cửa sổ cần lau. Mình không nhìn qua được."),
 vb("Listen! Somebody ___ (knock) at the door.", "is knocking || 's knocking", "Listen! → hiện tại tiếp diễn.", "is knocking.", "Nghe kìa! Có ai đang gõ cửa."),
 """• if + have V3. • intention of V-ing. • By + quá khứ hoàn thành. • need V-ing. • Listen! + tiếp diễn.""")

wfs = (
 fw("Laura isn't ___ to vote because she is only sixteen. (ABILITY)", "able", "ability → able: có thể.", "isn't + tính từ + to V.", "Laura chưa được bầu cử vì mới mười sáu tuổi.", ["vote|vəʊt|bầu cử"]),
 fw("There are ___ of insects in the tropical forest. (THOUSANDTH)", "thousands", "thousandth → thousand; thousands of: hàng nghìn.", "thousands of + N.", "Có hàng nghìn con côn trùng trong rừng nhiệt đới.", ["insect|ˈɪnsekt|côn trùng"]),
 fw("The ___ of the pyramids is still a mystery. (BUILD)", "building", "build → building: việc xây dựng.", "The + danh từ + of.", "Việc xây kim tự tháp vẫn là điều bí ẩn.", ["mystery|ˈmɪstri|điều bí ẩn"]),
 fw("This medicine has saved millions of ___. (LIVE)", "lives", "live → life; số nhiều lives.", "millions of + danh từ số nhiều.", "Loại thuốc này đã cứu hàng triệu sinh mạng.", ["life|laɪf|sinh mạng"]),
 fw("The actor's ___ of an old man was excellent. (IMITATE)", "imitation", "imitate → imitation: sự bắt chước.", "The actor's + danh từ.", "Màn bắt chước ông già của nam diễn viên rất xuất sắc.", ["imitation|ˌɪmɪˈteɪʃn|sự bắt chước"]),
 """• able to. • thousands of. • building. • lives. • imitation.""")

errors = (
 fix("The two girls have [anything] in common, so they never talk.", "nothing", "have nothing in common: không có điểm chung.", "never talk → nothing.", "Hai cô bé chẳng có điểm chung nên không bao giờ nói chuyện."),
 fix("Do you know by [who] this novel was written?", "whom", "Sau giới từ dùng whom.", "by who → by whom.", "Bạn có biết ai viết cuốn tiểu thuyết này không?"),
 fix("We stayed in the sun for [so] a long time that we got burned.", "such", "such a + adj + N + that.", "so → such.", "Chúng tôi phơi nắng lâu đến mức bị cháy da."),
 fix("John didn't succeed [to finish] the job on time.", "in finishing", "succeed in + V-ing.", "to finish → in finishing.", "John không hoàn thành kịp công việc."),
 fix("The weather in the north is not as humid as [those] in the south.", "that", "that thay cho the weather (số ít).", "those → that.", "Thời tiết miền bắc không ẩm bằng miền nam."),
 """• nothing in common. • by whom. • such a long time. • succeed in V-ing. • that thay danh từ số ít.""")

preps = (
 pp("My boss gets on well ___ all his workers.", "with", "get on well with.", "gets on with.", "Sếp tôi hòa hợp với mọi nhân viên."),
 pp("She read a magazine while she was waiting ___ her flight.", "for", "wait for: đợi.", "waiting for her flight.", "Cô ấy đọc tạp chí trong lúc đợi chuyến bay."),
 pp("The town is famous ___ its flower market.", "for", "famous for: nổi tiếng vì.", "famous + for.", "Thị trấn nổi tiếng với chợ hoa."),
 pp("___ the end of the film everybody was crying.", "At|By", "at the end of: ở cuối.", "At the end of the film.", "Cuối phim ai cũng khóc."),
 pp("I'd like to exchange this shirt ___ a bigger one.", "for", "exchange A for B: đổi lấy.", "exchange … for.", "Tôi muốn đổi áo này lấy cái rộng hơn."),
 """• get on with. • wait for. • famous for. • at the end of. • exchange for.""")

cl = ("""How old is chewing gum? In Finland scientists found a piece that was five thousand years old, with the marks of teeth {1} in it. It was made from the bark of a tree, and people probably chewed it {2} their teeth hurt.

Modern gum was an accident. In the 1860s Thomas Adams bought a ton of rubber from Mexico and tried to make toys, boots and car tyres out of it. {3} worked. One day he put a piece in his mouth, and he liked it so much that he decided to sell it in small balls. He later added sugar, but the taste disappeared after a minute.

Today gum is a {4} for cities. It sticks to streets and to shoes, and removing it costs far more than making it. Singapore has not allowed ordinary shops to sell it {5} 1992. An English designer has another idea: she puts pink boxes on lamp posts, collects old gum in them and turns it into – rubber boots! Thomas Adams would be pleased.""", [
 ("still|left|visible|clear|clearly|deep", "still: vẫn còn.", "marks … still in it."),
 ("when|because|if|whenever", "when/because: khi/vì.", "chewed it when their teeth hurt."),
 ("Nothing|None", "Nothing + động từ số ít: chẳng cái nào.", "Thử nhiều thứ nhưng đều thất bại."),
 ("problem|nightmare|headache|challenge|disaster|nuisance", "a problem for: vấn đề đối với.", "Dính vào đường, tốn tiền dọn."),
 ("since", "since + mốc thời gian.", "has not allowed … since 1992."),
], """• still. • when. • nothing works. • a problem for. • since 1992.""",
"""Kẹo cao su bao nhiêu tuổi? Ở Phần Lan các nhà khoa học tìm thấy một miếng năm nghìn năm tuổi, dấu răng {1} vẫn còn trên đó. Nó làm từ vỏ cây, và có lẽ người ta nhai {2} khi đau răng.

Kẹo cao su hiện đại ra đời tình cờ. Thập niên 1860 Thomas Adams mua một tấn nhựa cao su từ Mexico và thử làm đồ chơi, ủng và lốp xe. {3} Chẳng cái nào thành công. Một hôm ông cho một miếng vào miệng, và thích đến mức quyết định bán thành viên nhỏ. Sau này ông thêm đường, nhưng vị ngọt mất sau một phút.

Ngày nay kẹo cao su là {4} vấn đề của các thành phố. Nó dính vào đường và giày, và gỡ nó tốn hơn nhiều so với làm ra nó. Singapore không cho các cửa hàng thông thường bán kẹo cao su {5} từ năm 1992. Một nhà thiết kế người Anh có ý khác: cô đặt những hộp hồng trên cột đèn, gom kẹo cũ và biến chúng thành – ủng cao su! Thomas Adams hẳn sẽ hài lòng.""")

reading = ("""Zebras are not horses in pyjamas. They have never really been tamed, although a rich Englishman once drove through London in a carriage pulled by four of them. But why do they have stripes?

For a hundred years people gave different answers. Some thought that the stripes hide a zebra in long grass. Others believed that a running group of zebras makes a lion feel dizzy, or that the black and white hair keeps the animal cool. There was only one difficulty: nobody had tested any of these ideas properly.

Then a team from California went to a farm in England where zebras and horses live side by side. They counted the flies that came near the animals. The same number of flies flew towards both, but far fewer landed on the zebras. Many of them flew straight past or crashed into them, as if they could not see where to stop. When the scientists put striped coats on the horses, the flies had the same trouble – except on the horses' heads, which were not covered.

This matters because in Africa certain flies carry deadly diseases, and zebras have very thin hair. In Japan farmers have already used the discovery. They painted white stripes on black cows, and the cows were bitten only half as often.""", [
 ask("What does the first paragraph tell us about zebras?", "They are difficult to train.|They are a kind of horse.|They live in London.|They like pulling carriages.", "Đọc đoạn 1.", "They have never really been tamed.", ("Zebras are not horses.", "Chỉ một lần có người dùng ngựa vằn kéo xe ở London.", "Bài không nói vậy."), "Đoạn 1 nói gì về ngựa vằn? – Khó thuần hóa."),
 ask("What was wrong with the old ideas about stripes?", "They had not been tested.|They were all the same.|They came from farmers.|They were about flies.", "Đọc cuối đoạn 2.", "nobody had tested any of these ideas properly.", ("different answers.", "Bài không nói vậy.", "Ý về ruồi là của nhóm California."), "Các ý kiến cũ có gì chưa ổn? – Chưa được kiểm chứng."),
 ask("What did the flies do near the zebras?", "They found it hard to land.|They stayed away completely.|They bit them more often.|They landed on their heads.", "Đọc đoạn 3.", "far fewer landed on the zebras.", ("The same number of flies flew towards both.", "Bài không nói vậy.", "Đó là đầu ngựa không được che."), "Ruồi làm gì khi gần ngựa vằn? – Khó đậu xuống."),
 ask("Why did the scientists put coats on horses?", "To see if stripes were the reason|To keep them warm|To make them look nice|To stop them from running", "Suy luận đoạn 3.", "Áo sọc trên ngựa cho kết quả giống ngựa vằn.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao mặc áo sọc cho ngựa? – Để xem có phải do sọc không."),
 ask("What did the Japanese farmers find?", "Painted cows were bitten less.|Black cows gave more milk.|Flies liked white paint.|Cows were afraid of stripes.", "Đọc câu cuối.", "the cows were bitten only half as often.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Nông dân Nhật phát hiện gì? – Bò được sơn sọc ít bị đốt hơn."),
], """Vì sao ngựa vằn có sọc: giả thuyết – thí nghiệm – ứng dụng.""",
"""Ngựa vằn không phải là ngựa mặc đồ ngủ. Chúng chưa bao giờ thật sự được thuần hóa, dù một người Anh giàu có từng đi khắp London trên cỗ xe do bốn con ngựa vằn kéo. Nhưng vì sao chúng có sọc?

Suốt một trăm năm người ta đưa ra nhiều câu trả lời. Có người nghĩ sọc giúp ngựa vằn ẩn mình trong cỏ cao. Người khác tin rằng cả đàn chạy sẽ làm sư tử hoa mắt, hoặc lông đen trắng giúp mát cơ thể. Chỉ có một khó khăn: chưa ai kiểm chứng các ý này đàng hoàng.

Rồi một nhóm từ California đến một trang trại ở Anh nơi ngựa vằn và ngựa sống cạnh nhau. Họ đếm số ruồi bay lại gần. Số ruồi bay đến hai loài như nhau, nhưng đậu lên ngựa vằn ít hơn nhiều. Nhiều con bay vụt qua hoặc đâm sầm vào, như thể không thấy phải dừng ở đâu. Khi các nhà khoa học mặc áo sọc cho ngựa, ruồi cũng gặp rắc rối như vậy – trừ phần đầu ngựa không được che.

Điều này quan trọng vì ở châu Phi có loài ruồi mang bệnh chết người, mà ngựa vằn lông rất mỏng. Ở Nhật nông dân đã dùng phát hiện này. Họ sơn sọc trắng lên bò đen, và bò bị đốt chỉ bằng một nửa.""")

rws = (
 rw("I have never visited Japan before.", "This is the first", "time {I have|that I have} {visited|ever visited|been to} Japan || time {that |}I have ever been to Japan", "This is the first time + hiện tại hoàn thành.", "never … before → the first time.", "Đây là lần đầu tôi đến Nhật."),
 rw("How long have your parents been married?", "When", "did your parents get married || did your parents marry", "When did + S + V?", "have been married → did get married.", "Bố mẹ bạn kết hôn khi nào?"),
 rw("I last ate in an Indian restaurant two years ago.", "It is two years", "since I last ate in an Indian restaurant || since I ate in an Indian restaurant || since the last time I ate in an Indian restaurant", "It is … since + quá khứ đơn.", "two years ago → It is two years since.", "Đã hai năm từ lần cuối tôi ăn ở nhà hàng Ấn Độ."),
 rw("John managed to complete the job on time.", "John succeeded", "in completing the job on time", "succeed in V-ing = manage to V.", "managed to → succeeded in.", "John đã hoàn thành công việc đúng hạn."),
 rw("Laura is too young to drive a car.", "Laura is not", "old enough to drive a car", "not old enough to V.", "too young → not old enough.", "Laura chưa đủ tuổi lái xe."),
 """• the first time. • When did … get married. • It is … since. • succeed in. • not old enough.""")

cues = (
 cu("The two brothers / have / a lot / common / although / they / live / different countries.", "The two brothers have a lot in common although they live in different countries || The two brothers have a lot in common, although they live in different countries", "have a lot in common.", "a lot in common although.", "Hai anh em có nhiều điểm chung dù sống ở hai nước khác nhau."),
 cu("There / be / no point / wait / any longer / because / the bus / leave.", "There is no point {in waiting|waiting} any longer because the bus {has left|has already left} || There was no point {in waiting|waiting} any longer because the bus {had left|had already left}", "no point in V-ing.", "no point in waiting … has left.", "Đợi nữa cũng vô ích vì xe đi rồi."),
 cu("The lesson / be / difficult / than / I / expect.", "The lesson {was|is} more difficult than {I expected|I had expected}", "So sánh hơn + than + mệnh đề.", "more difficult than I expected.", "Bài học khó hơn tôi tưởng."),
 cu("She / rather / stay up late / than / get up early.", "She would rather stay up late than get up early", "would rather V than V.", "would rather stay … than get.", "Cô ấy thà thức khuya còn hơn dậy sớm."),
 cu("A lot of plastic / throw / the sea / every day.", "A lot of plastic is thrown {into|in} the sea every day || A lot of plastic is being thrown {into|in} the sea every day", "Bị động hiện tại đơn; plastic không đếm được.", "is thrown into.", "Mỗi ngày rất nhiều nhựa bị đổ xuống biển."),
 """• a lot in common. • no point in. • more difficult than I expected. • would rather … than. • is thrown into.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
