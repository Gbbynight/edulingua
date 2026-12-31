from kit7 import *

mcq = (
 mc(G, "We can protect the environment by ___ old things away too quickly.", "not throwing|don't throw|not to throw|no throwing", "by + (not) V-ing.", "by not throwing.", ("Sau by cần V-ing.", "Sau by không dùng to V.", "Phủ định của V-ing dùng not."), "Chúng ta có thể bảo vệ môi trường bằng cách đừng vội vứt đồ cũ."),
 mc(G, "How much time do you spend ___ your homework every day?", "on|for|in|with", "spend time on sth.", "spend + time + on + danh từ.", ("Sai giới từ.", "in đi với V-ing.", "Sai giới từ."), "Mỗi ngày bạn dành bao nhiêu thời gian cho bài tập?"),
 mc(G, "The road ___ to the village was built last year.", "leading|led|leads|is leading", "V-ing rút gọn mệnh đề quan hệ chủ động.", "The road which leads → leading.", ("led: bị động, sai nghĩa.", "Câu đã có động từ was built.", "Câu đã có động từ was built."), "Con đường dẫn vào làng được xây năm ngoái."),
 mc(G, "The bikes ___ in front of the gate belong to the new students.", "parked|parking|park|are parked", "V3 rút gọn mệnh đề quan hệ bị động.", "The bikes which are parked → parked.", ("Xe được đỗ, không tự đỗ.", "Câu đã có động từ belong.", "Câu đã có động từ belong."), "Những chiếc xe đỗ trước cổng là của học sinh mới."),
 mc(V, "Our hotel room ___ the sea, so we could watch the sunrise.", "overlooked|looked after|looked for|oversaw", "overlook: nhìn ra.", "Phòng nhìn ra biển.", ("look after: chăm sóc.", "look for: tìm kiếm.", "oversee: giám sát."), "Phòng khách sạn nhìn ra biển nên chúng tôi ngắm được bình minh.", ["overlook|ˌəʊvəˈlʊk|nhìn ra, trông ra"]),
 mc(V, "I hardly ___ my old classmate because she had grown so tall.", "recognised|realised|reminded|understood", "recognise: nhận ra (người quen).", "Cao lên nên khó nhận ra.", ("realise: nhận ra một sự việc.", "remind: nhắc nhở.", "understand: hiểu."), "Tôi suýt không nhận ra bạn học cũ vì bạn ấy cao quá."),
 mc(V, "The baby was wide ___ at midnight and wanted to play.", "awake|asleep|wake|woken", "wide awake: tỉnh như sáo.", "Muốn chơi → tỉnh ngủ.", ("asleep: đang ngủ; nói fast asleep.", "wake là động từ.", "Không nói wide woken."), "Nửa đêm em bé vẫn tỉnh như sáo và đòi chơi."),
 mc(G, "The heavy rain ___ us from going camping.", "prevented|avoided|refused|let", "prevent sb from V-ing: ngăn cản.", "from going → prevented.", ("avoid + V-ing.", "refuse + to V.", "let sb + V."), "Mưa to khiến chúng tôi không đi cắm trại được."),
 mc(G, "All ten ___ in the water-carrying race must finish in five minutes.", "teams|team|team's|teaming", "số từ + danh từ đếm được số nhiều.", "All ten teams.", ("Cần số nhiều.", "Sở hữu cách, thiếu danh từ.", "Sai từ loại."), "Cả mười đội trong cuộc thi gánh nước phải về đích trong năm phút."),
 mc(C, "“Good luck with your exam!” – “___”", "Thanks a lot.|Never mind.|Not at all.|The same to me.", "Đáp lại lời chúc: Thanks a lot.", "Cảm ơn người chúc.", ("Đáp lời xin lỗi.", "Đáp lời cảm ơn.", "Phải là The same to you."), "“Chúc bạn thi tốt!” – “Cảm ơn nhiều.”"),
 """• by not V-ing. • spend time on. • the road leading to. • bikes parked. • overlook. • wide awake. • prevent from V-ing. • All of the + N số nhiều.""")

verbs = (
 vb("Who ___ (win) the first prize in last week's contest?", "won", "last week → quá khứ đơn; who làm chủ ngữ.", "win → won.", "Ai đoạt giải nhất trong cuộc thi tuần trước?"),
 vb("The injured man ___ (take) to hospital a few minutes ago.", "was taken", "Bị động quá khứ đơn.", "a few minutes ago → was taken.", "Người bị thương được đưa đến bệnh viện vài phút trước."),
 vb("I'm sure our team ___ (win) the match tomorrow.", "will win || 'll win || is going to win || are going to win", "I'm sure + will: dự đoán.", "tomorrow → will win.", "Tôi chắc chắn ngày mai đội ta sẽ thắng."),
 vb("My sister hates ___ (wait) for buses.", "waiting || to wait", "hate + V-ing.", "hates → waiting.", "Chị tôi ghét phải đợi xe buýt."),
 vb("We ___ (know) each other since we were six.", "{have|'ve} known", "since + hiện tại hoàn thành.", "since we were six → have known.", "Chúng tôi quen nhau từ khi sáu tuổi."),
 """• who won. • was taken. • I'm sure … will. • hate V-ing. • have known since.""")

wfs = (
 fw("The ___ of the forest will leave many animals without a home. (DESTROY)", "destruction", "destroy → destruction: sự phá hủy.", "The + danh từ + of.", "Việc phá rừng sẽ khiến nhiều loài vật mất nơi ở.", ["destruction|dɪˈstrʌkʃn|sự phá hủy"]),
 fw("The boy fell off the ladder and was ___ for a few minutes. (CONSCIOUS)", "unconscious", "conscious → unconscious: bất tỉnh.", "Ngã thang → bất tỉnh.", "Cậu bé ngã thang và bất tỉnh vài phút.", ["unconscious|ʌnˈkɒnʃəs|bất tỉnh"]),
 fw("Luckily, there were no serious ___ in the accident. (INJURE)", "injuries", "injure → injury: chấn thương; số nhiều.", "no serious + danh từ số nhiều.", "May mắn là không ai bị thương nặng trong vụ tai nạn.", ["injury|ˈɪndʒəri|chấn thương"]),
 fw("A ___ from each class will speak at the meeting. (REPRESENT)", "representative", "represent → representative: người đại diện.", "A + danh từ chỉ người.", "Mỗi lớp một đại diện sẽ phát biểu trong cuộc họp.", ["representative|ˌreprɪˈzentətɪv|người đại diện"]),
 fw("The city needs more cheap ___ for students. (ACCOMMODATE)", "accommodation", "accommodate → accommodation (không đếm được): chỗ ở.", "cheap + danh từ.", "Thành phố cần thêm chỗ ở rẻ cho sinh viên.", ["accommodation|əˌkɒməˈdeɪʃn|chỗ ở"]),
 """• destroy → destruction. • un- phủ định. • injure → injury. • represent → representative. • accommodate → accommodation.""")

errors = (
 fix("I don't know how [many] milk we need for the cake.", "much", "milk không đếm được → how much.", "many → much.", "Tôi không biết cần bao nhiêu sữa để làm bánh."),
 fix("Everyone in my family [like] going to the market on Sundays.", "likes", "Everyone + động từ số ít.", "like → likes.", "Mọi người trong gia đình tôi thích đi chợ vào Chủ nhật."),
 fix("He is the man [which] lives next to the bakery.", "who|that", "Chỉ người dùng who/that.", "the man → who.", "Ông ấy là người sống cạnh tiệm bánh."),
 fix("They have [gone] to Ha Long Bay twice this year and want to go again.", "been", "have been to: đã đến và đã về.", "twice → been.", "Năm nay họ đã đến vịnh Hạ Long hai lần và muốn đi nữa."),
 fix("The soup tastes too [salt]. I can't eat it.", "salty", "taste + tính từ.", "salt → salty.", "Món canh mặn quá. Tôi không ăn được."),
 """• how much milk. • Everyone likes. • the man who. • have been to. • taste + adj.""")

preps = (
 pp("More than fifty students took part ___ the race.", "in", "take part in: tham gia.", "took part + in.", "Hơn năm mươi học sinh tham gia cuộc đua."),
 pp("The Smiths live ___ 25 Green Street.", "at", "at + số nhà.", "25 Green Street → at.", "Gia đình Smith sống ở số 25 phố Green."),
 pp("My brother is not very keen ___ football.", "on", "keen on: thích.", "keen + on.", "Anh tôi không thích bóng đá lắm."),
 pp("Fill the bottle ___ clean water.", "with", "fill sth with: đổ đầy bằng.", "fill … with.", "Hãy đổ đầy nước sạch vào chai."),
 pp("The old bridge fell ___ during the storm.", "down", "fall down: đổ, sập.", "Bão → cầu sập.", "Cây cầu cũ bị sập trong cơn bão."),
 """• take part in • at + số nhà • keen on • fill with • fall down""")

cl = ("""Every spring, people in a small English village hold a very unusual race. The runners do not carry flags or balls. {1}, they carry heavy bags of coal on their backs! The idea started in a pub in 1963, when two men argued about {2} was stronger. They decided to find out by racing from the pub to the village green.

Men have to carry fifty kilos {3} women carry twenty. The road goes uphill and is about one kilometre long, so runners need strong legs {4} well as strong backs. The fastest man has finished in just over four minutes. Thousands of people come to watch, and the money {5} is collected goes to help sick children.""", [
 ("Instead|Because|Although|Unless", "Instead,: thay vào đó.", "Không mang cờ, thay vào đó mang than.", ("because + mệnh đề, không đứng trước dấu phẩy.", "although + mệnh đề.", "unless + mệnh đề.")),
 ("who|whose|whom|when", "who làm chủ ngữ: ai.", "about who was stronger.", ("whose: của ai.", "whom là tân ngữ.", "when: khi nào.")),
 ("while|during|until|if", "while: trong khi (đối chiếu).", "nam 50 cân trong khi nữ 20 cân.", ("during + danh từ.", "until: cho đến khi.", "if: nếu.")),
 ("as|so|very|too", "as well as: cũng như.", "strong legs as well as strong backs.", ("Không có so well as ở nghĩa này.", "Sai cụm.", "Sai cụm.")),
 ("that|who|it|what", "Đại từ quan hệ that/which chỉ vật.", "the money that is collected.", ("who chỉ người.", "Thừa it.", "what không đứng sau danh từ.")),
], """• Instead,. • who was stronger. • while (đối chiếu). • as well as. • the money that.""",
"""Mỗi mùa xuân, người dân một ngôi làng nhỏ ở Anh tổ chức một cuộc đua rất lạ. Người chạy không mang cờ hay bóng. {1} Thay vào đó, họ vác những bao than nặng trên lưng! Ý tưởng bắt đầu ở một quán rượu năm 1963, khi hai người đàn ông tranh cãi xem {2} ai khỏe hơn. Họ quyết định tìm câu trả lời bằng cách chạy đua từ quán đến bãi cỏ của làng.

Nam phải vác năm mươi cân {3} trong khi nữ vác hai mươi cân. Đường lên dốc và dài khoảng một cây số, nên người chạy cần đôi chân khỏe {4} cũng như cái lưng khỏe. Người đàn ông nhanh nhất về đích chỉ sau hơn bốn phút một chút. Hàng nghìn người đến xem, và số tiền {5} mà họ quyên góp được dùng để giúp trẻ em bị bệnh.""")

reading = ("""In many schools in Japan there are no cleaners. At the end of the day, music plays and the students put scarves on their heads, take their brooms and clean the classrooms, the stairs and even the toilets. They work in small teams for about fifteen minutes, and older students show the younger ones what to do.

At lunchtime they have other jobs. Four or five children put on white coats and carry the food from the kitchen to the classroom. They serve their classmates and their teacher, and nobody starts eating until everyone has a tray. Milk boxes are washed, opened flat and recycled.

Some visitors think that this is a way for schools to save money. Teachers explain that it is part of the lesson. “If you have to clean the floor yourself,” one teacher says, “you think twice before you drop paper on it.” Other countries have become interested in the idea, and schools in Singapore began a similar programme in 2016.

Of course, not every child enjoys it. “I like serving the soup,” says nine-year-old Ken, “but I am always happy when it isn't my week for the toilets.”""", [
 ask("What tells Japanese students that it is time to clean?", "Music|A bell from the kitchen|Their parents|The head teacher's speech", "Tìm music plays ở đoạn 1.", "Đoạn 1: music plays and the students …", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì báo cho học sinh Nhật đến giờ dọn dẹp? – Tiếng nhạc."),
 ask("When do the children begin to eat lunch?", "After everybody has got food|As soon as they sit down|After they wash the milk boxes|When the teacher has finished", "Tìm nobody starts eating until.", "Đoạn 2: until everyone has a tray.", ("Phải chờ mọi người có khay.", "Rửa hộp sữa là sau khi ăn.", "Bài không nói vậy."), "Khi nào bọn trẻ bắt đầu ăn trưa? – Khi mọi người đều có đồ ăn."),
 ask("Why do the schools ask students to clean, according to teachers?", "To teach them to care for their school|To save money|To make them tired|To prepare them for cleaning jobs", "Đọc đoạn 3.", "it is part of the lesson; tự lau sàn thì sẽ không vứt giấy.", ("Đó là suy nghĩ của khách.", "Bài không nói vậy.", "Bài không nói vậy."), "Theo giáo viên, vì sao trường yêu cầu học sinh dọn dẹp? – Để dạy các em giữ gìn trường lớp."),
 ask("What happened in 2016?", "Schools in Singapore started a similar plan.|Japan stopped the cleaning time.|Ken began school.|Cleaners returned to Japanese schools.", "Tìm 2016 ở đoạn 3.", "Đoạn 3: schools in Singapore began a similar programme in 2016.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Năm 2016 có chuyện gì? – Trường ở Singapore bắt đầu chương trình tương tự."),
 ask("Which job does Ken like least?", "Cleaning the toilets|Serving the soup|Carrying the trays|Washing the milk boxes", "Đọc lời Ken ở đoạn cuối.", "always happy when it isn't my week for the toilets.", ("Ken thích múc canh.", "Ken không nhắc đến.", "Ken không nhắc đến."), "Ken ít thích việc nào nhất? – Dọn nhà vệ sinh."),
], """Bài đọc nói về việc học sinh Nhật tự dọn dẹp và phục vụ bữa trưa.""",
"""Ở nhiều trường học Nhật Bản không có lao công. Cuối ngày, tiếng nhạc vang lên, học sinh quấn khăn lên đầu, cầm chổi và dọn lớp học, cầu thang và cả nhà vệ sinh. Các em làm theo nhóm nhỏ khoảng mười lăm phút, và học sinh lớn chỉ cho các em nhỏ phải làm gì.

Giờ ăn trưa các em có việc khác. Bốn, năm em mặc áo choàng trắng và mang đồ ăn từ bếp về lớp. Các em phục vụ bạn cùng lớp và giáo viên, và không ai bắt đầu ăn cho đến khi mọi người đều có khay. Hộp sữa được rửa, mở phẳng ra và tái chế.

Một số khách tham quan nghĩ đây là cách nhà trường tiết kiệm tiền. Giáo viên giải thích đó là một phần của bài học. “Nếu phải tự lau sàn,” một giáo viên nói, “em sẽ nghĩ kĩ trước khi vứt giấy xuống.” Các nước khác quan tâm đến ý tưởng này, và các trường ở Singapore bắt đầu chương trình tương tự năm 2016.

Tất nhiên không phải em nào cũng thích. “Em thích múc canh,” Ken chín tuổi nói, “nhưng em luôn vui khi tuần đó không đến lượt em dọn nhà vệ sinh.”""")

rws = (
 rw("My house is bigger than yours.", "Your house is not", "{as|so} big as mine || as big as my house || so big as my house", "A bigger than B = B not as big as A.", "→ not as big as mine.", "Nhà bạn không to bằng nhà tôi."),
 rw("The bus ride to my grandparents' village lasts two hours.", "It takes", "two hours to get to my grandparents' village by bus || two hours to go to my grandparents' village by bus || two hours to {travel|get|go} by bus to my grandparents' village || two hours to {travel|ride} to my grandparents' village by bus", "It takes + thời gian + to V.", "lasts two hours → It takes two hours.", "Đi xe buýt về làng ông bà tôi mất hai giờ."),
 rw("She had a bad cold. She didn't go to school.", "Because of", "her bad cold, she {didn't|did not} go to school || {a|the} bad cold, she {didn't|did not} go to school || having a bad cold, she {didn't|did not} go to school", "Because of + danh từ.", "had a bad cold → her bad cold.", "Vì bị cảm nặng, cô ấy không đi học."),
 rw("You must finish the work today.", "The work", "must be finished today", "Bị động với must: must be V3.", "→ must be finished.", "Công việc phải được hoàn thành hôm nay."),
 rw("“I will call you tonight,” Nga said to me.", "Nga said that she", "would call me that night", "will → would; tonight → that night.", "you → me.", "Nga nói tối đó sẽ gọi cho tôi."),
 """• not as big as. • It takes … to V. • Because of + N. • must be V3. • said she would … that night.""")

cues = (
 cu("The number / tourists / visit / Da Lat / increase / every year.", "The number of tourists visiting Da Lat {increases|is increasing} every year || The number of tourists {who|that} visit Da Lat {increases|is increasing} every year", "The number of + N số nhiều + động từ số ít.", "The number … increases.", "Số du khách đến Đà Lạt tăng lên mỗi năm."),
 cu("My uncle / be / proud / the vegetables / he / grow.", "My uncle is proud of the vegetables {|that |which }he {grows|has grown|grew}", "proud of; mệnh đề quan hệ.", "is proud of the vegetables.", "Chú tôi tự hào về những luống rau mình trồng."),
 cu("Please / turn down / the radio / because / the baby / sleep.", "Please turn down the radio because the baby is sleeping || Please turn the radio down because the baby is sleeping", "turn down: vặn nhỏ; hiện tại tiếp diễn.", "the baby is sleeping.", "Hãy vặn nhỏ đài vì em bé đang ngủ."),
 cu("How often / your grandparents / visit / you / last year?", "How often did your grandparents visit you last year", "last year → did + V.", "How often did … visit.", "Năm ngoái ông bà đến thăm bạn bao lâu một lần?"),
 cu("It / be / too late / catch / the last train / now.", "It is too late to catch the last train now", "too + adj + to V.", "too late to catch.", "Giờ quá muộn để kịp chuyến tàu cuối."),
 """• The number of … increases. • proud of. • because the baby is sleeping. • How often did. • too late to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
