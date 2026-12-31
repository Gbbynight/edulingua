from kit7 import *

mcq = (
 mc(G, "Do you mind if I ___ your ruler for a minute?", "borrow|borrowed|borrowing|to borrow", "Do you mind if + hiện tại đơn.", "Do you mind if I borrow.", ("borrowed đi với Would you mind if.", "Sau I cần động từ chia thì.", "Sau I không dùng to V."), "Bạn có phiền không nếu mình mượn thước một lát?"),
 mc(V, "Loan draws ___ than anyone else in the art club.", "more beautifully|beautifully|more beautiful|most beautifully", "So sánh hơn của trạng từ: more + adv + than.", "draws + trạng từ → more beautifully.", ("Có than nên cần more.", "Cần trạng từ, không dùng tính từ.", "most là so sánh nhất."), "Loan vẽ đẹp hơn mọi người khác trong câu lạc bộ mĩ thuật."),
 mc(V, "My little sister cried because she had ___ her favourite doll on the bus.", "left|forgot|stayed|kept", "leave sth + nơi chốn: để quên ở đâu.", "left her doll on the bus.", ("Sau had cần V3 (forgotten).", "stay không có tân ngữ.", "keep: giữ lại."), "Em gái tôi khóc vì để quên con búp bê yêu thích trên xe buýt."),
 mc(G, "The new school library ___ next month.", "will be opened|will be opening it|was opened|has been opened", "Bị động tương lai đơn: will be + V3.", "next month → will be opened.", ("Thư viện không tự mở cái gì; thừa it.", "next month không đi với quá khứ.", "next month không đi với hiện tại hoàn thành."), "Thư viện mới của trường sẽ được khánh thành vào tháng sau."),
 mc(G, "Hoa was cleaning the board ___ the teacher came in.", "when|while|during|unless", "Quá khứ tiếp diễn + when + quá khứ đơn.", "Việc xen vào came in → when.", ("while đi với việc kéo dài.", "during + danh từ.", "unless: trừ khi."), "Hoa đang lau bảng thì cô giáo bước vào."),
 mc(V, "Your answer is not ___. Please check it again.", "correct|correctly|correction|correctness", "be + tính từ.", "is not correct: không đúng.", ("correctly là trạng từ.", "correction: sự sửa lỗi.", "correctness: tính đúng đắn."), "Câu trả lời của em chưa đúng. Em kiểm tra lại nhé."),
 mc(G, "These old books ___ to my grandfather.", "belong|are belonging|belongs|are belonged", "belong to: thuộc về; không chia tiếp diễn, bị động.", "These books (số nhiều) → belong.", ("belong không dùng tiếp diễn.", "Chủ ngữ số nhiều.", "belong không có bị động."), "Những cuốn sách cũ này là của ông tôi."),
 mc(G, "We haven't had any rain ___ the beginning of the month.", "since|for|from|by", "since + mốc thời gian.", "the beginning of the month là mốc → since.", ("for + khoảng thời gian.", "from không đi với hiện tại hoàn thành ở đây.", "by: trước lúc."), "Từ đầu tháng đến nay chúng tôi chưa có mưa."),
 mc(G, "She speaks English ___ well that people think she comes from London.", "so|such|too|enough", "so + trạng từ + that.", "well là trạng từ → so.", ("such + danh từ.", "too … to V.", "enough đứng sau trạng từ."), "Cô ấy nói tiếng Anh giỏi đến mức mọi người tưởng cô đến từ Luân Đôn."),
 mc(C, "“Thank you for showing me the way.” – “___”", "Don't mention it.|Yes, please.|Congratulations!|Never do it.", "Don't mention it: không có gì.", "Đáp lại lời cảm ơn.", ("Dùng để nhận lời mời.", "Dùng để chúc mừng.", "Không dùng để đáp lời cảm ơn."), "“Cảm ơn bạn đã chỉ đường cho mình.” – “Không có gì.”"),
 """• Do you mind if I + V. • more beautifully than. • leave sth on the bus. • will be V3. • was V-ing when. • belong to. • so + adv + that. • Don't mention it.""")

verbs = (
 vb("Her new song ___ (record) next week.", "will be recorded || is going to be recorded || is being recorded", "Bị động tương lai: will be + V3.", "next week; bài hát được thu → will be recorded.", "Bài hát mới của cô ấy sẽ được thu âm vào tuần tới."),
 vb("Look at that boy on the wall! He ___ (fall) in a moment!", "is going to fall || will fall", "be going to: dự đoán có dấu hiệu trước mắt.", "Look at …! thấy sắp ngã → is going to fall.", "Nhìn cậu bé trên tường kìa! Cậu ấy sắp ngã rồi!"),
 vb("My father gave up ___ (smoke) five years ago.", "smoking", "give up + V-ing: từ bỏ.", "gave up → smoking.", "Bố tôi bỏ thuốc lá năm năm trước."),
 vb("Mr. Son ___ (visit) three countries so far.", "{has|'s} visited", "so far → hiện tại hoàn thành.", "so far → has visited.", "Đến nay thầy Sơn đã đến thăm ba nước."),
 vb("When I was small, my grandmother often ___ (tell) me fairy tales.", "told", "Thói quen trong quá khứ → quá khứ đơn.", "When I was small → told.", "Hồi nhỏ, bà thường kể chuyện cổ tích cho tôi nghe."),
 """• will be V3. • Look! + is going to V. • give up V-ing. • so far + have V3. • When I was small + quá khứ đơn.""")

wfs = (
 fw("Many young people move to ___ areas to find jobs. (INDUSTRY)", "industrial", "industry → industrial (tính từ): thuộc công nghiệp.", "tính từ + areas.", "Nhiều người trẻ chuyển đến khu công nghiệp để tìm việc.", ["industrial|ɪnˈdʌstriəl|thuộc công nghiệp"]),
 fw("Everyone noticed Linda's ___ from the party. (ABSENT)", "absence", "absent → absence (danh từ): sự vắng mặt.", "Linda's + danh từ.", "Mọi người đều nhận ra Linda vắng mặt ở bữa tiệc.", ["absence|ˈæbsəns|sự vắng mặt"]),
 fw("After losing the match, the players felt ___. (HOPE)", "hopeless", "hope → hopeless: tuyệt vọng.", "Thua trận → nghĩa tiêu cực.", "Sau khi thua trận, các cầu thủ thấy tuyệt vọng.", ["hopeless|ˈhəʊpləs|tuyệt vọng"]),
 fw("This company sells milk and many other dairy ___. (PRODUCE)", "products", "produce → product (danh từ): sản phẩm; số nhiều sau many other.", "other dairy + danh từ số nhiều.", "Công ty này bán sữa và các sản phẩm từ sữa khác.", ["product|ˈprɒdʌkt|sản phẩm"]),
 fw("It is ___ to ask people how much money they earn. (POLITE)", "impolite", "polite → impolite: bất lịch sự.", "Hỏi thu nhập là không lịch sự.", "Hỏi người khác kiếm được bao nhiêu tiền là bất lịch sự.", ["impolite|ˌɪmpəˈlaɪt|bất lịch sự"]),
 """• industry → industrial. • absent → absence. • -less: không có. • produce → product. • im- phủ định.""")

errors = (
 fix("This house hasn't been painted since it [built].", "was built", "Bị động quá khứ đơn sau since.", "Ngôi nhà được xây → was built.", "Ngôi nhà này chưa được sơn lại từ khi xây."),
 fix("Paper is usually [made of] wood.", "made from", "made from: chất liệu đã biến đổi; made of: còn thấy chất liệu.", "Gỗ biến thành giấy → made from.", "Giấy thường được làm từ gỗ."),
 fix("When Andrew saw the question, he [was knowing] the answer at once.", "knew", "know không chia tiếp diễn.", "Hai việc nối tiếp trong quá khứ → knew.", "Khi thấy câu hỏi, Andrew biết ngay câu trả lời."),
 fix("The number of students in our school [are] growing every year.", "is", "The number of + danh từ số nhiều + động từ số ít.", "The number → is.", "Số học sinh trường tôi tăng lên mỗi năm."),
 fix("I'm looking for [an useful] book about gardening.", "a useful", "useful bắt đầu bằng âm /j/ → a.", "an → a.", "Tôi đang tìm một cuốn sách hữu ích về làm vườn."),
 """• since it was built. • made from (biến đổi). • know không dùng tiếp diễn. • The number of + is. • a useful.""")

preps = (
 pp("The headmaster is talking ___ some parents in the school yard.", "to|with", "talk to/with sb.", "talking + to/with + người.", "Thầy hiệu trưởng đang nói chuyện với vài phụ huynh ở sân trường."),
 pp("This necklace is made ___ silver.", "of", "made of: làm bằng (còn thấy chất liệu).", "Bạc vẫn nhìn thấy → of.", "Chiếc vòng cổ này làm bằng bạc."),
 pp("People who live near the airport complain ___ the noise.", "about|of", "complain about: phàn nàn về.", "complain + about.", "Người sống gần sân bay phàn nàn về tiếng ồn."),
 pp("The train leaves ___ 6.15, so don't be late.", "at", "at + giờ.", "6.15 → at.", "Tàu chạy lúc 6 giờ 15 nên đừng đến muộn."),
 pp("Turn ___ the lights before you go to bed.", "off|out", "turn off: tắt.", "Trước khi ngủ → tắt đèn.", "Hãy tắt đèn trước khi đi ngủ."),
 """• talk to/with • made of • complain about • at + giờ • turn off""")

cl = ("""Noise is a kind of pollution too, although we cannot see it. In big cities, people hear traffic, building work and loud music from morning {1} night. Doctors say that too much noise can {2} it hard to sleep, and people who do not sleep well are often tired and angry the next day. Children who study {3} noisy streets may find it more difficult to read.

There are some simple ways to help. Drivers should not use their horns {4} it is necessary. Schools can plant rows of trees between the classrooms and the road, because leaves stop some of the sound. At home, we can turn the television {5} when our neighbours are resting. A quiet place is good for both our ears and our minds.""", [
 ("to|by|on|with", "from … to …: từ … đến ….", "from morning to night.", ("Sai cặp với from.", "Sai cặp với from.", "Sai cặp với from.")),
 ("make|do|give|let", "make it + tính từ + to V: khiến việc gì trở nên.", "make it hard to sleep.", ("do không dùng cấu trúc này.", "give không dùng cấu trúc này.", "let + O + V.")),
 ("near|next|close|far", "near + danh từ: gần.", "near noisy streets.", ("next to.", "close to.", "far from, trái nghĩa.")),
 ("unless|if|because|so", "unless: trừ khi.", "không bấm còi trừ khi cần thiết.", ("if trái nghĩa câu.", "because: vì, sai nghĩa.", "so: vì vậy.")),
 ("down|up|out|over", "turn down: vặn nhỏ.", "hàng xóm nghỉ → vặn nhỏ.", ("turn up: vặn to.", "turn out: hóa ra.", "turn over: lật.")),
], """• from morning to night. • make it hard to V. • near. • unless. • turn down.""",
"""Tiếng ồn cũng là một loại ô nhiễm, dù chúng ta không nhìn thấy. Ở thành phố lớn, người ta nghe tiếng xe cộ, tiếng xây dựng và nhạc to từ sáng {1} đến đêm. Bác sĩ nói quá nhiều tiếng ồn có thể {2} khiến khó ngủ, và người ngủ không ngon thường mệt và cáu kỉnh ngày hôm sau. Trẻ em học {3} gần đường phố ồn ào có thể thấy đọc bài khó hơn.

Có vài cách đơn giản để giúp. Tài xế không nên bấm còi {4} trừ khi cần thiết. Trường học có thể trồng những hàng cây giữa lớp học và đường, vì lá cây cản bớt âm thanh. Ở nhà, chúng ta có thể {5} vặn nhỏ ti-vi khi hàng xóm nghỉ ngơi. Một nơi yên tĩnh tốt cho cả tai lẫn tâm trí.""")

reading = ("""Six hundred years ago, books in Europe were copied by hand. A single book could take a year to finish, so only kings, churches and very rich families owned any. Most people never learnt to read, because there was nothing for them to read.

In the 1440s a German called Johannes Gutenberg changed this. He made small metal letters that could be moved around, covered with ink and used again and again. His machine could print hundreds of pages in one day. Books quickly became cheaper, more people learnt to read, and new ideas travelled from town to town.

Something similar has happened with computers. In the 1950s one computer filled a whole room, and only big companies could buy one. Today a phone that fits in your pocket can do far more. Farmers use it to check the weather, and students use it to look up words. Both books and phones show us the same thing: when something useful becomes cheap and small, it soon belongs to everybody.""", [
 ask("Why did only a few people own books before the 1440s?", "Books took a long time to make.|Books were very small.|People did not like reading.|Books were printed badly.", "Tìm lí do ở đoạn 1.", "Đoạn 1: A single book could take a year to finish.", ("Bài không nói vậy.", "Họ không có gì để đọc, không phải không thích.", "Khi đó sách chép tay, chưa in."), "Vì sao trước những năm 1440 ít người có sách? – Vì làm một cuốn mất rất lâu."),
 ask("What was special about Gutenberg's metal letters?", "They could be used many times.|They were made of wood.|They were written by hand.|They could be read in the dark.", "Tìm metal letters ở đoạn 2.", "Đoạn 2: used again and again.", ("Chúng làm bằng kim loại.", "Chúng dùng để in.", "Bài không nói vậy."), "Chữ kim loại của Gutenberg có gì đặc biệt? – Dùng được nhiều lần."),
 ask("What were computers like in the 1950s?", "Very large and expensive|Cheap but slow|Small enough for a pocket|Used mostly by farmers", "Tìm In the 1950s ở đoạn 3.", "Đoạn 3: filled a whole room, only big companies could buy one.", ("Trái với chỉ công ty lớn mua được.", "Đó là điện thoại ngày nay.", "Nông dân dùng điện thoại ngày nay."), "Máy tính những năm 1950 thế nào? – Rất to và đắt."),
 ask("How do farmers use their phones, according to the passage?", "To find out about the weather|To sell vegetables|To look up words|To print pages", "Tìm Farmers ở đoạn 3.", "Đoạn 3: Farmers use it to check the weather.", ("Bài không nói vậy.", "Đó là học sinh.", "Đó là máy in."), "Theo bài, nông dân dùng điện thoại làm gì? – Xem thời tiết."),
 ask("What do books and computers have in common?", "At first very few people could own them.|They were invented in Germany.|They need electricity.|They were first used in schools.", "So sánh hai câu chuyện trong bài.", "Ban đầu chỉ nhà giàu có sách; chỉ công ty lớn có máy tính.", ("Chỉ máy in là của người Đức.", "Sách không cần điện.", "Bài không nói vậy."), "Sách và máy tính có điểm gì chung? – Lúc đầu rất ít người có được."),
], """Bài đọc so sánh sách in và máy tính: lúc đầu hiếm và đắt, sau đó rẻ và phổ biến.""",
"""Sáu trăm năm trước, sách ở châu Âu được chép tay. Chỉ một cuốn sách có thể mất một năm mới xong, nên chỉ có vua, nhà thờ và những gia đình rất giàu mới có sách. Hầu hết mọi người không bao giờ học đọc, vì chẳng có gì cho họ đọc.

Vào những năm 1440, một người Đức tên là Johannes Gutenberg đã thay đổi điều này. Ông làm ra những chữ cái nhỏ bằng kim loại có thể di chuyển, bôi mực và dùng đi dùng lại. Máy của ông có thể in hàng trăm trang một ngày. Sách nhanh chóng rẻ hơn, nhiều người học đọc hơn, và những ý tưởng mới đi từ thành phố này sang thành phố khác.

Điều tương tự đã xảy ra với máy tính. Vào những năm 1950, một chiếc máy tính chiếm cả căn phòng, và chỉ công ty lớn mới mua được. Ngày nay một chiếc điện thoại bỏ vừa túi có thể làm được nhiều hơn hẳn. Nông dân dùng nó để xem thời tiết, học sinh dùng nó để tra từ. Cả sách và điện thoại cho ta thấy cùng một điều: khi thứ gì hữu ích trở nên rẻ và nhỏ, nó sẽ sớm thuộc về tất cả mọi người.""")

rws = (
 rw("People say that seven is a lucky number.", "Seven is", "said to be a lucky number", "S + is said to + V.", "People say that seven is … → is said to be.", "Người ta nói bảy là con số may mắn."),
 rw("“What time does the last bus leave?” I asked the driver.", "I asked the driver", "what time the last bus {left|leaves}", "Hỏi gián tiếp: từ để hỏi + S + V lùi thì.", "does … leave → left.", "Tôi hỏi tài xế chuyến xe buýt cuối chạy lúc mấy giờ."),
 rw("The box was too heavy for me to carry.", "The box was so", "heavy that I {could not|couldn't} carry it", "too … for sb to V = so … that sb couldn't V.", "Thêm it sau carry.", "Cái hộp nặng đến mức tôi không mang nổi."),
 rw("This is the first time Hoa has ridden a horse.", "Hoa has", "never ridden a horse before", "This is the first time + have V3 = have never V3 before.", "the first time → never … before.", "Trước giờ Hoa chưa từng cưỡi ngựa."),
 rw("She prefers making cakes to buying them.", "She likes", "making cakes {more than|better than} buying them || to make cakes {more than|better than} to buy them", "prefer A to B = like A more/better than B.", "prefers making → likes making … more than.", "Cô ấy thích tự làm bánh hơn mua bánh."),
 """• is said to be. • asked what time + S + V. • so … that couldn't. • have never … before. • prefer A to B = like A more than B.""")

cues = (
 cu("The police / find / the lost child / two hours ago.", "The police found the lost child two hours ago", "ago → quá khứ đơn: find → found.", "found … two hours ago.", "Cảnh sát đã tìm thấy đứa trẻ bị lạc hai giờ trước."),
 cu("My uncle / write / articles / a local newspaper.", "My uncle {writes|wrote} articles for a local newspaper || My uncle writes articles in a local newspaper || My uncle {is writing|has written|has been writing} articles for a local newspaper", "write for a newspaper: viết cho báo.", "writes articles for.", "Chú tôi viết bài cho một tờ báo địa phương."),
 cu("Hoa's flat / big enough / a family / four people.", "Hoa's flat {is|was} big enough for a family of four people", "adj + enough + for; a family of + số.", "is big enough for a family of.", "Căn hộ của Hoa đủ rộng cho gia đình bốn người."),
 cu("You / must / protect / your eyes / while / you / work / a computer.", "You must protect your eyes while you {are working|'re working|work} {on|with|at} a computer", "must + V; while + hiện tại tiếp diễn.", "while you are working on a computer.", "Bạn phải bảo vệ mắt khi làm việc với máy tính."),
 cu("Lan / not go out / until / she / finish / her homework.", "Lan {will not|won't} go out until she {finishes|has finished} her homework || Lan {did not|didn't} go out until she {finished|had finished} her homework || Lan {does not|doesn't} go out until she {finishes|has finished} her homework", "until + hiện tại đơn khi nói về tương lai.", "won't go out until she finishes.", "Lan sẽ không ra ngoài cho đến khi làm xong bài tập."),
 """• found … ago. • write for a newspaper. • big enough for. • while + are V-ing. • won't … until + hiện tại đơn.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
