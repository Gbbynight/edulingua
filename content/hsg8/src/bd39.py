from kit8 import *

mcq = (
 mc(V, "My brother left his keys at home again. He's always so ___.", "forgetful|forgettable|forgotten|forgetting", "forgetful: hay quên.", "người hay quên → forgetful.", ("forgettable: dễ bị quên (vật).", "V3: bị quên.", "V-ing."), "Anh mình lại để quên chìa khóa ở nhà. Anh ấy hay quên quá."),
 mc(V, "I'm very ___ to you for all your hard work.", "grateful|thankful of|considerate|careful", "grateful to sb for: biết ơn.", "grateful to you for.", ("Thừa of.", "considerate: chu đáo.", "careful: cẩn thận."), "Tôi rất biết ơn bạn vì đã làm việc chăm chỉ."),
 mc(G, "Everyone in my class has a pet ___ Quan, whose mother is allergic to fur.", "but|except to|without|not", "everyone but: tất cả trừ.", "everyone but Quan.", ("except không đi với to.", "without: không có.", "Sai cấu trúc."), "Cả lớp ai cũng nuôi thú cưng trừ Quân, vì mẹ bạn ấy dị ứng lông."),
 mc(G, "Mrs. Yen is in charge ___ the whole library.", "of|with|for|to", "in charge of: phụ trách.", "in charge + of.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Cô Yến phụ trách cả thư viện."),
 mc(G, "Plants need light. ___, they will die.", "Otherwise|Therefore|Moreover|However", "Otherwise: nếu không thì.", "không có ánh sáng thì chết.", ("Therefore: vì vậy.", "Moreover: hơn nữa.", "However: tuy nhiên."), "Cây cần ánh sáng. Nếu không cây sẽ chết."),
 mc(G, "Da Lat, ___ as the City of Flowers, attracts many visitors every year.", "known|is known|knowing|knows", "Rút gọn bị động: known as.", "Đã có động từ attracts → known.", ("Thừa động từ chính.", "Chủ động, sai nghĩa.", "Thừa động từ chính."), "Đà Lạt, được gọi là thành phố hoa, thu hút nhiều du khách mỗi năm."),
 mc(V, "They give their son everything he asks for. He's a ___ child.", "spoilt|damaged|broken|wounded", "spoilt: được nuông chiều.", "a spoilt child.", ("damaged: hư hỏng (vật).", "broken: vỡ.", "wounded: bị thương."), "Họ cho con mọi thứ nó đòi. Nó là đứa trẻ được nuông chiều."),
 mc(G, "When she died, she gave ___ all her money to a children's hospital.", "away|out|on|off", "give away: cho đi, hiến tặng.", "gave away her money.", ("give out: phát.", "Sai cụm.", "give off: tỏa ra."), "Khi mất, bà hiến hết tiền cho bệnh viện nhi."),
 mc(G, "Vinh seemed happy this morning, ___ he didn't speak to anyone at lunch.", "yet|so|because|or", "yet: thế mà.", "Đối lập → yet.", ("so: nên.", "because: vì.", "or: hoặc."), "Sáng nay Vinh có vẻ vui, thế mà bữa trưa chẳng nói với ai."),
 mc(C, "“Which would you like, tea or coffee?” – “___”", "Either will do.|Yes, please.|Neither do I.|I like them.", "Either will do: cái nào cũng được.", "Trả lời câu hỏi lựa chọn.", ("Không trả lời Which.", "Đồng tình phủ định.", "Không chọn."), "“Bạn uống trà hay cà phê?” – “Cái nào cũng được.”"),
 """• forgetful. • grateful to. • everyone but. • in charge of. • otherwise. • known as. • spoilt. • give away. • yet. • Either will do.""")

verbs = (
 vb("I don't mind ___ (lend) you my dictionary if you bring it back tomorrow.", "lending", "mind + V-ing.", "don't mind lending.", "Mình không ngại cho bạn mượn từ điển nếu mai bạn trả."),
 vb("If I ___ (know) his number, I would ring him now.", "knew", "Điều kiện loại 2.", "would ring → knew.", "Nếu biết số của anh ấy, mình đã gọi ngay."),
 vb("Steel ___ (make) from iron and a little carbon.", "is made", "Bị động, sự thật.", "is made from.", "Thép được làm từ sắt và một ít carbon."),
 vb("Don't call me between seven and eight tonight. We ___ (have) dinner then.", "will be having || 'll be having || are going to be having || are having", "Hành động đang diễn ra ở tương lai.", "will be having.", "Đừng gọi từ bảy đến tám giờ tối nay. Lúc đó nhà mình đang ăn tối."),
 vb("I can't go out because I ___ (not / do) my homework yet.", "haven't done || have not done", "yet → hiện tại hoàn thành.", "yet → haven't done.", "Mình không ra ngoài được vì chưa làm bài tập."),
 """• mind V-ing. • Điều kiện loại 2. • is made from. • will be having. • haven't done yet.""")

wfs = (
 fw("Crime in cities has shown a sharp ___ in recent years. (GROW)", "growth", "grow → growth: sự tăng.", "a sharp + danh từ.", "Tội phạm ở thành phố tăng mạnh những năm gần đây.", ["growth|ɡrəʊθ|sự tăng trưởng"]),
 fw("Most ___ were afraid to leave their windows open. (VILLAGE)", "villagers", "village → villager: dân làng.", "Most + danh từ số nhiều chỉ người.", "Phần lớn dân làng sợ mở cửa sổ.", ["villager|ˈvɪlɪdʒə(r)|dân làng"]),
 fw("There have been fewer bicycle ___ since the cameras were put in. (THIEF)", "thefts", "thief → theft: vụ trộm.", "fewer + N số nhiều chỉ sự việc.", "Từ khi lắp camera có ít vụ trộm xe đạp hơn.", ["theft|θeft|vụ trộm"]),
 fw("Is it ___ to park here? – No, the sign says that you can't. (LEGALLY)", "legal", "legally → legal: hợp pháp.", "It is + tính từ + to V.", "Đỗ xe ở đây có hợp pháp không? – Không, biển báo cấm.", ["legal|ˈliːɡl|hợp pháp"]),
 fw("Parents worry about the ___ of their children on the roads. (SAFE)", "safety", "safe → safety: sự an toàn.", "the + danh từ + of.", "Cha mẹ lo cho an toàn của con khi đi đường.", ["safety|ˈseɪfti|sự an toàn"]),
 """• growth. • villagers. • thefts. • legal. • safety.""")

errors = (
 fix("[For] my experience, cats are easier to look after than dogs.", "In|From", "In my experience: theo kinh nghiệm của tôi.", "For → In.", "Theo kinh nghiệm của tôi, mèo dễ chăm hơn chó."),
 fix("It was [so] a cold night that the river froze.", "such", "such a + adj + N + that.", "so → such.", "Đêm lạnh đến mức sông đóng băng."),
 fix("You can't get into the club [if] you have a ticket.", "unless", "unless: trừ khi.", "can't … unless you have.", "Bạn không vào câu lạc bộ được nếu không có vé."),
 fix("He was new, but he quickly learnt the [establishing] routine of the office.", "established", "established: đã có sẵn.", "Tính từ bị động.", "Anh ấy là người mới nhưng nhanh chóng quen nếp có sẵn của văn phòng."),
 fix("I was late [because of] I missed the bus.", "because|as|since", "because + mệnh đề.", "because of → because.", "Mình đến muộn vì lỡ xe buýt."),
 """• in my experience. • such a. • unless. • established. • because + mệnh đề.""")

preps = (
 pp("I get on well ___ my neighbours.", "with", "get on well with.", "well + with.", "Tôi hòa thuận với hàng xóm."),
 pp("He is an expert ___ old coins.", "on|in|at", "an expert on/in.", "expert + on.", "Ông ấy là chuyên gia về tiền cổ."),
 pp("Mix the flour ___ two eggs and some milk.", "with", "mix A with B.", "mix + with.", "Trộn bột với hai quả trứng và ít sữa."),
 pp("The loss of the forest is ___ great concern to everybody here.", "of", "be of concern to: đáng lo với.", "is + of great concern.", "Mất rừng là điều mọi người ở đây rất lo."),
 pp("She was in a good mood ___ the beginning of the lesson.", "at|from", "at the beginning of.", "at the beginning.", "Đầu giờ cô ấy vui vẻ."),
 """• get on with. • expert on. • mix with. • of great concern. • at the beginning of.""")

cl = ("""The village of Marinaleda has no police. When you ask why, people laugh. “What {1} they do all day?” they say.

It wasn't always like that. Forty years ago most families in this corner of Spain had no work and very little {2} eat. The land around them belonged to a duke who hardly ever came. In 1979 the villagers chose a young history teacher as their mayor, and together they walked onto the empty fields and sat {3}. The police took them away. The next day they came back. They did this for twelve years, until the government at last gave them a farm.

Today the farm belongs to {4} village. Everybody earns the same, and people build their own houses. The town hall gives them bricks and pays a builder to help, and then they pay fifteen euros {5} month.

Is it paradise? Not quite. Some young people move away because they want to earn more. But when they come home for the summer festival, they still don't lock their cars.""", [
 ("would|could", "would: sẽ (giả định).", "What would they do all day?"),
 ("to", "little to eat: ít cái ăn.", "very little to eat."),
 ("down|there", "sit down: ngồi xuống.", "sat down."),
 ("the|their|this", "the village: ngôi làng đã nhắc.", "belongs to the village."),
 ("a|per|every|each", "a month: mỗi tháng.", "fifteen euros a month."),
], """• would. • little to eat. • sit down. • the village. • a month.""",
"""Làng Marinaleda không có cảnh sát. Hỏi vì sao, người ta cười. “Họ {1} sẽ làm gì cả ngày?” họ nói.

Không phải lúc nào cũng vậy. Bốn mươi năm trước phần lớn gia đình ở góc này của Tây Ban Nha không có việc và có rất ít thứ {2} để ăn. Đất xung quanh thuộc về một công tước hầu như chẳng bao giờ đến. Năm 1979 dân làng chọn một thầy giáo trẻ dạy sử làm thị trưởng, và họ cùng đi ra cánh đồng bỏ không rồi ngồi {3} xuống. Cảnh sát đưa họ đi. Hôm sau họ quay lại. Họ làm thế mười hai năm, đến khi chính phủ giao cho họ một nông trại.

Nay nông trại thuộc về {4} cả làng. Mọi người lương như nhau và tự xây nhà. Tòa thị chính cho gạch, trả tiền thợ giúp, rồi họ trả mười lăm euro {5} mỗi tháng.

Đó có phải thiên đường? Chưa hẳn. Vài người trẻ bỏ đi vì muốn kiếm nhiều hơn. Nhưng khi về dự hội hè, họ vẫn không khóa xe.""")

reading = ("""In November 1974 a man named Donald Johanson was looking for old bones in the hot desert of Ethiopia. It was nearly noon, and he wanted to go back to the car. Then he saw a small piece of an elbow.

Over the next two weeks his team found several hundred pieces of bone, all from the same body. Together they made about forty per cent of a skeleton. That may not sound like much, but it was then the most complete skeleton of an early human relative ever found, and she was more than three million years old.

On the first evening everybody was too excited to sleep. They sang and danced in the camp, and a tape recorder played the same Beatles song again and again: “Lucy in the Sky with Diamonds”. By the next morning the skeleton had a name. In Ethiopia she is called Dinkinesh, which means “you are marvellous”.

Lucy was only a little over one metre tall, no bigger than a child of five. Her brain was about the size of a chimpanzee's. But her knee showed something amazing: she walked on two legs, as we do. Until then many scientists had believed that our ancestors first became clever and later stood up. Lucy proved that it was the other way round.

How did she die? In 2016 some researchers studied her broken bones and said that she had fallen out of a tall tree. Others do not agree. She walked like us, but perhaps she still slept among the branches, where it was safer. Nobody is completely at home in two worlds.""", [
 ask("Why was Lucy's skeleton so important?", "No skeleton that old had been so complete.|It was the first bone found in Africa.|All her bones were found.|It was very big.", "Đọc đoạn 2.", "the most complete skeleton of an early human relative ever found.", ("Bài không nói vậy.", "Chỉ 40 phần trăm.", "Cô chỉ cao hơn một mét."), "Vì sao bộ xương Lucy quan trọng? – Đầy đủ nhất ở độ tuổi đó."),
 ask("Where does the name “Lucy” come from?", "A song|A river|A scientist's daughter|An Ethiopian word", "Đọc đoạn 3.", "“Lucy in the Sky with Diamonds”.", ("Bài không nói vậy.", "Bài không nói vậy.", "Tên Ethiopia là Dinkinesh."), "Tên Lucy từ đâu? – Một bài hát."),
 ask("What did her knee tell scientists?", "She walked upright.|She was very old.|She was clever.|She was ill.", "Đọc đoạn 4.", "she walked on two legs, as we do.", ("Bài không nói vậy.", "Não cô nhỏ.", "Bài không nói vậy."), "Đầu gối cho biết gì? – Cô đi thẳng bằng hai chân."),
 ask("What does “it was the other way round” mean?", "People walked first and became clever later.|People became clever first.|People walked backwards.|Scientists were always right.", "Hiểu cụm từ.", "Đảo ngược ý trước: đứng thẳng trước, thông minh sau.", ("Đó là ý cũ.", "Bài không nói vậy.", "Bài không nói vậy."), "Cụm đó nghĩa là gì? – Đi trước, khôn sau."),
 ask("What do we know about her death?", "Scientists have different opinions.|She certainly fell from a tree.|She was killed by an animal.|She died of old age.", "Đọc đoạn cuối.", "some researchers … said that she had fallen. Others do not agree.", ("Chưa chắc chắn.", "Bài không nói vậy.", "Bài không nói vậy."), "Ta biết gì về cái chết của Lucy? – Ý kiến còn khác nhau."),
], """Lucy: phát hiện, ý nghĩa khoa học, điều còn tranh luận.""",
"""Tháng 11 năm 1974 Donald Johanson tìm xương cổ trong sa mạc nóng ở Ethiopia. Gần trưa, ông định quay lại xe. Rồi ông thấy một mẩu xương khuỷu tay.

Hai tuần tiếp theo nhóm ông tìm được vài trăm mẩu xương của cùng một cơ thể. Ghép lại được khoảng bốn mươi phần trăm bộ xương. Nghe không nhiều, nhưng khi ấy đó là bộ xương họ hàng cổ của loài người đầy đủ nhất từng tìm thấy, và cô đã hơn ba triệu tuổi.

Tối đầu tiên ai cũng phấn khích không ngủ được. Họ hát, nhảy trong trại, máy cát-xét phát đi phát lại một bài của Beatles: “Lucy in the Sky with Diamonds”. Sáng hôm sau bộ xương có tên. Ở Ethiopia cô được gọi là Dinkinesh, nghĩa là “bạn thật tuyệt diệu”.

Lucy chỉ cao hơn một mét chút, không lớn hơn đứa trẻ năm tuổi. Não cô bằng não tinh tinh. Nhưng đầu gối cho thấy điều kinh ngạc: cô đi bằng hai chân như chúng ta. Trước đó nhiều nhà khoa học tin tổ tiên ta thông minh trước rồi mới đứng thẳng. Lucy chứng minh điều ngược lại.

Cô chết thế nào? Năm 2016 vài nhà nghiên cứu xem các xương gãy và nói cô ngã từ cây cao. Người khác không đồng ý. Cô đi như ta, nhưng có lẽ vẫn ngủ trên cành, nơi an toàn hơn. Không ai hoàn toàn thuộc về cả hai thế giới.""")

rws = (
 rw("Nobody in the village is richer than Mr. Tai.", "Mr. Tai is", "the richest {man|person} in the village || the richest in the village || richer than {anyone else|anybody else|everyone else} in the village", "So sánh nhất.", "Nobody … richer than → the richest.", "Ông Tài giàu nhất làng."),
 rw("He never drinks coffee in the evening because he can't sleep after it.", "If he drinks", "coffee in the evening, he can't sleep || coffee in the evening, he cannot sleep || coffee in the evening, he won't be able to sleep || coffee in the evening, he {can't|cannot} sleep after it", "Điều kiện loại 0/1.", "→ If he drinks …, he can't sleep.", "Nếu uống cà phê buổi tối ông ấy không ngủ được."),
 rw("The manager will interview her tomorrow.", "She", "will be interviewed by the manager tomorrow || will be interviewed tomorrow by the manager", "Bị động tương lai.", "will interview → will be interviewed.", "Ngày mai cô ấy sẽ được quản lí phỏng vấn."),
 rw("It's a pity that my room is so small.", "I wish", "my room {weren't|wasn't|were not|was not} so small || my room {were|was} bigger || my room {were|was} larger", "wish + quá khứ đơn.", "is so small → weren't so small.", "Ước gì phòng mình không nhỏ thế."),
 rw("He is too young to see this film.", "He isn't", "old enough to see this film", "adj + enough + to V.", "too young → not old enough.", "Cậu ấy chưa đủ tuổi xem phim này."),
 """• the richest. • Điều kiện loại 0/1. • will be V3. • wish + V2. • not old enough.""")

cues = (
 cu("Teenagers / need / someone / whom / they / can / talk / to.", "Teenagers need someone {whom |who |that |}they can talk to", "Mệnh đề quan hệ với talk to.", "someone (whom) they can talk to.", "Thiếu niên cần người để có thể trò chuyện."),
 cu("My parents / always / encourage / me / tell / the truth.", "My parents {always encourage|have always encouraged|always encouraged} me to tell the truth", "encourage sb to V.", "encourage me to tell.", "Bố mẹ luôn khuyến khích tôi nói thật."),
 cu("The police / warn / people / not / leave / bikes / unlocked.", "The police {warned|warn|have warned} people not to leave bikes unlocked", "warn sb not to V.", "warned people not to leave.", "Công an cảnh báo mọi người đừng để xe đạp không khóa."),
 cu("Why / pandas / be / in danger / disappear?", "Why are pandas in danger of disappearing", "in danger of V-ing.", "in danger of disappearing.", "Vì sao gấu trúc có nguy cơ biến mất?"),
 cu("I / used / live / a street / which / be / very noisy / at night.", "I used to live {in|on} a street which was very noisy at night", "used to V.", "used to live in a street which was.", "Mình từng sống trên con phố rất ồn vào ban đêm."),
 """• someone (whom) … talk to. • encourage sb to V. • warn sb not to V. • in danger of V-ing. • used to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
