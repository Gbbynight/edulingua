from kit7 import *

mcq = (
 mc(G, "The jacket ___ on the floor belongs to my brother.", "lying|lies|lain|is lying", "V-ing rút gọn mệnh đề quan hệ.", "The jacket which is lying → lying.", ("Câu đã có động từ belongs.", "lie là nội động từ, không dùng V3 ở đây.", "Câu đã có động từ belongs."), "Chiếc áo khoác nằm trên sàn là của anh tôi."),
 mc(V, "Quick, get a towel! Hoa's knee is ___.", "bleeding|sneezing|coughing|breathing", "bleed: chảy máu.", "Cần khăn cho đầu gối → chảy máu.", ("sneeze: hắt hơi.", "cough: ho.", "breathe: thở."), "Nhanh lên, lấy khăn đi! Đầu gối Hoa chảy máu.", ["bleed|bliːd|chảy máu"]),
 mc(G, "Our new TV is still ___ guarantee, so the shop will repair it for free.", "under|with|on|for", "under guarantee: còn bảo hành.", "Cụm under guarantee.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Ti-vi mới vẫn còn bảo hành nên cửa hàng sẽ sửa miễn phí."),
 mc(V, "Are you free to ___ for dinner this Saturday? Mum is making pho.", "come over|come across|come off|come down", "come over: ghé nhà.", "Mời đến nhà ăn tối.", ("come across: tình cờ thấy.", "come off: rời ra.", "come down: hạ xuống."), "Thứ Bảy này bạn rảnh ghé nhà mình ăn tối không? Mẹ mình nấu phở."),
 mc(G, "Brazil is one of the largest ___ countries in the world.", "coffee-producing|coffee-produced|producing-coffee|produced-coffee", "N + V-ing: tính từ ghép mang nghĩa chủ động.", "coffee-producing: sản xuất cà phê.", ("V3 mang nghĩa bị động.", "Sai trật tự.", "Sai trật tự."), "Brazil là một trong những nước sản xuất cà phê lớn nhất thế giới."),
 mc(G, "“What would you like to drink?” – “I'd rather ___ water, please.”", "have|to have|having|had", "'d rather + V.", "I'd rather have.", ("would rather không đi với to V.", "Cần nguyên mẫu.", "Cần nguyên mẫu."), "“Bạn muốn uống gì?” – “Cho mình nước lọc.”"),
 mc(V, "The fruit is dried in the sun to ___ its sweet taste.", "bring out|bring up|bring back|bring down", "bring out: làm nổi bật.", "Phơi để vị ngọt đậm hơn.", ("bring up: nuôi nấng.", "bring back: mang trả.", "bring down: hạ xuống."), "Quả được phơi nắng để vị ngọt đậm hơn."),
 mc(G, "He behaves as if he ___ the owner of this house.", "were|is being|will be|has been", "as if + quá khứ: trái thực tế.", "as if he were.", ("Trái thực tế nên cần quá khứ.", "Không dùng tương lai.", "Không dùng hiện tại hoàn thành."), "Anh ta cư xử như thể là chủ ngôi nhà này."),
 mc(G, "The price of fruit has gone ___ this month, so we can buy more.", "down|up|off|out", "go down: giảm.", "Mua được nhiều hơn → giá giảm.", ("go up: tăng, trái nghĩa.", "go off: reo, hỏng.", "go out: đi ra."), "Tháng này giá hoa quả giảm nên chúng ta mua được nhiều hơn."),
 mc(C, "“I think homework should be shorter.” – “___”", "I agree with you.|You're welcome.|Here it is.|Never mind.", "agree with sb: đồng ý với ai.", "Bày tỏ đồng tình.", ("Đáp lời cảm ơn.", "Dùng khi đưa đồ.", "Đáp lời xin lỗi."), "“Mình nghĩ bài tập về nhà nên ngắn hơn.” – “Mình đồng ý với bạn.”"),
 """• jacket lying. • bleed. • under guarantee. • come over. • coffee-producing. • 'd rather V. • bring out. • as if he were. • go down. • I agree with you.""")

verbs = (
 vb("There ___ (be) no rain in this area for six months.", "has been", "for six months → hiện tại hoàn thành.", "rain không đếm được → has been.", "Vùng này sáu tháng nay không có mưa."),
 vb("By the time we got home, our parents ___ (go) to bed.", "had gone || had already gone", "By the time + quá khứ đơn, quá khứ hoàn thành.", "got → had gone.", "Khi chúng tôi về đến nhà, bố mẹ đã đi ngủ."),
 vb("Don't forget ___ (lock) the back door before you go to bed.", "to lock", "forget to V: quên phải làm.", "Don't forget → to lock.", "Đừng quên khóa cửa sau trước khi đi ngủ."),
 vb("The bicycles ___ (make) in this factory are cheap but strong.", "made", "V3 rút gọn mệnh đề quan hệ bị động.", "which are made → made.", "Xe đạp sản xuất ở nhà máy này rẻ nhưng bền."),
 vb("What time ___ (the film / begin) tonight? – At eight.", "does the film begin || will the film begin", "Lịch chiếu phim → hiện tại đơn.", "does the film begin.", "Tối nay phim bắt đầu lúc mấy giờ? – Tám giờ."),
 """• has been for. • By the time …, had V3. • forget to V. • bicycles made. • Lịch chiếu → hiện tại đơn.""")

wfs = (
 fw("More and more people are moving to ___ areas to find work. (URBANISE)", "urban|urbanised|urbanized", "urbanise → urban: thuộc đô thị.", "tính từ + areas.", "Ngày càng nhiều người chuyển đến khu đô thị tìm việc.", ["urban|ˈɜːbən|thuộc đô thị"]),
 fw("My grandfather was a great ___ and always won at chess. (THINK)", "thinker", "think → thinker: người suy nghĩ.", "a great + danh từ chỉ người.", "Ông tôi là người suy nghĩ giỏi và luôn thắng cờ.", ["thinker|ˈθɪŋkə(r)|người suy nghĩ, nhà tư tưởng"]),
 fw("The ___ of the two companies are very similar. (ADVERTISE)", "advertisements", "advertise → advertisement: quảng cáo; động từ are → số nhiều.", "The + danh từ số nhiều + of.", "Quảng cáo của hai công ty rất giống nhau.", ["advertisement|ədˈvɜːtɪsmənt|quảng cáo"]),
 fw("The boat trip was cancelled because of the ___ sea. (STORM)", "stormy", "storm → stormy: có bão, động dữ dội.", "the + tính từ + sea.", "Chuyến đi thuyền bị hủy vì biển động.", ["stormy|ˈstɔːmi|có bão"]),
 fw("I was ___ to find a seat on the crowded train. (LUCK)", "lucky", "luck → lucky: may mắn.", "was + tính từ.", "Tôi may mắn tìm được chỗ trên chuyến tàu đông.", ["lucky|ˈlʌki|may mắn"]),
 """• urban. • think → thinker. • advertise → advertisement. • storm → stormy. • lucky.""")

errors = (
 fix("My sister didn't have [money enough] to buy the shoes she liked.", "enough money", "enough + danh từ.", "enough đứng trước danh từ.", "Chị tôi không đủ tiền mua đôi giày mình thích."),
 fix("Everyone was [exciting] when the lion dance began.", "excited", "Người cảm thấy → -ed.", "exciting → excited.", "Mọi người đều háo hức khi múa lân bắt đầu."),
 fix("I agree that we ought [be] kinder to animals.", "to be", "ought to + V.", "be → to be.", "Tôi đồng ý rằng ta nên tử tế hơn với động vật."),
 fix("He has [so little] friends that he often feels lonely.", "so few", "few + danh từ đếm được số nhiều.", "friends → few.", "Cậu ấy ít bạn đến mức thường thấy cô đơn."),
 fix("The driver was [seriously injure] in the crash.", "seriously injured", "was + V3.", "injure → injured.", "Tài xế bị thương nặng trong vụ va chạm."),
 """• enough money. • excited. • ought to V. • so few friends. • was injured.""")

preps = (
 pp("The plane flew ___ the storm because there was no way round it.", "through|into|over|above", "through: xuyên qua.", "Không có đường vòng → bay xuyên qua.", "Máy bay bay xuyên qua cơn bão vì không có đường vòng."),
 pp("The children are playing ___ the shade of a big tree.", "in", "in the shade: trong bóng râm.", "in the shade of.", "Bọn trẻ chơi dưới bóng một cây lớn."),
 pp("Mr. Peters is married ___ a Vietnamese woman.", "to", "married to.", "married + to.", "Ông Peters kết hôn với một phụ nữ Việt Nam."),
 pp("Thousands of people came to look ___ the famous painting.", "at", "look at: nhìn, ngắm.", "look at the painting.", "Hàng nghìn người đến ngắm bức tranh nổi tiếng."),
 pp("I didn't break it ___ purpose. It was an accident.", "on", "on purpose: cố ý.", "Cụm on purpose.", "Mình không cố ý làm vỡ. Đó là tai nạn."),
 """• through • in the shade • married to • look at • on purpose""")

cl = ("""The sandwich is named after an English lord. John Montagu, the Earl of Sandwich, loved playing cards {1} much that he did not want to stop for meals. One evening in 1762 he told his servant to bring him some meat {2} two pieces of bread. He could now eat with one hand and hold his cards with {3} other. His friends began to order “the same as Sandwich”, and the name stayed.

Of course, people had eaten bread with meat or cheese long before {4}. What was new was only the name. Today every country has its own kind of sandwich. In Viet Nam people took the French bread and filled it with pickles, herbs and chilli. The word “bánh mì” {5} added to a famous English dictionary in 2011.""", [
 ("so|too|very|such", "so much that: nhiều đến mức.", "loved … so much that.", ("too không đi với that.", "very không đi với that.", "such + danh từ.")),
 ("between|among|above|under", "between two pieces: giữa hai miếng.", "meat between two pieces of bread.", ("among: giữa nhiều.", "above: phía trên.", "under: bên dưới.")),
 ("the|an|some|this", "one … the other: trong hai.", "one hand … the other.", ("an other sai; đã xác định nên cần the.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("that|when|than|which", "long before that: từ lâu trước đó.", "long before that.", ("when cần mệnh đề phía sau.", "than dùng trong so sánh.", "which cần mệnh đề phía sau.")),
 ("was|is|has|were", "Bị động quá khứ đơn; in 2011.", "The word … was added in 2011.", ("in 2011 là quá khứ.", "Cần was.", "Chủ ngữ số ít.")),
], """• so much that. • between two. • one … the other. • long before that. • was added.""",
"""Bánh sandwich được đặt theo tên một quý tộc Anh. John Montagu, Bá tước Sandwich, thích chơi bài {1} đến mức không muốn dừng để ăn. Một tối năm 1762, ông bảo người hầu mang cho ông ít thịt {2} giữa hai miếng bánh mì. Giờ ông có thể ăn bằng một tay và cầm bài bằng {3} tay kia. Bạn bè ông bắt đầu gọi “món giống Sandwich”, và cái tên còn mãi.

Tất nhiên người ta đã ăn bánh mì với thịt hoặc pho mát từ lâu {4} trước đó. Cái mới chỉ là tên gọi. Ngày nay nước nào cũng có loại sandwich riêng. Ở Việt Nam người ta lấy bánh mì Pháp, kẹp dưa góp, rau thơm và ớt. Từ “bánh mì” {5} đã được đưa vào một từ điển tiếng Anh nổi tiếng năm 2011.""")

reading = ("""For a long time Iceland was the only Arctic country without mosquitoes. That is not the only surprising thing about this island of fire and ice. It has about a hundred and thirty volcanoes, but it also has the largest glacier in Europe outside the Arctic islands. In June the sun hardly sets, and children play football at midnight. In December there are only four hours of daylight.

How do people live in such a cold place? The answer is under their feet. Hot water comes out of the ground and is carried by pipes to nearly every house. In the capital, it even runs under some streets so that ice cannot form on them. Icelanders grow tomatoes and bananas in glass houses that are heated in the same way.

Icelanders love books more than almost any other nation. On Christmas Eve families give each other books and then spend the night reading in bed with a cup of hot chocolate. It is said that one person in ten will write a book.

Their telephone book is unusual, too: people are listed by their first names, because most of them do not have family names at all.""", [
 ask("What is special about June in Iceland?", "The nights are very light.|It is the coldest month.|There are many mosquitoes.|Children do not go outside.", "Tìm In June ở đoạn 1.", "the sun hardly sets.", ("Bài không nói vậy.", "Iceland từ lâu không có muỗi.", "Trẻ em đá bóng lúc nửa đêm."), "Tháng Sáu ở Iceland có gì đặc biệt? – Đêm rất sáng."),
 ask("Where does the heat for the houses come from?", "Hot water from the ground|The sun|Coal from the mountains|Wood from the forests", "Tìm Hot water ở đoạn 2.", "Hot water comes out of the ground.", ("Tháng Mười hai chỉ có bốn giờ nắng.", "Bài không nói vậy.", "Bài không nói vậy."), "Hơi ấm cho nhà cửa lấy từ đâu? – Nước nóng dưới lòng đất."),
 ask("Why does hot water run under some streets?", "To keep them free of ice|To clean them|To grow tomatoes|To make electricity", "Tìm so that ice cannot form.", "so that ice cannot form on them.", ("Bài không nói vậy.", "Cà chua trồng trong nhà kính.", "Bài không nói vậy."), "Vì sao nước nóng chảy dưới vài con phố? – Để đường không đóng băng."),
 ask("What do many Icelanders do on Christmas Eve?", "They read new books.|They write a book.|They visit a glacier.|They play football.", "Tìm On Christmas Eve ở đoạn 3.", "give each other books and then spend the night reading.", ("Cứ mười người có một người viết sách, không phải đêm đó.", "Bài không nói vậy.", "Trẻ đá bóng vào tháng Sáu."), "Đêm Giáng sinh nhiều người Iceland làm gì? – Đọc sách mới."),
 ask("What is unusual about Iceland's telephone book?", "It is arranged by first names.|It has no numbers.|It is written in English.|It is given at Christmas.", "Đọc đoạn cuối.", "people are listed by their first names.", ("Bài không nói vậy.", "Bài không nói vậy.", "Quà Giáng sinh là sách đọc."), "Danh bạ của Iceland có gì lạ? – Xếp theo tên riêng."),
], """Bài đọc giới thiệu những điều bất ngờ về Iceland.""",
"""Trong thời gian dài, Iceland là nước Bắc Cực duy nhất không có muỗi. Đó không phải điều bất ngờ duy nhất về hòn đảo lửa và băng này. Nó có khoảng một trăm ba mươi núi lửa, nhưng cũng có sông băng lớn nhất châu Âu, không tính các đảo Bắc Cực. Tháng Sáu mặt trời hầu như không lặn, và trẻ em đá bóng lúc nửa đêm. Tháng Mười hai chỉ có bốn giờ ánh sáng.

Người ta sống thế nào ở nơi lạnh như vậy? Câu trả lời ở dưới chân họ. Nước nóng phun lên từ lòng đất và được dẫn bằng ống đến gần như mọi nhà. Ở thủ đô, nước nóng còn chảy dưới vài con phố để băng không thể hình thành. Người Iceland trồng cà chua và chuối trong nhà kính được sưởi ấm theo cách đó.

Người Iceland yêu sách hơn hầu hết các dân tộc khác. Đêm Giáng sinh các gia đình tặng nhau sách rồi thức đọc trên giường với cốc sô-cô-la nóng. Người ta nói cứ mười người thì có một người sẽ viết sách.

Danh bạ điện thoại của họ cũng khác thường: mọi người được xếp theo tên riêng, vì hầu hết họ không có họ.""")

rws = (
 rw("I would like to have a bigger room.", "I wish", "I had a bigger room || my room {were|was} bigger || I could have a bigger room", "wish + quá khứ đơn.", "would like to have → I wish I had.", "Ước gì tôi có phòng rộng hơn."),
 rw("The last time we visited our uncle was in July.", "We haven't", "visited our uncle since July", "The last time … was in = haven't V3 since.", "in July → since July.", "Từ tháng Bảy chúng tôi chưa thăm chú."),
 rw("The children had to clean the yard.", "The children were", "made to clean the yard || {forced|required|obliged} to clean the yard", "had to → were made to V: bị bắt làm.", "→ were made to clean.", "Bọn trẻ phải dọn sân."),
 rw("This is Mr. Ha. His son studies with me.", "This is Mr. Ha, whose", "son studies with me", "whose + danh từ: của người mà.", "His son → whose son.", "Đây là chú Hà, con trai chú học cùng tôi."),
 rw("“Don't forget your lunch, Bin,” Mum said.", "Mum reminded Bin", "not to forget his lunch || to take his lunch || to bring his lunch || about his lunch", "remind sb (not) to V.", "Don't forget → not to forget.", "Mẹ nhắc Bin đừng quên bữa trưa."),
 """• I wish I had. • haven't V3 since. • be made to V. • whose + N. • remind sb to V.""")

cues = (
 cu("We / so / busy / we / not have / time / for lunch / yesterday.", "We were so busy that we {did not|didn't} have time for lunch yesterday || We were so busy yesterday that we {did not|didn't} have time for lunch", "so + adj + that; yesterday → quá khứ.", "were so busy that we didn't.", "Hôm qua chúng tôi bận đến mức không có thời gian ăn trưa."),
 cu("My mother / teach / me / how / ride / a bicycle / when / I / be / six.", "My mother taught me how to ride a bicycle when I was six", "teach sb how to V; quá khứ taught.", "taught me how to ride.", "Mẹ dạy tôi đi xe đạp khi tôi sáu tuổi."),
 cu("The lake / not / as / deep / it / look.", "The lake {is not|isn't} as deep as it looks", "not as … as + mệnh đề.", "isn't as deep as it looks.", "Hồ không sâu như trông thấy."),
 cu("A lot of / houses / damage / the storm / last week.", "A lot of houses were damaged by the storm last week || A lot of houses were damaged in the storm last week", "Bị động quá khứ đơn.", "were damaged by.", "Tuần trước nhiều ngôi nhà bị bão làm hư hại."),
 cu("Who / be / the man / talk / your teacher / the school gate?", "Who is the man talking to your teacher at the school gate || Who is the man {who|that} is talking to your teacher at the school gate", "V-ing rút gọn mệnh đề quan hệ; talk to.", "the man talking to your teacher.", "Người đàn ông đang nói chuyện với cô giáo bạn ở cổng trường là ai?"),
 """• so busy that. • teach sb how to V. • not as deep as. • were damaged by. • the man talking to.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
