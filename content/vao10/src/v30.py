from kit10 import *
seed(30)

phon = ([
 p("laugh**ed**|lɑːft|t|đã cười", "succeed**ed**|səkˈsiːdɪd|ɪd|đã thành công", "repeat**ed**|rɪˈpiːtɪd|ɪd|đã nhắc lại", "decid**ed**|dɪˈsaɪdɪd|ɪd|đã quyết định"),
 p("**i**dentify|aɪˈdentɪfaɪ|aɪ|nhận ra", "f**i**ll|fɪl|ɪ|lấp đầy", "g**i**ft|ɡɪft|ɪ|món quà", "sh**i**p|ʃɪp|ɪ|con tàu"),
 p("d**ea**r|dɪə|ɪə|thân mến", "br**ea**d|bred|e|bánh mì", "inst**ea**d|ɪnˈsted|e|thay vào đó", "sw**ea**ter|ˈswetə|e|áo len"),
 p("**th**eatre|ˈθɪətə|θ|nhà hát", "**th**ese|ðiːz|ð|những … này", "o**th**er|ˈʌðə|ð|khác", "wi**th**out|wɪˈðaʊt|ð|không có"),
 p("pr**i**nter|ˈprɪntə|ɪ|máy in", "p**i**lot|ˈpaɪlət|aɪ|phi công", "s**i**lence|ˈsaɪləns|aɪ|sự im lặng", "t**i**ger|ˈtaɪɡə|aɪ|con hổ"),
], """• -ed đọc /ɪd/ sau /t, d/; laughed tận cùng /f/ → /t/. • i trong fill, gift, ship, printer đọc /ɪ/; trong identify, pilot, silence, tiger đọc /aɪ/.
• ea trong bread, instead, sweater đọc /e/; dear đọc /ɪə/. • th trong theatre đọc /θ/; trong these, other, without đọc /ð/.""")

mcq = ([
 mc(G, "The library is closed ___ 11.30 and 1.30 every day.", "between|from|among|during", "between A and B: giữa hai mốc.", "11.30 and 1.30 → between.", ("from … to, không đi với and.", "among: giữa nhiều người/vật.", "during + danh từ chỉ khoảng thời gian."), "Thư viện đóng cửa từ 11 giờ 30 đến 1 giờ 30 hằng ngày."),
 mc(G, "They ___ in this village for more than twenty years.", "have lived|live|are living|were living", "Hiện tại hoàn thành với for + khoảng thời gian.", "for more than twenty years → have lived.", ("Hiện tại đơn không đi với for nghĩa này.", "Hiện tại tiếp diễn không đi với for nghĩa này.", "Quá khứ tiếp diễn không diễn tả việc kéo dài đến nay."), "Họ đã sống ở làng này hơn hai mươi năm."),
 mc(G, "In the past, letters ___ by horse riders.", "were often carried|often carried|were often carrying|are often carried", "Bị động quá khứ đơn: were + V3.", "In the past; thư được mang → were often carried.", ("Thư không tự mang.", "Thư không tự mang.", "In the past cần quá khứ."), "Ngày xưa, thư thường do người cưỡi ngựa mang đi."),
 mc(G, "Nam forgot his umbrella, ___ he got wet on the way home.", "so|but|because|although", "so: vì vậy (kết quả).", "Quên ô → bị ướt: so.", ("but nêu ý trái ngược.", "because nêu lí do.", "although: mặc dù."), "Nam quên ô nên bị ướt trên đường về."),
 mc(G, "Your father drives to work, ___ he?", "doesn't|isn't|didn't|don't", "drives → doesn't he?", "Câu khẳng định hiện tại đơn → doesn't.", ("Động từ thường không lấy isn't.", "Câu ở hiện tại.", "Sai với ngôi thứ ba số ít."), "Bố bạn lái xe đi làm, đúng không?"),
 mc(C, "“I think we should bring our own bags to the market.” – “___”", "I agree with you.|Well done!|You're welcome.|Never mind.", "Đồng ý với ý kiến: I agree with you.", "I think we should … → I agree with you.", ("Khen ai làm tốt.", "Đáp lại lời cảm ơn.", "Đáp lại lời xin lỗi."), "“Tớ nghĩ chúng ta nên mang túi riêng đi chợ.” – “Tớ đồng ý.”"),
 mc(G, "When Hoa ___ her exam, she will visit her aunt in Hue.", "finishes|will finish|finished|finish", "Mệnh đề thời gian chỉ tương lai dùng hiện tại đơn.", "When Hoa finishes …, she will ….", ("Sau when (khi) chỉ tương lai không dùng will.", "Quá khứ không hợp với will visit.", "Thiếu -es."), "Khi thi xong, Hoa sẽ đến thăm cô ở Huế."),
 mc(G, "He has played the violin ___ he was six.", "since|for|when|until", "since + mốc thời gian/mệnh đề quá khứ đơn.", "has played … since he was six.", ("for + khoảng thời gian.", "when không đi với hiện tại hoàn thành ở đây.", "until: cho đến khi, sai nghĩa."), "Cậu ấy chơi vi-ô-lông từ năm sáu tuổi."),
 mc(G, "If I ___ you, I would tell her the truth.", "were|am|have been|will be", "If I were you, I would …: khuyên nhủ.", "would tell → were.", ("am dùng trong câu loại 1.", "Sai thì.", "Không dùng will sau if."), "Nếu là bạn, tôi sẽ nói thật với cô ấy."),
 mc(G, "That's the shop assistant ___ helped me choose these shoes.", "who|which|whose|when", "who thay cho người, làm chủ ngữ.", "assistant … helped → who.", ("which thay cho vật.", "whose + danh từ.", "when thay cho thời gian."), "Đó là người bán hàng đã giúp tôi chọn đôi giày này."),
], """• between … and. • have V3 for/since. • were + V3. • so. • câu đuôi. • I agree with you. • When + hiện tại đơn, will. • If I were you. • who.""")

wfs = ([
 fw("Wood and stone are ___ materials. (NATURE)", "natural", "nature → natural (tính từ): tự nhiên.", "tính từ + materials → natural.", "Gỗ và đá là vật liệu tự nhiên.", ["natural|ˈnætʃrəl|tự nhiên"]),
 fw("This website is very ___; it tells you everything about the city. (INFORM)", "informative", "inform → informative (tính từ): cung cấp nhiều thông tin.", "is very + tính từ → informative.", "Trang web này rất bổ ích; nó cho bạn biết mọi thứ về thành phố.", ["informative|ɪnˈfɔːmətɪv|nhiều thông tin"]),
 fw("Everyone understands the ___ of clean water. (IMPORTANT)", "importance", "important → importance (danh từ): tầm quan trọng.", "the … of → danh từ.", "Ai cũng hiểu tầm quan trọng của nước sạch.", ["importance|ɪmˈpɔːtns|tầm quan trọng"]),
 fw("Linh suggested ___ the bus to the museum. (TAKE)", "taking", "suggest + V-ing.", "Sau suggested → taking.", "Linh gợi ý đi xe buýt đến bảo tàng."),
 fw("Bac Son is a ___ valley with green rice fields and quiet villages. (PICTURE)", "picturesque", "picture → picturesque (tính từ): đẹp như tranh.", "a + tính từ + valley → picturesque.", "Bắc Sơn là một thung lũng đẹp như tranh với đồng lúa xanh và làng mạc yên bình.", ["picturesque|ˌpɪktʃəˈresk|đẹp như tranh"]),
], """• -al, -ive, -esque tạo tính từ. • the importance of. • suggest + V-ing.""")

cl = ("""I spent three weeks in Japan on a student exchange last April, and I'd love to {1} you about it. I was really {2} on the plane because it was my first trip abroad. I had studied Japanese for two years, so I thought that talking to people would be easy.

I didn't realise my mistake {3} I met my host family. They spoke much faster than my teacher, and I could only smile and nod. The first evening was the hardest. My host mother asked if I was hungry, and I said that I was scary! Everyone laughed, and so did I.

After that, things got better {4} the whole family helped me. The little boy pointed at things and said their names slowly, and I taught him some Vietnamese words. I kept a small notebook in my pocket and wrote down every new word {5} I heard. By the third week, I could tell jokes at dinner. I learnt more in those three weeks than in a year of lessons.""", [
 ("tell|say|speak|talk", "tell sb about sth: kể cho ai nghe về.", "tell you about it.", ("say không có tân ngữ chỉ người trực tiếp.", "speak to sb.", "talk to sb.")),
 ("excited|exciting|excite|excitedly", "-ed tả cảm xúc của người.", "I was really excited.", ("exciting tả tính chất của vật.", "Động từ nguyên thể không đứng sau was.", "Sau was cần tính từ.")),
 ("until|after|while|since", "not … until: mãi cho đến khi.", "didn't realise … until I met.", ("after trái trình tự.", "while: trong khi.", "since không đi với didn't realise.")),
 ("because|although|but|so that", "because + lí do.", "Mọi thứ tốt lên vì cả nhà giúp đỡ → because.", ("although: mặc dù.", "but nêu ý trái ngược.", "so that nêu mục đích.")),
 ("that|who|what|where", "that thay cho vật, làm tân ngữ.", "every new word that I heard.", ("who thay cho người.", "what không đứng sau danh từ.", "where thay cho nơi chốn.")),
], """• tell sb about. • excited. • not … until. • because. • every word that.""",
"""Tháng Tư năm ngoái, tôi ở Nhật ba tuần theo chương trình trao đổi học sinh, và tôi rất muốn {1} kể cho bạn nghe. Trên máy bay tôi thật sự {2} háo hức vì đó là chuyến đi nước ngoài đầu tiên. Tôi đã học tiếng Nhật hai năm, nên nghĩ nói chuyện với mọi người sẽ dễ.

Tôi không nhận ra mình đã nhầm {3} cho đến khi gặp gia đình đón tiếp. Họ nói nhanh hơn cô giáo tôi nhiều, và tôi chỉ biết cười và gật đầu. Buổi tối đầu tiên là khó nhất. Mẹ chủ nhà hỏi tôi có đói không, và tôi trả lời là tôi đáng sợ! Mọi người cười, và tôi cũng cười.

Sau đó mọi thứ tốt lên {4} vì cả gia đình giúp tôi. Cậu bé chỉ vào các đồ vật và nói tên thật chậm, còn tôi dạy cậu vài từ tiếng Việt. Tôi giữ một cuốn sổ nhỏ trong túi và ghi lại mọi từ mới {5} mà tôi nghe được. Đến tuần thứ ba, tôi đã kể được chuyện cười trong bữa tối. Trong ba tuần đó tôi học được nhiều hơn cả một năm học trên lớp.""")

reading = ("""In Viet Nam, Teachers' Day is celebrated on 20 November. On the days before it, students practise songs and dances for a school show, and classes try to get as many good marks as they can. On the day itself, they give flowers and cards to their teachers. Many adults also go back to visit the teachers they had when they were young. A former student who comes back to say thank you is often the best present of all.

World Teachers' Day is on 5 October. It began in 1994 and is now remembered in more than a hundred countries. Some countries, however, choose their own day. In South Korea, Teachers' Day is on 15 May, the birthday of King Sejong, who created the Korean alphabet. In India, people celebrate it on 5 September, the birthday of a teacher who later became President. In some Indian schools, older students take over the classes for the day, so that their teachers can sit down and rest.

Teachers do not work only in the classroom. In the evenings they mark homework and plan lessons, so a few kind words can mean a lot to them. You don't need to spend much money. A short letter in your own handwriting is something that a teacher may keep for years.""", [
 ask("When is World Teachers' Day?", "On 5 October|On 20 November|On 15 May|On 5 September", "Tìm World Teachers' Day ở đoạn 2.", "Đoạn 2: World Teachers' Day is on 5 October.", ("Ngày Nhà giáo Việt Nam.", "Ngày Nhà giáo Hàn Quốc.", "Ngày Nhà giáo Ấn Độ."), "Ngày Nhà giáo Thế giới là khi nào? – Ngày 5 tháng 10."),
 ask("According to the passage, what is often the best present for a teacher?", "A visit from a former student|A bunch of flowers|A school show|A day at home", "Tìm the best present ở đoạn 1.", "Đoạn 1: A former student who comes back to say thank you.", ("Có nhắc đến hoa nhưng không phải món quà quý nhất.", "Buổi diễn không được gọi là quà quý nhất.", "Bài không nói vậy."), "Món quà quý nhất với giáo viên thường là gì? – Học trò cũ về thăm."),
 ask("Who was King Sejong?", "The king who created the Korean alphabet.|A teacher who became President.|The first teacher in South Korea.|The man who started World Teachers' Day.", "Tìm tên King Sejong ở đoạn 2.", "Đoạn 2: King Sejong, who created the Korean alphabet.", ("Đó là người ở Ấn Độ.", "Bài không nói vậy.", "Bài không nói vậy."), "Vua Sejong là ai? – Vị vua tạo ra bảng chữ cái tiếng Hàn."),
 ask("Why do older students teach the classes in some Indian schools?", "To let their teachers rest.|To get better marks.|To practise songs and dances.|To become President.", "Tìm Indian schools ở đoạn 2.", "Đoạn 2: so that their teachers can sit down and rest.", ("Bài không nói vậy.", "Đó là học sinh Việt Nam.", "Bài không nói vậy."), "Vì sao học sinh lớn dạy thay ở vài trường Ấn Độ? – Để thầy cô được nghỉ."),
 ask("What does the writer advise students to do?", "Write a letter by hand.|Buy an expensive gift.|Visit the teacher every evening.|Do less homework.", "Đọc hai câu cuối.", "Đoạn 3: A short letter in your own handwriting ….", ("Trái với You don't need to spend much money.", "Bài không khuyên vậy.", "Bài không khuyên vậy."), "Tác giả khuyên học sinh làm gì? – Viết tay một bức thư."),
], """Bài đọc giới thiệu Ngày Nhà giáo ở Việt Nam và các nước. Có nhiều ngày tháng: gạch chân từng ngày cùng tên nước.""",
"""Ở Việt Nam, Ngày Nhà giáo được tổ chức vào 20 tháng Mười Một. Những ngày trước đó, học sinh tập hát múa cho buổi văn nghệ của trường, và các lớp cố giành thật nhiều điểm tốt. Đúng ngày, các em tặng hoa và thiệp cho thầy cô. Nhiều người lớn cũng về thăm những thầy cô đã dạy mình thời nhỏ. Một học trò cũ trở về nói lời cảm ơn thường là món quà quý nhất.

Ngày Nhà giáo Thế giới là 5 tháng Mười. Ngày này bắt đầu từ năm 1994 và nay được kỉ niệm ở hơn một trăm nước. Tuy nhiên, một số nước chọn ngày riêng. Ở Hàn Quốc, Ngày Nhà giáo là 15 tháng Năm, ngày sinh của vua Sejong, người tạo ra bảng chữ cái tiếng Hàn. Ở Ấn Độ, người ta kỉ niệm vào 5 tháng Chín, ngày sinh của một thầy giáo sau này trở thành Tổng thống. Ở một số trường Ấn Độ, học sinh lớn dạy thay trong ngày đó để thầy cô được ngồi nghỉ.

Giáo viên không chỉ làm việc trên lớp. Buổi tối họ chấm bài và soạn bài, nên vài lời tử tế có thể rất ý nghĩa với họ. Bạn không cần tốn nhiều tiền. Một bức thư ngắn do chính tay bạn viết là thứ thầy cô có thể giữ nhiều năm.""")

rws = ([
 rw("They will open a new bookshop in the town centre.", "A new bookshop", "will be opened in the town centre {|by them}", "Bị động tương lai đơn: will be + V3.", "will open → will be opened.", "Một hiệu sách mới sẽ được mở ở trung tâm thị trấn."),
 rw("I'm sorry you can't come to my birthday party.", "I wish", "{that |}you could come to my birthday party", "wish + could + V.", "can't → could.", "Ước gì bạn đến dự sinh nhật mình được."),
 rw("If it doesn't stop raining, we will cancel the trip.", "Unless", "it stops raining, we {will|'ll} cancel the trip", "Unless = If … not.", "If it doesn't stop → Unless it stops.", "Trừ khi mưa tạnh, chúng tôi sẽ hủy chuyến đi."),
 rw("My neighbour is a famous singer. She lives alone.", "My neighbour, who", "lives alone, is a famous singer || is a famous singer, lives alone", "Mệnh đề quan hệ không xác định với who.", "She → who.", "Người hàng xóm của tôi, người sống một mình, là ca sĩ nổi tiếng."),
 rw("“I'm looking for my keys,” he said.", "He said", "{that |}he {was|is} looking for his keys", "Tường thuật: am → was, my → his.", "I'm looking → he was looking.", "Anh ấy nói đang tìm chìa khóa."),
], """• will be + V3. • wish + could. • Unless = If … not. • who sau dấu phẩy. • am → was.""")

cues = ([
 cu("Many teenagers / interested / play / computer games.", "Many teenagers are interested in playing computer games", "be interested in + V-ing.", "are interested in playing.", "Nhiều thiếu niên thích chơi trò chơi điện tử."),
 cu("My uncle / be / used / work / night.", "My uncle is used to working at night || My uncle is used to working in the night || My uncle is used to night work", "be used to + V-ing: quen với việc gì; at night.", "is used to working at night.", "Chú tôi quen làm việc ban đêm."),
 cu("Hoang / fail / the driving test / because of / his carelessness.", "Hoang {failed|has failed} {the|his} driving test because of his carelessness", "because of + cụm danh từ.", "failed … because of his carelessness.", "Hoàng trượt bài thi lái xe vì tính bất cẩn."),
 cu("If / you / not wear / a coat, / you / catch / cold.", "If you {don't|do not} wear a coat, you {will|'ll|may|might} catch {|a }cold", "Điều kiện loại 1.", "don't wear → will catch.", "Nếu không mặc áo khoác, bạn sẽ bị cảm."),
 cu("Read / books / help / children / learn / new words.", "Reading books {helps|can help} children {to |}learn new words", "V-ing làm chủ ngữ + động từ số ít; help sb (to) V.", "Reading … helps.", "Đọc sách giúp trẻ học từ mới."),
], """• interested in V-ing. • be used to V-ing. • because of + danh từ. • If + hiện tại đơn. • V-ing làm chủ ngữ.""")

build(30, Y20, phon, mcq, wfs, cl, reading, rws, cues)
