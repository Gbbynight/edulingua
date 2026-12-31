from kit10 import *
seed(26)

phon = ([
 p("**wh**ole|həʊl|h|toàn bộ", "**wh**eel|wiːl|w|bánh xe", "**wh**isper|ˈwɪspə|w|thì thầm", "**wh**ite|waɪt|w|màu trắng"),
 p("**th**row|θrəʊ|θ|ném", "**th**an|ðæn|ð|hơn", "nor**th**ern|ˈnɔːðən|ð|thuộc phía bắc", "wor**th**y|ˈwɜːði|ð|xứng đáng"),
 p("lad**y**|ˈleɪdi|i|quý bà", "fl**y**|flaɪ|aɪ|bay", "dr**y**|draɪ|aɪ|khô", "den**y**|dɪˈnaɪ|aɪ|phủ nhận"),
 p("b**ow**l|bəʊl|əʊ|cái bát", "t**ow**n|taʊn|aʊ|thị trấn", "cr**ow**n|kraʊn|aʊ|vương miện", "br**ow**n|braʊn|aʊ|màu nâu"),
 p("follow**ed**|ˈfɒləʊd|d|đã đi theo", "wast**ed**|ˈweɪstɪd|ɪd|đã lãng phí", "end**ed**|ˈendɪd|ɪd|đã kết thúc", "collect**ed**|kəˈlektɪd|ɪd|đã thu gom"),
], """• wh thường đọc /w/, nhưng trong whole, who, whose đọc /h/. • th trong throw đọc /θ/; trong than, northern, worthy đọc /ð/.
• y cuối từ một âm tiết hoặc có trọng âm đọc /aɪ/ (fly, deny); không trọng âm đọc /i/ (lady).
• ow trong bowl đọc /əʊ/; trong town, crown, brown đọc /aʊ/. • -ed đọc /ɪd/ sau /t, d/; followed tận cùng nguyên âm → /d/.""")

mcq = ([
 mc(G, "___ good at drawing, I would paint a picture of our village.", "If I were|I were|Were if I|If I am", "Câu điều kiện loại 2: If I were …, I would ….", "would paint → If I were.", ("Thiếu If.", "Sai trật tự từ.", "am dùng trong câu loại 1."), "Nếu vẽ giỏi, tôi sẽ vẽ một bức tranh về làng mình."),
 mc(G, "Your sister has to wear glasses, ___?", "doesn't she|hasn't she|has she|does she", "has to → trợ động từ does: đuôi doesn't.", "has to wear → doesn't she.", ("has to không lấy has làm trợ động từ.", "Sai trợ động từ và không phủ định.", "Vế trước khẳng định nên đuôi phải phủ định."), "Chị bạn phải đeo kính, đúng không?"),
 mc(G, "My father suggested ___ our old bikes to the children's home.", "giving|to give|give|gave", "suggest + V-ing.", "Sau suggested → giving.", ("suggest không đi với to V.", "Thiếu -ing.", "Sai dạng động từ."), "Bố tôi gợi ý tặng xe đạp cũ cho trại trẻ."),
 mc(G, "We'll have dinner as soon as your brother ___ home.", "gets|will get|get|got", "Mệnh đề thời gian chỉ tương lai dùng hiện tại đơn.", "as soon as + gets (your brother là số ít).", ("Sau as soon as không dùng will.", "Thiếu -s.", "Quá khứ không hợp với will have."), "Chúng ta sẽ ăn tối ngay khi anh con về đến nhà."),
 mc(C, "“Your English pronunciation is very good, Lan.” – Lan: “___”", "Thank you. That's kind of you.|Never mind.|You're welcome.|The same to you.", "Đáp lại lời khen: cảm ơn.", "Lan được khen → Thank you.", ("Đáp lại lời xin lỗi.", "Đáp lại lời cảm ơn.", "Đáp lại lời chúc."), "“Lan ơi, em phát âm tiếng Anh rất tốt.” – Lan: “Em cảm ơn. Thầy cô quá khen.”"),
 mc(G, "The weather was terrible; ___, the farmers went to work as usual.", "however|so|because|and", "however: tuy nhiên; đứng giữa hai dấu ; và ,.", "Thời tiết xấu nhưng vẫn đi làm → however.", ("so nêu kết quả.", "because nêu lí do.", "and không nêu ý trái ngược, không đi với dấu câu này."), "Thời tiết rất tệ; tuy nhiên, nông dân vẫn đi làm như thường."),
 mc(V, "You look great today. That red dress really ___ you.", "suits|fits in|agrees|matches with", "suit somebody: (kiểu dáng, màu sắc) hợp với ai.", "Trông đẹp → chiếc váy hợp với bạn: suits.", ("fit in: hòa nhập.", "agree with, không nói agrees you.", "Không nói matches with you với nghĩa này."), "Hôm nay bạn trông thật tuyệt. Chiếc váy đỏ đó rất hợp với bạn.", ["suit|suːt|hợp với"]),
 mc(C, "Aunt Hoa: “Would you like another slice of cake?” – Binh: “___ It's delicious.”", "Yes, please.|No, thanks.|Yes, I am.|No, I don't.", "Nhận lời mời món ăn: Yes, please.", "Khen ngon → nhận thêm: Yes, please.", ("Từ chối, không hợp với lời khen để ăn thêm.", "Không trả lời câu hỏi Would you like.", "Không trả lời câu hỏi Would you like."), "Cô Hoa: “Cháu ăn thêm miếng bánh nữa nhé?” – Bình: “Vâng ạ. Bánh ngon lắm.”"),
 mc(V, "You don't have to wear a suit to the party. ___ clothes are fine.", "Casual|Formal|National|Official", "casual clothes: quần áo thường ngày.", "Không cần mặc com-lê → Casual.", ("formal: trang trọng, trái ý.", "national: thuộc quốc gia.", "official: chính thức."), "Bạn không cần mặc com-lê đến bữa tiệc. Quần áo bình thường là được.", ["casual clothes|ˈkæʒuəl kləʊðz|quần áo thường ngày"]),
 mc(G, "This is the most exciting match ___ I have ever watched.", "that|who|whom|where", "Sau so sánh nhất dùng that.", "the most exciting match that.", ("who thay cho người.", "whom thay cho người.", "where thay cho nơi chốn."), "Đây là trận đấu hấp dẫn nhất tôi từng xem."),
], """• điều kiện loại 2. • has to → doesn't. • suggest + V-ing. • as soon as + hiện tại đơn. • Thank you. • however. • suit: hợp với. • Yes, please. • casual. • so sánh nhất + that.""")

wfs = ([
 fw("Hanoi has many tourist ___, such as the Old Quarter and the Temple of Literature. (ATTRACT)", "attractions", "attract → attraction (danh từ): điểm tham quan.", "many + danh từ số nhiều → attractions.", "Hà Nội có nhiều điểm tham quan, như phố cổ và Văn Miếu.", ["tourist attraction|ˈtʊərɪst əˈtrækʃn|điểm tham quan"]),
 fw("Our school will hold a week of ___ activities in March. (CULTURE)", "cultural", "culture → cultural (tính từ): thuộc văn hóa.", "Đứng trước activities → tính từ.", "Trường tôi sẽ tổ chức một tuần hoạt động văn hóa vào tháng Ba.", ["cultural|ˈkʌltʃərəl|thuộc văn hóa"]),
 fw("The ___ built the road to the school by themselves. (VILLAGE)", "villagers", "village → villager (danh từ chỉ người): dân làng.", "themselves → chủ ngữ số nhiều: villagers.", "Dân làng đã tự làm con đường đến trường.", ["villager|ˈvɪlɪdʒə|dân làng"]),
 fw("This beautiful scarf was ___ by a Thai woman in Mai Chau. (WEAVE)", "woven", "weave – wove – woven: dệt.", "was + V3 → woven.", "Chiếc khăn đẹp này do một phụ nữ người Thái ở Mai Châu dệt.", ["weave|wiːv|dệt"]),
 fw("Banh chung is a ___ food for Tet. (TRADITION)", "traditional", "tradition → traditional (tính từ): truyền thống.", "a + tính từ + food → traditional.", "Bánh chưng là món ăn truyền thống ngày Tết.", ["traditional|trəˈdɪʃənl|truyền thống"]),
], """• many + danh từ số nhiều. • tính từ + danh từ. • -er chỉ người. • was + V3 (woven). • a + tính từ + danh từ.""")

cl = ("""The first umbrellas were not made for rain. In ancient Egypt and China, they protected important people from the sun in hot {1}. Later, the Chinese covered paper umbrellas with oil and wax so that water could not get through.

In Europe, umbrellas were used mostly by women until the eighteenth century. The colour and size often depended {2} the fashion of the time. Then a man called Jonas Hanway began to carry one in the streets of London. People laughed at him, {3} he went on using it for about thirty years.

Early umbrellas were heavy because their frames were made of wood or whalebone, and they {4} be difficult to close when they were wet. In 1852, a light steel frame was invented. After that, factories could produce a large {5} of cheap umbrellas, and soon almost every family had one.""", [
 ("weather|season of|temperature|climate change", "hot weather: thời tiết nóng.", "in hot weather.", ("Sai cấu trúc.", "in high temperatures, không nói hot temperature.", "climate change: biến đổi khí hậu.")),
 ("on|of|in|from", "depend on: phụ thuộc vào.", "Cụm cố định depended on.", ("Không nói depend of.", "Không nói depend in.", "Không nói depend from.")),
 ("but|because|so|or", "but nêu ý trái ngược.", "Bị cười nhưng vẫn tiếp tục dùng → but.", ("because nêu lí do.", "so nêu kết quả, trái ý.", "or nêu sự lựa chọn.")),
 ("could|must to|ought|had", "could + V: có thể.", "could be difficult to close.", ("must không đi với to.", "ought phải có to.", "had phải có to.")),
 ("number|amount|sum|size", "a large number of + danh từ đếm được số nhiều.", "umbrellas đếm được → number.", ("a large amount of + danh từ không đếm được.", "a sum of money.", "size không đi với cheap umbrellas theo nghĩa số lượng.")),
], """• hot weather. • depend on. • but. • could + V. • a large number of + danh từ đếm được.""",
"""Những chiếc ô đầu tiên không được làm để che mưa. Ở Ai Cập và Trung Quốc cổ đại, chúng che nắng cho những người quan trọng khi {1} thời tiết nóng. Sau này, người Trung Quốc phủ dầu và sáp lên ô giấy để nước không thấm qua.

Ở châu Âu, cho đến thế kỉ 18, ô chủ yếu do phụ nữ dùng. Màu sắc và kích cỡ thường phụ thuộc {2} vào thời trang lúc bấy giờ. Rồi một người đàn ông tên Jonas Hanway bắt đầu mang ô ra đường phố London. Mọi người cười ông, {3} nhưng ông vẫn dùng ô suốt khoảng ba mươi năm.

Những chiếc ô thời đầu rất nặng vì khung làm bằng gỗ hoặc xương cá voi, và chúng {4} có thể khó gập lại khi bị ướt. Năm 1852, khung thép nhẹ được phát minh. Sau đó, các nhà máy có thể sản xuất {5} số lượng lớn ô giá rẻ, và chẳng bao lâu gần như nhà nào cũng có một chiếc.""")

reading = ("""At half past eleven on the morning of 29 May 1953, two men stood on the highest point in the world. One was Edmund Hillary, a bee-keeper from New Zealand. The other was Tenzing Norgay, a Sherpa who had already tried to climb Mount Everest six times.

They were part of a large British team, but only a few climbers were chosen to try for the top. The first pair turned back about one hundred metres below it because they were too tired. Then it was the turn of Hillary and Tenzing. They spent the night in a small tent at 8,500 metres. In the morning, Hillary's boots were frozen hard, and he had to warm them over a small stove for two hours before he could put them on.

They stayed at the top for only fifteen minutes because they did not have much oxygen. Hillary took a photograph of Tenzing holding up his ice axe, but there is no photograph of Hillary there. Tenzing buried some sweets in the snow as a gift to the gods. For years, people asked which of them had reached the top first. For a long time, the two friends gave the same answer: “We did it together.”""", [
 ask("The story is about ___.", "the first two people to reach the top of Everest|a photographer who loved mountains|how to climb in cold weather|a boy who kept bees", "Hỏi ý chính: đoạn 1 giới thiệu nhân vật và sự kiện.", "Hillary và Tenzing đứng trên đỉnh cao nhất thế giới năm 1953.", ("Ảnh chỉ là một chi tiết.", "Bài không dạy cách leo núi.", "Hillary nuôi ong nhưng bài không kể về việc đó."), "Câu chuyện kể về hai người đầu tiên lên tới đỉnh Everest."),
 ask("Why did the first pair of climbers turn back?", "They were too tired.|They lost their tent.|Their boots were frozen.|They had no camera.", "Tìm cụm The first pair ở đoạn 2.", "Đoạn 2: because they were too tired.", ("Bài không nói vậy.", "Đó là chuyện của Hillary.", "Bài không nói vậy."), "Vì sao cặp leo núi đầu tiên quay lại? – Vì quá mệt."),
 ask("What did Hillary do with his boots in the morning?", "He warmed them over a stove.|He threw them away.|He gave them to Tenzing.|He buried them in the snow.", "Tìm từ boots ở đoạn 2.", "Đoạn 2: he had to warm them over a small stove.", ("Bài không nói vậy.", "Bài không nói vậy.", "Thứ được chôn trong tuyết là kẹo."), "Buổi sáng Hillary làm gì với đôi ủng? – Hơ ấm trên bếp."),
 ask("They left the top after fifteen minutes because ___.", "they had little oxygen|a storm was coming|it was getting dark|they were hungry", "Tìm fifteen minutes ở đoạn 3.", "Đoạn 3: because they did not have much oxygen.", ("Bài không nhắc bão.", "Lúc đó là buổi trưa.", "Bài không nói vậy."), "Họ rời đỉnh sau mười lăm phút vì còn ít ô-xi."),
 ask("What can we learn about Hillary and Tenzing from the last paragraph?", "They shared the success.|They never spoke again.|They argued about who was first.|They were afraid of the gods.", "Suy luận từ câu trả lời của hai người.", "“We did it together” → cùng chia sẻ thành công.", ("Bài gọi họ là the two friends.", "Hai người trả lời giống nhau, không tranh cãi.", "Kẹo là món quà, không phải vì sợ."), "Đoạn cuối cho biết hai người chia sẻ thành công với nhau."),
], """Bài đọc kể chuyến chinh phục đỉnh Everest đầu tiên. Các câu hỏi Why: tìm mệnh đề because. Câu suy luận: dựa vào lời nói của nhân vật.""",
"""Mười một giờ rưỡi sáng ngày 29 tháng 5 năm 1953, hai người đàn ông đứng trên điểm cao nhất thế giới. Một người là Edmund Hillary, người nuôi ong đến từ New Zealand. Người kia là Tenzing Norgay, một người Sherpa đã sáu lần thử leo đỉnh Everest.

Họ thuộc một đoàn leo núi lớn của Anh, nhưng chỉ vài người được chọn để thử lên đỉnh. Cặp đầu tiên quay lại khi còn cách đỉnh khoảng một trăm mét vì quá mệt. Sau đó đến lượt Hillary và Tenzing. Họ qua đêm trong một chiếc lều nhỏ ở độ cao 8.500 mét. Buổi sáng, đôi ủng của Hillary đông cứng, và ông phải hơ ấm trên bếp nhỏ suốt hai tiếng mới đi được.

Họ chỉ ở trên đỉnh mười lăm phút vì không còn nhiều ô-xi. Hillary chụp ảnh Tenzing giơ cao chiếc rìu phá băng, nhưng không có bức ảnh nào chụp Hillary ở đó. Tenzing chôn ít kẹo trong tuyết làm quà dâng thần linh. Trong nhiều năm, người ta hỏi ai trong hai người lên đỉnh trước. Suốt một thời gian dài, hai người bạn đều trả lời giống nhau: “Chúng tôi cùng làm được điều đó.”""")

rws = ([
 rw("“I work for a travel company,” Mr Phong said.", "Mr Phong said", "{that |}he {worked|works} for a travel company", "Câu tường thuật: hiện tại đơn → quá khứ đơn.", "I work → he worked.", "Ông Phong nói ông làm cho một công ti du lịch."),
 rw("Our town doesn't have a swimming pool.", "We wish", "{that |}our town had a swimming pool || {that |}there {was|were} a swimming pool in our town || {that |}we had a swimming pool in our town", "wish + quá khứ đơn: ước trái với hiện tại.", "doesn't have → had.", "Chúng tôi ước thị trấn có bể bơi."),
 rw("The water was too dirty for us to drink.", "The water was not", "clean enough for us to drink", "too + tính từ = not + tính từ trái nghĩa + enough.", "too dirty → not clean enough.", "Nước không đủ sạch để chúng tôi uống."),
 rw("It's fun to learn a new language.", "Learning", "a new language is {|really |great |good }fun", "It is … to V = V-ing … is ….", "to learn → Learning.", "Học một ngôn ngữ mới rất vui."),
 rw("In spite of the long journey, the children weren't tired.", "Although", "the journey was {|very }long, the children {weren't|were not} tired || {it was a|they had a|the children had a} long journey, they {weren't|were not} tired || {it was a|they had a} long journey, the children {weren't|were not} tired", "In spite of + danh từ = Although + mệnh đề.", "the long journey → the journey was long.", "Mặc dù chuyến đi dài, bọn trẻ không mệt."),
], """• said + lùi thì. • wish + quá khứ đơn. • not … enough. • V-ing làm chủ ngữ. • Although + mệnh đề.""")

cues = ([
 cu("Do / you / mind / if / I / sit / here / ?", "Do you mind if I sit here?", "Do you mind if I + hiện tại đơn?: xin phép lịch sự.", "mind if I sit.", "Bạn có phiền nếu tôi ngồi đây không?"),
 cu("Lan / always / lose / her keys, / so / her sister / be / tired / of / help / her.", "Lan is always losing her keys, so her sister is tired of helping her || Lan always lost her keys, so her sister was tired of helping her || Lan always loses her keys, so her sister is tired of helping her", "be always + V-ing: than phiền; tired of + V-ing: chán việc gì.", "is always losing; is tired of helping.", "Lan lúc nào cũng làm mất chìa khóa nên chị gái chán phải giúp."),
 cu("It / be / useful / you / keep / a diary / English.", "{It is|It's} {|very }useful for you to keep a diary in English", "It is + tính từ + for sb + to V; in English.", "useful for you to keep.", "Viết nhật kí bằng tiếng Anh rất có ích cho bạn."),
 cu("Cold drinks / can / buy / the machine / near / the gate.", "Cold drinks can be bought {from|at} the machine near the gate", "Bị động với can: can be + V3.", "can be bought.", "Có thể mua đồ uống lạnh ở máy bán hàng gần cổng."),
 cu("Our plane / Da Nang / land / half an hour.", "Our plane {to|from} Da Nang {lands|will land|is landing|is going to land} in half an hour", "in + khoảng thời gian: sau bao lâu nữa.", "will land in half an hour.", "Nửa tiếng nữa máy bay của chúng tôi đến Đà Nẵng sẽ hạ cánh."),
], """• Do you mind if I. • be always V-ing; tired of. • useful for sb to V. • can be bought. • in half an hour.""")

build(26, Y20, phon, mcq, wfs, cl, reading, rws, cues)
