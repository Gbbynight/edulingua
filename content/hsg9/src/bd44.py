from kit9 import *

mcq = ([
 mc(G, "I think the shop closes at nine, ___?", "doesn't it|don't I|does it|isn't it", "I think + mệnh đề → câu hỏi đuôi theo mệnh đề sau.", "the shop closes → doesn't it?", ("Đuôi không theo I think.", "Vế trước khẳng định → đuôi phủ định.", "closes là động từ thường → does."), "Tôi nghĩ cửa hàng đóng cửa lúc chín giờ, phải không?"),
 mc(G, "Out ___ when the farmer opened the gate.", "ran the goats|did the goats run|the goats did run|were the goats run", "Trạng từ chỉ hướng đứng đầu → đảo động từ chính.", "→ Out ran the goats.", ("Không dùng trợ động từ.", "Thiếu đảo ngữ.", "Sai cấu trúc."), "Bác nông dân vừa mở cổng, đàn dê ùa ra."),
 mc(G, "The storm brought down three trees, ___ long delays on the railway.", "causing|caused|to cause|which causing", "V-ing chỉ kết quả của cả mệnh đề trước.", "→ causing long delays.", ("Cần từ nối nếu dùng động từ chia.", "to cause chỉ mục đích.", "Thừa which."), "Cơn bão làm đổ ba cái cây, khiến đường sắt bị chậm trễ rất lâu."),
 mc(G, "Do you have any objections to ___ the window?", "my opening|I open|open|my open", "objection to + (tính từ sở hữu) + V-ing.", "→ my opening the window.", ("Sau giới từ không dùng mệnh đề như vậy.", "Sau giới từ cần V-ing.", "Sau my cần V-ing."), "Bạn có phản đối việc tôi mở cửa sổ không?"),
 mc(G, "The stolen painting was described ___ a small portrait of a boy.", "as|like|to|for", "describe something as: mô tả là.", "→ described as.", ("Không nói described like.", "describe something to somebody.", "Không nói described for."), "Bức tranh bị mất được mô tả là một bức chân dung nhỏ vẽ một cậu bé."),
 mc(G, "Scarcely ___ asleep when the baby began to cry.", "had I fallen|I had fallen|did I fall|have I fallen", "Scarcely had S V3 when …: vừa mới … thì.", "→ had I fallen.", ("Thiếu đảo ngữ.", "Cần quá khứ hoàn thành.", "Cần had, không dùng have."), "Tôi vừa chợp mắt thì em bé bắt đầu khóc."),
 mc(V, "The council has promised to put a ___ to noisy building work at night.", "stop|finish|close|break", "put a stop to: chấm dứt.", "→ put a stop to.", ("Không có cụm này.", "Không có cụm này với mạo từ a.", "Không có cụm này."), "Hội đồng hứa sẽ chấm dứt việc xây dựng ồn ào ban đêm."),
 mc(V, "This is the best detective story ever! I simply can't put it ___.", "down|off|up|away", "can't put a book down: hay đến mức không rời ra được.", "→ put it down.", ("put off: hoãn.", "put up: dựng lên.", "put away: cất đi, không dùng trong cụm này."), "Đây là truyện trinh thám hay nhất từ trước tới nay! Tôi không rời ra được."),
 mc(V, "The handwriting was so bad that I couldn't make ___ a single word.", "out|up|off|for", "make out: đọc ra, nhìn ra.", "→ make out a single word.", ("make up: bịa ra.", "make off: chuồn mất.", "make for: đi về phía."), "Chữ xấu đến mức tôi không đọc nổi từ nào."),
 mc(V, "You should check ___ at the hotel before six, or they may give your room away.", "in|out|up|over", "check in: làm thủ tục nhận phòng.", "Trước sáu giờ kẻo mất phòng → check in.", ("check out: trả phòng.", "check up on: kiểm tra.", "check over: xem xét kĩ."), "Bạn nên nhận phòng khách sạn trước sáu giờ, kẻo họ giao phòng cho người khác."),
 mc(V, "She is shy by ___, but on stage she is a different person.", "nature|birth place|character|herself", "by nature: bản tính.", "→ shy by nature.", ("Không có cụm này.", "Nói in character, không nói by character theo nghĩa này.", "by herself: một mình."), "Bản tính cô ấy nhút nhát, nhưng lên sân khấu cô là một người khác."),
 mc(C, "“I love your new glasses!” – “___”", "Thank you. I'm glad you like them.|Yes, they are mine.|You're welcome.|I don't agree with you at all.", "Đáp lại lời khen: cảm ơn.", "Lời khen → Thank you.", ("Không đáp lại lời khen.", "Dùng khi được cảm ơn.", "Bất lịch sự, sai tình huống."), "“Mình thích kính mới của bạn quá!” – “Cảm ơn bạn. Mình vui vì bạn thích.”"),
], """• I think … closes, doesn't it? • Out ran the goats. • …, causing. • objection to V-ing. • described as. • Scarcely had … when. • put a stop to; can't put it down; make out; check in; by nature.""")

wfs = ([
 fw("I'm sorry. I ___ took your umbrella instead of mine. (ACCIDENT)", "accidentally", "accident → accidental → accidentally: vô tình.", "Bổ nghĩa cho took → trạng từ.", "Tôi xin lỗi. Tôi vô tình lấy ô của bạn thay vì ô của mình.", ["accidentally|ˌæksɪˈdentəli|vô tình"]),
 fw("We need a ___ for our goalkeeper, who has broken a finger. (PLACE)", "replacement", "place → replace → replacement: người thay thế.", "a + danh từ.", "Chúng tôi cần người thay thủ môn vì cậu ấy bị gãy ngón tay.", ["replacement|rɪˈpleɪsmənt|người/vật thay thế"]),
 fw("The river water is brown and quite ___. (DRINK)", "undrinkable", "drink → drinkable → undrinkable: không uống được.", "quite + tính từ; nước màu nâu → nghĩa phủ định.", "Nước sông màu nâu và hoàn toàn không uống được.", ["undrinkable|ʌnˈdrɪŋkəbl|không uống được"]),
 fw("We apologise for any ___ during the repair of the lift. (CONVENIENT)", "inconvenience", "convenient → inconvenience: sự bất tiện.", "any + danh từ; lời xin lỗi → bất tiện.", "Chúng tôi xin lỗi vì mọi sự bất tiện trong lúc sửa thang máy.", ["inconvenience|ˌɪnkənˈviːniəns|sự bất tiện"]),
 fw("They stuck posters on every wall to ___ the concert. (PUBLIC)", "publicise|publicize", "public → publicise: quảng bá.", "to + động từ (mục đích).", "Họ dán áp phích khắp các bức tường để quảng bá buổi hòa nhạc.", ["publicise|ˈpʌblɪsaɪz|quảng bá"]),
 fw("Don't be ___ by one bad mark. (HEART)", "disheartened", "heart → dishearten → disheartened: nản lòng.", "be + V3 mang nghĩa nản.", "Đừng nản lòng vì một điểm kém.", ["disheartened|dɪsˈhɑːtnd|nản lòng"]),
 fw("It is ___ to read another person's letters. (HONOUR)", "dishonourable|dishonorable", "honour → dishonourable: không đứng đắn, đáng hổ thẹn.", "It is + tính từ, nghĩa chê.", "Đọc trộm thư của người khác là việc đáng hổ thẹn.", ["dishonourable|dɪsˈɒnərəbl|đáng hổ thẹn"]),
 fw("The climbers were ___ dressed for such cold weather, and two of them became ill. (ADEQUATE)", "inadequately", "adequate → inadequately: không đầy đủ.", "Bổ nghĩa cho dressed → trạng từ, nghĩa phủ định.", "Những người leo núi mặc không đủ ấm cho thời tiết lạnh như vậy, và hai người đã bị ốm.", ["inadequately|ɪnˈædɪkwətli|không đầy đủ"]),
], """• accidentally, inadequately. • replacement, inconvenience. • undrinkable, disheartened, dishonourable. • publicise.""")

errors = ([
 fix("A large [amount] of tourists visit the pagoda in spring.", "number", "a large number of + danh từ đếm được số nhiều.", "tourists → number.", "Rất đông du khách thăm chùa vào mùa xuân."),
 fix("I still remember the day [which] we first met.", "when|on which|that", "Trạng từ quan hệ chỉ thời gian: when.", "the day when.", "Tôi vẫn nhớ ngày chúng ta gặp nhau lần đầu."),
 fix("Be quiet! There's a [slept] baby in the next room.", "sleeping", "sleeping baby: em bé đang ngủ.", "Nghĩa chủ động → V-ing.", "Yên lặng nào! Có em bé đang ngủ ở phòng bên."),
 fix("The number of electric buses [are] growing every year.", "is", "The number of + N số nhiều + V số ít.", "→ is growing.", "Số xe buýt điện tăng lên mỗi năm."),
 fix("It [spends] about two hours to drive to the coast.", "takes", "It takes + thời gian + to V.", "→ It takes.", "Lái xe ra biển mất khoảng hai tiếng."),
], """• a large number of. • the day when. • sleeping baby. • The number of … is. • It takes … to V.""")

preps = ([
 pp("Please find ___ what time the last bus leaves.", "out", "find out: tìm hiểu.", "→ find out.", "Hãy tìm hiểu xem chuyến xe buýt cuối chạy lúc mấy giờ."),
 pp("When she heard the news, she was ___ the moon.", "over", "over the moon: sung sướng vô cùng.", "Thành ngữ → over.", "Khi nghe tin, cô ấy sướng như lên tiên."),
 pp("I'm rather doubtful ___ his plan to cycle to China.", "about|of", "doubtful about: nghi ngờ.", "→ doubtful about.", "Tôi khá nghi ngờ kế hoạch đạp xe sang Trung Quốc của anh ấy."),
 pp("The twins shared the last cake ___ them.", "between", "between: giữa hai người.", "The twins (hai người) → between.", "Cặp song sinh chia nhau chiếc bánh cuối cùng."),
 pp("Most road accidents result ___ carelessness.", "from", "result from: là do.", "Nguyên nhân: carelessness → from.", "Phần lớn tai nạn giao thông là do bất cẩn."),
], """• find out; over the moon; doubtful about; between (hai người); result from + nguyên nhân.""")

cl = ("Đọc bài về một nghề đã biến mất và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""How did people get up for work before they had alarm clocks? In many British towns, they paid somebody to {1} them. These people were called knocker-ups, and some of them were still working in the middle of the twentieth century.

A knocker-up usually carried a long stick, light enough to lift and long enough to {2} a bedroom window upstairs. He or she tapped on the glass and did not leave {3} somebody appeared behind the curtain. A lady in East London used a pea-shooter instead. She blew dried peas {4} the windows, and it is said that she hardly ever missed.

The job was harder than it {5}. If you knocked too loudly, you woke the neighbours, who had not paid. If you knocked too softly, your customer slept on and {6} a day's pay. Most knocker-ups were old men and women, but some policemen did it too, in order to earn a little {7} money on their early walk.

There is one question that everybody asks: who woke the knocker-ups? The answer is quite simple. Most of them worked all night, came home at breakfast time, and slept in the day, {8} nobody was allowed to knock at their door.""",
[
 ("wake|awake|get up|rise", "wake somebody: đánh thức ai.", "+ them → wake.", ("awake thường là tính từ, không nói awake them theo nghĩa thường ngày này.", "get up: tự dậy.", "rise: tự dậy, mọc.")),
 ("reach|arrive|come|get", "reach + tân ngữ: với tới.", "→ reach a bedroom window.", ("arrive at/in.", "come to.", "get to.")),
 ("until|by the time|as long as|while", "not … until: cho tới khi.", "did not leave until.", ("by the time: tính đến lúc.", "as long as: miễn là.", "while: trong khi.")),
 ("at|on|in|to", "blow/shoot … at: nhắm vào.", "Nhắm vào cửa sổ → at.", ("Không diễn tả nhắm vào.", "Không diễn tả nhắm vào.", "Không diễn tả nhắm vào.")),
 ("sounds|listens|hears|says", "harder than it sounds: khó hơn ta tưởng khi nghe kể.", "→ than it sounds.", ("listen: lắng nghe.", "hear: nghe thấy.", "Không hợp nghĩa.")),
 ("lost|missed out|failed|wasted", "lose a day's pay: mất một ngày lương.", "→ lost.", ("miss out cần on.", "fail: thất bại, trượt.", "waste: lãng phí thứ mình đã có.")),
 ("extra|more of|another|plus", "a little extra money: thêm một ít tiền.", "Trước money cần tính từ → extra.", ("Thừa of.", "another + danh từ đếm được số ít.", "plus không đứng giữa a little và money.")),
 ("when|which|that|what", "in the day, when: ban ngày, lúc mà.", "Chỉ thời gian, mệnh đề đủ thành phần → when.", ("Mệnh đề sau đã đủ thành phần.", "that không đứng sau dấu phẩy.", "what không làm từ nối quan hệ.")),
],
"""• wake somebody; reach a window; not … until; blow … at; harder than it sounds; lose a day's pay; extra money; in the day, when.""",
"""Người ta dậy đi làm bằng cách nào khi chưa có đồng hồ báo thức? {1}Ở nhiều thị trấn nước Anh, họ trả tiền cho người đánh thức mình. Những người này được gọi là knocker-up, và một số vẫn còn làm nghề vào giữa thế kỉ hai mươi.

{2}Người đánh thức thường mang một cây gậy dài, đủ nhẹ để nhấc và đủ dài để với tới cửa sổ phòng ngủ tầng trên. {3}Người đó gõ vào kính và không rời đi cho đến khi có ai xuất hiện sau tấm rèm. Một bà ở Đông Luân Đôn lại dùng ống thổi đậu. {4}Bà thổi những hạt đậu khô vào cửa sổ, và người ta kể rằng bà hầu như không bao giờ trượt.

{5}Công việc này khó hơn ta tưởng. Nếu gõ quá mạnh, bạn đánh thức hàng xóm, những người không trả tiền. {6}Nếu gõ quá nhẹ, khách hàng ngủ tiếp và mất một ngày lương. {7}Phần lớn người làm nghề này là các ông bà già, nhưng một số cảnh sát cũng làm, để kiếm thêm chút tiền trong lúc đi tuần sớm.

Có một câu mà ai cũng hỏi: vậy ai đánh thức những người đánh thức? Câu trả lời khá đơn giản. {8}Phần lớn họ làm việc suốt đêm, về nhà vào giờ ăn sáng và ngủ ban ngày, lúc không ai được phép gõ cửa nhà họ.""")

reading = ("Đọc bài về vở kịch của trường và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Nobody wanted to be the tree. In our school play there were a king, a princess, four thieves and a talking horse, and on the day when our teacher read out the parts, mine was the last. I had no lines. I had to stand at the back of the stage for an hour and ten minutes with my arms up.

My parents were very kind about it. My father said that a forest without trees would look silly. My little brother asked if he could come and climb me. I decided to be ill on the night of the play, and I even practised coughing.

Then, at the last rehearsal, I noticed something. From where I stood, I could see everything that the audience could not. I saw the king's shaking knees. I saw that the princess had written her words on the inside of her fan. I began to learn all the parts, simply because there was nothing else to do. By the end of the week I knew the whole play better than the person who had written it, who was our teacher.

On the night, the hall was full. Everything went well until the second act, when the king opened his mouth and nothing came out. He looked at the thieves. The thieves looked at the horse. The front half of the horse said something to the back half. It was the longest silence that I have ever heard.

"Your daughter is waiting in the forest, my lord," said the tree.

There was a small gasp from the audience, and then a laugh, a warm one, and the king remembered who he was. After that I helped twice more. I spoke in a deep, slow voice, as I imagined that a tree would. At the end the applause was very loud, and our teacher pushed me to the front.

She has written a new play for next year. I have read it already. There is a rock in it, and eleven people have asked for the part.""",
[
 ask("How did the writer feel about the part at first?", "Disappointed|Proud|Nervous about the lines|Amused", "Suy luận: “Nobody wanted to be the tree”; “I decided to be ill”.", "Bạn ấy định giả ốm để khỏi diễn.", ("Lúc đầu bạn không tự hào.", "Vai này không có lời thoại.", "Người thân đùa chứ bạn không thấy vui."), "Lúc đầu người viết thấy thế nào về vai diễn? – Thất vọng."),
 ask("Why did the writer learn all the words of the play?", "Because standing still was boring|Because the teacher asked for help|Because the king was ill|Because the writer hoped to be the princess", "Tìm ý: “simply because there was nothing else to do”.", "Không có việc gì khác để làm nên học thuộc.", ("Cô giáo không nhờ.", "Nhà vua chỉ quên lời.", "Bài không nói vậy."), "Vì sao người viết học thuộc cả vở kịch? – Vì đứng yên thì chán."),
 ask("What went wrong in the second act?", "The king forgot his words.|The horse fell over.|The audience began to leave.|The lights went out.", "Tìm ý: “the king opened his mouth and nothing came out”.", "Nhà vua quên lời thoại.", ("Con ngựa chỉ thì thầm.", "Khán giả vẫn ngồi đó.", "Bài không nhắc tới đèn."), "Chuyện gì xảy ra ở màn hai? – Nhà vua quên lời."),
 ask("How did the audience react when the tree spoke?", "They were surprised and then pleased.|They were angry.|They didn't notice.|They shouted at the king.", "Tìm ý: “a small gasp … then a laugh, a warm one”.", "Ngạc nhiên rồi cười thân thiện.", ("Tiếng cười ấm áp, không giận.", "Họ có phản ứng rõ ràng.", "Bài không nói vậy."), "Khán giả phản ứng thế nào khi cái cây lên tiếng? – Ngạc nhiên rồi thích thú."),
 ask("Why do eleven people want to be a rock?", "The tree has made small parts popular.|The rock has the most lines.|They don't want to learn anything.|The teacher has promised them a prize.", "Suy luận: nhờ thành công của “cái cây”, vai nhỏ trở nên hấp dẫn.", "Mọi người thấy vai nhỏ cũng có thể tỏa sáng.", ("Bài không nói tảng đá có lời thoại.", "Ý chính là họ muốn được như cái cây.", "Bài không nhắc tới giải thưởng."), "Vì sao mười một người muốn đóng vai tảng đá? – Cái cây đã làm các vai nhỏ được ưa thích."),
], """• part: vai diễn. • line: lời thoại. • rehearsal: buổi tập kịch. • audience: khán giả. • fan: cái quạt. • gasp: tiếng thốt lên. • applause: tiếng vỗ tay.
Mẹo làm bài: bài kể chuyện vui thường để chi tiết quan trọng ở câu cuối; hãy nối nó với điều đã xảy ra trước đó.""",
"""Chẳng ai muốn làm cái cây. Vở kịch của trường tôi có một nhà vua, một công chúa, bốn tên trộm và một con ngựa biết nói, và hôm cô giáo đọc danh sách vai, vai của tôi ở cuối cùng. Tôi không có lời thoại. Tôi phải đứng ở cuối sân khấu suốt một tiếng mười phút, hai tay giơ lên.

Bố mẹ tôi rất tử tế về chuyện này. Bố nói khu rừng mà không có cây thì trông ngớ ngẩn. Em trai hỏi nó có được đến leo lên tôi không. Tôi quyết định sẽ ốm vào đêm diễn, thậm chí còn tập ho.

Rồi ở buổi tập cuối, tôi nhận ra một điều. Từ chỗ mình đứng, tôi thấy được mọi thứ khán giả không thấy. Tôi thấy đầu gối nhà vua run lên. Tôi thấy công chúa chép lời thoại vào mặt trong chiếc quạt. Tôi bắt đầu học thuộc tất cả các vai, đơn giản vì chẳng có việc gì khác để làm. Đến cuối tuần, tôi thuộc vở kịch hơn cả người viết ra nó, chính là cô giáo tôi.

Đêm diễn, hội trường chật kín. Mọi việc suôn sẻ cho tới màn hai, khi nhà vua mở miệng mà không nói được gì. Ông nhìn bọn trộm. Bọn trộm nhìn con ngựa. Nửa trước của con ngựa nói gì đó với nửa sau. Đó là khoảng lặng dài nhất tôi từng nghe.

"Con gái ngài đang đợi trong rừng, thưa bệ hạ," cái cây nói.

Khán giả khẽ ồ lên, rồi bật cười, tiếng cười ấm áp, và nhà vua nhớ ra mình là ai. Sau đó tôi còn giúp thêm hai lần. Tôi nói bằng giọng trầm và chậm, như tôi hình dung một cái cây sẽ nói. Cuối buổi, tiếng vỗ tay rất to, và cô giáo đẩy tôi lên phía trước.

Cô đã viết một vở mới cho năm sau. Tôi đã đọc rồi. Trong đó có một tảng đá, và mười một người đã xin đóng vai ấy.""")

op = ("Đọc bài về một con bù nhìn và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Birds were eating all the seeds in Uncle Tien's field, so he decided to {1} a scarecrow. He put an old jacket on two sticks and drew a terrible face {2} a rice bag. For three days not a single bird came near it. On the fourth day they were sitting on {3} head.

“They have got used {4} him,” said my uncle. So every evening he moved the scarecrow to a different corner. He changed its hat. He even gave it a radio, {5} played the news all day. It worked, and the seeds began to grow.

There was only {6} problem. One night a neighbour was walking home when he saw a man standing alone in the field. He said good evening, but he got no answer. He said it again, a little {7} loudly this time. Then a deep voice told him that heavy rain was on the way. The neighbour ran all the way home. {8} next morning, he told everyone that my uncle had a very strange new worker.""",
[
 ("make|build|create", "make a scarecrow: làm bù nhìn.", "→ decided to make."),
 ("on", "draw … on: vẽ lên.", "→ on a rice bag."),
 ("its|his", "Sở hữu của con bù nhìn.", "→ on its head."),
 ("to", "get used to: quen với.", "→ used to him."),
 ("which", "Mệnh đề quan hệ sau dấu phẩy chỉ vật.", "a radio, which."),
 ("one", "only one problem: chỉ một vấn đề.", "problem số ít → one."),
 ("more", "more loudly: to hơn.", "a little + so sánh hơn → more."),
 ("The|Early", "The next morning: sáng hôm sau.", "Kể chuyện quá khứ → The next morning."),
],
"""• make a scarecrow; draw on; its head; get used to; , which; only one problem; more loudly; the next morning.""",
"""{1}Lũ chim ăn hết hạt giống trên ruộng của chú Tiến, nên chú quyết định làm một con bù nhìn. {2}Chú khoác một chiếc áo cũ lên hai cái que và vẽ một khuôn mặt dữ tợn lên bao gạo. Suốt ba ngày, không một con chim nào tới gần. {3}Đến ngày thứ tư, chúng đậu trên đầu nó.

{4}“Chúng quen với nó rồi,” chú tôi nói. Vậy là mỗi tối chú dời con bù nhìn sang một góc khác. Chú thay mũ cho nó. {5}Chú còn cho nó một chiếc đài, suốt ngày phát tin tức. Cách đó hiệu quả, và hạt bắt đầu lên mầm.

{6}Chỉ có một vấn đề. Một đêm nọ, một bác hàng xóm đang đi bộ về nhà thì thấy một người đàn ông đứng một mình giữa ruộng. Bác chào, nhưng không ai đáp. {7}Bác chào lại, lần này to hơn một chút. Rồi một giọng trầm báo với bác rằng sắp có mưa to. Bác hàng xóm chạy một mạch về nhà. {8}Sáng hôm sau, bác kể với mọi người rằng chú tôi có một người làm mới rất lạ lùng.""")

rws = ([
 re_("You should call this number if there is any problem. → Should ___ any problem, call this number.", ["there be", "you have", "you encounter"], "Should there be … = If there is ….", "→ there be.", "Nếu có vấn đề gì, hãy gọi số này."),
 re_("I'm sorry I didn't listen to you. → If only ___ to you.", ["I had listened", "I'd listened"], "If only + quá khứ hoàn thành: giá mà đã.", "→ I had listened.", "Giá mà tôi đã nghe lời bạn."),
 re_("Although the ring was expensive, he bought it. → Expensive ___, he bought it.", ["as the ring was", "though the ring was", "as it was", "though it was"], "Adj + as + S + V: mặc dù.", "→ as the ring was.", "Dù chiếc nhẫn đắt, anh ấy vẫn mua."),
 re_("The guide stopped talking only when it began to rain. → Only when it began to rain ___ talking.", ["did the guide stop"], "Only when … + đảo ngữ ở mệnh đề chính.", "→ did the guide stop.", "Mãi khi trời bắt đầu mưa, hướng dẫn viên mới ngừng nói."),
 re_("I'm certain Vinh wasn't sleeping, because his light was on. → Vinh ___ sleeping, because his light was on.", ["can't have been", "couldn't have been", "cannot have been", "could not have been"], "can't have been V-ing: chắc chắn lúc đó không đang.", "→ can't have been.", "Vinh không thể đang ngủ được, vì đèn phòng cậu ấy sáng."),
 re_("When he was asked about the money, he turned red. → On ___ about the money, he turned red.", ["being asked"], "On + V-ing: ngay khi; bị động: being V3.", "→ being asked.", "Khi được hỏi về số tiền, anh ta đỏ mặt."),
], """• Should there be. • If only + had V3. • Expensive as … was. • Only when … did. • can't have been V-ing. • On being asked.""")

kws = ([
 key("We must delay the match until Sunday. (PUT) → The match must ___ until Sunday.", ["be put off", "be put back"], "put off: hoãn; bị động.", "→ be put off.", "Trận đấu phải hoãn tới Chủ nhật."),
 key("“You broke my camera, Khoa!” said Yen. (ACCUSED) → Yen ___ her camera.", ["accused Khoa of breaking", "accused Khoa of having broken"], "accuse somebody of V-ing: buộc tội.", "→ accused Khoa of breaking.", "Yến buộc tội Khoa làm hỏng máy ảnh của mình."),
 key("Nobody listened to the safety talk. (ATTENTION) → Nobody ___ the safety talk.", ["paid attention to", "paid any attention to", "was paying attention to"], "pay attention to: chú ý tới.", "→ paid attention to.", "Không ai chú ý tới bài nói về an toàn."),
 key("After a long talk we decided that he was right. (CONCLUSION) → After a long talk we ___ that he was right.", ["came to the conclusion", "reached the conclusion", "arrived at the conclusion"], "come to the conclusion that: đi đến kết luận.", "→ came to the conclusion.", "Sau một cuộc nói chuyện dài, chúng tôi kết luận rằng anh ấy đúng."),
 key("It was wrong of Tam not to tell his parents about the accident. (OUGHT) → Tam ___ his parents about the accident.", ["ought to have told"], "ought to have V3: đáng lẽ đã phải.", "→ ought to have told.", "Đáng lẽ Tâm phải kể với bố mẹ về vụ tai nạn."),
], """• be put off. • accuse somebody of V-ing. • pay attention to. • come to the conclusion that. • ought to have V3.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn với Rachel, một người bỏ việc ở ngân hàng để mở tiệm bánh mì. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Rachel, you had a good job in a bank. Why did you leave it to make bread?
Rachel: People think I was ill, or that I hated my boss. Actually, I liked the work. But I left home at six and got back at nine. One evening my little girl shook hands with me. She thought I was a visitor!
Host: Oh dear! And do you work less now?
Rachel: Not at all. I work longer than ever, and I earn half as much. But the bakery is under our flat, so I can have lunch with my family.
Host: Do you still go running?
Rachel: I used to run in the evenings. Now I do it at five in the morning, while the first bread is in the oven. I've got exactly thirty minutes.
Host: You must eat a lot of cake.
Rachel: Everyone says that. The surprising thing is that I've stopped wanting it. When you smell chocolate all day, you dream about soup.
Host: And your two brothers help you, I hear.
Rachel: They help me to eat. They come to the shop every Sunday afternoon, when it's closed. We sit on the flour bags and talk, just as we did when we were children.""",
[
 lq("Why did Rachel leave the bank?", "She hardly ever saw her family.|She was often ill.|She didn't like her boss.|She found the work boring.", "“I left home at six and got back at nine.”", ("“People think I was ill” – nhưng không đúng.", "Đó cũng chỉ là điều người ta nghĩ.", "“Actually, I liked the work.”"), "Vì sao Rachel rời ngân hàng? – Cô hầu như không gặp gia đình."),
 lq("What does Rachel say about her work now?", "She works more hours for less money.|She works less and earns more.|She has longer holidays.|She has to travel a long way.", "“I work longer than ever, and I earn half as much.”", ("Ngược với lời cô nói.", "Bài không nhắc tới kì nghỉ.", "Tiệm bánh ngay dưới căn hộ."), "Rachel nói gì về công việc hiện nay? – Làm nhiều giờ hơn mà ít tiền hơn."),
 lq("What has changed about Rachel's running?", "The time of day|The distance|The people she runs with|The place", "“I used to run in the evenings. Now I do it at five in the morning”", ("Bài không nói về quãng đường.", "Bài không nhắc tới bạn chạy.", "Bài không nói về nơi chạy."), "Việc chạy bộ của Rachel thay đổi thế nào? – Thời điểm trong ngày."),
 lq("How does Rachel feel about cake?", "She no longer wants it.|She feels guilty about eating it.|She eats it every day.|She has never liked it.", "“I've stopped wanting it.”", ("Bài không nói vậy.", "Người ta tưởng vậy nhưng không phải.", "stopped nghĩa là trước kia có thích."), "Rachel thấy thế nào về bánh ngọt? – Cô không còn thèm nữa."),
 lq("Where does Rachel meet her brothers?", "In her shop|In her flat|At the bank|At their parents' house", "“They come to the shop every Sunday afternoon, when it's closed.”", ("Họ ngồi trong tiệm, không phải căn hộ.", "Cô đã rời ngân hàng.", "Bài không nhắc tới."), "Rachel gặp các anh em trai ở đâu? – Ở tiệm bánh."),
], """• shake hands: bắt tay. • bakery: tiệm bánh. • oven: lò nướng. • flour: bột mì. • half as much: bằng một nửa.
Mẹo làm bài: “People think …”, “Everyone says …” thường báo trước một ý sai; đáp án nằm sau Actually hoặc The surprising thing is.""")

lb = ("Nghe và điền từ", "Em sẽ nghe Nina hỏi Mark về thị trấn Banfield, nơi cô sắp chuyển tới. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Nina: Mark, you live in Banfield, don't you? I'm starting a job there in May.
Mark: That's great! Have you found a flat yet?
Nina: No. How much will I have to pay?
Mark: About six hundred pounds a month. It's cheaper if you live outside the centre.
Nina: And how do you get to work? Do you drive?
Mark: No, I cycle. Everybody does. There's almost no parking in the centre.
Nina: What about trains? My parents live in London.
Mark: There's one every thirty-five minutes. But there are very few on Sundays, so be careful.
Nina: Is there anything to do in the evening?
Mark: Of course. A new cinema opened last month, and there's a good market in Bridge Street.
Nina: It sounds perfect. Can I come and look round?
Mark: Yes, come next Tuesday. I finish work at half past five.
Nina: Where shall we meet?
Mark: In the café opposite the station. You can't miss it. There's a big plastic fish on the roof.
Nina: A fish? Why?
Mark: Nobody knows. It was there when we came.""",
[
 ln("Average rent: £___ a month", "600|six hundred", "“About six hundred pounds a month.”", "Tiền thuê trung bình: 600 bảng một tháng."),
 ln("There is very little ___ in the centre.", "parking", "“There's almost no parking in the centre.”", "Ở trung tâm rất ít chỗ đỗ xe."),
 ln("Trains to London: every ___ minutes", "35|thirty-five|thirty five", "“There's one every thirty-five minutes.”", "Tàu đi Luân Đôn: 35 phút một chuyến."),
 ln("New in town: a ___", "cinema", "“A new cinema opened last month”", "Mới có trong thị trấn: rạp chiếu phim."),
 ln("Meet Mark next ___ after 5.30", "Tuesday", "“Yes, come next Tuesday. I finish work at half past five.”", "Gặp Mark thứ Ba tuần tới, sau 5 giờ 30."),
 ln("Meeting place: the café opposite the ___", "station", "“In the café opposite the station.”", "Chỗ gặp: quán cà phê đối diện nhà ga."),
], """• rent: tiền thuê nhà. • parking: chỗ đỗ xe. • look round: đi xem quanh. • opposite: đối diện. • You can't miss it: rất dễ thấy.
Mẹo làm bài: “There's almost no …” = “There is very little …”; phiếu thường diễn đạt lại lời nói.""")

build(44, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
