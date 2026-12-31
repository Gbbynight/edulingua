from kit9 import *

mcq = ([
 mc(G, "The coffee is still ___ hot to drink. Wait a minute.", "too|enough|so|such", "too + tính từ + to V: quá … không thể.", "Còn phải đợi → too hot to drink.", ("enough đứng sau tính từ.", "so … that, không đi với to V.", "such + (a/an) + adj + N."), "Cà phê vẫn quá nóng, chưa uống được. Đợi một phút đi."),
 mc(G, "It's no good ___ to the referee. He never changes his mind.", "complaining|to complain|complain|complained", "It's no good + V-ing: vô ích.", "→ complaining.", ("Không dùng to V.", "Không dùng V nguyên mẫu.", "Không dùng quá khứ."), "Phàn nàn với trọng tài cũng vô ích. Ông ấy không bao giờ đổi ý."),
 mc(G, "___ fast she runs, she never beats her little brother.", "However|Whatever|How|Although", "However + tính từ/trạng từ + S + V: dù … đến đâu.", "+ fast → However.", ("Whatever + danh từ.", "How fast không nối hai mệnh đề theo nghĩa này.", "Although + mệnh đề, không đứng ngay trước fast she runs."), "Dù chạy nhanh đến đâu, cô ấy cũng không bao giờ thắng em trai."),
 mc(G, "Of the two bridges, the old one is ___.", "the stronger|the strongest|strongest|more strong", "Of the two → the + so sánh hơn.", "→ the stronger.", ("So sánh nhất dùng cho ba trở lên.", "So sánh nhất và thiếu the.", "strong → stronger."), "Trong hai cây cầu, cây cầu cũ chắc hơn."),
 mc(G, "He finished the race in spite of the ___ that he had lost a shoe.", "fact|case|cause|matter", "in spite of the fact that + mệnh đề.", "→ the fact that.", ("Không có cụm này.", "Không có cụm này.", "Không có cụm này."), "Anh ấy về đích dù bị mất một chiếc giày."),
 mc(G, "I'm going to have my hair ___ before the wedding.", "cut|cutting|to cut|be cut", "have something V3: nhờ người khác làm.", "→ have my hair cut.", ("Chủ động, sai nghĩa.", "Sai cấu trúc.", "Thừa be."), "Tôi sẽ đi cắt tóc trước đám cưới."),
 mc(V, "The plane took ___ an hour late because of the fog.", "off|up|on|out", "take off: cất cánh.", "The plane → took off.", ("take up: bắt đầu một sở thích.", "take on: nhận (việc, người).", "take out: lấy ra."), "Máy bay cất cánh muộn một tiếng vì sương mù."),
 mc(V, "She was very angry, but she managed to ___ her temper.", "keep|hold on|save|stay", "keep one's temper: giữ bình tĩnh.", "→ keep her temper.", ("hold on: chờ, giữ chặt.", "Không nói save her temper.", "stay + tính từ (stay calm)."), "Cô ấy rất giận nhưng vẫn giữ được bình tĩnh."),
 mc(V, "The number of visitors has decreased ___ ten per cent this year.", "by|with|of|at", "decrease by: giảm (một lượng).", "+ ten per cent → by.", ("Không nói decrease with.", "a decrease of (danh từ).", "Không nói decrease at."), "Năm nay lượng khách giảm mười phần trăm."),
 mc(V, "The hikers came home safe and ___ after two nights in the forest.", "sound|good|complete|sure", "safe and sound: bình an vô sự.", "Cụm cố định → sound.", ("Không có cụm này.", "Không có cụm này.", "Không có cụm này."), "Những người đi bộ trở về bình an vô sự sau hai đêm trong rừng."),
 mc(V, "Every player ___ to our success, even those who never left the bench.", "contributed|gave|helped|shared", "contribute to: đóng góp vào.", "+ to our success → contributed.", ("give something to: thiếu tân ngữ.", "help với to + V hoặc with.", "share in/with."), "Mọi cầu thủ đều góp phần vào thành công của chúng tôi, kể cả người chưa từng rời ghế dự bị."),
 mc(C, "“How are you getting on in your new job?” – “___”", "I can't complain.|I'm getting off here.|Many happy returns!|It's a pleasure.", "I can't complain: cũng ổn, không có gì phải phàn nàn.", "Hỏi thăm tình hình → I can't complain.", ("get off: xuống xe.", "Lời chúc sinh nhật.", "Dùng để đáp lại lời cảm ơn."), "“Công việc mới của cậu thế nào?” – “Cũng ổn, không có gì phải phàn nàn.”"),
], """• too + adj + to V. • It's no good V-ing. • However + adv. • Of the two … the stronger. • in spite of the fact that. • have something V3. • take off; keep one's temper; decrease by; safe and sound; contribute to; I can't complain.""")

wfs = ([
 fw("There was a deep ___ in the old dog's eyes. (SAD)", "sadness", "sad → sadness: nỗi buồn.", "a deep + danh từ.", "Trong mắt con chó già có một nỗi buồn sâu thẳm.", ["sadness|ˈsædnəs|nỗi buồn"]),
 fw("The noise of the engines was ___. Nobody could hear a word. (DEAF)", "deafening", "deaf → deafening: inh tai.", "was + tính từ chỉ tính chất.", "Tiếng động cơ inh tai. Chẳng ai nghe được lời nào.", ["deafening|ˈdefnɪŋ|inh tai"]),
 fw("They are going to ___ the road so that two buses can pass. (WIDE)", "widen", "wide → widen: mở rộng.", "going to + động từ.", "Họ sắp mở rộng con đường để hai xe buýt đi lọt.", ["widen|ˈwaɪdn|mở rộng"]),
 fw("Please ___ that all the windows are closed before you leave. (SURE)", "ensure", "sure → ensure: đảm bảo.", "Please + động từ.", "Hãy đảm bảo mọi cửa sổ đã đóng trước khi bạn về.", ["ensure|ɪnˈʃʊə|đảm bảo"]),
 fw("The panda was once on the list of ___ animals. (DANGER)", "endangered", "danger → endanger → endangered: có nguy cơ tuyệt chủng.", "Trước animals cần tính từ.", "Gấu trúc từng nằm trong danh sách động vật có nguy cơ tuyệt chủng.", ["endangered|ɪnˈdeɪndʒəd|bị đe dọa tuyệt chủng"]),
 fw("My coach's kind words were a great ___ to me. (COURAGE)", "encouragement", "courage → encourage → encouragement: sự động viên.", "a great + danh từ.", "Lời nói tử tế của huấn luyện viên là sự động viên lớn với tôi.", ["encouragement|ɪnˈkʌrɪdʒmənt|sự động viên"]),
 fw("What is the ___ of the tallest building in your city? (HIGH)", "height", "high → height: chiều cao.", "the … of → danh từ.", "Tòa nhà cao nhất thành phố bạn cao bao nhiêu?", ["height|haɪt|chiều cao"]),
 fw("There was no ___ to the plan, so it was accepted at once. (OPPOSE)", "opposition", "oppose → opposition: sự phản đối.", "no + danh từ.", "Không ai phản đối kế hoạch nên nó được thông qua ngay.", ["opposition|ˌɒpəˈzɪʃn|sự phản đối"]),
], """• sadness, encouragement, height, opposition. • deafening, endangered. • widen, ensure.""")

errors = ([
 fix("My father bought tickets for my sister and [I].", "me", "Sau giới từ for dùng tân ngữ.", "→ for my sister and me.", "Bố mua vé cho chị gái và tôi."),
 fix("The old boat has a very [power] engine.", "powerful", "Trước danh từ engine cần tính từ.", "power → powerful.", "Chiếc thuyền cũ có động cơ rất khỏe."),
 fix("The tunnel [link] the island to the mainland was closed last night.", "linking|which links|that links", "Rút gọn mệnh đề quan hệ chủ động → V-ing.", "= which links → linking.", "Đường hầm nối đảo với đất liền đã đóng cửa tối qua."),
 fix("Neither the coach nor the players [was] ready for the photograph.", "were", "neither … nor: động từ chia theo chủ ngữ gần nhất.", "the players → were.", "Cả huấn luyện viên lẫn cầu thủ đều chưa sẵn sàng chụp ảnh."),
 fix("My cousin was born [in] the morning of the first of June.", "on", "on the morning of + ngày cụ thể.", "→ on the morning of.", "Em họ tôi sinh vào buổi sáng mồng một tháng Sáu."),
], """• for … and me. • powerful + N. • linking (rút gọn chủ động). • neither … nor + V theo chủ ngữ gần. • on the morning of.""")

preps = ([
 pp("If you copy your homework, you will get ___ trouble.", "into|in", "get into trouble: gặp rắc rối.", "→ get into trouble.", "Nếu chép bài tập, em sẽ gặp rắc rối."),
 pp("I came ___ this old photo while I was looking for a pen.", "across|upon", "come across: tình cờ thấy.", "→ came across.", "Tôi tình cờ thấy tấm ảnh cũ này khi đang tìm bút."),
 pp("Her parents don't approve ___ her plan to leave school.", "of", "approve of: tán thành.", "→ approve of.", "Bố mẹ không tán thành việc cô ấy định bỏ học."),
 pp("Nobody should look down ___ people who do hard work with their hands.", "on|upon", "look down on: coi thường.", "→ look down on.", "Không ai nên coi thường người lao động chân tay vất vả."),
 pp("How do you put up ___ that noise every night?", "with", "put up with: chịu đựng.", "→ put up with.", "Làm sao bạn chịu được tiếng ồn đó mỗi đêm?"),
], """• get into trouble; come across; approve of; look down on; put up with.""")

cl = ("Đọc bài về đèn giao thông và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""The first traffic light in the world stood outside the Houses of Parliament in London. It was put {1} in December 1868, long before there were any cars. The problem at that time was horses. The street was so {2} that members of Parliament could hardly cross it to get to work.

The man who designed it was a railway engineer, so he {3} the idea from the railways. Trains already used red for “stop”. At night the light burned gas, and a policeman had to turn it {4} hand. It worked well, but not for long. A few weeks later, gas {5} from a pipe and the light blew up. The policeman was badly hurt, and nobody in London wanted {6} one for many years.

Modern lights are run by computers, and at some crossings they can “see” a bus and let it {7} first. But a red light still annoys people as much as ever. The next time you are waiting at one, think of that policeman. You may be late, but {8} least the light is not going to explode.""",
[
 ("up|on|off|out", "put up: dựng lên.", "Cột đèn → put up.", ("put on: mặc.", "put off: hoãn.", "put out: dập tắt.")),
 ("busy|busily|business|busyness", "so + tính từ + that.", "→ so busy that.", ("Trạng từ.", "business: việc kinh doanh.", "Danh từ, không đứng sau so như vậy.")),
 ("borrowed|lent|owed|hired", "borrow from: mượn từ.", "from the railways → borrowed.", ("lend to: cho mượn.", "owe to: nợ, có được nhờ.", "hire: thuê.")),
 ("by|with|at|in", "by hand: bằng tay.", "→ turn it by hand.", ("Không nói with hand.", "at hand: ở gần.", "in hand: đang có trong tay.")),
 ("escaped|spilt over|dropped|left out", "escape: rò, thoát ra (khí).", "gas … from a pipe → escaped.", ("spill over: tràn ra (chất lỏng), sai nghĩa.", "drop: rơi, không dùng cho khí rò.", "leave out: bỏ sót.")),
 ("another|other|others|the other", "another one: một cái nữa.", "+ one số ít → another.", ("other + danh từ số nhiều.", "others không đi với one.", "the other one: cái còn lại trong hai cái.")),
 ("go|to go|going|goes", "let somebody V.", "→ let it go first.", ("let không đi với to V.", "let không đi với V-ing.", "let không đi với động từ chia.")),
 ("at|in|on|by", "at least: ít nhất.", "→ at least.", ("Không nói in least.", "Không nói on least.", "Không nói by least.")),
],
"""• put up; so busy that; borrow from; by hand; escape (khí rò ra); another one; let it go; at least.""",
"""Chiếc đèn giao thông đầu tiên trên thế giới đứng bên ngoài tòa nhà Quốc hội ở Luân Đôn. {1}Nó được dựng lên vào tháng 12 năm 1868, rất lâu trước khi có ô tô. Vấn đề hồi ấy là ngựa. {2}Con phố đông đến nỗi các nghị sĩ khó mà băng qua để đi làm.

{3}Người thiết kế nó là một kĩ sư đường sắt, nên ông mượn ý tưởng từ ngành đường sắt. Tàu hỏa vốn đã dùng màu đỏ để báo “dừng”. {4}Ban đêm đèn đốt bằng khí ga, và một viên cảnh sát phải xoay nó bằng tay. Nó hoạt động tốt, nhưng không được lâu. {5}Vài tuần sau, khí ga rò ra từ một đường ống và chiếc đèn nổ tung. {6}Viên cảnh sát bị thương nặng, và suốt nhiều năm không ai ở Luân Đôn muốn có thêm một chiếc nữa.

{7}Đèn ngày nay do máy tính điều khiển, và ở một số ngã tư, chúng có thể “nhìn” thấy xe buýt và cho xe đi trước. Nhưng đèn đỏ thì vẫn làm người ta bực mình như xưa. Lần tới khi phải đợi đèn đỏ, hãy nghĩ tới viên cảnh sát kia. {8}Bạn có thể đến muộn, nhưng ít nhất cái đèn sẽ không nổ.""")

reading = ("Đọc bài về người đàn ông bán băng và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""In the winter of 1806 a young man from Boston filled a ship with ice and sent it to the Caribbean. His name was Frederic Tudor, he was twenty-two, and most people who knew him thought that he had lost his mind. No captain wanted to carry the ice, so he had to buy a ship of his own. A local newspaper told its readers that the story was not a joke.

The strange thing is that the ice arrived. A good part of it was still solid when the ship reached the hot island of Martinique. What Tudor had not thought about was the customers. They had never seen ice before. They did not know how to keep it or what to do with it, and it soon turned into water in front of their eyes. He lost a great deal of money.

A sensible man would have gone home and sold something else. Tudor went home and thought about his mistakes. He learned that ice lasts far longer if it is packed in sawdust, the fine wood powder that factories were throwing away. He built special houses for it with thick double walls. And, most cleverly, he taught people to want it. He sometimes gave ice to bars for nothing, so that their customers could try a cold drink. Someone who had tasted one in July rarely went back to a warm one.

It took him years, and he was in debt for many of them. But by the 1830s his ships were carrying New England ice as far as India, and he became one of the richest men in Boston. The trade that he had invented disappeared only when people learned to make ice with machines.

I often think of him when I open our freezer. My mother keeps fish in it, my father keeps his fishing worms, and at the very back there is a snowball that my brother made in Sa Pa four years ago. He says that he is waiting for the right customer.""",
[
 ask("What did people in Boston think of Tudor's first voyage?", "It was a mad idea.|It was a clever joke.|It was against the law.|It would make him rich.", "Tìm ý: “most people who knew him thought that he had lost his mind”.", "lost his mind = điên.", ("Tờ báo phải nói rõ đây không phải chuyện đùa.", "Bài không nhắc tới luật.", "Không ai tin là ông sẽ giàu."), "Người Boston nghĩ gì về chuyến đi đầu tiên của Tudor? – Đó là một ý tưởng điên rồ."),
 ask("Why did he lose money in Martinique?", "People there didn't know how to use ice.|All the ice melted on the way.|The ship arrived too late.|Another man was selling ice there.", "Tìm ý: “They did not know how to keep it or what to do with it”.", "Khách hàng không biết dùng băng.", ("Phần lớn băng vẫn còn khi tới nơi.", "Bài không nói tàu đến muộn.", "Dân đảo chưa từng thấy băng."), "Vì sao ông lỗ ở Martinique? – Dân ở đó không biết dùng băng."),
 ask("Why was sawdust a good choice?", "It kept the ice frozen and was waste from factories.|It made the ice look cleaner.|It was sold in every port.|It could be used to make drinks.", "Tìm ý: “ice lasts far longer”; “factories were throwing away”.", "Mùn cưa giữ băng lâu và vốn là đồ bỏ đi.", ("Bài không nói vậy.", "Bài không nói vậy.", "Mùn cưa chỉ để bọc băng."), "Vì sao mùn cưa là lựa chọn tốt? – Nó giữ băng không tan và là phế thải của nhà máy."),
 ask("Why did he give ice away?", "To make people want to buy it later|Because it was melting|To help poor families|Because the bars refused to pay", "Suy luận: ai đã uống đồ lạnh thì hiếm khi quay lại đồ ấm.", "Cho dùng thử để tạo khách hàng.", ("Bài không nói vậy.", "Bài không nhắc tới người nghèo.", "Ông tự nguyện cho không."), "Vì sao ông cho băng miễn phí? – Để sau này người ta muốn mua."),
 ask("What does the writer do in the last paragraph?", "Joke about things in the family freezer|Explain how a freezer works|Complain about the smell of fish|Advise readers to sell snow", "Mục đích đoạn: kể chuyện vui về tủ đá nhà mình.", "Quả cầu tuyết “đợi đúng khách hàng” là lời đùa.", ("Không giải thích cách hoạt động.", "Không phàn nàn mùi cá.", "Không khuyên độc giả điều gì."), "Tác giả làm gì ở đoạn cuối? – Đùa về những thứ trong tủ đá gia đình."),
], """• lose one's mind: mất trí. • solid: rắn. • sawdust: mùn cưa. • debt: nợ. • trade: ngành buôn bán. • freezer: tủ đá. • worm: con giun.
Mẹo làm bài: “What Tudor had not thought about was …” là câu nhấn mạnh, thường chứa đáp án cho câu hỏi nguyên nhân.""",
"""Mùa đông năm 1806, một chàng trai Boston chất đầy băng lên một con tàu và gửi nó tới vùng Ca-ri-bê. Anh tên là Frederic Tudor, hai mươi hai tuổi, và hầu hết những người quen biết đều nghĩ anh đã mất trí. Không thuyền trưởng nào muốn chở băng, nên anh phải tự mua một con tàu. Một tờ báo địa phương phải báo với độc giả rằng đây không phải chuyện đùa.

Lạ một điều là băng tới nơi thật. Một phần khá lớn vẫn còn rắn khi tàu tới hòn đảo Martinique nóng bức. Điều Tudor không nghĩ tới là khách hàng. Họ chưa từng thấy băng. Họ không biết giữ nó thế nào hay dùng nó làm gì, và chẳng mấy chốc nó tan thành nước ngay trước mắt họ. Anh lỗ rất nhiều tiền.

Một người khôn ngoan hẳn sẽ về nhà và bán thứ khác. Tudor về nhà và suy nghĩ về những sai lầm của mình. Ông biết được rằng băng giữ được lâu hơn nhiều nếu bọc trong mùn cưa, thứ bột gỗ mịn mà các nhà máy đang vứt đi. Ông xây những căn nhà đặc biệt cho băng, có tường đôi thật dày. Và khôn nhất là ông dạy người ta biết thèm băng. Đôi khi ông cho không các quán bar băng để khách uống thử đồ lạnh. Ai đã nếm đồ lạnh vào tháng Bảy thì hiếm khi quay lại đồ ấm.

Ông mất nhiều năm, và phần lớn thời gian đó ông mắc nợ. Nhưng tới những năm 1830, tàu của ông đã chở băng của vùng New England tới tận Ấn Độ, và ông trở thành một trong những người giàu nhất Boston. Ngành buôn do ông tạo ra chỉ biến mất khi người ta học được cách làm băng bằng máy.

Tôi hay nghĩ tới ông khi mở tủ đá nhà mình. Mẹ để cá trong đó, bố để giun câu cá, và ở tít trong cùng có một quả cầu tuyết mà em trai tôi nặn ở Sa Pa bốn năm trước. Em bảo em đang đợi đúng khách hàng.""")

op = ("Đọc bài về chiếc hộp cúc áo của bà và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""My grandmother never throws a button away. She keeps them all in an old cake tin, and there must be {1} than a thousand of them. When I was small, I used {2} sit on the kitchen floor and arrange them in long lines, like soldiers.

Each button has a story. A big green one came from the coat that she {3} wearing when she met my grandfather. A tiny white one belonged {4} my mother's first dress. “Clothes wear {5},” Grandma says, “but buttons live for ever.”

Last week I lost a button from my school shirt, ten minutes {6} the bus left. Grandma opened the tin, put {7} hand in without looking, and took out exactly the right one. I asked her {8} she had done it. “I sewed that shirt,” she said. “I always keep one for the day when you lose it.\"""",
[
 ("more", "more than + số.", "→ more than a thousand."),
 ("to", "used to V: từng thường làm.", "→ used to sit."),
 ("was", "Quá khứ tiếp diễn: đang mặc lúc gặp ông.", "… wearing when she met → was."),
 ("to", "belong to: thuộc về.", "→ belonged to."),
 ("out", "wear out: sờn rách, hỏng.", "→ Clothes wear out."),
 ("before", "Mười phút trước khi xe chạy.", "→ ten minutes before."),
 ("her|one|a", "put her hand in: thò tay vào.", "Grandma → her hand."),
 ("how", "ask how: hỏi bằng cách nào.", "… she had done it → how."),
],
"""• more than; used to V; was wearing; belong to; wear out; ten minutes before; her hand; how.""",
"""Bà tôi không bao giờ vứt một chiếc cúc nào. {1}Bà cất hết trong một hộp bánh cũ, và hẳn phải có hơn một nghìn chiếc. {2}Hồi nhỏ, tôi thường ngồi trên sàn bếp xếp chúng thành những hàng dài, như những người lính.

Mỗi chiếc cúc có một câu chuyện. {3}Chiếc to màu xanh lá là từ cái áo khoác bà đang mặc khi gặp ông tôi. {4}Chiếc trắng tí xíu là của chiếc váy đầu tiên của mẹ tôi. {5}“Quần áo thì sờn rách,” bà nói, “nhưng cúc áo sống mãi.”

{6}Tuần trước, áo đồng phục của tôi bị mất một chiếc cúc, mười phút trước khi xe buýt chạy. {7}Bà mở hộp, thò tay vào mà không cần nhìn, và lấy ra đúng chiếc cần tìm. {8}Tôi hỏi bà làm thế nào mà được vậy. “Bà may chiếc áo ấy mà,” bà nói. “Lúc nào bà cũng giữ sẵn một chiếc cho cái ngày cháu làm mất.\"""")

rws = ([
 re_("People say that the painter lived in this hut. → The painter is said ___ in this hut.", ["to have lived"], "is said + to have V3 (việc trước đó).", "lived → to have lived.", "Người ta nói người họa sĩ từng sống trong túp lều này."),
 re_("“I'm sorry I woke you up,” said Duc. → Duc apologised ___ me up.", ["for waking", "for having woken"], "apologise for V-ing.", "→ for waking.", "Đức xin lỗi vì đã đánh thức tôi."),
 re_("My bike is heavier than yours. → Your bike is not ___ mine.", ["as heavy as", "so heavy as"], "not as + adj + as: không … bằng.", "→ as heavy as.", "Xe đạp của bạn không nặng bằng xe tôi."),
 re_("She started to feel better only after she had slept. → It was not ___ she had slept that she started to feel better.", ["until", "until after"], "It was not until … that: mãi đến khi … mới.", "→ until.", "Mãi đến khi ngủ dậy cô ấy mới thấy khá hơn."),
 re_("It's the first time Uncle Bay has used a computer. → Uncle Bay has ___ a computer before.", ["never used"], "This is the first time = have never … before.", "→ never used.", "Trước đây chú Bảy chưa bao giờ dùng máy tính."),
 re_("Take some coins because you may need to use the phone. → Take some coins in ___ to use the phone.", ["case you need", "case you might need", "case you should need", "case you have"], "in case + mệnh đề: phòng khi.", "→ case you need.", "Hãy mang theo ít tiền xu phòng khi cần gọi điện."),
], """• is said to have V3. • apologise for V-ing. • not as … as. • It was not until … that. • have never … before. • in case + mệnh đề.""")

kws = ([
 key("I'm not going to lend him any more money. (INTENTION) → I have ___ him any more money.", ["no intention of lending", "no intention of giving"], "have no intention of V-ing: không định.", "→ no intention of lending.", "Tôi không có ý định cho anh ta vay thêm tiền."),
 key("Suddenly we saw a fox behind the barn. (SIGHT) → Suddenly we ___ a fox behind the barn.", ["caught sight of"], "catch sight of: chợt nhìn thấy.", "→ caught sight of.", "Bỗng nhiên chúng tôi nhìn thấy một con cáo sau nhà kho."),
 key("The referee was about to blow his whistle when a dog ran onto the pitch. (POINT) → The referee was ___ his whistle when a dog ran onto the pitch.", ["on the point of blowing"], "be on the point of V-ing: sắp.", "→ on the point of blowing.", "Trọng tài sắp thổi còi thì một con chó chạy vào sân."),
 key("Hung has a good relationship with his neighbours. (GETS) → Hung ___ his neighbours.", ["gets on well with", "gets on very well with", "gets on really well with", "gets along very well with", "gets along well with", "gets on with", "gets along with"], "get on well with: hòa thuận với.", "→ gets on well with.", "Hùng hòa thuận với hàng xóm."),
 key("“You'll be sorry if you touch my bike again,” Bao told me. (THREATENED) → Bao ___ me sorry if I touched his bike again.", ["threatened to make"], "threaten to V: dọa.", "→ threatened to make me sorry.", "Bảo dọa sẽ cho tôi biết tay nếu còn động vào xe cậu ấy."),
], """• no intention of V-ing. • catch sight of. • on the point of V-ing. • get on well with. • threaten to V.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Megan kể cho Jack nghe về lần đầu đi trượt tuyết của mình. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Jack: Megan! How was your skiing holiday? Were you any good?
Megan: Good? Jack, I'd never put on a pair of skis in my life. I spent the first morning lying on my back.
Jack: Was it busy?
Megan: No, that was the best thing. It was so early in the season that we had the whole hill to ourselves. It was like a big white park.
Jack: So nobody saw you fall.
Megan: One person did. On the last day a man in a yellow hat came down behind me, shouted something, and pushed me straight into the snow!
Jack: How awful! Did he stop?
Megan: No, he just went on. I was furious. I stood up and shouted at him all the way down the hill.
Jack: Did you find him?
Megan: Yes, in the café. I knew him at once by that silly hat. I walked up to his table and told him exactly what I thought of him.
Jack: And what did he say?
Megan: He was very polite. He asked me if I'd seen the tree.
Jack: What tree?
Megan: The one that I was heading for, Jack. He'd saved my life. So I bought him lunch.""",
[
 lq("What do we learn about Megan?", "She was a complete beginner.|She skis every winter.|She learned to ski as a child.|She works at a ski school.", "“I'd never put on a pair of skis in my life.”", ("Đây là lần đầu tiên.", "Cô chưa từng đi giày trượt.", "Bài không nói vậy."), "Ta biết gì về Megan? – Cô hoàn toàn mới tập trượt."),
 lq("What did Megan like about the hill?", "There were hardly any people.|It was not very high.|It was near the hotel.|The snow was soft.", "“we had the whole hill to ourselves”", ("Bài không nói về độ cao.", "Bài không nhắc tới khách sạn.", "Bài không nói tuyết mềm."), "Megan thích gì ở ngọn đồi? – Hầu như không có người."),
 lq("How did Megan recognise the man in the café?", "By what he was wearing|By his voice|By his laugh|By his skis", "“I knew him at once by that silly hat.”", ("Bài không nói cô nhận ra giọng.", "Bài không nhắc tới tiếng cười.", "Bài không nhắc tới ván trượt của anh."), "Megan nhận ra người đàn ông nhờ đâu? – Nhờ thứ anh đội trên đầu."),
 lq("Why had the man pushed Megan?", "She was going to hit a tree.|He couldn't stop.|He was angry with her.|He thought she was a friend.", "“The one that I was heading for, Jack. He'd saved my life.”", ("Anh cố ý đẩy.", "Anh rất lịch sự.", "Bài không nói vậy."), "Vì sao người đàn ông đẩy Megan? – Cô sắp đâm vào cây."),
 lq("How did Megan feel about the man in the end?", "Grateful|Frightened|Furious|Jealous", "Suy luận: cô mời anh ăn trưa vì anh đã cứu cô.", ("Cô không sợ.", "Đó là cảm giác lúc đầu.", "Bài không cho thấy điều đó."), "Cuối cùng Megan thấy thế nào về người đàn ông? – Biết ơn."),
], """• ski: trượt tuyết; ván trượt. • to ourselves: cho riêng mình. • furious: tức điên. • head for: đi thẳng về phía. • save somebody's life: cứu mạng.
Mẹo làm bài: cảm xúc của người nói có thể thay đổi; chú ý từ “in the end” trong câu hỏi.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một phụ nữ gọi điện tới báo địa phương để đăng tin tìm mèo lạc. Hoàn thành mẩu tin, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Clerk: Evening News, small advertisements. Can I help you?
Sophie: Yes, please. I've lost my cat, and I'd like to put a notice in the paper.
Clerk: I'm sorry to hear that. When did you last see him?
Sophie: On Monday. He went out after breakfast and he didn't come back.
Clerk: And what does he look like?
Sophie: He's grey, with one white ear. And he's rather fat.
Clerk: What's his name?
Sophie: Button. B, U, double T, O, N.
Clerk: Lovely. Where do you live, Miss Hill?
Sophie: Near the hospital, in Castle Road.
Clerk: Is there a reward for the person who finds him?
Sophie: Yes, forty pounds. And my number is three double six, one five eight.
Clerk: Right. The notice will be in the paper on Friday. That's five pounds, please.
Sophie: Thank you. Oh, wait a minute. There's something moving in the washing basket.
Clerk: Is it grey?
Sophie: Yes. With one white ear.""",
[
 ln("Last seen: on ___", "Monday", "“When did you last see him?” – “On Monday.”", "Thấy lần cuối: thứ Hai."),
 ln("Grey cat with one white ___", "ear", "“He's grey, with one white ear.”", "Mèo xám, một tai trắng."),
 ln("Name: ___", "Button", "“B, U, double T, O, N”", "Tên: Button."),
 ln("Lost near the hospital, in ___ Road", "Castle", "“Near the hospital, in Castle Road.”", "Lạc ở gần bệnh viện, đường Castle."),
 ln("Reward: £___", "40|forty", "“Yes, forty pounds.”", "Tiền thưởng: 40 bảng."),
 ln("Phone: 366 ___", "158|1 5 8|one five eight", "“three double six, one five eight”", "Điện thoại: 366 158."),
], """• notice: tin nhắn, thông báo. • reward: tiền thưởng. • washing basket: giỏ đồ giặt. • double T: hai chữ T.
Mẹo làm bài: khi người nói đánh vần, viết ngay từng chữ; “double” nghĩa là viết hai lần.""")

build(43, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
