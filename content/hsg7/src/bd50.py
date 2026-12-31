from kit7 import *

mcq = (
 mc(V, "A boy took my cap and ran away. I ran ___ him, but he was too fast.", "after|into|over|out", "run after: đuổi theo.", "ran after him.", ("run into: tình cờ gặp, đâm vào.", "run over: cán.", "Sai cụm."), "Một cậu bé lấy mũ của tôi rồi chạy. Tôi đuổi theo nhưng cậu ta quá nhanh."),
 mc(G, "Everyone in the family ___ Dad likes durian.", "but|as|from|than", "but = except: ngoại trừ.", "Everyone but Dad.", ("Sai nghĩa.", "Sai nghĩa.", "than đi với so sánh."), "Cả nhà trừ bố đều thích sầu riêng."),
 mc(V, "These jeans don't ___ me any more. I've grown five centimetres.", "fit|match|agree|measure", "fit: vừa (kích cỡ).", "Cao thêm → không vừa.", ("match: hợp với (đồ khác).", "agree: đồng ý.", "measure: đo."), "Chiếc quần bò này không còn vừa mình. Mình cao thêm năm phân."),
 mc(G, "My sister is busy ___ for her wedding.", "preparing|to prepare|prepare|prepared", "be busy + V-ing.", "busy preparing.", ("busy không đi với to V.", "Cần V-ing.", "Cần V-ing."), "Chị tôi bận chuẩn bị đám cưới."),
 mc(G, "My aunt has worked ___ a nurse for fifteen years.", "as|like|same|for", "work as: làm nghề.", "worked as a nurse.", ("like: giống như.", "Sai cấu trúc.", "for + người/công ty."), "Dì tôi làm y tá mười lăm năm nay."),
 mc(G, "Nam, as well as his two sisters, ___ to the music club.", "belongs|belong|are belonging|have belonged", "A as well as B: động từ chia theo A.", "Nam → belongs.", ("Chia theo Nam.", "belong không dùng tiếp diễn.", "Chia theo Nam."), "Nam, cũng như hai chị gái, thuộc câu lạc bộ âm nhạc."),
 mc(V, "All the shops are closed today with one ___: the bakery.", "exception|except|accident|example", "with one exception: trừ một ngoại lệ.", "one + danh từ.", ("except là giới từ.", "accident: tai nạn.", "example: ví dụ."), "Hôm nay mọi cửa hàng đóng cửa, trừ một ngoại lệ: tiệm bánh.", ["exception|ɪkˈsepʃn|ngoại lệ"]),
 mc(G, "You should have your eyes ___ once a year.", "tested|test|testing|to test", "have sth + V3.", "have your eyes tested.", ("Cần V3.", "Cần V3.", "Cần V3."), "Bạn nên đi kiểm tra mắt mỗi năm một lần."),
 mc(G, "Hurry up! We have only ___ minutes left.", "a few|a little|any|much", "a few + danh từ đếm được.", "a few minutes.", ("a little + không đếm được.", "any không dùng ở đây.", "much + không đếm được."), "Nhanh lên! Chúng ta chỉ còn vài phút."),
 mc(C, "“Good luck with your exam!” – “___”", "Thank you. I'll need it!|Congratulations!|You're welcome.|I'm sorry to hear that.", "Đáp lời chúc: cảm ơn.", "Thank you.", ("Dùng chúc mừng.", "Đáp lời cảm ơn.", "Dùng chia buồn."), "“Chúc bạn thi tốt!” – “Cảm ơn. Mình cần lắm đấy!”"),
 """• run after. • but = except. • fit. • busy V-ing. • work as. • A as well as B: chia theo A. • exception. • have sth V3. • a few. • Đáp lời chúc.""")

verbs = (
 vb("Our cat enjoys ___ (stroke) behind the ears.", "being stroked", "enjoy + being V3 (bị động).", "được vuốt → being stroked.", "Mèo nhà tôi thích được vuốt sau tai."),
 vb("Two plates ___ (break) while the table was being moved.", "were broken || broke || got broken", "Bị động quá khứ đơn.", "while … was being moved → were broken.", "Hai cái đĩa bị vỡ khi chuyển bàn."),
 vb("The lift ___ (just / repair). We can use it again now.", "has just been repaired", "Bị động hiện tại hoàn thành.", "just … now → has just been repaired.", "Thang máy vừa sửa xong. Giờ dùng lại được rồi."),
 vb("How many times ___ (you / fall) off your bike this month?", "have you fallen", "this month → hiện tại hoàn thành.", "fall – fallen; đảo have lên trước you.", "Tháng này bạn ngã xe mấy lần?"),
 vb("I rang Huy at nine, but he ___ (have) a shower at the time.", "was having || was taking", "at the time → quá khứ tiếp diễn.", "rang → was having.", "Mình gọi Huy lúc chín giờ nhưng lúc đó cậu ấy đang tắm."),
 """• enjoy being V3. • were broken. • has just been repaired. • have you fallen this month. • was having at the time.""")

wfs = (
 fw("The Prime Minister gave a short ___ at the ceremony. (SPEAK)", "speech", "speak → speech: bài phát biểu.", "a short + danh từ.", "Thủ tướng phát biểu ngắn tại buổi lễ.", ["speech|spiːtʃ|bài phát biểu"]),
 fw("Rice is one of the main ___ of our country. (PRODUCE)", "products", "produce → product; one of + số nhiều.", "one of the main + N số nhiều.", "Gạo là một trong những sản phẩm chính của nước ta.", ["product|ˈprɒdʌkt|sản phẩm"]),
 fw("Please put your ___ at the bottom of the form. (SIGN)", "signature", "sign → signature: chữ kí.", "your + danh từ.", "Hãy kí tên ở cuối tờ đơn.", ["signature|ˈsɪɡnətʃə(r)|chữ kí"]),
 fw("Eat plenty of fruit if you want to stay ___. (HEALTH)", "healthy", "health → healthy: khỏe mạnh.", "stay + tính từ.", "Hãy ăn nhiều hoa quả nếu muốn khỏe mạnh.", ["healthy|ˈhelθi|khỏe mạnh"]),
 fw("The village has changed its ___ in the last ten years. (APPEAR)", "appearance", "appear → appearance: diện mạo.", "its + danh từ.", "Mười năm qua ngôi làng đã thay đổi diện mạo.", ["appearance|əˈpɪərəns|diện mạo"]),
 """• speech. • product. • signature. • healthy. • appearance.""")

errors = (
 fix("We went on a [two-days] trip to the mountains.", "two-day", "Số đếm + N số ít làm tính từ.", "two-days → two-day.", "Chúng tôi đi chơi núi hai ngày."),
 fix("[Despite] the shop was closed, the lights were still on.", "Although|Though|Even though", "Although + mệnh đề; despite + danh từ.", "the shop was closed là mệnh đề → Although.", "Dù cửa hàng đã đóng cửa, đèn vẫn sáng."),
 fix("The more I listen to this song, the [most] I like it.", "more", "The more …, the more ….", "most → more.", "Càng nghe bài này tôi càng thích."),
 fix("The fog was so thick that we [couldn't hardly] see the road.", "could hardly|couldn't|could not", "hardly đã mang nghĩa phủ định.", "Bỏ n't.", "Sương dày đến mức chúng tôi hầu như không thấy đường."),
 fix("They apologised [of] making so much noise.", "for", "apologise for + V-ing.", "of → for.", "Họ xin lỗi vì làm ồn quá."),
 """• a two-day trip. • Although + mệnh đề. • The more, the more. • could hardly. • apologise for.""")

preps = (
 pp("Halloween is ___ the thirty-first of October.", "on", "on + ngày.", "on the thirty-first.", "Halloween là ngày ba mươi mốt tháng Mười."),
 pp("The children went from house to house, asking ___ sweets.", "for", "ask for: xin.", "asking for sweets.", "Bọn trẻ đi từ nhà này sang nhà khác xin kẹo."),
 pp("My cousin dressed up ___ a pirate for the party.", "as|like", "dress up as: hóa trang thành.", "dressed up as a pirate.", "Em họ tôi hóa trang thành cướp biển đi dự tiệc."),
 pp("There is a small light ___ the pumpkin.", "inside|in", "inside: bên trong.", "inside the pumpkin.", "Bên trong quả bí có ngọn đèn nhỏ."),
 pp("They were frightened ___ the strange noise.", "by|of|at", "frightened by/of.", "frightened by the noise.", "Họ sợ hãi vì tiếng động lạ."),
 """• on + ngày • ask for • dress up as • inside • frightened by""")

cl = ("""Can birds and people work together? In some parts of Africa they do. A small brown bird called the honeyguide loves bees' wax, but it cannot open a nest by {1}. People love honey, but nests are hard to find. So they help each other.

A man who wants honey goes into the forest and makes a special sound, which his father {2} him. If a honeyguide hears it, it answers and flies from tree to tree, waiting for him to follow. When it reaches the nest, it {3} singing.

The man lights a small fire, and the smoke makes the bees sleepy. Then he takes the honey and leaves some of the wax on the ground {4} his guide. An old story says that if you forget to share, the bird will lead you to a lion next time.

Scientists tested the special sound a few years ago. With it, people found a nest three times as {5} as they did with other sounds.""", [
 ("itself|it|its|themselves", "by itself: một mình.", "open a nest by itself.", ("Cần phản thân.", "Cần phản thân.", "Chủ ngữ số ít.")),
 ("taught|learnt|studied|said", "teach sb sth: dạy ai.", "his father taught him.", ("learn: học.", "study: học.", "say không có tân ngữ chỉ người.")),
 ("stops|wants|gives|decides", "stop + V-ing: ngừng.", "it stops singing.", ("want + to V.", "Cần give up.", "decide + to V.")),
 ("for|to|at|by", "leave sth for sb: để lại cho.", "leaves some of the wax for his guide.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("often|usual|more|frequent", "three times as often as: thường xuyên gấp ba.", "as + trạng từ + as.", ("usual là tính từ.", "as … as không đi với more.", "Cần trạng từ.")),
], """• by itself. • teach sb sth. • stop V-ing. • leave sth for sb. • three times as often as.""",
"""Chim và người có làm việc cùng nhau được không? Ở vài nơi tại châu Phi thì có. Một loài chim nhỏ màu nâu tên là chim chỉ mật rất thích sáp ong, nhưng nó không thể {1} tự mình mở tổ. Con người thích mật ong, nhưng tổ ong khó tìm. Thế là họ giúp nhau.

Người muốn lấy mật vào rừng và tạo ra một âm thanh đặc biệt mà cha anh ta đã {2} dạy. Nếu chim chỉ mật nghe thấy, nó đáp lại và bay từ cây này sang cây khác, chờ anh theo. Khi đến tổ, nó {3} ngừng hót.

Người đàn ông nhóm một đống lửa nhỏ, khói làm đàn ong buồn ngủ. Rồi anh lấy mật và để lại ít sáp trên mặt đất {4} cho người dẫn đường của mình. Chuyện xưa kể rằng nếu bạn quên chia phần, lần sau con chim sẽ dẫn bạn đến chỗ sư tử.

Vài năm trước các nhà khoa học thử nghiệm âm thanh đặc biệt ấy. Nhờ nó, người ta tìm được tổ {5} thường xuyên gấp ba lần so với khi dùng âm thanh khác.""")

reading = ("""On the last day of school, our teacher, Mr. Hung, gave each of us an empty envelope. “Write a letter to yourself,” he said. “You will read it in five years.”

I was twelve. I wrote about my best friend, my dog and my wish to become a pilot. Then I added a question: “Are you still afraid of speaking in front of people?” We put the letters into a metal box and buried it under the mango tree behind the school.

Five years passed quickly. My family moved to another town, and I forgot the box completely. Then, one evening last month, I got a message from Mr. Hung: “Saturday, four o'clock. Bring a spade.”

Twenty-six of us came. It took an hour to find the box, because the tree had grown so much and nobody remembered exactly where we had dug. Some letters were wet, but we could still read most of them. People laughed, and one or two cried. My dog had died, my best friend was standing next to me, and I no longer wanted to fly planes.

“Would anybody like to read a letter aloud?” asked Mr. Hung. There was a silence. Then I heard a voice, clear and quite loud. It was a moment before I understood that it was mine.""", [
 ask("What did the teacher ask the pupils to do?", "Write to their future selves|Write to their best friends|Plant a mango tree|Send him a message", "Đọc đoạn 1.", "Write a letter to yourself; read it in five years.", ("Bài không nói vậy.", "Hộp chôn dưới cây có sẵn.", "Thầy là người nhắn tin sau này."), "Thầy yêu cầu học sinh làm gì? – Viết cho chính mình trong tương lai."),
 ask("How old was the writer when the box was opened?", "Seventeen|Twelve|Twenty-six|Five", "12 + 5.", "I was twelve; five years passed.", ("Đó là tuổi khi viết thư.", "Hai mươi sáu là số người đến.", "Năm là số năm trôi qua."), "Khi mở hộp người kể bao nhiêu tuổi? – Mười bảy."),
 ask("Why was the box difficult to find?", "The place looked different.|The tree had been cut down.|The box was very small.|It was dark.", "Tìm the tree had grown so much.", "the tree had grown and nobody remembered where.", ("Cây đã lớn hơn nhiều.", "Bài không nói vậy.", "Họ gặp nhau lúc bốn giờ."), "Vì sao khó tìm chiếc hộp? – Nơi đó trông khác trước."),
 ask("Which of the writer's facts had NOT changed?", "The best friend|The dream job|The pet|The home town", "Đọc cuối đoạn 4.", "my best friend was standing next to me.", ("I no longer wanted to fly planes.", "My dog had died.", "My family moved to another town."), "Điều nào của người kể không thay đổi? – Bạn thân."),
 ask("What do we learn from the ending?", "The writer is not afraid any more.|The writer lost the letter.|Nobody wanted to read.|Mr. Hung read the letter himself.", "Nối câu hỏi trong thư với đoạn cuối.", "Câu trả lời cho “Are you still afraid …?” là không: chính người kể đọc to.", ("Bài không nói vậy.", "Người kể đã đọc.", "Đó là giọng của người kể."), "Kết truyện cho biết gì? – Người kể không còn sợ nữa."),
], """Câu chuyện về lá thư gửi chính mình sau năm năm.""",
"""Ngày cuối năm học, thầy Hùng đưa cho mỗi chúng tôi một chiếc phong bì trống. “Hãy viết thư cho chính mình,” thầy nói. “Năm năm nữa các em sẽ đọc.”

Tôi mười hai tuổi. Tôi viết về bạn thân, con chó và ước mơ làm phi công. Rồi tôi thêm một câu hỏi: “Bạn còn sợ nói trước đám đông không?” Chúng tôi bỏ thư vào hộp sắt và chôn dưới gốc xoài sau trường.

Năm năm trôi nhanh. Gia đình tôi chuyển đến thị trấn khác, và tôi quên hẳn chiếc hộp. Rồi một tối tháng trước, tôi nhận tin nhắn của thầy Hùng: “Thứ Bảy, bốn giờ. Mang theo xẻng.”

Hai mươi sáu người đến. Mất một tiếng mới tìm được hộp, vì cây đã lớn rất nhiều và không ai nhớ chính xác chỗ đã đào. Vài lá thư bị ướt, nhưng phần lớn vẫn đọc được. Mọi người cười, một hai người khóc. Con chó của tôi đã chết, bạn thân đang đứng cạnh tôi, và tôi không còn muốn lái máy bay nữa.

“Có ai muốn đọc to thư không?” thầy Hùng hỏi. Im lặng. Rồi tôi nghe một giọng nói, rõ ràng và khá to. Một lúc sau tôi mới hiểu đó là giọng của chính mình.""")

rws = (
 rw("It's two years since I last ate octopus.", "I haven't", "eaten octopus for two years", "It's … since … last = haven't V3 for.", "→ haven't eaten for two years.", "Hai năm rồi tôi chưa ăn bạch tuộc."),
 rw("The road was so icy that we couldn't drive on it.", "The road was too", "icy for us to drive on || icy to drive on", "so … that … not = too … for sb to V.", "→ too icy for us to drive on (bỏ it).", "Đường quá trơn vì băng nên chúng tôi không lái xe được."),
 rw("You must finish this work before Friday.", "This work", "must be finished before Friday", "Bị động với must: must be V3.", "→ must be finished.", "Việc này phải xong trước thứ Sáu."),
 rw("I don't have a map, so I can't find the museum.", "If I had", "a map, I {could|would be able to} find the museum", "Điều kiện loại 2.", "→ If I had a map, I could find.", "Nếu có bản đồ, tôi có thể tìm ra bảo tàng."),
 rw("“Why are you crying, Mi?” her father asked.", "Mi's father asked her why", "she was crying", "Gián tiếp: why + S + V lùi thì.", "are you → she was.", "Bố hỏi Mi vì sao khóc."),
 """• haven't V3 for. • too … for sb to V. • must be V3. • If loại 2. • asked why she was crying.""")

cues = (
 cu("My grandmother / old / but / she / still / do / the gardening / every day.", "My grandmother is old, but she still does the gardening every day || My grandmother is old but she still does the gardening every day", "still + hiện tại đơn; do the gardening.", "still does the gardening.", "Bà tôi già nhưng ngày nào cũng làm vườn."),
 cu("My brother / not / old enough / ride / a motorbike.", "My brother {is not|isn't|was not|wasn't} old enough to ride a motorbike", "adj + enough + to V.", "isn't old enough to ride.", "Em trai tôi chưa đủ tuổi đi xe máy."),
 cu("We / arrive / late / because / the bus / break down / on the way.", "We arrived late because the bus broke down on the way || We arrived late because the bus had broken down on the way", "break down: hỏng; quá khứ đơn.", "arrived … broke down.", "Chúng tôi đến muộn vì xe buýt hỏng giữa đường."),
 cu("You / better / take / an umbrella / because / it / going to / rain.", "You had better take an umbrella because it {is|'s} going to rain || You'd better take an umbrella because it {is|'s} going to rain", "had better + V.", "had better take.", "Bạn nên mang ô vì trời sắp mưa."),
 cu("Thank / you / very much / help / me / learn / English / this year.", "Thank you very much for helping me {to learn|learn} English this year", "thank sb for V-ing; help sb (to) V.", "for helping me learn.", "Cảm ơn bạn rất nhiều vì đã giúp mình học tiếng Anh năm nay."),
 """• do the gardening. • old enough to V. • break down. • had better V. • thank sb for V-ing.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
