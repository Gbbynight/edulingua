from kit7 import *

mcq = (
 mc(G, "Whose wallet is this? It ___ be Dad's. His photo is inside.", "must|can't|needn't|would", "must be: chắc hẳn là.", "Có ảnh bố → chắc là của bố.", ("can't be: không thể là.", "needn't: không cần.", "would: sẽ."), "Ví của ai đây? Chắc là của bố. Có ảnh bố bên trong."),
 mc(G, "My brother ___ be crazy about toy trains as a child.", "used to|is used to|use to|was use to", "used to V: đã từng.", "as a child → used to be.", ("be used to + V-ing.", "Quá khứ cần used to.", "Sai cấu trúc."), "Anh tôi hồi nhỏ rất mê tàu hỏa đồ chơi."),
 mc(G, "Lam works fast. He has ___ finished painting the fence.", "already|yet|still|ever", "already: đã … rồi.", "has already finished.", ("yet đứng cuối câu.", "still đứng trước trợ động từ.", "ever: từng."), "Lâm làm nhanh. Bạn ấy đã sơn xong hàng rào."),
 mc(G, "What did the policeman say ___ your father?", "to|with|at|for", "say sth to sb.", "say to your father.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Chú cảnh sát nói gì với bố bạn?"),
 mc(V, "I met Uncle Khang on Friday. He said he had come back from his holiday the ___ week.", "previous|next|coming|following", "the previous week: tuần trước đó.", "had come back → trước đó.", ("next: tiếp theo.", "coming: sắp tới.", "following: tiếp theo."), "Tôi gặp chú Khang hôm thứ Sáu. Chú nói đã đi nghỉ về từ tuần trước đó."),
 mc(G, "This magazine must be new. I have ___ seen it before.", "never|ever|yet|just", "never … before: chưa từng.", "have never seen it before.", ("ever dùng câu hỏi, phủ định.", "yet đứng cuối câu.", "just không đi với before."), "Tạp chí này chắc mới. Tôi chưa thấy bao giờ."),
 mc(G, "The boys were sitting ___ the fire and telling ghost stories.", "round|among|between|into", "round/around: quanh.", "sitting round the fire.", ("among: giữa nhiều vật.", "between: giữa hai.", "into: vào trong."), "Các cậu bé ngồi quanh đống lửa kể chuyện ma."),
 mc(V, "Sorry, we can't sit here. These seats are ___.", "taken|empty|free|available", "taken: đã có người.", "can't sit → có người ngồi.", ("empty: trống.", "free: còn trống.", "available: còn chỗ."), "Xin lỗi, chúng ta không ngồi đây được. Mấy ghế này có người rồi."),
 mc(G, "The sooner you start, the ___ you will finish.", "earlier|early|earliest|more early", "The + so sánh hơn, the + so sánh hơn.", "The sooner …, the earlier ….", ("Cần so sánh hơn.", "Không phải so sánh nhất.", "early → earlier."), "Bắt đầu càng sớm thì xong càng sớm."),
 mc(C, "“I didn't do very well in the test.” – “___”", "Better luck next time!|Well done!|I'm glad you like it.|The same to you.", "Better luck next time!: lần sau may mắn hơn nhé.", "An ủi người làm bài chưa tốt.", ("Dùng khen ngợi.", "Dùng khi tặng quà.", "Dùng đáp lời chúc."), "“Mình làm bài không tốt lắm.” – “Lần sau sẽ tốt hơn!”"),
 """• must be: chắc hẳn. • used to V. • already. • say to sb. • the previous week. • never … before. • round the fire. • taken. • The sooner, the earlier.""")

verbs = (
 vb("Would you like ___ (join) our picnic on Saturday?", "to join", "would like + to V.", "like → to join.", "Bạn có muốn đi dã ngoại với chúng mình thứ Bảy không?"),
 vb("This castle ___ (stand) on the hill since the twelfth century.", "has stood || has been standing", "since → hiện tại hoàn thành.", "has stood.", "Lâu đài này đứng trên đồi từ thế kỉ mười hai."),
 vb("Can you hear that noise? A plane ___ (fly) over our house.", "is flying", "Việc đang diễn ra → tiếp diễn.", "Can you hear → is flying.", "Bạn nghe tiếng ồn đó không? Máy bay đang bay qua nhà mình."),
 vb("He was too shy ___ (ask) the way.", "to ask", "too + adj + to V.", "too shy → to ask.", "Cậu ấy quá nhút nhát không dám hỏi đường."),
 vb("The bus ___ (go) when we reached the stop, so we had to walk.", "had gone || had already gone", "Việc xảy ra trước → quá khứ hoàn thành.", "reached → had gone.", "Xe buýt đã đi mất khi chúng tôi đến trạm nên phải đi bộ."),
 """• would like to V. • has stood since. • is flying. • too … to V. • had gone when.""")

wfs = (
 fw("A group of ___ is trying to save the sea turtles. (ENVIRONMENT)", "environmentalists", "environment → environmentalist: nhà môi trường.", "A group of + danh từ số nhiều chỉ người.", "Một nhóm nhà môi trường đang cố cứu rùa biển.", ["environmentalist|ɪnˌvaɪrənˈmentəlɪst|nhà môi trường"]),
 fw("She passed me in the street without a sign of ___. (RECOGNISE)", "recognition", "recognise → recognition: sự nhận ra.", "a sign of + danh từ.", "Cô ấy đi ngang tôi trên phố mà không tỏ vẻ nhận ra.", ["recognition|ˌrekəɡˈnɪʃn|sự nhận ra"]),
 fw("We were ___ to hear that everybody was safe. (RELIEF)", "relieved", "relief → relieved: nhẹ nhõm.", "were + tính từ.", "Chúng tôi nhẹ nhõm khi biết mọi người đều an toàn.", ["relieved|rɪˈliːvd|nhẹ nhõm"]),
 fw("Lao Cai is a ___ province in the north of Viet Nam. (MOUNTAIN)", "mountainous", "mountain → mountainous: nhiều núi.", "a + tính từ + province.", "Lào Cai là tỉnh miền núi ở phía bắc Việt Nam.", ["mountainous|ˈmaʊntənəs|nhiều núi"]),
 fw("My great-grandfather was respected for his ___. (WISE)", "wisdom", "wise → wisdom: sự khôn ngoan.", "his + danh từ.", "Cụ tôi được kính trọng vì sự thông thái.", ["wisdom|ˈwɪzdəm|sự khôn ngoan"]),
 """• environmentalist. • recognition. • relief → relieved. • mountainous. • wise → wisdom.""")

errors = (
 fix("Would you mind [to pass] me the sugar?", "passing", "Would you mind + V-ing.", "to pass → passing.", "Bạn chuyển giúp mình đường được không?"),
 fix("They have been friends [when] 2015.", "since", "since + mốc thời gian.", "when → since.", "Họ là bạn từ năm 2015."),
 fix("It is [such] hot today that the dog won't go outside.", "so", "so + adj + that.", "such → so.", "Hôm nay nóng đến mức con chó không chịu ra ngoài."),
 fix("Let's play chess after dinner, [will] we?", "shall", "Let's …, shall we?", "will → shall.", "Ăn tối xong chơi cờ nhé?"),
 fix("I saw him [to climb] over the wall.", "climb|climbing", "see sb V/V-ing.", "to climb → climb.", "Tôi thấy cậu ấy trèo qua tường."),
 """• mind V-ing. • since 2015. • so hot that. • shall we? • see sb V.""")

preps = (
 pp("He shouted ___ the top of his voice, but nobody heard him.", "at", "at the top of one's voice: hết cỡ giọng.", "Cụm cố định.", "Anh ấy hét to hết cỡ nhưng không ai nghe thấy."),
 pp("The shop was broken ___ last night, and two computers were stolen.", "into", "break into: đột nhập.", "was broken into.", "Tối qua cửa hàng bị đột nhập và mất hai máy tính."),
 pp("Sorry, I took your coat ___ mistake.", "by", "by mistake: do nhầm.", "Cụm by mistake.", "Xin lỗi, tôi cầm nhầm áo khoác của bạn."),
 pp("My father was angry ___ me because I had told a lie.", "with|at", "angry with sb: giận ai.", "angry + with + người.", "Bố giận tôi vì tôi đã nói dối."),
 pp("The children waved goodbye ___ their parents from the bus.", "to", "wave to sb.", "waved goodbye to.", "Bọn trẻ vẫy chào bố mẹ từ trên xe buýt."),
 """• at the top of one's voice • break into • by mistake • angry with • wave to""")

cl = ("""Two hundred and fifty years ago nobody in Europe knew much about the animals that lived millions of years ago. Then, in 1811, a poor English girl called Mary Anning made a surprising discovery. She was only twelve, and she sold shells {1} tourists to help her family. One day, after a storm, she saw strange bones in the cliff near her home.

It took workers several months to dig out the animal. It was over five metres long and looked {2} a mixture of a fish and a crocodile. Mary went on searching all her life, although the work was dangerous. Once her dog {3} killed by falling rocks right beside her.

Famous scientists bought her fossils and wrote books about them, but they {4} mentioned her name. Women were not allowed to join their society. Today, however, she is remembered as one of the greatest fossil hunters {5} history, and children in her town learn about her at school.""", [
 ("to", "sell sth to sb.", "sold shells to tourists."),
 ("like", "look like: trông giống.", "looked like a mixture."),
 ("was|got", "Bị động quá khứ đơn: was + V3.", "her dog was killed."),
 ("rarely|never|seldom|hardly", "Trạng từ nghĩa phủ định.", "Viết sách nhưng hiếm khi nhắc tên bà."),
 ("in", "in history: trong lịch sử.", "the greatest … in history."),
], """• sell to. • look like. • was killed. • rarely/never. • in history.""",
"""Hai trăm năm mươi năm trước, không ai ở châu Âu biết nhiều về những con vật sống hàng triệu năm trước. Rồi năm 1811, một cô bé người Anh nghèo tên Mary Anning có phát hiện bất ngờ. Cô mới mười hai tuổi, bán vỏ sò {1} cho du khách để giúp gia đình. Một hôm, sau cơn bão, cô thấy những chiếc xương lạ trên vách đá gần nhà.

Công nhân mất vài tháng để đào con vật lên. Nó dài hơn năm mét và trông {2} giống sự pha trộn giữa cá và cá sấu. Mary tiếp tục tìm kiếm cả đời dù công việc nguy hiểm. Có lần con chó của bà {3} bị đá rơi đè chết ngay bên cạnh.

Các nhà khoa học nổi tiếng mua hóa thạch của bà và viết sách về chúng, nhưng họ {4} hiếm khi nhắc tên bà. Phụ nữ không được vào hội của họ. Tuy nhiên, ngày nay bà được nhớ đến như một trong những người săn hóa thạch vĩ đại nhất {5} trong lịch sử, và trẻ em ở thị trấn học về bà ở trường.""")

reading = ("""Tuan's grandfather had a small garden behind his house. It was his favourite place in the world. When he became ill and moved to the city to live with Tuan's family on the ninth floor, he stopped smiling. He sat by the window all day and looked at the grey roofs.

Tuan thought about this for a week. Then he collected nine old fish boxes from the market and washed them. His neighbour gave him two bags of earth. One Saturday he carried everything up to the roof of the building and brought his grandfather up in the lift.

The old man looked at the boxes and said nothing. Then he pushed a finger into the earth. “Too dry,” he said. “And you have put them in the wrong place. Onions need sun.” He worked until lunch. It was the first time he had been late for a meal since he came.

That was two years ago. Now there are sixty boxes on the roof, and eleven families use them. On Sunday mornings the lift is full of people with tomatoes and watering cans. Grandfather shouts at everybody who gives the plants too much water. He has never looked happier.""", [
 ask("Why was Tuan's grandfather sad in the city?", "He missed his garden.|He did not like Tuan's family.|He was afraid of the lift.|He could not find work.", "Đọc đoạn 1.", "Khu vườn là nơi ông thích nhất; giờ ông chỉ thấy mái nhà xám.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông buồn khi ở thành phố? – Ông nhớ khu vườn."),
 ask("What did Tuan use to make the garden?", "Old boxes and earth|New pots from a shop|Bags of onions|Old roofs", "Tìm fish boxes và earth ở đoạn 2.", "nine old fish boxes … two bags of earth.", ("Bài không nói vậy.", "Hành là cây trồng.", "Vườn nằm trên mái nhà."), "Tuấn dùng gì để làm vườn? – Hộp cũ và đất."),
 ask("What did the grandfather do when he first saw the boxes?", "He pointed out Tuan's mistakes.|He thanked Tuan warmly.|He went back to the window.|He threw them away.", "Đọc lời ông ở đoạn 3.", "Too dry … in the wrong place.", ("Ông nói đất khô quá.", "Ông làm đến trưa.", "Bài không nói vậy."), "Ông làm gì khi mới thấy những chiếc hộp? – Chỉ ra chỗ sai của Tuấn."),
 ask("Why was he late for lunch?", "He was busy with the plants.|He was asleep.|The lift was full.|He was talking to a neighbour.", "Tìm He worked until lunch.", "Ông mải làm vườn.", ("Bài không nói vậy.", "Thang máy đông là chuyện sau này.", "Bài không nói vậy."), "Vì sao ông ăn trưa muộn? – Ông bận chăm cây."),
 ask("How has the roof changed in two years?", "Many neighbours now grow things there.|Only Tuan goes there now.|It has been closed.|It has become a market.", "Đọc đoạn cuối.", "sixty boxes on the roof, and eleven families use them.", ("Mười một gia đình cùng dùng.", "Bài không nói vậy.", "Họ trồng cây, không bán."), "Hai năm qua mái nhà thay đổi thế nào? – Nhiều hàng xóm trồng cây ở đó."),
], """Câu chuyện về khu vườn trên mái nhà Tuấn làm cho ông.""",
"""Ông của Tuấn có một khu vườn nhỏ sau nhà. Đó là nơi ông thích nhất trên đời. Khi ông bị bệnh và chuyển lên thành phố sống cùng gia đình Tuấn ở tầng chín, ông không cười nữa. Cả ngày ông ngồi bên cửa sổ nhìn những mái nhà xám.

Tuấn nghĩ về chuyện này cả tuần. Rồi bạn ấy gom chín chiếc hộp đựng cá cũ ở chợ và rửa sạch. Hàng xóm cho hai bao đất. Một thứ Bảy, Tuấn mang mọi thứ lên mái tòa nhà và đưa ông lên bằng thang máy.

Ông nhìn những chiếc hộp và không nói gì. Rồi ông ấn ngón tay xuống đất. “Khô quá,” ông nói. “Mà cháu đặt sai chỗ rồi. Hành cần nắng.” Ông làm đến tận trưa. Đó là lần đầu ông ăn trưa muộn kể từ khi lên đây.

Đó là chuyện hai năm trước. Giờ trên mái có sáu mươi hộp, và mười một gia đình dùng chúng. Sáng Chủ nhật thang máy đầy người mang cà chua và bình tưới. Ông mắng bất cứ ai tưới cây nhiều nước quá. Ông chưa bao giờ trông vui hơn thế.""")

rws = (
 rw("Khoa is the best student in the class at drawing.", "No one in the class", "{draws|can draw} {better than Khoa|as well as Khoa} || is better at drawing than Khoa || is as good at drawing as Khoa", "the best = No one … better than.", "→ draws better than Khoa.", "Không ai trong lớp vẽ giỏi hơn Khoa."),
 rw("Would you please close the gate?", "Would you mind", "closing the gate", "Would you mind + V-ing.", "close → closing.", "Bạn đóng cổng giúp được không?"),
 rw("My mother made this dress herself.", "This dress", "was made by my mother herself || was made by my mother", "Bị động quá khứ đơn.", "made → was made.", "Chiếc váy này do chính mẹ tôi may."),
 rw("He couldn't answer because he didn't know the word.", "He didn't know", "the word, so he {couldn't|could not} answer", "because (lí do) = so (kết quả).", "→ so he couldn't answer.", "Cậu ấy không biết từ đó nên không trả lời được."),
 rw("“Where did you buy this lamp, Mum?” I asked.", "I asked my mother", "where she {had bought|bought} {this|that|the} lamp", "Hỏi gián tiếp: where + S + V lùi thì.", "did you buy → she had bought.", "Tôi hỏi mẹ mua chiếc đèn ở đâu."),
 """• No one … better than. • Would you mind V-ing. • was made by. • so + kết quả. • asked where she had bought.""")

cues = (
 cu("I / think / English / be / easier / learn / French.", "I think {that |}English is easier to learn than French", "easier to V than.", "easier to learn than French.", "Tôi nghĩ tiếng Anh dễ học hơn tiếng Pháp."),
 cu("The Mekong Delta / be / famous / rice / tropical fruit.", "The Mekong Delta is famous for {its |}rice and tropical fruit", "famous for.", "famous for rice and.", "Đồng bằng sông Cửu Long nổi tiếng về gạo và trái cây nhiệt đới."),
 cu("My uncle / give up / his job / two months ago / because / he / be / ill.", "My uncle gave up his job two months ago because he was ill", "give up; ago → quá khứ đơn.", "gave up his job.", "Chú tôi bỏ việc hai tháng trước vì bị ốm."),
 cu("Shall / we / meet / front / the cinema / at 7 p.m.?", "Shall we meet in front of the cinema at 7 p.m.", "Shall we + V?; in front of.", "meet in front of.", "Bảy giờ tối gặp nhau trước rạp chiếu phim nhé?"),
 cu("There / not be / any buses / so / we / have to / walk / home.", "There {were not|weren't} any buses so we had to walk home || There {are not|aren't} any buses so we have to walk home", "There weren't any + N số nhiều; had to.", "so we had to walk home.", "Không có xe buýt nên chúng tôi phải đi bộ về."),
 """• easier to V than. • famous for. • gave up. • in front of. • had to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
