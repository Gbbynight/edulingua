from kit8 import *

mcq = (
 mc(V, "My father wants to ___ smoking because it is bad for his health.", "quit|begin|assist|continue", "quit: từ bỏ.", "Hại sức khỏe → quit.", ("begin: bắt đầu.", "assist: giúp.", "continue: tiếp tục, trái ý."), "Bố tôi muốn bỏ thuốc lá vì hại sức khỏe."),
 mc(V, "Ba is very outgoing, but his brother is quite ___.", "reserved|sociable|generous|humorous", "reserved: kín đáo, dè dặt.", "Trái nghĩa với outgoing.", ("sociable: hòa đồng.", "generous: rộng lượng.", "humorous: hài hước."), "Ba rất cởi mở, còn em trai cậu ấy khá dè dặt."),
 mc(G, "I ___ the answer, but I'm not going to tell you.", "know|am knowing|am known|knowing", "know không dùng tiếp diễn.", "I know.", ("know không chia tiếp diễn.", "Bị động, sai nghĩa.", "Thiếu be."), "Mình biết câu trả lời, nhưng mình sẽ không nói đâu."),
 mc(V, "My school shirt doesn't ___ me now. The sleeves are far too short.", "fit|match|agree|equal", "fit: vừa (cỡ).", "Tay áo quá ngắn → không vừa.", ("match: hợp màu, hợp bộ.", "agree: đồng ý.", "equal: bằng."), "Áo đồng phục giờ không vừa nữa. Tay áo ngắn quá."),
 mc(G, "I found my old diary when I ___ for my passport.", "was looking|looked|have looked|am looking", "when + quá khứ tiếp diễn: việc đang diễn ra.", "found … when I was looking.", ("Cần hành động đang diễn ra.", "Sai thì.", "Sai thì."), "Mình tìm thấy nhật kí cũ khi đang tìm hộ chiếu."),
 mc(G, "Don't look now, but I think we ___.", "are being followed|are following|follow|followed", "Bị động hiện tại tiếp diễn.", "Có người theo ta → are being followed.", ("Chủ động, sai nghĩa.", "Chủ động, sai nghĩa.", "Chủ động, sai nghĩa."), "Đừng nhìn lại, mình nghĩ ta đang bị theo dõi."),
 mc(V, "Dinner is nearly ready. Could you ___ the table, please?", "lay|put|do|take", "lay the table: bày bàn ăn.", "Cụm lay the table.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Sắp có cơm rồi. Con bày bàn giúp mẹ nhé?"),
 mc(G, "Our neighbours are very ___ on camping.", "keen|fond|interested|eager", "keen on: thích.", "keen + on.", ("fond of.", "interested in.", "eager to V."), "Hàng xóm nhà tôi rất thích đi cắm trại."),
 mc(G, "Greenland is ___ any other island in the world.", "larger than|the largest|as larger as|the larger", "So sánh hơn + than any other + N số ít.", "larger than any other island.", ("Không đi với any other.", "Sai cấu trúc.", "Sai cấu trúc."), "Greenland lớn hơn mọi hòn đảo khác trên thế giới."),
 mc(C, "“Let's go to the cinema tonight.” – “___ I'm very tired.”", "I'd rather stay at home.|That's a good idea.|Yes, let's.|You're welcome.", "Từ chối khéo: I'd rather ….", "tired → muốn ở nhà.", ("Đồng ý, trái với I'm tired.", "Đồng ý, trái với I'm tired.", "Đáp lời cảm ơn."), "“Tối nay đi xem phim đi.” – “Mình thích ở nhà hơn. Mình mệt lắm.”"),
 """• know không tiếp diễn. • fit. • when + quá khứ tiếp diễn. • are being followed. • lay the table. • keen on. • larger than any other + N.""")

verbs = (
 vb("I'll tell Dad the news when he ___ (get) home.", "gets", "when + hiện tại đơn (tương lai).", "when → gets.", "Tôi sẽ báo tin cho bố khi bố về đến nhà."),
 vb("Most people prefer spending money to ___ (earn) it.", "earning", "prefer V-ing to V-ing.", "to → earning.", "Đa số thích tiêu tiền hơn kiếm tiền."),
 vb("The first aeroplane ___ (fly) by the Wright brothers in 1903.", "was flown", "Bị động quá khứ đơn: fly – flown.", "in 1903 → was flown.", "Chiếc máy bay đầu tiên được anh em nhà Wright lái năm 1903."),
 vb("Tom ___ (have) a shower when the telephone rang.", "was having", "Quá khứ tiếp diễn + when + quá khứ đơn.", "was having … when … rang.", "Tom đang tắm thì điện thoại reo."),
 vb("My uncle moved to Vinh in 2010 and he ___ (live) there since then.", "has lived || has been living", "since then → hiện tại hoàn thành.", "since then → has lived.", "Chú tôi chuyển đến Vinh năm 2010 và sống ở đó từ đấy."),
 """• when + hiện tại đơn. • prefer V-ing to V-ing. • was flown. • was having when. • has lived since.""")

wfs = (
 fw("All ___ to Hue were cancelled because of the storm. (FLY)", "flights", "fly → flight: chuyến bay.", "All + danh từ số nhiều.", "Mọi chuyến bay đến Huế bị hủy vì bão.", ["cancel|ˈkænsl|hủy"]),
 fw("There isn't much ___ for young people in this town. (ENTERTAIN)", "entertainment", "entertain → entertainment: sự giải trí.", "much + danh từ không đếm được.", "Thị trấn này không có nhiều trò giải trí cho giới trẻ.", ["entertainment|ˌentəˈteɪnmənt|sự giải trí"]),
 fw("It's ___ to complain. They never listen. (USE)", "useless", "use → useless: vô ích.", "Họ không nghe → useless.", "Phàn nàn cũng vô ích. Họ chẳng bao giờ nghe.", ["useless|ˈjuːsləs|vô ích"]),
 fw("She had a happy ___ in a fishing village. (CHILD)", "childhood", "child → childhood: tuổi thơ.", "a happy + danh từ.", "Cô ấy có tuổi thơ hạnh phúc ở làng chài.", ["childhood|ˈtʃaɪldhʊd|tuổi thơ"]),
 fw("The dove is a ___ of peace. (SYMBOLIZE)", "symbol", "symbolize → symbol: biểu tượng.", "a + danh từ.", "Chim bồ câu là biểu tượng của hòa bình.", ["symbol|ˈsɪmbl|biểu tượng"]),
 """• flight. • entertainment. • useless. • childhood. • symbol.""")

errors = (
 fix("Our teacher makes us [to learn] ten new words a day.", "learn", "make sb + V.", "to learn → learn.", "Cô giáo bắt chúng tôi học mười từ mới mỗi ngày."),
 fix("Can you tell me [that] the tickets are on sale yet?", "whether|if", "Câu hỏi Yes/No gián tiếp: whether/if.", "that → whether.", "Bạn cho mình biết vé đã bán chưa?"),
 fix("Running [two mile] a day is good exercise.", "two miles", "two + danh từ số nhiều.", "two mile → two miles.", "Chạy hai dặm mỗi ngày là bài tập tốt."),
 fix("The coach warned the boys [don't] swim out too far.", "not to", "warn sb not to V.", "don't → not to.", "Huấn luyện viên cảnh báo các cậu bé đừng bơi ra quá xa."),
 fix("Watching television is one of the most popular [kind] of entertainment.", "kinds", "one of + danh từ số nhiều.", "kind → kinds.", "Xem ti vi là một trong những loại giải trí phổ biến nhất."),
 """• make sb V. • whether/if. • two miles. • warn sb not to V. • one of + số nhiều.""")

preps = (
 pp("The plane will take ___ in ten minutes. Please turn off your phones.", "off", "take off: cất cánh.", "The plane → take off.", "Máy bay sẽ cất cánh sau mười phút. Vui lòng tắt điện thoại."),
 pp("The date of the meeting was changed ___ Monday to Thursday.", "from", "from … to.", "from Monday to Thursday.", "Ngày họp được đổi từ thứ Hai sang thứ Năm."),
 pp("I'm not good ___ remembering people's names.", "at", "good at + V-ing.", "good + at.", "Tôi không giỏi nhớ tên người."),
 pp("The children went ___ a run early this morning.", "for|on", "go for a run: đi chạy bộ.", "Cụm go for a run.", "Sáng sớm nay bọn trẻ đi chạy bộ."),
 pp("Mrs. Yen always treats her students ___ kindness.", "with", "treat sb with: đối xử với.", "treat … with kindness.", "Cô Yến luôn đối xử tử tế với học sinh."),
 """• take off. • from … to. • good at. • go for a run. • treat with.""")

cl = ("""Mickey Mouse was born on a train. In 1928 Walt Disney was travelling home from New York to California in a terrible mood. A company {1} just taken his most successful character, a rabbit called Oswald, away from him.

During the long journey he drew a small mouse {2} round ears and red trousers. He wanted to call it Mortimer, but his wife thought that this name was {3} serious for a mouse. She suggested Mickey instead.

The first two Mickey films had no sound, and nobody wanted to buy them. For the third one Disney did something new: the mouse whistled, danced and played music. Disney did the voice {4}, because he could not find the right actor. The film was shown in a New York cinema in November 1928, and people stood in line to see it twice. Since then Mickey has appeared in more than a hundred films, and he still looks as young {5} ever.""", [
 ("had", "Quá khứ hoàn thành: had + V3.", "had just taken."),
 ("with", "with: có (đặc điểm).", "a mouse with round ears."),
 ("too|rather|very|quite", "too + adj + for.", "too serious for a mouse."),
 ("himself", "Đại từ phản thân: tự mình.", "did the voice himself."),
 ("as", "as … as ever.", "as young as ever."),
], """• had just taken. • with + đặc điểm. • too … for. • himself. • as … as ever.""",
"""Chuột Mickey ra đời trên một chuyến tàu. Năm 1928, Walt Disney đang từ New York về California với tâm trạng tồi tệ. Một công ty {1} đã vừa lấy mất nhân vật thành công nhất của ông, chú thỏ Oswald.

Trong chuyến đi dài, ông vẽ một chú chuột nhỏ {2} có tai tròn và quần đỏ. Ông muốn gọi nó là Mortimer, nhưng vợ ông thấy tên này {3} quá nghiêm trang với một con chuột. Bà gợi ý tên Mickey.

Hai phim Mickey đầu tiên không có tiếng và chẳng ai muốn mua. Ở phim thứ ba Disney làm điều mới mẻ: chú chuột huýt sáo, nhảy múa và chơi nhạc. Disney {4} tự mình lồng tiếng vì không tìm được diễn viên phù hợp. Phim được chiếu ở một rạp New York tháng 11 năm 1928, và người ta xếp hàng để xem lần thứ hai. Từ đó Mickey đã xuất hiện trong hơn một trăm phim, và trông vẫn trẻ {5} như ngày nào.""")

reading = ("""Quyen's class had to make a presentation called “An Object with a Story”. Her classmates brought medals, old coins and even a sword. Quyen brought a rice pot with a hole in it.

Some of the boys laughed. Quyen waited until they were quiet. “This pot belonged to my great-grandmother,” she began. “In 1968 she lived in a small house near Quang Tri. One night the bombs came. She took her two children in her arms, and she put this pot on my grandfather's head because she had no helmet. He was four. A piece of metal hit the pot. You can see where it went in.” She turned the pot round. “It didn't come out on the other side.”

Nobody laughed now. “After the war my great-grandmother could not cook in it any more,” Quyen went on. “But she never threw it away. She used it to keep seeds in. Every spring she planted them, and then she put new ones in.”

At the end she took something out of the pot. It was a small paper bag for each student, and in each bag there were ten sunflower seeds. Today, if you walk past the school in May, you will see a yellow wall of flowers along the road.""", [
 ask("Why did some boys laugh at first?", "The pot didn't look special.|Quyen told a joke.|Quyen dropped the pot.|They had seen it before.", "Đọc đoạn 1 và 2.", "Bạn khác mang huân chương, kiếm; Quyên mang cái nồi thủng.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao lúc đầu có bạn cười? – Cái nồi trông tầm thường."),
 ask("What did the pot do in 1968?", "It saved a child's life.|It fed many soldiers.|It was sold for food.|It hid some money.", "Đọc đoạn 2.", "Mảnh kim loại trúng nồi nhưng không xuyên qua.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Năm 1968 cái nồi đã làm gì? – Cứu mạng một đứa trẻ."),
 ask("Who wore the pot?", "Quyen's grandfather|Quyen's great-grandmother|Quyen's father|A soldier", "Tìm on my grandfather's head.", "she put this pot on my grandfather's head.", ("Bà là người đội cho con.", "Bài không nhắc tới.", "Bài không nhắc tới."), "Ai đã đội cái nồi? – Ông của Quyên."),
 ask("How was the pot used after the war?", "To keep seeds|To cook rice|To carry water|To teach history", "Đọc đoạn 3.", "She used it to keep seeds in.", ("could not cook in it any more.", "Nồi thủng, bài không nói.", "Đó là việc của Quyên sau này."), "Sau chiến tranh nồi dùng làm gì? – Đựng hạt giống."),
 ask("What is the result of Quyen's presentation?", "There are flowers near the school.|Her classmates bought new pots.|She won a medal.|The school built a wall.", "Đọc đoạn cuối.", "a yellow wall of flowers along the road.", ("Bài không nói vậy.", "Bài không nói vậy.", "“wall of flowers” là hàng hoa, không phải tường."), "Kết quả bài thuyết trình? – Có hoa nở gần trường."),
], """Câu chuyện chiếc nồi thủng: chú ý trình tự thời gian và chi tiết ẩn ý.""",
"""Lớp Quyên phải thuyết trình với chủ đề “Một đồ vật có câu chuyện”. Các bạn mang huân chương, tiền xu cổ, có bạn mang cả kiếm. Quyên mang một cái nồi nấu cơm thủng.

Vài bạn trai cười. Quyên chờ đến khi các bạn im lặng. “Cái nồi này là của cụ mình,” bạn bắt đầu. “Năm 1968 cụ sống trong căn nhà nhỏ gần Quảng Trị. Một đêm bom dội xuống. Cụ ôm hai con vào lòng, và đội cái nồi này lên đầu ông mình vì cụ không có mũ sắt. Lúc đó ông bốn tuổi. Một mảnh kim loại bắn trúng nồi. Các bạn có thể thấy chỗ nó xuyên vào.” Bạn xoay cái nồi lại. “Nó không xuyên ra phía bên kia.”

Giờ không ai cười nữa. “Sau chiến tranh cụ mình không nấu bằng nồi này được nữa,” Quyên kể tiếp. “Nhưng cụ không bao giờ vứt nó đi. Cụ dùng để đựng hạt giống. Mỗi mùa xuân cụ đem gieo, rồi lại cho hạt mới vào.”

Cuối cùng bạn lấy từ trong nồi ra một thứ. Đó là một túi giấy nhỏ cho từng bạn, mỗi túi có mười hạt hướng dương. Ngày nay, nếu đi ngang trường vào tháng Năm, bạn sẽ thấy một bức tường hoa vàng dọc con đường.""")

rws = (
 rw("Nobody saw her at the party.", "She", "{was not|wasn't} seen at the party || was not seen {by anyone|by anybody} at the party || wasn't seen {by anyone|by anybody} at the party || was not seen at the party {by anyone|by anybody} || wasn't seen at the party {by anyone|by anybody}", "Bị động quá khứ đơn phủ định.", "Nobody saw → wasn't seen.", "Không ai thấy cô ấy ở bữa tiệc."),
 rw("“Will you go to the concert with your friends?” her father asked her.", "Her father asked her", "{if|whether} she would go to the concert with her friends", "Câu hỏi gián tiếp Yes/No; will → would.", "Will you → if she would.", "Bố hỏi cô ấy có đi xem hòa nhạc với bạn không."),
 rw("No one in the factory works as hard as Barbara.", "Barbara works", "{the hardest|hardest} in the factory || harder than {anyone else|anybody else|everyone else} in the factory || harder than any other {person|worker} in the factory || the hardest of all in the factory", "So sánh nhất của trạng từ hard.", "No one … as hard as → the hardest.", "Barbara làm việc chăm nhất nhà máy."),
 rw("We last saw him in 2019.", "We haven't", "seen him since 2019", "last + quá khứ → haven't V3 since.", "last saw … in → haven't seen since.", "Chúng tôi không gặp anh ấy từ năm 2019."),
 rw("The traffic was terrible, so they arrived late.", "Because of", "the terrible traffic, they arrived late || the fact that the traffic was terrible, they arrived late", "because of + cụm danh từ.", "The traffic was terrible → the terrible traffic.", "Vì giao thông tồi tệ nên họ đến muộn."),
 """• wasn't seen. • asked if … would. • the hardest. • haven't seen since. • because of + N.""")

cues = (
 cu("The shopkeeper / tell / his customers / bring / the shoes / back / if / they / not / fit.", "The shopkeeper told his customers to bring the shoes back if they {did not|didn't} fit || The shopkeeper told his customers to bring back the shoes if they {did not|didn't} fit || The shopkeeper told his customers to bring the shoes back if they {do not|don't} fit || The shopkeeper told his customers to bring back the shoes if they {do not|don't} fit", "tell sb to V.", "told … to bring … back.", "Chủ tiệm bảo khách mang giày trả lại nếu không vừa."),
 cu("My grandfather / used / tell / us / stories / until / we / fall / asleep.", "My grandfather used to tell us stories until we fell asleep", "used to V; until + quá khứ đơn.", "used to tell … until we fell.", "Ông tôi từng kể chuyện đến khi chúng tôi ngủ."),
 cu("Being / a doctor / be / hard / but / very / useful / job.", "Being a doctor is a hard but very useful job", "V-ing làm chủ ngữ + động từ số ít.", "Being a doctor is a … job.", "Làm bác sĩ là một công việc vất vả nhưng rất có ích."),
 cu("Last summer / we / spend / a week / Hoi An / and / not / want / leave.", "Last summer we spent a week in Hoi An and {did not|didn't} want to leave || Last summer, we spent a week in Hoi An and {did not|didn't} want to leave", "spend + thời gian + in + nơi.", "spent a week in … didn't want to.", "Hè năm ngoái chúng tôi ở Hội An một tuần và không muốn về."),
 cu("Unless / you / finish / your homework, / you / not / allow / go out.", "Unless you finish your homework, you {will not|won't} be allowed to go out || Unless you finish your homework, you {are not|aren't} allowed to go out", "Unless + hiện tại đơn; bị động tương lai.", "won't be allowed to go out.", "Nếu chưa làm xong bài tập, con sẽ không được phép ra ngoài."),
 """• tell sb to V. • used to V until. • V-ing + is. • spend a week in. • Unless.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
