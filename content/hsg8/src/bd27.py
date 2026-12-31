from kit8 import *

mcq = (
 mc(G, "My grandmother's sewing machine, ___ she bought in 1970, still works perfectly.", "which|that|what|where", "which trong mệnh đề không xác định.", "Có dấu phẩy → which.", ("that không đứng sau dấu phẩy.", "what không làm đại từ quan hệ.", "where chỉ nơi chốn."), "Máy khâu của bà, mua năm 1970, vẫn chạy tốt."),
 mc(G, "“Who is Ms. Kieu?” – “I've no idea. I've never heard ___ her.”", "of|from|to|after", "hear of: nghe nói đến.", "never heard of her.", ("hear from: nhận tin của ai.", "Sai cụm.", "Sai cụm."), "“Cô Kiều là ai?” – “Chịu. Mình chưa nghe nói đến bao giờ.”"),
 mc(V, "The players are ___ to win back the cup this year.", "determined|determination|determine|determining", "be determined to V: quyết tâm.", "are determined to.", ("Danh từ.", "Động từ nguyên thể.", "Sai dạng."), "Các cầu thủ quyết tâm giành lại cúp năm nay."),
 mc(G, "I have never ___ well with my cousin. We argue about everything.", "got on|got off|got up|got away", "get on well with: hòa thuận.", "got on well with.", ("get off: xuống xe.", "get up: thức dậy.", "get away: trốn thoát."), "Mình chưa bao giờ hòa hợp với anh họ. Chuyện gì cũng cãi nhau."),
 mc(G, "They'll be sent to the national competition ___ they win on Saturday.", "if|unless|although|so", "if: nếu.", "Điều kiện khẳng định.", ("unless: trừ khi.", "although: mặc dù.", "so: nên."), "Họ sẽ được cử đi thi quốc gia nếu thắng thứ Bảy này."),
 mc(V, "I believe that our coach has the ___ to change the plan when it is necessary.", "flexibility|flexible|flexibly|inflexible", "the + danh từ.", "flexibility: sự linh hoạt.", ("Tính từ.", "Trạng từ.", "Tính từ."), "Tôi tin huấn luyện viên đủ linh hoạt để đổi kế hoạch khi cần."),
 mc(G, "When my mother retired, she took ___ painting.", "up|in|off|over", "take up: bắt đầu (một thú vui).", "took up painting.", ("take in: hiểu, lừa.", "take off: cất cánh, cởi.", "take over: tiếp quản."), "Khi về hưu, mẹ tôi bắt đầu học vẽ."),
 mc(V, "That's a lovely scarf, and the colour really ___ you.", "suits|fits|agrees|goes", "suit: hợp (màu, kiểu).", "colour suits you.", ("fit: vừa cỡ.", "agree with.", "go with + vật."), "Khăn đẹp quá, màu này rất hợp với bạn."),
 mc(G, "We'd better save some money ___ we need it later.", "in case|unless|so|even", "in case: phòng khi.", "in case we need it.", ("unless: trừ khi.", "so: nên.", "even không nối mệnh đề."), "Ta nên để dành ít tiền phòng khi cần."),
 mc(C, "“I'm sorry I broke your ruler.” – “___”", "Never mind. It was an old one.|You're welcome.|Congratulations!|Yes, I do.", "Đáp lời xin lỗi: Never mind.", "Tha lỗi.", ("Đáp lời cảm ơn.", "Chúc mừng.", "Không hợp nghĩa."), "“Xin lỗi mình làm gãy thước của bạn.” – “Không sao. Thước cũ mà.”"),
 """• which sau dấu phẩy. • hear of. • determined to. • get on well with. • flexibility. • take up. • suit. • in case. • Never mind.""")

verbs = (
 vb("You needn't ___ (cook) so much food last night. Nobody was hungry.", "have cooked", "needn't have V3: đã làm việc không cần.", "last night → needn't have cooked.", "Tối qua bạn không cần nấu nhiều thế. Chẳng ai đói."),
 vb("Mr. Pierre ___ (live) in Brazil since he left university.", "has lived || has been living", "since → hiện tại hoàn thành.", "since he left → has lived.", "Ông Pierre sống ở Brazil từ khi tốt nghiệp đại học."),
 vb("I agreed ___ (go) to the wedding, although I didn't know anybody there.", "to go", "agree + to V.", "agreed to go.", "Tôi nhận lời đi đám cưới dù không quen ai."),
 vb("The match ___ (postpone) to next Sunday because the field was under water.", "was postponed || has been postponed || had been postponed", "Bị động.", "trận đấu bị hoãn → was postponed.", "Trận đấu bị hoãn sang Chủ nhật tới vì sân ngập."),
 vb("I just don't understand it, and I ___ (wonder) why she did it.", "wonder || 'm wondering || am wondering", "Hiện tại: I wonder / I'm wondering.", "don't understand → wonder.", "Mình không hiểu nổi, và tự hỏi sao bạn ấy làm thế."),
 """• needn't have V3. • has lived since. • agree to V. • was postponed. • I wonder.""")

wfs = (
 fw("There will be an official ___ about the new timetable on Monday. (ANNOUNCE)", "announcement", "announce → announcement: thông báo.", "an official + danh từ.", "Thứ Hai sẽ có thông báo chính thức về thời khóa biểu mới.", ["announcement|əˈnaʊnsmənt|thông báo"]),
 fw("After a long ___, the police found the owner of the car. (INVESTIGATE)", "investigation", "investigate → investigation: cuộc điều tra.", "a long + danh từ.", "Sau cuộc điều tra dài, công an tìm ra chủ xe.", ["investigation|ɪnˌvestɪˈɡeɪʃn|cuộc điều tra"]),
 fw("He is so ___ that nobody can change his mind. (STUBBORNNESS)", "stubborn", "stubbornness → stubborn: bướng bỉnh.", "so + tính từ + that.", "Anh ấy bướng đến mức không ai lay chuyển nổi.", ["stubborn|ˈstʌbən|bướng bỉnh"]),
 fw("We need the ___ of the owner before we can film here. (PERMIT)", "permission", "permit → permission: sự cho phép.", "the + danh từ + of.", "Ta cần chủ nhà cho phép mới quay phim ở đây được.", ["permission|pəˈmɪʃn|sự cho phép"]),
 fw("My sister and I have completely different ___. (PERSON)", "personalities", "person → personality: tính cách.", "different + danh từ số nhiều.", "Chị em tôi tính cách hoàn toàn khác nhau.", ["personality|ˌpɜːsəˈnæləti|tính cách"]),
 """• announcement. • investigation. • stubborn. • permission. • personalities.""")

errors = (
 fix("If we have [times], we'll call in on our way home.", "time", "time (thời gian) không đếm được.", "times → time.", "Nếu có thời gian, chúng mình sẽ ghé trên đường về."),
 fix("There is a small kiosk on the corner, [right before] the cinema: you can see one from the other across the street.", "opposite|right opposite|directly opposite|just opposite|across from", "opposite: đối diện.", "nhìn sang bên kia đường → opposite.", "Có quầy báo nhỏ ở góc phố, đối diện rạp chiếu phim: đứng bên này nhìn thấy bên kia."),
 fix("The picture on the screen isn't clear, so the television needs to be [adopted].", "adjusted", "adjust: điều chỉnh; adopt: nhận nuôi, áp dụng.", "adopted → adjusted.", "Hình không rõ nên cần chỉnh lại ti vi."),
 fix("[While] the war, my great-grandmother hid three families in her cellar.", "During|In|Throughout", "during + khoảng thời gian: trong.", "While → During (while + mệnh đề).", "Trong chiến tranh, cụ tôi giấu ba gia đình dưới hầm."),
 fix("Do you know how [high is that plane] flying?", "high that plane is", "Câu hỏi gián tiếp không đảo ngữ.", "is that plane → that plane is.", "Bạn có biết máy bay kia đang bay cao bao nhiêu không?"),
 """• have time. • opposite. • adjust. • during. • Câu hỏi gián tiếp.""")

preps = (
 pp("The sign on the gate was painted ___ large red letters.", "in", "in … letters: bằng chữ ….", "Cụm in large red letters.", "Tấm biển trên cổng được sơn bằng chữ đỏ to."),
 pp("The police think that the thief got ___ the shop through the roof.", "into|in", "get into: vào được.", "got + into.", "Công an cho rằng kẻ trộm vào cửa hàng qua mái nhà."),
 pp("I saw this film ___ television years ago.", "on", "on television.", "Cụm on television.", "Mình xem phim này trên ti vi nhiều năm trước."),
 pp("Nobody was ___ fault. It was just an accident.", "at", "at fault: có lỗi.", "Cụm at fault.", "Không ai có lỗi cả. Chỉ là tai nạn."),
 pp("I need an answer ___ Friday at the latest.", "by", "by + mốc thời gian: muộn nhất là.", "by Friday.", "Tôi cần câu trả lời muộn nhất là thứ Sáu."),
 """• in red letters. • get into. • on television. • at fault. • by Friday.""")

cl = ("""Before 1883 there was no standard time in North America. Every town set its clocks by the sun, so when it was noon in one place, it was {1} minutes past twelve in the next. Nobody minded, because nobody travelled fast enough to notice.

Trains changed that. The railway companies used more than fifty different times, and passengers missed their connections {2} day. Accidents happened, too, when two trains were on the same line and their drivers' watches did not agree.

A Scottish engineer called Sandford Fleming had once missed a train {3} Ireland because of a mistake in the timetable. He spent the night at the station and began to think. Why not divide the world into twenty-four zones, one for each {4} of the day?

People laughed at first. One newspaper wrote that the railways were now more powerful {5} the sun. But in 1884 twenty-five countries met in Washington and chose Greenwich, in London, as the starting line. The next time you fly abroad and change your watch, you can thank a man who had to sleep on a bench.""", [
 ("a few|few|several of|little", "a few + đếm được: một vài.", "a few minutes past twelve.", ("few: hầu như không.", "Thừa of.", "little + không đếm được.")),
 ("every|several|most|whole", "every day: mỗi ngày.", "every day.", ("several + danh từ số nhiều.", "most days.", "the whole day.")),
 ("in|at|on|of", "in + tên nước.", "in Ireland.", ("at + địa điểm nhỏ.", "on: sai.", "of: sai giới từ.")),
 ("hour|minute|week|month", "24 múi = 24 giờ.", "each hour of the day.", ("Không đủ 24.", "Không thuộc ngày.", "Không thuộc ngày.")),
 ("than|as|like|then", "more … than.", "more powerful than.", ("as … as.", "like: giống.", "then: sau đó.")),
], """• a few minutes. • every day. • in + nước. • hour. • more … than.""",
"""Trước năm 1883 ở Bắc Mĩ không có giờ chuẩn. Mỗi thị trấn chỉnh đồng hồ theo mặt trời, nên khi nơi này đúng trưa thì nơi bên cạnh đã mười hai giờ quá {1} vài phút. Chẳng ai bận tâm, vì không ai đi đủ nhanh để nhận ra.

Tàu hỏa làm thay đổi điều đó. Các công ti đường sắt dùng hơn năm mươi giờ khác nhau, và hành khách lỡ tàu nối chuyến {2} mỗi ngày. Tai nạn cũng xảy ra khi hai con tàu chạy cùng đường ray mà đồng hồ hai người lái không khớp.

Một kĩ sư người Scotland tên Sandford Fleming từng lỡ tàu {3} ở Ireland vì lỗi trong bảng giờ tàu. Ông ngủ đêm ở nhà ga và bắt đầu nghĩ. Sao không chia thế giới thành hai mươi tư múi, mỗi múi cho một {4} giờ trong ngày?

Lúc đầu người ta cười. Một tờ báo viết rằng đường sắt giờ quyền lực {5} hơn cả mặt trời. Nhưng năm 1884 hai mươi lăm nước họp ở Washington và chọn Greenwich, ở London, làm mốc xuất phát. Lần tới bay ra nước ngoài và chỉnh lại đồng hồ, bạn có thể cảm ơn người từng phải ngủ trên ghế băng.""")

reading = ("""Every autumn a small bird called the bar-tailed godwit leaves Alaska and flies to New Zealand. It is a journey of about twelve thousand kilometres over the Pacific Ocean. A godwit cannot swim, so it cannot rest on the water. It has to fly for eight to eleven days and nights without eating, drinking or landing.

For a long time scientists did not believe that this was possible. In 2007 they put a tiny transmitter on a female bird known as E7 and followed her by satellite. She did not stop once.

How does the bird do it? In summer it eats clams and worms until its weight has doubled. Then something strange happens: its stomach and liver become smaller, since it will not need them on the way. The bird becomes a flying bag of fuel. It also waits patiently for a storm and leaves behind it, so that the wind pushes it south. When it arrives, it has lost half its weight.

The biggest danger is not the ocean. On the way back north in spring, godwits must stop at the mud flats of the Yellow Sea to feed. Many of these places have been turned into factories and farmland. “Imagine driving across a desert,” says one scientist, “and finding that the only petrol station has been closed.” In recent years China and South Korea have begun to protect some of the coast, and people in New Zealand ring church bells to welcome the birds when they come.""", [
 ask("Why can't the godwit rest during its journey over the Pacific?", "It can't sit on the water.|It is too cold.|It is afraid of ships.|It would lose its way.", "Đọc đoạn 1.", "A godwit cannot swim, so it cannot rest on the water.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao chim không nghỉ được khi bay qua Thái Bình Dương? – Không đậu trên nước được."),
 ask("What did scientists learn from E7?", "The bird flew without a break.|The bird could swim.|The bird stopped on an island.|The bird flew to China.", "Đọc đoạn 2.", "She did not stop once.", ("Bài nói không biết bơi.", "Trái ý.", "Bài không nói vậy."), "Các nhà khoa học biết gì từ E7? – Chim bay không nghỉ."),
 ask("What does the bird do to use the wind?", "It leaves just after a storm.|It flies very low.|It flies only at night.|It waits for spring.", "Đọc đoạn 3.", "waits patiently for a storm and leaves behind it.", ("Bài không nói vậy.", "Bay cả ngày lẫn đêm.", "Bài không nói vậy."), "Chim tận dụng gió thế nào? – Khởi hành ngay sau bão."),
 ask("What does the “petrol station” stand for?", "The mud flats of the Yellow Sea|A real garage|New Zealand|The Pacific Ocean", "Hiểu so sánh.", "Nơi chim dừng lại ăn → bãi bùn Hoàng Hải.", ("Chỉ là so sánh.", "Là điểm đến.", "Là nơi chim bay qua."), "“Trạm xăng” chỉ gì? – Bãi bùn ở Hoàng Hải."),
 ask("What is the good news at the end?", "Some feeding places are now protected.|The factories have been closed.|The birds have found a new route.|There are more birds than before.", "Đọc câu cuối.", "China and South Korea have begun to protect some of the coast.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Tin vui cuối bài là gì? – Một số nơi kiếm ăn được bảo vệ."),
], """Chuyến bay của chim choắt mỏ thẳng: số liệu, cách thích nghi, mối đe dọa.""",
"""Mỗi mùa thu một loài chim nhỏ tên là choắt mỏ thẳng đuôi vằn rời Alaska bay đến New Zealand. Đó là hành trình khoảng mười hai nghìn ki-lô-mét qua Thái Bình Dương. Loài chim này không biết bơi nên không thể nghỉ trên mặt nước. Nó phải bay tám đến mười một ngày đêm không ăn, không uống, không đậu.

Rất lâu các nhà khoa học không tin điều này là có thể. Năm 2007 họ gắn máy phát tí hon lên một con chim mái gọi là E7 và theo dõi qua vệ tinh. Nó không dừng lại lần nào.

Chim làm thế nào? Mùa hè nó ăn trai và giun đến khi nặng gấp đôi. Rồi điều kì lạ xảy ra: dạ dày và gan nhỏ lại, vì dọc đường không cần đến. Con chim thành một túi nhiên liệu biết bay. Nó cũng kiên nhẫn đợi một cơn bão rồi khởi hành phía sau bão để gió đẩy về phương nam. Khi đến nơi, nó mất nửa trọng lượng.

Mối nguy lớn nhất không phải đại dương. Trên đường về phương bắc vào mùa xuân, chim phải dừng ở các bãi bùn Hoàng Hải để ăn. Nhiều nơi trong số đó đã thành nhà máy và ruộng đất. “Hãy tưởng tượng bạn lái xe qua sa mạc,” một nhà khoa học nói, “và thấy trạm xăng duy nhất đã đóng cửa.” Những năm gần đây Trung Quốc và Hàn Quốc bắt đầu bảo vệ một phần bờ biển, và người New Zealand rung chuông nhà thờ chào đón khi chim về.""")

rws = (
 rw("There is a map, a torch and a sandwich in the bag.", "The bag", "contains a map, a torch and a sandwich || has a map, a torch and a sandwich in it", "contain: chứa.", "There is … in the bag → The bag contains.", "Trong túi có bản đồ, đèn pin và một cái bánh kẹp."),
 rw("Hung is one year younger than Nam.", "Nam is", "one year older than Hung || a year older than Hung || older than Hung by one year", "So sánh hơn trái nghĩa.", "younger → older.", "Nam hơn Hùng một tuổi."),
 rw("They will not make a decision before June.", "No decision", "will be made {before|until} June", "Bị động.", "not make a decision → No decision will be made.", "Trước tháng Sáu sẽ không có quyết định nào."),
 rw("It's a pity I didn't know about the concert.", "I wish", "I had known about the concert", "wish + had V3.", "didn't know → had known.", "Ước gì mình đã biết về buổi hòa nhạc."),
 rw("It wasn't necessary for me to give him the message, because he already knew.", "I needn't", "have given him the message, because he already knew || have given him the message", "needn't have V3.", "wasn't necessary (nhưng đã làm) → needn't have given.", "Đáng ra tôi không cần nhắn anh ấy vì anh ấy biết rồi."),
 """• contain. • one year older. • No decision will be made. • wish + had V3. • needn't have V3.""")

cues = (
 cu("I / not / think / I / see / you / since / you / move / house.", "I {don't|do not} think I have seen you since you moved house", "since + quá khứ đơn; hiện tại hoàn thành.", "have seen … since you moved.", "Hình như từ khi bạn chuyển nhà mình chưa gặp bạn."),
 cu("John / have / flu / so / he / not / come / school / yesterday.", "John had flu, so he {didn't|did not} come to school yesterday", "had flu.", "had flu, so he didn't come.", "Hôm qua John bị cúm nên không đến trường."),
 cu("Because / the bad weather, / the match / put off / until / next month.", "Because of the bad weather, the match {was|has been} put off until next month", "Because of + N; bị động put off.", "Because of … was put off.", "Vì thời tiết xấu, trận đấu bị hoãn đến tháng sau."),
 cu("This jacket / not / fit / me. / I / need / a bigger size.", "This jacket {doesn't|does not} fit me. I need a bigger size", "fit sb: vừa.", "doesn't fit me.", "Áo khoác này không vừa. Mình cần cỡ to hơn."),
 cu("The thieves / believe / leave / the country / already.", "The thieves are believed to have already left the country || The thieves are believed to have left the country already", "be believed to have V3.", "are believed to have left.", "Người ta tin rằng bọn trộm đã rời khỏi nước."),
 """• have seen since. • had flu. • Because of; was put off. • fit. • be believed to have V3.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
