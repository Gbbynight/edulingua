from kit8 import *

mcq = (
 mc(G, "___ from Nam, who had a cold, the whole class joined the clean-up day.", "Apart|Except|Only|Besides", "apart from: ngoại trừ.", "apart đi với from.", ("except không đi với from.", "only from không có nghĩa này.", "besides không đi với from."), "Trừ Nam bị cảm, cả lớp tham gia ngày tổng vệ sinh."),
 mc(G, "Students who work in the library on Saturdays can have lunch ___ free.", "for|at|with|by", "for free: miễn phí.", "Cụm for free.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Học sinh làm ở thư viện thứ Bảy được ăn trưa miễn phí."),
 mc(G, "The villagers take great pride ___ their old stone bridge.", "in|on|for|with", "take pride in: tự hào về.", "pride + in.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Dân làng rất tự hào về cây cầu đá cổ."),
 mc(G, "It was raining, so Lan preferred to read at home rather than ___ out.", "go|to going|went|gone", "prefer to V rather than V.", "rather than + nguyên mẫu.", ("Sai cấu trúc.", "Cần nguyên mẫu.", "Cần nguyên mẫu."), "Trời mưa nên Lan thích đọc sách ở nhà hơn là ra ngoài."),
 mc(G, "Our coach gave us ___ advice that we won the next match.", "such good|so good|such a good|so good an", "such + adj + danh từ không đếm được + that.", "advice không đếm được → such good advice.", ("so không đứng trước cụm danh từ này.", "advice không đi với a.", "advice không đi với an."), "Huấn luyện viên khuyên hay đến mức chúng tôi thắng trận sau."),
 mc(G, "My sister and I used to share a room, but now I have a room of ___.", "my own|me|myself|mine own", "of my own: của riêng tôi.", "a room of my own.", ("Thiếu own.", "Không dùng of myself.", "Sai dạng."), "Trước tôi ở chung phòng với chị, giờ tôi có phòng riêng."),
 mc(G, "To get the job, you have to pass both a spoken and a ___ test.", "written|writing|wrote|write", "Phân từ hai làm tính từ: written test.", "spoken – written.", ("Không song song với spoken.", "wrote là quá khứ đơn.", "Cần tính từ."), "Để được nhận, bạn phải qua cả bài thi nói và thi viết."),
 mc(G, "Either Mai or her brothers ___ the garden every evening.", "water|waters|watering|is watering", "Either A or B: động từ theo B.", "her brothers → water.", ("Động từ phải theo her brothers.", "Thiếu động từ chia.", "brothers không đi với is."), "Tối nào Mai hoặc các em trai cũng tưới vườn."),
 mc(V, "Everybody was smiling, and there was a friendly ___ all through the evening.", "atmosphere|furniture|weather|climate", "atmosphere: bầu không khí.", "a friendly atmosphere.", ("furniture: đồ đạc.", "weather: thời tiết.", "climate: khí hậu."), "Ai cũng mỉm cười và không khí suốt buổi tối rất thân thiện."),
 mc(C, "“Would you mind turning off the fan?” – “___”", "Not at all.|Yes, please.|Yes, I'd love to.|You're welcome.", "Đồng ý với Would you mind …?: Not at all.", "Not at all = không phiền.", ("Không dùng để đồng ý giúp.", "Đáp lời mời.", "Đáp lời cảm ơn."), "“Bạn tắt quạt giúp nhé?” – “Được thôi.”"),
 """• apart from. • for free. • take pride in. • prefer to V rather than V. • such + adj + N không đếm được. • of my own. • either … or: động từ theo chủ ngữ gần nhất.""")

verbs = (
 vb("No sooner ___ he (reach) the station than the train left.".replace("___ he (reach)", "had he ___ (reach)"), "reached", "No sooner had + S + V3 + than.", "had he reached.", "Anh ấy vừa đến ga thì tàu chạy."),
 vb("The thief is said ___ (hide) in the forest now.", "to be hiding || to hide", "be said + to V; đang diễn ra: to be + V-ing.", "now → to be hiding.", "Người ta nói tên trộm hiện đang trốn trong rừng."),
 vb("My uncle regrets ___ (not / visit) Hue when he was a student.", "not visiting || not having visited", "regret + V-ing: tiếc đã làm.", "regret not visiting.", "Chú tôi tiếc vì không đi Huế hồi sinh viên."),
 vb("If I had a bigger kitchen, I ___ (cook) every day.", "would cook || 'd cook || could cook", "Điều kiện loại 2.", "If + had → would cook.", "Nếu có bếp rộng hơn, tôi sẽ nấu ăn mỗi ngày."),
 vb("By the time we got to the cinema, the film ___ (start).", "had started || had already started", "By the time + quá khứ đơn → quá khứ hoàn thành.", "had started.", "Khi chúng tôi tới rạp thì phim đã bắt đầu."),
 """• No sooner had S V3 than. • be said to V. • regret V-ing. • Điều kiện loại 2. • By the time + quá khứ đơn, quá khứ hoàn thành.""")

wfs = (
 fw("Police have caught the two ___ who broke into the bakery. (THIEF)", "thieves", "thief → thieves (số nhiều).", "two + danh từ số nhiều.", "Cảnh sát đã bắt hai tên trộm đột nhập tiệm bánh.", ["thief|θiːf|tên trộm"]),
 fw("Having a tooth out can be a ___ experience. (PAIN)", "painful", "pain → painful: đau đớn.", "a + tính từ + danh từ.", "Nhổ răng có thể là trải nghiệm đau đớn.", ["painful|ˈpeɪnfl|đau đớn"]),
 fw("The ___ of the café is a friendly woman from Hoi An. (OWN)", "owner", "own → owner: chủ.", "The + danh từ chỉ người.", "Chủ quán cà phê là một phụ nữ thân thiện quê Hội An.", ["owner|ˈəʊnə(r)|chủ sở hữu"]),
 fw("The map was ___, so we got lost twice. (ACCURATE)", "inaccurate", "accurate → inaccurate: không chính xác.", "Bị lạc → nghĩa phủ định.", "Bản đồ không chính xác nên chúng tôi lạc hai lần.", ["inaccurate|ɪnˈækjərət|không chính xác"]),
 fw("Dogs are well known for their ___ to their owners. (LOYAL)", "loyalty", "loyal → loyalty: lòng trung thành.", "their + danh từ.", "Chó nổi tiếng vì lòng trung thành với chủ.", ["loyalty|ˈlɔɪəlti|lòng trung thành"]),
 """• thief → thieves. • painful. • owner. • inaccurate. • loyalty.""")

errors = (
 fix("I was [astonish] to see a peacock in the school yard.", "astonished", "be + tính từ -ed chỉ cảm xúc.", "astonish → astonished.", "Tôi kinh ngạc khi thấy một con công trong sân trường."),
 fix("Her brother is a photographer [with] profession.", "by", "by profession: về nghề nghiệp.", "with → by.", "Anh trai cô ấy làm nghề nhiếp ảnh."),
 fix("The money from the concert goes to children in [needs].", "need", "in need: gặp khó khăn.", "needs → need.", "Tiền từ buổi hòa nhạc dành cho trẻ em khó khăn."),
 fix("The river here runs [more fast] than it does near the sea.", "faster|more quickly", "fast → faster.", "more fast → faster.", "Sông ở đây chảy nhanh hơn đoạn gần biển."),
 fix("I can't go out tonight; [beside], I have no money left.", "besides", "besides: hơn nữa; beside: bên cạnh.", "beside → besides.", "Tối nay tôi không đi được; hơn nữa tôi hết tiền rồi."),
 """• astonished. • by profession. • in need. • faster. • besides.""")

preps = (
 pp("The guide pointed ___ the oldest tree in the garden.", "out|to|at", "point out: chỉ ra; point to/at: chỉ vào.", "pointed out the tree.", "Hướng dẫn viên chỉ cho chúng tôi cây già nhất vườn."),
 pp("Everyone looked at Minh ___ surprise when he began to sing.", "in|with", "in/with surprise: ngạc nhiên.", "looked in surprise.", "Mọi người ngạc nhiên nhìn Minh khi bạn ấy cất tiếng hát."),
 pp("He has no intention ___ leaving his job.", "of", "intention of + V-ing.", "no intention of.", "Ông ấy không có ý định bỏ việc."),
 pp("Many people prefer tea ___ coffee in the afternoon.", "to|over", "prefer A to B.", "prefer tea to coffee.", "Buổi chiều nhiều người thích trà hơn cà phê."),
 pp("We went on a trip ___ an island near Nha Trang.", "to", "a trip to + nơi.", "trip to an island.", "Chúng tôi đi chơi tới một hòn đảo gần Nha Trang."),
 """• point out. • in surprise. • intention of V-ing. • prefer A to B. • a trip to.""")

cl = ("""Before fridges were invented, people had to find other ways to keep food fresh. In cold countries they cut blocks of ice {1} frozen lakes in winter and kept them in special houses under the ground. The ice was covered with straw, {2} stopped it from melting, and some of it lasted until the end of summer.

In hot countries ice was too expensive, so people {3} salt, sugar or smoke instead. Fish was dried in the sun, and fruit was boiled with sugar to make jam. Farmers also discovered that a wet clay pot stays cooler {4} the air around it.

These old methods have not disappeared. A teacher in Nigeria has built a simple “fridge” out of two pots with wet sand between them. It uses no electricity at {5}, and it can keep tomatoes fresh for three weeks.""", [
 ("from|off", "cut … from: cắt ra từ.", "blocks of ice from lakes."),
 ("which", "which chỉ vật, thay cho cả rơm phủ; sau dấu phẩy không dùng that.", "straw, which stopped it."),
 ("used|chose|tried", "Quá khứ đơn: used salt.", "people used salt … instead."),
 ("than", "So sánh hơn + than.", "cooler than."),
 ("all", "not/no … at all: không chút nào.", "no electricity at all."),
], """• cut from. • which sau dấu phẩy. • used. • cooler than. • at all.""",
"""Trước khi tủ lạnh ra đời, con người phải tìm cách khác để giữ thức ăn tươi. Ở xứ lạnh, họ cắt những khối băng {1} từ hồ đóng băng vào mùa đông và cất trong những căn nhà đặc biệt dưới lòng đất. Băng được phủ rơm, {2} thứ giúp nó không tan, và một phần còn đến tận cuối hè.

Ở xứ nóng băng quá đắt, nên người ta {3} dùng muối, đường hoặc khói thay thế. Cá được phơi khô dưới nắng, còn trái cây được nấu với đường làm mứt. Nông dân còn phát hiện ra rằng nồi đất ướt mát hơn {4} so với không khí xung quanh.

Những cách cổ xưa này chưa biến mất. Một thầy giáo ở Nigeria đã làm chiếc “tủ lạnh” đơn giản từ hai cái nồi có cát ướt ở giữa. Nó không dùng {5} chút điện nào, và có thể giữ cà chua tươi trong ba tuần.""")

reading = ("""Every morning at half past five, Mr. Tam opens the door of the smallest library in the province. It is not in a building. It is on the back of his old motorbike.

Mr. Tam was a postman for thirty years, so he knows every path in the hills. When he stopped working, he noticed that children in the far villages had almost nothing to read except their school books. He built two wooden boxes, painted them green and filled them with eighty storybooks from his own house. On the first day only one girl borrowed a book, and she returned it wet because it had rained.

He did not give up. He covered every book in plastic and started to read the first page of each story aloud. Then he stopped at the most exciting moment and closed the book. “If you want to know what happens,” he said, “you must take it home.”

Five years later he has more than two thousand books, most of them presents from people who read about him in a newspaper. The boxes are still green, but there are now four other motorbikes, and their riders are former postmen, too. The girl who borrowed the first book is studying to be a teacher.""", [
 ask("What was Mr. Tam's job in the past?", "He was a postman.|He was a librarian.|He was a teacher.|He was a carpenter.", "Đọc đoạn 2.", "Mr. Tam was a postman for thirty years.", ("Thư viện là việc ông làm sau khi nghỉ.", "Cô bé mới học làm giáo viên.", "Ông chỉ đóng hai cái thùng."), "Trước đây ông Tám làm nghề gì? – Đưa thư."),
 ask("Why did he start the library?", "Children in far villages had few books to read.|He wanted to sell his old books.|A newspaper asked him to do it.|He was looking for a new job.", "Đọc đoạn 2.", "children … had almost nothing to read except their school books.", ("Ông cho mượn, không bán.", "Báo viết về ông sau này.", "Bài không nói vậy."), "Vì sao ông mở thư viện? – Trẻ em vùng xa có ít sách đọc."),
 ask("Why did he cover the books in plastic?", "To protect them from rain|To make them look new|To hide the titles|To make them heavier", "Nối đoạn 2 và 3.", "Cuốn đầu tiên bị ướt vì mưa.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông bọc nhựa? – Để sách không bị ướt mưa."),
 ask("How did he make children want to borrow books?", "He read only the beginning of each story.|He gave them small presents.|He told them the endings.|He visited their parents.", "Đọc đoạn 3.", "He read the first page and stopped at the most exciting moment.", ("Bài không nói vậy.", "Ngược lại, ông dừng giữa chừng.", "Bài không nói vậy."), "Ông làm gì để trẻ muốn mượn sách? – Chỉ đọc phần mở đầu."),
 ask("What does the word “former” in the last paragraph mean?", "who used to be|who want to be|who are famous|who are young", "Đoán nghĩa: former postmen, too – giống ông Tám.", "Họ từng đưa thư như ông.", ("Nghĩa là muốn trở thành.", "Bài không nói họ nổi tiếng.", "Bài không nói tuổi."), "Từ “former” nghĩa là gì? – Đã từng là."),
], """Câu chuyện thư viện trên xe máy: đọc kĩ nguyên nhân – kết quả ở từng đoạn.""",
"""Mỗi sáng lúc năm rưỡi, ông Tám mở cửa thư viện nhỏ nhất tỉnh. Nó không nằm trong tòa nhà nào. Nó ở sau chiếc xe máy cũ của ông.

Ông Tám từng đưa thư ba mươi năm nên biết mọi con đường mòn trên đồi. Khi nghỉ việc, ông nhận ra trẻ em ở các bản xa hầu như không có gì đọc ngoài sách giáo khoa. Ông đóng hai thùng gỗ, sơn xanh và xếp vào đó tám mươi cuốn truyện của nhà mình. Ngày đầu chỉ một cô bé mượn sách, và em trả lại cuốn sách ướt vì trời mưa.

Ông không bỏ cuộc. Ông bọc nhựa từng cuốn và bắt đầu đọc to trang đầu của mỗi truyện. Rồi ông dừng ở đoạn hồi hộp nhất và gấp sách lại. “Nếu muốn biết chuyện gì xảy ra,” ông nói, “cháu phải mang về nhà.”

Năm năm sau ông có hơn hai nghìn cuốn sách, phần lớn là quà của những người đọc về ông trên báo. Hai chiếc thùng vẫn màu xanh, nhưng nay có thêm bốn chiếc xe máy nữa, và người lái cũng từng là người đưa thư. Cô bé mượn cuốn sách đầu tiên đang học để trở thành cô giáo.""")

rws = (
 rw("The moment I opened the gate, the dog ran out.", "No sooner", "had I opened the gate than the dog ran out", "No sooner had + S + V3 + than.", "The moment → No sooner … than.", "Tôi vừa mở cổng thì con chó chạy ra."),
 rw("My grandfather doesn't intend to sell his boat.", "My grandfather has no intention", "of selling his boat", "have no intention of V-ing.", "doesn't intend to → has no intention of.", "Ông tôi không có ý định bán chiếc thuyền."),
 rw("The box was so heavy that nobody could lift it.", "It was such", "a heavy box that {nobody|no one} could lift it", "such + a + adj + N + that.", "so heavy → such a heavy box.", "Đó là chiếc hộp nặng đến mức không ai nhấc nổi."),
 rw("“Why don't we plant some flowers here?” said Hoa.", "Hoa suggested", "{planting|that we should plant|that we plant|that they should plant|that they plant|we should plant|we plant} some flowers {there|here}", "suggest + V-ing.", "Why don't we → suggested planting.", "Hoa đề nghị trồng ít hoa ở đó."),
 rw("People believe that the castle is over 500 years old.", "The castle", "is believed to be over 500 years old", "S + be believed + to V.", "People believe that it is → is believed to be.", "Người ta tin rằng tòa lâu đài hơn 500 năm tuổi."),
 """• No sooner … than. • no intention of V-ing. • such a … that. • suggest V-ing. • be believed to V.""")

cues = (
 cu("We / be / proud / our school / because / it / have / a long history.", "We are proud of our school because it has a long history", "proud of.", "are proud of … it has.", "Chúng tôi tự hào về trường vì trường có lịch sử lâu đời."),
 cu("My brother / rather / stay / home / than / go / the party.", "My brother would rather stay {at home|home} than go to the party", "would rather V than V.", "would rather stay … than go.", "Anh tôi thà ở nhà còn hơn đi dự tiệc."),
 cu("This / be / the most / interesting / story / I / ever / read.", "This is the most interesting story {I have|that I have} ever read", "So sánh nhất + hiện tại hoàn thành.", "the most interesting … have ever read.", "Đây là truyện hay nhất tôi từng đọc."),
 cu("The police / look / the man / who / steal / the painting / last week.", "The police are looking for the man who stole the painting last week || The police have been looking for the man who stole the painting last week", "look for: tìm kiếm; police là số nhiều.", "are looking for … who stole.", "Cảnh sát đang tìm người đàn ông đánh cắp bức tranh tuần trước."),
 cu("Not only / Lan / but also / her sisters / be / good / swimming.", "Not only Lan but also her sisters are good at swimming", "Not only A but also B: động từ theo B.", "her sisters are; good at.", "Không chỉ Lan mà các chị của bạn ấy cũng bơi giỏi."),
 """• proud of. • would rather V than V. • the most … ever. • look for. • not only … but also.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
