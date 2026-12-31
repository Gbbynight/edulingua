from kit7 import *

mcq = (
 mc(G, "Computers ___ part of our daily life since the 1990s.", "have been|has been|were|are", "since + hiện tại hoàn thành; chủ ngữ số nhiều.", "Computers … have been.", ("Chủ ngữ số nhiều.", "since không đi với quá khứ đơn ở mệnh đề chính.", "since không đi với hiện tại đơn ở đây."), "Máy tính là một phần cuộc sống hằng ngày từ những năm 1990."),
 mc(G, "“Who cooks dinner in your family?” – “My father ___.”", "does|is|has|do", "Trả lời ngắn dùng trợ động từ does.", "cooks → does.", ("Động từ chính là cooks, không phải be.", "Hiện tại đơn dùng does.", "My father là số ít."), "“Nhà bạn ai nấu bữa tối?” – “Bố mình.”"),
 mc(G, "Tell your brother ___ his bicycle in the doorway.", "not to leave|don't leave|not leave|not leaving", "tell sb not to V.", "Tell … not to leave.", ("Sau tân ngữ cần to V.", "Thiếu to.", "Cần to V, không dùng V-ing."), "Bảo em trai bạn đừng để xe đạp ở lối cửa."),
 mc(G, "He remembers the town ___ he spent his early years.", "where|which|when|what", "where thay cho nơi chốn.", "He spent his early years in the town → where.", ("which cần in.", "when chỉ thời gian.", "what không thay cho danh từ."), "Ông ấy nhớ thị trấn nơi mình sống những năm đầu đời."),
 mc(G, "I don't mind the rain, but I object to ___ in the cold.", "waiting|wait|waited|have waited", "object to + V-ing: phản đối.", "object to waiting.", ("to ở đây là giới từ.", "Sau giới từ cần V-ing.", "Sau giới từ cần V-ing."), "Tôi không ngại mưa, nhưng tôi không chịu đợi ngoài trời lạnh."),
 mc(G, "She got the part in the play ___ she had never acted before.", "even though|despite|because|so that", "even though + mệnh đề: mặc dù.", "Chưa từng diễn mà được vai.", ("despite + danh từ/V-ing.", "because: vì, sai nghĩa.", "so that: để."), "Cô ấy được nhận vai trong vở kịch dù chưa từng diễn."),
 mc(G, "Don't let the milk ___ on the table all day.", "stand|to stand|standing|stood", "let + O + V nguyên mẫu.", "let the milk stand.", ("let không đi với to V.", "let không đi với V-ing.", "Cần nguyên mẫu."), "Đừng để sữa trên bàn cả ngày."),
 mc(V, "Too much sun can ___ great harm to your skin.", "do|make|give|put", "do harm to: gây hại cho.", "do great harm.", ("Không nói make harm.", "Không nói give harm.", "Không nói put harm."), "Nắng quá nhiều có thể gây hại lớn cho da."),
 mc(G, "If only my brother ___ listen to me instead of arguing all the time!", "would|will|may|can", "If only + S + would V: ước ai thay đổi.", "If only he would listen.", ("Không dùng will sau If only.", "Không dùng may.", "Không dùng can."), "Giá mà em tôi chịu nghe lời tôi thay vì cãi suốt!"),
 mc(C, "“May I use your phone, please?” – “___”", "Of course. Go ahead.|No, thanks.|It's mine.|Yes, I may.", "Of course. Go ahead: tất nhiên, cứ dùng.", "Cho phép người hỏi.", ("Dùng từ chối lời mời.", "Không trả lời câu hỏi.", "Người được hỏi không nói vậy."), "“Mình dùng điện thoại của bạn được không?” – “Tất nhiên. Cứ dùng đi.”"),
 """• have been since. • My father does. • tell sb not to V. • the town where. • object to V-ing. • even though. • let O V. • do harm to. • If only … would.""")

verbs = (
 vb("The children look forward to ___ (spend) Tet with their grandparents.", "spending", "look forward to + V-ing.", "to là giới từ → spending.", "Bọn trẻ mong được đón Tết cùng ông bà."),
 vb("My aunt always avoids ___ (drive) in the rush hour.", "driving", "avoid + V-ing.", "avoids → driving.", "Dì tôi luôn tránh lái xe vào giờ cao điểm."),
 vb("Her parents never allowed her ___ (go) out alone at night.", "to go", "allow sb to V.", "allowed her → to go.", "Bố mẹ không bao giờ cho cô ấy ra ngoài một mình buổi tối."),
 vb("Last week the headmaster ___ (give) every winner a dictionary.", "gave", "Last week → quá khứ đơn.", "give → gave.", "Tuần trước thầy hiệu trưởng tặng mỗi người thắng một cuốn từ điển."),
 vb("Look! The baby ___ (try) to stand up.", "{is|'s} trying", "Look! → hiện tại tiếp diễn.", "is trying.", "Nhìn kìa! Em bé đang cố đứng dậy."),
 """• look forward to V-ing. • avoid V-ing. • allow sb to V. • Last week + quá khứ đơn. • Look! + is V-ing.""")

wfs = (
 fw("My grandparents enjoy old ___ films with a lot of fighting. (ACT)", "action", "act → action: hành động.", "action film: phim hành động.", "Ông bà tôi thích phim hành động cũ có nhiều cảnh đánh nhau.", ["action|ˈækʃn|hành động"]),
 fw("She tried to open the jar three times but she was ___. (SUCCEED)", "unsuccessful", "succeed → successful → unsuccessful: không thành công.", "but → nghĩa phủ định.", "Cô ấy thử mở lọ ba lần nhưng không được.", ["unsuccessful|ˌʌnsəkˈsesfl|không thành công"]),
 fw("The road is too narrow, so it will be ___ next year. (WIDE)", "widened", "wide → widen (động từ): mở rộng; bị động dùng V3.", "will be + V3.", "Đường quá hẹp nên năm sau sẽ được mở rộng.", ["widen|ˈwaɪdn|mở rộng"]),
 fw("Wear a helmet for your own ___. (SAFE)", "safety", "safe → safety: sự an toàn.", "your own + danh từ.", "Hãy đội mũ bảo hiểm vì an toàn của chính bạn.", ["safety|ˈseɪfti|sự an toàn"]),
 fw("Football is popular all over the world, so the World Cup is a ___ event. (WORLD)", "worldwide", "world → worldwide: toàn cầu.", "a + tính từ + event.", "Bóng đá phổ biến khắp nơi, nên World Cup là sự kiện toàn cầu.", ["worldwide|ˌwɜːldˈwaɪd|toàn cầu"]),
 """• act → action. • unsuccessful. • wide → widen. • safe → safety. • world → worldwide.""")

errors = (
 fix("My sister always avoids [to meet] my eyes when she has done something wrong.", "meeting", "avoid + V-ing.", "to meet → meeting.", "Em gái tôi luôn tránh nhìn vào mắt tôi khi làm sai điều gì."),
 fix("Tet is the time [which] families get together.", "when|that", "when thay cho thời gian.", "the time → when.", "Tết là thời gian các gia đình sum họp."),
 fix("This cake is made [by] flour, eggs and sugar.", "from|with|of", "made from/with: làm từ các nguyên liệu; made by + người làm.", "by → from.", "Bánh này làm từ bột, trứng và đường."),
 fix("Mr. Hai has his son [washed] the car every Sunday.", "wash", "have sb + V: nhờ/bảo ai làm gì.", "his son → wash.", "Chủ nhật nào ông Hải cũng bảo con trai rửa xe."),
 fix("Not only Nam but also his sisters [plays] the violin.", "play", "Not only A but also B: động từ chia theo B.", "his sisters → play.", "Không chỉ Nam mà các chị của bạn ấy cũng chơi vi-ô-lông."),
 """• avoid V-ing. • the time when. • made from. • have sb V. • Not only … but also + chia theo B.""")

preps = (
 pp("My great-grandmother died ___ the age of ninety-two.", "at", "at the age of: ở tuổi.", "at the age of.", "Cụ tôi mất ở tuổi chín mươi hai."),
 pp("She wrote her name ___ the first page of the book.", "on", "on + trang sách.", "on the first page.", "Cô ấy viết tên lên trang đầu cuốn sách."),
 pp("The mountain is covered ___ snow all year round.", "with|in|by", "covered with/in: phủ đầy.", "covered with snow.", "Ngọn núi phủ tuyết quanh năm."),
 pp("I borrowed this umbrella ___ my neighbour.", "from", "borrow sth from sb: mượn của ai.", "borrowed … from.", "Tôi mượn chiếc ô này của hàng xóm."),
 pp("The dog ran ___ the cat, but it couldn't catch it.", "after", "run after: đuổi theo.", "Chó đuổi mèo → after.", "Con chó đuổi theo con mèo nhưng không bắt được."),
 """• at the age of • on the page • covered with • borrow from • run after""")

cl = ("""In 1804 a French engineer called Joseph Jacquard built a machine that could make cloth with pictures in it. The machine followed orders from cards with small holes. An Englishman {1} Ada Lovelace knew well saw that numbers could be stored in the same way. His name was Charles Babbage, and he spent most of his life {2} to build a machine that could do difficult sums.

Ada, the daughter of a famous poet, was very good {3} mathematics. In 1843 she wrote notes that explained how the machine {4} work, step by step. Many people call these notes the first computer program. Sadly, the machine was never finished, {5} her idea lives on in every computer we use today.""", [
 ("that|which|whose|what", "Đại từ quan hệ chỉ người làm tân ngữ: that/whom.", "An Englishman that Ada knew.", ("which chỉ vật.", "whose: của ai.", "what không đứng sau danh từ.")),
 ("trying|to try|tried|try", "spend time + V-ing.", "spent most of his life trying.", ("spend time không đi với to V.", "Cần V-ing.", "Cần V-ing.")),
 ("at|in|on|for", "good at: giỏi về.", "good at mathematics.", ("Sai giới từ.", "Sai giới từ.", "good for: tốt cho.")),
 ("would|will|has|is", "Tương lai trong quá khứ: would + V.", "explained how … would work.", ("Câu ở quá khứ.", "has cần V3.", "is không đi với work.")),
 ("but|because|so|unless", "but: nhưng.", "Máy không xong nhưng ý tưởng còn mãi.", ("because: vì.", "so: vì vậy.", "unless: trừ khi.")),
], """• that + mệnh đề. • spend … V-ing. • good at. • would work. • but.""",
"""Năm 1804, một kĩ sư người Pháp tên Joseph Jacquard làm ra chiếc máy có thể dệt vải có hình. Máy làm theo lệnh từ những tấm bìa có lỗ nhỏ. Một người Anh {1} mà Ada Lovelace quen nhận ra rằng các con số có thể được lưu trữ theo cách đó. Tên ông là Charles Babbage, và ông dành phần lớn cuộc đời {2} cố gắng chế tạo chiếc máy có thể làm phép tính khó.

Ada, con gái một nhà thơ nổi tiếng, rất giỏi {3} về toán. Năm 1843 bà viết những ghi chú giải thích chiếc máy {4} sẽ hoạt động thế nào, từng bước một. Nhiều người gọi những ghi chú này là chương trình máy tính đầu tiên. Đáng buồn là chiếc máy không bao giờ hoàn thành, {5} nhưng ý tưởng của bà sống mãi trong mọi chiếc máy tính ta dùng hôm nay.""")

reading = ("""A picnic always sounds wonderful. You think of a blue sky, soft grass and a basket full of good things to eat. Last April my family learnt that real picnics can be rather different.

We left home at eight. By nine we were lost, because Dad had said that he did not need a map. When we finally found the lake, the best place under the trees had been taken by another family with a very loud radio. We sat in the sun near some bushes instead. Five minutes later we discovered that ants loved the bushes, too.

Mum opened the basket and went quiet. She had packed plates, cups, a cake and a bottle of fish sauce, but the rice and the chicken were still on the kitchen table. So we ate cake with our fingers and laughed. Then the first drops of rain fell. We ran to the car, and Dad could not find the key. My little brother was holding it. He had been playing with it since breakfast.

At home we spread a cloth on the living-room floor, brought out the chicken and had a second picnic. There were no ants, and nobody needed a map.""", [
 ask("Why did the family get lost?", "Dad did not bring a map.|The weather was bad.|The lake was closed.|Mum gave the wrong address.", "Tìm map ở đoạn 2.", "Đoạn 2: Dad had said that he did not need a map.", ("Mưa đến sau.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao cả nhà bị lạc? – Bố không mang bản đồ."),
 ask("What was the problem with the place where they sat?", "There were insects.|It was too noisy to talk.|It was too dark.|It was near the road.", "Tìm ants ở đoạn 2.", "Đoạn 2: ants loved the bushes, too.", ("Tiếng đài là ở chỗ của gia đình khác.", "Họ ngồi ngoài nắng.", "Bài không nói vậy."), "Chỗ họ ngồi có vấn đề gì? – Có côn trùng."),
 ask("Which of these did Mum forget to bring?", "The chicken|The cake|The cups|The fish sauce", "Tìm still on the kitchen table.", "Đoạn 3: the rice and the chicken were still on the kitchen table.", ("Họ đã ăn bánh ngọt.", "Mẹ có mang cốc.", "Mẹ có mang nước mắm."), "Mẹ quên mang thứ nào? – Thịt gà."),
 ask("Where was the car key?", "In the little brother's hand|In the basket|On the kitchen table|Under the trees", "Tìm key ở đoạn 3.", "Đoạn 3: My little brother was holding it.", ("Trong giỏ có đồ ăn.", "Trên bàn là cơm và gà.", "Bài không nói vậy."), "Chìa khóa xe ở đâu? – Trong tay em trai."),
 ask("How did the day end?", "Happily, with a meal at home|Sadly, because everyone was angry|With a walk by the lake|With dinner at a restaurant", "Đọc đoạn cuối.", "had a second picnic ở phòng khách.", ("Họ cười, không giận.", "Trời mưa nên họ về.", "Bài không nói vậy."), "Ngày hôm đó kết thúc ra sao? – Vui vẻ với bữa ăn ở nhà."),
], """Câu chuyện vui về một buổi dã ngoại gặp nhiều trục trặc.""",
"""Dã ngoại nghe lúc nào cũng tuyệt vời. Bạn nghĩ đến bầu trời xanh, bãi cỏ mềm và một giỏ đầy đồ ăn ngon. Tháng Tư vừa rồi gia đình tôi biết rằng dã ngoại thật có thể khá khác.

Chúng tôi rời nhà lúc tám giờ. Đến chín giờ thì bị lạc, vì bố nói không cần bản đồ. Khi cuối cùng cũng tìm thấy hồ, chỗ đẹp nhất dưới tán cây đã có gia đình khác với chiếc đài rất to. Chúng tôi đành ngồi ngoài nắng gần mấy bụi cây. Năm phút sau chúng tôi phát hiện kiến cũng thích những bụi cây ấy.

Mẹ mở giỏ và lặng đi. Mẹ đã xếp đĩa, cốc, bánh ngọt và một chai nước mắm, nhưng cơm và gà vẫn ở trên bàn bếp. Thế là chúng tôi ăn bánh bằng tay và cười. Rồi những giọt mưa đầu tiên rơi. Chúng tôi chạy ra xe, và bố không tìm thấy chìa khóa. Em trai tôi đang cầm nó. Em đã chơi với nó từ bữa sáng.

Về nhà, chúng tôi trải tấm khăn ra sàn phòng khách, mang gà ra và có buổi dã ngoại thứ hai. Không có kiến, và chẳng ai cần bản đồ.""")

rws = (
 rw("I would like you to help me with this exercise.", "Would you mind", "helping me with this exercise", "Would you mind + V-ing.", "→ helping me.", "Bạn giúp mình bài tập này được không?"),
 rw("My uncle cycled to work when he was young, but now he drives.", "My uncle used", "to cycle to work when he was young {|, but now he drives}", "used to V: đã từng.", "cycled … but now → used to cycle.", "Chú tôi từng đạp xe đi làm khi còn trẻ."),
 rw("The weather was so bad that they cancelled the match.", "It was such", "bad weather that they cancelled the match", "so + adj + that = such + adj + N + that.", "weather không đếm được → không a.", "Thời tiết xấu đến mức họ hủy trận đấu."),
 rw("Phuong hasn't been to the dentist's for a year.", "The last time", "Phuong {went to|was at|visited} the dentist's was {a|one} year ago || Phuong {went to|visited} the dentist was {a|one} year ago", "haven't V3 for = The last time … was … ago.", "for a year → a year ago.", "Lần cuối Phương đi nha sĩ là cách đây một năm."),
 rw("Someone has taken my umbrella.", "My umbrella", "has been taken", "Bị động hiện tại hoàn thành: has been V3.", "has taken → has been taken.", "Ô của tôi bị ai lấy mất."),
 """• Would you mind V-ing. • used to V. • such + adj + N + that. • The last time … was … ago. • has been V3.""")

cues = (
 cu("This / be / the house / my father / born.", "This is the house where my father was born || This is the house in which my father was born || This is the house {|which |that }my father was born in", "where + mệnh đề; be born.", "the house where … was born.", "Đây là ngôi nhà nơi bố tôi sinh ra."),
 cu("We / be / late / because / our bus / break down / on the way.", "We were late because our bus {broke|had broken} down on the way", "break down: hỏng; quá khứ đơn.", "broke down on the way.", "Chúng tôi đến muộn vì xe buýt hỏng giữa đường."),
 cu("My mother / not allow / me / swim / this river.", "My mother {does not|doesn't|did not|didn't} allow me to swim in this river", "allow sb to V.", "doesn't allow me to swim in.", "Mẹ không cho tôi bơi ở con sông này."),
 cu("My brother / good / draw / animals.", "My brother {is|was} good at drawing animals", "good at + V-ing.", "is good at drawing.", "Anh tôi giỏi vẽ động vật."),
 cu("Students / should / be / taught / how / save / energy.", "Students should be taught how to save energy", "should be V3; how to V.", "should be taught how to save.", "Học sinh nên được dạy cách tiết kiệm năng lượng."),
 """• the house where. • break down. • allow sb to V. • good at V-ing. • should be taught how to.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
