from kit9 import *

mcq = ([
 mc(G, "___ his parents' support, Vu would never have become a pilot.", "But for|Except|Despite|Because", "But for + N = If it had not been for: nếu không có.", "would never have become → But for.", ("except: ngoại trừ.", "despite: mặc dù, sai nghĩa.", "Because + mệnh đề."), "Nếu không có sự ủng hộ của bố mẹ, Vũ đã không bao giờ trở thành phi công."),
 mc(G, "It was a long time ___ the rescue team reached the climbers.", "before|since|after|when", "It was a long time before …: mãi sau mới.", "→ before.", ("since đi với It is/has been.", "after sai nghĩa.", "Không dùng when trong cấu trúc này."), "Mãi rất lâu sau đội cứu hộ mới tới được chỗ những người leo núi."),
 mc(G, "The hotel was cheap. The service, ___, was terrible.", "though|although|even|despite", "though (giữa hai dấu phẩy): tuy vậy.", "Rẻ nhưng phục vụ tệ → though.", ("although phải đứng đầu mệnh đề.", "even sai vị trí và nghĩa.", "despite + danh từ."), "Khách sạn thì rẻ. Tuy vậy, phục vụ rất tệ."),
 mc(G, "I'd rather you ___ me before you borrowed my bike yesterday.", "had asked|ask|have asked|would ask", "would rather + S + had V3: tiếc việc đã qua.", "yesterday → had asked.", ("Hiện tại không hợp với yesterday.", "Hiện tại hoàn thành không dùng ở đây.", "Không dùng would sau would rather + S."), "Giá mà hôm qua bạn hỏi tôi trước khi mượn xe đạp."),
 mc(G, "Phu Quoc is a popular place for ___ photography.", "underwater|under the water|underwaters|water's under", "Tính từ ghép underwater + N.", "→ underwater photography.", ("Cụm giới từ không đứng trước danh từ.", "Tính từ không có số nhiều.", "Không đúng ngữ pháp."), "Phú Quốc là nơi được ưa thích để chụp ảnh dưới nước."),
 mc(V, "Students must ___ to the school's rules on uniforms.", "conform|perform|inform|reform", "conform to: tuân theo.", "+ to the rules → conform.", ("perform: biểu diễn.", "inform: thông báo.", "reform: cải cách."), "Học sinh phải tuân theo quy định của trường về đồng phục.", ["conform|kənˈfɔːm|tuân theo"]),
 mc(V, "Looking after three small children is a very ___ job.", "demanding|demanded|ordering|asking", "demanding: đòi hỏi nhiều công sức.", "→ demanding.", ("demanded: được yêu cầu.", "ordering: ra lệnh, đặt hàng.", "asking không phải tính từ với nghĩa này."), "Trông ba đứa trẻ nhỏ là một công việc rất vất vả.", ["demanding|dɪˈmɑːndɪŋ|đòi hỏi cao"]),
 mc(V, "It took Yen a year to ___ her fear of water.", "overcome|overtake|overlook|overdo", "overcome a fear: vượt qua nỗi sợ.", "her fear → overcome.", ("overtake: vượt (xe).", "overlook: bỏ sót, nhìn ra.", "overdo: làm quá."), "Yến mất một năm để vượt qua nỗi sợ nước."),
 mc(V, "More and more people are going ___ yoga these days.", "in for|up for it|off with|out to", "go in for: thích, tham gia (môn gì).", "yoga → go in for.", ("Thừa it.", "go off with: lấy đi mất.", "go out to: đi ra ngoài tới."), "Ngày nay ngày càng nhiều người tập yoga."),
 mc(V, "He has lived in Japan for years, so he has a good ___ of Japanese.", "grasp|catch|hold on|grip up", "a good grasp of: hiểu, nắm vững.", "→ a good grasp of Japanese.", ("Không nói a good catch of với ngôn ngữ.", "Thừa on.", "Sai cấu trúc."), "Anh ấy sống ở Nhật nhiều năm nên nắm vững tiếng Nhật."),
 mc(V, "I know Mrs Dao by sight, but we are not on first-name ___.", "terms|words|relations|names", "be on first-name terms: thân tới mức gọi tên riêng.", "be on … terms with: có quan hệ thế nào với.", ("have words with: cãi nhau.", "Không nói on first-name relations.", "Lặp từ, sai cụm."), "Tôi biết mặt bà Đào, nhưng chúng tôi không thân tới mức gọi nhau bằng tên."),
 mc(C, "“Will the shops be open on New Year's Eve?” – “___”", "I expect so.|I expect it not.|I'm expecting.|Yes, I expect them.", "Đáp lại đồng tình một cách dè dặt: I expect so.", "= I think so.", ("Nói I don't expect so.", "I'm expecting: tôi đang mang thai.", "Sai nghĩa."), "“Tối giao thừa cửa hàng có mở không?” – “Chắc là có.”"),
], """• But for + N. • It was a long time before. • though giữa câu. • would rather + S + had V3. • conform to; overcome a fear; go in for; a good grasp of; on first-name terms. • I expect so.""")

wfs = ([
 fw("Everyone must wear a uniform; there are no ___. (EXCEPT)", "exceptions", "except → exception → exceptions.", "there are no + danh từ số nhiều.", "Mọi người đều phải mặc đồng phục; không có ngoại lệ.", ["exception|ɪkˈsepʃn|ngoại lệ"]),
 fw("The rapid ___ of the city has brought many problems. (GROW)", "growth", "grow → growth: sự phát triển.", "The rapid … of → danh từ.", "Sự phát triển nhanh của thành phố kéo theo nhiều vấn đề.", ["growth|ɡrəʊθ|sự phát triển"]),
 fw("My cousin has a large ___ of stamps from Asia. (COLLECT)", "collection", "collect → collection: bộ sưu tập.", "Sau a large cần danh từ → collection.", "Anh họ tôi có một bộ sưu tập tem châu Á rất lớn.", ["collection|kəˈlekʃn|bộ sưu tập"]),
 fw("Pelé was a ___ footballer; even people who don't like sport know his name. (LEGEND)", "legendary", "legend → legendary: huyền thoại.", "Trước footballer cần tính từ → legendary.", "Pelé là cầu thủ huyền thoại; ngay cả người không thích thể thao cũng biết tên ông.", ["legendary|ˈledʒəndri|huyền thoại"]),
 fw("Working in films is not as ___ as people think; it is mostly waiting. (GLAMOUR)", "glamorous|glamourous", "glamour → glamorous: hào nhoáng.", "as + tính từ + as.", "Làm phim không hào nhoáng như người ta nghĩ; phần lớn là chờ đợi.", ["glamorous|ˈɡlæmərəs|hào nhoáng"]),
 fw("The tailor took my ___ before he cut the cloth. (MEASURE)", "measurements|measurement", "measure → measurements: số đo.", "take somebody's measurements: lấy số đo.", "Người thợ may lấy số đo của tôi trước khi cắt vải.", ["measurements|ˈmeʒəmənts|số đo"]),
 fw("It is ___ to read his handwriting; even he can't do it! (POSSIBLE)", "impossible", "possible → impossible: không thể.", "Chính anh ấy cũng không đọc được → phủ định.", "Không thể đọc nổi chữ viết của anh ấy; ngay cả anh ấy cũng chịu!", ["impossible|ɪmˈpɒsəbl|không thể"]),
 fw("From small ___, the shop has become one of the largest in the region. (BEGIN)", "beginnings", "begin → beginning → beginnings: khởi đầu.", "from small beginnings: từ khởi đầu nhỏ bé.", "Từ khởi đầu nhỏ bé, cửa hàng đã trở thành một trong những cửa hàng lớn nhất vùng.", ["beginning|bɪˈɡɪnɪŋ|sự khởi đầu"]),
], """• exceptions, growth, collection, measurements, beginnings. • legendary, glamorous. • impossible.""")

errors = ([
 fix("It took us two hours [walking] to the waterfall.", "to walk", "It takes somebody + thời gian + to V.", "→ to walk.", "Chúng tôi mất hai tiếng đi bộ tới thác nước."),
 fix("Our house was [broken] while we were on holiday.", "broken into", "break into: đột nhập.", "Nhà bị trộm vào → was broken into.", "Nhà chúng tôi bị trộm đột nhập trong khi cả nhà đi nghỉ."),
 fix("Many young people depend [of] their parents for money.", "on|upon", "depend on somebody for: phụ thuộc vào ai về.", "→ depend on.", "Nhiều người trẻ phụ thuộc vào bố mẹ về tiền bạc."),
 fix("There is very [few] milk left in the bottle.", "little", "little + danh từ không đếm được.", "milk → little.", "Trong chai còn rất ít sữa."),
 fix("The soup smells [wonderfully]. What did you put in it?", "wonderful", "smell + tính từ.", "→ smells wonderful.", "Món súp thơm quá. Bạn cho gì vào thế?"),
], """• It takes … to V. • be broken into. • depend on. • little + không đếm được. • smell + adj.""")

preps = ([
 pp("___ the circumstances, I think you did the right thing.", "Under|In|Given", "under/in the circumstances: trong hoàn cảnh đó.", "→ Under the circumstances.", "Trong hoàn cảnh đó, tôi nghĩ bạn đã làm đúng."),
 pp("The machine must be used in accordance ___ the instructions.", "with", "in accordance with: theo đúng.", "→ in accordance with.", "Phải sử dụng máy theo đúng hướng dẫn."),
 pp("We drove ___ a long tunnel and came out by the sea.", "through|into", "through: xuyên qua.", "a tunnel → through.", "Chúng tôi lái xe qua một đường hầm dài và ra tới biển."),
 pp("The dog has eaten my shoe, so he is ___ disgrace.", "in", "in disgrace: bị thất sủng, bị phạt.", "→ in disgrace.", "Con chó gặm giày của tôi nên nó đang bị cả nhà giận."),
 pp("My grandparents are used ___ getting up at five every morning.", "to", "be used to + V-ing: quen với.", "→ used to getting up.", "Ông bà tôi quen dậy lúc năm giờ mỗi sáng."),
], """• under/in the circumstances; in accordance with; through a tunnel; in disgrace; be used to V-ing.""")

cl = ("Đọc bài về cách một ông cụ học tiếng Anh và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""My grandfather started to learn English at sixty-eight. Everybody told him that he had {1} it too late, but he took no notice. He wanted to talk to his grandson in Canada, {2} speaks very little Vietnamese.

He has his own way of learning. Every object in the house wears a yellow label: “fridge”, “mirror”, “do not {3} this drawer”. He listens to the weather {4} on the radio and repeats it aloud while he is shaving. If he doesn't know a word, he doesn't look it {5} at once. He tries to guess, and he is very proud {6} he guesses right.

Best of all, he is not {7} of making mistakes. Young people often stay silent because they want their sentences to be perfect. Grandpa would {8} be understood than be perfect. Last week he told his grandson on the phone that he had “cooked the grandmother” for lunch. They laughed for ten minutes, and he has never confused “for” and “the” again.""",
[
 ("left|let|put off|stayed", "leave it too late: để quá muộn.", "Cụm cố định → left it too late.", ("let + O + V.", "Không nói put off it too late.", "stay không có tân ngữ.")),
 ("who|that|which|whose", "who trong mệnh đề không xác định.", "his grandson, who speaks.", ("that không đứng sau dấu phẩy.", "which chỉ vật.", "whose + danh từ.")),
 ("open|opening|opened|to open", "do not + V nguyên mẫu.", "→ do not open.", ("Sau do not cần nguyên mẫu.", "Sau do not cần nguyên mẫu.", "Sau do not không có to.")),
 ("forecast|foreseen|programmer|prophecy", "weather forecast: dự báo thời tiết.", "Cụm cố định → forecast.", ("foreseen là V3 của foresee.", "programmer: lập trình viên.", "prophecy: lời tiên tri.")),
 ("up|for|after|down on", "look something up: tra cứu.", "word → look it up.", ("look for: tìm kiếm.", "look after: chăm sóc.", "look down on: coi thường.")),
 ("when|unless|although|until", "when: khi.", "Tự hào khi đoán đúng.", ("unless: trừ khi, trái nghĩa.", "although: mặc dù.", "until: cho đến khi.")),
 ("afraid|frightening|worried|nervous", "be afraid of + V-ing: sợ.", "+ of making → afraid.", ("frightening: đáng sợ (tả vật).", "worried about.", "nervous about.")),
 ("rather|prefer|better|like", "would rather V than V: thà … còn hơn.", "→ would rather be understood than be perfect.", ("prefer to V rather than V.", "had better, không so sánh với than.", "would like to V.")),
],
"""• leave it too late; …, who; weather forecast; look up; afraid of V-ing; would rather … than.""",
"""Ông tôi bắt đầu học tiếng Anh ở tuổi sáu mươi tám. {1}Mọi người đều bảo ông để quá muộn rồi, nhưng ông chẳng để tâm. {2}Ông muốn nói chuyện với đứa cháu ở Canada, người nói được rất ít tiếng Việt.

Ông có cách học riêng. {3}Mọi đồ vật trong nhà đều dán nhãn vàng: “fridge” (tủ lạnh), “mirror” (gương), “do not open this drawer” (đừng mở ngăn kéo này). {4}Ông nghe dự báo thời tiết trên đài và nhắc lại thật to trong lúc cạo râu. {5}Nếu không biết một từ, ông không tra ngay. {6}Ông cố đoán, và rất tự hào khi đoán đúng.

{7}Hay nhất là ông không sợ mắc lỗi. Người trẻ thường im lặng vì muốn câu của mình phải hoàn hảo. {8}Ông tôi thà được hiểu còn hơn là hoàn hảo. Tuần trước, qua điện thoại, ông bảo cháu rằng ông đã “cooked the grandmother” (nấu bà) cho bữa trưa. Hai ông cháu cười suốt mười phút, và từ đó ông không bao giờ nhầm “for” với “the” nữa.""")

reading = ("Đọc bài về những tấm lưới hứng sương và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""It hardly ever rains in the hills above the village of Santa Rosa. Some years there is not a single storm. Yet on most mornings the hills disappear completely in a thick, cold fog that comes in from the ocean. For generations the villagers thought of the fog as a nuisance. It made their clothes damp and their children cough.

Then a young engineer called Ines noticed something about spiders. Early one day she saw a web between two bushes, and it was heavy with shining drops, although the ground beneath it was quite dry. If a web could catch water from the air, she thought, why couldn't a net?

Her first net was as big as a bed sheet, and it was made of the plastic cloth that farmers use to give shade to their plants. She hung it between two poles, across the wind, and put a gutter underneath. By breakfast time there were nine litres of water in the bucket. Three years later there are sixty large nets on the hill, and a pipe carries the water down to the village. It is clean enough to drink. It needs no pump, because the village is lower than the nets, and no electricity.

The nets are not perfect. Strong winds tear them, and somebody has to climb up every week to repair the holes. In the two warmest months there is little fog, so water must be stored. And Ines warns visitors that the idea will not work everywhere: without the right kind of fog, you will only have a hill covered with wet curtains, or dry ones.

Still, there are gardens in Santa Rosa now, and tomatoes. The children have given the fog a new name. They call it "the slow rain.\"""",
[
 ask("How did the villagers feel about the fog in the past?", "It was a problem.|It was beautiful.|It was dangerous for ships.|It brought good luck.", "Tìm ý: “thought of the fog as a nuisance”.", "nuisance = điều phiền toái.", ("Bài không nói họ thấy đẹp.", "Bài không nhắc tới tàu.", "Bài không nhắc tới may mắn."), "Trước kia dân làng nghĩ gì về sương mù? – Nó là một điều phiền toái."),
 ask("What gave Ines her idea?", "Drops of water on a spider's web|A wet bed sheet|A storm|Farmers' plants", "Tìm ý: “she saw a web between two bushes, and it was heavy with shining drops”.", "Mạng nhện đọng đầy giọt nước.", ("Ga giường chỉ để so sánh kích cỡ lưới.", "Có năm không có trận bão nào.", "Tấm vải che cây là vật liệu cô dùng."), "Điều gì cho Ines ý tưởng? – Những giọt nước trên mạng nhện."),
 ask("Why is no pump needed?", "The water flows downhill.|The nets are very light.|The wind pushes the water.|The village uses very little water.", "Tìm ý: “because the village is lower than the nets”.", "Làng ở thấp hơn nên nước tự chảy xuống.", ("Bài không nói lưới nhẹ.", "Gió thổi sương qua lưới, không đẩy nước.", "Bài không nói vậy."), "Vì sao không cần máy bơm? – Nước tự chảy xuống dốc."),
 ask("Which problem with the nets is mentioned?", "They are damaged by the wind.|They make the water dirty.|They are too expensive.|They kill spiders.", "Tìm ý: “Strong winds tear them”.", "Gió mạnh làm rách lưới.", ("Nước đủ sạch để uống.", "Bài không nhắc tới giá.", "Bài không nói vậy."), "Bài nhắc tới vấn đề nào của lưới? – Chúng bị gió làm hỏng."),
 ask("What does Ines tell visitors?", "The nets are useful only in certain places.|Every village should have nets.|The nets work best in warm months.|Wet curtains are cheaper than nets.", "Tìm ý: “the idea will not work everywhere”.", "Phải có đúng loại sương mới dùng được.", ("Cô nói không phải nơi nào cũng dùng được.", "Hai tháng ấm nhất lại ít sương.", "“wet curtains” chỉ là cách nói đùa."), "Ines nói gì với khách? – Lưới chỉ có ích ở một số nơi."),
], """• fog: sương mù. • nuisance: điều phiền toái. • damp: ẩm. • gutter: máng nước. • pump: máy bơm. • tear: làm rách.
Mẹo làm bài: gặp từ mới như nuisance, đọc câu ngay sau để đoán nghĩa (quần áo ẩm, trẻ con ho).""",
"""Trên những ngọn đồi phía trên làng Santa Rosa hầu như không bao giờ mưa. Có năm chẳng có lấy một cơn dông. Thế nhưng gần như sáng nào những ngọn đồi cũng biến mất hoàn toàn trong lớp sương mù dày và lạnh từ biển tràn vào. Suốt nhiều thế hệ, dân làng coi sương mù là một điều phiền toái. Nó làm quần áo họ ẩm ướt và khiến bọn trẻ ho.

Rồi một kĩ sư trẻ tên Ines để ý thấy một điều về loài nhện. Một sáng sớm, cô nhìn thấy một mạng nhện giữa hai bụi cây, nặng trĩu những giọt nước lấp lánh, dù mặt đất bên dưới khá khô. Nếu mạng nhện có thể hứng nước từ không khí, cô nghĩ, thì tại sao một tấm lưới lại không?

Tấm lưới đầu tiên của cô to bằng tấm ga giường, làm từ loại vải nhựa mà nông dân dùng để che nắng cho cây. Cô treo nó giữa hai cây cột, chắn ngang gió, và đặt một cái máng bên dưới. Đến giờ ăn sáng, trong xô có chín lít nước. Ba năm sau, trên đồi có sáu mươi tấm lưới lớn, và một đường ống dẫn nước xuống làng. Nước đủ sạch để uống. Nó không cần máy bơm, vì làng thấp hơn lưới, và cũng không cần điện.

Những tấm lưới không hoàn hảo. Gió mạnh làm chúng rách, và mỗi tuần phải có người trèo lên vá lỗ thủng. Trong hai tháng ấm nhất có ít sương, nên phải trữ nước. Và Ines nhắc khách tham quan rằng ý tưởng này không phải ở đâu cũng dùng được: không có đúng loại sương mù, bạn sẽ chỉ có một ngọn đồi phủ đầy rèm ướt, hoặc rèm khô.

Dù vậy, giờ ở Santa Rosa đã có vườn, và có cà chua. Bọn trẻ đặt cho sương mù một cái tên mới. Chúng gọi nó là "cơn mưa chậm".""")

op = ("Đọc bài giải thích vì sao thìa kim loại có cảm giác lạnh hơn thìa gỗ và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""Leave a metal spoon and a wooden spoon on the kitchen table overnight. In the morning, touch {1} of them. The metal one feels much colder, doesn't {2}? Most people would say that it is colder, but they would be wrong. If you measured the two spoons {3} a thermometer, you would find that they have exactly the {4} temperature.

So {5} does the metal feel cold? The answer is in your hand and not in the spoon. Your skin is warmer than the table. When you touch metal, heat leaves your fingers very quickly, {6} metal carries heat well. Wood does not, so your hand stays warm.

It also works the other {7} round. In a hot oven, a cake and its metal tin are equally hot. You can touch the cake for a second without {8} hurt, but never try that with the tin!""",
[
 ("both|each", "both of them: cả hai.", "Hai chiếc thìa → both."),
 ("it", "Câu hỏi đuôi: The metal one feels …, doesn't it?", "The metal one → it."),
 ("with|using", "with + công cụ.", "measured … with a thermometer."),
 ("same", "the same + N: giống nhau.", "exactly the same temperature."),
 ("why", "Câu hỏi lí do: why does …?", "Câu sau nêu lí do → why."),
 ("because|as|since|for", "Nêu lí do: because.", "heat leaves … quickly, because metal carries heat well."),
 ("way", "the other way round: ngược lại.", "Cụm cố định → way."),
 ("getting|being", "without + V-ing; get hurt: bị đau.", "→ without getting hurt."),
],
"""• both of them; feels …, doesn't it?; with a thermometer; the same; why; because; the other way round; without getting hurt.""",
"""Hãy để một chiếc thìa kim loại và một chiếc thìa gỗ trên bàn bếp qua đêm. {1}Sáng hôm sau, chạm vào cả hai. {2}Chiếc kim loại có cảm giác lạnh hơn nhiều, đúng không? Hầu hết mọi người sẽ bảo nó lạnh hơn, nhưng họ nhầm. {3}{4}Nếu đo hai chiếc thìa bằng nhiệt kế, bạn sẽ thấy chúng có nhiệt độ giống hệt nhau.

{5}Vậy tại sao kim loại có cảm giác lạnh? Câu trả lời nằm ở bàn tay bạn chứ không phải ở chiếc thìa. Da bạn ấm hơn mặt bàn. {6}Khi bạn chạm vào kim loại, nhiệt rời khỏi ngón tay rất nhanh, vì kim loại dẫn nhiệt tốt. Gỗ thì không, nên tay bạn vẫn ấm.

{7}Điều ngược lại cũng đúng. Trong lò nóng, chiếc bánh và khuôn kim loại nóng như nhau. {8}Bạn có thể chạm vào bánh trong một giây mà không bị đau, nhưng đừng bao giờ thử thế với cái khuôn!""")

rws = ([
 re_("It was wrong of you to let your brother cross the road alone. → You ___ your brother cross the road alone.", ["shouldn't have let", "should not have let", "oughtn't to have let", "ought not to have let", "should never have let", "were wrong to let"], "shouldn't have V3: đáng lẽ không nên.", "→ shouldn't have let.", "Đáng lẽ em không nên để em trai qua đường một mình."),
 re_("What a shame I didn't take a photo of the rainbow! → I wish I ___ of the rainbow.", ["had taken a photo", "had taken a picture", "had taken photos", "had taken a photograph", "had taken pictures"], "wish + quá khứ hoàn thành.", "→ had taken a photo.", "Giá mà tôi đã chụp ảnh cầu vồng!"),
 re_("Ngoc is not like her mother at all. → Ngoc doesn't ___ her mother at all.", ["take after", "look like", "resemble"], "take after: giống (người thân).", "→ take after.", "Ngọc chẳng giống mẹ chút nào."),
 re_("Even though I tried, I couldn't remember her name. → Try ___, I couldn't remember her name.", ["as I might", "as I did", "as I would"], "Try as I might: dù cố thế nào.", "→ as I might.", "Dù cố thế nào tôi cũng không nhớ ra tên cô ấy."),
 re_("The knife was so sharp that Dad kept it on a high shelf. → It was ___ that Dad kept it on a high shelf.", ["such a sharp knife", "so sharp a knife"], "such a + adj + N + that.", "→ such a sharp knife.", "Con dao sắc đến nỗi bố phải để nó trên kệ cao."),
 re_("“You didn't lock the door, Dung,” said his father. → Dung's father criticized him for ___ the door.", ["not locking", "not having locked", "failing to lock"], "criticize somebody for not V-ing.", "→ not locking.", "Bố trách Dũng vì không khóa cửa."),
], """• shouldn't have V3. • wish + had V3. • take after. • Try as I might. • such a … that. • for not V-ing.""")

kws = ([
 key("My little sister admitted that she had eaten my chocolate. (EATING) → My little sister ___ my chocolate.", ["admitted eating", "admitted to eating"], "admit (to) + V-ing: thừa nhận.", "→ admitted eating.", "Em gái tôi thừa nhận đã ăn sô-cô-la của tôi."),
 key("Nga isn't used to sleeping on a hard bed. (ACCUSTOMED) → Nga ___ on a hard bed.", ["is not accustomed to sleeping", "isn't accustomed to sleeping"], "be accustomed to + V-ing: quen với.", "→ isn't accustomed to sleeping.", "Nga không quen ngủ trên giường cứng."),
 key("The players tried as hard as they could to win. (BEST) → The players ___ win.", ["did their best to", "tried their best to"], "do one's best to V: cố hết sức.", "→ did their best to.", "Các cầu thủ đã cố hết sức để thắng."),
 key("I haven't spoken or written to Lien since June. (CONTACT) → I ___ Lien since June.", ["haven't been in contact with", "have not been in contact with", "haven't had any contact with", "haven't had contact with", "have had no contact with", "haven't made contact with", "have not had any contact with", "have not had contact with", "have not made contact with", "have been out of contact with"], "be in contact with: liên lạc với.", "→ haven't been in contact with.", "Từ tháng Sáu tôi không liên lạc với Liên."),
 key("I was just about to leave when the phone rang. (POINT) → I was ___ when the phone rang.", ["on the point of leaving"], "be on the point of V-ing: sắp sửa.", "→ on the point of leaving.", "Tôi sắp sửa đi thì điện thoại reo."),
], """• admit V-ing. • be accustomed to V-ing. • do one's best to V. • be in contact with. • be on the point of V-ing.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe một nha sĩ trả lời phỏng vấn trên đài về cách giữ răng khỏe. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Presenter: With me today is Doctor Alan Reed, who has been a dentist for thirty years. Alan, what is the biggest mistake people make?
Alan: Brushing too hard. They think it's like cleaning a floor. You should hold the brush like a pencil.
Presenter: And how long should we brush for?
Alan: Two minutes. Most people stop after forty-five seconds. Try brushing to your favourite song.
Presenter: What a nice idea! Is it true that we should brush right after breakfast?
Alan: No. If you've had orange juice, wait half an hour. The juice makes your teeth soft for a while.
Presenter: I didn't know that. What about children? Mine hate the dentist.
Alan: Bring them before they have a problem. Let them sit in the chair and go up and down. Then it's just a funny chair.
Presenter: And sweets? Should we stop eating them?
Alan: I'd be sad if you did. I love chocolate! But eat it after a meal, not all day long.
Presenter: So it's not how much, but how often?
Alan: Exactly. Ten sweets at once are better than one sweet every hour.
Presenter: Doctor Reed, thank you. I'm going to buy a softer brush.""",
[
 lq("What do many people do wrong, according to Alan?", "They brush with too much force.|They use a pencil.|They brush for too long.|They clean floors too often.", "“Brushing too hard.”", ("Cầm bàn chải như cầm bút chì là lời khuyên.", "Hầu hết mọi người chải quá ngắn.", "Lau sàn chỉ là hình ảnh so sánh."), "Theo Alan, nhiều người làm sai điều gì? – Chải quá mạnh."),
 lq("Why does Alan talk about a song?", "To help people brush long enough|Because he likes singing|To make children sleep|Because music is good for teeth", "“Two minutes.”, “Try brushing to your favourite song.”", ("Bài không nói ông thích hát.", "Ông không nói về giấc ngủ.", "Bài không nói nhạc tốt cho răng."), "Vì sao Alan nhắc tới bài hát? – Để giúp mọi người chải đủ lâu."),
 lq("When should you wait before brushing?", "After drinking juice|After eating chocolate|Before going to bed|Before seeing the dentist", "“If you've had orange juice, wait half an hour.”", ("Sô-cô-la được nhắc ở chỗ khác.", "Bài không nhắc tới giờ đi ngủ.", "Bài không nói vậy."), "Khi nào nên đợi rồi mới chải răng? – Sau khi uống nước cam."),
 lq("Why should children visit the dentist before they have a problem?", "So that they are not afraid|So that they get a sweet|So that the dentist can clean the chair|So that they learn to brush alone", "“Let them sit in the chair and go up and down. Then it's just a funny chair.”", ("Bài không nói nha sĩ cho kẹo.", "Ghế để trẻ ngồi chơi cho quen.", "Bài không nhắc tới việc tự chải răng."), "Vì sao nên đưa trẻ tới nha sĩ khi răng chưa sao? – Để trẻ không sợ."),
 lq("What does Alan say about sweets?", "Don't eat them all through the day.|Never eat them.|Eat ten sweets every day.|Eat one every hour.", "“But eat it after a meal, not all day long.”", ("“I'd be sad if you did.”", "Mười cái một lúc chỉ là ví dụ để so sánh.", "Mỗi giờ một cái lại là cách tệ hơn."), "Alan nói gì về kẹo? – Đừng ăn rải rác cả ngày."),
], """• dentist: nha sĩ. • brush to a song: chải răng theo bài hát. • soft: mềm. • not how much, but how often: không phải bao nhiêu mà là bao nhiêu lần.
Mẹo làm bài: khi câu hỏi hỏi Why, đáp án thường phải suy ra từ câu đứng trước hoặc sau chi tiết đó.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một hướng dẫn viên giới thiệu ngọn hải đăng cổ. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Guide: Good afternoon, and welcome to Gull Point Lighthouse. Please mind your head as you come in. People were shorter in those days!
Guide: The lighthouse was built by two brothers. It took them seven years, because the sea kept washing the stones away.
Guide: The walls are made of granite, and they're over two metres thick at the bottom.
Guide: This round room was the kitchen. The keeper's wife baked bread here, and the stove is still working today.
Guide: On the next floor you can see the children's beds. Four children slept in this tiny room. They went to school by boat.
Guide: One stormy night, the keeper fell and broke his leg. His daughter Grace was only twelve, but she kept the lamp burning until morning.
Guide: Since nineteen eighty the light has been electric, so nobody lives here any more. Only the birds.
Guide: Now, there are ninety-nine steps to the top. If you don't want to climb, you can wait in the garden. The view is worth it, though!""",
[
 ln("Time needed to build the lighthouse: ___ years", "7|seven", "“It took them seven years”", "Thời gian xây: 7 năm."),
 ln("The round room was the ___.", "kitchen", "“This round room was the kitchen.”", "Căn phòng tròn từng là nhà bếp."),
 ln("The children went to school by ___.", "boat", "“They went to school by boat.”", "Bọn trẻ đi học bằng thuyền."),
 ln("Grace's age on the night of the storm: ___", "12|twelve", "“His daughter Grace was only twelve”", "Tuổi của Grace đêm bão: 12."),
 ln("Number of steps: ___", "99|ninety-nine|ninety nine", "“there are ninety-nine steps to the top.”", "Số bậc thang: 99."),
 ln("Visitors who don't want to climb can wait in the ___.", "garden", "“you can wait in the garden.”", "Khách không muốn leo có thể đợi ở vườn."),
], """• lighthouse: hải đăng. • mind your head: coi chừng đụng đầu. • granite: đá hoa cương. • stove: bếp lò. • keeper: người gác đèn.
Mẹo làm bài: có nhiều con số (seven, two, four, twelve, ninety-nine); ghi kèm danh từ đi sau mỗi số.""")

build(35, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
