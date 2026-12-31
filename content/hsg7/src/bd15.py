from kit7 import *

mcq = (
 mc(G, "The days are getting ___ as winter comes.", "shorter and shorter|short and short|more short|shortest", "so sánh lũy tiến: adj-er and adj-er.", "getting shorter and shorter.", ("Cần dạng so sánh hơn.", "short dùng -er.", "Không phải so sánh nhất."), "Khi mùa đông đến, ngày càng lúc càng ngắn."),
 mc(G, "Spanish ___ in most countries of South America.", "is spoken|speaks|is speaking|spoke", "Bị động hiện tại đơn: is + V3.", "Tiếng Tây Ban Nha được nói.", ("Ngôn ngữ không tự nói.", "Chủ động, sai nghĩa.", "Chủ động, sai nghĩa."), "Tiếng Tây Ban Nha được nói ở hầu hết các nước Nam Mỹ."),
 mc(G, "The soup in that pot ___. Can I have some?", "smells good|smells well|smell good|is smelling well", "smell + tính từ.", "The soup (số ít) smells good.", ("well là trạng từ.", "Chủ ngữ số ít.", "smell + tính từ, không dùng tiếp diễn ở đây."), "Món canh trong nồi thơm quá. Cho mình ăn với được không?"),
 mc(G, "Can you tell me ___ this morning?", "if the postman came|did the postman come|if did the postman come|that the postman came", "if + S + V: câu hỏi gián tiếp.", "if the postman came.", ("Không đảo ngữ.", "Sau if không đảo ngữ.", "Hỏi có hay không thì dùng if."), "Bạn cho mình biết sáng nay bác đưa thư có đến không?"),
 mc(V, "If you feel tired, ___ a break and drink some water.", "take|make|do|go", "take a break: nghỉ giải lao.", "take a break.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Nếu thấy mệt, hãy nghỉ một lát và uống nước."),
 mc(V, "Pho is my ___ dish. I could eat it every day.", "favourite|favourable|likely|preferring", "favourite: yêu thích nhất.", "my favourite dish.", ("favourable: thuận lợi.", "likely: có khả năng.", "Không dùng làm tính từ như vậy."), "Phở là món yêu thích của tôi. Tôi có thể ăn hằng ngày."),
 mc(G, "Did you put ___ salt in the soup? It tastes strange.", "much|many|a few|few", "much + danh từ không đếm được.", "salt không đếm được → much.", ("many + danh từ đếm được.", "a few + danh từ đếm được.", "few + danh từ đếm được."), "Bạn có cho nhiều muối vào canh không? Nó có vị lạ."),
 mc(V, "He broke the window on ___. He wanted everyone to look at him.", "purpose|accident|reason|mistake", "on purpose: cố ý.", "Muốn mọi người chú ý → cố ý.", ("by accident: vô tình.", "Không nói on reason.", "by mistake: do nhầm."), "Cậu ấy cố ý làm vỡ cửa sổ. Cậu muốn mọi người nhìn mình."),
 mc(G, "I have known Mr. Minh since he ___ to our street.", "moved|moves|has moved|moving", "since + quá khứ đơn (mốc thời gian).", "since he moved.", ("Mốc trong quá khứ → quá khứ đơn.", "Việc chuyển đến là một mốc đã qua → quá khứ đơn.", "Cần động từ chia thì."), "Tôi quen ông Minh từ khi ông chuyển đến phố chúng tôi."),
 mc(C, "“See you at the bus stop at seven.” – “___”", "OK. Don't be late!|Yes, I saw it.|No, it isn't.|The bus is blue.", "Đáp lại lời hẹn gặp.", "Đồng ý và nhắc đúng giờ.", ("Sai thì, sai nghĩa.", "Không phải câu hỏi be.", "Không liên quan."), "“Bảy giờ gặp ở trạm xe buýt nhé.” – “Được. Đừng đến muộn đấy!”"),
 """• shorter and shorter. • is spoken. • smell + adj. • tell me if + S + V. • take a break. • favourite. • much salt. • on purpose. • since + quá khứ đơn.""")

verbs = (
 vb("The telephone rang while I ___ (have) a bath.", "was having || was taking", "while + quá khứ tiếp diễn.", "rang xen vào → was having.", "Điện thoại reo khi tôi đang tắm."),
 vb("Dentists can straighten your teeth by ___ (put) wires on them.", "putting", "by + V-ing.", "by → putting.", "Nha sĩ có thể làm răng thẳng bằng cách gắn dây."),
 vb("What would you like me ___ (do) for you?", "to do", "would like sb to V.", "like me → to do.", "Bạn muốn tôi làm gì cho bạn?"),
 vb("Tim isn't used to ___ (live) without his parents.", "living", "be used to + V-ing.", "used to → living.", "Tim chưa quen sống xa bố mẹ."),
 vb("If you ___ (follow) the instructions, you won't go wrong.", "follow", "Điều kiện loại 1: If + hiện tại đơn.", "won't → follow.", "Nếu làm theo hướng dẫn, bạn sẽ không sai."),
 """• while + was V-ing. • by V-ing. • would like sb to V. • be used to V-ing. • If + hiện tại đơn.""")

wfs = (
 fw("The bad weather is a ___ to the rice harvest. (THREATEN)", "threat", "threaten → threat: mối đe dọa.", "a + danh từ.", "Thời tiết xấu là mối đe dọa với vụ lúa.", ["threat|θret|mối đe dọa"]),
 fw("Many ___ rivers are being cleaned by volunteers. (POLLUTE)", "polluted", "pollute → polluted: bị ô nhiễm.", "Many + tính từ + rivers.", "Nhiều con sông ô nhiễm đang được tình nguyện viên làm sạch.", ["polluted|pəˈluːtɪd|bị ô nhiễm"]),
 fw("The old theatre was ___ destroyed by the fire. (COMPLETE)", "completely", "complete → completely (trạng từ): hoàn toàn.", "was + trạng từ + V3.", "Nhà hát cũ bị cháy rụi hoàn toàn.", ["completely|kəmˈpliːtli|hoàn toàn"]),
 fw("She made the ___ to study abroad after a long talk with her parents. (DECIDE)", "decision", "decide → decision: quyết định.", "made the + danh từ.", "Cô ấy quyết định du học sau cuộc nói chuyện dài với bố mẹ.", ["decision|dɪˈsɪʒn|quyết định"]),
 fw("Please ___ that all the lights are off before you leave. (SURE)", "ensure|make sure", "sure → ensure (động từ): bảo đảm.", "Please + động từ.", "Hãy bảo đảm tắt hết đèn trước khi về.", ["ensure|ɪnˈʃʊə(r)|bảo đảm"]),
 """• threaten → threat. • polluted. • completely. • decide → decision. • sure → ensure.""")

errors = (
 fix("My mother is the [better] cook in our family.", "best", "the + so sánh nhất.", "in our family → best.", "Mẹ tôi là người nấu ăn giỏi nhất nhà."),
 fix("The more you read, the [many] words you learn.", "more", "The + so sánh hơn, the + so sánh hơn.", "many → more.", "Bạn càng đọc nhiều thì càng học được nhiều từ."),
 fix("This medicine must be [keep] in a cool place.", "kept", "must be + V3.", "keep → kept.", "Thuốc này phải được bảo quản nơi mát mẻ."),
 fix("She is looking forward to [hear] from you.", "hearing", "look forward to + V-ing.", "hear → hearing.", "Cô ấy mong nhận được tin của bạn."),
 fix("Let's [going] for a walk after dinner.", "go", "Let's + V.", "going → go.", "Ăn tối xong chúng ta đi dạo nhé."),
 """• the best cook. • The more …, the more …. • must be kept. • look forward to V-ing. • Let's + V.""")

preps = (
 pp("Her brother is the boy ___ the blue shirt.", "in|with", "in + quần áo: mặc.", "in the blue shirt.", "Anh trai cô ấy là cậu bé mặc áo sơ mi xanh."),
 pp("We arrived ___ the station just in time.", "at", "arrive at + địa điểm nhỏ.", "the station → at.", "Chúng tôi đến ga vừa kịp giờ."),
 pp("This bus goes ___ my house, so I can wave to Mum.", "past|by", "go past: đi ngang qua.", "Xe chạy ngang nhà.", "Xe buýt này đi ngang nhà tôi nên tôi có thể vẫy mẹ."),
 pp("The old man lives ___ himself in a small cottage.", "by", "by oneself: một mình.", "by himself.", "Ông cụ sống một mình trong ngôi nhà nhỏ."),
 pp("You must try to cut ___ on sweets.", "down|back", "cut down on: cắt giảm.", "cut down on sweets.", "Bạn phải cố ăn ít đồ ngọt lại."),
 """• in + quần áo • arrive at • go past • by oneself • cut down on""")

cl = ("""Beatrix Potter was born in London in 1866. She did not go to school; a teacher came to her house instead. She had few friends, but she had two rabbits, some mice and even a hedgehog, and she loved {1} pictures of them.

One day she wrote a letter to a sick little boy. She did not know {2} to tell him, so she wrote a story about a naughty rabbit called Peter. The boy enjoyed it so {3} that she decided to make it into a book. Six companies said no. She {4} for the first copies with her own money.

The book was a great success, and with the money she bought a farm in the north of England. When she died, she {5} fourteen farms to the country, so that people could always enjoy the hills she loved.""", [
 ("drawing|painting|making", "love + V-ing.", "drawing pictures: vẽ tranh."),
 ("what", "what + to V: điều gì.", "know what to tell him."),
 ("much", "so much that: nhiều đến mức.", "enjoyed it so much that."),
 ("paid", "pay for: trả tiền cho; quá khứ paid.", "paid for the first copies with her own money."),
 ("left|gave|donated", "leave sth to: để lại cho.", "Khi mất, bà để lại các trang trại."),
], """• love drawing. • what to V. • so much that. • pay → paid for. • leave → left sth to.""",
"""Beatrix Potter sinh ở Luân Đôn năm 1866. Bà không đến trường; thay vào đó một cô giáo đến nhà dạy. Bà có ít bạn, nhưng có hai con thỏ, mấy con chuột và cả một con nhím, và bà rất thích {1} vẽ tranh về chúng.

Một hôm bà viết thư cho một cậu bé bị ốm. Bà không biết kể {2} điều gì, nên viết chuyện về một chú thỏ nghịch ngợm tên Peter. Cậu bé thích câu chuyện {3} nhiều đến mức bà quyết định làm thành sách. Sáu công ty từ chối. Bà {4} đã trả tiền in những bản đầu tiên bằng tiền của mình.

Cuốn sách rất thành công, và bà dùng tiền mua một trang trại ở miền bắc nước Anh. Khi mất, bà {5} để lại mười bốn trang trại cho đất nước, để mọi người luôn được tận hưởng những ngọn đồi bà yêu quý.""")

reading = ("""Louis Braille was three years old when he had an accident in his father's workshop in a French village. A sharp tool hurt one of his eyes. The other eye became ill too, and by the age of five he was completely blind.

At ten he won a place at a school for blind children in Paris. The school had a few special books with large raised letters, but they were very heavy, and reading them was slow. Worse, the children could not write at all.

When Louis was twelve, a soldier visited the school. He showed the pupils a system of raised dots that soldiers could read at night without a light. It was clever but too difficult. Louis worked on it every evening for three years. By the time he was fifteen, he had made it much simpler: no more than six dots for each letter, small enough to fit under one finger.

His friends loved the new system, but some teachers were against it, and one head teacher even burnt the books. Louis died in 1852. Two years later the school finally accepted his alphabet. Today it is used all over the world, on books, medicine boxes and lift buttons.""", [
 ask("How did Louis lose his sight?", "He was hurt by a tool.|He was born blind.|He was a soldier.|He read in the dark.", "Tìm tool ở đoạn 1.", "Đoạn 1: A sharp tool hurt one of his eyes.", ("Lúc ba tuổi mới gặp tai nạn.", "Người lính là khách đến trường.", "Bài không nói vậy."), "Louis mất thị lực thế nào? – Bị thương vì dụng cụ."),
 ask("What was the problem with the school's special books?", "They were heavy and slow to read.|There were too many of them.|They had too few letters.|They were written in English.", "Tìm special books ở đoạn 2.", "Đoạn 2: very heavy, and reading them was slow.", ("Chỉ có vài cuốn.", "Bài không nói vậy.", "Bài không nói vậy."), "Sách đặc biệt của trường có vấn đề gì? – Nặng và đọc chậm."),
 ask("Why did soldiers use raised dots?", "To read messages in the dark|To teach blind children|To hide from their officers|To write faster", "Tìm at night without a light.", "Đoạn 3: soldiers could read at night without a light.", ("Đó là việc Louis làm sau này.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao lính dùng chấm nổi? – Để đọc tin trong bóng tối."),
 ask("What did Louis do with the soldier's idea?", "He made it easier.|He copied it exactly.|He sold it.|He forgot it for years.", "Tìm much simpler ở đoạn 3.", "Đoạn 3: he had made it much simpler.", ("Ông đã thay đổi nó.", "Bài không nói vậy.", "Ông làm mỗi tối suốt ba năm."), "Louis làm gì với ý tưởng của người lính? – Làm nó dễ hơn."),
 ask("When did the school accept Louis's alphabet?", "In 1854|In 1852|When he was fifteen|While he was a teacher there", "Tính: 1852 + hai năm.", "Đoạn 4: died in 1852. Two years later the school finally accepted.", ("1852 là năm ông mất.", "Đó là lúc ông làm xong.", "Trường chấp nhận sau khi ông mất."), "Khi nào trường chấp nhận bảng chữ của Louis? – Năm 1854."),
], """Bài đọc kể về Louis Braille và bảng chữ nổi cho người mù.""",
"""Louis Braille ba tuổi khi gặp tai nạn trong xưởng của bố ở một ngôi làng Pháp. Một dụng cụ sắc làm bị thương một mắt. Mắt kia cũng bị bệnh, và đến năm tuổi cậu mù hoàn toàn.

Mười tuổi cậu giành được một suất học ở trường cho trẻ em mù tại Paris. Trường có vài cuốn sách đặc biệt với chữ nổi to, nhưng chúng rất nặng và đọc rất chậm. Tệ hơn, bọn trẻ không thể viết.

Khi Louis mười hai tuổi, một người lính đến thăm trường. Ông cho học sinh xem hệ thống chấm nổi mà lính có thể đọc ban đêm không cần đèn. Nó thông minh nhưng quá khó. Mỗi tối Louis làm việc với nó suốt ba năm. Đến mười lăm tuổi, cậu đã làm nó đơn giản hơn nhiều: mỗi chữ không quá sáu chấm, nhỏ vừa một đầu ngón tay.

Bạn bè rất thích hệ thống mới, nhưng một số giáo viên phản đối, và một hiệu trưởng còn đốt sách. Louis mất năm 1852. Hai năm sau trường mới chấp nhận bảng chữ của ông. Ngày nay nó được dùng khắp thế giới, trên sách, hộp thuốc và nút thang máy.""")

rws = (
 rw("Although the test was difficult, everyone passed it.", "Despite", "the {difficult test|difficulty of the test|difficulty}, everyone passed {it|the test} || the test being difficult, everyone passed it || the fact that the test was difficult, everyone passed {it|the test}", "Despite + danh từ.", "the test was difficult → the difficult test.", "Dù bài kiểm tra khó, mọi người đều đạt."),
 rw("This is my first visit to a museum.", "I have", "never {been to|visited} a museum before", "first visit = have never been to … before.", "→ have never been to a museum before.", "Đây là lần đầu tôi đến bảo tàng."),
 rw("Would you like a cup of tea?", "Do you", "want a cup of tea || feel like {|having |drinking }a cup of tea || want to {have|drink} a cup of tea || fancy a cup of tea", "Would you like = Do you want.", "→ Do you want.", "Bạn có muốn một tách trà không?"),
 rw("The workers will repair the bridge next week.", "The bridge", "will be repaired {by the workers next week|next week by the workers|next week}", "Bị động tương lai đơn.", "will repair → will be repaired.", "Cây cầu sẽ được công nhân sửa tuần tới."),
 rw("“Where do you come from?” the girl asked Tom.", "The girl asked Tom", "where he {came|comes} from", "Hỏi gián tiếp: từ để hỏi + S + V lùi thì.", "do you come → he came.", "Cô gái hỏi Tom từ đâu đến."),
 """• Despite + N. • have never been to … before. • Do you want. • will be repaired. • asked where he came from.""")

cues = (
 cu("My brother / not / old enough / vote / yet.", "My brother {is not|isn't} old enough to vote yet", "adj + enough + to V.", "isn't old enough to vote.", "Anh tôi chưa đủ tuổi đi bầu cử."),
 cu("It / rain / heavily / when / we / leave / the theatre.", "It was raining heavily when we left the theatre", "Quá khứ tiếp diễn + when + quá khứ đơn.", "was raining … when we left.", "Trời đang mưa to khi chúng tôi rời nhà hát."),
 cu("I / would rather / stay / home / go out / tonight.", "I would rather stay {at |}home than go out tonight || I'd rather stay {at |}home than go out tonight", "would rather V than V.", "stay at home than go out.", "Tối nay tôi thích ở nhà hơn ra ngoài."),
 cu("Children / should not / allow / play / near / the road.", "Children {should not|shouldn't} be allowed to play near the road", "should not be allowed to V.", "be allowed to play.", "Không nên cho trẻ em chơi gần đường."),
 cu("Her voice / be / so soft / nobody / can / hear / her.", "Her voice was so soft that nobody could hear {her|it} || Her voice is so soft that nobody can hear {her|it}", "so + adj + that.", "so soft that nobody could.", "Giọng cô ấy nhỏ đến mức không ai nghe thấy."),
 """• old enough to V. • was raining when. • would rather V than V. • be allowed to V. • so … that.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
