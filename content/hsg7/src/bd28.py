from kit7 import *

mcq = (
 mc(G, "Compost is made ___ kitchen waste, leaves and grass.", "from|by|in|into", "made from: làm từ (đã biến đổi).", "made from kitchen waste.", ("by + người làm.", "in + nơi làm.", "make into: biến thành, đi kèm sản phẩm."), "Phân ủ được làm từ rác nhà bếp, lá và cỏ."),
 mc(G, "Turn the soil once a week ___ air can get into it.", "so that|in order to|because of|so as to", "so that + mệnh đề: để.", "so that air can get.", ("in order to + V.", "because of + danh từ.", "so as to + V."), "Mỗi tuần xới đất một lần để không khí lọt vào."),
 mc(V, "Glass, paper and metal can be ___ and used to make new things.", "recycled|thrown|burnt|broken", "recycle: tái chế.", "used to make new things → tái chế.", ("throw: ném.", "burn: đốt.", "break: làm vỡ."), "Thủy tinh, giấy và kim loại có thể tái chế để làm đồ mới."),
 mc(G, "If you travel west, you set your watch ___.", "back|down|off|away", "set back: vặn lùi.", "Đi về phía tây → vặn lùi giờ.", ("set down: đặt xuống.", "set off: khởi hành.", "Không có cụm này."), "Nếu đi về phía tây, bạn vặn lùi đồng hồ."),
 mc(G, "Neither Lan ___ I have ever been abroad.", "nor|or|and|but", "Neither … nor ….", "Neither Lan nor I.", ("either … or.", "both … and.", "not only … but also."), "Cả Lan và tôi đều chưa từng ra nước ngoài."),
 mc(G, "The farmer has twice ___ cows as his neighbour.", "as many|so many|more|as much", "twice as many + N số nhiều + as.", "twice as many cows as.", ("Dùng as … as.", "more đi với than.", "much + danh từ không đếm được."), "Bác nông dân có số bò gấp đôi hàng xóm."),
 mc(V, "Water the plants ___; too much water will kill them.", "carefully|careless|careful|carelessly", "Water (động từ) + trạng từ.", "Cẩn thận vì nhiều nước cây sẽ chết.", ("Cần trạng từ.", "Cần trạng từ.", "carelessly: bất cẩn, trái nghĩa."), "Hãy tưới cây cẩn thận; nhiều nước quá cây sẽ chết."),
 mc(G, "We had ___ good time in the countryside that nobody wanted to go home.", "such a|so a|such|so", "such a + adj + N + that.", "have a good time → such a good time.", ("so good a time mới đúng.", "Thiếu a.", "so + adj."), "Chúng tôi vui ở quê đến mức không ai muốn về."),
 mc(G, "The man asked me what ___.", "my name was|was my name|did my name|is my name", "Câu hỏi gián tiếp không đảo ngữ.", "asked … what my name was.", ("Không đảo ngữ.", "Không dùng did.", "Không đảo ngữ, chưa lùi thì."), "Người đàn ông hỏi tên tôi là gì."),
 mc(C, "“Shall I open the door for you?” – “___”", "Yes, please. My hands are full.|Yes, you shall.|No, I shan't.|You open it.", "Nhận lời giúp: Yes, please.", "Tay đang bận nên nhờ mở cửa.", ("Không tự nhiên.", "Sai ngôi.", "Thiếu lịch sự."), "“Để mình mở cửa giúp bạn nhé?” – “Vâng, làm ơn. Tay mình đang bận.”"),
 """• made from. • so that + mệnh đề. • recycle. • set back. • Neither … nor. • twice as many … as. • such a … that. • asked what my name was.""")

verbs = (
 vb("Every year thousands of plastic bags ___ (throw) into the sea.", "are thrown", "Bị động hiện tại đơn.", "Every year → are thrown.", "Mỗi năm hàng nghìn túi ni-lông bị vứt xuống biển."),
 vb("I ___ (not hear) from my pen friend since Christmas.", "{have not|haven't} heard", "since → hiện tại hoàn thành.", "haven't heard.", "Từ Giáng sinh tôi chưa nhận được tin bạn qua thư."),
 vb("When we got up, the ground was white because it ___ (snow) during the night.", "had snowed || had been snowing", "Việc xảy ra trước → quá khứ hoàn thành.", "was white → had snowed.", "Khi chúng tôi thức dậy, mặt đất trắng xóa vì đêm qua có tuyết."),
 vb("Let me ___ (show) you how the machine works.", "show", "let sb + V.", "Let me → show.", "Để tôi chỉ bạn cách máy hoạt động."),
 vb("My cousins ___ (come) to stay with us next weekend.", "are coming || will come || are going to come", "Kế hoạch tương lai → hiện tại tiếp diễn.", "next weekend → are coming.", "Cuối tuần tới các em họ đến ở với chúng tôi."),
 """• are thrown. • haven't heard since. • had snowed. • let sb V. • are coming next weekend.""")

wfs = (
 fw("Sunlight is ___ for plants to grow. (NECESSITY)", "necessary", "necessity → necessary: cần thiết.", "is + tính từ.", "Ánh nắng cần thiết để cây phát triển.", ["necessary|ˈnesəsəri|cần thiết"]),
 fw("Compost is a ___ way to feed your garden. (NATURE)", "natural", "nature → natural: tự nhiên.", "a + tính từ + way.", "Phân ủ là cách tự nhiên để nuôi khu vườn.", ["natural|ˈnætʃrəl|tự nhiên"]),
 fw("The ___ of trees along the river will begin in March. (PLANT)", "planting", "plant → planting: việc trồng.", "The + danh từ + of.", "Việc trồng cây dọc sông sẽ bắt đầu vào tháng Ba.", ["planting|ˈplɑːntɪŋ|việc trồng cây"]),
 fw("We ___ throw away food in my family. (RARE)", "rarely", "rare → rarely: hiếm khi.", "trạng từ đứng trước động từ.", "Nhà tôi hiếm khi bỏ phí đồ ăn.", ["rarely|ˈreəli|hiếm khi"]),
 fw("He speaks with great ___ about his work. (ENTHUSIASTIC)", "enthusiasm", "enthusiastic → enthusiasm: sự nhiệt tình.", "great + danh từ.", "Anh ấy nói về công việc với sự nhiệt tình lớn.", ["enthusiasm|ɪnˈθjuːziæzəm|sự nhiệt tình"]),
 """• necessary. • nature → natural. • planting. • rare → rarely. • enthusiasm.""")

errors = (
 fix("There are [less] cars on the road on Sundays.", "fewer", "fewer + danh từ đếm được số nhiều.", "less → fewer.", "Chủ nhật có ít ô tô trên đường hơn."),
 fix("This bridge is [length] than the old one.", "longer", "So sánh hơn của tính từ long.", "length → longer.", "Cây cầu này dài hơn cây cầu cũ."),
 fix("He spends too much money [for] computer games.", "on", "spend money on sth.", "for → on.", "Cậu ấy tiêu quá nhiều tiền vào trò chơi điện tử."),
 fix("Both my mother [or] my aunt are nurses.", "and", "both … and …: cả … và ….", "or → and.", "Cả mẹ và dì tôi đều là y tá."),
 fix("I'm not going out tonight [unless] I have a lot of homework.", "because|as|since", "because: vì.", "Lí do → because.", "Tối nay tôi không ra ngoài vì có nhiều bài tập."),
 """• fewer cars. • longer. • spend on. • both … and. • because: vì.""")

preps = (
 pp("Put the leaves ___ the bottom of the box, and then add some earth.", "at|on|in", "at the bottom of: ở đáy.", "at the bottom of the box.", "Đặt lá ở đáy hộp rồi thêm ít đất."),
 pp("A boat took us ___ the lake to the small temple on the other side.", "across", "across: sang phía bên kia.", "to the other side → across.", "Thuyền chở chúng tôi qua hồ đến ngôi đền nhỏ bên kia."),
 pp("The village was cut ___ from the rest of the country by the snow.", "off", "cut off: cô lập.", "was cut off by the snow.", "Ngôi làng bị tuyết cô lập với phần còn lại của đất nước."),
 pp("We learnt a lot ___ the talk about volcanoes.", "from", "learn from: học từ.", "learnt … from.", "Chúng tôi học được nhiều từ buổi nói chuyện về núi lửa."),
 pp("___ the end of the lesson, the teacher gave us a quiz.", "At|Towards|Toward|Near", "at the end of: cuối.", "At the end of the lesson.", "Cuối tiết học, cô giáo cho chúng tôi làm câu đố."),
 """• at the bottom of • across • cut off • learn from • at the end of""")

cl = ("""Do you throw away banana skins and egg shells? Stop! They can become food for your garden. The best way to do this is {1} make a compost heap. It costs nothing, and even a child can do it.

First, find a quiet corner of the garden and put down some small branches so that water can run away. Then add kitchen waste, old leaves and cut grass. Do not use meat or fish, {2} they smell bad and bring rats. After each layer of waste, put on a little earth. The heap should be wet, {3} not too wet.

Inside the heap, millions of tiny living things begin to eat the waste. They work so hard that the middle becomes really {4}: it can reach sixty degrees! Turn the heap from time to time. After about four months the waste {5} into dark, sweet-smelling earth. Your tomatoes will love it.""", [
 ("to|for|by|of", "The best way … is to V.", "is to make.", ("Cần to V.", "Cần to V.", "Cần to V.")),
 ("because|although|so|but", "because: vì.", "Không dùng thịt vì có mùi hôi.", ("although: mặc dù.", "so: vì vậy.", "but: nhưng.")),
 ("but|or|because|so", "but: nhưng.", "ướt nhưng không quá ướt.", ("or: hoặc.", "because: vì.", "so: vì vậy.")),
 ("hot|heat|cold|heavy", "become + tính từ.", "Sáu mươi độ → nóng.", ("heat là danh từ.", "cold: lạnh, trái nghĩa.", "heavy: nặng.")),
 ("changes|change|changing|to change", "Chủ ngữ số ít: the waste changes.", "changes into dark earth.", ("waste số ít.", "Cần động từ chia thì.", "Cần động từ chia thì.")),
], """• The best way is to V. • because. • but. • become hot. • change into.""",
"""Bạn có vứt vỏ chuối và vỏ trứng không? Dừng lại! Chúng có thể thành thức ăn cho khu vườn. Cách tốt nhất {1} là làm một đống phân ủ. Nó không tốn tiền, và trẻ em cũng làm được.

Đầu tiên, tìm một góc yên tĩnh trong vườn và đặt vài cành cây nhỏ để nước chảy đi. Rồi thêm rác nhà bếp, lá cũ và cỏ cắt. Đừng dùng thịt hay cá, {2} vì chúng có mùi hôi và kéo chuột đến. Sau mỗi lớp rác, phủ một ít đất. Đống ủ nên ướt {3} nhưng không quá ướt.

Bên trong, hàng triệu sinh vật nhỏ xíu bắt đầu ăn rác. Chúng làm việc chăm chỉ đến mức phần giữa trở nên thật {4} nóng: có thể đến sáu mươi độ! Thỉnh thoảng hãy đảo đống ủ. Sau khoảng bốn tháng, rác {5} biến thành đất sẫm màu, thơm dịu. Cà chua của bạn sẽ rất thích.""")

reading = ("""The Amazon rainforest is so large that it covers parts of nine countries. It is often called “the lungs of the earth”, but what really makes it special is the number of living things in it. In one small part of the forest, scientists found more kinds of ants on a single tree than live in the whole of Britain.

It rains there on about two hundred days a year. The leaves at the top are so thick that a drop of rain can take ten minutes to reach the ground. Down there it is dark, even at noon, and very few plants grow. That is why walking through the forest is easier than people imagine. The animals are mostly up in the trees.

About four hundred groups of people live in the Amazon, and some of them have never met anyone from outside. They know which leaves stop a headache and which ones help a cut to close. Many of the medicines in our hospitals first came from these forests.

Every minute, however, an area as big as several football fields is cut down to make farms. When a tree falls, we may be losing a medicine that nobody has discovered yet.""", [
 ask("What is most special about the Amazon, according to the writer?", "The great variety of life|The size of its trees|The colour of its rivers|The number of its visitors", "Tìm what really makes it special.", "the number of living things in it.", ("Bài không so sánh kích thước cây.", "Bài không nói vậy.", "Bài không nói vậy."), "Theo người viết, Amazon đặc biệt nhất ở điều gì? – Sự đa dạng của sự sống."),
 ask("Why do few plants grow on the forest floor?", "There is not enough light.|There is no rain.|Animals eat them all.|People walk on them.", "Tìm dark ở đoạn 2.", "Down there it is dark, even at noon.", ("Mưa khoảng hai trăm ngày một năm.", "Động vật chủ yếu ở trên cây.", "Bài không nói vậy."), "Vì sao ít cây mọc dưới đất rừng? – Không đủ ánh sáng."),
 ask("Where would you see most of the animals?", "High up in the trees|On the ground|In the rivers|On the farms", "Đọc câu cuối đoạn 2.", "The animals are mostly up in the trees.", ("Dưới đất tối, ít cây.", "Bài không nói vậy.", "Bài không nói vậy."), "Bạn sẽ thấy hầu hết động vật ở đâu? – Trên cây cao."),
 ask("What do the people of the forest know about?", "Plants that can be used as medicine|How to build hospitals|The life of people outside|How to make football fields", "Tìm which leaves ở đoạn 3.", "which leaves stop a headache …", ("Bài không nói vậy.", "Một số nhóm chưa từng gặp người ngoài.", "Bài không nói vậy."), "Người dân trong rừng biết về điều gì? – Cây có thể dùng làm thuốc."),
 ask("Why is the writer worried?", "The forest is being destroyed quickly.|The rain is becoming too heavy.|Too many scientists go there.|The medicines are too expensive.", "Đọc đoạn cuối.", "Every minute … is cut down.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao người viết lo lắng? – Rừng đang bị phá nhanh."),
], """Bài đọc giới thiệu rừng mưa Amazon và nguy cơ mất rừng.""",
"""Rừng mưa Amazon lớn đến mức phủ một phần của chín nước. Nó thường được gọi là “lá phổi của trái đất”, nhưng điều thật sự làm nó đặc biệt là số lượng sinh vật. Ở một phần nhỏ của khu rừng, các nhà khoa học tìm thấy trên một cái cây nhiều loài kiến hơn cả nước Anh.

Ở đó mỗi năm mưa khoảng hai trăm ngày. Lá trên ngọn dày đến mức một giọt mưa có thể mất mười phút mới rơi xuống đất. Dưới đó tối, kể cả giữa trưa, và rất ít cây mọc. Vì vậy đi bộ qua rừng dễ hơn người ta tưởng. Động vật chủ yếu ở trên cây.

Khoảng bốn trăm nhóm người sống ở Amazon, và một số chưa từng gặp ai từ bên ngoài. Họ biết lá nào làm hết đau đầu và lá nào giúp vết cắt liền lại. Nhiều loại thuốc trong bệnh viện của ta có nguồn gốc từ những khu rừng này.

Tuy nhiên, mỗi phút một diện tích bằng vài sân bóng đá bị chặt để làm trang trại. Khi một cái cây đổ xuống, có thể ta đang mất một loại thuốc chưa ai khám phá.""")

rws = (
 rw("It is a pity that I can't speak Korean.", "I wish", "I could speak Korean", "wish + could.", "can't → could.", "Ước gì tôi nói được tiếng Hàn."),
 rw("They have planted fifty trees in the park.", "Fifty trees", "have been planted in the park", "Bị động hiện tại hoàn thành.", "have planted → have been planted.", "Năm mươi cây đã được trồng trong công viên."),
 rw("Because of the fog, we couldn't see the mountain.", "Because it", "was foggy, we {couldn't|could not} see the mountain", "Because of + N = Because + mệnh đề.", "the fog → it was foggy.", "Vì có sương mù nên chúng tôi không nhìn thấy núi."),
 rw("Hai doesn't like coffee. His brother doesn't like coffee, either.", "Neither Hai", "nor his brother likes coffee", "Neither A nor B + động từ theo B.", "his brother → likes.", "Cả Hải và em trai đều không thích cà phê."),
 rw("It is possible that Linh will win the prize.", "Linh may", "win the prize", "may + V: có thể.", "It is possible that → may.", "Có thể Linh sẽ đoạt giải."),
 """• wish … could. • have been planted. • Because + mệnh đề. • Neither … nor. • may V.""")

cues = (
 cu("The boy / enjoy / feed / the ducks / the pond.", "The boy {enjoys|enjoyed} feeding the ducks {in|on|by|at} the pond", "enjoy + V-ing.", "enjoys feeding.", "Cậu bé thích cho vịt ở ao ăn."),
 cu("Water / be / very important / all living things.", "Water is very important {to|for} all living things", "important to/for.", "is very important to.", "Nước rất quan trọng với mọi sinh vật."),
 cu("My father / tell / me / not swim / the river / yesterday.", "My father told me not to swim in the river yesterday || Yesterday my father told me not to swim in the river", "tell sb not to V.", "told me not to swim.", "Hôm qua bố bảo tôi không được bơi ở sông."),
 cu("How many / kinds / vegetables / you / grow / your garden?", "How many kinds of vegetables do you grow in your garden || How many kinds of vegetables have you grown in your garden", "How many kinds of + N?", "do you grow in.", "Bạn trồng bao nhiêu loại rau trong vườn?"),
 cu("Waste / should / put / the right bin.", "Waste should be put {in|into} the right bin", "Bị động với should: should be V3.", "should be put in.", "Rác nên được bỏ đúng thùng."),
 """• enjoy V-ing. • important to. • tell sb not to V. • How many kinds of. • should be put.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
