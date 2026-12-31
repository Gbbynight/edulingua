from kit9 import *

mcq = ([
 mc(G, "So heavy ___ that four men could not lift it.", "was the box|the box was|was box|did the box be", "So + adj + be + S + that: đảo ngữ nhấn mạnh.", "→ So heavy was the box.", ("Thiếu đảo ngữ.", "Thiếu the.", "Không dùng did với be."), "Chiếc hộp nặng đến mức bốn người đàn ông không nhấc nổi."),
 mc(G, "It is important that every visitor ___ a helmet.", "wear|wearing|wore|to wear", "It is important that + S + V nguyên mẫu.", "→ every visitor wear.", ("Sau that + chủ ngữ cần động từ, không dùng V-ing.", "Không dùng quá khứ.", "Không dùng to V sau that + S."), "Điều quan trọng là khách nào cũng phải đội mũ bảo hộ."),
 mc(G, "He bought four old clocks, ___ works.", "none of which|none of them|none which|which none", "Mệnh đề quan hệ: none of which.", "Dấu phẩy, không có từ nối → which.", ("Thiếu từ nối.", "Thiếu of.", "Sai trật tự."), "Ông ấy mua bốn chiếc đồng hồ cũ, chẳng chiếc nào chạy."),
 mc(G, "Not having slept all night, ___ at my desk.", "I fell asleep|my eyes closed|the lesson was boring|it was hard to stay awake", "Chủ ngữ của mệnh đề chính phải là người không ngủ.", "→ I fell asleep.", ("my eyes không phải người thức đêm.", "the lesson không thức đêm.", "it không phải người thức đêm."), "Cả đêm không ngủ, tôi ngủ gục trên bàn."),
 mc(G, "I clearly remember ___ to turn left at the church.", "being told|to tell|telling to|to be told", "remember + V-ing (việc đã qua); bị động: being told.", "→ being told.", ("to tell: nhớ phải kể.", "Thừa to và sai nghĩa.", "remember to: nhớ phải làm."), "Tôi nhớ rõ là được dặn rẽ trái ở nhà thờ."),
 mc(G, "The bridge is reported ___ by last night's flood.", "to have been damaged|to be damaging|damaged it|to have damaged", "is reported + to have been V3 (việc trước đó, bị động).", "last night → to have been damaged.", ("Chủ động, sai nghĩa.", "Sai cấu trúc.", "Cầu bị hư hại, không gây hại."), "Có tin cây cầu đã bị hư hại do trận lũ đêm qua."),
 mc(V, "I could see a light, but I couldn't ___ out who was holding it.", "make|find it|bring|put", "make out: nhìn ra, phân biệt.", "→ make out who.", ("Thừa it.", "bring out: làm nổi bật, đưa ra.", "put out: dập tắt."), "Tôi thấy ánh đèn, nhưng không nhìn ra ai đang cầm nó."),
 mc(V, "The class has ___ enough money to buy a new projector.", "raised|risen|grown|lifted", "raise money: gây quỹ.", "→ raised enough money.", ("rise không có tân ngữ.", "grow: trồng.", "lift: nâng lên."), "Lớp đã quyên đủ tiền mua máy chiếu mới."),
 mc(V, "The mayor gave her a medal in ___ of her work with refugees.", "recognition|knowledge|memory|return", "in recognition of: để ghi nhận.", "medal → in recognition of.", ("knowledge: kiến thức.", "in memory of: để tưởng nhớ người đã mất.", "in return for, không đi với of."), "Thị trưởng trao huy chương cho bà để ghi nhận công việc giúp người tị nạn."),
 mc(V, "That old stamp isn't worthless at all. In fact, it's ___.", "priceless|valueless|penniless|cheap", "priceless: vô giá, cực quý.", "isn't worthless → priceless.", ("valueless: không có giá trị.", "penniless: không một xu dính túi.", "cheap: rẻ."), "Con tem cũ ấy không hề vô giá trị. Thực ra nó cực quý."),
 mc(V, "All the ___ for the trip have been made: tickets, rooms and food.", "arrangements|appointments|engagements|developments", "make arrangements for: thu xếp cho.", "for the trip → arrangements.", ("appointment: cuộc hẹn.", "engagement: sự đính hôn, hẹn trước.", "development: sự phát triển."), "Mọi việc thu xếp cho chuyến đi đã xong: vé, phòng và đồ ăn."),
 mc(C, "“I'm afraid I've missed the beginning of the meeting.” – “___”", "Never mind. We've only just started.|You're welcome.|Yes, please.|Not at all, thank you.", "Trấn an người khác: Never mind.", "Lỡ phần đầu → Never mind.", ("Đáp lại lời cảm ơn.", "Nhận lời mời.", "Lời từ chối hoặc đáp lại lời cảm ơn, không hợp tình huống."), "“Tiếc quá, mình lỡ mất phần đầu cuộc họp rồi.” – “Không sao. Bọn mình cũng vừa mới bắt đầu.”"),
], """• So heavy was …. • It is important that + S + V nguyên mẫu. • none of which. • Not having V3, + chủ ngữ là người làm. • remember being told. • is reported to have been V3. • make out; raise money; in recognition of; priceless; arrangements; Never mind.""")

wfs = ([
 fw("I ___ the last step and fell down the stairs. (JUDGE)", "misjudged", "judge → misjudge → misjudged: ước lượng sai.", "fell → quá khứ đơn.", "Tôi ước lượng sai bậc cuối và ngã cầu thang.", ["misjudge|ˌmɪsˈdʒʌdʒ|ước lượng sai"]),
 fw("Nurses often say that they are ___ for such hard work. (PAY)", "underpaid", "pay → underpaid: bị trả lương thấp.", "are + tính từ; for such hard work.", "Các y tá thường nói rằng họ bị trả lương quá thấp cho công việc vất vả như vậy.", ["underpaid|ˌʌndəˈpeɪd|bị trả lương thấp"]),
 fw("Nothing grows on that ___ island. It is all rock and ice. (HOSPITABLE)", "inhospitable", "hospitable → inhospitable: khắc nghiệt, khó sống.", "Trước island cần tính từ; toàn đá và băng → phủ định.", "Chẳng có gì mọc được trên hòn đảo khắc nghiệt ấy. Chỉ toàn đá và băng.", ["inhospitable|ˌɪnhɒˈspɪtəbl|khắc nghiệt"]),
 fw("We had a small ___ about who should pay. (AGREE)", "disagreement", "agree → agreement → disagreement: sự bất đồng.", "a small + danh từ.", "Chúng tôi có chút bất đồng về việc ai trả tiền.", ["disagreement|ˌdɪsəˈɡriːmənt|sự bất đồng"]),
 fw("Compared with last year, the summer has been ___ cool. (COMPARE)", "comparatively", "compare → comparative → comparatively: tương đối.", "Bổ nghĩa cho cool → trạng từ.", "So với năm ngoái, mùa hè này tương đối mát.", ["comparatively|kəmˈpærətɪvli|tương đối"]),
 fw("Never eat ___ chicken. It can make you very ill. (COOK)", "undercooked|uncooked", "cook → undercooked: chưa nấu chín.", "Trước chicken cần tính từ.", "Đừng bao giờ ăn thịt gà chưa chín. Nó có thể làm bạn ốm nặng.", ["undercooked|ˌʌndəˈkʊkt|chưa chín"]),
 fw("It is ___ to expect a small child to sit still for two hours. (REASON)", "unreasonable", "reason → reasonable → unreasonable: vô lí.", "It is + tính từ, nghĩa chê.", "Thật vô lí khi mong một đứa trẻ nhỏ ngồi yên hai tiếng.", ["unreasonable|ʌnˈriːznəbl|vô lí"]),
 fw("Her ___ to the school lasted forty years. (DEDICATE)", "dedication", "dedicate → dedication: sự cống hiến.", "Her + danh từ.", "Bà cống hiến cho ngôi trường suốt bốn mươi năm.", ["dedication|ˌdedɪˈkeɪʃn|sự cống hiến"]),
], """• misjudged. • underpaid, inhospitable, undercooked, unreasonable. • disagreement, dedication. • comparatively.""")

errors = ([
 fix("We stayed in a [ten-floors] hotel near the harbour.", "ten-floor|ten floor|ten-storey|ten-story|10-floor", "Số + danh từ số ít làm tính từ ghép.", "→ a ten-floor hotel.", "Chúng tôi ở một khách sạn mười tầng gần bến cảng."),
 fix("My aunt knows [to make] cheese from goat's milk.", "how to make", "know how to V: biết cách.", "→ knows how to make.", "Dì tôi biết cách làm phô mai từ sữa dê."),
 fix("Please write your answers in the space [provide].", "provided", "Rút gọn bị động → V3.", "= which is provided.", "Hãy viết câu trả lời vào chỗ cho sẵn."),
 fix("If you want to be on time, [one] must leave now.", "you", "Đại từ phải thống nhất: you … you.", "If you … → you.", "Muốn đúng giờ thì bạn phải đi ngay."),
 fix("The tickets were [so] cheap ones that we bought ten.", "such", "such + (adj) + danh từ + that.", "cheap ones là cụm danh từ → such.", "Vé rẻ đến mức chúng tôi mua mười chiếc."),
], """• a ten-floor hotel. • know how to V. • the space provided. • you … you. • such + adj + N.""")

preps = ([
 pp("The two sisters fell ___ over a red scarf and didn't speak for a week.", "out", "fall out: cãi nhau, giận nhau.", "→ fell out.", "Hai chị em giận nhau vì một chiếc khăn đỏ và cả tuần không nói chuyện."),
 pp("I'd like to thank you all ___ behalf of the whole team.", "on", "on behalf of: thay mặt.", "→ on behalf of.", "Thay mặt cả đội, tôi xin cảm ơn mọi người."),
 pp("The police are looking ___ the disappearance of three garden gnomes.", "into", "look into: điều tra.", "→ looking into.", "Cảnh sát đang điều tra vụ mất tích của ba chú lùn trang trí vườn."),
 pp("I have nothing in common ___ my cousin except our surname.", "with", "have nothing in common with.", "→ in common with.", "Tôi chẳng có điểm chung nào với anh họ ngoài cái họ."),
 pp("In terms ___ price, the second restaurant is better.", "of", "in terms of: xét về.", "→ In terms of.", "Xét về giá cả thì nhà hàng thứ hai tốt hơn."),
], """• fall out; on behalf of; look into; in common with; in terms of.""")

cl = ("Đọc bài về đồ hộp và cái mở hộp rồi chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Tins of food are such an ordinary thing that we hardly {1} them. Yet there is something very odd about their history. The tin was invented in 1810. The first proper tin opener did not appear {2} the 1850s. For more than forty years, people were able to buy food in a strong metal box, but nobody had thought about {3} to get it out.

The first tins were made for sailors and soldiers, who needed food that would not go {4} on a long journey. They were thick, heavy and expensive. Early instructions told people {5} the top with a hammer and a chisel. Soldiers used knives, and sometimes they even shot at {6} dinner.

Later the metal became thinner, and that is what made an opener possible. The {7} kind looked like a small sword, and it was rather dangerous. In some shops the assistant opened the tin for you before you took it home.

It is easy to laugh, but I think that we do the same today. Last week I bought a new pair of scissors. They came in a hard plastic packet, and on the back it said, “{8} carefully with scissors.\"""",
[
 ("notice|remark on it|look|watch at", "notice something: để ý thấy.", "→ hardly notice them.", ("Thừa it.", "look at them.", "watch không đi với at.")),
 ("until|since|by|for", "not … until: mãi đến.", "did not appear until the 1850s.", ("since đi với hiện tại hoàn thành.", "by: trước hoặc vào lúc, không đi với did not như vậy.", "for + khoảng thời gian.")),
 ("how|what|which|that", "how to V: cách làm gì.", "→ how to get it out.", ("what to + V thiếu tân ngữ.", "which to: chọn cái nào.", "that không đi với to V.")),
 ("bad|badly|worse of|off with", "go bad: bị hỏng, thiu.", "food → go bad.", ("go + tính từ, không dùng trạng từ.", "Sai cấu trúc.", "go off with: lấy trộm, bỏ đi với.")),
 ("to cut|cut|cutting|to cutting", "tell somebody to V.", "→ told people to cut.", ("Thiếu to.", "Không dùng V-ing.", "Không dùng to V-ing.")),
 ("their|its|there|them", "their: của những người lính.", "Soldiers … their dinner.", ("its dùng cho vật số ít.", "there: ở đó.", "them là tân ngữ.")),
 ("earliest|earliness|earlier than|most early", "the + so sánh nhất: loại đầu tiên.", "→ The earliest kind.", ("Danh từ, không bổ nghĩa cho kind.", "Không có vế so sánh.", "early → earliest.")),
 ("Open|Opened|Opening|To opening", "Câu hướng dẫn: mệnh lệnh V.", "→ Open carefully with scissors.", ("V3 không ra mệnh lệnh.", "V-ing không ra mệnh lệnh.", "Sai cấu trúc.")),
],
"""• notice; not … until; how to; go bad; tell somebody to V; their; the earliest; mệnh lệnh: Open.""",
"""{1}Đồ hộp bình thường đến mức chúng ta hầu như chẳng để ý tới. Vậy mà lịch sử của chúng có một điều rất lạ. Hộp thiếc được phát minh năm 1810. {2}Mãi đến những năm 1850, cái mở hộp đúng nghĩa đầu tiên mới xuất hiện. {3}Suốt hơn bốn mươi năm, người ta mua được thức ăn đựng trong một chiếc hộp kim loại chắc chắn, nhưng chưa ai nghĩ tới cách lấy nó ra.

{4}Những hộp đầu tiên được làm cho thủy thủ và binh lính, những người cần thức ăn không bị hỏng trên chuyến đi dài. Chúng dày, nặng và đắt. {5}Hướng dẫn thời đầu bảo người ta cắt nắp hộp bằng búa và đục. {6}Lính thì dùng dao, và đôi khi họ còn bắn vào bữa tối của mình.

Về sau, kim loại mỏng hơn, và nhờ vậy mới có thể làm ra cái mở hộp. {7}Loại đầu tiên trông như một thanh kiếm nhỏ và khá nguy hiểm. Ở một số cửa hàng, người bán mở hộp cho bạn trước khi bạn mang về.

Cười thì dễ, nhưng tôi nghĩ ngày nay chúng ta cũng vậy thôi. Tuần trước tôi mua một chiếc kéo mới. {8}Nó nằm trong một vỏ nhựa cứng, và mặt sau ghi: “Hãy mở cẩn thận bằng kéo.\"""")

reading = ("Đọc bài về một người thợ may và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Mr Phuc has been making coats in the same narrow shop for fifty-one years, and he has a problem that few businessmen would complain about. His coats do not wear out.

He keeps a book in which every coat has its own page. There is the name of the customer, a small piece of the cloth, and the date. He turned the pages for me with one finger. Coat number 212 was made in 1979 for a teacher. In 1998 the teacher's son brought it back to have the sleeves made longer. In 2015 the grandson came in, wearing it, to ask for a new button. Three men have worn one coat, and in forty-odd years Mr Phuc has been paid for one coat, two sleeves and a button.

His nephew, who studied business, has tried to explain to him what is wrong with this. Other shops sell a jacket that falls to pieces after two winters, and then they sell another. The cloth is thinner, the price is lower, and the customers come back. "You are a very good tailor and a very bad shopkeeper," the nephew told him. Mr Phuc replied that both things were true and went on sewing.

For a time it seemed that the nephew would be right. Around the year 2000 three other tailors in the street closed, and there were months when nobody came through Mr Phuc's door except the postman. He mended curtains. He made a coat for a dog.

What saved him was something that he had never thought of as advertising. People began to talk about old clothes, about rubbish, about buying less. A young woman wrote on the Internet about coat number 212. Now there is a waiting list of eight months, and most of the names on it belong to people under thirty. The nephew has suggested higher prices. Mr Phuc has agreed to a small change: he now sews two extra buttons inside every coat, so that nobody will have to come back for one.""",
[
 ask("What is unusual about Mr Phuc's problem?", "It comes from doing his work too well.|It has made him ill.|Only his nephew knows about it.|It began when he was a child.", "Suy luận: áo quá bền nên khách không phải mua lại.", "“His coats do not wear out.”", ("Bài không nói ông ốm.", "Ông kể cho người viết nghe.", "Bài không nói vậy."), "Vấn đề của ông Phúc có gì lạ? – Nó đến từ việc ông làm quá tốt."),
 ask("What does the story of coat number 212 show?", "One coat can serve a family for many years.|Teachers don't take care of clothes.|Old coats are expensive to repair.|Young people don't like old clothes.", "Tìm ý: “Three men have worn one coat”.", "Ba thế hệ mặc chung một chiếc áo.", ("Chiếc áo còn tốt.", "Chỉ tốn tiền tay áo và cúc.", "Người cháu vẫn mặc nó."), "Câu chuyện áo số 212 cho thấy gì? – Một chiếc áo dùng được cho cả gia đình nhiều năm."),
 ask("What does the nephew think his uncle should do?", "Sell cheaper coats that don't last|Move to a bigger shop|Stop mending old coats for free|Study business", "Tìm ý: “falls to pieces after two winters, and then they sell another”.", "Cháu lấy các cửa hàng khác làm ví dụ.", ("Bài không nhắc tới việc chuyển cửa hàng.", "Bài không nói ông sửa miễn phí.", "Chính người cháu học kinh doanh."), "Người cháu nghĩ ông nên làm gì? – Bán áo rẻ hơn, không bền."),
 ask("How did the business improve?", "A customer's story became known online.|He paid for advertisements.|Other tailors helped him.|He began making coats for dogs.", "Tìm ý: “A young woman wrote on the Internet about coat number 212.”", "Câu chuyện trên mạng thu hút khách trẻ.", ("Ông chưa từng coi đó là quảng cáo.", "Ba thợ may khác đã đóng cửa.", "Đó là lúc khó khăn nhất."), "Việc kinh doanh khá lên nhờ đâu? – Một câu chuyện được lan truyền trên mạng."),
 ask("What does Mr Phuc's “small change” tell us about him?", "He still cares more about quality than money.|He has followed his nephew's advice.|He is tired of his customers.|He wants to sell more buttons.", "Suy luận: ông khâu sẵn cúc dự phòng để khách khỏi quay lại.", "Ông lại làm điều khiến khách ít phải quay lại hơn.", ("Người cháu đề nghị tăng giá.", "Bài không nói vậy.", "Cúc được khâu sẵn trong áo."), "“Thay đổi nhỏ” cho biết gì về ông Phúc? – Ông vẫn coi trọng chất lượng hơn tiền."),
], """• wear out: sờn, hỏng. • cloth: vải. • sleeve: tay áo. • nephew: cháu trai. • tailor: thợ may. • mend: sửa, vá. • waiting list: danh sách chờ.
Mẹo làm bài: khi câu hỏi hỏi về tính cách, hãy tìm hành động của nhân vật ở cuối bài.""",
"""Ông Phúc đã may áo khoác trong cùng một cửa hàng chật hẹp suốt năm mươi mốt năm, và ông có một vấn đề mà ít nhà buôn nào phàn nàn. Áo của ông không hỏng.

Ông giữ một cuốn sổ, trong đó mỗi chiếc áo có một trang riêng. Có tên khách, một mẩu vải nhỏ và ngày tháng. Ông lật các trang cho tôi xem bằng một ngón tay. Áo số 212 được may năm 1979 cho một thầy giáo. Năm 1998, con trai thầy mang tới nhờ nới dài tay áo. Năm 2015, người cháu bước vào, đang mặc chính chiếc áo ấy, để xin một chiếc cúc mới. Ba người đàn ông đã mặc một chiếc áo, và trong hơn bốn mươi năm ông Phúc được trả tiền cho một cái áo, hai ống tay và một chiếc cúc.

Cháu trai ông, người học kinh doanh, đã cố giải thích cho ông điều này sai ở đâu. Các cửa hàng khác bán một chiếc áo rách tả tơi sau hai mùa đông, rồi lại bán chiếc khác. Vải mỏng hơn, giá thấp hơn, và khách quay lại. "Bác là thợ may rất giỏi và là chủ cửa hàng rất tồi," người cháu bảo. Ông Phúc đáp rằng cả hai điều đều đúng rồi khâu tiếp.

Có một thời gian, dường như người cháu nói đúng. Khoảng năm 2000, ba thợ may khác trong phố đóng cửa, và có những tháng chẳng ai bước qua cửa nhà ông Phúc ngoài bác đưa thư. Ông vá rèm. Ông may áo khoác cho một con chó.

Thứ cứu ông là điều ông chưa từng coi là quảng cáo. Mọi người bắt đầu nói về quần áo cũ, về rác thải, về việc mua ít đi. Một cô gái trẻ viết trên mạng về áo số 212. Giờ có một danh sách chờ tám tháng, và phần lớn tên trong đó là của người dưới ba mươi tuổi. Người cháu đề nghị tăng giá. Ông Phúc đồng ý một thay đổi nhỏ: giờ ông khâu thêm hai chiếc cúc bên trong mỗi áo, để không ai phải quay lại chỉ vì một chiếc cúc.""")

op = ("Đọc bài về chiếc nhẫn bị kẹt và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My sister Vy cannot leave things alone. Last Friday she found our mother's wedding ring next to the sink and tried it {1}. It went on easily. It did not come {2}.

She used soap. She used butter. Dad said that he had read about a trick {3} a piece of string, so they tried that too, and in the end there was butter on the string, the floor and the cat. {4} this time her finger was as red as a tomato.

At last she had {5} choice. She went to the fire station with her hand in the air. The firemen were very kind. They told her that it happened about {6} a week, and one of them cut the ring with a tiny saw. It was over very quickly: the whole thing took {7} than a minute.

Vy cried all the way home. But when Mum saw the broken ring, she only laughed. “It hasn't fitted me {8} you were born,” she said. “Now I can have a bigger one.\"""",
[
 ("on", "try on: đeo thử, mặc thử.", "→ tried it on."),
 ("off", "come off: tuột ra.", "Ngược với went on → come off."),
 ("with|using", "a trick with: mẹo dùng cái gì.", "→ a trick with a piece of string."),
 ("By", "By this time: đến lúc này.", "→ By this time."),
 ("no|little", "have no choice: không còn lựa chọn.", "→ had no choice."),
 ("once|twice", "once a week: mỗi tuần một lần.", "about once a week."),
 ("less", "less than a minute: chưa đến một phút.", "tiny saw, rất nhanh → less."),
 ("since", "Hiện tại hoàn thành + since + mốc.", "→ since you were born."),
],
"""• try on; come off; a trick with; by this time; no choice; once a week; less than; since.""",
"""Chị Vy tôi không bao giờ để yên đồ đạc. {1}Thứ Sáu vừa rồi, chị thấy nhẫn cưới của mẹ cạnh bồn rửa và đeo thử. Nó vào dễ dàng. {2}Nó không chịu ra.

Chị dùng xà phòng. Chị dùng bơ. {3}Bố nói bố từng đọc về một mẹo dùng sợi dây, nên họ thử cả cách đó, và rốt cuộc bơ dính trên dây, trên sàn và cả trên con mèo. {4}Đến lúc này, ngón tay chị đỏ như quả cà chua.

{5}Cuối cùng chị không còn lựa chọn nào khác. Chị tới trạm cứu hỏa, tay giơ lên trời. Các chú lính cứu hỏa rất tử tế. {6}Các chú bảo chuyện này xảy ra khoảng mỗi tuần một lần, và một chú cắt chiếc nhẫn bằng chiếc cưa tí hon. {7}Mọi việc xong rất nhanh: chưa mất đến một phút.

Vy khóc suốt đường về. Nhưng khi thấy chiếc nhẫn gãy, mẹ chỉ cười. {8}“Từ khi con ra đời mẹ có đeo vừa nó nữa đâu,” mẹ nói. “Giờ thì mẹ được mua chiếc to hơn.\"""")

rws = ([
 re_("They are making us clean the whole gym. → We are being ___ the whole gym.", ["made to clean"], "Bị động: be made to V.", "→ made to clean.", "Chúng tôi đang bị bắt dọn cả phòng tập."),
 re_("He didn't remember the cake until he smelled the smoke. → Not until he smelled the smoke ___ the cake.", ["did he remember"], "Not until … + đảo ngữ.", "→ did he remember.", "Mãi đến khi ngửi thấy mùi khói cậu ấy mới nhớ ra chiếc bánh."),
 re_("This is the funniest letter I have ever read. → Never before ___ such a funny letter.", ["have I read"], "Never before + đảo ngữ.", "→ have I read.", "Tôi chưa từng đọc lá thư nào buồn cười như thế."),
 re_("“Did you lock the shed yesterday?” Dad asked me. → Dad asked me ___ the shed the day before.", ["if I had locked", "whether I had locked"], "Câu hỏi gián tiếp: if/whether + lùi thì.", "Did you lock → had locked.", "Bố hỏi tôi hôm trước có khóa nhà kho không."),
 re_("No matter how hard he pushed, the piano didn't move. → However ___, the piano didn't move.", ["hard he pushed"], "However + adv + S + V.", "→ hard he pushed.", "Dù anh ấy đẩy mạnh thế nào, cây đàn piano vẫn không nhúc nhích."),
 re_("The fog made it impossible for the ship to leave. → The ship ___ because of the fog.", ["couldn't leave", "could not leave", "wasn't able to leave", "was not able to leave", "was unable to leave"], "make it impossible for … = couldn't.", "→ couldn't leave.", "Con tàu không thể rời bến vì sương mù."),
], """• be made to V. • Not until … did he. • Never before have I. • asked if + lùi thì. • However hard. • couldn't … because of.""")

kws = ([
 key("I thought that the museum was free. (IMPRESSION) → I was ___ the museum was free.", ["under the impression that", "under the impression"], "under the impression that: cứ tưởng rằng.", "→ under the impression that.", "Tôi cứ tưởng bảo tàng miễn phí."),
 key("We must decide about the colour today. (DECISION) → We must ___ about the colour today.", ["make a decision", "arrive at a decision", "take a decision", "make our decision", "come to a decision", "reach a decision"], "make a decision about: quyết định về.", "→ make a decision.", "Hôm nay chúng ta phải quyết định về màu sắc."),
 key("Huy managed to repair the kite. (SUCCEEDED) → Huy ___ the kite.", ["succeeded in repairing"], "succeed in V-ing.", "managed to → succeeded in.", "Huy đã sửa được con diều."),
 key("My two uncles are completely different. (COMMON) → My two uncles have ___.", ["nothing in common", "nothing at all in common", "absolutely nothing in common"], "have nothing in common: không có điểm chung.", "→ nothing in common.", "Hai người chú của tôi chẳng có điểm gì chung."),
 key("The council is investigating the accident. (LOOKED) → The accident is ___ by the council.", ["being looked into"], "look into: điều tra; bị động tiếp diễn.", "→ being looked into.", "Vụ tai nạn đang được hội đồng điều tra."),
], """• under the impression that. • make a decision about. • succeed in V-ing. • nothing in common. • be looked into.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn trên đài với Ben, hiện làm việc ở sở thú, về những công việc đầu tiên của anh. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Presenter: Ben, you look after elephants now. But what was your first job?
Ben: When I left school, I worked in a shoe shop. I wanted to be a waiter, but nobody would have me.
Presenter: And did you like the shop?
Ben: The people were nice, and the money wasn't bad. But on most days we had three customers. I used to count the boxes to stay awake.
Presenter: So how did you get into the zoo?
Ben: My aunt saw a notice in a newspaper. She cut it out and put it in my lunch box. She said, they need somebody strong who doesn't mind bad smells.
Presenter: Did you think that you'd get the job?
Ben: Not at all! I'd never even had a cat. But at the interview an elephant took my hat and ate it, and I laughed. They said that the last three people had run away.
Presenter: Was it difficult at first?
Ben: The work was fine. The worst thing was the hours. I had to be there at five in the morning. I bought two alarm clocks.
Presenter: And do you still wear a hat?
Ben: Yes, but I take a spare one with me.""",
[
 lq("What was Ben's first job?", "He sold shoes.|He was a waiter.|He worked for a newspaper.|He looked after cats.", "“I worked in a shoe shop.”", ("Anh muốn làm phục vụ nhưng không ai nhận.", "Mẩu tin tuyển người nằm trên báo.", "“I'd never even had a cat.”"), "Công việc đầu tiên của Ben là gì? – Bán giày."),
 lq("What was wrong with the first job?", "There wasn't enough to do.|The pay was too low.|The people were unfriendly.|The boxes were heavy.", "“on most days we had three customers”", ("“the money wasn't bad”", "“The people were nice”", "Anh chỉ đếm hộp cho khỏi buồn ngủ."), "Công việc đầu tiên có gì không ổn? – Không đủ việc để làm."),
 lq("How did Ben's aunt help him?", "She told him about the job.|She worked at the zoo.|She went to the interview with him.|She bought him a hat.", "“My aunt saw a notice in a newspaper.”", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Dì giúp Ben thế nào? – Báo cho anh biết có việc đó."),
 lq("Why did Ben get the job at the zoo?", "He stayed calm with the elephant.|He knew a lot about animals.|He was the only person who came.|He was very strong.", "“an elephant took my hat and ate it, and I laughed”", ("Anh chưa từng nuôi con vật nào.", "Ba người trước đã bỏ chạy.", "Đó là lời dì nói về yêu cầu công việc."), "Vì sao Ben được nhận vào sở thú? – Anh bình tĩnh trước con voi."),
 lq("What did Ben find hard at the zoo?", "Starting work early|The bad smells|Living away from home|Feeding the elephants", "“The worst thing was the hours. I had to be there at five in the morning.”", ("Bài không nói anh khó chịu vì mùi.", "Bài không nhắc tới.", "“The work was fine.”"), "Ben thấy điều gì khó ở sở thú? – Phải đi làm sớm."),
], """• notice: mẩu tin tuyển người. • mind: phiền, ngại. • interview: buổi phỏng vấn. • run away: bỏ chạy. • spare: dự phòng.
Mẹo làm bài: người nói thường nêu điểm tốt trước rồi mới tới điểm chưa tốt sau từ But.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một phụ nữ gọi điện tới xưởng sửa xe vì xe bị hỏng dọc đường. Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Man: Speedy Garage, good evening.
Grace: Oh, good evening. My car's stopped, and it won't start again.
Man: Don't worry. What's your name, please?
Grace: Grace Porter. That's P, O, R, T, E, R.
Man: And where are you, Mrs Porter?
Grace: I'm on the road to Milford, just past the old bridge.
Man: What kind of car is it?
Grace: It's green.
Man: I mean the make, madam. Never mind. What happened?
Grace: There was a terrible noise, and then I saw smoke. I think it's the engine.
Man: Are you in a safe place?
Grace: Yes. I'm sitting in a field with a very friendly horse.
Man: Good. Somebody will be with you in forty minutes. Have you got a phone number?
Grace: Yes. It's five five two, eight oh nine.
Man: And how will you be paying?
Grace: By card. Will it be expensive?
Man: It's seventy pounds for coming out in the evening.
Grace: Oh dear. How much is the horse?""",
[
 ln("Name: Grace ___", "Porter", "“P, O, R, T, E, R”", "Tên: Grace Porter."),
 ln("Place: on the Milford road, just past the old ___", "bridge", "“just past the old bridge”", "Vị trí: trên đường đi Milford, vừa qua cây cầu cũ."),
 ln("Problem: a loud noise and ___", "smoke", "“There was a terrible noise, and then I saw smoke.”", "Sự cố: tiếng động lớn và khói."),
 ln("Help will arrive in ___ minutes.", "40|forty", "“Somebody will be with you in forty minutes.”", "Người giúp sẽ tới sau 40 phút."),
 ln("Phone: 552 ___", "809|8 0 9|eight oh nine|eight zero nine", "“five five two, eight oh nine”", "Điện thoại: 552 809."),
 ln("Evening price: £___", "70|seventy", "“It's seventy pounds for coming out in the evening.”", "Giá buổi tối: 70 bảng."),
], """• garage: xưởng sửa xe. • make: hãng xe. • engine: động cơ. • field: cánh đồng. • oh: số 0 khi đọc số điện thoại.
Mẹo làm bài: trong số điện thoại, “oh” là số 0.""")

build(48, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
