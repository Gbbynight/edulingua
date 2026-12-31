from kit9 import *

mcq = ([
 mc(G, "Not until the last guest had gone ___ down for a rest.", "did she sit|she sat|sat she|she did sit", "Not until … đứng đầu → đảo ngữ ở mệnh đề chính.", "→ did she sit.", ("Thiếu đảo ngữ.", "Cần trợ động từ did.", "Thiếu đảo ngữ."), "Mãi đến khi người khách cuối cùng ra về cô mới ngồi nghỉ."),
 mc(G, "Many a sailor ___ his life on these rocks.", "has lost|have lost|are losing|were losing", "Many a + N số ít + V số ít.", "→ has lost.", ("Sau many a động từ chia số ít.", "Sau many a động từ chia số ít.", "Sau many a động từ chia số ít."), "Nhiều thủy thủ đã bỏ mạng ở những tảng đá này."),
 mc(G, "I'd sooner you ___ me the truth last week.", "had told|told|tell|have told", "I'd sooner + S + quá khứ hoàn thành (việc đã qua).", "last week → had told.", ("Quá khứ đơn nói về hiện tại, tương lai.", "Không dùng hiện tại đơn.", "Không dùng hiện tại hoàn thành."), "Giá mà tuần trước bạn nói thật với tôi thì hơn."),
 mc(G, "The village is thought ___ very rich three hundred years ago.", "to have been|to be|being|that it was", "is thought + to have V3 (việc trong quá khứ).", "three hundred years ago → to have been.", ("to be: việc ở hiện tại.", "Không dùng V-ing.", "Sai cấu trúc bị động này."), "Người ta cho rằng ba trăm năm trước ngôi làng này rất giàu."),
 mc(G, "The food was cold. The music, ___, was wonderful.", "though|although|even|despite", "though (trạng từ): tuy nhiên.", "Chèn giữa câu, hai dấu phẩy → though.", ("although nối hai mệnh đề, không đứng riêng.", "even không đứng riêng như vậy.", "despite + danh từ."), "Đồ ăn thì nguội. Âm nhạc thì lại tuyệt vời."),
 mc(G, "The strawberries were left ___, so the birds ate half of them.", "uncovered|uncovering|to uncover|uncover", "leave something + V3/adj: để ở trạng thái.", "Bị động: were left uncovered.", ("Chủ động, sai nghĩa.", "Sai cấu trúc.", "Sai cấu trúc."), "Dâu tây để không đậy nên chim ăn mất một nửa."),
 mc(V, "A fire broke ___ in the kitchen while we were having lunch.", "out|up|down|off", "break out: bùng phát.", "A fire → broke out.", ("break up: chia tay, giải tán.", "break down: hỏng (máy móc).", "break off: gãy rời, ngừng."), "Một đám cháy bùng lên trong bếp khi chúng tôi đang ăn trưa."),
 mc(V, "This old forest is under ___ because of the new road.", "threat|danger|risk|fear", "under threat: bị đe dọa.", "→ under threat.", ("Nói in danger.", "Nói at risk.", "Nói in fear."), "Khu rừng già này đang bị đe dọa vì con đường mới."),
 mc(V, "If you want front seats, you will have to pay through the ___.", "nose|mouth|hand|ear", "pay through the nose: trả giá cắt cổ.", "Thành ngữ → nose.", ("Không có thành ngữ này.", "Không có thành ngữ này.", "Không có thành ngữ này."), "Muốn ngồi hàng đầu, bạn sẽ phải trả giá cắt cổ."),
 mc(V, "He dropped ___ of university after a year and became a chef.", "out|off|down|behind", "drop out of: bỏ học giữa chừng.", "+ of university → out.", ("drop off: ngủ gật, thả xuống.", "drop down: rơi xuống.", "drop behind: tụt lại sau."), "Anh ấy bỏ đại học sau một năm và trở thành đầu bếp."),
 mc(V, "My little brother walks so fast that I can't keep ___ with him.", "up|on|in|off", "keep up with: theo kịp.", "→ keep up with him.", ("keep on: tiếp tục.", "keep in with: giữ quan hệ tốt.", "keep off: tránh xa."), "Em trai tôi đi nhanh đến mức tôi không theo kịp."),
 mc(C, "“Do you mind if I use your dictionary?” – “___”", "Of course not. Go ahead.|Yes, please do.|No, you mustn't.|Yes, I'd love to.", "Do you mind if …? Đồng ý: Of course not.", "Go ahead: cứ tự nhiên.", ("Yes ở đây nghĩa là có phiền, mâu thuẫn với please do.", "No và mustn't mâu thuẫn nhau.", "Dùng để nhận lời mời."), "“Mình dùng từ điển của bạn được không?” – “Được chứ. Bạn cứ dùng đi.”"),
], """• Not until … did she. • Many a + N số ít + has. • I'd sooner you had V3. • is thought to have been. • though (cuối/giữa câu). • left uncovered. • break out; under threat; pay through the nose; drop out of; keep up with; Of course not.""")

wfs = ([
 fw("Old cars that use too much petrol are ___ to run. (ECONOMY)", "uneconomical", "economy → economical → uneconomical: tốn kém.", "are + tính từ; tốn xăng → nghĩa phủ định.", "Xe cũ ngốn xăng thì chạy rất tốn kém.", ["uneconomical|ˌʌnˌiːkəˈnɒmɪkl|không tiết kiệm"]),
 fw("The biggest ___ of living here is the noise. (ADVANTAGE)", "disadvantage", "advantage → disadvantage: bất lợi.", "The biggest + danh từ; the noise → nghĩa xấu.", "Bất lợi lớn nhất khi sống ở đây là tiếng ồn.", ["disadvantage|ˌdɪsədˈvɑːntɪdʒ|bất lợi"]),
 fw("The firemen tried ___ to save the old theatre. It burned to the ground. (SUCCESS)", "unsuccessfully", "success → unsuccessfully: không thành công.", "Bổ nghĩa cho tried; nhà hát cháy rụi → phủ định.", "Lính cứu hỏa đã cố cứu nhà hát cũ nhưng không thành. Nó cháy rụi.", ["unsuccessfully|ˌʌnsəkˈsesfəli|không thành công"]),
 fw("We arrived on the wrong day because we had been ___ about the date. (INFORM)", "misinformed", "inform → misinformed: bị báo sai.", "had been + V3; đến nhầm ngày → báo sai.", "Chúng tôi đến nhầm ngày vì được báo sai ngày.", ["misinform|ˌmɪsɪnˈfɔːm|báo sai"]),
 fw("I'm sorry. There has been a ___. I ordered tea, not coffee. (UNDERSTAND)", "misunderstanding", "understand → misunderstanding: sự hiểu lầm.", "a + danh từ.", "Xin lỗi, có sự hiểu lầm. Tôi gọi trà, không phải cà phê.", ["misunderstanding|ˌmɪsʌndəˈstændɪŋ|sự hiểu lầm"]),
 fw("When the clown fell into the cake, our laughter was ___. (CONTROL)", "uncontrollable", "control → controllable → uncontrollable: không kìm được.", "was + tính từ, nghĩa phủ định.", "Khi chú hề ngã vào chiếc bánh, chúng tôi cười không kìm được.", ["uncontrollable|ˌʌnkənˈtrəʊləbl|không kiểm soát được"]),
 fw("The museum shows the ___ changes of the last hundred years. (TECHNOLOGY)", "technological", "technology → technological: thuộc công nghệ.", "Trước changes cần tính từ.", "Bảo tàng giới thiệu những thay đổi công nghệ trong một trăm năm qua.", ["technological|ˌteknəˈlɒdʒɪkl|thuộc công nghệ"]),
 fw("My uncle ___ reads the sports page before anything else. (RELIGION)", "religiously", "religion → religious → religiously: đều đặn, răm rắp.", "Bổ nghĩa cho reads → trạng từ.", "Chú tôi luôn đều đặn đọc trang thể thao trước tiên.", ["religiously|rɪˈlɪdʒəsli|đều đặn, răm rắp"]),
], """• uneconomical, uncontrollable, technological. • disadvantage, misunderstanding. • unsuccessfully, religiously. • misinformed.""")

errors = ([
 fix("I heard my grandmother [to say] a few words in French.", "say|saying", "hear somebody V/V-ing.", "→ heard … say.", "Tôi nghe bà nói vài từ tiếng Pháp."),
 fix("The café [which] we first met is now a bank.", "where|in which|at which", "meet cần nơi chốn → where.", "→ the café where we first met.", "Quán cà phê nơi chúng tôi gặp nhau lần đầu giờ là một ngân hàng."),
 fix("Don't be so [unpatient]. The bus will be here soon.", "impatient", "patient → impatient (tiền tố im-).", "→ impatient.", "Đừng nóng ruột thế. Xe buýt sắp tới rồi."),
 fix("Has anyone found the key that I was looking [after] all morning?", "for", "look for: tìm; look after: chăm sóc.", "→ looking for.", "Có ai tìm thấy chiếc chìa khóa mà tôi tìm cả buổi sáng không?"),
 fix("The girl [who] bicycle was stolen has gone to the police.", "whose", "whose + danh từ: chỉ sở hữu.", "→ whose bicycle.", "Cô bé bị mất xe đạp đã tới đồn công an."),
], """• hear somebody say. • the café where. • impatient. • look for. • whose + N.""")

preps = ([
 pp("Who is responsible ___ locking the gate at night?", "for", "responsible for: chịu trách nhiệm về.", "→ responsible for.", "Ai chịu trách nhiệm khóa cổng ban đêm?"),
 pp("I am very thankful ___ my teacher for her patience.", "to", "thankful to somebody for something.", "to + người, for + việc → to.", "Tôi rất biết ơn cô giáo vì sự kiên nhẫn của cô."),
 pp("The farm supplies three schools ___ fresh milk.", "with", "supply somebody with something.", "→ supplies … with.", "Trang trại cung cấp sữa tươi cho ba trường học."),
 pp("Some people think that it is wrong to experiment ___ animals.", "on|upon", "experiment on: làm thí nghiệm trên.", "→ experiment on.", "Một số người cho rằng làm thí nghiệm trên động vật là sai."),
 pp("We all went to the station to see my brother ___.", "off", "see somebody off: tiễn.", "Ra ga → tiễn → off.", "Cả nhà ra ga tiễn anh tôi."),
], """• responsible for; thankful to; supply … with; experiment on; see somebody off.""")

cl = ("Đọc bài về lịch sử thang máy và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""People have used ropes and platforms to lift heavy things {1} thousands of years. But until the middle of the nineteenth century, few people wanted to ride on one. Ropes break. In those days the best rooms in a hotel were on the lowest floors, and the cheap ones were at the {2}, because guests had to climb all the stairs.

The man who changed this was Elisha Otis, an American {3} worked in a bed factory. He designed a kind of brake. If the rope broke, a strong spring would push out and stop the platform {4} falling. It was a good idea, but nobody bought it.

So in 1854, at a big exhibition in New York, Otis {5} a show of it. He stood on a platform high above the crowd. Then he ordered a man to cut the rope. People screamed. The platform dropped a few centimetres and stopped. “All safe, gentlemen,” said Otis, and he {6} his hat.

Within a few years his company was putting lifts into shops and offices. Cities began to grow upwards {7} outwards, and the top floor, with its light and its wonderful view, became the most expensive one. The next time you press a button and the doors close, you can thank a man who was brave {8} to have his own rope cut.""",
[
 ("for|since|in|during", "for + khoảng thời gian, với hiện tại hoàn thành.", "→ for thousands of years.", ("since + mốc thời gian.", "Không hợp nghĩa ở đây.", "during + danh từ chỉ giai đoạn.")),
 ("top|end|high|above", "at the top: ở trên cùng.", "Ngược với the lowest floors → at the top.", ("at the end: ở cuối.", "high là tính từ.", "Không nói at the above.")),
 ("who|which|he|whose", "who: thay cho người, làm chủ ngữ.", "an American … worked → who.", ("which chỉ vật.", "Thiếu liên từ.", "whose + danh từ.")),
 ("from|of|to|off", "stop something from V-ing: ngăn.", "→ stop the platform from falling.", ("Không nói stop of.", "Sai cấu trúc.", "Sai cấu trúc.")),
 ("put on|took on|made on|got on", "put on a show: tổ chức một buổi trình diễn.", "→ put on a show.", ("take on: nhận việc.", "Không có cụm này.", "get on: lên xe, hòa thuận.")),
 ("raised|rose|arose|grew", "raise one's hat: nhấc mũ chào.", "Có tân ngữ his hat → raised.", ("rise không có tân ngữ.", "arise: nảy sinh.", "grow: trồng, lớn lên.")),
 ("instead of|in spite of|because of|in case of", "instead of: thay vì.", "Lên cao thay vì tỏa rộng → instead of.", ("in spite of: mặc dù.", "because of: bởi vì.", "in case of: phòng khi.")),
 ("enough|so|too|very", "tính từ + enough + to V.", "→ brave enough to have.", ("so đứng trước tính từ.", "too đứng trước tính từ.", "very đứng trước tính từ.")),
],
"""• for thousands of years; at the top; who; stop … from V-ing; put on a show; raise one's hat; instead of; brave enough to V.""",
"""{1}Con người đã dùng dây thừng và sàn nâng để kéo vật nặng từ hàng nghìn năm nay. Nhưng tới giữa thế kỉ mười chín, ít ai muốn đứng lên đó. Dây có thể đứt. {2}Thời ấy, những phòng tốt nhất trong khách sạn nằm ở các tầng thấp nhất, còn phòng rẻ tiền ở trên cùng, vì khách phải leo hết cầu thang.

{3}Người thay đổi điều này là Elisha Otis, một người Mỹ làm việc trong nhà máy sản xuất giường. Ông thiết kế một loại phanh. {4}Nếu dây đứt, một chiếc lò xo khỏe sẽ bật ra và ngăn sàn nâng rơi xuống. Đó là một ý tưởng hay, nhưng chẳng ai mua.

{5}Vì vậy, năm 1854, tại một triển lãm lớn ở New York, Otis tổ chức một buổi trình diễn. Ông đứng trên sàn nâng, cao phía trên đám đông. Rồi ông ra lệnh cho một người cắt dây. Mọi người hét lên. Sàn nâng tụt vài xăng-ti-mét rồi dừng lại. {6}“An toàn cả, thưa quý vị,” Otis nói và nhấc mũ chào.

Chỉ vài năm sau, công ty của ông đã lắp thang máy cho các cửa hàng và văn phòng. {7}Các thành phố bắt đầu vươn lên cao thay vì tỏa rộng, và tầng trên cùng, đầy ánh sáng với quang cảnh tuyệt đẹp, trở thành tầng đắt nhất. {8}Lần tới, khi bạn bấm nút và cửa đóng lại, hãy cảm ơn một người đủ dũng cảm để cho người ta cắt đứt sợi dây của chính mình.""")

reading = ("Đọc bài về những cái cây nhận được thư điện tử và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""In 2013 the city of Melbourne, in Australia, gave its trees e-mail addresses. It was not meant to be romantic. After years with very little rain, many of the trees were in poor health, and the city wanted people to report broken branches and other problems. Each tree already had a number on an online map. Adding an address seemed a practical way for a passer-by to say, "Something is wrong with this one."

Some people did write about branches. But a great many others wrote to the trees themselves. They told a golden elm that it was the most beautiful tree in the park. They said sorry to a tree under which they had left their rubbish. One student explained to a tree why he had been walking past so quickly: he had exams. Others asked questions about science, such as whether trees could be boys or girls.

And now and then the trees replied. The workers who looked after them could not answer every message, for there were thousands, but they did what they could. The letters began to come from Russia, Germany and Hong Kong, from people who had never been to Melbourne and would probably never stand in the shade of the tree that they were writing to.

What does it all mean? Perhaps not very much. It could be said that anybody with a computer will write to anything. I prefer to think that people had been fond of those trees for years and had simply never been given a chance to say so.

I told my class about it, and the next morning there was an envelope on the old mango tree in our school yard. "Dear Tree," it said, "thank you for the shade. Please drop your fruit after the bell and not before. We are not allowed to leave our seats." By Friday there were nineteen more. The caretaker reads them all, and I am told that he has started to answer.""",
[
 ask("Why did the city give its trees e-mail addresses?", "To learn about damage to them|To make people love nature|To advertise its parks|To teach children about science", "Tìm ý: “the city wanted people to report broken branches and other problems”.", "Mục đích thực tế: nhận thông báo về cây hỏng.", ("“It was not meant to be romantic.”", "Bài không nói vậy.", "Câu hỏi khoa học là do người dân tự gửi."), "Vì sao thành phố cấp địa chỉ thư cho cây? – Để biết cây nào bị hư hại."),
 ask("What was surprising about the messages?", "Many of them were personal letters to the trees.|Most of them were complaints.|They were all written by students.|Nobody wrote about broken branches.", "Tìm ý: “a great many others wrote to the trees themselves”.", "Nhiều người viết thư cho chính cái cây.", ("Bài nói tới lời khen, lời xin lỗi.", "Chỉ có một sinh viên được nhắc tới.", "“Some people did write about branches.”"), "Điều gì gây ngạc nhiên ở các bức thư? – Nhiều bức là thư riêng gửi cho cây."),
 ask("Who answered some of the letters?", "The people who took care of the trees|People in Hong Kong|University teachers|Children from the city", "Tìm ý: “The workers who looked after them … did what they could”.", "Nhân viên chăm sóc cây trả lời.", ("Họ là người gửi thư.", "Bài không nhắc tới.", "Bài không nhắc tới."), "Ai trả lời một số bức thư? – Những người chăm sóc cây."),
 ask("What does the writer believe?", "People already loved the trees but had no way to tell them.|People will write to anyone if it is free.|The letters were a waste of time.|The trees became healthier because of the letters.", "Tìm ý: “I prefer to think that people had been fond of those trees for years”.", "Ý kiến tác giả nằm sau I prefer to think.", ("Đó là một cách nghĩ khác mà tác giả không chọn.", "Tác giả không nói vậy.", "Bài không nói vậy."), "Tác giả tin điều gì? – Mọi người vốn đã yêu những cái cây nhưng chưa có dịp nói ra."),
 ask("What did the letter to the mango tree ask for?", "Fruit that falls during the break|More shade in summer|Permission to climb the tree|A shorter school day", "Suy luận: “Please drop your fruit after the bell and not before.”", "Quả rơi sau tiếng chuông (giờ ra chơi) thì các em mới nhặt được.", ("Thư cảm ơn vì đã có bóng mát.", "Bài không nhắc tới việc leo cây.", "Bài không nói vậy."), "Bức thư gửi cây xoài xin điều gì? – Quả rụng vào giờ ra chơi."),
], """• romantic: lãng mạn. • passer-by: người qua đường. • practical: thiết thực. • elm: cây du. • shade: bóng mát. • be fond of: yêu mến. • caretaker: bác bảo vệ, người trông coi.
Mẹo làm bài: “It could be said that …” nêu ý của người khác; “I prefer to think …” mới là ý của tác giả.""",
"""Năm 2013, thành phố Melbourne ở Úc cấp địa chỉ thư điện tử cho cây xanh. Việc này không nhằm mục đích lãng mạn. Sau nhiều năm rất ít mưa, nhiều cây trong tình trạng kém, và thành phố muốn người dân báo khi có cành gãy hay vấn đề khác. Mỗi cây vốn đã có một con số trên bản đồ trực tuyến. Thêm một địa chỉ có vẻ là cách thiết thực để người qua đường báo rằng: "Cây này có gì đó không ổn."

Một số người đúng là viết về cành cây. Nhưng rất nhiều người khác lại viết cho chính cái cây. Họ bảo một cây du vàng rằng nó là cây đẹp nhất công viên. Họ xin lỗi một cái cây vì đã bỏ rác lại dưới gốc. Một sinh viên giải thích với một cái cây vì sao dạo này cậu đi ngang qua vội thế: cậu phải thi. Những người khác hỏi về khoa học, chẳng hạn cây có phân biệt đực cái không.

Và thỉnh thoảng cây có trả lời. Những người chăm sóc cây không thể đáp lại mọi bức thư, vì có tới hàng nghìn bức, nhưng họ làm những gì có thể. Thư bắt đầu tới từ Nga, Đức và Hồng Kông, từ những người chưa từng đến Melbourne và có lẽ chẳng bao giờ đứng dưới bóng cái cây họ đang viết cho.

Tất cả chuyện này nói lên điều gì? Có lẽ chẳng nhiều. Có thể nói rằng ai có máy tính thì viết cho cái gì cũng được. Tôi thì thích nghĩ rằng mọi người đã yêu mến những cái cây ấy từ nhiều năm, chỉ là chưa bao giờ có dịp nói ra.

Tôi kể chuyện này cho lớp mình, và sáng hôm sau có một chiếc phong bì trên cây xoài già ở sân trường. "Cây ơi," thư viết, "cảm ơn cây vì bóng mát. Cây hãy rụng quả sau tiếng chuông, đừng rụng trước. Chúng em không được rời chỗ ngồi." Đến thứ Sáu đã có thêm mười chín bức nữa. Bác bảo vệ đọc hết, và nghe nói bác đã bắt đầu viết trả lời.""")

op = ("Đọc bài về con vẹt của hàng xóm và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Our neighbour, Mrs Dung, has a green parrot {1} Pho. He is older {2} I am, and he can say about fifty words. He can also do voices. When he calls my name, he sounds exactly {3} my mother.

This caused trouble. All last summer I kept running home from the football field {4} I had heard Mum call. “I didn't say anything,” she told me every time. I thought that she {5} playing a joke on me. Then one day I stopped under Mrs Dung's window and looked up. Pho looked down. “Dinner's ready!” he shouted, {6} Mum's voice.

Mrs Dung was very sorry, but I was not angry {7} him at all. In fact, he gave me an idea. Now, when Mum asks why I did not come home on time, I tell her that I thought {8} was only the parrot.""",
[
 ("called|named", "called: tên là (rút gọn bị động).", "a parrot … Pho → called."),
 ("than", "So sánh hơn: older than.", "→ older than I am."),
 ("like", "sound like + danh từ: nghe giống như.", "→ exactly like my mother."),
 ("because|thinking|after|when|as|since", "Nêu lí do: vì nghe tiếng mẹ gọi.", "→ because."),
 ("was", "Quá khứ tiếp diễn: was playing.", "I thought that she … playing → was."),
 ("in|using", "in somebody's voice: bằng giọng của ai.", "→ in Mum's voice."),
 ("with|at", "angry with somebody.", "→ angry with him."),
 ("it", "it was + danh từ, chỉ tiếng gọi vừa nghe.", "I thought it was the parrot."),
],
"""• called; older than; sound like; because; was playing; in Mum's voice; angry with; it was.""",
"""{1}Bà Dung hàng xóm nhà tôi có một con vẹt xanh tên là Phở. {2}Nó nhiều tuổi hơn tôi và nói được khoảng năm mươi từ. Nó còn biết nhại giọng. {3}Khi gọi tên tôi, nó nghe giống hệt mẹ tôi.

Chuyện này gây ra rắc rối. {4}Suốt mùa hè vừa rồi, tôi cứ chạy từ sân bóng về nhà vì nghe tiếng mẹ gọi. “Mẹ có nói gì đâu,” lần nào mẹ cũng bảo. {5}Tôi tưởng mẹ đang trêu mình. Rồi một hôm tôi dừng dưới cửa sổ nhà bà Dung và ngẩng lên. Phở nhìn xuống. {6}“Cơm chín rồi!” nó hét lên bằng giọng của mẹ.

{7}Bà Dung rất áy náy, nhưng tôi chẳng giận nó chút nào. Thật ra, nó còn cho tôi một ý hay. {8}Giờ mỗi khi mẹ hỏi sao không về nhà đúng giờ, tôi bảo mẹ là con tưởng đó chỉ là con vẹt.""")

rws = ([
 re_("I'm sure that Giang didn't see us, or he would have waved. → Giang ___ us, or he would have waved.", ["can't have seen", "couldn't have seen", "cannot have seen", "could not have seen"], "can't have V3: chắc chắn đã không.", "→ can't have seen.", "Chắc chắn Giang không nhìn thấy chúng ta, nếu không cậu ấy đã vẫy tay."),
 re_("The floor is so dirty that you can't sit on it. → So ___ that you can't sit on it.", ["dirty is the floor"], "So + adj + be + S + that: đảo ngữ nhấn mạnh.", "→ dirty is the floor.", "Sàn bẩn đến mức không ngồi được."),
 re_("I don't have a map because I left my bag on the train. → If I hadn't left my bag on the train, I ___ a map now.", ["would have", "could have", "might have", "'d have", "d have"], "Điều kiện hỗn hợp: If + had V3, would V (now).", "now → would have.", "Nếu tôi không để quên túi trên tàu thì giờ tôi đã có bản đồ."),
 re_("We have seldom heard such a beautiful voice. → Seldom ___ such a beautiful voice.", ["have we heard"], "Seldom đứng đầu → đảo ngữ.", "→ have we heard.", "Hiếm khi chúng tôi được nghe một giọng hát hay đến thế."),
 re_("“You'd better not eat that mushroom, Son,” the guide said. → The guide advised Son ___ that mushroom.", ["not to eat"], "advise somebody not to V.", "→ not to eat.", "Người hướng dẫn khuyên Sơn đừng ăn cây nấm đó."),
 re_("The flight was cancelled because it was foggy. → The flight was cancelled because of ___.", ["the fog", "fog", "the foggy weather", "foggy weather"], "because of + danh từ.", "→ the fog.", "Chuyến bay bị hủy vì sương mù."),
], """• can't have V3. • So dirty is … that. • Điều kiện hỗn hợp. • Seldom have we. • advise somebody not to V. • because of + N.""")

kws = ([
 key("It doesn't matter how hard I push; this door won't open. (MATTER) → This door won't open, ___ I push.", ["no matter how hard"], "no matter how + adv + S + V.", "→ no matter how hard.", "Dù tôi đẩy mạnh thế nào, cánh cửa này cũng không mở."),
 key("It isn't easy for Grandpa to read small letters. (DIFFICULT) → Grandpa ___ to read small letters.", ["finds it difficult"], "find it difficult to V: thấy khó.", "→ finds it difficult.", "Ông thấy khó đọc chữ nhỏ."),
 key("Loc isn't allowed to drive for a year. (BANNED) → Loc has been ___ for a year.", ["banned from driving"], "ban somebody from V-ing: cấm.", "→ banned from driving.", "Lộc bị cấm lái xe một năm."),
 key("By chance, Mum met her first boss in the queue for tickets. (RAN) → Mum ___ her first boss in the queue for tickets.", ["ran into", "ran across"], "run into: tình cờ gặp.", "by chance → ran into.", "Mẹ tình cờ gặp lại người sếp đầu tiên trong hàng người xếp hàng mua vé."),
 key("More than two hundred people were in the race. (PART) → More than two hundred people ___ the race.", ["took part in"], "take part in: tham gia.", "→ took part in.", "Hơn hai trăm người đã tham gia cuộc đua."),
], """• no matter how. • find it difficult to V. • ban somebody from V-ing. • run into. • take part in.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe người phụ trách một công ty du lịch nhỏ giới thiệu với khách hàng. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Organiser: Good evening, and thank you for coming out in this rain. I'm Helen, from Slow Road Holidays.
Organiser: Most travel companies will sell you five cities in seven days. We don't do cities at all. We take small groups to forests, lakes and mountains.
Organiser: Our offices are here in Britain, but we have guides in other countries too, most of them in South America. They're all local people, so they know where the good cakes are.
Organiser: Let me tell you about our most popular trip, the Red Valley. Please go there early in the morning. By noon it's too hot to walk, and at night you can't see the colours.
Organiser: People ask me why we travel by bus and not by plane. Well, it isn't faster, and I won't pretend that it's cheaper. But from a bus you can see the country, and you can stop when somebody shouts, look, a bear!
Organiser: Our buses are old, and they're not very big. What everybody remembers is the drivers. Last year one of them turned round and drove forty miles back, because a little boy had left his toy rabbit in a café.
Organiser: Now, there's tea at the back of the room, and I'll be happy to answer your questions.""",
[
 lq("What kind of holidays does the company offer?", "Holidays in the countryside|City holidays|Beach holidays|Shopping trips", "“We take small groups to forests, lakes and mountains.”", ("“We don't do cities at all.”", "Bài không nhắc tới biển.", "Bài không nhắc tới mua sắm."), "Công ty tổ chức loại kì nghỉ nào? – Kì nghỉ giữa thiên nhiên."),
 lq("Where do most of the foreign guides work?", "In South America|In Britain|In Africa|In Asia", "“most of them in South America”", ("Đó là nơi có văn phòng.", "Bài không nhắc tới.", "Bài không nhắc tới."), "Phần lớn hướng dẫn viên ở nước ngoài làm việc tại đâu? – Nam Mĩ."),
 lq("When is the best time to visit the Red Valley?", "In the early morning|At noon|In the evening|At night", "“Please go there early in the morning.”", ("Buổi trưa quá nóng.", "Bài không nhắc tới buổi tối.", "Ban đêm không thấy màu sắc."), "Nên thăm Thung lũng Đỏ lúc nào? – Sáng sớm."),
 lq("Why does the company use buses?", "People can enjoy the view and stop.|They are cheaper than planes.|They are faster than planes.|They are new and comfortable.", "“from a bus you can see the country, and you can stop”", ("“I won't pretend that it's cheaper.”", "“it isn't faster”", "“Our buses are old”"), "Vì sao công ty dùng xe buýt? – Khách ngắm được cảnh và có thể dừng lại."),
 lq("What does the story about the toy rabbit show?", "The drivers are very kind.|The drivers often get lost.|Children are not welcome.|The buses are never late.", "“one of them turned round and drove forty miles back”", ("Bác tài quay lại có chủ ý.", "Ngược lại, họ rất chiều trẻ em.", "Bài không nói vậy."), "Câu chuyện con thỏ đồ chơi cho thấy gì? – Các bác tài rất tốt bụng."),
], """• local people: người địa phương. • valley: thung lũng. • by noon: đến giữa trưa. • pretend: giả vờ, làm ra vẻ. • turn round: quay lại.
Mẹo làm bài: người nói hay nêu ý sai trước rồi phủ nhận (“it isn't faster”); nghe kĩ từ but.""")

lb = ("Nghe và điền từ", "Em sẽ nghe hai giáo viên, Daniel và Laura, bàn về chuyến tham quan của lớp học tiếng Anh. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Daniel: Laura, is everything ready for the class trip on Wednesday?
Laura: Nearly. We're going to the zoo.
Daniel: The zoo? I thought it was the castle.
Laura: The castle's closed until April. What's the weather going to be like?
Daniel: Cloudy, but dry. So nobody needs an umbrella.
Laura: Good. The bus leaves school at nine, and we'll get there at a quarter to ten.
Daniel: What are we going to see first?
Laura: The elephants. They have breakfast at ten. After lunch there's a talk about snakes.
Daniel: Do I have to go to that?
Laura: You're the teacher, Daniel. Yes. Then we'll be back at school by four.
Daniel: And how many students are coming?
Laura: Thirty-two. Most of them are from Japan. There are six from Brazil and five from Italy.
Daniel: What about the new boy, the one who never speaks?
Laura: He spoke yesterday. He asked me if he could hold a snake.
Daniel: Wonderful. He can have my place.""",
[
 ln("Destination: the ___", "zoo", "“We're going to the zoo.”", "Điểm đến: sở thú."),
 ln("Weather: ___, but dry", "cloudy", "“Cloudy, but dry.”", "Thời tiết: nhiều mây nhưng không mưa."),
 ln("Arrive at: ___ a.m.", "9.45|9:45|945|quarter to ten|a quarter to ten", "“we'll get there at a quarter to ten”", "Đến nơi lúc 9 giờ 45 sáng."),
 ln("First, see the ___.", "elephants", "“The elephants. They have breakfast at ten.”", "Đầu tiên: xem voi."),
 ln("After lunch: a talk about ___", "snakes", "“After lunch there's a talk about snakes.”", "Sau bữa trưa: buổi nói chuyện về rắn."),
 ln("Number of students: ___", "32|thirty-two|thirty two", "“Thirty-two. Most of them are from Japan.”", "Số học viên: 32."),
], """• class trip: chuyến đi của lớp. • castle: lâu đài. • a quarter to ten: mười giờ kém mười lăm. • talk: buổi nói chuyện.
Mẹo làm bài: “a quarter to ten” là 9.45, không phải 10.15.""")

build(45, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
