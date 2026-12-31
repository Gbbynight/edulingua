from kit8 import *

mcq = (
 mc(G, "The grass is too long. It needs ___.", "cutting|to cut|cut|being cut", "need + V-ing (nghĩa bị động) = need to be V3.", "It needs cutting.", ("Nghĩa chủ động.", "Cần V-ing.", "Không dùng being."), "Cỏ dài quá rồi. Cần phải cắt."),
 mc(G, "You ___ tell anyone about the surprise party. It's a secret!", "mustn't|needn't|don't have to|couldn't", "mustn't: không được phép.", "a secret → mustn't.", ("needn't: không cần.", "Không cần, sai nghĩa.", "Sai nghĩa."), "Bạn không được kể với ai về bữa tiệc bất ngờ. Bí mật đấy!"),
 mc(G, "It's high time the children ___ to bed.", "went|go|going|to go", "It's high time + S + quá khứ đơn.", "the children went.", ("Cần quá khứ đơn.", "Cần quá khứ đơn.", "Chỉ dùng: time for sb to V."), "Đã đến lúc bọn trẻ phải đi ngủ."),
 mc(G, "You've never been to Sa Pa, ___?", "have you|haven't you|did you|are you", "never mang nghĩa phủ định → đuôi khẳng định.", "have never → have you.", ("Vế trước đã phủ định.", "Sai trợ động từ.", "Sai trợ động từ."), "Bạn chưa bao giờ đến Sa Pa, phải không?"),
 mc(G, "I have a ___ sister who can already play chess.", "seven-year-old|seven-years-old|seven years old|seventh-year-old", "Tính từ ghép: không thêm s.", "a seven-year-old sister.", ("Thừa s.", "Dùng sau be.", "Dùng số đếm."), "Mình có em gái bảy tuổi đã biết chơi cờ."),
 mc(G, "Now we're all wet. You ___ the umbrellas with you.", "should have brought|should bring|must bring|have to bring", "should have V3: đáng lẽ nên.", "Đã ướt → chuyện quá khứ.", ("Hiện tại/tương lai.", "Hiện tại/tương lai.", "Hiện tại/tương lai."), "Giờ ướt hết rồi. Đáng lẽ bạn nên mang ô."),
 mc(G, "It was a ___ ceremony. Everything went smoothly.", "well-prepared|good-prepared|well-preparing|preparing-well", "well + V3: tính từ ghép bị động.", "được chuẩn bị tốt.", ("Dùng trạng từ well.", "Nghĩa chủ động.", "Sai trật tự."), "Đó là buổi lễ được chuẩn bị kĩ. Mọi việc suôn sẻ."),
 mc(G, "My mother gave me some advice ___ save water.", "on how to|about how|how to|for to", "advice on how to V.", "advice on how to save.", ("Thiếu to.", "Thiếu on.", "Sai cấu trúc."), "Mẹ khuyên tôi cách tiết kiệm nước."),
 mc(V, "Cut the cake into eight ___ pieces so that nobody complains.", "equal|alike|same|similarly", "equal: bằng nhau.", "eight equal pieces.", ("alike đứng sau động từ.", "same cần the.", "Cần tính từ."), "Cắt bánh thành tám miếng bằng nhau để không ai phàn nàn."),
 mc(C, "“Turn the volume down, ___?” – “Sorry, Dad.”", "will you|do you|aren't you|shall we", "Câu mệnh lệnh + will you?", "Turn …, will you?", ("Sai câu hỏi đuôi.", "Sai câu hỏi đuôi.", "Dùng cho Let's."), "“Vặn nhỏ tiếng lại nhé?” – “Con xin lỗi bố.”"),
 """• need V-ing. • mustn't. • It's high time S + quá khứ. • seven-year-old. • should have V3. • advice on how to. • Mệnh lệnh, will you?""")

verbs = (
 vb("We'll go out as soon as it ___ (stop) raining.", "stops || has stopped", "as soon as + hiện tại đơn/hoàn thành.", "will → stops.", "Chúng ta sẽ ra ngoài ngay khi tạnh mưa."),
 vb("I object to ___ (treat) like a child.", "being treated", "object to being V3: phản đối bị.", "being treated.", "Tôi phản đối việc bị đối xử như trẻ con."),
 vb("My dog, as well as my two cats, ___ (eat) twice a day.", "eats", "A as well as B: động từ theo A.", "My dog → eats.", "Con chó của tôi, cũng như hai con mèo, ăn hai lần một ngày."),
 vb("The floods ___ (destroy) three bridges since last week.", "have destroyed", "since → hiện tại hoàn thành.", "since last week → have destroyed.", "Lũ đã phá hủy ba cây cầu từ tuần trước."),
 vb("When I ___ (open) the box, I found an old gold ring.", "opened", "Hai hành động liên tiếp: quá khứ đơn.", "opened … found.", "Khi mở hộp ra, tôi thấy chiếc nhẫn vàng cũ."),
 """• as soon as. • object to being V3. • A as well as B theo A. • since. • when + quá khứ đơn.""")

wfs = (
 fw("After many failures, Edison finally ___ in making a light bulb that lasted. (SUCCESS)", "succeeded", "success → succeed in: thành công.", "Chủ ngữ + động từ quá khứ.", "Sau nhiều thất bại, Edison cuối cùng làm được bóng đèn bền.", ["succeed|səkˈsiːd|thành công"]),
 fw("I admire her ___ to stay calm in an emergency. (ABLE)", "ability", "able → ability: khả năng.", "her + danh từ + to V.", "Tôi khâm phục khả năng giữ bình tĩnh của cô ấy khi khẩn cấp.", ["ability|əˈbɪləti|khả năng"]),
 fw("Everyone loves Uncle Ba because of his ___. (GENEROUS)", "generosity", "generous → generosity: lòng rộng lượng.", "his + danh từ.", "Ai cũng quý chú Ba vì chú rộng lượng.", ["generosity|ˌdʒenəˈrɒsəti|sự hào phóng"]),
 fw("Television has increased the ___ of many sports. (POPULAR)", "popularity", "popular → popularity: sự phổ biến.", "the + danh từ + of.", "Truyền hình làm nhiều môn thể thao phổ biến hơn.", ["popularity|ˌpɒpjuˈlærəti|sự phổ biến"]),
 fw("Viet Nam declared its ___ on 2 September 1945. (DEPEND)", "independence", "depend → independence: độc lập.", "its + danh từ.", "Việt Nam tuyên bố độc lập ngày 2 tháng 9 năm 1945.", ["independence|ˌɪndɪˈpendəns|sự độc lập"]),
 """• succeed. • ability. • generosity. • popularity. • independence.""")

errors = (
 fix("Summer is the [better] season of all.", "best", "of all → so sánh nhất.", "better → best.", "Mùa hè là mùa đẹp nhất."),
 fix("In summer the sun rises [early] than in winter.", "earlier", "than → so sánh hơn.", "early → earlier.", "Mùa hè mặt trời mọc sớm hơn mùa đông."),
 fix("Many people spend their holidays [in] the seaside.", "at|by", "at the seaside.", "in → at.", "Nhiều người đi nghỉ ở bờ biển."),
 fix("The children enjoy [to build] castles in the sand.", "building", "enjoy + V-ing.", "to build → building.", "Trẻ em thích xây lâu đài cát."),
 fix("Hurry up! We haven't got [some] time to lose.", "any|much", "Câu phủ định → any.", "some → any.", "Nhanh lên! Ta không còn thời gian để phí đâu."),
 """• the best of all. • earlier than. • at the seaside. • enjoy V-ing. • not any.""")

preps = (
 pp("We've run ___ of sugar. Could you buy some?", "out", "run out of: hết.", "run out of sugar.", "Nhà hết đường rồi. Bạn mua giúp nhé?"),
 pp("My uncle has been out ___ work for two years.", "of", "out of work: thất nghiệp.", "Cụm out of work.", "Chú tôi thất nghiệp hai năm nay."),
 pp("She puts ___ a little money every month for her studies.", "aside|away|by", "put aside: để dành.", "put aside money.", "Mỗi tháng cô ấy để dành một ít tiền cho việc học."),
 pp("He believed ___ himself and never gave up.", "in", "believe in: tin vào.", "believed + in.", "Anh ấy tin vào bản thân và không bao giờ bỏ cuộc."),
 pp("The box is made ___ wood, and you can still see the rings of the tree.", "of|from", "made of: làm bằng (còn nhận ra chất liệu).", "wood vẫn thấy vân → of.", "Chiếc hộp làm bằng gỗ, vẫn còn thấy vân cây."),
 """• run out of. • out of work. • put aside. • believe in. • made of.""")

cl = ("""Would you like to start a business before you finish school? Lots of teenagers dream {1} it, and some actually do it.

Minh Khoi, a student from Can Tho, was fourteen when he noticed that his classmates always lost their pens. He bought a hundred cheap ones, tied a bright ribbon round each and wrote the owner's name on it. He was not sure that anybody would buy them, {2} he sold the first twenty in one break.

Then he made a mistake. He spent all the money he had earned on new stock and did not put {3} aside. When the school holidays came, nobody needed pens, and he was {4} with two boxes under his bed.

“That was my best lesson,” he says. “Now I always ask myself two questions: Who needs this? And what will happen {5} nobody does?” Today he runs a small online shop, and part of the money pays for his English course.""", [
 ("of|about", "dream of/about: mơ về.", "dream of it."),
 ("but|yet", "but: nhưng.", "không chắc nhưng đã bán được."),
 ("anything|any|some|much|money", "not … anything.", "did not put anything aside."),
 ("left|stuck", "be left with: còn lại.", "was left with two boxes."),
 ("if|when", "if: nếu.", "what will happen if."),
], """• dream of. • but. • not … anything. • be left with. • if.""",
"""Bạn có muốn kinh doanh trước khi học xong phổ thông không? Rất nhiều thiếu niên mơ {1} về điều đó, và một số thật sự làm được.

Minh Khôi, học sinh ở Cần Thơ, mười bốn tuổi khi nhận ra bạn cùng lớp lúc nào cũng mất bút. Cậu mua một trăm cây bút rẻ, buộc ruy băng sáng màu quanh từng cây và viết tên chủ lên. Cậu không chắc có ai mua, {2} nhưng chỉ trong một giờ ra chơi đã bán hai mươi cây đầu tiên.

Rồi cậu mắc sai lầm. Cậu dùng hết tiền kiếm được mua hàng mới mà không để dành {3} chút nào. Khi nghỉ hè đến, không ai cần bút, và cậu {4} còn lại hai thùng dưới gầm giường.

“Đó là bài học hay nhất của mình,” cậu nói. “Giờ mình luôn tự hỏi hai câu: Ai cần thứ này? Và chuyện gì sẽ xảy ra {5} nếu chẳng ai cần?” Ngày nay cậu có một cửa hàng nhỏ trên mạng, và một phần tiền dùng để đóng học phí tiếng Anh.""")

reading = ("""On 20 July 1969, six hundred million people watched on television as Neil Armstrong stepped onto the moon. Few of them had ever heard of Katherine Johnson, but without her he might not have got there.

Katherine was born in 1918 in a small American town. She loved counting. She counted the steps to church and the plates on the table. The school in her town did not accept black children after the age of thirteen, so her father moved the family 200 kilometres so that she could go on studying. She finished university at eighteen.

In 1953 she got a job at a research centre that later became part of NASA. The women there were called “computers”, because they did the calculations that machines do now. Black women had to work in a separate room and use a separate toilet. Katherine did not complain; she simply went to the meetings where only men had been before. “Is there a law against it?” she asked. There wasn't.

When the first electronic computers arrived, the astronaut John Glenn did not trust them. Before his flight in 1962 he said, “Get the girl to check the numbers. If she says they're good, then I'm ready to go.” The “girl” was forty-three. She worked for a day and a half. The numbers were good.

In 2015, when she was ninety-seven, President Obama gave her the highest medal for civilians in the country.""", [
 ask("Why did Katherine's family move?", "So that she could continue school|Because her father lost his job|To be near the research centre|Because the church was closed", "Đọc đoạn 2.", "so that she could go on studying.", ("Bài không nói vậy.", "Cô vào trung tâm nghiên cứu nhiều năm sau.", "Bài không nói vậy."), "Vì sao gia đình Katherine chuyển đi? – Để cô học tiếp."),
 ask("Why were the women called “computers”?", "They did calculations.|They repaired machines.|They sold computers.|They never spoke.", "Đọc đoạn 3.", "they did the calculations that machines do now.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao gọi họ là “máy tính”? – Họ làm các phép tính."),
 ask("What did Katherine do about the meetings?", "She started to attend them.|She wrote a law about them.|She asked John Glenn to go.|She refused to go.", "Đọc cuối đoạn 3.", "she simply went to the meetings where only men had been before.", ("Bài không nói vậy.", "Bài không nói vậy.", "Ngược lại."), "Katherine làm gì với các cuộc họp? – Bà bắt đầu dự họp."),
 ask("What did John Glenn think of the electronic computers?", "He wasn't sure they were right.|He thought they were too slow.|He used them at home.|He wanted more of them.", "Đọc đoạn 4.", "John Glenn did not trust them.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "John Glenn nghĩ gì về máy tính điện tử? – Không tin tưởng."),
 ask("Which word best describes Katherine?", "Determined|Shy|Careless|Selfish", "Suy từ cả bài.", "Bà học tiếp, tự đi họp, tính toán chính xác.", ("Bà dám dự họp với nam giới.", "Tính toán chính xác.", "Bài không nói vậy."), "Từ nào tả đúng nhất về Katherine? – Quyết tâm."),
], """Chân dung nhà toán học Katherine Johnson: sự kiện theo năm.""",
"""Ngày 20 tháng 7 năm 1969, sáu trăm triệu người xem truyền hình khi Neil Armstrong đặt chân lên mặt trăng. Ít ai trong số họ từng nghe tên Katherine Johnson, nhưng không có bà, có lẽ ông đã không tới được đó.

Katherine sinh năm 1918 ở một thị trấn nhỏ nước Mỹ. Bà mê đếm. Bà đếm số bậc thang tới nhà thờ và số đĩa trên bàn. Trường ở thị trấn không nhận trẻ da đen sau mười ba tuổi, nên bố bà chuyển cả nhà đi 200 cây số để con gái được học tiếp. Bà tốt nghiệp đại học năm mười tám tuổi.

Năm 1953 bà vào làm ở một trung tâm nghiên cứu sau này thuộc NASA. Phụ nữ ở đó được gọi là “máy tính”, vì họ làm những phép tính mà nay máy móc làm. Phụ nữ da đen phải làm ở phòng riêng và dùng nhà vệ sinh riêng. Katherine không than phiền; bà cứ thế đến những cuộc họp trước đó chỉ có đàn ông. “Có luật nào cấm không?” bà hỏi. Không có.

Khi những máy tính điện tử đầu tiên xuất hiện, phi hành gia John Glenn không tin chúng. Trước chuyến bay năm 1962 ông nói: “Bảo cô gái kia kiểm tra các con số. Nếu cô ấy nói đúng thì tôi sẵn sàng bay.” “Cô gái” ấy bốn mươi ba tuổi. Bà làm trong một ngày rưỡi. Các con số đều đúng.

Năm 2015, khi bà chín mươi bảy tuổi, Tổng thống Obama trao cho bà huân chương dân sự cao quý nhất nước.""")

rws = (
 rw("If we solve the problem soon, it will be better for everyone.", "The sooner", "we solve the problem, the better it will be for everyone || we solve the problem, the better {for everyone|it is for everyone|it'll be for everyone}", "The + so sánh hơn, the + so sánh hơn.", "soon → The sooner; better → the better.", "Giải quyết vấn đề càng sớm thì càng tốt cho mọi người."),
 rw("I would prefer you to bring the sofa on Friday.", "I would rather", "you brought the sofa on Friday", "would rather + S + quá khứ đơn.", "prefer you to bring → rather you brought.", "Tôi muốn anh chở ghế đến hôm thứ Sáu hơn."),
 rw("We have no tea left.", "We have run", "out of tea", "run out of: hết.", "no … left → run out of.", "Chúng tôi hết trà rồi."),
 rw("The kitten was too frightened to come down from the tree.", "The kitten was so", "frightened that it {couldn't|could not} come down from the tree", "so … that … couldn't.", "too … to → so … that.", "Con mèo con sợ đến mức không xuống khỏi cây được."),
 rw("They will hold the meeting outdoors if it is sunny.", "The meeting", "will be held outdoors if it is sunny", "Bị động tương lai: will be V3.", "hold – held.", "Cuộc họp sẽ được tổ chức ngoài trời nếu trời nắng."),
 """• The sooner …, the better. • would rather S + quá khứ. • run out of. • so … that. • will be held.""")

cues = (
 cu("Nobody / know / who / steal / the money / last night.", "Nobody knows who stole the money last night", "Câu hỏi gián tiếp; nobody + động từ số ít.", "knows who stole.", "Không ai biết ai đã lấy trộm tiền đêm qua."),
 cu("The forests / destroy / quickly, / so / wild animals / lose / their homes.", "The forests are being destroyed quickly, so wild animals are losing their homes || The forests are {being |}destroyed quickly, so wild animals {lose|are losing} their homes || The forests have been destroyed quickly, so wild animals {have lost|are losing} their homes", "Hiện tại tiếp diễn bị động.", "are being destroyed …; are losing.", "Rừng đang bị phá nhanh nên thú hoang đang mất chỗ ở."),
 cu("She / look forward / celebrate / Tet / her family.", "She is looking forward to celebrating Tet with her family || She looks forward to celebrating Tet with her family", "look forward to V-ing.", "looking forward to celebrating.", "Cô ấy mong được đón Tết cùng gia đình."),
 cu("Although / the exam / be / difficult, / most students / pass / it.", "Although the exam was difficult, most students passed it || Although the exam is difficult, most students pass it", "Although + mệnh đề.", "was difficult …, passed.", "Dù kì thi khó, đa số học sinh đều đỗ."),
 cu("My uncle / promise / buy / me / a bike / if / I / pass / the exam.", "My uncle promised to buy me a bike if I {passed|pass} the exam || My uncle {has promised|promises} to buy me a bike if I pass the exam", "promise to V.", "promised to buy me.", "Chú tôi hứa mua xe đạp cho tôi nếu tôi thi đỗ."),
 """• nobody knows who. • are being destroyed. • look forward to V-ing. • Although. • promise to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
