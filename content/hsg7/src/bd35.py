from kit7 import *

mcq = (
 mc(V, "Come and ___ badminton with us, Nam! We need one more person.", "play|do|make|go", "play + môn thể thao dùng bóng/cầu.", "play badminton.", ("do + judo, yoga.", "Sai cụm.", "go + V-ing."), "Ra chơi cầu lông với bọn mình đi Nam! Bọn mình thiếu một người."),
 mc(G, "The famous writer ___ thirteen novels so far, and she is working on another.", "has written|had written|wrote|is writing", "so far → hiện tại hoàn thành.", "so far → has written.", ("Không phải quá khứ hoàn thành.", "so far không đi với quá khứ đơn.", "so far đi với hoàn thành."), "Nữ nhà văn nổi tiếng đến nay đã viết mười ba tiểu thuyết và đang viết thêm."),
 mc(G, "You should check your answers ___ before you hand in the paper.", "carefully|careful|careless|carelessly", "check + trạng từ.", "check … carefully.", ("Cần trạng từ.", "Cần trạng từ.", "Trái nghĩa."), "Em nên kiểm tra kĩ câu trả lời trước khi nộp bài."),
 mc(G, "“We went on a boat trip yesterday.” – “I heard it was very ___.”", "exciting|excited|excitement|excitedly", "Tính chất sự việc → -ing.", "it was exciting.", ("excited: người cảm thấy.", "very cần tính từ.", "Cần tính từ."), "“Hôm qua bọn mình đi thuyền.” – “Mình nghe nói rất thú vị.”"),
 mc(G, "It's getting late. We'd better ___ Mum and tell her where we are.", "call|to call|calling|called", "had better + V.", "'d better call.", ("had better không đi với to V.", "Cần nguyên mẫu.", "Cần nguyên mẫu."), "Muộn rồi. Chúng ta nên gọi cho mẹ báo đang ở đâu."),
 mc(G, "I washed my hands before ___ the bread.", "touching|touch|touched|to touch", "before + V-ing.", "before touching.", ("Sau before cần V-ing hoặc mệnh đề.", "Thiếu chủ ngữ.", "Sau before không dùng to V."), "Tôi rửa tay trước khi chạm vào bánh mì."),
 mc(G, "Neither Peter nor his parents ___ meat.", "eat|eats|is eating|has eaten", "Neither A nor B: động từ chia theo B.", "his parents → eat.", ("Chia theo his parents.", "Chia theo his parents.", "Chia theo his parents."), "Cả Peter lẫn bố mẹ đều không ăn thịt."),
 mc(G, "The coach told us that it was time for ___ to go home.", "us|we|our|ourselves", "It's time for sb to V.", "for us to go.", ("Sau for cần tân ngữ.", "our + danh từ.", "Không cần phản thân."), "Huấn luyện viên bảo đã đến giờ chúng tôi về."),
 mc(V, "The builders put strong ___ between the bricks to hold them together.", "cement|cotton|paper|sugar", "cement: xi măng.", "Gắn gạch bằng xi măng.", ("cotton: bông.", "paper: giấy.", "sugar: đường."), "Thợ xây dùng xi măng chắc giữa các viên gạch để gắn chúng lại.", ["cement|sɪˈment|xi măng"]),
 mc(C, "“Do you fancy a game of chess after school?” – “___”", "I'd love to, but I have to study.|You're welcome.|Not at all.|I've seen you there.", "Từ chối lịch sự kèm lí do.", "I'd love to, but ….", ("Đáp lời cảm ơn.", "Đáp lời cảm ơn hoặc Would you mind.", "Không hợp nghĩa."), "“Tan học chơi ván cờ nhé?” – “Mình rất thích, nhưng mình phải học.”"),
 """• play badminton. • so far + has V3. • carefully. • exciting. • 'd better V. • before V-ing. • Neither … nor + chia theo B. • time for us to V. • cement. • I'd love to, but.""")

verbs = (
 vb("Tam ___ (sleep) when the storm began last night.", "was sleeping", "Quá khứ tiếp diễn + when + quá khứ đơn.", "began → was sleeping.", "Tối qua Tâm đang ngủ thì bão ập đến."),
 vb("My brother is saving money ___ (buy) a new phone.", "to buy", "to V chỉ mục đích.", "saving money → to buy.", "Anh tôi tiết kiệm tiền để mua điện thoại mới."),
 vb("This kind of fish ___ (find) only in cold water.", "is found || can be found", "Bị động hiện tại đơn.", "is found.", "Loại cá này chỉ có ở vùng nước lạnh."),
 vb("I'm afraid Mr. Cuong isn't in. He ___ (just / go) out.", "{has|'s} just gone", "just → hiện tại hoàn thành.", "has just gone.", "Rất tiếc ông Cường không có đây. Ông vừa ra ngoài."),
 vb("The girl practised ___ (speak) in front of a mirror.", "speaking", "practise + V-ing.", "practised → speaking.", "Cô bé tập nói trước gương."),
 """• was sleeping when. • to buy: để mua. • is found. • has just gone. • practise V-ing.""")

wfs = (
 fw("I'm looking for a ___ shirt for my interview. (SUIT)", "suitable", "suit → suitable: phù hợp.", "a + tính từ + shirt.", "Tôi đang tìm chiếc áo phù hợp cho buổi phỏng vấn.", ["suitable|ˈsuːtəbl|phù hợp"]),
 fw("My aunt works as a ___ in a big hospital in Hue. (SURGERY)", "surgeon", "surgery → surgeon: bác sĩ phẫu thuật.", "as a + danh từ chỉ người.", "Dì tôi là bác sĩ phẫu thuật ở một bệnh viện lớn tại Huế.", ["surgeon|ˈsɜːdʒən|bác sĩ phẫu thuật"]),
 fw("Driving fast on wet roads is extremely ___. (DANGER)", "dangerous", "danger → dangerous.", "trạng từ + tính từ.", "Lái nhanh trên đường ướt cực kì nguy hiểm.", ["dangerous|ˈdeɪndʒərəs|nguy hiểm"]),
 fw("My sister has a large ___ of shells from different beaches. (COLLECT)", "collection", "collect → collection.", "a large + danh từ + of.", "Em gái tôi có bộ sưu tập lớn vỏ sò từ nhiều bãi biển.", ["collection|kəˈlekʃn|bộ sưu tập"]),
 fw("The tourists were ___ by the size of the statue. (AMAZE)", "amazed", "amaze → amazed: kinh ngạc (người cảm thấy).", "were + -ed + by.", "Du khách kinh ngạc vì độ lớn của bức tượng.", ["amazed|əˈmeɪzd|kinh ngạc"]),
 """• suitable. • surgeon. • dangerous. • collection. • amazed by.""")

errors = (
 fix("Please ask the children [don't] shout in the corridor.", "not to", "ask sb not to V.", "don't → not to.", "Hãy bảo bọn trẻ không hét ngoài hành lang."),
 fix("My birthday is [in] the second of February.", "on", "on + ngày.", "in → on.", "Sinh nhật tôi là ngày mồng hai tháng Hai."),
 fix("Both of my sisters [is] nurses.", "are", "Both + động từ số nhiều.", "is → are.", "Cả hai chị tôi đều là y tá."),
 fix("Could you tell me how [does this work]?", "this works", "Câu hỏi gián tiếp không đảo ngữ.", "how + S + V.", "Bạn cho mình biết cái này hoạt động thế nào được không?"),
 fix("My father drives more [careful] than my uncle.", "carefully", "drives + trạng từ.", "careful → carefully.", "Bố tôi lái xe cẩn thận hơn chú tôi."),
 """• ask sb not to V. • on the second of. • Both … are. • how this works. • more carefully.""")

preps = (
 pp("Nobody knows the reason ___ his strange behaviour.", "for|behind", "the reason for: lí do của.", "the reason + for.", "Không ai biết lí do anh ấy cư xử lạ như vậy."),
 pp("The scientist spent years looking ___ the cause of the disease.", "for|into", "look for: tìm; look into: điều tra.", "looking for the cause.", "Nhà khoa học mất nhiều năm tìm nguyên nhân căn bệnh."),
 pp("My mother said no ___ first, but then she changed her mind.", "at", "at first: lúc đầu.", "Cụm at first.", "Lúc đầu mẹ nói không, nhưng rồi đổi ý."),
 pp("You can't judge a book ___ its cover.", "by", "judge by: đánh giá qua.", "judge … by its cover.", "Đừng đánh giá cuốn sách qua cái bìa."),
 pp("Look ___! That ladder is going to fall!", "out", "look out: coi chừng.", "Look out!", "Coi chừng! Cái thang sắp đổ!"),
 """• the reason for • look for • at first • judge by • look out""")

cl = ("""Orville and Wilbur Wright were brothers who owned a bicycle shop in Ohio. They had never {1} to university, but they read every book about flying that they could find. They watched birds for hours and noticed that a bird changes the shape of its wings when it turns.

They tried out their ideas with big kites, and they built a small wind tunnel to test two hundred different wings. They were often disappointed. Wilbur once said that people {2} not fly for another fifty years.

But on the seventeenth of December 1903, on a cold and windy beach, their machine rose {3} the air with Orville lying on it. The flight lasted twelve seconds, and it was shorter {4} the distance between the wing tips of a modern jumbo jet. Only five people saw it. Sixty-six years {5}, men walked on the moon, and they carried with them a small piece of cloth from the Wrights' plane.""", [
 ("been|gone", "have been to: đã từng đến/học.", "had never been to university."),
 ("would|could|might", "Lùi thì: will → would.", "said that people would not fly."),
 ("into|in", "rise into the air: bay lên không trung.", "rose into the air."),
 ("than", "shorter than.", "ngắn hơn sải cánh máy bay."),
 ("later|after", "khoảng thời gian + later.", "Sixty-six years later: 66 năm sau."),
], """• had been to. • said … would. • into the air. • shorter than. • years later.""",
"""Orville và Wilbur Wright là hai anh em có một cửa hàng xe đạp ở Ohio. Họ chưa từng {1} học đại học, nhưng đọc mọi cuốn sách về bay lượn tìm được. Họ ngắm chim hàng giờ và nhận thấy chim đổi hình dạng cánh khi lượn.

Họ thử ý tưởng bằng những con diều lớn, và làm một đường hầm gió nhỏ để thử hai trăm kiểu cánh. Họ thường thất vọng. Wilbur từng nói năm mươi năm nữa con người cũng {2} sẽ chưa bay được.

Nhưng ngày 17 tháng Mười hai năm 1903, trên bãi biển lạnh và lộng gió, cỗ máy của họ bay {3} lên không trung với Orville nằm trên đó. Chuyến bay kéo dài mười hai giây, và ngắn {4} hơn sải cánh của một chiếc máy bay khổng lồ hiện đại. Chỉ năm người chứng kiến. Sáu mươi sáu năm {5} sau, con người đi trên mặt trăng, mang theo một mảnh vải nhỏ từ máy bay của anh em Wright.""")

reading = ("""Every Friday at break time, the loudspeakers at Nguyen Hue School do not play music. They play Radio 7, a programme made by ten students from Grade 7.

It started as a punishment. Last year Hung and Dao were caught talking in the library three times. “If you like talking so much,” the librarian said, “talk about books. You have five minutes on Friday, and the whole school will be listening.” The boys were terrified. Hung read his notes so fast that nobody understood him, and Dao dropped the microphone.

But the next week two girls asked if they could join, and then a boy who could imitate animal sounds. Now the programme lasts fifteen minutes. There is news, a joke, a short interview and a book of the week. After the group talked about “Dế Mèn phiêu lưu ký”, all twelve copies were borrowed from the library in one morning.

The most popular part is called “Sorry”. Students put notes into a green box, and Dao reads them aloud without names: “I'm sorry I broke your ruler.” “I'm sorry I laughed.” The librarian listens to every programme. She says that it is the best punishment she has ever given.""", [
 ask("Why did Hung and Dao first speak on the radio?", "They had broken a library rule.|They had won a competition.|They wanted to be famous.|They liked reading aloud.", "Tìm caught talking in the library.", "Bị bắt gặp nói chuyện trong thư viện ba lần.", ("Bài không nói vậy.", "The boys were terrified.", "Bài không nói vậy."), "Vì sao Hùng và Đạo lần đầu nói trên đài? – Hai bạn vi phạm nội quy thư viện."),
 ask("How was the first programme?", "Not very successful|Very funny|Too long|Full of music", "Đọc cuối đoạn 2.", "Hùng đọc quá nhanh, Đạo làm rơi micro.", ("Bài không nói vậy.", "Chỉ năm phút.", "Bài không nói vậy."), "Chương trình đầu tiên thế nào? – Không thành công lắm."),
 ask("What was the result of the programme about “Dế Mèn phiêu lưu ký”?", "Many students borrowed the book.|The library bought twelve books.|The book was lost.|The students wrote a new book.", "Tìm twelve copies.", "all twelve copies were borrowed in one morning.", ("Thư viện đã có mười hai cuốn.", "Bài không nói vậy.", "Bài không nói vậy."), "Chương trình về “Dế Mèn phiêu lưu ký” có kết quả gì? – Nhiều học sinh mượn sách."),
 ask("What do students write on the notes for the green box?", "Apologies|Jokes|Names of books|Questions for teachers", "Đọc đoạn cuối.", "I'm sorry I broke your ruler.", ("Chuyện cười là mục khác.", "Sách của tuần là mục khác.", "Bài không nói vậy."), "Học sinh viết gì bỏ vào hộp xanh? – Lời xin lỗi."),
 ask("How does the librarian feel about the programme now?", "Pleased|Angry|Bored|Worried", "Đọc câu cuối.", "the best punishment she has ever given.", ("Bài không nói vậy.", "Cô nghe mọi chương trình.", "Bài không nói vậy."), "Giờ cô thủ thư thấy thế nào về chương trình? – Hài lòng."),
], """Câu chuyện về chương trình phát thanh của học sinh khối 7.""",
"""Mỗi thứ Sáu giờ ra chơi, loa trường Nguyễn Huệ không phát nhạc. Loa phát Radio 7, chương trình do mười học sinh khối 7 làm.

Nó bắt đầu là một hình phạt. Năm ngoái Hùng và Đạo ba lần bị bắt gặp nói chuyện trong thư viện. “Nếu các em thích nói thế,” cô thủ thư bảo, “hãy nói về sách. Các em có năm phút vào thứ Sáu, cả trường sẽ nghe.” Hai bạn sợ xanh mặt. Hùng đọc nhanh đến mức không ai hiểu, còn Đạo làm rơi micro.

Nhưng tuần sau hai bạn gái xin tham gia, rồi một bạn trai biết giả tiếng động vật. Giờ chương trình dài mười lăm phút. Có tin tức, chuyện cười, phỏng vấn ngắn và cuốn sách của tuần. Sau khi nhóm nói về “Dế Mèn phiêu lưu ký”, cả mười hai cuốn trong thư viện được mượn hết trong một buổi sáng.

Mục được yêu thích nhất tên là “Xin lỗi”. Học sinh bỏ giấy vào chiếc hộp xanh, và Đạo đọc to mà không nêu tên: “Xin lỗi vì tớ làm gãy thước của cậu.” “Xin lỗi vì tớ đã cười.” Cô thủ thư nghe mọi chương trình. Cô nói đó là hình phạt hay nhất cô từng đưa ra.""")

rws = (
 rw("John doesn't play chess. David doesn't play chess, either.", "Neither John", "nor David plays chess", "Neither A nor B + động từ theo B.", "David → plays.", "Cả John và David đều không chơi cờ."),
 rw("Is it possible for me to pay by card?", "Can I", "pay by card", "possible for me to = can I.", "→ Can I pay by card?", "Tôi trả bằng thẻ được không?"),
 rw("My sister spent three days making this model.", "It took", "my sister three days to make this model || three days for my sister to make this model", "spend V-ing = It takes sb to V.", "making → to make.", "Chị tôi mất ba ngày làm mô hình này."),
 rw("No student in the class is as tall as Bach.", "Bach is", "the tallest {student |}in the class || taller than {any other student|all the other students} in the class", "No … as … as = so sánh nhất.", "→ the tallest student.", "Bách là học sinh cao nhất lớp."),
 rw("“Did anyone phone me this morning?” said Mr. Hai.", "Mr. Hai asked", "{if|whether} {anyone|anybody} had {phoned|telephoned|called} him that morning", "Gián tiếp: did → had V3; this morning → that morning.", "→ if anyone had phoned him.", "Ông Hải hỏi sáng đó có ai gọi cho ông không."),
 """• Neither … nor. • Can I V. • It took sb to V. • the tallest. • asked if anyone had V3.""")

cues = (
 cu("The boys / not / want / go / home / although / it / be / dark.", "The boys {did not|didn't} want to go home although it was dark || The boys {do not|don't} want to go home although it is dark", "although + mệnh đề; want to V.", "didn't want to go home although.", "Các cậu bé không muốn về dù trời đã tối."),
 cu("Reading / be / one / my / favourite / hobbies.", "Reading is one of my favourite hobbies", "one of + sở hữu + N số nhiều.", "one of my favourite hobbies.", "Đọc sách là một trong những sở thích của tôi."),
 cu("What / your father / do / when / you / come / home / yesterday?", "What was your father doing when you came home yesterday || What did your father do when you came home yesterday", "Quá khứ tiếp diễn + when.", "was your father doing.", "Hôm qua khi bạn về nhà bố đang làm gì?"),
 cu("Please / remind / me / post / this letter / this afternoon.", "Please remind me to post this letter this afternoon", "remind sb to V.", "remind me to post.", "Chiều nay nhắc tôi gửi lá thư này nhé."),
 cu("The new shirt / not / fit / so / he / take / it / back / the shop.", "The new shirt {did not|didn't} fit so he took it back to the shop || The new shirt {did not|didn't} fit, so he took it back to the shop || The new shirt {did not|didn't} fit him, so he took it back to the shop", "take sth back to: mang trả lại.", "took it back to the shop.", "Chiếc áo mới không vừa nên anh ấy mang trả cửa hàng."),
 """• although. • one of my hobbies. • was … doing when. • remind sb to V. • take back to.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
