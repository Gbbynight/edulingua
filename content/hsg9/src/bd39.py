from kit9 import *

mcq = ([
 mc(G, "Have you finished with the dictionary ___? I need it for my homework.", "yet|still|ever|since", "yet đứng cuối câu hỏi: đã … chưa.", "Câu hỏi hiện tại hoàn thành, cuối vế → yet.", ("still không đứng cuối câu hỏi loại này.", "ever: đã từng, đứng trước V3.", "since + mốc thời gian."), "Bạn dùng xong quyển từ điển chưa? Tôi cần nó để làm bài tập."),
 mc(G, "About two-___ of the Earth's surface is covered with water.", "thirds|third|three|threes", "Phân số: tử số > 1 thì mẫu số thêm s: two-thirds.", "→ two-thirds.", ("Tử số là hai nên mẫu số phải có s.", "Mẫu số dùng số thứ tự.", "Mẫu số dùng số thứ tự."), "Khoảng hai phần ba bề mặt Trái Đất được nước bao phủ."),
 mc(G, "We couldn't use the library because it ___ painted.", "was being|has been|is being|had", "Bị động quá khứ tiếp diễn: was being V3.", "couldn't → lúc đó đang được sơn → was being.", ("Hiện tại hoàn thành không hợp với couldn't.", "Hiện tại không hợp với couldn't.", "had painted là chủ động, thư viện không tự sơn."), "Chúng tôi không dùng được thư viện vì nó đang được sơn."),
 mc(G, "The bread smelled ___ that we stopped the car and went into the bakery.", "so good|such good|too good|very good", "so + adj + that.", "→ so good that.", ("such + (adj) + danh từ.", "too … to V.", "very không đi với that."), "Bánh mì thơm đến mức chúng tôi dừng xe và vào tiệm bánh."),
 mc(G, "Each of the boats ___ its own name and its own colour.", "has|have|are having|having", "Each of + N số nhiều + V số ít.", "→ has.", ("Each là số ít.", "have chỉ sở hữu không chia tiếp diễn; sai số.", "Thiếu động từ chia."), "Mỗi chiếc thuyền có tên riêng và màu riêng."),
 mc(V, "It was so foggy that I could hardly ___ the house at the end of the road.", "make out|look into|see through|show up", "make out: nhìn ra, nhận ra.", "Sương mù, khó nhìn thấy → make out.", ("look into: điều tra.", "see through: nhìn thấu.", "show up: xuất hiện."), "Sương mù dày đến nỗi tôi hầu như không nhìn ra ngôi nhà cuối đường."),
 mc(V, "The flight was cancelled on ___ of the strong wind.", "account|behalf|reason|purpose", "on account of = because of.", "→ on account of the strong wind.", ("on behalf of: thay mặt.", "for the reason of, không có on reason of.", "on purpose: cố ý."), "Chuyến bay bị hủy vì gió mạnh."),
 mc(V, "Who is the ___ of this opera? – A young woman from Hue wrote it.", "composer|conductor|actor|audience", "composer: nhà soạn nhạc.", "Người viết ra vở nhạc kịch → composer.", ("conductor: nhạc trưởng.", "actor: diễn viên.", "audience: khán giả."), "Ai soạn vở nhạc kịch này? – Một cô gái trẻ người Huế viết nó.", ["composer|kəmˈpəʊzə|nhà soạn nhạc"]),
 mc(V, "It is ___ knowledge that Mr Phan can't cook, so nobody accepts his dinner invitations.", "common|normal|usual|general of", "common knowledge: điều ai cũng biết.", "Cụm cố định → common.", ("Không nói normal knowledge với nghĩa này.", "Không nói usual knowledge.", "Thừa of."), "Ai cũng biết ông Phan không biết nấu ăn, nên chẳng ai nhận lời ăn tối ở nhà ông."),
 mc(V, "This volcano has been ___ since 1850, but scientists still watch it every day.", "dormant|sleepy|tired|dead end", "dormant: (núi lửa) tạm ngừng hoạt động.", "Vẫn theo dõi vì có thể phun lại → dormant.", ("sleepy: buồn ngủ.", "tired: mệt.", "dead end: ngõ cụt."), "Ngọn núi lửa này ngủ yên từ năm 1850, nhưng các nhà khoa học vẫn theo dõi hằng ngày.", ["dormant|ˈdɔːmənt|ngủ yên (núi lửa)"]),
 mc(V, "I had no ___ that the restaurant belonged to your aunt!", "idea|thought|opinion|guess", "have no idea: không hề biết.", "Cụm cố định → idea.", ("Không nói have no thought that với nghĩa này.", "opinion: ý kiến.", "guess: sự phỏng đoán."), "Mình không hề biết nhà hàng đó là của cô cậu!"),
 mc(C, "“Which ice cream would you like?” – “___ They all look delicious.”", "I can't make up my mind.|I don't mind the noise.|It's very kind of them.|I'd like to, but I can't.", "can't make up one's mind: chưa quyết định được.", "Món nào cũng ngon nên khó chọn.", ("Không ai nói về tiếng ồn.", "Không phải lời cảm ơn.", "Dùng để từ chối lời mời."), "“Bạn muốn ăn loại kem nào?” – “Mình không chọn được. Loại nào trông cũng ngon.”"),
], """• yet trong câu hỏi. • two-thirds. • was being V3. • so + adj + that. • Each of … + V số ít. • make out; on account of; composer; common knowledge; dormant; have no idea; make up one's mind.""")

wfs = ([
 fw("The new student had some ___ in finding the right classroom. (DIFFICULT)", "difficulty|difficulties", "difficult → difficulty: sự khó khăn.", "have difficulty (in) V-ing.", "Bạn học sinh mới gặp chút khó khăn khi tìm đúng lớp học.", ["difficulty|ˈdɪfɪkəlti|sự khó khăn"]),
 fw("This course is for complete ___; you don't need to know any Korean. (BEGIN)", "beginners", "begin → beginner → beginners: người mới học.", "complete beginners: người mới bắt đầu hoàn toàn.", "Khóa học này dành cho người mới bắt đầu; bạn không cần biết chút tiếng Hàn nào.", ["beginner|bɪˈɡɪnə|người mới bắt đầu"]),
 fw("Some mushrooms look harmless, but they are very ___. (DANGER)", "dangerous", "danger → dangerous: nguy hiểm.", "very + tính từ.", "Một số loại nấm trông vô hại nhưng lại rất nguy hiểm.", ["dangerous|ˈdeɪndʒərəs|nguy hiểm"]),
 fw("My old boots are completely ___ now; water comes in everywhere. (USE)", "useless", "use → useless: vô dụng.", "Nước vào khắp nơi → vô dụng.", "Đôi ủng cũ của tôi giờ hoàn toàn vô dụng; nước vào khắp nơi.", ["useless|ˈjuːsləs|vô dụng"]),
 fw("The island is a great ___ for people who love diving. (ATTRACT)", "attraction", "attract → attraction: điểm thu hút.", "a great + danh từ.", "Hòn đảo là điểm rất hấp dẫn với những người mê lặn.", ["attraction|əˈtrækʃn|điểm thu hút"]),
 fw("The restaurant has a ___ for slow service and wonderful fish. (REPUTE)", "reputation", "repute → reputation: danh tiếng.", "have a reputation for: có tiếng là.", "Nhà hàng nổi tiếng là phục vụ chậm và món cá tuyệt ngon.", ["reputation|ˌrepjuˈteɪʃn|danh tiếng"]),
 fw("It was an ___ cold night, and the pipes froze. (EXTREME)", "extremely", "extreme → extremely: vô cùng.", "Bổ nghĩa cho tính từ cold → trạng từ.", "Đó là một đêm lạnh khủng khiếp, và ống nước đóng băng.", ["extremely|ɪkˈstriːmli|vô cùng"]),
 fw("You have a ___: come with us now or walk home later. (CHOOSE)", "choice", "choose → choice: sự lựa chọn.", "have a choice.", "Bạn có một lựa chọn: đi với chúng tôi ngay hoặc lát nữa đi bộ về.", ["choice|tʃɔɪs|sự lựa chọn"]),
], """• difficulty, beginners, attraction, reputation, choice. • dangerous, useless. • extremely.""")

errors = ([
 fix("The songs [singing] by the fishermen are hundreds of years old.", "sung", "Rút gọn mệnh đề quan hệ bị động → V3.", "= which are sung by.", "Những bài hát do ngư dân hát đã có hàng trăm năm tuổi."),
 fix("Thank you for the parcel, [who] came this morning.", "which", "which chỉ vật trong mệnh đề không xác định.", "parcel là vật → which.", "Cảm ơn bạn về gói quà, sáng nay nó đã tới."),
 fix("The two villages are only a short [distant] from each other.", "distance", "a short + danh từ.", "distant là tính từ → distance.", "Hai ngôi làng chỉ cách nhau một quãng ngắn."),
 fix("Dat is used to [get] up at five because he feeds the horses.", "getting", "be used to V-ing: quen với việc.", "→ is used to getting up.", "Đạt quen dậy lúc năm giờ vì cậu cho ngựa ăn."),
 fix("I haven't seen Nga [for] last Friday.", "since", "since + mốc thời gian.", "last Friday là mốc → since.", "Tôi chưa gặp Nga từ thứ Sáu tuần trước."),
], """• sung by (rút gọn bị động). • …, which. • a short distance. • be used to V-ing. • since + mốc thời gian.""")

preps = ([
 pp("In my country children learn to swim ___ the age of seven.", "at|by|before|from", "at the age of: ở tuổi.", "→ at the age of seven.", "Ở nước tôi, trẻ em học bơi lúc bảy tuổi."),
 pp("He walks so fast that I can't keep ___ with him.", "up", "keep up with: theo kịp.", "→ keep up with him.", "Anh ấy đi nhanh đến mức tôi không theo kịp."),
 pp("Clothes are available ___ all sizes, from very small to very large.", "in", "in all sizes: đủ mọi cỡ.", "→ in all sizes.", "Quần áo có đủ mọi cỡ, từ rất nhỏ tới rất to."),
 pp("I can't figure ___ how this umbrella opens.", "out", "figure out: tìm ra, hiểu ra.", "→ figure out.", "Tôi không hiểu cái ô này mở kiểu gì."),
 pp("The rain put ___ the campfire in two minutes.", "out", "put out: dập tắt.", "→ put out the campfire.", "Mưa dập tắt lửa trại trong hai phút."),
], """• at the age of; keep up with; in all sizes; figure out; put out.""")

cl = ("Đọc bài về người đi tìm chủ của những chiếc ô bỏ quên và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Mrs Ngan works in the lost property office of a big railway station. Every year about nine hundred umbrellas arrive on her desk. {1} most of them are black, she says that no two are the same.

“People think that they lose umbrellas when it rains,” she says. “They don't. They lose them when it {2} raining.” On a wet morning everyone holds on to their umbrella. By the afternoon the sun is out, and they {3} it on the seat.

The rules are simple. She keeps each umbrella for three months. If the owner comes, he has to {4} it: the colour, the handle, the holes. One man drew such a perfect picture that she asked him {5} he was an artist. He was a dentist.

Only one umbrella in ten {6} home. The rest are not thrown away. {7} of them go to the school next door, where there is now a big box by the gate. Any child can take one on a rainy day and {8} it back when the weather improves. “They bring back almost all of them,” Mrs Ngan says. “Children are much better than adults at that.”""",
[
 ("Although|Because|Unless|If", "Although: mặc dù.", "Đa số màu đen nhưng không cái nào giống nhau → Although.", ("Because chỉ nguyên nhân, ngược nghĩa.", "Unless: trừ khi.", "If: nếu.")),
 ("stops|ends|finishes with|closes", "stop + V-ing: ngừng.", "+ raining → stops.", ("end không đi với V-ing.", "Thừa with.", "close: đóng.")),
 ("leave|forget|lose|miss", "leave something + nơi chốn: để quên ở.", "+ on the seat → leave.", ("forget không đi với nơi chốn.", "lose: làm mất, không nói lose on the seat với nghĩa để quên.", "miss: lỡ, nhớ.")),
 ("describe|explain|say|tell", "describe something: mô tả.", "Màu sắc, tay cầm, lỗ thủng → mô tả.", ("explain: giải thích.", "say + lời nói.", "tell + người.")),
 ("whether|that|what|unless", "ask whether: hỏi có phải … không.", "Câu hỏi có/không → whether.", ("ask không đi với that trong câu hỏi.", "Mệnh đề đã đủ thành phần.", "unless: trừ khi.")),
 ("goes|go|going|gone", "one umbrella + V số ít.", "→ goes home.", ("Chủ ngữ số ít.", "Thiếu động từ chia.", "Thiếu trợ động từ.")),
 ("Many|Much|A little|Every", "Many of them: nhiều cái trong số đó.", "umbrellas đếm được, động từ go số nhiều → Many.", ("Much + không đếm được.", "A little + không đếm được.", "Không nói every of them.")),
 ("bring|fetch up|carry on|get to", "bring something back: mang trả lại.", "→ bring it back.", ("Sai cụm.", "carry on: tiếp tục.", "Sai cấu trúc.")),
],
"""• Although; stop V-ing; leave something on; describe; ask whether; one in ten goes; Many of them; bring back.""",
"""Cô Ngân làm ở phòng đồ thất lạc của một ga tàu lớn. Mỗi năm có khoảng chín trăm chiếc ô tới bàn cô. {1}Mặc dù phần lớn màu đen, cô nói không có hai chiếc nào giống nhau.

“Mọi người nghĩ họ mất ô khi trời mưa,” cô nói. “Không phải đâu. {2}Họ mất ô khi trời tạnh mưa.” Buổi sáng mưa ướt, ai cũng giữ chặt ô của mình. {3}Đến chiều nắng lên, và họ để quên ô trên ghế.

Quy định rất đơn giản. Cô giữ mỗi chiếc ô ba tháng. {4}Nếu chủ nhân đến, người đó phải mô tả nó: màu sắc, tay cầm, các lỗ thủng. {5}Một người đàn ông vẽ ra bức tranh hoàn hảo đến mức cô hỏi có phải ông là họa sĩ không. Ông là nha sĩ.

{6}Mười chiếc ô thì chỉ có một chiếc được về nhà. Số còn lại không bị vứt đi. {7}Nhiều chiếc được chuyển tới ngôi trường bên cạnh, nơi giờ có một chiếc hộp to đặt cạnh cổng. {8}Ngày mưa, em nào cũng có thể lấy một chiếc và mang trả lại khi thời tiết khá hơn. “Các em trả lại gần như đủ cả,” cô Ngân nói. “Khoản đó trẻ con giỏi hơn người lớn nhiều.”""")

reading = ("Đọc bài về trứng gà và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Ask a group of shoppers whether brown eggs or white eggs are better, and somebody will tell you, quite firmly, that brown ones are more natural. Some people even pay more for them. The truth is less exciting: the colour of the shell depends on the kind of hen that laid the egg. Inside, there is no real difference.

A more useful question is how old an egg is, and you can find the answer with a glass of water. An eggshell looks solid, but it has thousands of holes that are too small to see. As the days pass, a little water leaves the egg through these holes and air takes its place. A very fresh egg therefore lies flat on the bottom of the glass. After a week or two, one end begins to rise. An egg that floats is full of air, and it is an old one. It is not certain to be bad, but you should break it into a separate cup and use your nose before you use the egg.

Last spring our class did this test with sixty eggs, twenty from a supermarket, twenty from the market and twenty from Quyen's grandmother. We expected Grandmother to win. She did not. Several of her eggs floated like little boats. When Quyen asked her about it, she was not ashamed at all. She keeps some eggs back on purpose, she explained, because very fresh eggs are terrible for boiling: the white sticks to the shell, and you lose half of your breakfast.

We went back to the classroom and boiled the lot. She was right about that, too. So the "best" egg in our experiment depended on what you wanted to do with it. Our teacher said that this was the most important result, and that it was true of many things besides eggs.""",
[
 ask("According to the text, why are some eggs brown?", "Because of the type of hen|Because they are more natural|Because they are older|Because of what the hen eats", "Tìm ý: “the colour of the shell depends on the kind of hen”.", "Màu vỏ do giống gà quyết định.", ("Đó là điều một số người lầm tưởng.", "Màu vỏ không liên quan tới tuổi trứng.", "Bài không nhắc tới thức ăn của gà."), "Vì sao có trứng vỏ nâu? – Do giống gà."),
 ask("What happens inside an egg as it gets older?", "The amount of air increases.|The amount of water increases.|The shell becomes thicker.|The holes close.", "Tìm ý: “a little water leaves the egg… and air takes its place”.", "Nước bay ra, không khí vào thay.", ("Lượng nước giảm.", "Bài không nói vỏ dày lên.", "Không khí vào qua các lỗ."), "Khi trứng để lâu, bên trong thay đổi thế nào? – Lượng không khí tăng lên."),
 ask("What should you do with an egg that floats?", "Smell it before you use it|Throw it away at once|Boil it for a long time|Put it back under a hen", "Tìm ý: “use your nose before you use the egg”.", "Đập riêng ra cốc và ngửi thử.", ("“It is not certain to be bad”.", "Bài không khuyên vậy.", "Bài không nhắc tới."), "Nên làm gì với quả trứng nổi? – Ngửi thử trước khi dùng."),
 ask("Why did some of Grandmother's eggs float?", "She had kept them for some time.|She had bought them at the market.|She had already boiled them.|Her hens were very old.", "Tìm ý: “She keeps some eggs back on purpose”.", "Bà cố ý để dành trứng.", ("Trứng chợ là nhóm khác.", "Lớp mới là nơi luộc trứng.", "Bài không nói về tuổi gà."), "Vì sao một số trứng của bà nổi? – Bà đã để dành chúng một thời gian."),
 ask("What was the class's main conclusion?", "What is best depends on what you need.|Supermarket eggs are the best.|Old people know more than scientists.|Fresh eggs are always better.", "Suy luận: “the ‘best’ egg… depended on what you wanted to do with it”.", "Tốt hay không tùy mục đích.", ("Bài không kết luận vậy.", "Bài không so sánh như thế.", "Trứng quá tươi lại khó luộc."), "Kết luận chính của lớp là gì? – Cái gì tốt nhất còn tùy bạn cần gì."),
], """• firmly: chắc nịch. • lay (laid): đẻ (trứng). • shell: vỏ. • solid: đặc, kín. • float: nổi. • stick to: dính vào. • keep back: giữ lại, để dành.
Mẹo làm bài: câu hỏi về kết luận chính thường có đáp án ở đoạn cuối.""",
"""Hãy hỏi một nhóm người đi chợ xem trứng nâu hay trứng trắng tốt hơn, và sẽ có người nói chắc nịch rằng trứng nâu tự nhiên hơn. Có người còn trả nhiều tiền hơn để mua. Sự thật kém thú vị hơn: màu vỏ phụ thuộc vào giống gà đẻ ra quả trứng. Bên trong thì không có gì khác biệt đáng kể.

Một câu hỏi hữu ích hơn là quả trứng đã để bao lâu, và bạn có thể tìm câu trả lời bằng một cốc nước. Vỏ trứng trông kín đặc, nhưng nó có hàng nghìn lỗ nhỏ tới mức không nhìn thấy. Ngày qua ngày, một ít nước thoát ra khỏi trứng qua những lỗ này và không khí vào thay chỗ. Vì thế quả trứng rất tươi nằm bẹp dưới đáy cốc. Sau một hai tuần, một đầu bắt đầu nhô lên. Quả trứng nổi thì chứa đầy không khí, và nó là trứng cũ. Nó không chắc đã hỏng, nhưng bạn nên đập nó ra một cái cốc riêng và dùng mũi trước khi dùng trứng.

Mùa xuân vừa rồi, lớp chúng tôi làm thí nghiệm này với sáu mươi quả trứng, hai mươi quả từ siêu thị, hai mươi quả từ chợ và hai mươi quả của bà bạn Quyên. Chúng tôi tưởng bà sẽ thắng. Không phải. Mấy quả trứng của bà nổi như những chiếc thuyền con. Khi Quyên hỏi, bà chẳng hề ngượng. Bà giải thích rằng bà cố ý để dành một ít trứng, vì trứng quá tươi mà luộc thì rất tệ: lòng trắng dính vào vỏ, và bạn mất nửa bữa sáng.

Chúng tôi quay lại lớp và luộc hết chỗ trứng. Chuyện đó bà cũng nói đúng. Vậy là quả trứng "tốt nhất" trong thí nghiệm của chúng tôi phụ thuộc vào việc bạn muốn dùng nó làm gì. Thầy giáo nói rằng đó là kết quả quan trọng nhất, và nó đúng với nhiều thứ khác ngoài trứng.""")

op = ("Đọc bài về một cây cầu nhỏ và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""For years the children of our village had to cross the stream on a fallen tree. It was quite safe {1} dry weather, but after heavy rain it was as slippery {2} soap. Twice a week, somebody arrived at school with only one shoe.

In the end it was not the grown-ups {3} did something about it, but Class 8A. They wrote to an engineer in the city, and to their great surprise, he wrote {4}. He sent them a drawing of a bridge {5} of bamboo, with a note: “This is easy to build, but please ask {6} adult to help you with the saw.”

It took them four weekends. Everybody carried {7}: a rope, a hammer, or simply a pot of tea. On the last day the engineer came to see it. He walked slowly from one side to the {8}, jumped up and down three times, and took off his hat.""",
[
 ("in|during", "in dry weather: khi trời khô ráo.", "→ in dry weather."),
 ("as", "as … as.", "So sánh ngang bằng → as slippery as soap."),
 ("who|that", "Câu chẻ: It was not … who/that.", "→ the grown-ups who."),
 ("back", "write back: viết thư trả lời.", "→ he wrote back."),
 ("made|built", "made of: làm bằng.", "Rút gọn bị động → made of bamboo."),
 ("an|some|another", "an + danh từ bắt đầu bằng nguyên âm.", "→ an adult."),
 ("something", "something: thứ gì đó.", "Mỗi người mang một thứ → something."),
 ("other", "from one side to the other.", "Hai bên bờ → the other."),
],
"""• in dry weather; as … as; It was … who; write back; made of; something; from one side to the other.""",
"""Suốt nhiều năm, trẻ em làng tôi phải qua suối trên một thân cây đổ. {1}{2}Khi trời khô ráo thì khá an toàn, nhưng sau mưa to nó trơn như xà phòng. Mỗi tuần hai lần, lại có bạn tới trường chỉ còn một chiếc giày.

{3}Cuối cùng, người ra tay không phải là người lớn mà là lớp 8A. {4}Các bạn viết thư cho một kĩ sư trên thành phố, và thật bất ngờ, ông viết thư trả lời. {5}{6}Ông gửi cho các bạn bản vẽ một cây cầu làm bằng tre, kèm lời nhắn: “Cầu này dễ làm, nhưng các cháu nhớ nhờ một người lớn giúp việc cưa.”

Các bạn mất bốn cuối tuần. {7}Ai cũng mang theo thứ gì đó: một sợi dây, một cái búa, hay đơn giản là một ấm trà. Hôm cuối cùng, người kĩ sư đến xem. {8}Ông đi chậm rãi từ bờ này sang bờ kia, nhảy lên nhảy xuống ba lần, rồi bỏ mũ ra.""")

rws = ([
 re_("Thinh had never eaten snails before. → It was ___ time Thinh had ever eaten snails.", ["the first"], "It was the first time + had V3.", "never … before → the first time.", "Đó là lần đầu tiên Thịnh ăn ốc."),
 re_("The door closed the moment I put my foot outside. → No sooner ___ my foot outside than the door closed.", ["had I put"], "No sooner had S V3 than.", "→ had I put.", "Tôi vừa bước chân ra ngoài thì cửa đóng sập."),
 re_("She was sorry that she hadn't said goodbye to her teacher. → She regretted ___ goodbye to her teacher.", ["not saying", "not having said"], "regret (not) V-ing: tiếc đã (không) làm.", "→ not saying.", "Cô tiếc vì đã không chào tạm biệt cô giáo."),
 re_("They will have to mend this road again. → This road will have ___ again.", ["to be mended", "to be repaired", "to be fixed"], "Bị động: have to be V3.", "→ to be mended.", "Con đường này sẽ lại phải sửa."),
 re_("Although her arm was broken, Vy finished the drawing. → In spite of ___, Vy finished the drawing.", ["her broken arm", "a broken arm", "the fact that her arm was broken", "having a broken arm", "her arm being broken", "having broken her arm"], "in spite of + cụm danh từ/V-ing.", "→ her broken arm.", "Dù bị gãy tay, Vy vẫn vẽ xong bức tranh."),
 re_("If the wind doesn't drop, the kites won't be safe. → Unless ___, the kites won't be safe.", ["the wind drops"], "Unless = If … not.", "→ Unless the wind drops.", "Nếu gió không lặng bớt thì diều sẽ không an toàn."),
], """• It was the first time …. • No sooner had … than. • regret not V-ing. • have to be V3. • in spite of + cụm danh từ. • Unless.""")

kws = ([
 key("The cook said that he hadn't touched the cake. (DENIED) → The cook ___ the cake.", ["denied touching", "denied that he had touched", "denied he had touched", "denied having touched"], "deny V-ing: phủ nhận đã làm.", "→ denied touching.", "Người đầu bếp phủ nhận đã chạm vào cái bánh."),
 key("You must remember that the roads are icy. (ACCOUNT) → You must take the icy roads ___.", ["into account"], "take something into account: tính đến.", "→ into account.", "Bạn phải tính đến chuyện đường đóng băng."),
 key("I don't mind if the walls are blue or green. (DIFFERENCE) → It ___ to me whether the walls are blue or green.", ["makes no difference", "doesn't make a difference", "does not make a difference", "doesn't make any difference", "does not make any difference", "makes no difference at all"], "make no difference to: không quan trọng với.", "→ makes no difference.", "Tường xanh lam hay xanh lá với tôi cũng thế."),
 key("Hai's sister persuaded him to join the choir. (TALKED) → Hai's sister ___ the choir.", ["talked him into joining"], "talk somebody into V-ing: thuyết phục ai làm gì.", "→ talked him into joining.", "Chị gái thuyết phục Hải tham gia dàn hợp xướng."),
 key("Is this old lift able to carry a piano? (CAPABLE) → Is this old lift ___ a piano?", ["capable of carrying"], "capable of V-ing: có khả năng.", "→ capable of carrying.", "Chiếc thang máy cũ này có chở nổi đàn piano không?"),
], """• deny V-ing. • take into account. • make no difference. • talk somebody into V-ing. • capable of V-ing.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Martin kể trên đài về chuyến đi xe đạp đôi cùng vợ. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Presenter: Martin, last summer you and your wife crossed Britain on a tandem, a bicycle for two. Whose idea was it?
Martin: My wife's. For our wedding anniversary I'd bought her a necklace. She'd bought a tandem.
Presenter: How long did you train?
Martin: Three months. We should have done six. On the first hill, we had to get off and push.
Presenter: Who sat at the front?
Martin: I did for the first week. But I can't read a map. After we'd visited the same village three times, she moved to the front, and she stayed there.
Presenter: Did you have bad weather?
Martin: It rained on sixteen days out of twenty. To be honest, the rain was fine. It was the wind that made us shout at each other.
Presenter: So there were some arguments?
Martin: One a day, usually before lunch. Once she stopped talking to me for thirty miles. But you can't walk away on a tandem. You have to keep pedalling together.
Presenter: And what did you learn?
Martin: That I'd been married to a very strong woman for twenty-five years, and nobody had told me. We're going to do France next.""",
[
 lq("How did the couple get the tandem?", "Martin's wife bought it as a present.|Martin gave it to his wife.|They won it in a race.|A neighbour lent it to them.", "“I'd bought her a necklace. She'd bought a tandem.”", ("Martin tặng vợ dây chuyền.", "Bài không nhắc tới cuộc đua.", "Bài không nhắc tới hàng xóm."), "Hai vợ chồng có chiếc xe đạp đôi nhờ đâu? – Vợ Martin mua làm quà."),
 lq("What does Martin think about their training?", "It was too short.|It was too hard.|It was a waste of time.|It lasted six months.", "“Three months. We should have done six.”", ("Bài không nói tập quá nặng.", "Anh ước mình tập lâu hơn.", "Họ chỉ tập ba tháng."), "Martin nghĩ gì về việc tập luyện? – Tập quá ít."),
 lq("Why did his wife move to the front?", "Martin kept getting lost.|Martin was tired.|She was stronger.|She wanted a better view.", "“I can't read a map. After we'd visited the same village three times, she moved to the front”", ("Bài không nói anh mệt.", "Đó là điều anh rút ra về sau.", "Bài không nhắc tới ngắm cảnh."), "Vì sao vợ anh chuyển lên phía trước? – Martin cứ đi lạc."),
 lq("What was the worst thing about the weather?", "The wind|The rain|The heat|The fog", "“the rain was fine. It was the wind that made us shout at each other.”", ("Anh nói mưa thì không sao.", "Bài không nhắc tới nóng.", "Bài không nhắc tới sương mù."), "Điều tệ nhất về thời tiết là gì? – Gió."),
 lq("How does Martin feel about the trip now?", "He is proud of his wife.|He is sorry that they went.|He never wants to cycle again.|He is still angry with her.", "“I'd been married to a very strong woman for twenty-five years”", ("Họ sắp đi tiếp ở Pháp.", "“We're going to do France next.”", "Anh kể chuyện cãi nhau một cách hài hước."), "Giờ Martin cảm thấy thế nào về chuyến đi? – Tự hào về vợ."),
], """• tandem: xe đạp đôi. • anniversary: ngày kỉ niệm. • necklace: dây chuyền. • argument: cuộc cãi nhau. • pedal: đạp xe.
Mẹo làm bài: “the rain was fine. It was the wind that …” – câu chẻ nhấn mạnh đáp án.""")

lb = ("Nghe và điền từ", "Em sẽ nghe thông báo ở một sân trượt băng. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Manager: Good afternoon, everybody, and welcome to the Snowflake Ice Rink. Please listen for a moment before you go on the ice.
Manager: You must return your skates by a quarter to six, because the rink closes at six o'clock.
Manager: Everyone has to wear gloves. If you haven't got any, you can borrow a pair at the desk.
Manager: Please don't take food onto the ice. The café is upstairs, and there's hot soup today.
Manager: If you've never skated before, there's a free lesson at three o'clock, next to the big clock. It lasts thirty minutes.
Manager: Please skate in the same direction as everyone else. When you hear the bell, stop and leave the ice, so that we can clean it.
Manager: If you fall, get up quickly, and don't sit on the ice. It's cold, and people behind you can't always stop.
Manager: And finally, next Saturday is our birthday. All tickets will be half price, and there'll be music all day. Have fun!""",
[
 ln("The rink closes at ___.", "6|six|6:00|6.00|6 p.m.|6 pm", "“the rink closes at six o'clock”", "Sân băng đóng cửa lúc 6 giờ."),
 ln("Everyone must wear ___.", "gloves", "“Everyone has to wear gloves.”", "Mọi người phải đeo găng tay."),
 ln("The café is ___.", "upstairs", "“The café is upstairs”", "Quán cà phê ở tầng trên."),
 ln("Free lesson for beginners: ___ minutes", "30|thirty", "“there's a free lesson at three o'clock… It lasts thirty minutes.”", "Buổi học miễn phí cho người mới: 30 phút."),
 ln("Stop and leave the ice when you hear the ___.", "bell", "“When you hear the bell, stop and leave the ice”", "Khi nghe chuông thì dừng lại và rời sân băng."),
 ln("Next Saturday: tickets are ___ price", "half", "“All tickets will be half price”", "Thứ Bảy tới: vé giảm nửa giá."),
], """• ice rink: sân trượt băng. • skates: giày trượt băng. • borrow: mượn. • direction: hướng. • half price: nửa giá.
Mẹo làm bài: có hai mốc giờ (a quarter to six, six o'clock); đọc kĩ ghi chú xem hỏi giờ nào.""")

build(39, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
