from kit9 import *

mcq = ([
 mc(G, "If you had gone to bed earlier last night, you ___ so sleepy now.", "wouldn't be|wouldn't have been|won't be|hadn't been", "Điều kiện hỗn hợp: If + had V3, would + V (hiện tại).", "last night … now → wouldn't be.", ("would have V3 nói về quá khứ, câu có now.", "will không đi với If + quá khứ hoàn thành.", "Mệnh đề chính cần would."), "Nếu tối qua em đi ngủ sớm hơn thì giờ em đã không buồn ngủ thế."),
 mc(G, "Nga's handwriting is quite different from ___.", "her sister's|her sister|that of her sister's|she sister's", "So sánh cùng loại: chữ viết với chữ viết → sở hữu cách.", "= her sister's handwriting.", ("So chữ viết với người: sai lô-gic.", "Thừa: that of her sister hoặc her sister's.", "Cần tính từ sở hữu her."), "Chữ viết của Nga khá khác chữ của chị bạn ấy."),
 mc(G, "The lights are off and nobody is answering. They ___ out.", "must have gone|should have gone|can't have gone|must go", "must have V3: chắc hẳn đã.", "Đèn tắt, không ai trả lời → chắc họ đã ra ngoài.", ("should have V3: đáng lẽ nên.", "can't have V3: không thể đã, trái nghĩa.", "must go: phải đi."), "Đèn tắt và không ai trả lời. Chắc họ ra ngoài rồi."),
 mc(G, "___ bats are blind is a common mistake; in fact, they can see quite well.", "That|What|It is|Which", "That + S + V làm chủ ngữ: việc, chuyện mà.", "Mệnh đề đủ chủ ngữ, vị ngữ → That.", ("What thay cho một thành phần còn thiếu trong mệnh đề.", "Câu sẽ có hai động từ chính không nối.", "Which cần danh từ hoặc sự lựa chọn."), "Chuyện dơi bị mù là một nhầm lẫn phổ biến; thật ra chúng nhìn khá tốt."),
 mc(G, "I would love to have seen the show, but I ___ a ticket.", "couldn't get|can't get|haven't got|won't get", "would love to have V3: đã rất muốn (nhưng không được) → vế sau quá khứ.", "→ couldn't get.", ("Hiện tại không hợp với việc đã qua.", "Hiện tại không hợp với việc đã qua.", "Tương lai không hợp nghĩa."), "Tôi đã rất muốn xem buổi diễn, nhưng không mua được vé."),
 mc(G, "___ the exercise was, everyone in the class finished it.", "Difficult as|As difficult|Although difficult|Despite difficult", "Tính từ + as + S + be: mặc dù.", "→ Difficult as the exercise was.", ("Sai trật tự.", "Although difficult không đi với the exercise was phía sau.", "Despite + danh từ/V-ing."), "Dù bài tập khó, cả lớp ai cũng làm xong."),
 mc(V, "Our bus driver is always ___; you can set your watch by him.", "punctual|patient|sociable|formal", "punctual: đúng giờ.", "Có thể chỉnh đồng hồ theo bác ấy → rất đúng giờ.", ("patient: kiên nhẫn.", "sociable: hòa đồng.", "formal: trang trọng."), "Bác tài xế xe buýt lúc nào cũng đúng giờ; bạn có thể chỉnh đồng hồ theo bác ấy.", ["punctual|ˈpʌŋktʃuəl|đúng giờ"]),
 mc(V, "A ___ of five teachers will choose the winner of the contest.", "committee|company|category|community", "committee: ủy ban, hội đồng.", "Năm giáo viên chọn người thắng → committee.", ("company: công ti.", "category: hạng mục.", "community: cộng đồng, quá rộng."), "Một hội đồng gồm năm giáo viên sẽ chọn người thắng cuộc.", ["committee|kəˈmɪti|hội đồng, ủy ban"]),
 mc(V, "The shop agreed to ___ me my money because the kettle was broken.", "refund|reply|borrow|charge", "refund somebody something: hoàn tiền cho ai.", "Ấm hỏng → hoàn tiền.", ("reply: trả lời.", "borrow: vay, mượn.", "charge: tính tiền."), "Cửa hàng đồng ý hoàn tiền cho tôi vì chiếc ấm bị hỏng."),
 mc(V, "Nguyen Nhat Anh is a ___ writer; he has published dozens of books.", "prolific|narrow|rapid|plenty", "prolific: sáng tác nhiều.", "Hàng chục cuốn sách → prolific.", ("narrow: hẹp.", "rapid: nhanh (tốc độ), không tả nhà văn.", "plenty không phải tính từ."), "Nguyễn Nhật Ánh là nhà văn viết khỏe; ông đã xuất bản hàng chục cuốn sách.", ["prolific|prəˈlɪfɪk|sáng tác nhiều"]),
 mc(C, "“Do you think it will rain on our sports day?” – “___”", "I hope not.|I hope no.|I don't hope it.|I hope not so.", "Đáp lại mong điều đó không xảy ra: I hope not.", "Không muốn mưa → I hope not.", ("Không nói I hope no.", "Không nói I don't hope it.", "Không nói I hope not so."), "“Bạn nghĩ hôm hội thao trời có mưa không?” – “Mong là không.”"),
 mc(C, "“I'm sorry, but I can't come to your concert tonight.” – “___”", "Never mind. Maybe next time.|That's great!|Yes, I'd love to.|With pleasure.", "Đáp lại lời xin lỗi vì không tới được: Never mind.", "Bạn báo không tới được → không sao.", ("Vui mừng là bất lịch sự.", "Dùng khi nhận lời mời.", "Dùng khi nhận lời giúp."), "“Xin lỗi, tối nay mình không tới buổi hòa nhạc của bạn được.” – “Không sao. Để lần sau nhé.”"),
], """• Điều kiện hỗn hợp. • different from her sister's. • must have V3. • That + mệnh đề làm chủ ngữ. • would love to have V3. • Adj + as + S + be. • punctual, committee, refund, prolific. • I hope not.""")

wfs = ([
 fw("The nurses were praised for their ___ to their patients. (COMMIT)", "commitment", "commit → commitment: sự tận tâm.", "Sau their cần danh từ → commitment.", "Các y tá được khen vì sự tận tâm với bệnh nhân.", ["commitment|kəˈmɪtmənt|sự tận tâm, cam kết"]),
 fw("Your story is well written, but it lacks ___; I've read many like it. (ORIGIN)", "originality", "origin → original → originality: tính độc đáo.", "Sau lacks cần danh từ → originality.", "Truyện của em viết tốt nhưng thiếu độc đáo; cô đã đọc nhiều truyện giống vậy.", ["originality|əˌrɪdʒəˈnæləti|tính độc đáo"]),
 fw("Under her ___, the club has doubled its membership. (LEAD)", "leadership", "lead → leader → leadership: sự lãnh đạo.", "Under her + danh từ → leadership.", "Dưới sự dẫn dắt của chị ấy, câu lạc bộ đã tăng gấp đôi số thành viên.", ["leadership|ˈliːdəʃɪp|sự lãnh đạo"]),
 fw("There are two parks and a swimming pool in our ___. (NEIGHBOUR)", "neighbourhood|neighborhood", "neighbour → neighbourhood: khu vực lân cận.", "Sau our cần danh từ chỉ nơi → neighbourhood.", "Khu chúng tôi ở có hai công viên và một bể bơi.", ["neighbourhood|ˈneɪbəhʊd|khu lân cận"]),
 fw("My brother has had many jobs since he reached ___. (ADULT)", "adulthood", "adult → adulthood: tuổi trưởng thành.", "Sau reached cần danh từ → adulthood.", "Anh tôi đã làm nhiều nghề từ khi trưởng thành.", ["adulthood|ˈædʌlthʊd|tuổi trưởng thành"]),
 fw("Thanks to his ___, Dung passed the driving test at the fourth attempt. (PERSIST)", "persistence|persistency", "persist → persistence: sự kiên trì.", "Sau his cần danh từ → persistence.", "Nhờ kiên trì, Dũng thi đỗ bằng lái ở lần thứ tư.", ["persistence|pəˈsɪstəns|sự kiên trì"]),
 fw("Mr Bach will look after the shop in the manager's ___. (ABSENT)", "absence", "absent → absence: sự vắng mặt.", "in somebody's absence: khi ai vắng mặt.", "Ông Bách sẽ trông cửa hàng khi quản lí vắng mặt.", ["absence|ˈæbsəns|sự vắng mặt"]),
 fw("Lonely old people often keep a dog for ___. (COMPANION)", "companionship", "companion → companionship: tình bạn, sự bầu bạn.", "Sau for cần danh từ → companionship.", "Người già cô đơn thường nuôi chó để có bạn.", ["companionship|kəmˈpænjənʃɪp|sự bầu bạn"]),
], """• -ship: leadership, companionship. • -hood: neighbourhood, adulthood. • -ment: commitment. • -ity: originality. • -ence: persistence, absence.""")

errors = ([
 fix("Marie Curie was one of the greatest [scientist] of the twentieth century.", "scientists", "one of the + danh từ số nhiều.", "→ one of the greatest scientists.", "Marie Curie là một trong những nhà khoa học vĩ đại nhất thế kỉ hai mươi."),
 fix("You can't avoid [to meet] him if you work in the same office.", "meeting", "avoid + V-ing.", "→ avoid meeting.", "Bạn không thể tránh gặp anh ta nếu làm cùng văn phòng."),
 fix("Had it not [be] for the map, we would have got lost in the old town.", "been", "Had it not been for = If it hadn't been for.", "Had … + V3 → been.", "Nếu không có bản đồ thì chúng tôi đã lạc trong khu phố cổ."),
 fix("At no time did the singer [forgot] her words.", "forget", "Đảo ngữ với did + S + V nguyên mẫu.", "did … forget.", "Chưa lúc nào cô ca sĩ quên lời."),
 fix("The two brothers looked at each [another] and laughed.", "other", "each other / one another: nhau.", "each + other.", "Hai anh em nhìn nhau rồi cười."),
], """• one of the + N số nhiều. • avoid + V-ing. • Had it not been for. • At no time did + S + V. • each other.""")

preps = ([
 pp("These headphones are compatible ___ most mobile phones.", "with", "compatible with: tương thích với.", "→ compatible with.", "Tai nghe này tương thích với hầu hết điện thoại."),
 pp("We must check ___ of the hostel before noon.", "out", "check out of: trả phòng.", "→ check out of.", "Chúng ta phải trả phòng trước buổi trưa."),
 pp("They set ___ for the mountains before sunrise.", "off|out", "set off/out: khởi hành.", "→ set off.", "Họ lên đường tới vùng núi trước khi mặt trời mọc."),
 pp("I couldn't sleep, so I confided ___ my grandmother.", "in", "confide in somebody: tâm sự với ai.", "→ confided in.", "Tôi không ngủ được nên đã tâm sự với bà."),
 pp("The village is famous ___ its handmade paper.", "for", "famous for: nổi tiếng vì.", "→ famous for.", "Ngôi làng nổi tiếng với giấy làm thủ công."),
], """• compatible with; check out of; set off; confide in; famous for.""")

cl = ("Đọc bài về những bài hát cứ vang mãi trong đầu và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""You hear a song in a shop, and three hours later it is still playing in your head. Scientists have a funny name {1} this: they call it an “earworm”. Almost everybody has had one, and there is nothing to worry {2}.

Songs that become earworms are usually fairly fast, easy to sing and played on the radio again and {3}. The tune {4} is simple, but with one small surprise in it. Your brain enjoys the surprise and wants to hear it {5} more.

Earworms often come when the mind has little to do, for example when you are washing up or walking to school. So how can you get {6} of one? Trying not to think about it only makes it {7}. Some researchers suggest listening to the whole song from beginning to end. Others found that chewing gum helps, perhaps because it {8} the part of the brain that “sings” silently.""",
[
 ("for|at|with|by", "a name for something: tên gọi cho.", "a funny name for this.", ("Không nói a name at.", "Không nói a name with this.", "Không nói a name by this.")),
 ("about|with|of|at", "worry about: lo lắng về.", "nothing to worry about.", ("Không nói worry with.", "Không nói worry of.", "Không nói worry at.")),
 ("again|over|often|more", "again and again: nhiều lần.", "Cụm cố định → again and again.", ("Nói over and over, không nói again and over.", "Không nói again and often.", "Không nói again and more.")),
 ("itself|himself|its|by it", "Đại từ phản thân nhấn mạnh: the tune itself.", "The tune (số ít, vật) → itself.", ("himself chỉ người nam.", "its cần danh từ phía sau.", "Không đúng ngữ pháp.")),
 ("once|twice than|first|much of", "once more: thêm một lần nữa.", "hear it once more.", ("Không nói twice than more.", "Không nói first more.", "Không nói much of more.")),
 ("rid|out|over|hold", "get rid of: tống khứ, thoát khỏi.", "Muốn hết bài hát trong đầu → get rid of.", ("get out of: ra khỏi (một nơi).", "Không nói get over of.", "get hold of: có được, trái nghĩa.")),
 ("worse|worst|bad|more bad", "make it + tính từ so sánh hơn.", "Càng cố quên càng tệ hơn → worse.", ("So sánh nhất cần the.", "Cần so sánh với lúc trước → so sánh hơn.", "bad → worse, không dùng more bad.")),
 ("uses|wears|does|spends", "use a part of the brain: dùng một phần não.", "Nhai kẹo cao su dùng tới phần não “hát thầm”.", ("wear: mặc, đeo.", "Không nói do a part of the brain.", "spend đi với tiền, thời gian.")),
],
"""• a name for; worry about; again and again; the tune itself; once more; get rid of; make it worse.""",
"""Bạn nghe một bài hát trong cửa hàng, và ba tiếng sau nó vẫn còn vang trong đầu. {1}Các nhà khoa học có một cái tên ngộ nghĩnh cho hiện tượng này: họ gọi nó là “con sâu tai”. {2}Hầu như ai cũng từng gặp, và chẳng có gì phải lo cả.

{3}Những bài hát trở thành “sâu tai” thường khá nhanh, dễ hát và được phát đi phát lại trên đài. {4}Bản thân giai điệu thì đơn giản, nhưng có một điều bất ngờ nho nhỏ. {5}Bộ não thích điều bất ngờ đó và muốn nghe lại một lần nữa.

“Sâu tai” thường đến khi đầu óc rảnh rỗi, chẳng hạn khi bạn rửa bát hay đi bộ tới trường. {6}Vậy làm sao để thoát khỏi nó? {7}Cố không nghĩ tới chỉ làm nó tệ hơn. Một số nhà nghiên cứu khuyên nên nghe cả bài hát từ đầu đến cuối. {8}Những người khác thấy rằng nhai kẹo cao su có tác dụng, có lẽ vì việc đó dùng tới phần não “hát” thầm.""")

reading = ("Đọc bài về một quầy hàng không người bán và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""On the road between our village and the next one stands a small wooden stall with a tin roof. On its shelves there are bananas, eggs, bunches of herbs and, in the cold season, sweet potatoes. What you will not see is a shopkeeper. There is just a list of prices and an old biscuit tin with a hole in the lid.

The stall belongs to Mrs Sinh, who is seventy-one. Until five years ago she sold her vegetables at the market, but the bus journey became too much for her knees. Her grandchildren told her that leaving food by the road was a crazy idea. People would take everything, tin included. "Maybe," she answered. "Then I'll know what kind of people live here."

In the first week she lost six eggs. She did not take the stall down, nor did she put up a camera, as her son suggested. Instead she added a line under the prices: "If you have no money today, pay me another day." After that, something odd happened. The tin began to hold more money than it should. One evening she found a note in it, too: "For six eggs in March. Sorry."

Today there are four such stalls along the road, and tourists stop to take photographs of them. Mrs Sinh finds this very funny. To her there is nothing special about a table and a tin. "People carry good manners with them, like an umbrella," she says. "They only open them if you give them a reason.\"""",
[
 ask("What is unusual about the stall?", "Nobody is there to sell the food.|It is open only in the cold season.|The food is free.|It moves from village to village.", "Tìm ý: “What you will not see is a shopkeeper.”", "Quầy không có người bán.", ("Mùa lạnh có thêm khoai lang, không phải chỉ mở mùa lạnh.", "Có bảng giá và hộp đựng tiền.", "Quầy đứng yên trên đường nối hai làng."), "Quầy hàng có gì khác thường? – Không có ai ở đó bán."),
 ask("Why did Mrs Sinh stop going to the market?", "The trip was too hard for her.|Nobody bought her vegetables there.|Her grandchildren told her to stop.|The bus no longer ran.", "Tìm ý: “the bus journey became too much for her knees”.", "Đi xe buýt quá sức với đầu gối của bà.", ("Bài không nói bà bán ế.", "Các cháu chê ý tưởng quầy hàng, không bảo bà nghỉ chợ.", "Xe buýt vẫn chạy."), "Vì sao bà Sinh không ra chợ nữa? – Chuyến đi quá vất vả với bà."),
 ask("What did Mrs Sinh do after some eggs disappeared?", "She let people pay later.|She put up a camera.|She raised her prices.|She closed the stall.", "Tìm ý: “If you have no money today, pay me another day.”", "Bà viết thêm rằng ai chưa có tiền thì trả sau.", ("Con trai bà gợi ý, nhưng bà không làm.", "Bài không nói bà tăng giá.", "Bà không dỡ quầy."), "Bà Sinh làm gì sau khi mất trứng? – Bà cho mọi người trả tiền sau."),
 ask("The note in the tin was probably written by ___.", "the person who had taken the eggs|Mrs Sinh's son|a tourist|the owner of another stall", "Suy luận: “For six eggs in March. Sorry.”", "Người viết xin lỗi và trả tiền sáu quả trứng → người đã lấy trứng.", ("Con trai bà chỉ gợi ý lắp camera.", "Khách du lịch chỉ chụp ảnh.", "Không có dấu hiệu nào về chủ quầy khác."), "Tờ giấy trong hộp có lẽ do người đã lấy trứng viết."),
 ask("What does Mrs Sinh mean by comparing good manners to an umbrella?", "People have them but need a chance to use them.|People often lose them.|Good manners are useful only in bad weather.|Good manners cost money.", "Hiểu hình ảnh so sánh ở câu cuối.", "“They only open them if you give them a reason” → ai cũng có, cần có dịp để thể hiện.", ("Bà không nói người ta đánh mất phép lịch sự.", "Ô là hình ảnh so sánh, không nói về thời tiết.", "Bài không nói vậy."), "Bà Sinh so sánh phép lịch sự với chiếc ô có ý gì? – Ai cũng có, nhưng cần có dịp để dùng."),
], """• stall: quầy hàng. • tin: hộp thiếc. • lid: nắp. • become too much for: trở nên quá sức với. • odd: kì lạ.
Mẹo làm bài: khi hỏi về hình ảnh so sánh, đọc câu ngay sau nó, tác giả thường giải thích ở đó.""",
"""Trên con đường nối làng tôi với làng bên có một quầy gỗ nhỏ lợp mái tôn. Trên kệ có chuối, trứng, những bó rau thơm và, vào mùa lạnh, có khoai lang. Thứ bạn sẽ không thấy là người bán hàng. Chỉ có một bảng giá và một hộp bánh cũ có lỗ trên nắp.

Quầy hàng là của bà Sinh, bảy mươi mốt tuổi. Cho đến năm năm trước, bà vẫn bán rau ở chợ, nhưng chuyến xe buýt trở nên quá sức với đôi đầu gối của bà. Các cháu bảo rằng để đồ ăn bên đường là một ý tưởng điên rồ. Người ta sẽ lấy hết, kể cả chiếc hộp. "Có thể," bà đáp. "Khi đó bà sẽ biết những người sống ở đây là người thế nào."

Tuần đầu bà mất sáu quả trứng. Bà không dỡ quầy, cũng không lắp camera như con trai gợi ý. Thay vào đó, bà viết thêm một dòng dưới bảng giá: "Nếu hôm nay bạn không có tiền, hãy trả tôi vào hôm khác." Sau đó, một chuyện lạ xảy ra. Trong hộp bắt đầu có nhiều tiền hơn mức đáng có. Một buổi tối, bà còn thấy một mẩu giấy: "Trả cho sáu quả trứng hồi tháng Ba. Cháu xin lỗi."

Ngày nay dọc con đường có bốn quầy như thế, và khách du lịch dừng lại chụp ảnh. Bà Sinh thấy chuyện này rất buồn cười. Với bà, một cái bàn và một cái hộp chẳng có gì đặc biệt. "Ai cũng mang theo phép lịch sự, như mang một chiếc ô," bà nói. "Họ chỉ mở nó ra khi ta cho họ một lí do.\"""")

op = ("Đọc bài về một vận động viên leo núi khiếm thị và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Duc lost his sight in an accident {1} he was nine years old. For a long time he was afraid {2} leaving the house alone. Then a friend took him to an indoor climbing wall.

“A wall doesn't care {3} you can see or not,” the friend said. Duc put his hands on the first hold, then on the next. A coach stood below and told him {4} to put his feet. Half an hour later he touched the top, and he cried, not because he was frightened, but {5} he was so happy.

Now Duc climbs three times {6} week, and he is much better than most of the people {7} started at the same time. Last month he taught a beginners' class. “If I can find the way up,” he told them, “{8} can you!\"""",
[
 ("when", "when + mệnh đề chỉ thời điểm.", "lost his sight … when he was nine."),
 ("of", "be afraid of + V-ing.", "afraid of leaving."),
 ("whether|if", "whether … or not: hay không.", "whether you can see or not."),
 ("where", "where + to V.", "told him where to put his feet."),
 ("because", "not because … but because.", "Hai vế song song → because."),
 ("a|every|each|per", "three times a week: ba lần một tuần.", "times + a + week."),
 ("who|that", "Đại từ quan hệ thay cho người, làm chủ ngữ.", "the people who started."),
 ("so", "so + trợ động từ + S: cũng vậy.", "so can you."),
],
"""• afraid of V-ing; whether … or not; where to V; not because … but because; three times a week; so can you.""",
"""{1}Đức mất thị lực trong một tai nạn khi cậu chín tuổi. {2}Suốt một thời gian dài cậu sợ ra khỏi nhà một mình. Rồi một người bạn đưa cậu tới một bức tường leo núi trong nhà.

{3}“Bức tường chẳng quan tâm cậu có nhìn thấy hay không,” người bạn nói. Đức đặt tay lên điểm bám thứ nhất, rồi điểm tiếp theo. {4}Huấn luyện viên đứng dưới bảo cậu đặt chân ở đâu. {5}Nửa giờ sau cậu chạm đỉnh, và cậu khóc, không phải vì sợ mà vì quá hạnh phúc.

{6}{7}Giờ Đức leo ba lần một tuần, và cậu giỏi hơn nhiều so với hầu hết những người bắt đầu cùng lúc. Tháng trước cậu dạy một lớp cho người mới. {8}“Nếu mình tìm được đường lên,” cậu bảo họ, “thì các bạn cũng tìm được!\"""")

rws = ([
 re_("I haven't seen a snake for so long that I've forgotten what one looks like. → It's such ___ I saw a snake that I've forgotten what one looks like.", ["a long time since"], "It's such a long time since + S + V quá khứ + that.", "→ such a long time since.", "Đã lâu lắm tôi không thấy con rắn nào nên quên mất nó trông thế nào."),
 re_("I regret not telling Hoa about the trip. → I wish I ___ about the trip.", ["had told Hoa", "had told her"], "wish + quá khứ hoàn thành: tiếc việc đã qua.", "regret not telling → wish I had told.", "Tôi ước mình đã kể cho Hoa về chuyến đi."),
 re_("As soon as we sat down, the waiter brought the menu. → No sooner ___ the waiter brought the menu.", ["had we sat down than"], "No sooner had + S + V3 + than.", "→ had we sat down than.", "Chúng tôi vừa ngồi xuống thì người phục vụ mang thực đơn tới."),
 re_("You mustn't open this door under any circumstances. → Under no circumstances ___ this door.", ["must you open", "should you open", "are you to open", "may you open", "are you allowed to open", "can you open", "are you permitted to open"], "Under no circumstances + trợ động từ + S + V.", "mustn't → must you open.", "Dù trong hoàn cảnh nào em cũng không được mở cửa này."),
 re_("Without Mr Tam's help, the club would close. → Were it ___, the club would close.", ["not for Mr Tam's help", "not for the help of Mr Tam"], "Were it not for + N: nếu không có.", "Without → Were it not for.", "Nếu không có sự giúp đỡ của ông Tâm, câu lạc bộ sẽ đóng cửa."),
 re_("You can improve your spelling only if you write every day. → Only by ___ improve your spelling.", ["writing every day can you", "writing daily can you", "writing every day will you be able to"], "Only by + V-ing + trợ động từ + S + V.", "→ writing every day can you.", "Chỉ bằng cách viết mỗi ngày, bạn mới cải thiện được chính tả."),
], """• It's such a long time since. • wish + had V3. • No sooner had … than. • Under no circumstances + đảo ngữ. • Were it not for. • Only by V-ing + đảo ngữ.""")

kws = ([
 key("Someone has to clean this fish tank. (NEEDS) → This fish tank ___.", ["needs cleaning", "needs to be cleaned"], "need + V-ing = need to be V3: cần được.", "→ needs cleaning.", "Bể cá này cần được lau rửa."),
 key("It feels strange for my parents to eat so late. (USED) → My parents ___ so late.", ["aren't used to eating", "are not used to eating"], "be used to + V-ing: quen với.", "feels strange → aren't used to eating.", "Bố mẹ tôi không quen ăn muộn như vậy."),
 key("Perhaps somebody took your umbrella by mistake. (MIGHT) → Somebody ___ your umbrella by mistake.", ["might have taken"], "might have V3: có thể đã.", "Perhaps … took → might have taken.", "Có thể ai đó đã cầm nhầm ô của bạn."),
 key("I didn't see that the milk was sour. (NOTICE) → I ___ that the milk was sour.", ["failed to notice", "didn't notice", "did not notice"], "fail to V: không (làm được).", "didn't see → failed to notice.", "Tôi không để ý là sữa bị chua."),
 key("Quynh promised me that she would come back. (WORD) → Quynh ___ that she would come back.", ["gave me her word"], "give somebody one's word: hứa chắc.", "promised me → gave me her word.", "Quỳnh hứa chắc với tôi là bạn ấy sẽ quay lại."),
], """• need V-ing. • be used to V-ing. • might have V3. • fail to notice. • give somebody one's word.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Simon kể cho bạn là Tina về bữa cơm sắp tới với gia đình bạn gái. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Tina: Hi, Simon. You look worried. Is it the exam?
Simon: No, the exam went well. It's Marta. I'm having lunch with her family on Saturday.
Tina: That's lovely! Have you never met them?
Simon: I've met her brother. He's great. But I've never met her parents, and they've come all the way from Poland.
Tina: Do they speak English?
Simon: Her mother does. Her father only speaks Polish, so I've been learning a few sentences.
Tina: Good idea. Say one for me.
Simon: I can say, the soup is delicious. The trouble is, I don't know if there will be any soup.
Tina: You're funny! What are you taking them?
Simon: I was going to buy flowers, but Marta says her mother can't have them in the house. They make her ill.
Tina: Then take some nice chocolates.
Simon: Her father isn't allowed sugar. So I'm making a photo book of Marta's year here.
Tina: Oh, that's much better than anything from a shop. They'll love it.
Simon: I hope so. What should I wear? A suit?
Tina: To a family lunch? No. Just a clean shirt. And please, Simon, not the one with the parrots.""",
[
 lq("Who has Simon already met?", "Marta's brother|Marta's mother|Marta's father|All of Marta's family", "“I've met her brother. He's great.”", ("“I've never met her parents”: chưa gặp mẹ.", "Chưa gặp bố Marta.", "Simon mới gặp anh (em) trai của Marta."), "Simon đã gặp ai? – Anh (em) trai của Marta."),
 lq("Why is Simon learning Polish sentences?", "To talk to Marta's father|To pass an exam|To order food in a restaurant|To surprise Marta's brother", "“Her father only speaks Polish, so I've been learning a few sentences.”", ("Kì thi đã xong và không liên quan.", "Câu về món súp chỉ là câu cậu tập nói.", "Anh (em) trai Marta không được nhắc tới ở đây."), "Vì sao Simon học tiếng Ba Lan? – Để nói chuyện với bố của Marta."),
 lq("Why won't Simon take flowers?", "They are bad for Marta's mother.|They are too expensive.|Marta's father hates them.|The shop is closed.", "“her mother can't have them in the house. They make her ill.”", ("Bài không nhắc tới giá.", "Bố Marta không ăn được đường, không liên quan tới hoa.", "Bài không nói cửa hàng đóng cửa."), "Vì sao Simon không mang hoa? – Hoa không tốt cho mẹ của Marta."),
 lq("What present will Simon give?", "Something he makes himself|A box of chocolates|A bowl of soup|A Polish book", "“I'm making a photo book of Marta's year here.”", ("Bố Marta không được ăn đường.", "Súp chỉ có trong câu tập nói.", "Đó là sách ảnh, không phải sách tiếng Ba Lan."), "Simon sẽ tặng gì? – Thứ cậu tự làm."),
 lq("What does Tina advise Simon to wear?", "A clean shirt|A suit|A shirt with parrots|A family photo on his shirt", "“Just a clean shirt. And please, Simon, not the one with the parrots.”", ("Tina nói không cần mặc com-lê.", "Tina bảo đừng mặc chiếc áo có hình vẹt.", "Ảnh là ở trong sách ảnh."), "Tina khuyên Simon mặc gì? – Một chiếc áo sơ mi sạch."),
], """• all the way from: từ tận. • be going to buy: đã định mua. • be allowed: được phép. • parrot: con vẹt.
Mẹo làm bài: I was going to … but … báo một ý định đã bỏ; quà thật được nói sau đó.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một du khách gọi điện thuê xe đạp. Hoàn thành phiếu thuê xe, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Clerk: Riverside Bikes, good morning.
Carol: Good morning. I'd like to hire some bikes for the weekend, please.
Clerk: Certainly. How many do you need?
Carol: Five. Three for adults and two for children.
Clerk: And what kind? We have road bikes and mountain bikes.
Carol: We want to ride along the river, so road bikes will be fine.
Clerk: Right. Which day would you like to start?
Carol: Saturday. We'll bring them back on Sunday evening.
Clerk: That's fine. Can I have your name?
Carol: Carol Woods. That's W, double O, D, S.
Clerk: Thank you. The price is twelve pounds a day for each bike.
Carol: Does that include helmets?
Clerk: Helmets are free. You only pay extra for a lock.
Carol: We'll need one lock, then. Do I have to pay now?
Clerk: No, you can pay when you come. But please bring your passport.
Carol: Will a driving licence do?
Clerk: I'm afraid not. It has to be a passport.""",
[
 ln("Number of bikes: ___", "5|five", "“How many do you need?” – “Five.”", "Số xe: 5."),
 ln("Type of bike: ___ bikes", "road", "“road bikes will be fine.”", "Loại xe: xe đạp đường trường."),
 ln("First day: ___", "Saturday", "“Which day would you like to start?” – “Saturday.”", "Ngày bắt đầu: thứ Bảy."),
 ln("Name: Carol ___", "Woods", "“Carol Woods. That's W, double O, D, S.”", "Tên: Carol Woods."),
 ln("Pay extra for a ___.", "lock", "“You only pay extra for a lock.”", "Trả thêm tiền cho: khóa xe."),
 ln("Customers must bring a ___.", "passport", "“It has to be a passport.”", "Khách phải mang theo: hộ chiếu."),
], """• hire: thuê. • helmet: mũ bảo hiểm. • extra: thêm. • Will … do?: … có được không? • I'm afraid not: e là không.
Mẹo làm bài: “double O” là hai chữ O liền nhau; nghe đánh vần thì viết từng chữ ra nháp.""")

build(28, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
