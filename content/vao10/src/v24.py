from kit10 import *
seed(24)

phon = ([
 p("spec**i**al|ˈspeʃl|âm câm|đặc biệt", "p**i**ano|piˈænəʊ|i|đàn piano", "rad**i**o|ˈreɪdiəʊ|i|đài phát thanh", "per**i**od|ˈpɪəriəd|i|giai đoạn"),
 p("suppl**y**|səˈplaɪ|aɪ|cung cấp", "m**y**stery|ˈmɪstəri|ɪ|điều bí ẩn", "t**y**pical|ˈtɪpɪkl|ɪ|tiêu biểu", "g**y**m|dʒɪm|ɪ|phòng tập"),
 p("nor**th**ern|ˈnɔːðən|ð|thuộc phía bắc", "me**th**od|ˈmeθəd|θ|phương pháp", "tee**th**|tiːθ|θ|răng", "**th**irteen|ˌθɜːˈtiːn|θ|mười ba"),
 p("w**a**ll|wɔːl|ɔː|bức tường", "h**a**ppen|ˈhæpən|æ|xảy ra", "p**a**ck|pæk|æ|đóng gói", "st**a**ndard|ˈstændəd|æ|tiêu chuẩn"),
 p("gam**es**|ɡeɪmz|z|trò chơi", "brush**es**|ˈbrʌʃɪz|ɪz|chải", "danc**es**|ˈdɑːnsɪz|ɪz|điệu nhảy", "chang**es**|ˈtʃeɪndʒɪz|ɪz|thay đổi"),
], """• i trong special, precious không đọc thành âm riêng (ci đọc /ʃ/); trong radio, period đọc /i/.
• y cuối supply, reply đọc /aɪ/; giữa từ gym, typical đọc /ɪ/. • th trong northern đọc /ð/ dù north đọc /θ/.
• a trước ll đọc /ɔː/. • -es đọc /ɪz/ sau /ʃ, s, dʒ/; games tận cùng âm /m/ → /z/.""")

mcq = ([
 mc(V, "You have been working since six o'clock. Sit down and have a ___.", "rest|business|conversation with|sleepy", "have a rest: nghỉ ngơi.", "Làm việc từ sáu giờ → nghỉ một lát.", ("Không nói have a business với nghĩa này.", "Thừa with, thiếu người nói chuyện cùng.", "sleepy là tính từ, không đi với have a."), "Bạn làm việc từ sáu giờ rồi. Ngồi xuống nghỉ đi."),
 mc(V, "Foreign visitors are often ___ by the colours of Bac Ha market.", "impressed|worried|expected|forgotten", "be impressed by: ấn tượng bởi.", "impressed by the colours.", ("worried about: lo lắng về.", "expected: được mong đợi, không hợp nghĩa.", "forgotten: bị quên, không hợp nghĩa."), "Du khách nước ngoài thường ấn tượng với sắc màu chợ Bắc Hà.", ["impressed by|ɪmˈprest baɪ|ấn tượng bởi"]),
 mc(V, "This website gives you the ___ football results every minute.", "latest|later|lately|late", "latest: mới nhất.", "Kết quả cập nhật từng phút → mới nhất.", ("later: muộn hơn, sau này.", "lately (trạng từ): gần đây.", "late: muộn."), "Trang web này cập nhật kết quả bóng đá mới nhất từng phút."),
 mc(V, "My grandparents are fond ___ listening to old songs on the radio.", "of|with|in|for", "be fond of + V-ing: thích.", "Cụm cố định fond of.", ("pleased with, không phải fond with.", "interested in, không phải fond in.", "Không nói fond for."), "Ông bà tôi thích nghe những bài hát cũ trên đài."),
 mc(G, "When I was in primary school, my mother ___ me to school every day.", "took|takes|has taken|will take", "Thói quen trong quá khứ: quá khứ đơn.", "When I was in primary school → took.", ("Sai thì.", "Hiện tại hoàn thành không đi với mốc quá khứ.", "Sai thì."), "Hồi tôi học tiểu học, ngày nào mẹ cũng đưa tôi đến trường."),
 mc(G, "Can you say this sentence ___ French?", "in|by|with|on", "in + tên ngôn ngữ.", "in French: bằng tiếng Pháp.", ("Không nói by French.", "Không nói with French.", "Không nói on French."), "Bạn nói câu này bằng tiếng Pháp được không?"),
 mc(G, "The new student asked me how many teachers ___ in our school.", "there were|were there|are there|there is", "Câu hỏi gián tiếp: không đảo ngữ, lùi thì.", "“How many teachers are there?” → how many teachers there were.", ("Sai vì đảo ngữ.", "Sai vì đảo ngữ và chưa lùi thì.", "Sai thì và sai số."), "Học sinh mới hỏi tôi trường có bao nhiêu giáo viên."),
 mc(C, "Mai: “How often does your family eat out?” – Nam: “___”", "Once a month.|At a restaurant.|For two hours.|By car.", "How often …? hỏi tần suất.", "Once a month: mỗi tháng một lần.", ("Trả lời câu hỏi Where …?", "Trả lời câu hỏi How long …?", "Trả lời câu hỏi How …? (phương tiện)."), "Mai: “Nhà bạn bao lâu đi ăn ngoài một lần?” – Nam: “Mỗi tháng một lần.”"),
 mc(G, "Last summer we visited Hoi An, ___.", "which is a very old town|that is a very old town|where is a very old town|it is a very old town", "Mệnh đề quan hệ có dấu phẩy: which làm chủ ngữ, không dùng that.", "Hoi An, which is a very old town.", ("that không dùng sau dấu phẩy.", "where không làm chủ ngữ của is.", "Hai mệnh đề không có từ nối."), "Mùa hè năm ngoái chúng tôi đến Hội An, một phố cổ lâu đời."),
 mc(G, "I'd like to join the art club ___.", "and my sister would too|and my sister would either|but my sister would too|and my sister doesn't too", "too dùng ở cuối câu khẳng định, đồng tình.", "and my sister would (like to join) too.", ("either dùng trong câu phủ định.", "but nêu ý trái ngược, không hợp với too.", "too không dùng trong câu phủ định."), "Tôi muốn tham gia câu lạc bộ mĩ thuật và chị tôi cũng vậy."),
], """• have a rest. • impressed by. • latest: mới nhất. • fond of. • thói quen quá khứ: quá khứ đơn. • in + ngôn ngữ. • how many … there were. • How often → Once a month. • which sau dấu phẩy. • too/either.""")

wfs = ([
 fw("A small torch is very ___ when there is no electricity. (USE)", "useful", "use → useful (tính từ): có ích.", "is very + tính từ → useful.", "Một chiếc đèn pin nhỏ rất có ích khi mất điện.", ["useful|ˈjuːsfl|có ích"]),
 fw("Everyone stood up to welcome the ___ of the President. (ARRIVE)", "arrival", "arrive → arrival (danh từ): sự đến nơi.", "the + danh từ + of → arrival.", "Mọi người đứng dậy chào đón Chủ tịch nước đến.", ["arrival|əˈraɪvl|sự đến nơi"]),
 fw("Brushing your teeth should be part of your ___ life. (DAY)", "daily", "day → daily (tính từ): hằng ngày.", "your + tính từ + life → daily.", "Đánh răng nên là một phần trong cuộc sống hằng ngày của bạn.", ["daily|ˈdeɪli|hằng ngày"]),
 fw("I hadn't seen my uncle for ten years, but I ___ him at once. (RECOGNITION)", "recognised|recognized", "recognition → recognise (động từ): nhận ra.", "Chủ ngữ I + động từ quá khứ → recognised.", "Mười năm tôi không gặp chú, nhưng tôi nhận ra chú ngay.", ["recognise|ˈrekəɡnaɪz|nhận ra"]),
 fw("These old shoes are more ___ than my new ones. (COMFORT)", "comfortable", "comfort → comfortable (tính từ): thoải mái.", "are more + tính từ + than → comfortable.", "Đôi giày cũ này thoải mái hơn đôi mới của tôi.", ["comfortable|ˈkʌmftəbl|thoải mái"]),
], """• useful. • the arrival of. • daily life. • I + động từ quá khứ. • more + tính từ + than.""")

cl = ("""Every Sunday morning, Mrs Van and a group of volunteers meet in a small kitchen near the hospital. They want to make the patients and their families feel {1} by giving them a hot meal. Mrs Van gives the instructions, and the volunteers are divided {2} three teams.

The first team washes and cuts the vegetables. The second cooks the rice and the meat. The third team {3} to put the food into boxes and carry it to the hospital. The empty boxes are {4} later, washed and used again, so nothing is wasted.

Everybody must wear a hat and gloves, and nobody eats until the last box has been given out. The work is hot and tiring, but the volunteers are {5} to come back every week. “When a patient smiles at me,” says a student called Bao, “I forget that I got up at five.”""", [
 ("happy|happily|happiness|happen", "feel + tính từ.", "feel happy.", ("happily là trạng từ.", "happiness là danh từ.", "happen: xảy ra.")),
 ("into|onto|up|at", "divide … into: chia thành.", "divided into three teams.", ("onto: lên trên bề mặt.", "Không nói divided up three teams.", "Không nói divided at.")),
 ("has|have|is having|must", "have to + V; chủ ngữ số ít The third team.", "The third team has to put.", ("The third team là số ít trong đoạn này (washes, cooks).", "Không dùng tiếp diễn cho have to ở đây.", "must + V, không có to.")),
 ("collected|chosen|elected|corrected", "collect: thu gom.", "Hộp rỗng được thu gom, rửa và dùng lại.", ("choose: lựa chọn.", "elect: bầu chọn.", "correct: sửa lỗi.")),
 ("willing|bored|difficult|afraid", "be willing to V: sẵn lòng.", "but: mệt nhưng vẫn sẵn lòng quay lại.", ("bored: chán, trái ý.", "difficult không tả thái độ của người ở đây.", "afraid: sợ, trái ý.")),
], """• feel + tính từ. • divide into. • has to V. • collect. • be willing to V.""",
"""Sáng Chủ nhật hằng tuần, bà Vân và một nhóm tình nguyện viên gặp nhau trong căn bếp nhỏ gần bệnh viện. Họ muốn làm cho bệnh nhân và người nhà thấy {1} vui bằng cách tặng họ một bữa ăn nóng. Bà Vân hướng dẫn, và các tình nguyện viên được chia {2} thành ba đội.

Đội thứ nhất rửa và thái rau. Đội thứ hai nấu cơm và thịt. Đội thứ ba {3} phải xếp thức ăn vào hộp và mang đến bệnh viện. Những chiếc hộp rỗng sau đó được {4} thu gom, rửa sạch và dùng lại, nên không có gì bị lãng phí.

Ai cũng phải đội mũ và đeo găng tay, và không ai ăn cho đến khi hộp cuối cùng được phát xong. Công việc nóng và mệt, nhưng các tình nguyện viên {5} sẵn lòng quay lại mỗi tuần. “Khi một bệnh nhân mỉm cười với em,” một học sinh tên Bảo nói, “em quên mất là mình dậy từ năm giờ.”""")

reading = ("""Walking is the easiest way to keep fit. It is free, it is safe for people of almost any age, and you do not need any special equipment except a comfortable pair of shoes. Doctors say that thirty minutes of fast walking a day, five days a week, is enough to keep your heart healthy. If you are too busy, you can divide the time into three short walks of ten minutes.

Walking is good for the mind as well. After a walk, people often feel calmer and find it easier to fall asleep. Some writers say that their best ideas come to them when they are walking, not when they are sitting at a desk.

You can make walking a habit without changing your life very much. Get off the bus one stop early, use the stairs instead of the lift, or walk to the market. If you find it boring to walk alone, invite a friend, or join a walking group. Those who love adventure can go hiking in the hills at weekends. But be careful on busy streets: do not listen to loud music, and wear bright clothes when it is dark.""", [
 ask("According to the passage, people who are very busy can ___.", "take three short walks a day|walk only at weekends|stop walking|walk for five minutes a week", "Đọc câu cuối đoạn 1.", "Đoạn 1: divide the time into three short walks of ten minutes.", ("Đi bộ đường dài cuối tuần dành cho người thích mạo hiểm.", "Trái với bài.", "Bài khuyên 30 phút mỗi ngày, năm ngày một tuần."), "Người rất bận có thể đi bộ ba lần ngắn mỗi ngày."),
 ask("What special thing do you need for walking?", "Comfortable shoes.|A gym card.|A bicycle.|A pair of gloves.", "Tìm từ equipment ở đoạn 1.", "Đoạn 1: except a comfortable pair of shoes.", ("Đi bộ không cần phòng tập.", "Bài không nhắc xe đạp.", "Bài không nhắc găng tay."), "Đi bộ cần gì? – Một đôi giày thoải mái."),
 ask("Which statement is TRUE according to the passage?", "Walking can help you sleep better.|Walking is only for young people.|You must walk alone.|Walking costs a lot of money.", "Đối chiếu từng phương án với bài.", "Đoạn 2: find it easier to fall asleep.", ("An toàn cho hầu hết mọi lứa tuổi.", "Đoạn 3: invite a friend.", "Đoạn 1: It is free."), "Điều nào đúng theo bài đọc? – Đi bộ có thể giúp bạn ngủ ngon hơn."),
 ask("The word “habit” in the third paragraph means something that you ___.", "do regularly|buy cheaply|forget quickly|do only once", "habit: thói quen.", "Thói quen là việc làm đều đặn.", ("Không liên quan đến mua bán.", "Không phải nghĩa của habit.", "Trái nghĩa với thói quen."), "Từ “habit” chỉ việc bạn làm đều đặn."),
 ask("Why should people not listen to loud music when they walk on busy streets?", "It can be dangerous.|It is boring.|It is too expensive.|It makes them walk slowly.", "Đọc câu cuối bài.", "Câu cuối: But be careful on busy streets → vì lí do an toàn.", ("Bài không nói nhạc nhàm chán.", "Bài không nói về giá.", "Bài không nói vậy."), "Vì sao không nên nghe nhạc to khi đi bộ trên phố đông? – Vì có thể nguy hiểm."),
], """Bài đọc nêu lợi ích của đi bộ cho cơ thể, tinh thần và cách tạo thói quen. Câu hỏi TRUE: ba phương án còn lại trái với bài.""",
"""Đi bộ là cách dễ nhất để giữ dáng, khỏe mạnh. Nó miễn phí, an toàn với hầu hết mọi lứa tuổi, và bạn không cần dụng cụ đặc biệt nào ngoài một đôi giày thoải mái. Bác sĩ nói đi bộ nhanh ba mươi phút mỗi ngày, năm ngày một tuần, là đủ để giữ cho trái tim khỏe mạnh. Nếu quá bận, bạn có thể chia thành ba lần đi bộ ngắn, mỗi lần mười phút.

Đi bộ cũng tốt cho tinh thần. Sau khi đi bộ, người ta thường thấy bình tĩnh hơn và dễ ngủ hơn. Một số nhà văn nói những ý tưởng hay nhất đến với họ khi đang đi bộ, chứ không phải khi ngồi ở bàn.

Bạn có thể tạo thói quen đi bộ mà không cần thay đổi cuộc sống nhiều. Hãy xuống xe buýt sớm một bến, đi cầu thang bộ thay vì thang máy, hoặc đi bộ đi chợ. Nếu thấy đi một mình chán, hãy rủ bạn, hoặc tham gia nhóm đi bộ. Người thích phiêu lưu có thể leo đồi vào cuối tuần. Nhưng hãy cẩn thận trên phố đông: đừng nghe nhạc to, và mặc quần áo sáng màu khi trời tối.""")

rws = ([
 rw("“When did you move to this town?” the policeman asked us.", "The policeman asked", "{|us }when we {had moved|moved} to {that|this|the} town", "Câu hỏi gián tiếp: quá khứ đơn → quá khứ hoàn thành.", "did you move → we had moved.", "Chú công an hỏi chúng tôi chuyển đến thị trấn này khi nào."),
 rw("I find history lessons boring.", "I am", "bored {with|by|of} history lessons || not interested in history lessons || not keen on history lessons", "find something boring = be bored with something.", "boring (vật) → bored (người).", "Tôi thấy các tiết lịch sử nhàm chán."),
 rw("The head teacher praised our class yesterday.", "Our class", "was praised {|by the head teacher }yesterday || was praised yesterday by the head teacher", "Bị động quá khứ đơn: was + V3.", "praised → was praised.", "Hôm qua lớp tôi được thầy hiệu trưởng khen."),
 rw("We need three days to walk to the top of the mountain.", "It takes", "us {three|3} days to walk to the top of the mountain", "It takes + sb + thời gian + to V.", "We need three days → It takes us three days.", "Chúng tôi mất ba ngày để đi bộ lên đỉnh núi."),
 rw("Linh started wearing glasses when she was ten.", "Linh has", "{worn|been wearing} glasses since {she was|the age of} {ten|10}", "started + V-ing + when = has + V3 + since.", "started wearing when → has worn since.", "Linh đeo kính từ khi mười tuổi."),
], """• câu hỏi gián tiếp với when. • bored with. • was praised. • It takes sb. • has V3 since.""")

cues = ([
 cu("The teacher / tell / the boys / not / throw / stones / the pond.", "The teacher {told|tells} the boys not to throw stones {into|in} the pond", "tell somebody not to V; throw into.", "told the boys not to throw.", "Cô giáo bảo các cậu bé không ném đá xuống ao."),
 cu("Rice / account for / a large part / our daily / meals.", "Rice accounts for a large part of our daily meals", "account for: chiếm; a large part of.", "accounts for a large part of.", "Cơm chiếm phần lớn trong bữa ăn hằng ngày của chúng ta."),
 cu("My aunt's family / run / this restaurant / since / 2015.", "My aunt's family {has|have} {run|been running} this restaurant since 2015", "since + năm → hiện tại hoàn thành.", "has run … since 2015.", "Gia đình cô tôi mở nhà hàng này từ năm 2015."),
 cu("He / be / give / a pair / football boots / his tenth birthday.", "He was given a pair of football boots {on|for} his {tenth|10th} birthday", "Bị động quá khứ đơn: was given; a pair of.", "was given a pair of … on.", "Cậu ấy được tặng một đôi giày đá bóng vào sinh nhật lần thứ mười."),
 cu("At eight o'clock / last night, / we / be / do / our homework.", "At eight o'clock last night, we were doing our homework || At eight o'clock last night, we were all doing our homework", "Một giờ cụ thể trong quá khứ → quá khứ tiếp diễn.", "were doing.", "Tám giờ tối qua chúng tôi đang làm bài tập."),
], """• tell sb not to V. • account for. • has run since. • was given a pair of. • quá khứ tiếp diễn.""")

build(24, Y21, phon, mcq, wfs, cl, reading, rws, cues)
