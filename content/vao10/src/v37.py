from kit10 import *
seed(37)

phon = ([
 p("c**a**p|kæp|æ|mũ lưỡi trai", "l**a**ke|leɪk|eɪ|hồ", "t**a**ble|ˈteɪbl|eɪ|cái bàn", "f**a**mous|ˈfeɪməs|eɪ|nổi tiếng"),
 p("bro**th**er|ˈbrʌðə|ð|anh, em trai", "**th**ird|θɜːd|θ|thứ ba", "ma**th**s|mæθs|θ|môn Toán", "**th**ought|θɔːt|θ|suy nghĩ"),
 p("rain**ed**|reɪnd|d|đã mưa", "push**ed**|pʊʃt|t|đã đẩy", "cook**ed**|kʊkt|t|đã nấu", "jump**ed**|dʒʌmpt|t|đã nhảy"),
 p("br**ea**th|breθ|e|hơi thở", "s**ea**son|ˈsiːzn|iː|mùa", "l**ea**der|ˈliːdə|iː|người lãnh đạo", "t**ea**ch|tiːtʃ|iː|dạy"),
 p("key**s**|kiːz|z|chìa khóa", "cup**s**|kʌps|s|cốc", "boat**s**|bəʊts|s|thuyền", "book**s**|bʊks|s|sách"),
], """• a trong lake, table, famous đọc /eɪ/; cap đọc /æ/. • th trong third, maths, thought đọc /θ/; brother đọc /ð/.
• -ed đọc /t/ sau /ʃ, k, p/; rained tận cùng /n/ → /d/. • ea trong season, leader, teach đọc /iː/; breath đọc /e/. • -s đọc /s/ sau /p, t, k/; keys tận cùng nguyên âm → /z/.""")

mcq = ([
 mc(G, "You didn't lock the door this morning, ___ you?", "did|didn't|do|were", "didn't lock → đuôi khẳng định did.", "Vế trước phủ định → did you?", ("Vế trước đã phủ định.", "Câu ở quá khứ.", "lock là động từ thường."), "Sáng nay bạn không khóa cửa, đúng không?"),
 mc(G, "I wish our summer holiday ___ longer.", "were|is|will be|being", "wish + quá khứ: were.", "Trái với hiện tại → were.", ("Sau wish không dùng hiện tại.", "Sau wish không dùng will be.", "Thiếu động từ chia."), "Ước gì kì nghỉ hè của chúng mình dài hơn."),
 mc(G, "If anyone ___ my glasses, please give them back to me.", "finds|find|finding|will find", "If + hiện tại đơn, mệnh lệnh; anyone + động từ số ít.", "anyone finds.", ("anyone đi với động từ số ít.", "Thiếu động từ chia.", "Không dùng will sau if."), "Nếu ai tìm thấy kính của tôi, xin trả lại cho tôi."),
 mc(G, "My aunt ___ long hair, but now it is very short.", "used to have|is used to have|used to having|use to have", "used to + V: đã từng.", "Trước dài, nay ngắn → used to have.", ("be used to + V-ing, sai cấu trúc.", "used to + V nguyên thể.", "Câu khẳng định phải là used to."), "Dì tôi từng để tóc dài, nhưng giờ rất ngắn."),
 mc(G, "If we had a boat, we ___ across the lake.", "would row|will row|rowed|row", "Điều kiện loại 2: If + quá khứ đơn, would + V.", "had → would row.", ("will dùng trong câu loại 1.", "Mệnh đề chính cần would.", "Mệnh đề chính cần would."), "Nếu có thuyền, chúng tôi sẽ chèo qua hồ.", ["row|rəʊ|chèo thuyền"]),
 mc(G, "My father has worked in this factory ___ fifteen years.", "for|since|in the|from", "for + khoảng thời gian.", "fifteen years là khoảng thời gian → for.", ("since + mốc thời gian.", "Sai cấu trúc.", "from + mốc thời gian."), "Bố tôi làm ở nhà máy này mười lăm năm rồi."),
 mc(G, "The cake ___ my sister made for the party was delicious.", "which|who|whose|where", "which thay cho vật, làm tân ngữ.", "The cake … made → which.", ("who thay cho người.", "whose + danh từ.", "where thay cho nơi chốn."), "Chiếc bánh chị tôi làm cho bữa tiệc rất ngon."),
 mc(G, "They finished the race ___ the weather was terrible.", "although|because of|so that|unless", "although: mặc dù.", "Thời tiết rất xấu mà vẫn hoàn thành → although.", ("because of + danh từ, sai nghĩa.", "so that: để mà.", "unless: trừ khi."), "Họ hoàn thành cuộc đua mặc dù thời tiết rất xấu."),
 mc(V, "Please ___ your shoes before you enter the temple.", "take off|put on|take after|put out", "take off: cởi.", "Trước khi vào đền → cởi giày: take off.", ("put on: mặc, đi vào.", "take after: giống (ai).", "put out: dập tắt."), "Hãy cởi giày trước khi vào đền."),
 mc(G, "Lan writes ___ than anyone else in the class.", "more neatly|neat|neatly|the most neatly", "So sánh hơn của trạng từ dài: more + adv + than.", "writes … than → more neatly.", ("Cần trạng từ ở dạng so sánh hơn.", "than cần dạng so sánh hơn.", "than không đi với so sánh nhất."), "Lan viết chữ gọn gàng hơn bất kì ai trong lớp.", ["neatly|ˈniːtli|gọn gàng"]),
], """• didn't …, did you? • wish + were. • anyone + động từ số ít. • used to + V. • điều kiện loại 2. • for. • which. • although. • take off. • more + adv + than.""")

wfs = ([
 fw("The north of Viet Nam is very ___, so building roads is difficult. (MOUNTAIN)", "mountainous", "mountain → mountainous (tính từ): nhiều núi.", "is very + tính từ → mountainous.", "Miền Bắc Việt Nam có nhiều núi nên làm đường rất khó.", ["mountainous|ˈmaʊntənəs|nhiều núi"]),
 fw("This motorbike is very ___; it uses little petrol. (ECONOMY)", "economical", "economy → economical (tính từ): tiết kiệm.", "uses little petrol → economical (khác economic: thuộc kinh tế).", "Chiếc xe máy này rất tiết kiệm; nó tốn ít xăng.", ["economical|ˌiːkəˈnɒmɪkl|tiết kiệm"]),
 fw("All the ___ received a certificate after the contest. (COMPETE)", "competitors", "compete → competitor (danh từ chỉ người): thí sinh.", "All the + danh từ số nhiều → competitors.", "Tất cả thí sinh đều nhận giấy chứng nhận sau cuộc thi.", ["competitor|kəmˈpetɪtə|thí sinh"]),
 fw("There was live music for the ___ of the guests. (ENTERTAIN)", "entertainment", "entertain → entertainment (danh từ): sự giải trí.", "for the + danh từ + of → entertainment.", "Có nhạc sống để khách giải trí.", ["entertainment|ˌentəˈteɪnmənt|sự giải trí"]),
 fw("My parents always ___ me to try new things when I feel shy. (COURAGE)", "encourage", "courage → encourage (động từ): khuyến khích.", "encourage sb to V; My parents là số nhiều.", "Bố mẹ luôn khuyến khích tôi thử những điều mới khi tôi thấy ngại.", ["encourage|ɪnˈkʌrɪdʒ|khuyến khích"]),
], """• -ous, -ical tạo tính từ. • -or chỉ người. • -ment tạo danh từ. • en- + courage = động từ.""")

cl = ("""The Reunification Express is not very fast, but it is one of the best ways to see Viet Nam. The railway runs 1,726 kilometres from Hanoi to Ho Chi Minh City, and the whole journey takes about thirty-five hours.

There are only a {1} trains in each direction every day, so you should book early, especially before Tet. A bed costs more {2} a seat, but it is worth the money if you want to sleep well.

Most travellers say that the best part is between Hue and Da Nang. The train climbs slowly over the Hai Van Pass, with green mountains on one side and the blue sea on the other. If you {3} by plane, you will miss all of this. A big window {4} you to take photos without leaving your seat.

Try to {5} off from Hue in the morning, when the light is beautiful. Bring some fruit and a good book, and don't be shy: people on the train love to talk.""", [
 ("few|little|lot|much", "a few + danh từ đếm được số nhiều: một vài.", "only a few trains.", ("a little + danh từ không đếm được.", "Cần a lot of.", "much + danh từ không đếm được.")),
 ("than|as|from|to", "more … than: hơn.", "costs more than a seat.", ("as đi với as … as.", "Không nói more from.", "Không nói more to.")),
 ("travel|ride|drive|pass", "travel by plane: đi bằng máy bay.", "travel by + phương tiện.", ("ride + xe đạp, ngựa.", "drive + ô tô.", "pass: đi ngang qua.")),
 ("allows|lets|makes|gives", "allow sb to V: cho phép ai làm gì.", "allows you to take photos.", ("let sb + V (không to).", "make sb + V (không to).", "give không có mẫu give sb to V.")),
 ("set|leave|take|turn", "set off from: khởi hành từ.", "set off from Hue in the morning.", ("Không nói leave off from.", "take off: cất cánh, dùng cho máy bay.", "turn off: tắt.")),
], """• a few + danh từ đếm được. • more than. • travel by. • allow sb to V. • set off.""",
"""Tàu Thống Nhất không nhanh lắm, nhưng là một trong những cách tốt nhất để ngắm Việt Nam. Đường sắt dài 1.726 ki-lô-mét từ Hà Nội đến Thành phố Hồ Chí Minh, và cả hành trình mất khoảng ba mươi lăm tiếng.

Mỗi ngày chỉ có {1} vài chuyến tàu theo mỗi chiều, nên bạn hãy đặt vé sớm, nhất là trước Tết. Giường nằm đắt {2} hơn ghế ngồi, nhưng đáng tiền nếu bạn muốn ngủ ngon.

Phần lớn khách đi tàu nói đoạn đẹp nhất là giữa Huế và Đà Nẵng. Tàu leo chậm rãi qua đèo Hải Vân, một bên là núi xanh, bên kia là biển biếc. Nếu {3} đi bằng máy bay, bạn sẽ bỏ lỡ tất cả. Ô cửa sổ rộng {4} cho phép bạn chụp ảnh mà không cần rời chỗ.

Hãy cố {5} khởi hành từ Huế vào buổi sáng, khi ánh sáng rất đẹp. Mang theo ít hoa quả và một cuốn sách hay, và đừng ngại: người trên tàu rất thích trò chuyện.""")

reading = ("""Does your teenager answer every question with “fine” or “I don't know”? Don't worry. Most parents have the same problem, and it does not mean that your child has stopped loving you. Between twelve and sixteen, young people want to be more independent. They need to have some secrets, even if there is nothing bad to hide.

Phones often make things harder. If you shout “Put that thing down!”, your son or daughter will probably go to their room and close the door. It is better to agree on a few rules together, such as no phones at dinner. And remember that the rules are for parents, too!

Choose a good moment to talk. Many teenagers find it easier to speak when nobody is looking straight at them, for example in the car, or while you are washing the dishes together. Ask about something they enjoy, not only about marks. When they start talking, listen to the end and don't give advice too soon.

Finally, know when to get help. If a child suddenly stops eating, sleeps very badly or gives up all their friends for more than two weeks, something may be wrong. In that case, talk to a doctor or a teacher that your child trusts.""", [
 ask("Who is this passage written for?", "Parents|Doctors|Teenagers|Teachers", "Xem người viết gọi ai là you: your teenager, your child.", "Does your teenager … → viết cho cha mẹ.", ("Bác sĩ là người giúp đỡ.", "Thiếu niên là đối tượng được nói đến.", "Giáo viên là người giúp đỡ."), "Bài viết dành cho ai? – Cha mẹ."),
 ask("What is the writer trying to do?", "Give helpful advice|Tell a funny story|Sell mobile phones|Say sorry to teenagers", "Hỏi mục đích: bài có nhiều câu khuyên (It is better to …, Choose …).", "Các câu mệnh lệnh nêu lời khuyên.", ("Bài không kể chuyện vui.", "Bài không bán điện thoại.", "Bài không xin lỗi."), "Tác giả muốn làm gì? – Đưa ra lời khuyên có ích."),
 ask("Why do teenagers often say little to their parents?", "They want to be more independent.|They have stopped loving their parents.|They always have something bad to hide.|They are tired of washing the dishes.", "Tìm lí do ở đoạn 1.", "Đoạn 1: young people want to be more independent.", ("Trái với bài: it does not mean ….", "Bài nói even if there is nothing bad to hide.", "Rửa bát là lúc dễ nói chuyện."), "Vì sao thiếu niên thường ít nói với cha mẹ? – Vì muốn độc lập hơn."),
 ask("According to the writer, when do many teenagers find it easier to talk?", "When nobody is looking straight at them.|When their parents ask about marks.|When they are using their phones.|When they are given advice quickly.", "Tìm easier to speak ở đoạn 3.", "Đoạn 3: when nobody is looking straight at them.", ("Bài khuyên không chỉ hỏi về điểm.", "Điện thoại làm mọi việc khó hơn.", "Bài khuyên đừng vội cho lời khuyên."), "Khi nào nhiều thiếu niên dễ nói chuyện hơn? – Khi không ai nhìn thẳng vào họ."),
 ask("What should parents do if a child stops eating for a long time?", "Speak to a doctor or a teacher.|Take away the child's phone.|Make new rules for dinner.|Wait for two more months.", "Tìm stops eating ở đoạn cuối.", "Đoạn 4: talk to a doctor or a teacher that your child trusts.", ("Bài không khuyên vậy.", "Quy định bữa tối nói về điện thoại.", "Quá hai tuần là cần giúp đỡ."), "Cha mẹ nên làm gì nếu con bỏ ăn lâu ngày? – Nói chuyện với bác sĩ hoặc giáo viên."),
], """Bài đọc là lời khuyên cho cha mẹ có con tuổi thiếu niên. Câu Who … written for: xem đại từ you chỉ ai.""",
"""Con bạn có trả lời mọi câu hỏi bằng “bình thường” hay “con không biết” không? Đừng lo. Phần lớn cha mẹ gặp vấn đề này, và nó không có nghĩa là con hết yêu bạn. Từ mười hai đến mười sáu tuổi, các em muốn độc lập hơn. Các em cần có vài bí mật, dù chẳng có gì xấu phải giấu.

Điện thoại thường làm mọi việc khó hơn. Nếu bạn quát “Bỏ cái đó xuống!”, con có thể sẽ về phòng và đóng cửa lại. Tốt hơn là cùng nhau thống nhất vài quy định, như không dùng điện thoại trong bữa tối. Và hãy nhớ quy định áp dụng cho cả cha mẹ nữa!

Hãy chọn lúc thích hợp để nói chuyện. Nhiều thiếu niên thấy dễ nói hơn khi không ai nhìn thẳng vào mình, ví dụ trên ô tô, hoặc khi cùng nhau rửa bát. Hãy hỏi về điều các em thích, không chỉ hỏi về điểm số. Khi con bắt đầu nói, hãy nghe đến hết và đừng vội khuyên bảo.

Cuối cùng, hãy biết khi nào cần giúp đỡ. Nếu một đứa trẻ đột nhiên bỏ ăn, ngủ rất kém hoặc xa lánh hết bạn bè hơn hai tuần, có thể có chuyện không ổn. Khi đó, hãy nói chuyện với bác sĩ hoặc một giáo viên mà con tin tưởng.""")

rws = ([
 rw("They have planted hundreds of trees along this road.", "Hundreds of trees", "have been planted along this road {|by them}", "Bị động hiện tại hoàn thành: have been + V3.", "have planted → have been planted.", "Hàng trăm cây xanh đã được trồng dọc con đường này."),
 rw("I haven't eaten sushi before.", "This is the first time", "{that |}{I have|I've} {ever |}eaten sushi", "haven't V3 before = This is the first time + have V3.", "haven't eaten before → the first time I have eaten.", "Đây là lần đầu tôi ăn sushi."),
 rw("The bag is so heavy that Mai can't lift it.", "The bag is too", "heavy for Mai to lift", "so … that … can't = too … for sb to V (bỏ it).", "so heavy that → too heavy for Mai to lift.", "Chiếc túi quá nặng, Mai không nhấc nổi."),
 rw("“Why don't we plant some flowers in the school yard?” said Hoang.", "Hoang suggested", "planting some flowers in the {school yard|schoolyard} || {that |}{we|they} {should |}plant some flowers in the {school yard|schoolyard}", "Why don't we … → suggested + V-ing.", "Why don't we plant → suggested planting.", "Hoàng gợi ý trồng hoa ở sân trường."),
 rw("In spite of the noise, the baby slept well.", "Although", "it was {|very }noisy, the baby slept well || there was {|a lot of |much |some |so much }noise, the baby slept well", "In spite of + danh từ = Although + mệnh đề.", "the noise → it was noisy.", "Mặc dù ồn ào, em bé vẫn ngủ ngon."),
], """• have been V3. • the first time + have V3. • too … for sb to V. • suggested + V-ing. • Although + mệnh đề.""")

cues = ([
 cu("Next summer / they / visit / Da Lat, / which / be / famous / its flowers.", "Next summer{|,} they {will|are going to} visit Da Lat, which is famous for its flowers || Next summer{|,} they are visiting Da Lat, which is famous for its flowers || Next summer{|,} they'll visit Da Lat, which is famous for its flowers || Next summer{|,} they're {going to visit|visiting} Da Lat, which is famous for its flowers", "Mệnh đề quan hệ which; famous for.", "will visit Da Lat, which is famous for.", "Mùa hè tới họ sẽ thăm Đà Lạt, nơi nổi tiếng về hoa."),
 cu("My sister / wish / she / can / cook / as well as / our mother.", "My sister wishes {that |}she could cook as well as our mother", "wish + could + V; as well as.", "can → could.", "Chị tôi ước nấu ăn giỏi như mẹ."),
 cu("The visitor / ask / me / whether / I / live / that village.", "The visitor asked me whether I {lived|live} in that village", "Câu hỏi gián tiếp: whether + lùi thì.", "asked … whether I lived in.", "Người khách hỏi tôi có sống ở ngôi làng đó không."),
 cu("If / you / not / finish / your homework, / you / can / not / go out / your friends.", "If you {don't|do not} finish your homework, you {can't|cannot|can not} go out with your friends || If you {haven't|have not} finished your homework, you {can't|cannot|can not} go out with your friends", "If + hiện tại đơn, can + V; go out with.", "don't finish → can't go out with.", "Nếu chưa làm xong bài tập, con không được đi chơi với bạn."),
 cu("Nga / be / absent / work / since / she / hurt / her back.", "Nga has been absent from work since she hurt her back", "since + quá khứ đơn → hiện tại hoàn thành; absent from.", "has been absent from work since.", "Nga nghỉ làm từ khi bị đau lưng."),
], """• which is famous for. • wish + could. • asked whether + lùi thì. • If … not, can't. • has been absent from … since.""")

build(37, Y20, phon, mcq, wfs, cl, reading, rws, cues)
