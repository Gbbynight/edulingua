from kit9 import *

mcq = ([
 mc(G, "Mai has trouble ___ people's names, so she writes them down.", "remembering|to remember|remember|remembered", "have trouble (in) + V-ing: gặp khó khăn khi.", "→ remembering.", ("have trouble không đi với to V.", "Cần V-ing sau trouble.", "Cần V-ing sau trouble."), "Mai hay gặp khó khăn khi nhớ tên mọi người nên bạn ấy ghi lại."),
 mc(G, "The passengers requested that the driver ___ the radio.", "turn off|turns off|turning off|to turn off", "request that + S + (should) + V nguyên mẫu.", "→ turn off.", ("Thể giả định không chia theo ngôi.", "Sau that + S cần động từ nguyên mẫu, không dùng V-ing.", "Sau that + S không dùng to V."), "Hành khách yêu cầu tài xế tắt đài."),
 mc(G, "I wish you ___ me the truth yesterday instead of making up that story.", "had told|told|would tell|have told", "wish + quá khứ hoàn thành: ước điều trái với quá khứ.", "yesterday → had told.", ("Quá khứ đơn sau wish nói về hiện tại.", "would tell nói về tương lai.", "Sau wish không dùng hiện tại hoàn thành."), "Ước gì hôm qua bạn nói thật với tôi thay vì bịa ra câu chuyện đó."),
 mc(G, "“I didn't understand the last question.” – “Neither ___ I.”", "did|do|was|could", "Neither + trợ động từ + S: … cũng không (cùng thì với câu trước).", "didn't → did.", ("Câu trước ở quá khứ đơn, không dùng do.", "Câu trước dùng động từ thường, không dùng was.", "Câu trước không dùng could."), "“Mình không hiểu câu hỏi cuối.” – “Mình cũng không.”"),
 mc(G, "These old letters are well worth ___, for they tell us a lot about the war.", "keeping|to keep|being kept|keep", "be worth + V-ing: đáng (được) làm gì.", "worth + V-ing mang nghĩa bị động → keeping.", ("worth không đi với to V.", "worth + V-ing đã mang nghĩa bị động, không dùng being kept.", "Sau worth cần V-ing."), "Những lá thư cũ này rất đáng giữ lại vì chúng kể cho ta nhiều điều về chiến tranh."),
 mc(G, "The policeman asked the boy ___ anyone leave the building.", "if he had seen|had he seen|that he had seen|if had he seen", "Câu hỏi Yes/No gián tiếp: ask + O + if/whether + S + V.", "→ if he had seen.", ("Câu gián tiếp không đảo ngữ.", "that dùng cho câu kể, không dùng cho câu hỏi.", "Sau if không đảo ngữ."), "Chú cảnh sát hỏi cậu bé có thấy ai rời tòa nhà không."),
 mc(V, "After the earthquake, the pagoda was carefully ___ to its original beauty.", "restored|repaired|replaced|refreshed", "restore … to …: khôi phục về trạng thái ban đầu.", "Đi với to its original beauty → restored.", ("repair: sửa chữa, không đi với to its original ….", "replace: thay thế.", "refresh: làm cho tỉnh táo, tươi mới."), "Sau trận động đất, ngôi chùa được khôi phục cẩn thận về vẻ đẹp ban đầu.", ["restore|rɪˈstɔː(r)|khôi phục"]),
 mc(V, "The open-air concert was called ___ at the last minute because of thunder.", "off|out|up|for", "call off: hủy bỏ.", "Vì sấm sét nên hủy → called off.", ("call out: gọi to.", "call up: gọi điện.", "call for: kêu gọi, đòi hỏi."), "Buổi hòa nhạc ngoài trời bị hủy vào phút chót vì có sấm.", ["call off|kɔːl ˈɒf|hủy bỏ"]),
 mc(V, "The smell from the kitchen really ___ me off, so I didn't eat anything.", "put|took|set|cut", "put somebody off: làm ai mất hứng, mất cảm tình.", "Mùi làm mất ngon → put me off.", ("take off: cởi ra, cất cánh.", "set off: khởi hành.", "cut off: cắt đứt."), "Mùi từ bếp làm tôi mất ngon nên tôi chẳng ăn gì."),
 mc(V, "The Red River Delta is one of the most ___ populated areas in the country.", "densely|tightly|deeply|strongly", "densely populated: đông dân cư.", "Kết hợp từ → densely.", ("tightly: chặt, khít, không đi với populated.", "deeply: sâu sắc.", "strongly: mạnh mẽ."), "Đồng bằng sông Hồng là một trong những vùng đông dân cư nhất cả nước.", ["densely populated|ˈdensli ˈpɒpjuleɪtɪd|đông dân cư"]),
 mc(V, "I can't promise to win, but I'll play to the best of my ___.", "ability|skill at|talent|power of", "to the best of one's ability: hết khả năng.", "Cụm cố định → ability.", ("skill at cần danh từ theo sau.", "Cụm cố định không dùng talent.", "power of cần danh từ theo sau."), "Tôi không hứa sẽ thắng, nhưng tôi sẽ chơi hết khả năng của mình."),
 mc(C, "“What are you most afraid of?” – “___”", "Spiders, definitely!|I'm afraid so.|Never mind, I'm fine.|Yes, I'm very afraid.", "Hỏi What … afraid of: trả lời bằng một thứ cụ thể.", "→ Spiders, definitely!", ("I'm afraid so: e là đúng vậy.", "Never mind: không sao đâu.", "Không trả lời câu hỏi What bằng Yes."), "“Bạn sợ gì nhất?” – “Nhện, chắc chắn rồi!”"),
], """• have trouble + V-ing. • request that + S + V nguyên mẫu. • wish + quá khứ hoàn thành. • Neither did I. • be worth + V-ing. • ask + O + if + S + V. • restore to; call off; put off; densely populated; to the best of my ability.""")

wfs = ([
 fw("The volcano has been ___ for two centuries, so people farm on its slopes. (ACT)", "inactive", "act → active → inactive: không hoạt động.", "Người ta làm ruộng trên sườn núi → inactive.", "Ngọn núi lửa đã ngừng hoạt động hai thế kỉ nên người dân làm ruộng trên sườn núi.", ["inactive|ɪnˈæktɪv|không hoạt động"]),
 fw("My classmates were very ___ when I was ill. They brought me notes every day. (SUPPORT)", "supportive", "support → supportive: hay giúp đỡ, động viên.", "Sau were very cần tính từ → supportive.", "Các bạn cùng lớp rất quan tâm giúp đỡ khi tôi ốm. Ngày nào các bạn cũng mang vở ghi đến.", ["supportive|səˈpɔːtɪv|hay giúp đỡ, động viên"]),
 fw("Astronauts have to get used to ___ before they can work in space. (WEIGHT)", "weightlessness", "weight → weightless → weightlessness: tình trạng không trọng lượng.", "Sau get used to cần danh từ → weightlessness.", "Phi hành gia phải quen với tình trạng không trọng lượng trước khi làm việc trong vũ trụ.", ["weightlessness|ˈweɪtləsnəs|tình trạng không trọng lượng"]),
 fw("The first experiment was ___, so the students did it again. (CONCLUDE)", "inconclusive", "conclude → conclusive → inconclusive: chưa đủ để kết luận.", "Phải làm lại → inconclusive.", "Thí nghiệm đầu tiên chưa đủ để kết luận nên các bạn học sinh làm lại.", ["inconclusive|ˌɪnkənˈkluːsɪv|chưa đủ để kết luận"]),
 fw("Risking his life to save the dog was truly ___. (PRAISE)", "praiseworthy", "praise + worthy = praiseworthy: đáng khen.", "Tính từ ghép với worthy → praiseworthy.", "Liều mình cứu chú chó thật đáng khen ngợi.", ["praiseworthy|ˈpreɪzwɜːði|đáng khen"]),
 fw("The price of rice has risen ___, from ten to twenty thousand dong a kilo. (DRAMA)", "dramatically", "drama → dramatic → dramatically: một cách đột ngột, mạnh mẽ.", "Bổ nghĩa cho risen → trạng từ.", "Giá gạo tăng vọt, từ mười lên hai mươi nghìn đồng một cân.", ["dramatically|drəˈmætɪkli|đột ngột, mạnh mẽ"]),
 fw("Our new head teacher looks strict, but she is not at all ___. Her door is always open. (APPROACH)", "unapproachable", "un- + approach + -able = unapproachable: khó gần.", "not at all … Her door is always open → không hề khó gần → unapproachable.", "Cô hiệu trưởng mới trông nghiêm khắc nhưng không hề khó gần. Cửa phòng cô luôn mở.", ["unapproachable|ˌʌnəˈprəʊtʃəbl|khó gần"]),
 fw("The workers went on strike to protest against the ___ of three women. (DISMISS)", "dismissal", "dismiss → dismissal: sự sa thải.", "Giữa the và of cần danh từ → dismissal.", "Công nhân đình công để phản đối việc sa thải ba nữ công nhân.", ["dismissal|dɪsˈmɪsl|sự sa thải"]),
], """• Danh từ: weightlessness (-less + -ness), dismissal (-al). • Tính từ: supportive, praiseworthy. • Phủ định: inactive, inconclusive, unapproachable. • Trạng từ: dramatically.
Chú ý câu có hai lần phủ định: not at all unapproachable = dễ gần.""")

errors = ([
 fix("The belief that cats have nine lives [are] very old.", "is", "Động từ chia theo danh từ chính: The belief (số ít).", "Mệnh đề that cats have nine lives chỉ bổ nghĩa cho belief → is.", "Niềm tin rằng mèo có chín mạng đã có từ rất lâu."),
 fix("The bridge is two hundred [foot] long.", "feet", "foot → feet (số nhiều) khi đứng một mình trước long, high.", "two hundred → feet.", "Cây cầu dài hai trăm bộ (khoảng 61 mét)."),
 fix("It is difficult for beginners [understanding] fast speech.", "to understand", "It is + adj + for somebody + to V.", "→ to understand.", "Người mới học khó hiểu lời nói nhanh."),
 fix("These masks are [commercial] produced in a small village near Hoi An.", "commercially", "Trạng từ bổ nghĩa cho động từ.", "Bổ nghĩa cho produced → commercially.", "Những chiếc mặt nạ này được sản xuất để bán ở một ngôi làng nhỏ gần Hội An."),
 fix("Quang asked me where [did I buy] my new bike.", "I had bought|I bought|I'd bought", "Câu hỏi gián tiếp không đảo ngữ, lùi thì.", "→ I had bought.", "Quang hỏi tôi mua xe đạp mới ở đâu."),
], """• Chia động từ theo danh từ chính. • two hundred feet long. • It is difficult for somebody to V. • commercially produced. • Câu hỏi gián tiếp: từ hỏi + S + V.""")

preps = ([
 pp("Your handwriting is very similar ___ your brother's.", "to", "similar to: giống với.", "similar đi với to.", "Chữ viết của bạn rất giống chữ anh trai bạn."),
 pp("We were surprised ___ how quickly the little boy learned to swim.", "at|by", "surprised at/by: ngạc nhiên về.", "surprised đi với at hoặc by.", "Chúng tôi ngạc nhiên vì cậu bé học bơi nhanh đến thế."),
 pp("It was generous ___ you to share your lunch with me.", "of", "It is + tính từ chỉ tính cách + of somebody + to V.", "generous (tính cách) → of.", "Bạn thật tốt bụng khi chia bữa trưa cho mình."),
 pp("A holiday abroad is out ___ the question; we simply can't afford it.", "of", "out of the question: không thể được.", "Thành ngữ → of.", "Đi nghỉ ở nước ngoài là điều không thể; đơn giản là chúng tôi không đủ tiền."),
 pp("The sleeping dog turned ___ and showed us its white stomach.", "over", "turn over: trở mình, lật người.", "Chú chó lật người để lộ bụng → turned over.", "Chú chó đang ngủ trở mình, để lộ cái bụng trắng."),
], """• similar to; surprised at/by; It is generous of you to V; out of the question; turn over.""")

cl = ("Đọc bài về kĩ năng làm việc nhóm và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Schools give marks for grammar, algebra and history, but there is one skill that rarely {1} on a report card: the ability to work with other people. Ask any employer, however, and it will be near the top of the {2}. A brilliant engineer who cannot explain a plan to a colleague is {3} little use to a company.

Working in a group does not come {4} to everyone. Quiet students often let the others decide, while confident ones do most of the talking. A good teacher deals with this by giving each member a clear job. One person keeps an eye on the time, another makes {5} that everyone has spoken, and a third writes down what has been agreed.

Disagreement is not a sign {6} failure. On the contrary, a group in which nobody ever argues is probably not thinking very hard. What {7} is how people disagree. “That's a stupid idea” ends a conversation, {8} “What would happen if it rained?” improves the plan. Learn to ask the second kind of question, and you will never be short of partners.""",
[
 ("appears|shows it|looks|seems", "appear on: xuất hiện trên.", "Kĩ năng hiếm khi xuất hiện trong học bạ → appears.", ("Thừa it.", "look on: đứng nhìn, coi như.", "seem cần tính từ hoặc to V theo sau.")),
 ("list|line-up of|row|paper", "the top of the list: đầu danh sách.", "Kĩ năng nhà tuyển dụng cần nhất → list.", ("line-up of cần danh từ theo sau.", "row: hàng, dãy.", "paper: tờ giấy, không chỉ thứ tự ưu tiên.")),
 ("of|for|with|in", "be of little use = be not very useful: ít có ích.", "is … little use → of.", ("Không nói be for little use với nghĩa này.", "Không nói be with little use.", "be in use: đang được dùng.")),
 ("naturally|natural|nature|by natural", "come naturally to somebody: tự nhiên mà có với ai.", "Bổ nghĩa cho come → trạng từ naturally.", ("natural là tính từ; cụm chuẩn là come naturally.", "nature là danh từ.", "Phải là by nature.")),
 ("sure|certainly|surely|safe", "make sure that: bảo đảm rằng.", "makes … that → sure.", ("certainly là trạng từ; phải là make certain.", "surely là trạng từ.", "make safe: làm cho an toàn.")),
 ("of|for|to|at", "a sign of: dấu hiệu của.", "sign đi với of.", ("a sign for: biển chỉ dẫn cho.", "Không nói sign to theo nghĩa này.", "Không nói sign at theo nghĩa này.")),
 ("matters|minds|cares|imports", "matter: quan trọng.", "What matters is …: điều quan trọng là.", ("mind: phiền lòng.", "care: quan tâm, cần chủ ngữ chỉ người.", "import: nhập khẩu.")),
 ("whereas|because|so that|unless", "whereas: trong khi (đối lập).", "Hai câu nói có tác dụng trái ngược → whereas.", ("because chỉ lý do.", "so that: để mà.", "unless: trừ khi.")),
],
"""• appear on; the top of the list; be of little use; come naturally to; make sure that; a sign of; What matters is …; whereas: trong khi (đối lập).""",
"""Nhà trường cho điểm ngữ pháp, đại số và lịch sử, nhưng {1}có một kĩ năng hiếm khi xuất hiện trong học bạ: khả năng làm việc với người khác. Thế nhưng hỏi bất kì nhà tuyển dụng nào, {2}kĩ năng này sẽ đứng gần đầu danh sách. {3}Một kĩ sư xuất sắc mà không giải thích nổi kế hoạch cho đồng nghiệp thì ít có ích cho công ty.

{4}Làm việc nhóm không phải là điều tự nhiên có được với tất cả mọi người. Học sinh trầm tính thường để người khác quyết định, trong khi những bạn tự tin nói gần hết. Giáo viên giỏi giải quyết việc này bằng cách giao cho mỗi thành viên một nhiệm vụ rõ ràng. Một người theo dõi thời gian, {5}người khác bảo đảm ai cũng được nói, và người thứ ba ghi lại điều đã thống nhất.

{6}Bất đồng không phải là dấu hiệu của thất bại. Ngược lại, một nhóm không ai tranh luận bao giờ có lẽ là nhóm không chịu suy nghĩ nhiều. {7}Điều quan trọng là mọi người bất đồng như thế nào. {8}“Ý đó ngớ ngẩn quá” làm cuộc trò chuyện chấm dứt, trong khi “Nếu trời mưa thì sao?” làm kế hoạch tốt hơn. Hãy học cách đặt loại câu hỏi thứ hai, và bạn sẽ không bao giờ thiếu người cùng làm việc.""")

reading = ("Đọc bài về nhà văn Tô Hoài và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Few books have been read by as many Vietnamese children as the adventures of a cricket called Men. Its author, To Hoai, was born in 1920, and his real name was Nguyen Sen. He grew up in his mother's village on the edge of Hanoi, near the To Lich River, and he later took part of his pen name from that river.

His family were weavers and had little money. After leaving school early, he did a number of jobs, including selling shoes and keeping accounts, and was often out of work. In his free time he wrote. The grass along the river, where he had caught crickets as a boy, became the setting for a story about a proud young insect who hurts others, regrets it, and sets off to see the world. The complete book came out in 1941, when the writer was only about twenty-one.

At first sight Diary of a Cricket is a children's adventure with fights, journeys and friendship. The hero, however, changes. In the opening chapters he is strong and foolish, and his cruel joke leads to the death of a weaker neighbour. That memory follows him through the rest of the book. Adults who return to the story often notice something they missed when they were young: it asks what strength is for.

To Hoai wrote well over a hundred books before he died in 2014, among them stories of life in the north-western mountains which are studied in schools. Yet it is the cricket that has travelled furthest. The book has been translated into many languages, and children who have never seen a rice field know what it feels like to be small, proud and sorry.""",
[
 ask("What is the main purpose of the passage?", "To introduce a writer and his best-known book|To explain how to look after crickets|To compare Vietnamese and foreign stories|To describe the history of Hanoi", "Bài kể về Tô Hoài và cuốn Dế Mèn phiêu lưu ký.", "→ giới thiệu nhà văn và tác phẩm nổi tiếng nhất.", ("Bài không hướng dẫn nuôi dế.", "Bài không so sánh với truyện nước ngoài.", "Hà Nội chỉ là nơi ông lớn lên."), "Mục đích chính của bài là gì? – Giới thiệu một nhà văn và cuốn sách nổi tiếng nhất của ông."),
 ask("What does the passage say about To Hoai's early life?", "He had several jobs and was often unemployed.|He was the son of a rich shoe seller.|He studied at a university in Hanoi.|He never lived near a river.", "Đoạn 2: did a number of jobs … and was often out of work.", "out of work = unemployed.", ("Gia đình ông làm nghề dệt và ít tiền.", "Ông nghỉ học sớm.", "Ông lớn lên gần sông Tô Lịch."), "Bài nói gì về thời trẻ của Tô Hoài? – Ông làm nhiều nghề và thường xuyên thất nghiệp."),
 ask("The word “setting” in the second paragraph is closest in meaning to ___.", "the place where a story happens|the end of a story|the main character|the cover of a book", "setting: bối cảnh của câu chuyện.", "Bãi cỏ ven sông trở thành nơi diễn ra câu chuyện.", ("Phần kết là ending.", "Nhân vật chính là main character/hero.", "Bìa sách là cover."), "Từ “setting” ở đoạn 2 gần nghĩa nhất với – nơi câu chuyện diễn ra."),
 ask("What event does the cricket remember for the rest of the book?", "The death of a neighbour caused by his joke|The day he left school|A fight with a stronger insect|The loss of his home by the river", "Đoạn 3: his cruel joke leads to the death of a weaker neighbour. That memory follows him.", "Cái chết của người hàng xóm yếu ớt do trò đùa của Mèn.", ("Đó là chi tiết về tác giả.", "Bài chỉ nói chung có những cuộc đánh nhau.", "Bài không nhắc điều này."), "Chú dế nhớ mãi sự việc nào trong suốt phần còn lại của truyện? – Cái chết của người hàng xóm do trò đùa của mình."),
 ask("What can be inferred about adults who read the book again?", "They find a deeper meaning in it.|They no longer enjoy the adventures.|They think it is too sad for children.|They prefer the author's other stories.", "Đoạn 3: notice something they missed when they were young: it asks what strength is for.", "Người lớn nhận ra ý nghĩa sâu hơn.", ("Bài không nói họ hết thích.", "Bài không nói điều này.", "Bài không so sánh sở thích của họ."), "Có thể suy ra điều gì về người lớn đọc lại cuốn sách? – Họ tìm thấy ý nghĩa sâu sắc hơn."),
],
"""• out of work = unemployed. • setting: bối cảnh truyện. • Câu hỏi suy luận: missed when they were young → lớn lên mới hiểu. • Yet it is the cricket that …: câu chẻ nhấn mạnh.""",
"""Hiếm có cuốn sách nào được nhiều trẻ em Việt Nam đọc như cuộc phiêu lưu của chú dế tên Mèn. Tác giả Tô Hoài sinh năm 1920, tên thật là Nguyễn Sen. Ông lớn lên ở quê mẹ ven Hà Nội, gần sông Tô Lịch, và sau này lấy một phần bút danh từ tên con sông ấy.

Gia đình ông làm nghề dệt và ít tiền. Nghỉ học sớm, ông làm nhiều nghề, trong đó có bán giày và giữ sổ sách, và thường xuyên thất nghiệp. Lúc rảnh ông viết. Bãi cỏ ven sông, nơi hồi nhỏ ông bắt dế, trở thành bối cảnh cho câu chuyện về một chú côn trùng trẻ kiêu ngạo làm hại người khác, ân hận, rồi lên đường đi khắp nơi. Cuốn sách hoàn chỉnh ra mắt năm 1941, khi nhà văn mới khoảng hai mươi mốt tuổi.

Thoạt nhìn, Dế Mèn phiêu lưu ký là truyện phiêu lưu cho thiếu nhi với những trận đánh, chuyến đi và tình bạn. Thế nhưng nhân vật chính thay đổi. Ở những chương đầu, chú khỏe mạnh và dại dột, và trò đùa ác của chú dẫn đến cái chết của người hàng xóm yếu ớt hơn. Kí ức ấy theo chú suốt phần còn lại của cuốn sách. Người lớn đọc lại truyện thường nhận ra điều mình bỏ lỡ hồi nhỏ: truyện hỏi rằng sức mạnh để làm gì.

Tô Hoài viết hơn một trăm cuốn sách trước khi mất năm 2014, trong đó có những truyện về cuộc sống ở vùng núi Tây Bắc được học trong nhà trường. Thế nhưng chính chú dế mới là nhân vật đi xa nhất. Cuốn sách đã được dịch ra nhiều thứ tiếng, và những đứa trẻ chưa từng thấy ruộng lúa vẫn hiểu cảm giác nhỏ bé, kiêu hãnh và ân hận là thế nào.""")

op = ("Đọc đoạn văn về một khu phố cổ. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Thirty years ago, nobody wanted to live in Lantern Street. The roofs leaked, the paint was falling {1} the walls, and most young people had moved to new flats on the other side of town. The council even planned to {2} the houses down and build a car park.

What saved the street was a school project. A group of students were asked to find out {3} had lived in each house a hundred years earlier. They discovered a printer, a doctor, two poets and a woman {4} had taught hundreds of girls to read. When their exhibition opened, people queued for hours to see it, and the council changed {5} mind.

Today the houses have been repaired, and the street is closed to traffic {6} the weekend. It is not a museum, though. People still live there, hang out their washing and quarrel {7} noise, just as they always have. If you go, walk slowly and look up. Above every door there is a small sign that tells you {8} name of somebody who once called it home.""",
[
 ("off|from", "fall off: bong, rơi khỏi.", "Sơn bong khỏi tường → off."),
 ("pull|knock|tear|take|break", "pull/knock/tear down: phá dỡ.", "… the houses down và xây bãi đỗ xe → pull (knock, tear)."),
 ("who", "find out who + V: tìm ra ai.", "Hỏi về người đã sống ở đó → who."),
 ("who|that", "Đại từ quan hệ chỉ người làm chủ ngữ: who/that.", "Thay cho a woman → who."),
 ("its|their", "change one's mind: đổi ý.", "the council → its (their cũng đúng)."),
 ("at|on|over|during", "at the weekend (Anh), on the weekend (Mỹ).", "… the weekend → at."),
 ("about|over", "quarrel about/over: cãi nhau về.", "quarrel đi với about."),
 ("the", "the name of somebody: tên của ai.", "Danh từ xác định có of → the."),
],
"""• fall off; pull down; find out who; a woman who; change one's mind; at the weekend; quarrel about; the name of.""",
"""Ba mươi năm trước, chẳng ai muốn sống ở phố Đèn Lồng. Mái nhà dột, {1}sơn bong khỏi tường, và phần lớn người trẻ đã chuyển sang các căn hộ mới ở phía bên kia thị trấn. {2}Hội đồng thị trấn thậm chí còn định phá những ngôi nhà để xây bãi đỗ xe.

Điều cứu con phố là một dự án của trường học. {3}Một nhóm học sinh được giao tìm hiểu xem ai đã sống trong từng ngôi nhà một trăm năm trước. {4}Các em phát hiện ra một thợ in, một bác sĩ, hai nhà thơ và một người phụ nữ từng dạy hàng trăm bé gái biết đọc. Khi triển lãm mở cửa, người ta xếp hàng nhiều giờ để xem, và {5}hội đồng đã đổi ý.

Ngày nay những ngôi nhà đã được sửa chữa, và {6}con phố cấm xe vào cuối tuần. Tuy vậy, đó không phải là bảo tàng. Người dân vẫn sống ở đó, phơi quần áo và {7}cãi nhau vì tiếng ồn, hệt như trước giờ. Nếu đến đó, hãy đi chậm và nhìn lên. Phía trên mỗi cánh cửa có một tấm biển nhỏ {8}cho bạn biết tên của một người từng coi nơi ấy là nhà.""")

rws = ([
 re_("Kien didn't do the homework, and his sister didn't do it either. → Neither ___ the homework.", ["Kien nor his sister did", "of them did", "Kien nor his sister had done", "Kien nor his sister has done"], "Neither A nor B + V (khẳng định): cả hai đều không.", "didn't … didn't … either → Neither Kien nor his sister did.", "Cả Kiên lẫn em gái đều không làm bài tập."),
 re_("Skipping breakfast makes me feel tired. → If ___, I feel tired.", ["I skip breakfast", "I don't have breakfast", "I do not have breakfast", "I don't eat breakfast", "I do not eat breakfast", "I miss breakfast", "I skip my breakfast", "I go without breakfast", "I don't have any breakfast", "I don't eat any breakfast", "I haven't had breakfast", "I haven't eaten breakfast", "I've skipped breakfast", "I have skipped breakfast"], "Câu điều kiện loại 0: If + hiện tại đơn, hiện tại đơn (điều luôn đúng).", "Skipping breakfast → If I skip breakfast.", "Nếu bỏ bữa sáng, tôi thấy mệt."),
 re_("I'd prefer you not to park in front of the gate. → I'd rather you ___ in front of the gate.", ["didn't park", "did not park", "didn't park your car", "did not park your car", "not park"], "would rather + S khác + quá khứ đơn: muốn ai (không) làm gì.", "not to park → didn't park.", "Tôi mong bạn đừng đỗ xe trước cổng."),
 re_("“I didn't take your calculator,” said Hoang. → Hoang denied ___ my calculator.", ["taking", "having taken", "that he had taken", "he had taken", "that he took", "that he'd taken", "he'd taken"], "deny + V-ing/having + V3: phủ nhận.", "I didn't take → denied taking.", "Hoàng phủ nhận việc lấy máy tính của tôi."),
 re_("This is the cheapest way to travel to the coast. → There is ___ way to travel to the coast.", ["no cheaper", "not a cheaper", "no other cheaper", "not any cheaper", "no less expensive"], "the + so sánh nhất = There is no + so sánh hơn.", "the cheapest → no cheaper way.", "Không có cách nào đi ra biển rẻ hơn cách này."),
 re_("What is wrong with your bike? → What is the ___ your bike?", ["matter with", "trouble with", "problem with", "issue with"], "What's the matter with …?: … bị làm sao vậy?", "wrong with → the matter with.", "Xe đạp của bạn bị làm sao vậy?"),
], """• Neither A nor B + V khẳng định. • If + hiện tại đơn, hiện tại đơn. • would rather + S + quá khứ đơn. • deny + V-ing. • the cheapest = no cheaper. • What's the matter with.""")

kws = ([
 key("You must never leave a baby alone in a bath. (CIRCUMSTANCES) → Under ___ a baby alone in a bath.", ["no circumstances must you leave", "no circumstances should you leave", "no circumstances must you ever leave", "no circumstances should you ever leave", "no circumstances are you to leave", "no circumstances can you leave", "no circumstances may you leave", "no circumstances ought you to leave", "no circumstances are you allowed to leave", "no circumstances must anyone leave", "no circumstances should anyone leave"], "Under no circumstances + trợ động từ + S + V (đảo ngữ).", "must never → Under no circumstances must you leave.", "Trong bất kì hoàn cảnh nào cũng không được để em bé một mình trong bồn tắm."),
 key("A young architect is now responsible for the project. (TAKEN) → A young architect has ___ the project.", ["taken over", "taken charge of", "taken responsibility for", "now taken over", "taken on", "taken over responsibility for", "now taken charge of", "taken on responsibility for", "taken control of", "taken the responsibility for", "taken on the responsibility for", "now taken responsibility for"], "take over: tiếp quản, phụ trách thay.", "is now responsible → has taken over.", "Một kiến trúc sư trẻ giờ đã tiếp quản dự án."),
 key("You should eat less sugar. (CUT) → You should ___ sugar.", ["cut down on", "cut back on", "cut down on eating", "cut down on the amount of", "cut down your intake of", "cut down on your", "cut back on your", "cut the amount of", "cut down the amount of", "cut your intake of"], "cut down on: giảm bớt lượng.", "eat less → cut down on.", "Bạn nên ăn bớt đường."),
 key("I thought that the shop closed at nine. (IMPRESSION) → I was ___ the shop closed at nine.", ["under the impression that", "under the impression", "of the impression that", "under the mistaken impression that", "under the false impression that"], "be under the impression that: tưởng rằng.", "I thought → was under the impression that.", "Tôi cứ tưởng cửa hàng đóng cửa lúc chín giờ."),
 key("It's time you decided which club to join. (MIND) → It's time you ___ which club to join.", ["made up your mind about", "made up your mind", "made your mind up about", "made your mind up", "made up your mind on", "made up your mind as to"], "make up one's mind: quyết định; It's time + S + quá khứ đơn.", "decided → made up your mind (about).", "Đã đến lúc bạn quyết định tham gia câu lạc bộ nào."),
], """• Under no circumstances + đảo ngữ. • take over: tiếp quản. • cut down on: giảm bớt. • be under the impression that: tưởng rằng. • make up one's mind: quyết định.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Peter kể về chuyến đi bộ xuyên đất nước. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Peter: Good evening. Two years ago I walked from one end of my country to the other. It took me ninety-four days.
Peter: People ask if I did it to become famous. I didn't. My doctor had told me to take more exercise, and I suppose I went a bit too far!
Peter: I planned to sleep in hotels, but after a week I had spent too much. So I bought a tent, and that was the best thing I ever did.
Peter: I carried twelve kilos on my back at first. By the end it was only seven. You soon learn that you don't need three pairs of trousers.
Peter: My feet were fine, to my surprise. It was my shoulders that hurt.
Peter: What I remember best is the kindness of strangers. One evening I knocked on a farmhouse door to ask for some water.
Peter: The family gave me dinner and a bed, and in the morning the grandfather walked with me for ten miles. He was eighty!
Peter: There were bad days, too. In the mountains a goat ate my map. I walked in the wrong direction for a whole morning.
Peter: When I reached the sea at last, I expected to feel proud. Instead, I felt sad, because it was over.
Peter: So what's next? I'm not going to walk this time. I'm learning to row a boat. My doctor says that I should stop listening to him!""",
[
 lq("Why did Peter start walking?", "For his health|To become famous|To visit his family|To save money", "“My doctor had told me to take more exercise.”", ("“People ask if I did it to become famous. I didn't.”", "Gia đình trong bài là người lạ ở trang trại.", "Peter mua lều để đỡ tốn tiền trong chuyến đi, không phải lí do đi."), "Vì sao Peter bắt đầu đi bộ? – Vì sức khỏe."),
 lq("Why did Peter buy a tent?", "Hotels were costing too much.|The hotels were full.|His back was hurting.|A farmer told him to.", "“I planned to sleep in hotels, but after a week I had spent too much. So I bought a tent.”", ("Bài không nói khách sạn hết phòng.", "Peter đau vai, không liên quan tới lều.", "Người nông dân cho Peter ngủ nhờ."), "Vì sao Peter mua lều? – Ở khách sạn quá tốn kém."),
 lq("Which part of Peter's body gave him trouble?", "His shoulders|His feet|His knees|His stomach", "“It was my shoulders that hurt.”", ("“My feet were fine, to my surprise.”", "Bài không nhắc tới đầu gối.", "Bài không nhắc tới dạ dày."), "Bộ phận nào làm Peter khó chịu? – Vai."),
 lq("What happened in the mountains?", "Peter lost his way.|Peter lost his tent.|Peter met an old man.|Peter fell and hurt himself.", "Con dê ăn mất bản đồ và “I walked in the wrong direction for a whole morning.”", ("Bài không nói Peter mất lều.", "Ông cụ tám mươi tuổi ở trang trại.", "Bài không nói Peter bị ngã."), "Chuyện gì xảy ra trên núi? – Peter bị lạc đường."),
 lq("How did Peter feel at the end of the walk?", "Sorry that it was finished|Proud of himself|Glad to stop|Angry with his doctor", "“Instead, I felt sad, because it was over.”", ("Peter tưởng sẽ thấy tự hào nhưng không phải.", "Ông buồn vì chuyến đi kết thúc.", "Chuyện về bác sĩ chỉ là câu đùa."), "Cuối chuyến đi, Peter cảm thấy thế nào? – Tiếc vì chuyến đi đã kết thúc."),
], """• take exercise: tập thể dục. • go too far: đi quá xa; làm quá mức. • stranger: người lạ. • row: chèo (thuyền).
Mẹo làm bài: I expected to …, Instead, … – cảm xúc thật nằm sau Instead.""")

lb = ("Nghe và điền từ", "Em sẽ nghe thông báo trên đài về lễ hội của một ngôi làng. Hoàn thành các ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Presenter: If you have no plans for this weekend, listen to this. The village of Elmfield is holding its apple festival.
Presenter: The festival is over a hundred years old, but this year, for the first time, it will last for two days, Saturday and Sunday.
Presenter: Everything takes place in the field behind the church. Last year it was on the football ground, but there wasn't enough space.
Presenter: On Saturday morning there is a cooking competition. You can enter a pie or a cake, but it must have apples in it.
Presenter: In the afternoon, don't miss the races. This year, the children will run with an apple on a spoon, and their parents will race in sacks.
Presenter: On Sunday, a local farmer will show you how to plant a tree. The first fifty visitors will be given one to take home.
Presenter: Entry is three pounds. Children under ten don't have to pay.
Presenter: Please don't come by car, because the roads are narrow. There will be a free bus from the station every twenty minutes.
Presenter: The money will be used to repair the roof of the village school. So come along, bring your friends, and come hungry!""",
[
 ln("The festival will last for ___ days this year.", "2|two", "“this year, for the first time, it will last for two days, Saturday and Sunday.”", "Năm nay lễ hội kéo dài 2 ngày."),
 ln("Place: the field behind the ___", "church", "“Everything takes place in the field behind the church.” Sân bóng là địa điểm năm ngoái.", "Địa điểm: cánh đồng phía sau nhà thờ."),
 ln("Children will race with an apple on a ___.", "spoon", "“the children will run with an apple on a spoon.”", "Trẻ em sẽ chạy thi với một quả táo đặt trên thìa."),
 ln("The first fifty visitors on Sunday will get a ___.", "tree", "“a local farmer will show you how to plant a tree. The first fifty visitors will be given one to take home.” one = a tree.", "Năm mươi khách đầu tiên ngày Chủ nhật sẽ được tặng một cây con."),
 ln("Free entry for children under ___", "10|ten", "“Children under ten don't have to pay.”", "Miễn phí vào cửa cho trẻ dưới 10 tuổi."),
 ln("The money will help to repair the school ___.", "roof", "“The money will be used to repair the roof of the village school.”", "Số tiền sẽ giúp sửa mái trường."),
], """• take place: diễn ra. • sack: bao tải. • entry: vé vào cửa. • narrow: hẹp.
Mẹo làm bài: đại từ one thay cho danh từ vừa nhắc, hãy tìm danh từ đó để điền.""")

build(16, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
