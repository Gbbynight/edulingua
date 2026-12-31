from kit7 import *

mcq = (
 mc(V, "A child needs the ___ of a loving family.", "warmth|warm|warmly|warming", "warmth: sự ấm áp.", "the + danh từ + of.", ("warm là tính từ.", "warmly là trạng từ.", "warming: sự nóng lên."), "Trẻ em cần hơi ấm của một gia đình yêu thương.", ["warmth|wɔːmθ|sự ấm áp"]),
 mc(G, "There are some tables outside ___ customers can sit and drink tea.", "where|which|that|when", "where thay cho nơi chốn.", "tables where customers can sit.", ("Thiếu at.", "Thiếu at.", "when chỉ thời gian."), "Bên ngoài có vài chiếc bàn để khách ngồi uống trà."),
 mc(G, "We visit our grandparents every ___ Sunday: this week yes, next week no.", "other|two|another|many", "every other Sunday: cách một Chủ nhật.", "Tuần có tuần không → every other.", ("every two Sundays.", "Sai cụm.", "Sai cụm."), "Cứ cách một Chủ nhật chúng tôi thăm ông bà một lần: tuần này có, tuần sau không."),
 mc(V, "The player had to leave the field because of a leg ___.", "injury|injure|injured|damage", "injury: chấn thương.", "a leg injury.", ("injure là động từ.", "injured là tính từ.", "damage dùng cho đồ vật."), "Cầu thủ phải rời sân vì chấn thương ở chân.", ["injury|ˈɪndʒəri|chấn thương"]),
 mc(G, "You ___ have bought any milk. We already had three bottles.", "needn't|mustn't|can't|couldn't", "needn't have V3: đã không cần làm.", "Đã có sẵn sữa → không cần mua.", ("Không dùng mustn't have theo nghĩa này.", "can't have V3: chắc đã không.", "couldn't have V3: đã không thể."), "Đáng lẽ bạn không cần mua sữa. Nhà mình có sẵn ba chai rồi."),
 mc(G, "Nobody was hurt in the accident, ___?", "were they|was he|weren't they|wasn't it", "Nobody → câu hỏi đuôi khẳng định với they.", "Nobody was → were they.", ("Nobody thay bằng they.", "Nobody phủ định → đuôi khẳng định.", "Sai đại từ và dạng."), "Không ai bị thương trong vụ tai nạn, đúng không?"),
 mc(G, "The kitchen caught fire while Mum ___ to a neighbour.", "was talking|talks|has talked|is talking", "while + quá khứ tiếp diễn.", "caught → was talking.", ("Câu ở quá khứ.", "Không dùng hoàn thành.", "Câu ở quá khứ."), "Căn bếp bốc cháy trong lúc mẹ nói chuyện với hàng xóm."),
 mc(G, "It was only when I read her letter ___ I understood.", "that|which|then|and", "It was only when … that ….", "Câu chẻ nhấn mạnh → that.", ("Câu chẻ dùng that.", "Không dùng then.", "Không dùng and."), "Mãi đến khi đọc thư của cô ấy tôi mới hiểu."),
 mc(V, "Please don't ___ your brother while he is doing his homework.", "disturb|discuss|dislike|discover", "disturb: làm phiền.", "Đang làm bài → đừng làm phiền.", ("discuss: thảo luận.", "dislike: không thích.", "discover: khám phá."), "Đừng làm phiền em khi em đang làm bài tập.", ["disturb|dɪˈstɜːb|làm phiền"]),
 mc(C, "“Would you like some more cake?” – “___”", "No, thanks. I'm full.|You're welcome.|Yes, I like cakes.|Not at all.", "Từ chối lịch sự khi được mời.", "No, thanks. I'm full.", ("Đáp lời cảm ơn.", "Nói sở thích chung, không đáp lời mời.", "Dùng đáp lời cảm ơn."), "“Bạn ăn thêm bánh nhé?” – “Thôi, cảm ơn. Mình no rồi.”"),
 """• warmth. • tables where. • every other Sunday. • injury. • needn't have V3. • Nobody …, were they? • while + was V-ing. • It was only when … that. • disturb. • I'm full.""")

verbs = (
 vb("Every student in the two classes ___ (have) a library card.", "has", "Every + động từ số ít.", "Every student → has.", "Học sinh nào của hai lớp cũng có thẻ thư viện."),
 vb("When we lived in the country, we ___ (use) to swim in the river.", "used", "used to V: đã từng.", "lived → used to.", "Hồi sống ở quê, chúng tôi từng bơi ở sông."),
 vb("I can smell something ___ (burn) in the kitchen!", "burning", "smell sth + V-ing.", "smell something → burning.", "Mình ngửi thấy có gì đang cháy trong bếp!"),
 vb("What ___ (you / do) when I rang you last night?", "were you doing", "Quá khứ tiếp diễn + when + quá khứ đơn.", "rang → were you doing.", "Tối qua lúc mình gọi bạn đang làm gì?"),
 vb("Hoa apologised for ___ (break) my pen.", "breaking || having broken", "apologise for + V-ing.", "for → breaking.", "Hoa xin lỗi vì làm gãy bút của tôi."),
 """• Every student has. • used to V. • smell sth V-ing. • were you doing when. • apologise for V-ing.""")

wfs = (
 fw("Thank you for your ___. It was the best holiday of my life. (KIND)", "kindness", "kind → kindness: lòng tốt.", "your + danh từ.", "Cảm ơn lòng tốt của bạn. Đó là kì nghỉ tuyệt nhất đời tôi.", ["kindness|ˈkaɪndnəs|lòng tốt"]),
 fw("The film was so ___ that I fell asleep. (BORE)", "boring", "bore → boring: gây chán.", "Tính chất → -ing.", "Phim chán đến mức tôi ngủ gật.", ["boring|ˈbɔːrɪŋ|gây chán"]),
 fw("My brother found an ___ way to solve the puzzle. (USUAL)", "unusual", "usual → unusual: khác thường; mạo từ an → từ bắt đầu bằng nguyên âm.", "an + tính từ + way.", "Anh tôi tìm được cách khác thường để giải câu đố.", ["unusual|ʌnˈjuːʒuəl|khác thường"]),
 fw("There was a long ___ between the two countries about the river. (ARGUE)", "argument", "argue → argument (bỏ e).", "a long + danh từ.", "Hai nước tranh cãi rất lâu về con sông.", ["argument|ˈɑːɡjumənt|cuộc tranh cãi"]),
 fw("The rain got ___, so we went back to the hotel. (HEAVY)", "heavier", "heavy → heavier: to hơn.", "got + so sánh hơn.", "Mưa to hơn nên chúng tôi về khách sạn.", ["heavy|ˈhevi|nặng, (mưa) to"]),
 """• kindness. • boring. • unusual. • argue → argument. • heavy → heavier.""")

errors = (
 fix("My uncle [lives] in Canada since 2019.", "has lived|has been living", "since → hiện tại hoàn thành.", "lives → has lived.", "Chú tôi sống ở Canada từ năm 2019."),
 fix("The boys were too [tiredly] to finish the game.", "tired", "were too + tính từ.", "tiredly → tired.", "Các cậu bé mệt quá không chơi hết trận."),
 fix("The new swimming pool is twice [bigger than] the old one.", "as big as", "twice as + adj + as.", "twice bigger than → twice as big as.", "Bể bơi mới to gấp đôi bể cũ."),
 fix("Thank you for [help] me with my homework.", "helping", "thank sb for + V-ing.", "help → helping.", "Cảm ơn bạn đã giúp mình làm bài tập."),
 fix("I wonder where [are my keys].", "my keys are", "Câu hỏi gián tiếp không đảo ngữ.", "where + S + be.", "Không biết chìa khóa của mình ở đâu."),
 """• has lived since. • too tired. • twice as big as. • thank for V-ing. • where my keys are.""")

preps = (
 pp("The boat is waiting ___ the other side of the river.", "on|at", "on the other side.", "on the other side of.", "Thuyền đợi ở bờ bên kia sông."),
 pp("My mother paid thirty thousand dong ___ the mangoes.", "for", "pay for.", "paid … for the mangoes.", "Mẹ trả ba mươi nghìn đồng cho chỗ xoài."),
 pp("Wait here ___ I come back, please.", "until|till", "until: cho đến khi.", "Wait until.", "Hãy đợi ở đây đến khi mình quay lại."),
 pp("The story takes place ___ the eighteenth century.", "in", "in + thế kỉ.", "in the eighteenth century.", "Câu chuyện diễn ra vào thế kỉ mười tám."),
 pp("The dog was hit ___ a motorbike, but it is all right.", "by", "Bị động + by.", "was hit by.", "Con chó bị xe máy đâm nhưng không sao."),
 """• on the other side • pay for • until • in + thế kỉ • by""")

cl = ("""On a cold evening in 1905 an eleven-year-old boy called Frank Epperson was making a drink with powder and water. He was called into the house and left the cup outside with a wooden stick in {1}.

That night the temperature fell, and in the morning Frank found his drink frozen hard. He ran warm water over the cup and pulled the ice out by the stick. It tasted wonderful, and he {2} it to all his friends at school.

{3} years later, when he was a father, Frank remembered his discovery and began to sell it at a beach in California. He wanted to {4} it the “Epsicle”, but his children had always asked for “Pop's sicle”. So “Popsicle” it became.

A few years later Frank needed money and sold his idea to a big company. He was sorry about it for the rest of his life, because today people buy two billion of {5} every year.""", [
 ("it|its|them|itself", "it thay cho the cup.", "with a stick in it.", ("its + danh từ.", "cup số ít.", "Không dùng phản thân.")),
 ("showed|looked|watched|taught", "show sth to sb: cho xem.", "showed it to all his friends.", ("look at.", "watch: xem.", "teach: dạy.")),
 ("Many|Much|A little|Every", "Many + danh từ số nhiều.", "Many years later.", ("Much + không đếm được.", "A little + không đếm được.", "Every + số ít.")),
 ("call|say|tell|speak", "call sth + tên: đặt tên.", "call it the “Epsicle”.", ("Sai cấu trúc.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("them|it|their|they", "them: tân ngữ số nhiều.", "two billion of them.", ("Cần số nhiều.", "Cần tân ngữ.", "Cần tân ngữ.")),
], """• in it. • show sth to sb. • Many years later. • call sth + tên. • two billion of them.""",
"""Một tối lạnh năm 1905, cậu bé mười một tuổi Frank Epperson pha đồ uống bằng bột và nước. Cậu bị gọi vào nhà và để chiếc cốc ngoài trời với que gỗ {1} trong đó.

Đêm ấy nhiệt độ hạ xuống, và sáng ra Frank thấy đồ uống đông cứng. Cậu dội nước ấm lên cốc và cầm que kéo khối đá ra. Nó ngon tuyệt, và cậu {2} khoe với tất cả bạn ở trường.

{3} Nhiều năm sau, khi đã làm bố, Frank nhớ lại phát hiện của mình và bắt đầu bán nó ở một bãi biển California. Ông muốn {4} gọi nó là “Epsicle”, nhưng các con ông luôn đòi “Pop's sicle”. Thế là nó thành “Popsicle”.

Vài năm sau Frank cần tiền và bán ý tưởng cho một công ty lớn. Ông tiếc suốt đời, vì ngày nay mỗi năm người ta mua hai tỉ {5} chiếc.""")

reading = ("""A NOTICE FROM THE TOWN MUSEUM

NIGHT AT THE MUSEUM – Saturday 24 May

Have you ever wanted to see the museum after dark? For one night only, our doors will stay open until midnight.

What's on
• 6.30 p.m. – A walk by torchlight with the guards. They will tell you what they have heard at night! (Groups of twenty. Not for children under 8.)
• 8.00 p.m. – Make a clay lamp like those used 1,000 years ago. You can take it home when it is dry, on or after 31 May.
• 9.30 p.m. – Shadow puppets in the garden. If it rains, the show will be in the main hall.

Tickets
Adults 40,000 dong; students 20,000 dong with a student card; children under six free. The clay workshop costs 15,000 dong more. Buy your tickets at the front desk or on our website before 22 May. There will be no ticket sales on the night.

Please remember
• Bring your own torch. Phones may be used for light, but not for photographs in Room 3, where the old paintings are kept.
• Food and drink are sold in the garden and must not be taken inside.
• Children under 14 must come with an adult.

We are also looking for ten students aged 15 or over to help visitors. Helpers get a free ticket and a T-shirt. Write to Ms. Ngan at the museum by 10 May.""", [
 ask("Who cannot join the walk with the guards?", "A seven-year-old child|A twelve-year-old with an adult|A student|An adult", "Tìm Not for children under 8.", "Not for children under 8.", ("Mười hai tuổi đi cùng người lớn thì được.", "Học sinh được tham gia.", "Người lớn được tham gia."), "Ai không được đi bộ cùng bảo vệ? – Trẻ bảy tuổi."),
 ask("When can visitors take their clay lamps home?", "A week after the event|The same night|Before 22 May|On 10 May", "Tìm on or after 31 May.", "24/5 cộng một tuần = 31/5.", ("Đèn phải để khô.", "Đó là hạn mua vé.", "Đó là hạn đăng kí giúp việc."), "Khi nào khách mang đèn đất về được? – Một tuần sau sự kiện."),
 ask("How much does a student pay for entry and the clay workshop?", "35,000 dong|20,000 dong|15,000 dong|55,000 dong", "20,000 + 15,000.", "Vé học sinh 20.000, thêm 15.000.", ("Chưa tính lớp làm đèn.", "Đó chỉ là tiền lớp làm đèn.", "Đó là giá cho người lớn."), "Học sinh trả bao nhiêu cho vé vào cửa và lớp làm đèn? – 35.000 đồng."),
 ask("What is not allowed in Room 3?", "Taking photos|Using a torch|Talking|Coming with children", "Tìm but not for photographs in Room 3.", "not for photographs in Room 3.", ("Khách nên mang đèn pin.", "Bài không nói vậy.", "Bài không nói vậy."), "Không được làm gì ở Phòng 3? – Chụp ảnh."),
 ask("What do the student helpers receive?", "Free entry and something to wear|Money|A clay lamp|A torch", "Tìm free ticket and a T-shirt.", "a free ticket and a T-shirt.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Học sinh giúp việc nhận được gì? – Vé miễn phí và áo."),
], """Thông báo về đêm mở cửa của bảo tàng thị trấn.""",
"""THÔNG BÁO CỦA BẢO TÀNG THỊ TRẤN

ĐÊM Ở BẢO TÀNG – Thứ Bảy 24 tháng Năm

Bạn đã bao giờ muốn ngắm bảo tàng khi trời tối chưa? Chỉ một đêm duy nhất, chúng tôi mở cửa đến nửa đêm.

Chương trình
• 6 giờ 30 tối – Đi bộ dưới ánh đèn pin cùng bảo vệ. Họ sẽ kể những gì họ nghe thấy ban đêm! (Nhóm hai mươi người. Không dành cho trẻ dưới 8 tuổi.)
• 8 giờ tối – Nặn đèn đất như loại dùng cách đây 1.000 năm. Bạn mang về được khi đèn khô, từ ngày 31 tháng Năm.
• 9 giờ 30 tối – Múa rối bóng trong vườn. Nếu mưa, buổi diễn chuyển vào sảnh chính.

Vé
Người lớn 40.000 đồng; học sinh 20.000 đồng khi có thẻ học sinh; trẻ dưới sáu tuổi miễn phí. Lớp nặn đèn thêm 15.000 đồng. Mua vé ở quầy trước hoặc trên trang web trước ngày 22 tháng Năm. Không bán vé trong đêm diễn ra.

Xin nhớ
• Mang theo đèn pin. Có thể dùng điện thoại để soi, nhưng không chụp ảnh ở Phòng 3, nơi giữ các bức tranh cổ.
• Đồ ăn uống bán trong vườn và không được mang vào trong.
• Trẻ dưới 14 tuổi phải đi cùng người lớn.

Chúng tôi cũng tìm mười học sinh từ 15 tuổi trở lên để giúp khách. Người giúp được vé miễn phí và một chiếc áo phông. Viết cho cô Ngân ở bảo tàng trước ngày 10 tháng Năm.""")

rws = (
 rw("When did you begin to collect coins?", "How long", "have you {collected|been collecting} coins || ago did you {begin|start} {to collect|collecting} coins || is it since you {began|started} {to collect|collecting} coins", "When did you begin … = How long have you V3.", "→ have you been collecting.", "Bạn sưu tầm tiền xu bao lâu rồi?"),
 rw("My father can repair clocks, and my uncle can repair clocks, too.", "Both my father", "and my uncle can repair clocks", "Both A and B + động từ số nhiều.", "Gộp hai chủ ngữ.", "Cả bố và chú tôi đều biết sửa đồng hồ."),
 rw("“You broke my model plane,” Tom said to his brother.", "Tom told his brother that he", "{had broken|broke} his model plane", "Gián tiếp: broke → had broken; my → his.", "→ had broken his model plane.", "Tom bảo em trai đã làm hỏng máy bay mô hình của cậu."),
 rw("It isn't necessary for you to wear a uniform on Saturdays.", "You don't", "{have|need} to wear a uniform on Saturdays", "not necessary = don't have to.", "→ don't have to wear.", "Thứ Bảy bạn không cần mặc đồng phục."),
 rw("The mechanic is going to check my car this afternoon.", "I am going to have", "my car checked this afternoon || my car checked by the mechanic this afternoon || the mechanic check my car this afternoon", "have sth V3: nhờ người làm.", "→ have my car checked.", "Chiều nay tôi sẽ đem xe đi kiểm tra."),
 """• How long have you. • Both A and B. • had broken. • don't have to. • have sth V3.""")

cues = (
 cu("The tea / not / warm / enough / for me / drink.", "The tea {is not|isn't|was not|wasn't} warm enough for me to drink", "adj + enough + for sb + to V.", "warm enough for me to drink.", "Trà chưa đủ ấm để tôi uống."),
 cu("He / open / the letter / and / start / read / it / aloud.", "He opened the letter and started {to read|reading} it aloud", "start to V/V-ing.", "opened … started reading.", "Anh ấy mở thư và bắt đầu đọc to."),
 cu("Of / the three sisters, / Ngoc / be / tall.", "Of the three sisters, Ngoc is the tallest", "So sánh nhất: the tallest.", "tall → the tallest.", "Trong ba chị em, Ngọc cao nhất."),
 cu("My father / not / have / a holiday / since / last summer.", "My father {has not|hasn't} had a holiday since last summer", "since + mốc → hiện tại hoàn thành.", "hasn't had a holiday since.", "Từ hè năm ngoái bố tôi chưa có kì nghỉ nào."),
 cu("What / the weather / be / like / your country / winter?", "What is the weather like in your country in winter || What is the weather like in your country in the winter", "What is … like?", "What is the weather like.", "Thời tiết ở nước bạn vào mùa đông thế nào?"),
 """• adj enough for sb to V. • start V-ing. • the tallest. • hasn't had since. • What is … like?""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
