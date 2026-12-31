from kit7 import *

mcq = (
 mc(G, "That ___ be Mr. Long. He's in Japan at the moment.", "can't|mustn't|needn't|shouldn't", "can't be: chắc chắn không phải.", "Ông Long đang ở Nhật → không thể là ông ấy.", ("mustn't: không được phép.", "needn't: không cần.", "shouldn't: không nên."), "Người đó không thể là ông Long được. Ông ấy đang ở Nhật."),
 mc(G, "No sooner had we put up the tent ___ it started to rain.", "than|then|when|that", "No sooner … than: vừa mới … thì.", "No sooner → than.", ("then: sau đó, không đi cặp.", "when đi với Hardly.", "that không đi cặp với No sooner."), "Chúng tôi vừa dựng lều xong thì trời mưa."),
 mc(V, "I can't choose a present for Mum. I haven't made ___ my mind yet.", "up|out|off|on", "make up one's mind: quyết định.", "made up my mind.", ("make out: nhận ra, hiểu.", "make off: bỏ chạy.", "Không có cụm make on one's mind."), "Tôi chưa chọn được quà cho mẹ. Tôi vẫn chưa quyết định.", ["make up one's mind|ˌmeɪk ʌp wʌnz ˈmaɪnd|quyết định"]),
 mc(G, "My father has ___ to Singapore twice, and he wants to go there again.", "been|gone|went|come", "have been to: đã từng đến (và đã về).", "twice, muốn đi lại → been.", ("have gone to: đã đi, chưa về.", "Sau has cần V3.", "come to dùng khi người nói ở đó."), "Bố tôi đã đến Singapore hai lần và muốn đến lần nữa."),
 mc(G, "I wonder ___ the museum is open on Mondays.", "whether|that|what|which", "whether: có … không (câu hỏi Yes/No gián tiếp).", "Hỏi có mở cửa hay không → whether.", ("that không đi sau wonder.", "what cần thiếu tân ngữ/chủ ngữ.", "which cần sự lựa chọn."), "Không biết bảo tàng có mở cửa thứ Hai không."),
 mc(G, "The cat hates ___ by strangers.", "being touched|touching|to touch|touched", "hate + being V3 (bị động).", "Mèo bị chạm vào → being touched.", ("Chủ động, sai nghĩa.", "Chủ động, sai nghĩa.", "Sau hates cần V-ing."), "Con mèo ghét bị người lạ chạm vào."),
 mc(G, "Let's take the children to the water park, ___?", "shall we|will you|don't we|do we", "Let's …, shall we?", "Câu đuôi của Let's là shall we.", ("will you dùng cho câu mệnh lệnh.", "Không dùng don't we với Let's.", "Không dùng do we với Let's."), "Chúng ta đưa bọn trẻ đến công viên nước nhé?"),
 mc(G, "Sorry I'm late. I ___ take my brother to school first.", "had to|must|have to|should", "had to: đã phải (quá khứ).", "Việc đã xảy ra → had to.", ("must không dùng cho quá khứ.", "have to dùng cho hiện tại.", "should: nên."), "Xin lỗi tôi đến muộn. Tôi đã phải đưa em đến trường trước."),
 mc(V, "I've told you time and time ___ not to leave the gate open.", "again|before|once more|over", "time and time again: hết lần này đến lần khác.", "Cụm cố định.", ("Không có cụm này.", "Không có cụm này.", "Không có cụm này."), "Mẹ đã nói con hết lần này đến lần khác là đừng để cổng mở."),
 mc(G, "When I phoned Oanh last Tuesday, she said she was busy ___ day.", "that|this|then|the", "Tường thuật: today → that day.", "she said she was busy that day.", ("this day không dùng khi tường thuật.", "then không đứng trước day.", "the day thiếu ý xác định."), "Khi tôi gọi cho Oanh hôm thứ Ba, bạn ấy nói hôm đó bận."),
 """• can't be. • No sooner … than. • make up one's mind. • have been to. • whether. • hate being V3. • Let's …, shall we? • had to. • today → that day.""")

verbs = (
 vb("If you ___ (work) harder, you will pass the exam.", "work", "Điều kiện loại 1: If + hiện tại đơn, will.", "will pass → work.", "Nếu học chăm hơn, bạn sẽ thi đỗ."),
 vb("My sister is used to ___ (get) up early.", "getting", "be used to + V-ing: quen với.", "is used to → getting.", "Chị tôi quen dậy sớm."),
 vb("Nobody ___ (know) the answer to this question yesterday.", "knew", "yesterday → quá khứ đơn.", "know → knew.", "Hôm qua không ai biết câu trả lời cho câu hỏi này."),
 vb("I would rather you ___ (not tell) anyone about our plan.", "{did not|didn't} tell", "would rather + S + quá khứ đơn: muốn ai làm/không làm gì.", "would rather you → didn't tell.", "Tôi muốn bạn đừng kể với ai về kế hoạch của chúng ta."),
 vb("Five new classrooms ___ (build) at our school since January.", "have been built", "since January + bị động → have been V3.", "classrooms được xây → have been built.", "Từ tháng Một, trường tôi đã xây năm phòng học mới."),
 """• If + hiện tại đơn, will. • be used to V-ing. • yesterday + quá khứ. • would rather you didn't. • have been built since.""")

wfs = (
 fw("Of all the dancers, Linh danced the most ___. (ATTRACT)", "attractively", "attract → attractive → attractively (trạng từ).", "danced the most + trạng từ.", "Trong tất cả vũ công, Linh nhảy cuốn hút nhất.", ["attractively|əˈtræktɪvli|một cách cuốn hút"]),
 fw("Each ___ had to read a poem in English. (PARTICIPATE)", "participant", "participate → participant: người tham gia.", "Each + danh từ số ít chỉ người.", "Mỗi người tham gia phải đọc một bài thơ tiếng Anh.", ["participant|pɑːˈtɪsɪpənt|người tham gia"]),
 fw("After many ___, Edison finally made a light bulb that worked. (FAIL)", "failures", "fail → failure (danh từ): thất bại; số nhiều.", "many + danh từ số nhiều.", "Sau nhiều thất bại, cuối cùng Edison làm được bóng đèn sáng.", ["failure|ˈfeɪljə|thất bại"]),
 fw("The hotel staff met us on our ___ at the airport. (ARRIVE)", "arrival", "arrive → arrival (danh từ): sự đến nơi.", "on our + danh từ.", "Nhân viên khách sạn đón khi chúng tôi đến sân bay.", ["arrival|əˈraɪvl|sự đến nơi"]),
 fw("The people on the island are friendly and ___. (HOSPITALITY)", "hospitable", "hospitality → hospitable (tính từ): mến khách.", "friendly and + tính từ.", "Người dân trên đảo thân thiện và mến khách.", ["hospitable|hɒˈspɪtəbl|mến khách"]),
 """• attractive + -ly. • -ant chỉ người. • fail → failure. • arrive → arrival. • hospitality → hospitable.""")

errors = (
 fix("She asked me what [did I do] at weekends.", "I did", "Câu hỏi gián tiếp không đảo ngữ.", "what did I do → what I did.", "Cô ấy hỏi tôi làm gì vào cuối tuần."),
 fix("This is the [more] comfortable of the three beds.", "most", "Ba vật → so sánh nhất: the most comfortable.", "the three beds → most.", "Đây là chiếc giường thoải mái nhất trong ba chiếc."),
 fix("There [is] a lot of people waiting at the bus stop this morning.", "are|were", "There are + danh từ số nhiều.", "a lot of people → are.", "Sáng nay có nhiều người đợi ở trạm xe buýt."),
 fix("We stopped [to talk] when the head teacher walked in.", "talking", "stop + V-ing: ngừng làm gì.", "Thầy vào → ngừng nói chuyện.", "Chúng tôi ngừng nói chuyện khi thầy hiệu trưởng bước vào."),
 fix("Mai plays badminton [good] than I do.", "better", "So sánh hơn của trạng từ well là better.", "plays + trạng từ, có than → better.", "Mai chơi cầu lông giỏi hơn tôi."),
 """• what I did. • the most (ba vật). • There are. • stop V-ing. • well → better.""")

preps = (
 pp("The people of this village are famous ___ their pottery.", "for", "famous for: nổi tiếng về.", "famous + for.", "Người dân làng này nổi tiếng về nghề gốm."),
 pp("I ran ___ my old teacher at the supermarket yesterday.", "into|across", "run into: tình cờ gặp.", "ran into = met by chance.", "Hôm qua tôi tình cờ gặp cô giáo cũ ở siêu thị."),
 pp("Please hand ___ your homework before Friday.", "in", "hand in: nộp.", "hand in your homework.", "Hãy nộp bài tập trước thứ Sáu."),
 pp("Quang is very interested ___ collecting stamps.", "in", "interested in: thích, quan tâm.", "interested + in.", "Quang rất thích sưu tầm tem."),
 pp("The accident happened ___ the way to school.", "on", "on the way to: trên đường đến.", "on the way to school.", "Tai nạn xảy ra trên đường đến trường."),
 """• famous for • run into • hand in • interested in • on the way to""")

cl = ("""Mount Vesuvius stands near the city of Naples in Italy. Nearly two thousand years {1}, it suddenly threw hot ash and stones into the sky. The small town of Pompeii at its foot {2} covered in only one day. Many people escaped by boat, but others stayed in their houses {3} they did not understand the danger.

For hundreds of years the town was forgotten. Then, in 1748, workers began to dig there and found streets, shops and even loaves of bread. Today visitors can walk along the same streets and see {4} people lived long ago. Scientists still watch the volcano carefully, so that everybody can leave {5} time if it wakes up again.""", [
 ("ago|before|since|last", "khoảng thời gian + ago + quá khứ đơn.", "two thousand years ago.", ("before đi với quá khứ hoàn thành.", "since + mốc thời gian.", "last đứng trước danh từ.")),
 ("was|were|has|is", "Bị động quá khứ: was/were + V3.", "The small town … was covered.", ("Chủ ngữ số ít.", "Cần be để tạo bị động.", "Sai thì.")),
 ("because|although|so|unless", "because: vì.", "ở lại vì không hiểu nguy hiểm.", ("although: mặc dù.", "so: vì vậy.", "unless: trừ khi.")),
 ("how|what|which|who", "how: như thế nào.", "see how people lived.", ("what cần thiếu tân ngữ.", "which cần sự lựa chọn.", "who: ai.")),
 ("in|at|by|for", "in time: kịp lúc.", "leave in time: rời đi kịp.", ("Không có mạo từ, at time sai.", "Không nói by time.", "Không nói for time ở nghĩa này.")),
], """• ago. • was covered. • because. • how people lived. • in time: kịp.""",
"""Núi Vesuvius nằm gần thành phố Naples ở Ý. Gần hai nghìn năm {1} trước, nó bất ngờ phun tro nóng và đá lên trời. Thị trấn nhỏ Pompeii dưới chân núi {2} đã bị vùi lấp chỉ trong một ngày. Nhiều người thoát bằng thuyền, nhưng những người khác ở lại trong nhà {3} vì họ không hiểu mối nguy hiểm.

Hàng trăm năm, thị trấn bị lãng quên. Rồi năm 1748, công nhân bắt đầu đào ở đó và tìm thấy đường phố, cửa hàng và cả những ổ bánh mì. Ngày nay du khách có thể đi trên chính những con phố ấy và thấy {4} ngày xưa người ta sống như thế nào. Các nhà khoa học vẫn theo dõi núi lửa cẩn thận để mọi người có thể rời đi {5} kịp lúc nếu nó thức giấc lần nữa.""")

reading = ("""Every summer Mr. Hoang, a retired music teacher, opens the doors of his house to the children of Ngoc Ha village. There is no sign on the gate and nobody has to pay. The children simply come in, take off their shoes and choose an instrument.

It all began seven years ago. One afternoon Mr. Hoang heard a boy hitting old tins outside his gate. The noise was terrible, but the rhythm was perfect. He invited the boy in and showed him a real drum. The next day the boy came back with four friends.

Now about thirty children visit him each week. Some learn the flute, others learn the monochord, and a few just listen. Friends in the city send him old instruments, and he repairs them himself in the evenings. Last September the group played at the Mid-Autumn Festival for the first time. Two strings broke during the show, but the audience clapped for five minutes.

“I don't expect them to become musicians,” Mr. Hoang says. “I want them to learn to listen to each other.”""", [
 ask("What do children have to do before they use the instruments?", "Take off their shoes|Pay a little money|Write their names on the gate|Buy a drum", "Tìm chi tiết ở đoạn 1.", "Đoạn 1: come in, take off their shoes and choose an instrument.", ("nobody has to pay.", "Bài không nói vậy.", "Nhạc cụ có sẵn ở nhà thầy."), "Trẻ em phải làm gì trước khi dùng nhạc cụ? – Cởi giày."),
 ask("Why did Mr. Hoang invite the first boy in?", "He noticed the boy's good rhythm.|He wanted the boy to be quiet.|The boy had broken his gate.|The boy asked for a flute.", "Tìm the rhythm was perfect ở đoạn 2.", "Đoạn 2: The noise was terrible, but the rhythm was perfect.", ("Thầy cho em xem trống thật chứ không bắt im.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao thầy Hoàng mời cậu bé vào? – Thầy nhận ra cậu có nhịp điệu tốt."),
 ask("How does Mr. Hoang get his instruments?", "People he knows send him old ones.|The village buys them.|The children make them.|He gets new ones from a shop.", "Tìm old instruments ở đoạn 3.", "Đoạn 3: Friends in the city send him old instruments.", ("Bài không nói vậy.", "Bài không nói vậy.", "Đó là nhạc cụ cũ do bạn bè gửi."), "Thầy Hoàng có nhạc cụ bằng cách nào? – Người quen gửi nhạc cụ cũ."),
 ask("What happened at the Mid-Autumn Festival?", "The show went well although there was a problem.|The show stopped after five minutes.|The children were too shy to play.|Nobody came to watch.", "Đọc hai câu cuối đoạn 3.", "Hai dây đàn đứt nhưng khán giả vỗ tay năm phút.", ("Năm phút là thời gian vỗ tay.", "Bài không nói vậy.", "Có khán giả vỗ tay."), "Chuyện gì xảy ra ở Tết Trung thu? – Buổi diễn thành công dù có trục trặc."),
 ask("What is most important to Mr. Hoang?", "The children learn to listen to one another.|The children become famous musicians.|The children win prizes.|The children play loudly.", "Đọc lời thầy Hoàng ở đoạn cuối.", "Đoạn cuối: I want them to learn to listen to each other.", ("I don't expect them to become musicians.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì quan trọng nhất với thầy Hoàng? – Bọn trẻ học cách lắng nghe nhau."),
], """Bài đọc kể về lớp học nhạc miễn phí của một thầy giáo đã nghỉ hưu.""",
"""Mỗi mùa hè, thầy Hoàng, một giáo viên âm nhạc đã nghỉ hưu, mở cửa nhà cho trẻ em làng Ngọc Hà. Trên cổng không có biển và không ai phải trả tiền. Bọn trẻ chỉ việc bước vào, cởi giày và chọn một nhạc cụ.

Mọi chuyện bắt đầu bảy năm trước. Một buổi chiều, thầy Hoàng nghe một cậu bé gõ những chiếc hộp thiếc cũ ngoài cổng. Tiếng ồn thì kinh khủng, nhưng nhịp điệu thì hoàn hảo. Thầy mời cậu vào và cho xem một chiếc trống thật. Hôm sau cậu bé quay lại cùng bốn người bạn.

Giờ mỗi tuần có khoảng ba mươi em đến nhà thầy. Có em học sáo, có em học đàn bầu, và một vài em chỉ ngồi nghe. Bạn bè ở thành phố gửi cho thầy nhạc cụ cũ, và buổi tối thầy tự sửa. Tháng Chín năm ngoái, nhóm lần đầu biểu diễn ở Tết Trung thu. Hai dây đàn bị đứt trong buổi diễn, nhưng khán giả vỗ tay suốt năm phút.

“Tôi không mong các em thành nhạc công,” thầy Hoàng nói. “Tôi muốn các em học cách lắng nghe nhau.”""")

rws = (
 rw("Nobody in the village is older than Mrs. Sau.", "Mrs. Sau is", "the oldest {person|woman} in the village || older than {anyone|anybody|everyone|everybody} else in the village || the oldest {in the village|villager}", "Nobody is older than X = X is the oldest.", "→ is the oldest person.", "Bà Sáu là người cao tuổi nhất làng."),
 rw("It isn't necessary for you to water the plants today.", "You don't", "{have|need} to water the plants today", "It isn't necessary to = don't have to.", "→ don't have to water.", "Hôm nay bạn không cần tưới cây."),
 rw("“Is there a bank near here?” the tourist asked me.", "The tourist asked me", "{if|whether} there was a bank near {there|here}", "Câu hỏi Yes/No gián tiếp: if/whether + S + V lùi thì.", "Is there → if there was; here → there.", "Du khách hỏi tôi có ngân hàng nào gần đó không."),
 rw("Farmers grow a lot of tea in Thai Nguyen.", "A lot of tea", "is grown {in Thai Nguyen by farmers|by farmers in Thai Nguyen|in Thai Nguyen}", "Bị động hiện tại đơn: is + V3.", "tea không đếm được → is grown.", "Nhiều chè được trồng ở Thái Nguyên."),
 rw("I last saw a circus when I was six.", "I haven't", "seen a circus since I was six", "last + quá khứ = haven't V3 since.", "last saw → haven't seen since.", "Từ hồi sáu tuổi đến giờ tôi chưa xem xiếc."),
 """• the oldest. • don't have to. • asked me if there was. • is grown. • haven't seen since.""")

cues = (
 cu("My brother / used / afraid / dogs / when / he / small.", "My brother used to be afraid of dogs when he was small", "used to V; afraid of; when + quá khứ đơn.", "used to be afraid of.", "Anh tôi từng sợ chó khi còn nhỏ."),
 cu("How long / it / take / you / walk / school / every day?", "How long does it take you to walk to school every day", "How long does it take sb to V?", "does it take you to walk.", "Mỗi ngày bạn đi bộ đến trường mất bao lâu?"),
 cu("We / look forward / hear / you / soon.", "We {are looking|'re looking|look} forward to hearing from you soon", "look forward to + V-ing; hear from sb.", "looking forward to hearing from.", "Chúng tôi mong sớm nhận được tin của bạn."),
 cu("If / it / not rain / tomorrow, / we / go / camping.", "If it {does not|doesn't} rain tomorrow, we {will|'ll} go camping", "Điều kiện loại 1: If + hiện tại đơn, will + V.", "doesn't rain … will go.", "Nếu mai trời không mưa, chúng tôi sẽ đi cắm trại."),
 cu("This / most / interesting story / I / ever read.", "This is the most interesting story {|that }I {have|'ve} ever read", "the + so sánh nhất + have ever V3.", "the most interesting … I have ever read.", "Đây là câu chuyện thú vị nhất tôi từng đọc."),
 """• used to be afraid of. • How long does it take. • look forward to V-ing. • If loại 1. • the most … I have ever.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
