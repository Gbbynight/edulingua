from kit9 import *

mcq = ([
 mc(G, "Never ___ such a kind letter from someone I had never met.", "have I received|I have received|I received|have received I", "Never đứng đầu câu + trợ động từ + S + V (đảo ngữ).", "→ have I received.", ("Sau Never đứng đầu câu phải đảo ngữ.", "Cần trợ động từ did đứng trước chủ ngữ.", "Chủ ngữ phải đứng ngay sau trợ động từ."), "Chưa bao giờ tôi nhận được một lá thư tử tế như vậy từ một người mình chưa từng gặp."),
 mc(G, "___ to the capital before, the children were amazed by the tall buildings.", "Not having been|Having not gone|Not to be|Not have been", "Not + having + V3: rút gọn mệnh đề nguyên nhân, not đứng trước having.", "Vì chưa từng đến thủ đô (have been to) → Not having been.", ("Kinh nghiệm “đã từng đến” dùng been, và not đứng trước having.", "Not to be không chỉ việc đã qua.", "Cần dạng having, không dùng have."), "Vì chưa từng đến thủ đô, bọn trẻ kinh ngạc trước những tòa nhà cao tầng."),
 mc(G, "I'll lend you this novel when I ___ it.", "have finished|will finish|finished|had finished", "when/after/as soon as + hiện tại hoàn thành: nói về việc sẽ xong trong tương lai.", "Mệnh đề thời gian không dùng will → have finished.", ("Mệnh đề thời gian không dùng will.", "Quá khứ đơn không đi với I'll lend.", "Quá khứ hoàn thành dùng cho mốc quá khứ."), "Khi nào đọc xong cuốn tiểu thuyết này mình sẽ cho bạn mượn."),
 mc(G, "Our coach has three difficult decisions ___ before Saturday.", "to make|to do|making|made", "have + N + to V; make a decision: đưa ra quyết định.", "decisions đi với make, cần to V → to make.", ("Không nói do a decision.", "Cần to V bổ nghĩa cho danh từ.", "Quyết định chưa được đưa ra (before Saturday)."), "Huấn luyện viên của chúng tôi có ba quyết định khó phải đưa ra trước thứ Bảy."),
 mc(V, "The sound of the dripping tap is ___ me crazy!", "driving|taking|getting|putting", "drive somebody crazy/mad: làm ai phát điên.", "Đi với crazy → driving.", ("Không nói take me crazy.", "Không nói get me crazy.", "Không nói put me crazy."), "Tiếng vòi nước nhỏ giọt làm tôi phát điên!", ["drive somebody crazy|draɪv ˈkreɪzi|làm ai phát điên"]),
 mc(V, "If you are lost, don't ___ to ask a police officer for help.", "hesitate|avoid|delay|mind", "hesitate to V: ngần ngại làm gì.", "Có to ask theo sau → hesitate.", ("avoid + V-ing.", "delay + V-ing.", "mind + V-ing."), "Nếu bị lạc, đừng ngần ngại nhờ cảnh sát giúp đỡ.", ["hesitate|ˈhezɪteɪt|ngần ngại"]),
 mc(V, "On the last day of the trip, we ___ a visit to a home for elderly people.", "paid|did|went|gave", "pay a visit to: đến thăm.", "Đi với a visit to → paid.", ("Không nói do a visit.", "go không có tân ngữ a visit.", "Không nói give a visit."), "Vào ngày cuối chuyến đi, chúng tôi đến thăm một viện dưỡng lão."),
 mc(V, "She was so shocked that she was ___ of saying a single word.", "incapable|unable|impossible|helpless", "incapable of + V-ing: không có khả năng.", "Có of saying theo sau → incapable.", ("unable + to V.", "impossible không có chủ ngữ là người theo cấu trúc này.", "helpless không đi với of + V-ing."), "Cô ấy sốc đến mức không thốt nên lời.", ["incapable of|ɪnˈkeɪpəbl əv|không có khả năng"]),
 mc(V, "My grandparents don't ___ of children using phones at the dinner table.", "approve|agree|accept|allow", "approve of: tán thành.", "Đi với of → approve.", ("agree with/to.", "accept có tân ngữ trực tiếp, không có of.", "allow có tân ngữ trực tiếp, không có of."), "Ông bà tôi không tán thành việc trẻ con dùng điện thoại ở bàn ăn.", ["approve of|əˈpruːv əv|tán thành"]),
 mc(V, "The sailors ___ the sinking ship and climbed into a small boat.", "abandoned|refused|disappeared|dismissed", "abandon: rời bỏ, bỏ lại.", "Con tàu đang chìm nên phải bỏ tàu → abandoned.", ("refuse: từ chối, không hợp nghĩa.", "disappear không có tân ngữ.", "dismiss: sa thải, giải tán."), "Các thủy thủ bỏ con tàu đang chìm và trèo sang một chiếc thuyền nhỏ.", ["abandon|əˈbændən|rời bỏ"]),
 mc(V, "The new law is meant to bring ___ the price of medicine so that everybody can afford it.", "down|up|in|on", "bring down: làm giảm.", "Để ai cũng mua được → giảm giá → bring down.", ("bring up: nuôi dạy; nêu ra.", "bring in: đưa vào, mang lại.", "bring on: gây ra."), "Luật mới nhằm giảm giá thuốc để ai cũng mua được."),
 mc(C, "“I'm so nervous about tomorrow's interview!” – “___ You've prepared well.”", "Take it easy.|Take your time off.|Help yourself.|Mind your head.", "Take it easy: bình tĩnh, cứ thoải mái.", "Người nói lo lắng → khuyên bình tĩnh.", ("take time off: xin nghỉ làm.", "Help yourself: cứ tự nhiên (dùng đồ ăn).", "Mind your head: cẩn thận kẻo đụng đầu."), "“Mình lo cho buổi phỏng vấn ngày mai quá!” – “Bình tĩnh nào. Bạn đã chuẩn bị kĩ rồi mà.”"),
], """• Never + trợ động từ + S + V. • Not having + V3: vì chưa …. • when + hiện tại hoàn thành (tương lai). • have decisions to make. • drive … crazy; hesitate to V; pay a visit to.
• incapable of + V-ing khác unable to V. • approve of; abandon; bring down; Take it easy.""")

wfs = ([
 fw("When the factory closed, ___ in the town rose to twenty per cent. (EMPLOY)", "unemployment", "employ → employment → unemployment: tình trạng thất nghiệp.", "Nhà máy đóng cửa → unemployment.", "Khi nhà máy đóng cửa, tỉ lệ thất nghiệp trong thị trấn tăng lên hai mươi phần trăm.", ["unemployment|ˌʌnɪmˈplɔɪmənt|nạn thất nghiệp"]),
 fw("He wore a clean shirt because he wanted to make a good ___ on the manager. (IMPRESS)", "impression", "impress → impression: ấn tượng; make an impression on.", "Sau a good cần danh từ → impression.", "Anh ấy mặc áo sơ mi sạch vì muốn gây ấn tượng tốt với người quản lí.", ["impression|ɪmˈpreʃn|ấn tượng"]),
 fw("Peace has brought ___ to the region, and shops are opening again. (STABLE)", "stability", "stable → stability: sự ổn định.", "Sau brought cần danh từ → stability.", "Hòa bình mang lại sự ổn định cho khu vực, và các cửa hàng mở cửa trở lại.", ["stability|stəˈbɪləti|sự ổn định"]),
 fw("My grandmother lives very ___ and never wastes a grain of rice. (ECONOMY)", "economically", "economy → economical → economically: một cách tiết kiệm.", "Bổ nghĩa cho lives → trạng từ economically.", "Bà tôi sống rất tiết kiệm và không bao giờ lãng phí một hạt gạo.", ["economically|ˌiːkəˈnɒmɪkli|một cách tiết kiệm"]),
 fw("When he came home after ten years abroad, the town was so changed that it was ___ to him. (RECOGNISE)", "unrecognisable|unrecognizable", "un- + recognise + -able = unrecognisable: không nhận ra được.", "Thay đổi quá nhiều → unrecognisable.", "Khi anh trở về sau mười năm ở nước ngoài, thị trấn thay đổi nhiều đến mức anh không nhận ra.", ["unrecognisable|ʌnˈrekəɡnaɪzəbl|không nhận ra được"]),
 fw("This winter has been ___ cold; even the oldest people are surprised. (EXCEPTION)", "exceptionally", "exception → exceptional → exceptionally: đặc biệt, khác thường.", "Bổ nghĩa cho tính từ cold → trạng từ.", "Mùa đông năm nay lạnh khác thường; ngay cả những người già nhất cũng ngạc nhiên.", ["exceptionally|ɪkˈsepʃənəli|đặc biệt, khác thường"]),
 fw("Plastic bags are extremely ___ to sea turtles, which mistake them for food. (DANGER)", "dangerous", "danger → dangerous: nguy hiểm.", "Sau are extremely cần tính từ → dangerous.", "Túi ni lông cực kì nguy hiểm với rùa biển vì chúng tưởng đó là thức ăn."),
 fw("The ___ of old houses in the centre made many citizens angry. (DEMOLISH)", "demolition", "demolish → demolition: sự phá dỡ.", "Giữa The và of cần danh từ → demolition.", "Việc phá dỡ những ngôi nhà cổ ở trung tâm khiến nhiều người dân tức giận.", ["demolition|ˌdeməˈlɪʃn|sự phá dỡ"]),
], """• Danh từ: unemployment, impression, stability, demolition. • Trạng từ: economically, exceptionally. • Tính từ: dangerous, unrecognisable.""")

errors = ([
 fix("The Department of Science and Technology [have] moved to a new building.", "has", "Tên một cơ quan là số ít.", "The Department … → has.", "Sở Khoa học và Công nghệ đã chuyển sang tòa nhà mới."),
 fix("It is [rarely] to see snow in this part of the country.", "rare", "It is + tính từ + to V.", "Sau is cần tính từ → rare.", "Hiếm khi thấy tuyết ở vùng này."),
 fix("Swimming is as good for your heart as [to run].", "running", "So sánh song song: V-ing … as V-ing.", "Swimming → running.", "Bơi lội tốt cho tim không kém gì chạy bộ."),
 fix("The two boxes are the same colour, but they are [different] shaped.", "differently", "Trạng từ bổ nghĩa cho phân từ: differently shaped.", "Bổ nghĩa cho shaped → differently.", "Hai chiếc hộp cùng màu nhưng hình dáng khác nhau."),
 fix("The club meets on [first] Sunday of every month.", "the first", "the + số thứ tự.", "first Sunday of every month → the first.", "Câu lạc bộ họp vào Chủ nhật đầu tiên của mỗi tháng."),
], """• Tên cơ quan + V số ít. • It is rare to V. • So sánh song song cùng dạng từ. • differently shaped. • the + số thứ tự.""")

preps = ([
 pp("Sharon stayed in bed because she was feeling a bit ___ the weather.", "under", "under the weather: không khỏe.", "Nằm trên giường → under the weather.", "Sharon nằm nghỉ vì thấy hơi khó chịu trong người."),
 pp("The doctors are optimistic ___ his chances of walking again.", "about", "optimistic about: lạc quan về.", "optimistic đi với about.", "Các bác sĩ lạc quan về khả năng ông ấy đi lại được."),
 pp("There is strong opposition ___ the plan to close the village school.", "to", "opposition to: sự phản đối.", "opposition đi với to.", "Có sự phản đối mạnh mẽ kế hoạch đóng cửa trường làng."),
 pp("Khanh takes ___ his father; they are both tall and very quiet.", "after", "take after: giống (người thân trong gia đình).", "Hai bố con giống nhau → takes after.", "Khánh giống bố; cả hai đều cao và rất ít nói."),
 pp("The teacher congratulated us ___ winning the quiz.", ["on", "upon", "for"], "congratulate somebody on/for + V-ing: chúc mừng ai về.", "congratulated đi với on.", "Cô giáo chúc mừng chúng tôi thắng cuộc thi đố vui."),
], """• under the weather; optimistic about; opposition to; take after; congratulate … on.""")

cl = ("Đọc bài về ô nhiễm tiếng ồn và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""When we hear the word “pollution”, most of us think of dirty rivers or smoke. Yet there is another kind that we cannot see. In large cities, traffic, building sites and loudspeakers produce noise from early morning {1} late at night, and doctors are becoming worried about it.

People often say that they have got {2} to the noise. Their bodies, however, have not. Tests show that a passing lorry can {3} a sleeper's heart beat faster, even if the person does not wake up. Over many years, this may {4} to serious health problems. Children are affected as well: those {5} classrooms face a busy road usually learn to read more slowly.

Fortunately, noise is easier to deal with {6} most other kinds of pollution. As soon as the source is turned off, it is gone. Some cities have planted thick rows of trees {7} main roads, and others have banned heavy lorries at night. We can all play a {8}, too, simply by thinking of our neighbours before we turn up the music.""",
[
 ("until|by|since|for", "from … until …: từ … đến ….", "from early morning → until late at night.", ("by: trước (hạn chót).", "since: kể từ.", "for + khoảng thời gian.")),
 ("used|use|usual|accustom", "get used to: quen với.", "have got … to the noise → used.", ("Không có get use to.", "usual: thường lệ.", "Phải là accustomed to.")),
 ("make|cause|force|get", "make + O + V nguyên mẫu: khiến.", "heart beat (không to) → make.", ("cause + O + to V.", "force + O + to V.", "get + O + to V.")),
 ("lead|cause|result|bring", "lead to: dẫn đến.", "Đi với to → lead.", ("cause có tân ngữ trực tiếp, không có to.", "result in, không phải result to.", "bring about.")),
 ("whose|which|who|that", "whose + N: đại từ quan hệ chỉ sở hữu.", "Lớp học của các em → whose classrooms.", ("which không chỉ sở hữu.", "who làm chủ ngữ.", "that không chỉ sở hữu.")),
 ("than|as|from|then", "So sánh hơn + than.", "easier → than.", ("as … as là so sánh bằng.", "from đi với different.", "then: sau đó.")),
 ("along|through|over|into", "along the road: dọc con đường.", "Hàng cây trồng dọc đường → along.", ("through: xuyên qua.", "over: phía trên.", "into: vào trong.")),
 ("part|role of|piece|game", "play a part: góp phần.", "Đi với play a … → part.", ("role of cần danh từ theo sau.", "play a piece: chơi một bản nhạc.", "play a game: chơi trò chơi.")),
],
"""• from … until; get used to; make + O + V, cause/force/get + O + to V; lead to, result in; whose + N; easier than; along the road; play a part.""",
"""Khi nghe từ “ô nhiễm”, phần lớn chúng ta nghĩ đến sông bẩn hoặc khói. Thế nhưng có một loại ô nhiễm khác ta không nhìn thấy. Ở các thành phố lớn, xe cộ, công trường và loa phóng thanh {1}gây ồn từ sáng sớm đến tận đêm khuya, và các bác sĩ đang ngày càng lo ngại.

{2}Người ta thường nói họ đã quen với tiếng ồn. Tuy nhiên, cơ thể họ thì chưa. Các xét nghiệm cho thấy một chiếc xe tải chạy qua {3}có thể khiến tim người đang ngủ đập nhanh hơn, dù người đó không tỉnh giấc. Qua nhiều năm, điều này {4}có thể dẫn đến những vấn đề sức khỏe nghiêm trọng. Trẻ em cũng bị ảnh hưởng: {5}những em có lớp học nhìn ra con đường đông xe thường học đọc chậm hơn.

May thay, tiếng ồn {6}dễ xử lí hơn hầu hết các loại ô nhiễm khác. Tắt nguồn phát ra tiếng ồn là nó biến mất ngay. Một số thành phố đã {7}trồng những hàng cây dày dọc các con đường chính, số khác cấm xe tải nặng vào ban đêm. Tất cả chúng ta cũng {8}có thể góp phần, chỉ cần nghĩ đến hàng xóm trước khi vặn to nhạc.""")

reading = ("Đọc bài về hang động đá vôi và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""A drop of rain does not seem very powerful. Yet, given enough time, rain can hollow out a mountain. As it falls and passes through the soil, rainwater takes in carbon dioxide and becomes slightly acid. When this water reaches limestone, it slowly dissolves the rock. A crack becomes a tunnel, and after hundreds of thousands of years a tunnel may become a cave.

Water does not only destroy; it also builds. When a drop hangs from the roof of a cave, it leaves behind a tiny amount of the mineral it was carrying. Drop after drop, a stone “icicle” called a stalactite grows downwards. Where the drops land, another column, a stalagmite, rises from the floor. In most caves they grow by only a few centimetres in a thousand years, so a visitor who breaks one off as a souvenir destroys in a second what nature made over many centuries.

One of the most remarkable caves on Earth is Son Doong in central Vietnam. A local man, Ho Khanh, found its entrance by chance around 1990 while he was sheltering from a storm, but he could not find the way back for many years. A team of British cave explorers, guided by him, surveyed it in 2009 and reported that it was the largest cave passage ever measured. In two places the roof has fallen in, and sunlight has allowed a forest to grow inside.

Only a limited number of visitors may enter each year. Some business people would like to build a cable car, but many scientists are against the idea. A cave, they say, is not a museum in which everything has already happened. It is still being made, one drop at a time.""",
[
 ask("According to the first paragraph, what makes rainwater able to dissolve limestone?", "Carbon dioxide that it takes in|The speed at which it falls|The minerals in the roof of the cave|The heat inside the mountain", "Đoạn 1: takes in carbon dioxide and becomes slightly acid.", "Nước hơi có tính a-xít nên hòa tan được đá vôi.", ("Bài không nói tốc độ rơi.", "Khoáng chất trên trần hang được nói ở đoạn 2.", "Bài không nhắc đến nhiệt."), "Theo đoạn 1, điều gì khiến nước mưa hòa tan được đá vôi? – Khí các-bon đi-ô-xít mà nó hấp thụ."),
 ask("What is the difference between a stalactite and a stalagmite?", "One grows down from the roof and the other rises from the floor.|One is made of ice and the other is made of stone.|One grows quickly and the other grows slowly.|One is natural and the other is made by visitors.", "Đoạn 2: a stalactite grows downwards; a stalagmite rises from the floor.", "Khác nhau ở nơi mọc và hướng mọc.", ("“icicle” trong ngoặc kép chỉ là hình ảnh so sánh.", "Cả hai đều mọc rất chậm.", "Cả hai đều do thiên nhiên tạo ra."), "Nhũ đá và măng đá khác nhau thế nào? – Một loại mọc từ trần xuống, loại kia mọc từ nền lên."),
 ask("Which statement about Son Doong is TRUE according to the passage?", "Trees are growing inside part of it.|British explorers found it without any help.|Ho Khanh returned to it the following week.|Anyone can visit it at any time.", "Đoạn 3: sunlight has allowed a forest to grow inside.", "Có rừng cây trong hang ở chỗ trần sập.", ("Đoàn thám hiểm được Hồ Khanh dẫn đường.", "Nhiều năm ông không tìm được đường quay lại.", "Mỗi năm chỉ một số khách nhất định được vào."), "Câu nào về hang Sơn Đoòng là đúng theo bài? – Có cây mọc bên trong một phần của hang."),
 ask("The word “surveyed” in the third paragraph is closest in meaning to ___.", "examined and measured|decorated|closed to the public|asked questions about", "survey (một địa điểm): khảo sát, đo đạc.", "Sau đó họ báo cáo kích thước → đã khảo sát, đo đạc.", ("Bài không nói trang trí.", "Bài không nói đóng cửa hang.", "survey người dân mới là hỏi ý kiến."), "Từ “surveyed” ở đoạn 3 gần nghĩa nhất với – khảo sát và đo đạc."),
 ask("What do the scientists mean when they say a cave is not “a museum in which everything has already happened”?", "The cave is still slowly changing.|The cave has nothing worth looking at.|Museums are more interesting than caves.|Visitors should pay to enter the cave.", "Câu cuối: It is still being made, one drop at a time.", "Hang động vẫn đang tiếp tục hình thành.", ("Bài gọi đây là một trong những hang kì vĩ nhất.", "Bài không so sánh độ thú vị.", "Bài không bàn về tiền vé."), "Các nhà khoa học có ý gì khi nói hang động không phải là “bảo tàng nơi mọi thứ đã xảy ra xong”? – Hang vẫn đang từ từ thay đổi."),
],
"""• stalactite: nhũ đá (từ trần xuống); stalagmite: măng đá (từ nền lên). • Câu hỏi TRUE: đối chiếu từng ý với bài. • survey (nơi chốn) = khảo sát, đo đạc. • Ẩn dụ được giải thích ngay ở câu sau.""",
"""Một giọt mưa có vẻ chẳng mạnh mẽ gì. Thế nhưng nếu có đủ thời gian, mưa có thể khoét rỗng cả ngọn núi. Khi rơi và thấm qua đất, nước mưa hấp thụ khí các-bon đi-ô-xít và trở nên hơi có tính a-xít. Khi gặp đá vôi, nước này từ từ hòa tan đá. Vết nứt thành đường hầm, và sau hàng trăm nghìn năm, đường hầm có thể thành hang động.

Nước không chỉ phá hủy mà còn xây dựng. Khi một giọt nước treo trên trần hang, nó để lại một lượng khoáng chất tí xíu mà nó mang theo. Từng giọt, từng giọt, một “cột băng” bằng đá gọi là nhũ đá mọc dần xuống. Ở chỗ giọt nước rơi xuống, một cột khác gọi là măng đá mọc lên từ nền hang. Trong phần lớn hang động, chúng chỉ dài thêm vài xăng-ti-mét trong một nghìn năm, nên một du khách bẻ nhũ đá làm quà lưu niệm đã phá hủy trong một giây điều thiên nhiên tạo ra qua nhiều thế kỉ.

Một trong những hang động kì vĩ nhất Trái Đất là Sơn Đoòng ở miền Trung Việt Nam. Một người dân địa phương, ông Hồ Khanh, tình cờ tìm thấy cửa hang vào khoảng năm 1990 khi đang trú bão, nhưng suốt nhiều năm ông không tìm được đường quay lại. Được ông dẫn đường, một đoàn thám hiểm hang động người Anh đã khảo sát hang năm 2009 và cho biết đây là lòng hang lớn nhất từng được đo. Ở hai chỗ trần hang bị sập, và ánh nắng đã giúp một khu rừng mọc lên bên trong.

Mỗi năm chỉ một số lượng khách nhất định được vào hang. Một số doanh nhân muốn xây cáp treo, nhưng nhiều nhà khoa học phản đối. Họ nói hang động không phải là bảo tàng nơi mọi thứ đã xảy ra xong. Nó vẫn đang được tạo nên, từng giọt một.""")

op = ("Đọc đoạn văn về muối trong lịch sử. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Today salt is so cheap that we hardly think {1} it. For thousands of years, however, it was one of the most valuable things a person {2} own. Before there were fridges, people used salt to {3} meat and fish from going bad. Without it, a long journey by sea would {4} been almost impossible.

Whole towns grew rich because they stood near salt mines or salt lakes. Traders carried heavy blocks of salt {5} the desert on camels. In some places it was even used as money, and if a man was lazy, people said he was “not {6} his salt”. We still use this expression today.

Salt is made in two main ways. It is either dug out of the ground {7} taken from sea water. On the coast of central Vietnam, you can still see farmers {8} let the sun dry the water in shallow fields and then collect the white crystals by hand.""",
[
 ("about|of", "think about/of: nghĩ đến.", "think đi với about hoặc of."),
 ("could|might", "could + V: có thể (trong quá khứ).", "it was … nên chỗ trống ở quá khứ → could."),
 ("keep|stop|prevent|preserve|protect|save", "keep/stop/prevent something from + V-ing: giữ, ngăn không cho.", "… meat and fish from going bad → keep, stop hoặc prevent."),
 ("have", "would have + V3: hẳn đã (điều trái với quá khứ).", "would … been → have."),
 ("across|through|over", "across the desert: băng qua sa mạc.", "carried … the desert → across."),
 ("worth", "not worth one's salt: không đáng đồng lương, vô tích sự.", "Thành ngữ → worth."),
 ("or", "either … or …: hoặc … hoặc ….", "either dug … → or."),
 ("who|that", "Đại từ quan hệ chỉ người làm chủ ngữ: who/that.", "Thay cho farmers → who."),
],
"""• think about/of; could + V; keep … from + V-ing; would have + V3; across the desert; worth one's salt; either … or; farmers who ….""",
"""Ngày nay muối rẻ đến mức {1}chúng ta hầu như không nghĩ đến nó. Thế nhưng suốt hàng nghìn năm, {2}muối là một trong những thứ quý nhất mà một người có thể sở hữu. Trước khi có tủ lạnh, {3}người ta dùng muối để giữ cho thịt cá khỏi hỏng. Không có muối, {4}một chuyến đi biển dài ngày gần như là không thể.

Nhiều thị trấn giàu lên nhờ nằm gần mỏ muối hoặc hồ muối. {5}Thương nhân chở những khối muối nặng băng qua sa mạc bằng lạc đà. Ở một số nơi muối còn được dùng làm tiền, và nếu ai lười biếng, {6}người ta nói người đó “không đáng hạt muối của mình”. Ngày nay ta vẫn dùng thành ngữ này.

Muối được làm ra theo hai cách chính. {7}Muối được đào từ lòng đất hoặc lấy từ nước biển. {8}Ở ven biển miền Trung Việt Nam, bạn vẫn có thể thấy những diêm dân để nắng làm khô nước trên các ruộng nông rồi thu gom những hạt trắng bằng tay.""")

rws = ([
 re_("Trung doesn't have a bicycle, so he walks to school. → If Trung ___, he wouldn't walk to school.", ["had a bicycle", "had a bike", "owned a bicycle", "did have a bicycle", "had his own bicycle", "had got a bicycle", "owned a bike", "had his own bike", "had got a bike", "did have a bike"], "Câu điều kiện loại 2: If + quá khứ đơn, would (not) + V.", "Thực tế không có xe → had a bicycle.", "Nếu Trung có xe đạp thì bạn ấy đã không phải đi bộ đến trường."),
 re_("“Don't open the parcel until I get home, Thu,” said her father. → Thu's father told ___ the parcel until he got home.", ["her not to open", "Thu not to open", "her that she shouldn't open", "her that she should not open", "her she shouldn't open", "her that she mustn't open", "her that she must not open", "Thu that she shouldn't open", "Thu that she should not open", "Thu that she mustn't open", "Thu that she must not open"], "tell somebody not to V: bảo ai đừng làm gì.", "Don't open → told her not to open.", "Bố dặn Thu không được mở bưu kiện cho đến khi bố về."),
 re_("We whispered because we didn't want to wake the baby. → We whispered so as ___ the baby.", ["not to wake", "not to wake up", "not to disturb", "not to awaken", "not to waken"], "so as (not) to V: để (không) làm gì.", "didn't want to wake → not to wake.", "Chúng tôi nói thầm để không đánh thức em bé."),
 re_("How long is it since you moved here? → When ___ here?", "did you move|was it that you moved|was it you moved", "How long is it since + quá khứ đơn = When did + S + V?", "since you moved → When did you move.", "Bạn chuyển đến đây khi nào?"),
 re_("Nobody paid attention to the old man's warning. → No attention ___ the old man's warning.", "was paid to|was paid by anybody to|was paid by anyone to|was given to|was being paid to", "Bị động của pay attention to: attention was paid to.", "paid (quá khứ) → was paid to.", "Không ai để ý đến lời cảnh báo của ông cụ."),
 re_("He has visited us many times. → Many a ___ us.", ["time he has visited", "time has he visited", "visit he has paid", "visit has he paid"], "Many a time = many times: nhiều lần.", "many times → Many a time he has visited.", "Anh ấy đã nhiều lần đến thăm chúng tôi."),
], """• If + quá khứ đơn, would (not) + V. • tell somebody not to V. • so as not to V. • How long is it since … = When did …. • attention was paid to. • Many a time = many times.""")

kws = ([
 key("The workers will demolish that dangerous wall tomorrow. (PULLED) → That dangerous wall ___ tomorrow.", ["will be pulled down", "is going to be pulled down", "is to be pulled down", "is being pulled down", "will get pulled down", "will be pulled down by the workers"], "pull down = demolish: phá dỡ; bị động tương lai: will be + V3.", "will demolish → will be pulled down.", "Ngày mai công nhân sẽ phá dỡ bức tường nguy hiểm đó."),
 key("You should throw away those broken toys. (RID) → You should ___ those broken toys.", "get rid of", "get rid of: vứt bỏ, tống khứ.", "throw away → get rid of.", "Con nên vứt những món đồ chơi hỏng đó đi."),
 key("Binh has always admired his grandfather. (LOOKED) → Binh has always ___ his grandfather.", "looked up to", "look up to = admire: kính trọng, ngưỡng mộ.", "admired → looked up to.", "Bình luôn ngưỡng mộ ông mình."),
 key("I couldn't remember how to open the safe. (FORGOTTEN) → I ___ open the safe.", ["had forgotten how to", "'d forgotten how to", "had completely forgotten how to", "had forgotten the way to", "'d forgotten the way to"], "had forgotten = couldn't remember.", "couldn't remember (quá khứ) → had forgotten how to.", "Tôi quên mất cách mở két."),
 key("The film bored me. (FOUND) → I ___.", ["found the film boring", "found the film very boring", "found the film really boring", "found the movie boring", "found it boring", "found that the film was boring", "found the film was boring", "found the film to be boring", "found the film dull", "found the film so boring"], "find something + adj: thấy cái gì thế nào.", "bored me → found the film boring.", "Tôi thấy bộ phim chán."),
], """• pull down = demolish. • get rid of = throw away. • look up to = admire. • had forgotten how to V. • find something boring (tả vật dùng -ing).""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe thầy Cole nói với học sinh sau buổi tập kịch. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Mr Cole: Sit down for a minute, everybody. That was much better than last week. I could hear every word, even from the back row.
Mr Cole: But there is one problem. You are speaking too fast. The audience will be laughing at one joke while you are telling the next.
Mr Cole: Sophie, I loved the way you cried in the second act. My own mother would believe you.
Mr Cole: Harry, you know all your lines now. Well done. But please stop looking at your feet. The king never looks at his feet!
Mr Cole: Now, some bad news. We can't use the new curtains. The shop sent us the wrong colour, so we'll have to paint some old sheets.
Mr Cole: I need five people to help me with that on Thursday after school. Bring an old shirt, because it's going to be messy.
Mr Cole: The good news is that we have sold all the tickets for Friday. There are still a few for Saturday, so tell your neighbours.
Mr Cole: The money will not go to the school this year. It will go to the children's hospital, as Emma suggested.
Mr Cole: Remember, no phones behind the stage. Last year a phone rang while Juliet was dying, and she started to laugh.
Mr Cole: Go home, drink something warm, and look after your voices. I'll see you all on Thursday.""",
[
 lq("What does Mr Cole want the actors to do?", "Speak more slowly|Speak more loudly|Tell more jokes|Learn new lines", "“You are speaking too fast.”", ("“I could hear every word, even from the back row.”", "Bài chỉ nói khán giả sẽ cười vì những câu đùa.", "Harry đã thuộc hết lời thoại."), "Thầy Cole muốn các diễn viên làm gì? – Nói chậm hơn."),
 lq("What does Harry need to change?", "Where he looks|How he cries|What he wears|When he comes in", "“please stop looking at your feet.”", ("Người khóc hay là Sophie.", "Bài không nhắc tới trang phục của Harry.", "Bài không nói Harry vào sân khấu sai lúc."), "Harry cần thay đổi điều gì? – Hướng nhìn của cậu."),
 lq("What is the problem with the curtains?", "They were the wrong colour.|They were too expensive.|They were too short.|They got wet.", "“The shop sent us the wrong colour.”", ("Bài không nhắc tới giá.", "Bài không nhắc tới độ dài.", "Bài không nói rèm bị ướt."), "Rèm sân khấu gặp vấn đề gì? – Sai màu."),
 lq("What will happen to the money from the tickets?", "It will help sick children.|It will be used to buy curtains.|It will be shared by the actors.|It will pay for a school trip.", "“It will go to the children's hospital, as Emma suggested.”", ("Họ sẽ sơn khăn trải giường cũ để làm rèm.", "Bài không nói chia tiền cho diễn viên.", "Bài không nhắc tới chuyến đi."), "Tiền bán vé sẽ dùng vào việc gì? – Giúp các em nhỏ bị bệnh."),
 lq("Why did an actress laugh on the stage last year?", "She heard a phone.|She forgot her words.|Somebody told a joke.|Her costume was funny.", "“Last year a phone rang while Juliet was dying, and she started to laugh.”", ("Bài không nói cô quên lời.", "Lí do là tiếng chuông điện thoại.", "Bài không nhắc tới trang phục."), "Năm ngoái, vì sao một nữ diễn viên cười trên sân khấu? – Cô nghe thấy tiếng điện thoại."),
], """• audience: khán giả. • act: hồi (của vở kịch). • curtain: rèm, màn. • sheet: khăn trải giường. • messy: bừa bộn, lấm lem.
Mẹo làm bài: thầy nói với từng người, hãy gắn mỗi lời nhận xét với đúng tên.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi điện đặt xe ra sân bay. Hoàn thành phiếu đặt xe, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Man: City Cabs. How can I help?
Carol: Hello. I need a taxi to the airport on Friday morning, please.
Man: Of course. What time is your flight?
Carol: It leaves at ten.
Man: Then you should leave home at six. The roads are very busy on Fridays.
Carol: Six! All right, if you think so.
Man: Where shall we pick you up?
Carol: From my office. No, it will be closed. Come to my flat, please. It's opposite the cinema, in Mill Road.
Man: Opposite the cinema. Good. How many passengers?
Carol: Just my husband and me. But we have five suitcases, and one of them is enormous.
Man: Then you'll need our large car. That's thirty-two pounds.
Carol: Fine. Could you send a driver who can carry things? My husband has hurt his shoulder.
Man: No problem. I'll send Victor. He's as strong as a horse. What name is it, please?
Carol: Bennett. Carol Bennett.
Man: Thank you, Mrs Bennett. Are you going anywhere nice?
Carol: To Portugal. Our daughter is getting married there.""",
[
 ln("The taxi will come at ___ o'clock on Friday morning.", "6|six", "“Then you should leave home at six.” Mười giờ là giờ máy bay cất cánh.", "Xe sẽ đến lúc 6 giờ sáng thứ Sáu."),
 ln("Pick them up opposite the ___.", "cinema", "“It's opposite the cinema, in Mill Road.”", "Đón khách ở đối diện rạp chiếu phim."),
 ln("Number of suitcases: ___", "5|five", "“we have five suitcases, and one of them is enormous.”", "Số va li: 5."),
 ln("Price of the large car: ___ pounds", "32|thirty-two|thirty two", "“Then you'll need our large car. That's thirty-two pounds.”", "Giá xe lớn: 32 bảng."),
 ln("Carol's husband has hurt his ___.", "shoulder", "“My husband has hurt his shoulder.”", "Chồng của Carol bị đau vai."),
 ln("They are flying to ___.", "Portugal", "“To Portugal. Our daughter is getting married there.”", "Họ bay tới Bồ Đào Nha."),
], """• pick somebody up: đón ai. • enormous: khổng lồ. • passenger: hành khách. • as strong as a horse: khỏe như trâu.
Mẹo làm bài: có nhiều mốc giờ (giờ bay, giờ đi), đọc kĩ câu hỏi hỏi giờ nào.""")

build(13, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
