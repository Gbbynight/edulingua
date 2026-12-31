from kit7 import *

mcq = (
 mc(G, "I'll return the DVD as soon as I ___ watching it.", "finish|will finish|finished|finishing", "as soon as + hiện tại đơn (tương lai).", "I'll return → finish.", ("Sau as soon as không dùng will.", "Không phải quá khứ.", "Cần động từ chia thì."), "Mình sẽ trả đĩa phim ngay khi xem xong."),
 mc(G, "My sister is getting married ___ a doctor next month.", "to|with|for|by", "get married to sb.", "married to a doctor.", ("Không dùng with.", "Sai giới từ.", "Sai giới từ."), "Tháng tới chị tôi kết hôn với một bác sĩ."),
 mc(V, "After three days of heavy rain, there were ___ in many parts of the city.", "floods|droughts|deserts|earthquakes", "flood: lũ lụt, ngập.", "Mưa to → ngập lụt.", ("drought: hạn hán.", "desert: sa mạc.", "earthquake: động đất."), "Sau ba ngày mưa to, nhiều nơi trong thành phố bị ngập."),
 mc(G, "The number of visitors to this beach ___ every summer.", "increases|increase|are increasing|have increased", "The number of + N số nhiều + động từ số ít.", "The number → increases.", ("Cần động từ số ít.", "Cần động từ số ít.", "Cần động từ số ít."), "Mỗi mùa hè số khách đến bãi biển này đều tăng."),
 mc(G, "I ___ eating noodles for breakfast. I have them every day.", "am used to|used to|am use to|was used", "be used to + V-ing: quen.", "I am used to eating.", ("used to + V.", "Sai dạng.", "Sai cấu trúc."), "Tôi quen ăn mì buổi sáng. Ngày nào tôi cũng ăn."),
 mc(G, "The coach had the players ___ round the field ten times.", "run|to run|ran|runs", "have sb + V: bảo ai làm gì.", "had the players run.", ("have sb không đi với to V.", "Cần nguyên mẫu.", "Sai cấu trúc."), "Huấn luyện viên bắt cầu thủ chạy quanh sân mười vòng."),
 mc(G, "You ___ tell anyone. It's a secret!", "mustn't|needn't|don't have to|couldn't", "mustn't: không được phép.", "Bí mật → không được kể.", ("needn't: không cần.", "don't have to: không cần.", "couldn't: đã không thể."), "Bạn không được kể với ai. Đây là bí mật!"),
 mc(G, "Lucy is a ___ girl with a big smile.", "red-haired|red-hair|red-hairs|hair-red", "adj + N-ed: tính từ ghép.", "red-haired: tóc đỏ.", ("Cần đuôi -ed.", "Sai dạng.", "Sai trật tự."), "Lucy là cô bé tóc đỏ có nụ cười tươi."),
 mc(G, "Dad still has some ___ to do in the garden.", "work|works|job|task", "work (công việc) không đếm được.", "some work.", ("work không có s theo nghĩa này.", "some + job số ít sai.", "some + task số ít sai."), "Bố còn vài việc phải làm ngoài vườn."),
 mc(C, "“Hello, could I speak to Mai, please?” – “___”", "Hold on. I'll get her.|See you later.|Yes, I could.|Mai speaks well.", "Hold on: chờ máy.", "Lời đáp khi nghe điện thoại.", ("Lời tạm biệt.", "Người nghe máy không nói vậy.", "Không hợp nghĩa."), "“Chào bạn, cho mình gặp Mai được không?” – “Chờ chút. Mình gọi bạn ấy.”"),
 """• as soon as + hiện tại. • married to. • flood. • The number of + số ít. • be used to V-ing. • have sb V. • mustn't. • red-haired. • some work. • Hold on.""")

verbs = (
 vb("A reward ___ (offer) for the lost necklace last month.", "was offered", "Bị động quá khứ đơn.", "last month → was offered.", "Tháng trước có treo thưởng cho ai tìm được chiếc vòng cổ bị mất."),
 vb("We have had this old clock since my grandfather ___ (give) it to us.", "gave", "since + quá khứ đơn.", "since → gave.", "Chúng tôi có chiếc đồng hồ cũ này từ khi ông tặng."),
 vb("The doctor told her ___ (rest) for a few days.", "to rest", "tell sb to V.", "told her → to rest.", "Bác sĩ bảo cô ấy nghỉ ngơi vài ngày."),
 vb("Hoang ___ (try) to open the door when the key broke.", "was trying", "Quá khứ tiếp diễn + when.", "broke → was trying.", "Hoàng đang cố mở cửa thì chìa khóa gãy."),
 vb("It's time you ___ (tidy) your bedroom.", "tidied", "It's time + S + quá khứ đơn.", "It's time you → tidied.", "Đã đến lúc con phải dọn phòng ngủ."),
 """• was offered. • since + quá khứ đơn. • tell sb to V. • was trying when. • It's time you + quá khứ.""")

wfs = (
 fw("Keep the vegetables ___ by putting them in the fridge. (FRESHNESS)", "fresh", "freshness → fresh: tươi.", "keep sth + tính từ.", "Giữ rau tươi bằng cách để trong tủ lạnh.", ["fresh|freʃ|tươi"]),
 fw("In ___ life, stories don't always have happy endings. (REALITY)", "real", "reality → real: thật.", "tính từ + life.", "Ngoài đời thật, chuyện không phải lúc nào cũng có hậu.", ["real|ˈriːəl|thật"]),
 fw("The police caught the two ___ near the border. (CRIME)", "criminals", "crime → criminal: tội phạm; two + số nhiều.", "the two + danh từ số nhiều.", "Công an bắt hai tên tội phạm gần biên giới.", ["criminal|ˈkrɪmɪnl|tội phạm"]),
 fw("Da Lat is known for its ___ weather. (PLEASE)", "pleasant", "please → pleasant: dễ chịu.", "its + tính từ + weather.", "Đà Lạt nổi tiếng về thời tiết dễ chịu.", ["pleasant|ˈpleznt|dễ chịu"]),
 fw("The boy looked ___ at the last piece of cake. (HUNGER)", "hungrily", "hunger → hungry → hungrily: một cách thèm thuồng.", "looked at + trạng từ.", "Cậu bé thèm thuồng nhìn miếng bánh cuối cùng.", ["hungrily|ˈhʌŋɡrəli|một cách đói khát"]),
 """• keep fresh. • real life. • criminal. • pleasant. • hungrily.""")

errors = (
 fix("Hoi An is known [like] a town of lanterns.", "as", "be known as: được biết đến là.", "like → as.", "Hội An được biết đến là phố đèn lồng."),
 fix("The harder he tried, the [worst] he played.", "worse", "The + so sánh hơn, the + so sánh hơn.", "worst → worse.", "Anh ấy càng cố thì chơi càng tệ."),
 fix("He couldn't come because [his illness].", "of his illness|he was ill", "because of + danh từ.", "Thêm of.", "Anh ấy không đến được vì bị ốm."),
 fix("Two new schools [was] opened in our town last year.", "were", "Chủ ngữ số nhiều → were.", "was → were.", "Năm ngoái hai trường mới được khánh thành ở thị trấn tôi."),
 fix("My aunt asked her neighbour [feed] her cat.", "to feed", "ask sb to V.", "feed → to feed.", "Dì tôi nhờ hàng xóm cho mèo ăn."),
 """• known as. • The harder, the worse. • because of + N. • Two schools were. • ask sb to V.""")

preps = (
 pp("The ground was covered ___ leaves.", "with|in|by", "covered with.", "covered with leaves.", "Mặt đất phủ đầy lá."),
 pp("My cousin has moved ___ Canada to find work.", "to", "move to: chuyển đến.", "moved to Canada.", "Anh họ tôi chuyển sang Canada tìm việc."),
 pp("I like all fruits ___ durian.", "except|but", "except: ngoại trừ.", "all … except.", "Tôi thích mọi loại quả trừ sầu riêng."),
 pp("The ship sank ___ the way to Greece.", "on", "on the way to.", "on the way to Greece.", "Con tàu chìm trên đường đến Hy Lạp."),
 pp("Our class consists ___ thirty-five students.", "of", "consist of: gồm có.", "consists + of.", "Lớp chúng tôi có ba mươi lăm học sinh."),
 """• covered with • move to • except • on the way to • consist of""")

cl = ("""Many stories say that the Great Wall of China can be seen from the moon. This is not true. It is very long, but it is only a few metres {1}, and even from a space station it is hard to find.

The truth about the wall is interesting enough. It is not one wall but many, built {2} different kings over two thousand years. Workers used what they could find nearby: stone in the mountains, earth on the plains, and {3} sticky rice, which they mixed with lime to make a very strong glue.

Soldiers on the towers sent messages with smoke during the day and fire {4} night. One column of smoke meant a hundred enemies, two meant five hundred. In this way a warning could travel hundreds of kilometres in a few hours, faster than any horse {5} run.""", [
 ("wide|width|widely|widen", "số đo + tính từ: wide.", "a few metres wide.", ("Cần tính từ.", "Cần tính từ.", "widen là động từ.")),
 ("by|of|from|with", "Bị động + by.", "built by different kings.", ("Sai giới từ.", "Sai giới từ.", "with + dụng cụ.")),
 ("even|yet|ever|still", "even: thậm chí.", "thậm chí cả gạo nếp.", ("yet: chưa.", "ever: từng.", "still: vẫn.")),
 ("at|with|on|from", "at night.", "Cụm at night.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("could|can|may|must", "could: có thể (quá khứ).", "faster than any horse could run.", ("Đoạn ở quá khứ.", "Đoạn ở quá khứ.", "Sai nghĩa.")),
], """• metres wide. • built by. • even. • at night. • could.""",
"""Nhiều câu chuyện nói rằng có thể nhìn thấy Vạn Lý Trường Thành từ mặt trăng. Điều này không đúng. Nó rất dài nhưng chỉ {1} rộng vài mét, và ngay cả từ trạm vũ trụ cũng khó tìm thấy.

Sự thật về bức tường cũng đủ thú vị. Đó không phải một mà là nhiều bức tường, {2} do các vị vua khác nhau xây trong hai nghìn năm. Công nhân dùng những gì có gần đó: đá trên núi, đất ở đồng bằng, và {3} thậm chí cả gạo nếp trộn với vôi để làm chất kết dính rất chắc.

Lính trên tháp canh gửi tin bằng khói vào ban ngày và lửa vào {4} ban đêm. Một cột khói nghĩa là một trăm quân địch, hai cột là năm trăm. Nhờ vậy lời cảnh báo có thể đi hàng trăm cây số trong vài giờ, nhanh hơn bất cứ con ngựa nào {5} có thể chạy.""")

reading = ("""At seventy-one, Mrs. Hai had never been in water deeper than her knees. She had grown up beside a river, but in those days, she says, girls were told to stay away from it.

Last April her granddaughter Chi began swimming lessons, and Mrs. Hai took her to the pool. She sat on the side in her brown clothes, holding the towel. After three weeks she asked the teacher, “How old is your oldest pupil?” “Sixteen,” said the young man. “Then you need an older one,” said Mrs. Hai.

The first lessons were hard. She held on to the edge so tightly that her fingers hurt. Children stared at her. Some of her friends said that she would catch a cold; others said that it was not proper. She thanked them all and went back the next day. Chi taught her how to breathe out under water by blowing bubbles in the kitchen sink.

In August Mrs. Hai swam twenty-five metres without stopping. It took her almost three minutes. When she reached the other end, everyone in the pool was clapping. “What will you do now?” a boy asked. She pushed her glasses up. “Now,” she said, “I will swim back.”""", [
 ask("Why hadn't Mrs. Hai learnt to swim as a girl?", "Girls were not allowed near the river.|There was no water near her home.|She was often ill.|She was afraid of cold water.", "Đọc câu cuối đoạn 1.", "girls were told to stay away from it.", ("Bà lớn lên bên sông.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao hồi nhỏ bà Hai không học bơi? – Con gái không được đến gần sông."),
 ask("What did Mrs. Hai mean by “Then you need an older one”?", "She wanted to have lessons.|She wanted another teacher.|The pool was too old.|Chi was too young.", "Đọc cuối đoạn 2.", "Bà muốn làm học trò lớn tuổi hơn của thầy.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Bà Hai có ý gì khi nói câu đó? – Bà muốn học bơi."),
 ask("How did her friends react?", "They did not think it was a good idea.|They joined her at the pool.|They helped her practise.|They laughed at Chi.", "Tìm Some of her friends ở đoạn 3.", "Người nói sẽ bị cảm, người nói không phù hợp.", ("Bài không nói vậy.", "Chi giúp bà tập.", "Bài không nói vậy."), "Bạn bè bà phản ứng thế nào? – Họ không cho đó là ý hay."),
 ask("What did Chi help her grandmother with?", "Breathing|Diving|Finding a pool|Buying glasses", "Tìm breathe out ở đoạn 3.", "Chi taught her how to breathe out under water.", ("Bài không nói vậy.", "Bà đưa Chi đến bể bơi.", "Bài không nói vậy."), "Chi giúp bà việc gì? – Cách thở."),
 ask("What does Mrs. Hai's last sentence tell us about her?", "She does not want to stop.|She is lost.|She is angry with the boy.|She is too tired to continue.", "Suy luận từ I will swim back.", "Vừa bơi xong bà lại muốn bơi về.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bà muốn bơi tiếp."), "Câu cuối cho biết gì về bà Hai? – Bà không muốn dừng lại."),
], """Câu chuyện về bà Hai học bơi ở tuổi bảy mươi mốt.""",
"""Ở tuổi bảy mươi mốt, bà Hai chưa bao giờ xuống nước sâu quá đầu gối. Bà lớn lên bên một con sông, nhưng thời đó, bà kể, con gái được dặn phải tránh xa.

Tháng Tư năm ngoái cháu gái bà là Chi bắt đầu học bơi, và bà đưa cháu đến bể. Bà ngồi bên thành bể trong bộ đồ nâu, tay cầm khăn. Ba tuần sau bà hỏi thầy giáo: “Học trò lớn tuổi nhất của thầy bao nhiêu tuổi?” “Mười sáu ạ,” chàng trai đáp. “Thế thì thầy cần một người lớn tuổi hơn,” bà Hai nói.

Những buổi đầu rất khó. Bà bám thành bể chặt đến đau cả ngón tay. Bọn trẻ nhìn bà chằm chằm. Vài người bạn nói bà sẽ bị cảm; người khác nói như thế không phải phép. Bà cảm ơn tất cả và hôm sau lại đến. Chi dạy bà thở ra dưới nước bằng cách thổi bong bóng trong bồn rửa bát.

Tháng Tám bà Hai bơi được hai mươi lăm mét không nghỉ. Bà mất gần ba phút. Khi bà đến đầu bên kia, mọi người trong bể đều vỗ tay. “Giờ bà làm gì ạ?” một cậu bé hỏi. Bà đẩy kính lên. “Giờ,” bà nói, “bà bơi về.”""")

rws = (
 rw("My mother's illness is the reason why she stayed at home.", "My mother stayed at home because", "{of her illness|she was ill} || she was sick", "because of + danh từ / because + mệnh đề.", "illness → because of her illness.", "Mẹ tôi ở nhà vì bị ốm."),
 rw("They grow a lot of coffee in Buon Ma Thuot.", "A lot of coffee", "is grown in Buon Ma Thuot", "Bị động hiện tại đơn.", "coffee không đếm được → is grown.", "Nhiều cà phê được trồng ở Buôn Ma Thuột."),
 rw("I started wearing glasses when I was eight.", "I have", "{worn|been wearing} glasses since I was eight", "started when = have V3 since.", "→ have worn since.", "Tôi đeo kính từ năm tám tuổi."),
 rw("“How many books did you borrow?” Jack asked me.", "Jack asked me how", "many books I {had borrowed|borrowed}", "Gián tiếp: how many + N + S + V lùi thì.", "did you borrow → I had borrowed.", "Jack hỏi tôi đã mượn bao nhiêu cuốn sách."),
 rw("If you don't water these plants, they will die.", "Unless", "you water these plants, they will die", "Unless = If … not.", "If you don't → Unless you.", "Nếu bạn không tưới, cây sẽ chết."),
 """• because of + N. • is grown. • have worn since. • asked how many. • Unless.""")

cues = (
 cu("My brother / insist / pay / the meal / last night.", "My brother insisted on paying for the meal last night", "insist on + V-ing; pay for.", "insisted on paying for.", "Tối qua anh tôi khăng khăng trả tiền bữa ăn."),
 cu("Deaf people / can / talk / each other / use / their hands.", "Deaf people can talk to each other {using|by using} their hands", "talk to each other; by + V-ing.", "talk to each other by using.", "Người khiếm thính có thể nói chuyện với nhau bằng tay."),
 cu("The river / behind / our house / be / full / fish.", "The river behind our house is full of fish", "full of: đầy.", "is full of fish.", "Con sông sau nhà chúng tôi đầy cá."),
 cu("I / wonder / if / you / could / tell / me / the time.", "I wonder if you could tell me the time", "I wonder if you could + V: nhờ lịch sự.", "if you could tell me.", "Không biết bạn có thể cho tôi biết mấy giờ không."),
 cu("She / be / the only student / answer / the last question / correctly.", "She was the only student to answer the last question correctly || She was the only student {who|that} answered the last question correctly || She is the only student {who|that} answered the last question correctly || She is the only student to answer the last question correctly", "the only + N + to V.", "the only student to answer.", "Cô ấy là học sinh duy nhất trả lời đúng câu cuối."),
 """• insist on V-ing. • by V-ing. • full of. • I wonder if you could. • the only student to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
