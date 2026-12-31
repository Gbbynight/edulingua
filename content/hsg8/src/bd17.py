from kit8 import *

mcq = (
 mc(G, "The two kittens looked at ___ in the mirror and jumped.", "themselves|itself|them|ourselves", "Đại từ phản thân của they: themselves.", "two kittens → themselves.", ("Dùng cho số ít.", "them: chỉ con khác.", "Dùng cho we."), "Hai chú mèo con soi gương thấy mình và nhảy dựng lên."),
 mc(G, "Which is ___ for your bones, milk or orange juice?", "better|best|good|well", "So sánh hai thứ → so sánh hơn.", "milk or orange juice → better.", ("Dùng cho từ ba thứ.", "Cần so sánh hơn.", "well là trạng từ."), "Sữa hay nước cam tốt cho xương hơn?"),
 mc(G, "The police haven't found the jewels ___ from the museum.", "stolen|stole|stealing|were stolen", "Rút gọn bị động: V3.", "jewels (which were) stolen.", ("Quá khứ đơn.", "Nghĩa chủ động.", "Thừa were."), "Cảnh sát chưa tìm được số nữ trang bị trộm từ bảo tàng."),
 mc(G, "The smaller the room is, the ___ furniture it needs.", "less|fewer|least|smaller", "furniture không đếm được → less.", "the less furniture.", ("fewer + đếm được.", "Cần so sánh hơn.", "Không dùng cho số lượng."), "Phòng càng nhỏ càng cần ít đồ đạc."),
 mc(G, "Nguyen Du, ___ poems are known all over the world, was born in Thang Long.", "whose|who|which|that", "whose + danh từ: của người đó.", "whose poems.", ("who + động từ.", "Chỉ vật.", "Không dùng sau dấu phẩy."), "Nguyễn Du, người có những vần thơ nổi tiếng khắp thế giới, sinh ở Thăng Long."),
 mc(G, "It took him months to get ___ living in the new town.", "used to|use to|using to|used", "get used to + V-ing: quen dần với.", "get used to living.", ("Thiếu d.", "Sai dạng.", "Thiếu to."), "Anh ấy mất nhiều tháng để quen sống ở thị trấn mới."),
 mc(G, "They live in a ___ house near the lake.", "nice old stone|stone nice old|old nice stone|nice stone old", "Trật tự: ý kiến – tuổi – chất liệu.", "nice – old – stone.", ("Sai trật tự.", "Sai trật tự.", "Sai trật tự."), "Họ sống trong ngôi nhà đá cổ xinh xắn gần hồ."),
 mc(G, "“Nghi doesn't like durian.” – “___ does Vy.”", "Neither|So|Either|Too", "Neither + trợ động từ + S: cũng không.", "doesn't → Neither does.", ("Dùng cho câu khẳng định.", "either đứng cuối câu.", "too đứng cuối câu."), "“Nghi không thích sầu riêng.” – “Vy cũng không.”"),
 mc(G, "Ken doesn't work here ___. He left six months ago.", "any longer|no longer|still|already", "not … any longer: không còn nữa.", "doesn't … any longer.", ("no longer đi với động từ khẳng định.", "still: vẫn.", "already: đã."), "Ken không còn làm ở đây nữa. Anh ấy nghỉ sáu tháng trước."),
 mc(C, "“I was just about ___ when you rang.” – “Really? What a coincidence!”", "to call you|calling you|call you|called you", "be about to V: sắp sửa.", "about to call.", ("Cần to V.", "Thiếu to.", "Cần to V."), "“Mình vừa định gọi cho bạn thì bạn gọi.” – “Thật à? Trùng hợp ghê!”"),
 """• themselves. • better khi so sánh hai thứ. • V3 rút gọn. • the less furniture. • whose. • get used to V-ing. • Neither does. • not any longer. • be about to V.""")

verbs = (
 vb("Hardly ___ she (sit) down when somebody knocked at the door.".replace("___ she (sit)", "had she ___ (sit)"), "sat", "Hardly had S V3 when.", "sit – sat – sat.", "Cô ấy vừa ngồi xuống thì có người gõ cửa."),
 vb("“War and Peace” is the longest book I ___ ever ___ (read).".replace("I ___ ever ___", "I have ever ___"), "read", "the longest … have ever + V3.", "read – read – read.", "“Chiến tranh và hòa bình” là cuốn sách dài nhất tôi từng đọc."),
 vb("He is known ___ (be) a very kind doctor.", "to be || to have been", "be known + to V.", "is known to be.", "Ông được biết đến là một bác sĩ rất tử tế."),
 vb("Would you mind ___ (give) me a ring tonight?", "giving", "mind + V-ing.", "mind giving.", "Tối nay bạn gọi điện cho mình được không?"),
 vb("They bought the house in May, and they ___ (repair) it ever since.", "have been repairing || have repaired", "ever since → hiện tại hoàn thành (tiếp diễn).", "ever since → have been repairing.", "Họ mua nhà hồi tháng Năm và sửa từ đó đến giờ."),
 """• Hardly had S V3. • the longest … ever read. • be known to V. • mind V-ing. • ever since + hoàn thành.""")

wfs = (
 fw("Viet Nam joined the ___ of Southeast Asian Nations in 1995. (ASSOCIATE)", "Association", "associate → association: hiệp hội.", "the + danh từ + of.", "Việt Nam gia nhập Hiệp hội các quốc gia Đông Nam Á năm 1995.", ["association|əˌsəʊsiˈeɪʃn|hiệp hội"]),
 fw("My sister has a vivid ___ of her first day at school. (REMEMBER)", "memory|remembrance", "remember → memory: kí ức.", "a vivid + danh từ.", "Chị tôi nhớ rất rõ ngày đầu đi học.", ["vivid|ˈvɪvɪd|sống động"]),
 fw("The ___ of the storm surprised everybody. (STRONG)", "strength", "strong → strength: sức mạnh.", "The + danh từ + of.", "Sức mạnh của cơn bão làm ai cũng ngạc nhiên.", ["strength|streŋθ|sức mạnh"]),
 fw("Please don't be so ___! The bus will come soon. (PATIENT)", "impatient", "patient → impatient: thiếu kiên nhẫn.", "Xe sắp đến → đừng sốt ruột.", "Đừng sốt ruột thế! Xe sắp đến rồi.", ["impatient|ɪmˈpeɪʃnt|thiếu kiên nhẫn"]),
 fw("The house was in very bad ___ when we bought it. (CONDITIONAL)", "condition", "conditional → condition: tình trạng.", "in bad condition.", "Khi chúng tôi mua, ngôi nhà ở tình trạng rất tệ.", ["condition|kənˈdɪʃn|tình trạng"]),
 """• association. • memory. • strength. • impatient. • condition.""")

errors = (
 fix("It's a [five-storeys] building.", "five-storey|five-story", "Tính từ ghép không thêm s.", "five-storeys → five-storey.", "Đó là tòa nhà năm tầng."),
 fix("I was the last person [heard] about the accident.", "to hear|who heard|that heard", "the last + N + to V.", "heard → to hear.", "Tôi là người cuối cùng nghe tin về vụ tai nạn."),
 fix("The police prevented us [to get] any nearer.", "from getting|getting", "prevent sb from V-ing.", "to get → from getting.", "Cảnh sát ngăn chúng tôi đến gần hơn."),
 fix("I would rather you [tell] me the truth yesterday.", "had told", "would rather + S + quá khứ hoàn thành (việc đã qua).", "yesterday → had told.", "Giá mà hôm qua bạn nói thật với mình."),
 fix("This soup [is tasting] delicious.", "tastes", "taste chỉ vị không dùng tiếp diễn.", "is tasting → tastes.", "Món canh này ngon tuyệt."),
 """• five-storey. • the last person to V. • prevent from. • would rather S had V3. • tastes.""")

preps = (
 pp("He prefers Vietnamese food ___ French food.", "to|over", "prefer A to B.", "prefers … to.", "Anh ấy thích món Việt hơn món Pháp."),
 pp("She is allergic ___ cats, so she can't have one at home.", "to", "allergic to: dị ứng với.", "allergic + to.", "Cô ấy dị ứng với mèo nên không nuôi được."),
 pp("The museum is open every day except ___ Mondays.", "on|for", "except on + ngày.", "except on Mondays.", "Bảo tàng mở cửa hằng ngày trừ thứ Hai."),
 pp("The children were divided ___ four groups.", "into", "divide into: chia thành.", "divided + into.", "Bọn trẻ được chia thành bốn nhóm."),
 pp("Sorry, but I can't put up ___ this noise any longer!", "with", "put up with: chịu đựng.", "put up + with.", "Xin lỗi, tôi không chịu nổi tiếng ồn này nữa!"),
 """• prefer A to B. • allergic to. • except on. • divide into. • put up with.""")

cl = ("""Every spring thousands of toads in England leave the woods and walk back to the pond where they were born. Many of them have to cross busy roads, and cars used to kill about twenty tonnes of toads {1} year.

In a village called Charlcombe, people decided to do something about it. For six weeks in February and March the council closes the road, and a group of volunteers goes out every evening with torches and buckets. They pick up the toads one by one and {2} them to the other side.

“People think that we are {3},” says Helen, who has done this for ten years. “But last winter fifty of us saved more than four thousand animals, and only six were killed.”

Toads are worth saving. A single toad can eat up to a hundred insects a night, so farmers do not need so {4} poison in their fields. And there is something else. On those cold, wet evenings neighbours who had never spoken to {5} other became friends.""", [
 ("each|many|two|several", "each year: mỗi năm.", "twenty tonnes each year.", ("many + số nhiều.", "two + số nhiều.", "several + số nhiều.")),
 ("carry|throw|follow|drive", "carry: mang.", "Nhặt lên rồi mang sang.", ("throw: ném.", "follow: theo sau.", "drive: lái xe chở.")),
 ("crazy|crazily|craziness|craze", "be + tính từ.", "we are crazy.", ("crazily là trạng từ.", "craziness là danh từ.", "craze là danh từ.")),
 ("much|many|lots|few", "so much + không đếm được.", "so much poison.", ("many + đếm được.", "lots of.", "few + đếm được.")),
 ("each|one|every|another", "each other: lẫn nhau.", "spoken to each other.", ("one another.", "Sai cụm.", "Sai cụm.")),
], """• each year. • carry. • crazy. • so much poison. • each other.""",
"""Mỗi mùa xuân hàng nghìn con cóc ở Anh rời rừng đi về cái ao nơi chúng sinh ra. Nhiều con phải băng qua đường đông xe, và ô tô từng cán chết khoảng hai mươi tấn cóc {1} mỗi năm.

Ở ngôi làng tên Charlcombe, người dân quyết định phải làm gì đó. Suốt sáu tuần tháng Hai và tháng Ba, hội đồng làng đóng cửa con đường, và một nhóm tình nguyện viên tối nào cũng ra ngoài với đèn pin và xô. Họ nhặt từng con cóc và {2} mang chúng sang bên kia.

“Người ta nghĩ chúng tôi {3} điên rồ,” Helen, người làm việc này mười năm, kể. “Nhưng mùa đông vừa rồi năm mươi người chúng tôi cứu hơn bốn nghìn con, và chỉ sáu con bị chết.”

Cóc đáng được cứu. Một con cóc có thể ăn tới một trăm côn trùng mỗi đêm, nên nông dân không cần {4} nhiều thuốc độc như thế trên ruộng. Và còn một điều nữa. Trong những tối lạnh ẩm ướt ấy, những người hàng xóm chưa từng nói chuyện với {5} nhau đã trở thành bạn.""")

reading = ("""Dear Diana,

Thank you for your letter, which arrived this morning together with three bills. Yours was the only one I enjoyed!

You asked about the new house. Well, “new” is not the right word. It was built in 1890, and I don't think that anybody had cleaned it since then. When Peter opened the kitchen door for the first time, the handle came off in his hand. When I opened the kitchen window, the window fell into the garden.

We have worked every weekend since September. Peter has learned to repair a roof by watching videos, and I can now paint a ceiling without painting myself. We also found something wonderful. Behind the old paper in the living room there was a picture of the harbour, painted straight onto the wall. A man from the museum came to look at it. He thinks that a sailor who once lived here painted it for his children. Of course, we are going to keep it.

The house is almost ready, so we are giving a party on Saturday, 3 May. There will be about twenty people. Could you come on Friday and stay for the weekend? You can have the blue room. The bed is comfortable, but please don't touch the door handle.

Give me a ring when you've made up your mind.

Love,
Jenny""", [
 ask("What did Jenny think of the bills?", "She didn't like getting them.|She sent them to Diana.|She had already paid them.|She thought they were funny.", "Đọc đoạn 1.", "Yours was the only one I enjoyed.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Jenny thấy thế nào về các hóa đơn? – Không thích nhận."),
 ask("What was the house like when they bought it?", "Old and dirty|New and clean|Small but comfortable|Ready to live in", "Đọc đoạn 2.", "It was built in 1890 … nobody had cleaned it.", ("“new” is not the right word.", "Bài không nói vậy.", "Phải sửa từ tháng Chín."), "Lúc mua ngôi nhà thế nào? – Cũ và bẩn."),
 ask("How did Peter learn to repair the roof?", "From videos|From a sailor|From Jenny|From a museum man", "Đọc đoạn 3.", "Peter has learned to repair a roof by watching videos.", ("Thủy thủ vẽ bức tranh.", "Jenny sơn trần.", "Người bảo tàng đến xem tranh."), "Peter học sửa mái ở đâu? – Từ video."),
 ask("What will Jenny and Peter do with the wall picture?", "Keep it in the house|Give it to a museum|Paint over it|Sell it to a sailor", "Tìm keep it.", "Of course, we are going to keep it.", ("Người bảo tàng chỉ đến xem.", "Bài không nói vậy.", "Bài không nói vậy."), "Họ sẽ làm gì với bức tranh tường? – Giữ lại."),
 ask("What is probably wrong with the blue room?", "The door handle is broken.|The bed is too hard.|There is no window.|The paint is wet.", "Đọc cuối thư, nối với đoạn 2.", "please don't touch the door handle.", ("The bed is comfortable.", "Bài không nói vậy.", "Bài không nói vậy."), "Phòng xanh có lẽ hỏng gì? – Tay nắm cửa."),
], """Thư kể chuyện sửa nhà: giọng hài hước, chú ý suy luận.""",
"""Diana thân mến,

Cảm ơn lá thư của cậu, sáng nay nó đến cùng ba tờ hóa đơn. Chỉ có thư của cậu là làm mình vui!

Cậu hỏi về ngôi nhà mới. À, “mới” không phải từ đúng lắm. Nó được xây năm 1890 và mình không nghĩ từ đó có ai lau dọn. Khi Peter mở cửa bếp lần đầu, tay nắm rơi ra trong tay anh ấy. Khi mình mở cửa sổ bếp, cửa sổ rơi xuống vườn.

Từ tháng Chín cuối tuần nào chúng mình cũng làm. Peter học sửa mái nhà bằng cách xem video, còn mình giờ sơn trần được mà không sơn luôn cả mình. Chúng mình còn tìm thấy một thứ tuyệt vời. Sau lớp giấy cũ ở phòng khách có bức tranh bến cảng vẽ thẳng lên tường. Một người ở bảo tàng đến xem. Ông ấy nghĩ một thủy thủ từng sống ở đây vẽ nó cho các con. Dĩ nhiên chúng mình sẽ giữ lại.

Nhà gần xong rồi nên chúng mình mở tiệc vào thứ Bảy, 3 tháng 5. Sẽ có khoảng hai mươi người. Cậu đến từ thứ Sáu và ở lại cuối tuần được không? Cậu ở phòng xanh nhé. Giường êm lắm, nhưng xin đừng chạm vào tay nắm cửa.

Quyết định xong thì gọi cho mình.

Thân,
Jenny""")

rws = (
 rw("I have never eaten such a delicious meal.", "It is the most", "delicious meal {I have|that I have} ever eaten || delicious meal {that |}I have ever had", "the most … ever.", "never … such → the most … ever.", "Đây là bữa ăn ngon nhất tôi từng ăn."),
 rw("The hall was so noisy that we couldn't hear the speaker.", "It was such", "a noisy hall that we {couldn't|could not} hear the speaker", "such a + adj + N + that.", "so noisy → such a noisy hall.", "Hội trường ồn đến mức chúng tôi không nghe được diễn giả."),
 rw("Although his leg was broken, he got out of the car.", "Despite", "his broken leg, he got out of the car || having a broken leg, he got out of the car || the fact that his leg was broken, he got out of the car", "Despite + cụm danh từ.", "his leg was broken → his broken leg.", "Dù gãy chân, anh ấy vẫn ra khỏi xe."),
 rw("My mother doesn't work at the bank any more.", "My mother no", "longer works at the bank", "no longer + động từ khẳng định.", "doesn't … any more → no longer works.", "Mẹ tôi không còn làm ở ngân hàng nữa."),
 rw("“Have you finished your picture, Lan?” the teacher asked.", "The teacher asked Lan", "{if|whether} she had finished her picture", "Câu hỏi gián tiếp; hiện tại hoàn thành → quá khứ hoàn thành.", "Have you finished → if she had finished.", "Cô giáo hỏi Lan đã vẽ xong chưa."),
 """• the most … ever. • such a … that. • Despite + N. • no longer. • asked if she had V3.""")

cues = (
 cu("Thank you / your letter / which / arrive / a few days ago.", "Thank you for your letter, which arrived a few days ago", "thank you for; which + quá khứ đơn.", "for your letter which arrived.", "Cảm ơn lá thư của bạn đến cách đây mấy ngày."),
 cu("The house / be / bad condition / and / need / a lot / work.", "The house was in bad condition and needed a lot of work || The house is in bad condition and needs a lot of work", "in bad condition.", "was in bad condition and needed.", "Ngôi nhà ở tình trạng tệ và cần sửa nhiều."),
 cu("We / decide / give / a party / our new house / next Saturday.", "We have decided to give a party {in|at} our new house next Saturday || We decided to give a party {in|at} our new house next Saturday", "decide to V.", "have decided to give.", "Chúng tôi quyết định mở tiệc ở nhà mới thứ Bảy tới."),
 cu("Do / you / think / you / able / come / with / your sister?", "Do you think {you will|you'll} be able to come with your sister || Do you think you are able to come with your sister", "be able to V.", "you will be able to come.", "Bạn nghĩ bạn có thể đến cùng chị gái không?"),
 cu("The boy / sit / next / me / class / speak / three languages.", "The boy {sitting|who sits|that sits} next to me in class {speaks|can speak} three languages || The boy {who|that} is sitting next to me in class {speaks|can speak} three languages", "V-ing rút gọn; next to.", "The boy sitting next to me … speaks.", "Cậu bạn ngồi cạnh tôi trong lớp nói được ba thứ tiếng."),
 """• thank you for. • in bad condition. • decide to V. • be able to. • V-ing rút gọn.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
