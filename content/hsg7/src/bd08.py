from kit7 import *

mcq = (
 mc(G, "Would you mind ___ me a hand with these boxes?", "giving|to give|give|gave", "Would you mind + V-ing.", "Would you mind giving.", ("Sau mind không dùng to V.", "Cần V-ing.", "Cần V-ing."), "Bạn giúp mình một tay với mấy cái hộp này được không?"),
 mc(G, "The boys were told how ___ the machine safely.", "to use|using|use|they use to", "how + to V: cách làm gì.", "told how to use.", ("Sau how không dùng V-ing.", "Thiếu to.", "Sai trật tự."), "Các cậu bé được chỉ cách dùng máy an toàn."),
 mc(V, "Before you post the letter, ___ sure you have written the right address.", "make|do|have|keep", "make sure: bảo đảm.", "make sure you have written.", ("Không có do sure.", "Không có have sure.", "Không có keep sure."), "Trước khi gửi thư, hãy bảo đảm bạn viết đúng địa chỉ."),
 mc(C, "“Could I have a look at your map?” – “___”", "Here you are.|Yes, you could.|You're welcome.|I'd love to.", "Here you are: của bạn đây (khi đưa đồ).", "Đưa bản đồ cho người hỏi.", ("Đáp lời xin phép dùng can, không dùng could.", "Dùng đáp lời cảm ơn.", "Dùng nhận lời mời."), "“Mình xem bản đồ của bạn một chút được không?” – “Đây bạn.”"),
 mc(G, "An old man ___ on the bench when we walked past the lake.", "was sitting|sit|sits|has sat", "Quá khứ tiếp diễn: việc đang diễn ra khi việc khác xen vào.", "when we walked past → was sitting.", ("Chủ ngữ số ít, câu ở quá khứ.", "Câu ở quá khứ.", "Không dùng hoàn thành ở đây."), "Một cụ già đang ngồi trên ghế khi chúng tôi đi ngang hồ."),
 mc(G, "___ only ten minutes to cycle to the stadium from here.", "It takes|It spends|We take|There takes", "It takes + thời gian + to V.", "It takes ten minutes to cycle.", ("spend cần chủ ngữ là người.", "Chủ ngữ phải là It.", "Không có There takes."), "Từ đây đạp xe đến sân vận động chỉ mất mười phút."),
 mc(G, "Mr. Phong isn't at school today, ___ he?", "is|isn't|does|was", "Câu phủ định → đuôi khẳng định.", "isn't → is he?", ("Câu đã phủ định.", "Động từ chính là be.", "Câu ở hiện tại."), "Hôm nay thầy Phong không ở trường, đúng không?"),
 mc(V, "This old coin is very ___. A museum wants to buy it for a lot of money.", "valuable|priceless|worthless|careful", "valuable: có giá trị, đắt tiền.", "Bảo tàng trả nhiều tiền → valuable.", ("Không dùng very với priceless (vô giá).", "worthless: vô giá trị.", "careful: cẩn thận."), "Đồng xu cổ này rất có giá trị. Một bảo tàng muốn mua với nhiều tiền.", ["valuable|ˈvæljuəbl|có giá trị"]),
 mc(G, "They live next door, ___ we hardly ever see them.", "yet|so|because|or", "yet: nhưng, vậy mà.", "Sống cạnh nhà mà hiếm khi gặp → yet.", ("so: vì vậy.", "because: vì.", "or: hoặc."), "Họ sống ngay cạnh nhà, vậy mà chúng tôi hiếm khi gặp họ."),
 mc(G, "If I ___ you, I would talk to the teacher about it.", "were|am|will be|have been", "Điều kiện loại 2: If I were you, would + V.", "would talk → were.", ("Loại 1 không đi với would ở đây.", "Sau if không dùng will.", "Loại 2 dùng quá khứ đơn."), "Nếu là bạn, mình sẽ nói với cô giáo về việc đó."),
 """• Would you mind V-ing. • how to V. • make sure. • Here you are. • It takes + thời gian. • isn't …, is he? • valuable. • yet. • If I were you.""")

verbs = (
 vb("We ___ (expect) to arrive before dark, but the road was blocked.", "expected || had expected", "Dự định trong quá khứ → quá khứ (hoàn thành).", "was blocked → expected.", "Chúng tôi dự kiến đến trước khi trời tối, nhưng đường bị chặn."),
 vb("This photo ___ (take) by my cousin last summer.", "was taken", "Bị động quá khứ đơn: was + V3.", "last summer; ảnh được chụp → was taken.", "Bức ảnh này do anh họ tôi chụp hè năm ngoái."),
 vb("I was really ___ (surprise) when they shouted “Happy birthday!”", "surprised", "Người cảm thấy → tính từ đuôi -ed.", "I was surprised.", "Tôi thật sự ngạc nhiên khi họ hô “Chúc mừng sinh nhật!”"),
 vb("He said he ___ (be) back in ten minutes.", "would be", "Câu gián tiếp: will → would.", "said → would be.", "Anh ấy nói mười phút nữa sẽ quay lại."),
 vb("Listen! Someone ___ (knock) at the door.", "{is|'s} knocking", "Listen! → hiện tại tiếp diễn.", "Đang gõ cửa → is knocking.", "Nghe kìa! Có ai đang gõ cửa."),
 """• expected. • was taken. • surprised. • said he would. • Listen! + is V-ing.""")

wfs = (
 fw("The doctor gave my mother some useful ___. (ADVISE)", "advice", "advise → advice (danh từ không đếm được): lời khuyên.", "useful + danh từ.", "Bác sĩ cho mẹ tôi vài lời khuyên hữu ích.", ["advice|ədˈvaɪs|lời khuyên"]),
 fw("My grandfather can remember his ___ in the mountains very well. (CHILD)", "childhood", "child → childhood: thời thơ ấu.", "his + danh từ.", "Ông tôi nhớ rất rõ thời thơ ấu ở vùng núi.", ["childhood|ˈtʃaɪldhʊd|thời thơ ấu"]),
 fw("The TV programme about whales was very ___. (INFORM)", "informative", "inform → informative: nhiều thông tin.", "very + tính từ.", "Chương trình ti-vi về cá voi rất bổ ích.", ["informative|ɪnˈfɔːmətɪv|nhiều thông tin"]),
 fw("There is a big ___ between city life and country life. (DIFFER)", "difference", "differ → difference: sự khác biệt.", "a big + danh từ số ít.", "Có sự khác biệt lớn giữa cuộc sống thành thị và nông thôn.", ["difference|ˈdɪfrəns|sự khác biệt"]),
 fw("The little boy waited ___ for his turn. (PATIENCE)", "patiently", "patience → patient → patiently: một cách kiên nhẫn.", "waited + trạng từ.", "Cậu bé kiên nhẫn đợi đến lượt mình.", ["patiently|ˈpeɪʃntli|một cách kiên nhẫn"]),
 """• advise (v) → advice (n). • child → childhood. • inform → informative. • differ → difference. • patience → patiently.""")

errors = (
 fix("It was [such cold] that the lake turned to ice.", "so cold", "so + tính từ + that.", "cold là tính từ → so cold.", "Trời lạnh đến mức hồ đóng băng."),
 fix("Neither my brother [or] my sister likes onions.", "nor", "neither … nor …: không … cũng không.", "Neither → nor.", "Cả anh trai và em gái tôi đều không thích hành."),
 fix("She has worked in this hospital [since] ten years.", "for", "for + khoảng thời gian.", "ten years → for.", "Cô ấy đã làm ở bệnh viện này mười năm."),
 fix("I don't know where [is the post office].", "the post office is", "Câu hỏi gián tiếp không đảo ngữ.", "where + S + V.", "Tôi không biết bưu điện ở đâu."),
 fix("Tuan enjoys [to play] table tennis after school.", "playing", "enjoy + V-ing.", "enjoys → playing.", "Tuấn thích chơi bóng bàn sau giờ học."),
 """• so + adj + that. • neither … nor. • for + khoảng thời gian. • where + S + V. • enjoy V-ing.""")

preps = (
 pp("My mother is very good ___ making spring rolls.", "at", "good at: giỏi về.", "good + at + V-ing.", "Mẹ tôi làm nem rất giỏi."),
 pp("The students are waiting ___ the results of the exam.", "for", "wait for: chờ.", "waiting + for.", "Học sinh đang chờ kết quả bài thi."),
 pp("She was born ___ the third of June.", "on", "on + ngày.", "the third of June → on.", "Cô ấy sinh ngày mồng ba tháng Sáu."),
 pp("There's a small bridge ___ the two villages.", "between", "between: giữa hai.", "two villages → between.", "Có một cây cầu nhỏ giữa hai ngôi làng."),
 pp("Don't throw rubbish ___ the river.", "into|in", "throw into: ném xuống, vào.", "throw … into.", "Đừng vứt rác xuống sông."),
 """• good at • wait for • on + ngày • between two • throw into""")

cl = ("""My aunt runs a small bookshop in a quiet street. It opened twenty years ago, and some of her first customers still come {1} week. The shop is not large, but it is full {2} surprises. Behind the tall shelves there is a little room with a sofa, a lamp and a sleepy cat. Anybody can sit there and read without {3} anything.

Last year a big store opened in the next street, and my aunt was worried. {4}, her customers did not leave her. They told her that a computer could sell them a book, but it could not tell them {5} book would make them laugh.""", [
 ("every|each",  "every + danh từ số ít: mỗi.", "come every week: đến mỗi tuần."),
 ("of", "full of: đầy.", "full + of."),
 ("buying|purchasing", "without + V-ing.", "đọc mà không cần mua gì."),
 ("However|But|Still|Nevertheless|Fortunately|Luckily|Happily", "However,: tuy nhiên.", "Dì lo lắng, tuy nhiên khách không bỏ dì."),
 ("which|what", "which + danh từ: cuốn nào.", "tell them which book."),
], """• every week. • full of. • without + V-ing. • However,. • which book.""",
"""Dì tôi mở một hiệu sách nhỏ trên con phố yên tĩnh. Hiệu sách mở cách đây hai mươi năm, và vài khách đầu tiên vẫn đến {1} mỗi tuần. Cửa hàng không rộng nhưng đầy {2} những điều bất ngờ. Sau những giá sách cao có một căn phòng nhỏ với ghế sofa, chiếc đèn và một chú mèo ngái ngủ. Ai cũng có thể ngồi đó đọc mà không cần {3} mua gì.

Năm ngoái một cửa hàng lớn mở ở phố bên cạnh, và dì tôi lo lắng. {4} Tuy nhiên, khách hàng không bỏ dì. Họ nói rằng máy tính có thể bán cho họ một cuốn sách, nhưng không thể cho họ biết {5} cuốn sách nào sẽ làm họ cười.""")

reading = ("""Honey bees are among the most hard-working animals on earth. In summer a worker bee lives for only about six weeks, and in that time she makes just a small part of one teaspoon of honey. To fill one jar, thousands of bees must visit around two million flowers.

Each bee has a job, and the job changes as she gets older. Young bees clean the home and feed the babies. Later they build new rooms and guard the door. Only the oldest workers fly out to look for food.

When a bee finds a good place, she returns and dances. The direction of the dance shows the others where to fly, and the length of the dance shows how far away the flowers are. No other insect gives directions so clearly.

Bees do more than make honey. As they move from flower to flower, they help apples, pumpkins, coffee and many other plants to produce fruit. In some countries the number of bees is falling because of farm chemicals and lost forests. People who love bees advise us to plant flowers, even in a box on the balcony.""", [
 ask("How long does a worker bee live in summer?", "About a month and a half|About six months|Two years|Only a few days", "Đổi six weeks ra tháng.", "Đoạn 1: only about six weeks.", ("Bài nói sáu tuần, không phải sáu tháng.", "two million là số hoa.", "Bài nói khoảng sáu tuần."), "Mùa hè ong thợ sống bao lâu? – Khoảng một tháng rưỡi."),
 ask("Which bees look for food?", "The oldest workers|The youngest workers|The bees that clean|All the bees in the home", "Tìm Only the oldest workers ở đoạn 2.", "Đoạn 2: Only the oldest workers fly out.", ("Ong non dọn tổ và cho ong con ăn.", "Đó là ong non.", "Chỉ ong già nhất."), "Ong nào đi kiếm ăn? – Những ong thợ già nhất."),
 ask("What does the length of the dance tell the other bees?", "The distance to the flowers|The colour of the flowers|The number of flowers|The way to fly home", "Tìm the length of the dance ở đoạn 3.", "Đoạn 3: shows how far away the flowers are.", ("Bài không nói về màu.", "Bài không nói về số lượng.", "Điệu nhảy chỉ đường đến hoa."), "Độ dài điệu nhảy cho biết gì? – Khoảng cách đến hoa."),
 ask("How do bees help farmers?", "They help plants to produce fruit.|They eat farm chemicals.|They keep other insects away.|They carry water to the fields.", "Tìm fruit ở đoạn 4.", "Đoạn 4: help apples, pumpkins, coffee … to produce fruit.", ("Thuốc hóa học làm hại ong.", "Bài không nói vậy.", "Bài không nói vậy."), "Ong giúp nông dân thế nào? – Giúp cây ra quả."),
 ask("What does the writer suggest that readers can do?", "Grow flowers at home|Keep bees on the balcony|Stop eating honey|Cut down old trees", "Đọc câu cuối bài.", "plant flowers, even in a box on the balcony.", ("Ban công để trồng hoa, không phải nuôi ong.", "Bài không nói vậy.", "Mất rừng làm ong giảm."), "Người viết gợi ý người đọc làm gì? – Trồng hoa ở nhà."),
], """Bài đọc giới thiệu công việc, điệu nhảy và vai trò của ong mật.""",
"""Ong mật là một trong những loài vật chăm chỉ nhất trên trái đất. Mùa hè một con ong thợ chỉ sống khoảng sáu tuần, và trong thời gian đó nó chỉ làm ra một phần nhỏ của một thìa cà phê mật. Để đầy một lọ, hàng nghìn con ong phải ghé khoảng hai triệu bông hoa.

Mỗi con ong có một việc, và công việc thay đổi khi nó lớn lên. Ong non dọn tổ và cho ong con ăn. Sau đó chúng xây phòng mới và canh cửa. Chỉ những ong thợ già nhất mới bay ra ngoài tìm thức ăn.

Khi một con ong tìm được chỗ tốt, nó quay về và nhảy múa. Hướng của điệu nhảy chỉ cho các con khác biết bay đi đâu, và độ dài điệu nhảy cho biết hoa ở cách bao xa. Không loài côn trùng nào khác chỉ đường rõ ràng đến thế.

Ong không chỉ làm mật. Khi di chuyển từ hoa này sang hoa khác, chúng giúp táo, bí ngô, cà phê và nhiều cây khác ra quả. Ở một số nước, số lượng ong đang giảm vì hóa chất nông nghiệp và mất rừng. Những người yêu ong khuyên chúng ta trồng hoa, dù chỉ trong một chiếc hộp ở ban công.""")

rws = (
 rw("My father can't drive a bus.", "My father doesn't know", "how to drive a bus", "can't = don't know how to V.", "can't drive → doesn't know how to drive.", "Bố tôi không biết lái xe buýt."),
 rw("Although it was foggy, the plane landed safely.", "In spite of", "the fog, the plane landed safely || the foggy weather, the plane landed safely || the fact that it was foggy, the plane landed safely", "Although + mệnh đề = In spite of + danh từ.", "it was foggy → the fog.", "Dù có sương mù, máy bay vẫn hạ cánh an toàn."),
 rw("Hung is 1.6 metres tall. Nam is 1.6 metres tall, too.", "Hung is", "{as tall as|the same height as} Nam", "So sánh bằng: as + adj + as.", "Hai bạn cao bằng nhau.", "Hùng cao bằng Nam."),
 rw("Someone stole my bicycle last night.", "My bicycle", "was stolen last night", "Bị động quá khứ đơn: was + V3.", "stole → was stolen.", "Tối qua xe đạp của tôi bị lấy trộm."),
 rw("What a pity I don't have a map!", "I wish", "I had a map || that I had a map", "wish + quá khứ đơn: ước trái hiện tại.", "don't have → had.", "Ước gì tôi có bản đồ."),
 """• know how to V. • In spite of + N. • as tall as. • was stolen. • I wish + quá khứ đơn.""")

cues = (
 cu("My parents / always / encourage / me / read / books.", "My parents always {encourage|encouraged} me to read books", "encourage sb to V.", "encourage me to read.", "Bố mẹ luôn khuyến khích tôi đọc sách."),
 cu("The film / so boring / we / leave / before / it / end.", "The film was so boring that we left before it ended || The film was so boring we left before it ended", "so + adj + that; quá khứ đơn.", "was so boring that we left.", "Bộ phim chán đến mức chúng tôi về trước khi hết."),
 cu("There / be / fewer cars / this street / ten years ago.", "There were fewer cars {in|on} this street ten years ago", "There were + danh từ số nhiều; ago → quá khứ.", "ten years ago → were.", "Mười năm trước con phố này ít ô tô hơn."),
 cu("Lan / be / interested / learn / play / guitar.", "Lan {is|was} interested in learning {how to|to} play the guitar || Lan {is|was} interested in learning {how to|to} play guitar", "interested in + V-ing; learn to V; play the + nhạc cụ.", "interested in learning to play the guitar.", "Lan thích học chơi đàn ghi-ta."),
 cu("You / should / spend / less time / play / computer games.", "You should spend less time playing computer games", "spend time + V-ing.", "spend less time playing.", "Bạn nên dành ít thời gian chơi điện tử hơn."),
 """• encourage sb to V. • so … that. • There were … ago. • interested in V-ing. • spend time V-ing.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
