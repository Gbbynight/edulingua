from kit8 import *

mcq = (
 mc(G, "___ he is rich and famous, he still lives in a small house in his village.", "Although|Because|Despite|However", "although + mệnh đề: mặc dù.", "Đối lập → Although.", ("Chỉ lí do.", "despite + danh từ.", "However không nối mệnh đề."), "Dù giàu và nổi tiếng, ông vẫn sống trong ngôi nhà nhỏ ở làng."),
 mc(V, "Students can get a twenty per cent ___ in this bookshop.", "discount|effect|decrease of|reward", "discount: giảm giá.", "20% → discount.", ("effect: ảnh hưởng.", "Thừa of.", "reward: phần thưởng."), "Học sinh được giảm giá hai mươi phần trăm ở hiệu sách này."),
 mc(G, "My alarm clock didn't ___, so I missed the bus.", "go off|go on|go up|go out", "go off: reo (chuông).", "đồng hồ không reo.", ("go on: tiếp tục.", "go up: tăng.", "go out: tắt, ra ngoài."), "Đồng hồ báo thức không reo nên mình lỡ xe buýt."),
 mc(G, "The shops were closed, and so ___ the cinemas.", "were|did|was|weren't", "So + trợ động từ + S: cũng vậy.", "were closed → so were.", ("Phải dùng be.", "cinemas số nhiều.", "so đi với khẳng định."), "Các cửa hàng đóng cửa, rạp chiếu phim cũng vậy."),
 mc(C, "“Could you do me a favour?” – “___”", "No problem.|Yes, please.|You're right.|That's all right, I'm fine.", "Đồng ý giúp: No problem.", "Đồng ý giúp.", ("Nhận lời mời.", "Đồng tình ý kiến.", "Không hợp nghĩa."), "“Giúp mình một việc nhé?” – “Được thôi.”"),
 mc(G, "It was late, so the children went to ___.", "bed|the bed|a bed|beds", "go to bed: đi ngủ (không mạo từ).", "Cụm go to bed.", ("the bed: đi tới chỗ cái giường.", "Sai cụm.", "Sai cụm."), "Muộn rồi nên bọn trẻ đi ngủ."),
 mc(G, "How long ago ___ your lost dog?", "did you find|have you found|you found|are you finding", "How long ago → quá khứ đơn.", "ago → did you find.", ("Không đi với ago.", "Thiếu đảo ngữ.", "Sai thì."), "Bạn tìm thấy con chó lạc cách đây bao lâu?"),
 mc(G, "I don't mind ___ my computer as long as you turn it off afterwards.", "your using|you to use|you used|your to use", "mind + tính từ sở hữu + V-ing.", "don't mind your using.", ("Sai cấu trúc.", "Sai cấu trúc.", "Sai cấu trúc."), "Mình không phiền việc bạn dùng máy tính, miễn là dùng xong thì tắt."),
 mc(V, "He was a ___ in computer science. Others followed his ideas.", "pioneer|volunteer|customer|passenger", "pioneer: người tiên phong.", "Người khác theo sau → pioneer.", ("volunteer: tình nguyện viên.", "customer: khách hàng.", "passenger: hành khách."), "Ông là người tiên phong về khoa học máy tính. Người khác đi theo ý tưởng của ông."),
 mc(G, "The bill ___ at once, or they will cut off the electricity.", "must be paid|must pay|must be paying|must paid", "Bị động: must be V3.", "bill được trả.", ("Chủ động, sai nghĩa.", "Sai nghĩa.", "Thiếu be."), "Hóa đơn phải được trả ngay, không thì họ cắt điện."),
 """• although. • discount. • go off. • So were. • No problem. • go to bed. • How long ago did. • mind your V-ing. • must be paid.""")

verbs = (
 vb("Have you ___ (do) your homework yet?", "done", "Have you + V3 … yet?", "do – did – done.", "Con làm bài tập chưa?"),
 vb("At first my aunt wasn't used to ___ (drive) on the left in Australia.", "driving", "be used to + V-ing.", "to → driving.", "Lúc đầu dì tôi chưa quen lái xe bên trái ở Úc."),
 vb("As I came into the room, Lan ___ (watch) a cartoon.", "was watching", "Quá khứ tiếp diễn.", "As I came → was watching.", "Khi tôi vào phòng, Lan đang xem phim hoạt hình."),
 vb("People buy suitcases ___ (carry) their things when they travel.", "to carry", "to V chỉ mục đích.", "buy … to carry.", "Người ta mua va li để đựng đồ khi đi xa."),
 vb("It's impossible ___ (work) in these conditions.", "to work", "It's + adj + to V.", "impossible to work.", "Không thể làm việc trong điều kiện này."),
 """• Have you done. • be used to V-ing. • was watching. • to V mục đích. • It's impossible to V.""")

wfs = (
 fw("We should save our ___ resources, such as water and coal. (NATURE)", "natural", "nature → natural: tự nhiên.", "Tính từ trước resources.", "Ta nên tiết kiệm tài nguyên thiên nhiên như nước và than.", ["resource|rɪˈsɔːs|tài nguyên"]),
 fw("Everyone was waiting for the ___ of the president's plane. (ARRIVE)", "arrival", "arrive → arrival: sự đến.", "the + danh từ + of.", "Mọi người chờ máy bay của tổng thống đến.", ["arrival|əˈraɪvl|sự đến nơi"]),
 fw("Without my teacher's ___, I would never have sung in public. (ENCOURAGE)", "encouragement", "encourage → encouragement: sự động viên.", "teacher's + danh từ.", "Không có cô giáo động viên, em sẽ chẳng bao giờ hát trước đám đông.", ["encouragement|ɪnˈkʌrɪdʒmənt|sự động viên"]),
 fw("Most of my ___ live in the Mekong Delta. (RELATE)", "relatives|relations", "relate → relative: họ hàng.", "Most of my + danh từ số nhiều.", "Phần lớn họ hàng tôi sống ở đồng bằng sông Cửu Long.", ["relative|ˈrelətɪv|họ hàng"]),
 fw("A good ___ helps you to find a good job. (EDUCATE)", "education", "educate → education: giáo dục, học vấn.", "A good + danh từ.", "Học vấn tốt giúp bạn tìm được việc tốt.", ["education|ˌedʒuˈkeɪʃn|giáo dục"]),
 """• natural. • arrival. • encouragement. • relatives. • education.""")

errors = (
 fix("We are all [exciting] about the trip to Da Lat.", "excited", "Người cảm thấy → excited.", "exciting → excited.", "Chúng tôi đều háo hức về chuyến đi Đà Lạt."),
 fix("Liz wondered why [did Hoa want] to learn English.", "Hoa wanted", "Câu hỏi gián tiếp không đảo ngữ.", "did Hoa want → Hoa wanted.", "Liz thắc mắc vì sao Hoa muốn học tiếng Anh."),
 fix("There is an [eight-o'clocks] train every morning.", "eight-o'clock|eight o'clock", "Tính từ ghép không thêm s.", "eight-o'clocks → eight-o'clock.", "Sáng nào cũng có chuyến tàu tám giờ."),
 fix("The girls [play] chess over there are Nga and Hoa.", "playing|who are playing|that are playing", "Rút gọn chủ động: V-ing.", "play → playing.", "Hai bạn nữ đang chơi cờ đằng kia là Nga và Hoa."),
 fix("Garden waste is [collect] to make compost.", "collected", "Bị động: is V3.", "collect → collected.", "Rác vườn được gom để làm phân trộn."),
 """• excited about. • Câu hỏi gián tiếp. • eight-o'clock train. • V-ing rút gọn. • is collected.""")

preps = (
 pp("We hold the Mid-Autumn Festival ___ the fifteenth day of the eighth lunar month.", "on", "on + ngày.", "on the fifteenth day.", "Chúng ta tổ chức Tết Trung thu vào ngày rằm tháng Tám âm lịch."),
 pp("He hasn't been back ___ his home town for twenty years.", "to|in", "be back to: trở về.", "been back to.", "Hai mươi năm nay ông ấy chưa về quê."),
 pp("The policeman asked me ___ my name and address.", "for", "ask sb for sth: hỏi xin.", "asked me for.", "Chú công an hỏi tên và địa chỉ của tôi."),
 pp("The cake was cut ___ the bride with a silver knife.", "by", "Bị động + by + người.", "was cut by.", "Cô dâu cắt bánh bằng con dao bạc."),
 pp("Children carry lanterns ___ the shape of stars and fish.", "in", "in the shape of: hình.", "in the shape of stars.", "Trẻ em mang lồng đèn hình ngôi sao và con cá."),
 """• on + ngày. • back to. • ask sb for. • cut by. • in the shape of.""")

cl = ("""When Hien opened her lunch box on her first day at school in London, the boy next to her asked, “What is that {1} smell?” She closed the box and did not eat all day.

It was only fish sauce, her favourite thing in the world. That evening she asked her mother {2} sandwiches like everybody else's. Her mother said nothing, but she looked sad.

Two months later the school had an International Food Day. Hien did not want to take part, but her teacher had already {3} her name on the list. Her mother got up at four o'clock and made a hundred spring rolls. Hien carried them to school with a red face and stood behind the table, hoping that nobody {4} come.

The first person was the boy. He ate one, and then another, and then he put some sauce on his plate and drank it with a spoon. “What is this?” he asked. “It's {5}!” Hien began to laugh. “It's the terrible smell,” she said.""", [
 ("terrible|lovely|pleasant|fresh", "terrible: kinh khủng.", "Hien đóng hộp lại; cuối bài nhắc the terrible smell.", ("Nghĩa tốt.", "Nghĩa tốt.", "Nghĩa tốt.")),
 ("for|about|of|to", "ask sb for sth: xin.", "asked her mother for sandwiches.", ("ask about: hỏi về.", "Sai giới từ.", "Sai giới từ.")),
 ("put|taken|drawn|kept", "put a name on the list.", "had put her name on the list.", ("take: lấy.", "draw: vẽ.", "keep: giữ.")),
 ("would|will|can|must", "hope trong quá khứ: would.", "hoping … would come.", ("Chưa lùi thì.", "Chưa lùi thì.", "Sai nghĩa.")),
 ("delicious|awful|expensive|dangerous", "delicious: ngon.", "Ăn thêm, uống cả nước chấm → ngon.", ("awful: dở tệ.", "expensive: đắt.", "dangerous: nguy hiểm.")),
], """• terrible. • ask for. • put on the list. • would. • delicious.""",
"""Khi Hiền mở hộp cơm trưa ngày đầu đi học ở London, cậu bạn bên cạnh hỏi: “Mùi {1} kinh khủng gì thế?” Bạn đóng hộp lại và nhịn đói cả ngày.

Đó chỉ là nước mắm, thứ bạn thích nhất trên đời. Tối đó bạn xin mẹ {2} làm bánh kẹp như mọi người. Mẹ không nói gì nhưng trông buồn.

Hai tháng sau trường tổ chức Ngày Ẩm thực Quốc tế. Hiền không muốn tham gia, nhưng cô giáo đã {3} ghi tên bạn vào danh sách. Mẹ dậy từ bốn giờ làm một trăm chiếc nem rán. Hiền đỏ mặt bê đến trường và đứng sau bàn, mong {4} sẽ chẳng có ai đến.

Người đầu tiên là cậu bạn đó. Cậu ăn một chiếc, rồi thêm một chiếc nữa, rồi rót nước chấm ra đĩa và dùng thìa uống. “Cái gì đây?” cậu hỏi. “{5} Ngon tuyệt!” Hiền bật cười. “Đó là cái mùi kinh khủng đấy,” bạn nói.""")

reading = ("""The Mid-Autumn Festival is known as the Children's Festival in Vietnam, but its story begins with a man and a tree. According to the legend, Cuoi had a magic banyan tree whose leaves could cure any illness. One day his wife forgot his warning and watered it with dirty water. The tree began to fly up to the sky. Cuoi held on to its roots, and he has been sitting on the moon ever since.

In the old days the festival had another purpose. It came after the harvest, when farmers finally had free time to spend with their sons and daughters. That is why it is about children.

In Hoi An the lights go out every month on the evening before the full moon, and the whole town is lit only by lanterns. At Mid-Autumn groups of boys and girls carry a lion made of cloth and paper from door to door. Two people are inside, one for the head and one for the tail. If the lion dances well, the family hangs a red envelope high above the door, and the lion must climb on its friends' shoulders to reach it.

Moon cakes are part of the evening, too. A single cake can contain as much energy as three bowls of rice, so it is cut into small pieces and shared. “That's the point,” says my grandmother. “You can't eat a moon cake alone.”""", [
 ask("Why did the banyan tree fly away?", "Cuoi's wife did something wrong.|Cuoi cut its leaves.|A lion climbed it.|It was too old.", "Đọc đoạn 1.", "his wife forgot his warning and watered it with dirty water.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao cây đa bay đi? – Vợ Cuội làm sai."),
 ask("Why is the festival connected with children?", "Parents had time for them after the harvest.|Children worked in the fields.|Cuoi had many children.|Schools were closed then.", "Đọc đoạn 2.", "farmers finally had free time to spend with their sons and daughters.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao lễ hội gắn với trẻ em? – Sau vụ gặt bố mẹ có thời gian cho con."),
 ask("What happens in Hoi An every month?", "Electric lights are turned off.|Lions visit every house.|People eat rice.|The town is closed.", "Đọc đoạn 3.", "the lights go out every month on the evening before the full moon.", ("Múa lân vào Trung thu.", "Bài không nói vậy.", "Bài không nói vậy."), "Mỗi tháng ở Hội An có gì? – Tắt đèn điện."),
 ask("How does the lion get the red envelope?", "By climbing up|By singing|By knocking on the door|By dancing on the roof", "Đọc cuối đoạn 3.", "climb on its friends' shoulders to reach it.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Lân lấy phong bì đỏ bằng cách nào? – Leo lên cao."),
 ask("What does the grandmother mean?", "Moon cakes should be shared.|Moon cakes are too expensive.|Moon cakes are bad for you.|She doesn't like moon cakes.", "Đọc câu cuối.", "You can't eat a moon cake alone.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Bà có ý gì? – Bánh trung thu là để chia sẻ."),
], """Tết Trung thu: truyền thuyết, nguồn gốc, phong tục.""",
"""Tết Trung thu được gọi là Tết Thiếu nhi ở Việt Nam, nhưng câu chuyện của nó bắt đầu với một người đàn ông và một cái cây. Theo truyền thuyết, Cuội có cây đa thần, lá chữa được mọi bệnh. Một hôm vợ Cuội quên lời dặn và tưới cây bằng nước bẩn. Cây bắt đầu bay lên trời. Cuội bám vào rễ cây, và từ đó ngồi mãi trên cung trăng.

Ngày xưa lễ hội còn một ý nghĩa khác. Nó đến sau vụ gặt, khi nông dân cuối cùng có thời gian rảnh ở bên con cái. Vì thế đây là ngày của trẻ em.

Ở Hội An, đèn tắt vào tối 14 âm lịch hằng tháng, và cả phố chỉ được thắp sáng bằng lồng đèn. Dịp Trung thu, các nhóm bạn trẻ mang con lân bằng vải và giấy đi từng nhà. Có hai người bên trong, một người làm đầu, một người làm đuôi. Nếu lân múa đẹp, gia chủ treo phong bì đỏ cao trên cửa, và lân phải trèo lên vai bạn mình để lấy.

Bánh trung thu cũng là một phần của buổi tối. Một chiếc bánh có thể chứa năng lượng bằng ba bát cơm, nên bánh được cắt nhỏ và chia nhau. “Ý nghĩa là ở đó,” bà tôi nói. “Không ai ăn bánh trung thu một mình được.”""")

rws = (
 rw("My brother repairs my bike for me.", "I have", "my bike repaired by my brother || my brother repair my bike", "have sth V3 (by sb).", "→ have my bike repaired.", "Tôi nhờ anh sửa xe đạp."),
 rw("The soup was so salty that the guests couldn't eat it.", "The soup was too", "salty for the guests to eat", "too + adj + for sb + to V.", "so … that couldn't → too … to.", "Món canh mặn quá khách không ăn được."),
 rw("He last went back to his village twenty years ago.", "He has not", "been back to his village for twenty years || gone back to his village for twenty years || returned to his village for twenty years", "hasn't V3 for.", "last … ago → has not … for.", "Hai mươi năm nay ông không về làng."),
 rw("Can I turn off the television?", "Would you mind if", "I turned off the television || I turned the television off", "Would you mind if I + quá khứ đơn.", "Can I → if I turned off.", "Mình tắt ti vi được không?"),
 rw("Bell demonstrated his invention successfully.", "Bell succeeded", "in demonstrating his invention", "succeed in V-ing.", "successfully → succeeded in.", "Bell đã trình diễn thành công phát minh của mình."),
 """• have sth V3. • too … for sb to. • has not … for. • Would you mind if I. • succeed in.""")

cues = (
 cu("The street / where / I / live / be / always / crowded / the evening.", "The street where I live is always crowded in the evening", "where; in the evening.", "where I live is … in the evening.", "Con phố nơi tôi sống tối nào cũng đông."),
 cu("Children / be / looking forward / receive / lanterns / their parents.", "Children are looking forward to receiving lanterns from their parents", "look forward to V-ing; receive from.", "to receiving … from.", "Trẻ em mong nhận lồng đèn từ bố mẹ."),
 cu("I / would / rather / walk / home / than / wait / the bus.", "I would rather walk home than wait for the bus", "would rather V than V.", "would rather walk than wait for.", "Tôi thà đi bộ về còn hơn đợi xe buýt."),
 cu("Why / you / not / join / our English club?", "Why {don't you|do you not} join our English club", "Why don't you + V?: gợi ý.", "Why don't you join.", "Sao bạn không tham gia câu lạc bộ tiếng Anh?"),
 cu("My grandfather / teach / me / make / a star lantern / when / I / be / six.", "My grandfather taught me {how to make|to make} a star lantern when I was six", "teach sb (how) to V.", "taught me to make … was.", "Ông dạy tôi làm đèn ông sao khi tôi sáu tuổi."),
 """• where I live. • look forward to V-ing. • would rather V than V. • Why don't you. • teach sb to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
