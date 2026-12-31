from kit10 import *
seed(23)

phon = ([
 p("na**t**ure|ˈneɪtʃə|tʃ|thiên nhiên", "**t**emple|ˈtempl|t|ngôi đền", "gui**t**ar|ɡɪˈtɑː|t|đàn ghi-ta", "wa**t**er|ˈwɔːtə|t|nước"),
 p("learn**ed**|lɜːnd|d|đã học", "push**ed**|pʊʃt|t|đã đẩy", "work**ed**|wɜːkt|t|đã làm việc", "slipp**ed**|slɪpt|t|đã trượt chân"),
 p("w**ea**lth|welθ|e|sự giàu có", "l**ea**der|ˈliːdə|iː|người lãnh đạo", "ch**ea**t|tʃiːt|iː|gian lận", "wh**ea**t|wiːt|iː|lúa mì"),
 p("cas**t**le|ˈkɑːsl|âm câm|lâu đài", "mus**t**ard|ˈmʌstəd|t|mù tạt", "sis**t**er|ˈsɪstə|t|chị, em gái", "win**t**er|ˈwɪntə|t|mùa đông"),
 p("train**s**|treɪnz|z|đoàn tàu", "clock**s**|klɒks|s|đồng hồ", "lip**s**|lɪps|s|môi", "result**s**|rɪˈzʌlts|s|kết quả"),
], """• t trước -ure đọc /tʃ/ (nature, picture). • -ed đọc /t/ sau /ʃ, k, p/; đọc /d/ sau /n/. • ea trong wealth, health đọc /e/.
• t câm trong castle, listen. • -s đọc /z/ sau /n/; đọc /s/ sau /k, p, t/.""")

mcq = ([
 mc(G, "Phuong wishes she ___ visit her pen friend in Australia.", "could|can|will|may", "wish + could: ước có thể làm gì.", "Hiện tại chưa thể → could.", ("Sau wish không dùng can.", "Sau wish không dùng will.", "Sau wish không dùng may."), "Phương ước có thể đến thăm bạn qua thư ở Úc."),
 mc(G, "The Smiths ___ next door to us for nearly ten years.", "have lived|has lived|live|are living", "for + khoảng thời gian → hiện tại hoàn thành; The Smiths là số nhiều.", "for nearly ten years → have lived.", ("The Smiths (gia đình Smith) là số nhiều.", "Hiện tại đơn không đi với for ten years như vậy.", "Hiện tại tiếp diễn không đi với for ten years."), "Gia đình Smith sống cạnh nhà chúng tôi gần mười năm nay."),
 mc(G, "If your brother ___ earlier, he won't be tired in the morning.", "goes to bed|go to bed|went to bed|will go to bed", "Câu điều kiện loại 1: If + hiện tại đơn.", "won't be → goes (your brother là số ít).", ("Thiếu -es.", "Quá khứ đơn dùng trong câu loại 2.", "Mệnh đề if không dùng will."), "Nếu em trai bạn đi ngủ sớm hơn, buổi sáng em ấy sẽ không mệt."),
 mc(G, "Children in my village enjoy ___ kites in the fields.", "flying|fly|flies|to fly", "enjoy + V-ing.", "Sau enjoy → flying.", ("Thiếu -ing.", "Sai dạng động từ.", "enjoy không đi với to V."), "Trẻ em làng tôi thích thả diều trên cánh đồng."),
 mc(V, "Van Cao was a famous Vietnamese ___. He wrote our national anthem.", "composer|poetry|tailor|designer", "composer: nhà soạn nhạc.", "Viết Quốc ca → composer.", ("poetry: thơ ca, không chỉ người.", "tailor: thợ may.", "designer: nhà thiết kế."), "Văn Cao là nhạc sĩ nổi tiếng của Việt Nam. Ông viết Quốc ca.", ["composer|kəmˈpəʊzə|nhà soạn nhạc"]),
 mc(G, "We spent the whole afternoon ___ the walls of the clubhouse.", "painting|to paint|paint|painted", "spend + thời gian + V-ing.", "spent the whole afternoon → painting.", ("spend không đi với to V.", "Thiếu -ing.", "Sai dạng động từ."), "Chúng tôi dành cả buổi chiều để sơn tường nhà câu lạc bộ."),
 mc(G, "The noodles were delicious, ___ I ordered another bowl.", "so|because|if|since", "so + kết quả.", "Mì ngon → gọi thêm bát nữa.", ("because nêu lí do.", "if: nếu, không hợp nghĩa.", "since nêu lí do."), "Mì ngon quá nên tôi gọi thêm một bát nữa."),
 mc(G, "You can improve your listening ___ watching English cartoons.", "by|in|on|of", "by + V-ing: bằng cách làm gì.", "Cách cải thiện kĩ năng nghe → by watching.", ("in không chỉ cách thức ở đây.", "on + V-ing: khi vừa làm gì.", "of không chỉ cách thức."), "Bạn có thể cải thiện kĩ năng nghe bằng cách xem phim hoạt hình tiếng Anh."),
 mc(G, "Mr Long suggested that we ___ more trees around the school.", "should plant|will plant|planting|to plant", "suggest that + S + (should) + V.", "suggested that we should plant.", ("Sau suggest that không dùng will.", "Sau that we cần động từ chia.", "Sau that we cần động từ chia."), "Thầy Long gợi ý chúng tôi nên trồng thêm cây quanh trường."),
 mc(G, "My aunt, ___ runs a small bakery, gets up at four every morning.", "who|that|whom|which", "Mệnh đề quan hệ có dấu phẩy, thay cho người, làm chủ ngữ → who.", "My aunt làm chủ ngữ của runs → who.", ("that không dùng sau dấu phẩy.", "whom làm tân ngữ.", "which thay cho vật."), "Cô tôi, người mở một tiệm bánh nhỏ, dậy lúc bốn giờ mỗi sáng."),
], """• wish + could. • have lived … for; The + họ + s: cả gia đình. • điều kiện loại 1. • enjoy + V-ing. • composer. • spend … V-ing. • so. • by + V-ing. • suggest that … should. • who sau dấu phẩy.""")

wfs = ([
 fw("Portuguese is the ___ language of Brazil. (OFFICE)", "official", "office → official (tính từ): chính thức.", "the + tính từ + language → official.", "Tiếng Bồ Đào Nha là ngôn ngữ chính thức của Brazil.", ["official|əˈfɪʃl|chính thức"]),
 fw("Every child has the right to free ___. (EDUCATE)", "education", "educate → education (danh từ): giáo dục.", "free + danh từ → education.", "Mọi trẻ em đều có quyền được giáo dục miễn phí.", ["education|ˌedʒuˈkeɪʃn|giáo dục"]),
 fw("It is ___ to use your phone while you are riding a motorbike. (DANGER)", "dangerous", "danger → dangerous (tính từ): nguy hiểm.", "It is + tính từ + to V → dangerous.", "Dùng điện thoại khi đang đi xe máy rất nguy hiểm.", ["dangerous|ˈdeɪndʒərəs|nguy hiểm"]),
 fw("The ___ of people in this town work in tourism. (MAJOR)", "majority", "major → majority (danh từ): phần lớn, đa số.", "The majority of + danh từ số nhiều.", "Phần lớn người dân thị trấn này làm du lịch.", ["majority|məˈdʒɒrəti|đa số"]),
 fw("There is not much ___ for teenagers in our village. (ENTERTAIN)", "entertainment", "entertain → entertainment (danh từ): hoạt động giải trí.", "much + danh từ không đếm được → entertainment.", "Làng tôi không có nhiều hoạt động giải trí cho thanh thiếu niên.", ["entertainment|ˌentəˈteɪnmənt|hoạt động giải trí"]),
], """• official language. • free education. • It is dangerous to V. • the majority of. • much + danh từ không đếm được.""")

cl = ("""Chi Lang, an area of Lang Son about sixty kilometres {1} the border with China, is well known for its custard apples. My family lives in a village there, {2} almost every house has a garden on the side of a mountain.

The fruit is famous {3} its sweet taste and lovely smell. In August, when it is ready, the village becomes very busy. People get up at four in the morning and climb up to pick the fruit while the air is still {4}. In the past, they had to carry heavy baskets down the steep paths. Now some gardens have a cable which takes the baskets down, so it doesn't take us so long {5} the fruit to the road. Lorries wait there and carry it to markets all over the country.""", [
 ("from|to|with|of", "số đo + from: cách … bao xa.", "sixty kilometres from the border.", ("Không nói kilometres to the border sau cụm này.", "with không chỉ khoảng cách.", "of không chỉ khoảng cách.")),
 ("where|which|when|who", "where thay cho nơi chốn.", "a village … where almost every house has a garden.", ("which phải làm chủ ngữ hoặc tân ngữ.", "when thay cho thời gian.", "who thay cho người.")),
 ("for|of|with|at", "famous for: nổi tiếng về.", "Cụm cố định famous for.", ("Không nói famous of.", "Không nói famous with với nghĩa này.", "Không nói famous at.")),
 ("cool|polluted|noisy|busy", "cool: mát mẻ.", "Bốn giờ sáng không khí còn mát → cool.", ("polluted: ô nhiễm, không hợp ý.", "noisy không đi với air.", "busy không đi với air.")),
 ("to bring|bringing|bring|brought", "It takes + sb + thời gian + to V.", "it doesn't take us so long to bring.", ("Cấu trúc này không dùng V-ing.", "Thiếu to.", "Sai dạng động từ.")),
], """• số đo + from. • where. • famous for. • cool air. • It takes sb … to V.""",
"""Chi Lăng, một vùng của Lạng Sơn, cách biên giới với Trung Quốc {1} khoảng sáu mươi ki-lô-mét, nổi tiếng với quả na. Gia đình tôi sống ở một ngôi làng tại đó, {2} nơi hầu như nhà nào cũng có vườn trên sườn núi.

Loại quả này nổi tiếng {3} vì vị ngọt và mùi thơm dễ chịu. Vào tháng Tám, khi na chín, cả làng rất bận rộn. Mọi người dậy từ bốn giờ sáng và leo lên núi hái quả khi không khí còn {4} mát. Ngày trước, họ phải gánh những sọt nặng xuống lối mòn dốc. Giờ một số vườn có dây cáp đưa sọt xuống, nên chúng tôi không mất nhiều thời gian {5} để đưa quả ra đường. Xe tải đợi sẵn ở đó và chở đi các chợ trên khắp cả nước.""")

reading = ("""Every morning at six, Mrs Huong takes the train from Bac Ninh to Hanoi, where she works in a bank. It takes about an hour, and she comes home after seven in the evening. Three years ago she lived in a small flat near her office. Why did she move?

“Money was the first reason,” she says. “For the price of our old flat, we bought a house with three bedrooms and a garden.” The second reason was her daughter's health. The little girl often coughed in the city, but she has been much better since they moved. Mrs Huong also enjoys the quiet evenings and the neighbours, who often bring her fresh eggs and vegetables.

Of course, there are disadvantages. She gets up at five, and if the train is late, she misses the morning meeting. In winter she leaves home and comes back in the dark. Two days a week, however, she is now allowed to work from home on her computer. On those days, she has lunch with her family and picks her daughter up from school. “If I could do that every day,” she says with a smile, “my life would be perfect.”""", [
 ask("Where does Mrs Huong live now?", "In Bac Ninh.|In a flat in Hanoi.|Near her office.|In a bank.", "Đọc câu đầu bài.", "Chị đi tàu từ Bắc Ninh đến Hà Nội mỗi sáng.", ("Đó là nơi ở ba năm trước.", "Đó là nơi ở ba năm trước.", "Ngân hàng là nơi làm việc."), "Bây giờ chị Hương sống ở đâu? – Ở Bắc Ninh."),
 ask("Why does she have to get up early?", "Because she lives far from her office.|Because she works in the garden.|Because her daughter coughs.|Because she makes breakfast for the neighbours.", "Kết hợp thông tin đoạn 1 và đoạn 3.", "Đi tàu mất khoảng một tiếng, nên phải dậy lúc năm giờ.", ("Bài không nói vậy.", "Con gái đã khỏe hơn nhiều.", "Hàng xóm mang trứng và rau cho chị."), "Vì sao chị phải dậy sớm? – Vì sống xa nơi làm việc."),
 ask("What are the advantages of living outside the city for her?", "All are correct.|A bigger house.|Better health for her daughter.|Quiet evenings.", "Tìm các lợi ích ở đoạn 2.", "Đoạn 2 nêu cả ba: nhà ba phòng ngủ, con khỏe hơn, buổi tối yên tĩnh.", ("Đúng nhưng chưa đủ.", "Đúng nhưng chưa đủ.", "Đúng nhưng chưa đủ."), "Sống ngoài thành phố có lợi ích gì với bà? – Tất cả các ý đều đúng."),
 ask("The phrase “picks her daughter up” in the last paragraph means that she ___.", "collects her daughter from a place|lifts her daughter off the ground|teaches her daughter at home|phones her daughter", "pick somebody up: đón ai.", "picks her daughter up from school → đón con ở trường.", ("pick up còn có nghĩa nhấc lên, nhưng không hợp với from school.", "Bài không nói chị dạy con.", "Bài không nói gọi điện."), "Cụm “picks her daughter up” nghĩa là đón con gái."),
 ask("Which of the following is NOT true?", "She works from home every day.|The train is sometimes late.|She travels by train.|Her neighbours are kind to her.", "Đối chiếu từng phương án với bài.", "Đoạn 3: chỉ hai ngày một tuần chị làm ở nhà.", ("Đoạn 3: if the train is late.", "Đoạn 1: takes the train.", "Đoạn 2: hàng xóm mang trứng, rau cho chị."), "Điều nào KHÔNG đúng? – Ngày nào chị cũng làm việc ở nhà."),
], """Bài đọc nêu lí do, lợi ích và bất tiện khi sống ngoài thành phố. Với phương án “All are correct”, phải kiểm tra cả ba ý còn lại.""",
"""Sáu giờ mỗi sáng, chị Hương đi tàu từ Bắc Ninh đến Hà Nội, nơi chị làm việc ở ngân hàng. Chuyến đi mất khoảng một tiếng, và chị về đến nhà sau bảy giờ tối. Ba năm trước chị sống trong một căn hộ nhỏ gần cơ quan. Vì sao chị chuyển đi?

“Lí do đầu tiên là tiền bạc,” chị nói. “Với giá của căn hộ cũ, chúng tôi mua được một ngôi nhà ba phòng ngủ có vườn.” Lí do thứ hai là sức khỏe của con gái. Ở thành phố cô bé hay ho, nhưng từ khi chuyển nhà đã khỏe hơn nhiều. Chị Hương cũng thích những buổi tối yên tĩnh và những người hàng xóm hay mang cho chị trứng và rau tươi.

Tất nhiên cũng có điều bất tiện. Chị dậy lúc năm giờ, và nếu tàu trễ, chị lỡ cuộc họp buổi sáng. Mùa đông, chị ra khỏi nhà và trở về khi trời tối. Tuy nhiên, nay mỗi tuần hai ngày chị được phép làm việc ở nhà bằng máy tính. Những hôm đó, chị ăn trưa cùng gia đình và đón con ở trường. “Giá ngày nào tôi cũng được như thế,” chị mỉm cười nói, “thì cuộc sống của tôi thật hoàn hảo.”""")

rws = ([
 rw("Nam doesn't know how to repair his computer.", "Nam wishes", "{that |}he {knew how to|could} repair his computer", "wish + quá khứ đơn: ước trái với hiện tại.", "doesn't know → knew.", "Nam ước mình biết sửa máy tính."),
 rw("The last time I ate ice cream was three weeks ago.", "I haven't", "eaten {|any }ice cream {for|in} {three|3} weeks || had {|any }ice cream {for|in} {three|3} weeks", "The last time … ago = haven't + V3 + for.", "ate … three weeks ago → haven't eaten … for three weeks.", "Ba tuần rồi tôi chưa ăn kem."),
 rw("“Why is the sea salty, Mum?” asked Lan.", "Lan asked", "{her mum|her mother|Mum|her mom} why the sea {was|is} salty", "Câu hỏi gián tiếp: why + S + V, không đảo ngữ.", "Why is the sea → why the sea was.", "Lan hỏi mẹ vì sao nước biển mặn."),
 rw("People used this stone to make rice flour.", "This stone", "was used {|by people }to make rice flour || was used to make rice flour by people", "Bị động quá khứ đơn: was used to V.", "used → was used.", "Hòn đá này được dùng để làm bột gạo."),
 rw("He saves money so that he can buy a new bike.", "He saves money so as", "to buy a new bike || to be able to buy a new bike", "so that + mệnh đề = so as to + V.", "so that he can buy → so as to buy.", "Cậu ấy tiết kiệm tiền để mua xe đạp mới."),
], """• wishes + quá khứ đơn. • haven't V3 for. • câu hỏi gián tiếp với why. • was used to V. • so as to V.""")

cues = ([
 cu("Thank you / much / the photos / which / you / send / me / last week.", "Thank you {so|very} much for the photos which you sent me last week || Thank you {so|very} much for the photos which you sent to me last week", "Thank you very much for + danh từ; last week → sent.", "for the photos which you sent.", "Cảm ơn bạn rất nhiều vì những bức ảnh bạn gửi tuần trước."),
 cu("It / be / nice / hear / that / you / pass / your exams.", "{It is|It's|It was} {|very |so }nice to hear that you {passed|have passed} your exams || {It is|It's|It was} {|very |so }nice to hear that you've passed your exams", "It is + tính từ + to V.", "nice to hear that you passed.", "Thật vui khi nghe tin bạn thi đỗ."),
 cu("I / be sorry / I / not answer / your email / sooner / but / I / be / away.", "{I am|I'm} sorry I {did not|didn't} answer your email sooner but I was away || {I am|I'm} sorry {that |}I {have not|haven't} answered your email sooner but I {was|have been} away || {I am|I'm} sorry that I {did not|didn't} answer your email sooner but I was away", "Việc đã qua → quá khứ đơn: didn't answer; was away.", "I'm sorry I didn't answer … but I was away.", "Xin lỗi vì mình không trả lời email sớm hơn, nhưng mình đi vắng."),
 cu("My family / decide / have / a small party / Sunday / 12 May.", "My family {has|have} decided to have a small party on Sunday, 12 May || My family {decided|decides} to have a small party on Sunday, 12 May || My family {has|have} decided to have a small party on Sunday, {12th May|12th of May|May 12}", "decide to V; on + ngày.", "has decided to have … on Sunday.", "Gia đình mình đã quyết định tổ chức bữa tiệc nhỏ vào Chủ nhật, 12 tháng 5."),
 cu("I / look forward / see / you / and / your sister / then.", "{I am|I'm} looking forward to seeing you and your sister then || I look forward to seeing you and your sister then", "look forward to + V-ing: mong chờ.", "looking forward to seeing.", "Mình mong gặp bạn và chị bạn hôm đó."),
], """Năm câu ghép thành một lá thư. • Thank you for. • nice to hear. • I'm sorry + quá khứ. • decide to V; on + ngày. • look forward to + V-ing.""")

build(23, Y20, phon, mcq, wfs, cl, reading, rws, cues)
