from kit8 import *

mcq = (
 mc(G, "“Who sings best in your class?” – “Mai ___.”", "does|sings it|is|has", "Dùng trợ động từ thay cho cả động từ.", "sings → does.", ("Thừa it.", "Câu hỏi dùng động từ thường.", "Sai trợ động từ."), "“Ai hát hay nhất lớp bạn?” – “Mai.”"),
 mc(G, "“Will you come to the match?” – “I will if I ___ any homework.”", "don't have|won't have|didn't have|am not having", "if + hiện tại đơn.", "will … if I don't have.", ("Không dùng will sau if.", "Loại 2.", "have không dùng tiếp diễn nghĩa này."), "“Bạn có đi xem trận đấu không?” – “Có, nếu mình không có bài tập.”"),
 mc(G, "I think he ___ better not drive so fast on this road.", "had|should|would|could", "had better (not) + V.", "had better not drive.", ("should không đi với better.", "would rather.", "could không đi với better."), "Tôi nghĩ anh ấy không nên lái nhanh thế trên đường này."),
 mc(G, "Everybody in both cars ___ safe after the accident.", "was|were|are|have been", "everybody + động từ số ít.", "everybody was.", ("everybody là số ít.", "everybody là số ít.", "everybody là số ít."), "Mọi người trên cả hai xe đều an toàn sau tai nạn."),
 mc(G, "Let's go out for a walk, ___?", "shall we|will we|don't we|let we", "Let's …, shall we?", "Let's → shall we.", ("Sai câu hỏi đuôi.", "Sai câu hỏi đuôi.", "Sai câu hỏi đuôi."), "Ta đi dạo nhé?"),
 mc(G, "Too much salt can do great harm ___ your heart.", "to|for|with|in", "do harm to: gây hại cho.", "harm + to.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Quá nhiều muối có thể gây hại lớn cho tim."),
 mc(G, "My father is taking three days ___ next month to help my uncle move house.", "off|out|over|away", "take … days off: nghỉ phép.", "three days off.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Tháng sau bố tôi nghỉ ba ngày để giúp chú chuyển nhà."),
 mc(G, "The monitor is responsible ___ the teacher for keeping the class quiet.", "to|with|in|on", "responsible to sb for sth.", "to the teacher for keeping.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Lớp trưởng chịu trách nhiệm trước cô giáo về việc giữ lớp trật tự."),
 mc(G, "Not a very good film, ___?", "was it|wasn't it|did it|is he", "Câu rút gọn phủ định → đuôi khẳng định.", "(It was) not … → was it.", ("Vế trước phủ định.", "Thiếu động từ be.", "film → it."), "Phim không hay lắm nhỉ?"),
 mc(C, "“Hurry up! There are only ___ seats left.” – “I'm coming!”", "a few|a little|much|plenty", "a few + danh từ đếm được số nhiều.", "seats → a few.", ("a little + không đếm được.", "much + không đếm được.", "plenty of."), "“Nhanh lên! Chỉ còn vài chỗ thôi.” – “Tới đây!”"),
 """• does thay động từ. • had better not. • everybody was. • Let's, shall we? • harm to. • days off. • responsible to sb for sth. • a few seats.""")

verbs = (
 vb("The police haven't found the ___ (steal) jewels yet.", "stolen", "V3 làm tính từ: stolen jewels.", "steal → stolen.", "Cảnh sát chưa tìm thấy số nữ trang bị lấy cắp."),
 vb("Do you remember ___ (try) this kind of food before?", "trying || having tried", "remember + V-ing: nhớ đã làm.", "before → trying.", "Bạn có nhớ đã từng thử món này không?"),
 vb("Nam said that if it ___ (rain) that night, he would stay at home.", "rained", "Câu gián tiếp: if + quá khứ đơn, would.", "would → rained.", "Nam nói nếu tối đó mưa thì cậu ấy ở nhà."),
 vb("You ___ (tell) what to do as soon as you get there.", "will be told || 'll be told", "Bị động tương lai: will be V3.", "as soon as you get → will be told.", "Bạn sẽ được chỉ dẫn ngay khi tới đó."),
 vb("When Peter was a child in Australia, he ___ (swim) almost every day.", "swam || used to swim", "Thói quen quá khứ → quá khứ đơn.", "was → swam.", "Hồi nhỏ ở Úc, Peter bơi gần như mỗi ngày."),
 """• stolen jewels. • remember V-ing. • said that if + quá khứ. • will be told. • swim – swam – swum.""")

wfs = (
 fw("There was no ___ for his absence yesterday. (EXPLAIN)", "explanation", "explain → explanation (bỏ i).", "no + danh từ.", "Không có lời giải thích nào cho việc cậu ấy vắng hôm qua.", ["absence|ˈæbsəns|sự vắng mặt"]),
 fw("Turn off the TV. I can't ___ on my book. (CONCENTRATION)", "concentrate", "concentration → concentrate on: tập trung.", "can't + động từ.", "Tắt ti vi đi. Mình không tập trung đọc sách được.", ["concentrate|ˈkɒnsntreɪt|tập trung"]),
 fw("The laptop ___ on TV this morning is very cheap. (ADVERTISEMENT)", "advertised", "advertisement → advertise; V3 rút gọn: advertised.", "laptop (which was) advertised.", "Máy tính xách tay quảng cáo trên ti vi sáng nay rất rẻ.", ["advertise|ˈædvətaɪz|quảng cáo"]),
 fw("The students answered all the questions ___. (CONFIDENT)", "confidently", "confident → confidently.", "answered + trạng từ.", "Học sinh tự tin trả lời mọi câu hỏi.", ["confidently|ˈkɒnfɪdəntli|một cách tự tin"]),
 fw("Is it ___ to book tickets in advance? (NECESSITY)", "necessary", "necessity → necessary: cần thiết.", "Is it + tính từ + to V.", "Có cần đặt vé trước không?", ["necessary|ˈnesəsəri|cần thiết"]),
 """• explanation. • concentrate. • advertised. • confidently. • necessary.""")

errors = (
 fix("Christmas songs [are] sung in this village eight hundred years ago.", "were", "ago → quá khứ đơn.", "are → were.", "Tám trăm năm trước người làng này đã hát thánh ca Giáng sinh."),
 fix("Would you mind if I [borrow] your umbrella until Monday?", "borrowed", "Would you mind if I + quá khứ đơn.", "borrow → borrowed.", "Mình mượn ô của bạn đến thứ Hai có được không?"),
 fix("He always avoids [to meet] me.", "meeting", "avoid + V-ing.", "to meet → meeting.", "Anh ta luôn tránh gặp tôi."),
 fix("She did not say anything in order [to not] make him angry.", "not to", "in order not to V.", "to not → not to.", "Cô ấy im lặng để không làm anh ấy giận."),
 fix("The twins hardly ever talk to [each another].", "each other|one another", "each other: lẫn nhau.", "each another → each other.", "Cặp sinh đôi hiếm khi nói chuyện với nhau."),
 """• were … ago. • Would you mind if I + quá khứ. • avoid V-ing. • in order not to. • each other.""")

preps = (
 pp("“Chi Pheo” is a famous story ___ Nam Cao.", "by", "tác phẩm + by + tác giả.", "a story by Nam Cao.", "“Chí Phèo” là truyện nổi tiếng của Nam Cao."),
 pp("You should book your seats ___ advance.", "in", "in advance: trước.", "Cụm in advance.", "Bạn nên đặt chỗ trước."),
 pp("The old teacher retired ___ the age of sixty.", "at", "at the age of.", "at the age of sixty.", "Thầy giáo già nghỉ hưu năm sáu mươi tuổi."),
 pp("Her answer was quite different ___ what I had expected.", "from|to|than", "different from.", "different + from.", "Câu trả lời của cô ấy khác hẳn điều tôi mong đợi."),
 pp("The bus was held ___ in traffic, so we arrived late.", "up", "be held up: bị kẹt, chậm trễ.", "held up in traffic.", "Xe buýt bị kẹt đường nên chúng tôi đến muộn."),
 """• by + tác giả. • in advance. • at the age of. • different from. • be held up.""")

cl = ("""Nobody knows exactly who told the first ghost story, but people have enjoyed being frightened {1} a very long time. Even the Romans wrote about a house in Athens where a ghost walked at night with chains on its feet.

Why do we like it? Scientists say that when we are afraid, our heart beats {2} and our body fills with energy. If we know that we are really safe – on a sofa, for example, {3} a blanket – this energy feels good.

One of the most famous scary stories was born on a wet summer night in 1816. A group of friends were staying by a lake in Switzerland. It rained so much that they could not {4} out, so they decided to write ghost stories. Mary Shelley, who was only eighteen, could not think of anything at first. Then one night she had a terrible dream about a scientist {5} made a man out of dead bodies. She called her story “Frankenstein”.""", [
 ("for", "for + khoảng thời gian.", "for a very long time."),
 ("faster|fast|quickly|harder|rapidly|hard|quicker|louder", "beat faster: đập nhanh hơn.", "heart beats faster."),
 ("under|beneath|with|in", "under a blanket: dưới chăn.", "on a sofa, under a blanket."),
 ("go|get", "go out: ra ngoài.", "could not go out."),
 ("who|that", "who chỉ người.", "a scientist who made."),
], """• for a long time. • beat faster. • under a blanket. • go out. • who.""",
"""Không ai biết chính xác người đầu tiên kể chuyện ma là ai, nhưng con người thích bị dọa {1} suốt thời gian rất dài. Ngay cả người La Mã cũng viết về một ngôi nhà ở Athens có con ma đêm đêm đi lại với dây xích ở chân.

Vì sao ta thích thế? Các nhà khoa học nói khi sợ, tim ta đập {2} nhanh hơn và cơ thể tràn đầy năng lượng. Nếu ta biết mình thật sự an toàn – chẳng hạn trên ghế sô pha, {3} dưới tấm chăn – nguồn năng lượng ấy rất dễ chịu.

Một trong những truyện rùng rợn nổi tiếng nhất ra đời vào một đêm hè mưa năm 1816. Một nhóm bạn đang ở bên hồ tại Thụy Sĩ. Trời mưa nhiều đến mức họ không {4} đi ra ngoài được, nên họ quyết định viết truyện ma. Mary Shelley, mới mười tám tuổi, lúc đầu không nghĩ ra gì. Rồi một đêm cô mơ thấy ác mộng về một nhà khoa học {5} người đã tạo ra một con người từ các xác chết. Cô đặt tên truyện là “Frankenstein”.""")

reading = ("""Carol singing is an old custom in Britain. Groups of people walk from house to house in December, sing Christmas songs and collect money for poor families. In the village of Alderton, however, the most famous singer was a donkey.

It began eleven years ago. The singers had borrowed a donkey called Biscuit from a farm because the children wanted it to carry the collecting boxes. At the first house everything went well. At the second house, just when the choir reached the highest note of the song, Biscuit lifted his head and joined in. It was so loud that a cat fell off the roof.

Nobody could sing for laughing. But an old man opened his window and put a twenty-pound note in the box. “I haven't laughed like that since my wife died,” he said. “Can he do it again?”

He could. He did it at every door, always on the same note. That night the singers collected four times as much as the year before. The local newspaper wrote about it, and the next December people came from other towns to hear the donkey.

Biscuit stopped working last winter because his legs are weak now. But when the choir passes his farm and reaches that note, a familiar voice still answers from the dark.""", [
 ask("Why do carol singers go from house to house?", "To raise money for people in need|To sell songs|To visit their friends|To look after animals", "Đọc đoạn 1.", "collect money for poor families.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Người hát thánh ca đi từng nhà để làm gì? – Quyên tiền giúp người khó khăn."),
 ask("Why was Biscuit brought along at first?", "To carry the boxes|To sing|To make people laugh|To pull a cart of children", "Đọc đoạn 2.", "the children wanted it to carry the collecting boxes.", ("Chuyện hát là bất ngờ.", "Chuyện cười là bất ngờ.", "Bài không nói vậy."), "Lúc đầu Biscuit đi theo để làm gì? – Chở hộp quyên tiền."),
 ask("Why did the old man give money?", "The donkey had cheered him up.|He was a singer.|He was sorry for the cat.|He owned the farm.", "Đọc đoạn 3.", "I haven't laughed like that since my wife died.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông cụ cho tiền? – Con lừa làm ông vui."),
 ask("What was the result of the first evening with Biscuit?", "The singers got much more money.|The singers lost their boxes.|People closed their doors.|The choir stopped singing for ever.", "Đọc đoạn 4.", "collected four times as much as the year before.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Kết quả buổi tối đầu tiên? – Quyên được nhiều tiền hơn hẳn."),
 ask("What is the “familiar voice” in the last sentence?", "Biscuit's|The old man's|A child's|The farmer's", "Suy luận: from his farm, that note.", "Biscuit vẫn cất tiếng ở nốt ấy.", ("Ông cụ ở nhà khác.", "Bài không nói vậy.", "Bài không nói vậy."), "“Giọng quen thuộc” là của ai? – Của Biscuit."),
], """Chú lừa biết hát: mạch truyện và chi tiết ẩn ý cuối bài.""",
"""Hát thánh ca là phong tục lâu đời ở Anh. Tháng Mười hai, từng nhóm người đi từ nhà này sang nhà khác hát mừng Giáng sinh và quyên tiền cho gia đình nghèo. Tuy nhiên, ở làng Alderton, ca sĩ nổi tiếng nhất lại là một chú lừa.

Chuyện bắt đầu mười một năm trước. Đội hát mượn chú lừa Biscuit ở một trang trại vì bọn trẻ muốn nó chở hộp quyên tiền. Ở nhà đầu tiên mọi việc suôn sẻ. Đến nhà thứ hai, đúng lúc ca đoàn lên nốt cao nhất, Biscuit ngẩng đầu và cất tiếng theo. To đến mức một con mèo rơi khỏi mái nhà.

Chẳng ai hát nổi vì cười. Nhưng một ông cụ mở cửa sổ và bỏ tờ hai mươi bảng vào hộp. “Từ khi vợ tôi mất, tôi chưa cười như thế,” ông nói. “Nó làm lại được không?”

Được. Nhà nào nó cũng làm thế, luôn đúng nốt ấy. Tối đó đội hát quyên được gấp bốn lần năm trước. Báo địa phương đưa tin, và tháng Mười hai năm sau người ở thị trấn khác kéo đến nghe chú lừa.

Mùa đông vừa rồi Biscuit nghỉ vì chân đã yếu. Nhưng khi ca đoàn đi ngang trang trại và lên đến nốt ấy, một giọng quen thuộc vẫn đáp lại từ trong bóng tối.""")

rws = (
 rw("Do they teach French at your school?", "Is", "French taught at your school || French taught {in|at} your school", "Câu hỏi bị động hiện tại đơn.", "Do they teach → Is French taught.", "Trường bạn có dạy tiếng Pháp không?"),
 rw("Tom is the best swimmer in our class.", "No one in our class", "swims as well as Tom {does|} || swims better than Tom || can swim as well as Tom || can swim better than Tom || is a better swimmer than Tom || can swim as well as Tom does || swims better than Tom does || can swim better than Tom does || is as good a swimmer as Tom", "So sánh nhất → No one … as … as.", "the best swimmer → swims as well as.", "Không ai trong lớp bơi giỏi bằng Tom."),
 rw("“Don't make so much noise,” the teacher told us.", "The teacher asked us", "not to make so much noise", "ask sb not to V.", "Don't make → not to make.", "Cô giáo yêu cầu chúng tôi không làm ồn."),
 rw("She couldn't concentrate because it was noisy.", "The noise made", "it {hard|difficult|impossible} for her to concentrate || her unable to concentrate", "make it + adj + for sb + to V.", "couldn't concentrate → hard to concentrate.", "Tiếng ồn khiến cô ấy khó tập trung."),
 rw("This is my first visit to Ca Mau.", "I have", "never {been to|visited} Ca Mau before || not {been to|visited} Ca Mau before || never been to Ca Mau || never visited Ca Mau", "have never been to … before.", "first visit → never before.", "Trước đây tôi chưa từng đến Cà Mau."),
 """• Is … taught? • as well as. • ask sb not to. • make it hard to. • have never been to.""")

cues = (
 cu("I / not / think / this play / write / Shakespeare.", "I {don't|do not} think {this play|that this play} was written by Shakespeare", "I don't think + mệnh đề bị động.", "was written by.", "Tôi không nghĩ vở kịch này do Shakespeare viết."),
 cu("My brother / want / buy / the laptop / advertise / television / this morning.", "My brother wants to buy the laptop advertised on television this morning || My brother wants to buy the laptop {which|that} was advertised on television this morning || My brother wanted to buy the laptop advertised on television this morning", "V3 rút gọn; on television.", "wants to buy the laptop advertised on.", "Anh tôi muốn mua máy tính quảng cáo trên ti vi sáng nay."),
 cu("The boy / talk / your mother / over there / be / my classmate.", "The boy talking to your mother over there is my classmate || The boy who is talking to your mother over there is my classmate || The boy that is talking to your mother over there is my classmate", "V-ing rút gọn; talk to.", "talking to your mother … is.", "Cậu bé đang nói chuyện với mẹ bạn đằng kia là bạn cùng lớp mình."),
 cu("Mai / find / hard / sleep / because / the noise / the street.", "Mai {found|finds} it hard to sleep because of the noise {in|from|on} the street", "find it hard to V; because of + N.", "found it hard … because of.", "Mai thấy khó ngủ vì tiếng ồn ngoài phố."),
 cu("How often / you / should / have / your teeth / check?", "How often should you have your teeth checked", "have sth V3.", "should you have … checked.", "Bạn nên đi khám răng bao lâu một lần?"),
 """• was written by. • V3 rút gọn. • V-ing rút gọn. • find it hard; because of. • have sth checked.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
