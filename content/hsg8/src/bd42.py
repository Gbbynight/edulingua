from kit8 import *

mcq = (
 mc(C, "“Is ten o'clock all right for you?” – “___”", "Yes, that's fine.|Yes, it's ten.|No, thank you.|All right, I'm ten.", "Đồng ý giờ hẹn: that's fine.", "Trả lời đề nghị giờ.", ("Không trả lời ý hỏi.", "Từ chối đồ mời.", "Không hợp nghĩa."), "“Mười giờ được không?” – “Được đấy.”"),
 mc(V, "A single storm can easily ___ a whole harvest.", "destroy|defeat|finish up|provide", "destroy: phá hủy.", "bão phá mùa màng.", ("defeat: đánh bại.", "finish up: hoàn tất.", "provide: cung cấp."), "Chỉ một cơn bão có thể dễ dàng phá hủy cả vụ mùa."),
 mc(V, "Everybody likes Mr. Bao because he has a good ___ of humour.", "sense|kind|form|mind", "a sense of humour: khiếu hài hước.", "Cụm sense of humour.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Ai cũng thích thầy Bảo vì thầy có khiếu hài hước."),
 mc(G, "The winners will be the first group ___ the top of the hill.", "to reach|reach|reaches|reached", "the first + N + to V.", "the first group to reach.", ("Cần to V.", "Cần to V.", "Cần to V."), "Đội thắng là đội đầu tiên lên đỉnh đồi."),
 mc(G, "Small children may eat medicine ___ it looks like sweets.", "because|although|until|so that", "because: vì.", "Lí do → because.", ("although: mặc dù.", "until: cho đến khi.", "so that: để."), "Trẻ nhỏ có thể ăn thuốc vì nó trông giống kẹo."),
 mc(V, "Fill the ___ with water and put the old newspapers in it.", "bucket|bunch|pair|slice", "bucket: xô.", "đựng nước → bucket.", ("bunch: bó, chùm.", "pair: đôi.", "slice: lát."), "Đổ nước vào xô rồi cho báo cũ vào."),
 mc(G, "Practising ___ English every day is the best way to improve.", "speaking|to speak|speak|spoken", "practise + V-ing.", "Practising speaking.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Luyện nói tiếng Anh mỗi ngày là cách tốt nhất để tiến bộ."),
 mc(C, "“Could you water my plants while I'm away?” – “___”", "Sure. How often?|Yes, I'm watering.|No, thanks. I'm full.|It's very kind of you.", "Nhận lời giúp: Sure.", "Đồng ý giúp.", ("Không đáp lại lời nhờ.", "Từ chối đồ ăn.", "Lời cảm ơn."), "“Bạn tưới cây giúp mình khi mình đi vắng nhé?” – “Được. Bao lâu một lần?”"),
 mc(G, "Hoa learns English more ___ than anyone else in her group.", "quickly|quick|quicker|quickest", "Trạng từ bổ nghĩa cho learns.", "learns more quickly.", ("Tính từ.", "Không dùng more + -er.", "So sánh nhất."), "Hoa học tiếng Anh nhanh hơn mọi bạn trong nhóm."),
 mc(G, "The vase was broken ___ pieces when it fell.", "into|in to|at|onto", "break into pieces: vỡ thành mảnh.", "broken into pieces.", ("Viết liền into.", "Sai giới từ.", "Sai giới từ."), "Chiếc bình vỡ thành nhiều mảnh khi rơi."),
 """• that's fine. • destroy. • sense of humour. • the first … to V. • because. • bucket. • practise V-ing. • Sure. • more quickly. • break into pieces.""")

verbs = (
 vb("Glass is made by ___ (melt) sand at a very high temperature.", "melting", "by + V-ing: bằng cách.", "by melting.", "Thủy tinh được làm bằng cách nung chảy cát ở nhiệt độ rất cao."),
 vb("The old bottles ___ (collect) and washed every morning before the shop opens.", "are collected", "Bị động hiện tại đơn.", "every morning → are collected and washed.", "Chai cũ được thu gom và rửa mỗi sáng trước khi cửa hàng mở."),
 vb("I'm sorry, but I ___ (not / finish) with the computer yet.", "haven't finished || have not finished || 'm not finished", "yet → hiện tại hoàn thành.", "yet → haven't finished.", "Xin lỗi, mình chưa dùng máy tính xong."),
 vb("We saw an accident while we ___ (wait) for the bus.", "were waiting", "while + quá khứ tiếp diễn.", "while we were waiting.", "Chúng tôi thấy một vụ tai nạn khi đang đợi xe buýt."),
 vb("My uncle suggested ___ (use) solar energy to heat the water.", "using", "suggest + V-ing.", "suggested using.", "Chú tôi gợi ý dùng năng lượng mặt trời đun nước."),
 """• by V-ing. • are collected. • haven't finished yet. • while + were V-ing. • suggest V-ing.""")

wfs = (
 fw("The burnt area should be covered with a clean ___. (DRESS)", "dressing", "dress → dressing: băng gạc.", "a clean + danh từ.", "Vết bỏng nên được che bằng băng gạc sạch.", ["dressing|ˈdresɪŋ|băng gạc"]),
 fw("The victim was lying on the road and was ___. (CONSCIOUS)", "unconscious", "conscious → unconscious: bất tỉnh.", "Nạn nhân nằm trên đường → nghĩa phủ định.", "Nạn nhân nằm trên đường và bất tỉnh.", ["unconscious|ʌnˈkɒnʃəs|bất tỉnh"]),
 fw("In an ___ you should ring 115. (EMERGENT)", "emergency", "emergent → emergency: trường hợp khẩn cấp.", "in an + danh từ.", "Khi khẩn cấp bạn nên gọi 115.", ["emergency|iˈmɜːdʒənsi|khẩn cấp"]),
 fw("It is ___ to leave knives where children can reach them. (DANGER)", "dangerous", "danger → dangerous: nguy hiểm.", "It is + tính từ.", "Để dao trong tầm tay trẻ em rất nguy hiểm.", ["dangerous|ˈdeɪndʒərəs|nguy hiểm"]),
 fw("The injection was completely ___. I didn't feel anything. (PAIN)", "painless", "pain → painless: không đau.", "didn't feel anything → -less.", "Mũi tiêm hoàn toàn không đau. Mình chẳng cảm thấy gì.", ["injection|ɪnˈdʒekʃn|mũi tiêm"]),
 """• dressing. • unconscious. • emergency. • dangerous. • painless.""")

errors = (
 fix("The children played [happy] in the garden all afternoon.", "happily", "played + trạng từ.", "happy → happily.", "Bọn trẻ chơi vui vẻ trong vườn cả buổi chiều."),
 fix("I haven't seen my old teacher since I [am] a student.", "was", "since + quá khứ đơn.", "am → was.", "Từ hồi còn là học sinh tôi chưa gặp lại thầy cũ."),
 fix("He was [enough kind] to lend us his umbrella.", "kind enough", "adj + enough.", "→ kind enough.", "Ông ấy tốt bụng cho chúng tôi mượn ô."),
 fix("This coat is made [by] pure wool.", "of|from", "made of: làm bằng (chất liệu).", "by → of.", "Chiếc áo khoác này làm bằng len nguyên chất."),
 fix("What about [go] to London next summer?", "going", "What about + V-ing.", "go → going.", "Hè tới đi London thì sao?"),
 """• happily. • since + quá khứ. • kind enough. • made of. • What about V-ing.""")

preps = (
 pp("They fell in love ___ each other almost immediately.", "with", "in love with.", "in love + with.", "Họ yêu nhau gần như ngay lập tức."),
 pp("Dry the leaves ___ the sun for two days.", "in", "in the sun: dưới nắng.", "in the sun.", "Phơi lá dưới nắng hai ngày."),
 pp("The school is next ___ the post office.", "to", "next to: bên cạnh.", "next + to.", "Trường ở cạnh bưu điện."),
 pp("The nurse asked me to hold a clean cloth ___ the cut and press hard.", "over|on|against|to", "hold … over/on/against the cut.", "giữ khăn trên vết cắt.", "Y tá bảo tôi giữ khăn sạch lên vết cắt và ấn mạnh."),
 pp("Thank you ___ helping me when I fell off my bike.", "for", "thank sb for V-ing.", "Thank you + for.", "Cảm ơn bạn đã giúp khi mình ngã xe."),
 """• in love with. • in the sun. • next to. • over the cut. • thank for.""")

cl = ("""Can rubbish make music? In Cateura, a poor area next to the biggest rubbish dump in Paraguay, it can.

Favio Chávez came there to work as an environmental engineer. He {1} music in his free time, so he offered lessons to the children of the people who collected the rubbish. Soon he had fifty pupils and only five violins. Besides, a real violin cost more {2} a house in Cateura, and it was dangerous to walk home with one.

So he asked a collector named Colá, who was good with his hands, to help. Colá could not read music, but he looked at the pile of rubbish and saw {3} different. An oven tray became the body of a violin. A water pipe became a flute, with coins and buttons as its keys. A cello was made from an oil can, and an old cooking spoon held the strings.

The Recycled Orchestra now {4} all over the world. It has appeared in films and played with famous bands. With the money the group has built new houses for families whose homes were flooded. “The world sends us rubbish,” says Chávez. “We send {5} music.”""", [
 ("played|asked|heard to|cooked", "play music: chơi nhạc.", "Ông biết chơi nhạc nên dạy.", ("Không hợp nghĩa.", "Sai cấu trúc.", "Trái logic.")),
 ("than|as|like|from", "more … than.", "more than a house.", ("as … as.", "like: giống.", "Sai cấu trúc.")),
 ("something|anything|nothing|someone", "something + adj: khẳng định.", "saw something different.", ("Dùng câu hỏi/phủ định.", "Trái nghĩa.", "Chỉ người.")),
 ("performs|performance|is performed|performing", "Động từ chính, chủ động.", "The orchestra performs.", ("Danh từ.", "Bị động, sai nghĩa.", "Thiếu động từ chính.")),
 ("back|away|out to|off", "send back: gửi trả lại.", "send back music.", ("send away: đuổi đi.", "Sai cấu trúc.", "send off: gửi đi, tiễn.")),
], """• play music. • more than. • something different. • performs. • send back.""",
"""Rác có thể làm ra âm nhạc không? Ở Cateura, khu nghèo cạnh bãi rác lớn nhất Paraguay, câu trả lời là có.

Favio Chávez đến đó làm kĩ sư môi trường. Anh {1} chơi nhạc lúc rảnh, nên đề nghị dạy con của những người nhặt rác. Chẳng mấy chốc anh có năm mươi học trò mà chỉ có năm cây đàn. Hơn nữa, một cây violin thật đắt {2} hơn cả ngôi nhà ở Cateura, và mang đàn đi bộ về rất nguy hiểm.

Anh bèn nhờ một người nhặt rác khéo tay tên Colá. Colá không biết đọc nhạc, nhưng ông nhìn đống rác và thấy {3} điều gì đó khác. Khay lò nướng thành thân đàn violin. Ống nước thành sáo, đồng xu và cúc áo làm phím. Đàn cello làm từ thùng dầu, và một chiếc thìa nấu ăn cũ giữ dây đàn.

Dàn nhạc Tái chế nay {4} biểu diễn khắp thế giới. Họ lên phim và chơi cùng những ban nhạc nổi tiếng. Với số tiền kiếm được, nhóm đã xây nhà mới cho các gia đình bị ngập lụt. “Thế giới gửi rác cho chúng tôi,” Chávez nói. “Chúng tôi gửi {5} lại âm nhạc.”""")

reading = ("""WHAT TO DO IF SOMEONE FAINTS
A page from the school nurse

Last Monday was the first day back after the holidays. It was thirty-six degrees in the yard, the flag ceremony was long, and three pupils fainted. That is why I'm writing this.

First, what is fainting? For a few seconds your brain doesn't get enough blood, so it switches itself off. You fall down, and that is actually useful: when you are lying flat, the blood gets back to your head easily. So never pull a person who has fainted up onto a chair! Lay them on their back and lift their legs a little – a school bag under the feet is perfect. Open the top button of the shirt. Then ask the crowd to step back. They need air more than they need an audience.

Most people wake up within a minute. Don't let them jump up at once. Let them sit for ten minutes and give them small sips of water, but only when they are fully awake. Never pour water into the mouth of an unconscious person, and please, no water in the face. This isn't a film.

Call 115 if the person doesn't wake up after a minute, has hit their head or has pain in the chest.

Better still, don't faint. Two of the three pupils on Monday told me that they had had no breakfast. The third said, “Yes, I had some chewing gum.” Eat something, drink a glass of water before you leave home, and if you feel dizzy in the line, sit down. It may look silly. Falling on the headmaster's shoes looks sillier. Ask Dat in 9C.""", [
 ask("Why did the nurse write this page?", "Several pupils had fainted.|The headmaster was ill.|A film was being made.|The holidays were coming.", "Đọc đoạn 1.", "three pupils fainted. That is why I'm writing this.", ("Bài không nói vậy.", "Bài không nói vậy.", "Vừa hết kì nghỉ."), "Vì sao cô y tá viết bài? – Vài học sinh ngất."),
 ask("What should you do first with someone who has fainted?", "Lay them flat with their legs up|Sit them on a chair|Give them water|Throw water in their face", "Đọc đoạn 2.", "Lay them on their back and lift their legs a little.", ("Bài cấm làm vậy.", "Chỉ khi đã tỉnh hẳn.", "Bài cấm làm vậy."), "Làm gì đầu tiên với người ngất? – Cho nằm, nâng chân."),
 ask("What does “They need air more than they need an audience” mean?", "People shouldn't stand around them.|They should go to the theatre.|Somebody should sing.|The windows are closed.", "Hiểu câu.", "ask the crowd to step back.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu đó nghĩa là gì? – Đừng vây quanh."),
 ask("When should you ring 115?", "If the person is still unconscious after a minute|If the person wants water|If the person had no breakfast|If the person feels hot", "Đọc đoạn 4.", "if the person doesn't wake up after a minute.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Khi nào gọi 115? – Sau một phút vẫn chưa tỉnh."),
 ask("What probably happened to Dat?", "He fell in front of the headmaster.|He bought new shoes.|He called an ambulance.|He ate too much.", "Suy luận câu cuối.", "Falling on the headmaster's shoes … Ask Dat in 9C.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Đạt gặp chuyện gì? – Ngã trước mặt thầy hiệu trưởng."),
], """Sơ cứu người ngất: các bước, điều cấm, phòng tránh.""",
"""LÀM GÌ KHI CÓ NGƯỜI NGẤT
Trang của cô y tá trường

Thứ Hai vừa rồi là ngày đầu đi học lại sau kì nghỉ. Sân trường ba mươi sáu độ, lễ chào cờ dài, và ba bạn ngất. Vì thế cô viết bài này.

Trước hết, ngất là gì? Trong vài giây não không đủ máu nên tự tắt. Bạn ngã xuống, và điều đó thật ra có ích: khi nằm thẳng, máu dễ trở lại đầu. Vì vậy đừng bao giờ kéo người ngất lên ghế! Đặt họ nằm ngửa, nâng chân lên một chút – cặp sách kê dưới chân là vừa đẹp. Mở cúc áo trên cùng. Rồi bảo mọi người lùi ra. Họ cần không khí hơn cần khán giả.

Phần lớn tỉnh lại trong vòng một phút. Đừng để họ bật dậy ngay. Cho ngồi mười phút và uống từng ngụm nước nhỏ, nhưng chỉ khi đã tỉnh hẳn. Đừng bao giờ đổ nước vào miệng người bất tỉnh, và làm ơn đừng hắt nước vào mặt. Đây không phải phim.

Gọi 115 nếu sau một phút người đó chưa tỉnh, bị đập đầu hoặc đau ngực.

Tốt hơn hết là đừng ngất. Hai trong ba bạn hôm thứ Hai kể với cô là chưa ăn sáng. Bạn thứ ba nói: “Dạ có, em nhai kẹo cao su.” Hãy ăn gì đó, uống cốc nước trước khi ra khỏi nhà, và nếu đang xếp hàng thấy chóng mặt thì ngồi xuống. Trông có thể hơi kì. Ngã lên giày thầy hiệu trưởng trông còn kì hơn. Cứ hỏi Đạt lớp 9C.""")

rws = (
 rw("Nam hasn't written to me since he moved.", "I haven't", "{heard from Nam|had a letter from Nam|received a letter from Nam} since he moved || {received|had|got} any letters from Nam since he moved || got a letter from Nam since he moved", "hear from sb.", "hasn't written to me → haven't heard from.", "Từ khi chuyển nhà Nam chưa viết cho mình."),
 rw("How about visiting the museum this Sunday?", "Why don't", "we visit the museum this Sunday || you visit the museum this Sunday", "Why don't we + V?", "How about V-ing → Why don't we V.", "Chủ nhật này đi bảo tàng nhé?"),
 rw("The nurse will take you to the doctor in a minute.", "You", "will be taken to the doctor (by the nurse) in a minute", "Bị động tương lai.", "will take → will be taken.", "Lát nữa bạn sẽ được y tá đưa đến gặp bác sĩ."),
 rw("People use sand to make glass.", "Sand", "is used to make glass || is used for making glass || is used by people to make glass", "is used to V.", "use → is used.", "Cát được dùng để làm thủy tinh."),
 rw("She wrote the number down because she didn't want to forget it.", "She wrote the number down so", "{that |}she {wouldn't|would not} forget it || as not to forget it || that she {didn't|did not} forget it || she {didn't|did not} forget it", "so that + would; so as not to.", "didn't want to forget → so that she wouldn't.", "Cô ấy ghi lại số để khỏi quên."),
 """• hear from. • Why don't we. • will be taken. • is used to V. • so that.""")

cues = (
 cu("The glass pieces / wash / with / a special liquid / before / they / melt.", "The glass pieces are washed with a special liquid before they are melted || The glass pieces were washed with a special liquid before they were melted", "Bị động hiện tại đơn (quy trình).", "are washed … are melted.", "Mảnh thủy tinh được rửa bằng dung dịch đặc biệt trước khi nung chảy."),
 cu("It / be / nice / see / you / again / after / so many years.", "It is nice to see you again after so many years || It was nice to see you again after so many years || It's nice to see you again after so many years", "It is adj to V.", "nice to see.", "Thật vui được gặp lại bạn sau bao năm."),
 cu("Will / you / please / turn / the radio / down? / The baby / sleep.", "Will you please turn the radio down? The baby is sleeping || Will you please turn the radio down? The baby's sleeping", "turn down; hiện tại tiếp diễn.", "turn down … is sleeping.", "Bạn vặn nhỏ đài nhé? Em bé đang ngủ."),
 cu("The boy / be / tall / enough / reach / the bell.", "The boy {is|was} tall enough to reach the bell", "adj + enough + to V.", "tall enough to reach.", "Cậu bé đủ cao để với tới chuông."),
 cu("We / can / reuse / old envelopes / instead / throw / them / away.", "We can reuse old envelopes instead of throwing them away", "instead of V-ing.", "instead of throwing.", "Ta có thể dùng lại phong bì cũ thay vì vứt đi."),
 """• are washed. • It is nice to V. • turn down. • tall enough to V. • instead of V-ing.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
