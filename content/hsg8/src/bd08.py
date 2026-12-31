from kit8 import *

mcq = (
 mc(G, "My mother is ___ tired to cook tonight, so we're having noodles.", "too|so|enough|such", "too + adj + to V.", "too tired to cook.", ("so … that.", "enough đứng sau tính từ.", "such + danh từ."), "Tối nay mẹ tôi quá mệt không nấu được, nên cả nhà ăn mì."),
 mc(G, "Mr. Hoang is used to ___ nothing before he goes to work.", "eating|eat|ate|be eaten", "be used to + V-ing: quen với.", "is used to eating.", ("Cần V-ing.", "Cần V-ing.", "Bị động, sai nghĩa."), "Ông Hoàng quen không ăn gì trước khi đi làm."),
 mc(G, "Cool the burn under running water at once ___ reduce the pain.", "so as to|so that|because|in order that", "so as to + V: để.", "Đứng trước động từ nguyên mẫu.", ("so that + mệnh đề.", "because + mệnh đề.", "in order that + mệnh đề."), "Làm mát vết bỏng ngay dưới vòi nước để giảm đau."),
 mc(G, "A new bridge ___ across this river next year.", "will be built|will build|is built|builds", "Bị động tương lai.", "next year → will be built.", ("Chủ động, sai nghĩa.", "Sai thì.", "Chủ động, sai nghĩa."), "Năm sau một cây cầu mới sẽ được xây qua sông này."),
 mc(G, "I saw an old man ___ the flowers when I passed the garden.", "watering|to water|waters|was watering", "see sb V-ing: thấy ai đang làm.", "saw … watering.", ("see không đi với to V.", "Cần V-ing.", "Thừa was."), "Khi đi qua vườn, tôi thấy một ông cụ đang tưới hoa."),
 mc(G, "___ beautifully the birds are singing this morning!", "How|What|So|Such", "How + trạng từ + S + V!", "How beautifully …!", ("What + danh từ.", "Không mở đầu câu cảm này.", "Such + danh từ."), "Sáng nay chim hót hay làm sao!"),
 mc(G, "There were ___ people at the station that we couldn't find our aunt.", "so many|so much|such many|too many", "so many + N số nhiều + that.", "so many people that.", ("much + không đếm được.", "Sai cấu trúc.", "too many không đi với that."), "Ở ga đông đến mức chúng tôi không tìm thấy dì."),
 mc(G, "Would you ___ cleaning the board for me?", "mind|like|please|rather", "Would you mind + V-ing?", "mind cleaning.", ("like + to V.", "Sai cấu trúc.", "rather + V."), "Bạn lau bảng giúp mình được không?"),
 mc(V, "It was a wonderful ___. The audience clapped for ten minutes.", "performance|performer|perform|performing", "performance: buổi biểu diễn.", "a wonderful + danh từ.", ("performer: người diễn.", "perform là động từ.", "Cần danh từ chỉ buổi diễn."), "Đó là buổi diễn tuyệt vời. Khán giả vỗ tay mười phút."),
 mc(C, "“Sorry, I've spilt some tea on your notebook.” – “___”", "Never mind.|You're welcome.|Congratulations!|Yes, please.", "Đáp lời xin lỗi: Never mind.", "Xin lỗi → không sao đâu.", ("Đáp lời cảm ơn.", "Lời chúc mừng.", "Nhận lời mời."), "“Xin lỗi, mình làm đổ trà lên vở bạn.” – “Không sao đâu.”"),
 """• too … to V. • be used to V-ing. • so as to V. • will be built. • see sb V-ing. • How + trạng từ. • so many … that.""")

verbs = (
 vb("Robert Wilson ___ (become) a politician ten years ago.", "became", "ago → quá khứ đơn.", "ten years ago → became.", "Robert Wilson trở thành chính trị gia mười năm trước."),
 vb("She ___ (write) six novels so far.", "has written || 's written", "so far → hiện tại hoàn thành.", "so far → has written.", "Đến nay cô ấy đã viết sáu tiểu thuyết."),
 vb("Nam is always ___ (forget) his homework!", "forgetting", "be always V-ing: phàn nàn.", "is always forgetting.", "Nam lúc nào cũng quên bài tập!"),
 vb("We'd rather you ___ (not / smoke) in this room.", "didn't smoke || did not smoke", "would rather + S + quá khứ đơn.", "you → didn't smoke.", "Chúng tôi mong anh không hút thuốc trong phòng này."),
 vb("She promised she ___ (be) back in ten minutes.", "would be || 'd be", "Câu gián tiếp: will → would.", "promised → would be.", "Cô ấy hứa mười phút nữa sẽ quay lại."),
 """• ago + quá khứ đơn. • so far + hoàn thành. • be always V-ing. • would rather S + quá khứ. • promised … would.""")

wfs = (
 fw("Read the ___ carefully before you use the machine. (INSTRUCT)", "instructions", "instruct → instruction: hướng dẫn; số nhiều.", "the + danh từ.", "Đọc kĩ hướng dẫn trước khi dùng máy.", ["instruction|ɪnˈstrʌkʃn|hướng dẫn"]),
 fw("This old sofa is still very ___. (COMFORT)", "comfortable", "comfort → comfortable: thoải mái.", "very + tính từ.", "Cái ghế sô pha cũ này vẫn rất êm.", ["comfortable|ˈkʌmftəbl|thoải mái"]),
 fw("The north-west of our country is ___. (MOUNTAIN)", "mountainous", "mountain → mountainous: nhiều núi.", "is + tính từ.", "Vùng tây bắc nước ta nhiều núi.", ["mountainous|ˈmaʊntənəs|nhiều núi"]),
 fw("Thin shoes are ___ for a walk in the forest. (SUIT)", "unsuitable", "suit → unsuitable: không phù hợp.", "Giày mỏng đi rừng → nghĩa phủ định.", "Giày mỏng không hợp để đi rừng.", ["unsuitable|ʌnˈsuːtəbl|không phù hợp"]),
 fw("My aunt is a ___. Her shop smells of roses. (FLOWER)", "florist", "flower → florist: người bán hoa.", "a + danh từ chỉ người.", "Dì tôi bán hoa. Cửa hàng của dì thơm mùi hoa hồng.", ["florist|ˈflɒrɪst|người bán hoa"]),
 """• instructions. • comfortable. • mountainous. • unsuitable. • florist.""")

errors = (
 fix("Alexander Fleming [invented] penicillin in 1928.", "discovered", "discover: phát hiện; invent: phát minh.", "invented → discovered.", "Alexander Fleming phát hiện ra penicillin năm 1928."),
 fix("It isn't good for children [eating] too many sweets.", "to eat", "It is + adj + for sb + to V.", "eating → to eat.", "Trẻ em ăn quá nhiều kẹo là không tốt."),
 fix("Paper is made [by] wood, bamboo or old cloth.", "from", "made from + nguyên liệu (biến đổi).", "by → from.", "Giấy được làm từ gỗ, tre hoặc vải cũ."),
 fix("This chair is not [enough strong] for you to stand on.", "strong enough", "adj + enough.", "enough strong → strong enough.", "Cái ghế này không đủ chắc để bạn đứng lên."),
 fix("Many trees were [cutted] down to build the road.", "cut", "cut – cut – cut.", "cutted → cut.", "Nhiều cây bị chặt để làm đường."),
 """• discover ≠ invent. • good for sb to V. • made from. • strong enough. • cut – cut – cut.""")

preps = (
 pp("They haven't seen each other ___ Christmas.", "since", "since + mốc thời gian.", "since Christmas.", "Họ không gặp nhau từ Giáng sinh."),
 pp("The new shopping centre is quite different ___ the old market.", "from|to", "different from.", "different + from.", "Trung tâm mua sắm mới khá khác chợ cũ."),
 pp("In the rice-cooking contest, a fire is made ___ the traditional way.", "in", "in the … way: theo cách.", "in the traditional way.", "Trong hội thi thổi cơm, lửa được nhóm theo cách truyền thống."),
 pp("The table is covered ___ a white cloth.", "with|by|in", "covered with: phủ bằng.", "covered + with.", "Cái bàn được phủ khăn trắng."),
 pp("Turn ___ the lights when you leave the classroom.", "off|out", "turn off: tắt.", "Rời lớp → tắt đèn.", "Hãy tắt đèn khi rời lớp học."),
 """• since. • different from. • in the … way. • covered with. • turn off.""")

cl = ("""Khanh had wanted a dog for years, but his parents always said no. “A dog is not a toy,” his father said. “It needs food, water and a walk every day, {1} when it rains.”

One evening Khanh wrote a plan. He would get up at half past five and pretend that he had a dog. For thirty days he walked round the park with an old lead in his hand and nothing at the {2} of it. The neighbours thought that he was a little strange. On the tenth day it rained {3}, but he went out all the same.

His parents watched from the window and said nothing. On the thirtieth day his father was waiting at the door {4} his coat on. They drove to a house on the edge of the town, where there was a basket {5} of brown puppies. “Choose one,” said his father. “You already have the lead.”""", [
 ("even|ever|still|only", "even when: ngay cả khi.", "even when it rains.", ("ever: từng.", "still: vẫn.", "only when: chỉ khi, sai nghĩa.")),
 ("end|top|side|start", "at the end of: ở đầu cuối.", "Đầu dây không có gì.", ("Sai nghĩa.", "Sai nghĩa.", "Sai nghĩa.")),
 ("heavily|hardly|strongly|deeply", "rain heavily: mưa to.", "rained heavily.", ("hardly: hầu như không.", "Không đi với rain.", "Không đi với rain.")),
 ("with|for|by|at", "with + sth + on.", "with his coat on.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("full|filled|crowded|covered", "full of: đầy.", "a basket full of puppies.", ("filled with.", "crowded with.", "covered with.")),
], """• even when. • at the end of. • rain heavily. • with his coat on. • full of.""",
"""Khánh muốn nuôi chó nhiều năm nay, nhưng bố mẹ lúc nào cũng nói không. “Chó không phải đồ chơi,” bố nói. “Nó cần ăn, uống và đi dạo mỗi ngày, {1} ngay cả khi trời mưa.”

Một tối Khánh viết kế hoạch. Cậu sẽ dậy lúc năm rưỡi và giả vờ như mình có chó. Suốt ba mươi ngày cậu đi quanh công viên với sợi dây dắt cũ trong tay và chẳng có gì ở {2} đầu dây. Hàng xóm nghĩ cậu hơi kì lạ. Ngày thứ mười trời mưa {3} to, nhưng cậu vẫn ra ngoài.

Bố mẹ nhìn từ cửa sổ và không nói gì. Ngày thứ ba mươi, bố đứng đợi ở cửa {4} với áo khoác trên người. Hai bố con lái xe đến ngôi nhà ở rìa thị trấn, nơi có một cái giỏ {5} đầy chó con màu nâu. “Con chọn một con đi,” bố nói. “Con có sẵn dây dắt rồi mà.”""")

reading = ("""Angkor Wat in Cambodia is the largest temple in the world. It was built in the twelfth century, and about 300,000 workers and 6,000 elephants took part in the work. The stones were cut from a mountain forty kilometres away and brought to the site on boats along canals.

For a long time visitors wondered how the builders had moved such heavy stones. Then scientists looked at pictures taken from space. They saw old canals under the rice fields – a shorter way from the mountain than anybody had expected.

The temple has another secret. It stands on sand, and sand becomes dangerous when it is dry. The people of Angkor therefore dug a huge lake around the temple. Water from the lake keeps the sand wet, and wet sand is strong enough to carry the stones. This means that a hotel which takes too much water from under the ground could damage Angkor Wat more than a storm.

Today more than a million people visit the temple every year. To protect it, visitors have to walk on wooden stairs and are asked not to touch the pictures on the walls. If you want to see the sun rise behind the five towers, you should be there by five o'clock – and you won't be alone.""", [
 ask("How were the stones brought to Angkor?", "By boat|By train|On elephants only|By bridge", "Đọc đoạn 1.", "brought to the site on boats along canals.", ("Thời đó chưa có tàu hỏa.", "Voi chỉ góp sức trong công trình.", "Bài không nói vậy."), "Đá được đưa tới Angkor bằng gì? – Bằng thuyền."),
 ask("What did the pictures from space show?", "Old waterways|New rice fields|Another temple|A shorter road", "Đọc đoạn 2.", "They saw old canals under the rice fields.", ("Ruộng lúa nằm trên kênh cổ.", "Bài không nói vậy.", "Đó là kênh, không phải đường bộ."), "Ảnh vệ tinh cho thấy gì? – Các đường thủy cổ."),
 ask("Why is the lake around the temple important?", "It keeps the sand under the temple wet.|It gives tourists water.|It stops elephants from entering.|It makes the temple cooler.", "Đọc đoạn 3.", "Water from the lake keeps the sand wet.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao hồ nước quan trọng? – Giữ cho cát dưới đền ẩm."),
 ask("What could harm the temple, according to the passage?", "Hotels using water from under the ground|Boats on the lake|Wooden stairs|Rice farmers", "Tìm could damage.", "a hotel which takes too much water from under the ground.", ("Bài không nói vậy.", "Cầu thang gỗ để bảo vệ đền.", "Bài không nói vậy."), "Điều gì có thể làm hại đền? – Khách sạn hút nước ngầm."),
 ask("What does the last sentence mean?", "Many people come to watch the sunrise.|You must go with a guide.|The temple is open all night.|It is dangerous at five o'clock.", "Suy luận: you won't be alone.", "Nhiều người cũng đến xem.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu cuối nghĩa là gì? – Rất nhiều người đến ngắm bình minh."),
], """Đền Angkor Wat: vận chuyển đá, vai trò của nước, bảo tồn.""",
"""Angkor Wat ở Campuchia là ngôi đền lớn nhất thế giới. Đền được xây vào thế kỉ mười hai, với khoảng 300.000 thợ và 6.000 con voi. Đá được cắt từ ngọn núi cách đó bốn mươi cây số và chở đến bằng thuyền dọc các con kênh.

Suốt thời gian dài du khách tự hỏi những người thợ đã chuyển đá nặng như thế bằng cách nào. Rồi các nhà khoa học xem ảnh chụp từ không gian. Họ thấy những con kênh cổ dưới ruộng lúa – một đường đi từ núi ngắn hơn mọi người tưởng.

Ngôi đền còn một bí mật khác. Nó đứng trên cát, mà cát khô thì nguy hiểm. Vì vậy người Angkor đào một cái hồ khổng lồ quanh đền. Nước hồ giữ cho cát ẩm, và cát ẩm đủ chắc để đỡ những tảng đá. Điều đó có nghĩa là một khách sạn hút quá nhiều nước ngầm có thể làm hại Angkor Wat hơn cả một cơn bão.

Ngày nay mỗi năm hơn một triệu người thăm đền. Để bảo vệ đền, du khách phải đi trên cầu thang gỗ và được yêu cầu không chạm vào các bức phù điêu trên tường. Nếu muốn ngắm mặt trời mọc sau năm ngọn tháp, bạn nên có mặt lúc năm giờ – và bạn sẽ không đơn độc đâu.""")

rws = (
 rw("She studies English because she wants to work abroad.", "She studies English so", "as to work abroad || that she can work abroad || she can work abroad || that she will be able to work abroad || that she could work abroad", "so as to V: để.", "because she wants to → so as to.", "Cô ấy học tiếng Anh để ra nước ngoài làm việc."),
 rw("“Where is the nearest cash machine?” the tourist asked Lan.", "The tourist asked Lan", "where the nearest cash machine was", "Câu hỏi gián tiếp Wh-.", "Where is → where … was.", "Du khách hỏi Lan máy rút tiền gần nhất ở đâu."),
 rw("Could you lend me your ruler, please?", "Would you mind", "lending me your ruler || if I borrowed your ruler || if I borrow your ruler || letting me borrow your ruler", "Would you mind + V-ing?", "Could you lend → mind lending.", "Bạn cho mình mượn thước nhé?"),
 rw("Someone sent my grandfather an old map last week.", "My grandfather", "was sent an old map last week {by someone|}", "Bị động với hai tân ngữ.", "Someone sent him → He was sent.", "Tuần trước ông tôi được gửi tặng một tấm bản đồ cổ."),
 rw("“Don't swim after lunch, Minh,” said the coach.", "The coach advised", "Minh not to swim after lunch || Minh against swimming after lunch", "advise sb not to V.", "Don't swim → not to swim.", "Huấn luyện viên khuyên Minh đừng bơi sau bữa trưa."),
 """• so as to V. • asked where … was. • Would you mind V-ing. • was sent (bị động hai tân ngữ). • advise sb not to V.""")

cues = (
 cu("I / go / have / my piano / tune / tomorrow.", "I am going to have my piano tuned tomorrow", "have sth V3.", "going to have … tuned.", "Ngày mai tôi sẽ thuê người lên dây đàn piano."),
 cu("It / take / us / five hours / get / Dong Hoi / by car.", "It took us five hours to get to Dong Hoi by car || It takes us five hours to get to Dong Hoi by car", "It takes sb + thời gian + to V.", "took us … to get to.", "Chúng tôi mất năm tiếng đi ô tô đến Đồng Hới."),
 cu("My brother / not / be / to / Ho Chi Minh City / six years.", "My brother {has not|hasn't} been to Ho Chi Minh City for six years", "haven't been to … for.", "hasn't been to … for six years.", "Sáu năm rồi anh tôi chưa vào Thành phố Hồ Chí Minh."),
 cu("The students / who / ask / me / questions / be / very / clever.", "The students who asked me questions were very clever || The students who ask me questions are very clever", "Mệnh đề quan hệ who.", "who asked me … were.", "Những học sinh hỏi tôi rất thông minh."),
 cu("What / a pity / you / can / not / come / our party!", "What a pity {you can't|you cannot|that you can't|that you cannot|you couldn't|that you couldn't} come to our party", "What a pity (that) + mệnh đề.", "What a pity you can't come to.", "Tiếc quá, bạn không đến dự tiệc được!"),
 """• have sth tuned. • It took us. • hasn't been to for. • who asked. • What a pity.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
