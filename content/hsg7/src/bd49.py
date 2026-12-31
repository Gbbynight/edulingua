from kit7 import *

mcq = (
 mc(G, "I hate ___ at when I make a mistake.", "being laughed|laughing|to laugh|be laughed", "hate + being V3 (bị động).", "bị cười nhạo → being laughed at.", ("Mang nghĩa chủ động.", "Mang nghĩa chủ động.", "Sai dạng."), "Tôi ghét bị cười khi mắc lỗi."),
 mc(G, "I'd rather you ___ your boots outside. They're covered in mud.", "left|leave|to leave|leaving", "would rather + S + quá khứ đơn.", "'d rather you left.", ("Cần quá khứ đơn.", "Sai cấu trúc.", "Sai cấu trúc."), "Mẹ muốn con để ủng ngoài cửa. Chúng dính đầy bùn."),
 mc(V, "My uncle's son is my ___.", "cousin|nephew|brother|grandson", "cousin: anh, chị, em họ.", "Con trai của chú → anh em họ.", ("nephew: cháu trai (con anh chị em).", "brother: anh em ruột.", "grandson: cháu trai của ông bà."), "Con trai của chú là anh em họ của tôi."),
 mc(V, "Mr. Lam has a great ___ of humour. His lessons are always fun.", "sense|feeling|taste|mind", "sense of humour: khiếu hài hước.", "Cụm sense of humour.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Thầy Lâm rất có khiếu hài hước. Giờ học của thầy luôn vui."),
 mc(V, "These children have no parents, so they live in an ___.", "orphanage|office|airport|exhibition", "orphanage: trại trẻ mồ côi.", "Không có cha mẹ → orphanage.", ("office: văn phòng.", "airport: sân bay.", "exhibition: triển lãm."), "Các em này không có cha mẹ nên sống ở trại trẻ mồ côi.", ["orphanage|ˈɔːfənɪdʒ|trại trẻ mồ côi"]),
 mc(G, "It took me a month to get used ___ on the left.", "to driving|to drive|driving|drive", "get used to + V-ing: quen dần.", "used to driving.", ("Phải là to + V-ing.", "Thiếu to.", "Thiếu to và -ing."), "Tôi mất một tháng để quen lái xe bên trái."),
 mc(V, "Be careful! You might ___ over that box and hurt yourself.", "fall|get|look|hand", "fall over: vấp ngã.", "fall over the box.", ("get over: vượt qua.", "look over: xem qua.", "hand over: giao nộp."), "Cẩn thận! Bạn có thể vấp cái hộp mà bị đau."),
 mc(G, "They live in a ___ building near the river.", "five-storey|five-storeys|fives-storey|fifth-storeys", "Số đếm + N số ít làm tính từ.", "a five-storey building.", ("Danh từ không thêm s.", "Số không thêm s.", "Dùng số đếm, danh từ số ít."), "Họ sống trong tòa nhà năm tầng gần sông."),
 mc(G, "Dad helped me ___ the wheel of my bike.", "mend|mending|mended|mends", "help sb (to) V.", "helped me mend.", ("Cần V hoặc to V.", "Cần V hoặc to V.", "Cần V hoặc to V."), "Bố giúp tôi sửa bánh xe đạp."),
 mc(C, "“I'm sorry I broke your cup.” – “___”", "Never mind. It was an old one.|You're welcome.|Yes, please.|The same to you.", "Never mind: không sao.", "Đáp lời xin lỗi.", ("Đáp lời cảm ơn.", "Nhận lời mời.", "Đáp lời chúc."), "“Xin lỗi, mình làm vỡ cốc của bạn.” – “Không sao. Cốc cũ mà.”"),
 """• hate being V3. • would rather you + quá khứ. • cousin. • sense of humour. • orphanage. • get used to V-ing. • fall over. • five-storey. • help sb V. • Never mind.""")

verbs = (
 vb("The telephone rang while we ___ (have) dinner.", "were having", "while + quá khứ tiếp diễn.", "rang → were having.", "Điện thoại reo khi chúng tôi đang ăn tối."),
 vb("That school ___ (found) in 1925 by a French doctor.", "was founded", "found – founded: thành lập; bị động quá khứ.", "in 1925 → was founded.", "Ngôi trường đó do một bác sĩ người Pháp thành lập năm 1925."),
 vb("I look forward to ___ (hear) from you soon.", "hearing", "look forward to + V-ing.", "to → hearing.", "Mong sớm nhận được tin bạn."),
 vb("Look! That boy ___ (climb) up the flagpole!", "is climbing", "Look! → hiện tại tiếp diễn.", "is climbing.", "Nhìn kìa! Cậu bé kia đang trèo cột cờ!"),
 vb("My mother wishes she ___ (have) more time to read.", "had", "wish + quá khứ đơn.", "wishes → had.", "Mẹ tôi ước có nhiều thời gian đọc sách hơn."),
 """• were having. • was founded. • look forward to V-ing. • Look! + tiếp diễn. • wish + quá khứ.""")

wfs = (
 fw("Which team won the flower-___ contest? (ARRANGE)", "arranging|arrangement", "N + V-ing: flower-arranging: cắm hoa.", "flower-arranging contest.", "Đội nào thắng cuộc thi cắm hoa?", ["flower-arranging|ˈflaʊə əˌreɪndʒɪŋ|cắm hoa"]),
 fw("He passed the driving test without any ___. (DIFFICULT)", "difficulty", "difficult → difficulty: khó khăn.", "without any + danh từ.", "Anh ấy thi đỗ lái xe mà không gặp khó khăn nào.", ["difficulty|ˈdɪfɪkəlti|khó khăn"]),
 fw("The shoes looked nice, but they were very ___. (EXPENSE)", "expensive", "expense → expensive: đắt.", "very + tính từ.", "Đôi giày trông đẹp nhưng rất đắt.", ["expensive|ɪkˈspensɪv|đắt"]),
 fw("The two friends had a serious ___ about money. (DISCUSS)", "discussion", "discuss → discussion: cuộc thảo luận.", "a serious + danh từ.", "Hai người bạn thảo luận nghiêm túc về tiền bạc.", ["discussion|dɪˈskʌʃn|cuộc thảo luận"]),
 fw("It is ___ to park in front of a hospital gate. (LEGAL)", "illegal", "legal → illegal: trái luật.", "Đỗ chắn cổng bệnh viện → nghĩa phủ định.", "Đỗ xe trước cổng bệnh viện là trái luật.", ["illegal|ɪˈliːɡl|trái luật"]),
 """• flower-arranging. • difficulty. • expensive. • discussion. • illegal.""")

errors = (
 fix("The bookcase [broke] by two boys last night.", "was broken", "Bị động quá khứ đơn.", "broke by → was broken by.", "Tối qua giá sách bị hai cậu bé làm hỏng."),
 fix("She can [to play] three musical instruments.", "play", "can + V.", "to play → play.", "Cô ấy chơi được ba nhạc cụ."),
 fix("We haven't got [many] time before the bus leaves.", "much", "time không đếm được → much.", "many → much.", "Chúng ta không còn nhiều thời gian trước khi xe chạy."),
 fix("When I [am] a child, I lived in a small fishing village.", "was", "Quá khứ đơn: was.", "lived → was.", "Hồi nhỏ tôi sống ở một làng chài nhỏ."),
 fix("Tokyo is one of the most crowded [city] in the world.", "cities", "one of + so sánh nhất + N số nhiều.", "city → cities.", "Tokyo là một trong những thành phố đông đúc nhất thế giới."),
 """• was broken by. • can V. • not much time. • When I was a child. • one of … cities.""")

preps = (
 pp("Mum cut the melon ___ eight pieces.", "into", "cut into: cắt thành.", "cut into eight pieces.", "Mẹ cắt quả dưa thành tám miếng."),
 pp("Rice is grown in fields that are full of water ___ part of the year.", "for|during", "for + khoảng thời gian.", "for part of the year.", "Lúa trồng ở ruộng ngập nước một phần trong năm."),
 pp("Put your coat on, or you will shiver ___ cold.", "with|from", "shiver with cold: run vì lạnh.", "shiver + with.", "Mặc áo khoác vào, không thì con sẽ run vì lạnh."),
 pp("The bank is just ___ the corner. You can walk there.", "around|round", "around the corner: ngay gần đây.", "Cụm around the corner.", "Ngân hàng ở ngay góc phố. Bạn đi bộ đến được."),
 pp("I agree ___ you that the first song was better.", "with", "agree with sb.", "agree with you.", "Mình đồng ý với bạn là bài đầu hay hơn."),
 """• cut into • for part of the year • shiver with cold • around the corner • agree with""")

cl = ("""Two hundred years ago a man called John Chapman walked across America with no shoes and a cooking pot on his head. Children laughed at him, but farmers were pleased to see him, because he {1} them apple trees.

Every autumn he collected seeds from places where people made apple juice. They gave him the seeds for {2}. Then he went west, found a good piece of land near a river, put a fence round it and planted the seeds. {3} he came back a few years later, he sold the young trees for a few cents each. If a family had no money, he took old clothes instead.

He never carried a gun, {4} though there were bears and wolves in the forests. He slept outdoors and learnt several Native American languages, so he had friends everywhere.

People gave him the name Johnny Appleseed. He walked for nearly fifty years, and it is said that some of his trees {5} still alive today.""", [
 ("brought|bought|broken|built", "bring – brought: mang đến.", "brought them apple trees.", ("buy – bought: mua.", "break: làm vỡ.", "build: xây.")),
 ("nothing|anything|something|everything", "for nothing: miễn phí.", "gave him the seeds for nothing.", ("Sai cụm.", "Sai cụm.", "Sai cụm.")),
 ("When|While|Unless|Although", "When: khi.", "When he came back a few years later.", ("While + tiếp diễn.", "Sai nghĩa.", "Sai nghĩa.")),
 ("even|ever|as|however", "even though: mặc dù.", "Cụm even though.", ("Sai cụm.", "as though: như thể.", "Sai cụm.")),
 ("are|is|was|been", "some of his trees → số nhiều; today → hiện tại.", "some … are still alive.", ("Chủ ngữ số nhiều.", "today → hiện tại, số nhiều.", "Thiếu have.")),
], """• brought. • for nothing. • When. • even though. • some of … are.""",
"""Hai trăm năm trước, một người tên John Chapman đi bộ khắp nước Mỹ, chân không giày và đầu đội cái nồi. Trẻ con cười ông, nhưng nông dân vui khi gặp, vì ông {1} mang cây táo đến cho họ.

Mùa thu nào ông cũng nhặt hạt ở những nơi người ta làm nước táo. Họ cho ông hạt {2} không lấy tiền. Rồi ông đi về phía tây, tìm mảnh đất tốt gần sông, rào lại và gieo hạt. {3} Khi quay lại vài năm sau, ông bán cây non mỗi cây vài xu. Nếu gia đình nào không có tiền, ông nhận quần áo cũ thay vào.

Ông không bao giờ mang súng, {4} mặc dù trong rừng có gấu và sói. Ông ngủ ngoài trời và học được vài thứ tiếng của người bản địa châu Mỹ, nên đâu đâu ông cũng có bạn.

Người ta đặt tên ông là Johnny Hạt Táo. Ông đi gần năm mươi năm, và người ta nói vài cây của ông {5} vẫn còn sống đến nay.""")

reading = ("""Nobody knows who built the first maze, but people have enjoyed getting lost for thousands of years. In old stories a maze was a dangerous place with a monster in the middle. Today it is a game.

The most famous hedge maze in the world is at Hampton Court Palace near London. It was planted around 1700 for King William the Third. The hedges are more than two metres high, so visitors cannot see over them. Most people need about twenty minutes to reach the centre, but some take much longer. In a funny English novel of 1889, a man called Harris says that the maze is very simple. He takes twenty people in with him, and all of them have to be rescued by a keeper!

There is a well-known trick. Put your right hand on the hedge and never take it off as you walk. It may take a long time, but in many mazes you will find the way out. It does not work in every maze, because some clever designers put “islands” of hedge in the middle.

Every summer farmers in many countries cut mazes in their fields of corn. From the air you can see that the paths make a picture, such as a dragon or a face. After the harvest the maze is gone, and next year there will be a new one.""", [
 ask("How were mazes different in old stories?", "They were frightening.|They were much smaller.|They were made of corn.|They were in palaces.", "Tìm dangerous place.", "a dangerous place with a monster in the middle.", ("Bài không nói vậy.", "Mê cung ngô là ngày nay.", "Bài không nói vậy."), "Trong truyện xưa mê cung khác thế nào? – Chúng đáng sợ."),
 ask("Why can't visitors see the way at Hampton Court?", "The hedges are too tall.|It is too dark.|There are too many people.|The paths are covered.", "Tìm more than two metres high.", "so visitors cannot see over them.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao khách ở Hampton Court không thấy đường? – Hàng rào quá cao."),
 ask("What is funny about Harris?", "He was sure of the way but got lost.|He was afraid of the maze.|He worked as a keeper.|He slept in the maze.", "Đọc cuối đoạn 2.", "says that the maze is very simple … have to be rescued.", ("Ông tự tin.", "Người trông vườn là người cứu.", "Bài không nói vậy."), "Harris có gì buồn cười? – Ông chắc chắn biết đường mà lại lạc."),
 ask("When does the right-hand trick fail?", "When some hedges are not joined to the others|When the hedges are high|When you walk slowly|When the maze is old", "Tìm “islands” of hedge.", "some clever designers put “islands” of hedge in the middle.", ("Bài không nói vậy.", "Có thể lâu nhưng vẫn ra.", "Bài không nói vậy."), "Khi nào mẹo tay phải không hiệu quả? – Khi có hàng rào tách rời các hàng khác."),
 ask("What is true about corn mazes?", "They last for only one season.|They are planted for kings.|You cannot see them from a plane.|They all look like dragons.", "Đọc đoạn cuối.", "After the harvest the maze is gone.", ("Đó là mê cung ở Hampton Court.", "Nhìn từ trên cao thấy thành hình.", "Rồng chỉ là một ví dụ."), "Điều nào đúng về mê cung ngô? – Chỉ tồn tại một mùa."),
], """Bài đọc về các mê cung.""",
"""Không ai biết ai làm ra mê cung đầu tiên, nhưng con người đã thích thú với việc đi lạc hàng nghìn năm nay. Trong truyện xưa, mê cung là nơi nguy hiểm có quái vật ở giữa. Ngày nay nó là trò chơi.

Mê cung hàng rào cây nổi tiếng nhất thế giới ở Cung điện Hampton Court gần London. Nó được trồng khoảng năm 1700 cho vua William Đệ Tam. Hàng rào cao hơn hai mét nên khách không nhìn qua được. Hầu hết mọi người cần khoảng hai mươi phút để đến giữa, nhưng có người lâu hơn nhiều. Trong một tiểu thuyết hài của Anh năm 1889, một người tên Harris nói mê cung rất đơn giản. Ông dẫn hai mươi người vào cùng, và tất cả phải nhờ người trông vườn giải cứu!

Có một mẹo nổi tiếng. Đặt tay phải lên hàng rào và không bao giờ nhấc ra khi đi. Có thể mất nhiều thời gian, nhưng ở nhiều mê cung bạn sẽ tìm được lối ra. Mẹo này không hiệu quả ở mọi mê cung, vì vài nhà thiết kế khôn khéo đặt những “hòn đảo” hàng rào ở giữa.

Mỗi mùa hè nông dân ở nhiều nước cắt mê cung trên ruộng ngô. Từ trên cao bạn có thể thấy các lối đi tạo thành hình, chẳng hạn con rồng hoặc khuôn mặt. Sau vụ thu hoạch mê cung biến mất, và năm sau sẽ có cái mới.""")

rws = (
 rw("The boy stopped crying when he saw the clown.", "The boy didn't stop", "crying until he saw the clown", "not … until: mãi đến khi.", "→ didn't stop crying until.", "Cậu bé mãi đến khi thấy chú hề mới nín khóc."),
 rw("My brother is a good chess player.", "My brother plays", "chess well", "good player → plays well.", "good → well.", "Anh tôi chơi cờ giỏi."),
 rw("Our class has twenty boys and fifteen girls.", "There", "are twenty boys and fifteen girls in our class", "have = There are.", "→ There are … in our class.", "Lớp tôi có hai mươi nam và mười lăm nữ."),
 rw("They have painted all the classrooms.", "All the classrooms", "have been painted", "Bị động hiện tại hoàn thành.", "have painted → have been painted.", "Tất cả phòng học đã được sơn."),
 rw("“Can you swim?” the captain asked Duy.", "The captain asked Duy", "{if|whether} he could swim", "Gián tiếp: if + S + could.", "Can you → if he could.", "Thuyền trưởng hỏi Duy có biết bơi không."),
 """• not … until. • play well. • There are. • have been painted. • asked if he could.""")

cues = (
 cu("I / rather / you / not / smoke / in here.", "I'd rather you {did not|didn't} smoke in here || I would rather you {did not|didn't} smoke in here", "would rather + S + quá khứ đơn.", "'d rather you didn't smoke.", "Tôi mong bạn đừng hút thuốc ở đây."),
 cu("Our school / build / beside / a lake / ten years ago.", "Our school was built beside a lake ten years ago", "Bị động quá khứ đơn.", "was built beside.", "Trường tôi được xây cạnh hồ mười năm trước."),
 cu("The film / make / me / think / about / my grandparents.", "The film made me think about my grandparents || The film makes me think about my grandparents", "make sb + V.", "made me think about.", "Bộ phim làm tôi nghĩ về ông bà."),
 cu("She / fall / down / the stairs / and / break / her arm / yesterday.", "She fell down the stairs and broke her arm yesterday", "Quá khứ đơn: fell, broke.", "fell down … broke.", "Hôm qua cô ấy ngã cầu thang và gãy tay."),
 cu("Is / there / anything / I / can / do / help / you?", "Is there anything {|that }I can do to help you", "to V chỉ mục đích.", "anything I can do to help.", "Mình có thể làm gì để giúp bạn không?"),
 """• would rather you + quá khứ. • was built. • make sb V. • fell … broke. • anything I can do to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
