from kit9 import *

mcq = ([
 mc(G, "Neither my cousins nor my sister ___ how to swim.", "knows|know|are knowing|have known", "Neither A nor B: động từ chia theo B.", "my sister (số ít) → knows.", ("know hợp với my cousins, nhưng động từ theo danh từ gần nhất.", "know không chia tiếp diễn.", "have sai với my sister."), "Các anh em họ của tôi và chị tôi đều không biết bơi."),
 mc(G, "There were ___ many people at the station that I couldn't find my father.", "so|such|too|very", "so many + N + that: nhiều đến nỗi.", "… that I couldn't → so.", ("such không đứng ngay trước many.", "too … to, không đi với that.", "very … that không đúng cấu trúc."), "Ở ga đông người đến nỗi tôi không tìm thấy bố."),
 mc(G, "We're having our kitchen ___ this week, so we eat at Grandma's.", "painted|painting|to paint|paint", "have something V3: thuê, nhờ ai làm gì.", "have + our kitchen + painted.", ("Nhà bếp được sơn, không tự sơn.", "Không dùng to V ở đây.", "Cần V3 với nghĩa bị động."), "Tuần này nhà tôi thuê người sơn bếp nên cả nhà ăn ở nhà bà."),
 mc(G, "The windows are so dirty. They need ___.", "washing|to wash|washed|being washed", "need + V-ing = need to be V3: cần được.", "→ need washing.", ("Cửa sổ không tự rửa.", "need to be washed mới đúng.", "Không dùng being V3 sau need."), "Cửa sổ bẩn quá. Chúng cần được lau rửa."),
 mc(G, "Please ___ me to post this letter before five o'clock.", "remind|remember|recall|memorise", "remind somebody to V: nhắc ai làm gì.", "Có me + to V → remind.", ("remember: nhớ, không nói remember me to post.", "recall: nhớ lại.", "memorise: học thuộc."), "Nhớ nhắc tôi gửi lá thư này trước năm giờ nhé."),
 mc(V, "The old bridge ___ under the weight of two heavy trucks.", "collapsed|fainted|dropped out|dived", "collapse: sập, đổ.", "Cầu quá tải → sập.", ("faint: ngất (người).", "drop out: bỏ học, bỏ cuộc.", "dive: lặn, lao xuống nước."), "Cây cầu cũ sập dưới sức nặng của hai chiếc xe tải nặng.", ["collapse|kəˈlæps|sập, đổ"]),
 mc(V, "Because of the water ___, people were asked not to wash their cars.", "shortage|absence|loss of|small", "shortage: sự thiếu hụt.", "water shortage: thiếu nước.", ("absence: sự vắng mặt.", "Thừa of, không đứng cuối cụm.", "small là tính từ."), "Vì thiếu nước, mọi người được đề nghị không rửa xe.", ["shortage|ˈʃɔːtɪdʒ|sự thiếu hụt"]),
 mc(V, "The police are carrying out an ___ into the bank robbery.", "investigation|invention|exploration|instruction", "investigation into: cuộc điều tra về.", "police, robbery → investigation.", ("invention: phát minh.", "exploration: thám hiểm.", "instruction: hướng dẫn."), "Cảnh sát đang tiến hành điều tra vụ cướp ngân hàng.", ["investigation|ɪnˌvestɪˈɡeɪʃn|cuộc điều tra"]),
 mc(V, "I ___ regret shouting at my little brother. He was only trying to help.", "deeply|strongly speaking|heavily|highly", "deeply regret: vô cùng hối tiếc.", "Cụm từ đi với nhau → deeply regret.", ("strongly speaking không bổ nghĩa cho regret.", "heavily đi với rain, smoke, depend.", "highly đi với recommend, successful."), "Tôi vô cùng hối hận vì đã quát em trai. Nó chỉ cố giúp thôi."),
 mc(V, "After their quarrel, Hai and Son shook hands and ___ peace.", "made|did|took|gave", "make peace: làm hòa.", "Cụm cố định → made peace.", ("Không nói do peace.", "Không nói take peace.", "Không nói give peace theo nghĩa này."), "Sau trận cãi nhau, Hải và Sơn bắt tay làm hòa."),
 mc(C, "“___ you're still up? It's nearly midnight.” – “I have to finish my project.”", "How come|How about|What for|Why don't", "How come + S + V: sao lại (không đảo ngữ).", "you're still up (trật tự câu thường) → How come.", ("How about + V-ing/N.", "What for không đứng trước mệnh đề.", "Why don't you + V: gợi ý."), "“Sao giờ này con còn thức? Gần nửa đêm rồi.” – “Con phải làm cho xong bài dự án.”"),
 mc(C, "“I'm really sorry I lost your pen.” – “___”", "Forget it. It was an old one.|You're welcome.|Not at all well.|It's my pleasure.", "Chấp nhận lời xin lỗi: Forget it. / Don't worry.", "Bút cũ, không sao → Forget it.", ("Đáp lại lời cảm ơn.", "Nói về sức khỏe, sai ngữ cảnh.", "Đáp lại lời cảm ơn."), "“Mình thật sự xin lỗi vì làm mất bút của bạn.” – “Thôi bỏ qua đi. Bút cũ ấy mà.”"),
], """• Neither A nor B + V theo B. • so many … that. • have something V3. • need V-ing. • remind somebody to V. • collapse, shortage, investigation. • deeply regret; make peace. • How come + S + V?""")

wfs = ([
 fw("For ___ information, please visit our website. (FAR)", "further", "far → further: thêm nữa.", "for further information: để biết thêm thông tin.", "Để biết thêm thông tin, mời bạn vào trang web của chúng tôi.", ["further|ˈfɜːðə|thêm nữa"]),
 fw("There are many ___ between the two languages; about half of the words are nearly the same. (SIMILAR)", "similarities", "similar → similarity → similarities.", "Sau many cần danh từ số nhiều → similarities.", "Hai ngôn ngữ có nhiều điểm giống nhau; khoảng một nửa số từ gần như y hệt.", ["similarity|ˌsɪməˈlærəti|sự giống nhau"]),
 fw("The city offers many ___ events, such as folk concerts and art shows. (CULTURE)", "cultural", "culture → cultural: thuộc về văn hóa.", "Trước events cần tính từ → cultural.", "Thành phố có nhiều sự kiện văn hóa, như hòa nhạc dân gian và triển lãm tranh.", ["cultural|ˈkʌltʃərəl|thuộc văn hóa"]),
 fw("Japan is one of the most ___ advanced countries in the world. (TECHNOLOGY)", "technologically", "technology → technological → technologically.", "Bổ nghĩa cho tính từ advanced → trạng từ.", "Nhật Bản là một trong những nước tiên tiến nhất thế giới về công nghệ.", ["technologically|ˌteknəˈlɒdʒɪkli|về mặt công nghệ"]),
 fw("The new uniform was so ___ that hardly anyone wore it. (POPULAR)", "unpopular", "popular → unpopular: không được ưa chuộng.", "hardly anyone wore it → nghĩa phủ định.", "Bộ đồng phục mới bị ghét đến nỗi hầu như chẳng ai mặc.", ["unpopular|ʌnˈpɒpjələ|không được ưa chuộng"]),
 fw("His talk about snakes was both useful and ___; everybody laughed a lot. (ENTERTAIN)", "entertaining", "entertain → entertaining: thú vị, giải trí.", "Song song với useful → tính từ -ing tả vật.", "Bài nói chuyện về rắn của ông vừa bổ ích vừa thú vị; mọi người cười rất nhiều.", ["entertaining|ˌentəˈteɪnɪŋ|thú vị"]),
 fw("A group of ___ from three countries is studying the volcano. (SCIENCE)", "scientists", "science → scientist: nhà khoa học.", "A group of + danh từ số nhiều chỉ người → scientists.", "Một nhóm các nhà khoa học từ ba nước đang nghiên cứu ngọn núi lửa.", ["scientist|ˈsaɪəntɪst|nhà khoa học"]),
 fw("The training is meant to ___ new workers with the machines. (FAMILIAR)", "familiarize|familiarise", "familiar → familiarize: làm cho quen với.", "Sau to cần động từ → familiarize somebody with.", "Khóa huấn luyện nhằm giúp công nhân mới làm quen với máy móc.", ["familiarize|fəˈmɪliəraɪz|làm cho quen"]),
], """• Tính từ: cultural, unpopular, entertaining, further. • Trạng từ: technologically. • Danh từ: similarities, scientists. • Động từ -ize: familiarize.""")

errors = ([
 fix("Thu is one of the few girls in my class who [plays] chess.", "play", "one of the few + N số nhiều + who + động từ số nhiều.", "who thay cho the few girls → play.", "Thu là một trong số ít các bạn gái trong lớp tôi chơi cờ vua."),
 fix("In the corner of the room [were] a large wooden clock.", "was|stood", "Đảo ngữ với trạng từ chỉ nơi chốn: động từ theo chủ ngữ đứng sau.", "a large wooden clock (số ít) → was.", "Ở góc phòng có một chiếc đồng hồ gỗ lớn."),
 fix("Our teacher divided the class [in] four groups.", "into", "divide … into: chia thành.", "→ into.", "Cô giáo chia lớp thành bốn nhóm."),
 fix("Khoa wishes he [didn't eat] so much at lunch; now he feels ill.", "hadn't eaten|had not eaten", "wish + quá khứ hoàn thành: tiếc việc đã qua.", "Việc ở bữa trưa đã qua → hadn't eaten.", "Khoa ước mình đã không ăn quá nhiều vào bữa trưa; giờ cậu thấy khó chịu."),
 fix("The train was late, [that] made everybody angry.", "which", "which thay cho cả mệnh đề trước, sau dấu phẩy.", "Không dùng that sau dấu phẩy.", "Tàu đến muộn, điều này làm mọi người bực bội."),
], """• one of the few … who + V số nhiều. • Đảo ngữ nơi chốn. • divide into. • wish + had V3. • …, which + V.""")

preps = ([
 pp("How are you getting ___ with your new classmates?", "on|along", "get on/along with: hòa hợp với.", "→ getting on with.", "Bạn có hòa hợp với các bạn mới trong lớp không?"),
 pp("The sign on the lawn says “Please keep ___ the grass”.", "off", "keep off: không giẫm lên, tránh xa.", "→ keep off.", "Tấm biển trên bãi cỏ ghi “Xin đừng giẫm lên cỏ”."),
 pp("How did your parents find ___ about the broken vase?", "out", "find out about: phát hiện ra.", "→ find out.", "Làm sao bố mẹ bạn phát hiện ra chiếc bình vỡ?"),
 pp("Many insects are attracted ___ bright light.", "to|by", "attracted to/by: bị thu hút bởi.", "→ attracted to.", "Nhiều loài côn trùng bị thu hút bởi ánh sáng mạnh."),
 pp("The success of the picnic depends ___ the weather.", "on|upon", "depend on: phụ thuộc vào.", "→ depends on.", "Buổi dã ngoại có thành công hay không phụ thuộc vào thời tiết."),
], """• get on with; keep off; find out about; attracted to; depend on.""")

cl = ("Đọc bài về cách một học sinh quản lí tiền tiêu vặt và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Last year I never had any money. My parents gave me some on the first of every month, and by the tenth it had all {1}. I honestly had no {2} where it went. So in January my aunt, who works in a bank, gave me a small notebook. “Write down everything you {3},” she said, “even a stick of gum.”

It was boring at first, but the result came as a {4}. Nearly half of my money was going on drinks from the shop opposite the school. I started bringing a bottle from home {5}. Then I divided my money into three envelopes: one for food, one for fun and one for the future. If the “fun” envelope was {6}, I simply stayed at home.

By June I had {7} enough to buy a second-hand guitar. I still buy a milk tea now and then, but I enjoy it {8} more than before, because now it is a treat and not a habit.""",
[
 ("gone|went|been|go", "had + V3: had all gone: đã hết sạch.", "by the tenth + quá khứ hoàn thành → gone.", ("went là quá khứ đơn.", "it had all been: thiếu nghĩa.", "Sau had cần V3.")),
 ("idea|opinion|thinking|mind", "have no idea: không biết.", "Cụm cố định → no idea.", ("opinion: ý kiến.", "Không nói have no thinking.", "Không nói have no mind where.")),
 ("spend|pay|cost|sell", "spend: tiêu (tiền).", "everything you spend: mọi khoản cháu tiêu.", ("Phải nói pay for.", "cost: có giá, chủ ngữ là đồ vật.", "sell: bán.")),
 ("surprise|surprised|surprising|surprisingly", "come as a surprise: gây bất ngờ.", "Sau a cần danh từ → surprise.", ("Tính từ, không đứng sau a một mình.", "Tính từ, không đứng sau a một mình.", "Trạng từ.")),
 ("instead|instead of|although|besides that", "instead: thay vào đó (đứng cuối câu).", "Mang nước từ nhà thay vì mua → instead.", ("instead of cần danh từ, V-ing phía sau.", "although nối hai mệnh đề.", "besides that: ngoài ra, sai nghĩa.")),
 ("empty|hungry|free|absent", "empty: trống, hết.", "Phong bì hết tiền → ở nhà.", ("hungry: đói.", "free: miễn phí, rảnh.", "absent: vắng mặt.")),
 ("saved|rescued|kept on|stored up in", "save (money): tiết kiệm.", "enough to buy a guitar → saved.", ("rescue: giải cứu.", "keep on: tiếp tục.", "Thừa in, sai cấu trúc.")),
 ("much|very|so|too", "much + so sánh hơn: hơn nhiều.", "much more than before.", ("very không bổ nghĩa cho so sánh hơn.", "so more là sai.", "too more là sai.")),
],
"""• had all gone; have no idea; spend; come as a surprise; instead; save enough to V; much more than.""",
"""Năm ngoái tôi chẳng bao giờ có tiền. {1}Bố mẹ cho tôi tiền vào ngày mồng một hằng tháng, và đến ngày mồng mười là hết sạch. {2}Thật lòng tôi không biết tiền đi đâu. Vì vậy hồi tháng Một, cô tôi, người làm ở ngân hàng, cho tôi một cuốn sổ nhỏ. {3}“Hãy ghi lại mọi khoản cháu tiêu,” cô nói, “kể cả một thanh kẹo cao su.”

{4}Lúc đầu việc đó thật chán, nhưng kết quả khiến tôi bất ngờ. Gần một nửa số tiền của tôi dành cho đồ uống ở cửa hàng đối diện trường. {5}Tôi bắt đầu mang một chai nước từ nhà đi thay vào đó. Rồi tôi chia tiền vào ba phong bì: một cho ăn uống, một cho vui chơi và một cho tương lai. {6}Nếu phong bì “vui chơi” hết, tôi đơn giản là ở nhà.

{7}Đến tháng Sáu tôi đã tiết kiệm đủ để mua một cây đàn ghi-ta cũ. {8}Thỉnh thoảng tôi vẫn mua trà sữa, nhưng tôi thấy ngon hơn trước nhiều, vì giờ nó là một phần thưởng chứ không phải thói quen.""")

reading = ("Đọc bài về những ngọn đèn cho rùa biển và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""For a baby sea turtle, the first ten minutes of life are the hardest. It climbs out of the sand at night and has to reach the water before the crabs and birds find it. Nobody shows it the way. It simply hurries towards the brightest thing it can see, and for millions of years that was the sea, shining under the moon and stars.

Then came the hotels. On many beaches, the brightest thing is now a restaurant, a car park or a row of garden lamps. Confused, the little turtles walk away from the waves. Some are found the next morning on roads or in swimming pools. Many are never found.

One small town decided to do something about it. Scientists advised the owners of the beach hotels to change their white lamps for dark red ones, as turtles hardly notice red light. At first the owners were against the idea. They were afraid that guests would complain about the darkness, and that the new lamps would be expensive. In the end one hotel agreed to try for a single summer.

The result surprised everyone, the owner most of all. In that part of the beach, nearly all the young turtles found the sea by themselves. And the guests did not complain. They sat outside until late, amazed by something that they had not seen for years: a sky full of stars. The following spring, eleven other hotels ordered red lamps. "I wanted to be kind to the turtles," the first owner says. "I didn't expect the turtles to be kind to my business.\"""",
[
 ask("How do baby turtles find the sea?", "They move towards the brightest place.|They follow their mother.|They listen to the waves.|They follow the crabs.", "Tìm ý: “hurries towards the brightest thing it can see”.", "Rùa con đi về phía sáng nhất.", ("“Nobody shows it the way.”", "Bài không nói rùa nghe tiếng sóng.", "Cua là mối nguy hiểm."), "Rùa con tìm ra biển bằng cách nào? – Chúng đi về phía sáng nhất."),
 ask("Why are hotel lamps a problem?", "They lead turtles in the wrong direction.|They burn the turtles.|They wake the birds.|They warm the sand.", "Tìm ý: “Confused, the little turtles walk away from the waves.”", "Đèn sáng hơn mặt biển nên rùa đi nhầm hướng.", ("Bài không nói đèn làm bỏng rùa.", "Bài không nói đèn đánh thức chim.", "Bài không nói đèn làm nóng cát."), "Vì sao đèn khách sạn là vấn đề? – Chúng khiến rùa đi sai hướng."),
 ask("Why did scientists suggest red lamps?", "Turtles can hardly see red light.|Red lamps are cheaper.|Guests like red.|Red light frightens birds.", "Tìm ý: “turtles hardly notice red light”.", "Rùa hầu như không nhận thấy ánh sáng đỏ.", ("Các chủ khách sạn sợ đèn mới đắt.", "Bài không nói khách thích màu đỏ.", "Bài không nhắc tới việc dọa chim."), "Vì sao các nhà khoa học gợi ý đèn đỏ? – Rùa hầu như không thấy ánh sáng đỏ."),
 ask("What did the guests of the first hotel enjoy?", "Seeing the stars|Swimming at night|Carrying turtles to the sea|Having cheaper rooms", "Tìm ý: “a sky full of stars”.", "Đèn tối hơn nên nhìn thấy bầu trời đầy sao.", ("Bài không nói khách bơi đêm.", "Rùa tự tìm ra biển.", "Bài không nhắc tới giá phòng."), "Khách của khách sạn đầu tiên thích điều gì? – Ngắm sao."),
 ask("What does the owner's last sentence suggest?", "The change was good for the hotel, too.|The turtles came into the hotel.|The hotel lost money.|The owner sells turtles.", "Suy luận: “I didn't expect the turtles to be kind to my business.”", "Việc giúp rùa lại có lợi cho khách sạn.", ("Đây là cách nói hình ảnh.", "Khách thích thú, khách sạn có lợi chứ không lỗ.", "Bài không nói vậy."), "Câu cuối của chủ khách sạn gợi ý điều gì? – Thay đổi đó cũng có lợi cho khách sạn."),
], """• crab: con cua. • confused: bối rối. • hardly notice: hầu như không nhận thấy. • by oneself: tự mình. • amazed by: kinh ngạc vì.
Mẹo làm bài: câu hỏi “suggest” cần suy ra ý ngầm; kiểm tra xem cả đoạn cuối có ủng hộ ý đó không.""",
"""Với một chú rùa biển con, mười phút đầu đời là khó khăn nhất. Nó chui khỏi cát vào ban đêm và phải tới được mặt nước trước khi cua và chim tìm thấy nó. Không ai chỉ đường cho nó. Nó chỉ đơn giản vội vã đi về phía sáng nhất mà nó nhìn thấy, và suốt hàng triệu năm, đó là mặt biển lấp lánh dưới trăng sao.

Rồi khách sạn mọc lên. Trên nhiều bãi biển, thứ sáng nhất giờ là một nhà hàng, một bãi đỗ xe hay một dãy đèn vườn. Bối rối, những chú rùa nhỏ đi ra xa khỏi sóng biển. Sáng hôm sau, người ta thấy vài con trên đường hay trong bể bơi. Nhiều con không bao giờ được tìm thấy.

Một thị trấn nhỏ quyết định phải làm gì đó. Các nhà khoa học khuyên chủ các khách sạn ven biển thay đèn trắng bằng đèn đỏ sẫm, vì rùa hầu như không nhận thấy ánh sáng đỏ. Lúc đầu, các ông bà chủ phản đối. Họ sợ khách sẽ phàn nàn vì tối, và sợ đèn mới đắt tiền. Cuối cùng, một khách sạn đồng ý thử trong một mùa hè.

Kết quả làm mọi người bất ngờ, nhất là người chủ. Ở đoạn bãi biển đó, gần như tất cả rùa con đều tự tìm được ra biển. Còn khách thì không phàn nàn. Họ ngồi bên ngoài tới khuya, kinh ngạc vì một thứ mà nhiều năm rồi họ không thấy: bầu trời đầy sao. Mùa xuân sau, mười một khách sạn khác đặt mua đèn đỏ. "Tôi muốn tử tế với lũ rùa," người chủ đầu tiên nói. "Tôi không ngờ lũ rùa lại tử tế với việc kinh doanh của tôi.\"""")

op = ("Đọc bài về một cơn bão tuyết trên núi và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""When we left the village that morning, there was not a cloud {1} the sky. By noon the wind had become {2} strong that we could hardly stand up. Then the snow came.

Our guide, Mr Pao, told us not {3} worry. He tied us together {4} a long rope and walked in front. We could not see him, but we could feel the rope. {5} of us said a word. After about an hour, we suddenly smelled smoke. It was coming {6} a small stone hut where two shepherds were cooking soup.

We stayed there {7} the storm was over. The shepherds gave us their blankets and would not take any money. I have forgotten their names, but I will never forget the soup. It was the {8} delicious meal I have ever had.""",
[
 ("in", "in the sky: trên bầu trời.", "a cloud in the sky."),
 ("so", "so + tính từ + that.", "so strong that."),
 ("to", "tell somebody not to V.", "told us not to worry."),
 ("with|using", "with + công cụ.", "tied us together with a rope."),
 ("None|Neither|Not one", "None of us: không ai trong chúng tôi.", "Không ai nói lời nào → None."),
 ("from", "come from: phát ra từ.", "coming from a small stone hut."),
 ("until|till", "until + mệnh đề: cho đến khi.", "stayed there until the storm was over."),
 ("most", "the most + tính từ dài … ever.", "the most delicious meal I have ever had."),
],
"""• in the sky; so … that; tell somebody not to V; with a rope; None of us; come from; until; the most … ever.""",
"""{1}Sáng hôm ấy khi chúng tôi rời làng, trên trời không một gợn mây. {2}Đến trưa, gió mạnh đến nỗi chúng tôi hầu như không đứng nổi. Rồi tuyết rơi.

{3}Người dẫn đường, ông Páo, bảo chúng tôi đừng lo. {4}Ông buộc chúng tôi lại với nhau bằng một sợi dây dài và đi phía trước. Chúng tôi không nhìn thấy ông, nhưng cảm nhận được sợi dây. {5}Không ai trong chúng tôi nói một lời. Sau khoảng một tiếng, chúng tôi bỗng ngửi thấy mùi khói. {6}Khói bay ra từ một túp lều đá nhỏ, nơi hai người chăn cừu đang nấu súp.

{7}Chúng tôi ở đó cho tới khi bão tan. Hai người chăn cừu đưa chăn của mình cho chúng tôi và không chịu nhận tiền. Tôi đã quên tên họ, nhưng sẽ không bao giờ quên món súp. {8}Đó là bữa ăn ngon nhất mà tôi từng có.""")

rws = ([
 re_("Mr Lam is the kindest neighbour we have ever had. → We have never had ___ Mr Lam.", ["a kinder neighbour than", "a neighbour kinder than", "such a kind neighbour as", "a neighbour as kind as", "a neighbor as kind as", "a kinder neighbor than", "so kind a neighbour as"], "So sánh nhất = never … so sánh hơn.", "the kindest → a kinder neighbour than.", "Chúng tôi chưa bao giờ có người hàng xóm nào tốt bụng hơn ông Lâm."),
 re_("Tuan fell off the ladder because he wasn't careful. → If Tuan ___, he wouldn't have fallen off the ladder.", ["had been careful", "had been more careful"], "Điều kiện loại 3: If + had V3.", "wasn't careful → had been careful.", "Nếu Tuấn cẩn thận thì cậu ấy đã không ngã khỏi thang."),
 re_("Although I ran very fast, I couldn't catch the bus. → However ___, I couldn't catch the bus.", ["fast I ran"], "However + trạng từ + S + V: dù … thế nào.", "→ However fast I ran.", "Dù chạy nhanh thế nào tôi cũng không kịp xe buýt."),
 re_("“I didn't break the window,” said Nam. → Nam denied ___.", ["breaking the window", "having broken the window", "that he had broken the window", "that he broke the window"], "deny + V-ing: phủ nhận.", "→ denied breaking.", "Nam phủ nhận việc làm vỡ cửa sổ."),
 re_("Hien has never stayed in a hotel before. → This is the first time ___ in a hotel.", ["Hien has stayed", "Hien has ever stayed", "she has stayed", "she has ever stayed", "he has stayed", "he has ever stayed"], "This is the first time + hiện tại hoàn thành.", "→ Hien has stayed.", "Đây là lần đầu tiên Hiền ở khách sạn."),
 re_("The teacher said that Kien had copied the homework. → The teacher accused ___ the homework.", ["Kien of copying", "Kien of having copied"], "accuse somebody of V-ing: buộc tội ai.", "→ accused Kien of copying.", "Thầy giáo cho rằng Kiên đã chép bài tập."),
], """• never … a kinder … than. • If + had V3. • However + adv + S + V. • deny V-ing. • This is the first time + S + have V3. • accuse somebody of V-ing.""")

kws = ([
 key("Bao didn't listen to what the guide said. (ATTENTION) → Bao didn't ___ what the guide said.", ["pay attention to", "pay any attention to", "pay much attention to"], "pay attention to: chú ý tới.", "→ pay attention to.", "Bảo không chú ý tới lời hướng dẫn viên nói."),
 key("The lift hasn't worked since Monday. (ORDER) → The lift ___ since Monday.", ["has been out of order"], "out of order: hỏng.", "hasn't worked → has been out of order.", "Thang máy bị hỏng từ thứ Hai."),
 key("I couldn't make my father stop smoking. (SUCCEED) → I didn't ___ my father stop smoking.", ["succeed in making"], "succeed in + V-ing: thành công trong việc.", "couldn't make → didn't succeed in making.", "Tôi không thành công trong việc khiến bố bỏ thuốc."),
 key("It was hard for us to understand the film. (DIFFICULT) → We found ___ understand the film.", ["it difficult to"], "find it + tính từ + to V.", "→ found it difficult to.", "Chúng tôi thấy khó hiểu bộ phim."),
 key("The rain didn't stop the children from playing outside. (OFF) → The rain didn't ___ playing outside.", ["put the children off"], "put somebody off (doing) something: làm ai nản.", "→ put the children off.", "Mưa không làm bọn trẻ nản lòng chơi ngoài trời."),
], """• pay attention to. • be out of order. • succeed in V-ing. • find it difficult to V. • put somebody off V-ing.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe một nhân viên soát vé nói chuyện với hành khách trên tàu. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Inspector: Tickets, please. Thank you. Your ticket, madam?
Judith: Yes, just a moment. It's in here somewhere. I had it at the station.
Inspector: Take your time.
Judith: Oh, here it is. It was inside my book.
Inspector: Thank you. Er, madam, this ticket is for tomorrow.
Judith: Tomorrow? That can't be right. I'm travelling today.
Inspector: Look, it says the ninth. Today is the eighth.
Judith: Oh no! I bought it online last night, and I was so tired. What happens now? Do I have to get off?
Inspector: Well, the rule says you should buy a new ticket.
Judith: But I've only got four pounds with me. My daughter is meeting me at the other end.
Inspector: I see. Where are you going?
Judith: To Oxford. She's just had a baby, and I've never seen him. That's why I couldn't sleep last night.
Inspector: Congratulations! Boy or, no, you said him. Well, the train is half empty.
Judith: So can I stay?
Inspector: I'll write today's date on it and sign it. But next time, check the date before you pay.
Judith: You're very kind. Would you like to see a picture of him?""",
[
 lq("Where was Judith's ticket?", "In her book|At the station|In her daughter's bag|In her coat", "“It was inside my book.”", ("Bà nói ở ga vẫn còn vé.", "Con gái bà đang đợi ở ga đến.", "Bài không nhắc tới áo khoác."), "Vé của bà Judith ở đâu? – Trong cuốn sách."),
 lq("What is wrong with the ticket?", "It has the wrong date.|It is for another city.|It is a child's ticket.|It is not signed by Judith.", "“this ticket is for tomorrow.”", ("Bà đi đúng tuyến, tới Oxford.", "Bài không nhắc tới vé trẻ em.", "Nhân viên kí vào vé để cho phép bà đi."), "Vé bị sao? – Sai ngày."),
 lq("Why doesn't Judith buy a new ticket at once?", "She hasn't got enough money.|She doesn't agree with the rule.|There are no tickets left.|She wants to get off.", "“But I've only got four pounds with me.”", ("Bà không phản đối quy định.", "Tàu còn trống một nửa.", "Bà hỏi có phải xuống không, chứ không muốn xuống."), "Vì sao bà không mua vé mới ngay? – Bà không đủ tiền."),
 lq("Why is Judith going to Oxford?", "To see her grandson|To visit a doctor|To start a new job|To buy a present", "“She's just had a baby, and I've never seen him.”", ("Bài không nhắc tới bác sĩ.", "Bài không nhắc tới công việc.", "Bài không nhắc tới quà."), "Bà Judith tới Oxford làm gì? – Thăm cháu trai mới sinh."),
 lq("What does the inspector decide to do?", "Let her travel with the ticket|Make her pay four pounds|Phone her daughter|Ask her to get off at the next station", "“I'll write today's date on it and sign it.”", ("Bốn bảng là số tiền bà có, ông không lấy.", "Bài không nói ông gọi điện.", "Bà được ở lại trên tàu."), "Người soát vé quyết định gì? – Cho bà đi bằng vé đó."),
], """• inspector: nhân viên soát vé. • take your time: cứ từ từ. • get off: xuống (tàu, xe). • sign: kí tên.
Mẹo làm bài: grandson không có trong bài, phải suy ra: con gái vừa sinh bé trai (him) → cháu trai.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một sinh viên giới thiệu câu lạc bộ chèo thuyền của trường đại học. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Student: Hi, everyone, and welcome to the university. I'm Priya, and I'd like to tell you about the rowing club.
Student: We're one of the oldest clubs here, but don't worry. Most of our new members have never been in a boat before.
Student: Beginners meet on Tuesdays and Thursdays. On other days, the boats are for the racing team.
Student: We start at six in the morning. Yes, six! The river is quiet then, and you'll still be in time for your first class.
Student: You don't need any special clothes, just shorts and a warm sweater. But everybody must be able to swim, and we'll test that in the first week.
Student: The club costs thirty pounds a term. That's less than one coffee a week.
Student: It isn't all hard work. Every month we have a party, and in May we go camping by a lake.
Student: If you'd like to join, come and talk to me after this. I'll be standing next to the big blue boat outside the library.""",
[
 ln("Beginners' days: Tuesday and ___", "Thursday|Thursdays", "“Beginners meet on Tuesdays and Thursdays.”", "Ngày tập của người mới: thứ Ba và thứ Năm."),
 ln("Starting time: ___ a.m.", "6|six|6:00|6.00", "“We start at six in the morning.”", "Giờ bắt đầu: 6 giờ sáng."),
 ln("All members must be able to ___.", "swim", "“everybody must be able to swim”", "Mọi thành viên phải biết: bơi."),
 ln("Price: £___ a term", "30|thirty", "“The club costs thirty pounds a term.”", "Giá: 30 bảng một học kì."),
 ln("Camping trip in: ___", "May", "“in May we go camping by a lake.”", "Chuyến cắm trại vào: tháng Năm."),
 ln("To join: look for the ___ boat outside the library.", "blue|big blue", "“the big blue boat outside the library.”", "Để tham gia: tìm chiếc thuyền màu xanh dương trước thư viện."),
], """• rowing: chèo thuyền. • racing team: đội đua. • in time for: kịp giờ. • term: học kì.
Mẹo làm bài: Tuesday và Thursday nghe gần giống nhau; chú ý âm đầu /tj/ và /θ/.""")

build(29, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
