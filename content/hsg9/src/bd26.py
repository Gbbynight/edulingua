from kit9 import *

mcq = ([
 mc(G, "You've never been on a plane before, ___?", "have you|haven't you|did you|had you", "Câu có never (phủ định): câu hỏi đuôi khẳng định, trợ động từ have.", "You've never been → have you?", ("never đã mang nghĩa phủ định.", "Trợ động từ của câu là have.", "You've ở đây là You have, không phải You had."), "Bạn chưa đi máy bay bao giờ, đúng không?"),
 mc(G, "The doctor recommended that my grandfather ___ for half an hour every day.", "walk|to walk|walking to|walking", "recommend that + S + V nguyên mẫu (thể giả định).", "→ walk (không thêm s).", ("Sau that + chủ ngữ không dùng to V.", "Thiếu động từ chia; thừa to.", "Thiếu động từ chia cho mệnh đề."), "Bác sĩ khuyên ông tôi mỗi ngày đi bộ nửa tiếng."),
 mc(G, "The man to ___ I gave the parcel wasn't the owner of the house.", "whom|who|which|that", "Giới từ + whom (chỉ người).", "gave the parcel to the man → to whom.", ("Sau giới từ không dùng who.", "which chỉ vật.", "Sau giới từ không dùng that."), "Người đàn ông mà tôi đưa bưu kiện không phải chủ nhà."),
 mc(G, "The family had ___ furniture that the living room looked empty.", "so little|such little|so few|such a little", "so little + danh từ không đếm được + that: ít đến nỗi.", "furniture không đếm được → so little.", ("such little mang nghĩa nhỏ bé như vậy, không chỉ số lượng.", "few + danh từ đếm được.", "Không hợp với danh từ không đếm được theo nghĩa ít."), "Gia đình họ có ít đồ đạc đến nỗi phòng khách trông trống trơn."),
 mc(G, "Now ___ the exams are over, we can go camping.", "that|when|since|as", "now that: vì giờ đây.", "→ now that.", ("Không nói now when theo nghĩa này.", "Không nói now since.", "Không nói now as."), "Giờ thi xong rồi, chúng ta có thể đi cắm trại."),
 mc(G, "I'd like to know ___.", "what success means to you|what does success mean to you|that success means to you|what means success to you", "Câu hỏi gián tiếp: từ để hỏi + S + V.", "→ what success means to you.", ("Câu hỏi gián tiếp không đảo ngữ.", "means thiếu tân ngữ → cần what.", "Sai trật tự: chủ ngữ là success."), "Tôi muốn biết thành công có ý nghĩa gì với bạn."),
 mc(V, "Before you buy a dog, you should take the cost of its food into ___.", "account|mind|thought|surprise", "take something into account: tính đến.", "Cụm cố định → account.", ("Nói bear in mind, không nói take into mind.", "Không nói take into thought.", "take somebody by surprise: làm ai bất ngờ."), "Trước khi mua chó, bạn nên tính đến tiền thức ăn cho nó."),
 mc(V, "There's no ___ in washing the car now; it's going to rain.", "point|reason|cause|aim", "There's no point in + V-ing: chẳng ích gì.", "in washing → point.", ("reason đi với for hoặc to V.", "cause đi với for hoặc of.", "aim: mục tiêu, không dùng cấu trúc này."), "Rửa xe bây giờ chẳng ích gì; trời sắp mưa rồi."),
 mc(V, "The painting that Uncle Dat found in his kitchen is ___ a fortune.", "worth|cost|valued|priced", "be worth + tiền: đáng giá.", "is … a fortune → worth.", ("cost là động từ: it costs.", "valued cần at.", "priced cần at."), "Bức tranh chú Đạt tìm thấy trong bếp đáng giá cả một gia tài.", ["worth|wɜːθ|đáng giá"]),
 mc(V, "The children spent the whole afternoon ___ the caves near the beach.", "exploring|inventing|researching|looking", "explore: khám phá (một nơi).", "Khám phá hang động → exploring.", ("invent: phát minh.", "research: nghiên cứu (đề tài).", "look cần giới từ (look at, look around)."), "Lũ trẻ dành cả buổi chiều khám phá các hang động gần bãi biển."),
 mc(V, "After the accident, my aunt could climb the stairs only with great ___.", "difficulty|hardship|trouble with|problem", "with difficulty: một cách khó khăn.", "Cụm cố định → with great difficulty.", ("hardship: cảnh khổ cực.", "Thừa with.", "problem đếm được, không nói with great problem."), "Sau tai nạn, dì tôi leo cầu thang rất khó khăn."),
 mc(C, "“I have to give a speech tomorrow, and I'm so nervous.” – “___”", "Take it easy. You'll be fine.|Congratulations!|You're welcome.|It serves you right.", "Động viên: Take it easy. You'll be fine.", "Bạn đang lo → động viên.", ("Chưa có gì để chúc mừng.", "Đáp lời cảm ơn.", "Đáng đời: bất lịch sự."), "“Mai mình phải phát biểu, mình hồi hộp quá.” – “Cứ bình tĩnh. Bạn sẽ ổn thôi.”"),
], """• never → câu hỏi đuôi khẳng định. • recommend that + S + V nguyên mẫu. • to whom. • so little + danh từ không đếm được + that. • now that. • Câu hỏi gián tiếp không đảo ngữ. • take into account; no point in; worth; with difficulty.""")

wfs = ([
 fw("It was ___ of him to say that he had paid when he hadn't. (HONEST)", "dishonest", "honest → dishonest: không trung thực.", "Nói dối đã trả tiền → dishonest.", "Anh ta thật không trung thực khi nói đã trả tiền trong khi chưa trả.", ["dishonest|dɪsˈɒnɪst|không trung thực"]),
 fw("The new café offers good food at very ___ prices, so it is always full. (COMPETE)", "competitive", "compete → competitive: có sức cạnh tranh (giá tốt).", "Trước prices cần tính từ → competitive.", "Quán cà phê mới có đồ ăn ngon với giá rất cạnh tranh nên lúc nào cũng đông.", ["competitive|kəmˈpetətɪv|có tính cạnh tranh"]),
 fw("The question was ___ easy; even the youngest child answered it. (SURPRISE)", "surprisingly", "surprise → surprising → surprisingly: đáng ngạc nhiên.", "Bổ nghĩa cho tính từ easy → trạng từ.", "Câu hỏi dễ đến ngạc nhiên; ngay cả đứa bé nhất cũng trả lời được.", ["surprisingly|səˈpraɪzɪŋli|đáng ngạc nhiên"]),
 fw("I can't work with Dung because of his ___; he is late for every meeting. (RELY)", "unreliability", "rely → reliable → unreliable → unreliability: tính không đáng tin cậy.", "Sau his cần danh từ, nghĩa phủ định → unreliability.", "Tôi không thể làm việc với Dũng vì cậu ấy không đáng tin; họp lần nào cũng trễ.", ["unreliability|ˌʌnrɪˌlaɪəˈbɪləti|tính không đáng tin"]),
 fw("It was ___ of the girl to jump into the river to save her friend. (COURAGE)", "courageous", "courage → courageous: dũng cảm.", "It was + tính từ + of somebody → courageous.", "Cô bé thật dũng cảm khi nhảy xuống sông cứu bạn.", ["courageous|kəˈreɪdʒəs|dũng cảm"]),
 fw("The office manager has two ___ to answer the phone and open the post. (ASSIST)", "assistants", "assist → assistant: trợ lí; two → số nhiều.", "two + danh từ chỉ người số nhiều → assistants.", "Trưởng văn phòng có hai trợ lí trả lời điện thoại và mở thư.", ["assistant|əˈsɪstənt|trợ lí"]),
 fw("Can you give me a full ___ of the bag that you lost? (DESCRIBE)", "description", "describe → description: sự miêu tả.", "Sau a full cần danh từ → description.", "Bạn có thể miêu tả đầy đủ chiếc túi bị mất không?", ["description|dɪˈskrɪpʃn|sự miêu tả"]),
 fw("My sister was ___ with the hotel, so she wrote a letter to the manager. (SATISFY)", "dissatisfied|unsatisfied", "satisfy → satisfied → dissatisfied: không hài lòng.", "Viết thư cho quản lí → không hài lòng; người cảm thấy → đuôi -ed.", "Chị tôi không hài lòng với khách sạn nên đã viết thư cho người quản lí.", ["dissatisfied|dɪsˈsætɪsfaɪd|không hài lòng"]),
], """• Phủ định dis-: dishonest, dissatisfied. • Tính từ: competitive, courageous. • Trạng từ: surprisingly. • Danh từ: unreliability, assistants (người), description.""")

errors = ([
 fix("Our teacher told us [don't] to run in the corridor.", "not", "tell somebody not to V: bảo ai đừng làm gì.", "→ told us not to run.", "Cô giáo bảo chúng tôi không chạy trong hành lang."),
 fix("After [cooked] dinner, my father washes all the pans.", "cooking|he cooks|he has cooked|having cooked", "After + V-ing (cùng chủ ngữ).", "After là giới từ → cooking.", "Sau khi nấu bữa tối, bố tôi rửa hết chảo."),
 fix("Water runs into the cracks of the road and [freeze] on cold nights.", "freezes", "Hai động từ nối bằng and cùng chủ ngữ Water (số ít).", "runs … and freezes.", "Nước chảy vào các vết nứt trên đường và đóng băng vào những đêm lạnh."),
 fix("Travelling gives us [many knowledges] about the world.", "a lot of knowledge|much knowledge|lots of knowledge|knowledge|great knowledge|a great deal of knowledge|plenty of knowledge|more knowledge|a good knowledge", "knowledge không đếm được, không thêm s.", "→ a lot of knowledge / much knowledge.", "Đi du lịch cho chúng ta nhiều hiểu biết về thế giới."),
 fix("This cream protects your skin from [burn] in strong sunlight.", "burning|being burnt|being burned|burns|getting burnt|getting burned", "protect … from + V-ing/danh từ.", "Sau giới từ from → burning.", "Loại kem này bảo vệ da bạn khỏi bị cháy dưới nắng gắt."),
], """• tell somebody not to V. • After + V-ing. • Động từ song song: runs and freezes. • knowledge không đếm được. • protect from V-ing.""")

preps = ([
 pp("Lan apologised ___ the neighbours for the noise at her party.", "to", "apologise to somebody for something.", "apologise + to (người).", "Lan xin lỗi hàng xóm vì tiếng ồn trong bữa tiệc của mình."),
 pp("I was ___ the impression that the museum was free on Sundays.", "under", "be under the impression that: tưởng rằng.", "Cụm cố định → under.", "Tôi cứ tưởng bảo tàng miễn phí vào Chủ nhật."),
 pp("We'll have to cut ___ on electricity; last month's bill was terrible.", "down|back", "cut down on: cắt giảm.", "→ cut down on.", "Chúng ta phải tiết kiệm điện thôi; hóa đơn tháng trước khủng khiếp quá."),
 pp("Your order will be delivered ___ three days, so please be patient.", "within|in", "within + khoảng thời gian: trong vòng.", "three days → within.", "Đơn hàng của bạn sẽ được giao trong vòng ba ngày, xin vui lòng chờ."),
 pp("My cousin has set his heart ___ becoming a pilot.", "on|upon", "set one's heart on: quyết tâm, khao khát.", "→ set his heart on.", "Anh họ tôi quyết tâm trở thành phi công."),
], """• apologise to somebody for; under the impression that; cut down on; within three days; set one's heart on.""")

cl = ("Đọc bài về cuộc sống trên Trạm Vũ trụ Quốc tế và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""How would you like to see sixteen sunrises a day? The astronauts on the International Space Station do. The station travels {1} the earth once every ninety minutes, so day and night change places again and again. To {2} healthy, the crew must forget the view and go to bed by the clock.

Everything is different when you are floating. You cannot pour a glass of water, because the water forms balls and {3} away. You sleep in a bag that is tied to the wall. Muscles and bones become weak if they are not {4}, so every astronaut has to exercise for about two hours a day.

Water is far {5} heavy and expensive to send up in large amounts, so nearly all of it is used again. {6} the astronauts breathe out and even their sweat are collected, cleaned and turned into drinking water. It may sound unpleasant, but the crew say that it is cleaner than {7} most of us drink at home. One day, people who fly to Mars will depend {8} the same kind of machine.""",
[
 ("around|along|above|across", "travel around the earth: bay vòng quanh trái đất.", "Bay một vòng trong chín mươi phút → around.", ("along: dọc theo.", "above: phía trên, không diễn tả một vòng.", "across: băng qua.")),
 ("stay|do|take|hold", "stay + tính từ: giữ được, vẫn.", "stay healthy.", ("Không nói do healthy.", "Không nói take healthy.", "Không nói hold healthy.")),
 ("floats|floating|float|to float", "Hòa hợp: the water forms … and floats ….", "Chủ ngữ the water (số ít) → floats.", ("Thiếu động từ chia.", "Thiếu -s.", "Hai động từ nối bằng and phải cùng dạng.")),
 ("used|using|use|to use", "Bị động: are not used.", "Cơ bắp không được dùng → used.", ("Chủ động, thiếu tân ngữ.", "Sau are không dùng nguyên mẫu.", "are to use mang nghĩa phải dùng.")),
 ("too|so|very|enough", "far too + tính từ + to V: quá … không thể.", "far too heavy … to send up.", ("so đi với that; không nói far so.", "Không nói far very; very không đi với to V theo nghĩa này.", "enough đứng sau tính từ.")),
 ("What|That|Which|It", "What + S + V: thứ mà.", "What the astronauts breathe out → What.", ("That không làm tân ngữ cho breathe out.", "Which không mở đầu mệnh đề danh từ với nghĩa này.", "Câu sẽ thừa động từ chính.")),
 ("what|that|which|whom", "than what + S + V: hơn thứ mà.", "cleaner than what most of us drink.", ("Cần từ mang nghĩa thứ mà, that không tự mang nghĩa này.", "which cần danh từ đứng trước.", "whom chỉ người.")),
 ("on|in|of|for", "depend on: phụ thuộc vào.", "depend đi với on.", ("Không nói depend in.", "Không nói depend of (independent of).", "Không nói depend for theo nghĩa này.")),
],
"""• travel around; stay healthy; are not used; far too … to V; What … breathe out; than what; depend on.""",
"""Bạn có muốn mỗi ngày ngắm mười sáu lần mặt trời mọc không? Các phi hành gia trên Trạm Vũ trụ Quốc tế được như vậy. {1}Trạm bay quanh trái đất chín mươi phút một vòng, nên ngày và đêm cứ liên tục đổi chỗ. {2}Để giữ sức khỏe, phi hành đoàn phải quên cảnh vật đi và ngủ theo đồng hồ.

Mọi thứ đều khác khi bạn lơ lửng. {3}Bạn không thể rót một cốc nước, vì nước vo thành những quả bóng rồi trôi đi mất. Bạn ngủ trong một cái túi buộc vào tường. {4}Cơ và xương yếu đi nếu không được sử dụng, nên mỗi phi hành gia phải tập thể dục khoảng hai tiếng một ngày.

{5}Nước quá nặng và quá đắt để gửi lên với số lượng lớn, nên gần như toàn bộ được dùng lại. {6}Hơi nước phi hành gia thở ra và cả mồ hôi của họ được thu lại, làm sạch và biến thành nước uống. {7}Nghe có vẻ khó chịu, nhưng phi hành đoàn nói nó còn sạch hơn thứ mà hầu hết chúng ta uống ở nhà. {8}Một ngày nào đó, những người bay tới sao Hỏa sẽ phải dựa vào chính loại máy như thế.""")

reading = ("Đọc bài về làm việc tại nhà và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""When Dad's company told him that he could work from home, my brother and I were delighted. We imagined football after school and hot lunches every day, just like at the weekend. Mum only raised her eyebrows. "Let's see," she said.

For the first month it was as if a stranger had moved in. The kitchen table disappeared under papers. We were not allowed to shout, sing or practise the trumpet before six o'clock. Dad was at home all day, but he was never really there. Worse still, he did not know when to stop. In the old days he left his work behind when he caught the bus; now I could hear him typing at eleven at night.

It was my brother, aged nine, who solved the problem. He made a paper sign with OPEN on one side and CLOSED on the other, like the ones in shop windows, and hung it on the door of the small bedroom. "When you're open, we'll be quiet," he told Dad. "But you have to close at half past five." Dad laughed. Then he looked at the sign for a long time, and he moved his computer into that room the same evening.

He has now worked at home for two years. He misses his colleagues, and once a week he goes to the office just to have lunch with them. But he saves two hours of travelling a day, and he spends one of them walking the dog with us. The sign is torn and dirty, and Mum has offered to make a better one. Dad won't let her touch it.""",
[
 ask("What did Mum probably think at the beginning?", "It might not be as good as the children expected.|It was the best news of the year.|Dad would lose his job soon.|The children would be too noisy to live with.", "Suy luận: Mum only raised her eyebrows. “Let's see.”", "Nhướng mày và nói “Để xem đã” → còn nghi ngờ.", ("Người vui mừng là hai đứa trẻ.", "Bài không nói bố sẽ mất việc.", "Bài không nói mẹ nghĩ vậy."), "Lúc đầu có lẽ mẹ nghĩ gì? – Có thể chuyện này không hay như bọn trẻ mong đợi."),
 ask("What does the writer mean by “he was never really there”?", "Dad paid no attention to the family.|Dad often went out without telling them.|Dad worked in another town.|Dad was ill for a month.", "Hiểu nghĩa ẩn: Dad was at home all day, but ….", "Có mặt ở nhà nhưng chỉ lo làm việc.", ("Bố ở nhà cả ngày.", "Bố làm việc ngay tại nhà.", "Bài không nói bố ốm."), "Tác giả muốn nói gì qua câu “he was never really there”? – Bố không để tâm tới gia đình."),
 ask("What was worse about working at home than working in the office?", "Dad worked until late at night.|Dad had to catch an early bus.|Dad earned less money.|Dad had no computer at home.", "Tìm ý: Worse still, he did not know when to stop.", "“I could hear him typing at eleven at night.”", ("Đi xe buýt là chuyện trước đây.", "Bài không nói tới tiền lương.", "Bố có máy tính, sau đó chuyển vào phòng nhỏ."), "Làm việc ở nhà tệ hơn ở văn phòng ở điểm nào? – Bố làm việc tới khuya."),
 ask("What was the purpose of the brother's sign?", "To separate working time from family time|To help Dad open a shop|To keep strangers out of the house|To show that the bedroom was for sale", "Tìm ý: When you're open, we'll be quiet … you have to close at half past five.", "Tách giờ làm việc và giờ dành cho gia đình.", ("Tấm biển chỉ giống biển ở cửa hàng.", "Tấm biển treo ở cửa phòng ngủ nhỏ, dành cho người trong nhà.", "OPEN/CLOSED không phải biển bán nhà."), "Tấm biển của cậu em để làm gì? – Để tách giờ làm việc với giờ dành cho gia đình."),
 ask("Why won't Dad let Mum make a new sign?", "The old one means a lot to him.|A new one would be too expensive.|He no longer needs a sign.|He is going back to the office.", "Suy luận từ câu cuối.", "Tấm biển rách, bẩn nhưng bố không cho ai động vào → nó có ý nghĩa với bố.", ("Bài không nói tới tiền.", "Tấm biển vẫn được treo và giữ gìn.", "Bố vẫn làm việc ở nhà, mỗi tuần chỉ tới văn phòng ăn trưa một lần."), "Vì sao bố không cho mẹ làm tấm biển mới? – Tấm biển cũ rất có ý nghĩa với bố."),
], """• raise one's eyebrows: nhướng mày (ngạc nhiên, nghi ngờ). • as if a stranger had moved in: như thể có người lạ dọn vào. • worse still: tệ hơn nữa. • torn: rách.
Mẹo làm bài: cảm xúc của nhân vật thường được thể hiện qua hành động (nhướng mày, nhìn thật lâu), không nói thẳng ra.""",
"""Khi công ty báo bố có thể làm việc ở nhà, anh em tôi vui sướng lắm. Chúng tôi tưởng tượng những trận bóng sau giờ học và ngày nào cũng có bữa trưa nóng hổi như cuối tuần. Mẹ chỉ nhướng mày. "Để xem đã," mẹ nói.

Tháng đầu tiên cứ như có người lạ dọn vào nhà. Bàn bếp biến mất dưới đống giấy tờ. Chúng tôi không được la hét, hát hò hay tập kèn trước sáu giờ. Bố ở nhà cả ngày, nhưng chẳng bao giờ thật sự ở đó. Tệ hơn nữa, bố không biết lúc nào nên dừng. Ngày trước, bố bỏ lại công việc khi lên xe buýt; giờ thì mười một giờ đêm tôi vẫn nghe tiếng bố gõ máy.

Chính em trai tôi, chín tuổi, đã giải quyết được vấn đề. Em làm một tấm biển giấy, một mặt ghi MỞ CỬA, mặt kia ghi ĐÓNG CỬA, giống biển ở cửa hàng, rồi treo lên cửa phòng ngủ nhỏ. "Khi bố mở cửa, chúng con sẽ giữ yên lặng," em bảo bố. "Nhưng bố phải đóng cửa lúc năm rưỡi." Bố cười. Rồi bố nhìn tấm biển rất lâu, và ngay tối đó bố chuyển máy tính vào căn phòng ấy.

Đến nay bố đã làm việc ở nhà được hai năm. Bố nhớ đồng nghiệp, và mỗi tuần một lần bố tới văn phòng chỉ để ăn trưa với họ. Nhưng bố tiết kiệm được hai tiếng đi lại mỗi ngày, và dành một tiếng trong đó dắt chó đi dạo cùng chúng tôi. Tấm biển đã rách và bẩn, mẹ ngỏ ý làm cái đẹp hơn. Bố không cho mẹ động vào nó.""")

op = ("Đọc bài về một buổi dọn bãi biển và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""On the first Sunday {1} every month, about forty people meet on An Bang beach at six in the morning. They wear gloves and carry large bags. Two hours {2}, the bags are full and the sand is clean.

The group was started by Thuy, a grade nine student, {3} found a dead turtle on the beach three years ago. Its stomach was full {4} plastic. "I cried all day," she says. "Then I decided to do something {5} crying."

At first only her two cousins came. Now fishermen, tourists and even the owner of the big hotel take {6} in the clean-up. They write down everything they find. Drinking straws used to be at the top of the list, {7} since the cafés stopped giving them away, there have been far fewer. "Picking up rubbish is good," says Thuy, "but {8} making it is much better.\"""",
[
 ("of|in", "the first Sunday of/in every month.", "Chủ nhật đầu tiên của mỗi tháng → of (in)."),
 ("later|afterwards", "khoảng thời gian + later: … sau đó.", "Two hours later."),
 ("who", "Mệnh đề quan hệ không xác định chỉ người: , who.", "Thuy, a grade nine student, who found …."),
 ("of", "full of: đầy.", "full of plastic."),
 ("besides|beyond", "besides + V-ing: ngoài việc.", "Không chỉ khóc mà phải làm gì đó → besides crying."),
 ("part", "take part in: tham gia.", "take part in the clean-up."),
 ("but|yet|though|although", "but: nhưng (đối lập trước đây và bây giờ).", "used to be … but … far fewer."),
 ("not|never", "not + V-ing làm chủ ngữ: việc không ….", "not making it is much better."),
],
"""• the first Sunday of every month; two hours later; , who; full of; besides V-ing; take part in; not making it: việc không tạo ra nó.""",
"""{1}Vào Chủ nhật đầu tiên của mỗi tháng, khoảng bốn mươi người gặp nhau trên bãi biển An Bàng lúc sáu giờ sáng. Họ đeo găng tay và mang những chiếc túi lớn. {2}Hai tiếng sau, túi đầy còn bãi cát thì sạch.

{3}Nhóm do Thủy, một học sinh lớp chín, lập ra; ba năm trước bạn ấy tìm thấy một con rùa chết trên bãi biển. {4}Dạ dày nó đầy nhựa. "Em khóc cả ngày," Thủy kể. {5}"Rồi em quyết định phải làm gì đó ngoài việc khóc."

Lúc đầu chỉ có hai người em họ tới. {6}Giờ thì ngư dân, du khách và cả chủ khách sạn lớn cũng tham gia dọn dẹp. Họ ghi lại mọi thứ mình tìm thấy. {7}Ống hút từng đứng đầu danh sách, nhưng từ khi các quán cà phê thôi phát miễn phí, số lượng đã ít hơn hẳn. {8}"Nhặt rác là tốt," Thủy nói, "nhưng không tạo ra rác còn tốt hơn nhiều.\"""")

rws = ([
 re_("Although the spider looks dangerous, it can't hurt you. → Dangerous ___, it can't hurt you.", ["as the spider looks", "though the spider looks", "as it looks", "though it looks", "as the spider may look", "though the spider may look", "as it may look", "though it may look"], "Adj + as/though + S + V: mặc dù.", "→ Dangerous as the spider looks.", "Dù con nhện trông nguy hiểm, nó không làm hại bạn được."),
 re_("“You should have locked the door,” Mum said to Kien. → Mum criticised Kien ___ the door.", ["for not locking", "for not having locked"], "criticise somebody for + (not) V-ing.", "should have locked → for not locking.", "Mẹ trách Kiên vì đã không khóa cửa."),
 re_("Without the lifeguard's help, the boy would have drowned. → But ___, the boy would have drowned.", ["for the lifeguard's help", "for the help of the lifeguard", "for the lifeguard"], "But for = Without: nếu không có.", "→ But for the lifeguard's help.", "Nếu không có nhân viên cứu hộ giúp, cậu bé đã chết đuối."),
 re_("Tuan is not at university now because he failed the exam last year. → If Tuan hadn't failed the exam last year, he ___ at university now.", ["would be", "might be", "could be"], "Điều kiện hỗn hợp: If + had V3, would + V (hiện tại).", "now → would be.", "Nếu năm ngoái Tuấn không thi trượt thì giờ cậu ấy đã học đại học."),
 re_("There was never any doubt that our team would win. → At no time ___ any doubt that our team would win.", ["was there"], "At no time + trợ động từ/be + S: đảo ngữ.", "There was never → At no time was there.", "Chưa lúc nào có ai nghi ngờ việc đội chúng tôi sẽ thắng."),
 re_("“Why don't you join the drama club, Mai?” said Phong. → Phong suggested that Mai ___ the drama club.", ["join", "should join", "joined"], "suggest that + S + (should) V.", "→ (should) join.", "Phong gợi ý Mai tham gia câu lạc bộ kịch."),
], """• Adj + as/though + S + V. • criticise somebody for not V-ing. • But for = Without. • Điều kiện hỗn hợp: … would be … now. • At no time was there …. • suggest that S (should) V.""")

kws = ([
 key("Would you mind if I invited my cousin? (OBJECTION) → Do you have any ___ my cousin?", ["objection to me inviting", "objection to my inviting", "objection if I invite", "objection if I invited"], "have an objection to + somebody('s) + V-ing: phản đối.", "mind → have any objection to me inviting.", "Bạn có phản đối nếu tôi mời em họ tôi không?"),
 key("Everybody thinks that he invented the story about the ghost. (MADE) → He is thought ___ the story about the ghost.", ["to have made up"], "make up: bịa ra; is thought to have + V3.", "invented → to have made up.", "Ai cũng nghĩ cậu ấy đã bịa ra câu chuyện ma."),
 key("It's possible that someone entered the house through the window. (BROKEN) → Someone ___ the house through the window.", ["may have broken into", "might have broken into", "could have broken into"], "may have + V3: có thể đã; break into: đột nhập.", "It's possible → may have broken into.", "Có thể ai đó đã đột nhập vào nhà qua cửa sổ."),
 key("My brother hates it when people laugh at him. (BEING) → My brother hates ___.", ["being laughed at", "being laughed at by people"], "hate + being + V3: ghét bị; giữ giới từ at.", "→ being laughed at.", "Anh tôi ghét bị người khác cười nhạo."),
 key("We must decide by Friday. (DECISION) → A ___ by Friday.", ["decision must be made", "decision must be taken", "decision has to be made", "decision has to be taken", "decision needs to be made", "decision needs to be taken", "decision must be reached", "decision has to be reached"], "make a decision → bị động: a decision must be made.", "We must decide → A decision must be made.", "Chậm nhất là thứ Sáu phải có quyết định."),
], """• have an objection to V-ing. • be thought to have made up. • may have broken into. • hate being laughed at. • a decision must be made.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Ben kể với chị Helen về buổi phỏng vấn xin việc. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Helen: So, Ben, how was the interview at the sports shop?
Ben: Don't ask. It was a disaster.
Helen: Oh dear. Were you late?
Ben: No, I was twenty minutes early. But they asked me what I knew about the shop, and I had no idea what to say.
Helen: Didn't you look at their website?
Ben: I was going to do it last night, but I fell asleep. Then they asked me why I wanted the job.
Helen: And what did you say?
Ben: I said that I needed money for a guitar.
Helen: Ben! You should have told them that you love sport.
Ben: I know. And while I was talking, my phone rang. It was Mum, asking how the interview was going!
Helen: Oh no! What did they do?
Ben: Well, the strange thing is that they laughed. The manager said that I was the first honest person all day.
Helen: So did you get the job?
Ben: They're going to ring me on Friday. But they've already asked me to come back and help on Saturday, just to try.
Helen: That's a very good sign. Now go and read their website!
Ben: I'm doing it right now.""",
[
 lq("Why couldn't Ben answer the first question?", "He had not prepared for it.|He arrived too late.|He was too tired to speak.|He didn't hear it.", "Họ hỏi về cửa hàng, nhưng Ben chưa xem trang web (ngủ quên).", ("Ben tới sớm hai mươi phút.", "Ben ngủ quên tối hôm trước, không phải mệt trong buổi phỏng vấn.", "Bài không nói Ben không nghe rõ."), "Vì sao Ben không trả lời được câu đầu? – Cậu ấy chưa chuẩn bị."),
 lq("What reason did Ben give for wanting the job?", "He wanted to buy a guitar.|He loved sport.|He lived near the shop.|His mother told him to apply.", "“I said that I needed money for a guitar.”", ("Đó là điều Helen nói cậu nên trả lời.", "Bài không nhắc tới nơi ở.", "Mẹ chỉ gọi điện hỏi thăm."), "Ben nêu lí do gì khi xin việc? – Cậu muốn mua đàn ghi-ta."),
 lq("Who rang during the interview?", "Ben's mother|Helen|The manager|A customer", "“my phone rang. It was Mum.”", ("Helen chỉ nghe kể lại.", "Người quản lí sẽ gọi vào thứ Sáu.", "Bài không nhắc tới khách hàng."), "Ai gọi điện trong lúc phỏng vấn? – Mẹ của Ben."),
 lq("What did the manager think of Ben?", "He was honest.|He was rude.|He was boring.|He was too young.", "“The manager said that I was the first honest person all day.”", ("Họ cười, không giận.", "Bài không nói vậy.", "Bài không nhắc tới tuổi."), "Người quản lí nghĩ gì về Ben? – Cậu ấy trung thực."),
 lq("What will Ben do on Saturday?", "Work in the shop|Have another interview|Buy a guitar|Wait for a phone call", "“they've already asked me to come back and help on Saturday, just to try.”", ("Cậu tới làm thử, không phải phỏng vấn lại.", "Bài không nói cậu mua đàn vào thứ Bảy.", "Cuộc gọi sẽ tới vào thứ Sáu."), "Thứ Bảy Ben làm gì? – Làm việc ở cửa hàng."),
], """• a disaster: thảm họa, tệ hại. • should have V3: đáng lẽ nên. • a good sign: dấu hiệu tốt.
Mẹo làm bài: phân biệt điều nhân vật ĐÃ nói với điều người khác khuyên NÊN nói (You should have told them …).""")

lb = ("Nghe và điền từ", "Em sẽ nghe một khách du lịch hỏi mua vé xe buýt và các chuyến đi trong ngày. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Clerk: Good morning. Tourist Information. How can I help you?
Laura: Hi. I'm here for a week. Is there a cheap way to travel around the city?
Clerk: You could buy a bus pass. A day pass costs four euros, and a pass for the whole week is eighteen.
Laura: I'll take the one for the week, please.
Clerk: Certainly. I'll need a photo of you. Have you got one?
Laura: Yes, here you are.
Clerk: Thank you. The pass is good on all the buses, but not on the boats.
Laura: OK. I'd also like to visit somewhere outside the city.
Clerk: There's a trip to the old caves on Monday, and one to an island on Thursday.
Laura: I'm afraid of dark places, so the island sounds better.
Clerk: It's beautiful. The bus leaves from the museum at eight o'clock.
Laura: From the museum. And is lunch included?
Clerk: It isn't, so take some sandwiches. But the guide is free.
Laura: Great. Is there anything special that I should bring?
Clerk: Bring a hat. There are no trees there at all.""",
[
 ln("Price of the week pass: ___ euros", "18|eighteen", "“A day pass costs four euros, and a pass for the whole week is eighteen.”", "Giá vé tuần: 18 euro."),
 ln("To get the pass, she needs a ___.", "photo|photograph|picture", "“I'll need a photo of you.”", "Để làm vé, cô ấy cần một tấm ảnh."),
 ln("The pass cannot be used on the ___.", "boats|boat", "“The pass is good on all the buses, but not on the boats.”", "Vé không dùng được trên thuyền."),
 ln("Trip on Thursday: to an ___", "island", "Laura sợ chỗ tối nên không đi hang mà chọn “the island”.", "Chuyến đi thứ Năm: tới một hòn đảo."),
 ln("The bus leaves from the ___.", "museum", "“The bus leaves from the museum at eight o'clock.”", "Xe buýt khởi hành từ bảo tàng."),
 ln("She should bring a ___, because there are no trees.", "hat", "“Bring a hat. There are no trees there at all.”", "Cô ấy nên mang mũ vì ở đó không có cây."),
], """• pass: vé dùng nhiều lần. • included: đã gồm trong giá. • cave: hang động.
Mẹo làm bài: đọc kĩ ghi chú hỏi vé tuần hay vé ngày trước khi nghe giá.""")

build(26, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
