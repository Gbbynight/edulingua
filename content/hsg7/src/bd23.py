from kit7 import *

mcq = (
 mc(G, "Look at the sky! It ___ going to be a beautiful day.", "is|has|will|does", "be going to: dự đoán có dấu hiệu.", "It is going to be.", ("has không đi với going to.", "will + V.", "does không đi với going to."), "Nhìn bầu trời kìa! Hôm nay sẽ là một ngày đẹp trời."),
 mc(G, "The library has got ___ English books than French ones.", "more|many|most|much", "more + danh từ + than.", "than → more.", ("Có than nên cần so sánh hơn.", "most là so sánh nhất.", "much + danh từ không đếm được."), "Thư viện có nhiều sách tiếng Anh hơn sách tiếng Pháp."),
 mc(V, "Vegetables are a good ___ of vitamins.", "source|piece|cause|sauce", "source: nguồn.", "a good source of vitamins.", ("piece: mẩu.", "cause: nguyên nhân.", "sauce: nước chấm."), "Rau là nguồn vitamin tốt.", ["source|sɔːs|nguồn"]),
 mc(G, "Kien hates carrots, and ___.", "so does his sister|so is his sister|neither does his sister|so his sister hates", "so + trợ động từ + S: cũng vậy (khẳng định).", "hates → so does.", ("Động từ thường dùng does.", "neither dùng cho câu phủ định.", "Sai cấu trúc."), "Kiên ghét cà rốt và em gái cũng vậy."),
 mc(V, "The bus was so ___ that some people had to stand on the steps.", "crowded|empty|narrow|cheap", "crowded: đông đúc.", "Phải đứng → đông.", ("empty: vắng.", "narrow: hẹp.", "cheap: rẻ."), "Xe buýt đông đến mức vài người phải đứng ở bậc cửa."),
 mc(G, "You ___ bring food. There is a café at the museum.", "don't have to|must|had to|have to", "don't have to: không cần.", "Có quán cà phê → không cần mang.", ("must: phải, trái nghĩa.", "Trái nghĩa và sai thì.", "Trái nghĩa."), "Bạn không cần mang đồ ăn. Bảo tàng có quán cà phê."),
 mc(G, "My father ___ in the army for ten years before he became a farmer.", "had been|has been|is|will be", "Việc xảy ra trước việc khác trong quá khứ → quá khứ hoàn thành.", "before he became → had been.", ("Không dùng hiện tại hoàn thành.", "Câu ở quá khứ.", "Câu ở quá khứ."), "Bố tôi ở trong quân đội mười năm trước khi làm nông dân."),
 mc(V, "Let's ___ a photo of the whole class before we leave.", "take|do|make|catch", "take a photo: chụp ảnh.", "take a photo.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Chúng ta chụp ảnh cả lớp trước khi về nhé."),
 mc(G, "This is the bridge ___ was built by the French in 1902.", "which|who|where|whose", "which chỉ vật làm chủ ngữ.", "the bridge which was built.", ("who chỉ người.", "where + S + V.", "whose + danh từ."), "Đây là cây cầu do người Pháp xây năm 1902."),
 mc(C, "“I'm afraid I've lost your umbrella.” – “___”", "Don't worry. It was an old one.|Yes, I'm afraid.|I hope so.|You can say that again.", "Đáp lại lời xin lỗi: Don't worry.", "Trấn an người làm mất ô.", ("Không hợp nghĩa.", "I hope so: tôi hi vọng vậy.", "Dùng để đồng tình."), "“Mình e là làm mất ô của bạn rồi.” – “Đừng lo. Cái ô cũ mà.”"),
 """• is going to. • more … than. • source of. • so does. • crowded. • don't have to. • had been … before. • take a photo. • which. • Don't worry.""")

verbs = (
 vb("I ___ (meet) an old friend while I was walking home.", "met", "Quá khứ đơn xen vào quá khứ tiếp diễn.", "while I was walking → met.", "Tôi gặp bạn cũ khi đang đi bộ về nhà."),
 vb("Would you like ___ (try) some of my cake?", "to try", "would like + to V.", "like → to try.", "Bạn muốn nếm thử bánh của mình không?"),
 vb("My parents ___ (be) married since 2005.", "{have|'ve} been", "since → hiện tại hoàn thành.", "since 2005 → have been.", "Bố mẹ tôi cưới nhau từ năm 2005."),
 vb("Rice ___ (grow) by farmers in many parts of Asia.", "is grown", "Bị động hiện tại đơn.", "by farmers → is grown.", "Lúa được nông dân trồng ở nhiều nơi tại châu Á."),
 vb("She couldn't help ___ (laugh) when she saw his hat.", "laughing", "can't help + V-ing: không nhịn được.", "couldn't help → laughing.", "Cô ấy không nhịn được cười khi thấy chiếc mũ của anh."),
 """• met while. • would like to V. • have been since. • is grown. • can't help V-ing.""")

wfs = (
 fw("The kite festival was a day of music and ___. (LAUGH)", "laughter", "laugh → laughter (danh từ): tiếng cười.", "music and + danh từ.", "Lễ hội thả diều là một ngày đầy âm nhạc và tiếng cười.", ["laughter|ˈlɑːftə(r)|tiếng cười"]),
 fw("What is the ___ of this mountain? (HIGH)", "height", "high → height: chiều cao.", "the + danh từ + of.", "Ngọn núi này cao bao nhiêu?", ["height|haɪt|chiều cao"]),
 fw("The new teacher speaks very ___, so everyone understands. (CLEAR)", "clearly", "clear → clearly (trạng từ).", "speaks + trạng từ.", "Cô giáo mới nói rất rõ nên ai cũng hiểu.", ["clearly|ˈklɪəli|một cách rõ ràng"]),
 fw("My uncle is a ___. He plays the violin in an orchestra. (MUSIC)", "musician", "music → musician: nhạc công.", "a + danh từ chỉ người.", "Chú tôi là nhạc công. Chú chơi vi-ô-lông trong dàn nhạc.", ["musician|mjuˈzɪʃn|nhạc công"]),
 fw("I ___ with you. I don't think it's a good plan. (AGREE)", "disagree", "agree → disagree: không đồng ý.", "don't think it's good → phủ định.", "Tôi không đồng ý với bạn. Tôi không nghĩ đó là kế hoạch hay.", ["disagree|ˌdɪsəˈɡriː|không đồng ý"]),
 """• laugh → laughter. • high → height. • clear → clearly. • music → musician. • disagree.""")

errors = (
 fix("My cat is the same colour [like] yours.", "as", "the same … as.", "like → as.", "Mèo của tôi cùng màu với mèo của bạn."),
 fix("My grandfather is [interesting] in Chinese chess.", "interested", "interested in: thích (người cảm thấy).", "interesting → interested.", "Ông tôi thích cờ tướng."),
 fix("He told his mother [don't] worry about him.", "not to", "tell sb not to V.", "don't → not to.", "Cậu ấy bảo mẹ đừng lo cho mình."),
 fix("These trousers [is] too long for me.", "are", "trousers là danh từ số nhiều.", "is → are.", "Chiếc quần này quá dài với tôi."),
 fix("She is one of the most popular [singer] in the country.", "singers", "one of the + so sánh nhất + danh từ số nhiều.", "singer → singers.", "Cô ấy là một trong những ca sĩ nổi tiếng nhất nước."),
 """• the same as. • interested in. • tell sb not to V. • trousers are. • one of the most … singers.""")

preps = (
 pp("The kitchen smells ___ fresh bread.", "of|like", "smell of: có mùi.", "smells of bread.", "Căn bếp thơm mùi bánh mì mới."),
 pp("Don't stand in front ___ the screen. I can't see.", "of", "in front of: phía trước.", "in front + of.", "Đừng đứng trước màn hình. Mình không nhìn thấy."),
 pp("We are going to stay ___ my aunt's for a week.", "at", "at my aunt's: ở nhà dì.", "at + nhà ai.", "Chúng tôi sẽ ở nhà dì một tuần."),
 pp("The train was delayed ___ two hours because of the flood.", "by|for", "delay by: trễ (bao lâu).", "delayed by two hours.", "Tàu trễ hai giờ vì lũ."),
 pp("I've been looking ___ my glasses all morning. Have you seen them?", "for", "look for: tìm.", "looking for my glasses.", "Tôi tìm kính cả sáng nay. Bạn có thấy không?"),
 """• smell of • in front of • at my aunt's • delayed by • look for""")

cl = ("""The village of Ba Duong Noi, near Hanoi, has been famous for its flute kites for a long time. These kites have no tail and no pictures on them. What makes them special is the sound. Two or three bamboo flutes are tied to each kite, and when the wind {1} through them, they sing.

A good kite may take several months {2} make. The bamboo has to be dried for a long time so that insects cannot eat it. Every maker has his own secrets, and he can recognise his kite {3} its voice, even when a hundred of them are flying together.

On the fifteenth day of the third lunar month, people from many villages come to a competition. The winner is not always the {4} kite, because the judges also listen. Old people say the music brings good weather, and children fall {5} to it on summer nights.""", [
 ("blows|blow|blew|is blown", "when + hiện tại đơn, chủ ngữ số ít.", "the wind blows.", ("wind số ít.", "Đoạn văn ở hiện tại.", "Gió thổi, không bị thổi.")),
 ("to|for|in|of", "take + thời gian + to V.", "take several months to make.", ("Cần to V.", "Sai giới từ.", "Sai giới từ.")),
 ("by|with|on|at", "recognise … by: nhận ra nhờ.", "by its voice.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("highest|high|higher|height", "the + so sánh nhất.", "the highest kite.", ("Cần so sánh nhất.", "Không so sánh hai con.", "height là danh từ.")),
 ("asleep|sleep|sleepy|sleeping", "fall asleep: ngủ thiếp đi.", "Cụm fall asleep.", ("Sai từ loại.", "sleepy: buồn ngủ.", "Sai cụm.")),
], """• the wind blows. • take … to V. • recognise by. • the highest. • fall asleep.""",
"""Làng Bá Dương Nội gần Hà Nội từ lâu nổi tiếng với diều sáo. Những con diều này không có đuôi và không có hình vẽ. Điều làm chúng đặc biệt là âm thanh. Mỗi con diều buộc hai ba chiếc sáo tre, và khi gió {1} thổi qua, chúng cất tiếng hát.

Một con diều tốt có thể mất vài tháng {2} để làm. Tre phải được phơi khô lâu để côn trùng không ăn được. Mỗi người thợ có bí quyết riêng, và có thể nhận ra diều của mình {3} nhờ tiếng sáo, ngay cả khi cả trăm con cùng bay.

Ngày rằm tháng Ba âm lịch, người từ nhiều làng đến dự thi. Người thắng không phải lúc nào cũng có con diều {4} cao nhất, vì giám khảo còn lắng nghe. Người già nói tiếng sáo mang lại thời tiết tốt, và trẻ em {5} thiếp ngủ theo tiếng sáo những đêm hè.""")

reading = ("""On a wet evening in 1978, a man called Bill opened the door of his small restaurant in Leeds and found a dog on the step. It was thin, dirty and very polite. Bill gave it a plate of leftover meat. The dog ate, looked at him for a moment and left.

The next evening it was there again, at exactly the same time. This went on for weeks. Bill named the dog Seven, because it always came at seven o'clock. He tried to keep it inside when the nights grew cold, but Seven always scratched at the door until he let it out.

One night in December Bill put on his coat and followed. The dog walked through the snow, across a park and up four flights of stairs in an old building. An old lady opened the door. She had hurt her leg in the autumn and could not go shopping. In front of her, very carefully, the dog put down a piece of meat.

From that day Bill sent a hot dinner to the fourth floor every evening. Seven carried the basket. “He was the best waiter I ever had,” Bill used to say.""", [
 ask("How did the dog get its name?", "From the time of its visits|From the number of the restaurant|From its age|From the number of its puppies", "Tìm because it always came.", "Đoạn 2: it always came at seven o'clock.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Con chó được đặt tên theo gì? – Theo giờ nó đến."),
 ask("What happened when Bill tried to keep the dog inside?", "It wanted to go out.|It slept by the fire.|It hid under a table.|It bit him.", "Tìm scratched at the door.", "Seven always scratched at the door until he let it out.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Chuyện gì xảy ra khi Bill giữ chó trong nhà? – Nó đòi ra ngoài."),
 ask("Why couldn't the old lady buy food?", "She had an injured leg.|She had lost her money.|The shops were closed.|She was afraid of snow.", "Tìm hurt her leg ở đoạn 3.", "She had hurt her leg in the autumn.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao bà cụ không mua được đồ ăn? – Bà bị đau chân."),
 ask("What had the dog been doing with some of its meat?", "Taking it to the old lady|Hiding it in the park|Giving it to other dogs|Selling it", "Đọc cuối đoạn 3.", "the dog put down a piece of meat in front of her.", ("Nó đi qua công viên thôi.", "Bài không nói vậy.", "Bài không nói vậy."), "Con chó làm gì với một phần thịt? – Mang cho bà cụ."),
 ask("Why does Bill call the dog a waiter?", "It took dinner to a customer.|It wore a uniform.|It worked in the kitchen.|It waited for him every night.", "Đọc đoạn cuối.", "Seven carried the basket: mang bữa tối đến cho bà cụ.", ("Bài không nói vậy.", "Bài không nói vậy.", "waiter: bồi bàn, không phải người chờ."), "Vì sao Bill gọi con chó là bồi bàn? – Nó mang bữa tối cho khách."),
], """Câu chuyện về chú chó mang thức ăn cho một bà cụ.""",
"""Một buổi tối mưa năm 1978, một người đàn ông tên Bill mở cửa nhà hàng nhỏ ở Leeds và thấy một con chó trên bậc thềm. Nó gầy, bẩn và rất lễ phép. Bill cho nó đĩa thịt thừa. Con chó ăn, nhìn ông một lúc rồi đi.

Tối hôm sau nó lại đến, đúng giờ ấy. Chuyện này kéo dài hàng tuần. Bill đặt tên nó là Seven (Bảy), vì nó luôn đến lúc bảy giờ. Khi đêm trở lạnh ông cố giữ nó trong nhà, nhưng Seven luôn cào cửa cho đến khi ông thả ra.

Một đêm tháng Mười hai, Bill mặc áo khoác và đi theo. Con chó đi qua tuyết, băng qua công viên và lên bốn tầng cầu thang trong một tòa nhà cũ. Một bà cụ mở cửa. Mùa thu bà bị đau chân nên không đi mua sắm được. Trước mặt bà, con chó cẩn thận đặt xuống một miếng thịt.

Từ hôm đó, mỗi tối Bill gửi một bữa tối nóng lên tầng bốn. Seven tha chiếc giỏ. “Nó là bồi bàn giỏi nhất tôi từng có,” Bill thường nói.""")

rws = (
 rw("There are twenty-four classrooms in our school.", "Our school", "{has|has got} twenty-four classrooms", "There are … in X = X has ….", "→ Our school has.", "Trường tôi có hai mươi tư phòng học."),
 rw("How heavy is your suitcase?", "What", "is the weight of your suitcase || does your suitcase weigh", "How heavy = What is the weight.", "→ What is the weight of.", "Va-li của bạn nặng bao nhiêu?"),
 rw("Mr. Vinh is a hard worker.", "Mr. Vinh works", "hard", "hard worker → work hard.", "hard vừa là tính từ vừa là trạng từ.", "Ông Vinh làm việc chăm chỉ."),
 rw("They will hold the next Olympic Games in Los Angeles.", "The next Olympic Games", "will be held in Los Angeles", "Bị động tương lai đơn.", "hold → held.", "Thế vận hội tiếp theo sẽ được tổ chức ở Los Angeles."),
 rw("“Why are you crying?” he asked the little girl.", "He asked the little girl why", "she was crying", "Hỏi gián tiếp: why + S + V lùi thì.", "are you crying → she was crying.", "Anh ấy hỏi cô bé vì sao khóc."),
 """• X has. • What is the weight of. • work hard. • will be held. • asked why she was V-ing.""")

cues = (
 cu("My little brother / be / afraid / go / to the dentist's.", "My little brother is afraid {of going|to go} to the dentist's", "afraid of V-ing/to V.", "afraid of going.", "Em trai tôi sợ đi nha sĩ."),
 cu("Do / you / know / what time / the film / start?", "Do you know what time the film starts || Do you know what time the film will start", "Câu hỏi gián tiếp không đảo ngữ.", "what time the film starts.", "Bạn có biết mấy giờ phim bắt đầu không?"),
 cu("We / should / plant / more trees / make / our city / greener.", "We should plant more trees to make our city greener || We should plant more trees {in order|so as} to make our city greener", "to V chỉ mục đích; make sth + adj.", "to make our city greener.", "Chúng ta nên trồng thêm cây để thành phố xanh hơn."),
 cu("My father / buy / me / this bicycle / two years ago.", "My father bought me this bicycle two years ago", "buy sb sth; ago → quá khứ đơn.", "bought me.", "Bố mua cho tôi chiếc xe đạp này hai năm trước."),
 cu("Hoa / be / good / not only / maths / but also / English.", "Hoa is good not only at maths but also at English || Hoa is good at not only maths but also English", "good at; not only … but also.", "not only at maths but also at English.", "Hoa không những giỏi Toán mà còn giỏi tiếng Anh."),
 """• afraid of V-ing. • what time + S + V. • to make sth + adj. • bought me. • not only at … but also at.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
