from kit7 import *

mcq = (
 mc(V, "“The exam was simple.” The word “simple” is closest in meaning to ___.", "easy|short|difficult|boring", "simple = easy: dễ.", "Từ đồng nghĩa là easy.", ("short: ngắn.", "difficult trái nghĩa.", "boring: chán."), "“Bài thi đơn giản.” Từ simple gần nghĩa nhất với easy."),
 mc(V, "“The streets are very noisy.” The opposite of “noisy” is ___.", "quiet|loud|crowded|narrow", "noisy >< quiet: ồn ào – yên tĩnh.", "Từ trái nghĩa là quiet.", ("loud gần nghĩa với noisy.", "crowded: đông đúc.", "narrow: hẹp."), "“Đường phố rất ồn.” Từ trái nghĩa với noisy là quiet."),
 mc(G, "When you ___ to the traffic lights, turn left.", "come|will come|came|are going to come", "Mệnh đề when chỉ tương lai dùng hiện tại đơn.", "When you come … turn left.", ("Sau when không dùng will.", "Không phải quá khứ.", "Sau when không dùng tương lai."), "Khi đến đèn giao thông, hãy rẽ trái."),
 mc(V, "These shoes don't ___ me. I need a bigger size.", "fit|match|agree|go", "fit: vừa (kích cỡ).", "Cần cỡ lớn hơn → không vừa.", ("match: hợp màu, kiểu.", "agree: đồng ý.", "go with: hợp với."), "Đôi giày này không vừa với tôi. Tôi cần cỡ lớn hơn."),
 mc(V, "There are three direct ___ a week from Hanoi to Sydney.", "flights|flies|airports|flyings", "flight: chuyến bay.", "three direct + danh từ số nhiều.", ("flies: con ruồi hoặc động từ bay.", "airports: sân bay.", "Không có từ này theo nghĩa chuyến bay."), "Mỗi tuần có ba chuyến bay thẳng từ Hà Nội đến Sydney."),
 mc(V, "It's ___ to shout at the television. The players can't hear you!", "useless|useful|careless|helpful", "useless: vô ích.", "Cầu thủ không nghe thấy → vô ích.", ("useful: có ích, trái nghĩa.", "careless: bất cẩn.", "helpful: hữu ích."), "La hét vào ti-vi là vô ích. Cầu thủ không nghe thấy bạn đâu!"),
 mc(G, "Neither of the two answers ___ right.", "is|are being|have been|were being", "Neither of + danh từ số nhiều + động từ số ít.", "Neither … is right.", ("right không đi với be tiếp diễn ở đây.", "Neither cần động từ số ít.", "Sai thì và dạng."), "Không câu trả lời nào trong hai câu đúng."),
 mc(G, "My sister is old enough ___ to school by herself.", "to go|going|go|for going", "adj + enough + to V.", "old enough to go.", ("Cần to V.", "Thiếu to.", "Không dùng for V-ing ở đây."), "Em gái tôi đủ lớn để tự đi học."),
 mc(V, "The waiter was so ___ that we decided never to eat there again.", "unhelpful|friendly|polite|helpful", "unhelpful: không nhiệt tình.", "Không quay lại nữa → nghĩa xấu.", ("friendly: thân thiện, nghĩa tốt.", "polite: lịch sự, nghĩa tốt.", "helpful: nhiệt tình, nghĩa tốt."), "Người phục vụ thiếu nhiệt tình đến mức chúng tôi quyết định không bao giờ ăn ở đó nữa."),
 mc(C, "“I'm sorry, I've broken your pencil.” – “___”", "Never mind.|You're welcome.|Yes, I am.|What a pity for you!", "Never mind: không sao đâu.", "Đáp lại lời xin lỗi.", ("Dùng đáp lời cảm ơn.", "Không hợp với lời xin lỗi.", "Người làm hỏng không phải người bị thiệt."), "“Xin lỗi, mình làm gãy bút chì của bạn rồi.” – “Không sao đâu.”"),
 """• simple = easy; noisy >< quiet. • When + hiện tại đơn. • fit: vừa cỡ. • flight. • useless. • Neither of … is. • old enough to V. • Never mind.""")

verbs = (
 vb("Nam ___ (not eat) anything since he got up this morning.", "{has not|hasn't|'s not} eaten", "since + mốc → hiện tại hoàn thành.", "since he got up → hasn't eaten.", "Từ lúc ngủ dậy sáng nay Nam chưa ăn gì."),
 vb("Mum always makes us ___ (wash) our hands before meals.", "wash", "make sb + V: bắt ai làm gì.", "makes us → wash.", "Mẹ luôn bắt chúng tôi rửa tay trước bữa ăn."),
 vb("The children ___ (play) hide-and-seek while their parents were cooking.", "were playing || played", "while: hai việc cùng diễn ra trong quá khứ.", "were cooking → were playing.", "Bọn trẻ chơi trốn tìm trong khi bố mẹ nấu ăn."),
 vb("I'll lend you this comic as soon as I ___ (finish) it.", "finish || {have|'ve} finished", "as soon as + hiện tại khi nói về tương lai.", "I'll lend → finish.", "Mình sẽ cho bạn mượn cuốn truyện tranh ngay khi đọc xong."),
 vb("She suggested ___ (take) a taxi because it was raining hard.", "taking", "suggest + V-ing.", "suggested → taking.", "Cô ấy đề nghị đi taxi vì trời mưa to."),
 """• hasn't eaten since. • make sb V. • while + were V-ing. • as soon as + hiện tại. • suggest V-ing.""")

wfs = (
 fw("There was no ___ on the box, so we didn't know who it was from. (INFORM)", "information", "inform → information: thông tin.", "no + danh từ.", "Trên hộp không có thông tin gì nên chúng tôi không biết ai gửi.", ["information|ˌɪnfəˈmeɪʃn|thông tin"]),
 fw("Swimming in this river is ___ because the water is very deep. (DANGER)", "dangerous", "danger → dangerous: nguy hiểm.", "is + tính từ.", "Bơi ở con sông này nguy hiểm vì nước rất sâu.", ["dangerous|ˈdeɪndʒərəs|nguy hiểm"]),
 fw("Marie Curie was one of the most famous ___ in the world. (SCIENCE)", "scientists", "science → scientist: nhà khoa học; one of + số nhiều.", "one of the most … + danh từ số nhiều.", "Marie Curie là một trong những nhà khoa học nổi tiếng nhất thế giới.", ["scientist|ˈsaɪəntɪst|nhà khoa học"]),
 fw("The film has a sad beginning but a ___ ending. (HAPPINESS)", "happy", "happiness → happy: hạnh phúc.", "a + tính từ + ending.", "Phim mở đầu buồn nhưng kết thúc có hậu.", ["happy|ˈhæpi|hạnh phúc"]),
 fw("Our football team played ___ and lost 5–0. (BAD)", "badly", "bad → badly (trạng từ): tệ.", "played + trạng từ.", "Đội bóng của chúng tôi chơi tệ và thua 0–5.", ["badly|ˈbædli|một cách tệ hại"]),
 """• inform → information. • danger → dangerous. • one of + scientists. • happiness → happy. • bad → badly.""")

errors = (
 fix("My brother is [enough old] to ride a motorbike.", "old enough", "adj + enough.", "enough đứng sau tính từ.", "Anh tôi đủ tuổi đi xe máy."),
 fix("I have never met [so] a kind person before.", "such", "such + a + adj + N.", "a kind person → such.", "Tôi chưa từng gặp người nào tốt bụng như vậy."),
 fix("The weather today is much [more warm] than yesterday.", "warmer", "Tính từ ngắn: adj + er.", "warm → warmer.", "Thời tiết hôm nay ấm hơn hôm qua nhiều."),
 fix("Three [childs] were playing by the pond.", "children", "child → children (số nhiều bất quy tắc).", "Three → children.", "Ba đứa trẻ đang chơi bên ao."),
 fix("He asked me where [did I buy] my bicycle.", "I bought|I had bought", "Câu hỏi gián tiếp không đảo ngữ.", "where + S + V.", "Anh ấy hỏi tôi mua xe đạp ở đâu."),
 """• adj + enough. • such a + adj + N. • warm → warmer. • child → children. • asked where + S + V.""")

preps = (
 pp("The plane flew high ___ the clouds, so the sky around us was bright blue.", "above|over", "above: phía trên.", "Bay trên mây nên trời xanh.", "Máy bay bay cao phía trên mây nên bầu trời quanh chúng tôi xanh biếc."),
 pp("I usually go to school ___ foot.", "on", "on foot: đi bộ.", "Cụm cố định.", "Tôi thường đi bộ đến trường."),
 pp("He apologised ___ being late.", "for", "apologise for: xin lỗi vì.", "apologised + for + V-ing.", "Anh ấy xin lỗi vì đến muộn."),
 pp("My cat is asleep ___ the kitchen table, next to the bread!", "on", "on: trên bề mặt.", "Cạnh ổ bánh mì trên bàn → on.", "Con mèo của tôi đang ngủ trên bàn bếp, cạnh ổ bánh mì!"),
 pp("We are proud ___ our school team.", "of", "proud of: tự hào về.", "proud + of.", "Chúng tôi tự hào về đội tuyển của trường."),
 """• above • on foot • apologise for • on the table • proud of""")

cl = ("""Laughing is good for you. When you laugh, your heart works a little {1}, more air goes into your body and you feel relaxed. Some doctors even say that a good laugh is like a short run, although it is much {2} fun!

Babies usually begin to laugh {3} they are about four months old. Small children laugh many times a day, but adults often forget how. For this reason, a doctor in India {4} a “laughing club” in 1995. Its members met in a park early in the morning and laughed together for twenty minutes. Now there are thousands of these clubs around the world. People who go to them say that they sleep better and make friends more {5}.""", [
 ("harder|hard|hardly|hardest", "So sánh hơn của trạng từ hard: harder.", "a little harder: làm việc nhiều hơn một chút.", ("a little cần đi với so sánh hơn.", "hardly: hầu như không.", "Không phải so sánh nhất.")),
 ("more|most|many|lot", "much more fun: vui hơn nhiều.", "much + so sánh hơn.", ("Không phải so sánh nhất.", "fun không đếm được.", "Thiếu a … of.")),
 ("when|during|until|unless", "when + mệnh đề: khi.", "khi khoảng bốn tháng tuổi.", ("during + danh từ.", "until: cho đến khi, sai nghĩa.", "unless: trừ khi.")),
 ("started|starts|has started|was started", "in 1995 → quá khứ đơn.", "a doctor … started a club.", ("Không phải hiện tại.", "in 1995 không đi với hoàn thành.", "Bác sĩ là người lập, không bị động.")),
 ("easily|easy|ease|easier", "make friends + trạng từ.", "more easily: dễ dàng hơn.", ("Cần trạng từ.", "ease là danh từ.", "Đã có more.")),
], """• a little harder. • much more fun. • when. • started in 1995. • more easily.""",
"""Cười tốt cho bạn. Khi bạn cười, tim làm việc {1} nhiều hơn một chút, nhiều không khí vào cơ thể hơn và bạn thấy thư giãn. Một số bác sĩ còn nói một trận cười thoải mái giống như một quãng chạy ngắn, dù nó vui {2} hơn nhiều!

Trẻ sơ sinh thường bắt đầu biết cười {3} khi khoảng bốn tháng tuổi. Trẻ nhỏ cười nhiều lần một ngày, nhưng người lớn thường quên cách cười. Vì vậy, một bác sĩ ở Ấn Độ {4} đã lập “câu lạc bộ cười” năm 1995. Các thành viên gặp nhau ở công viên từ sáng sớm và cùng cười trong hai mươi phút. Giờ có hàng nghìn câu lạc bộ như vậy trên thế giới. Những người tham gia nói họ ngủ ngon hơn và kết bạn {5} dễ dàng hơn.""")

reading = ("""Dear Mia,

Thank you for your letter and the photos of your new kitten. You asked me what I did in the summer holiday, so here is my story.

In July I stayed with my uncle, who works on a lighthouse island about two hours from the coast. There are no shops and no cars there, and the boat comes only on Mondays. On the first night I could not sleep because the wind was so loud. After three days, though, I got used to it, and at home now I find my bedroom too quiet!

Every morning I helped my uncle to clean the big glass around the lamp. Two hundred and four steps lead to the top, and I climbed them twice a day. From there I once saw a group of dolphins. I wanted to take a picture, but my phone was at the bottom of the stairs.

The best evening was when the electricity went off. We used candles, ate cold rice and fish, and my uncle told me stories about ships that had lost their way. I had planned to read six books, but I finished only one. I'm not sorry at all.

Write soon,
Ngan""", [
 ask("How often does a boat come to the island?", "Once a week|Twice a day|Every morning|Every two hours", "Tìm the boat ở đoạn 3 của thư.", "the boat comes only on Mondays → mỗi tuần một lần.", ("Hai lần một ngày là leo cầu thang.", "Buổi sáng là lúc lau kính.", "Hai giờ là thời gian đi."), "Bao lâu có thuyền ra đảo một lần? – Mỗi tuần một lần."),
 ask("How does Ngan feel about the noise of the wind now?", "She misses it.|She is afraid of it.|She still cannot sleep.|She has forgotten it.", "Tìm my bedroom too quiet.", "Giờ thấy phòng ở nhà quá yên tĩnh → nhớ tiếng gió.", ("Bài không nói sợ.", "Chỉ đêm đầu không ngủ được.", "Bạn ấy vẫn nhắc đến."), "Bây giờ Ngân thấy thế nào về tiếng gió? – Bạn ấy nhớ nó."),
 ask("Why didn't Ngan photograph the dolphins?", "She did not have her phone with her.|They swam away too fast.|It was too dark.|Her phone had no electricity.", "Tìm dolphins và my phone.", "my phone was at the bottom of the stairs.", ("Bài không nói vậy.", "Bài không nói vậy.", "Mất điện là chuyện buổi tối khác."), "Vì sao Ngân không chụp cá heo? – Bạn ấy không mang điện thoại theo."),
 ask("What happened on the evening Ngan liked best?", "There was no electric light.|A ship lost its way.|She read a whole book.|Her uncle cooked a hot dinner.", "Tìm The best evening.", "the electricity went off, dùng nến.", ("Đó là chuyện chú kể.", "Bài không nói vậy.", "Họ ăn cơm nguội với cá."), "Buổi tối Ngân thích nhất có gì? – Mất điện, không có đèn."),
 ask("Why did Ngan write this letter?", "To answer Mia's question about her holiday|To invite Mia to the island|To ask for photos of a kitten|To say sorry for not reading", "Đọc đoạn mở đầu thư.", "You asked me what I did in the summer holiday.", ("Bài không có lời mời.", "Mia đã gửi ảnh rồi.", "I'm not sorry at all."), "Vì sao Ngân viết thư này? – Để trả lời câu hỏi của Mia về kì nghỉ."),
], """Bức thư kể về kì nghỉ hè trên đảo hải đăng.""",
"""Mia thân mến,

Cảm ơn bạn về lá thư và những bức ảnh chú mèo con mới. Bạn hỏi mình đã làm gì trong kì nghỉ hè, nên đây là câu chuyện của mình.

Tháng Bảy mình ở với chú, chú làm việc trên một hòn đảo có hải đăng cách bờ khoảng hai giờ. Ở đó không có cửa hàng, không có ô tô, và thuyền chỉ đến vào thứ Hai. Đêm đầu tiên mình không ngủ được vì gió quá to. Nhưng sau ba ngày mình đã quen, và giờ về nhà mình lại thấy phòng ngủ quá yên tĩnh!

Mỗi sáng mình giúp chú lau tấm kính lớn quanh ngọn đèn. Có hai trăm linh bốn bậc thang lên đến đỉnh, và mình leo hai lần mỗi ngày. Từ đó có lần mình thấy một đàn cá heo. Mình muốn chụp ảnh, nhưng điện thoại lại ở dưới chân cầu thang.

Buổi tối tuyệt nhất là khi mất điện. Hai chú cháu dùng nến, ăn cơm nguội với cá, và chú kể chuyện những con tàu bị lạc đường. Mình đã định đọc sáu cuốn sách nhưng chỉ đọc xong một cuốn. Mình không tiếc chút nào.

Viết thư sớm nhé,
Ngân""")

rws = (
 rw("It's a long time since we last met.", "We haven't", "met for a long time || seen each other for a long time || met each other for a long time || seen one another for a long time", "It's … since + quá khứ = haven't V3 for.", "last met → haven't met for.", "Đã lâu chúng ta không gặp nhau."),
 rw("“Don't touch the wet paint,” the man told us.", "The man told us", "not to touch the wet paint", "Mệnh lệnh phủ định gián tiếp: told sb not to V.", "Don't touch → not to touch.", "Người đàn ông bảo chúng tôi đừng chạm vào sơn ướt."),
 rw("The coffee was so hot that I couldn't drink it.", "The coffee was too", "hot {for me |}to drink", "too + adj + for sb + to V.", "so … that couldn't = too … to.", "Cà phê nóng quá tôi không uống được."),
 rw("How much does this schoolbag cost?", "What", "is the price of this schoolbag", "How much … cost? = What is the price of …?", "cost → the price of.", "Chiếc cặp này giá bao nhiêu?"),
 rw("Hai runs faster than any other boy in his class.", "Hai is", "the fastest {runner|boy} in his class || the fastest in his class || a faster runner than any other boy in his class || the fastest of all the boys in his class || the fastest boy runner in his class", "So sánh hơn với mọi người = so sánh nhất.", "runs faster → the fastest runner.", "Hải là người chạy nhanh nhất lớp."),
 """• haven't met for. • told us not to. • too … to V. • What is the price of. • the fastest runner.""")

cues = (
 cu("I / not see / Mai / since / she / move / Hue.", "I {have not|haven't} seen Mai since she moved to Hue", "have V3 since + quá khứ đơn; move to.", "haven't seen … since she moved.", "Tôi chưa gặp Mai từ khi bạn ấy chuyển vào Huế."),
 cu("It / dangerous / swim / this lake.", "It is dangerous to swim in this lake", "It is + adj + to V.", "It is dangerous to swim in.", "Bơi ở hồ này nguy hiểm."),
 cu("My father / give up / drink / coffee / last month.", "My father gave up drinking coffee last month", "give up + V-ing; last month → quá khứ.", "gave up drinking.", "Bố tôi bỏ uống cà phê tháng trước."),
 cu("The more / you practise, / the better / you / speak.", "The more you practise, the better you {|will |'ll |can }speak", "The + so sánh hơn, the + so sánh hơn: càng … càng.", "The more …, the better ….", "Bạn càng luyện tập thì nói càng giỏi."),
 cu("Would / you / like / come / my birthday party / this Sunday?", "Would you like to come to my birthday party this Sunday", "Would you like + to V?", "like to come to.", "Chủ nhật này bạn đến dự tiệc sinh nhật mình nhé?"),
 """• haven't seen since. • It is + adj + to V. • gave up V-ing. • The more, the better. • Would you like to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
