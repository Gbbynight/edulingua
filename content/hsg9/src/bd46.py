from kit9 import *

mcq = ([
 mc(G, "No sooner ___ the tent up than it started to blow.", "had we put|we had put|did we put|we put", "No sooner had S V3 than …: vừa mới … thì.", "→ had we put.", ("Thiếu đảo ngữ.", "Cần quá khứ hoàn thành.", "Thiếu đảo ngữ."), "Chúng tôi vừa dựng lều xong thì trời nổi gió."),
 mc(G, "She was wearing a ___ coat.", "beautiful long green Italian|green beautiful long Italian|long Italian beautiful green|beautiful Italian green long", "Trật tự: ý kiến – kích thước – màu – nguồn gốc.", "beautiful → long → green → Italian.", ("Màu đứng trước ý kiến là sai.", "Nguồn gốc phải đứng gần danh từ nhất.", "Nguồn gốc đứng sau màu và kích thước."), "Cô ấy mặc một chiếc áo khoác Ý dài màu xanh lá rất đẹp."),
 mc(G, "Tired ___ he was, he stayed up to finish the story.", "as|so|although|even", "Adj + as + S + be: mặc dù.", "→ Tired as he was.", ("Không dùng so.", "although đứng đầu mệnh đề, không đứng sau tính từ.", "even không nối mệnh đề."), "Dù mệt, anh ấy vẫn thức để đọc hết câu chuyện."),
 mc(G, "___ nobody was hurt in the crash is a miracle.", "That|What|Which|It", "Mệnh đề danh ngữ That + S + V làm chủ ngữ.", "Mệnh đề sau đầy đủ → That.", ("What cần đóng vai trò trong mệnh đề.", "Which không hợp.", "It không mở đầu mệnh đề danh ngữ."), "Việc không ai bị thương trong vụ va chạm là một phép màu."),
 mc(G, "I bought six eggs, and ___ were broken.", "all of them|all them|them all|all of which", "all of them were …: tất cả chúng đều.", "Có and → all of them.", ("Thiếu of.", "them all không làm chủ ngữ.", "Đã có and thì không dùng which."), "Tôi mua sáu quả trứng, và tất cả đều vỡ."),
 mc(G, "I left by the back door to avoid ___ the children.", "waking|to wake|wake|being waken", "avoid + V-ing.", "→ avoid waking.", ("avoid không đi với to V.", "avoid không đi với V nguyên mẫu.", "Sai dạng và sai nghĩa."), "Tôi ra bằng cửa sau để khỏi đánh thức bọn trẻ."),
 mc(V, "My wool sweater ___ in the wash. Now it fits my sister's doll.", "shrank|reduced|fell|lessened", "shrink – shrank: co lại.", "Vừa với búp bê → co lại.", ("reduce: giảm, không dùng cho vải.", "fall: rơi.", "lessen: giảm bớt (mức độ)."), "Chiếc áo len của tôi bị co khi giặt. Giờ nó vừa với búp bê của em gái."),
 mc(V, "Eat what you like, but in ___.", "moderation|measure|limit|control", "in moderation: có chừng mực.", "→ in moderation.", ("Không nói in measure theo nghĩa này.", "within limits.", "in control: nắm quyền kiểm soát."), "Thích gì cứ ăn, nhưng có chừng mực."),
 mc(V, "This letter is ___. Nobody but the manager may read it.", "confidential|confident|confiding|secretive", "confidential: bí mật.", "Chỉ người quản lí được đọc → confidential.", ("confident: tự tin.", "confiding: hay tin người.", "secretive: hay giấu giếm (người)."), "Bức thư này là thư mật. Ngoài giám đốc ra không ai được đọc."),
 mc(V, "It took the firemen six hours to put the fire ___.", "out|off|down|away", "put out: dập tắt.", "put the fire out.", ("put off: hoãn.", "put down: đặt xuống.", "put away: cất đi."), "Lính cứu hỏa mất sáu tiếng mới dập tắt được đám cháy."),
 mc(V, "At eighteen she got a job and became ___ of her parents.", "independent|dependent|free|separate", "independent of: độc lập với, không phụ thuộc.", "+ of her parents → independent.", ("dependent on: phụ thuộc vào.", "free of: thoát khỏi điều khó chịu.", "separate from."), "Mười tám tuổi, cô có việc làm và không còn phụ thuộc bố mẹ."),
 mc(C, "“Would you like some more rice?” – “___”", "No, thanks. I'm full.|No, I wouldn't mind.|Yes, I do like.|Never mind.", "Từ chối lời mời ăn thêm: No, thanks.", "→ No, thanks. I'm full.", ("I wouldn't mind nghĩa là cũng muốn, mâu thuẫn với No.", "Sai ngữ pháp.", "Never mind: không sao đâu."), "“Bạn ăn thêm cơm nhé?” – “Không, cảm ơn. Mình no rồi.”"),
], """• No sooner had … than. • Trật tự tính từ. • Tired as he was. • That + mệnh đề làm chủ ngữ. • all of them. • avoid V-ing. • shrink; in moderation; confidential; put out; independent of; No, thanks.""")

wfs = ([
 fw("Scientists went to the lake to look into the ___ death of the fish. (EXPLAIN)", "unexplained|inexplicable", "explain → unexplained: chưa giải thích được.", "Trước death cần tính từ; đi tìm hiểu → chưa rõ nguyên nhân.", "Các nhà khoa học tới hồ để tìm hiểu cái chết chưa rõ nguyên nhân của đàn cá.", ["unexplained|ˌʌnɪkˈspleɪnd|chưa giải thích được"]),
 fw("The waiter was very ___ about the hair in my soup. (APOLOGY)", "apologetic", "apology → apologetic: tỏ ra hối lỗi.", "was very + tính từ.", "Người phục vụ rất áy náy vì sợi tóc trong bát xúp của tôi.", ["apologetic|əˌpɒləˈdʒetɪk|tỏ ra hối lỗi"]),
 fw("Everybody has strengths and ___. (WEAK)", "weaknesses", "weak → weakness → weaknesses: điểm yếu.", "strengths and … → danh từ số nhiều.", "Ai cũng có điểm mạnh và điểm yếu.", ["weakness|ˈwiːknəs|điểm yếu"]),
 fw("The ___ of this machine was only sixteen when she built it. (INVENT)", "inventor", "invent → inventor: nhà phát minh.", "The … of → danh từ chỉ người.", "Người phát minh ra chiếc máy này chế tạo nó khi mới mười sáu tuổi.", ["inventor|ɪnˈventə|nhà phát minh"]),
 fw("After losing the match, the players were ___ sad. (UNDERSTAND)", "understandably", "understand → understandable → understandably: dễ hiểu là.", "Bổ nghĩa cho sad → trạng từ.", "Sau khi thua trận, dễ hiểu là các cầu thủ đều buồn.", ["understandably|ˌʌndəˈstændəbli|dễ hiểu là"]),
 fw("White shoes are ___ in the rainy season. (PRACTICE)", "impractical", "practice → practical → impractical: không thực tế.", "are + tính từ; mùa mưa → nghĩa phủ định.", "Đi giày trắng vào mùa mưa thì không thực tế.", ["impractical|ɪmˈpræktɪkl|không thực tế"]),
 fw("Dr Nga received a prize for her ___ work with sick children. (STAND)", "outstanding", "stand → outstanding: xuất sắc.", "Trước work cần tính từ.", "Bác sĩ Nga được nhận giải vì những đóng góp xuất sắc cho trẻ em bị bệnh.", ["outstanding|aʊtˈstændɪŋ|xuất sắc"]),
 fw("He had a strict ___, with no television and no sweets. (BRING)", "upbringing", "bring up → upbringing: sự nuôi dạy.", "a strict + danh từ.", "Anh ấy được nuôi dạy nghiêm khắc, không ti vi, không kẹo.", ["upbringing|ˈʌpbrɪŋɪŋ|sự nuôi dạy"]),
], """• unexplained, apologetic, impractical, outstanding. • weaknesses, inventor, upbringing. • understandably.""")

errors = ([
 fix("Write your name as [neat] as possible at the top of the page.", "neatly", "Bổ nghĩa cho Write → trạng từ.", "→ as neatly as possible.", "Hãy viết tên thật cẩn thận ở đầu trang."),
 fix("Each boy has to bring [their] own lunch and his own water bottle.", "his", "Each boy: số ít, và phía sau đã dùng his.", "→ his own lunch.", "Mỗi bạn nam phải tự mang bữa trưa và chai nước của mình."),
 fix("The teacher, along with ten students, [are] planting trees behind the school.", "is", "S1, along with S2: động từ chia theo S1.", "The teacher → is.", "Cô giáo cùng mười học sinh đang trồng cây sau trường."),
 fix("The weather has a great influence [to] how we feel.", "on|upon", "influence on: ảnh hưởng tới.", "→ influence on.", "Thời tiết ảnh hưởng lớn tới cảm xúc của chúng ta."),
 fix("There was hardly [no] milk left in the bottle.", "any", "hardly đã phủ định → any.", "→ hardly any milk.", "Trong chai hầu như không còn sữa."),
], """• as neatly as possible. • each boy … his. • along with: V theo chủ ngữ đầu. • influence on. • hardly any.""")

preps = ([
 pp("I can't figure ___ how this machine works.", "out", "figure out: hiểu ra.", "→ figure out.", "Tôi không hiểu nổi cái máy này hoạt động thế nào."),
 pp("Is there any possibility ___ changing my ticket?", "of", "possibility of V-ing: khả năng.", "→ possibility of.", "Có thể đổi vé của tôi được không?"),
 pp("She has a good command ___ French.", "of", "a good command of: thông thạo.", "→ command of French.", "Cô ấy thông thạo tiếng Pháp."),
 pp("I feel a bit ___ the weather, so I'm going to stay in bed.", "under", "under the weather: không khỏe.", "Thành ngữ → under.", "Tôi thấy hơi mệt nên sẽ nằm nghỉ."),
 pp("___ my knowledge, nobody has ever lived in that house.", "To", "to my knowledge: theo tôi biết.", "→ To my knowledge.", "Theo tôi biết thì chưa từng có ai sống trong ngôi nhà đó."),
], """• figure out; possibility of; a good command of; under the weather; to my knowledge.""")

cl = ("Đọc bài về trò ném đá lướt trên mặt nước và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Give a child a flat stone and a quiet lake, and you will not need {1} else for an hour. People have been throwing stones across water for as long as anybody can remember. Hardly anyone does it {2}, but nearly everyone believes that they are getting better.

A good stone is flat, round and about as {3} as an egg. You must throw it low and make it spin, {4} it will fall over and sink. Some French scientists once built a machine that threw metal discs at a pool of water. They found that the best results came when the disc met the water at {5} angle of about twenty degrees.

The world record sounds impossible. In 2013 an American, Kurt Steiner, threw a stone that jumped eighty-eight {6} before it went down. It was filmed, and people had to watch the film very slowly in order to {7} the jumps.

My own record is seven. My grandfather, who is eighty, can still do twelve, and he likes to tell me so. “It isn't about strength,” he says. “It's about choosing the right stone.” Then he puts his hand in his pocket and takes out one that he has been {8} since the last time we came.""",
[
 ("anything|something|nothing|everything", "Câu phủ định: not need anything else.", "will not need → anything.", ("something dùng trong câu khẳng định.", "Hai lần phủ định.", "Không hợp nghĩa: không cần mọi thứ khác.")),
 ("well|good|nice|goodness", "Bổ nghĩa cho động từ does → trạng từ well.", "→ does it well.", ("good là tính từ.", "nice là tính từ.", "goodness là danh từ.")),
 ("heavy|weight|weigh|heavily", "as + tính từ + as.", "→ as heavy as an egg.", ("Danh từ.", "Động từ.", "Trạng từ.")),
 ("or|so|and|unless", "Mệnh lệnh/must …, or …: nếu không thì.", "→ or it will fall over.", ("so: vì vậy, ngược nghĩa.", "and: ngược nghĩa.", "unless: trừ khi, ngược nghĩa.")),
 ("an|a|the|some", "an + âm nguyên âm: an angle.", "angle bắt đầu bằng nguyên âm → an.", ("a đứng trước phụ âm.", "at an angle of: cụm cố định dùng an.", "Không dùng some với danh từ số ít này.")),
 ("times|time|turns|once", "số + times: … lần.", "→ eighty-eight times.", ("Cần số nhiều.", "turn: lượt, không dùng với jump như vậy.", "once: một lần.")),
 ("count|account|number of|amount", "count: đếm.", "Xem thật chậm để đếm → count.", ("account for: giải thích.", "Danh từ, sau to cần động từ.", "amount to: lên tới.")),
 ("saving|spending|wasting|storing up of", "save: để dành.", "Có sẵn hòn đá từ lần trước → saving.", ("spend: tiêu.", "waste: lãng phí.", "Sai cấu trúc.")),
],
"""• not … anything else; do it well; as heavy as; must …, or …; at an angle of; eighty-eight times; count; save.""",
"""{1}Hãy đưa cho một đứa trẻ hòn đá dẹt và một mặt hồ lặng, và bạn sẽ chẳng cần gì khác trong suốt một tiếng. Từ xa xưa con người đã ném đá lướt trên mặt nước. {2}Hầu như chẳng ai ném giỏi, nhưng gần như ai cũng tin là mình đang khá lên.

{3}Một hòn đá tốt thì dẹt, tròn và nặng chừng một quả trứng. {4}Bạn phải ném thấp và làm cho nó xoay, nếu không nó sẽ lật và chìm. Có lần, một số nhà khoa học Pháp chế tạo một chiếc máy ném những chiếc đĩa kim loại vào bể nước. {5}Họ phát hiện kết quả tốt nhất là khi đĩa chạm mặt nước ở góc khoảng hai mươi độ.

Kỉ lục thế giới nghe như không thể có thật. {6}Năm 2013, một người Mỹ tên là Kurt Steiner ném một hòn đá nảy tám mươi tám lần rồi mới chìm. {7}Cú ném được quay phim, và người ta phải xem phim thật chậm để đếm số lần nảy.

Kỉ lục của tôi là bảy. Ông tôi, tám mươi tuổi, vẫn ném được mười hai, và ông thích nhắc tôi điều đó. “Không phải ở sức mạnh,” ông nói. “Mà là chọn đúng hòn đá.” {8}Rồi ông thò tay vào túi và lấy ra một hòn mà ông đã để dành từ lần trước chúng tôi tới.""")

reading = ("Đọc bài về một hũ men bánh mì và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""The oldest member of our family lives in a glass jar at the back of the fridge. It is grey, it smells slightly of apples, and my aunt feeds it twice a week. If you ask her, she will tell you that it is forty-three years old, and that it was a wedding present.

It is a sourdough starter, which is only flour and water with a great many tiny living things in it. They were in the flour from the beginning. Give them food and a warm corner, and they fill the mixture with bubbles of gas. That gas is what makes bread rise. Before people could buy yeast in packets, almost all bread was made in this way, and the starter was simply passed from one kitchen to another.

The rule is easy to understand and hard to follow. Each time you bake, you use some of the starter and keep the rest, and you must feed what you have kept. Forget it for a day or two and it will forgive you. Forget it for a few months and it may not. My aunt has taken hers on holiday. She once made my uncle turn the car round on the way to the airport because he had left it on the kitchen table, next to the passports.

When I moved to the city last year, she gave me half of it in an old jam jar. I promised to look after it. For three weeks I was a perfect parent. Then the exams began. One evening in June I found the jar behind some old lemons, and what was inside was black. I felt terrible. It had lived for longer than I had, and I had killed it in one term.

I telephoned my aunt to confess. There was a silence. "How long did yours last?" she asked. I told her. "Not bad," she said. "Mine died in the second week. The one in my fridge is my sister's. I've never told anybody.\"""",
[
 ask("What do we learn about the starter in paragraph 1?", "It needs regular care.|It was bought last year.|It is kept in the oven.|It tastes of apples.", "Tìm ý: “my aunt feeds it twice a week”.", "Phải cho ăn hai lần mỗi tuần.", ("Bà nói nó đã bốn mươi ba tuổi.", "Nó nằm trong tủ lạnh.", "Bài nói smells, không nói tastes."), "Đoạn 1 cho biết gì về hũ men? – Nó cần được chăm sóc đều đặn."),
 ask("What makes sourdough bread rise?", "Gas made by tiny living things|Yeast from a packet|Very hot water|Apples in the flour", "Tìm ý: “They fill the mixture with bubbles of gas.”", "Sinh vật tí hon tạo ra khí.", ("Men gói xuất hiện về sau.", "Bài không nhắc tới nước nóng.", "Chỉ có mùi giống táo."), "Điều gì làm bánh mì men tự nhiên nở? – Khí do các sinh vật tí hon tạo ra."),
 ask("Why does the writer mention the airport?", "To show how much the starter means to the aunt|To show that the uncle hates bread|To explain where the starter came from|To say that starters are not allowed on planes", "Mục đích ví dụ: dì bắt quay xe lại vì hũ men.", "Dì quý hũ men tới mức quay xe về lấy.", ("Chú chỉ để quên.", "Nó là quà cưới.", "Bài không nói vậy."), "Vì sao tác giả nhắc tới sân bay? – Để cho thấy dì quý hũ men thế nào."),
 ask("What happened to the writer's half?", "It died because it was not fed.|It was given back to the aunt.|It was eaten with lemons.|It was broken on the journey.", "Suy luận: kì thi bắt đầu, bạn quên cho ăn, nó đen lại.", "Bạn ấy bận thi và quên chăm sóc.", ("Bạn chỉ gọi điện cho dì.", "Hũ nằm sau mấy quả chanh.", "Bài không nói vậy."), "Chuyện gì xảy ra với phần men của người viết? – Nó chết vì không được cho ăn."),
 ask("What is the aunt's secret?", "Her own starter died long ago.|She has never baked bread.|She bought her bread in a shop.|She was angry with her sister.", "Tìm ý: “Mine died in the second week. The one in my fridge is my sister's.”", "Hũ hiện nay là của chị gái dì.", ("Dì vẫn làm bánh.", "Bài không nói vậy.", "Bài không nói vậy."), "Bí mật của dì là gì? – Hũ men của dì đã chết từ lâu."),
], """• jar: hũ, lọ. • starter: men cái. • flour: bột mì. • bubble: bong bóng. • yeast: men nở. • forgive: tha thứ. • confess: thú nhận.
Mẹo làm bài: câu hỏi “Why does the writer mention …?” hỏi mục đích của ví dụ; hãy tìm ý chung mà ví dụ đó minh họa.""",
"""Thành viên già nhất trong gia đình tôi sống trong một chiếc hũ thủy tinh ở góc trong tủ lạnh. Nó màu xám, thoang thoảng mùi táo, và dì tôi cho nó ăn mỗi tuần hai lần. Nếu bạn hỏi, dì sẽ nói rằng nó bốn mươi ba tuổi, và là một món quà cưới.

Đó là men cái làm bánh mì, chỉ gồm bột mì và nước, cùng vô số sinh vật tí hon. Chúng vốn đã ở trong bột từ đầu. Cho chúng thức ăn và một góc ấm, chúng sẽ làm hỗn hợp đầy bọt khí. Chính khí đó làm bánh mì nở. Trước khi người ta mua được men nở đóng gói, gần như mọi loại bánh mì đều được làm theo cách này, và men cái cứ thế được truyền từ bếp này sang bếp khác.

Quy tắc thì dễ hiểu mà khó theo. Mỗi lần làm bánh, bạn dùng một phần men và giữ lại phần kia, và bạn phải cho phần giữ lại ăn. Quên một hai ngày, nó sẽ tha thứ cho bạn. Quên vài tháng thì có thể không. Dì tôi từng mang men đi nghỉ mát. Có lần, trên đường ra sân bay, dì bắt chú quay xe lại vì chú để quên nó trên bàn bếp, cạnh mấy quyển hộ chiếu.

Năm ngoái, khi tôi chuyển lên thành phố, dì cho tôi một nửa, đựng trong một lọ mứt cũ. Tôi hứa sẽ chăm sóc nó. Suốt ba tuần, tôi là một phụ huynh hoàn hảo. Rồi kì thi bắt đầu. Một tối tháng Sáu, tôi tìm thấy chiếc lọ sau mấy quả chanh cũ, và thứ bên trong đã đen sì. Tôi thấy rất tệ. Nó đã sống lâu hơn tôi, vậy mà tôi làm nó chết chỉ trong một học kì.

Tôi gọi điện cho dì để thú nhận. Đầu dây im lặng. "Của cháu sống được bao lâu?" dì hỏi. Tôi kể. "Không tệ," dì nói. "Của dì chết ngay tuần thứ hai. Cái trong tủ lạnh nhà dì là của chị gái dì đấy. Dì chưa từng kể với ai.\"""")

op = ("Đọc bài về chứng nấc cụt và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Everybody gets hiccups from time {1} time, and everybody has a favourite way to stop them. My father drinks a glass of water without breathing. My aunt stands on {2} leg. My sister believes in fear, so she hides behind doors and jumps {3} at people.

For most of us, hiccups go away {4} a few minutes, whatever we do. Charles Osborne, an American farmer, was not so lucky. His began in 1922, and they did not stop {5} 1990. That is sixty-eight years! He still led an ordinary life. He married and {6} eight children.

I thought of him last Monday, {7} I got hiccups in the middle of a maths test. The whole class was laughing. My teacher walked slowly to my desk, looked at my paper and said, “You have missed the second page.” I turned it {8}. There were five more questions, and only three minutes left. My hiccups stopped at once.""",
[
 ("to", "from time to time: thỉnh thoảng.", "Cụm cố định → to."),
 ("one", "stand on one leg: đứng một chân.", "→ on one leg."),
 ("out", "jump out at somebody: nhảy xổ ra.", "Nấp sau cửa rồi nhảy ra → out."),
 ("in|after|within", "in a few minutes: sau vài phút.", "→ in a few minutes."),
 ("until|till", "not … until: mãi đến.", "1922 đến 1990 → until."),
 ("had|raised", "have children: có con.", "→ had eight children."),
 ("when|because|as|since", "Mệnh đề chỉ thời gian: lúc tôi bị nấc.", "last Monday, when."),
 ("over", "turn over: lật trang.", "→ turned it over."),
],
"""• from time to time; on one leg; jump out at; in a few minutes; not … until; have children; when; turn over.""",
"""{1}Ai thỉnh thoảng cũng bị nấc, và ai cũng có cách chữa ưa thích của mình. Bố tôi uống một cốc nước mà không thở. {2}Dì tôi đứng một chân. {3}Chị tôi tin vào nỗi sợ, nên chị nấp sau cánh cửa rồi nhảy xổ ra trước mặt người ta.

{4}Với hầu hết chúng ta, cơn nấc tự hết sau vài phút, dù ta có làm gì. Charles Osborne, một nông dân Mỹ, thì không may như vậy. {5}Cơn nấc của ông bắt đầu năm 1922 và mãi đến năm 1990 mới dừng. Tức là sáu mươi tám năm! Ông vẫn sống một cuộc đời bình thường. {6}Ông lấy vợ và có tám người con.

{7}Tôi nhớ tới ông vào thứ Hai tuần trước, khi tôi bị nấc giữa giờ kiểm tra toán. Cả lớp cười. Thầy giáo chậm rãi bước tới bàn tôi, nhìn bài của tôi và nói: “Em làm sót trang hai rồi.” {8}Tôi lật tờ giấy. Còn năm câu nữa mà chỉ còn ba phút. Tôi hết nấc ngay lập tức.""")

rws = ([
 re_("People believe that the ring was found in a river. → The ring is believed ___ in a river.", ["to have been found"], "is believed + to have been V3.", "was found → to have been found.", "Người ta tin rằng chiếc nhẫn được tìm thấy dưới sông."),
 re_("Nam drives very carefully. → Nam is such ___ that everybody feels safe with him.", ["a careful driver"], "such + a + adj + N + that.", "drives carefully → a careful driver.", "Nam là người lái xe cẩn thận đến mức ai cũng thấy an toàn."),
 re_("The wind was so strong that we had to crawl. → So ___ that we had to crawl.", ["strong was the wind"], "So + adj + be + S + that.", "→ strong was the wind.", "Gió mạnh đến mức chúng tôi phải bò."),
 re_("The guard made us take off our shoes. → We were made ___ our shoes.", ["to take off"], "Bị động: be made to V.", "→ to take off.", "Chúng tôi bị người bảo vệ bắt cởi giày."),
 re_("Can you lend me your ladder? → Would you mind ___ your ladder?", ["lending me"], "Would you mind + V-ing?", "→ lending me.", "Bạn cho tôi mượn cái thang được không?"),
 re_("We couldn't sleep because of the heat. → The heat made it ___ to sleep.", ["impossible for us", "impossible", "difficult", "hard", "very difficult", "very hard", "too hot for us", "difficult for us", "hard for us"], "make it impossible for somebody to V.", "→ impossible for us.", "Cái nóng khiến chúng tôi không ngủ được."),
], """• is believed to have been V3. • such a careful driver that. • So strong was …. • be made to V. • Would you mind lending me. • make it impossible for us to V.""")

kws = ([
 key("Hoang and his uncle are not friendly with each other any more. (TERMS) → Hoang is no longer ___ his uncle.", ["on good terms with", "on friendly terms with", "on speaking terms with"], "be on good terms with: có quan hệ tốt với.", "→ on good terms with.", "Hoàng không còn hòa thuận với chú mình nữa."),
 key("It is forbidden to smoke in the hospital. (NOT) → You ___ in the hospital.", ["are not allowed to smoke", "may not smoke", "cannot smoke", "can not smoke", "can't smoke", "aren't allowed to smoke", "must not smoke", "are not permitted to smoke"], "be not allowed to V: không được phép.", "forbidden → are not allowed to smoke.", "Bạn không được hút thuốc trong bệnh viện."),
 key("I don't want to go dancing tonight. (MOOD) → I'm not ___ dancing tonight.", ["in the mood to go", "in the mood for going", "in the mood for"], "be in the mood to V/for V-ing: có hứng.", "→ in the mood to go.", "Tối nay tôi không có hứng đi nhảy."),
 key("I can't stand his bad jokes any longer. (PUT) → I can't ___ his bad jokes any longer.", ["put up with"], "put up with: chịu đựng.", "→ put up with.", "Tôi không chịu nổi những trò đùa vô duyên của anh ta nữa."),
 key("“I'm sorry that I broke your cup,” Vy said to me. (APOLOGISED) → Vy ___ my cup.", ["apologised for breaking", "apologized for having broken", "apologized to me for having broken", "apologised to me for breaking", "apologized for breaking", "apologized to me for breaking", "apologised for having broken", "apologised to me for having broken"], "apologise (to somebody) for V-ing.", "→ apologised for breaking.", "Vy xin lỗi vì đã làm vỡ cốc của tôi."),
], """• on good terms with. • not allowed to V. • in the mood to V. • put up with. • apologise for V-ing.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Ella nói chuyện với Leo về bài vở ở trường. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Leo: Hi, Ella. You look busy. Is that your art homework?
Ella: No, I finished that. Art's easy, and my music teacher's ill this week. It's the science project that worries me. It counts for half my mark.
Leo: What's it about?
Ella: Rivers. I wanted to work on it last night, but I couldn't. My brother was practising the trumpet in the next room.
Leo: Poor you! Couldn't you go to the library?
Ella: I did. I was looking for something about river fish, and I found a book on bridges instead. It was so good that I read it all.
Leo: So how much of your project have you done?
Ella: The title. And I've got my speech on Thursday morning, too, in front of two hundred people.
Leo: You'll be fine. Do you still want to be a vet?
Ella: No, not now. After that book, I want to build bridges.
Leo: You know, Ella, that's what I like about you. You never do what you plan, but you're never bored.
Ella: Thanks, Leo. Can I put that in my speech?""",
[
 lq("Which school work is Ella worried about?", "Science|Art|Music|History", "“It's the science project that worries me.”", ("“Art's easy”", "Cô giáo dạy nhạc đang ốm.", "Bài không nhắc tới."), "Ella lo lắng về môn nào? – Khoa học."),
 lq("Why couldn't Ella work at home last night?", "Someone was making a noise.|She felt ill.|She had lost her book.|She was watching television.", "“My brother was practising the trumpet in the next room.”", ("Người ốm là cô giáo dạy nhạc.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao tối qua Ella không làm bài ở nhà được? – Có người làm ồn."),
 lq("What was Ella trying to find in the library?", "Information about fish|A book on bridges|A quiet place to sleep|Ideas for her speech", "“I was looking for something about river fish”", ("Đó là thứ cô tình cờ tìm thấy.", "Bài không nói vậy.", "Bài không nói vậy."), "Ella tìm gì ở thư viện? – Thông tin về cá."),
 lq("When is Ella giving her speech?", "On Thursday morning|On Thursday afternoon|On Tuesday morning|Tonight", "“I've got my speech on Thursday morning”", ("Đúng ngày nhưng sai buổi.", "Sai ngày.", "Bài không nói vậy."), "Khi nào Ella phát biểu? – Sáng thứ Năm."),
 lq("What does Leo think of Ella?", "She is interested in lots of things.|She is very well organised.|She talks too much.|She is often unhappy.", "“You never do what you plan, but you're never bored.”", ("Ngược lại, cô không làm theo kế hoạch.", "Bài không nói vậy.", "Bài không nói vậy."), "Leo nghĩ gì về Ella? – Bạn ấy hứng thú với nhiều thứ."),
], """• project: dự án, bài tập lớn. • count for: chiếm (điểm). • trumpet: kèn trôm-pét. • speech: bài phát biểu. • vet: bác sĩ thú y.
Mẹo làm bài: phân biệt thứ người nói đi tìm (was looking for) với thứ họ tìm thấy (found … instead).""")

lb = ("Nghe và điền từ", "Em sẽ nghe Peter và Ryan nói về Felix, người bạn mới thuê chung nhà. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Peter: Ryan, what do you think of Felix? He's been here a week now.
Ryan: Well, he's very quiet. I like that. And he paid his rent on the first day.
Peter: True. But he's not very tidy. There are socks in the kitchen.
Ryan: I saw them. And he's got a lot of friends, hasn't he? They were here until two in the morning on Saturday.
Peter: They left all their bottles on the stairs, too.
Ryan: And have you noticed? He never washes the dishes.
Peter: We have to talk to him. When's he at home?
Ryan: Tomorrow, after dinner. Let's make a list. First, no visitors after eleven o'clock.
Peter: Good. Second, he must clean the bathroom every ten days, like us.
Ryan: And third, he mustn't smoke in the house. He can do that in the garden.
Peter: Fine. What about his snake?
Ryan: What snake?
Peter: Didn't he tell you? It's in a box under his bed. At least, it was there this morning.""",
[
 ln("Good point: Felix is very ___.", "quiet", "“he's very quiet. I like that.”", "Ưu điểm: Felix rất ít nói, trầm tính."),
 ln("Bad point: he isn't ___. There are socks in the kitchen.", "tidy", "“But he's not very tidy.”", "Nhược điểm: không ngăn nắp. Trong bếp có tất."),
 ln("His friends left ___ on the stairs.", "bottles", "“They left all their bottles on the stairs”", "Bạn anh ấy để lại chai lọ ở cầu thang."),
 ln("He never washes the ___.", "dishes", "“He never washes the dishes.”", "Anh ấy không bao giờ rửa bát."),
 ln("No visitors after ___ p.m.", "11|eleven|11.00|11:00", "“no visitors after eleven o'clock”", "Không tiếp khách sau 11 giờ đêm."),
 ln("He can smoke only in the ___.", "garden", "“He can do that in the garden.”", "Chỉ được hút thuốc ngoài vườn."),
], """• rent: tiền thuê nhà. • tidy: ngăn nắp. • socks: tất. • stairs: cầu thang. • visitor: khách.
Mẹo làm bài: đọc trước tiêu đề Good point/Bad point để biết đang chờ nghe lời khen hay lời chê.""")

build(46, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
