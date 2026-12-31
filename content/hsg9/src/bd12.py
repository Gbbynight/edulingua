from kit9 import *

mcq = ([
 mc(G, "Nobody ___ has not signed the form will be allowed to go on the trip.", "who|which|whose|whom", "Đại từ quan hệ chỉ người làm chủ ngữ: who.", "Thay cho Nobody, làm chủ ngữ của has not signed → who.", ("which chỉ vật.", "whose cần danh từ theo sau.", "whom làm tân ngữ."), "Ai chưa kí vào đơn sẽ không được đi chuyến tham quan."),
 mc(G, "You ___ so rude to the waiter. He was only doing his job.", "shouldn't have been|shouldn't be being|mustn't have been|needn't be", "shouldn't have + V3: đáng lẽ không nên (nhưng đã làm).", "Việc đã xảy ra (was only doing) → shouldn't have been.", ("shouldn't be being nói về hiện tại đang diễn ra.", "mustn't have + V3 không dùng để trách việc đã qua.", "needn't be: không cần, nói về hiện tại."), "Đáng lẽ bạn không nên thô lỗ với người phục vụ như vậy. Anh ấy chỉ đang làm việc của mình thôi."),
 mc(G, "The guide insisted ___ the whole group a cup of ginger tea.", "on making|to make|making|for making", "insist on + V-ing: nhất định đòi làm gì.", "insisted đi với on + V-ing → on making.", ("insist không đi với to V.", "Thiếu giới từ on.", "insist không đi với for."), "Người hướng dẫn nhất định đòi pha cho cả đoàn mỗi người một cốc trà gừng."),
 mc(G, "Rarely ___ such a large crowd at a village football match.", "have we seen|we have seen|we saw|have seen we", "Rarely đứng đầu câu + trợ động từ + S + V (đảo ngữ).", "→ have we seen.", ("Sau Rarely đứng đầu câu phải đảo ngữ.", "Sau Rarely đứng đầu câu phải đảo ngữ (did we see).", "Chủ ngữ phải đứng ngay sau trợ động từ."), "Hiếm khi chúng tôi thấy đám đông lớn như vậy ở một trận bóng làng."),
 mc(V, "My brother applied for the job, but he was turned ___ because he had no experience.", "down|up|on|over", "turn down: từ chối.", "Không có kinh nghiệm nên bị từ chối → turned down.", ("turn up: xuất hiện.", "turn on: bật.", "turn over: lật lại."), "Anh tôi xin việc đó nhưng bị từ chối vì chưa có kinh nghiệm.", ["turn down|tɜːn ˈdaʊn|từ chối"]),
 mc(V, "The twins look ___ the same; even their grandmother mixes them up.", "virtually|closely|hardly|rarely", "virtually = almost: gần như.", "Bà còn nhầm → gần như giống hệt → virtually.", ("closely: một cách chặt chẽ, không đi với the same.", "hardly: hầu như không, trái nghĩa.", "rarely: hiếm khi."), "Cặp song sinh trông gần như giống hệt nhau; ngay cả bà cũng nhầm.", ["virtually|ˈvɜːtʃuəli|gần như"]),
 mc(V, "The old phone wires do not ___ from the beauty of the street.", "detract|attract|subtract|protect", "detract from: làm giảm (giá trị, vẻ đẹp).", "Đi với from the beauty → detract.", ("attract: thu hút, không đi với from.", "subtract from: trừ đi (số).", "protect from: bảo vệ khỏi."), "Những đường dây điện thoại cũ không làm giảm vẻ đẹp của con phố.", ["detract from|dɪˈtrækt frəm|làm giảm"]),
 mc(V, "Hung and Dat used to be best friends, but they have fallen ___ over money.", "out|off|down|behind", "fall out (with somebody over something): cãi nhau, giận nhau.", "Từng là bạn thân nhưng giận nhau vì tiền → fallen out.", ("fall off: rơi khỏi, giảm sút.", "fall down: ngã xuống.", "fall behind: tụt lại phía sau."), "Hùng và Đạt từng là bạn thân, nhưng họ đã giận nhau vì tiền bạc.", ["fall out|fɔːl ˈaʊt|cãi nhau, giận nhau"]),
 mc(V, "This washing machine comes with a two-year ___, so the repair won't cost you anything.", "guarantee|promise|interest|agreement of", "guarantee: giấy bảo hành.", "Sửa không mất tiền → còn bảo hành → guarantee.", ("promise: lời hứa.", "interest: sự quan tâm; tiền lãi.", "agreement of: thỏa thuận về, thừa of."), "Máy giặt này được bảo hành hai năm nên bạn không mất tiền sửa.", ["guarantee|ˌɡærənˈtiː|sự bảo hành"]),
 mc(V, "The old man climbed the stairs with ___ because of his bad knee.", "difficulty|difficult|hardness|hardly", "with difficulty: một cách khó khăn.", "Sau giới từ with cần danh từ → difficulty.", ("difficult là tính từ.", "hardness: độ cứng.", "hardly: hầu như không, là trạng từ."), "Ông cụ leo cầu thang một cách khó khăn vì đau đầu gối."),
 mc(V, "Nobody can ___ the future, but we can prepare for it.", "foretell|remind|foresight|recall", "foretell: nói trước, tiên đoán.", "Đi với the future → foretell.", ("remind: nhắc nhở ai.", "foresight: tầm nhìn xa, là danh từ.", "recall: nhớ lại (quá khứ)."), "Không ai tiên đoán được tương lai, nhưng ta có thể chuẩn bị cho nó.", ["foretell|fɔːˈtel|tiên đoán"]),
 mc(C, "“I'm afraid Lam can't come to your party. He's in hospital.” – “___ I hope he gets well soon.”", "What a shame!|Good for him!|It's my pleasure.|Why not?", "What a shame! = What a pity!: Tiếc quá!", "Nghe tin không vui → What a shame!", ("Good for him!: Tốt cho cậu ấy!, khen ngợi.", "It's my pleasure: đáp lời cảm ơn.", "Why not?: đồng ý với lời rủ."), "“Mình e là Lâm không đến dự tiệc của bạn được. Cậu ấy đang nằm viện.” – “Tiếc quá! Mong cậu ấy sớm khỏe.”"),
], """• who làm chủ ngữ. • shouldn't have + V3: đáng lẽ không nên. • insist on + V-ing. • Rarely + trợ động từ + S + V. • turn down; virtually; detract from; fall out; guarantee; with difficulty; foretell.
• What a shame! dùng khi nghe tin buồn.""")

wfs = ([
 fw("The police are looking into the sudden ___ of two paintings from the museum. (APPEAR)", "disappearance", "appear → disappear → disappearance: sự biến mất.", "Cảnh sát điều tra việc tranh mất → disappearance.", "Cảnh sát đang điều tra vụ biến mất đột ngột của hai bức tranh trong bảo tàng.", ["disappearance|ˌdɪsəˈpɪərəns|sự biến mất"]),
 fw("In many families, cooking has ___ been seen as women's work. (TRADITION)", "traditionally", "tradition → traditional → traditionally: theo truyền thống.", "Đứng giữa has và been seen → trạng từ.", "Trong nhiều gia đình, theo truyền thống, nấu ăn được coi là việc của phụ nữ."),
 fw("Vietnam celebrates ___ Day on the second of September. (DEPEND)", "Independence", "depend → dependence → independence: nền độc lập.", "Ngày 2 tháng 9 là Quốc khánh → Independence Day.", "Việt Nam kỉ niệm ngày Độc lập vào mùng 2 tháng 9.", ["independence|ˌɪndɪˈpendəns|nền độc lập"]),
 fw("The washing machine is one of the most useful ___ of the last century. (INVENT)", "inventions", "invent → invention: phát minh.", "one of the most useful + danh từ số nhiều → inventions.", "Máy giặt là một trong những phát minh hữu ích nhất của thế kỉ trước."),
 fw("Football is a truly ___ language; people from any country can play together. (NATION)", "international", "inter- + national = international: quốc tế.", "Người nước nào cũng chơi cùng nhau được → international.", "Bóng đá thật sự là ngôn ngữ quốc tế; người của bất kì nước nào cũng có thể chơi cùng nhau."),
 fw("He told us an ___ story about a talking fish, and of course we laughed. (BELIEVE)", "unbelievable", "un- + believe + -able = unbelievable: khó tin.", "Con cá biết nói → unbelievable.", "Cậu ấy kể một câu chuyện khó tin về con cá biết nói, và tất nhiên chúng tôi bật cười.", ["unbelievable|ˌʌnbɪˈliːvəbl|khó tin"]),
 fw("It is ___ to expect a small child to sit still for three hours. (REASON)", "unreasonable", "un- + reason + -able = unreasonable: vô lí.", "Trẻ nhỏ không thể ngồi yên ba tiếng → unreasonable.", "Bắt một đứa trẻ nhỏ ngồi yên ba tiếng là vô lí.", ["unreasonable|ʌnˈriːznəbl|vô lí"]),
 fw("New drivers are often ___, so they should avoid busy roads at night. (EXPERIENCE)", "inexperienced", "in- + experienced = inexperienced: thiếu kinh nghiệm.", "Người mới lái xe → inexperienced.", "Người mới lái thường thiếu kinh nghiệm nên cần tránh đường đông vào ban đêm.", ["inexperienced|ˌɪnɪkˈspɪəriənst|thiếu kinh nghiệm"]),
], """• Danh từ: disappearance, independence, inventions. • Trạng từ: traditionally. • Tiền tố: inter- (giữa các), un- (unbelievable, unreasonable), in- (inexperienced).""")

errors = ([
 fix("He worked so [hardly] that he fell asleep at his desk.", "hard", "hard (trạng từ): chăm chỉ; hardly: hầu như không.", "Làm việc vất vả → hard.", "Anh ấy làm việc vất vả đến mức ngủ gục trên bàn."),
 fix("The plastic bottles [finding] on the beach were made into lamps.", ["found", "that were found", "which were found"], "Rút gọn mệnh đề quan hệ bị động: which were found → found.", "Chai được tìm thấy → found.", "Những chai nhựa tìm thấy trên bãi biển được làm thành đèn."),
 fix("No sooner had the bell rung [when] the children ran out.", "than", "No sooner … than; Hardly … when.", "→ than.", "Chuông vừa reo thì bọn trẻ chạy ùa ra."),
 fix("The effects of the drought [has] been felt all over the province.", "have", "Động từ chia theo danh từ chính: The effects (số nhiều).", "Chủ ngữ là The effects, không phải the drought → have.", "Ảnh hưởng của đợt hạn hán được cảm nhận trên khắp tỉnh."),
 fix("The singer, together with her two dancers, [are] arriving at noon.", "is", "S1 + together with/along with + S2: động từ chia theo S1.", "The singer số ít → is.", "Ca sĩ cùng hai vũ công của mình sẽ đến vào buổi trưa."),
], """• hard khác hardly. • found: được tìm thấy (rút gọn quan hệ). • No sooner … than; Hardly … when. • Chia động từ theo danh từ chính. • A, together with B: chia theo A.""")

preps = ([
 pp("After running up the hill, we were all ___ of breath.", "out|short", "out of breath: thở hổn hển.", "of breath → out (short of breath cũng đúng).", "Chạy lên đồi xong, tất cả chúng tôi đều thở hổn hển."),
 pp("Her first year abroad was hard, but her friends helped her to get ___ it.", "through|over", "get through something: vượt qua (giai đoạn khó khăn).", "Vượt qua một năm khó khăn → get through.", "Năm đầu ở nước ngoài thật khó khăn, nhưng bạn bè đã giúp cô ấy vượt qua."),
 pp("The scientists are carrying ___ tests on the water from the lake.", "out", "carry out: tiến hành.", "Đi với tests → carry out.", "Các nhà khoa học đang tiến hành xét nghiệm nước hồ."),
 pp("The driver was blamed ___ the accident, although the road was in a terrible state.", "for", "blame somebody for something: đổ lỗi cho ai về.", "blamed đi với for.", "Người lái xe bị đổ lỗi về vụ tai nạn, dù mặt đường rất xấu."),
 pp("Our neighbours are always ___ the move; they have lived in six different towns.", "on", "on the move: luôn di chuyển.", "Sống ở sáu thị trấn → on the move.", "Hàng xóm của chúng tôi luôn di chuyển; họ đã sống ở sáu thị trấn khác nhau."),
], """• out of breath; get through: vượt qua; carry out: tiến hành; blame … for; on the move.""")

cl = ("Đọc bài về một cách khuyến khích học sinh đọc sách và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Two years ago, the library at Thanh Son School was the quietest place in the building, because nobody went there. The new librarian, Mr Quy, wanted to {1} students to read, but he did not want to give them prizes. "If you pay people to read," he said, "they stop as {2} as the money stops."

Instead, he put a large glass jar on the front desk. Every time a student finished a book, he or she dropped a stone into the jar and told Mr Quy one thing about the story. When the jar was full, the whole school would have an afternoon {3} lessons, with games and music in the yard.

To his {4}, the jar was full in seven weeks. Students who had never {5} a book from the library were soon asking for more. One boy was so {6} on reading that he walked into a door with a novel in his hands. He had to go to the nurse, but he refused to put the book {7}.

The jar has been filled eleven times since then. These days few students bother to ask when the next free afternoon will be. They have {8} discovered what Mr Quy hoped they would: the story itself is the prize.""",
[
 ("encourage|suggest|make|let", "encourage somebody to V: khuyến khích ai làm gì.", "Có students to read → encourage.", ("suggest không đi với tân ngữ + to V.", "make somebody do (không to).", "let somebody do (không to).")),
 ("soon|long|far|well", "as soon as: ngay khi.", "Hết tiền là thôi đọc ngay → as soon as.", ("as long as: miễn là.", "as far as: xa đến; theo như.", "as well as: cũng như.")),
 ("without|except|unless|away", "without + N: không có.", "Một buổi chiều không phải học → without lessons.", ("except: ngoại trừ.", "unless cần mệnh đề.", "away cần from.")),
 ("surprise|surprised|surprising|surprisingly", "to one's surprise: điều làm ai ngạc nhiên.", "Sau tính từ sở hữu his cần danh từ → surprise.", ("surprised là tính từ.", "surprising là tính từ.", "surprisingly là trạng từ.")),
 ("borrowed|lent|hired|rent", "borrow something from: mượn từ.", "Mượn sách từ thư viện → borrowed.", ("lend something to: cho mượn.", "hire: thuê có trả tiền.", "Sau had never cần V3, rent là nguyên mẫu.")),
 ("keen|interested|fond|excited", "keen on: say mê.", "Đi với on → keen.", ("interested in.", "fond of.", "excited about.")),
 ("down|off|on|out", "put something down: đặt xuống.", "Không chịu rời quyển sách → put the book down.", ("put off: hoãn.", "put on: mặc vào.", "put out: dập tắt.")),
 ("finally|lastly|at the end|last", "finally: cuối cùng (sau một thời gian).", "Đứng giữa have và discovered → finally.", ("lastly: sau cùng, dùng khi liệt kê ý.", "at the end cần of + N và không đứng giữa have và V3.", "last không đứng giữa have và V3 với nghĩa này.")),
],
"""• encourage somebody to V (khác make/let somebody V). • as soon as; without + N; to his surprise; borrow from / lend to; keen on, interested in, fond of, excited about; put down; finally.""",
"""Hai năm trước, thư viện Trường Thanh Sơn là nơi yên tĩnh nhất trong tòa nhà, vì chẳng ai đến đó. {1}Thầy thủ thư mới, thầy Quý, muốn khuyến khích học sinh đọc sách nhưng không muốn phát thưởng. {2}“Nếu trả tiền để người ta đọc,” thầy nói, “thì hết tiền là họ thôi ngay.”

Thay vào đó, thầy đặt một chiếc lọ thủy tinh lớn trên bàn thủ thư. Mỗi khi đọc xong một cuốn, học sinh thả một viên sỏi vào lọ và kể cho thầy Quý một điều về câu chuyện. Khi lọ đầy, {3}cả trường sẽ có một buổi chiều không phải học, với trò chơi và âm nhạc ngoài sân.

{4}Thật ngạc nhiên với thầy, chỉ bảy tuần sau lọ đã đầy. {5}Những học sinh chưa bao giờ mượn sách của thư viện chẳng mấy chốc đã hỏi mượn thêm. {6}Một cậu bé say mê đọc đến mức đâm sầm vào cánh cửa khi tay còn cầm cuốn tiểu thuyết. {7}Cậu phải đến phòng y tế nhưng nhất định không chịu đặt cuốn sách xuống.

Từ đó đến nay lọ đã đầy mười một lần. Dạo này ít học sinh còn hỏi bao giờ có buổi chiều được nghỉ tiếp theo. {8}Cuối cùng các em đã khám phá ra điều thầy Quý hi vọng: chính câu chuyện mới là phần thưởng.""")

reading = ("Đọc bài về việc giải mã một loại chữ viết cổ và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""In 1900 the British archaeologist Arthur Evans began to dig at Knossos, on the Greek island of Crete. Among the ruins he found clay tablets covered with small, neat signs that nobody could read. He called the writing Linear B. Evans was sure that it had nothing to do with Greek, and because he was so famous, few people dared to disagree with him.

For decades the tablets kept their secret. There was no text that gave the same message in a second, known language, so scholars had nothing to compare them with. An American teacher, Alice Kober, made the first real progress in the 1940s. Working mostly in the evenings, she cut up old greetings cards and used them to keep records of every sign. She noticed that certain words appeared in three forms, with the same beginning but different endings. This showed that the language changed the ends of its words, as Latin does. Sadly, she died in 1950, before the puzzle was solved.

The final step was taken by a young architect, Michael Ventris, who had been fascinated by the tablets since he was a schoolboy. Building on Kober's method, he arranged the signs in a grid. Then he guessed that some words might be the names of towns in Crete. When he put the sounds of those names into his grid, other words began to make sense, and, to his own astonishment, they were Greek. He announced his discovery on the radio in 1952.

People who hoped for poems or stories were disappointed. The tablets turned out to be lists of sheep, oil, chariots and workers. Nevertheless, they proved that Greek had been written down centuries earlier than anyone had believed.""",
[
 ask("Which sentence best sums up the passage?", "It tells how an ancient kind of writing came to be understood.|It explains why Greek is a difficult language to learn.|It describes the life of the archaeologist Arthur Evans.|It shows what people in Crete ate and traded.", "Cả bài theo dòng thời gian từ lúc tìm thấy đến lúc đọc được Linear B.", "Ý bao trùm: quá trình giải mã chữ viết cổ.", ("Bài không nói học tiếng Hi Lạp khó.", "Evans chỉ xuất hiện ở đoạn đầu.", "Danh sách cừu, dầu chỉ là chi tiết cuối bài."), "Câu nào tóm tắt đúng nhất bài đọc? – Bài kể lại một loại chữ viết cổ đã được giải mã như thế nào."),
 ask("Why was Evans's opinion about the language seldom questioned?", "He was very well known.|He had strong proof for it.|He refused to show the tablets.|He could read Greek perfectly.", "Đoạn 1: because he was so famous, few people dared to disagree with him.", "Vì ông quá nổi tiếng.", ("Bài không nêu bằng chứng; thực tế ông sai.", "Bài không nói ông từ chối cho xem.", "Bài không nói điều này."), "Vì sao ý kiến của Evans ít khi bị nghi ngờ? – Vì ông rất nổi tiếng."),
 ask("What did Alice Kober discover?", "Words in the language had changing endings.|The tablets were written in Latin.|Some words were names of towns.|The tablets were lists of goods.", "Đoạn 2: same beginning but different endings.", "Phần cuối từ thay đổi theo dạng.", ("Bài chỉ so sánh với tiếng La-tinh.", "Đó là phỏng đoán của Ventris.", "Điều này chỉ biết sau khi giải mã xong."), "Alice Kober phát hiện ra điều gì? – Các từ trong ngôn ngữ này có phần đuôi thay đổi."),
 ask("How did Ventris feel when he found out what the language was?", "He was very surprised.|He was rather disappointed.|He was a little frightened.|He was not at all interested.", "Đoạn 3: to his own astonishment, they were Greek.", "astonishment = sự ngạc nhiên lớn.", ("Người thất vọng là những ai mong có thơ, truyện.", "Bài không nói ông sợ.", "Ông say mê từ thời đi học."), "Ventris cảm thấy thế nào khi biết đó là ngôn ngữ gì? – Ông rất ngạc nhiên."),
 ask("Why were the tablets important, although they contained only lists?", "They showed that written Greek was older than people had thought.|They told exciting stories about life in Crete.|They helped scholars to translate Latin poems.|They proved that Evans had been right.", "Câu cuối: Greek had been written down centuries earlier than anyone had believed.", "Chứng minh tiếng Hi Lạp có chữ viết sớm hơn ta tưởng.", ("Bài nói không có truyện hay thơ.", "Bài không nói điều này.", "Evans cho rằng không liên quan đến tiếng Hi Lạp, và ông đã sai."), "Vì sao những tấm đất sét quan trọng dù chỉ chứa danh sách? – Vì cho thấy tiếng Hi Lạp viết có từ sớm hơn người ta nghĩ."),
],
"""• Bài theo dòng thời gian: ghi năm và tên người (1900 Evans – 1940s Kober – 1952 Ventris). • Phân biệt ai phát hiện điều gì. • astonishment = great surprise. • Nevertheless: tuy nhiên, thường mở ra ý quan trọng.""",
"""Năm 1900, nhà khảo cổ người Anh Arthur Evans bắt đầu khai quật ở Knossos, trên đảo Crete của Hi Lạp. Giữa đống đổ nát, ông tìm thấy những tấm đất sét phủ đầy kí hiệu nhỏ, ngay ngắn mà không ai đọc được. Ông gọi loại chữ này là Linear B. Evans tin chắc nó không liên quan gì đến tiếng Hi Lạp, và vì ông quá nổi tiếng nên ít ai dám phản đối.

Suốt nhiều thập kỉ, những tấm đất sét giữ kín bí mật. Không có văn bản nào ghi cùng nội dung bằng một ngôn ngữ thứ hai đã biết, nên các học giả không có gì để so sánh. Một giảng viên người Mỹ, Alice Kober, đạt bước tiến thật sự đầu tiên vào những năm 1940. Làm việc chủ yếu vào buổi tối, bà cắt thiệp chúc mừng cũ để làm thẻ ghi lại từng kí hiệu. Bà nhận thấy một số từ xuất hiện ở ba dạng, phần đầu giống nhau nhưng phần đuôi khác nhau. Điều này cho thấy ngôn ngữ ấy biến đổi đuôi từ, giống như tiếng La-tinh. Đáng buồn là bà mất năm 1950, trước khi câu đố được giải.

Bước cuối cùng do một kiến trúc sư trẻ, Michael Ventris, thực hiện; ông say mê những tấm đất sét từ thời còn đi học. Dựa trên phương pháp của Kober, ông xếp các kí hiệu vào một bảng ô. Rồi ông đoán rằng một số từ có thể là tên các thị trấn ở Crete. Khi ông đưa âm của những tên ấy vào bảng, các từ khác bắt đầu có nghĩa, và chính ông cũng kinh ngạc khi thấy đó là tiếng Hi Lạp. Ông công bố phát hiện trên đài phát thanh năm 1952.

Những ai mong có thơ hay truyện đều thất vọng. Các tấm đất sét hóa ra là danh sách cừu, dầu, xe ngựa và người làm. Tuy nhiên, chúng chứng minh rằng tiếng Hi Lạp đã được viết ra sớm hơn nhiều thế kỉ so với điều mọi người từng tin.""")

op = ("Đọc đoạn văn về những con khỉ tinh ranh ở một ngôi chùa. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Visitors to a certain hill temple are warned {1} to carry food in their hands. The monkeys there are not shy, and they have learned that tourists are easy {2} trick. They seem to work in pairs. One monkey sits on a wall and looks sweet {3} people are taking its photograph. The other one comes from behind and opens the bag.

Food is not the only thing they are interested {4}. They also steal hats, glasses and even phones, and they refuse to give them {5} until somebody offers them a banana. A guard told us that one old male always looks at the banana first. If it is {6} small for him, he keeps the phone and waits for a bigger one.

Some people think it is funny, but the guards do not. They say the monkeys behave like this {7} visitors have been feeding them for years. The best {8} to stop the stealing, they believe, is to stop the gifts.""",
[
 ("not|never", "warn somebody not to V: cảnh báo ai không làm gì.", "Cảnh báo đừng cầm đồ ăn trên tay → not."),
 ("to", "be easy to V: dễ làm gì.", "tourists are easy … trick → to."),
 ("while|when|as|whenever", "while + thì tiếp diễn: trong khi.", "Hai việc xảy ra cùng lúc → while."),
 ("in", "be interested in: quan tâm đến.", "interested đi với in."),
 ("back|up", "give something back: trả lại.", "Đã lấy trộm, không chịu trả → give back."),
 ("too", "too + adj: quá (không đạt yêu cầu).", "Chuối quá nhỏ nên nó không chịu trả → too."),
 ("because|since|as", "because + mệnh đề: vì.", "Vế sau nêu nguyên nhân → because."),
 ("way|method", "the best way to V: cách tốt nhất để.", "The best … to stop → way."),
],
"""• warn somebody not to V. • easy to V. • while + tiếp diễn. • interested in; give back; too + adj; because + mệnh đề; the best way to V.""",
"""{1}Du khách đến một ngôi chùa trên đồi được cảnh báo không cầm đồ ăn trên tay. Lũ khỉ ở đó chẳng hề nhút nhát, và {2}chúng đã biết khách du lịch rất dễ bị lừa. Hình như chúng làm việc theo cặp. Một con ngồi trên tường, {3}trông thật dễ thương trong khi mọi người chụp ảnh. Con kia đi từ phía sau tới và mở túi.

{4}Đồ ăn không phải là thứ duy nhất chúng quan tâm. Chúng còn lấy trộm mũ, kính, thậm chí cả điện thoại, và {5}không chịu trả lại cho đến khi có người đưa chuối. Một bác bảo vệ kể rằng có một con khỉ đực già luôn nhìn quả chuối trước. {6}Nếu chuối quá nhỏ so với ý nó, nó giữ điện thoại và đợi quả to hơn.

Một số người thấy buồn cười, nhưng các bác bảo vệ thì không. Họ nói {7}lũ khỉ cư xử như vậy vì du khách đã cho chúng ăn suốt nhiều năm. Họ tin rằng {8}cách tốt nhất để chấm dứt việc trộm cắp là ngừng cho quà.""")

rws = ([
 re_("Although the shoes are cheap, they are very comfortable. → Cheap ___, they are very comfortable.", ["as the shoes are", "though the shoes are", "as the shoes may be", "though the shoes may be", "as the shoes might be"], "Adj + as/though + S + be: mặc dù.", "the shoes are cheap → Cheap as the shoes are.", "Dù rẻ, đôi giày rất êm chân."),
 re_("If there is any problem, call this number. → Should there ___, call this number.", ["be any problem", "be any problems", "be a problem", "be problems", "be any problem at all"], "Đảo ngữ điều kiện loại 1: Should + S/there + V nguyên mẫu.", "If there is → Should there be.", "Nếu có vấn đề gì, hãy gọi số này."),
 re_("A small black cat came out of the box. → Out of the box ___.", ["came a small black cat", "a small black cat came", "there came a small black cat"], "Cụm chỉ hướng đứng đầu + V + S (danh từ).", "Chủ ngữ là danh từ → came a small black cat.", "Một chú mèo đen nhỏ từ trong hộp chui ra."),
 re_("Mr Bac is proud of growing the sweetest oranges in the village. → Mr Bac prides ___ the sweetest oranges in the village.", ["himself on growing", "himself upon growing", "himself on having grown", "himself on being able to grow"], "pride oneself on + V-ing = be proud of + V-ing.", "is proud of growing → prides himself on growing.", "Bác Bắc tự hào vì trồng được cam ngọt nhất làng."),
 re_("I don't like it when people read over my shoulder. → I object ___ over my shoulder.", ["to people reading", "to people's reading", "to other people reading", "when people read", "to having people read", "to people who read", "if people read"], "object to + (O) + V-ing: phản đối, không thích việc.", "people read → object to people reading.", "Tôi không thích người khác đọc trộm qua vai mình."),
 re_("The quiz was so easy that everyone got full marks. → It was ___ that everyone got full marks.", ["such an easy quiz", "so easy a quiz", "such an easy test"], "so + adj + that = such + a/an + adj + N + that.", "easy bắt đầu bằng nguyên âm → such an easy quiz.", "Bài đố vui dễ đến mức ai cũng được điểm tối đa."),
], """• Cheap as the shoes are = Although the shoes are cheap. • Should there be = If there is. • Cụm chỉ hướng + V + S. • pride oneself on = be proud of. • object to + V-ing. • such + a/an + adj + N + that.""")

kws = ([
 key("Tuan ignored me completely at the party. (SHOULDER) → Tuan gave ___ at the party.", "me the cold shoulder", "give somebody the cold shoulder: lạnh nhạt, phớt lờ ai.", "ignored me → gave me the cold shoulder.", "Ở bữa tiệc, Tuấn phớt lờ tôi hoàn toàn."),
 key("The pilot stayed calm when the engine failed. (HEAD) → The pilot ___ when the engine failed.", "kept his head|kept her head|kept a cool head|kept a level head|kept their head|kept a clear head|kept a calm head", "keep one's head = stay calm: giữ bình tĩnh.", "stayed calm → kept his/her head.", "Phi công giữ bình tĩnh khi động cơ hỏng."),
 key("People believed that the king had left the city. (HAVE) → The king was ___ the city.", "believed to have left|believed by people to have left", "be believed to have + V3: được cho là đã làm.", "had left → to have left.", "Người ta tin rằng nhà vua đã rời thành phố."),
 key("They will not allow Khai to play in the next three games. (BANNED) → Khai ___ in the next three games.", ["will be banned from playing", "is going to be banned from playing", "has been banned from playing", "is banned from playing", "will be banned from taking part"], "ban somebody from + V-ing: cấm ai làm gì.", "will not allow … to play → will be banned from playing.", "Khải sẽ bị cấm thi đấu ba trận tới."),
 key("My aunt persuaded me to join the swimming club. (TALKED) → My aunt ___ the swimming club.", ["talked me into joining", "talked me into becoming a member of"], "talk somebody into + V-ing = persuade somebody to V.", "persuaded me to join → talked me into joining.", "Dì thuyết phục tôi tham gia câu lạc bộ bơi."),
], """• give somebody the cold shoulder: phớt lờ. • keep one's head: giữ bình tĩnh. • be believed to have + V3. • ban somebody from + V-ing. • talk somebody into + V-ing.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn Ryan, một nhà sáng chế trẻ. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: With me today is Ryan, who is fifteen. He has invented a walking stick that can talk. Ryan, who did you make it for?
Ryan: For my neighbour, Mr Lane. He can't see very well, and one day he walked into a new road sign. I felt that I had to do something.
Host: How does the stick work?
Ryan: There's a small box near the handle. When something is in front of you, it says how many steps away it is.
Host: Did it work the first time?
Ryan: No! The first one spoke so fast that nobody could understand it. The second one was too heavy.
Host: How did you pay for all the parts?
Ryan: I didn't want to ask my parents, so I washed cars for a whole summer. Our science teacher gave me the tools.
Host: And what did Mr Lane think of it?
Ryan: He was pleased, but he didn't like the voice. He said that it sounded like an angry dentist. So I used my sister's voice instead.
Host: You've just won a prize for young inventors. What are you going to do with the money?
Ryan: I'd like to make twenty more sticks and give them to a club for blind people.
Host: Won't you sell them?
Ryan: Not now. A company has written to me, but I want to finish school first. I still have to learn a lot.""",
[
 lq("What gave Ryan the idea for his invention?", "An accident that his neighbour had|A lesson at school|A letter from a company|A visit to the dentist", "“one day he walked into a new road sign. I felt that I had to do something.”", ("Giáo viên chỉ cho Ryan dụng cụ.", "Công ty viết thư sau khi Ryan đã có sáng chế.", "Nha sĩ chỉ là cách so sánh giọng nói."), "Điều gì khiến Ryan nảy ra ý tưởng? – Tai nạn của người hàng xóm."),
 lq("What does the stick tell the person who uses it?", "How far away something is|What time it is|Which road to take|Who is coming", "“it says how many steps away it is.”", ("Bài không nói cây gậy báo giờ.", "Cây gậy không chỉ đường.", "Cây gậy không nhận ra người."), "Cây gậy báo cho người dùng điều gì? – Vật phía trước cách bao xa."),
 lq("How did Ryan get the money for the parts?", "He had a summer job.|His parents gave it to him.|His teacher lent it to him.|He sold his first stick.", "“I washed cars for a whole summer.”", ("“I didn't want to ask my parents.”", "Giáo viên cho dụng cụ, không cho mượn tiền.", "Ryan không bán gậy."), "Ryan có tiền mua linh kiện bằng cách nào? – Cậu làm thêm mùa hè."),
 lq("What did Ryan change after Mr Lane tried the stick?", "The voice|The colour|The handle|The weight", "“he didn't like the voice … So I used my sister's voice instead.”", ("Bài không nhắc tới màu.", "Bài chỉ nói chiếc hộp ở gần tay cầm.", "Cây gậy thứ hai nặng quá là chuyện trước đó."), "Sau khi ông Lane dùng thử, Ryan thay đổi điều gì? – Giọng nói."),
 lq("What does Ryan plan to do with the prize money?", "Help blind people for free|Start a company|Pay for his school|Buy his sister a present", "“I'd like to make twenty more sticks and give them to a club for blind people.”", ("Ryan chưa muốn làm việc với công ty.", "Bài không nói cậu dùng tiền đóng học phí.", "Bài không nhắc tới quà cho chị (em)."), "Ryan định dùng tiền thưởng làm gì? – Giúp người khiếm thị miễn phí."),
], """• invent: sáng chế. • walk into something: đâm phải. • handle: tay cầm. • blind: mù, khiếm thị.
Mẹo làm bài: phương án sai thường ghép đúng tên người với sai việc, ví dụ giáo viên cho dụng cụ, không cho tiền.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người đăng kí tham gia dọn rác bãi biển. Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Organiser: Hello! Thanks for calling Clean Coast.
Ivan: Hi. I read about your beach clean-up in the newspaper. Can I still join?
Organiser: Yes, please do! It's this Sunday, on Pebble Beach.
Ivan: Great. What time do you start?
Organiser: We used to start at nine, but the beach gets crowded in summer, so now it's seven.
Ivan: That's early, but I'll be there. Where shall I meet you?
Organiser: At the lighthouse. We'll have a big green tent.
Ivan: What do I have to bring?
Organiser: We'll give you bags and a stick for picking things up. Just bring your own gloves.
Ivan: OK. How many people are coming?
Organiser: Last time there were only thirty. This time we already have fifty-five names.
Ivan: Fantastic! What do you usually find?
Organiser: Mostly plastic bottles. But last spring somebody found a wedding ring!
Ivan: Really? Did you find the owner?
Organiser: We did, and she cried with joy. By the way, there's a free breakfast when we finish.
Ivan: Even better. Can I bring my son? He's eight.
Organiser: Of course, but children must stay with an adult.""",
[
 ln("The clean-up starts at ___ o'clock.", "7|seven", "“We used to start at nine, but the beach gets crowded in summer, so now it's seven.”", "Buổi dọn rác bắt đầu lúc 7 giờ."),
 ln("Meet at the ___ and look for a green tent.", "lighthouse", "“At the lighthouse. We'll have a big green tent.”", "Gặp nhau ở ngọn hải đăng, tìm chiếc lều màu xanh lá cây."),
 ln("Bring your own ___.", "gloves", "“Just bring your own gloves.”", "Tự mang theo găng tay."),
 ln("Number of people this time: ___", "55|fifty-five|fifty five", "“Last time there were only thirty. This time we already have fifty-five names.”", "Số người lần này: 55."),
 ln("Last spring somebody found a wedding ___.", "ring", "“last spring somebody found a wedding ring!”", "Mùa xuân vừa rồi, có người tìm thấy một chiếc nhẫn cưới."),
 ln("At the end there is a free ___.", "breakfast", "“there's a free breakfast when we finish.”", "Cuối buổi có bữa sáng miễn phí."),
], """• clean-up: buổi dọn dẹp. • lighthouse: hải đăng. • crowded: đông đúc. • with joy: vì vui sướng.
Mẹo làm bài: Last time …, This time … – đọc kĩ câu hỏi hỏi lần nào.""")

build(12, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
