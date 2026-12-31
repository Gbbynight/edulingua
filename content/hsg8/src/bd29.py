from kit8 import *

mcq = (
 mc(G, "We hadn't brought any food with us, ___ we had to eat at a stall near the beach.", "so|but|because|although", "so: nên (kết quả).", "Không mang đồ ăn → nên ăn ở quán.", ("but: nhưng.", "because: bởi vì.", "although: mặc dù."), "Chúng tôi không mang đồ ăn nên phải ăn ở quán gần bãi biển."),
 mc(V, "They painted the door green to ___ the window frames.", "match|suit|fit|agree", "match: tiệp màu với.", "cửa cùng màu khung cửa sổ → match.", ("suit: hợp với người.", "fit: vừa cỡ.", "agree with."), "Họ sơn cửa màu xanh cho tiệp với khung cửa sổ."),
 mc(G, "I'm sure she didn't break the vase ___ purpose.", "on|by|in|with", "on purpose: cố ý.", "Cụm on purpose.", ("by accident: vô tình.", "Sai cụm.", "Sai cụm."), "Mình chắc bạn ấy không cố ý làm vỡ lọ hoa."),
 mc(G, "We'll go camping this weekend ___ it rains. Nobody likes a wet tent.", "unless|if|though|in case", "unless: trừ khi.", "đi cắm trại trừ khi mưa.", ("Trái nghĩa.", "Trái với câu sau.", "Phòng khi: không hợp."), "Cuối tuần này chúng mình đi cắm trại trừ khi trời mưa. Chẳng ai thích lều ướt."),
 mc(G, "Hanh wrote ___ essay on the history of our town.", "a five-page|a five-pages|five-page|a five-paged", "Tính từ ghép số + N số ít.", "a five-page essay.", ("Không thêm s.", "Thiếu mạo từ.", "Sai dạng."), "Hạnh viết bài luận năm trang về lịch sử thị trấn."),
 mc(G, "The children were fascinated ___ the story that the old sailor told them.", "by|on|for|of", "fascinated by: bị cuốn hút.", "fascinated + by.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Bọn trẻ bị cuốn hút bởi câu chuyện người thủy thủ già kể."),
 mc(G, "My boss is angry because I didn't do everything that I ___ last week.", "should have done|should do|must have done|would do", "should have V3: đáng lẽ phải làm.", "last week → should have done.", ("Hiện tại.", "Suy đoán.", "Sai nghĩa."), "Sếp giận vì tuần trước tôi không làm hết việc đáng lẽ phải làm."),
 mc(C, "“___” – “Thank you. My father made it for me.”", "What a lovely desk you have!|Where is your father?|Is that a desk?|I'm sorry about your desk.", "Lời khen → Thank you.", "Đáp Thank you → câu trước là lời khen.", ("Câu hỏi nơi chốn.", "Câu hỏi Yes/No.", "Lời chia buồn."), "“Bàn học đẹp quá!” – “Cảm ơn. Bố đóng cho mình đấy.”"),
 mc(V, "The firefighter's ___ saved three lives that night.", "fearlessness|fearless|fearful|fearlessly", "'s + danh từ.", "fearlessness: sự can đảm.", ("Tính từ.", "Tính từ, sợ hãi.", "Trạng từ."), "Sự can đảm của người lính cứu hỏa đã cứu ba mạng người đêm đó."),
 mc(G, "Our village team came up ___ some very strong players in the final.", "against|with|to|for", "come up against: phải đối đầu với.", "đối mặt đối thủ mạnh.", ("come up with: nghĩ ra.", "come up to: đến gần.", "Sai cụm."), "Đội làng tôi phải đối đầu với những cầu thủ rất mạnh ở chung kết."),
 """• so. • match. • on purpose. • unless. • a five-page essay. • fascinated by. • should have V3. • What a …! • fearlessness. • come up against.""")

verbs = (
 vb("Nga ___ (not / finish) her painting yet. She only started an hour ago.", "hasn't finished || has not finished", "yet → hiện tại hoàn thành.", "yet → hasn't finished.", "Nga chưa vẽ xong. Bạn ấy mới bắt đầu một tiếng trước."),
 vb("It was only yesterday that I ___ (realise) what was going on.", "realised || realized", "It was yesterday that + quá khứ đơn.", "yesterday → realised.", "Mãi hôm qua mình mới nhận ra chuyện gì đang diễn ra."),
 vb("My father, as well as his brothers, ___ (not / like) spicy food.", "doesn't like || does not like", "A as well as B → động từ theo A.", "My father số ít → doesn't like.", "Bố tôi cũng như các chú không thích đồ cay."),
 vb("What you ___ (say) just now surprised everybody.", "said", "just now (vừa rồi) → quá khứ đơn.", "just now → said.", "Điều bạn vừa nói làm mọi người ngạc nhiên."),
 vb("Thousands of trees ___ (destroy) by the storm since Monday.", "have been destroyed", "Bị động hiện tại hoàn thành.", "since Monday → have been destroyed.", "Từ thứ Hai hàng nghìn cây đã bị bão tàn phá."),
 """• hasn't finished yet. • realised yesterday. • as well as. • said just now. • have been destroyed since.""")

wfs = (
 fw("The Internet has its ___, such as false information. (LIMIT)", "limitations|limits", "limit → limitation: hạn chế.", "its + danh từ số nhiều.", "Internet có những hạn chế, chẳng hạn thông tin sai.", ["limitation|ˌlɪmɪˈteɪʃn|hạn chế"]),
 fw("We were ___ by the map and walked the wrong way. (CONFUSION)", "confused", "confusion → confused: bối rối.", "were + V3/tính từ.", "Chúng tôi bị bản đồ làm rối và đi sai đường.", ["confused|kənˈfjuːzd|bối rối"]),
 fw("Too much screen time can lead to ___. (ADDICT)", "addiction", "addict → addiction: sự nghiện.", "lead to + danh từ.", "Nhìn màn hình quá nhiều có thể dẫn đến nghiện.", ["addiction|əˈdɪkʃn|sự nghiện"]),
 fw("Your answer is right, but your ___ is not very clear. (REASON)", "reasoning", "reason → reasoning: lập luận.", "your + danh từ không đếm được.", "Đáp án của em đúng nhưng lập luận chưa rõ.", ["reasoning|ˈriːzənɪŋ|lập luận"]),
 fw("I'm afraid we have no ___ about the crash yet. (INFORM)", "information", "inform → information: thông tin.", "no + danh từ.", "Tôi e rằng chưa có thông tin gì về vụ tai nạn.", ["information|ˌɪnfəˈmeɪʃn|thông tin"]),
 """• limitations. • confused. • addiction. • reasoning. • information.""")

errors = (
 fix("Everyone in the two teams [have] shaken hands.", "has", "Everyone → số ít.", "have → has.", "Mọi người trong hai đội đã bắt tay nhau."),
 fix("I have never seen [so] a beautiful sunset.", "such", "such a + adj + N.", "so → such.", "Mình chưa từng thấy hoàng hôn nào đẹp thế."),
 fix("The new bridge allows people [crossing] the river in two minutes.", "to cross", "allow sb to V.", "crossing → to cross.", "Cây cầu mới giúp mọi người qua sông trong hai phút."),
 fix("My little brother isn't [enough old] to ride a motorbike.", "old enough", "adj + enough.", "enough old → old enough.", "Em trai tôi chưa đủ tuổi đi xe máy."),
 fix("You should drink more water instead of [drink] coffee all day.", "drinking", "instead of + V-ing.", "drink → drinking.", "Bạn nên uống thêm nước thay vì uống cà phê cả ngày."),
 """• Everyone has. • such a. • allow sb to V. • adj + enough. • instead of V-ing.""")

preps = (
 pp("Nobody can prevent him ___ doing what he likes.", "from", "prevent sb from V-ing.", "prevent + from.", "Không ai ngăn được anh ta làm điều mình thích."),
 pp("I've been invited ___ a birthday party on Saturday.", "to", "invite sb to.", "invited + to.", "Mình được mời dự sinh nhật vào thứ Bảy."),
 pp("The bus was full ___ noisy football fans.", "of", "full of.", "full + of.", "Xe buýt đầy những cổ động viên ồn ào."),
 pp("People waste a lot of time ___ social networks.", "on", "waste time on; on social networks.", "time + on.", "Người ta phí nhiều thời gian vào mạng xã hội."),
 pp("She threw the ball ___ the window and broke it.", "through|at|against", "through: xuyên qua.", "through the window.", "Bạn ấy ném bóng qua cửa sổ làm vỡ kính."),
 """• prevent from. • invite to. • full of. • waste time on. • through.""")

cl = ("""What would you do if your town had no doctor, no road and no mobile signal? In Rwanda the answer comes from the sky. Since 2016 small planes without pilots {1} blood and medicine to hospitals in the hills.

It works like this. A doctor sends a message, and workers at a centre pack a red box. A drone picks it {2} and flies at a hundred kilometres an hour. When it is above the hospital, it does not land. The box comes down {3} a paper parachute and falls on a space the size of two parking places.

By road the same trip takes four hours, and in the rainy season it is sometimes impossible. By air it takes twenty minutes. “We had a young mother who was losing blood,” remembers Dr. Uwase. “We asked for two bags, and then for seven {4}. They arrived one after another. Today her son is in the first grade.”

At first villagers were afraid of the noise. Now children run out and wave {5} the drones. They call them “sky ambulances”.""", [
 ("have carried|carry|are carrying|carrying", "since 2016 → hiện tại hoàn thành.", "Since 2016 … have carried.", ("Không đi với since.", "Không đi với since.", "Thiếu động từ chính.")),
 ("up|out|on|over", "pick up: nhặt, lấy.", "picks it up.", ("pick out: chọn ra.", "Sai cụm.", "Sai cụm.")),
 ("under|behind|between|among", "treo dưới dù.", "under a parachute.", ("behind: phía sau.", "between + hai vật.", "among + nhiều vật.")),
 ("more|others bags|much|another", "seven more: thêm bảy.", "seven more (bags).", ("Sai dạng.", "much + không đếm được.", "another + số ít.")),
 ("at|with|for|on", "wave at/to sb.", "wave at the drones.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
], """• have carried since. • pick up. • under a parachute. • seven more. • wave at.""",
"""Bạn sẽ làm gì nếu thị trấn không có bác sĩ, không có đường, không có sóng điện thoại? Ở Rwanda câu trả lời đến từ bầu trời. Từ năm 2016 những máy bay nhỏ không người lái {1} đã chở máu và thuốc đến các bệnh viện trên đồi.

Cách làm như sau. Bác sĩ gửi tin nhắn, nhân viên ở trung tâm đóng một chiếc hộp đỏ. Máy bay {2} nhận hộp rồi bay một trăm ki-lô-mét một giờ. Khi ở phía trên bệnh viện, nó không hạ cánh. Chiếc hộp rơi xuống {3} dưới một chiếc dù giấy và đáp vào khoảng đất bằng hai chỗ đỗ xe.

Đi đường bộ mất bốn tiếng, mùa mưa có khi không đi được. Bay chỉ mất hai mươi phút. “Có một người mẹ trẻ đang mất máu,” bác sĩ Uwase nhớ lại. “Chúng tôi xin hai túi, rồi thêm bảy túi {4} nữa. Chúng lần lượt đến. Nay con trai chị ấy học lớp một.”

Lúc đầu dân làng sợ tiếng ồn. Giờ trẻ em chạy ra vẫy tay {5} chào máy bay. Chúng gọi đó là “xe cứu thương trên trời”.""")

reading = ("""My father has never thrown away a broken thing. When I was small, this made me angry. Our neighbours bought new fans, new radios and new bicycles. We had old ones with my father's repairs on them: a wooden handle here, a piece of wire there.

Last spring he opened what he calls a Repair Café in the hall behind the market. On the first Sunday of each month anybody can bring something broken. The repairs are free, but there is one rule: you must sit down next to the person who is repairing it, watch and help. “I'm not a shop,” says my father. “I'm a teacher with dirty hands.”

I went to the first meeting because he had asked me to make tea. An old man brought a radio. My father opened it, and I expected him to talk about wires. Instead, he asked where the radio came from. The man said that he and his wife had listened to it every evening for thirty years. She had died in January, and in February it had gone silent, too. It took two hours and a part that cost eight thousand dong. When the music started, nobody in the hall said anything.

There are eleven volunteers now. One of them repairs clothes, and another one sharpens knives. We have weighed everything: in one year six hundred kilos of things were saved from the rubbish dump. I'm quite good at toasters.

I used to think my father was mean with money. I know now that he was paying attention.""", [
 ask("How did the writer feel about the old things at home as a child?", "Annoyed|Proud|Excited|Afraid", "Đọc đoạn 1.", "this made me angry.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Hồi nhỏ người viết thấy thế nào về đồ cũ? – Bực mình."),
 ask("What must visitors to the Repair Café do?", "Take part in the repair|Pay a small amount|Bring their own tools|Buy a cup of tea", "Đọc đoạn 2.", "you must sit down next to the person …, watch and help.", ("Sửa miễn phí.", "Bài không nói vậy.", "Bài không nói vậy."), "Khách phải làm gì? – Cùng tham gia sửa."),
 ask("Why was the radio important to the old man?", "It reminded him of his wife.|It was very expensive.|It was his only radio.|It was a present from his son.", "Đọc đoạn 3.", "he and his wife had listened to it every evening for thirty years.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao chiếc đài quan trọng? – Gợi nhớ vợ ông."),
 ask("What did people weigh?", "The things that were repaired|The rubbish at the dump|The volunteers' tools|The clothes for sale", "Đọc đoạn 4.", "six hundred kilos of things were saved from the rubbish dump.", ("Đồ được cứu khỏi bãi rác.", "Bài không nói vậy.", "Bài không nói vậy."), "Họ cân cái gì? – Đồ đã sửa."),
 ask("What does the writer understand at the end?", "The father cared about things and people.|The father had no money.|The father wanted to be famous.|The father disliked the neighbours.", "Đọc hai câu cuối.", "I know now that he was paying attention.", ("Đó là điều từng nghĩ sai.", "Bài không nói vậy.", "Bài không nói vậy."), "Cuối cùng người viết hiểu gì? – Bố quan tâm đến đồ vật và con người."),
], """Tiệm sửa đồ của bố: quy định, câu chuyện chiếc đài, thay đổi suy nghĩ.""",
"""Bố tôi chưa bao giờ vứt đồ hỏng. Hồi nhỏ điều đó làm tôi bực. Hàng xóm mua quạt mới, đài mới, xe đạp mới. Nhà tôi dùng đồ cũ với dấu vết bố sửa: chỗ này cái tay cầm gỗ, chỗ kia sợi dây thép.

Mùa xuân năm ngoái bố mở cái mà bố gọi là Quán Sửa Đồ ở hội trường sau chợ. Chủ nhật đầu mỗi tháng ai cũng có thể mang đồ hỏng đến. Sửa miễn phí, nhưng có một quy định: bạn phải ngồi cạnh người sửa, xem và giúp. “Tôi không phải cửa hàng,” bố nói. “Tôi là thầy giáo tay lấm.”

Tôi đến buổi đầu tiên vì bố nhờ pha trà. Một ông cụ mang đến chiếc đài. Bố mở ra, tôi tưởng bố sẽ nói về dây điện. Nhưng bố hỏi chiếc đài từ đâu mà có. Ông cụ kể ông và vợ đã nghe nó mỗi tối suốt ba mươi năm. Bà mất hồi tháng Giêng, đến tháng Hai đài cũng im tiếng. Mất hai tiếng và một linh kiện giá tám nghìn đồng. Khi nhạc vang lên, cả hội trường không ai nói gì.

Nay có mười một tình nguyện viên. Một người sửa quần áo, một người mài dao. Chúng tôi cân tất cả: trong một năm sáu trăm cân đồ đã được cứu khỏi bãi rác. Tôi khá giỏi sửa máy nướng bánh mì.

Tôi từng nghĩ bố keo kiệt. Giờ tôi biết bố chỉ đang để tâm.""")

rws = (
 rw("Trung, my brother, always forgets to lock the door.", "My brother Trung never", "remembers to lock the door", "never remember = always forget.", "always forgets → never remembers.", "Anh Trung chẳng bao giờ nhớ khóa cửa."),
 rw("This is the most interesting book I have ever read.", "I have never", "read such an interesting book (before) || read a more interesting book (than this) || read so interesting a book (before) || read a book as interesting as this {one|} || read a book more interesting than this {one|} || read a more interesting book than this one", "never … such a / a more.", "the most … ever → never … such an.", "Tôi chưa từng đọc cuốn sách nào hay thế này."),
 rw("You didn't tell me about the meeting, so I didn't come.", "I would have", "come if you had told me about the meeting || come to the meeting if you had told me about it", "Điều kiện loại 3.", "→ would have come if you had told.", "Nếu bạn nói về cuộc họp thì mình đã đến."),
 rw("I'm sorry I shouted at you.", "I regret", "shouting at you || having shouted at you || that I shouted at you", "regret + V-ing.", "sorry I shouted → regret shouting.", "Mình hối hận vì đã quát bạn."),
 rw("The road was so icy that nobody could drive.", "It was such", "an icy road that nobody could drive || an icy road that nobody could drive on it", "such an + adj + N + that.", "so icy → such an icy road.", "Đường đóng băng đến mức không ai lái xe được."),
 """• never remember. • never … such a. • Điều kiện loại 3. • regret V-ing. • such an … that.""")

cues = (
 cu("It / be / hard / people / find / proper information / the Internet.", "It is hard for people to find proper information on the Internet", "It is adj for sb to V; on the Internet.", "hard for people to find … on.", "Người ta khó tìm thông tin chính xác trên Internet."),
 cu("My grandfather / give up / smoke / five years / ago.", "My grandfather gave up smoking five years ago", "give up + V-ing.", "gave up smoking.", "Ông tôi bỏ thuốc năm năm trước."),
 cu("If / you / not / hurry, / the shop / close / before / we / get there.", "If you {don't|do not} hurry, the shop will close before we get there || If you {don't|do not} hurry, the shop will be closed before we get there || If you {don't|do not} hurry, the shop will have closed before we get there", "Điều kiện loại 1.", "don't hurry … will close.", "Nếu bạn không nhanh lên, cửa hàng sẽ đóng trước khi ta đến."),
 cu("The girl / sit / next / me / class / be / very good / draw.", "The girl {who|that} sits next to me in class is very good at drawing || The girl sitting next to me in class is very good at drawing || The girl {who|that} is sitting next to me in class is very good at drawing", "sit next to; good at V-ing.", "sitting next to me … good at drawing.", "Bạn nữ ngồi cạnh mình ở lớp vẽ rất giỏi."),
 cu("Would / you / like / go / the exhibition / us / this afternoon?", "Would you like to go to the exhibition with us this afternoon", "would like to V; with us.", "to go to … with us.", "Chiều nay bạn muốn đi triển lãm với chúng mình không?"),
 """• hard for sb to V. • give up V-ing. • Điều kiện loại 1. • sitting next to. • would like to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
