from kit10 import *
seed(22)

phon = ([
 p("all**ow**|əˈlaʊ|aʊ|cho phép", "sl**ow**|sləʊ|əʊ|chậm", "wind**ow**|ˈwɪndəʊ|əʊ|cửa sổ", "gr**ow**|ɡrəʊ|əʊ|lớn lên, trồng"),
 p("tr**u**th|truːθ|uː|sự thật", "n**u**mber|ˈnʌmbə|ʌ|con số", "h**u**ngry|ˈhʌŋɡri|ʌ|đói", "j**u**mp|dʒʌmp|ʌ|nhảy"),
 p("mass**a**ge|ˈmæsɑːʒ|ɑː|mát-xa", "mess**a**ge|ˈmesɪdʒ|ɪ|tin nhắn", "im**a**ge|ˈɪmɪdʒ|ɪ|hình ảnh", "man**a**ge|ˈmænɪdʒ|ɪ|quản lí, xoay xở"),
 p("cl**o**ck|klɒk|ɒ|đồng hồ", "m**o**st|məʊst|əʊ|hầu hết", "p**o**st|pəʊst|əʊ|bưu điện, đăng bài", "h**o**me|həʊm|əʊ|nhà"),
 p("comm**e**nt|ˈkɒment|e|lời bình luận", "paym**e**nt|ˈpeɪmənt|ə|sự trả tiền", "sil**e**nt|ˈsaɪlənt|ə|im lặng", "par**e**nt|ˈpeərənt|ə|cha hoặc mẹ"),
], """• ow đọc /aʊ/ (allow, now) hoặc /əʊ/ (slow, window). • u trong truth đọc /uː/. • -age thường đọc /ɪdʒ/, nhưng massage, garage đọc /ɑːʒ/.
• o trong most, post đọc /əʊ/; trong clock đọc /ɒ/. • -ment, -ent không trọng âm đọc /ə/, nhưng comment đọc /e/.""")

mcq = ([
 mc(G, "These glasses are very thin, so please wash them ___.", "carefully|careful|care|careless", "Trạng từ bổ nghĩa cho động từ.", "wash them + trạng từ → carefully.", ("Tính từ không bổ nghĩa cho động từ.", "Danh từ hoặc động từ, không hợp vị trí.", "Tính từ, lại trái nghĩa."), "Những chiếc cốc này rất mỏng, vì vậy hãy rửa cẩn thận nhé."),
 mc(G, "My grandmother used to ___ silk when she was young.", "weave|weaving|wove|weaves", "used to + động từ nguyên mẫu.", "Sau used to → weave.", ("be used to + V-ing: quen với, khác cấu trúc.", "Sau to không dùng quá khứ.", "Sau to không chia theo ngôi."), "Hồi trẻ bà tôi thường dệt lụa."),
 mc(G, "I wish it ___ snow here next winter.", "would|will|can|does", "wish + would: ước điều xảy ra trong tương lai.", "next winter → would.", ("Sau wish không dùng will.", "Sau wish không dùng can.", "Sau wish không dùng hiện tại."), "Ước gì mùa đông tới ở đây có tuyết rơi."),
 mc(G, "You must get up early if you ___ to see the sunrise.", "want|wanted|will want|wants", "Mệnh đề if chỉ hiện tại, tương lai: hiện tại đơn.", "must get up → if you want.", ("Sai thì so với must.", "Mệnh đề if không dùng will.", "you không đi với động từ thêm -s."), "Bạn phải dậy sớm nếu muốn ngắm bình minh."),
 mc(G, "These trees ___ by our class three years ago.", "were planted|planted|are planted|will be planted", "Bị động quá khứ đơn: were + V3.", "three years ago, by our class → were planted.", ("Thiếu were.", "Sai thì vì có ago.", "Tương lai không đi với ago."), "Những cái cây này được lớp tôi trồng ba năm trước."),
 mc(V, "It's very noisy outside. Could you ___ the window, please?", "shut|turn off|switch off|open up", "shut the window: đóng cửa sổ.", "Ngoài trời ồn → đóng cửa sổ: shut.", ("turn off: tắt (đèn, máy).", "switch off: tắt (đèn, máy).", "open up: mở, ngược ý."), "Ngoài kia ồn quá. Bạn đóng cửa sổ giúp mình được không?"),
 mc(G, "Tuan likes his new school ___ it has a big sports field.", "because|because of|although|despite", "because + mệnh đề chỉ lí do.", "it has … là mệnh đề → because.", ("because of + danh từ.", "although: mặc dù, không hợp nghĩa.", "despite + danh từ, không hợp nghĩa."), "Tuấn thích trường mới vì trường có sân thể thao rộng."),
 mc(V, "If you ___ the piano for half an hour every day, you will play much better.", "practise|train|make|do", "practise + nhạc cụ: luyện tập.", "practise the piano.", ("train: huấn luyện, không đi với the piano.", "Không nói make the piano với nghĩa tập đàn.", "Không nói do the piano."), "Nếu ngày nào cũng tập đàn nửa tiếng, bạn sẽ chơi hay hơn nhiều."),
 mc(V, "The heavy rain ___ us from finishing the football match.", "prevented|avoided|allowed|followed", "prevent somebody from + V-ing: ngăn cản.", "from finishing → prevented.", ("avoid + V-ing: tránh.", "allow somebody to V: cho phép.", "follow: đi theo."), "Mưa lớn khiến chúng tôi không đá xong trận bóng."),
 mc(V, "My brother has never ___ any difficulty in making friends.", "had|made|done|taken", "have difficulty in + V-ing: gặp khó khăn khi làm gì.", "Cụm cố định have difficulty → had.", ("Không nói make difficulty với nghĩa này.", "Không nói do difficulty.", "Không nói take difficulty."), "Em trai tôi chưa bao giờ gặp khó khăn khi kết bạn."),
], """• động từ + trạng từ. • used to V. • wish + would. • if + hiện tại đơn. • were planted. • shut the window. • because. • practise. • prevent … from. • have difficulty in.""")

wfs = ([
 fw("The guide's talk was long and ___, so the children fell asleep. (INTEREST)", "uninteresting", "un- + interesting: tẻ nhạt.", "Trẻ ngủ gật → nghĩa xấu; tả vật → uninteresting.", "Bài nói của hướng dẫn viên dài và tẻ nhạt nên bọn trẻ ngủ gật.", ["uninteresting|ʌnˈɪntrəstɪŋ|tẻ nhạt"]),
 fw("Buses to the airport leave ___, about every fifteen minutes. (REGULAR)", "regularly", "regular → regularly (trạng từ): đều đặn.", "Bổ nghĩa cho động từ leave → trạng từ.", "Xe buýt ra sân bay chạy đều đặn, khoảng mười lăm phút một chuyến.", ["regularly|ˈreɡjələli|đều đặn"]),
 fw("The storm caused the ___ of many fishing boats. (DESTROY)", "destruction", "destroy → destruction (danh từ): sự phá hủy.", "the + danh từ + of → destruction.", "Cơn bão làm nhiều thuyền đánh cá bị phá hủy.", ["destruction|dɪˈstrʌkʃn|sự phá hủy"]),
 fw("Drinking enough water can ___ your health. (IMPROVEMENT)", "improve", "improvement → improve (động từ): cải thiện.", "can + động từ nguyên mẫu → improve.", "Uống đủ nước có thể cải thiện sức khỏe của bạn.", ["improve|ɪmˈpruːv|cải thiện"]),
 fw("Teachers' Day is ___ on 20 November in Vietnam. (CELEBRATE)", "celebrated", "is + V3: bị động → celebrated: được tổ chức, kỉ niệm.", "Ngày Nhà giáo được kỉ niệm → bị động.", "Ngày Nhà giáo Việt Nam được kỉ niệm vào ngày 20 tháng 11.", ["celebrate|ˈselɪbreɪt|kỉ niệm"]),
], """• un-: không. • động từ + trạng từ. • the + danh từ + of. • can + động từ. • bị động: is + V3.""")

cl = ("""More and more people are learning to cook. Some of them are students who have just moved away from home. Others {1} parents who want their children to eat better food. Some people take lessons, but many learn {2} themselves with videos on the Internet.

A few people are {3} enough to have a grandmother who teaches them everything. For the rest, the first weeks can be difficult. Rice gets burnt, soup is too salty, and cakes do not always rise.

But cooking is a very {4} skill. It saves money, and you know exactly what is in your food. If you {5} to start, choose three easy dishes and cook them again and again until you can do it without looking at the recipe. After that, new dishes will seem much easier.""", [
 ("are|is|was|has been", "Others là số nhiều → are.", "Some … are …; Others are ….", ("Others không đi với is.", "Others không đi với was.", "Others không đi với has.")),
 ("by|of|at|in", "by themselves: tự mình.", "learn by themselves: tự học.", ("Không nói learn of themselves.", "Không nói at themselves.", "Không nói in themselves với nghĩa này.")),
 ("lucky|luck|luckily|unlucky", "are + tính từ + enough to V.", "lucky enough to have: đủ may mắn để có.", ("luck là danh từ.", "luckily là trạng từ.", "unlucky: không may, trái ý.")),
 ("useful|useless|careful|careless", "useful: hữu ích.", "Câu sau: tiết kiệm tiền → hữu ích.", ("useless: vô ích, trái ý.", "careful: cẩn thận, không tả kĩ năng ở đây.", "careless: bất cẩn.")),
 ("want|enjoy|suggest|avoid", "want + to V: muốn làm gì.", "Phía sau có to start → want.", ("enjoy + V-ing.", "suggest + V-ing.", "avoid + V-ing.")),
], """• Others are. • by oneself: tự mình. • tính từ + enough. • useful. • want to V.""",
"""Ngày càng nhiều người học nấu ăn. Một số là sinh viên vừa sống xa nhà. Số khác {1} là các bậc cha mẹ muốn con mình ăn uống tốt hơn. Có người đi học lớp nấu ăn, nhưng nhiều người {2} tự học qua video trên Internet.

Một số ít người đủ {3} may mắn để có một người bà dạy cho mọi thứ. Với những người còn lại, những tuần đầu có thể rất khó. Cơm thì cháy, canh thì mặn, còn bánh không phải lúc nào cũng nở.

Nhưng nấu ăn là một kĩ năng rất {4} hữu ích. Nó tiết kiệm tiền, và bạn biết chính xác có gì trong món ăn của mình. Nếu bạn {5} muốn bắt đầu, hãy chọn ba món dễ và nấu đi nấu lại cho đến khi làm được mà không cần nhìn công thức. Sau đó, các món mới sẽ có vẻ dễ hơn nhiều.""")

reading = ("""Ban Gioc Waterfall is one of the most beautiful natural sights in Vietnam. It lies on the Quay Son River in Cao Bang province, on the border between Vietnam and China. The water falls about thirty metres over several wide steps of rock, and on a sunny morning you can often see a rainbow above it.

The best time to visit depends on what you want to see. From June to September, there is a lot of rain, so the waterfall is wide, powerful and very noisy. In October, the water is clear and green, and the rice fields along the river turn gold. In the dry months there is much less water, but the weather is cool and pleasant for walking.

Visitors can take a trip on a bamboo raft to get close to the falling water. Do not forget a raincoat, because everybody on the raft gets wet! About three kilometres away is Nguom Ngao Cave, which is more than two kilometres long. Local people say that its name means “Tiger Cave”, because the sound of the stream inside is like the roar of a tiger. As the waterfall is on the border, visitors must follow the rules about where they can go.""", [
 ask("What is the main idea of the passage?", "Information for people who want to visit Ban Gioc.|How to build a bamboo raft.|The history of Cao Bang province.|Farming along the Quay Son River.", "Hỏi ý chính: bài viết cho ai, về điều gì?", "Vị trí, thời điểm nên đến, hoạt động và lưu ý → thông tin cho du khách.", ("Bè tre chỉ là một hoạt động.", "Bài không kể lịch sử.", "Ruộng lúa chỉ là một chi tiết."), "Ý chính của bài là gì? – Thông tin cho người muốn thăm thác Bản Giốc."),
 ask("What is the waterfall like from June to September?", "Wide, strong and noisy.|Small and quiet.|Clear and green.|Dry and cold.", "Tìm từ June ở đoạn 2.", "Đoạn 2: the waterfall is wide, powerful and very noisy.", ("Trái với bài.", "Đó là tháng Mười.", "Mùa khô mới ít nước."), "Từ tháng 6 đến tháng 9 thác thế nào? – Rộng, mạnh và ồn ào."),
 ask("Which statement is NOT true about Ban Gioc Waterfall?", "People on the raft usually stay dry.|It is on the border between two countries.|It is about thirty metres high.|There is a cave near it.", "Đối chiếu từng phương án với bài.", "Đoạn 3: everybody on the raft gets wet.", ("Có trong đoạn 1.", "Có trong đoạn 1.", "Có trong đoạn 3."), "Điều nào KHÔNG đúng về thác Bản Giốc? – Người đi bè thường không bị ướt."),
 ask("The word “its” in “its name means Tiger Cave” refers to ___.", "Nguom Ngao Cave|the waterfall|the river|a bamboo raft", "Xem danh từ ở câu ngay trước.", "Câu trước nói về Nguom Ngao Cave.", ("Thác là chủ đề chung, không phải ở câu này.", "Con sông được nhắc ở đoạn 1.", "Bè tre không hợp nghĩa."), "Từ “its” chỉ động Ngườm Ngao."),
 ask("From the passage, we know that visitors ___.", "are not free to go everywhere|need a visa to see the waterfall|can only come in October|have to swim across the river", "Đọc câu cuối bài.", "Câu cuối: visitors must follow the rules about where they can go.", ("Bài không nhắc thị thực.", "Bài nêu nhiều thời điểm có thể đến.", "Bài không nói vậy."), "Theo bài, du khách không được tự do đi mọi nơi."),
], """Bài đọc giới thiệu điểm du lịch: vị trí → thời điểm nên đến → hoạt động → lưu ý. Câu hỏi suy luận: diễn đạt lại câu trong bài bằng từ khác.""",
"""Thác Bản Giốc là một trong những cảnh đẹp tự nhiên nổi bật nhất Việt Nam. Thác nằm trên sông Quây Sơn, tỉnh Cao Bằng, ở biên giới giữa Việt Nam và Trung Quốc. Nước đổ từ độ cao khoảng ba mươi mét qua nhiều bậc đá rộng, và vào buổi sáng nắng đẹp bạn thường thấy cầu vồng phía trên.

Thời điểm đẹp nhất để đến tùy vào điều bạn muốn ngắm. Từ tháng 6 đến tháng 9 mưa nhiều nên thác rộng, mạnh và rất ồn. Tháng 10, nước trong xanh và những cánh đồng lúa ven sông chuyển màu vàng. Những tháng mùa khô, nước ít hơn nhiều, nhưng thời tiết mát mẻ, dễ chịu để đi bộ.

Du khách có thể đi bè tre để đến gần dòng nước đổ. Đừng quên áo mưa, vì ai lên bè cũng bị ướt! Cách đó khoảng ba ki-lô-mét là động Ngườm Ngao, dài hơn hai ki-lô-mét. Người địa phương nói tên động có nghĩa là “Động Hổ”, vì tiếng suối bên trong nghe như tiếng hổ gầm. Vì thác nằm ở biên giới, du khách phải tuân theo quy định về những nơi được phép đến.""")

rws = ([
 rw("She needs two hours to drive to Hanoi.", "It takes", "her {two|2} hours to drive to Hanoi", "It takes + sb + thời gian + to V.", "She needs two hours → It takes her two hours.", "Cô ấy mất hai giờ để lái xe đến Hà Nội."),
 rw("Minh began collecting stamps in 2020.", "Minh has", "{collected|been collecting} stamps since 2020", "began + V-ing + in + năm = has + V3 + since + năm.", "in 2020 → since 2020.", "Minh sưu tầm tem từ năm 2020."),
 rw("“Where did you buy this lovely hat?” my friend asked me.", "My friend asked", "{|me }where I {had bought|bought} {that|this|the} lovely hat", "Câu hỏi gián tiếp: quá khứ đơn → quá khứ hoàn thành.", "did you buy → I had bought; this → that.", "Bạn tôi hỏi tôi mua chiếc mũ xinh ở đâu."),
 rw("I find this computer game exciting.", "I am", "excited {about|by|at} this computer game || {interested in|keen on|fond of} this computer game", "find something exciting = be excited about something.", "exciting (vật) → excited (người).", "Tôi thấy trò chơi máy tính này rất hấp dẫn."),
 rw("The dog bit the postman this morning.", "The postman", "was bitten {|by the dog }this morning || was bitten this morning by the dog", "Bị động quá khứ đơn: was + V3.", "bit → was bitten.", "Sáng nay người đưa thư bị chó cắn."),
], """• It takes sb. • has V3 since. • câu hỏi gián tiếp lùi thì. • excited about. • was bitten.""")

cues = ([
 cu("Hoa / still / go / to school / yesterday / despite / her cold.", "Hoa still went to school yesterday despite her cold", "despite + danh từ; yesterday → quá khứ đơn.", "still went; despite her cold.", "Hôm qua Hoa vẫn đi học mặc dù bị cảm."),
 cu("If / you / not / hurry, / you / be / late / for / the concert.", "If you {do not|don't} hurry, you {will|'ll} be late for the concert".replace("you {will|'ll} be", "{you will|you'll} be"), "Câu điều kiện loại 1: If + hiện tại đơn, will + V.", "don't hurry; will be late for.", "Nếu không nhanh lên, bạn sẽ đến muộn buổi hòa nhạc."),
 cu("The river / near / the paper factory / be / serious / polluted.", "The river near the paper factory {is|was|has been} seriously polluted", "Trạng từ bổ nghĩa cho polluted.", "is seriously polluted.", "Con sông gần nhà máy giấy bị ô nhiễm nghiêm trọng."),
 cu("My brother / have / some difficulty / learn / new words.", "My brother has some difficulty {|in }learning new words || My brother {had|is having} some difficulty {|in }learning new words", "have difficulty (in) + V-ing.", "has some difficulty learning.", "Em trai tôi gặp chút khó khăn khi học từ mới."),
 cu("Our neighbours / look after / our dog / when / we / be / away.", "Our neighbours look after our dog when we are away || Our neighbours {looked after|will look after} our dog when we {were|are} away".replace("{looked after|will look after} our dog when we {were|are} away", "{looked after our dog when we were|will look after our dog when we are} away"), "look after: chăm sóc; be away: đi vắng.", "look after our dog when we are away.", "Hàng xóm chăm sóc chó giúp khi chúng tôi đi vắng."),
], """• despite + danh từ. • điều kiện loại 1. • trạng từ + tính từ/V3. • have difficulty (in) V-ing. • look after; be away.""")

build(22, Y21, phon, mcq, wfs, cl, reading, rws, cues)
