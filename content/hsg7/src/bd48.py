from kit7 import *

mcq = (
 mc(G, "The doctor told my father to stay ___ bed for three days.", "in|at|on|to", "stay in bed.", "Cụm stay in bed.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Bác sĩ bảo bố tôi nằm nghỉ trên giường ba ngày."),
 mc(G, "My brother will finish university ___ two years.", "in|for|since|ago", "in + khoảng thời gian: sau … nữa.", "will finish in two years.", ("for: trong khoảng.", "since đi với hoàn thành.", "ago đi với quá khứ."), "Hai năm nữa anh tôi học xong đại học."),
 mc(V, "It was a very good job, but she ___ it down because it was too far from home.", "turned|put|took|broke", "turn down: từ chối.", "Quá xa nhà → từ chối.", ("put down: đặt xuống.", "take down: ghi lại.", "break down: hỏng."), "Công việc rất tốt nhưng cô ấy từ chối vì quá xa nhà."),
 mc(G, "The opening ceremony will be broadcast ___ on television at 8 p.m.", "live|life|alive|lively", "live: trực tiếp.", "broadcast live.", ("life: cuộc sống.", "alive: còn sống.", "lively: sôi nổi."), "Lễ khai mạc được truyền hình trực tiếp lúc 8 giờ tối."),
 mc(C, "“How do you do, Mrs. Green?” – “___”", "How do you do?|I'm a nurse.|Very often.|I do it well.", "Lời chào trang trọng lần đầu gặp.", "Đáp lại bằng How do you do?", ("Trả lời What do you do?", "Trả lời How often.", "Không hợp nghĩa."), "“Hân hạnh được gặp bà Green.” – “Hân hạnh.”"),
 mc(G, "Excuse me, can you tell me how ___ to the railway station?", "to get|get|getting|got", "how + to V.", "how to get to the station.", ("Thiếu to.", "Cần to V.", "Cần to V."), "Xin lỗi, chỉ giúp tôi đường đến ga tàu được không?"),
 mc(G, "Nothing will make me ___ my mind.", "change|to change|changing|changed", "make sb + V.", "make me change.", ("make không đi với to V.", "Cần nguyên mẫu.", "Cần nguyên mẫu."), "Không gì có thể làm tôi đổi ý."),
 mc(G, "The bread in the oven smells ___!", "good|well|goodness|badly", "smell + tính từ.", "smells good.", ("well là trạng từ.", "goodness là danh từ.", "Cần tính từ."), "Bánh mì trong lò thơm quá!"),
 mc(G, "This isn't my bag. I think it's ___.", "hers|her|she|herself", "hers: của cô ấy (đại từ sở hữu).", "it's hers = it's her bag.", ("her + danh từ.", "she là chủ ngữ.", "herself: chính cô ấy."), "Đây không phải túi của mình. Mình nghĩ là của bạn ấy."),
 mc(G, "My father cooks very ___. Everyone loves his fish soup.", "well|good|nice|better", "cook + trạng từ well.", "cooks well.", ("good là tính từ.", "nice là tính từ.", "very không đi với so sánh hơn."), "Bố tôi nấu ăn rất ngon. Ai cũng thích món canh cá của bố."),
 """• stay in bed. • in two years. • turn down. • broadcast live. • How do you do? • how to get to. • make sb V. • smell good. • hers. • cook well.""")

verbs = (
 vb("My sister always ___ (brush) her teeth before she goes to bed.", "brushes", "Thói quen → hiện tại đơn.", "always → brushes.", "Em tôi luôn đánh răng trước khi đi ngủ."),
 vb("We ___ (know) each other since primary school.", "have known || 've known", "since → hiện tại hoàn thành.", "since → have known.", "Chúng tôi quen nhau từ tiểu học."),
 vb("The bridge ___ (build) at the moment, so we have to take the ferry.", "is being built", "Bị động hiện tại tiếp diễn.", "at the moment → is being built.", "Cây cầu đang được xây nên chúng tôi phải đi phà."),
 vb("He left the room without ___ (say) goodbye.", "saying", "without + V-ing.", "without → saying.", "Anh ấy rời phòng mà không chào."),
 vb("If it ___ (be) not so hot, we could play outside.", "were || was", "Điều kiện loại 2: If + quá khứ.", "could → were.", "Nếu trời không nóng thế, chúng tôi có thể chơi ngoài trời."),
 """• always + hiện tại đơn. • have known since. • is being built. • without V-ing. • If loại 2.""")

wfs = (
 fw("There was a long queue at the ___ to the stadium. (ENTER)", "entrance", "enter → entrance: lối vào.", "at the + danh từ.", "Có hàng dài ở lối vào sân vận động.", ["entrance|ˈentrəns|lối vào"]),
 fw("You can see different ___ of flowers in this garden. (VARIOUS)", "varieties", "various → variety; số nhiều varieties.", "different + danh từ số nhiều.", "Bạn có thể thấy nhiều giống hoa khác nhau trong vườn này.", ["variety|vəˈraɪəti|giống, sự đa dạng"]),
 fw("The film star answered all the questions ___. (POLITE)", "politely", "polite → politely.", "answered + trạng từ.", "Ngôi sao điện ảnh lịch sự trả lời mọi câu hỏi.", ["politely|pəˈlaɪtli|một cách lịch sự"]),
 fw("There are twenty ___ in the race this afternoon. (RUN)", "runners", "run → runner: người chạy; số nhiều.", "twenty + danh từ số nhiều.", "Chiều nay có hai mươi người chạy trong cuộc đua.", ["runner|ˈrʌnə(r)|người chạy"]),
 fw("Learning a language is easier if you have a good ___. (MEMORIZE)", "memory", "memorize → memory: trí nhớ.", "a good + danh từ.", "Học ngôn ngữ dễ hơn nếu trí nhớ tốt.", ["memory|ˈmeməri|trí nhớ"]),
 """• enter → entrance. • variety. • politely. • runner. • memory.""")

errors = (
 fix("My father has two [childs].", "children", "child → children.", "childs → children.", "Bố tôi có hai con."),
 fix("Could you tell me what time [is it], please?", "it is", "Câu hỏi gián tiếp không đảo ngữ.", "is it → it is.", "Bạn cho mình hỏi mấy giờ rồi?"),
 fix("We have been here [from] Monday.", "since", "since + mốc thời gian (hoàn thành).", "from → since.", "Chúng tôi ở đây từ thứ Hai."),
 fix("She doesn't like coffee, and I don't like it [neither].", "either", "Câu đã phủ định → either.", "neither → either.", "Cô ấy không thích cà phê, tôi cũng không."),
 fix("Can you give me [an] advice about my science project?", "some|a piece of|a bit of|any", "advice không đếm được.", "an advice → some advice.", "Bạn cho mình lời khuyên về dự án khoa học được không?"),
 """• children. • could you tell me what time it is. • since Monday. • don't … either. • some advice.""")

preps = (
 pp("The kite got stuck ___ the top of a tall tree.", "at|in|on|near", "at the top of.", "at the top of a tree.", "Con diều mắc trên ngọn cây cao."),
 pp("I'm tired ___ eating the same food every day.", "of", "tired of + V-ing: chán.", "tired + of.", "Tôi chán ăn mãi một món."),
 pp("The road goes ___ the mountain by a long tunnel.", "through|under", "through: xuyên qua.", "tunnel → through.", "Con đường xuyên qua núi bằng một đường hầm dài."),
 pp("We are going to stay with our aunt ___ the summer holidays.", "during|in|for|over", "during + danh từ: trong suốt.", "during the summer holidays.", "Chúng tôi sẽ ở với dì trong kì nghỉ hè."),
 pp("This letter is ___ you. It has your name on it.", "for", "for you: gửi cho bạn.", "Có tên bạn → for you.", "Lá thư này gửi cho bạn. Có tên bạn trên đó."),
 """• at the top of • tired of • through • during • for you""")

cl = ("""In Japan there is an old belief that anyone {1} folds a thousand paper cranes will have a wish come true. In 1955 a twelve-year-old girl called Sadako decided to try.

She was in hospital with an illness caused by the atomic bomb that had fallen {2} her city ten years earlier. Paper was hard to get, so she used medicine labels and the paper from other patients' presents. Some of the birds were so small that she had to make them {3} a needle.

Sadako died that October. Her classmates wanted people to remember her and all the other children. They wrote letters and collected money from {4} than three thousand schools, and in 1958 a statue was built in the park in Hiroshima. It shows a girl holding a golden crane above her head.

Every year about ten million paper cranes are sent there from all {5} the world. At the foot of the statue are the words: “This is our cry. This is our prayer. Peace in the world.”""", [
 ("who|which|whose|whom", "Đại từ quan hệ chỉ người làm chủ ngữ.", "anyone who folds.", ("which chỉ vật.", "whose + danh từ.", "whom làm tân ngữ.")),
 ("on|at|to|with", "fall on: rơi xuống.", "had fallen on her city.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("with|by|from|of", "with + dụng cụ.", "make them with a needle.", ("by + V-ing/người.", "from + nguyên liệu.", "of + chất liệu.")),
 ("more|most|many|much", "more than: hơn.", "more than three thousand.", ("most không đi với than.", "many không đi với than.", "much không đi với than.")),
 ("over|above|through|on", "all over the world: khắp thế giới.", "Cụm all over the world.", ("Sai cụm.", "Sai cụm.", "Sai cụm.")),
], """• anyone who. • fall on. • with a needle. • more than. • all over the world.""",
"""Ở Nhật có niềm tin xưa rằng {1} ai gấp được một nghìn con hạc giấy thì điều ước sẽ thành hiện thực. Năm 1955, cô bé mười hai tuổi Sadako quyết định thử.

Cô nằm viện vì căn bệnh do quả bom nguyên tử đã rơi {2} xuống thành phố cô mười năm trước. Giấy khó kiếm, nên cô dùng nhãn thuốc và giấy gói quà của bệnh nhân khác. Vài con hạc nhỏ đến mức cô phải gấp {3} bằng kim.

Sadako mất vào tháng Mười năm đó. Các bạn cùng lớp muốn mọi người nhớ đến cô và tất cả trẻ em khác. Họ viết thư và quyên tiền từ {4} hơn ba nghìn trường học, và năm 1958 một bức tượng được dựng trong công viên ở Hiroshima. Tượng là một cô bé nâng con hạc vàng trên đầu.

Mỗi năm khoảng mười triệu con hạc giấy được gửi đến đó từ {5} khắp thế giới. Dưới chân tượng có dòng chữ: “Đây là tiếng khóc của chúng tôi. Đây là lời cầu nguyện của chúng tôi. Hòa bình cho thế giới.”""")

reading = ("""The noise began on a Monday. Every evening at about nine, something ran across the ceiling of Uyen's bedroom. “Mice,” said her father. “A ghost,” said her cousin Ty, who was nine and loved ghosts.

On Wednesday Uyen's father put a trap in the roof with a piece of cheese in it. In the morning the cheese was gone, but the trap was empty. On Thursday the same thing happened. “A clever mouse,” said her father. “A ghost that likes cheese,” said Ty.

On Friday Uyen had an idea. She put flour on the floor under the roof and went to bed. The next morning she climbed the ladder with a torch. In the white flour there were tiny footprints – and beside them the prints of two small knees and ten fingers.

Uyen came down and looked at her cousin. There was a little flour in his hair. “I only wanted to feed him,” said Ty. “He's got a family up there. There are four babies. I ran about to frighten him away from the trap.”

Uyen's father was silent for a moment. Then he took the trap down. The next day they found a wooden box and moved the whole family to the bamboo behind the house. Now the ceiling is quiet, but some cheese still disappears from the kitchen.""", [
 ask("What did Uyen's father think the noise was?", "Mice|A ghost|His nephew|The wind", "Đọc đoạn 1.", "“Mice,” said her father.", ("Đó là ý của Tý.", "Ông chưa biết là Tý.", "Bài không nói vậy."), "Bố Uyên nghĩ tiếng động là gì? – Chuột."),
 ask("Why did Uyen use flour?", "To see who or what had been there|To make a cake|To kill the mouse|To frighten the ghost", "Đọc đoạn 3.", "Bột in dấu chân của kẻ đi qua.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Uyên dùng bột mì? – Để biết ai hoặc cái gì đã ở đó."),
 ask("How did Uyen know that it was Ty?", "He had flour in his hair.|He was eating cheese.|He told her on Monday.|She saw him on the ladder.", "Tìm flour in his hair.", "There was a little flour in his hair.", ("Bài không nói vậy.", "Hôm thứ Hai cậu nói là ma.", "Bài không nói vậy."), "Sao Uyên biết là Tý? – Tóc cậu dính bột."),
 ask("What did Ty want to do?", "To protect the mouse|To play with the trap|To eat the cheese|To make his cousin afraid", "Đọc đoạn 4.", "I ran about to frighten him away from the trap.", ("Bài không nói vậy.", "Phô mai để cho chuột ăn.", "Bài không nói vậy."), "Tý muốn làm gì? – Bảo vệ con chuột."),
 ask("What does the last sentence suggest?", "Ty is still feeding the mice.|The mice are back in the roof.|Uyen's father likes cheese.|There really is a ghost.", "Suy luận từ câu cuối.", "Phô mai vẫn biến mất → Tý vẫn mang cho chuột.", ("The ceiling is quiet.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu cuối gợi ý điều gì? – Tý vẫn cho chuột ăn."),
], """Câu chuyện vui về tiếng động trên trần nhà.""",
"""Tiếng động bắt đầu vào thứ Hai. Tối nào khoảng chín giờ cũng có cái gì đó chạy trên trần phòng ngủ của Uyên. “Chuột,” bố nói. “Ma,” em họ Tý nói, cậu bé chín tuổi rất mê ma.

Thứ Tư, bố Uyên đặt bẫy trên mái với miếng phô mai. Sáng ra phô mai biến mất nhưng bẫy trống không. Thứ Năm lại y như vậy. “Con chuột khôn thật,” bố nói. “Con ma thích phô mai,” Tý nói.

Thứ Sáu Uyên nảy ra một ý. Bạn ấy rắc bột mì lên sàn gác mái rồi đi ngủ. Sáng hôm sau bạn ấy trèo thang mang theo đèn pin. Trên lớp bột trắng có những dấu chân bé xíu – và bên cạnh là dấu hai đầu gối nhỏ cùng mười ngón tay.

Uyên trèo xuống và nhìn em họ. Tóc cậu dính chút bột. “Em chỉ muốn cho nó ăn thôi,” Tý nói. “Nó có gia đình trên đó. Có bốn con non. Em chạy qua chạy lại để dọa nó tránh xa cái bẫy.”

Bố Uyên im lặng một lát. Rồi ông gỡ bẫy xuống. Hôm sau họ tìm một chiếc hộp gỗ và chuyển cả gia đình chuột ra bụi tre sau nhà. Giờ trần nhà yên tĩnh, nhưng thỉnh thoảng phô mai trong bếp vẫn biến mất.""")

rws = (
 rw("People say that this well is two hundred years old.", "It is", "said that this well is two hundred years old", "It is said that: người ta nói rằng.", "People say → It is said.", "Người ta nói cái giếng này hai trăm năm tuổi."),
 rw("I haven't had such a good laugh for months.", "It's months", "since I {last |}had such a good laugh", "It's + khoảng thời gian + since + quá khứ đơn.", "haven't had for → since I had.", "Mấy tháng rồi tôi mới được cười vui như vậy."),
 rw("The map was useful. It helped us to find the cave.", "The map which", "helped us {to find|find} the cave was useful", "Nối bằng which, bỏ it.", "The map which helped … was useful.", "Tấm bản đồ giúp chúng tôi tìm hang rất hữu ích."),
 rw("If you don't wear a coat, you'll catch a cold.", "Wear a coat or", "{you'll|you will} catch a cold || else {you'll|you will} catch a cold", "Câu mệnh lệnh + or: nếu không thì.", "→ Wear a coat or you'll ….", "Mặc áo khoác vào, không thì cảm lạnh đấy."),
 rw("They didn't tell me about the meeting.", "I", "{was not|wasn't} told about the meeting", "Bị động quá khứ đơn phủ định.", "didn't tell → wasn't told.", "Tôi không được báo về cuộc họp."),
 """• It is said that. • It's months since. • which helped. • Mệnh lệnh + or. • wasn't told.""")

cues = (
 cu("My uncle / be / a taxi driver / but / he / not / like / the job.", "My uncle is a taxi driver, but he {does not|doesn't} like the job || My uncle is a taxi driver but he {does not|doesn't} like the job || My uncle was a taxi driver, but he {did not|didn't} like the job", "but + mệnh đề.", "but he doesn't like.", "Chú tôi lái taxi nhưng không thích nghề này."),
 cu("Where / your family / usually / go / the summer holidays?", "Where does your family usually go {in|for|during} the summer holidays || Where do your family usually go {in|for|during} the summer holidays", "Where does + S + usually + V?", "does your family usually go.", "Gia đình bạn thường đi đâu vào kì nghỉ hè?"),
 cu("The boys / be / excited / go / camping / tomorrow.", "The boys are excited {about going|to go} camping tomorrow", "excited about V-ing.", "are excited about going.", "Các cậu bé háo hức vì mai đi cắm trại."),
 cu("I / find / it / hard / remember / new words.", "I {find|found} it hard to remember new words", "find it + adj + to V.", "find it hard to remember.", "Tôi thấy khó nhớ từ mới."),
 cu("She / work / this bakery / since / she / leave / school.", "She has {worked|been working} {in|at} this bakery since she left school", "since + quá khứ đơn → hoàn thành.", "has worked … since she left.", "Cô ấy làm ở tiệm bánh này từ khi học xong."),
 """• but. • Where does … usually go. • excited about V-ing. • find it hard to V. • has worked since.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
