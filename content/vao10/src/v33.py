from kit10 import *
seed(33)

phon = ([
 p("guide**s**|ɡaɪdz|z|người hướng dẫn", "lamp**s**|læmps|s|đèn", "paint**s**|peɪnts|s|sơn", "sport**s**|spɔːts|s|thể thao"),
 p("climb**ed**|klaɪmd|d|đã leo", "plant**ed**|ˈplɑːntɪd|ɪd|đã trồng", "add**ed**|ˈædɪd|ɪd|đã thêm", "rest**ed**|ˈrestɪd|ɪd|đã nghỉ"),
 p("adv**i**se|ədˈvaɪz|aɪ|khuyên", "off**i**ce|ˈɒfɪs|ɪ|văn phòng", "v**i**sit|ˈvɪzɪt|ɪ|thăm", "f**i**nish|ˈfɪnɪʃ|ɪ|hoàn thành"),
 p("diges**tion**|daɪˈdʒestʃən|tʃən|sự tiêu hóa", "educa**tion**|ˌedʒuˈkeɪʃn|ʃn|giáo dục", "informa**tion**|ˌɪnfəˈmeɪʃn|ʃn|thông tin", "celebra**tion**|ˌselɪˈbreɪʃn|ʃn|lễ kỉ niệm"),
 p("ar**ch**itect|ˈɑːkɪtekt|k|kiến trúc sư", "**ch**eap|tʃiːp|tʃ|rẻ", "**ch**ange|tʃeɪndʒ|tʃ|thay đổi", "**ch**ampion|ˈtʃæmpiən|tʃ|nhà vô địch"),
], """• -s đọc /s/ sau /p, t/; guides tận cùng /d/ → /z/. • -ed đọc /ɪd/ sau /t, d/; climbed tận cùng /m/ → /d/.
• i trong advise đọc /aɪ/; trong office, visit, finish đọc /ɪ/. • tion đọc /ʃn/, sau s đọc /tʃən/: digestion. • ch trong architect đọc /k/; trong cheap, change, champion đọc /tʃ/.""")

mcq = ([
 mc(G, "Mai and her cousin ___ members of the book club since last year.", "have been|has been|were|are", "Hiện tại hoàn thành với since; chủ ngữ số nhiều → have.", "since last year → have been.", ("has đi với chủ ngữ số ít.", "since không đi với quá khứ đơn.", "since không đi với hiện tại đơn."), "Mai và chị họ là thành viên câu lạc bộ sách từ năm ngoái."),
 mc(G, "I hope you will be able to ___ to my party.", "come|to come|coming|came", "be able to + V.", "be able to come.", ("Thừa to.", "Sau be able to cần nguyên thể.", "Sai dạng."), "Tôi hi vọng bạn sẽ đến được bữa tiệc của tôi."),
 mc(G, "Linh dances beautifully. I wish I ___ like her.", "could dance|can dance|dancing|will dance", "wish + could + V.", "Trái với hiện tại → could dance.", ("Sau wish cần could.", "Thiếu động từ chia.", "Sau wish không dùng will như vậy."), "Linh nhảy rất đẹp. Ước gì tôi nhảy được như bạn ấy."),
 mc(G, "Your parents met in Hue, ___?", "didn't they|don't they|weren't they|did they", "met (quá khứ đơn) → didn't they.", "Câu khẳng định quá khứ → didn't they?", ("Câu ở quá khứ.", "met là động từ thường.", "Đuôi phải phủ định."), "Bố mẹ bạn gặp nhau ở Huế, đúng không?"),
 mc(G, "The woman ___ is standing near the door is our new librarian.", "who|which|whom|where", "who thay cho người, làm chủ ngữ.", "The woman … is standing → who.", ("which thay cho vật.", "whom làm tân ngữ.", "where thay cho nơi chốn."), "Người phụ nữ đang đứng gần cửa là cô thủ thư mới."),
 mc(G, "My brother is very bad ___ remembering names.", "at|in|on|of", "bad at + V-ing: kém về.", "bad at remembering.", ("Không nói bad in ở nghĩa này.", "Không nói bad on.", "Không nói bad of ở nghĩa này."), "Em trai tôi rất kém nhớ tên người khác."),
 mc(V, "Long dresses were popular years ago, but now they are out of ___.", "fashion|clothes|style of|popular", "out of fashion: lỗi mốt.", "Trước phổ biến, nay không còn → out of fashion.", ("Không có cụm out of clothes theo nghĩa này.", "Sai cấu trúc: out of style (không có of).", "popular là tính từ."), "Váy dài từng phổ biến nhiều năm trước, nhưng giờ đã lỗi mốt.", ["out of fashion|ˌaʊt əv ˈfæʃn|lỗi mốt"]),
 mc(V, "English is an ___ language in Singapore, so it is used in schools and government offices.", "official|national park|office|officer", "official language: ngôn ngữ chính thức.", "tính từ + language → official.", ("Sai nghĩa.", "office là danh từ: văn phòng.", "officer: sĩ quan, viên chức."), "Tiếng Anh là ngôn ngữ chính thức ở Singapore nên được dùng ở trường học và cơ quan nhà nước.", ["official|əˈfɪʃl|chính thức"]),
 mc(V, "A ___ is a mountain that can throw out hot rocks and ash.", "volcano|typhoon|earthquake|flood", "volcano: núi lửa.", "Núi phun đá nóng và tro → volcano.", ("typhoon: bão nhiệt đới.", "earthquake: động đất.", "flood: lũ lụt."), "Núi lửa là ngọn núi có thể phun đá nóng và tro.", ["volcano|vɒlˈkeɪnəʊ|núi lửa"]),
 mc(C, "Your friend is about to run in a race. You say: “___”", "Good luck!|Congratulations!|That's all right.|Bad luck!", "Chúc trước khi thi đấu: Good luck!", "about to run → chưa thi → chúc may mắn.", ("Chỉ nói khi đã đạt thành tích.", "Đáp lại lời xin lỗi.", "Nói khi người khác thua."), "Bạn của em sắp thi chạy. Em nói: “Chúc may mắn!”"),
], """• have been … since. • be able to + V. • wish + could. • câu đuôi quá khứ. • who. • bad at. • out of fashion. • official language. • volcano. • Good luck!""")

wfs = ([
 fw("Wide trousers are ___ again this year. (FASHION)", "fashionable", "fashion → fashionable (tính từ): hợp thời trang.", "are + tính từ → fashionable.", "Năm nay quần ống rộng lại thành mốt.", ["fashionable|ˈfæʃnəbl|hợp thời trang"]),
 fw("In this village, people ___ make their own clothes. (TRADITION)", "traditionally", "tradition → traditional → traditionally (trạng từ): theo truyền thống.", "Bổ nghĩa cho make → trạng từ.", "Ở làng này, theo truyền thống mọi người tự may quần áo.", ["traditionally|trəˈdɪʃənəli|theo truyền thống"]),
 fw("Smoke from factories ___ the air in big cities every day. (POLLUTION)", "pollutes", "pollution → pollute (động từ): làm ô nhiễm.", "Smoke là chủ ngữ số ít, cần động từ → pollutes.", "Khói nhà máy hằng ngày làm ô nhiễm không khí ở các thành phố lớn.", ["pollute|pəˈluːt|làm ô nhiễm"]),
 fw("The old man walked ___ up the hill with his stick. (SLOW)", "slowly", "slow → slowly (trạng từ): chậm rãi.", "Bổ nghĩa cho walked → trạng từ.", "Ông cụ chống gậy chậm rãi lên đồi.", ["slowly|ˈsləʊli|chậm rãi"]),
 fw("You should wear a hat to ___ the risk of sunburn. (REDUCTION)", "reduce", "reduction → reduce (động từ): giảm.", "to + động từ nguyên thể → reduce.", "Bạn nên đội mũ để giảm nguy cơ cháy nắng.", ["reduce|rɪˈdjuːs|giảm"]),
], """• -able tính từ. • -ly trạng từ. • động từ chia theo chủ ngữ. • to + V.""")

cl = ("""Last October, Duy invited Tom, his friend from Canada, to his aunt's house in Ha Giang. The village {1} at the foot of a high mountain, about ten kilometres from Dong Van.

They stayed there for three nights. The house was old, but {2} was clean and warm, with thick walls made of earth. Every morning they {3} up at six o'clock and had a bowl of hot noodles with the family. Then they went for a walk in the fields to see the pink buckwheat flowers.

On Sunday they {4} shopping at Dong Van market. Tom bought a cloth bag for his mother and tried on a traditional hat. There were many people who had {5} there on foot from other villages, and some of them had walked for three hours. Tom took more than two hundred photos. “I'll come back,” he said, “and next time I'll stay for a month.”""", [
 ("lies|puts|places|stays up", "lie: nằm (vị trí địa lí).", "The village lies at the foot of a mountain.", ("put cần tân ngữ.", "place cần tân ngữ.", "stay up: thức khuya.")),
 ("it|he|they|she", "it thay cho vật số ít.", "The house → it.", ("he thay cho người nam.", "they thay cho số nhiều.", "she thay cho người nữ.")),
 ("got|took|came|grew", "get up: thức dậy.", "at six o'clock → got up.", ("take up: bắt đầu một sở thích.", "come up: đến gần, nảy sinh.", "grow up: lớn lên.")),
 ("went|did|made|had", "go shopping: đi mua sắm (at + nơi).", "went shopping at Dong Van market.", ("do the shopping, cần the.", "Không nói make shopping.", "Không nói have shopping.")),
 ("come|left|gone away|arrived to", "come there on foot from: đi bộ từ … đến.", "had come there from other villages.", ("leave there: rời khỏi đó, trái nghĩa.", "go away: bỏ đi, trái nghĩa.", "arrive không đi với to.")),
], """• lie (nằm ở). • it thay cho vật. • get up. • go shopping. • had come from.""",
"""Tháng Mười năm ngoái, Duy mời Tom, bạn cậu từ Canada, đến nhà cô ở Hà Giang. Ngôi làng {1} nằm dưới chân một ngọn núi cao, cách Đồng Văn khoảng mười ki-lô-mét.

Họ ở đó ba đêm. Ngôi nhà cũ, nhưng {2} nó sạch sẽ và ấm áp, với những bức tường đất dày. Mỗi sáng họ {3} thức dậy lúc sáu giờ và ăn một bát mì nóng cùng gia đình. Rồi họ đi dạo trên cánh đồng để ngắm hoa tam giác mạch màu hồng.

Chủ nhật họ {4} đi mua sắm ở chợ Đồng Văn. Tom mua một chiếc túi vải cho mẹ và đội thử một chiếc mũ truyền thống. Có nhiều người {5} đã đến đó bằng cách đi bộ từ các làng khác, và vài người đã đi ba tiếng. Tom chụp hơn hai trăm tấm ảnh. “Mình sẽ quay lại,” cậu nói, “và lần sau mình sẽ ở một tháng.”""")

reading = ("""My cousin Thao loves cooking, but nobody thought that she would ever be on television. Last month, she was one of eight teenagers in a cooking contest. The programme was shown on Saturday at eight o'clock in the evening, so the whole family came to our house to watch it. Grandmother even brought her best tea.

In the first round, the teenagers had to make a dish with eggs in twenty minutes. Thao made egg rolls with mushrooms, and the judges finished them all. In the second round, each of them opened a box and found five things inside. They had to use all of them. In Thao's box there were pumpkin, coconut milk, shrimps, basil and … a chocolate bar!

We all held our breath. She thought for a minute, then she made a pumpkin and shrimp soup, and put a little chocolate into a sauce for some sweet pancakes. Two judges loved it. The third said that the pancakes were too thick.

In the end, Thao came second. She did not win the trip to Italy, but she got a set of cooking knives and a lot of phone calls from her old teachers. “I'm not sad at all,” she told us. “Now I know what to do with chocolate and shrimps: never put them together!”""", [
 ask("Who took part in the cooking contest?", "Thao|The writer|Thao's grandmother|Thao's teachers", "Tìm cooking contest ở đoạn 1.", "Đoạn 1: she was one of eight teenagers in a cooking contest.", ("Người viết xem ở nhà.", "Bà mang trà đến.", "Thầy cô cũ gọi điện chúc mừng."), "Ai tham gia cuộc thi nấu ăn? – Thảo."),
 ask("What time did the programme start?", "At 8 p.m.|At 8 a.m.|At 7.30 p.m.|At 8.20 p.m.", "Tìm giờ ở đoạn 1.", "Đoạn 1: at eight o'clock in the evening.", ("Buổi tối, không phải buổi sáng.", "Bài không nêu giờ này.", "Hai mươi phút là thời gian vòng một."), "Chương trình bắt đầu lúc mấy giờ? – 8 giờ tối."),
 ask("What did the teenagers have to do in the second round?", "Use everything in the box.|Cook a dish with eggs.|Make a chocolate cake.|Choose five things to eat.", "Tìm the second round ở đoạn 2.", "Đoạn 2: They had to use all of them.", ("Đó là vòng một.", "Sô-cô-la chỉ là một thứ trong hộp của Thảo.", "Họ phải nấu, không phải chọn đồ ăn."), "Vòng hai các bạn phải làm gì? – Dùng hết mọi thứ trong hộp."),
 ask("What does the word “them” in paragraph 2, “the judges finished them all”, refer to?", "the egg rolls|the teenagers|the mushrooms|the boxes", "Xem danh từ số nhiều ngay trước.", "Thao made egg rolls …, and the judges finished them all → ăn hết món trứng cuộn.", ("Không thể ăn hết các bạn.", "Nấm chỉ là nhân của món trứng cuộn.", "Hộp xuất hiện ở vòng hai."), "Từ “them” chỉ những chiếc trứng cuộn."),
 ask("How did Thao feel at the end?", "Happy, although she did not win.|Sad because she came second.|Angry with the third judge.|Tired of cooking.", "Đọc lời Thảo ở đoạn cuối.", "“I'm not sad at all” và nói đùa → vui dù không thắng.", ("Cô nói I'm not sad at all.", "Bài không nói vậy.", "Bài không nói vậy."), "Cuối cùng Thảo cảm thấy thế nào? – Vui dù không thắng."),
], """Bài đọc kể chuyện chị họ thi nấu ăn trên truyền hình. Câu hỏi đại từ: tìm danh từ số nhiều đứng ngay trước.""",
"""Chị họ tôi, Thảo, thích nấu ăn, nhưng không ai nghĩ có ngày chị lên truyền hình. Tháng trước, chị là một trong tám thiếu niên tham gia một cuộc thi nấu ăn. Chương trình chiếu lúc tám giờ tối thứ Bảy, nên cả nhà đến nhà tôi xem. Bà còn mang theo loại trà ngon nhất.

Vòng một, các bạn phải làm một món trứng trong hai mươi phút. Thảo làm trứng cuộn nấm, và ban giám khảo ăn hết sạch. Vòng hai, mỗi người mở một chiếc hộp và thấy năm thứ bên trong. Họ phải dùng hết. Trong hộp của Thảo có bí đỏ, nước cốt dừa, tôm, húng quế và … một thanh sô-cô-la!

Cả nhà nín thở. Chị nghĩ một phút, rồi nấu súp bí đỏ với tôm, và cho một ít sô-cô-la vào nước sốt ăn với bánh kếp ngọt. Hai giám khảo rất thích. Người thứ ba nói bánh quá dày.

Cuối cùng, Thảo về nhì. Chị không thắng chuyến đi Ý, nhưng được một bộ dao nấu ăn và rất nhiều cuộc gọi từ thầy cô cũ. “Chị chẳng buồn chút nào,” chị nói. “Giờ chị biết phải làm gì với sô-cô-la và tôm rồi: đừng bao giờ cho chung!”""")

rws = ([
 rw("“Did you enjoy the concert last night?” I asked Phuong.", "I asked Phuong", "{if|whether} {she had|she'd|she} enjoyed the concert {the night before|the previous night|last night}", "Câu hỏi có/không gián tiếp: if/whether + quá khứ hoàn thành; last night → the night before.", "Did you enjoy → if she had enjoyed.", "Tôi hỏi Phương có thích buổi hòa nhạc tối hôm trước không."),
 rw("I haven't seen my uncle for five months.", "The last time I", "saw my uncle was {five|5} months ago", "haven't V3 for … = The last time + quá khứ đơn + was … ago.", "haven't seen → saw.", "Lần cuối tôi gặp chú là năm tháng trước."),
 rw("My mother often sang to me when I was a baby.", "My mother used", "to sing to me when I was a baby", "often + quá khứ (nay không còn) = used to + V.", "often sang → used to sing.", "Hồi tôi còn bé, mẹ thường hát cho tôi nghe."),
 rw("The city will build a new bridge next year.", "A new bridge", "will be built {|by the city }next year || will be built next year by the city", "Bị động tương lai đơn: will be + V3.", "will build → will be built.", "Một cây cầu mới sẽ được xây vào năm sau."),
 rw("Water the plants twice a day and they won't die.", "If you", "water the plants twice a day, they {won't|will not} die", "Mệnh lệnh + and + will = If + hiện tại đơn, will.", "Water → If you water.", "Nếu bạn tưới cây hai lần một ngày, chúng sẽ không chết."),
], """• asked if + lùi thì. • The last time … ago. • used to V. • will be V3. • If + hiện tại đơn, will.""")

cues = ([
 cu("They / suggest / reduce / the use / plastic bags.", "They {suggest|suggested} reducing the use of plastic bags || They {suggest|suggested} {that |}we {should |}reduce the use of plastic bags", "suggest + V-ing; the use of.", "suggest reducing the use of.", "Họ gợi ý giảm dùng túi ni lông."),
 cu("This / the first time / we / visit / this museum.", "This is the first time {that |}we have visited this museum || This is the first time {that |}we've visited this museum || This is the first time {that |}we have ever visited this museum || This was the first time {that |}we had visited this museum", "This is the first time + hiện tại hoàn thành.", "we have visited.", "Đây là lần đầu chúng tôi thăm bảo tàng này."),
 cu("I / would / like / ask / some questions / your country.", "{I would|I'd} like to ask {|you }some questions about your country", "would like to + V; questions about.", "would like to ask … about.", "Tôi muốn hỏi vài câu về đất nước bạn."),
 cu("My cousin / want / become / a pilot / the future.", "My cousin wants to become a pilot in the future", "want to + V; in the future.", "wants to become.", "Em họ tôi muốn trở thành phi công trong tương lai."),
 cu("Last week / my parents / buy / a new fridge / which / be / very big.", "Last week{|,} my parents bought a new fridge{|,} which {was|is} very big", "last week → quá khứ đơn; which thay cho fridge.", "bought … which was.", "Tuần trước bố mẹ tôi mua một chiếc tủ lạnh mới rất to."),
], """• suggest + V-ing. • the first time + have V3. • would like to V. • in the future. • which.""")

build(33, Y20, phon, mcq, wfs, cl, reading, rws, cues)
