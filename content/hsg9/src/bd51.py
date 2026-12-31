from kit9 import *

mcq = ([
 mc(G, "___ the new bridge opened, our trip to school has taken only ten minutes.", "Since|When|After which|Until", "since + mốc quá khứ, mệnh đề chính hiện tại hoàn thành.", "has taken → Since.", ("When + quá khứ đi với quá khứ đơn.", "Sai cấu trúc.", "until: cho tới khi."), "Từ khi cây cầu mới mở, chúng tôi đi tới trường chỉ mất mười phút."),
 mc(G, "Tired ___ she was, the nurse stayed with the child all night.", "as|so|very|because", "Adj + as/though + S + be: mặc dù.", "→ Tired as she was.", ("Không có cấu trúc này.", "Không có cấu trúc này.", "Because không đứng sau tính từ."), "Dù mệt, cô y tá vẫn ở bên đứa trẻ suốt đêm."),
 mc(G, "“___ is it to the nearest petrol station?” – “About six miles.”", "How far|How long time|How often|How fast", "How far: bao xa.", "About six miles → How far.", ("Sai cách nói.", "How often: bao lâu một lần.", "How fast: nhanh thế nào."), "“Trạm xăng gần nhất cách đây bao xa?” – “Khoảng sáu dặm.”"),
 mc(G, "Our cat hid under the bed because it was ___ by the neighbour's dog.", "being chased|chasing|chased by|been chased", "Bị động tiếp diễn: was being V3.", "→ was being chased.", ("Chủ động, sai nghĩa.", "Thừa by.", "was been: sai cấu trúc."), "Con mèo trốn dưới gầm giường vì nó đang bị chó nhà hàng xóm đuổi."),
 mc(G, "They ___ have seen us at the beach; we were in Hanoi all week.", "can't|must|should|needn't", "can't have V3: chắc chắn đã không.", "Cả tuần ở Hà Nội → can't have seen.", ("must have: chắc hẳn đã, ngược nghĩa.", "should have: lẽ ra nên.", "needn't have: lẽ ra không cần."), "Họ không thể nào thấy chúng tôi ở bãi biển được; cả tuần chúng tôi ở Hà Nội."),
 mc(G, "Mount Kinabalu is ___ as high as Mount Fuji: over four thousand metres against three thousand eight hundred.", "at least|at last|least|the least", "at least: ít nhất, ít ra.", "4.000 m > 3.800 m → ít ra cũng cao bằng.", ("at last: cuối cùng.", "Thiếu at.", "Sai cách nói."), "Núi Kinabalu ít ra cũng cao bằng núi Phú Sĩ: hơn bốn nghìn mét so với ba nghìn tám trăm mét."),
 mc(V, "Grandma sets ___ a little rice money every week for a trip to Hue.", "aside|on|over|in", "set aside: để dành.", "money … for a trip → set aside.", ("set on: xúi tấn công.", "Không có nghĩa này.", "set in: bắt đầu (mùa, thời tiết)."), "Tuần nào bà cũng để dành một ít tiền gạo cho chuyến đi Huế.", ["set aside|set əˈsaɪd|để dành"]),
 mc(V, "While the captain was ill, his ___ led the ship home.", "deputy|visitor|passenger|customer", "deputy: cấp phó.", "Thay người đứng đầu → deputy.", ("visitor: khách.", "passenger: hành khách.", "customer: khách hàng."), "Khi thuyền trưởng ốm, người phó của ông đưa tàu về.", ["deputy|ˈdepjuti|cấp phó"]),
 mc(V, "Keep the ___; you've been very helpful.", "change|exchange|cash back|coin", "Keep the change: cứ giữ tiền thừa.", "Nói khi trả tiền → change.", ("exchange: sự trao đổi.", "Không dùng cách nói này.", "Sai cách nói."), "Anh cứ giữ tiền thừa; anh đã giúp tôi rất nhiều."),
 mc(V, "The two brothers had a quarrel in the morning but they had ___ by lunchtime.", "made up|made out|made for|made of", "make up: làm lành.", "quarrel … but → made up.", ("make out: nhìn ra, hiểu.", "make for: đi về phía.", "made of: làm bằng."), "Hai anh em cãi nhau buổi sáng nhưng tới trưa đã làm lành."),
 mc(V, "You can't film inside the temple without the monks' ___.", "permission|allowance|let|admission fee", "permission: sự cho phép.", "without someone's permission.", ("allowance: tiền trợ cấp, mức cho phép.", "let là động từ.", "admission fee: phí vào cửa."), "Bạn không được quay phim trong chùa nếu các sư không cho phép."),
 mc(C, "“You must be Lam's brother. Nice to meet you!” – “___”", "Nice to meet you, too.|So must I.|What do you do it?|I am, neither.", "Đáp lại lời chào lần đầu gặp.", "→ Nice to meet you, too.", ("Không hợp nghĩa.", "Sai ngữ pháp.", "Sai ngữ pháp."), "“Chắc cậu là em trai Lâm. Rất vui được gặp cậu!” – “Em cũng rất vui được gặp anh.”"),
], """• Since + quá khứ, has V3. • Tired as she was. • How far. • was being chased. • can't have V3. • at least as … as. • set aside; deputy; keep the change; make up; permission.""")

wfs = ([
 fw("I'm sorry, I ___ deleted your message. (ACCIDENT)", "accidentally", "accident → accidental → accidentally: vô tình.", "Bổ nghĩa cho deleted → trạng từ.", "Xin lỗi, tôi vô tình xóa tin nhắn của bạn.", ["accidentally|ˌæksɪˈdentəli|vô tình"]),
 fw("Our headmaster is ___: he changes his mind every hour. (DECIDE)", "indecisive|undecided", "decide → decisive → indecisive: thiếu quyết đoán.", "Đổi ý liên tục → nghĩa phủ định.", "Thầy hiệu trưởng thiếu quyết đoán: giờ nào thầy cũng đổi ý.", ["indecisive|ˌɪndɪˈsaɪsɪv|thiếu quyết đoán"]),
 fw("The magazine is full of ___ for perfume and watches. (ADVERTISE)", "advertisements|advertising|adverts|ads", "advertise → advertisement: quảng cáo.", "full of + danh từ.", "Tạp chí đầy quảng cáo nước hoa và đồng hồ.", ["advertisement|ədˈvɜːtɪsmənt|quảng cáo"]),
 fw("It was ___ of you to take a torch into the cave. (SENSE)", "sensible", "sense → sensible: khôn ngoan, hợp lí (khác sensitive: nhạy cảm).", "It was + tính từ + of you.", "Bạn mang đèn pin vào hang là khôn ngoan.", ["sensible|ˈsensəbl|khôn ngoan, hợp lí"]),
 fw("The king himself came to the ___ of the new library. (OPEN)", "opening", "open → opening: lễ khai trương.", "the … of → danh từ.", "Đích thân nhà vua đến dự lễ khai trương thư viện mới.", ["opening|ˈəʊpnɪŋ|lễ khai trương"]),
 fw("The old bridge looks ___. I wouldn't walk on it. (SAFE)", "unsafe", "safe → unsafe: không an toàn.", "I wouldn't walk on it → phủ định.", "Cây cầu cũ trông không an toàn. Tôi sẽ không đi lên đó đâu.", ["unsafe|ʌnˈseɪf|không an toàn"]),
 fw("Dad says that Uncle Ba's car is beyond repair, and that the only thing to do is find a ___. (REPLACE)", "replacement", "replace → replacement: vật thay thế.", "a + danh từ.", "Bố nói xe chú Ba hết sửa nổi, chỉ còn cách tìm chiếc khác thay.", ["replacement|rɪˈpleɪsmənt|vật thay thế"]),
 fw("Smoking is bad for you both physically and ___. (PSYCHOLOGY)", "psychologically", "psychology → psychological → psychologically: về mặt tâm lí.", "physically and … → trạng từ song song.", "Hút thuốc có hại cho bạn cả về thể chất lẫn tâm lí.", ["psychologically|ˌsaɪkəˈlɒdʒɪkli|về mặt tâm lí"]),
], """• accidentally, psychologically. • indecisive, sensible, unsafe. • advertisements, opening, replacement.""")

errors = ([
 fix("You can cook fish by frying, steaming or [grill] it.", "grilling", "by V-ing, V-ing or V-ing.", "Song song → grilling.", "Bạn có thể nấu cá bằng cách rán, hấp hoặc nướng."),
 fix("He failed [finding] the key, so we slept in the car.", "to find", "fail + to V.", "→ failed to find.", "Anh ấy không tìm được chìa khóa nên chúng tôi ngủ trong xe."),
 fix("Our teacher lets us [using] dictionaries in class.", "use", "let + O + V nguyên mẫu.", "→ lets us use.", "Cô giáo cho chúng tôi dùng từ điển trong lớp."),
 fix("If the bus doesn't come soon, we [would] walk.", "will|'ll|can|shall|must|should|may|might", "Điều kiện loại 1: If + hiện tại, will + V.", "→ will walk.", "Nếu xe buýt không tới sớm, chúng tôi sẽ đi bộ."),
 fix("It takes an hour to [cooking] this soup.", "cook|make|prepare", "It takes + thời gian + to V.", "→ to cook.", "Nấu món xúp này mất một tiếng."),
], """• song song V-ing. • fail to V. • let + O + V. • If + hiện tại, will. • It takes … to V.""")

preps = ([
 pp("The two patients are being kept ___ observation until Friday.", "under", "under observation: được theo dõi.", "→ under observation.", "Hai bệnh nhân được theo dõi tới thứ Sáu."),
 pp("Lucy is angry ___ her brother for breaking her guitar.", "with|at", "angry with/at somebody.", "→ angry with.", "Lucy giận anh trai vì làm hỏng đàn ghi-ta của cô."),
 pp("The guide spoke ___ French, so I missed most of the jokes.", "in", "speak in + ngôn ngữ.", "→ spoke in French.", "Hướng dẫn viên nói bằng tiếng Pháp nên tôi bỏ lỡ gần hết các câu đùa."),
 pp("My little cousins are excited ___ sleeping in a tent.", "about|at", "excited about.", "→ excited about.", "Mấy em họ tôi háo hức được ngủ trong lều."),
 pp("I had no difficulty ___ finding your house.", "in", "have difficulty (in) V-ing.", "→ difficulty in finding.", "Tôi tìm nhà bạn không khó chút nào."),
], """• under observation; angry with; speak in French; excited about; difficulty in V-ing.""")

cl = ("Đọc bài về một căn bệnh của thủy thủ và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Three hundred years ago, sailors were more afraid of an empty kitchen than of pirates. On long voyages there was no fresh food, and after some weeks many men {1} ill. Their teeth fell out, their legs went black, and in the end they died. The disease was {2} as scurvy, and nobody could say what caused it.

In 1747 a young Scottish doctor called James Lind was {3} on a ship where many of the men had scurvy. He chose twelve of them, divided them {4} six pairs, and gave each pair something different every day. One pair drank sea water. Others had vinegar or cider. The luckiest pair had two oranges and a lemon. After six days the fruit had nearly run {5}, but one of those two men was already well enough to work, and the other was helping to look {6} the rest.

It was one of the first fair tests in the history of medicine. Lind wrote a long book about it, but, {7} enough, very little was done. {8} was not until 1795 that lemon juice was given to all British sailors. The answer had been in the fruit bowl for nearly fifty years.""",
[
 ("fell|felt themselves|became to|made", "fall ill: đổ bệnh.", "→ fell ill.", ("Sai cách nói.", "Không nói become to ill.", "make ill cần tân ngữ.")),
 ("known|called|named|said", "be known as: được biết đến với tên.", "+ as → known.", ("called không cần as.", "named không đi với as ở đây.", "said không đi với as.")),
 ("working|work|worked|to work", "was V-ing: đang làm việc.", "→ was working on a ship.", ("Sau was không dùng V nguyên mẫu.", "was worked: bị động, sai nghĩa.", "was to work: sắp phải làm, không hợp ngữ cảnh.")),
 ("into|onto|by of|from", "divide … into: chia thành.", "→ divided them into six pairs.", ("onto: lên trên.", "Sai cụm từ.", "divide from: tách khỏi.")),
 ("out|off|away|over", "run out: hết.", "After six days the fruit → run out.", ("run off: chạy trốn.", "run away: bỏ chạy.", "run over: cán qua.")),
 ("after|for|up|at", "look after: chăm sóc.", "→ look after the rest.", ("look for: tìm.", "look up: tra cứu.", "look at: nhìn.")),
 ("strangely|strange|stranger|strangeness", "strangely enough: lạ thay.", "Trạng từ + enough.", ("Cần trạng từ trong cụm này.", "So sánh hơn/danh từ người lạ.", "Danh từ.")),
 ("It|There|This|He", "It was not until … that: mãi đến … mới.", "→ It was not until 1795.", ("Không có there trong cấu trúc này.", "Không dùng this.", "Không dùng he.")),
],
"""• fall ill; be known as; divide into; run out; look after; strangely enough; It was not until … that.""",
"""Ba trăm năm trước, thủy thủ sợ căn bếp trống còn hơn sợ cướp biển. {1}Trên những chuyến đi dài không có đồ tươi, và sau vài tuần nhiều người đổ bệnh. Răng họ rụng, chân họ thâm đen, và cuối cùng họ chết. {2}Căn bệnh được gọi là scurvy (bệnh thiếu vitamin C), và không ai biết nguyên nhân.

{3}Năm 1747, một bác sĩ trẻ người Scotland tên James Lind làm việc trên con tàu có nhiều người mắc bệnh này. {4}Ông chọn mười hai người, chia thành sáu cặp, và mỗi ngày cho mỗi cặp một thứ khác nhau. Một cặp uống nước biển. Những cặp khác dùng giấm hoặc rượu táo. Cặp may mắn nhất được hai quả cam và một quả chanh. {5}{6}Sau sáu ngày, trái cây gần hết, nhưng một trong hai người ấy đã đủ khỏe để làm việc, còn người kia thì đang giúp chăm sóc những người còn lại.

Đó là một trong những thử nghiệm công bằng đầu tiên trong lịch sử y học. {7}Lind viết một cuốn sách dài về việc này, nhưng lạ thay, người ta hầu như chẳng làm gì. {8}Mãi đến năm 1795, nước chanh mới được phát cho tất cả thủy thủ Anh. Câu trả lời đã nằm trong đĩa hoa quả gần năm mươi năm.""")

reading = ("Đọc bài về một người đo mưa và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""At seven o'clock every morning, Mr Sung walked to the end of his garden with a notebook. In all the years I lived next door, I never saw him miss a day.

At the end of the garden there was a metal cylinder on a post. Mr Sung poured what was in it into a glass tube, held it up to the light, and wrote down a number. If it had not rained, he wrote a zero. He told me that the zeros were just as important as the other numbers. "Anybody can remember a storm," he said. "Nobody remembers a dry Tuesday."

He had started in 1971, when he was a young teacher and the village school was given a rain gauge. The other teachers soon lost interest. Mr Sung did not. He measured on the morning of his wedding. When he had to go to hospital, his wife did it for him, and he checked her figures over the telephone. No one paid him, and for a long time no one asked to see the notebooks, which filled a whole cupboard.

Then, one summer, two young engineers came to the village. They had to decide how high to build a new bridge, and there were no official records for our valley. Somebody sent them to Mr Sung. They sat at his kitchen table for three days, copying. Later they told him that they had planned to make the bridge a metre and a half lower.

The great flood came four years after that. The water rose past the old temple steps and stopped a hand's width below the road. Everybody in the village drove out over the new bridge.

I went to see Mr Sung when we were allowed home again. I wanted to say something suitable, but he was busy. The cylinder had been washed away, and he was fixing a plastic bottle to the post. "It isn't accurate," he said, "but I don't want a gap." I asked him what he had written for the day of the flood. He showed me the page. Beside the date there was a very large number and, in brackets, the word "wet".""",
[
 ask("What did Mr Sung say about days without rain?", "They needed to be recorded, too.|They were difficult to remember correctly, so he left them out.|They always came on Tuesdays.|They were good for storms.", "Tìm ý: “the zeros were just as important as the other numbers”.", "Ngày khô cũng ghi số 0.", ("Ông vẫn ghi đủ.", "Tuesday chỉ là một ví dụ.", "Bài không nói vậy."), "Ông Sung nói gì về ngày không mưa? – Cũng phải ghi lại."),
 ask("What does the third paragraph show about Mr Sung?", "He took the job very seriously.|He was well paid.|His wife didn't agree with his hobby.|He wanted to become famous.", "Suy luận: đo cả ngày cưới, kiểm tra số liệu từ bệnh viện.", "Ông làm rất nghiêm túc.", ("“No one paid him”", "Vợ ông đã đo giúp.", "Bài không nói vậy."), "Đoạn ba cho thấy điều gì về ông Sung? – Ông làm việc đó rất nghiêm túc."),
 ask("Why did the engineers visit him?", "They needed facts about rain in the valley.|They wanted to buy his land.|They had to repair his rain gauge.|They were writing a book about teachers.", "Tìm ý: “there were no official records for our valley”.", "Họ cần số liệu mưa để tính độ cao của cầu.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao các kĩ sư tìm đến ông? – Họ cần số liệu về mưa ở thung lũng."),
 ask("What was the result of the engineers' visit?", "The bridge was built higher than planned.|The bridge was never built.|The old temple was moved.|The road was closed.", "Tìm ý: “they had planned to make the bridge a metre and a half lower”.", "Nhờ số liệu, cầu được xây cao hơn dự tính.", ("Dân làng đã lái xe qua cầu mới.", "Bài không nói vậy.", "Đường không bị ngập."), "Kết quả chuyến thăm của các kĩ sư là gì? – Cầu được xây cao hơn dự tính."),
 ask("Why was Mr Sung using a plastic bottle?", "He wanted to go on measuring without a break.|It was more accurate than the cylinder.|He needed drinking water.|The engineers had asked him to.", "Tìm ý: “I don't want a gap.”", "Ông không muốn số liệu bị đứt quãng.", ("“It isn't accurate”", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao ông Sung dùng chai nhựa? – Ông muốn đo tiếp, không gián đoạn."),
], """• rain gauge: dụng cụ đo mưa. • cylinder: ống hình trụ. • post: cọc. • record: số liệu ghi lại. • valley: thung lũng. • flood: lũ lụt. • accurate: chính xác. • gap: khoảng trống.
Mẹo làm bài: “just as important as” = quan trọng ngang bằng; dùng nó để loại các phương án nói ngược.""",
"""Bảy giờ sáng nào cũng vậy, ông Sung đi ra cuối vườn với một cuốn sổ. Suốt những năm sống cạnh nhà ông, tôi chưa từng thấy ông bỏ một ngày nào.

Cuối vườn có một ống kim loại gắn trên cọc. Ông Sung đổ thứ bên trong vào một ống thủy tinh, giơ lên ánh sáng và ghi một con số. Nếu trời không mưa, ông ghi số không. Ông bảo tôi rằng những số không cũng quan trọng y như các số khác. "Cơn bão thì ai cũng nhớ được," ông nói. "Chẳng ai nhớ một ngày thứ Ba khô ráo."

Ông bắt đầu từ năm 1971, khi còn là thầy giáo trẻ và trường làng được tặng một bộ đo mưa. Các giáo viên khác chẳng mấy chốc đã chán. Ông Sung thì không. Ông đo cả vào sáng ngày cưới. Khi ông phải nằm viện, vợ ông đo thay, và ông kiểm tra số liệu qua điện thoại. Không ai trả công cho ông, và trong thời gian dài cũng không ai hỏi xem những cuốn sổ chất đầy cả một tủ.

Rồi một mùa hè, có hai kĩ sư trẻ về làng. Họ phải quyết định xây cây cầu mới cao bao nhiêu, mà thung lũng của chúng tôi lại không có số liệu chính thức. Có người chỉ họ tới ông Sung. Họ ngồi bên bàn bếp nhà ông ba ngày liền để chép. Sau này họ kể với ông rằng ban đầu họ định xây cầu thấp hơn một mét rưỡi.

Bốn năm sau, trận lũ lớn ập tới. Nước dâng qua bậc thềm ngôi chùa cổ và dừng lại cách mặt đường một gang tay. Cả làng lái xe thoát ra bằng cây cầu mới.

Tôi đến thăm ông Sung khi chúng tôi được phép về nhà. Tôi muốn nói điều gì đó cho phải, nhưng ông đang bận. Cái ống kim loại đã bị cuốn trôi, và ông đang buộc một chai nhựa vào cọc. "Không chính xác đâu," ông nói, "nhưng ông không muốn bị trống ngày nào." Tôi hỏi ông đã ghi gì cho ngày có lũ. Ông cho tôi xem trang sổ. Cạnh ngày tháng là một con số rất lớn và, trong ngoặc, chữ "ướt".""")

op = ("Đọc bài về bác lái xe buýt của trường và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Our school bus driver is called Mr Vinh, and he knows more about us {1} our teachers do. He knows who has forgotten their homework, who has {2} crying, and who is getting out one stop early to buy ice cream.

He used {3} drive a lorry between Hanoi and Saigon. He says that forty children make more noise than any engine, but at {4} they say good morning.

Last month a boy called Phuc left his wallet on the bus. There were three hundred thousand dong in it, all {5} money he had saved for his sister's birthday. When he got home and put his hand in his pocket, he felt sick. He was still looking {6} it under his bed when somebody knocked at the door.

It was Mr Vinh. He had finished work, parked the bus and ridden eight kilometres {7} his bicycle to bring it back. Phuc's mother asked him to stay for dinner, but he shook his {8}. He had to get up at half past four, he said, and besides, Phuc had better start looking for that present.""",
[
 ("than", "more … than: so sánh hơn.", "→ more about us than."),
 ("been", "has been V-ing: vừa mới, đã đang.", "→ has been crying."),
 ("to", "used to V: trước đây từng.", "→ used to drive."),
 ("least", "at least: ít ra.", "→ at least they say good morning."),
 ("the", "all the + danh từ xác định.", "→ all the money he had saved."),
 ("for", "look for: tìm.", "→ looking for it."),
 ("on", "on a bicycle: bằng xe đạp.", "his bicycle → on."),
 ("head", "shake one's head: lắc đầu.", "→ shook his head."),
],
"""• more than; has been V-ing; used to; at least; all the money; look for; on his bicycle; shake one's head.""",
"""{1}Bác lái xe buýt của trường tôi tên là Vinh, và bác biết về chúng tôi nhiều hơn cả thầy cô. {2}Bác biết ai quên bài tập, ai vừa khóc, và ai xuống sớm một bến để mua kem.

{3}Trước đây bác lái xe tải tuyến Hà Nội – Sài Gòn. {4}Bác nói bốn mươi đứa trẻ ồn hơn bất kì động cơ nào, nhưng ít ra chúng biết chào buổi sáng.

Tháng trước, một cậu tên Phúc để quên ví trên xe. {5}Trong đó có ba trăm nghìn đồng, tất cả số tiền cậu để dành mua quà sinh nhật cho em gái. Khi về đến nhà và thò tay vào túi, cậu choáng váng. {6}Cậu vẫn đang tìm dưới gầm giường thì có người gõ cửa.

Đó là bác Vinh. {7}Bác đã tan làm, đỗ xe buýt và đạp xe tám ki-lô-mét để mang ví trả lại. {8}Mẹ Phúc mời bác ở lại ăn tối, nhưng bác lắc đầu. Bác nói bốn rưỡi sáng bác phải dậy, vả lại Phúc nên bắt đầu đi tìm món quà ấy đi thôi.""")

rws = ([
 re_("“If I were you, I wouldn't lend him the money,” Ha told me. → Ha advised ___ him the money.", ["me not to lend", "me against lending"], "advise somebody (not) to V.", "I wouldn't → not to lend.", "Hà khuyên tôi không nên cho anh ta mượn tiền."),
 re_("People believe that the painter lived in this house. → The painter is ___ in this house.", ["believed to have lived", "thought to have lived"], "be believed to have V3 (việc quá khứ).", "lived → to have lived.", "Người ta tin rằng họa sĩ từng sống trong ngôi nhà này."),
 re_("I would prefer you to park in the street. → I'd rather ___ in the street.", ["you parked"], "would rather + S + quá khứ đơn.", "→ you parked.", "Tôi muốn bạn đỗ xe ngoài đường hơn."),
 re_("The baby didn't fall asleep until three o'clock. → It was not until three o'clock ___ asleep.", ["that the baby fell"], "It was not until … that + S + V.", "→ that the baby fell.", "Mãi ba giờ em bé mới ngủ."),
 re_("We were very surprised when our team won. → Much ___, our team won.", ["to our surprise"], "Much to one's surprise: thật bất ngờ.", "→ Much to our surprise.", "Thật bất ngờ, đội chúng tôi đã thắng."),
 re_("The box is too heavy for me to lift. → The box is so heavy ___ it.", ["that I can't lift", "that I'm not able to lift", "that I am not able to lift", "that I cannot lift", "I can't lift", "I cannot lift", "that I am unable to lift"], "too … to V = so … that + phủ định.", "→ that I can't lift.", "Chiếc hộp nặng đến mức tôi không nhấc nổi."),
], """• advise somebody not to V. • be believed to have V3. • would rather S + V2. • It was not until … that. • Much to our surprise. • so … that … can't.""")

kws = ([
 key("When he was young, Grandpa swam in this river every day. (USED) → Grandpa ___ in this river every day when he was young.", ["used to swim", "used to go swimming"], "used to V: trước đây thường.", "→ used to swim.", "Hồi trẻ, ngày nào ông cũng bơi ở con sông này."),
 key("This grey weather makes me feel sad. (GETS) → This grey weather ___.", ["gets me down", "really gets me down"], "get somebody down: làm ai buồn.", "→ gets me down.", "Thời tiết xám xịt này làm tôi buồn."),
 key("The teacher explained the experiment clearly. (GAVE) → The teacher ___ of the experiment.", ["gave a clear explanation", "gave the class a clear explanation", "gave them a clear explanation", "gave us a clear explanation"], "give an explanation of: giải thích.", "clearly → clear.", "Giáo viên giải thích thí nghiệm rất rõ ràng."),
 key("My brother continued to ask silly questions. (PERSISTED) → My brother ___ silly questions.", ["persisted in asking"], "persist in V-ing: cứ khăng khăng.", "→ persisted in asking.", "Em trai tôi cứ tiếp tục hỏi những câu ngớ ngẩn."),
 key("We can't often eat in a restaurant. (SELDOM) → We ___ in a restaurant.", ["can seldom eat", "seldom get to eat", "can seldom go out to eat", "are seldom able to eat", "seldom can eat", "can seldom afford to eat"], "seldom: hiếm khi (đã mang nghĩa phủ định).", "can't often → can seldom.", "Chúng tôi hiếm khi được ăn ở nhà hàng."),
], """• used to V. • get somebody down. • give a clear explanation of. • persist in V-ing. • can seldom V.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn trên đài với Peter, người ở nhà chăm con gái nhỏ. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Interviewer: Peter, you left your job at a bank to look after your daughter. Whose idea was that?
Peter: My wife's boss, in a way! He offered her a much better job. One of us had to be at home, and I was bored at the bank.
Interviewer: What did your friends say?
Peter: They laughed. They thought that I'd watch football all day. Then I left Lily with two of them for an afternoon. They don't laugh now.
Interviewer: What was the hardest thing at the beginning?
Peter: I was ready for the crying and the cooking. What I wasn't ready for was being alone. I missed talking to adults.
Interviewer: How did you solve that?
Peter: I took Lily to a playgroup in the church hall. There were fifteen mothers and me. They were very kind, but nobody sat next to me until the third week.
Interviewer: And what broke the ice?
Peter: My cakes! I brought a lemon cake one morning. After that they all wanted the recipe.
Interviewer: Lily starts school in the autumn. Will you go back to the bank?
Peter: Never. I'm opening a small café with one of the mothers. Lily has already chosen the name. It's called the Hungry Dinosaur.""",
[
 lq("Why did Peter stop working at the bank?", "His wife was given a better job.|He lost his job.|His boss was unkind.|He was ill.", "“He offered her a much better job. One of us had to be at home”", ("Anh tự nghỉ việc.", "Sếp được nhắc tới là sếp của vợ.", "Bài không nói vậy."), "Vì sao Peter thôi việc ở ngân hàng? – Vợ anh được mời làm việc tốt hơn."),
 lq("Why don't his friends laugh any more?", "They know how hard the work is.|They have children of their own.|They stopped watching football.|They were bored at the bank.", "“Then I left Lily with two of them for an afternoon.”", ("Bài không nói vậy.", "Bài không nói vậy.", "Người chán việc ngân hàng là Peter."), "Vì sao bạn bè không cười anh nữa? – Họ đã biết việc này vất vả thế nào."),
 lq("What did Peter find most difficult?", "Feeling lonely|Cooking meals|Hearing Lily cry|Getting up early", "“What I wasn't ready for was being alone.”", ("Anh đã sẵn sàng cho việc nấu nướng.", "Anh đã sẵn sàng cho tiếng khóc.", "Bài không nhắc tới."), "Điều gì khó nhất với Peter? – Cảm giác cô đơn."),
 lq("What helped him to make friends at the playgroup?", "Something he had baked|A football match|A church service|His daughter's toys", "“I brought a lemon cake one morning.”", ("Bài chỉ nhắc bóng đá với bạn cũ.", "Nhóm chỉ họp ở hội trường nhà thờ.", "Bài không nói vậy."), "Điều gì giúp anh kết bạn? – Món bánh anh làm."),
 lq("What is Peter going to do in the autumn?", "Start a business|Go back to the bank|Teach at Lily's school|Stay at home", "“I'm opening a small café with one of the mothers.”", ("“Never.”", "Lily đi học, Peter không dạy ở đó.", "Anh sẽ mở quán."), "Mùa thu Peter sẽ làm gì? – Bắt đầu kinh doanh."),
], """• look after: chăm sóc. • playgroup: nhóm trẻ. • break the ice: phá tan sự ngại ngùng. • recipe: công thức nấu ăn. • café: quán cà phê.
Mẹo làm bài: câu What I wasn't ready for was … nhấn mạnh điều khó nhất.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một giáo viên hướng dẫn học sinh cách học bài. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Mrs Clark: Good morning, everyone. Your exams start in five weeks, so sit up and listen.
Mrs Clark: First, make a plan, and put it somewhere you can't miss. I used to stick mine on the fridge.
Mrs Clark: Don't study for hours without stopping. Work for thirty minutes, and then take a short break. A break means a walk or a drink. It doesn't mean your phone.
Mrs Clark: Now, how do you know that you've understood something? Close the book and explain it to somebody else. If there's nobody at home, explain it to the cat. The cat won't mind.
Mrs Clark: Do the hardest subject first, when you're fresh. For most of you that's maths, I believe.
Mrs Clark: And please, please sleep. Your brain puts everything in order at night. If you study until two in the morning, you're only teaching yourself to yawn.
Mrs Clark: On the day of the exam, eat a proper breakfast and bring two pens. Last year a boy wrote his history paper with a green crayon.
Mrs Clark: If you have any questions, come and see me in the library on Thursday after lunch. Good luck!""",
[
 ln("The exams start in ___ weeks.", "5|five", "“Your exams start in five weeks”", "Năm tuần nữa là thi."),
 ln("Mrs Clark used to put her plan on the ___.", "fridge|refrigerator", "“I used to stick mine on the fridge.”", "Cô Clark từng dán kế hoạch lên tủ lạnh."),
 ln("Take a break after ___ minutes.", "30|thirty", "“Work for thirty minutes, and then take a short break.”", "Nghỉ sau 30 phút."),
 ln("To check that you understand, close the book and ___ it to someone.", "explain", "“Close the book and explain it to somebody else.”", "Để kiểm tra xem đã hiểu chưa, hãy gấp sách và giảng lại cho người khác."),
 ln("Bring two ___ to the exam.", "pens", "“eat a proper breakfast and bring two pens”", "Mang hai cây bút đi thi."),
 ln("Questions: go to the library on ___.", "Thursday", "“come and see me in the library on Thursday after lunch”", "Có câu hỏi thì tới thư viện vào thứ Năm."),
], """• plan: kế hoạch. • stick: dán. • break: giờ nghỉ. • yawn: ngáp. • proper: tử tế, đầy đủ. • crayon: bút sáp màu.
Mẹo làm bài: đọc trước chỗ trống để đoán loại từ: on the ___ (danh từ), and ___ it (động từ).""")

build(51, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
