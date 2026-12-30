from kit9 import *

mcq = ([
 mc(G, "The museum has over two hundred old coins, many of ___ were found by local farmers.", "which|them|that|whom", "many of which: đại từ quan hệ chỉ vật sau giới từ of.", "Thay cho coins (vật), sau of → which.", ("Dùng them thì hai mệnh đề không có từ nối.", "Sau giới từ không dùng that.", "whom chỉ người."), "Bảo tàng có hơn hai trăm đồng xu cổ, nhiều đồng do nông dân địa phương tìm thấy."),
 mc(G, "___ surprised everyone was the calm way the little girl spoke to the judges.", "What|That|Which|It", "What + V = điều mà …: mệnh đề danh từ làm chủ ngữ.", "Chủ ngữ của was là cả cụm “điều làm mọi người ngạc nhiên” → What.", ("That surprised everyone không thành mệnh đề danh từ vì thiếu chủ ngữ.", "Which cần danh từ đứng trước.", "It làm thừa động từ was thứ hai."), "Điều khiến mọi người ngạc nhiên là cô bé nói chuyện với ban giám khảo rất bình tĩnh."),
 mc(G, "It was in this small workshop ___ the first engine was built.", "that|where it|which|what", "Câu chẻ: It was + thành phần nhấn mạnh + that + mệnh đề.", "Nhấn mạnh nơi chốn in this small workshop → that.", ("where it làm thừa chủ ngữ it.", "Câu chẻ nhấn mạnh trạng ngữ không dùng which.", "what không dùng trong câu chẻ."), "Chính trong xưởng nhỏ này, chiếc động cơ đầu tiên đã được chế tạo.", ["workshop|ˈwɜːkʃɒp|xưởng"]),
 mc(G, "It is essential that the medicine ___ in a cool, dry place.", "be kept|is keeping|keeps|kept", "It is essential that + S + (should) + V nguyên mẫu; bị động: be + V3.", "Thuốc được cất giữ → be kept.", ("Thuốc không tự giữ, cần thể bị động.", "keeps là chủ động.", "Thiếu be của thể bị động."), "Điều thiết yếu là thuốc phải được giữ ở nơi khô mát.", ["essential|ɪˈsenʃl|thiết yếu"]),
 mc(G, "There are trees on ___ side of the road, so the whole street is shady.", "either|both|all|neither", "either side = mỗi bên trong hai bên; either + danh từ số ít.", "side số ít, cả phố đều râm mát → either.", ("both đi với danh từ số nhiều: both sides.", "all dùng cho ba trở lên và danh từ số nhiều.", "neither nghĩa phủ định, trái với ý phố râm mát."), "Hai bên đường đều có cây nên cả con phố rợp bóng mát.", ["shady|ˈʃeɪdi|râm mát"]),
 mc(G, "The boys pretended ___ when their father opened the bedroom door.", "to be sleeping|sleeping|sleep|having slept", "pretend + to V / to be V-ing: giả vờ (đang) làm gì.", "Giả vờ đang ngủ lúc bố mở cửa → to be sleeping.", ("pretend không đi với V-ing.", "Sau pretend cần to V.", "pretend không đi với having V3."), "Mấy cậu bé giả vờ đang ngủ khi bố mở cửa phòng."),
 mc(V, "The music at the wedding was ___; we had to shout to hear each other.", "deafening|deaf|soundless|silent", "deafening: đinh tai nhức óc.", "Phải hét lên mới nghe được → deafening.", ("deaf: bị điếc, tả người.", "soundless: không tiếng động.", "silent: im lặng."), "Nhạc ở đám cưới to đinh tai; chúng tôi phải hét lên mới nghe được nhau.", ["deafening|ˈdefnɪŋ|đinh tai nhức óc"]),
 mc(V, "The new traffic rules will ___ effect on the first of March.", "take|make|do|get", "take effect: bắt đầu có hiệu lực.", "Kết hợp từ: rules take effect.", ("Không nói make effect.", "Không nói do effect.", "Không nói get effect."), "Các quy định giao thông mới sẽ có hiệu lực từ ngày 1 tháng 3.", ["take effect|teɪk ɪˈfekt|có hiệu lực"]),
 mc(V, "Over ten thousand ___ filled the stadium to watch the final.", "spectators|sightseers|viewers|witnesses", "spectator: khán giả xem trực tiếp sự kiện thể thao.", "Ở sân vận động xem chung kết → spectators.", ("sightseer: người đi ngắm cảnh.", "viewer: người xem truyền hình.", "witness: nhân chứng."), "Hơn mười nghìn khán giả lấp đầy sân vận động để xem trận chung kết.", ["spectator|spekˈteɪtə(r)|khán giả (thể thao)"]),
 mc(V, "Stop ___ excuses and just tell us why the work isn't finished.", "making|doing|having|saying", "make excuses: viện cớ.", "Đi với excuses → making.", ("Không nói do excuses.", "have an excuse: có lí do; không dùng với stop để bảo thôi viện cớ.", "Không nói say excuses."), "Đừng viện cớ nữa, hãy nói cho chúng tôi biết vì sao việc chưa xong.", ["make excuses|meɪk ɪkˈskjuːsɪz|viện cớ"]),
 mc(V, "Scientists have made a ___ in the treatment of this rare disease.", "breakthrough|breakdown|breakout|break-in", "breakthrough: bước đột phá.", "Tiến triển lớn trong điều trị → breakthrough.", ("breakdown: sự hỏng hóc, suy sụp.", "breakout: vụ vượt ngục.", "break-in: vụ đột nhập."), "Các nhà khoa học đã tạo ra bước đột phá trong điều trị căn bệnh hiếm gặp này.", ["breakthrough|ˈbreɪkθruː|bước đột phá"]),
 mc(C, "“Let's cycle to the lake on Sunday, ___?” – “Great idea!”", "shall we|will we|don't we|do you", "Câu hỏi đuôi của Let's là shall we?", "Let's … → shall we.", ("will we không dùng cho Let's.", "don't we dùng cho câu kể có we.", "do you không khớp với Let's."), "“Chủ nhật chúng mình đạp xe ra hồ nhé?” – “Ý hay đấy!”"),
], """• many of which (vật), many of whom (người). • What + V …: điều mà. • It was + trạng ngữ + that …. • It is essential that + S + be + V3. • either side = cả hai bên (danh từ số ít).
• pretend to be V-ing. • take effect; make excuses; breakthrough; spectators (xem trực tiếp) khác viewers (xem ti vi). • Let's …, shall we?""")

wfs = ([
 fw("The class became ___ after the teacher left, and nobody listened to the monitor. (MANAGE)", "unmanageable", "un- + manage + -able = unmanageable: không quản lí nổi.", "Không ai nghe lớp trưởng → nghĩa phủ định unmanageable.", "Lớp trở nên không quản lí nổi sau khi cô giáo đi khỏi, và chẳng ai nghe lớp trưởng.", ["unmanageable|ʌnˈmænɪdʒəbl|không quản lí nổi"]),
 fw("He is so ___ that it takes him half an hour to choose a shirt. (DECIDE)", ["indecisive"], "decide → decisive → indecisive: thiếu quyết đoán.", "Mất nửa tiếng để chọn áo → indecisive.", "Anh ấy thiếu quyết đoán đến mức mất nửa tiếng để chọn một chiếc áo.", ["indecisive|ˌɪndɪˈsaɪsɪv|thiếu quyết đoán"]),
 fw("Wearing a helmet is ___ for all motorbike riders in Vietnam. (COMPEL)", "compulsory", "compel → compulsory: bắt buộc.", "Sau is cần tính từ → compulsory.", "Đội mũ bảo hiểm là bắt buộc với mọi người đi xe máy ở Việt Nam.", ["compulsory|kəmˈpʌlsəri|bắt buộc"]),
 fw("A few words of ___ from the coach changed the whole match. (COURAGE)", "encouragement", "courage → encourage → encouragement: sự động viên.", "Sau words of cần danh từ → encouragement.", "Vài lời động viên của huấn luyện viên đã thay đổi cả trận đấu.", ["encouragement|ɪnˈkʌrɪdʒmənt|sự động viên"]),
 fw("Children under ten must be ___ by an adult on this ride. (COMPANY)", "accompanied", "company → accompany → accompanied: được đi kèm.", "must be + V3 + by → accompanied.", "Trẻ dưới mười tuổi phải có người lớn đi kèm khi chơi trò này.", ["accompany|əˈkʌmpəni|đi cùng"]),
 fw("The electricity went off ___ in the middle of the show. (EXPECT)", "unexpectedly", "expect → expected → unexpectedly: bất ngờ.", "Bổ nghĩa cho went off → trạng từ; mất điện là việc không ngờ → unexpectedly.", "Điện đột ngột mất giữa buổi biểu diễn.", ["unexpectedly|ˌʌnɪkˈspektɪdli|bất ngờ"]),
 fw("The scenery along the Ma Pi Leng Pass is absolutely ___. (BREATH)", "breathtaking", "breath + taking = breathtaking: đẹp ngoạn mục.", "Tả phong cảnh, sau absolutely → breathtaking.", "Phong cảnh dọc đèo Mã Pì Lèng đẹp ngoạn mục.", ["breathtaking|ˈbreθteɪkɪŋ|đẹp ngoạn mục"]),
 fw("The ___ of the new vaccine has been proved in several tests. (EFFECT)", "effectiveness", "effect → effective → effectiveness: tính hiệu quả.", "Giữa The và of cần danh từ; động từ has là số ít → effectiveness.", "Tính hiệu quả của loại vắc-xin mới đã được chứng minh qua nhiều thử nghiệm.", ["effectiveness|ɪˈfektɪvnəs|tính hiệu quả"]),
], """• Phủ định: unmanageable, indecisive, unexpectedly. • Danh từ: encouragement, effectiveness. • Tính từ: compulsory, breathtaking (từ ghép). • Phân từ sau be: accompanied by.""")

errors = ([
 fix("Each of the houses on this street [have] its own small garden.", "has", "Each of + danh từ số nhiều + động từ số ít.", "Chủ ngữ là Each → has.", "Mỗi ngôi nhà trên phố này đều có một khu vườn nhỏ riêng."),
 fix("The more you practise speaking English, the [confident] you will become.", "more confident", "The + so sánh hơn …, the + so sánh hơn ….", "confident là tính từ dài → more confident.", "Bạn càng luyện nói tiếng Anh thì càng tự tin."),
 fix("She was made [clean] the whole kitchen by herself.", "to clean", "be made to V: bị bắt làm gì.", "Thể bị động của make cần to → to clean.", "Cô ấy bị bắt lau dọn cả gian bếp một mình."),
 fix("My cousin has lived in Can Tho [for] he was born.", "since|ever since", "since + mốc thời gian/mệnh đề quá khứ; for + khoảng thời gian.", "he was born là mốc quá khứ → since.", "Anh họ tôi sống ở Cần Thơ từ khi sinh ra."),
 fix("I'd rather [to stay] at home than go out in this rain.", "stay", "would rather + V nguyên mẫu + than + V.", "Sau would rather không dùng to → stay.", "Tôi thà ở nhà còn hơn ra ngoài dưới trời mưa thế này."),
], """• Each of + N số nhiều + V số ít. • the more …, the more confident …. • be made to V. • since + mốc thời gian, for + khoảng thời gian. • would rather + V + than + V.""")

preps = ([
 pp("He only bought that expensive watch to show ___ in front of his friends.", "off", "show off: khoe khoang.", "Mua đồng hồ đắt để khoe → show off.", "Anh ta mua chiếc đồng hồ đắt tiền đó chỉ để khoe trước mặt bạn bè."),
 pp("The head teacher has to deal ___ dozens of emails every day.", "with", "deal with: giải quyết, xử lí.", "deal đi với with.", "Thầy hiệu trưởng phải xử lí hàng chục thư điện tử mỗi ngày."),
 pp("I came ___ some old family photographs while I was tidying the attic.", "across|upon", "come across: tình cờ tìm thấy.", "Dọn gác xép và tình cờ thấy ảnh → came across.", "Tôi tình cờ tìm thấy mấy tấm ảnh gia đình cũ khi đang dọn gác xép."),
 pp("My sister puts ___ a little pocket money every week so that she can buy a bicycle.", "aside|away|by", "put aside/away/by money: để dành tiền.", "Để dành tiền mua xe → put aside.", "Tuần nào chị tôi cũng để dành một ít tiền tiêu vặt để mua xe đạp."),
 pp("The lawyer has drawn ___ a contract for both sides to sign.", "up", "draw up (a contract/plan): soạn thảo.", "Đi với contract → draw up.", "Luật sư đã soạn thảo hợp đồng để hai bên ký."),
], """• show off: khoe khoang. • deal with: xử lí. • come across: tình cờ thấy. • put aside/away/by: để dành. • draw up: soạn thảo.""")

cl = ("Đọc bài về một thành phố ven biển (hư cấu) và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Port Ellan is often described {1} the friendliest city on the west coast, and visitors quickly understand why. The city lies between dark green mountains and a wide bay, so it is possible to ski in the morning and sail in the afternoon. Few places in the world can {2} such a choice.

The city has grown quickly. A hundred years ago it was a village that {3} on fishing and timber. When the railway arrived, workers came from many countries, {4} their languages, songs and recipes with them. Today almost half of the population {5} up speaking a language other than English at home, and there are said to be more noodle shops than banks.

Life in Port Ellan is not perfect. Houses are expensive, and it rains for weeks in winter. {6}, few people want to leave. The council has kept cars out of the old centre, and it spends a large {7} of money on parks every year. As one taxi driver said, "You don't come here to get {8}. You come here to breathe.\"""",
[
 ("as|like|for|to", "describe … as: mô tả là.", "described đi với as.", ("Không dùng describe … like với nghĩa gọi là.", "describe không đi với for.", "describe to somebody: mô tả cho ai.")),
 ("offer|suggest|advise|invite", "offer a choice: mang đến sự lựa chọn.", "Đi với such a choice → offer.", ("suggest: gợi ý.", "advise: khuyên.", "invite: mời.")),
 ("depended|kept|insisted|carried", "depend on: phụ thuộc vào.", "Làng sống nhờ đánh cá và gỗ → depended on.", ("keep on + V-ing: tiếp tục làm gì.", "insist on: khăng khăng.", "carry on: tiếp tục.")),
 ("bringing|taking|fetching|lifting", "bring something with you: mang theo đến nơi đang nói tới.", "Họ đến thành phố và mang theo → bringing.", ("take: mang đi khỏi nơi đang nói.", "fetch: đi lấy về.", "lift: nâng lên.")),
 ("grows|gets|brings|turns", "grow up: lớn lên.", "grows up speaking …: lớn lên nói ….", ("get up: thức dậy.", "bring up: nuôi dạy, cần tân ngữ.", "turn up: xuất hiện.")),
 ("Even so|As a result|For example|In addition", "Even so: dù vậy.", "Nhà đắt, mưa nhiều nhưng ít ai muốn đi → Even so.", ("As a result: kết quả là, sai lô-gích.", "For example: ví dụ.", "In addition: ngoài ra, không chỉ đối lập.")),
 ("amount|number|figure|account", "a large amount of + danh từ không đếm được.", "money không đếm được → amount.", ("a number of + danh từ đếm được số nhiều.", "figure: con số, không nói a large figure of money.", "account: tài khoản.")),
 ("rich|wealth|richly|fortune", "get + tính từ: trở nên.", "get rich: trở nên giàu có.", ("wealth là danh từ.", "richly là trạng từ.", "fortune là danh từ; phải nói make a fortune.")),
],
"""• describe … as; offer a choice; depend on; bring … with them; grow up. • Even so: dù vậy (đối lập). • amount of + không đếm được, number of + đếm được. • get + tính từ: get rich.""",
"""Port Ellan thường {1}được mô tả là thành phố thân thiện nhất bờ biển phía tây, và du khách nhanh chóng hiểu vì sao. Thành phố nằm giữa những ngọn núi xanh thẫm và một vịnh rộng, nên có thể trượt tuyết buổi sáng rồi đi thuyền buổi chiều. Ít nơi nào trên thế giới {2}mang đến sự lựa chọn như vậy.

Thành phố phát triển nhanh. Một trăm năm trước, đây là ngôi làng {3}sống dựa vào đánh cá và khai thác gỗ. Khi có đường sắt, công nhân từ nhiều nước đến, {4}mang theo ngôn ngữ, bài hát và công thức nấu ăn của họ. Ngày nay gần một nửa dân số {5}lớn lên nói một ngôn ngữ khác tiếng Anh ở nhà, và người ta nói ở đây có nhiều quán mì hơn ngân hàng.

Cuộc sống ở Port Ellan không hoàn hảo. Nhà cửa đắt đỏ và mùa đông mưa hàng tuần liền. {6}Dù vậy, ít người muốn rời đi. Hội đồng thành phố không cho ô tô vào khu trung tâm cổ, và mỗi năm {7}chi một khoản tiền lớn cho công viên. Như lời một tài xế taxi: “Người ta không {8}đến đây để làm giàu. Người ta đến đây để hít thở.”""")

reading = ("Đọc bài về việc học bằng cách dạy lại cho người khác và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""If you want to understand something, explain it to someone younger. This advice sounds strange, since we usually think that a teacher must first know the subject perfectly. Yet many schools have found that students who teach often learn more than the students they are teaching.

There are several reasons. First, when we read something in order to pass a test, we tend to be satisfied as soon as it looks familiar. When we know that we shall have to explain it, we read more carefully and notice the parts that are not clear. Second, explaining forces us to put ideas in order. We cannot simply repeat the book; we have to choose what comes first, what can be left out, and which example will help. Finally, a younger student asks simple questions, and simple questions are frequently the hardest ones.

At one lower secondary school, Grade 9 students spend an hour a week helping Grade 6 students with mathematics. The younger children enjoy it because their helpers remember what it is like to be confused. The older ones were less enthusiastic to begin with; several complained that they were losing time they needed for their own exams. By the end of the year, however, most of them had improved their marks, and hardly anyone wanted to give up.

This does not mean that teachers can go home. Helpers sometimes explain things wrongly, so an adult must always be in the room to check. But the teacher's role changes: instead of being the only lamp in the classroom, she becomes the person who makes sure that all the lamps are lit.""",
[
 ask("What is the main idea of the passage?", "Explaining something to others helps you learn it.|Younger students learn best without teachers.|Exams should be replaced by group lessons.|Mathematics is the hardest school subject.", "Câu mở đầu và cả bài: dạy lại cho người khác giúp ta hiểu sâu hơn.", "Lý do và ví dụ trong bài đều phục vụ ý này.", ("Đoạn cuối nói vẫn cần có thầy cô.", "Bài không đề nghị bỏ thi.", "Toán chỉ là ví dụ."), "Ý chính của bài là gì? – Giảng giải cho người khác giúp bạn học tốt hơn."),
 ask("According to the second paragraph, what often happens when we read only for a test?", "We stop as soon as the text seems familiar.|We notice every part that is unclear.|We think of useful examples.|We ask too many simple questions.", "Đoạn 2: we tend to be satisfied as soon as it looks familiar.", "Thấy quen là đã hài lòng và dừng lại.", ("Đó là khi biết mình phải giảng lại.", "Việc tìm ví dụ xảy ra khi giảng giải.", "Người hỏi câu đơn giản là học sinh nhỏ hơn."), "Theo đoạn 2, điều gì thường xảy ra khi ta chỉ đọc để thi? – Ta dừng lại ngay khi thấy bài có vẻ quen."),
 ask("How did the Grade 9 students feel about the project at first?", "Some of them were worried about their own exams.|They were all very excited about it.|They thought the younger children were rude.|They wanted to work more than an hour a week.", "Đoạn 3: several complained that they were losing time they needed for their own exams.", "Một số bạn lo mất thời gian ôn thi.", ("Bài nói các bạn lúc đầu kém hào hứng.", "Bài không nói các em nhỏ bất lịch sự.", "Bài không nói các bạn muốn thêm giờ."), "Lúc đầu học sinh lớp 9 thấy thế nào về dự án? – Một số bạn lo cho kì thi của mình."),
 ask("Why do the younger children like their helpers?", "The helpers remember how it feels not to understand.|The helpers give them the answers to tests.|The helpers never make any mistakes.|The helpers are friendlier than their parents.", "Đoạn 3: their helpers remember what it is like to be confused.", "Người giúp vừa trải qua cảm giác bối rối nên dễ thông cảm.", ("Bài không nói các bạn cho đáp án.", "Đoạn 4 nói đôi khi các bạn giảng sai.", "Bài không so sánh với bố mẹ."), "Vì sao các em nhỏ thích người giúp mình? – Vì họ còn nhớ cảm giác không hiểu bài."),
 ask("What does the image of “lamps” in the last paragraph suggest?", "Teachers should help all students to share knowledge.|Classrooms need better lighting.|Only the teacher should give explanations.|Students should study at night.", "The only lamp: người duy nhất truyền kiến thức; all the lamps are lit: mọi học sinh đều có thể toả sáng, chia sẻ.", "Thầy cô giúp mọi học sinh cùng chia sẻ kiến thức.", ("Đây là hình ảnh so sánh, không nói về đèn thật.", "Bài nói ngược lại.", "Bài không nói học ban đêm."), "Hình ảnh “những ngọn đèn” ở đoạn cuối gợi ý điều gì? – Thầy cô nên giúp mọi học sinh cùng chia sẻ kiến thức."),
],
"""• Ý chính thường nằm ở câu mở đầu và được nhắc lại ở cuối bài. • Chú ý mốc thời gian to begin with … By the end of the year, however …: thái độ thay đổi. • Hình ảnh ẩn dụ: lamp = nguồn kiến thức.""",
"""Muốn hiểu điều gì, hãy giảng lại cho người nhỏ tuổi hơn. Lời khuyên này nghe lạ, vì ta thường nghĩ người dạy trước hết phải nắm thật vững môn học. Thế nhưng nhiều trường nhận thấy học sinh đi dạy thường học được nhiều hơn cả học sinh được dạy.

Có mấy lý do. Thứ nhất, khi đọc để thi, ta thường hài lòng ngay khi thấy bài có vẻ quen. Khi biết mình sẽ phải giảng lại, ta đọc kĩ hơn và nhận ra những chỗ chưa rõ. Thứ hai, giảng giải buộc ta sắp xếp ý. Ta không thể chỉ nhắc lại sách; ta phải chọn điều gì nói trước, điều gì bỏ được, và ví dụ nào sẽ có ích. Cuối cùng, học sinh nhỏ hơn hay hỏi những câu đơn giản, mà câu đơn giản lại thường khó trả lời nhất.

Ở một trường trung học cơ sở, học sinh lớp 9 mỗi tuần dành một giờ giúp các em lớp 6 học toán. Các em nhỏ thích thú vì người giúp mình còn nhớ cảm giác bối rối ra sao. Các anh chị lúc đầu kém hào hứng hơn; vài bạn phàn nàn rằng mình mất thời gian cần cho kì thi. Tuy nhiên, đến cuối năm, phần lớn đã cải thiện điểm số, và hầu như không ai muốn bỏ.

Điều này không có nghĩa là thầy cô có thể về nhà. Người giúp đôi khi giảng sai, nên luôn phải có người lớn trong phòng để kiểm tra. Nhưng vai trò của cô giáo thay đổi: thay vì là ngọn đèn duy nhất trong lớp, cô trở thành người bảo đảm mọi ngọn đèn đều được thắp sáng.""")

op = ("Đọc đoạn văn về một cuộc khảo sát trong lớp. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Last month our class carried {1} a survey about how students get to school. We wanted to find out {2} so many of us arrive tired. We prepared ten questions and gave them {3} every student in Grade 8 and Grade 9.

The results were interesting. More than half {4} the students live within two kilometres of the school, but only one in five walks. When we asked why, the most common answer was that they did not have {5} time in the morning. Some parents also said that the road was {6} busy for children to cross alone.

We showed our report to the head teacher. She listened carefully and promised to do something {7} the problem. Two weeks later, a new crossing sign and a pair of volunteers appeared at the gate. It was a small change, but it made us realise that asking good questions can {8} a difference.""",
[
 ("out", "carry out a survey: tiến hành khảo sát.", "carried … a survey → out."),
 ("why", "find out why + mệnh đề: tìm hiểu vì sao.", "Tìm lý do nhiều bạn mệt khi đến trường → why."),
 ("to", "give something to somebody.", "gave them (câu hỏi) … every student → to."),
 ("of", "half of the + danh từ.", "More than half … the students → of."),
 ("enough|much|any|sufficient|the", "enough/much time: đủ/nhiều thời gian.", "Không đi bộ vì không đủ thời gian → enough (much, any cũng đúng)."),
 ("too", "too + adj + for somebody + to V: quá … để ….", "busy for children to cross → too."),
 ("about", "do something about: có biện pháp giải quyết.", "do something … the problem → about."),
 ("make", "make a difference: tạo ra sự thay đổi.", "Sau can cần động từ nguyên mẫu; đi với a difference → make."),
],
"""• carry out a survey; find out why; give something to somebody; half of the. • not enough time; too … for somebody to V. • do something about; make a difference.""",
"""Tháng trước lớp tôi {1}tiến hành một cuộc khảo sát về cách học sinh đến trường. Chúng tôi muốn {2}tìm hiểu vì sao nhiều bạn đến lớp trong tình trạng mệt mỏi. Chúng tôi soạn mười câu hỏi và {3}phát cho mọi học sinh khối 8 và khối 9.

Kết quả rất thú vị. {4}Hơn một nửa số học sinh sống trong vòng hai ki-lô-mét quanh trường, nhưng chỉ một phần năm đi bộ. Khi chúng tôi hỏi vì sao, câu trả lời phổ biến nhất là {5}buổi sáng các bạn không có đủ thời gian. Một số phụ huynh cũng nói {6}con đường quá đông xe để trẻ tự băng qua một mình.

Chúng tôi đưa báo cáo cho cô hiệu trưởng xem. Cô lắng nghe chăm chú và hứa sẽ {7}có biện pháp giải quyết vấn đề này. Hai tuần sau, một tấm biển sang đường mới và hai tình nguyện viên xuất hiện ở cổng trường. Đó là thay đổi nhỏ, nhưng nó khiến chúng tôi nhận ra rằng đặt câu hỏi hay {8}có thể tạo ra sự thay đổi.""")

rws = ([
 re_("They were late because the fog was thick. → They were late because of ___.", ["the thick fog", "thick fog", "the thickness of the fog", "the fog", "the fog being thick", "how thick the fog was", "the dense fog", "the heavy fog", "heavy fog", "dense fog"], "because + mệnh đề = because of + cụm danh từ.", "the fog was thick → the thick fog.", "Họ đến muộn vì sương mù dày đặc."),
 re_("Someone has stolen all the apples from our tree. → All the apples ___ from our tree.", ["have been stolen", "have been stolen by someone", "have all been stolen", "'ve been stolen"], "Bị động hiện tại hoàn thành: have/has been + V3.", "All the apples số nhiều → have been stolen.", "Ai đó đã lấy trộm hết táo trên cây nhà tôi. → Tất cả táo trên cây nhà tôi đã bị lấy trộm."),
 re_("People say that the old man speaks seven languages. → The old man is ___ seven languages.", ["said to speak", "said to be able to speak"], "People say that S + V → S + be said to V.", "speaks (hiện tại) → said to speak.", "Người ta nói ông cụ nói được bảy thứ tiếng."),
 re_("If you need any help, press the red button. → Should ___, press the red button.", ["you need any help", "you need help", "you need some help", "you require any help", "any help be needed", "you be in need of any help", "you happen to need any help", "help be needed"], "Đảo ngữ điều kiện loại 1: Should + S + V nguyên mẫu = If + S + V.", "If you need → Should you need.", "Nếu cần giúp đỡ, hãy nhấn nút màu đỏ."),
 re_("It isn't a good idea for you to swim here because the water is deep. → You'd better ___ here because the water is deep.", ["not swim", "not go swimming", "not be swimming", "not have a swim", "avoid swimming"], "had better (not) + V nguyên mẫu: (không) nên.", "Khuyên không nên → 'd better not swim.", "Bạn không nên bơi ở đây vì nước sâu."),
 re_("The film was so boring that half the audience left. → It was such ___ that half the audience left.", "a boring film|a boring movie|a boring film to watch", "so + adj + that = such + a/an + adj + N + that.", "film đếm được số ít → such a boring film.", "Bộ phim chán đến mức một nửa khán giả bỏ về."),
], """• because of + cụm danh từ. • have been + V3. • be said to V. • Should + S + V: nếu. • had better not + V. • such + a/an + adj + N + that.""")

kws = ([
 key("I found the museum easily. (DIFFICULTY) → I ___ the museum.", ["had no difficulty finding", "had no difficulty in finding", "didn't have any difficulty finding", "didn't have any difficulty in finding", "did not have any difficulty finding", "did not have any difficulty in finding", "found no difficulty in finding", "had no difficulty when finding", "did not have difficulty finding", "didn't have difficulty finding", "did not have difficulty in finding", "didn't have difficulty in finding", "had little difficulty finding", "had little difficulty in finding", "experienced no difficulty in finding", "experienced no difficulty finding"], "have no difficulty (in) + V-ing: làm gì không khó khăn.", "found easily → had no difficulty finding.", "Tôi tìm được bảo tàng một cách dễ dàng."),
 key("“Don't touch the wire, children,” said the electrician. (WARNED) → The electrician ___ the wire.", ["warned the children not to touch", "warned the children against touching", "warned the children that they should not touch", "warned the children that they must not touch", "warned the children they must not touch", "warned children not to touch", "warned the kids not to touch", "warned the children that they shouldn't touch", "warned the children that they mustn't touch", "warned the children they mustn't touch", "warned the children they should not touch", "warned the children they shouldn't touch"], "warn somebody not to do something: cảnh báo ai không được làm gì.", "“Don't touch …” → warned the children not to touch.", "Người thợ điện cảnh báo bọn trẻ không được chạm vào dây điện."),
 key("I regret not learning to swim when I was younger. (WISH) → I ___ to swim when I was younger.", ["wish I had learned", "wish I had learnt", "wish I'd learned", "wish I'd learnt", "wish that I had learned", "wish that I had learnt", "wish that I'd learned", "wish that I'd learnt", "do wish I had learned", "really wish I had learned", "do wish I had learnt", "really wish I had learnt"], "wish + quá khứ hoàn thành: tiếc việc trong quá khứ.", "regret not learning → wish I had learned.", "Tôi ước gì hồi nhỏ mình đã học bơi."),
 key("It is useless to argue with him. (POINT) → There is ___ with him.", ["no point in arguing", "no point arguing", "not any point in arguing", "not much point in arguing", "little point in arguing", "no point in you arguing", "absolutely no point in arguing", "no point in having an argument", "not any point arguing", "not much point arguing", "little point arguing", "absolutely no point arguing"], "There is no point (in) + V-ing: chẳng ích gì khi.", "It is useless to argue → no point in arguing.", "Tranh cãi với anh ta chẳng ích gì."),
 key("The two brothers have the same love of music. (COMMON) → The two brothers have a ___.", ["love of music in common", "love for music in common", "common love of music", "common love for music", "passion for music in common", "common passion for music"], "have something in common: có chung điều gì.", "have the same love of music → have a love of music in common.", "Hai anh em có chung niềm yêu âm nhạc."),
], """• have no difficulty (in) + V-ing. • warn somebody not to do / against doing. • wish + quá khứ hoàn thành. • There is no point in + V-ing. • have … in common.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn Daniel, một tình nguyện viên cứu hộ trên núi. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Daniel, you belong to a mountain rescue team. Is that your full-time job?
Daniel: No, I'm a maths teacher. None of us is paid for the rescue work. We do it in our free time.
Host: How did you become interested in it?
Daniel: When I was fifteen, I got lost in the fog with my brother. A team found us at midnight. I wanted to be like them.
Host: What kind of people do you help?
Daniel: You might think of climbers, but most of them are ordinary walkers. They set off too late, in the wrong shoes.
Host: What was your most difficult rescue?
Daniel: Two winters ago we carried a man down in the snow for nine hours. He told us jokes all the way, although his leg was broken.
Host: That's amazing! Do you use any special equipment?
Daniel: We have radios and ropes, of course. But the best member of our team has four legs. Bess, our dog, can find a person under two metres of snow.
Host: And what do people forget to take with them?
Daniel: A torch. Everybody has a phone, but the battery dies quickly in the cold. Then they are in the dark, and they can't call us.
Host: Does your family worry about you?
Daniel: My wife used to. Then she joined the team herself. Now it's our daughter who tells us to be careful!""",
[
 lq("What do we learn about Daniel's rescue work?", "He does it without pay.|It is his only job.|He started it last winter.|He does it at midnight only.", "“None of us is paid for the rescue work. We do it in our free time.”", ("Daniel là giáo viên dạy toán.", "Hai mùa đông trước là lần cứu hộ khó nhất.", "Nửa đêm là lúc đội cứu hộ tìm thấy Daniel hồi nhỏ."), "Ta biết gì về việc cứu hộ của Daniel? – Anh ấy làm không lương."),
 lq("Why did Daniel want to join the team?", "A rescue team once saved him.|His brother was in the team.|He was a famous climber.|His wife asked him to.", "“When I was fifteen, I got lost in the fog with my brother. A team found us at midnight.”", ("Anh trai (em trai) bị lạc cùng Daniel.", "Bài không nói Daniel là nhà leo núi nổi tiếng.", "Vợ Daniel vào đội sau anh."), "Vì sao Daniel muốn vào đội? – Một đội cứu hộ từng cứu anh."),
 lq("Who does the team help most often?", "People who are out walking|Experienced climbers|Children on school trips|Skiers", "“most of them are ordinary walkers.”", ("Đó là điều người ta tưởng (You might think of climbers).", "Bài không nhắc tới chuyến đi của trường.", "Bài không nhắc tới người trượt tuyết."), "Đội thường giúp ai nhất? – Những người đi bộ dã ngoại."),
 lq("What does Daniel say about the man in the snow?", "He was cheerful in spite of his injury.|He walked down the mountain.|He was found by the dog.|He complained for nine hours.", "“He told us jokes all the way, although his leg was broken.”", ("Đội phải khiêng ông ấy xuống.", "Bài không nói chú chó tìm ra người này.", "Ông ấy kể chuyện cười, không than phiền."), "Daniel nói gì về người đàn ông trong tuyết? – Ông ấy vẫn vui vẻ dù bị thương."),
 lq("According to Daniel, what should walkers carry?", "A torch|A radio|A rope|A second pair of shoes", "Người ta hay quên “A torch.” vì điện thoại nhanh hết pin khi trời lạnh.", ("Bộ đàm là đồ của đội cứu hộ.", "Dây thừng là đồ của đội cứu hộ.", "Daniel chỉ nói nhiều người đi sai loại giày."), "Theo Daniel, người đi bộ nên mang gì? – Đèn pin."),
], """• rescue: cứu hộ. • fog: sương mù. • equipment: trang thiết bị. • torch: đèn pin.
Mẹo làm bài: phương án đúng thường diễn đạt lại: told jokes although his leg was broken = cheerful in spite of his injury.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi điện hỏi về lớp học đàn. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Teacher: Hello, Bright Notes Music School. Tim speaking.
Helen: Good evening. I'd like to ask about guitar lessons.
Teacher: Are they for you?
Helen: No, they're for my nephew. He's eleven.
Teacher: And has he played before?
Helen: He had piano lessons for a year, but he gave up because he found them boring.
Teacher: That's a pity, but it will help him to read music. Does he have his own guitar?
Helen: Not yet. Should I buy one?
Teacher: Don't buy one now. He can borrow one from the school for the first month.
Helen: That's very helpful. Which days do you teach?
Teacher: Beginners come on Mondays or Thursdays.
Helen: He plays football on Mondays, so it will have to be the other day.
Teacher: No problem. Each lesson is forty minutes long, and there are four children in a group.
Helen: How much do you charge?
Teacher: Nine pounds a lesson. The first one is free.
Helen: Great. And do the children ever play in front of people?
Teacher: Yes. We have a concert every December, in the town hall.""",
[
 ln("The lessons are for Helen's ___.", "nephew", "“No, they're for my nephew. He's eleven.”", "Các buổi học dành cho cháu trai của Helen."),
 ln("He has already had lessons on the ___.", "piano", "“He had piano lessons for a year.”", "Cậu bé từng học đàn piano."),
 ln("He can ___ a guitar for the first month.", "borrow", "“He can borrow one from the school for the first month.”", "Cậu bé có thể mượn đàn ghi-ta trong tháng đầu."),
 ln("His lessons will be on ___.", "Thursdays|Thursday", "Lớp học vào “Mondays or Thursdays”; thứ Hai cậu bé đá bóng nên học ngày còn lại.", "Buổi học của cậu bé vào thứ Năm."),
 ln("Each lesson lasts ___ minutes.", "40|forty", "“Each lesson is forty minutes long.”", "Mỗi buổi học kéo dài 40 phút."),
 ln("Every December the school gives a ___.", "concert", "“We have a concert every December, in the town hall.”", "Tháng Mười hai hằng năm, trường tổ chức một buổi hòa nhạc."),
], """• nephew: cháu trai (con của anh, chị, em). • give up: bỏ dở. • charge: tính tiền.
Mẹo làm bài: khi nghe the other day, hãy nhớ lại hai ngày vừa nêu và loại ngày bận.""")

build(8, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
