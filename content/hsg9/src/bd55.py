from kit9 import *

mcq = ([
 mc(G, "An, Bao and Chi are twelve, thirteen and fifteen years old ___.", "respectively|respectfully|respectably|respected", "respectively: lần lượt, theo thứ tự.", "Ba tên – ba tuổi → respectively.", ("respectfully: một cách kính trọng.", "respectably: đứng đắn.", "respected: được kính trọng."), "An, Bảo và Chi lần lượt mười hai, mười ba và mười lăm tuổi."),
 mc(G, "That old film is worth ___ at least twice.", "seeing|to see|being seen it|see", "be worth V-ing: đáng.", "→ worth seeing.", ("Không dùng to V.", "Thừa it.", "Không dùng V nguyên mẫu."), "Bộ phim cũ đó đáng xem ít nhất hai lần."),
 mc(G, "I wish I ___ so much ice cream last night. My stomach hurts.", "hadn't eaten|didn't eat|haven't eaten|wouldn't eat", "wish + quá khứ hoàn thành: tiếc việc đã qua.", "last night → hadn't eaten.", ("wish + V2: tiếc ở hiện tại.", "Sai thì.", "wish … would không dùng với chính mình."), "Giá mà tối qua tôi không ăn nhiều kem thế. Tôi đau bụng quá."),
 mc(G, "It is vital that every climber ___ a helmet.", "wear|wears to|wore|is worn", "It is vital that + S + V nguyên mẫu.", "→ wear.", ("Thừa to.", "Sai thì.", "Bị động, sai nghĩa."), "Điều tối quan trọng là mọi người leo núi phải đội mũ bảo hiểm."),
 mc(G, "The twins, ___ mother is a pilot, have been to twenty countries.", "whose|who|which|their", "whose + danh từ: sở hữu.", "their mother → whose mother.", ("who thay cho người, không chỉ sở hữu.", "which chỉ vật.", "their không nối được mệnh đề."), "Cặp song sinh có mẹ là phi công đã tới hai mươi nước."),
 mc(G, "“How much did your bike cost?” – “I'd rather ___.”", "not say|don't say|not to say|not saying", "would rather (not) + V nguyên mẫu.", "→ I'd rather not say.", ("Sai cấu trúc.", "Không có to.", "Không dùng V-ing."), "“Xe đạp của bạn giá bao nhiêu?” – “Tớ không muốn nói.”"),
 mc(V, "It's time to put an end ___ all this shouting.", "to|of|on|for", "put an end to: chấm dứt.", "→ put an end to.", ("Không nói put an end of.", "Không nói put an end on.", "Không nói put an end for."), "Đã đến lúc chấm dứt trò la hét này."),
 mc(V, "Our class ___ two million dong for the animal shelter by washing cars.", "raised|rose|grew|lifted up", "raise money: gây quỹ.", "→ raised two million dong.", ("rise là nội động từ.", "grow: trồng, tăng.", "lift up: nhấc lên."), "Lớp tôi gây quỹ được hai triệu đồng cho trạm cứu hộ động vật nhờ rửa xe."),
 mc(V, "However angry he is, he never ___ to violence.", "resorts|results|restores|resists", "resort to: phải dùng tới (cách xấu).", "+ to violence → resorts.", ("result in/from.", "restore: khôi phục.", "resist: chống lại."), "Dù giận đến đâu, ông ấy cũng không bao giờ dùng bạo lực.", ["resort to|rɪˈzɔːt tə|phải dùng tới"]),
 mc(V, "Our food ___ out on the third day, so we ate berries.", "gave|went|put|made", "give out: cạn, hết.", "food → gave out (= ran out).", ("go out: ra ngoài, tắt.", "put out: dập tắt.", "make out: nhìn ra."), "Ngày thứ ba chúng tôi hết đồ ăn nên phải ăn quả mọng."),
 mc(V, "The town is full of ___ during the film festival. I once stood behind an actor in the chemist's.", "celebrities|celebrations|celebrating|celebrated", "celebrity: người nổi tiếng.", "actor → celebrities.", ("celebration: lễ kỉ niệm.", "V-ing.", "celebrated: nổi tiếng (tính từ)."), "Trong liên hoan phim, thị trấn đầy người nổi tiếng. Có lần tôi đứng sau một diễn viên trong hiệu thuốc.", ["celebrity|səˈlebrəti|người nổi tiếng"]),
 mc(C, "“I think that your sister is a wonderful singer.” – “___”", "It's nice of you to say so.|No doubt you are it.|Never mind.|You're welcome.", "Đáp lại lời khen.", "→ It's nice of you to say so.", ("Sai ngữ pháp.", "Never mind: không sao đâu.", "Đáp lại lời cảm ơn."), "“Tớ nghĩ em gái cậu hát tuyệt lắm.” – “Cậu nói vậy thật tử tế.”"),
], """• respectively. • be worth V-ing. • wish + had V3. • It is vital that S V. • whose. • would rather not V. • put an end to; raise money; resort to; give out; celebrity; It's nice of you to say so.""")

wfs = ([
 fw("Coffee and tea look ___, but both can keep you awake. (SIMILAR)", "dissimilar", "similar → dissimilar: khác nhau.", "but both → vế trước nói chúng khác nhau.", "Cà phê và trà trông khác nhau, nhưng cả hai đều có thể khiến bạn mất ngủ.", ["dissimilar|dɪˈsɪmɪlə|khác nhau"]),
 fw("The factory closed, and ___ in the town rose to one in five. (EMPLOY)", "unemployment", "employ → employment → unemployment: nạn thất nghiệp.", "Nhà máy đóng cửa → nghĩa phủ định.", "Nhà máy đóng cửa, và tỉ lệ thất nghiệp trong thị trấn tăng tới một phần năm.", ["unemployment|ˌʌnɪmˈplɔɪmənt|nạn thất nghiệp"]),
 fw("Uncle Tai is so ___ that he once packed three left shoes. (ORGANIZE)", "disorganized|disorganised|unorganized|unorganised", "organize → disorganized: thiếu ngăn nắp, lộn xộn.", "so + tính từ; ba chiếc giày trái → phủ định.", "Chú Tài lộn xộn đến mức có lần xếp vào va li ba chiếc giày trái.", ["disorganized|dɪsˈɔːɡənaɪzd|thiếu ngăn nắp"]),
 fw("The losers showed great ___ by carrying the winner on their shoulders. (SPORT)", "sportsmanship", "sport → sportsman → sportsmanship: tinh thần thể thao.", "great + danh từ.", "Những người thua cuộc thể hiện tinh thần thể thao tuyệt vời khi công kênh người thắng trên vai.", ["sportsmanship|ˈspɔːtsmənʃɪp|tinh thần thể thao"]),
 fw("Feeding the fish is your ___, not mine. (RESPONSIBLE)", "responsibility", "responsible → responsibility: trách nhiệm.", "your + danh từ.", "Cho cá ăn là trách nhiệm của em, không phải của anh.", ["responsibility|rɪˌspɒnsəˈbɪləti|trách nhiệm"]),
 fw("Water is ___ in the north but not in the south. (ABUNDANCE)", "abundant", "abundance → abundant: dồi dào.", "is + tính từ.", "Nước dồi dào ở miền bắc nhưng không dồi dào ở miền nam.", ["abundant|əˈbʌndənt|dồi dào"]),
 fw("In many poems the wind is ___ as an angry old man. (PERSON)", "personified", "person → personify: nhân hóa.", "is + V3.", "Trong nhiều bài thơ, gió được nhân hóa thành một ông già giận dữ.", ["personify|pəˈsɒnɪfaɪ|nhân hóa"]),
 fw("Spicy soups are ___ of the cooking in this region. (CHARACTER)", "characteristic", "character → characteristic (of): đặc trưng của.", "are + tính từ + of.", "Các món xúp cay là đặc trưng của ẩm thực vùng này.", ["characteristic|ˌkærəktəˈrɪstɪk|đặc trưng"]),
], """• dissimilar, disorganized, abundant, characteristic. • unemployment, sportsmanship, responsibility. • personified.""")

errors = ([
 fix("Look both ways when [cross] a busy road.", "crossing|you cross|you are crossing|you're crossing", "when + V-ing (rút gọn).", "→ when crossing.", "Hãy nhìn cả hai phía khi qua đường đông."),
 fix("They spent one night in a [five-stars] hotel and a week in a tent.", "five-star|five star|5-star", "Tính từ ghép số + danh từ số ít.", "→ a five-star hotel.", "Họ ở một đêm trong khách sạn năm sao và một tuần trong lều."),
 fix("The bridge which joins the two islands [were] opened last year.", "was", "Chủ ngữ The bridge: số ít.", "→ The bridge … was opened.", "Cây cầu nối hai hòn đảo được khánh thành năm ngoái."),
 fix("One good tractor can [make] the work of twenty men.", "do", "do the work of.", "→ do the work.", "Một chiếc máy kéo tốt làm được việc của hai mươi người."),
 fix("By [mix] blue and yellow you can get green.", "mixing", "By + V-ing: bằng cách.", "→ By mixing.", "Trộn màu xanh dương với màu vàng, bạn sẽ được màu xanh lá."),
], """• when crossing. • five-star + N. • The bridge … was. • do the work. • By V-ing.""")

preps = ([
 pp("There will be a delay ___ sending out the exam results.", "in", "a delay in V-ing.", "→ a delay in.", "Việc gửi kết quả thi sẽ bị chậm."),
 pp("The old man was knocked ___ by a cyclist but wasn't hurt.", "down|over", "knock down: húc ngã.", "→ knocked down.", "Ông cụ bị một người đi xe đạp húc ngã nhưng không bị thương."),
 pp("A fire broke ___ in the kitchen while we were asleep.", "out", "break out: bùng phát.", "→ broke out.", "Một đám cháy bùng lên trong bếp khi chúng tôi đang ngủ."),
 pp("Compared ___ last summer, this one is quite cool.", "with|to", "compared with/to: so với.", "→ Compared with.", "So với mùa hè trước, mùa hè này khá mát."),
 pp("The boy answered ___ the description that the police had given.", "to", "answer to a description: khớp mô tả.", "→ answered to.", "Cậu bé khớp với mô tả mà cảnh sát đưa ra."),
], """• delay in; knock down; break out; compared with/to; answer to a description.""")

cl = ("Đọc bài về một điều mê tín và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""If you break a mirror, people say, you will have seven years of bad luck. Millions of people who do not believe in ghosts or magic still feel uncomfortable {1} they hear the crash.

The idea is very old. Long ago people thought that when you looked into water or a mirror, you {2} your soul. If the picture was broken, the soul must be {3}, too. The Romans believed that life began again every seven years, so it would take that {4} for the damage to be repaired.

There may be a more practical reason as {5}. For centuries mirrors were terribly expensive. A rich family in Venice might pay more for a mirror than {6} a painting. Imagine telling a young servant to be careful with it. “Don't drop it” is easy to forget. “Drop it, and you'll be unlucky for seven years” is {7}.

Of course, there have always been ways to escape. Some people buried the pieces by moonlight. Others threw salt over their left shoulder. My own grandmother broke a mirror in 1960. She swept it {8}, put it in the bin, and won a bicycle the following week. She has been careful with mirrors ever since, however, just in case.""",
[
 ("when|what|unless|whether", "when: khi.", "→ feel uncomfortable when they hear.", ("what không nối mệnh đề này.", "unless: trừ khi.", "whether: liệu có … không.")),
 ("saw|watched|looked|sighted at", "see: nhìn thấy.", "→ you saw your soul.", ("watch: theo dõi (chuyển động).", "look cần at.", "Sai cụm từ.")),
 ("damaged|damaging|damage|damages", "must be + V3: bị tổn hại.", "→ must be damaged.", ("Chủ động: gây hại.", "Danh từ.", "Danh từ số nhiều/động từ chia.")),
 ("long|length|time of|far", "that long = as long as that.", "It would take that long: mất ngần ấy thời gian.", ("Danh từ, thiếu cấu trúc.", "Sai cụm từ.", "far: xa, chỉ khoảng cách.")),
 ("well|good|also|too", "as well: cũng.", "→ as well.", ("Không nói as good theo nghĩa này.", "Không nói as also.", "Không nói as too.")),
 ("for|of|to|with", "pay for + vật.", "pay more for a mirror than for a painting.", ("Không nói pay of.", "pay to + người.", "Không hợp cấu trúc song song.")),
 ("not|none|no|nothing", "is not (easy to forget).", "Rút gọn: … is not.", ("none thay cho danh từ.", "no đứng trước danh từ.", "nothing: không gì cả.")),
 ("up|out of|over|off to", "sweep up: quét gom lại.", "→ swept it up.", ("Thiếu tân ngữ sau of.", "Không hợp nghĩa.", "Sai cụm từ.")),
],
"""• when; must be damaged; that long; as well; pay for; … is not; sweep up.""",
"""Người ta nói nếu làm vỡ gương, bạn sẽ gặp bảy năm xui xẻo. {1}Hàng triệu người không tin ma quỷ hay phép thuật vẫn thấy khó chịu khi nghe tiếng loảng xoảng.

Ý nghĩ này rất cổ xưa. {2}Ngày xưa người ta tin rằng khi nhìn vào mặt nước hay gương, bạn nhìn thấy linh hồn mình. {3}Nếu hình ảnh bị vỡ thì linh hồn chắc cũng bị tổn hại. {4}Người La Mã tin rằng cuộc sống bắt đầu lại sau mỗi bảy năm, nên phải mất ngần ấy thời gian để tổn hại được chữa lành.

{5}Có lẽ còn một lí do thực tế hơn nữa. Trong nhiều thế kỉ, gương đắt khủng khiếp. {6}Một gia đình giàu có ở Venice có thể trả cho chiếc gương nhiều tiền hơn cho một bức tranh. Hãy tưởng tượng phải dặn một người hầu trẻ cẩn thận với nó. "Đừng làm rơi" thì dễ quên. {7}"Làm rơi là xui bảy năm" thì không.

Tất nhiên, lúc nào cũng có cách thoát. Có người chôn các mảnh vỡ dưới ánh trăng. Có người ném muối qua vai trái. Bà tôi làm vỡ một chiếc gương năm 1960. {8}Bà quét gom lại, bỏ vào thùng rác, và tuần sau trúng thưởng một chiếc xe đạp. Thế nhưng từ đó bà luôn cẩn thận với gương, để phòng xa.""")

reading = ("Đọc bài về một vận động viên nhảy cao và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""At school in Oregon, Dick Fosbury was not a promising athlete. He was tall, so he was sent to do the high jump, but he could not learn to do it properly. In those days good jumpers went over the bar face down, or lifted one leg after the other like a pair of scissors. Fosbury's long legs always got in the way.

One afternoon, when he was sixteen, he started to lean back a little as he jumped. It felt better. Over the next two years he leaned back further and further, until he was going over the bar head first and backwards, looking at the sky. His coaches shook their heads. A newspaper printed a photograph of him and called him the world's laziest high jumper. Another said that he looked like a fish flopping in a boat.

There was one thing that made his idea possible. Older jumpers had landed on sand or sawdust, and anybody who came down on the back of the neck would have been badly hurt. Fosbury's school had just bought thick, soft mats.

In 1968 he went to the Olympic Games in Mexico City. At first the crowd laughed. After a while they stopped laughing and began to cheer every jump. One by one the other men went out, and Fosbury won the gold medal with a jump of two metres twenty-four. The Olympic marathon was finishing in the same stadium, but hardly anyone was looking at the runners.

He did not think that he had started a revolution. He told reporters that some children might like to try his style, but that he did not suppose everyone would use it. Eight years later, nearly all the best jumpers were doing the "Fosbury Flop", and today you will hardly see anything else.

Fosbury himself failed to get into the next Olympic team. He went back to university, became an engineer, and spent much of his life designing paths for bicycles. People often asked him to jump at parties. He usually explained, politely, that he had not brought his mat.""",
[
 ask("Why did Fosbury change his way of jumping?", "The usual ways didn't suit his body.|His coach told him to.|He had hurt his neck.|He wanted to make people laugh.", "Tìm ý: “Fosbury's long legs always got in the way.”", "Chân dài nên không nhảy được kiểu thường.", ("“His coaches shook their heads.”", "Bài không nói anh bị thương.", "Người ta cười, nhưng đó không phải mục đích."), "Vì sao Fosbury đổi cách nhảy? – Các kiểu thông thường không hợp với cơ thể anh."),
 ask("What did newspapers think of his style at first?", "They made fun of it.|They said it was dangerous.|They wanted schools to teach it.|They did not notice it.", "Tìm ý: “the world's laziest high jumper”; “like a fish flopping in a boat”.", "Báo chí chế giễu.", ("Bài không nói vậy.", "Bài không nói vậy.", "Họ có in ảnh anh."), "Lúc đầu báo chí nghĩ gì về kiểu nhảy của anh? – Họ đem ra chế giễu."),
 ask("Why were the mats important?", "They made it safe to land on the back.|They helped him to run faster.|They were cheaper than sand.|They made the bar look lower.", "Tìm ý: “anybody who came down on the back of the neck would have been badly hurt”.", "Đệm dày giúp tiếp đất an toàn.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao những tấm đệm quan trọng? – Nhờ chúng, tiếp đất bằng lưng mới an toàn."),
 ask("What does the writer say about the marathon?", "People were too interested in Fosbury to watch it.|Fosbury ran in it.|It was cancelled.|It finished in another city.", "Tìm ý: “hardly anyone was looking at the runners”.", "Khán giả mải xem Fosbury.", ("Fosbury thi nhảy cao.", "Cuộc chạy đang về đích.", "“in the same stadium”"), "Tác giả nói gì về cuộc chạy marathon? – Mọi người mải xem Fosbury nên không để ý."),
 ask("Which sentence about Fosbury is true?", "He didn't expect his style to become so popular.|He won medals at two Olympic Games.|He taught jumping for the rest of his life.|He never went to university.", "Tìm ý: “he did not suppose everyone would use it”.", "Anh không ngờ kiểu nhảy phổ biến đến vậy.", ("Anh không vào được đội tuyển lần sau.", "Anh làm kĩ sư.", "“He went back to university”"), "Câu nào về Fosbury là đúng? – Anh không ngờ kiểu nhảy của mình lại phổ biến như vậy."),
], """• high jump: nhảy cao. • properly: đúng cách. • bar: xà. • lean back: ngả ra sau. • backwards: quay lưng, ngược. • sawdust: mùn cưa. • mat: tấm đệm. • cheer: reo hò. • revolution: cuộc cách mạng.
Mẹo làm bài: “hardly anyone” = gần như không ai; đừng đọc nhầm thành “nhiều người”.""",
"""Hồi còn đi học ở Oregon, Dick Fosbury không phải một vận động viên triển vọng. Anh cao nên được cho tập nhảy cao, nhưng anh không sao học nhảy cho đúng. Thời đó, người nhảy giỏi vượt xà với mặt úp xuống, hoặc nhấc lần lượt từng chân như cái kéo. Đôi chân dài của Fosbury cứ vướng.

Một buổi chiều năm mười sáu tuổi, anh bắt đầu hơi ngả ra sau khi nhảy. Anh thấy dễ hơn. Trong hai năm tiếp theo, anh ngả ra sau ngày càng nhiều, đến khi qua xà bằng đầu trước, lưng quay xuống, mắt nhìn trời. Các huấn luyện viên lắc đầu. Một tờ báo in ảnh anh và gọi anh là người nhảy cao lười nhất thế giới. Một tờ khác nói anh trông như con cá giãy trên thuyền.

Có một điều khiến ý tưởng của anh khả thi. Những người nhảy trước đây tiếp đất trên cát hoặc mùn cưa, và ai rơi xuống bằng gáy hẳn đã bị thương nặng. Trường của Fosbury thì vừa mua những tấm đệm dày và mềm.

Năm 1968 anh dự Thế vận hội ở Mexico City. Lúc đầu khán giả cười. Một lúc sau họ thôi cười và bắt đầu reo hò mỗi lần anh nhảy. Lần lượt những người khác bị loại, và Fosbury giành huy chương vàng với cú nhảy hai mét hai mươi tư. Cuộc chạy marathon Olympic đang về đích ngay trong sân vận động ấy, nhưng gần như chẳng ai nhìn các vận động viên chạy.

Anh không nghĩ mình đã khởi đầu một cuộc cách mạng. Anh nói với phóng viên rằng có thể vài đứa trẻ sẽ thích thử kiểu của anh, nhưng anh không cho rằng ai cũng dùng nó. Tám năm sau, gần như tất cả những người nhảy giỏi nhất đều nhảy "kiểu Fosbury", và ngày nay hầu như bạn không còn thấy kiểu nào khác.

Bản thân Fosbury không vào được đội tuyển Olympic lần sau. Anh quay lại đại học, trở thành kĩ sư, và dành phần lớn đời mình thiết kế đường cho xe đạp. Trong các bữa tiệc, người ta hay nhờ ông nhảy thử. Ông thường lịch sự giải thích rằng ông không mang theo tấm đệm.""")

op = ("Đọc bài về chiếc giỏ đựng điện thoại và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""There is a basket on top of our fridge, and every evening at seven o'clock four telephones go {1} it. They stay there until nine. This was Mum's idea, and at first nobody liked it, {2} Dad, who loves a quiet evening.

The first evening was terrible. We sat round the table and listened {3} the clock. My brother kept touching his empty pocket. Dad said the weather had been nice. We agreed {4} him.

On the third evening the lights went {5}, and we could not even see each other. Mum lit a candle, and Dad told us {6} he had once been chased by a goose on his way to an important interview. He had never told us before. He got the job, he said, partly {7} of the feathers in his hair.

Now we play cards, or cook, or argue. I will not say that I never think about my phone. But last week Mum was ill and forgot to say anything, and at seven o'clock my brother got {8}, collected all four phones and put them in the basket himself. Then he asked Dad to tell the one about the goose.""",
[
 ("into|in|inside", "go into: vào trong.", "→ go into the basket."),
 ("except|but", "nobody … except: không ai, trừ.", "→ except Dad."),
 ("to", "listen to: nghe.", "→ listened to the clock."),
 ("with", "agree with somebody.", "→ agreed with him."),
 ("out|off", "The lights go out: mất điện, đèn tắt.", "→ went out."),
 ("how|that", "tell somebody how …: kể chuyện … thế nào.", "→ told us how he had been chased."),
 ("because", "because of + danh từ: vì.", "→ because of the feathers."),
 ("up", "get up: đứng dậy.", "→ got up."),
],
"""• go into; nobody except; listen to; agree with; the lights went out; told us how; because of; get up.""",
"""{1}Trên nóc tủ lạnh nhà tôi có một chiếc giỏ, và cứ bảy giờ tối là bốn chiếc điện thoại được bỏ vào đó. Chúng nằm đó tới chín giờ. {2}Đây là ý của mẹ, và lúc đầu chẳng ai thích, trừ bố, người vốn thích những buổi tối yên tĩnh.

Buổi tối đầu tiên thật kinh khủng. {3}Chúng tôi ngồi quanh bàn và nghe tiếng đồng hồ. Anh tôi cứ sờ vào cái túi rỗng. Bố nói thời tiết hôm nay đẹp. {4}Chúng tôi đồng ý với bố.

{5}Tối thứ ba thì mất điện, và chúng tôi còn chẳng nhìn thấy nhau. {6}Mẹ thắp nến, và bố kể có lần bố bị một con ngỗng đuổi trên đường đi phỏng vấn quan trọng. Trước đó bố chưa từng kể. {7}Bố nói bố được nhận vào làm một phần là nhờ mấy cái lông ngỗng trên tóc.

Giờ chúng tôi chơi bài, nấu ăn hoặc tranh luận. Tôi sẽ không nói rằng mình không bao giờ nghĩ tới điện thoại. {8}Nhưng tuần trước mẹ ốm và quên nhắc, thế mà đúng bảy giờ anh tôi đứng dậy, gom cả bốn chiếc điện thoại và tự bỏ vào giỏ. Rồi anh nhờ bố kể lại chuyện con ngỗng.""")

rws = ([
 re_("You may use my camera if you promise to be careful with it. → So long ___ to be careful with it, you may use my camera.", ["as you promise"], "So long as = miễn là.", "→ as you promise.", "Miễn là bạn hứa cẩn thận, bạn có thể dùng máy ảnh của tôi."),
 re_("The match was cancelled because of the thick fog. → The thick fog resulted ___ cancelled.", ["in the match being", "in the match getting", "in the match having to be"], "result in + N + V-ing: dẫn đến.", "→ in the match being cancelled.", "Sương mù dày đã khiến trận đấu bị hủy."),
 re_("Although her French was poor, she made many friends in Paris. → Despite ___, she made many friends in Paris.", ["her poor French", "her bad French", "the fact that her French was poor", "having poor French", "speaking poor French", "her French being poor"], "Despite + cụm danh từ.", "→ her poor French.", "Dù tiếng Pháp kém, cô ấy kết được nhiều bạn ở Paris."),
 re_("My uncle finds it strange to drive on the left. → My uncle isn't used ___ on the left.", ["to driving"], "be used to V-ing: quen.", "→ to driving.", "Chú tôi không quen lái xe bên trái."),
 re_("I haven't been to the dentist for two years. → The last ___ to the dentist was two years ago.", ["time I went", "time that I went", "time I had been", "time when I went"], "The last time + S + V2.", "→ time I went.", "Lần cuối tôi đi nha sĩ là hai năm trước."),
 re_("I have seldom eaten such delicious bread. → Seldom ___ such delicious bread.", ["have I eaten", "have I ever eaten"], "Seldom + đảo ngữ.", "→ have I eaten.", "Hiếm khi tôi được ăn bánh mì ngon như thế."),
], """• So long as. • result in N V-ing. • Despite + N. • be used to V-ing. • The last time I went. • Seldom have I.""")

kws = ([
 key("You mustn't open this door for any reason. (SHOULD) → Under no circumstances ___ this door.", ["should you open"], "Under no circumstances + đảo ngữ.", "→ should you open.", "Trong bất kì trường hợp nào bạn cũng không được mở cánh cửa này."),
 key("In some countries it is illegal to pick wild flowers. (LAW) → In some countries it is ___ pick wild flowers.", ["against the law to"], "against the law: trái luật.", "→ against the law to.", "Ở một số nước, hái hoa dại là trái luật."),
 key("My aunt always criticises my clothes. (FAULT) → My aunt always ___ my clothes.", ["finds fault with", "is finding fault with"], "find fault with: chê bai, bắt lỗi.", "→ finds fault with.", "Cô tôi lúc nào cũng chê quần áo của tôi."),
 key("I felt very nervous before my first concert. (BUTTERFLIES) → I had ___ before my first concert.", ["butterflies in my stomach", "butterflies in my tummy", "butterflies"], "have butterflies in one's stomach: hồi hộp.", "→ butterflies in my stomach.", "Tôi rất hồi hộp trước buổi hòa nhạc đầu tiên."),
 key("The cook was very busy with sixty hungry children to feed. (HANDS) → The cook ___ with sixty hungry children to feed.", ["had her hands full", "had his hands full", "had their hands full"], "have one's hands full: bận túi bụi.", "→ had her hands full.", "Cô cấp dưỡng bận túi bụi với sáu mươi đứa trẻ đói bụng."),
], """• Under no circumstances should you. • against the law to V. • find fault with. • butterflies in one's stomach. • have one's hands full.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe hai người bạn, Grace và Leo, nói chuyện về việc đi xem phim. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Grace: Leo, you look awful. Didn't you sleep?
Leo: Not much. I went to see that new film, The Lighthouse, with my cousin. I kept hearing footsteps all night.
Grace: I thought it was a comedy!
Leo: So did I. The poster shows a man with a parrot. It turns out that the parrot is the only one who's alive at the end.
Grace: How horrible! Why didn't you leave?
Leo: I wanted to, but my cousin had paid for the tickets. And she was enjoying it. She was laughing!
Grace: Well, I'd like to see something this weekend. Have you got any ideas?
Leo: There's a film about penguins at the Odeon. It's a documentary.
Grace: My brother's seen that. He says that it's beautiful, but nothing happens for two hours.
Leo: That sounds perfect to me.
Grace: All right, let's go together. Saturday evening?
Leo: Could we go in the afternoon? I don't want to walk home in the dark.
Grace: Leo! You're fifteen!
Leo: I know. But you haven't seen that lighthouse.""",
[
 lq("Why is Leo tired?", "A film frightened him.|His cousin was ill.|He worked all night.|His parrot was noisy.", "“I kept hearing footsteps all night.”", ("Bài không nói vậy.", "Bài không nói vậy.", "Con vẹt ở trong phim."), "Vì sao Leo mệt? – Một bộ phim làm cậu sợ."),
 lq("What mistake did Leo make about the film?", "He thought that it would be funny.|He thought that it was about birds.|He went to the wrong cinema.|He arrived too late.", "“I thought it was a comedy!” – “So did I.”", ("Con vẹt chỉ có trên áp phích.", "Bài không nói vậy.", "Bài không nói vậy."), "Leo nhầm gì về bộ phim? – Cậu tưởng phim hài."),
 lq("Why did Leo stay until the end?", "His cousin had bought the tickets.|He wanted to know the ending.|The door was locked.|He was enjoying it.", "“I wanted to, but my cousin had paid for the tickets.”", ("Cậu muốn bỏ về.", "Bài không nói vậy.", "Người thích phim là chị họ."), "Vì sao Leo ở lại đến hết phim? – Chị họ đã trả tiền vé."),
 lq("What does Grace's brother say about the penguin film?", "It is beautiful but slow.|It is too short.|It is sad.|It is very exciting.", "“it's beautiful, but nothing happens for two hours”", ("Phim dài hai tiếng.", "Bài không nói vậy.", "“nothing happens”"), "Anh của Grace nói gì về phim chim cánh cụt? – Đẹp nhưng chậm."),
 lq("Why does Leo want to go in the afternoon?", "He is afraid of the dark now.|The tickets are cheaper.|He is busy in the evening.|His parents told him to.", "“I don't want to walk home in the dark.”", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Leo muốn đi buổi chiều? – Giờ cậu sợ bóng tối."),
], """• footstep: tiếng bước chân. • comedy: phim hài. • poster: áp phích. • parrot: con vẹt. • documentary: phim tài liệu. • penguin: chim cánh cụt.
Mẹo làm bài: So did I = tôi cũng vậy; nghe câu trước để biết “cũng” điều gì.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người phụ trách giới thiệu câu lạc bộ xe đạp. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Martin: Hello, everyone. My name's Martin, and I started the Riverside Cycling Club four years ago with two friends and one good bicycle.
Martin: Now we've got thirty-five members. The youngest is thirteen, and the oldest won't tell us.
Martin: We meet every Sunday morning in front of the post office. We used to meet at the bakery, but nobody wanted to leave.
Martin: There are two groups. The first group rides fifteen miles, slowly, with a stop for coffee. The second group rides forty miles, and they don't talk to us.
Martin: You don't need an expensive bicycle, but you must have a helmet and good lights. We won't let you ride without them.
Martin: If something goes wrong with your bicycle on the road, don't worry. My wife Judith is a mechanic, and she always carries her tools.
Martin: It costs twenty pounds a year to join. For that you get a yellow shirt. It isn't pretty, but the lorry drivers can see you.
Martin: In May we're going to ride round an island in Scotland. Last year we went to Wales, and it rained for five days. We're hoping for only three this time.""",
[
 ln("Number of members now: ___", "35|thirty-five|thirty five", "“Now we've got thirty-five members.”", "Số hội viên hiện nay: 35."),
 ln("Meeting place: in front of the ___ office", "post", "“in front of the post office”", "Nơi gặp: trước bưu điện."),
 ln("The first group rides ___ miles.", "15|fifteen", "“The first group rides fifteen miles”", "Nhóm một đạp 15 dặm."),
 ln("You must have lights and a ___.", "helmet", "“you must have a helmet and good lights”", "Phải có đèn và mũ bảo hiểm."),
 ln("Judith can help because she is a ___.", "mechanic", "“My wife Judith is a mechanic”", "Judith giúp được vì cô là thợ máy."),
 ln("Trip to a Scottish island in ___", "May", "“In May we're going to ride round an island in Scotland.”", "Chuyến đi tới một hòn đảo ở Scotland vào tháng Năm."),
], """• member: hội viên. • helmet: mũ bảo hiểm. • mechanic: thợ máy. • tool: dụng cụ. • lorry: xe tải. • island: hòn đảo.
Mẹo làm bài: used to meet at the bakery là thông tin cũ; đáp án là nơi gặp hiện nay.""")

build(55, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
