from kit7 import *

mcq = (
 mc(G, "My sister and I look alike, but our characters are quite ___.", "different|differ|difference|differently", "are + tính từ.", "are quite different.", ("Cần tính từ.", "Cần tính từ.", "Cần tính từ."), "Hai chị em tôi trông giống nhau nhưng tính cách khá khác."),
 mc(G, "“Whose gloves are these?” – “They're ___.”", "Linh's|Linh|to Linh|Linhs", "Sở hữu cách: Linh's.", "Whose → Linh's.", ("Thiếu 's.", "Sai cấu trúc.", "Thiếu dấu phẩy trên."), "“Găng tay này của ai?” – “Của Linh.”"),
 mc(G, "We've got plenty of time. You ___ hurry.", "needn't|mustn't|can't|couldn't", "needn't: không cần.", "Còn nhiều thời gian → không cần vội.", ("mustn't: cấm.", "can't: không thể.", "couldn't: đã không thể."), "Chúng ta còn nhiều thời gian. Bạn không cần vội."),
 mc(V, "The old road was closed, so we had to go by another ___.", "way|travel|journey|trip", "way: đường, lối.", "go by another way.", ("travel: sự đi lại.", "journey: cuộc hành trình.", "trip: chuyến đi."), "Đường cũ bị đóng nên chúng tôi phải đi lối khác."),
 mc(G, "Hardly ___ came to the meeting, so it was cancelled.", "anyone|no one|someone|everyone", "hardly đã mang nghĩa phủ định → anyone.", "Hardly anyone: hầu như không ai.", ("Hai lần phủ định.", "hardly đi với any-.", "Sai cụm."), "Hầu như không ai đến họp nên buổi họp bị hủy."),
 mc(G, "My grandparents have lived in this village ___ their lives.", "all|whole|every|both", "all their lives: cả đời.", "all + sở hữu + N.", ("the whole of/their whole.", "every + N số ít.", "both: cả hai."), "Ông bà tôi sống cả đời ở ngôi làng này."),
 mc(V, "Please ___ your shoes before you go into the temple.", "take off|take up|put on|turn off", "take off: cởi ra.", "Vào đền → cởi giày.", ("take up: bắt đầu (sở thích).", "put on: đi vào.", "turn off: tắt."), "Hãy cởi giày trước khi vào đền."),
 mc(G, "He speaks French as ___ as a French person.", "well|good|better|best", "as + trạng từ + as.", "speaks as well as.", ("good là tính từ.", "Không dùng so sánh hơn.", "Không dùng so sánh nhất."), "Anh ấy nói tiếng Pháp giỏi như người Pháp."),
 mc(G, "The window ___ last night. I wonder who did it.", "was broken|was breaking|is broken|has been broken", "Bị động quá khứ đơn; last night.", "last night → was broken.", ("Cần V3 cho bị động.", "last night là quá khứ.", "last night không đi với hoàn thành."), "Tối qua cửa sổ bị vỡ. Không biết ai làm."),
 mc(C, "“Shall I carry that bag for you?” – “___”", "That's very kind of you.|You're welcome.|Never mind.|I carry it every day.", "Đáp lời đề nghị giúp.", "That's very kind of you.", ("Đáp lời cảm ơn.", "Đáp lời xin lỗi.", "Không hợp nghĩa."), "“Để mình xách túi cho bạn nhé?” – “Bạn tốt quá.”"),
 """• be different. • Linh's. • needn't. • way. • Hardly anyone. • all their lives. • take off. • as well as. • was broken last night. • That's very kind of you.""")

verbs = (
 vb("Be quiet! The baby ___ (sleep) in the next room.", "is sleeping || 's sleeping", "Việc đang diễn ra → hiện tại tiếp diễn.", "Be quiet! → is sleeping.", "Yên lặng nào! Em bé đang ngủ ở phòng bên."),
 vb("We ___ (not see) our cousins since the Tet holiday.", "have not seen || haven't seen", "since → hiện tại hoàn thành.", "haven't seen.", "Chúng tôi chưa gặp anh em họ từ Tết."),
 vb("My mother spends an hour ___ (water) the garden every evening.", "watering", "spend time + V-ing.", "spends an hour → watering.", "Tối nào mẹ cũng dành một tiếng tưới vườn."),
 vb("If it ___ (not rain) tomorrow, we will have a barbecue.", "does not rain || doesn't rain", "Điều kiện loại 1: If + hiện tại đơn.", "will have → doesn't rain.", "Nếu mai không mưa, chúng tôi sẽ nướng thịt ngoài trời."),
 vb("The baby stopped ___ (cry) as soon as he saw his mother.", "crying", "stop + V-ing: ngừng.", "stopped → crying.", "Em bé nín khóc ngay khi thấy mẹ."),
 """• Be quiet! + tiếp diễn. • haven't seen since. • spend time V-ing. • If loại 1. • stop V-ing.""")

wfs = (
 fw("My sister dreams of becoming a famous ___. (DESIGN)", "designer", "design → designer: nhà thiết kế.", "a famous + danh từ chỉ người.", "Chị tôi mơ trở thành nhà thiết kế nổi tiếng.", ["designer|dɪˈzaɪnə(r)|nhà thiết kế"]),
 fw("Eating too much chocolate is my biggest ___. (WEAK)", "weakness", "weak → weakness: điểm yếu.", "my biggest + danh từ.", "Ăn quá nhiều sô-cô-la là điểm yếu lớn nhất của tôi.", ["weakness|ˈwiːknəs|điểm yếu"]),
 fw("It is ___ to leave your bike outside without a lock. (WISE)", "unwise", "wise → unwise: không khôn ngoan.", "Để xe không khóa → nghĩa phủ định.", "Để xe ngoài trời không khóa là dại.", ["unwise|ˌʌnˈwaɪz|không khôn ngoan"]),
 fw("The children listened in complete ___. (SILENT)", "silence", "silent → silence: sự im lặng.", "in complete + danh từ.", "Bọn trẻ lắng nghe trong im lặng hoàn toàn.", ["silence|ˈsaɪləns|sự im lặng"]),
 fw("The driver ___ stopped the bus when a cow crossed the road. (SUDDEN)", "suddenly", "sudden → suddenly: đột ngột.", "Trạng từ bổ nghĩa cho stopped.", "Tài xế đột ngột dừng xe khi có con bò sang đường.", ["suddenly|ˈsʌdənli|đột ngột"]),
 """• designer. • weak → weakness. • unwise. • silent → silence. • suddenly.""")

errors = (
 fix("My uncle has a farm with thirty [sheeps].", "sheep", "sheep: số ít và số nhiều giống nhau.", "sheeps → sheep.", "Chú tôi có trang trại nuôi ba mươi con cừu."),
 fix("Where [you were] at eight o'clock last night?", "were you", "Câu hỏi với be: đảo be lên trước.", "you were → were you.", "Tám giờ tối qua bạn ở đâu?"),
 fix("My mother has worked in this hospital [since] fifteen years.", "for", "for + khoảng thời gian.", "fifteen years → for.", "Mẹ tôi làm ở bệnh viện này mười lăm năm rồi."),
 fix("The soup tastes [deliciously]. Can I have some more?", "delicious", "taste + tính từ.", "deliciously → delicious.", "Canh ngon quá. Cho con thêm được không?"),
 fix("She isn't used to [get] up so early.", "getting", "be used to + V-ing.", "get → getting.", "Cô ấy chưa quen dậy sớm như vậy."),
 """• sheep. • Where were you. • for fifteen years. • taste delicious. • be used to V-ing.""")

preps = (
 pp("The plane from Singapore arrives ___ the airport at noon.", "at", "arrive at + địa điểm nhỏ.", "arrive at the airport.", "Máy bay từ Singapore đến sân bay lúc trưa."),
 pp("My grandmother made this scarf ___ me.", "for", "make sth for sb.", "made … for me.", "Bà đan chiếc khăn này cho tôi."),
 pp("We talked ___ our holiday plans until late.", "about", "talk about: nói về.", "talked about.", "Chúng tôi nói về kế hoạch nghỉ hè đến khuya."),
 pp("The little boy held his father ___ the hand.", "by", "hold sb by the hand: nắm tay ai.", "by the hand.", "Cậu bé nắm tay bố."),
 pp("I can't find my glasses. I've looked ___ them everywhere.", "for", "look for: tìm.", "looked for them.", "Tôi không thấy kính. Tôi đã tìm khắp nơi."),
 """• arrive at • make for • talk about • by the hand • look for""")

cl = ("""Before there were traffic lights, policemen stood in the middle of busy streets and waved their arms all day. In 1868 an engineer in London put up a tall post with a red and a green lamp. The lamps burned gas, and {1} policeman had to turn them by hand. After only a month the machine exploded, and people forgot about the idea {2} many years.

Electric lights came to American streets in the 1910s. They had only two colours, and drivers often could not stop in time. A policeman called William Potts added yellow, {3} gave them a few seconds to slow down.

Why red, green and yellow? The colours came {4} the railways. Red had always meant danger, and it can be seen from very far away. In Japan, people say that the green light is “blue”, because the old Japanese word was used for {5} colours.""", [
 ("a|one|the", "a + danh từ đếm được số ít.", "a policeman had to turn them."),
 ("for", "for + khoảng thời gian.", "for many years."),
 ("which", "which thay cho cả ý phía trước/yellow.", "yellow, which gave them …."),
 ("from", "come from: bắt nguồn từ.", "came from the railways."),
 ("both|two", "both + danh từ số nhiều: cả hai.", "green và blue → both colours."),
], """• a policeman. • for many years. • , which. • come from. • both colours.""",
"""Trước khi có đèn giao thông, cảnh sát đứng giữa phố đông và vẫy tay cả ngày. Năm 1868, một kĩ sư ở London dựng một cột cao có đèn đỏ và đèn xanh. Đèn thắp bằng khí ga, và {1} một cảnh sát phải xoay bằng tay. Chỉ sau một tháng cỗ máy nổ, và người ta quên ý tưởng này {2} trong nhiều năm.

Đèn điện xuất hiện trên đường phố Mỹ vào những năm 1910. Chúng chỉ có hai màu, và lái xe thường không kịp dừng. Một cảnh sát tên William Potts thêm màu vàng, {3} nhờ đó họ có vài giây để giảm tốc.

Vì sao lại đỏ, xanh và vàng? Màu sắc {4} bắt nguồn từ đường sắt. Màu đỏ luôn có nghĩa là nguy hiểm, và có thể nhìn thấy từ rất xa. Ở Nhật, người ta nói đèn xanh lá là “xanh dương”, vì từ tiếng Nhật cổ dùng cho {5} cả hai màu.""")

reading = ("""Dear Aunt Hoa,

Thank you for the present! When I opened the box and saw a clock without hands, I thought it was broken. Then I read your note: “This clock needs you.”

So I took it to Grandpa's workshop. He gave me a screwdriver and a cup of tea, and said that he would answer questions but would not touch anything. It took us four Saturdays. On the first one I lost a tiny screw, and we spent an hour on our knees looking for it. It was in Grandpa's slipper.

On the third Saturday I put the new hands on, and the clock started, but it went backwards! Grandpa laughed so much that he had to sit down. I had put one part in the wrong way round.

Now it is on the wall above my desk. It is five minutes slow, and I know that I could change it. But I have decided to leave it like that, because when it shows six o'clock, I always remember that Grandpa is already drinking his evening tea.

Mum says that you repaired your first clock when you were ten. Is it true? Was it slow, too?

Love,
Trang""", [
 ask("What was missing from the clock?", "The hands|A screw|The glass|The box", "Tìm a clock without hands.", "a clock without hands.", ("Con ốc bị rơi sau đó.", "Bài không nói vậy.", "Đồng hồ để trong hộp."), "Đồng hồ thiếu gì? – Kim."),
 ask("How did Grandpa help?", "He gave advice.|He did most of the work.|He bought a new clock.|He found new hands in a shop.", "Tìm answer questions.", "he would answer questions but would not touch anything.", ("Ông không chạm vào thứ gì.", "Bài không nói vậy.", "Bài không nói vậy."), "Ông giúp thế nào? – Ông cho lời khuyên."),
 ask("Where was the screw?", "In a shoe|In the tea|Under the desk|In the clock", "Tìm slipper ở đoạn 2.", "It was in Grandpa's slipper.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Con ốc ở đâu? – Trong chiếc dép."),
 ask("Why did Grandpa laugh?", "The clock was running in the wrong direction.|Trang had lost a screw.|Trang spilt her tea.|The clock was very old.", "Tìm it went backwards.", "it went backwards! Grandpa laughed.", ("Lúc đó hai ông cháu tìm ốc.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông cười? – Đồng hồ chạy ngược."),
 ask("Why doesn't Trang correct the time?", "The clock makes her think of her grandfather.|She doesn't know how to do it.|Her aunt told her not to.|She is too busy.", "Đọc đoạn 4.", "I always remember that Grandpa is already drinking his evening tea.", ("I know that I could change it.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Trang không chỉnh giờ? – Đồng hồ làm bạn ấy nghĩ đến ông."),
], """Bức thư Trang gửi dì Hoa về chiếc đồng hồ không kim.""",
"""Dì Hoa thân mến,

Cảm ơn dì về món quà! Khi mở hộp và thấy một chiếc đồng hồ không kim, cháu tưởng nó hỏng. Rồi cháu đọc lời nhắn của dì: “Chiếc đồng hồ này cần cháu.”

Thế là cháu mang nó đến xưởng của ông. Ông đưa cháu cái tua vít và tách trà, và nói ông sẽ trả lời câu hỏi nhưng không chạm vào thứ gì. Hai ông cháu mất bốn ngày thứ Bảy. Hôm đầu cháu làm rơi một con ốc bé xíu, và hai ông cháu quỳ tìm mất một tiếng. Nó nằm trong dép của ông.

Thứ Bảy thứ ba cháu lắp kim mới vào, đồng hồ chạy, nhưng chạy ngược! Ông cười đến mức phải ngồi xuống. Cháu đã lắp ngược một bộ phận.

Giờ nó ở trên tường phía trên bàn học của cháu. Nó chậm năm phút, và cháu biết cháu có thể chỉnh. Nhưng cháu quyết định để vậy, vì khi nó chỉ sáu giờ, cháu luôn nhớ rằng ông đã đang uống trà tối.

Mẹ bảo dì sửa chiếc đồng hồ đầu tiên khi mười tuổi. Có đúng không ạ? Nó có chậm không ạ?

Yêu dì,
Trang""")

rws = (
 rw("Nobody in my family is as busy as my mother.", "My mother is", "the busiest {person |member |}in my family || the busiest {member of|person of|one in} my family || busier than {anyone else|anybody else|any other person|any other member} in my family", "Nobody … as … as = so sánh nhất.", "→ the busiest.", "Mẹ tôi là người bận nhất nhà."),
 rw("They will announce the results tomorrow.", "The results", "will be announced tomorrow", "Bị động tương lai: will be V3.", "→ will be announced.", "Kết quả sẽ được công bố ngày mai."),
 rw("How about going to the beach this weekend?", "Why don't", "we go to the beach this weekend", "How about V-ing? = Why don't we V?", "going → go.", "Cuối tuần này sao chúng ta không ra biển nhỉ?"),
 rw("He is a very fast runner.", "He runs", "very fast", "fast runner → runs fast.", "fast vừa là tính từ vừa là trạng từ.", "Anh ấy chạy rất nhanh."),
 rw("“I'm waiting for my brother,” said Lan.", "Lan said that she", "was waiting for her brother", "Gián tiếp: am → was; my → her.", "→ was waiting for her brother.", "Lan nói bạn ấy đang đợi anh trai."),
 """• the busiest. • will be announced. • Why don't we V? • run fast. • said she was waiting.""")

cues = (
 cu("There / be / a lot of / people / the market / yesterday morning.", "There were a lot of people {at|in} the market yesterday morning", "There were + N số nhiều (quá khứ).", "There were a lot of people.", "Sáng qua có nhiều người ở chợ."),
 cu("My sister / be / interested / learn / Japanese.", "My sister {is|was} interested in learning Japanese", "interested in + V-ing.", "is interested in learning.", "Chị tôi thích học tiếng Nhật."),
 cu("We / not / go / camping / last weekend / because / the weather / be / bad.", "We {did not|didn't} go camping last weekend because the weather was bad", "go + V-ing; because + mệnh đề.", "didn't go camping because.", "Cuối tuần trước chúng tôi không đi cắm trại vì thời tiết xấu."),
 cu("Which / be / big, / the sun / or / the moon?", "Which is bigger, the sun or the moon", "So sánh hơn: big → bigger.", "Which is bigger.", "Mặt trời và mặt trăng cái nào to hơn?"),
 cu("She / ask / me / lend / her / my dictionary / yesterday.", "She asked me to lend her my dictionary yesterday", "ask sb to V; lend sb sth.", "asked me to lend her.", "Hôm qua cô ấy nhờ tôi cho mượn từ điển."),
 """• There were. • interested in V-ing. • go camping because. • bigger. • ask sb to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
