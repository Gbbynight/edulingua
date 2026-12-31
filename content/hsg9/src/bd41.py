from kit9 import *

mcq = ([
 mc(G, "By the time you wake up tomorrow, our plane ___ in Sydney.", "will have landed|is landing|has landed|lands", "Tương lai hoàn thành: việc xong trước một mốc tương lai.", "By the time … tomorrow → will have landed.", ("Hiện tại tiếp diễn không diễn tả việc đã xong.", "Hiện tại hoàn thành không hợp với tomorrow.", "Hiện tại đơn không diễn tả việc đã hoàn tất."), "Khi bạn thức dậy ngày mai thì máy bay của chúng tôi đã hạ cánh ở Sydney."),
 mc(G, "The questions ___ at last night's meeting will be answered in the school newsletter.", "raised|raising|to raise|were raised", "Rút gọn mệnh đề quan hệ bị động → V3.", "= which were raised.", ("raising mang nghĩa chủ động.", "to raise chỉ việc sắp làm.", "Thừa động từ chia."), "Các câu hỏi nêu ra trong cuộc họp tối qua sẽ được trả lời trên bản tin của trường."),
 mc(G, "There is no proof ___ carrots change the colour of your eyes.", "that|which|what|of", "proof that + mệnh đề: bằng chứng rằng.", "Mệnh đề đầy đủ → that.", ("which không mở đầu mệnh đề giải thích đầy đủ.", "what không đi sau danh từ như vậy.", "of + danh từ/V-ing."), "Không có bằng chứng nào cho thấy cà rốt làm đổi màu mắt."),
 mc(G, "Were I ___ your place, I would phone the police at once.", "in|on|at|to", "in your place: ở vào vị trí của bạn.", "Were I in your place = If I were you.", ("Không nói on your place với nghĩa này.", "at your place: ở nhà bạn.", "Sai giới từ."), "Nếu ở vào địa vị của bạn, tôi sẽ gọi công an ngay."),
 mc(G, "I'd like to know what ___ if nobody pays the bill.", "happens|does happen|it happens|happening", "Câu hỏi gián tiếp có what làm chủ ngữ.", "→ what happens.", ("Không dùng does trong câu hỏi gián tiếp.", "Thừa it.", "Thiếu động từ chia."), "Tôi muốn biết điều gì xảy ra nếu không ai trả hóa đơn."),
 mc(V, "A red nose and a sore throat are common ___ of a cold.", "symptoms|symbols|marks|reasons", "symptom: triệu chứng.", "of a cold → symptoms.", ("symbol: biểu tượng.", "mark: vết, điểm số.", "reason: lí do."), "Mũi đỏ và đau họng là những triệu chứng thường gặp của cảm lạnh.", ["symptom|ˈsɪmptəm|triệu chứng"]),
 mc(V, "___ to what the map says, there is no bridge here.", "Contrary|Opposite|Against|Despite", "contrary to: trái với.", "+ to what the map says → Contrary.", ("opposite to: đối diện.", "against không đi với to.", "despite không đi với to."), "Trái với những gì bản đồ ghi, ở đây không có cây cầu nào."),
 mc(V, "The salesman tried to talk my father ___ buying a second fridge.", "into|up|for|about", "talk somebody into V-ing: thuyết phục.", "→ talk my father into buying.", ("talk up: ca ngợi.", "Sai cấu trúc.", "talk about: nói về."), "Người bán hàng cố thuyết phục bố tôi mua chiếc tủ lạnh thứ hai."),
 mc(V, "If you are ever near our farm, do ___ in for a cup of tea.", "drop|fall|come up|step out", "drop in: ghé chơi.", "+ in for a cup of tea → drop.", ("fall in: rơi vào.", "Không nói come up in.", "step out: bước ra ngoài."), "Nếu có dịp ở gần trang trại chúng tôi, nhớ ghé vào uống trà nhé."),
 mc(V, "I don't eat fast food much, but every now and ___ I love a big burger.", "then|there|when|after", "every now and then: thỉnh thoảng.", "Cụm cố định → then.", ("Không nói every now and there.", "Không nói every now and when.", "Không nói every now and after."), "Tôi không ăn đồ ăn nhanh nhiều, nhưng thỉnh thoảng tôi thích một chiếc bánh kẹp to."),
 mc(V, "The electricity was cut ___ for three days after the storm.", "off|down|up|in", "cut off: cắt (điện, nước).", "electricity → cut off.", ("cut down: đốn, giảm bớt.", "cut up: cắt nhỏ.", "cut in: chen ngang."), "Điện bị cắt ba ngày sau cơn bão."),
 mc(C, "“Could you lend me your calculator for a minute?” – “___”", "Sure. Here you are.|Yes, I could last year.|No, I haven't.|It's my pleasure to borrow it.", "Đồng ý cho mượn: Sure. Here you are.", "Lời nhờ cho mượn đồ → đưa đồ.", ("Could ở đây là lời nhờ, không hỏi khả năng.", "Sai trợ động từ.", "borrow: đi mượn, ngược nghĩa."), "“Bạn cho mình mượn máy tính một lát được không?” – “Được chứ. Đây này.”"),
], """• will have V3 (By the time). • raised (rút gọn bị động). • proof that. • Were I in your place. • symptom; contrary to; talk somebody into; drop in; every now and then; cut off.""")

wfs = ([
 fw("My grandmother was born in the ___ year of the last century. (TWENTY)", "twentieth", "twenty → twentieth: thứ hai mươi.", "the … year → số thứ tự.", "Bà tôi sinh vào năm thứ hai mươi của thế kỉ trước.", ["twentieth|ˈtwentiəθ|thứ hai mươi"]),
 fw("It was a very ___ evening, with good food and old friends. (ENJOY)", "enjoyable", "enjoy → enjoyable: thú vị, vui.", "Trước evening cần tính từ.", "Đó là một buổi tối rất vui, có đồ ăn ngon và bạn cũ.", ["enjoyable|ɪnˈdʒɔɪəbl|thú vị"]),
 fw("A long bath is my favourite kind of ___. (RELAX)", "relaxation", "relax → relaxation: sự thư giãn.", "kind of + danh từ.", "Ngâm bồn thật lâu là cách thư giãn tôi thích nhất.", ["relaxation|ˌriːlækˈseɪʃn|sự thư giãn"]),
 fw("The new medicine was not ___, so the doctor tried an old one. (EFFECT)", "effective", "effect → effective: hiệu quả.", "was not + tính từ.", "Thuốc mới không hiệu quả, nên bác sĩ thử một loại cũ.", ["effective|ɪˈfektɪv|hiệu quả"]),
 fw("The ___ who painted this ceiling worked lying on his back. (ART)", "artist", "art → artist: họa sĩ.", "The … who → danh từ chỉ người.", "Người họa sĩ vẽ trần nhà này đã nằm ngửa để làm việc.", ["artist|ˈɑːtɪst|họa sĩ"]),
 fw("The cat watched every ___ of the bird. (MOVE)", "movement|move", "move → movement: cử động.", "every + danh từ số ít.", "Con mèo theo dõi từng cử động của con chim.", ["movement|ˈmuːvmənt|cử động"]),
 fw("The hall became ___ quiet when the head teacher stood up. (SURPRISE)", "surprisingly", "surprise → surprising → surprisingly: một cách bất ngờ.", "Bổ nghĩa cho quiet → trạng từ.", "Hội trường im lặng đến bất ngờ khi thầy hiệu trưởng đứng dậy.", ["surprisingly|səˈpraɪzɪŋli|đáng ngạc nhiên"]),
 fw("Dr Khanh is a ___ in heart disease. (SPECIAL)", "specialist", "special → specialist: chuyên gia.", "a … in: chuyên gia về.", "Bác sĩ Khánh là chuyên gia về bệnh tim.", ["specialist|ˈspeʃəlɪst|chuyên gia"]),
], """• twentieth, enjoyable, effective. • relaxation, artist, movement, specialist. • surprisingly.""")

errors = ([
 fix("Old bridges must be checked [regular] by engineers.", "regularly", "Bổ nghĩa cho động từ checked → trạng từ.", "→ checked regularly.", "Các cây cầu cũ phải được kĩ sư kiểm tra thường xuyên."),
 fix("I haven't seen the film, and my brother hasn't [neither].", "either", "Vế đã có not → either.", "hasn't … either.", "Tôi chưa xem bộ phim đó, em trai tôi cũng chưa."),
 fix("The population of Hanoi is much larger than [those] of Hue.", "that", "that thay cho danh từ số ít the population.", "→ that of Hue.", "Dân số Hà Nội đông hơn nhiều so với Huế."),
 fix("The spider built [their] web across our front door.", "its", "its: của nó (con vật, số ít).", "The spider → its.", "Con nhện giăng tơ ngang cửa trước nhà tôi."),
 fix("Would you mind [to wait] outside for five minutes?", "waiting", "mind + V-ing.", "→ mind waiting.", "Bạn vui lòng đợi bên ngoài năm phút được không?"),
], """• checked regularly. • not … either. • that of (số ít). • its. • mind V-ing.""")

preps = ([
 pp("Her older sister is married ___ a pilot.", "to", "married to: kết hôn với.", "→ married to.", "Chị gái cô ấy lấy một phi công."),
 pp("According ___ the weather forecast, it will snow on Friday.", "to", "according to: theo.", "→ According to.", "Theo dự báo thời tiết, thứ Sáu trời sẽ có tuyết."),
 pp("Apart ___ a few old chairs, the room was empty.", "from", "apart from: ngoại trừ.", "→ Apart from.", "Ngoài vài chiếc ghế cũ, căn phòng trống trơn."),
 pp("Volunteers were handing ___ water to the runners.", "out", "hand out: phát.", "→ handing out water.", "Các tình nguyện viên đang phát nước cho người chạy."),
 pp("Let's go ___ the plan once more before we leave.", "over|through", "go over: xem lại, rà lại.", "→ go over the plan.", "Hãy rà lại kế hoạch một lần nữa trước khi đi."),
], """• married to; according to; apart from; hand out; go over.""")

cl = ("Đọc bài về những người “nghe” đường ống nước và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Mr Lam works at night, because the city is quiet then. He walks along empty streets with a long metal stick. Every few metres he puts one end of it on the road and the other end to his {1}. He is listening for water.

Under every city there are thousands of kilometres of pipes, and some of them are over a hundred years {2}. Small holes appear. A lot of clean water {3} before it reaches anybody's kitchen. If nothing is done, a small hole {4} into a big one, and one morning there is a river in the street.

“A good pipe is silent,” Mr Lam says. “A broken one makes a sound like someone whispering.” It took him two years to learn the {5} between water, traffic and the noise of an old fridge. Once he was sure that he had found a huge leak. The workers dug a deep hole and found that it was {6} but a man singing in the shower.

Now computers do part of the work. They measure the sound and {7} the engineers where to dig. Mr Lam likes them, but he still takes his stick. “The computer hears more {8} I do,” he says. “It just doesn't know what it's listening to.”""",
[
 ("ear|eye|mouth|hand", "Nghe thì đặt lên tai.", "He is listening → ear.", ("Ông nghe chứ không nhìn.", "Không hợp nghĩa.", "Ông đã cầm gậy trong tay.")),
 ("old|age|long|ago", "số + years old: … tuổi.", "→ over a hundred years old.", ("age: tuổi (danh từ).", "years long nói về độ kéo dài, không nói tuổi của đường ống.", "ago dùng với quá khứ.")),
 ("is lost|loses|is losing|has lost", "Bị động: nước bị thất thoát.", "water → is lost.", ("Chủ động: nước không tự làm mất gì.", "Chủ động, thiếu tân ngữ.", "Chủ động, thiếu tân ngữ.")),
 ("turns|makes|becomes|changes to", "turn into: biến thành.", "+ into → turns.", ("make … into cần tân ngữ.", "become không có into.", "Thừa to.")),
 ("difference|different|differ|differently", "the difference between: sự khác nhau giữa.", "Sau the cần danh từ → difference.", ("Tính từ.", "Động từ.", "Trạng từ.")),
 ("nothing|anything|none|something", "nothing but = only: chỉ là.", "→ nothing but a man singing.", ("anything but: hoàn toàn không phải, ngược nghĩa.", "none but chỉ dùng cho người theo nghĩa khác.", "Không nói something but.")),
 ("tell|say|speak|explain", "tell somebody + từ hỏi + to V.", "+ the engineers → tell.", ("say to somebody.", "speak to somebody.", "explain to somebody.")),
 ("than|as|that|then", "more than + mệnh đề.", "So sánh hơn → than.", ("as dùng trong so sánh bằng.", "that không dùng để so sánh.", "then: sau đó.")),
],
"""• ear; a hundred years old; is lost; turn into; the difference between; nothing but; tell somebody where to; more … than.""",
"""Chú Lâm làm việc ban đêm, vì khi đó thành phố yên tĩnh. Chú đi dọc những con phố vắng với một chiếc gậy kim loại dài. {1}Cứ vài mét, chú lại đặt một đầu gậy xuống đường và đầu kia lên tai. Chú đang nghe tiếng nước.

{2}Dưới mỗi thành phố có hàng nghìn ki-lô-mét đường ống, và một số đã hơn một trăm tuổi. Những lỗ nhỏ xuất hiện. {3}Rất nhiều nước sạch bị thất thoát trước khi tới bếp của ai đó. {4}Nếu không làm gì, một lỗ nhỏ biến thành lỗ to, và một buổi sáng nọ, giữa phố có một dòng sông.

“Ống tốt thì im lặng,” chú Lâm nói. “Ống vỡ phát ra âm thanh như có người thì thầm.” {5}Chú mất hai năm mới học được cách phân biệt tiếng nước, tiếng xe cộ và tiếng một chiếc tủ lạnh cũ. Có lần chú tin chắc mình tìm được một chỗ rò rất lớn. {6}Công nhân đào một hố sâu và phát hiện đó chỉ là một người đàn ông đang hát trong lúc tắm.

Giờ máy tính làm một phần công việc. {7}Chúng đo âm thanh và cho các kĩ sư biết phải đào ở đâu. Chú Lâm thích chúng, nhưng vẫn mang theo cây gậy. {8}“Máy tính nghe được nhiều hơn chú,” chú nói. “Chỉ là nó không biết mình đang nghe cái gì.”""")

reading = ("Đọc bài về chiếc đồng hồ trên nóc nhà bưu điện cũ và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""The clock on our old post office stopped at ten past four one afternoon in 1987, and for more than thirty years nobody did anything about it. It became a sort of joke. If you were late for something in our town, you said that you had looked at the post office.

It was a retired bus driver, Mr Sinh, who finally asked for the key. He had driven past the clock eight times a day for most of his working life, and he said that it had annoyed him every single time. The town council agreed, mainly because he did not ask for money. They warned him that the clock was probably beyond repair.

He knew nothing about clocks. He climbed up with a torch, a notebook and a sandwich, and for the first month he only looked. He drew every wheel and gave each one a name. What he found was not a broken machine but a full one: generations of birds had used it as a home. He carried down eleven bags of twigs, feathers and old paper. One of the pieces of paper was a bus ticket from 1987. He had probably sold it himself.

The clock started on a Tuesday in March, with no ceremony, because Mr Sinh had not told anyone that he was ready. People stopped in the street. A few took out their phones to check. By the end of the week, though, there were complaints. The bell rang every hour, all night, and those who lived nearby had bought their houses when it was silent.

There was a long and noisy meeting. In the end the council decided that the bell should rest from ten in the evening until six in the morning. Mr Sinh, who had no idea how to make a clock do that, now climbs the stairs twice a day and moves a lever by hand. He says that it is much better than driving a bus. Nobody asks him for change.""",
[
 ask("What did people mean when they said they had “looked at the post office”?", "They had a funny excuse for being late.|They had posted a letter.|They always arrived early.|They had no watch at home.", "Suy luận: đồng hồ bưu điện chết nên xem giờ ở đó thì muộn.", "Đây là câu đùa khi đến muộn.", ("Bài không nói họ gửi thư.", "Họ nói vậy khi đến muộn.", "Bài không nhắc tới."), "Mọi người có ý gì khi nói “đã nhìn đồng hồ bưu điện”? – Một lí do vui cho việc đến muộn."),
 ask("Why did the council let Mr Sinh try to repair the clock?", "It would cost them nothing.|He was a clock expert.|They thought it would be easy.|He was a member of the council.", "Tìm ý: “mainly because he did not ask for money”.", "Ông không đòi tiền công.", ("“He knew nothing about clocks.”", "Họ nghĩ đồng hồ khó sửa được.", "Ông là lái xe buýt về hưu."), "Vì sao hội đồng cho ông Sinh sửa đồng hồ? – Họ không mất tiền."),
 ask("What was the problem with the clock?", "Birds had filled it with their nests.|A wheel had been stolen.|It was too old to work.|Someone had broken the bell.", "Tìm ý: “generations of birds had used it as a home”.", "Tổ chim làm kẹt máy.", ("Bài không nói mất bánh răng.", "Dọn sạch xong thì nó chạy.", "Chuông vẫn kêu tốt."), "Đồng hồ hỏng vì đâu? – Chim làm tổ đầy bên trong."),
 ask("Why did some people complain?", "They couldn't sleep because of the bell.|The clock showed the wrong time.|There was no ceremony.|The repair was too expensive.", "Suy luận: “The bell rang every hour, all night”.", "Chuông kêu suốt đêm làm phiền người ở gần.", ("Bài không nói giờ sai.", "Không có lễ nhưng không ai phàn nàn chuyện đó.", "Ông Sinh không lấy tiền."), "Vì sao một số người phàn nàn? – Tiếng chuông làm họ mất ngủ."),
 ask("How is the bell kept silent at night?", "Mr Sinh does it himself every day.|A computer turns it off.|The clock stops at ten.|The neighbours take it down.", "Tìm ý: “climbs the stairs twice a day and moves a lever by hand”.", "Ông tự leo lên gạt cần mỗi ngày hai lần.", ("Ông gạt bằng tay.", "Chỉ có chuông nghỉ, đồng hồ vẫn chạy.", "Bài không nói vậy."), "Ban đêm chuông im bằng cách nào? – Ông Sinh tự tay làm việc đó mỗi ngày."),
], """• retired: đã nghỉ hưu. • council: hội đồng. • beyond repair: không sửa được nữa. • twig: cành con. • feather: lông chim. • ceremony: buổi lễ. • lever: cần gạt. • change: tiền lẻ.
Mẹo làm bài: “not a broken machine but a full one” – cấu trúc not … but … cho biết đáp án thật nằm sau but.""",
"""Chiếc đồng hồ trên nóc bưu điện cũ của chúng tôi dừng lại lúc bốn giờ mười, một buổi chiều năm 1987, và hơn ba mươi năm không ai làm gì với nó. Nó trở thành một kiểu chuyện đùa. Ở thị trấn này, nếu đến muộn, bạn sẽ bảo là mình vừa xem giờ ở bưu điện.

Cuối cùng, người hỏi mượn chìa khóa là ông Sinh, một tài xế xe buýt đã nghỉ hưu. Gần như cả đời làm việc, mỗi ngày ông lái xe qua chiếc đồng hồ tám lần, và ông nói lần nào nó cũng làm ông bực mình. Hội đồng thị trấn đồng ý, chủ yếu vì ông không đòi tiền. Họ báo trước với ông rằng đồng hồ có lẽ không sửa được nữa.

Ông chẳng biết gì về đồng hồ. Ông leo lên với một chiếc đèn pin, một cuốn sổ và một cái bánh mì kẹp, và tháng đầu tiên ông chỉ nhìn. Ông vẽ từng bánh răng và đặt tên cho từng cái. Thứ ông tìm thấy không phải một cỗ máy hỏng mà là một cỗ máy đầy: bao thế hệ chim đã lấy nó làm nhà. Ông mang xuống mười một túi cành cây, lông chim và giấy cũ. Trong đống giấy có một tấm vé xe buýt năm 1987. Có lẽ chính ông đã bán nó.

Đồng hồ chạy lại vào một ngày thứ Ba tháng Ba, không có lễ lạt gì, vì ông Sinh không báo cho ai là mình đã xong. Người ta dừng lại giữa phố. Vài người lấy điện thoại ra kiểm tra. Nhưng đến cuối tuần thì có lời phàn nàn. Chuông đổ mỗi giờ, suốt đêm, mà những người ở gần đã mua nhà khi nó còn im lặng.

Có một cuộc họp dài và ồn ào. Cuối cùng, hội đồng quyết định chuông sẽ nghỉ từ mười giờ tối đến sáu giờ sáng. Ông Sinh, người chẳng biết làm sao để đồng hồ tự làm việc đó, giờ mỗi ngày leo cầu thang hai lần và gạt cần bằng tay. Ông nói việc này hơn hẳn lái xe buýt. Chẳng ai hỏi ông tiền lẻ.""")

op = ("Đọc bài về một tấm bưu thiếp và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Last Tuesday a postcard arrived at our house. It was addressed {1} my mother, but the name on it was the one that she had {2} she got married. The picture showed a beach in Nha Trang. The message was only four words {3}: “The sea is warm.”

My mother looked at it {4} a long time. She did not recognise the handwriting. We rang all her old school friends, but {5} of them had sent it. Then my brother looked at the stamp through a magnifying glass. The card {6} been posted in 1994!

Nobody knows where it had spent all those years. {7} it had fallen behind a cupboard in a post office. Mum has put it on the fridge. In July we are going to Nha Trang to find {8} if the message is still true.""",
[
 ("to", "be addressed to: gửi cho.", "→ addressed to my mother."),
 ("before|until|when", "before she got married: trước khi lấy chồng.", "Tên thời con gái → before."),
 ("long", "four words long: dài bốn từ.", "Số + danh từ + long."),
 ("for", "for a long time.", "→ for a long time."),
 ("none", "none of them: không ai trong số họ.", "Có but → không ai gửi → none."),
 ("had", "Quá khứ hoàn thành bị động: had been V3.", "Gửi từ 1994, trước lúc nhận → had."),
 ("Perhaps|Maybe|Possibly|Probably", "Phỏng đoán: có lẽ.", "Nobody knows … → Perhaps."),
 ("out", "find out: tìm hiểu xem.", "→ find out if."),
],
"""• addressed to; before; four words long; for a long time; none of them; had been posted; perhaps; find out.""",
"""Thứ Ba tuần trước, một tấm bưu thiếp tới nhà tôi. {1}{2}Nó được gửi cho mẹ tôi, nhưng tên trên đó là tên mẹ dùng trước khi lấy chồng. Bức ảnh chụp một bãi biển ở Nha Trang. {3}Lời nhắn chỉ dài có bốn từ: “The sea is warm.” (Biển ấm lắm.)

{4}Mẹ tôi nhìn nó hồi lâu. Mẹ không nhận ra nét chữ. {5}Chúng tôi gọi cho tất cả bạn học cũ của mẹ, nhưng không ai trong số họ gửi. Rồi anh trai tôi soi con tem bằng kính lúp. {6}Tấm thiếp đã được gửi từ năm 1994!

Không ai biết nó đã ở đâu suốt ngần ấy năm. {7}Có lẽ nó đã rơi ra sau một chiếc tủ ở bưu điện. Mẹ dán nó lên tủ lạnh. {8}Tháng Bảy này, chúng tôi sẽ đi Nha Trang để xem lời nhắn ấy có còn đúng không.""")

rws = ([
 re_("Quang last played the violin five years ago. → Quang hasn't ___ five years.", ["played the violin for", "played the violin in"], "Hiện tại hoàn thành phủ định + for.", "last … ago → hasn't … for.", "Đã năm năm Quang không chơi vĩ cầm."),
 re_("You can enter the cave only if you wear a helmet. → Only if you wear a helmet ___ the cave.", ["can you enter", "may you enter", "are you allowed to enter"], "Only if … + đảo ngữ ở mệnh đề chính.", "→ can you enter.", "Chỉ khi đội mũ bảo hiểm bạn mới được vào hang."),
 re_("If you practise more, you will play better. → The more you practise, ___ you will play.", ["the better"], "The more …, the + so sánh hơn.", "→ the better.", "Càng luyện tập nhiều, bạn chơi càng hay."),
 re_("They think that the fire started in the kitchen. → The fire is thought ___ in the kitchen.", ["to have started"], "is thought + to have V3.", "started → to have started.", "Người ta nghĩ đám cháy bắt đầu từ nhà bếp."),
 re_("This is the oldest tree in the park. → No other tree in the park is ___ this one.", ["as old as", "so old as", "older than"], "No other + N + is as … as.", "oldest → as old as/older than.", "Trong công viên không có cây nào già bằng cây này."),
 re_("Although the road was icy, the ambulance arrived in time. → In spite of ___, the ambulance arrived in time.", ["the icy road", "the fact that the road was icy", "the road being icy", "the ice on the road"], "in spite of + cụm danh từ.", "→ the icy road.", "Dù đường đóng băng, xe cứu thương vẫn tới kịp."),
], """• hasn't … for. • Only if … can you. • The more …, the better. • is thought to have V3. • No other … as old as. • in spite of + cụm danh từ.""")

kws = ([
 key("The rain made it necessary for us to cancel the race. (OBLIGED) → We ___ the race because of the rain.", ["were obliged to cancel"], "be obliged to V: buộc phải.", "→ were obliged to cancel.", "Trời mưa buộc chúng tôi phải hủy cuộc đua."),
 key("Nobody helped Ngan when she built this boat. (OWN) → Ngan built this boat ___.", ["on her own", "all on her own"], "on one's own: một mình.", "Nobody helped → on her own.", "Ngân tự đóng con thuyền này một mình."),
 key("A group of nurses started this charity. (SET) → This charity ___ a group of nurses.", ["was set up by"], "set up: thành lập; bị động.", "→ was set up by.", "Tổ chức từ thiện này do một nhóm y tá thành lập."),
 key("There is no milk left in the house. (RUN) → We ___ milk.", ["have run out of", "'ve run out of", "ve run out of"], "run out of: hết.", "→ have run out of.", "Nhà mình hết sữa rồi."),
 key("Kien tried to open the safe, but he couldn't. (SUCCEED) → Kien did ___ the safe.", ["not succeed in opening"], "succeed in V-ing.", "→ did not succeed in opening.", "Kiên cố mở két nhưng không được."),
], """• be obliged to V. • on one's own. • be set up by. • run out of. • succeed in V-ing.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Alan kể với đồng nghiệp là Carol về một ngày xui xẻo. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Carol: Alan, you look terrible. Didn't you sleep?
Alan: I slept too well! There was a power cut in the night, so my clock was wrong. I woke up at a quarter past eight.
Carol: But you start work at half past!
Alan: Exactly. I didn't wash, I didn't eat, I just ran to the car. And I couldn't find my keys.
Carol: Where were they?
Alan: In the fridge, next to the milk. Don't ask. So I drove off, and after ten minutes I ran out of petrol.
Carol: Oh, Alan! What did you do?
Alan: I left the car and walked to the bus stop. I got on the bus, sat down and read my newspaper. It was the wrong bus. It went to the beach.
Carol: So when did you get here?
Alan: At eleven. And the door was locked. Nobody was here, not even you!
Carol: Of course not. Alan, why do you think I'm here now, in my running clothes?
Alan: I don't know. Are you going to a race?
Carol: I came back to get my umbrella. It's Sunday, Alan!""",
[
 lq("Why did Alan wake up late?", "His clock showed the wrong time.|He went to bed very late.|He was ill.|He turned his alarm off.", "“There was a power cut in the night, so my clock was wrong.”", ("Bài không nói anh ngủ muộn.", "Bài không nói anh ốm.", "Mất điện làm đồng hồ sai."), "Vì sao Alan dậy muộn? – Đồng hồ chạy sai giờ."),
 lq("Where did he find his keys?", "In the fridge|In the car|In his pocket|Under the newspaper", "“In the fridge, next to the milk.”", ("Anh không vào được xe vì thiếu chìa.", "Bài không nhắc tới.", "Báo anh đọc trên xe buýt."), "Anh tìm thấy chìa khóa ở đâu? – Trong tủ lạnh."),
 lq("Why did he leave his car?", "It had no petrol.|It broke down.|There was too much traffic.|He had an accident.", "“after ten minutes I ran out of petrol”", ("Xe không hỏng, chỉ hết xăng.", "Bài không nhắc tới tắc đường.", "Bài không nhắc tới tai nạn."), "Vì sao anh bỏ xe lại? – Xe hết xăng."),
 lq("What happened on the bus?", "He travelled in the wrong direction.|He lost his newspaper.|He met Carol.|He fell asleep.", "“It was the wrong bus. It went to the beach.”", ("Anh đọc báo chứ không làm mất.", "Anh gặp Carol ở chỗ làm.", "Bài không nói anh ngủ."), "Chuyện gì xảy ra trên xe buýt? – Anh đi nhầm hướng."),
 lq("Why was the office closed?", "It was not a working day.|Carol had lost the key.|There was no electricity.|Everyone had gone to a race.", "“It's Sunday, Alan!”", ("Bài không nói vậy.", "Mất điện là ở nhà Alan.", "Alan chỉ đoán Carol đi chạy."), "Vì sao văn phòng đóng cửa? – Hôm đó không phải ngày làm việc."),
], """• power cut: mất điện. • run out of petrol: hết xăng. • get on: lên (xe buýt). • locked: khóa. • umbrella: cái ô.
Mẹo làm bài: đáp án câu cuối nằm ở câu cuối cùng; đừng ngừng nghe khi câu chuyện chưa kết thúc.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một khách hàng gọi điện đặt mua một bộ phận thay thế cho tủ lạnh. Hoàn thành phiếu đặt hàng, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Assistant: Good morning, Coldway Fridges. How can I help you?
Simon: Hello. I'd like to order a new shelf for my fridge. My son sat on the old one.
Assistant: He sat on it? Never mind. Which shelf is it, the top or the bottom one?
Simon: The bottom one. It's made of glass. Well, it was.
Assistant: And what's the number of the fridge? You'll find it inside the door.
Simon: Let me look. It's seven two five.
Assistant: Thank you. That shelf costs eighteen pounds. Can I have your name, please?
Simon: Simon Reed.
Assistant: And where shall we send it, Mr Reed?
Simon: To my office, please. Nobody's at home in the day. It's forty-six Garden Street.
Assistant: Fine. We'll send it on Thursday. Please wear gloves when you put it in.
Simon: I will. Can you make one that's strong enough for a six-year-old?
Assistant: I'm afraid not, sir. But we do sell chairs.""",
[
 ln("Part needed: the ___ shelf", "bottom", "“the top or the bottom one?” – “The bottom one.”", "Bộ phận cần mua: ngăn dưới cùng."),
 ln("The shelf is made of ___.", "glass", "“It's made of glass.”", "Ngăn làm bằng kính."),
 ln("Number of the fridge: ___", "725|7 2 5|seven two five", "“It's seven two five.”", "Mã số tủ lạnh: 725."),
 ln("Price: £___", "18|eighteen|18.00", "“That shelf costs eighteen pounds.”", "Giá: 18 bảng."),
 ln("Send it to: 46 ___ Street", "Garden", "“It's forty-six Garden Street.”", "Gửi tới: số 46 phố Garden."),
 ln("Delivery day: ___", "Thursday", "“We'll send it on Thursday.”", "Ngày gửi: thứ Năm."),
], """• shelf: ngăn, kệ. • order: đặt mua. • Never mind: không sao. • gloves: găng tay.
Mẹo làm bài: khi người nói nêu hai lựa chọn (the top or the bottom), đợi câu trả lời rồi mới điền.""")

build(41, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
