from kit10 import *
seed(21)

phon = ([
 p("w**or**ld|wɜːld|ɜː|thế giới", "st**or**m|stɔːm|ɔː|cơn bão", "n**or**mal|ˈnɔːml|ɔː|bình thường", "sh**or**t|ʃɔːt|ɔː|ngắn"),
 p("m**o**del|ˈmɒdl|ɒ|kiểu, mẫu", "m**o**ment|ˈməʊmənt|əʊ|khoảnh khắc", "**o**nly|ˈəʊnli|əʊ|chỉ", "pr**o**gramme|ˈprəʊɡræm|əʊ|chương trình"),
 p("am**ou**nt|əˈmaʊnt|aʊ|số lượng", "c**ou**ple|ˈkʌpl|ʌ|cặp, đôi", "c**ou**sin|ˈkʌzn|ʌ|anh chị em họ", "tr**ou**ble|ˈtrʌbl|ʌ|rắc rối"),
 p("b**ea**ds|biːdz|iː|hạt cườm", "w**ea**ther|ˈweðə|e|thời tiết", "d**ea**d|ded|e|chết", "m**ea**nt|ment|e|có nghĩa là (quá khứ)"),
 p("allow**ed**|əˈlaʊd|d|đã cho phép", "cough**ed**|kɒft|t|đã ho", "escap**ed**|ɪˈskeɪpt|t|đã trốn thoát", "practis**ed**|ˈpræktɪst|t|đã luyện tập"),
], """• or sau w thường đọc /ɜː/ (world, work). • o trong moment, only đọc /əʊ/; trong model đọc /ɒ/.
• ou trong couple, cousin, trouble đọc /ʌ/; trong amount đọc /aʊ/. • ea trong weather, dead, meant đọc /e/.
• -ed đọc /d/ sau nguyên âm (allowed); đọc /t/ sau /f, p, s/.""")

mcq = ([
 mc(G, "“May I open your letter?” – “I'd rather you ___.”", "didn't|don't|won't|can't", "would rather + người khác + quá khứ đơn: muốn ai (không) làm gì.", "I'd rather you didn't (open it).", ("Sau would rather + S phải dùng quá khứ đơn.", "Không dùng will sau would rather.", "Không dùng can sau would rather."), "“Mình mở thư của bạn được không?” – “Mình muốn bạn đừng mở.”"),
 mc(G, "The smallest cake at the party ___ by my little brother.", "was made|made|was making|makes", "Bị động quá khứ đơn: was + V3.", "Chiếc bánh được làm bởi em trai → was made.", ("Thiếu was.", "Chủ động, sai nghĩa.", "Chủ động, sai nghĩa."), "Chiếc bánh nhỏ nhất ở bữa tiệc do em trai tôi làm."),
 mc(V, "The hotel was too expensive, so we turned ___ their offer.", "down|on|up|into", "turn down: từ chối.", "Đắt quá → từ chối lời mời chào.", ("turn on: bật.", "turn up: xuất hiện; vặn to.", "turn into: biến thành."), "Khách sạn quá đắt nên chúng tôi từ chối lời đề nghị của họ."),
 mc(C, "Teacher: “You look pale, Hung. ___” – Hung: “I feel sick, sir.”", "What's wrong with you?|What do you do?|What's wrong to you?|What are you like?", "What's wrong with you?: Em bị sao vậy?", "Hùng trả lời thấy mệt → câu hỏi về sức khỏe.", ("Hỏi nghề nghiệp.", "Sai giới từ: wrong with.", "Hỏi tính cách, ngoại hình."), "Thầy giáo: “Trông em xanh xao quá, Hùng. Em bị sao vậy?” – Hùng: “Em thấy mệt, thưa thầy.”"),
 mc(G, "If I ___ in your place, I would tell Mum everything.", "were|am|will be|have been", "Câu điều kiện loại 2: If I were …, I would …", "would tell → were.", ("am dùng trong câu loại 1.", "Mệnh đề if không dùng will.", "Không hợp với would."), "Nếu tôi ở vào vị trí của bạn, tôi sẽ kể hết với mẹ."),
 mc(G, "The letter was written by the Queen, ___?", "wasn't it|was it|didn't it|wasn't she", "Vế trước was khẳng định → đuôi wasn't + it.", "The letter → it.", ("Vế trước khẳng định nên đuôi phải phủ định.", "Vế trước dùng was, không dùng did.", "Chủ ngữ là The letter, không phải the Queen."), "Lá thư do Nữ hoàng viết, đúng không?"),
 mc(G, "My phone fell into the water, ___ I had to buy a new one.", "so|because|since|but", "so + kết quả.", "Điện thoại rơi xuống nước → phải mua cái mới.", ("because nêu lí do.", "since nêu lí do.", "but nêu ý trái ngược."), "Điện thoại của tôi rơi xuống nước nên tôi phải mua cái mới."),
 mc(G, "The bag ___ was left on the bus belongs to a tourist.", "which|who|where|whom", "which thay cho vật, làm chủ ngữ.", "The bag làm chủ ngữ của was left → which.", ("who thay cho người.", "where không làm chủ ngữ.", "whom thay cho người, làm tân ngữ."), "Chiếc túi bị bỏ quên trên xe buýt là của một du khách."),
 mc(G, "___ the soup was very hot, he ate it at once.", "Although|Since|If|Because", "Although + mệnh đề: mặc dù.", "Nóng mà vẫn ăn ngay → Although.", ("Since: bởi vì, không hợp nghĩa.", "If: nếu, không hợp nghĩa.", "Because: bởi vì, không hợp nghĩa."), "Mặc dù canh rất nóng, anh ấy vẫn ăn ngay."),
 mc(G, "The receptionist asked us ___.", "what our room number was|what was our room number|what our room number|what is our room number", "Câu hỏi gián tiếp: từ để hỏi + S + V (lùi thì).", "“What is your room number?” → what our room number was.", ("Sai vì đảo ngữ.", "Thiếu động từ was.", "Sai vì đảo ngữ và chưa lùi thì."), "Nhân viên lễ tân hỏi số phòng của chúng tôi là bao nhiêu."),
], """• I'd rather you + quá khứ đơn. • was made. • turn down. • What's wrong with you? • điều kiện loại 2. • wasn't it? • so. • which. • Although. • câu hỏi gián tiếp không đảo ngữ.""")

wfs = ([
 fw("My sister is only sixteen, but she can already live ___. (DEPEND)", "independently", "depend → independent → independently (trạng từ): một cách tự lập.", "Bổ nghĩa cho động từ live → trạng từ.", "Chị tôi mới mười sáu tuổi nhưng đã có thể sống tự lập.", ["independently|ˌɪndɪˈpendəntli|một cách tự lập"]),
 fw("The shop window was ___ decorated for Christmas. (ATTRACT)", "attractively", "attract → attractive → attractively (trạng từ): đẹp mắt.", "Bổ nghĩa cho decorated → trạng từ.", "Tủ kính cửa hàng được trang trí đẹp mắt đón Giáng sinh.", ["attractively|əˈtræktɪvli|một cách đẹp mắt"]),
 fw("You broke my glass again. Don't be so ___! (CARE)", "careless", "care → careless (tính từ): bất cẩn.", "Làm vỡ cốc → bất cẩn; be so + tính từ.", "Bạn lại làm vỡ cốc của tôi rồi. Đừng bất cẩn thế!", ["careless|ˈkeələs|bất cẩn"]),
 fw("Three stamp ___ showed their best stamps at the club. (COLLECT)", "collectors", "collect → collector (danh từ chỉ người): người sưu tầm.", "Three + danh từ số nhiều; showed là hành động của người → collectors.", "Ba người sưu tầm tem trưng bày những con tem đẹp nhất ở câu lạc bộ.", ["collector|kəˈlektə|người sưu tầm"]),
 fw("We have received an ___ to the school's opening ceremony. (INVITE)", "invitation", "invite → invitation (danh từ): lời mời, giấy mời.", "an + danh từ → invitation.", "Chúng tôi đã nhận được giấy mời dự lễ khai giảng của trường.", ["invitation|ˌɪnvɪˈteɪʃn|giấy mời"]),
], """• động từ + trạng từ (independently, attractively). • care → careless/careful tùy nghĩa. • hậu tố -or chỉ người. • an + danh từ.""")

cl = ("""Long Bien Bridge is one of the oldest bridges across the Red River. It was built between 1899 and 1902, when Vietnam was under French rule. The total {1} of the bridge is about 1.7 kilometres, and trains, bicycles and motorbikes all use it.

At first it had a different name, but after 1945 it was {2} Long Bien Bridge. For many years it was the only bridge that {3} Hanoi with the port of Hai Phong. During the war, it was {4} damaged by bombs many times, but workers repaired it again and again, often at night.

Today there are several newer and wider bridges in the city. Cars and lorries use those bridges, so Long Bien has become much {5} for people who want to walk and take photographs. Many visitors come at sunset to watch the trains go by.""", [
 ("length|long|lengthen|wide", "The total + danh từ + of → length: chiều dài.", "The total length of the bridge.", ("long là tính từ.", "lengthen là động từ.", "wide là tính từ.")),
 ("renamed|remembered|repeated|returned", "rename: đổi tên.", "Lúc đầu có tên khác, sau 1945 đổi tên → renamed.", ("remember: nhớ.", "repeat: lặp lại.", "return: trả lại, trở về.")),
 ("connected|covered|compared|discovered", "connect … with: nối … với.", "nối Hà Nội với cảng Hải Phòng → connected.", ("cover: bao phủ.", "compare: so sánh.", "discover: khám phá.")),
 ("seriously|serious|seriousness|more serious", "Trạng từ bổ nghĩa cho damaged.", "was + trạng từ + damaged → seriously.", ("serious là tính từ.", "seriousness là danh từ.", "more serious là tính từ so sánh hơn.")),
 ("quieter|quiet|quietly|the quietest", "much + so sánh hơn.", "much quieter: yên tĩnh hơn nhiều.", ("much không đứng trước tính từ nguyên cấp như vậy.", "Sau become cần tính từ.", "much không hợp với so sánh nhất ở đây.")),
], """• the length of. • rename: đổi tên. • connect … with. • trạng từ + V3. • much + so sánh hơn.""",
"""Cầu Long Biên là một trong những cây cầu lâu đời nhất bắc qua sông Hồng. Cầu được xây từ năm 1899 đến năm 1902, khi Việt Nam còn là thuộc địa của Pháp. Tổng {1} chiều dài của cầu khoảng 1,7 ki-lô-mét, và tàu hỏa, xe đạp, xe máy đều đi trên cầu.

Lúc đầu cầu có tên khác, nhưng sau năm 1945 được {2} đổi tên thành cầu Long Biên. Trong nhiều năm, đó là cây cầu duy nhất {3} nối Hà Nội với cảng Hải Phòng. Trong chiến tranh, cầu nhiều lần bị bom làm hư hại {4} nghiêm trọng, nhưng công nhân sửa đi sửa lại, thường là vào ban đêm.

Ngày nay thành phố có vài cây cầu mới và rộng hơn. Ô tô và xe tải đi trên những cây cầu đó, nên cầu Long Biên trở nên {5} yên tĩnh hơn nhiều cho những người muốn đi bộ và chụp ảnh. Nhiều du khách đến lúc hoàng hôn để ngắm những chuyến tàu chạy qua.""")

reading = ("""Glass is one of the oldest materials made by people, and it is all around us: in windows, bottles, light bulbs and even phone screens. Most glass is made from sand. The sand is mixed with other materials and heated to about 1,500 degrees until it turns into a thick, hot liquid. While it is soft, it can be blown or pressed into any shape. When it cools down, it becomes hard and clear.

One wonderful thing about glass is that it can be recycled again and again, and it never loses its quality. An old bottle can become a new bottle in as little as a month. First, the glass is sorted by colour, because brown glass cannot be used to make clear glass. Then it is washed, broken into small pieces and melted.

Recycling glass saves sand and energy, because old glass melts at a lower temperature than sand. It also keeps glass out of the ground, where it could stay for thousands of years. So before you throw a jar away, remember that it could soon be somebody's new bottle.""", [
 ask("What is the main material in most glass?", "Sand.|Plastic.|Wood.|Water.", "Đọc câu 2 đoạn 1.", "Đoạn 1: Most glass is made from sand.", ("Bài không nhắc nhựa.", "Bài không nhắc gỗ.", "Nước chỉ dùng để rửa."), "Nguyên liệu chính của phần lớn thủy tinh là gì? – Cát."),
 ask("When can glass be made into different shapes?", "When it is hot and soft.|When it is cold and hard.|After it is washed.|Before the sand is heated.", "Tìm từ shape ở đoạn 1.", "Đoạn 1: While it is soft, it can be blown or pressed into any shape.", ("Khi nguội, thủy tinh cứng lại.", "Rửa là bước khi tái chế.", "Cát phải được nung chảy trước."), "Khi nào có thể tạo hình thủy tinh? – Khi còn nóng và mềm."),
 ask("Why is old glass sorted by colour?", "Brown glass can't be used to make clear glass.|Clear glass is more expensive.|Colours look nice together.|Brown glass can't be washed.", "Tìm từ colour ở đoạn 2.", "Đoạn 2: because brown glass cannot be used to make clear glass.", ("Bài không nói về giá.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao phân loại thủy tinh theo màu? – Vì thủy tinh nâu không làm thành thủy tinh trong suốt được."),
 ask("According to the passage, recycling glass is ___.", "good for the environment|a waste of energy|only possible once|slower than making paper", "Đọc đoạn 3.", "Đoạn 3: saves sand and energy; keeps glass out of the ground.", ("Bài nói tái chế tiết kiệm năng lượng.", "Có thể tái chế nhiều lần.", "Bài không so sánh với giấy."), "Theo bài đọc, tái chế thủy tinh tốt cho môi trường."),
 ask("Recycling glass does all of the following EXCEPT ___.", "make the glass weaker|save sand|save energy|reduce rubbish in the ground", "Tìm ý không có hoặc trái với bài.", "Đoạn 2: it never loses its quality → không làm thủy tinh yếu đi.", ("Có trong đoạn 3.", "Có trong đoạn 3.", "Có trong đoạn 3."), "Tái chế thủy tinh có mọi tác dụng sau, TRỪ làm thủy tinh yếu đi."),
], """Bài đọc giải thích cách làm và tái chế thủy tinh theo từng bước (First, Then). Câu hỏi EXCEPT: tìm ý trái với bài.""",
"""Thủy tinh là một trong những vật liệu lâu đời nhất do con người làm ra, và có ở khắp quanh ta: cửa sổ, chai lọ, bóng đèn và cả màn hình điện thoại. Phần lớn thủy tinh làm từ cát. Cát được trộn với các chất khác và nung đến khoảng 1.500 độ cho đến khi thành chất lỏng nóng và đặc. Khi còn mềm, thủy tinh có thể được thổi hoặc ép thành bất kì hình dạng nào. Khi nguội, nó trở nên cứng và trong.

Điều tuyệt vời là thủy tinh có thể tái chế nhiều lần mà không bao giờ giảm chất lượng. Một chiếc chai cũ có thể thành chai mới chỉ trong khoảng một tháng. Trước hết, thủy tinh được phân loại theo màu, vì thủy tinh nâu không thể làm thành thủy tinh trong suốt. Sau đó nó được rửa, đập thành mảnh nhỏ và nấu chảy.

Tái chế thủy tinh tiết kiệm cát và năng lượng, vì thủy tinh cũ nóng chảy ở nhiệt độ thấp hơn cát. Việc này còn giúp thủy tinh không bị chôn xuống đất, nơi nó có thể nằm lại hàng nghìn năm. Vì vậy, trước khi vứt một chiếc lọ, hãy nhớ rằng nó có thể sớm trở thành chiếc chai mới của ai đó.""")

rws = ([
 rw("“I'm sorry I forgot your birthday, Nga,” said Tien.", "Tien apologised", "to Nga for {forgetting|having forgotten} her birthday || for {forgetting|having forgotten} Nga's birthday", "apologise to somebody for + V-ing.", "I forgot → for forgetting.", "Tiến xin lỗi Nga vì quên sinh nhật của bạn ấy."),
 rw("We couldn't hear the speaker because of the noise.", "The noise", "{prevented|stopped|kept} us from hearing the speaker || {prevented|stopped} us hearing the speaker || made it impossible for us to hear the speaker || was so loud that we {couldn't|could not} hear the speaker || was too loud for us to hear the speaker", "prevent somebody from + V-ing: ngăn ai làm gì.", "couldn't hear because of → prevented us from hearing.", "Tiếng ồn khiến chúng tôi không nghe được diễn giả."),
 rw("The jacket was cheap, but it kept me very warm.", "Although", "the jacket was cheap, it kept me very warm || it was cheap, the jacket kept me very warm", "Although + mệnh đề, không dùng but.", "but → Although.", "Mặc dù chiếc áo khoác rẻ, nó giữ ấm cho tôi rất tốt."),
 rw("We have to clean these windows.", "These windows", "need {cleaning|to be cleaned} || have to be cleaned {|by us} || must be cleaned {|by us} || need to be cleaned by us", "need + V-ing = need to be V3: cần được làm.", "have to clean → need cleaning.", "Những cửa sổ này cần được lau."),
 rw("Lan finished her homework. Then she went out to play.", "Before", "{going|she went} out to play, Lan finished her homework || Lan went out to play, {she finished|she had finished|she'd finished} her homework || {going|she went} out to play, Lan had finished her homework", "Before + V-ing/mệnh đề.", "Việc làm sau đứng sau Before → Before going out.", "Trước khi ra ngoài chơi, Lan làm xong bài tập."),
], """• apologise to sb for V-ing. • prevent sb from V-ing. • Although, không đi với but. • need + V-ing. • Before + V-ing.""")

cues = ([
 cu("My uncle / go / fish / every Sunday / because / he / fond / it.", "My uncle goes fishing every Sunday because {he is|he's} {|very }fond of it", "go fishing; be fond of.", "goes fishing; is fond of it.", "Chú tôi đi câu cá mỗi Chủ nhật vì chú rất thích."),
 cu("I / hope / you / understand / that / it / be / important / save / water.", "I hope {that |}you understand that {it is|it's} important to save water || I hope {that |}you will understand that it is important to save water", "hope (that) + mệnh đề; important to V.", "it is important to save.", "Tôi hy vọng bạn hiểu rằng tiết kiệm nước là quan trọng."),
 cu("Although / the test / long, / most students / finish / it / on time.", "Although the test was long, most students finished it on time || Although the test is long, most students finish it on time", "Although + mệnh đề, cần động từ was/is.", "was long; finished.", "Mặc dù bài kiểm tra dài, phần lớn học sinh làm xong đúng giờ."),
 cu("They / not build / the bridge / last year / because / they / not have / enough money.", "They {did not|didn't} build the bridge last year because they {did not|didn't} have enough money", "last year → quá khứ đơn phủ định.", "didn't build; didn't have.", "Năm ngoái họ không xây cầu vì không có đủ tiền."),
 cu("On / get / to school, / Minh / realise / he / leave / his bag / at home.", "On getting to school, Minh {realised|realized} {that |}{he had|he'd} left his bag at home", "On + V-ing: khi vừa làm gì; việc xảy ra trước → had left.", "On getting; realised he had left.", "Vừa đến trường, Minh nhận ra mình để quên cặp ở nhà."),
], """• go fishing; fond of. • important to V. • Although + mệnh đề. • quá khứ đơn phủ định. • On + V-ing; quá khứ hoàn thành.""")

build(21, Y21, phon, mcq, wfs, cl, reading, rws, cues)
