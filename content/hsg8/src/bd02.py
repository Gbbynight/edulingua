from kit8 import *

mcq = (
 mc(G, "Tuan ___ model planes since he was in Grade 3.", "has collected|collected|is collecting|collects", "since + quá khứ → hiện tại hoàn thành.", "since he was … → has collected.", ("Quá khứ đơn không đi với since.", "Tiếp diễn không đi với since.", "Hiện tại đơn không đi với since."), "Tuấn sưu tập mô hình máy bay từ hồi lớp 3."),
 mc(V, "My uncle is so ___ that everyone laughs when he tells a story.", "humorous|generous|sociable|serious", "humorous: hài hước.", "Mọi người cười → humorous.", ("generous: rộng lượng.", "sociable: hòa đồng.", "serious: nghiêm túc."), "Chú tôi hài hước đến mức ai cũng cười khi chú kể chuyện."),
 mc(G, "Do you mind if we ___ our bikes here?", "leave|to leave|leaving|left to", "Do you mind if + hiện tại đơn.", "Do you mind if we leave …?", ("Sau if cần động từ chia.", "Sau if cần động từ chia.", "Sai cấu trúc."), "Chúng tôi để xe đạp ở đây có phiền không?"),
 mc(G, "Her parents were ___ that she had won a place at the music school.", "delighted|delighting|delight|delightful", "be + tính từ -ed chỉ cảm xúc.", "Bố mẹ cảm thấy vui → delighted.", ("Không dùng dạng -ing cho cảm xúc.", "delight là danh từ/động từ.", "delightful: thú vị, dễ chịu (tính chất)."), "Bố mẹ bạn ấy rất vui vì con đỗ vào trường nhạc."),
 mc(G, "I really regret ___ my best friend's secret to the others.", "telling|to tell|told|tell", "regret + V-ing: tiếc đã làm.", "Chuyện đã xảy ra → telling.", ("regret to tell: tiếc phải báo.", "Cần V-ing.", "Cần V-ing."), "Tôi rất hối hận vì đã kể bí mật của bạn thân cho người khác."),
 mc(G, "The meeting will be held ___ the morning of 5 March.", "on|in|at|for", "on + buổi của một ngày cụ thể.", "on the morning of 5 March.", ("in the morning (không có ngày cụ thể).", "at + giờ.", "Sai giới từ."), "Cuộc họp diễn ra vào sáng ngày 5 tháng 3."),
 mc(G, "My father likes fishing, ___ my mother prefers gardening.", "while|during|because|unless", "while: trong khi (đối lập).", "Hai sở thích đối lập → while.", ("during + danh từ.", "Không chỉ lí do.", "unless: trừ khi."), "Bố tôi thích câu cá, còn mẹ tôi thích làm vườn."),
 mc(G, "Fifty kilometres ___ too far to cycle in one morning.", "is|are|were|have been", "Khoảng cách làm chủ ngữ → động từ số ít.", "Fifty kilometres is.", ("Khoảng cách coi là số ít.", "Khoảng cách coi là số ít.", "Khoảng cách coi là số ít."), "Năm mươi cây số là quá xa để đạp xe trong một buổi sáng."),
 mc(V, "If someone faints, don't ___ them with too many blankets.", "overheat|overeat|overtake|overlook", "overheat: làm quá nóng.", "Nhiều chăn → quá nóng.", ("overeat: ăn quá nhiều.", "overtake: vượt.", "overlook: bỏ sót."), "Nếu ai đó ngất, đừng đắp quá nhiều chăn làm họ quá nóng."),
 mc(C, "“I've passed my piano exam!” – “___”", "Well done!|Never mind!|Good luck!|That's too bad.", "Chúc mừng thành tích: Well done!", "Đỗ kì thi → Well done!", ("An ủi khi có chuyện buồn.", "Chúc trước khi thi.", "Dùng khi nghe tin buồn."), "“Mình đỗ kì thi piano rồi!” – “Giỏi quá!”"),
 """• have V3 since. • Do you mind if I + V. • delighted. • regret V-ing. • on the morning of. • while. • Khoảng cách, số tiền + động từ số ít.""")

verbs = (
 vb("A new swimming pool ___ (open) in our town next month.", "will be opened || is going to be opened || will open || is opening || is going to open || opens || is being opened", "Tương lai (bị động hoặc chủ động).", "next month → will be opened.", "Tháng tới một bể bơi mới sẽ được mở ở thị trấn."),
 vb("Hoa is tired of ___ (listen) to her brother's drum every evening.", "listening", "tired of + V-ing.", "of → listening.", "Hoa chán nghe tiếng trống của em trai mỗi tối."),
 vb("This is the second time my bike ___ (steal).", "has been stolen", "This is the second time + hiện tại hoàn thành, bị động.", "Xe bị lấy trộm → has been stolen.", "Đây là lần thứ hai xe đạp của tôi bị lấy trộm."),
 vb("Look at the sky! It ___ (snow) soon.", "is going to snow || 's going to snow", "Dự đoán có dấu hiệu → be going to.", "Look at the sky → is going to snow.", "Nhìn trời kìa! Sắp có tuyết rồi."),
 vb("While my mother ___ (cook) dinner last night, the lights went out.", "was cooking", "Hành động đang diễn ra trong quá khứ.", "While → was cooking.", "Tối qua khi mẹ tôi đang nấu cơm thì mất điện."),
 """• Tương lai bị động. • tired of V-ing. • This is the second time + hoàn thành. • be going to. • While + quá khứ tiếp diễn.""")

wfs = (
 fw("Marie Curie was one of the greatest ___ of all time. (SCIENCE)", "scientists", "science → scientist: nhà khoa học; số nhiều.", "one of the + danh từ số nhiều.", "Marie Curie là một trong những nhà khoa học vĩ đại nhất.", ["scientist|ˈsaɪəntɪst|nhà khoa học"]),
 fw("There were over fifty ___ in the singing competition. (CONTEST)", "contestants", "contest → contestant: thí sinh.", "fifty + danh từ số nhiều.", "Có hơn năm mươi thí sinh trong cuộc thi hát.", ["contestant|kənˈtestənt|thí sinh"]),
 fw("Nobody could explain Phong's ___ from school. (ABSENT)", "absence", "absent → absence: sự vắng mặt.", "Phong's + danh từ.", "Không ai giải thích được việc Phong vắng học.", ["absence|ˈæbsəns|sự vắng mặt"]),
 fw("He lost his job because of his ___. (LAZY)", "laziness", "lazy → laziness: sự lười biếng.", "his + danh từ.", "Anh ta mất việc vì lười biếng.", ["laziness|ˈleɪzinəs|sự lười biếng"]),
 fw("The film was so ___ that we fell asleep. (INTEREST)", "uninteresting", "interest → uninteresting: không thú vị.", "Buồn ngủ → nghĩa phủ định.", "Phim chán đến mức chúng tôi ngủ quên.", ["uninteresting|ʌnˈɪntrəstɪŋ|không thú vị"]),
 """• scientist. • contestant. • absence. • laziness. • uninteresting.""")

errors = (
 fix("Could you tell me how many rooms [are there] in the hotel?", "there are", "Câu hỏi gián tiếp không đảo ngữ.", "are there → there are.", "Bạn cho tôi biết khách sạn có bao nhiêu phòng?"),
 fix("There is no point in [argue] with him.", "arguing", "There is no point in + V-ing.", "argue → arguing.", "Tranh cãi với anh ta chẳng ích gì."),
 fix("The soup was so salty [as] I couldn't finish it.", "that", "so … that: quá … đến nỗi.", "as → that.", "Canh mặn đến mức tôi không ăn hết được."),
 fix("Nam speaks English [good] than his brother.", "better", "speak + trạng từ so sánh hơn better.", "good → better.", "Nam nói tiếng Anh giỏi hơn anh trai."),
 fix("In the past, books were [writing] by hand.", "written", "Bị động: were + V3.", "writing → written.", "Ngày xưa sách được chép bằng tay."),
 """• Câu hỏi gián tiếp. • no point in V-ing. • so … that. • better. • were written.""")

preps = (
 pp("These shoes are not suitable ___ long walks.", "for", "suitable for.", "suitable + for.", "Đôi giày này không hợp để đi bộ đường dài."),
 pp("Lead in the air can be harmful ___ children.", "to|for", "harmful to: có hại cho.", "harmful + to.", "Chì trong không khí có thể gây hại cho trẻ em."),
 pp("My cousin writes ___ a sports magazine.", "for", "write for: viết bài cho (báo).", "writes for a magazine.", "Anh họ tôi viết bài cho một tạp chí thể thao."),
 pp("Can anyone help me ___ this broken printer?", "with", "help sb with sth.", "help me with.", "Có ai giúp tôi cái máy in hỏng này không?"),
 pp("She was introduced ___ the new manager yesterday.", "to|by", "introduce sb to sb.", "introduced to the manager.", "Hôm qua cô ấy được giới thiệu với quản lí mới."),
 """• suitable for. • harmful to. • write for. • help sb with. • introduce to.""")

cl = ("""Clean air is something most of us never think about until it disappears. In December 1952 a thick fog covered London for five days. The weather was very cold, so people {1} more coal than usual in their homes, and the smoke could not escape.

Drivers left their cars in the street because they could not see the road. Inside a theatre a show had to be stopped because the audience could no longer see the {2}. Hospitals were full of people who had difficulty {3}, and thousands of them died.

At first the government said that the fog was only bad weather. However, doctors were able to {4} that the smoke was the real killer. Four years later a new law was passed. It told families in cities to use cleaner fuels {5} coal. Today London still has traffic problems, but nobody has to feel their way home along the walls any more.""", [
 ("burned|cooked|melted|warmed", "burn coal: đốt than.", "burned more coal.", ("cook: nấu.", "melt: làm chảy.", "warm: làm ấm.")),
 ("stage|scene|platform|scenery", "stage: sân khấu.", "Khán giả không thấy sân khấu.", ("scene: cảnh.", "platform: sân ga.", "scenery: phong cảnh.")),
 ("breathing|to breathe|breath|breathe", "have difficulty + V-ing.", "difficulty breathing.", ("Cần V-ing.", "breath là danh từ.", "Cần V-ing.")),
 ("prove|agree|refuse|invite", "prove that: chứng minh rằng.", "Bác sĩ chứng minh.", ("agree: đồng ý, trái ý với However.", "refuse + to V.", "invite: mời.")),
 ("instead of|because of|in spite of|according to", "instead of: thay vì.", "nhiên liệu sạch thay cho than.", ("Chỉ lí do.", "Chỉ nhượng bộ.", "Theo như.")),
], """• burn coal. • stage. • difficulty V-ing. • prove that. • instead of.""",
"""Không khí sạch là thứ phần lớn chúng ta không nghĩ tới cho đến khi nó biến mất. Tháng 12 năm 1952, sương mù dày bao phủ London suốt năm ngày. Trời rất lạnh nên người dân {1} đốt nhiều than hơn bình thường trong nhà, và khói không thoát ra được.

Tài xế bỏ xe giữa đường vì không nhìn thấy lối đi. Trong một nhà hát, buổi diễn phải dừng vì khán giả không còn thấy {2} sân khấu. Các bệnh viện đầy người {3} khó thở, và hàng nghìn người đã chết.

Lúc đầu chính phủ nói sương mù chỉ do thời tiết xấu. Tuy nhiên, các bác sĩ đã có thể {4} chứng minh rằng khói mới là kẻ giết người thật sự. Bốn năm sau một đạo luật mới được thông qua. Luật yêu cầu các gia đình ở thành phố dùng nhiên liệu sạch hơn {5} thay cho than. Ngày nay London vẫn có vấn đề giao thông, nhưng không ai còn phải lần theo tường để về nhà nữa.""")

reading = ("""Six hundred years ago, a book in Europe cost as much as a small farm. Each one was copied by hand, often by monks who worked in cold rooms with only a candle. A long book could take one man two years. No wonder that books in some libraries were chained to the desks!

Then a German goldsmith called Johannes Gutenberg had an idea. He made hundreds of small metal letters that could be put together to form a page, covered with ink and pressed onto paper. When the page was finished, the letters could be taken apart and used again. Around 1455 he printed about 180 copies of the Bible in about the time that a monk needed for two or three.

Not everybody was pleased. Some rich people thought that printed books looked cheap and refused to have them in their houses. Copyists were afraid of losing their jobs. Gutenberg himself did not become rich; he had borrowed a lot of money, and the man who had lent it took his machines.

But the idea could not be stopped. Fifty years later there were printers in more than two hundred European towns, and millions of books had been made. For the first time a shopkeeper's child could own a story.""", [
 ask("Why were some books chained to desks?", "They were very valuable.|They were too heavy.|They were dangerous.|They belonged to farmers.", "Nối câu đầu với câu cuối đoạn 1.", "a book cost as much as a small farm.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài chỉ so giá sách với trang trại."), "Vì sao có sách bị xích vào bàn? – Vì rất quý."),
 ask("What was special about Gutenberg's letters?", "They could be used many times.|They were made of gold.|They were written by monks.|They needed no ink.", "Đọc đoạn 2.", "the letters could be taken apart and used again.", ("Chúng làm bằng kim loại; ông là thợ kim hoàn.", "Thầy tu chép sách bằng tay.", "covered with ink."), "Bộ chữ của Gutenberg có gì đặc biệt? – Dùng lại được nhiều lần."),
 ask("Who was worried about the new machine?", "People who copied books|People who sold paper|Shopkeepers' children|Farmers", "Đọc đoạn 3.", "Copyists were afraid of losing their jobs.", ("Bài không nhắc tới.", "Họ được lợi.", "Bài không nói vậy."), "Ai lo lắng về máy mới? – Người chép sách."),
 ask("What happened to Gutenberg in the end?", "He lost his machines.|He became very rich.|He burned his books.|He moved to another country.", "Đọc đoạn 3.", "the man who had lent it took his machines.", ("did not become rich.", "Bài không nói vậy.", "Bài không nói vậy."), "Cuối cùng Gutenberg ra sao? – Mất máy in."),
 ask("What is the main idea of the passage?", "How printing made books common|How monks lived long ago|How to make metal letters|Why the Bible is popular", "Chọn ý bao trùm cả bài.", "Từ sách đắt, chép tay đến hàng triệu cuốn sách in.", ("Chỉ ở đoạn 1.", "Chỉ là chi tiết.", "Chỉ là ví dụ."), "Ý chính của bài? – Nghề in làm sách trở nên phổ biến."),
], """Bài đọc về lịch sử nghề in: chú ý ai được lợi, ai lo lắng.""",
"""Sáu trăm năm trước, một cuốn sách ở châu Âu đắt bằng một trang trại nhỏ. Mỗi cuốn đều chép tay, thường do các thầy tu làm trong phòng lạnh chỉ với một ngọn nến. Một cuốn dài có thể mất hai năm của một người. Chẳng trách sách ở một số thư viện bị xích vào bàn!

Rồi một thợ kim hoàn người Đức tên Johannes Gutenberg nảy ra ý tưởng. Ông làm hàng trăm chữ kim loại nhỏ có thể ghép thành trang, phủ mực và ép lên giấy. Xong trang đó, các chữ được tháo ra và dùng lại. Khoảng năm 1455, ông in chừng 180 bản Kinh Thánh trong khoảng thời gian một thầy tu cần để chép hai, ba cuốn.

Không phải ai cũng vui. Một số người giàu cho rằng sách in trông rẻ tiền và không chịu để trong nhà. Người chép sách sợ mất việc. Bản thân Gutenberg không giàu lên; ông đã vay nhiều tiền, và người cho vay lấy mất máy của ông.

Nhưng ý tưởng ấy không thể bị ngăn lại. Năm mươi năm sau, hơn hai trăm thị trấn châu Âu có thợ in, và hàng triệu cuốn sách đã ra đời. Lần đầu tiên con của một chủ tiệm có thể sở hữu một cuốn truyện.""")

rws = (
 rw("People say that seven is a lucky number.", "Seven", "is said to be a lucky number", "S + be said + to V.", "People say → is said to be.", "Người ta nói số bảy là số may mắn."),
 rw("“How many books are there in your bag, Mai?” I asked.", "I asked Mai", "how many books there were in her bag || how many books were in her bag", "Câu hỏi gián tiếp: lùi thì, không đảo ngữ.", "are there → there were; your → her.", "Tôi hỏi Mai có bao nhiêu quyển sách trong cặp."),
 rw("Nobody introduced me to the other guests.", "I", "{was not|wasn't} introduced to the other guests || was not introduced to the other guests by {anyone|anybody} || wasn't introduced to the other guests by {anyone|anybody}", "Bị động quá khứ đơn phủ định.", "Nobody introduced → wasn't introduced.", "Tôi không được giới thiệu với các vị khách khác."),
 rw("The water was so dirty that the children couldn't swim in it.", "The water was too", "dirty for the children to swim in", "too + adj + for sb + to V.", "so … couldn't → too … to; bỏ it.", "Nước quá bẩn, bọn trẻ không bơi được."),
 rw("It is useless to phone him now.", "There is no point", "{in phoning|phoning} him now", "There is no point in V-ing.", "useless → no point in.", "Giờ gọi cho anh ấy cũng vô ích."),
 """• be said to be. • Câu hỏi gián tiếp. • wasn't introduced. • too … for sb to V. • no point in V-ing.""")

cues = (
 cu("My grandmother / used / tell / us / folk tales / bedtime.", "My grandmother used to tell us folk tales at bedtime", "used to V; at bedtime.", "used to tell … at bedtime.", "Bà tôi từng kể chuyện cổ tích cho chúng tôi trước giờ ngủ."),
 cu("The Hung King Temple Festival / hold / Phu Tho / every year.", "The Hung King Temple Festival is held in Phu Tho every year", "Bị động hiện tại đơn.", "is held in.", "Lễ hội Đền Hùng được tổ chức ở Phú Thọ hằng năm."),
 cu("It / take / us / two hours / climb / the top / the hill / yesterday.", "It took us two hours to climb to the top of the hill yesterday", "It took sb + thời gian + to V.", "took us … to climb.", "Hôm qua chúng tôi mất hai tiếng để leo lên đỉnh đồi."),
 cu("Smoking / be / bad / your health / and / the people / around you.", "Smoking is bad for your health and {for |}the people around you", "bad for.", "is bad for.", "Hút thuốc có hại cho sức khỏe của bạn và những người xung quanh."),
 cu("If / I / be / you, / I / not / buy / that expensive phone.", "If I {were|was} you, I {would not|wouldn't} buy that expensive phone", "Điều kiện loại 2: lời khuyên.", "If I were you, I wouldn't.", "Nếu là bạn, mình sẽ không mua chiếc điện thoại đắt tiền đó."),
 """• used to V. • is held. • It took sb … to V. • bad for. • If I were you.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
