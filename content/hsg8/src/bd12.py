from kit8 import *

mcq = (
 mc(G, "The jacket ___ on the floor belongs to my cousin.", "lying|lies|lain|is lying", "Rút gọn mệnh đề chủ động: V-ing.", "jacket (which is) lying.", ("Câu đã có động từ belongs.", "lain không dùng rút gọn chủ động.", "Thừa is."), "Cái áo khoác nằm trên sàn là của anh họ tôi."),
 mc(V, "Quick, bring me a bandage! Tuan's arm is ___ badly.", "bleeding|burning|sneezing|sweating", "bleed: chảy máu.", "bandage → bleeding.", ("burn: cháy, bỏng.", "sneeze: hắt hơi.", "sweat: đổ mồ hôi."), "Nhanh, đưa mình băng gạc! Tay Tuấn chảy máu nhiều quá."),
 mc(V, "The price of the tour includes ___ in a three-star hotel.", "accommodation|vacation|information|population", "accommodation: chỗ ở.", "hotel → accommodation.", ("vacation: kì nghỉ.", "information: thông tin.", "population: dân số."), "Giá tour bao gồm chỗ ở tại khách sạn ba sao."),
 mc(V, "Cooking slowly will ___ the flavour of the vegetables.", "bring out|carry out|come out|work out", "bring out: làm nổi bật.", "bring out the flavour.", ("carry out: tiến hành.", "come out: xuất hiện, không có tân ngữ.", "work out: tìm ra."), "Nấu chậm sẽ làm dậy vị rau củ."),
 mc(V, "Nowadays many students can get a university ___ without living near the campus.", "degree|licence|certificate of birth|ticket", "degree: bằng đại học.", "university degree.", ("licence: giấy phép.", "Giấy khai sinh.", "ticket: vé."), "Ngày nay nhiều sinh viên lấy được bằng đại học mà không cần sống gần trường."),
 mc(G, "Thailand is a ___ country.", "rice-exporting|rice-exported|exporting-rice|exported-rice", "Tính từ ghép: N + V-ing (chủ động).", "nước xuất khẩu gạo → rice-exporting.", ("Nghĩa bị động.", "Sai trật tự.", "Sai trật tự."), "Thái Lan là nước xuất khẩu gạo."),
 mc(C, "“I think learning online is boring.” – “___”", "So do I.|So am I.|Neither do I.|I'm not agree.", "Đồng tình với câu khẳng định: So + trợ động từ + S.", "think → So do I.", ("think dùng do.", "Dùng cho câu phủ định.", "agree là động từ, không dùng be."), "“Mình thấy học trực tuyến chán.” – “Mình cũng vậy.”"),
 mc(G, "Are you free to ___ for dinner this evening?", "come over|come across|come up with|come into", "come over: ghé chơi.", "come over for dinner.", ("come across: tình cờ gặp.", "come up with: nghĩ ra.", "come into: thừa kế, bước vào."), "Tối nay bạn rảnh ghé nhà mình ăn cơm không?"),
 mc(G, "The two boys look very much ___, but they aren't brothers.", "alike|like|likely|same", "look alike: trông giống nhau.", "alike đứng cuối, không có tân ngữ.", ("like + danh từ.", "likely: có khả năng.", "the same."), "Hai cậu bé trông rất giống nhau nhưng không phải anh em."),
 mc(G, "It's no use ___ to him. He never listens.", "talking|to talk|talk|talked", "It's no use + V-ing.", "no use talking.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Nói với cậu ta cũng vô ích. Cậu ta chẳng bao giờ nghe."),
 """• V-ing rút gọn. • bleed. • accommodation. • bring out. • N-V-ing + N. • So do I. • come over. • alike. • It's no use V-ing.""")

verbs = (
 vb("I ___ (see) every play at the local theatre so far this year.", "have seen || 've seen", "so far → hiện tại hoàn thành.", "so far this year → have seen.", "Từ đầu năm đến giờ tôi xem mọi vở ở nhà hát địa phương."),
 vb("If Peter had woken up earlier, he ___ (not / miss) the train.", "wouldn't have missed || would not have missed", "Điều kiện loại 3.", "had woken → wouldn't have missed.", "Nếu Peter dậy sớm hơn, cậu ấy đã không lỡ tàu."),
 vb("The cashier was forced ___ (open) the safe.", "to open", "be forced to V.", "was forced to open.", "Thu ngân bị ép mở két."),
 vb("In 1896 gold ___ (discover) in the far north of Canada.", "was discovered", "Bị động quá khứ đơn.", "In 1896 → was discovered.", "Năm 1896 người ta phát hiện vàng ở cực bắc Canada."),
 vb("Are you accustomed to ___ (get) up so early?", "getting", "accustomed to + V-ing: quen với.", "to → getting.", "Bạn có quen dậy sớm thế không?"),
 """• so far + hoàn thành. • Điều kiện loại 3. • be forced to V. • was discovered. • accustomed to V-ing.""")

wfs = (
 fw("Hoang felt ___ when his team lost in the last minute. (DISAPPOINT)", "disappointed", "disappoint → disappointed: thất vọng.", "felt + tính từ -ed.", "Hoàng thất vọng khi đội mình thua ở phút cuối.", ["disappointed|ˌdɪsəˈpɔɪntɪd|thất vọng"]),
 fw("The ___ of this machine took ten years. (DEVELOP)", "development", "develop → development: sự phát triển.", "The + danh từ + of.", "Việc phát triển chiếc máy này mất mười năm.", ["development|dɪˈveləpmənt|sự phát triển"]),
 fw("Living in the mountains can be ___ in winter. (DANGER)", "dangerous", "danger → dangerous: nguy hiểm.", "be + tính từ.", "Sống trên núi vào mùa đông có thể nguy hiểm.", ["dangerous|ˈdeɪndʒərəs|nguy hiểm"]),
 fw("The old man lives ___ with his cat in a tiny house. (HAPPY)", "happily", "happy → happily.", "lives + trạng từ.", "Ông lão sống hạnh phúc với con mèo trong căn nhà nhỏ xíu.", ["happily|ˈhæpɪli|một cách hạnh phúc"]),
 fw("There is no ___ between the two stories. They are completely different. (SIMILAR)", "similarity", "similar → similarity: điểm giống nhau.", "no + danh từ.", "Hai câu chuyện không có điểm chung nào. Chúng hoàn toàn khác nhau.", ["similarity|ˌsɪməˈlærəti|sự giống nhau"]),
 """• disappointed. • development. • dangerous. • happily. • similarity.""")

errors = (
 fix("Be careful when you cross the street. Look out [with] motorbikes.", "for", "look out for: coi chừng.", "with → for.", "Cẩn thận khi sang đường. Coi chừng xe máy."),
 fix("Does your sister do her homework by [her]?", "herself", "by oneself: tự mình.", "her → herself.", "Em bạn có tự làm bài tập không?"),
 fix("We have sung together ever [when] we were small children.", "since", "ever since: kể từ khi.", "when → since.", "Chúng tôi hát cùng nhau từ khi còn nhỏ."),
 fix("My father's car is the same colour [like] my uncle's.", "as", "the same … as.", "like → as.", "Xe của bố tôi cùng màu với xe của chú."),
 fix("I'd rather [to have] a cup of tea than a glass of milk.", "have", "would rather + V nguyên mẫu.", "to have → have.", "Tôi thích một tách trà hơn cốc sữa."),
 """• look out for. • by herself. • ever since. • the same as. • would rather V.""")

preps = (
 pp("He comes ___ Sydney, but he speaks perfect Vietnamese.", "from", "come from: quê ở.", "comes from Sydney.", "Anh ấy quê ở Sydney nhưng nói tiếng Việt rất chuẩn."),
 pp("The meeting is scheduled ___ Friday afternoon.", "for|on", "be scheduled for + thời gian.", "scheduled for Friday.", "Cuộc họp được lên lịch vào chiều thứ Sáu."),
 pp("The old woman was robbed ___ all her money.", "of", "rob sb of sth: cướp của ai cái gì.", "robbed + of.", "Bà cụ bị cướp hết tiền."),
 pp("Bicycles are friendly ___ the environment.", "to|towards|toward", "friendly to: thân thiện với.", "friendly + to.", "Xe đạp thân thiện với môi trường."),
 pp("I'm not very interested ___ computer games.", "in", "interested in.", "interested + in.", "Tôi không thích trò chơi máy tính lắm."),
 """• come from. • scheduled for. • rob sb of. • friendly to. • interested in.""")

cl = ("""Some of the best inventions were accidents. In 1968 Spencer Silver, a scientist at an American company, was trying to make a very strong glue. Instead, he made one that was so weak that two pieces of paper could be {1} apart without any damage. Nobody knew what to do with it.

Five years later his colleague Art Fry had a problem. He sang in a church choir, and the pieces of paper {2} he put in his song book to mark the pages kept falling out. One Sunday he remembered Silver's glue. He put a little of it on some yellow paper – yellow only because there was no other colour {3} in the next room.

The company was not sure that people would buy such a thing, so it gave thousands of free samples to offices. Nine out of ten users asked {4} more. Today the little yellow notes are sold in over a hundred countries, and the glue that was “no good” has {5} billions of dollars.""", [
 ("pulled|pushed|cut|put", "pull apart: kéo rời ra.", "could be pulled apart.", ("push: đẩy.", "cut: cắt, sẽ làm hỏng giấy.", "put: đặt.")),
 ("which|who|where|whose", "which chỉ vật làm tân ngữ.", "pieces of paper which he put.", ("Chỉ người.", "Chỉ nơi chốn.", "whose + danh từ.")),
 ("available|suitable|comfortable|valuable", "available: có sẵn.", "không có màu khác sẵn đó.", ("suitable: phù hợp.", "comfortable: thoải mái.", "valuable: có giá trị.")),
 ("for|about|of|after", "ask for: xin.", "asked for more.", ("ask about: hỏi về.", "Sai giới từ.", "ask after: hỏi thăm.")),
 ("earned|won|cost|paid", "earn: kiếm được tiền.", "has earned billions.", ("win: thắng giải.", "cost: tốn, làm mất tiền.", "pay: trả.")),
], """• pull apart. • which. • available. • ask for. • earn.""",
"""Một số phát minh hay nhất là do tình cờ. Năm 1968 Spencer Silver, nhà khoa học ở một công ty Mỹ, đang cố làm loại keo thật dính. Thay vào đó, ông làm ra loại keo yếu đến mức hai mảnh giấy có thể {1} kéo rời ra mà không hề rách. Chẳng ai biết dùng nó làm gì.

Năm năm sau, đồng nghiệp Art Fry gặp rắc rối. Ông hát trong ca đoàn, và những mẩu giấy {2} mà ông kẹp vào sách hát để đánh dấu trang cứ rơi ra. Một Chủ nhật ông nhớ tới keo của Silver. Ông phết một ít lên giấy vàng – màu vàng chỉ vì phòng bên cạnh không có {3} sẵn màu nào khác.

Công ty không chắc có ai mua thứ như vậy, nên tặng hàng nghìn tập mẫu cho các văn phòng. Chín trên mười người dùng {4} xin thêm. Ngày nay những tờ giấy nhớ vàng nhỏ được bán ở hơn một trăm nước, và thứ keo “vô dụng” đã {5} kiếm được hàng tỉ đô la.""")

reading = ("""Copenhagen, the capital of Denmark, has more bicycles than cars. More than half of the people who live there cycle to work or school, even in the snow. It was not always like this. In the 1960s the city was full of traffic, and the government planned to build a motorway across its beautiful lakes. Thousands of people went out on their bikes to protest, and the plan was dropped.

Since then the city has changed its streets step by step. Bicycle lanes are separated from the road by a low wall, so parents are not afraid to let their children ride alone. At many crossings the lights turn green for cyclists a few seconds before they turn green for cars. When it snows, the bicycle lanes are cleared first.

The city has saved money as well. Every kilometre that somebody travels by bike instead of by car is good for the economy, because people who cycle are ill less often. There is less noise, and the air is cleaner.

Could it work in Vietnam? Some people say that our cities are too hot. Others point out that Vietnamese streets were once full of bicycles. Ho Chi Minh City and Hanoi now have public bikes that you can rent with a phone. It is a small beginning, but Copenhagen began small, too.""", [
 ask("What stopped the motorway plan in Copenhagen?", "People's protests|A lack of money|Heavy snow|A new government", "Đọc đoạn 1.", "Thousands of people went out on their bikes to protest.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Điều gì chặn dự án đường cao tốc? – Người dân phản đối."),
 ask("Why can children cycle alone there?", "The bicycle lanes are safe.|There are no cars in the city.|They have special lights on their bikes.|Teachers go with them.", "Đọc đoạn 2.", "Bicycle lanes are separated from the road by a low wall.", ("Thành phố vẫn có ô tô.", "Đèn là đèn giao thông.", "Bài không nói vậy."), "Vì sao trẻ đạp xe một mình được? – Làn xe đạp an toàn."),
 ask("What happens first when it snows?", "The bicycle lanes are cleaned.|The motorway is closed.|People go by car.|The lights are turned off.", "Tìm cleared first.", "the bicycle lanes are cleared first.", ("Đường cao tốc không được xây.", "Người dân vẫn đạp xe.", "Bài không nói vậy."), "Khi tuyết rơi việc gì làm trước? – Dọn làn xe đạp."),
 ask("How does cycling save the city money?", "People stay healthier.|Bikes are free.|There are fewer schools.|Cyclists pay more tax.", "Đọc đoạn 3.", "people who cycle are ill less often.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Đạp xe giúp tiết kiệm thế nào? – Người dân khỏe hơn."),
 ask("What is the writer's feeling about cycling in Vietnamese cities?", "Hopeful|Angry|Bored|Surprised", "Đọc câu cuối.", "It is a small beginning, but Copenhagen began small, too.", ("Bài không có ý này.", "Bài không có ý này.", "Bài không có ý này."), "Tác giả nghĩ gì về xe đạp ở Việt Nam? – Có hi vọng."),
], """Thành phố xe đạp: nguyên nhân, biện pháp, lợi ích và liên hệ Việt Nam.""",
"""Copenhagen, thủ đô Đan Mạch, có nhiều xe đạp hơn ô tô. Hơn một nửa dân ở đó đạp xe đi làm hoặc đi học, kể cả khi có tuyết. Không phải lúc nào cũng vậy. Những năm 1960 thành phố đầy xe cộ, và chính phủ định xây đường cao tốc băng qua những hồ nước đẹp. Hàng nghìn người đạp xe xuống đường phản đối, và kế hoạch bị bỏ.

Từ đó thành phố thay đổi đường phố từng bước. Làn xe đạp được ngăn với đường bằng bờ tường thấp, nên bố mẹ không sợ cho con đi một mình. Ở nhiều ngã tư, đèn xanh cho xe đạp bật trước ô tô vài giây. Khi tuyết rơi, làn xe đạp được dọn trước.

Thành phố cũng tiết kiệm được tiền. Mỗi cây số ai đó đi bằng xe đạp thay vì ô tô đều có lợi cho kinh tế, vì người đạp xe ít ốm hơn. Tiếng ồn giảm và không khí sạch hơn.

Ở Việt Nam có làm được không? Có người nói thành phố của ta quá nóng. Người khác nhắc rằng phố phường Việt Nam từng đầy xe đạp. Thành phố Hồ Chí Minh và Hà Nội nay có xe đạp công cộng thuê bằng điện thoại. Đó là khởi đầu nhỏ, nhưng Copenhagen cũng đã khởi đầu nhỏ như vậy.""")

rws = (
 rw("The robber forced the cashier to hand over the money.", "The cashier", "was forced to hand over the money {by the robber|} || was forced by the robber to hand over the money", "be forced to V.", "forced sb to → was forced to.", "Thu ngân bị tên cướp ép đưa tiền."),
 rw("I have never used a better computer than this one.", "This is", "the best computer {I have|that I have} ever used", "the best … ever.", "never … better → the best … ever.", "Đây là chiếc máy tính tốt nhất tôi từng dùng."),
 rw("“Do you come from Sydney, Mary?” I asked.", "I asked Mary", "{if|whether} she came from Sydney", "Câu hỏi gián tiếp Yes/No.", "Do you come → if she came.", "Tôi hỏi Mary có phải quê ở Sydney không."),
 rw("Peter didn't bring his map, so he got lost.", "If Peter had", "brought his map, he {would not|wouldn't} have {got|gotten} lost", "Điều kiện loại 3 trái quá khứ.", "didn't bring → had brought; got → wouldn't have got.", "Nếu Peter mang bản đồ thì đã không bị lạc."),
 rw("Hanoi is not as hot as Bangkok.", "Bangkok is", "hotter than {Hanoi|Hanoi is}", "not as … as → so sánh hơn.", "→ Bangkok is hotter than Hanoi.", "Bangkok nóng hơn Hà Nội."),
 """• be forced to V. • the best … ever. • asked if. • Điều kiện loại 3. • hotter than.""")

cues = (
 cu("Bicycles / not / cause / pollution / and / they / be / cheap / buy.", "Bicycles {do not|don't} cause pollution and they are cheap to buy || Bicycles {do not|don't} cause pollution, and {they are|they're} cheap to buy", "adj + to V.", "don't cause …; cheap to buy.", "Xe đạp không gây ô nhiễm và mua rẻ."),
 cu("Would / you / like / me / get / you / something / drink?", "Would you like me to get you something to drink", "would like sb to V; something to drink.", "like me to get you something to drink.", "Bạn có muốn mình lấy gì cho bạn uống không?"),
 cu("My brother / be / better / play / the guitar / than / sing.", "My brother is better at playing the guitar than singing || My brother is better at playing the guitar than at singing", "better at V-ing than V-ing.", "is better at playing … than singing.", "Anh tôi chơi ghi-ta giỏi hơn hát."),
 cu("The old theatre / turn / a museum / two years ago.", "The old theatre was turned into a museum two years ago || The old theatre turned into a museum two years ago", "turn into; bị động quá khứ.", "was turned into.", "Nhà hát cũ được chuyển thành bảo tàng hai năm trước."),
 cu("Please / let / me / know / when / you / arrive / the airport.", "Please let me know when you arrive at the airport", "let sb V; arrive at.", "let me know … arrive at.", "Hãy báo mình biết khi bạn đến sân bay."),
 """• cheap to buy. • would like sb to V. • better at. • be turned into. • arrive at.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
