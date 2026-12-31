from kit9 import *

mcq = ([
 mc(G, "Not until the rain stopped ___ how much damage the storm had done.", "did we realise|we realised|we did realise|had realised we", "Not until + mệnh đề/thời gian + trợ động từ + S + V (đảo ngữ ở mệnh đề chính).", "Quá khứ đơn → did we realise.", ("Mệnh đề chính sau Not until phải đảo ngữ.", "Trợ động từ did phải đứng trước chủ ngữ.", "Sai trật tự từ."), "Mãi đến khi mưa tạnh chúng tôi mới nhận ra cơn bão đã gây thiệt hại lớn đến mức nào."),
 mc(G, "You ___ me that the meeting was cancelled. I waited there for an hour!", "should have told|should tell|must have told|had to tell", "should have + V3: đáng lẽ đã phải làm (nhưng không làm).", "Người nói đã đợi một tiếng vì không được báo → should have told.", ("should tell nói về hiện tại, tương lai.", "must have told: chắc hẳn đã nói, trái với tình huống.", "had to tell: đã phải nói, trái với tình huống."), "Đáng lẽ bạn phải báo cho tôi là cuộc họp bị hủy. Tôi đã đợi ở đó cả tiếng!"),
 mc(G, "Our new library has ___ books as the old one.", "twice as many|twice many as|as twice many|as many twice", "Số lần + as many/much + N + as.", "books đếm được → twice as many books as.", ("Sai trật tự: twice phải đứng trước as many.", "twice đứng trước as.", "twice không đứng sau many."), "Thư viện mới của chúng tôi có số sách gấp đôi thư viện cũ."),
 mc(G, "___ warned about the ice, the driver would have gone more slowly.", "Had he been|If he was|Were he|Has he been", "Đảo ngữ điều kiện loại 3 bị động: Had + S + been + V3.", "would have gone → loại 3; tài xế được cảnh báo → Had he been warned.", ("was không dùng với would have gone (cần had been).", "Were he warned là loại 2.", "Đảo ngữ điều kiện loại 3 dùng Had, không dùng Has."), "Nếu được cảnh báo về băng trên đường thì tài xế đã đi chậm hơn."),
 mc(G, "Your parents have never been abroad, ___?", "have they|haven't they|did they|don't they", "Câu có never mang nghĩa phủ định → câu hỏi đuôi khẳng định.", "have never been → have they?", ("Vế trước đã phủ định (never) nên đuôi phải khẳng định.", "Trợ động từ là have, không phải did.", "Trợ động từ là have và đuôi phải khẳng định."), "Bố mẹ bạn chưa bao giờ ra nước ngoài, phải không?"),
 mc(G, "He is always ___ his dirty shoes on my bed. It drives me mad!", "leaving|leave|left|to leave", "be always + V-ing: phàn nàn về thói quen gây khó chịu.", "Người nói bực bội → is always leaving.", ("Sau is không dùng động từ nguyên mẫu.", "is left là bị động, không hợp nghĩa.", "is to leave: phải rời đi, không hợp nghĩa."), "Cậu ấy lúc nào cũng để giày bẩn lên giường tôi. Bực mình không chịu được!"),
 mc(G, "The farmers planted trees along the river with a view to ___ floods.", "preventing|prevent|be preventing|have prevented", "with a view to + V-ing: nhằm mục đích.", "to ở đây là giới từ → preventing.", ("Sau with a view to không dùng động từ nguyên mẫu.", "Sau giới từ to cần V-ing.", "Sau giới từ to cần V-ing."), "Nông dân trồng cây dọc bờ sông nhằm ngăn lũ lụt."),
 mc(G, "___ hearing the good news, she burst into tears of joy.", "On|In|At|By", "On + V-ing = When + S + V: ngay khi.", "Ngay khi nghe tin vui → On hearing.", ("In + V-ing: trong khi/bằng việc, không chỉ thời điểm ngay khi.", "Không dùng At + V-ing theo nghĩa này.", "By + V-ing: bằng cách."), "Vừa nghe tin vui, cô ấy òa khóc vì sung sướng."),
 mc(V, "As we came round the bend, we caught ___ of the sea for the first time.", "sight|view|look|eye", "catch sight of: bắt gặp, thoáng nhìn thấy.", "caught … of → sight.", ("Không nói catch view of.", "take a look at mới đúng.", "catch somebody's eye: thu hút sự chú ý của ai."), "Khi đi vòng qua khúc cua, chúng tôi lần đầu tiên nhìn thấy biển.", ["bend|bend|khúc cua"]),
 mc(V, "I would ___ it if you could reply before Friday.", "appreciate|thank|grateful|please", "I would appreciate it if you could …: Tôi rất cảm kích nếu bạn có thể ….", "Cấu trúc trang trọng cố định → appreciate it.", ("thank cần tân ngữ chỉ người.", "grateful là tính từ, phải nói be grateful.", "please không dùng trong cấu trúc này."), "Tôi rất cảm kích nếu bạn có thể trả lời trước thứ Sáu.", ["appreciate|əˈpriːʃieɪt|cảm kích"]),
 mc(V, "The baby bird had fallen from its nest and was completely ___.", "helpless|helpful|helping|unhelpful", "helpless: bơ vơ, không tự lo được.", "Chim non rơi khỏi tổ → helpless.", ("helpful: hay giúp đỡ, hữu ích.", "helping không phải tính từ tả trạng thái này.", "unhelpful: không chịu giúp đỡ."), "Con chim non rơi khỏi tổ và hoàn toàn không tự lo được.", ["helpless|ˈhelpləs|bơ vơ, không tự lo được"]),
 mc(C, "“Drop in any time you're in the neighbourhood.” – “___”", "Thanks, I will.|Yes, I dropped it.|No, I don't mind.|Not at all, thank you.", "drop in: ghé thăm. Đáp lại lời mời: Thanks, I will.", "Được mời ghé chơi → cảm ơn và nhận lời.", ("Hiểu nhầm drop in là làm rơi.", "Câu này đáp lại Do you mind …?", "Not at all đáp lại lời cảm ơn."), "“Khi nào ở gần đây thì cứ ghé chơi nhé.” – “Cảm ơn, mình sẽ ghé.”", ["drop in|drɒp ˈɪn|ghé thăm"]),
], """• Not until … + trợ động từ + S + V. • should have + V3: đáng lẽ đã phải. • twice as many … as. • Had + S + been + V3: nếu đã được/bị. • never → câu hỏi đuôi khẳng định.
• be always + V-ing: phàn nàn. • with a view to + V-ing. • On + V-ing: ngay khi. • catch sight of; would appreciate it if; helpless; drop in.""")

wfs = ([
 fw("Low prices ___ farmers from growing rice, so many have changed to fruit. (COURAGE)", "discourage|discouraged", "courage → discourage (somebody from doing): làm nản lòng.", "Sau chủ ngữ cần động từ, đi với from → discourage.", "Giá thấp khiến nông dân nản lòng, không muốn trồng lúa nữa, nên nhiều người đã chuyển sang trồng cây ăn quả.", ["discourage|dɪsˈkʌrɪdʒ|làm nản lòng"]),
 fw("Mangoes are ___ in May, so they are very cheap then. (PLENTY)", "plentiful", "plenty → plentiful: dồi dào.", "Sau are cần tính từ → plentiful.", "Tháng Năm xoài rất nhiều nên giá rất rẻ.", ["plentiful|ˈplentɪfl|dồi dào"]),
 fw("People in different regions have different ___ about good luck. (BELIEVE)", "beliefs", "believe → belief: niềm tin.", "Sau different cần danh từ số nhiều → beliefs.", "Người dân các vùng có những niềm tin khác nhau về sự may mắn.", ["belief|bɪˈliːf|niềm tin"]),
 fw("The earthquake caused terrible ___ in three villages. (DESTROY)", "destruction", "destroy → destruction: sự tàn phá.", "Sau terrible cần danh từ → destruction.", "Trận động đất gây ra sự tàn phá khủng khiếp ở ba ngôi làng.", ["destruction|dɪˈstrʌkʃn|sự tàn phá"]),
 fw("The beauty of the terraced fields at sunset is ___. Words are not enough. (DESCRIBE)", ["indescribable"], "in- + describe + -able = indescribable: không tả xiết.", "Không lời nào tả đủ → nghĩa phủ định.", "Vẻ đẹp của ruộng bậc thang lúc hoàng hôn không sao tả xiết. Không lời nào đủ.", ["indescribable|ˌɪndɪˈskraɪbəbl|không tả xiết"]),
 fw("The old factory has been ___ and now uses solar power. (MODERN)", "modernised|modernized", "modern → modernise (động từ): hiện đại hóa.", "has been + V3 → modernised.", "Nhà máy cũ đã được hiện đại hóa và nay dùng năng lượng mặt trời.", ["modernise|ˈmɒdənaɪz|hiện đại hóa"]),
 fw("White shoes are ___ for a trek in the rainforest. (PRACTICE)", "impractical|unpractical", "practice → practical → impractical: không thực tế, không tiện dụng.", "Giày trắng không hợp đi rừng → nghĩa phủ định impractical.", "Giày trắng thật không tiện cho chuyến đi bộ trong rừng mưa.", ["impractical|ɪmˈpræktɪkl|không thực tế"]),
 fw("It was very ___ of him to joke about her accident and hurt her feelings. (SENSE)", "insensitive", "sense → sensitive → insensitive: vô ý, thiếu tế nhị.", "Đùa về tai nạn của người khác → insensitive.", "Anh ta thật thiếu tế nhị khi đùa về vụ tai nạn và làm cô ấy tổn thương.", ["insensitive|ɪnˈsensətɪv|thiếu tế nhị"]),
], """• Động từ: discourage … from, modernise. • Danh từ: beliefs, destruction. • Tính từ: plentiful. • Phủ định: indescribable, impractical, insensitive.""")

errors = ([
 fix("Not only [Nam forgot] his ticket but he also left his passport at home.", ["did Nam forget", "had Nam forgotten"], "Not only + trợ động từ + S + V … but (also): đảo ngữ.", "Quá khứ đơn → did Nam forget.", "Nam không những quên vé mà còn để hộ chiếu ở nhà."),
 fix("This is the first time I [ride] a horse.", "have ridden|have ever ridden|'ve ridden", "This is the first time + S + hiện tại hoàn thành.", "→ have ridden.", "Đây là lần đầu tiên tôi cưỡi ngựa."),
 fix("There isn't [some] milk left in the fridge.", ["any", "much", "a lot of", "enough"], "Câu phủ định dùng any.", "isn't → any.", "Trong tủ lạnh không còn chút sữa nào."),
 fix("The news about the two missing climbers [were] very good.", ["was", "is", "has been"], "news là danh từ không đếm được, đi với động từ số ít.", "The news → was.", "Tin về hai người leo núi mất tích rất tốt lành."),
 fix("My sister suggested [to take] the early train to avoid the crowds.", "taking|that we take|that we should take|we take|we should take|that we took|we took", "suggest + V-ing hoặc suggest that + S + (should) + V.", "suggested không đi với to V → taking.", "Chị tôi gợi ý đi chuyến tàu sớm để tránh đông người."),
], """• Not only + đảo ngữ. • the first time + hiện tại hoàn thành. • not … any. • news + động từ số ít. • suggest + V-ing.""")

preps = ([
 pp("The noise in the hall gradually died ___ when the speaker raised her hand.", "down|away", "die down/away: lắng dần.", "Tiếng ồn nhỏ dần → died down.", "Tiếng ồn trong hội trường lắng dần khi diễn giả giơ tay."),
 pp("The factory was fined ___ pouring waste into the canal.", "for", "be fined for + V-ing: bị phạt vì.", "fined đi với for.", "Nhà máy bị phạt vì đổ chất thải xuống kênh."),
 pp("The lift is ___ repair until Friday, so please use the stairs.", ["under"], "under repair: đang được sửa chữa.", "Thang máy đang sửa → under.", "Thang máy đang được sửa đến thứ Sáu, xin vui lòng đi cầu thang bộ."),
 pp("We should be tolerant ___ people whose opinions are different from ours.", "of|towards|toward", "tolerant of/towards: khoan dung với.", "tolerant đi với of.", "Chúng ta nên khoan dung với những người có ý kiến khác mình."),
 pp("Mrs Hien is highly experienced ___ teaching deaf children.", "in|at", "experienced in + V-ing: có kinh nghiệm về.", "experienced đi với in.", "Cô Hiền rất giàu kinh nghiệm dạy trẻ khiếm thính."),
], """• die down/away: lắng dần. • be fined for: bị phạt vì. • under repair: đang sửa. • tolerant of. • experienced in.""")

cl = ("Đọc bài về cách nói trước đám đông và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Many people say they would rather visit the dentist than speak in public. If you feel the {1}, you are not alone. The good news is that nobody is born a great speaker; it is a skill, and skills can be {2}.

Start by thinking about your listeners. What do they already know, and what would they like to find {3}? A talk about bicycles for engineers should be very different from one for eight-year-olds. Then choose one main idea. If you try to say everything, your audience will remember {4}.

Next, practise aloud. Reading silently is not enough, because your mouth needs to get used to {5} the words. Ask a friend to time you, and leave {6} for questions at the end. On the day itself, arrive early and breathe slowly. If you lose your {7}, simply stop, look at your notes and go on. What feels like an hour to you is only a few seconds to {8} else.""",
[
 ("same|similar|alike|equal", "feel the same: cảm thấy như vậy.", "the … → same.", ("similar không đi với the khi không có danh từ.", "alike không đứng sau the.", "equal: ngang bằng, không hợp nghĩa.")),
 ("learned|known|taught to|studied for", "a skill can be learned: kĩ năng có thể học được.", "Không ai sinh ra đã giỏi, kĩ năng học được → learned.", ("can be known: có thể được biết, không hợp nghĩa rèn kĩ năng.", "taught to cần người học đứng sau.", "studied for: học để chuẩn bị cho.")),
 ("out|up|in|off", "find out: tìm hiểu, biết thêm.", "Điều họ muốn biết → find out.", ("Không có cụm find up.", "Không có cụm find in với nghĩa này.", "Không có cụm find off.")),
 ("nothing|something|anything|everything", "nothing: không gì cả.", "Nói mọi thứ thì người nghe chẳng nhớ gì → nothing.", ("something: điều gì đó, không khớp với lời cảnh báo.", "anything cần câu phủ định hoặc câu hỏi.", "everything trái với lô-gích của câu.")),
 ("saying|say|telling|talk", "get used to + V-ing; say the words.", "get used to + V-ing và words đi với say → saying.", ("Sau get used to cần V-ing.", "tell đi với người nghe, story hoặc truth.", "talk không có tân ngữ words và phải là V-ing.")),
 ("time|hours|period|moment", "leave time for: dành thời gian cho.", "Dành thời gian cho câu hỏi → time.", ("hours: hàng giờ, quá dài và không hợp nghĩa.", "period cần mạo từ a.", "moment cần mạo từ a.")),
 ("place|seat|road|space", "lose your place: quên mất mình đang nói/đọc đến đâu.", "Sau đó phải nhìn ghi chú → lose your place.", ("lose your seat: mất chỗ ngồi.", "Không nói lose your road.", "Không nói lose your space với nghĩa này.")),
 ("everyone|another|no one|one", "everyone else: tất cả những người khác.", "So sánh cảm nhận của bạn với mọi người còn lại → everyone else.", ("Không nói another else.", "no one else: không ai khác, sai nghĩa.", "Không nói one else.")),
],
"""• feel the same; learn a skill; find out; get used to + V-ing; say words; leave time for; lose your place; everyone else.
Đọc cả câu trước và sau: “look at your notes” gợi ý lose your place.""",
"""Nhiều người nói họ thà đi khám răng còn hơn nói trước đám đông. {1}Nếu bạn cũng cảm thấy như vậy thì bạn không đơn độc. Tin vui là không ai sinh ra đã là diễn giả giỏi; đó là kĩ năng, mà {2}kĩ năng thì có thể học được.

Hãy bắt đầu bằng việc nghĩ về người nghe. Họ đã biết gì và {3}muốn biết thêm điều gì? Bài nói về xe đạp cho kĩ sư phải rất khác bài nói cho trẻ tám tuổi. Sau đó chọn một ý chính. Nếu bạn cố nói mọi thứ, {4}người nghe sẽ chẳng nhớ gì.

Tiếp theo, hãy tập nói thành tiếng. Đọc thầm là chưa đủ, vì miệng bạn cần {5}quen với việc nói ra các từ. Nhờ một người bạn bấm giờ, và {6}dành thời gian cho câu hỏi ở cuối. Đến ngày nói, hãy đến sớm và thở chậm. {7}Nếu quên mất mình đang nói đến đâu, chỉ cần dừng lại, nhìn ghi chú rồi nói tiếp. Khoảng thời gian bạn cảm thấy dài như một giờ {8}chỉ là vài giây với mọi người khác.""")

reading = ("Đọc bài về một vùng trồng cà phê khi khí hậu thay đổi và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Mrs Hoa's family has grown coffee on the same hillside for three generations. Her grandfather used to say that the trees could tell the time of year better than any calendar: they flowered after the first rain and were ready to pick exactly nine months later. "He would be lost today," she says. In the last ten years, the rain has come early, late, or twice.

Warmer air is the main reason for these changes. It holds more water, so dry periods last longer and storms, when they finally arrive, are heavier. Coffee plants suffer in both cases. Without rain at the right moment the flowers dry up; with too much, the fruit falls before it is ripe. Certain insects, which used to be killed by cool nights, now survive all year round.

Some of Mrs Hoa's neighbours have moved to the city. Others have cleared forest higher up the mountain, where the air is cooler. Mrs Hoa considers this a mistake, because the forest keeps water in the soil for everybody below. She has chosen a slower solution. Between the rows of coffee she has planted avocado trees, which give shade, and pepper; both can be sold when the coffee harvest is poor. The ground under the trees is covered with dry grass so that it stays damp.

Her harvest is smaller than her grandfather's, but it is steadier than that of her neighbours. Students from the agricultural college now visit her farm every spring. She always gives them the same advice: do not ask how to stop the weather; ask how to be ready for it.""",
[
 ask("Why does Mrs Hoa say her grandfather “would be lost today”?", "The rain no longer comes at a regular time.|The family has moved to a different hillside.|He never learned to use a calendar.|The coffee trees have stopped flowering.", "Đoạn 1: mười năm qua mưa đến sớm, đến muộn hoặc đến hai lần.", "Ông dựa vào chu kì mưa, nay chu kì ấy không còn đều.", ("Gia đình vẫn trồng trên cùng sườn đồi.", "Bài chỉ nói cây báo mùa đúng hơn lịch.", "Cây vẫn ra hoa."), "Vì sao bà Hoa nói ông nội “ngày nay sẽ không biết đường nào mà lần”? – Vì mưa không còn đến đúng kì."),
 ask("According to the passage, warmer air causes ___.", "longer dry periods and heavier storms|shorter storms and cooler nights|more flowers and larger fruit|fewer insects on the farm", "Đoạn 2: dry periods last longer and storms … are heavier.", "Không khí ấm giữ nhiều nước hơn nên hạn kéo dài và bão mạnh hơn.", ("Đêm không lạnh hơn.", "Hoa khô và quả rụng.", "Côn trùng sống sót quanh năm."), "Theo bài, không khí ấm hơn gây ra – hạn hán dài hơn và bão mạnh hơn."),
 ask("What does Mrs Hoa think about clearing forest higher up the mountain?", "It harms the people who live lower down.|It is the best answer to warmer weather.|It is too expensive for poor families.|It will help the coffee to ripen earlier.", "Đoạn 3: the forest keeps water in the soil for everybody below.", "Mất rừng thì người ở phía dưới thiếu nước → gây hại.", ("Bà coi đó là sai lầm.", "Bài không nói về chi phí.", "Bài không nói cà phê chín sớm hơn."), "Bà Hoa nghĩ gì về việc phá rừng trên cao? – Việc đó gây hại cho người sống bên dưới."),
 ask("Which of the following is NOT mentioned as part of Mrs Hoa's solution?", "Buying a machine to water the trees|Growing other plants between the coffee rows|Covering the soil with dry grass|Selling avocados and pepper", "Câu hỏi NOT: loại từng ý có trong đoạn 3.", "Bài không nhắc đến máy tưới.", ("Có: trồng bơ và hồ tiêu giữa các hàng.", "Có: phủ cỏ khô lên đất.", "Có: bán quả khi cà phê mất mùa."), "Ý nào KHÔNG được nhắc đến trong cách làm của bà Hoa? – Mua máy tưới cây."),
 ask("The word “steadier” in the last paragraph is closest in meaning to ___.", "more regular|more expensive|heavier|quicker", "steady: ổn định, đều đặn.", "Sản lượng ít hơn nhưng năm nào cũng có → more regular.", ("Bài không nói đắt hơn.", "Sản lượng nhỏ hơn nên không phải heavier.", "steady không nói về tốc độ."), "Từ “steadier” gần nghĩa nhất với – đều đặn hơn."),
],
"""• Câu hỏi NOT mentioned: đánh dấu từng ý có trong bài rồi loại. • Quan hệ nhân quả: warmer air → dry periods longer, storms heavier. • steady = regular. • Thái độ nhân vật: consider this a mistake.""",
"""Gia đình bà Hoa trồng cà phê trên cùng một sườn đồi qua ba thế hệ. Ông nội bà từng nói cây cà phê báo mùa còn đúng hơn lịch: cây ra hoa sau cơn mưa đầu mùa và đúng chín tháng sau thì hái được. “Ngày nay chắc ông không biết đường nào mà lần,” bà nói. Mười năm qua, mưa đến sớm, đến muộn, hoặc đến hai lần.

Không khí ấm lên là nguyên nhân chính. Nó giữ nhiều nước hơn, nên các đợt hạn kéo dài hơn, còn bão khi cuối cùng cũng đến thì mạnh hơn. Cây cà phê khổ cả đôi đường. Không có mưa đúng lúc thì hoa khô; mưa quá nhiều thì quả rụng trước khi chín. Một số loài côn trùng trước đây bị đêm lạnh diệt nay sống sót quanh năm.

Một số hàng xóm của bà Hoa đã chuyển ra thành phố. Những người khác phá rừng ở trên cao hơn, nơi không khí mát hơn. Bà Hoa coi đó là sai lầm, vì rừng giữ nước trong đất cho mọi người phía dưới. Bà chọn giải pháp chậm hơn. Giữa các hàng cà phê, bà trồng bơ để lấy bóng mát và trồng hồ tiêu; cả hai đều bán được khi cà phê mất mùa. Đất dưới gốc cây được phủ cỏ khô để giữ ẩm.

Sản lượng của bà ít hơn thời ông nội nhưng ổn định hơn của hàng xóm. Sinh viên trường cao đẳng nông nghiệp nay mùa xuân nào cũng đến thăm vườn. Bà luôn khuyên họ một điều: đừng hỏi làm sao ngăn được thời tiết; hãy hỏi làm sao để sẵn sàng đón nó.""")

op = ("Đọc đoạn văn về một thị trấn bên sông. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""I grew {1} in a small town beside a wide brown river. Fifty years ago, boats came here from all over the region, and the market was so busy {2} people could hardly move. Now the road carries everything, and the boats are gone. However, the town is still full {3} memories.

If you visit us, do not take a taxi. The streets are narrow, and it is much better to go {4} foot. Begin at the old rice store, {5} was turned into a small museum in 2010. Behind it there is a bakery that has belonged {6} the same family since my grandmother was a girl.

In the evening, walk along the river bank. You will see children flying kites and old men playing chess {7} the trees. Nothing special happens, and that is exactly {8} I like about it.""",
[
 ("up", "grow up: lớn lên.", "grew … in a small town → up."),
 ("that", "so + adj + that + mệnh đề: quá … đến nỗi.", "so busy … → that."),
 ("of", "full of: đầy.", "full đi với of."),
 ("on", "on foot: đi bộ.", "go … foot → on."),
 ("which", "Mệnh đề quan hệ không xác định (có dấu phẩy) chỉ vật dùng which.", "Thay cho the old rice store, sau dấu phẩy → which (không dùng that)."),
 ("to", "belong to: thuộc về.", "belonged đi với to."),
 ("under|beneath|among|amongst|between|by|near|beside|below|behind|underneath", "under the trees: dưới bóng cây.", "Các cụ ngồi chơi cờ dưới gốc cây → under."),
 ("what", "what + S + V: điều mà.", "Sau is cần mệnh đề danh từ, like thiếu tân ngữ → what."),
],
"""• grow up; so … that; full of; on foot; belong to. • Sau dấu phẩy, chỉ vật dùng which, không dùng that. • what = the thing that.""",
"""Tôi {1}lớn lên ở một thị trấn nhỏ bên dòng sông rộng nước màu nâu. Năm mươi năm trước, thuyền từ khắp vùng đến đây, và {2}chợ đông đến mức người ta khó mà đi lại được. Nay đường bộ chuyên chở mọi thứ và thuyền không còn nữa. Tuy vậy, thị trấn vẫn {3}đầy ắp kỉ niệm.

Nếu đến thăm chúng tôi, bạn đừng đi taxi. Phố hẹp nên {4}đi bộ thích hơn nhiều. Hãy bắt đầu từ kho gạo cũ, {5}nơi được chuyển thành một bảo tàng nhỏ năm 2010. Phía sau là tiệm bánh {6}thuộc về cùng một gia đình từ khi bà tôi còn là cô bé.

Buổi tối, hãy đi dạo dọc bờ sông. Bạn sẽ thấy trẻ con thả diều và {7}các cụ ông đánh cờ dưới bóng cây. Chẳng có gì đặc biệt xảy ra, và {8}đó chính là điều tôi thích ở nơi này.""")

rws = ([
 re_("No sooner had we sat down than the lights went out. → Hardly ___ the lights went out.", ["had we sat down when", "had we sat down before", "had we taken our seats when", "had we sat when"], "Hardly + had + S + V3 + when …: vừa mới … thì ….", "No sooner … than = Hardly … when.", "Chúng tôi vừa ngồi xuống thì đèn tắt."),
 re_("People say that the bridge was built in 1902. → The bridge is ___ in 1902.", "said to have been built|said to have been constructed", "be said to have been + V3: được cho là đã được làm (trước đây).", "was built (quá khứ, bị động) → to have been built.", "Người ta nói cây cầu được xây năm 1902."),
 re_("Children should learn to cook now, and they haven't started. → It's about time children ___ to cook.", ["learned", "learnt", "started learning", "began learning", "started to learn", "began to learn", "started learning how", "learned how", "learnt how", "were learning", "were taught", "were taught how"], "It's (about/high) time + S + quá khứ đơn: đã đến lúc.", "Sau It's about time children → learned.", "Đã đến lúc trẻ em học nấu ăn."),
 re_("As you climb higher, the air gets colder. → The higher you climb, ___.", ["the colder the air gets", "the colder the air becomes", "the colder the air is", "the colder it gets", "the colder it becomes", "the colder it is", "the colder the air will get", "the colder the air", "the colder the air will be", "the colder the air will become", "the colder the air grows"], "The + so sánh hơn + S + V, the + so sánh hơn + S + V.", "colder → the colder the air gets.", "Càng leo cao, không khí càng lạnh."),
 re_("Although he was exhausted, the runner finished the race. → Exhausted ___, the runner finished the race.", ["as he was", "though he was", "as the runner was", "as he may have been", "as he might have been", "as he felt", "though he felt", "though the runner was", "though he may have been"], "Adj + as/though + S + be: mặc dù.", "he was exhausted → Exhausted as he was.", "Dù kiệt sức, vận động viên vẫn chạy hết cuộc đua."),
 re_("However hard I tried, I couldn't open the jar. → No matter ___, I couldn't open the jar.", ["how hard I tried", "how much I tried", "how hard I had tried"], "However + adj/adv = No matter how + adj/adv.", "However hard → No matter how hard.", "Dù cố đến đâu tôi cũng không mở được cái lọ."),
], """• Hardly … when = No sooner … than. • be said to have been + V3. • It's about time + S + quá khứ đơn. • The higher …, the colder …. • Exhausted as he was = Although he was exhausted. • No matter how hard = However hard.""")

kws = ([
 key("The dentist took out one of my teeth yesterday. (HAD) → I ___ yesterday.", ["had one of my teeth taken out", "had a tooth taken out", "had one tooth taken out", "had a tooth taken out by the dentist", "had one of my teeth taken out by the dentist", "had one of my teeth pulled out", "had a tooth pulled out", "had a tooth out", "had one of my teeth out", "had my tooth taken out", "had one of my teeth removed", "had a tooth removed", "had one of my teeth extracted", "had a tooth extracted", "had the dentist take out one of my teeth", "had the dentist take one of my teeth out", "had the dentist take out a tooth", "had the dentist remove one of my teeth", "had my dentist take out one of my teeth"], "have something done: nhờ/để người khác làm gì.", "Nha sĩ nhổ răng cho tôi → had one of my teeth taken out.", "Hôm qua nha sĩ nhổ cho tôi một chiếc răng."),
 key("The heavy snow meant that the plane couldn't take off. (PREVENTED) → The heavy snow ___ off.", ["prevented the plane from taking", "prevented the plane taking", "prevented the plane's taking", "prevented the airplane from taking"], "prevent something from + V-ing: ngăn không cho.", "couldn't take off → prevented the plane from taking off.", "Tuyết dày khiến máy bay không cất cánh được."),
 key("I broke your cup by accident. (MEAN) → I ___ your cup.", ["didn't mean to break", "did not mean to break"], "mean to V: cố ý làm gì.", "by accident → didn't mean to break.", "Tôi vô tình làm vỡ cốc của bạn."),
 key("It seems that somebody has left a window open. (SEEMS) → Somebody ___ a window open.", "seems to have left", "It seems that S + has V3 → S + seems to have + V3.", "has left → seems to have left.", "Có vẻ ai đó đã để cửa sổ mở."),
 key("The tea was so hot that I couldn't drink it. (TOO) → The tea was ___ drink.", "too hot for me to|too hot to|much too hot for me to|far too hot for me to|much too hot to|far too hot to", "so + adj + that + S + couldn't = too + adj + (for O) + to V.", "→ too hot for me to drink (không lặp lại it).", "Trà nóng đến mức tôi không uống được."),
], """• have something done. • prevent … from + V-ing. • didn't mean to V: không cố ý. • seem to have + V3. • too + adj + for somebody + to V (không thêm it).""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe thông báo của thuyền trưởng trên một chuyến phà. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Captain: Good morning, ladies and gentlemen. This is your captain speaking. Welcome on board the ferry to Saint Mary's Island.
Captain: First, I must say sorry. We are leaving forty minutes late. It isn't the weather this time. A lorry broke down in front of the ship, and nobody could drive on.
Captain: The crossing normally takes three hours. The wind is behind us today, so we hope to arrive only a few minutes after the usual time.
Captain: The restaurant is on the upper deck. It opens in half an hour. If you can't wait, there is a coffee machine next to the shop.
Captain: Families may like to know that there is a playroom at the back of the ship. Please do not leave small children there alone.
Captain: About an hour from now, look out of the windows on the right. We often see dolphins in this part of the sea. Last week we counted more than twenty.
Captain: If you go outside to take pictures, hold on to the rail. The deck is wet, and a passenger fell there yesterday.
Captain: One last thing. Somebody has left a brown dog in a blue car on the lower deck. It isn't in danger, but it is very unhappy.
Captain: Dogs are welcome upstairs with their owners, so please go and fetch it. Thank you, and enjoy the trip.""",
[
 lq("Why is the ferry late?", "A vehicle was blocking the way.|The weather was bad.|The captain was ill.|The engine of the ship broke down.", "“A lorry broke down in front of the ship, and nobody could drive on.”", ("“It isn't the weather this time.”", "Bài không nói thuyền trưởng bị ốm.", "Xe tải bị hỏng, không phải máy tàu."), "Vì sao phà khởi hành muộn? – Một chiếc xe chắn lối lên."),
 lq("What does the captain say about the arrival time?", "The ferry may be only a little late.|The ferry will be forty minutes late.|The ferry will arrive early.|Nobody knows when it will arrive.", "“we hope to arrive only a few minutes after the usual time.”", ("Bốn mươi phút là thời gian khởi hành muộn.", "Phà vẫn tới sau giờ thường lệ vài phút.", "Thuyền trưởng có nêu dự kiến."), "Thuyền trưởng nói gì về giờ đến? – Phà có thể chỉ muộn một chút."),
 lq("Where can passengers get a hot drink right now?", "Next to the shop|On the upper deck|In the playroom|On the lower deck", "“there is a coffee machine next to the shop.” Nhà hàng nửa tiếng nữa mới mở.", ("Nhà hàng ở boong trên chưa mở cửa.", "Phòng chơi ở đuôi tàu, dành cho trẻ em.", "Boong dưới là nơi để ô tô."), "Lúc này hành khách mua đồ uống nóng ở đâu? – Cạnh cửa hàng."),
 lq("Why should passengers be careful outside?", "The floor is slippery.|The dolphins are dangerous.|The rail is broken.|It is getting dark.", "“The deck is wet, and a passenger fell there yesterday.” wet nên dễ trượt (slippery).", ("Cá heo chỉ là thứ để ngắm.", "Thuyền trưởng dặn bám vào lan can.", "Lúc này là buổi sáng."), "Vì sao hành khách cần cẩn thận khi ra ngoài? – Sàn tàu trơn."),
 lq("What does the captain ask the owner of the dog to do?", "Bring it upstairs|Leave it in the car|Give it some food|Take it off the ship", "“Dogs are welcome upstairs with their owners, so please go and fetch it.” fetch = đi đón về.", ("Chú chó đang ở trong xe và rất buồn.", "Bài không nhắc tới việc cho ăn.", "Phà đang chạy, thuyền trưởng không yêu cầu như vậy."), "Thuyền trưởng yêu cầu chủ của chú chó làm gì? – Đưa nó lên trên."),
], """• ferry: phà. • deck: boong tàu. • rail: lan can. • fetch: đi lấy, đón về.
Mẹo làm bài: chú ý từ chỉ thời gian trong câu hỏi như right now; nhà hàng nửa tiếng nữa mới mở nên không phải đáp án.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi điện đặt bánh sinh nhật. Hoàn thành phiếu đặt bánh, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Baker: Good morning. Rose Lane Cakes.
Oliver: Hi. I'd like to order a birthday cake for my sister, please.
Baker: Of course. How old is she going to be?
Oliver: Sixteen. No, sorry, that's my brother. She'll be fourteen.
Baker: Fourteen. And what kind of cake does she like?
Oliver: Most people choose chocolate, but she prefers lemon.
Baker: A good choice for the summer. What shape would you like? We have round ones, square ones and hearts.
Oliver: She's mad about music. Could you make one like a violin?
Baker: That's difficult, but I'll try. It will take me three days.
Oliver: That's fine. The party is on Sunday.
Baker: Then you can collect it on Saturday morning. What shall I write on the cake?
Oliver: Just her name, please. It's Molly.
Baker: Molly. And what colour should the letters be?
Oliver: Purple, please. How much will it be?
Baker: The usual price is twenty pounds, but this shape costs more. Let's say twenty-eight.
Oliver: OK. Can I pay when I come?
Baker: Yes, but please give me your phone number now.""",
[
 ln("The cake is for a girl who will be ___.", "14|fourteen", "“Sixteen. No, sorry, that's my brother. She'll be fourteen.”", "Chiếc bánh dành cho một bạn gái sắp tròn 14 tuổi."),
 ln("Taste of the cake: ___", "lemon", "“Most people choose chocolate, but she prefers lemon.”", "Vị bánh: chanh."),
 ln("Shape of the cake: a ___", "violin", "“Could you make one like a violin?”", "Hình dáng bánh: cây đàn vi-ô-lông."),
 ln("Oliver will collect the cake on ___.", "Saturday", "“The party is on Sunday.” nhưng “you can collect it on Saturday morning.”", "Oliver sẽ lấy bánh vào thứ Bảy."),
 ln("Colour of the letters on the cake: ___", "purple", "“Purple, please.”", "Màu chữ trên bánh: tím."),
 ln("Price of the cake: ___ pounds", "28|twenty-eight|twenty eight", "“The usual price is twenty pounds, but this shape costs more. Let's say twenty-eight.”", "Giá bánh: 28 bảng."),
], """• be mad about: mê. • collect: đến lấy. • order: đặt hàng.
Mẹo làm bài: phân biệt ngày tổ chức tiệc (Sunday) với ngày đến lấy bánh (Saturday).""")

build(9, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
