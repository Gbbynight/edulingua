from kit7 import *

mcq = (
 mc(G, "Quang ___ model planes since he was eight.", "has made|made|makes|was making", "since + mốc thời gian → hiện tại hoàn thành.", "since he was eight → has made.", ("Quá khứ đơn không đi với since nghĩa này.", "Hiện tại đơn không đi với since.", "Quá khứ tiếp diễn không đi với since."), "Quang làm mô hình máy bay từ năm tám tuổi."),
 mc(V, "Our new classmate is very ___; he always has a funny story to tell.", "humorous|energetic|generous|shy", "humorous: hài hước.", "Luôn có chuyện vui để kể → humorous.", ("energetic: năng động.", "generous: hào phóng.", "shy: nhút nhát."), "Bạn mới của lớp tôi rất hài hước; bạn ấy luôn có chuyện vui để kể.", ["humorous|ˈhjuːmərəs|hài hước"]),
 mc(G, "Mai's parents were ___ that she had won the art contest.", "delighted|delightful|delighting|delight", "be delighted that: rất vui vì.", "Cảm xúc của người → delighted.", ("delightful: thú vị, tả sự vật.", "Không dùng delighting để tả cảm xúc.", "delight là danh từ/động từ."), "Bố mẹ Mai rất vui vì bạn ấy đoạt giải cuộc thi vẽ.", ["delighted|dɪˈlaɪtɪd|vui mừng"]),
 mc(G, "He regrets ___ so rude to his sister yesterday.", "being|be|to be|was", "regret + V-ing: hối tiếc đã làm gì.", "Việc đã xảy ra hôm qua → being.", ("Sau regrets không dùng V nguyên mẫu.", "regret to V: lấy làm tiếc phải báo tin.", "Không có hai động từ chia trong một mệnh đề."), "Cậu ấy hối hận vì hôm qua đã thô lỗ với em gái."),
 mc(G, "The meeting will start at eight ___ the morning of May 5th.", "on|in|at|by", "on + buổi của một ngày cụ thể.", "the morning of May 5th → on.", ("in the morning khi không nói ngày cụ thể.", "at đi với giờ.", "by: trước thời điểm."), "Cuộc họp sẽ bắt đầu lúc tám giờ sáng ngày 5 tháng 5."),
 mc(G, "Minh likes playing football, ___ his twin brother prefers reading.", "while|during|because|unless", "while: trong khi (đối chiếu hai ý).", "Hai sở thích trái nhau → while.", ("during + danh từ.", "because nêu lí do.", "unless: trừ khi."), "Minh thích đá bóng, còn anh em sinh đôi của cậu thích đọc sách hơn."),
 mc(G, "Fifty kilometres ___ a long way to cycle in one morning.", "is|are|were|have been", "Số đo khoảng cách làm chủ ngữ → động từ số ít.", "Fifty kilometres (một khoảng cách) → is.", ("Không chia số nhiều.", "Không chia số nhiều.", "Không chia số nhiều."), "Năm mươi cây số là quãng đường dài để đạp xe trong một buổi sáng."),
 mc(G, "___ to the new bridge, it now takes us only ten minutes to get to school.", "Thanks|Because|Instead|According", "thanks to: nhờ có.", "Cây cầu mang lại lợi ích → Thanks to.", ("because of, không phải because to.", "instead of: thay vì.", "according to: theo, sai nghĩa."), "Nhờ cây cầu mới, giờ chúng tôi chỉ mất mười phút để đến trường."),
 mc(G, "Both of my uncles are farmers, and ___ of them wants to live in the city.", "neither|none|both|all", "neither of: không ai trong hai.", "Hai người chú + động từ wants → neither.", ("none dùng cho ba trở lên.", "both đi với động từ số nhiều.", "all dùng cho ba trở lên."), "Hai chú tôi đều là nông dân, và không chú nào muốn sống ở thành phố."),
 mc(V, "It is no ___ necessary to go to the bank to pay the electricity bill.", "longer|more|further|later", "no longer: không còn nữa.", "is no longer necessary.", ("no more không đứng trước tính từ như vậy.", "further: xa hơn.", "later: sau đó."), "Giờ không còn phải đến ngân hàng để trả tiền điện nữa."),
 """• has V3 since. • delighted that. • regret V-ing. • on the morning of + ngày. • while đối chiếu. • Khoảng cách + is. • thanks to. • neither of (hai). • no longer.""")

verbs = (
 vb("At eight o'clock last night, my parents ___ (watch) the news.", "were watching", "Giờ cụ thể trong quá khứ → quá khứ tiếp diễn.", "At eight o'clock last night → were watching.", "Tám giờ tối qua bố mẹ tôi đang xem thời sự."),
 vb("If you ___ (finish) your homework, you can play outside.", "{have|'ve} finished || finish", "If + hiện tại hoàn thành/hiện tại đơn, can + V.", "Làm xong rồi mới được chơi → have finished.", "Nếu làm xong bài tập rồi thì con được ra ngoài chơi."),
 vb("My uncle told us ___ (not swim) near the bridge.", "not to swim", "tell sb not to V: dặn ai đừng làm gì.", "told us → not to swim.", "Chú tôi dặn chúng tôi không bơi gần cầu."),
 vb("Not only Lan but also her friends ___ (be) at my party last Friday.", "were", "Not only A but also B: động từ theo B.", "her friends + last Friday → were.", "Không chỉ Lan mà các bạn của Lan cũng có mặt ở bữa tiệc của tôi thứ Sáu vừa rồi."),
 vb("It takes my mother an hour ___ (cook) dinner every day.", "to cook", "It takes sb + thời gian + to V.", "takes my mother an hour → to cook.", "Mỗi ngày mẹ tôi mất một tiếng để nấu bữa tối."),
 """• were V-ing lúc … last night. • told sb not to V. • Not only … but also B: chia theo B. • It takes … to V.""")

wfs = (
 fw("Louis Pasteur was a French ___ who made milk safe to drink. (SCIENCE)", "scientist", "science → scientist (người): nhà khoa học.", "a French + danh từ chỉ người.", "Louis Pasteur là nhà khoa học Pháp đã làm cho sữa uống được an toàn.", ["scientist|ˈsaɪəntɪst|nhà khoa học"]),
 fw("More than thirty ___ took part in the singing competition. (CONTEST)", "contestants", "contest → contestant: thí sinh; số nhiều.", "More than thirty + danh từ số nhiều.", "Hơn ba mươi thí sinh tham gia cuộc thi hát.", ["contestant|kənˈtestənt|thí sinh"]),
 fw("The story was so ___ that I stopped reading after ten pages. (INTEREST)", "uninteresting", "interest → interesting → uninteresting: nhàm chán.", "Bỏ đọc sau mười trang → nghĩa phủ định.", "Câu chuyện chán đến mức tôi ngừng đọc sau mười trang."),
 fw("Because of his ___, he hasn't cleaned his room for weeks. (LAZY)", "laziness", "lazy → laziness (danh từ): tính lười.", "Because of his + danh từ.", "Vì lười, cậu ấy đã mấy tuần không dọn phòng.", ["laziness|ˈleɪzinəs|sự lười biếng"]),
 fw("I love Vietnamese food, ___ spring rolls. (SPECIAL)", "especially|specially", "special → especially: đặc biệt là.", "Nêu ví dụ nổi bật → trạng từ especially.", "Tôi thích món ăn Việt Nam, đặc biệt là nem rán.", ["especially|ɪˈspeʃəli|đặc biệt là"]),
 """• -ist, -ant chỉ người. • un- phủ định. • lazy → laziness. • special → especially.""")

errors = (
 fix("The boy is [enough tall] to reach the top shelf.", "tall enough", "tính từ + enough + to V.", "enough đứng sau tính từ → tall enough.", "Cậu bé đủ cao để với tới kệ trên cùng."),
 fix("The woman [lives] next door to us is a famous writer.", "living|who lives|that lives", "Cần mệnh đề quan hệ hoặc V-ing rút gọn.", "Câu đã có động từ is → living/who lives.", "Người phụ nữ sống cạnh nhà chúng tôi là nhà văn nổi tiếng."),
 fix("Lan is the same [high] as her mother.", "height", "the same + danh từ + as.", "high → height (chiều cao).", "Lan cao bằng mẹ."),
 fix("It is careless [for] you to leave your bike unlocked.", "of", "It is + tính từ chỉ tính cách + of sb + to V.", "careless là tính cách → of you.", "Bạn thật bất cẩn khi không khóa xe."),
 fix("My father used to [walking] to school when he was a boy.", "walk", "used to + V: từng thường.", "used to → walk.", "Hồi nhỏ bố tôi thường đi bộ đến trường."),
 """• tall enough. • living next door. • the same height as. • careless of you. • used to V.""")

preps = (
 pp("There are not many differences ___ the two maps.", "between", "difference between A and B/hai vật.", "the two maps → between.", "Không có nhiều khác biệt giữa hai tấm bản đồ."),
 pp("We must protect our skin ___ the sun in summer.", "from|against", "protect sth from/against: bảo vệ khỏi.", "protect … from.", "Mùa hè chúng ta phải bảo vệ da khỏi nắng."),
 pp("Cover the child ___ a warm blanket.", "with|in", "cover sb with: đắp, phủ bằng.", "cover … with a blanket.", "Hãy đắp chăn ấm cho đứa trẻ."),
 pp("My brother is good ___ solving puzzles.", "at", "good at + V-ing: giỏi.", "good + at.", "Em trai tôi giỏi giải câu đố."),
 pp("The students borrowed some books ___ the school library.", "from", "borrow sth from: mượn từ.", "borrow … from.", "Học sinh mượn vài cuốn sách từ thư viện trường."),
 """• differences between • protect from • cover with • good at • borrow from""")

cl = ("""Many cities in the world have a serious problem with dirty air. Most of the smoke comes {1} cars, motorbikes and factories. When people breathe it in day after day, their lungs can become weak, and young children often {2} from coughs and headaches.

Some governments now have strict {3} to limit the smoke that factories can produce. Others are trying to reduce traffic. In a few cities, drivers have to pay when they enter the centre, so more people travel by bus or train. Planting trees helps too, because trees take in harmful gas and give {4} oxygen. However, laws and trees are not enough. Each of us should walk or cycle short distances {5} of using a motorbike.""", [
 ("from|by|of|with", "come from: đến từ.", "comes from cars.", ("by không đi với come nghĩa này.", "come of không dùng nghĩa này.", "come with: đi kèm.")),
 ("suffer|hurt|catch|feel", "suffer from: bị, chịu (bệnh).", "suffer from coughs.", ("hurt không đi với from.", "catch a cold, không có from.", "feel không đi với from.")),
 ("laws|works|papers|cases", "strict laws: luật nghiêm.", "Chính phủ có luật để hạn chế khói.", ("works: tác phẩm.", "papers: giấy tờ.", "cases: trường hợp.")),
 ("out|in|on|over", "give out: tỏa ra, thải ra.", "take in … give out oxygen.", ("give in: chịu thua.", "give on không có nghĩa này.", "give over không có nghĩa này.")),
 ("instead|because|out|in spite", "instead of: thay vì.", "đi bộ thay vì đi xe máy.", ("because of: vì.", "out of: ra khỏi.", "in spite of: mặc dù.")),
], """• come from. • suffer from. • strict laws. • give out. • instead of V-ing.""",
"""Nhiều thành phố trên thế giới gặp vấn đề nghiêm trọng với không khí bẩn. Phần lớn khói đến {1} từ ô tô, xe máy và nhà máy. Khi con người hít thở nó ngày này qua ngày khác, phổi có thể yếu đi, và trẻ nhỏ thường {2} bị ho và đau đầu.

Một số chính phủ nay có {3} luật nghiêm để hạn chế khói nhà máy thải ra. Nơi khác đang cố giảm xe cộ. Ở vài thành phố, tài xế phải trả tiền khi vào trung tâm, nên nhiều người đi xe buýt hoặc tàu hơn. Trồng cây cũng có ích, vì cây hút khí độc và {4} thải ra ô-xi. Tuy nhiên, luật và cây xanh là chưa đủ. Mỗi chúng ta nên đi bộ hoặc đạp xe quãng đường ngắn {5} thay vì dùng xe máy.""")

reading = ("""In Britain, people start thinking about Christmas weeks before December 25th. Shops put lights in their windows, and families buy a tree and decorate it with coloured balls and a star. Children write letters to Father Christmas to tell him what they would like.

On Christmas Eve, many children hang a long sock at the end of their bed. In the morning they find it full of small toys, nuts and an orange. The biggest meal of the day is lunch. Most families eat roast turkey with potatoes and vegetables, and then a dark, rich fruit cake called Christmas pudding. Long ago, cooks hid a silver coin in the pudding. The person who found it was said to have good luck all year.

The day after Christmas is called Boxing Day. In the past, rich people gave boxes of food or money to their servants on that day, because the servants had had to work on Christmas Day. Now it is a holiday, and people visit relatives, go for long walks, or watch football.""", [
 ask("What do children do in their letters to Father Christmas?", "Say what presents they want|Thank him for the tree|Ask him to visit the shops|Tell him about their school", "Tìm letters ở đoạn 1.", "Đoạn 1: to tell him what they would like.", ("Cây do gia đình mua.", "Bài không nói vậy.", "Bài không nói vậy."), "Trong thư gửi Ông già Noel, trẻ em làm gì? – Nói mình muốn quà gì."),
 ask("Where do children find small toys on Christmas morning?", "In a sock|Under a coin|In the pudding|In a box of food", "Tìm small toys ở đoạn 2.", "Đoạn 2: hang a long sock … find it full of small toys.", ("Đồng xu ở trong bánh.", "Trong bánh có đồng xu.", "Hộp đồ ăn dành cho người giúp việc ngày xưa."), "Sáng Giáng sinh, trẻ em thấy đồ chơi nhỏ ở đâu? – Trong chiếc tất."),
 ask("What was special about the silver coin?", "People thought it brought good luck.|It could buy a turkey.|It was given to servants.|It was hung on the tree.", "Tìm silver coin ở đoạn 2.", "Đoạn 2: was said to have good luck all year.", ("Bài không nói vậy.", "Người giúp việc nhận hộp.", "Trên cây có quả cầu và ngôi sao."), "Đồng xu bạc có gì đặc biệt? – Người ta tin nó mang lại may mắn."),
 ask("Why did servants get boxes on December 26th?", "They had worked on Christmas Day.|They had cooked the best pudding.|It was their birthday.|They wanted to sell them.", "Tìm servants ở đoạn 3.", "Đoạn 3: because the servants had had to work on Christmas Day.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao người giúp việc nhận hộp quà ngày 26/12? – Vì họ đã phải làm việc ngày Giáng sinh."),
 ask("Which of these is NOT mentioned as a Boxing Day activity today?", "Giving money to servants|Visiting relatives|Going for walks|Watching football", "So với câu cuối bài.", "Tặng tiền cho người giúp việc là việc của ngày xưa (In the past).", ("Có ở câu cuối.", "Có ở câu cuối.", "Có ở câu cuối."), "Hoạt động nào KHÔNG được nhắc đến trong Ngày tặng quà ngày nay? – Tặng tiền cho người giúp việc."),
], """Bài đọc giới thiệu Giáng sinh ở Anh. Phân biệt việc ngày xưa (Long ago, In the past) với việc ngày nay (Now).""",
"""Ở Anh, người ta bắt đầu nghĩ đến Giáng sinh từ nhiều tuần trước ngày 25 tháng Mười Hai. Cửa hàng treo đèn ở cửa kính, và các gia đình mua cây thông rồi trang trí bằng quả cầu màu và ngôi sao. Trẻ em viết thư cho Ông già Noel để kể mình muốn gì.

Đêm Giáng sinh, nhiều trẻ em treo một chiếc tất dài ở cuối giường. Buổi sáng các em thấy tất đầy đồ chơi nhỏ, hạt và một quả cam. Bữa ăn lớn nhất trong ngày là bữa trưa. Hầu hết gia đình ăn gà tây quay với khoai tây và rau, rồi đến món bánh trái cây đậm vị, sẫm màu gọi là bánh pudding Giáng sinh. Ngày xưa, người nấu giấu một đồng xu bạc trong bánh. Người ta nói ai tìm thấy nó sẽ gặp may cả năm.

Ngày sau Giáng sinh gọi là Ngày tặng quà. Trước đây, người giàu tặng hộp đồ ăn hoặc tiền cho người giúp việc vào ngày đó, vì họ đã phải làm việc ngày Giáng sinh. Nay đó là ngày nghỉ, mọi người thăm họ hàng, đi bộ đường dài hoặc xem bóng đá.""")

rws = (
 rw("It is over three years since they left the village.", "They haven't", "{been|lived} in the village for over three years", "It is … since + quá khứ đơn = haven't V3 for.", "left → haven't lived/been in.", "Họ không sống ở làng hơn ba năm nay."),
 rw("“How many rooms are there in your house, Mai?” I said.", "I asked Mai", "how many rooms there were in her house", "Câu hỏi gián tiếp: từ để hỏi + S + V lùi thì.", "are there → there were; your → her.", "Tôi hỏi Mai nhà bạn ấy có bao nhiêu phòng."),
 rw("Nobody introduced me to the new teacher.", "I", "{was not|wasn't} introduced to the new teacher {|by anybody|by anyone}", "Bị động quá khứ đơn, chủ ngữ Nobody → was not V3.", "Nobody introduced me → I wasn't introduced.", "Không ai giới thiệu tôi với thầy giáo mới."),
 rw("The soup was too hot for the children to eat.", "The soup was so", "hot that the children {could not|couldn't} eat it", "too … for sb to V = so … that sb couldn't V.", "Thêm tân ngữ it sau eat.", "Món canh nóng đến mức bọn trẻ không ăn được."),
 rw("It's no use asking him to join us.", "There is no", "{point|use} {in |}asking him to join us", "It's no use + V-ing = There is no point in + V-ing.", "no use asking → no point in asking.", "Rủ anh ấy tham gia cùng chúng ta cũng vô ích."),
 """• haven't V3 for. • Hỏi gián tiếp: how many … there were. • wasn't introduced. • so … that couldn't. • no point in V-ing.""")

cues = (
 cu("The teacher / ask / us / not / talk / during / the test.", "The teacher {asked|asks} us not to talk during the test", "ask sb not to V.", "asked us not to talk.", "Thầy giáo yêu cầu chúng tôi không nói chuyện khi làm bài."),
 cu("Most / my classmates / interested / learn / English songs.", "Most of my classmates are interested in learning English songs", "Most of my + danh từ số nhiều; interested in V-ing.", "Most of … are interested in learning.", "Hầu hết bạn cùng lớp tôi thích học bài hát tiếng Anh."),
 cu("My sister / dance / more beautifully / I / do.", "My sister {dances|can dance} more beautifully than I {do|can} || My sister dances more beautifully than me", "So sánh hơn của trạng từ: more + adv + than.", "dances more beautifully than.", "Chị tôi múa đẹp hơn tôi."),
 cu("We / plan / fly / Da Nang / next summer.", "We {are planning|'re planning|plan} to fly to Da Nang next summer", "plan to V; fly to.", "plan to fly to.", "Chúng tôi dự định bay đến Đà Nẵng mùa hè tới."),
 cu("It / take / me / fifteen minutes / walk / school / every day.", "It takes me fifteen minutes to walk to school every day", "It takes sb + thời gian + to V.", "takes me … to walk to.", "Mỗi ngày tôi mất mười lăm phút đi bộ đến trường."),
 """• ask sb not to V. • Most of my …. • more beautifully than. • plan to V. • It takes me … to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
