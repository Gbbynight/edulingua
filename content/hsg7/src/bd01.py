from kit7 import *

mcq = (
 mc(G, "___ from Minh, everyone in our class can swim.", "Apart|Except|Only|Beside", "apart from: ngoại trừ, đi với from.", "Có from phía sau → Apart.", ("except không đi với from ở đầu câu (except for).", "only: chỉ, sai nghĩa và cấu trúc.", "beside: bên cạnh."), "Ngoài Minh ra, cả lớp tôi đều biết bơi.", ["apart from|əˈpɑːt frəm|ngoại trừ"]),
 mc(V, "Children under six can visit this museum free ___ charge.", "of|for|at|out", "free of charge: miễn phí.", "Cụm cố định free of charge.", ("for free, không nói free for charge.", "at không đi với free.", "out không đi với free."), "Trẻ em dưới sáu tuổi được vào bảo tàng này miễn phí.", ["free of charge|ˌfriː əv ˈtʃɑːdʒ|miễn phí"]),
 mc(G, "I'd rather stay at home than ___ in this rain.", "go out|going out|to go out|went out", "would rather + V + than + V.", "stay … than go out: hai động từ cùng dạng.", ("V-ing dùng với prefer … to ….", "Sau than ở cấu trúc này không có to.", "Không dùng quá khứ."), "Tôi thà ở nhà còn hơn ra ngoài dưới trời mưa thế này."),
 mc(G, "My grandmother gave me ___ good advice that I wrote it down.", "such|so|very|such a", "such + (tính từ) + danh từ + that.", "advice không đếm được → such good advice.", ("so + tính từ/trạng từ, không đứng trước tính từ + danh từ như vậy.", "very không đi với that chỉ kết quả.", "advice không đếm được nên không có a."), "Bà cho tôi lời khuyên hay đến mức tôi phải ghi lại."),
 mc(G, "Neither Lan nor her brothers ___ the answer to that riddle.", "know|knows|is knowing|has known", "Neither A nor B: động từ chia theo B.", "her brothers (số nhiều) → know.", ("knows dùng khi B là số ít.", "know không dùng ở thì tiếp diễn.", "has dùng với chủ ngữ số ít."), "Cả Lan lẫn các anh em trai của bạn ấy đều không biết lời giải câu đố đó."),
 mc(V, "They want to ___ a new reading club for young children in the village.", "set up|put on|take off|turn up", "set up: thành lập.", "thành lập câu lạc bộ → set up.", ("put on: mặc vào, tăng (cân).", "take off: cởi ra, cất cánh.", "turn up: xuất hiện, vặn to."), "Họ muốn lập một câu lạc bộ đọc sách mới cho trẻ nhỏ trong làng.", ["set up|ˌset ˈʌp|thành lập"]),
 mc(V, "To join the English club, you have to pass a ___ test and an interview.", "written|write|wrote|writer", "written (tính từ): viết, thi viết.", "a + tính từ + test → a written test.", ("Động từ nguyên thể không đứng trước danh từ như vậy.", "Quá khứ đơn không làm tính từ.", "writer: nhà văn."), "Muốn vào câu lạc bộ tiếng Anh, bạn phải qua bài thi viết và phỏng vấn."),
 mc(G, "The old king is said ___ a secret garden behind the palace.", "to have had|having|has|that he had", "be said + to V / to have V3.", "Ông vua xưa: việc trong quá khứ → to have had.", ("is said không đi với V-ing.", "Không có hai động từ chia trong một mệnh đề.", "Cấu trúc với that là It is said that …."), "Người ta kể rằng vị vua xưa có một khu vườn bí mật sau cung điện."),
 mc(V, "There is a friendly ___ in our school library, so I love studying there.", "atmosphere|weather|air|climate", "atmosphere: bầu không khí (cảm giác ở một nơi).", "a friendly atmosphere: không khí thân thiện.", ("weather: thời tiết.", "air: không khí để thở.", "climate: khí hậu."), "Thư viện trường tôi có không khí thân thiện nên tôi thích học ở đó.", ["atmosphere|ˈætməsfɪə|bầu không khí"]),
 mc(C, "“Would you mind closing the window?” – “___”", "Not at all.|Yes, please.|That's a good idea.|I don't, either.", "Would you mind …? – Not at all: không phiền đâu.", "Đồng ý giúp → Not at all.", ("Yes ở đây có nghĩa là có phiền.", "Dùng để đáp lại lời gợi ý.", "Dùng để đồng tình với câu phủ định."), "“Bạn đóng cửa sổ giúp mình được không?” – “Được chứ.”"),
 """• apart from; free of charge. • would rather V than V. • such + good advice + that. • Neither … nor: động từ theo chủ ngữ sau. • be said to have V3. • Would you mind …? – Not at all.""")

verbs = (
 vb("The phone ___ (ring) while my mother was cooking dinner.", "rang", "Quá khứ đơn cho việc xen vào, quá khứ tiếp diễn cho việc đang xảy ra.", "while … was cooking → rang.", "Điện thoại reo khi mẹ tôi đang nấu bữa tối."),
 vb("Listen! Someone ___ (knock) at the front door.", "is knocking", "Listen! báo hiệu hiện tại tiếp diễn.", "Việc đang xảy ra → is knocking.", "Nghe này! Có ai đó đang gõ cửa trước."),
 vb("My uncle ___ (work) for this company since 2015.", "{has|'s} {worked|been working}", "since + mốc thời gian → hiện tại hoàn thành.", "since 2015 → has worked.", "Chú tôi làm cho công ty này từ năm 2015."),
 vb("If it rains tomorrow, we ___ (not go) camping.", "{will not|won't} go || {are not|aren't} going", "Điều kiện loại 1: If + hiện tại đơn, will + V.", "If it rains → won't go.", "Nếu mai mưa, chúng tôi sẽ không đi cắm trại."),
 vb("Would you mind ___ (carry) this box upstairs for me?", "carrying", "Would you mind + V-ing.", "Sau mind → carrying.", "Bạn mang giúp mình cái hộp này lên lầu được không?"),
 """• was cooking – rang. • Listen! + is V-ing. • since + mốc thời gian → have/has V3. • If + hiện tại đơn, will. • mind + V-ing.""")

wfs = (
 fw("The police are looking into the ___ of two paintings from the gallery. (THIEF)", "theft", "thief (kẻ trộm) → theft (vụ trộm).", "the … of → danh từ chỉ sự việc → theft.", "Cảnh sát đang điều tra vụ trộm hai bức tranh ở phòng trưng bày.", ["theft|θeft|vụ trộm"]),
 fw("Falling off the horse was a very ___ experience for him. (PAIN)", "painful", "pain → painful (tính từ): đau đớn.", "very + tính từ + experience.", "Ngã ngựa là một trải nghiệm rất đau với anh ấy.", ["painful|ˈpeɪnfl|đau đớn"]),
 fw("I'm so sorry. I ___ dropped your phone. (ACCIDENT)", "accidentally", "accident → accidental → accidentally (trạng từ): vô tình.", "Bổ nghĩa cho dropped → trạng từ.", "Mình rất xin lỗi. Mình lỡ tay làm rơi điện thoại của bạn.", ["accidentally|ˌæksɪˈdentəli|vô tình"]),
 fw("Can I make a ___? Let's meet at the bus stop instead. (SUGGEST)", "suggestion", "suggest → suggestion (danh từ).", "make a suggestion: đưa ra gợi ý.", "Mình gợi ý nhé? Hãy gặp nhau ở bến xe buýt.", ["suggestion|səˈdʒestʃən|lời gợi ý"]),
 fw("You can trust Mr. Ha. He is a very ___ man. (RELY)", "reliable", "rely → reliable (tính từ): đáng tin cậy.", "a very + tính từ + man.", "Bạn có thể tin chú Hà. Chú là người rất đáng tin cậy.", ["reliable|rɪˈlaɪəbl|đáng tin cậy"]),
 """• thief → theft. • -ful, -able tạo tính từ. • accidental + -ly. • suggest → suggestion.""")

errors = (
 fix("It's too late to go out. [Beside], I'm really tired.", "Besides", "besides: hơn nữa; beside: bên cạnh.", "Bổ sung lí do → Besides.", "Muộn quá rồi không đi chơi được. Hơn nữa, tôi mệt lắm."),
 fix("We were [astonish] to see snow in the middle of April.", "astonished", "be + tính từ -ed chỉ cảm xúc.", "were astonished: rất ngạc nhiên.", "Chúng tôi ngạc nhiên khi thấy tuyết vào giữa tháng Tư."),
 fix("My brother runs [more fast] than anyone in his team.", "faster", "fast → faster: tính/trạng từ ngắn thêm -er.", "Không dùng more với fast.", "Anh tôi chạy nhanh hơn mọi người trong đội."),
 fix("This charity helps families who are in [needs].", "need", "in need: gặp khó khăn, thiếu thốn.", "need trong cụm này không có -s.", "Tổ chức từ thiện này giúp các gia đình gặp khó khăn."),
 fix("The [journey guide] showed us around the old citadel.", "tour guide|guide", "tour guide: hướng dẫn viên du lịch.", "journey không ghép với guide.", "Hướng dẫn viên đưa chúng tôi đi tham quan thành cổ."),
 """• besides khác beside. • be astonished. • fast → faster. • in need. • tour guide.""")

preps = (
 pp("The students take pride ___ their school football team.", "in", "take pride in: tự hào về.", "take pride + in.", "Các bạn học sinh tự hào về đội bóng của trường."),
 pp("Our plane took ___ an hour late because of the fog.", "off", "take off: cất cánh.", "Máy bay cất cánh → took off.", "Máy bay của chúng tôi cất cánh muộn một tiếng vì sương mù."),
 pp("A doctor ___ profession, Mr. Long also writes children's books.", "by", "by profession: về nghề nghiệp.", "Cụm cố định by profession.", "Làm nghề bác sĩ, chú Long còn viết sách thiếu nhi."),
 pp("Don't throw stones ___ the birds.", "at", "throw sth at: ném vào (để làm trúng).", "throw … at the birds.", "Đừng ném đá vào chim."),
 pp("Rice is different ___ wheat in many ways.", "from", "different from: khác với.", "different + from.", "Lúa gạo khác lúa mì ở nhiều điểm."),
 """• take pride in • take off • by profession • throw at • different from""")

cl = ("""If you visit a beach on a windy day, you may see people riding the waves on long, flat boards. This sport is called surfing, and it is older than most people think. Hundreds of years {1}, fishermen in Hawaii found that they could get back to land quickly by riding on a big wave. At first they used only their bodies, but later they stood on heavy boards {2} from wood.

Surfing looks easy, but it is not. You have to learn {3} to stand up at the right moment, and beginners fall into the water again and again. Most teachers tell new surfers to start with small waves and never to go out {4}, because a friend can call for help if something goes wrong. If you practise every day, you will soon {5} better.""", [
 ("ago|before|since|last", "khoảng thời gian + ago: cách đây.", "Hundreds of years ago: cách đây hàng trăm năm.", ("before cần mốc so sánh trong quá khứ.", "since đi với mốc thời gian.", "last đứng trước danh từ thời gian.")),
 ("made|make|making|makes", "Phân từ hai rút gọn: boards (which were) made from wood.", "Ván được làm từ gỗ → made.", ("Cần dạng bị động.", "Ván không tự làm.", "Câu đã có động từ chính stood.")),
 ("how|what|who|which", "learn how to V: học cách làm gì.", "learn how to stand up.", ("what to + V cần thiếu tân ngữ.", "who chỉ người.", "which cần sự lựa chọn.")),
 ("alone|lonely|only|single", "go out alone: đi một mình.", "alone bổ nghĩa cho động từ go out.", ("lonely: cô đơn, là tính từ.", "only: chỉ.", "single: đơn lẻ, đứng trước danh từ.")),
 ("get|do|have|be able", "get better: tiến bộ hơn.", "get + so sánh hơn: trở nên.", ("do better cần nghĩa làm tốt hơn trong một việc cụ thể, không hợp với soon ở đây.", "have better thiếu danh từ.", "be able phải có to + V.")),
], """• years ago. • made from. • learn how to. • alone khác lonely. • get better.""",
"""Nếu ra biển vào một ngày nhiều gió, bạn có thể thấy người ta cưỡi sóng trên những tấm ván dài và phẳng. Môn thể thao này gọi là lướt sóng, và nó lâu đời hơn nhiều người nghĩ. {1} Cách đây hàng trăm năm, ngư dân ở Hawaii nhận ra họ có thể về bờ nhanh bằng cách cưỡi một con sóng lớn. Lúc đầu họ chỉ dùng thân mình, nhưng về sau họ đứng trên những tấm ván nặng {2} làm từ gỗ.

Lướt sóng trông dễ nhưng không phải vậy. Bạn phải học {3} cách đứng lên đúng lúc, và người mới tập ngã xuống nước hết lần này đến lần khác. Hầu hết thầy dạy đều khuyên người mới bắt đầu với sóng nhỏ và không bao giờ ra biển {4} một mình, vì bạn đi cùng có thể gọi người giúp nếu có chuyện. Nếu luyện tập hằng ngày, bạn sẽ sớm {5} tiến bộ.""")

reading = ("""Most of the electricity we use today still comes from coal, oil and gas. These fuels took millions of years to form, and one day they will run out. They also make the air dirty. For these reasons, scientists are looking for cleaner ways to make power.

One answer is above our heads. Solar panels turn sunlight into electricity, and they are now cheap enough for many families to put on their roofs. Another answer is the wind. Tall turbines stand in windy places, often near the sea, and their long blades turn all day and all night. In countries with many rivers, water does the same job: it falls from a high dam and turns large machines.

Even rubbish can be useful. In some towns, food waste and animal waste are kept in closed tanks. They give off a gas that people can burn for cooking. None of these ideas is perfect, because the sun does not always shine and the wind does not always blow. However, if we use several of them together, we will need much less coal.""", [
 ask("What is the best title for the passage?", "Cleaner Ways to Make Power|The History of Coal|How to Build a Dam|Why Rubbish Is Dangerous", "Tìm ý chung của cả bài.", "Bài nói về mặt trời, gió, nước, rác thải như các nguồn năng lượng sạch hơn.", ("Than chỉ được nhắc ở đoạn 1.", "Đập nước chỉ là một chi tiết.", "Bài nói rác có thể có ích."), "Tiêu đề phù hợp nhất cho bài đọc là gì? – Những cách tạo điện sạch hơn."),
 ask("Why are solar panels on many roofs now?", "They are not too expensive.|They work at night.|They look beautiful.|They are made from coal.", "Tìm solar panels ở đoạn 2.", "Đoạn 2: they are now cheap enough for many families.", ("Bài nói mặt trời không phải lúc nào cũng chiếu.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao nay nhiều mái nhà có tấm pin mặt trời? – Vì chúng không quá đắt."),
 ask("What does the word “They” in the last paragraph refer to?", "Food waste and animal waste|Closed tanks|Some towns|Machines", "Xem danh từ số nhiều ngay trước đó.", "Food waste and animal waste … They give off a gas.", ("Bể kín chỉ chứa, không sinh ra khí.", "Thị trấn không sinh ra khí.", "Máy móc ở đoạn 2."), "Từ “They” ở đoạn cuối chỉ gì? – Rác thực phẩm và chất thải động vật."),
 ask("Which source of power is NOT mentioned in the passage?", "Heat from under the ground|Falling water|The wind|Sunlight", "Loại các nguồn có trong bài.", "Bài không nhắc đến nhiệt trong lòng đất.", ("Có ở đoạn 2: falls from a high dam.", "Có ở đoạn 2: turbines.", "Có ở đoạn 2: solar panels."), "Nguồn năng lượng nào KHÔNG được nhắc đến? – Nhiệt trong lòng đất."),
 ask("What does the writer think we should do?", "Use different kinds of clean power together.|Stop using electricity.|Use only wind power.|Build more coal power stations.", "Đọc câu cuối bài.", "if we use several of them together, we will need much less coal.", ("Bài không nói vậy.", "Bài nói gió không phải lúc nào cũng thổi.", "Trái với ý của bài."), "Tác giả nghĩ chúng ta nên làm gì? – Dùng kết hợp nhiều loại năng lượng sạch."),
], """Bài đọc giới thiệu các nguồn điện sạch: mặt trời, gió, nước và khí từ rác thải. Mỗi nguồn đều có hạn chế, nên cần dùng kết hợp.""",
"""Phần lớn điện chúng ta dùng ngày nay vẫn đến từ than, dầu và khí đốt. Những nhiên liệu này mất hàng triệu năm để hình thành, và một ngày nào đó chúng sẽ cạn. Chúng cũng làm bẩn không khí. Vì vậy, các nhà khoa học đang tìm những cách tạo điện sạch hơn.

Một lời giải ở ngay trên đầu chúng ta. Tấm pin mặt trời biến ánh nắng thành điện, và giờ chúng đủ rẻ để nhiều gia đình lắp trên mái nhà. Một lời giải khác là gió. Những tua-bin cao đặt ở nơi nhiều gió, thường gần biển, cánh dài quay suốt ngày đêm. Ở những nước nhiều sông, nước làm công việc tương tự: nước đổ từ đập cao xuống và làm quay những cỗ máy lớn.

Ngay cả rác cũng có ích. Ở vài thị trấn, rác thực phẩm và chất thải động vật được giữ trong bể kín. Chúng sinh ra một loại khí mà người dân có thể đốt để nấu ăn. Không ý tưởng nào hoàn hảo, vì mặt trời không phải lúc nào cũng chiếu và gió không phải lúc nào cũng thổi. Tuy nhiên, nếu kết hợp nhiều nguồn, chúng ta sẽ cần ít than hơn nhiều.""")

rws = (
 rw("The baby started crying the moment his mother left the room.", "No sooner", "had {his|the baby's} mother left the room than the baby {started|began} {crying|to cry}", "No sooner had + S + V3 + than + quá khứ đơn: vừa mới … thì ….", "Đảo ngữ: had his mother left … than the baby started crying.", "Mẹ vừa ra khỏi phòng thì em bé bắt đầu khóc."),
 rw("I'm sorry that I didn't bring my camera.", "I wish", "{|that }I {had|'d} brought my camera", "wish + quá khứ hoàn thành: tiếc việc đã qua.", "didn't bring → had brought.", "Giá mà tôi đã mang theo máy ảnh."),
 rw("Mr. Nam is determined to keep working after he is sixty.", "Mr. Nam has no intention", "of {stopping|giving up|quitting} {work|working} after he is sixty", "have no intention of + V-ing: không có ý định.", "keep working → of stopping working.", "Chú Nam không có ý định nghỉ làm sau tuổi sáu mươi."),
 rw("Everyone was surprised at how well Mai sang.", "It surprised everyone that", "Mai {sang|could sing} so well || Mai was {so|such a} good {at singing|singer}", "It surprised + O + that + mệnh đề.", "how well Mai sang → Mai sang so well.", "Việc Mai hát hay như vậy làm mọi người ngạc nhiên."),
 rw("She didn't know that he was a teacher, so she asked him that question.", "If she had known", "{|that }he was a teacher, she {would not|wouldn't} have asked him that question", "Điều kiện loại 3: If + had V3, would have V3.", "didn't know → had known; asked → wouldn't have asked.", "Nếu biết ông ấy là giáo viên, cô ấy đã không hỏi câu đó."),
 """• No sooner had S V3 than. • wish + had V3. • have no intention of V-ing. • It surprised everyone that. • Điều kiện loại 3.""")

cues = (
 cu("Children / should / spend / more time / play / outdoors.", "Children should spend more time playing outdoors", "spend time + V-ing.", "should spend … playing.", "Trẻ em nên dành nhiều thời gian hơn chơi ngoài trời."),
 cu("Play / computer games / all day / bad / your eyes.", "Playing computer games all day is bad for your eyes", "V-ing làm chủ ngữ + động từ số ít; bad for.", "Playing … is bad for.", "Chơi trò chơi điện tử cả ngày có hại cho mắt."),
 cu("My brother / used / go / fishing / when / he / be / a boy.", "My brother used to go fishing when he was a boy", "used to + V: thói quen trong quá khứ.", "used to go … was.", "Anh tôi từng hay đi câu cá khi còn nhỏ."),
 cu("We / look forward / see / our old teacher / again.", "We {look|are looking|'re looking} forward to seeing our old teacher again", "look forward to + V-ing.", "look forward to seeing.", "Chúng tôi mong được gặp lại thầy giáo cũ."),
 cu("This / be / most interesting book / I / ever / read.", "This is the most interesting book {|that }{I have|I've} ever read", "So sánh nhất + hiện tại hoàn thành với ever.", "the most interesting … I have ever read.", "Đây là cuốn sách hay nhất tôi từng đọc."),
 """• spend time V-ing. • V-ing + is. • used to V. • look forward to V-ing. • the most … I have ever V3.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
