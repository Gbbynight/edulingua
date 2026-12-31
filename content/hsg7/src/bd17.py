from kit7 import *

mcq = (
 mc(V, "We went to a ___ in town to see some paintings by young artists.", "gallery|stadium|library|chemist", "gallery: phòng triển lãm tranh.", "Xem tranh → gallery.", ("stadium: sân vận động.", "library: thư viện.", "chemist: hiệu thuốc."), "Chúng tôi đến một phòng triển lãm trong thị trấn xem tranh của các họa sĩ trẻ."),
 mc(G, "“The Old Man and the Sea” is a famous story ___ Ernest Hemingway.", "by|of|from|with", "by + tác giả.", "a story by Hemingway.", ("of không dùng cho tác giả ở đây.", "from: từ.", "with: với."), "“Ông già và biển cả” là truyện nổi tiếng của Ernest Hemingway."),
 mc(G, "It was ___ story that I read it twice.", "such an interesting|so interesting|such interesting|so an interesting", "such + a/an + adj + N + that.", "such an interesting story that.", ("so + adj, không có danh từ số ít theo sau.", "Thiếu an.", "Sai trật tự: so interesting a story."), "Câu chuyện hay đến mức tôi đọc hai lần."),
 mc(G, "The song ___ by the children at the end of the show made everyone cry.", "sung|sang|singing|was sung", "V3 rút gọn mệnh đề quan hệ bị động.", "The song which was sung → sung.", ("sang là quá khứ đơn.", "Bài hát không tự hát.", "Câu đã có động từ made."), "Bài hát các em nhỏ hát cuối buổi diễn khiến mọi người rơi nước mắt."),
 mc(G, "I'm tired ___ hearing the same old jokes.", "of|for|about|at", "tired of + V-ing: chán.", "tired of hearing.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Tôi chán nghe mãi mấy câu đùa cũ."),
 mc(V, "Tomorrow we have a history test, so I must ___ my lessons tonight.", "revise|rewrite|remind|return", "revise: ôn bài.", "Có bài kiểm tra → ôn bài.", ("rewrite: viết lại.", "remind: nhắc nhở.", "return: trả lại."), "Mai có bài kiểm tra Lịch sử nên tối nay tôi phải ôn bài.", ["revise|rɪˈvaɪz|ôn bài"]),
 mc(G, "My maths mark this term is ___ than last term. I must study harder.", "worse|badder|bad|worst", "bad → worse (so sánh hơn).", "than → worse.", ("Không có badder.", "Có than nên cần so sánh hơn.", "worst là so sánh nhất."), "Điểm Toán kì này kém hơn kì trước. Tôi phải học chăm hơn."),
 mc(G, "Our teacher ___ us that we should bring our own cups.", "told|said|spoke|talked", "tell sb that ….", "told us that.", ("say to sb.", "speak to sb.", "talk to sb."), "Cô giáo bảo chúng tôi nên mang cốc riêng."),
 mc(V, "The report ___ from the school showed that Nga had worked very hard.", "card|period|page|bell", "report card: phiếu báo điểm.", "Cụm report card.", ("period: tiết học.", "page: trang.", "bell: chuông."), "Phiếu báo điểm của trường cho thấy Nga đã học rất chăm."),
 mc(C, "“How far is it from here to the zoo?” – “___”", "About three kilometres.|About ten o'clock.|By bus.|Once a week.", "How far …? hỏi khoảng cách.", "Trả lời bằng khoảng cách.", ("Trả lời What time.", "Trả lời How (phương tiện).", "Trả lời How often."), "“Từ đây đến sở thú bao xa?” – “Khoảng ba cây số.”"),
 """• art gallery. • a story by. • such an … that. • the song sung by. • tired of. • revise. • bad → worse. • tell sb that. • report card. • How far?""")

verbs = (
 vb("Tom's parents invited us ___ (stay) for the weekend.", "to stay", "invite sb to V.", "invited us → to stay.", "Bố mẹ Tom mời chúng tôi ở lại cuối tuần."),
 vb("The boy broke his arm when he ___ (fall) off the wall.", "fell", "Quá khứ đơn bất quy tắc.", "fall → fell.", "Cậu bé gãy tay khi ngã khỏi tường."),
 vb("My sister ___ (not finish) her drawing yet.", "{has not|hasn't} finished", "yet → hiện tại hoàn thành phủ định.", "yet → hasn't finished.", "Em gái tôi vẫn chưa vẽ xong."),
 vb("Mum told me that she ___ (buy) a new lamp the day before.", "had bought", "Gián tiếp + the day before → quá khứ hoàn thành.", "bought → had bought.", "Mẹ bảo tôi hôm trước mẹ đã mua chiếc đèn mới."),
 vb("These flowers need ___ (water) twice a week.", "watering || to be watered", "need + V-ing = need to be V3.", "Hoa cần được tưới → watering.", "Những bông hoa này cần tưới hai lần một tuần."),
 """• invite sb to V. • fall → fell. • hasn't … yet. • had bought the day before. • need V-ing.""")

wfs = (
 fw("Jogging and skipping are good for your ___. (FIT)", "fitness", "fit → fitness: sự khỏe khoắn.", "your + danh từ.", "Chạy bộ và nhảy dây tốt cho thể lực của bạn.", ["fitness|ˈfɪtnəs|sự khỏe khoắn"]),
 fw("Thank you for your ___ letter. It made me feel much better. (WONDER)", "wonderful", "wonder → wonderful: tuyệt vời.", "your + tính từ + letter.", "Cảm ơn lá thư tuyệt vời của bạn. Nó làm mình vui hơn nhiều.", ["wonderful|ˈwʌndəfl|tuyệt vời"]),
 fw("My favourite ___ in the team is number seven. (PLAY)", "player", "play → player: cầu thủ.", "favourite + danh từ chỉ người.", "Cầu thủ tôi thích nhất trong đội là số bảy.", ["player|ˈpleɪə(r)|cầu thủ"]),
 fw("The company gives ___ to young people who want to work outdoors. (EMPLOY)", "employment", "employ → employment: việc làm.", "gives + danh từ.", "Công ty tạo việc làm cho người trẻ muốn làm việc ngoài trời.", ["employment|ɪmˈplɔɪmənt|việc làm"]),
 fw("He answered all the questions ___. (EASY)", "easily", "easy → easily (đổi y thành i).", "answered + trạng từ.", "Cậu ấy trả lời mọi câu hỏi một cách dễ dàng.", ["easily|ˈiːzəli|một cách dễ dàng"]),
 """• fit → fitness. • wonder → wonderful. • play → player. • employ → employment. • easy → easily.""")

errors = (
 fix("Hoa is [enough intelligent] to solve this puzzle.", "intelligent enough", "adj + enough + to V.", "enough đứng sau tính từ.", "Hoa đủ thông minh để giải câu đố này."),
 fix("Yesterday I came [over] an old photo of my school while I was cleaning.", "across|upon", "come across: tình cờ thấy.", "over → across.", "Hôm qua khi dọn dẹp tôi tình cờ thấy bức ảnh cũ của trường."),
 fix("Her uncle, [that] is a pilot, has been to thirty countries.", "who", "Mệnh đề quan hệ có dấu phẩy không dùng that.", "Her uncle, who is ….", "Chú cô ấy, một phi công, đã đến ba mươi nước."),
 fix("It's important [learn] how to swim.", "to learn", "It's + adj + to V.", "learn → to learn.", "Học bơi là việc quan trọng."),
 fix("My father has two [brother-in-laws].", "brothers-in-law", "Số nhiều: brothers-in-law.", "Thêm s vào danh từ chính.", "Bố tôi có hai người anh em rể."),
 """• adj + enough. • come across. • , who …. • It's + adj + to V. • brothers-in-law.""")

preps = (
 pp("The bird flew out ___ the window when I opened the cage.", "of|through", "out of: ra khỏi.", "flew out of the window.", "Con chim bay ra ngoài cửa sổ khi tôi mở lồng."),
 pp("He fell ___ love with the city on his first visit.", "in", "fall in love with: yêu.", "Cụm fall in love.", "Anh ấy đem lòng yêu thành phố ngay lần đầu đến."),
 pp("The young singer was dressed ___ white from head to foot.", "in", "dressed in + màu/quần áo.", "dressed in white.", "Ca sĩ trẻ mặc đồ trắng từ đầu đến chân."),
 pp("Please don't laugh ___ my drawing. I did my best.", "at", "laugh at: cười nhạo.", "laugh + at.", "Đừng cười bức vẽ của mình. Mình đã cố hết sức."),
 pp("We have English lessons ___ Tuesdays and Fridays.", "on", "on + ngày trong tuần.", "Tuesdays → on.", "Chúng tôi học tiếng Anh thứ Ba và thứ Sáu."),
 """• out of • fall in love with • dressed in • laugh at • on + thứ""")

cl = ("""Do you ever forget people's names? You are not {1}. Our brain is very good at remembering faces, but a name is only a sound, and sounds are easy to lose. Here are some tricks that may help you.

First, listen carefully {2} somebody tells you his or her name, and say it back at once: “Nice to meet you, Lien.” Then try to connect the name with a picture. {3} example, if you meet a man called Mr. Rivers, imagine him standing in a river. The {4} the picture is, the better you will remember it. Finally, write new names in a notebook before you go to bed. If you still forget, be honest and ask again. Most people are pleased {5} you want to get their name right.""", [
 ("alone|lonely|only|single", "alone: một mình.", "You are not alone: không chỉ mình bạn.", ("lonely: cô đơn.", "only: chỉ.", "single: độc thân.")),
 ("when|so|until|than", "when: khi.", "khi ai đó nói tên.", ("so: vì vậy.", "until: cho đến khi.", "than dùng trong so sánh.")),
 ("For|In|As|With", "For example: ví dụ.", "Cụm cố định.", ("Không nói In example.", "Không nói As example.", "Không nói With example.")),
 ("funnier|funny|funniest|more funny", "The + so sánh hơn, the + so sánh hơn.", "The funnier …, the better ….", ("Cần so sánh hơn.", "Không phải so sánh nhất.", "funny dùng -er.")),
 ("that|what|which|who", "pleased that + mệnh đề.", "pleased that you want.", ("what không đứng sau pleased.", "which không đứng sau pleased.", "who không đứng sau pleased.")),
], """• You are not alone. • when. • For example. • The funnier …, the better. • pleased that.""",
"""Bạn có bao giờ quên tên người khác không? Không {1} chỉ mình bạn đâu. Bộ não nhớ mặt rất giỏi, nhưng tên chỉ là âm thanh, và âm thanh dễ quên. Đây là vài mẹo có thể giúp bạn.

Trước hết, hãy lắng nghe kĩ {2} khi ai đó nói tên, và nhắc lại ngay: “Rất vui được gặp bạn, Liên.” Sau đó thử nối tên với một hình ảnh. {3} Ví dụ, nếu bạn gặp người tên là ông Rivers, hãy tưởng tượng ông đứng dưới sông. Hình ảnh càng {4} buồn cười, bạn càng nhớ lâu. Cuối cùng, ghi tên mới vào sổ trước khi đi ngủ. Nếu vẫn quên, hãy thành thật và hỏi lại. Hầu hết mọi người vui {5} vì bạn muốn gọi đúng tên họ.""")

reading = ("""The word “robot” is only about a hundred years old. A Czech writer, Karel Čapek, used it in a play in 1920. It comes from a word that means “hard work”. In the play, robots looked like people and did all the boring jobs.

Real robots rarely look like people. In car factories they are long metal arms that lift heavy doors. In hospitals some are small boxes on wheels that carry medicine from floor to floor. One of the most famous is a kind of round plate that cleans carpets while the family is out.

Robots have great advantages. They do not get tired, they can work in places that are too hot or too dangerous for us, and they do exactly the same thing a thousand times. But they are poor at things that a child of three finds easy, such as tying shoes or understanding a joke.

Will robots take our jobs? Some jobs will disappear, scientists say, just as the lamplighter disappeared when electricity came. New ones will appear, too: somebody has to design the robots, repair them and teach them what to do.""", [
 ask("Where was the word “robot” first used?", "In a play|In a factory|In a hospital|In a newspaper", "Tìm 1920 ở đoạn 1.", "Đoạn 1: used it in a play in 1920.", ("Nhà máy là nơi dùng rô-bốt thật.", "Bệnh viện là nơi dùng rô-bốt thật.", "Bài không nói vậy."), "Từ “robot” được dùng lần đầu ở đâu? – Trong một vở kịch."),
 ask("What does the passage say about real robots?", "Most of them do not look human.|They all have wheels.|They are used only in factories.|They look like metal people.", "Tìm rarely ở đoạn 2.", "Đoạn 2: Real robots rarely look like people.", ("Chỉ một số có bánh xe.", "Còn dùng ở bệnh viện và trong nhà.", "Trái với rarely look like people."), "Bài nói gì về rô-bốt thật? – Hầu hết không giống người."),
 ask("Which of these is difficult for a robot?", "Understanding something funny|Lifting heavy things|Working in a very hot place|Repeating the same action", "Tìm poor at ở đoạn 3.", "Đoạn 3: tying shoes or understanding a joke.", ("Rô-bốt nâng cửa ô tô.", "Rô-bốt làm được ở nơi quá nóng.", "Rô-bốt làm một việc nghìn lần."), "Việc nào khó với rô-bốt? – Hiểu điều hài hước."),
 ask("Why does the writer mention the lamplighter?", "To give an example of a job that no longer exists|To explain how electricity works|To describe a new kind of robot|To show that old jobs were better", "Đọc đoạn cuối.", "just as the lamplighter disappeared when electricity came.", ("Bài không giải thích điện.", "Đó là một nghề ngày xưa.", "Bài không nói vậy."), "Vì sao người viết nhắc đến người thắp đèn? – Để nêu ví dụ về nghề không còn nữa."),
 ask("What does the writer think about jobs in the future?", "There will be new kinds of work.|Nobody will have to work.|Robots will design themselves.|Every old job will stay.", "Đọc câu cuối.", "New ones will appear, too.", ("Bài không nói vậy.", "somebody has to design the robots.", "Some jobs will disappear."), "Người viết nghĩ gì về việc làm tương lai? – Sẽ có những công việc mới."),
], """Bài đọc nói về nguồn gốc, ưu nhược điểm và tương lai của rô-bốt.""",
"""Từ “robot” chỉ khoảng một trăm tuổi. Nhà văn người Séc Karel Čapek dùng nó trong một vở kịch năm 1920. Nó xuất phát từ một từ có nghĩa là “công việc nặng nhọc”. Trong vở kịch, rô-bốt trông giống người và làm mọi việc nhàm chán.

Rô-bốt thật hiếm khi giống người. Trong nhà máy ô tô, chúng là những cánh tay kim loại dài nâng những cánh cửa nặng. Trong bệnh viện, một số là chiếc hộp nhỏ có bánh xe chở thuốc từ tầng này sang tầng khác. Một trong những loại nổi tiếng nhất giống chiếc đĩa tròn hút bụi thảm khi cả nhà đi vắng.

Rô-bốt có lợi thế lớn. Chúng không mệt, làm được ở nơi quá nóng hoặc quá nguy hiểm với ta, và làm y hệt một việc cả nghìn lần. Nhưng chúng kém ở những việc mà trẻ ba tuổi thấy dễ, như buộc dây giày hay hiểu chuyện cười.

Rô-bốt có lấy mất việc của chúng ta không? Các nhà khoa học nói một số nghề sẽ biến mất, như người thắp đèn biến mất khi có điện. Nghề mới cũng sẽ xuất hiện: phải có người thiết kế rô-bốt, sửa chúng và dạy chúng làm việc.""")

rws = (
 rw("My sister made this delicious cake.", "This delicious cake", "was made by my sister", "Bị động quá khứ đơn: was V3 + by.", "made → was made.", "Chiếc bánh ngon này do chị tôi làm."),
 rw("I find it difficult to remember new words.", "Remembering", "new words is difficult for me", "V-ing làm chủ ngữ.", "→ Remembering new words is.", "Tôi thấy khó nhớ từ mới."),
 rw("Nam left the house without saying a word.", "Nam didn't", "say {a word|anything} {when|before} he left the house || say {a word|anything} {when leaving|before leaving} the house", "without V-ing = didn't V when.", "→ didn't say a word when he left.", "Nam rời nhà mà không nói một lời."),
 rw("Who does this umbrella belong to?", "Whose", "umbrella is this || is this umbrella", "belong to = Whose … is this?", "→ Whose umbrella is this?", "Chiếc ô này của ai?"),
 rw("The shoes are too small for Peter to wear.", "The shoes are not", "{big|large} enough for Peter to wear", "too small = not big enough.", "→ not big enough.", "Đôi giày không đủ to để Peter đi."),
 """• was made by. • V-ing làm chủ ngữ. • didn't say a word when. • Whose …? • not big enough for sb to V.""")

cues = (
 cu("Look! / The boys / climb / the mango tree.", "Look! The boys are climbing the mango tree", "Look! + hiện tại tiếp diễn.", "are climbing.", "Nhìn kìa! Bọn con trai đang trèo cây xoài."),
 cu("My father / usually / read / newspapers / but / today / he / watch / TV.", "My father usually reads newspapers but today he is watching TV || My father usually reads newspapers but today he's watching TV", "usually + hiện tại đơn; today + tiếp diễn.", "reads … is watching.", "Bố tôi thường đọc báo nhưng hôm nay bố xem ti-vi."),
 cu("The more / careful / you / be, / the fewer / mistakes / you / make.", "The more careful you are, the fewer mistakes you {|will |'ll }make", "The more …, the fewer ….", "The more careful you are.", "Bạn càng cẩn thận thì càng ít mắc lỗi."),
 cu("Thousands / trees / plant / the volunteers / last spring.", "Thousands of trees were planted by the volunteers last spring", "Bị động quá khứ đơn; thousands of.", "were planted by.", "Mùa xuân trước hàng nghìn cây được tình nguyện viên trồng."),
 cu("I / be / pleased / receive / your email / this morning.", "I was pleased to receive your email this morning || I am pleased to receive your email this morning", "pleased to V.", "was pleased to receive.", "Tôi vui khi nhận được thư điện tử của bạn sáng nay."),
 """• Look! + is V-ing. • usually/today. • The more …, the fewer …. • were planted by. • pleased to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
