from kit8 import *

mcq = (
 mc(V, "On cold nights the monkeys sit close together for ___.", "warmth|warm|warmly|warmer", "for + danh từ: warmth.", "warm → warmth: hơi ấm.", ("warm là tính từ.", "warmly là trạng từ.", "warmer là so sánh hơn."), "Đêm lạnh bầy khỉ ngồi sát nhau cho ấm."),
 mc(G, "Our library has a quiet corner ___ we can sit and read.", "where|which|that|when", "where: nơi mà.", "sit in the corner → where.", ("which cần giới từ in.", "that cần giới từ in.", "when chỉ thời gian."), "Thư viện có một góc yên tĩnh để chúng tôi ngồi đọc."),
 mc(G, "My father works in Hue, so he comes home ___ other weekend.", "every|each|all|some", "every other weekend: hai tuần một lần.", "Cụm every other.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Bố tôi làm ở Huế nên cách tuần về nhà một lần."),
 mc(V, "The car was badly damaged, but luckily the driver escaped without ___.", "injury|damage|illness|harmful", "injury: thương tích (người).", "Người → injury.", ("damage: hư hại (vật).", "illness: bệnh.", "harmful là tính từ."), "Xe hỏng nặng nhưng may tài xế không bị thương."),
 mc(G, "It was only ___ he took off his hat that I recognized him.", "when|until|as|since", "It was only when … that: mãi đến khi.", "only when … that.", ("not until … that.", "Sai cụm.", "Sai cụm."), "Mãi đến khi ông ấy bỏ mũ ra tôi mới nhận ra."),
 mc(G, "We took a taxi and ran all the way, but we ___; the plane was two hours late anyway.", "needn't have hurried|mustn't have hurried|can't have hurried|didn't hurry up", "needn't have V3: đáng lẽ không cần làm.", "Đã vội nhưng không cần thiết.", ("Không dùng với nghĩa này.", "can't have: chắc chắn đã không.", "Sai nghĩa: họ đã vội."), "Chúng tôi đi taxi rồi chạy suốt, nhưng đáng lẽ không cần vội; đằng nào máy bay cũng muộn hai tiếng."),
 mc(G, "Nobody forgot their swimming things, ___?", "did they|didn't they|did he|weren't they", "nobody → they, vế đuôi khẳng định.", "Nobody forgot → did they.", ("Vế trước đã phủ định.", "Đại từ phải là they.", "Sai trợ động từ."), "Không ai quên đồ bơi, phải không?"),
 mc(G, "Not only ___ my neighbour, but she is also my best friend.", "is she|she is|does she|she was", "Not only đầu câu → đảo ngữ.", "Not only is she.", ("Chưa đảo ngữ.", "Phải dùng be.", "Chưa đảo ngữ."), "Cô ấy không chỉ là hàng xóm mà còn là bạn thân nhất của mình."),
 mc(V, "The government is trying to ___ the number of road accidents.", "cut down|cut off|cut out|cut up", "cut down: giảm.", "giảm số vụ tai nạn.", ("cut off: cắt đứt.", "cut out: cắt bỏ.", "cut up: cắt nhỏ."), "Chính phủ đang cố giảm số vụ tai nạn giao thông."),
 mc(C, "“My tooth has been aching since Friday.” – “___”", "You'd better see a dentist.|I'm glad to hear that.|Same to you.|It's my pleasure.", "Lời khuyên: You'd better ….", "Đau răng → khuyên đi khám.", ("Dùng khi nghe tin vui.", "Đáp lời chúc.", "Đáp lời cảm ơn."), "“Răng mình đau từ thứ Sáu.” – “Bạn nên đi nha sĩ đi.”"),
 """• warmth. • where. • every other weekend. • injury ≠ damage. • only when … that. • needn't have V3. • nobody … did they. • Not only + đảo ngữ.""")

verbs = (
 vb("The house caught fire while the family ___ (sleep).", "were sleeping || was sleeping", "while + quá khứ tiếp diễn.", "caught … while … were sleeping.", "Nhà bốc cháy khi cả gia đình đang ngủ."),
 vb("I'd rather you ___ (not / go) there alone tonight.", "didn't go || did not go", "would rather + S + quá khứ đơn.", "you → didn't go.", "Mẹ mong con đừng đến đó một mình tối nay."),
 vb("Let all the washing ___ (do) before noon.", "be done", "Bị động câu mệnh lệnh: Let + sth + be V3.", "Let … be done.", "Hãy giặt hết quần áo trước buổi trưa."),
 vb("The strike prevented my mother from ___ (get) to work.", "getting", "prevent sb from V-ing.", "from → getting.", "Cuộc đình công khiến mẹ tôi không đi làm được."),
 vb("If I had known you were ill, I ___ (visit) you.", "would have visited || 'd have visited || could have visited", "Điều kiện loại 3.", "had known → would have visited.", "Nếu biết bạn ốm, mình đã đến thăm."),
 """• while + quá khứ tiếp diễn. • would rather S + quá khứ. • Let sth be V3. • prevent from. • Điều kiện loại 3.""")

wfs = (
 fw("Too much carbon dioxide has a bad ___ on the climate. (AFFECT)", "effect", "affect (đt) → effect (dt).", "a bad + danh từ + on.", "Quá nhiều CO₂ ảnh hưởng xấu đến khí hậu.", ["effect|ɪˈfekt|ảnh hưởng"]),
 fw("The ___ of the forest has left many animals homeless. (DESTROY)", "destruction", "destroy → destruction: sự phá hủy.", "The + danh từ + of.", "Việc phá rừng làm nhiều động vật mất nơi ở.", ["destruction|dɪˈstrʌkʃn|sự phá hủy"]),
 fw("There was a long ___ about where to spend the holiday. (DISCUSS)", "discussion", "discuss → discussion: cuộc thảo luận.", "a long + danh từ.", "Có cuộc thảo luận dài về nơi đi nghỉ.", ["discussion|dɪˈskʌʃn|cuộc thảo luận"]),
 fw("His ___ surprised everyone. He jumped into the river to save the dog. (BRAVE)", "bravery", "brave → bravery: lòng dũng cảm.", "His + danh từ.", "Lòng dũng cảm của cậu làm mọi người ngạc nhiên. Cậu nhảy xuống sông cứu con chó.", ["bravery|ˈbreɪvəri|lòng dũng cảm"]),
 fw("It is ___ to rain in the desert in July. (USUAL)", "unusual", "usual → unusual: hiếm, bất thường.", "Sa mạc ít mưa → phủ định.", "Mưa ở sa mạc vào tháng Bảy là chuyện hiếm.", ["unusual|ʌnˈjuːʒuəl|khác thường"]),
 """• effect. • destruction. • discussion. • bravery. • unusual.""")

errors = (
 fix("Susan told me she would ring me the [following next] day.", "next|following", "Câu gián tiếp: the next/following day.", "Thừa một từ: chỉ dùng the next day.", "Susan bảo hôm sau sẽ gọi cho tôi."),
 fix("This office isn't big enough for two people working in [there].", "it", "enough for sb to V/working in it.", "there → it.", "Văn phòng này không đủ rộng cho hai người làm việc."),
 fix("She has been living here [for] 2018.", "since", "since + mốc thời gian.", "for → since.", "Cô ấy sống ở đây từ năm 2018."),
 fix("John still [live] in England, doesn't he?", "lives", "Chủ ngữ số ít → lives.", "live → lives.", "John vẫn sống ở Anh, đúng không?"),
 fix("The more you read, the [many] words you know.", "more", "The more …, the more ….", "many → more.", "Càng đọc nhiều, bạn càng biết nhiều từ."),
 """• the next day. • big enough. • since 2018. • he lives. • The more …, the more.""")
errors = (errors[0], fix("The room was [too small] that we couldn't put a bed in it.", "so small", "so + adj + that.", "too small → so small.", "Phòng nhỏ đến mức không kê nổi cái giường.")) + errors[2:5] + (errors[5].replace("big enough", "so small that"),)

preps = (
 pp("The old fan was no use. It only stirred ___ the hot air.", "up|around|round|about", "stir up: khuấy lên.", "stirred up the air.", "Cái quạt cũ chẳng ích gì, chỉ khuấy không khí nóng lên."),
 pp("He turned the radio ___ because he couldn't hear the news clearly.", "up", "turn up: vặn to.", "Không nghe rõ → vặn to.", "Ông vặn to đài vì không nghe rõ tin tức."),
 pp("Rice plants depend ___ water to grow.", "on|upon", "depend on.", "depend + on.", "Cây lúa phụ thuộc vào nước để lớn."),
 pp("We are all looking forward ___ the school trip.", "to", "look forward to.", "forward + to.", "Chúng tôi đều mong chuyến dã ngoại của trường."),
 pp("The bus broke ___ on the hill and we had to walk.", "down", "break down: hỏng.", "broke down.", "Xe buýt hỏng trên dốc nên chúng tôi phải đi bộ."),
 """• stir up. • turn up. • depend on. • look forward to. • break down.""")

cl = ("""Elephants are the largest animals on land, but they are also among the {1} gentle. A herd is led by the oldest female, who remembers where to find water in a dry year. When a baby is born, all the aunts help to look {2} it.

They seem to understand death, too. Elephants have been seen covering a dead friend with leaves and standing next to it {3} hours without moving. Some even return to the same place years later.

Sadly, thousands of elephants {4} killed every year for their tusks. In Kenya there is a home for babies that have lost their mothers. Each one has a keeper who feeds it, plays with it and even sleeps in the same room, because a baby elephant that feels {5} soon stops eating. After five to ten years the young elephants join a wild herd, but they sometimes come back to show their old keepers their own babies.""", [
 ("most", "the most + tính từ dài.", "among the most gentle."),
 ("after", "look after: chăm sóc.", "help to look after it."),
 ("for", "for + khoảng thời gian.", "for hours."),
 ("are", "Bị động hiện tại đơn, chủ ngữ số nhiều.", "elephants are killed."),
 ("lonely|alone|sad|unhappy", "feel + tính từ: cô đơn.", "feels lonely."),
], """• the most. • look after. • for hours. • are killed. • feel lonely.""",
"""Voi là loài vật lớn nhất trên cạn, nhưng cũng thuộc loài hiền lành {1} nhất. Đàn voi do con cái già nhất dẫn dắt, nó nhớ nơi tìm nước trong năm hạn hán. Khi voi con ra đời, tất cả các dì cùng {2} chăm sóc nó.

Dường như chúng cũng hiểu cái chết. Người ta đã thấy voi lấy lá phủ lên người bạn đã chết và đứng bên cạnh {3} suốt nhiều giờ không nhúc nhích. Có con còn trở lại chỗ đó nhiều năm sau.

Đáng buồn là mỗi năm hàng nghìn con voi {4} bị giết để lấy ngà. Ở Kenya có một ngôi nhà cho voi con mất mẹ. Mỗi con có một người nuôi cho ăn, chơi cùng và thậm chí ngủ cùng phòng, vì voi con cảm thấy {5} cô đơn sẽ sớm bỏ ăn. Sau năm đến mười năm, voi con nhập vào đàn hoang dã, nhưng đôi khi chúng trở về khoe con mình với người nuôi cũ.""")

reading = ("""My grandfather's bakery was going to close. A supermarket had opened across the road, and its bread was cheap. Every evening Grandpa put more loaves in the bin, and every evening he talked less.

My sister Tam and I had no money, but we had an idea. We asked Grandpa to let us sell yesterday's bread. He laughed. “Who wants old bread?” We cut it into small pieces, baked it again with butter and garlic, and put it in paper bags. On each bag we wrote a sentence: “I was nearly thrown away. Thank you for saving me!”

On Saturday morning we stood outside the bakery with forty bags. By ten o'clock they had all gone. A student took a photo of a bag and put it on the internet. The following week there were people waiting before the door opened, and they did not only buy the bags. They could smell the fresh bread as well.

The supermarket tried to copy us, but its message was printed by a machine. Ours were written by hand, and no two were the same. Grandpa writes some of them himself now. My favourite says: “Yesterday I was bread. Today I am an adventure.” He puts almost nothing in the bin these days, and he never stops talking.""", [
 ask("Why was the bakery in trouble?", "A shop nearby sold cheaper bread.|Grandpa was ill.|The bread was bad.|The road was closed.", "Đọc đoạn 1.", "A supermarket had opened across the road, and its bread was cheap.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao tiệm bánh gặp khó? – Cửa hàng gần đó bán rẻ hơn."),
 ask("What did the children do with the old bread?", "They made it into a snack.|They gave it to birds.|They sold it to the supermarket.|They threw it away.", "Đọc đoạn 2.", "baked it again with butter and garlic.", ("Bài không nói vậy.", "Bài không nói vậy.", "Đó là việc ông làm trước đây."), "Hai chị em làm gì với bánh cũ? – Làm thành món ăn vặt."),
 ask("How did more people hear about the bags?", "From a photo on the internet|From the radio|From the supermarket|From a school newspaper", "Đọc đoạn 3.", "A student took a photo … and put it on the internet.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao nhiều người biết đến? – Nhờ một bức ảnh trên mạng."),
 ask("What was different about the children's bags?", "Each had its own message.|They were bigger.|They were printed by a machine.|They cost less.", "Đọc đoạn 4.", "written by hand, and no two were the same.", ("Bài không nói vậy.", "Đó là túi của siêu thị.", "Bài không nói vậy."), "Túi bánh của hai chị em khác gì? – Mỗi túi một lời nhắn riêng."),
 ask("How do we know that Grandpa is happier now?", "He talks a lot again.|He has closed the bakery.|He goes to the supermarket.|He has stopped baking.", "So sánh đoạn 1 và câu cuối.", "talked less → never stops talking.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Sao biết ông vui hơn? – Ông lại nói chuyện nhiều."),
], """Tiệm bánh của ông: vấn đề, ý tưởng, kết quả; chú ý chi tiết lặp lại ở đầu và cuối.""",
"""Tiệm bánh của ông tôi sắp phải đóng cửa. Một siêu thị mở ngay bên kia đường và bánh ở đó rẻ. Tối nào ông cũng bỏ thêm bánh vào thùng rác, và tối nào ông cũng nói ít đi.

Chị Tâm và tôi không có tiền nhưng có một ý tưởng. Chúng tôi xin ông cho bán bánh của hôm trước. Ông cười. “Ai muốn mua bánh cũ?” Chúng tôi cắt bánh thành miếng nhỏ, nướng lại với bơ tỏi rồi cho vào túi giấy. Trên mỗi túi chúng tôi viết một câu: “Suýt nữa tôi bị vứt đi. Cảm ơn bạn đã cứu tôi!”

Sáng thứ Bảy chúng tôi đứng trước tiệm với bốn mươi túi. Mười giờ đã bán hết. Một sinh viên chụp ảnh cái túi và đăng lên mạng. Tuần sau có người đứng đợi trước khi mở cửa, và họ không chỉ mua mấy cái túi. Họ còn ngửi thấy mùi bánh mới.

Siêu thị thử bắt chước, nhưng lời nhắn của họ in bằng máy. Của chúng tôi viết tay, không túi nào giống túi nào. Giờ ông cũng tự viết vài túi. Câu tôi thích nhất là: “Hôm qua tôi là bánh mì. Hôm nay tôi là một cuộc phiêu lưu.” Dạo này ông hầu như chẳng bỏ gì vào thùng rác, và ông nói chuyện không ngừng.""")

rws = (
 rw("He started to learn the violin five years ago.", "He has", "{learnt|learned|been learning} the violin for five years", "have V3 / been V-ing + for.", "started … ago → has been learning … for.", "Cậu ấy học vi-ô-lông được năm năm."),
 rw("“I am very busy today,” Susan said.", "Susan said that", "she was very busy that day", "Lùi thì; today → that day.", "am → was; today → that day.", "Susan nói hôm đó cô ấy rất bận."),
 rw("The transport strike stopped me from going to work.", "I was", "{stopped|prevented} from going to work by the transport strike || {unable|not able} to go to work because of the transport strike || unable to go to work due to the transport strike", "Bị động: be stopped from V-ing.", "stopped me → I was stopped.", "Cuộc đình công giao thông khiến tôi không đi làm được."),
 rw("He is your friend, and he is mine, too.", "Not only", "is he your friend, but he is also mine || is he your friend, but he is mine, too || is he your friend, but he is also my friend || is he your friend, but he's also mine || is he your friend, but he is my friend, too || is he your friend, but he is mine as well || is he your friend, but also mine", "Not only + đảo ngữ.", "Not only is he.", "Anh ấy không chỉ là bạn của bạn mà còn là bạn của tôi."),
 rw("It's a pity I can't speak Japanese.", "I wish", "I could speak Japanese || I {were|was} able to speak Japanese", "wish + could: ước ở hiện tại.", "can't → could.", "Ước gì tôi nói được tiếng Nhật."),
 """• has been learning for. • she was … that day. • was stopped from. • Not only is he. • I wish I could.""")

cues = (
 cu("The driver / not / see / the red light / so / he / not / stop.", "The driver {did not|didn't} see the red light, so he {did not|didn't} stop", "so + mệnh đề; quá khứ đơn.", "didn't see …, so he didn't stop.", "Tài xế không thấy đèn đỏ nên không dừng lại."),
 cu("Air pollution / be / one / the biggest problems / big cities.", "Air pollution is one of the biggest problems in big cities", "one of the + so sánh nhất.", "one of the biggest problems in.", "Ô nhiễm không khí là một trong những vấn đề lớn nhất ở các thành phố lớn."),
 cu("My brother / be / old / enough / go / school / himself.", "My brother is old enough to go to school by himself || My brother is old enough to go to school himself", "old enough to V; by himself.", "old enough to go … by himself.", "Em tôi đủ lớn để tự đi học."),
 cu("The harder / you / work, / the better / your results / be.", "The harder you work, the better your results {will be|are}", "So sánh kép.", "The harder …, the better ….", "Bạn học càng chăm, kết quả càng tốt."),
 cu("Children / should / teach / swim / an early age.", "Children should be taught {to swim|how to swim} {at|from} an early age", "should be V3; at an early age.", "should be taught to swim.", "Trẻ em nên được dạy bơi từ sớm."),
 """• so. • one of the biggest. • old enough to. • The harder …, the better. • should be taught.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
