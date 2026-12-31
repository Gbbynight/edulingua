from kit8 import *

mcq = (
 mc(C, "“Would you like fish or chicken?” – “I ___ fish, please.”", "'d prefer|would rather to|suppose of|am liking", "would prefer + N.", "I'd prefer fish.", ("would rather + V.", "Sai cấu trúc.", "like không dùng tiếp diễn."), "“Bạn dùng cá hay gà?” – “Cho mình cá.”"),
 mc(G, "There has been a huge decline ___ the number of turtles on this beach.", "in|for|out|at", "a decline in.", "decline + in.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Số rùa trên bãi biển này đã giảm mạnh."),
 mc(G, "I'd rather you ___ anything in the garden until the weather gets better.", "didn't do|don't do|not do|won't do", "I'd rather sb + quá khứ đơn.", "I'd rather you didn't do.", ("Cần quá khứ.", "Sai cấu trúc.", "Sai cấu trúc."), "Mình muốn bạn đừng làm gì ngoài vườn đến khi trời đẹp hơn."),
 mc(V, "After she retired, Ms. Dao finally had time to ___ her interest in painting.", "pursue|chase after of|catch|persuade", "pursue an interest: theo đuổi sở thích.", "pursue her interest.", ("Sai cấu trúc.", "catch: bắt.", "persuade: thuyết phục."), "Sau khi nghỉ hưu, cô Đào mới có thời gian theo đuổi sở thích vẽ."),
 mc(V, "The new road, which is now under ___, will be open in June.", "construction|constructing|instruction|contribution", "under construction: đang xây.", "under + danh từ.", ("V-ing.", "instruction: chỉ dẫn.", "contribution: đóng góp."), "Con đường mới đang xây sẽ thông xe tháng Sáu."),
 mc(C, "“What a lovely flat you have!” – “___”", "Thank you. Do come again.|Of course it is not.|No problem.|Yes, I have.", "Đáp lời khen.", "Cảm ơn, mời đến chơi.", ("Không hợp nghĩa.", "Đáp lời nhờ.", "Không hợp nghĩa."), "“Căn hộ của bạn đẹp quá!” – “Cảm ơn. Nhớ đến chơi nữa nhé.”"),
 mc(G, "Hardly ___ the classroom when the students stood up.", "had our teacher entered|our teacher entered|our teacher had entered|has our teacher entered", "Hardly had … when.", "Hardly had our teacher entered.", ("Thiếu đảo ngữ.", "Thiếu đảo ngữ.", "Sai thì."), "Cô giáo vừa vào lớp thì học sinh đứng dậy."),
 mc(G, "He has ___ time nor money for a holiday this year.", "neither|either|no|not", "neither … nor.", "nor → neither.", ("either … or.", "no … or.", "Sai cấu trúc."), "Năm nay anh ấy không có thời gian lẫn tiền đi nghỉ."),
 mc(G, "Nam, together with his two sisters, ___ coming to stay with us.", "is|are|were|have been", "together with → động từ theo chủ ngữ đầu.", "Nam số ít → is.", ("Chủ ngữ là Nam.", "Chủ ngữ là Nam.", "Chủ ngữ là Nam."), "Nam cùng hai chị gái sắp đến ở với chúng tôi."),
 mc(V, "A quiet weekend in the country will ___ you good.", "do|make|give|bring to", "do sb good: có lợi cho ai.", "do you good.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Một cuối tuần yên tĩnh ở quê sẽ tốt cho bạn."),
 """• would prefer. • a decline in. • I'd rather you didn't. • pursue an interest. • under construction. • Hardly had … when. • neither … nor. • together with. • do sb good.""")

verbs = (
 vb("Up to now, nothing ___ (do) to solve the problem of the noisy factory.", "has been done", "Up to now → hiện tại hoàn thành bị động.", "has been done.", "Đến nay chưa có gì được làm để giải quyết vấn đề nhà máy ồn."),
 vb("The Red Cross ___ (found) in Switzerland in 1863.", "was founded", "found → founded; bị động quá khứ.", "was founded.", "Hội Chữ thập đỏ được thành lập ở Thụy Sĩ năm 1863."),
 vb("We'll turn the lights off as soon as the last guest ___ (leave).", "leaves || has left", "as soon as + hiện tại.", "Không dùng will.", "Chúng tôi sẽ tắt đèn ngay khi vị khách cuối cùng ra về."),
 vb("The coach suggested that Kien ___ (be) the new captain.", "should be || be", "suggest that + S + (should) V.", "suggested that Kien (should) be.", "Huấn luyện viên đề nghị Kiên làm đội trưởng mới."),
 vb("Never stop ___ (try) until you find the right answer.", "trying", "stop + V-ing.", "stop trying.", "Đừng bao giờ ngừng cố gắng đến khi tìm ra câu trả lời."),
 """• has been done. • was founded. • as soon as + hiện tại. • suggest that … be. • stop V-ing.""")

wfs = (
 fw("Many teenagers suffer from ___ before important exams. (ANXIOUS)", "anxiety", "anxious → anxiety: sự lo âu.", "suffer from + danh từ.", "Nhiều thiếu niên lo âu trước kì thi quan trọng.", ["anxiety|æŋˈzaɪəti|sự lo âu"]),
 fw("My mother takes ___ for running the household. (RESPONSIBLE)", "responsibility", "responsible → responsibility: trách nhiệm.", "take responsibility for.", "Mẹ tôi chịu trách nhiệm việc nhà.", ["household|ˈhaʊshəʊld|gia đình"]),
 fw("The Red Cross helps ___ soldiers and prisoners. (WOUND)", "wounded", "wound → wounded: bị thương.", "Tính từ trước soldiers.", "Hội Chữ thập đỏ giúp thương binh và tù binh.", ["wounded|ˈwuːndɪd|bị thương"]),
 fw("The dancers wore ___ costumes that their grandmothers had made. (TRADITION)", "traditional", "tradition → traditional: truyền thống.", "Tính từ trước costumes.", "Các vũ công mặc trang phục truyền thống do bà của họ may.", ["traditional|trəˈdɪʃənl|truyền thống"]),
 fw("He gave me a very ___ look when I sang the wrong song. (STRANGER)", "strange", "stranger → strange: lạ.", "very + tính từ.", "Anh ấy nhìn tôi rất lạ khi tôi hát nhầm bài.", ["strange|streɪndʒ|lạ"]),
 """• anxiety. • responsibility. • wounded. • traditional. • strange.""")

errors = (
 fix("The population of our province [are] about eight hundred thousand.", "is", "The population → số ít.", "are → is.", "Dân số tỉnh tôi khoảng tám trăm nghìn."),
 fix("Players are not allowed [holding] the ball for more than five seconds.", "to hold", "be allowed to V.", "holding → to hold.", "Cầu thủ không được giữ bóng quá năm giây."),
 fix("It was not until she was four [when] she could speak.", "that", "It was not until … that.", "when → that.", "Mãi đến bốn tuổi bé mới biết nói."),
 fix("You would feel much [good] if you went to bed earlier.", "better", "much + so sánh hơn.", "good → better.", "Đi ngủ sớm hơn bạn sẽ thấy khỏe hơn nhiều."),
 fix("He works [hardly] from morning to night.", "hard", "work hard: làm chăm.", "hardly → hard.", "Ông ấy làm việc vất vả từ sáng đến tối."),
 """• population is. • allowed to V. • not until … that. • much better. • work hard.""")

preps = (
 pp("The Red Cross is dedicated ___ helping people in need.", "to", "dedicated to V-ing: tận tâm với.", "dedicated + to.", "Hội Chữ thập đỏ tận tâm giúp người gặp khó khăn."),
 pp("The clock struck six, and the workers put ___ their tools.", "down|away", "put down/away: đặt xuống/cất đi.", "put + down.", "Đồng hồ điểm sáu giờ, công nhân bỏ dụng cụ xuống."),
 pp("I was impressed ___ the beauty of the old town.", "by|with", "impressed by.", "impressed + by.", "Tôi ấn tượng với vẻ đẹp phố cổ."),
 pp("He never succeeded ___ finding his lost brother.", "in", "succeed in V-ing.", "succeeded + in.", "Ông ấy chẳng bao giờ tìm được người em thất lạc."),
 pp("The teacher divided the class ___ four teams.", "into", "divide into.", "divided + into.", "Cô giáo chia lớp thành bốn đội."),
 """• dedicated to. • put down. • impressed by. • succeed in. • divide into.""")

cl = ("""In 1947 six men and a parrot sailed across the Pacific on a raft made of nine tree trunks. They wanted to test {1} idea.

The leader, Thor Heyerdahl from Norway, believed that people from South America could have reached the islands of Polynesia long ago. Other scientists laughed. Such a raft, they said, would sink after two weeks, {2} the soft wood would fill with water. So Heyerdahl built one himself, without a single nail. Oddly enough, he was a poor swimmer and was afraid of deep water.

The raft was named Kon-Tiki. The men caught sharks and collected rainwater. Flying fish landed {3} the deck at night, and the cook only had to pick up breakfast in the morning. After a hundred and one days and nearly seven thousand kilometres they hit a reef and walked onto an island. The parrot, sadly, had been lost {4} a storm.

Did it prove that he was right? Not quite. It showed only that the journey was possible. But in 2020 scientists who studied the DNA of islanders and Native Americans found signs that people from the two sides of the ocean {5} meet, about eight hundred years ago. Nobody knows who visited whom.""", [
 ("an|a|–|any", "an + nguyên âm.", "an idea.", ("idea bắt đầu bằng nguyên âm.", "Danh từ đếm được số ít cần mạo từ.", "any dùng trong câu hỏi, phủ định.")),
 ("because|although|so|unless", "because: vì.", "Lí do bè chìm.", ("although: mặc dù.", "so: nên.", "unless: trừ khi.")),
 ("on|in|at|between", "on the deck: trên boong.", "landed on the deck.", ("in: trong.", "at: sai.", "between + hai vật.")),
 ("in|on|at|by the", "in a storm: trong cơn bão.", "lost in a storm.", ("Sai giới từ.", "Sai giới từ.", "Thừa the.")),
 ("did|do|were|have", "did + V: nhấn mạnh quá khứ.", "people did meet.", ("Sai thì.", "were + V-ing/V3.", "have + V3.")),
], """• an idea. • because. • on the deck. • in a storm. • did + V nhấn mạnh.""",
"""Năm 1947 sáu người đàn ông và một con vẹt vượt Thái Bình Dương trên chiếc bè làm từ chín thân cây. Họ muốn kiểm tra {1} một ý tưởng.

Trưởng nhóm Thor Heyerdahl, người Na Uy, tin rằng người Nam Mĩ có thể đã đến các đảo Polynesia từ xa xưa. Các nhà khoa học khác cười. Họ nói chiếc bè như thế sẽ chìm sau hai tuần, {2} vì gỗ mềm sẽ ngấm đầy nước. Heyerdahl bèn tự đóng một chiếc, không dùng cái đinh nào. Lạ thay, ông bơi kém và sợ nước sâu.

Chiếc bè tên Kon-Tiki. Họ bắt cá mập và hứng nước mưa. Ban đêm cá chuồn rơi {3} lên boong, và sáng ra đầu bếp chỉ việc nhặt bữa sáng. Sau một trăm lẻ một ngày và gần bảy nghìn ki-lô-mét, họ đâm vào rạn san hô và bước lên một hòn đảo. Buồn thay, con vẹt đã mất {4} trong một cơn bão.

Điều đó có chứng minh ông đúng không? Chưa hẳn. Nó chỉ cho thấy chuyến đi là có thể. Nhưng năm 2020 các nhà khoa học nghiên cứu DNA của dân đảo và người bản địa châu Mĩ tìm thấy dấu hiệu cho thấy người hai bên đại dương {5} quả thật đã gặp nhau, khoảng tám trăm năm trước. Không ai biết bên nào thăm bên nào.""")

reading = ("""The bus from Quang Khe to the town takes fifty minutes, and in June last year I had exactly fifty minutes to learn the whole of history. My exam was at half past eight.

I found a seat at the back, opened my book and began to whisper dates. The man next to me had a cage with two ducks on his knees. “1945,” I whispered. One of the ducks said something. “Are you nervous?” asked the man. I nodded. “She is, too,” he said. “It's her first time on a bus.”

At the bridge the bus stopped. There was a smell of burning, and the driver opened the engine and made a sad face. Everybody got off. It was ten past eight, and the town was still four kilometres away. I think I began to cry.

What happened next took about two minutes. The driver walked into the road and stopped a truck full of watermelons. The man with the ducks said to its driver, “This girl has an exam.” A woman whom I had never seen before took off her hat and put it on my head because of the sun. Someone gave me a pen. They lifted me up, and I sat on the watermelons with my book under my arm, and all of them stood on the bridge and waved.

I arrived at eight twenty-nine. I got a seven. The third question was: “What makes a people strong?” I didn't write any dates. I wrote about a bridge.""", [
 ask("What was the writer's problem at the beginning?", "She hadn't studied enough.|She had lost her ticket.|She was on the wrong bus.|She was afraid of ducks.", "Đọc đoạn 1.", "I had exactly fifty minutes to learn the whole of history.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Lúc đầu bạn ấy gặp vấn đề gì? – Chưa học đủ."),
 ask("Why did the bus stop at the bridge?", "The engine broke down.|The bridge was closed.|The ducks escaped.|A truck blocked the road.", "Đọc đoạn 3.", "There was a smell of burning, and the driver opened the engine.", ("Bài không nói vậy.", "Bài không nói vậy.", "Xe tải đến sau."), "Vì sao xe dừng ở cầu? – Hỏng máy."),
 ask("How did she get to the town?", "On top of some fruit|On foot|In the driver's car|On a bicycle", "Đọc đoạn 4.", "I sat on the watermelons.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Bạn ấy đến thị trấn bằng gì? – Ngồi trên xe chở dưa hấu."),
 ask("Did she arrive in time?", "Yes, one minute early.|Yes, half an hour early.|No, one minute late.|No, the exam was over.", "8:29 so với 8:30.", "My exam was at half past eight. … I arrived at eight twenty-nine.", ("Chỉ sớm một phút.", "Trái ý.", "Trái ý."), "Bạn ấy có đến kịp không? – Có, sớm một phút."),
 ask("What was her answer to the third question about?", "People who help each other|Important dates|Famous bridges|Watermelon farmers", "Suy luận câu cuối.", "I wrote about a bridge → những người giúp mình trên cầu.", ("I didn't write any dates.", "Cây cầu là hình ảnh.", "Bài không nói vậy."), "Câu trả lời thứ ba nói về gì? – Con người giúp nhau."),
], """Chuyến xe buýt ngày thi: diễn biến, thời gian, ý nghĩa.""",
"""Xe buýt từ Quảng Khê vào thị trấn đi mất năm mươi phút, và tháng Sáu năm ngoái tôi có đúng năm mươi phút để học hết môn sử. Tám rưỡi tôi thi.

Tôi tìm chỗ cuối xe, mở sách, lẩm nhẩm năm tháng. Người đàn ông bên cạnh ôm trên đùi cái lồng có hai con vịt. “1945,” tôi thì thầm. Một con vịt nói gì đó. “Cháu hồi hộp à?” chú hỏi. Tôi gật đầu. “Nó cũng thế,” chú bảo. “Lần đầu nó đi xe buýt.”

Đến cầu xe dừng lại. Có mùi khét, bác tài mở máy ra và làm mặt buồn. Mọi người xuống xe. Tám giờ mười, thị trấn còn cách bốn cây số. Hình như tôi bắt đầu khóc.

Chuyện tiếp theo chỉ mất chừng hai phút. Bác tài ra giữa đường chặn một xe tải chở đầy dưa hấu. Chú có vịt nói với người lái: “Con bé này phải đi thi.” Một cô tôi chưa gặp bao giờ cởi nón đội lên đầu tôi vì nắng. Ai đó đưa tôi cây bút. Họ nhấc tôi lên, tôi ngồi trên đống dưa hấu, sách kẹp nách, còn tất cả đứng trên cầu vẫy tay.

Tôi đến lúc tám giờ hai mươi chín. Tôi được bảy điểm. Câu thứ ba hỏi: “Điều gì làm nên sức mạnh của một dân tộc?” Tôi không viết năm tháng nào. Tôi viết về một cây cầu.""")

rws = (
 rw("They have built two new schools in our district this year.", "Two new schools", "have been built in our district this year", "Bị động hiện tại hoàn thành.", "have built → have been built.", "Năm nay hai trường mới được xây ở huyện tôi."),
 rw("I only understood the joke when I got home.", "It was not until", "I got home that I understood the joke", "It was not until … that.", "only … when → not until … that.", "Mãi đến khi về nhà mình mới hiểu câu chuyện cười."),
 rw("He is short of time, and he is short of money, too.", "He has neither", "time nor money || enough time nor (enough) money", "neither … nor.", "→ neither time nor money.", "Anh ấy chẳng có thời gian lẫn tiền bạc."),
 rw("Nobody told me that the exam had been put off.", "I wasn't", "told that the exam had been put off || told the exam had been put off", "Bị động quá khứ.", "Nobody told me → I wasn't told.", "Không ai báo tôi là kì thi bị hoãn."),
 rw("“Let's have a picnic on Sunday,” said Tien.", "Tien suggested", "having a picnic on Sunday || (that) we (should) have a picnic on Sunday || (that) they (should) have a picnic on Sunday", "suggest + V-ing.", "Let's → suggested having.", "Tiến gợi ý Chủ nhật đi dã ngoại."),
 """• have been built. • It was not until … that. • neither … nor. • wasn't told. • suggest V-ing.""")

cues = (
 cu("My uncle / take / responsibility / look after / the garden.", "My uncle takes responsibility for looking after the garden || My uncle took responsibility for looking after the garden", "take responsibility for V-ing.", "takes responsibility for looking after.", "Chú tôi chịu trách nhiệm chăm vườn."),
 cu("Vietnam / have / population / about / a hundred million.", "Vietnam has a population of about a hundred million || Vietnam has a population of about a hundred million people", "have a population of.", "has a population of about.", "Việt Nam có dân số khoảng một trăm triệu."),
 cu("Not only / she / write / songs / but / she / also / sing / them.", "Not only does she write songs, but she also sings them", "Not only + đảo ngữ … but also.", "Not only does she write.", "Cô ấy không chỉ viết bài hát mà còn hát nữa."),
 cu("The players / train / hard / win / the cup / next month.", "The players are training hard to win the cup next month || The players have to train hard to win the cup next month || The players train hard to win the cup next month || The players will train hard to win the cup next month", "to V chỉ mục đích.", "training hard to win.", "Các cầu thủ tập chăm để giành cúp tháng tới."),
 cu("I / be / so / interested / the book / that / I / forget / the time.", "I was so interested in the book that I forgot the time || {I am|I'm} so interested in the book that I forget the time", "so … that; interested in.", "so interested in … that I forgot.", "Mình mê cuốn sách đến mức quên giờ."),
 """• take responsibility for. • a population of. • Not only does she. • to V mục đích. • so … that.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
