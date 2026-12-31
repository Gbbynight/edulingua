from kit10 import *
seed(29)

phon = ([
 p("brush**ed**|brʌʃt|t|đã chải", "start**ed**|ˈstɑːtɪd|ɪd|đã bắt đầu", "land**ed**|ˈlændɪd|ɪd|đã hạ cánh", "invit**ed**|ɪnˈvaɪtɪd|ɪd|đã mời"),
 p("arrive**s**|əˈraɪvz|z|đến nơi", "help**s**|helps|s|giúp", "want**s**|wɒnts|s|muốn", "look**s**|lʊks|s|nhìn"),
 p("**a**ny|ˈeni|e|bất kì", "h**a**nd|hænd|æ|bàn tay", "f**a**ctory|ˈfæktəri|æ|nhà máy", "tr**a**ffic|ˈtræfɪk|æ|giao thông"),
 p("m**u**sic|ˈmjuːzɪk|juː|âm nhạc", "s**u**nny|ˈsʌni|ʌ|có nắng", "n**u**mber|ˈnʌmbə|ʌ|số", "l**u**nch|lʌntʃ|ʌ|bữa trưa"),
 p("na**t**ional|ˈnæʃnəl|ʃ|thuộc quốc gia", "na**t**ure|ˈneɪtʃə|tʃ|thiên nhiên", "fu**t**ure|ˈfjuːtʃə|tʃ|tương lai", "pic**t**ure|ˈpɪktʃə|tʃ|bức tranh"),
], """• -ed đọc /ɪd/ sau /t, d/; brushed tận cùng /ʃ/ → /t/. • -s đọc /s/ sau /p, t, k/; arrives tận cùng /v/ → /z/.
• a trong any đọc /e/; trong hand, factory, traffic đọc /æ/. • u trong music đọc /juː/; trong sunny, number, lunch đọc /ʌ/.
• t trong -tional đọc /ʃ/; trong -ture đọc /tʃ/.""")

mcq = ([
 mc(G, "Two new classrooms ___ built since September.", "have been|are|were|will be", "Bị động hiện tại hoàn thành: have been + V3; since.", "since September → have been built.", ("since không đi với hiện tại đơn.", "since không đi với quá khứ đơn.", "since không đi với tương lai."), "Hai phòng học mới đã được xây từ tháng Chín."),
 mc(G, "Hung missed the bus ___ his alarm clock didn't ring.", "because|so|but|although", "because + lí do.", "Đồng hồ không reo là lí do → because.", ("so nêu kết quả.", "but nêu ý trái ngược.", "although: mặc dù, sai nghĩa."), "Hùng lỡ xe buýt vì đồng hồ báo thức không reo."),
 mc(G, "If you ___ the plants every day, they will grow faster.", "water|watered|will water|had watered", "Điều kiện loại 1: If + hiện tại đơn, will + V.", "will grow → water.", ("watered dùng trong câu loại 2.", "Không dùng will sau if.", "had watered dùng trong câu loại 3."), "Nếu bạn tưới cây hằng ngày, chúng sẽ lớn nhanh hơn."),
 mc(G, "We are going to have a party ___ New Year's Day.", "on|in|at|by", "on + ngày cụ thể.", "New Year's Day → on.", ("in + tháng, năm.", "at + giờ.", "by: trước lúc, không hợp nghĩa."), "Chúng tôi sẽ tổ chức tiệc vào ngày đầu năm mới."),
 mc(G, "My sister was having a shower when the lights ___ out.", "went|were going|go|have gone", "Quá khứ tiếp diễn + when + quá khứ đơn.", "Hành động xen vào → went out.", ("Hành động xen vào dùng quá khứ đơn.", "Sai thì.", "Hiện tại hoàn thành không hợp với when kể chuyện quá khứ."), "Chị tôi đang tắm thì mất điện."),
 mc(G, "The nurses ___ work in this hospital are very friendly.", "who|which|whom|whose", "who thay cho người, làm chủ ngữ.", "The nurses … work → who.", ("which thay cho vật.", "whom làm tân ngữ.", "whose + danh từ."), "Các y tá làm việc ở bệnh viện này rất thân thiện."),
 mc(V, "I listened to the weather ___ before I packed my bag.", "forecast|programme of|station|warning of", "weather forecast: dự báo thời tiết.", "Danh từ ghép weather forecast.", ("Sai cấu trúc.", "weather station: trạm khí tượng, không nghe được.", "Sai cấu trúc."), "Tôi nghe dự báo thời tiết trước khi xếp đồ vào túi.", ["weather forecast|ˈweðə fɔːkɑːst|dự báo thời tiết"]),
 mc(G, "Let's take some photos of the bridge, ___?", "shall we|do we|don't we|will you", "Câu đuôi của Let's là shall we.", "Let's … → shall we?", ("Let's không dùng do we.", "Let's không dùng don't we.", "will you dùng sau câu mệnh lệnh."), "Chúng mình chụp vài tấm ảnh cây cầu nhé?"),
 mc(V, "The headmaster made a short speech at the opening ___.", "ceremony|competition|information|decoration", "opening ceremony: lễ khai mạc, khai giảng.", "Bài phát biểu ở lễ khai giảng → ceremony.", ("competition: cuộc thi; không nói opening competition.", "information: thông tin.", "decoration: đồ trang trí."), "Thầy hiệu trưởng phát biểu ngắn trong lễ khai giảng.", ["ceremony|ˈserəməni|buổi lễ"]),
 mc(C, "Phong: “Good luck with your exam tomorrow!” – Trang: “___”", "Thank you.|You're welcome.|Congratulations!|Never mind.", "Đáp lại lời chúc may mắn: Thank you.", "Được chúc → cảm ơn.", ("Đáp lại lời cảm ơn.", "Dùng khi chúc mừng thành công của người khác.", "Dùng khi an ủi hoặc đáp lại lời xin lỗi."), "Phong: “Chúc cậu mai thi tốt!” – Trang: “Cảm ơn cậu.”"),
], """• have been + V3. • because. • If + hiện tại đơn. • on + ngày. • was V-ing when + V2. • who. • weather forecast. • Let's …, shall we? • opening ceremony. • Thank you.""")

wfs = ([
 fw("There is a big ___ between living in the city and living in the country. (DIFFER)", "difference", "differ → difference (danh từ): sự khác biệt.", "a big + danh từ → difference.", "Có sự khác biệt lớn giữa sống ở thành phố và ở nông thôn.", ["difference|ˈdɪfrəns|sự khác biệt"]),
 fw("The teacher says my writing shows great ___. (IMPROVE)", "improvement", "improve → improvement (danh từ): sự tiến bộ.", "great + danh từ → improvement.", "Cô giáo nói bài viết của tôi tiến bộ nhiều.", ["improvement|ɪmˈpruːvmənt|sự tiến bộ"]),
 fw("Visiting a museum can be both fun and ___. (EDUCATE)", "educational", "educate → educational (tính từ): mang tính giáo dục.", "be + both fun and + tính từ → educational.", "Đi bảo tàng có thể vừa vui vừa bổ ích.", ["educational|ˌedʒuˈkeɪʃənl|mang tính giáo dục"]),
 fw("This medicine is very ___ against headaches. (EFFECT)", "effective", "effect → effective (tính từ): hiệu quả.", "is very + tính từ → effective.", "Thuốc này trị đau đầu rất hiệu quả.", ["effective|ɪˈfektɪv|hiệu quả"]),
 fw("You should have your teeth checked ___. (REGULAR)", "regularly", "regular → regularly (trạng từ): thường xuyên.", "Bổ nghĩa cho checked → trạng từ.", "Bạn nên đi khám răng thường xuyên.", ["regularly|ˈreɡjələli|thường xuyên"]),
], """• -ence, -ment tạo danh từ. • -al, -ive tạo tính từ. • -ly tạo trạng từ.""")

cl = ("""Last summer, my family went to Mui Ne for four days. It often rains heavily {1} the summer there, so my mother packed four raincoats. My father, who always prides {2} on his driving, wanted to go by car.

It took us five hours to get there. We stayed in a small guest house near the beach. On the first evening, the owner asked, “Would you mind {3} your shoes outside? The sand gets everywhere!” We laughed, and soon we became friends with his family.

We got up at half past four on Saturday morning to watch the sun rise over the white sand dunes. It was so beautiful {4} nobody said a word. On the last day, we helped the fishermen pull in their nets, and they gave us a bag of fresh squid.

We {5} home on Sunday evening, tired but happy. We never used the raincoats.""", [
 ("in|on|at|from", "in + mùa: in the summer.", "rains in the summer.", ("on + ngày.", "at + giờ.", "from cần nêu cả mốc kết thúc.")),
 ("himself|him|his|he", "pride oneself on: tự hào về.", "Chủ ngữ who = my father → himself.", ("Cần đại từ phản thân.", "Tính từ sở hữu cần danh từ theo sau.", "Đại từ chủ ngữ không đứng sau động từ.")),
 ("leaving|to leave|leave|left", "Would you mind + V-ing?", "mind leaving.", ("mind không đi với to V.", "Thiếu -ing.", "Sai dạng.")),
 ("that|as|than|so", "so + tính từ + that: quá … đến nỗi.", "so beautiful that.", ("so … as dùng trong so sánh.", "than đi với so sánh hơn.", "Đã có so trước tính từ.")),
 ("arrived|arrived at|reached to|got to", "arrive home: về đến nhà (không có giới từ).", "arrived home.", ("Trước home không dùng at sau arrive.", "reach không đi với to.", "Trước home không dùng to.")),
], """• in the summer. • pride oneself on. • Would you mind + V-ing. • so … that. • arrive home.""",
"""Mùa hè năm ngoái, gia đình tôi đi Mũi Né bốn ngày. Ở đó {1} vào mùa hè thường mưa to, nên mẹ tôi xếp bốn chiếc áo mưa. Bố tôi, người luôn {2} tự hào về tài lái xe của mình, muốn đi bằng ô tô.

Chúng tôi mất năm tiếng để đến nơi. Chúng tôi ở trong một nhà nghỉ nhỏ gần biển. Tối đầu tiên, chủ nhà hỏi: “Anh chị vui lòng {3} để giày bên ngoài nhé? Cát vào khắp nơi đấy!” Chúng tôi cười, và chẳng bao lâu đã kết bạn với gia đình ông.

Sáng thứ Bảy, chúng tôi dậy lúc bốn rưỡi để ngắm mặt trời mọc trên đồi cát trắng. Cảnh đẹp {4} đến nỗi không ai nói lời nào. Ngày cuối, chúng tôi giúp ngư dân kéo lưới, và họ cho chúng tôi một túi mực tươi.

Chúng tôi {5} về đến nhà tối Chủ nhật, mệt nhưng vui. Chúng tôi chẳng dùng đến áo mưa lần nào.""")

reading = ("""Hans Christian Andersen was one of the greatest storytellers in the world. He was born in 1805 in Odense, a town in Denmark. His father was a poor shoemaker, but he loved books and often read to his son in the evenings. He also made him a small toy theatre.

When Hans was eleven, his father died and the family became even poorer. At fourteen, he left home for Copenhagen, the capital. He hoped to become a singer or an actor, but when his voice changed, he lost his place at the theatre. Luckily, one of the directors believed in him and helped him to go back to school. The other pupils were much younger, and he was very unhappy there.

Andersen began to write poems, plays and travel books. In 1835 he published his first fairy tales for children. He wrote more than 150 of them, including “The Little Mermaid” and “The Ugly Duckling”. Many people think that the second story is about Andersen himself: a strange-looking child who grew up to be admired by everyone.

He died in 1875, but his tales have been translated into more than a hundred languages. His birthday, 2 April, is now International Children's Book Day.""", [
 ask("What was Andersen's father?", "A shoemaker|A teacher|An actor|A theatre director", "Tìm từ father ở đoạn 1.", "Đoạn 1: His father was a poor shoemaker.", ("Bài không nói vậy.", "Andersen mới là người muốn làm diễn viên.", "Giám đốc nhà hát là người giúp Andersen."), "Bố của Andersen làm nghề gì? – Thợ đóng giày."),
 ask("How old was he when his father died?", "Eleven|Five|Fourteen|Fifteen", "Tìm his father died ở đoạn 2.", "Đoạn 2: When Hans was eleven, his father died.", ("Bài không nêu số này về tuổi ông.", "Mười bốn tuổi là lúc rời nhà.", "Bài không nêu số này."), "Khi bố mất, ông mấy tuổi? – Mười một tuổi."),
 ask("Why did he lose his place at the theatre?", "His voice changed.|He wanted to write books.|He was too old for school.|His family was poor.", "Tìm he lost his place ở đoạn 2.", "Đoạn 2: when his voice changed, he lost his place.", ("Ông viết sách sau này.", "Đây không phải lí do.", "Đúng nhưng không phải lí do."), "Vì sao ông mất chỗ ở nhà hát? – Vì vỡ giọng."),
 ask("When were his first fairy tales for children published?", "In 1835|In 1805|In 1850|In 1875", "Tìm first fairy tales ở đoạn 3.", "Đoạn 3: In 1835 he published his first fairy tales.", ("1805 là năm sinh.", "Bài không nhắc năm này.", "1875 là năm mất."), "Truyện cổ tích đầu tiên cho trẻ em xuất bản khi nào? – Năm 1835."),
 ask("Why do people think “The Ugly Duckling” is about Andersen?", "Because he was strange-looking but later admired.|Because he kept ducks as a child.|Because he was a very handsome boy.|Because he wrote it with his father.", "Tìm the second story ở đoạn 3.", "Đoạn 3: a strange-looking child who grew up to be admired by everyone.", ("Bài không nói vậy.", "Trái với bài: strange-looking.", "Bố ông đã mất từ lâu."), "Vì sao người ta nghĩ “Vịt con xấu xí” kể về chính Andersen? – Vì ông có ngoại hình lạ nhưng sau được mọi người ngưỡng mộ."),
], """Bài đọc kể tiểu sử Andersen theo thứ tự thời gian. Gạch chân mốc năm và số tuổi khi đọc để trả lời When, How old.""",
"""Hans Christian Andersen là một trong những người kể chuyện vĩ đại nhất thế giới. Ông sinh năm 1805 ở Odense, một thị trấn của Đan Mạch. Bố ông là thợ đóng giày nghèo, nhưng yêu sách và thường đọc cho con trai nghe vào buổi tối. Ông còn làm cho con một nhà hát đồ chơi nhỏ.

Khi Hans mười một tuổi, bố mất và gia đình càng nghèo hơn. Mười bốn tuổi, cậu rời nhà lên thủ đô Copenhagen. Cậu mong trở thành ca sĩ hoặc diễn viên, nhưng khi vỡ giọng, cậu mất chỗ ở nhà hát. May thay, một giám đốc nhà hát tin tưởng và giúp cậu đi học lại. Các học sinh khác nhỏ tuổi hơn nhiều, và cậu rất buồn khi học ở đó.

Andersen bắt đầu viết thơ, kịch và sách du lịch. Năm 1835, ông xuất bản những truyện cổ tích đầu tiên cho trẻ em. Ông viết hơn 150 truyện, trong đó có “Nàng tiên cá” và “Vịt con xấu xí”. Nhiều người cho rằng truyện thứ hai kể về chính Andersen: một đứa trẻ có ngoại hình lạ lớn lên được mọi người ngưỡng mộ.

Ông mất năm 1875, nhưng truyện của ông đã được dịch ra hơn một trăm thứ tiếng. Ngày sinh của ông, 2 tháng Tư, nay là Ngày Quốc tế Sách Thiếu nhi.""")

rws = ([
 rw("“Let's visit the old pagoda,” said Hoa.", "Hoa suggested", "visiting the old pagoda || {that |}we {should |}visit the old pagoda || {that |}they {should |}visit the old pagoda", "Let's … → suggested + V-ing.", "Let's visit → suggested visiting.", "Hoa gợi ý đi thăm ngôi chùa cổ."),
 rw("My brother is too short to reach the top shelf.", "My brother is not", "tall enough to reach the top shelf", "too + tính từ = not + tính từ trái nghĩa + enough.", "too short → not tall enough.", "Em tôi không đủ cao để với tới giá trên cùng."),
 rw("The last time I ate at that restaurant was two months ago.", "I haven't", "eaten at that restaurant {for|in} {two|2} months", "The last time … ago = haven't + V3 + for.", "ate … two months ago → haven't eaten … for two months.", "Hai tháng rồi tôi chưa ăn ở nhà hàng đó."),
 rw("Nobody in my class swims faster than Duc.", "Duc is", "the fastest swimmer in my class", "Nobody … faster than = the fastest.", "swims faster → the fastest swimmer.", "Đức là người bơi nhanh nhất lớp tôi."),
 rw("The question was so difficult that nobody could answer it.", "It was", "such a difficult question that nobody could answer it", "so + tính từ + that = such + a + tính từ + danh từ + that.", "so difficult → such a difficult question.", "Đó là câu hỏi khó đến mức không ai trả lời được."),
], """• suggested + V-ing. • not … enough. • haven't V3 for. • the + -est + danh từ. • such a … that.""")

cues = ([
 cu("The film / about / the old teacher / very / interesting.", "The film about the old teacher {is|was} very interesting", "Cụm about … bổ nghĩa cho danh từ, sau đó đến động từ be.", "The film about the old teacher is ….", "Bộ phim về người thầy giáo già rất hay."),
 cu("Mrs Tam / used / teach / Maths / when / she / young.", "Mrs Tam used to teach Maths when she was young", "used to + V.", "used to teach; was young.", "Hồi trẻ, bà Tâm từng dạy Toán."),
 cu("Quang / sleepy / now / because / he / watch / football / late / last night.", "Quang is sleepy now because he watched football late last night || Quang is sleepy now because he was watching football late last night", "now → is; last night → quá khứ đơn.", "is sleepy; watched.", "Giờ Quang buồn ngủ vì tối qua xem bóng đá khuya."),
 cu("My classmates / keen / play / badminton / after school.", "My classmates are {|very }keen on playing badminton after school", "be keen on + V-ing.", "are keen on playing.", "Các bạn lớp tôi thích chơi cầu lông sau giờ học."),
 cu("I / buy / this bicycle / if / I / have / enough money.", "I {would|'d} buy this bicycle if I had enough money || I {will|'ll} buy this bicycle if I have enough money", "Điều kiện loại 2: would + V … if + quá khứ đơn (loại 1 nếu có thể xảy ra).", "would buy … if I had.", "Tôi sẽ mua chiếc xe đạp này nếu có đủ tiền."),
], """• The film about … is. • used to V. • now / last night. • keen on V-ing. • điều kiện loại 2.""")

build(29, Y21, phon, mcq, wfs, cl, reading, rws, cues)
