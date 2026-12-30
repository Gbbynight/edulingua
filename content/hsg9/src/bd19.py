from kit9 import *

mcq = ([
 mc(G, "If my brother ___ his ankle last week, he would be playing in the final this afternoon.", "hadn't sprained|didn't sprain|wouldn't have sprained|hasn't sprained", "Câu điều kiện hỗn hợp: If + quá khứ hoàn thành, would + V (kết quả ở hiện tại).", "last week (quá khứ), kết quả là this afternoon → hadn't sprained.", ("Giả định trái với quá khứ cần had + V3.", "Mệnh đề if không dùng would have.", "Hiện tại hoàn thành không đi với last week và không diễn tả giả định."), "Nếu tuần trước anh tôi không bị bong gân mắt cá thì chiều nay anh ấy đã được chơi trận chung kết."),
 mc(G, "This was the first bridge in our district ___ entirely of bamboo.", "to be made|being made|to make|it was made", "the first + danh từ + to V; nghĩa bị động → to be V3.", "Cây cầu được làm → to be made.", ("Sau the first … dùng to V, không dùng being V3.", "to make mang nghĩa chủ động.", "Thừa chủ ngữ it."), "Đây là cây cầu đầu tiên ở huyện tôi được làm hoàn toàn bằng tre."),
 mc(G, "My uncle insisted ___ the cost of the taxi between us.", "on sharing|to share|sharing|on share", "insist on + V-ing: nhất quyết đòi làm gì.", "→ insisted on sharing.", ("insist không đi với to V.", "Thiếu giới từ on.", "Sau giới từ on phải là V-ing."), "Chú tôi nhất quyết đòi chia đôi tiền taxi."),
 mc(G, "The actor came on stage in ___ hat.", "a funny red paper|a red funny paper|a paper red funny|a funny paper red", "Trật tự tính từ: ý kiến – màu sắc – chất liệu.", "funny (ý kiến) – red (màu) – paper (chất liệu).", ("Ý kiến đứng trước màu sắc.", "Chất liệu phải đứng sát danh từ.", "Màu sắc đứng trước chất liệu."), "Diễn viên bước ra sân khấu với một chiếc mũ giấy màu đỏ ngộ nghĩnh."),
 mc(G, "Hurry up! The boat is just about ___.", "to leave|leaving|leave|to leaving", "be about to V: sắp sửa làm gì.", "is about → to leave.", ("be about không đi với V-ing theo nghĩa sắp sửa.", "Thiếu to.", "Sau to ở đây là động từ nguyên mẫu."), "Nhanh lên! Thuyền sắp rời bến rồi."),
 mc(G, "Villagers were warned not to drink the ___ water from the old well.", "contaminated|contaminating|contaminate|contamination", "V3 làm tính từ mang nghĩa bị động.", "Nước bị nhiễm bẩn → contaminated.", ("contaminating: gây ô nhiễm (chủ động).", "Động từ không bổ nghĩa cho danh từ.", "Danh từ, không hợp vị trí này."), "Dân làng được cảnh báo không uống nước nhiễm bẩn từ cái giếng cũ."),
 mc(V, "The rescue of the two fishermen ___ the headlines in every newspaper.", "hit|beat|knocked|met", "hit the headlines: lên trang nhất, gây chú ý trên báo.", "Kết hợp từ → hit.", ("Không nói beat the headlines.", "Không nói knocked the headlines.", "Không nói met the headlines."), "Vụ giải cứu hai ngư dân lên trang nhất mọi tờ báo.", ["hit the headlines|hɪt ðə ˈhedlaɪnz|lên trang nhất"]),
 mc(V, "Grandpa told the story so well that the children ___ on his every word.", "hung|stood|kept|sat", "hang on somebody's every word: chăm chú lắng nghe từng lời.", "Cụm cố định → hung.", ("Không nói stand on one's word theo nghĩa này.", "keep on + V-ing: tiếp tục làm gì.", "Không nói sit on one's word."), "Ông kể chuyện hay đến mức lũ trẻ nuốt từng lời của ông."),
 mc(V, "I can't promise to win, but I'll do the job to the best of my ___.", "ability|possibility|chance|quality", "to the best of my ability: hết khả năng của mình.", "Cụm cố định → ability.", ("possibility: khả năng xảy ra.", "chance: cơ hội.", "quality: chất lượng, phẩm chất."), "Tôi không hứa sẽ thắng, nhưng tôi sẽ làm việc này hết khả năng."),
 mc(V, "It took my grandmother months to ___ the loss of her old dog.", "get over|get off|get through to|get by", "get over: vượt qua (cú sốc, nỗi buồn).", "Nỗi buồn → get over.", ("get off: xuống (xe).", "get through to: liên lạc được với, làm cho hiểu.", "get by: xoay xở sống."), "Bà tôi mất hàng tháng mới nguôi nỗi buồn mất con chó già."),
 mc(V, "It is ___ knowledge in our town that the bakery is going to close.", "common|usual|ordinary|average", "common knowledge: điều ai cũng biết.", "Kết hợp từ → common.", ("Không nói usual knowledge.", "Không nói ordinary knowledge theo nghĩa này.", "average: trung bình."), "Ở thị trấn tôi ai cũng biết tiệm bánh sắp đóng cửa."),
 mc(C, "“Could you give me a hand with this heavy box?” – “___”", "Sure. Where do you want it?|Yes, it's in my hand.|No, thanks. I'm full.|Congratulations!", "give somebody a hand: giúp ai một tay.", "Lời nhờ giúp → đồng ý và hỏi chỗ đặt hộp.", ("Hiểu sai: give a hand không nói về bàn tay.", "Lời từ chối đồ ăn.", "Lời chúc mừng."), "“Bạn giúp mình một tay với cái hộp nặng này được không?” – “Được chứ. Bạn muốn đặt nó ở đâu?”"),
], """• Điều kiện hỗn hợp: If + had V3 …, would V (now). • the first … to be V3. • insist on V-ing. • be about to V. • V3 làm tính từ bị động. • hit the headlines; hang on every word; to the best of my ability; get over; common knowledge.""")

wfs = ([
 fw("New pupils often feel ___ during their first few weeks, so be kind to them. (SECURE)", "insecure", "secure → insecure: thiếu tự tin, bất an.", "Cần người khác tử tế → nghĩa phủ định insecure.", "Học sinh mới thường thấy bất an trong mấy tuần đầu, vì vậy hãy đối xử tốt với các bạn.", ["insecure|ˌɪnsɪˈkjʊə|bất an, thiếu tự tin"]),
 fw("A hundred years ago, a journey to the moon was simply ___. (THINK)", "unthinkable", "think → unthinkable: không thể tưởng tượng nổi.", "Sau was cần tính từ, nghĩa phủ định → unthinkable.", "Một trăm năm trước, một chuyến đi lên mặt trăng đơn giản là không thể tưởng tượng nổi.", ["unthinkable|ʌnˈθɪŋkəbl|không thể tưởng tượng nổi"]),
 fw("Lan ___ deleted all her holiday photos while she was cleaning up her phone. (ACCIDENT)", "accidentally", "accident → accidental → accidentally: vô tình.", "Bổ nghĩa cho deleted → trạng từ.", "Lan vô tình xóa hết ảnh đi nghỉ khi đang dọn dẹp điện thoại.", ["accidentally|ˌæksɪˈdentəli|vô tình"]),
 fw("Drawings made by ___ people were found on the walls of the cave. (HISTORY)", "prehistoric", "history → historic → prehistoric: thời tiền sử.", "Người vẽ hình trên vách hang → prehistoric.", "Người ta tìm thấy hình vẽ của người tiền sử trên vách hang.", ["prehistoric|ˌpriːhɪˈstɒrɪk|thuộc thời tiền sử"]),
 fw("No one can say with any ___ when the next storm will arrive. (CERTAIN)", "certainty", "certain → certainty: sự chắc chắn.", "Sau with any cần danh từ → certainty.", "Không ai có thể nói chắc chắn khi nào cơn bão tiếp theo sẽ tới.", ["certainty|ˈsɜːtnti|sự chắc chắn"]),
 fw("The bus company closed the route because it was ___; most of the seats were empty. (PROFIT)", "unprofitable", "profit → profitable → unprofitable: không có lãi.", "Ghế trống nhiều → unprofitable.", "Công ty xe buýt đóng tuyến đó vì không có lãi; hầu hết ghế đều trống.", ["unprofitable|ʌnˈprɒfɪtəbl|không có lãi"]),
 fw("I found this flat through an ___ in the local newspaper. (ADVERTISE)", "advertisement|advert|ad", "advertise → advertisement: mẩu quảng cáo.", "Sau an cần danh từ đếm được → advertisement.", "Tôi tìm được căn hộ này nhờ một mẩu quảng cáo trên báo địa phương.", ["advertisement|ədˈvɜːtɪsmənt|quảng cáo"]),
 fw("There were over two hundred ___ in the swimming race, but only ten won prizes. (COMPETE)", "competitors", "compete → competitor: người thi đấu; sau two hundred dùng số nhiều.", "Hai trăm người dự thi → competitors.", "Có hơn hai trăm người thi bơi, nhưng chỉ mười người đoạt giải.", ["competitor|kəmˈpetɪtə|người thi đấu"]),
], """• Phủ định: insecure, unthinkable, unprofitable. • Trạng từ: accidentally. • Danh từ: certainty, advertisement, competitors. • Tiền tố pre-: prehistoric (trước khi có lịch sử thành văn).""")

errors = ([
 fix("The [more careful] you read the instructions, the fewer mistakes you will make.", "more carefully", "The + so sánh hơn …, the + so sánh hơn …; bổ nghĩa động từ dùng trạng từ.", "read → more carefully.", "Bạn đọc hướng dẫn càng cẩn thận thì càng ít mắc lỗi."),
 fix("There are thousands of insects in this forest that [has never been] given a name.", "have never been", "Động từ trong mệnh đề quan hệ hòa hợp với danh từ đứng trước that.", "insects (số nhiều) → have.", "Trong khu rừng này có hàng nghìn loài côn trùng chưa từng được đặt tên."),
 fix("The belief that carrots improve your eyesight [have been] questioned by many doctors.", "has been", "Chủ ngữ chính là The belief (số ít).", "→ has been questioned.", "Niềm tin cho rằng cà rốt giúp sáng mắt đã bị nhiều bác sĩ nghi ngờ."),
 fix("Photos of the old market can [find] in the town museum.", "be found", "Bị động với động từ khuyết thiếu: can be + V3.", "Ảnh được tìm thấy → be found.", "Có thể tìm thấy ảnh khu chợ cũ trong bảo tàng thị trấn."),
 fix("The ending of the film is quite different [with] the ending of the book.", "from|to|than", "different from (to): khác với.", "different đi với from (to; người Mỹ còn dùng than).", "Kết thúc của bộ phim khá khác với kết thúc của cuốn sách."),
], """• The more carefully …, the fewer …. • Hòa hợp chủ ngữ và động từ khi có mệnh đề xen giữa. • can be V3. • different from.""")

preps = ([
 pp("Have you ever listened to any songs ___ Trinh Cong Son?", "by|of", "by + tác giả.", "Bài hát do ai sáng tác → by.", "Bạn đã bao giờ nghe bài hát nào của Trịnh Công Sơn chưa?"),
 pp("The mayor promised to find an answer ___ the parking problem.", "to", "answer to something: lời giải cho.", "answer đi với to.", "Thị trưởng hứa sẽ tìm lời giải cho vấn đề đỗ xe."),
 pp("They fell in love ___ first sight, on a crowded train.", "at", "at first sight: ngay từ cái nhìn đầu tiên.", "Cụm cố định → at.", "Họ yêu nhau từ cái nhìn đầu tiên, trên một chuyến tàu đông người."),
 pp("The fire alarm went ___ in the middle of our history test.", "off", "go off: (chuông) reo.", "Chuông báo cháy reo → went off.", "Chuông báo cháy reo giữa giờ kiểm tra lịch sử của chúng tôi."),
 pp("The band broke ___ in 2015, but the members are still good friends.", "up", "break up: tan rã, chia tay.", "Ban nhạc tan rã → broke up.", "Ban nhạc tan rã năm 2015, nhưng các thành viên vẫn là bạn tốt."),
], """• by + tác giả; an answer to; at first sight; go off: reo; break up: tan rã.""")

cl = ("Đọc bài về nhà văn, họa sĩ Beatrix Potter và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Beatrix Potter was born in London in 1866. She did not go to school; {1}, she was taught at home. She was often lonely, so she filled her room with pets and spent hours {2} pictures of them.

In 1893 she heard that a little boy she knew was ill in bed. To {3} him up, she sent him a letter with a story about four rabbits. Years later she decided to {4} the letter into a book. Several publishers said no, so she used her own money to have 250 copies {5}. People loved them. In 1902 a publisher who had once {6} her down brought out The Tale of Peter Rabbit in colour, and it was a great success.

With the money from her books she bought a farm in the Lake District, an area of hills and water in the north of England. {7} she grew older, she wrote less and became a sheep farmer. When she died in 1943, she {8} her land to the nation, so that everyone could enjoy it for ever.""",
[
 ("instead|besides|therefore|otherwise", "instead: thay vào đó.", "Không tới trường mà học ở nhà → instead.", ("besides: hơn nữa.", "therefore: vì vậy, không hợp nghĩa thay thế.", "otherwise: nếu không thì.")),
 ("drawing|to draw|draw|drawn", "spend + thời gian + V-ing.", "spent hours drawing.", ("spend time không đi với to V.", "Thiếu -ing.", "V3 không đi sau spend time.")),
 ("cheer|bring|wake|give", "cheer somebody up: làm ai vui lên.", "Cậu bé ốm, cần được vui lên → cheer.", ("bring somebody up: nuôi dạy.", "wake somebody up: đánh thức ai.", "give somebody up: từ bỏ ai.")),
 ("turn|write|do|move", "turn A into B: biến A thành B.", "Biến bức thư thành sách → turn.", ("Không nói write a letter into a book.", "Không nói do … into a book.", "move into: chuyển vào ở.")),
 ("printed|print|printing|to print", "have something + V3: thuê, nhờ người khác làm.", "have 250 copies printed.", ("have + vật + V3, không dùng nguyên mẫu.", "V-ing mang nghĩa chủ động.", "Không có cấu trúc have something to print theo nghĩa này.")),
 ("turned|put|let|broken", "turn somebody down: từ chối ai.", "Từng từ chối bà → had turned her down.", ("put somebody down: chê bai.", "let somebody down: làm thất vọng; trước đó nói nhà xuất bản đã said no.", "break down: hỏng.")),
 ("As|Until|Unless|Although", "as: khi, trong lúc (hai việc cùng thay đổi).", "Càng lớn tuổi càng viết ít → As.", ("until: cho tới khi.", "unless: trừ khi.", "although: mặc dù, không hợp nghĩa.")),
 ("left|gave up|lent|sent", "leave something to somebody: để lại cho ai (khi qua đời).", "Khi mất, bà để lại đất → left.", ("give up: từ bỏ.", "lend: cho mượn, không phải mãi mãi.", "Không thể gửi đất.")),
],
"""• instead: thay vào đó; spend time V-ing; cheer somebody up; turn A into B; have something V3; turn somebody down: từ chối; leave something to somebody.""",
"""Beatrix Potter sinh ở London năm 1866. {1}Bà không tới trường; thay vào đó, bà được dạy học ở nhà. {2}Bà thường cô đơn, nên bà nuôi đầy thú cưng trong phòng và dành hàng giờ vẽ chúng.

Năm 1893, bà nghe tin một cậu bé quen bị ốm nằm trên giường. {3}Để cậu vui lên, bà gửi cho cậu một bức thư kể chuyện bốn chú thỏ. {4}Nhiều năm sau, bà quyết định biến bức thư thành một cuốn sách. {5}Vài nhà xuất bản từ chối, nên bà dùng tiền của mình để cho in 250 cuốn. Mọi người rất thích. {6}Năm 1902, một nhà xuất bản từng từ chối bà đã phát hành Chuyện thỏ Peter bản in màu, và cuốn sách thành công lớn.

Với số tiền từ sách, bà mua một nông trại ở Lake District, vùng đồi và hồ ở miền bắc nước Anh. {7}Khi lớn tuổi hơn, bà viết ít đi và trở thành người nuôi cừu. {8}Khi mất năm 1943, bà để lại đất đai cho đất nước, để mọi người được tận hưởng mãi mãi.""")

reading = ("Đọc bài về một năm du học của Minh Anh và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""When Minh Anh, sixteen, won a place at a school in northern Japan for a year, everyone in her family celebrated except her. She had studied Japanese for only eight months, and she had never even slept a night away from home.

The first weeks were as hard as she had feared. In class the teacher spoke too fast, and at lunch she smiled and nodded without understanding the jokes. She rang home every evening and cried. Then her host mother made a rule: only one call home a week. "I thought she was being cruel," says Minh Anh. "In fact, it was the kindest thing anyone did for me. I had to talk to the people around me."

She joined the school tea club, not because she liked tea, but because nobody there talked much. While the others learned to pour, she learned to listen. By January, when the snow was higher than the windows of the classroom, she suddenly noticed that she was laughing at a joke at the right moment.

Her marks in mathematics went down a little that year, and she missed her grandfather's eightieth birthday. She does not pretend that these things were unimportant. "But I used to wait for somebody to help me," she says. "Now I ask myself first what I can do." Last month a student from Hokkaido arrived at her school in Vietnam. Minh Anh has already told her about the rule.""",
[
 ask("How did Minh Anh feel when she won the place?", "She was worried.|She was the happiest person in the family.|She was angry with her parents.|She was proud of her Japanese.", "Tìm ý: everyone … celebrated except her.", "Mới học tiếng Nhật tám tháng, chưa từng xa nhà, và đoạn 2 viết “as hard as she had feared” → lo lắng.", ("Cả nhà ăn mừng, trừ bạn ấy.", "Bài không nói bạn ấy giận bố mẹ.", "Bạn ấy mới học tiếng Nhật có tám tháng nên không tự tin."), "Minh Anh cảm thấy thế nào khi giành được suất học? – Bạn ấy lo lắng."),
 ask("Why did the host mother make the rule about calls?", "To make Minh Anh talk to people in Japan|To save money on the telephone bill|To give Minh Anh more time for mathematics|To punish her for crying", "Tìm ý: kết quả của quy định.", "“I had to talk to the people around me” → quy định giúp bạn ấy nói chuyện với người xung quanh.", ("Bài không nhắc tới tiền điện thoại.", "Môn toán chỉ được nhắc ở đoạn cuối, không liên quan.", "Minh Anh gọi đó là việc tử tế nhất, không phải hình phạt."), "Vì sao bác chủ nhà người Nhật đặt ra quy định gọi điện? – Để Minh Anh nói chuyện với mọi người ở Nhật."),
 ask("Why did she choose the tea club?", "It was a quiet place.|She loved Japanese tea.|Her host mother belonged to it.|It was the only club at the school.", "Tìm ý: not because … but because ….", "“because nobody there talked much” → nơi yên tĩnh.", ("Bài viết: “not because she liked tea”.", "Bài không nói bác chủ nhà tham gia câu lạc bộ.", "Bài không nói trường chỉ có một câu lạc bộ."), "Vì sao bạn ấy chọn câu lạc bộ trà đạo? – Vì đó là nơi yên tĩnh."),
 ask("What does the joke in January show?", "Her Japanese had improved a lot.|Her classmates were laughing at her.|She was good at telling funny stories.|She only pretended to understand.", "Suy luận: laughing at a joke at the right moment.", "Cười đúng lúc nghĩa là đã hiểu câu chuyện → tiếng Nhật tiến bộ nhiều.", ("Bạn ấy cười chuyện đùa, không phải bị cười.", "Bạn ấy nghe chuyện đùa chứ không kể.", "Giả vờ hiểu là chuyện của những tuần đầu."), "Chuyện cười hồi tháng Giêng cho thấy điều gì? – Tiếng Nhật của bạn ấy đã tiến bộ nhiều."),
 ask("According to the last paragraph, what has changed in Minh Anh?", "She has become more independent.|She has lost interest in school.|She no longer misses her family.|She thinks that the year was a mistake.", "Tìm ý: I used to … Now I ….", "Trước đây chờ người giúp, nay tự hỏi mình làm được gì → tự lập hơn.", ("Điểm toán giảm một chút, không có nghĩa là chán học.", "Bạn ấy coi việc lỡ sinh nhật ông là chuyện quan trọng.", "Bài không có ý hối tiếc về cả năm học."), "Theo đoạn cuối, Minh Anh đã thay đổi thế nào? – Bạn ấy tự lập hơn."),
], """• host mother: người mẹ trong gia đình bản xứ mà du học sinh ở cùng. • as hard as she had feared: khó đúng như đã lo. • at the right moment: đúng lúc.
Mẹo làm bài: cấu trúc not because … but because … luôn đưa lí do thật ở vế sau.""",
"""Khi Minh Anh, mười sáu tuổi, giành được một suất học một năm ở một trường miền bắc Nhật Bản, cả nhà đều ăn mừng, trừ bạn ấy. Bạn ấy mới học tiếng Nhật được tám tháng, và chưa từng ngủ xa nhà lấy một đêm.

Những tuần đầu khó đúng như bạn ấy đã lo. Trong lớp, giáo viên nói quá nhanh, còn vào giờ ăn trưa bạn ấy mỉm cười gật đầu mà không hiểu những câu đùa. Tối nào bạn ấy cũng gọi về nhà và khóc. Rồi bác chủ nhà nơi bạn ấy ở đặt ra một quy định: mỗi tuần chỉ gọi về nhà một lần. "Em đã nghĩ bác ấy thật nhẫn tâm," Minh Anh kể. "Thật ra đó là điều tử tế nhất mà ai đó từng làm cho em. Em buộc phải nói chuyện với những người xung quanh."

Bạn ấy tham gia câu lạc bộ trà đạo của trường, không phải vì thích trà, mà vì ở đó không ai nói nhiều. Trong khi các bạn khác học cách rót trà, bạn ấy học cách lắng nghe. Đến tháng Giêng, khi tuyết cao hơn cả cửa sổ lớp học, bạn ấy bỗng nhận ra mình đang cười một câu đùa đúng lúc.

Năm đó điểm toán của bạn ấy giảm một chút, và bạn ấy lỡ mất sinh nhật tám mươi tuổi của ông. Bạn ấy không giả vờ rằng những điều đó không quan trọng. "Nhưng trước đây em thường chờ ai đó giúp mình," bạn ấy nói. "Bây giờ em tự hỏi trước xem mình làm được gì." Tháng trước, một học sinh từ Hokkaido tới trường bạn ấy ở Việt Nam. Minh Anh đã kể cho bạn đó nghe về quy định kia rồi.""")

op = ("Đọc bài về công việc làm thêm đầu tiên và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Are you thinking of finding a holiday job? Before you start {1} for one, sit down with a piece of paper. Write down what you are good {2} and what you really enjoy. A person who hates getting up early should not work in a bakery!

Next, tell everybody you know. Many jobs are never advertised, {3} the best way to hear about them is to talk to neighbours and relatives. When you go to meet the owner of a shop or a café, arrive a {4} minutes early and wear clean, simple clothes. It is normal to feel nervous, but try to look the person {5} the eye and speak clearly.

Don't be afraid {6} asking questions. You should know {7} many hours a day you will work and when you will be paid. Finally, if the answer is no, don't give {8}. Say thank you, go home, and try the next place on your list.""",
[
 ("looking|searching|hunting|applying", "look for: tìm kiếm; start + V-ing.", "start looking for one (= a job)."),
 ("at", "good at: giỏi về.", "what you are good at."),
 ("so|and", "so: vì vậy.", "Nhiều việc không đăng quảng cáo → so cách tốt nhất là hỏi người quen."),
 ("few", "a few + danh từ đếm được số nhiều: một vài.", "a few minutes early."),
 ("in", "look somebody in the eye: nhìn thẳng vào mắt ai.", "look the person in the eye."),
 ("of", "be afraid of + V-ing: sợ.", "Don't be afraid of asking."),
 ("how", "how many + danh từ số nhiều.", "how many hours a day."),
 ("up", "give up: bỏ cuộc.", "don't give up."),
],
"""• look for; good at; a few minutes; look somebody in the eye; afraid of; how many; give up.""",
"""Bạn đang định tìm một công việc làm thêm trong kì nghỉ? {1}Trước khi bắt đầu tìm việc, hãy ngồi xuống với một tờ giấy. {2}Viết ra những gì bạn giỏi và những gì bạn thật sự thích. Người ghét dậy sớm thì không nên làm ở tiệm bánh mì!

Tiếp theo, hãy nói với tất cả những người bạn quen. {3}Nhiều công việc không bao giờ được đăng quảng cáo, vì vậy cách tốt nhất để biết là trò chuyện với hàng xóm và họ hàng. {4}Khi tới gặp chủ cửa hàng hay quán cà phê, hãy đến sớm vài phút và mặc quần áo sạch sẽ, đơn giản. {5}Hồi hộp là chuyện bình thường, nhưng hãy cố nhìn thẳng vào mắt người đối diện và nói rõ ràng.

{6}Đừng ngại đặt câu hỏi. {7}Bạn nên biết mỗi ngày mình làm bao nhiêu tiếng và khi nào được trả lương. {8}Cuối cùng, nếu câu trả lời là không, đừng bỏ cuộc. Hãy cảm ơn, về nhà, và thử nơi tiếp theo trong danh sách.""")

rws = ([
 re_("Why does my little sister always hide my glasses? → If only my little sister ___ my glasses!", ["wouldn't always hide", "would not always hide", "didn't always hide", "did not always hide", "wouldn't hide", "would not hide", "didn't hide", "did not hide", "would stop hiding", "wouldn't keep hiding", "didn't keep hiding", "wasn't always hiding", "weren't always hiding", "stopped hiding", "would not keep hiding"], "If only + would/quá khứ đơn: giá mà (phàn nàn về hiện tại).", "Hiện tại → wouldn't always hide / didn't always hide.", "Giá mà em gái tôi đừng lúc nào cũng giấu kính của tôi!"),
 re_("My grandfather distrusts online banking strongly. → My grandfather has a ___ online banking.", ["strong distrust of", "strong mistrust of", "deep distrust of", "deep mistrust of"], "a strong distrust of: sự không tin tưởng sâu sắc.", "distrusts strongly → a strong distrust of.", "Ông tôi rất không tin tưởng dịch vụ ngân hàng trực tuyến."),
 re_("You can go out to play only after you have washed the dishes. → Only after you have washed the dishes ___ to play.", ["can you go out", "may you go out", "are you allowed to go out", "will you be allowed to go out"], "Only after + mệnh đề, trợ động từ + S + V (đảo ngữ ở mệnh đề chính).", "→ can you go out.", "Chỉ sau khi rửa bát xong con mới được ra ngoài chơi."),
 re_("Hoa never thought that her best friend had told a lie. → At no time ___ that her best friend had told a lie.", ["did Hoa think", "did she think", "did Hoa ever think", "did she ever think", "did Hoa suspect"], "At no time + trợ động từ + S + V: chưa lúc nào.", "never thought (quá khứ đơn) → did Hoa think.", "Chưa lúc nào Hoa nghĩ rằng bạn thân của mình đã nói dối."),
 re_("The boat didn't sink because the captain was so quick. → But for the captain's quickness, the boat ___.", ["would have sunk", "might have sunk", "could have sunk"], "But for + danh từ, S + would have + V3.", "didn't sink (quá khứ) → would have sunk.", "Nếu không nhờ thuyền trưởng nhanh nhẹn, con thuyền đã chìm."),
 re_("You are not allowed to take photographs inside the temple. → Taking photographs inside the temple ___.", ["is not allowed", "isn't allowed", "is forbidden", "is not permitted", "isn't permitted", "is prohibited", "is against the rules", "is banned"], "V-ing làm chủ ngữ + is + V3.", "are not allowed → is not allowed / is forbidden.", "Không được chụp ảnh bên trong đền."),
], """• If only + would / quá khứ đơn. • a strong distrust of. • Only after … can you …; At no time did …. • But for + N, would have V3. • V-ing làm chủ ngữ số ít.""")

kws = ([
 key("I was about to give up when I found the key. (VERGE) → I was ___ up when I found the key.", ["on the verge of giving"], "on the verge of + V-ing: sắp sửa, đến bờ vực.", "was about to give up → was on the verge of giving up.", "Tôi sắp bỏ cuộc thì tìm thấy chìa khóa."),
 key("My cousin persuaded me to enter the cooking contest. (INTO) → My cousin talked ___ the cooking contest.", ["me into entering", "me into joining", "me into taking part in"], "talk somebody into + V-ing: thuyết phục ai làm gì.", "persuaded me to enter → talked me into entering.", "Anh họ tôi thuyết phục tôi tham gia cuộc thi nấu ăn."),
 key("“Can I stay at your house for two nights, Peter?” Tim asked. (PUT) → Tim asked Peter if he could ___ for two nights.", ["put him up", "put Tim up", "put him up at his house"], "put somebody up: cho ai ở nhờ.", "stay at your house → put him up.", "Tim hỏi Peter có thể cho cậu ở nhờ hai đêm không."),
 key("I couldn't stop thinking about the match. (MIND) → I couldn't ___ the match.", ["take my mind off", "get my mind off", "keep my mind off"], "take one's mind off something: thôi nghĩ về việc gì.", "→ take my mind off.", "Tôi không thể thôi nghĩ về trận đấu."),
 key("Even when it rains all day, Aunt Hai is optimistic. (BRIGHT) → Even when it rains all day, Aunt Hai looks on ___.", ["the bright side", "the bright side of things", "the bright side of life"], "look on the bright side: nhìn vào mặt tích cực.", "is optimistic → looks on the bright side.", "Ngay cả khi trời mưa cả ngày, dì Hai vẫn lạc quan."),
], """• on the verge of V-ing. • talk somebody into V-ing. • put somebody up: cho ở nhờ. • take one's mind off. • look on the bright side.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe một chương trình phát thanh phỏng vấn Emma, một sinh viên đang thực tập ở đài truyền hình. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Today I'm talking to Emma, who has spent the summer working at a television station. Emma, how did you get the job?
Emma: Well, I didn't see an advertisement or anything. I just wrote a letter to the station and asked if they needed help.
Host: That was brave. And do they pay you?
Emma: They pay for my bus ticket and my lunch, but I don't get a salary. I knew that from the beginning.
Host: So what does a normal day look like?
Emma: I thought I would meet famous people all day. In fact, I spend most of my time checking facts for the news team.
Host: Checking facts?
Emma: Yes. If a reporter says that a bridge is fifty years old, I have to find out whether that is true.
Host: Is it boring?
Emma: Not at all. It's like being a detective. The hard part is getting up. I have to be at my desk at five in the morning.
Host: Five! What was your worst moment?
Emma: I once carried a tray of coffee into the studio while they were filming. The whole country saw me!
Host: Oh dear! And what's next for you?
Emma: I used to dream of being on screen. Now I'd rather work behind the camera, as a writer. I'm going back to university in October to finish my course.
Host: Good luck, Emma!""",
[
 lq("How did Emma get her job at the television station?", "She wrote to the station herself.|She answered an advertisement.|A teacher spoke to the station.|She won a competition.", "“I just wrote a letter to the station and asked if they needed help.”", ("Emma nói: “I didn't see an advertisement.”", "Bài không nhắc tới giáo viên.", "Bài không nhắc tới cuộc thi."), "Emma có được công việc bằng cách nào? – Cô ấy tự viết thư cho đài."),
 lq("What does the station give Emma?", "Money for travel and food|A small salary|A free course|Nothing at all", "“They pay for my bus ticket and my lunch, but I don't get a salary.”", ("Emma không có lương.", "Khóa học là ở trường đại học của Emma.", "Đài trả tiền xe buýt và bữa trưa."), "Đài trả cho Emma khoản gì? – Tiền đi lại và tiền ăn."),
 lq("What does Emma do most of the time?", "She finds out if information is correct.|She meets famous people.|She makes coffee for the reporters.|She repairs the cameras.", "“I spend most of my time checking facts for the news team.”", ("Đó là điều Emma tưởng trước khi vào làm.", "Khay cà phê chỉ là một lần gặp sự cố.", "Bài không nói tới việc sửa máy quay."), "Phần lớn thời gian Emma làm gì? – Kiểm tra xem thông tin có đúng không."),
 lq("What does Emma find difficult?", "Starting work very early|Doing boring work|Talking to detectives|Writing long letters", "“The hard part is getting up. I have to be at my desk at five in the morning.”", ("Emma nói công việc không chán chút nào.", "Emma chỉ ví công việc của mình như thám tử.", "Emma viết một bức thư xin việc, không nói là khó."), "Emma thấy điều gì khó? – Bắt đầu làm việc rất sớm."),
 lq("What would Emma like to be in the future?", "A television writer|A news reader|A detective|A university teacher", "“Now I'd rather work behind the camera, as a writer.”", ("Lên hình là ước mơ trước đây.", "detective chỉ là cách so sánh.", "Emma quay lại đại học để học cho xong."), "Sau này Emma muốn làm gì? – Người viết kịch bản truyền hình."),
], """• salary: lương. • behind the camera: ở hậu trường. • would rather + V: thích … hơn.
Mẹo làm bài: chú ý I thought …, In fact …; I used to …, Now … – thông tin đúng nằm ở vế sau.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi điện hỏi về lớp học buổi tối dành cho người lớn. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Woman: Good evening. Hillside Evening School. Can I help you?
Man: Hello. I'd like some information about your classes for adults, please.
Woman: Of course. Which class are you interested in? We have cooking, drawing and photography.
Man: I'd love to take better pictures, so the last one, please.
Woman: Photography. Good choice. That class is on Wednesday evenings.
Man: Oh. I thought it was on Tuesdays.
Woman: That was last year. It's Wednesday now, from seven to nine.
Man: That's fine. Where do you meet?
Woman: In the library, on the second floor.
Man: And how much is it?
Woman: It's sixty pounds for ten weeks. It was fifty, but the price went up in the spring.
Man: OK. Do I have to buy an expensive camera?
Woman: No, you can use your phone. But please bring a notebook to the first lesson.
Man: Great. Who's the teacher?
Woman: Mr Parker. He used to take photographs of animals for a magazine. His pictures of birds are wonderful.""",
[
 ln("Class chosen: ___", "photography", "Người đàn ông muốn chụp ảnh đẹp hơn, chọn lớp cuối cùng; người phụ nữ xác nhận “Photography. Good choice.”", "Lớp đã chọn: nhiếp ảnh."),
 ln("Day of the class: ___", "Wednesday|Wednesdays", "“That was last year. It's Wednesday now.” Thứ Ba là lịch của năm ngoái.", "Ngày học: thứ Tư."),
 ln("Meeting place: the ___, on the second floor", "library", "“In the library, on the second floor.”", "Nơi học: thư viện, ở tầng ba (theo cách gọi của người Anh, ground floor là tầng một, second floor là tầng ba)."),
 ln("Price for ten weeks: ___ pounds", "60|sixty", "“It's sixty pounds for ten weeks. It was fifty, but the price went up.” Năm mươi là giá cũ.", "Giá cho mười tuần: 60 bảng."),
 ln("Bring a ___ to the first lesson.", "notebook", "“please bring a notebook to the first lesson.”", "Mang một quyển vở ghi tới buổi học đầu tiên."),
 ln("For a magazine, Mr Parker took photographs of ___.", "animals", "“He used to take photographs of animals for a magazine.”", "Thầy Parker từng chụp ảnh động vật cho một tạp chí."),
], """• adult: người lớn. • go up: tăng (giá). • used to V: từng làm gì.
Mẹo làm bài: khi nghe That was last year, It was … but …, hãy bỏ thông tin cũ và ghi thông tin mới.""")

build(19, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
