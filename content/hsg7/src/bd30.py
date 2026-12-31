from kit7 import *

mcq = (
 mc(V, "To jog means to ___.", "run slowly|run fast|walk quickly|jump high", "jog: chạy bộ chậm.", "jog = run slowly.", ("run fast: chạy nhanh (sprint).", "walk quickly: đi nhanh.", "jump high: nhảy cao."), "Jog nghĩa là chạy chậm."),
 mc(V, "“My uncle quit smoking.” “Quit” means ___.", "gave up|took up|went on|looked for", "quit = give up: từ bỏ.", "quit smoking = gave up smoking.", ("take up: bắt đầu.", "go on: tiếp tục.", "look for: tìm kiếm."), "“Chú tôi bỏ thuốc.” Quit nghĩa là từ bỏ."),
 mc(V, "If you reduce something, you make it ___.", "smaller|larger|stronger|louder", "reduce: giảm, làm nhỏ đi.", "reduce → smaller.", ("larger: lớn hơn, trái nghĩa.", "stronger: mạnh hơn.", "louder: to tiếng hơn."), "Reduce nghĩa là làm cho nhỏ hoặc ít đi."),
 mc(V, "The opposite of “success” is ___.", "failure|difficulty|pride|harm", "success >< failure: thành công – thất bại.", "Từ trái nghĩa là failure.", ("difficulty: khó khăn.", "pride: niềm tự hào.", "harm: tổn hại."), "Từ trái nghĩa với success là failure."),
 mc(V, "Ba loves meeting people, but his brother is quite ___.", "shy|outgoing|sociable|friendly", "shy: nhút nhát.", "but → trái nghĩa với thích gặp người.", ("outgoing: cởi mở.", "sociable: hòa đồng.", "friendly: thân thiện."), "Ba thích gặp gỡ mọi người nhưng em trai khá nhút nhát."),
 mc(G, "I think I'll take these gloves. They ___ me really well.", "fit|are fitting|have fit|are fitted", "fit không chia tiếp diễn; hiện tại đơn.", "They fit me well.", ("fit (vừa) không dùng tiếp diễn.", "Không dùng hoàn thành.", "Không dùng bị động."), "Tôi sẽ mua đôi găng này. Chúng vừa tay tôi."),
 mc(G, "I'll give Mum the letter when she ___ home.", "gets|will get|is going to get|got", "when chỉ tương lai + hiện tại đơn.", "when she gets home.", ("Sau when không dùng will.", "Sau when không dùng tương lai.", "Không phải quá khứ."), "Tôi sẽ đưa mẹ lá thư khi mẹ về nhà."),
 mc(G, "“What are you doing?” – “___. I'm just thinking.”", "Nothing|Anything|Everything|None", "Nothing: không làm gì.", "Trả lời ngắn → Nothing.", ("Anything cần not.", "Everything: mọi thứ, trái nghĩa.", "None: không ai/cái nào trong số."), "“Bạn đang làm gì đấy?” – “Không làm gì. Mình chỉ đang suy nghĩ.”"),
 mc(G, "Sorry, I ___ the answer now. Can you give me a minute?", "don't remember|am not remembering|not remember|didn't remember", "remember không chia tiếp diễn.", "now nhưng động từ trạng thái → hiện tại đơn.", ("remember (nhớ) không dùng tiếp diễn.", "Thiếu trợ động từ.", "now là hiện tại."), "Xin lỗi, giờ tôi không nhớ câu trả lời. Cho tôi một phút nhé?"),
 mc(C, "“Is it all right if I sit here?” – “___”", "Yes, go ahead.|No, thank you.|Yes, I'm all right.|It's half past two.", "Go ahead: cứ tự nhiên.", "Cho phép ngồi.", ("Dùng từ chối lời mời.", "Trả lời câu hỏi sức khỏe.", "Trả lời giờ."), "“Mình ngồi đây được không?” – “Được, cứ tự nhiên.”"),
 """• jog = run slowly. • quit = give up. • reduce. • success >< failure. • shy. • fit. • when + hiện tại đơn. • Nothing. • remember không dùng tiếp diễn.""")

verbs = (
 vb("Laura ___ (drive) to work when she heard the news on the radio.", "was driving", "Quá khứ tiếp diễn + when + quá khứ đơn.", "heard → was driving.", "Laura đang lái xe đi làm thì nghe tin trên đài."),
 vb("He pretended ___ (not see) me.", "not to see", "pretend (not) to V: giả vờ.", "pretended → not to see.", "Anh ta giả vờ không nhìn thấy tôi."),
 vb("The dinner ___ (cook) by the time our guests came.", "had been cooked || was cooked", "Bị động quá khứ hoàn thành: had been V3.", "by the time … came → had been cooked.", "Bữa tối đã được nấu xong trước khi khách đến."),
 vb("I'm sure I ___ (meet) that man before.", "{have|'ve} met", "before → hiện tại hoàn thành.", "before → have met.", "Tôi chắc chắn đã gặp người đàn ông đó rồi."),
 vb("It's no use ___ (cry) over a broken toy.", "crying", "It's no use + V-ing: vô ích.", "no use → crying.", "Khóc vì món đồ chơi hỏng cũng vô ích."),
 """• was driving when. • pretend not to V. • had been V3. • have met before. • It's no use V-ing.""")

wfs = (
 fw("There is plenty of ___ for young people in this town. (ENTERTAIN)", "entertainment", "entertain → entertainment: sự giải trí.", "plenty of + danh từ.", "Thị trấn này có nhiều hoạt động giải trí cho giới trẻ.", ["entertainment|ˌentəˈteɪnmənt|sự giải trí"]),
 fw("Many people died in the ___ between the two villages long ago. (FIGHT)", "fighting|fight", "fight → fighting: trận đánh.", "the + danh từ.", "Nhiều người chết trong trận đánh giữa hai làng từ xưa.", ["fighting|ˈfaɪtɪŋ|trận đánh"]),
 fw("My dream is to be a great ___ like Isaac Newton. (MATHEMATICS)", "mathematician", "mathematics → mathematician: nhà toán học.", "a great + danh từ chỉ người.", "Ước mơ của tôi là thành nhà toán học vĩ đại như Isaac Newton.", ["mathematician|ˌmæθəməˈtɪʃn|nhà toán học"]),
 fw("The ___ of this lake is about twenty metres. (DEEP)", "depth", "deep → depth: độ sâu.", "The + danh từ + of.", "Hồ này sâu khoảng hai mươi mét.", ["depth|depθ|độ sâu"]),
 fw("He's so ___ that he never says thank you. (POLITE)", "impolite", "polite → impolite: bất lịch sự.", "never says thank you → phủ định.", "Anh ta bất lịch sự đến mức không bao giờ nói cảm ơn.", ["impolite|ˌɪmpəˈlaɪt|bất lịch sự"]),
 """• entertain → entertainment. • fighting. • mathematician. • deep → depth. • impolite.""")

errors = (
 fix("I'm looking forward to [see] my cousins again.", "seeing", "look forward to + V-ing.", "see → seeing.", "Tôi mong gặp lại các anh em họ."),
 fix("The more he earns, the [most] he spends.", "more", "The + so sánh hơn, the + so sánh hơn.", "most → more.", "Anh ta kiếm càng nhiều thì tiêu càng nhiều."),
 fix("She didn't [bought] anything at the market.", "buy", "didn't + V nguyên mẫu.", "bought → buy.", "Cô ấy không mua gì ở chợ."),
 fix("We must find a way to stop people from [cut] down trees.", "cutting", "stop sb from V-ing.", "cut → cutting.", "Ta phải tìm cách ngăn người ta chặt cây."),
 fix("The scissors [is] in the top drawer.", "are", "scissors là danh từ số nhiều.", "is → are.", "Cái kéo ở ngăn kéo trên cùng."),
 """• look forward to V-ing. • The more, the more. • didn't + V. • stop sb from V-ing. • scissors are.""")

preps = (
 pp("All flights were cancelled due ___ the fog.", "to", "due to: vì, do.", "due + to.", "Tất cả chuyến bay bị hủy vì sương mù."),
 pp("My grandfather was a sailor ___ his twenties.", "in", "in one's twenties: ở tuổi hai mươi mấy.", "in his twenties.", "Ông tôi là thủy thủ hồi ngoài hai mươi tuổi."),
 pp("Are you ready ___ the maths test?", "for", "ready for: sẵn sàng cho.", "ready + for.", "Bạn sẵn sàng cho bài kiểm tra Toán chưa?"),
 pp("The key ___ this door is under the flowerpot.", "to|for", "the key to: chìa khóa của.", "the key to this door.", "Chìa khóa cửa này ở dưới chậu hoa."),
 pp("Hoa is standing ___ the front of the queue.", "at", "at the front of: ở đầu.", "at the front of the queue.", "Hoa đang đứng đầu hàng."),
 """• due to • in his twenties • ready for • the key to • at the front of""")

cl = ("""The first long bicycle race in history went from Paris to Rouen in 1869. The riders sat on heavy machines, and many of them finished hours {1} the winner.

The most famous race today is the Tour de France. It began in 1903, when a newspaper wanted to {2} more copies. Sixty riders started, but only twenty-one of them reached the end. In those days nobody was allowed to help the riders. {3} his bicycle broke in 1913, a man called Christophe had to carry it fourteen kilometres to a village and repair it himself. A boy helped him with the fire, and for this Christophe {4} punished!

Now each team has doctors, cooks and cars full of spare wheels. The race lasts three weeks, and the riders climb some of the highest mountains in Europe. But one old custom has not changed since 1919: the leader still {5} a yellow shirt, because the newspaper that started the race was printed on yellow paper.""", [
 ("after|behind", "hours after/behind: sau nhiều giờ.", "về đích sau người thắng nhiều giờ."),
 ("sell", "want + to V.", "báo muốn bán nhiều bản hơn."),
 ("When|After|As|Once|Because|Since", "When: khi.", "Khi xe hỏng, ông phải vác."),
 ("was|got", "Bị động quá khứ đơn: was + V3.", "Christophe was punished."),
 ("wears", "Hiện tại đơn, chủ ngữ số ít.", "the leader still wears a yellow shirt."),
], """• hours after. • want to sell. • When. • was punished. • wears a shirt.""",
"""Cuộc đua xe đạp đường dài đầu tiên trong lịch sử đi từ Paris đến Rouen năm 1869. Các tay đua ngồi trên những cỗ máy nặng nề, và nhiều người về đích {1} sau người thắng hàng giờ.

Cuộc đua nổi tiếng nhất ngày nay là Tour de France. Nó bắt đầu năm 1903, khi một tờ báo muốn {2} bán nhiều bản hơn. Sáu mươi tay đua xuất phát nhưng chỉ hai mươi mốt người về đích. Thời đó không ai được phép giúp tay đua. {3} Khi xe hỏng năm 1913, một người tên Christophe phải vác xe mười bốn cây số đến một ngôi làng và tự sửa. Một cậu bé giúp ông nhóm lửa, và vì thế Christophe {4} đã bị phạt!

Giờ mỗi đội có bác sĩ, đầu bếp và những chiếc ô tô đầy bánh xe dự phòng. Cuộc đua kéo dài ba tuần, và các tay đua leo những ngọn núi thuộc loại cao nhất châu Âu. Nhưng có một tục lệ không đổi từ năm 1919: người dẫn đầu vẫn {5} mặc áo vàng, vì tờ báo mở ra cuộc đua được in trên giấy vàng.""")

reading = ("""Once there was a king who loved stories. He promised a bag of gold to anyone who could tell him a story that never ended. Many people came. Some talked for a week, some for a month, but in the end every story stopped, and the storytellers went home with nothing.

One day a farmer's daughter came to the palace. “There was once a rich man,” she began, “who built a huge barn and filled it with rice. But he left one tiny hole in the roof. An ant came in through the hole and carried away one grain of rice. Then another ant came in and carried away another grain of rice. Then another ant came in …”

“Yes, yes,” said the king after an hour. “They took all the rice. What happened next?” “I can't tell you that yet, sir,” the girl answered politely. “They have not finished. Then another ant came in and carried away another grain of rice.”

On the third day the king put his hands over his ears. “Take the gold!” he shouted. “Take two bags, but please stop!” The girl thanked him. With the money her village built a school, and there, they say, the children learnt to tell very short stories.""", [
 ask("What did the king want?", "A story without an end|A story about gold|A short and funny story|A story about farmers", "Tìm never ended ở đoạn 1.", "a story that never ended.", ("Vàng là phần thưởng.", "Vua muốn chuyện không có hồi kết.", "Bài không nói vậy."), "Nhà vua muốn gì? – Một câu chuyện không có hồi kết."),
 ask("Why did the other storytellers get nothing?", "Their stories came to an end.|Their stories were too sad.|They asked for too much gold.|They talked too loudly.", "Tìm in the end every story stopped.", "every story stopped → không đạt yêu cầu.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao những người kể chuyện khác không được gì? – Chuyện của họ kết thúc."),
 ask("How did the ants get into the barn?", "Through a hole in the roof|Through the door|Under the wall|Through a window", "Tìm hole ở đoạn 2.", "one tiny hole in the roof.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Kiến vào kho bằng cách nào? – Qua lỗ trên mái."),
 ask("How did the king feel on the third day?", "He could not listen any more.|He was very interested.|He was afraid of ants.|He was sad for the rich man.", "Tìm put his hands over his ears.", "Bịt tai và xin cô dừng lại.", ("Vua xin dừng chuyện.", "Bài không nói vậy.", "Bài không nói vậy."), "Ngày thứ ba nhà vua thấy thế nào? – Không thể nghe thêm nữa."),
 ask("Which word best describes the girl?", "Clever|Lazy|Greedy|Shy", "Suy luận từ cách kể và cách dùng tiền.", "Cô nghĩ ra chuyện không hết và dùng tiền xây trường.", ("Cô kể suốt ba ngày.", "Cô dùng tiền cho làng.", "Cô dám kể chuyện cho vua."), "Từ nào tả đúng cô gái? – Thông minh."),
], """Truyện dân gian về cô gái kể câu chuyện không có hồi kết.""",
"""Ngày xưa có một ông vua yêu truyện. Ông hứa thưởng một túi vàng cho ai kể được câu chuyện không bao giờ kết thúc. Nhiều người đến. Có người kể một tuần, có người kể một tháng, nhưng cuối cùng chuyện nào cũng dừng, và người kể ra về tay không.

Một hôm, con gái một bác nông dân đến cung điện. “Ngày xưa có một người giàu,” cô bắt đầu, “xây một cái kho khổng lồ và chất đầy thóc gạo. Nhưng ông để hở một lỗ nhỏ xíu trên mái. Một con kiến chui qua lỗ và tha đi một hạt gạo. Rồi một con kiến khác chui vào và tha đi một hạt gạo khác. Rồi một con kiến khác chui vào …”

“Rồi, rồi,” vua nói sau một giờ. “Chúng lấy hết gạo. Rồi sao nữa?” “Thưa bệ hạ, con chưa kể được,” cô gái lễ phép đáp. “Chúng chưa làm xong. Rồi một con kiến khác chui vào và tha đi một hạt gạo khác.”

Đến ngày thứ ba, nhà vua đưa tay bịt tai. “Lấy vàng đi!” ông hét. “Lấy hai túi, nhưng xin dừng lại!” Cô gái cảm ơn ông. Làng cô dùng số tiền xây một ngôi trường, và ở đó, người ta kể, bọn trẻ học kể những câu chuyện thật ngắn.""")

rws = (
 rw("It's not necessary to phone him tonight.", "You don't", "{have|need} to phone him tonight", "not necessary = don't have to.", "→ don't have to phone.", "Tối nay bạn không cần gọi điện cho anh ấy."),
 rw("They cancelled the match because of the heavy rain.", "The match", "was cancelled because of the heavy rain", "Bị động quá khứ đơn.", "cancelled → was cancelled.", "Trận đấu bị hủy vì mưa to."),
 rw("What is the length of this river?", "How", "long is this river", "the length = How long.", "→ How long is.", "Con sông này dài bao nhiêu?"),
 rw("She walks more slowly than her brother.", "Her brother walks", "{faster|more quickly} than she does || {faster|more quickly} than her || {faster|more quickly} than she", "more slowly >< faster.", "→ walks faster than.", "Anh cô ấy đi nhanh hơn cô ấy."),
 rw("“Have you ever been to Sa Pa?” Lan asked Peter.", "Lan asked Peter", "{if|whether} he had ever been to Sa Pa", "Gián tiếp: have been → had been.", "Have you → if he had.", "Lan hỏi Peter đã từng đến Sa Pa chưa."),
 """• don't have to V. • was cancelled. • How long is. • faster than. • asked if he had ever.""")

cues = (
 cu("My mother / be / always / the first person / get up / in my family.", "My mother is always the first person to get up in my family || My mother is always the first person in my family to get up", "the first person + to V.", "the first person to get up.", "Mẹ tôi luôn là người dậy đầu tiên trong nhà."),
 cu("These flowers / smell / sweeter / those ones.", "These flowers smell sweeter than those ones", "smell + tính từ so sánh hơn.", "smell sweeter than.", "Những bông hoa này thơm hơn những bông kia."),
 cu("I / busy / prepare / my presentation / now.", "I am busy preparing {for |}my presentation now || I'm busy preparing {for |}my presentation now", "be busy + V-ing.", "am busy preparing.", "Giờ tôi đang bận chuẩn bị bài thuyết trình."),
 cu("The thief / run away / before / the police / arrive.", "The thief {ran|had run} away before the police arrived", "Việc xảy ra trước: quá khứ hoàn thành hoặc quá khứ đơn với before.", "ran away before … arrived.", "Tên trộm chạy mất trước khi cảnh sát đến."),
 cu("Peter / be / keen / collect / foreign coins.", "Peter is keen on collecting foreign coins", "keen on + V-ing.", "is keen on collecting.", "Peter thích sưu tầm tiền xu nước ngoài."),
 """• the first person to V. • smell sweeter. • busy V-ing. • before. • keen on V-ing.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
