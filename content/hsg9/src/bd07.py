from kit9 import *

mcq = ([
 mc(G, "I can't find my raincoat. If only I ___ it on the school bus this morning!", "hadn't left|didn't leave|haven't left|wouldn't leave", "If only + quá khứ hoàn thành: tiếc về việc đã xảy ra trong quá khứ.", "Việc để quên xảy ra sáng nay (this morning) → hadn't left.", ("Quá khứ đơn sau If only nói về hiện tại.", "Sau If only không dùng hiện tại hoàn thành.", "would sau If only không dùng để tiếc việc đã qua."), "Tôi không tìm thấy áo mưa. Giá mà sáng nay tôi đừng để quên nó trên xe buýt của trường!"),
 mc(G, "The boy ___ drawing won first prize lives next door to me.", "whose|who|whom|which", "whose + danh từ: đại từ quan hệ chỉ sở hữu.", "Bức vẽ của cậu bé → whose drawing.", ("who làm chủ ngữ, không đứng trước danh từ để chỉ sở hữu.", "whom làm tân ngữ.", "which chỉ vật."), "Cậu bé có bức vẽ đoạt giải nhất sống cạnh nhà tôi."),
 mc(G, "My aunt gave me a ___ bag for my birthday.", "lovely small brown leather|small lovely brown leather|brown lovely small leather|leather small lovely brown", "Trật tự tính từ: ý kiến – kích cỡ – màu sắc – chất liệu + danh từ.", "lovely (ý kiến) – small (cỡ) – brown (màu) – leather (chất liệu).", ("lovely là ý kiến nên phải đứng trước small.", "Màu sắc không đứng trước ý kiến và kích cỡ.", "Chất liệu phải đứng sát danh từ."), "Cô tặng tôi một chiếc túi da nhỏ màu nâu rất đẹp nhân dịp sinh nhật.", ["leather|ˈleðə(r)|da thuộc"]),
 mc(G, "We'd better call the clinic before we go, ___?", "hadn't we|wouldn't we|didn't we|shouldn't we", "Câu hỏi đuôi của had better là hadn't + S?", "We'd better = We had better → hadn't we.", ("'d ở đây là had, không phải would.", "had better không mượn trợ động từ did.", "Phần đuôi phải lặp lại had, không đổi sang should."), "Chúng ta nên gọi cho phòng khám trước khi đi, đúng không?"),
 mc(G, "The coach insisted that every player ___ at the stadium by six o'clock.", "be|to be|is|will be", "insist that + S + (should) + V nguyên mẫu: yêu cầu ai phải làm gì.", "every player (should) be → be.", ("Sau that + chủ ngữ cần động từ nguyên mẫu, không dùng to V.", "Thể giả định không chia theo ngôi.", "Sau insist that không dùng will để nêu yêu cầu."), "Huấn luyện viên yêu cầu mọi cầu thủ phải có mặt ở sân vận động trước sáu giờ."),
 mc(G, "By the time you come back from Hue, we ___ painting the classroom.", "will have finished|will finish|have finished|had finished", "By the time + hiện tại đơn, S + will have + V3 (tương lai hoàn thành).", "Việc sơn xong trước một mốc ở tương lai → will have finished.", ("By the time cần thì hoàn thành cho việc đã xong trước mốc đó.", "Mốc thời gian ở tương lai, không dùng hiện tại hoàn thành ở mệnh đề chính.", "Quá khứ hoàn thành dùng cho mốc quá khứ."), "Khi bạn từ Huế về thì chúng mình đã sơn xong lớp học rồi."),
 mc(G, "Take a map with you; ___, you may lose your way in the old quarter.", "otherwise|therefore|however|besides", "otherwise: nếu không thì.", "Không mang bản đồ thì có thể lạc đường → otherwise.", ("therefore: vì vậy, chỉ kết quả.", "however: tuy nhiên, chỉ sự đối lập.", "besides: ngoài ra, thêm ý."), "Hãy mang theo bản đồ; nếu không, bạn có thể bị lạc trong khu phố cổ."),
 mc(G, "___ as the path was, the old man walked down it without a stick.", "Slippery|Slip|Slipperily|Slipping", "Adj + as + S + be: mặc dù … (nhượng bộ).", "Sau was cần tính từ, đưa lên đầu câu → Slippery.", ("slip là động từ hoặc danh từ.", "slipperily là trạng từ, không đi với was.", "slipping: đang trượt, không tả tính chất con đường."), "Mặc dù con đường mòn trơn trượt, ông cụ vẫn đi xuống mà không cần gậy.", ["slippery|ˈslɪpəri|trơn trượt"]),
 mc(V, "With her family's support, Linh finally ___ her fear of speaking in public.", "overcame|overtook|overlooked|overheard", "overcome a fear: vượt qua nỗi sợ.", "Kết hợp với fear → overcame.", ("overtake: vượt (xe).", "overlook: bỏ sót, nhìn ra.", "overhear: tình cờ nghe được."), "Nhờ gia đình ủng hộ, cuối cùng Linh đã vượt qua nỗi sợ nói trước đám đông.", ["overcome|ˌəʊvəˈkʌm|vượt qua"]),
 mc(V, "Young children are naturally ___; they ask questions about everything they see.", "inquisitive|cautious|stubborn|modest", "inquisitive: ham tìm hiểu, hay hỏi.", "Hỏi về mọi thứ nhìn thấy → inquisitive.", ("cautious: thận trọng.", "stubborn: bướng bỉnh.", "modest: khiêm tốn."), "Trẻ nhỏ vốn ham tìm hiểu; các em hỏi về mọi thứ mình nhìn thấy.", ["inquisitive|ɪnˈkwɪzətɪv|ham tìm hiểu"]),
 mc(V, "Don't spend the prize money before the results are announced. Don't ___ your chickens before they're hatched.", "count|feed|sell|choose", "Thành ngữ Don't count your chickens before they're hatched: đừng vội mừng khi việc chưa chắc chắn.", "Thành ngữ cố định dùng count.", ("Thành ngữ không dùng feed.", "Thành ngữ không dùng sell.", "Thành ngữ không dùng choose."), "Đừng tiêu tiền thưởng khi chưa công bố kết quả. Chưa chắc chắn thì đừng vội mừng.", ["hatch|hætʃ|nở (trứng)"]),
 mc(C, "“I've been chosen for the school choir!” – “___”", "Congratulations! You must be thrilled.|Never mind. Better luck next time.|I'm sorry to hear that.|Yes, please. That's kind of you.", "Nghe tin vui thì chúc mừng: Congratulations!", "Được chọn vào đội hợp xướng là tin vui → chúc mừng.", ("Câu này an ủi người vừa thất bại.", "Câu này chia buồn.", "Câu này nhận lời mời."), "“Mình được chọn vào đội hợp xướng của trường rồi!” – “Chúc mừng nhé! Chắc bạn vui lắm.”", ["choir|ˈkwaɪə(r)|đội hợp xướng"]),
], """• If only + quá khứ hoàn thành (tiếc việc đã qua). • whose + danh từ. • Trật tự tính từ: ý kiến – kích cỡ – màu – chất liệu. • had better …, hadn't …? • insist that + S + V nguyên mẫu.
• By the time + hiện tại đơn, tương lai hoàn thành. • otherwise: nếu không thì. • Adj + as + S + be: mặc dù. • overcome a fear; count your chickens.""")

wfs = ([
 fw("The gift was ___ wrapped in silver paper. (ATTRACT)", "attractively", "attract → attractive → attractively: một cách đẹp mắt.", "Bổ nghĩa cho wrapped → trạng từ attractively.", "Món quà được gói rất đẹp mắt bằng giấy bạc.", ["attractively|əˈtræktɪvli|một cách đẹp mắt"]),
 fw("Our guide was very ___ about local plants. She could name every tree. (KNOWLEDGE)", "knowledgeable|knowledgable", "knowledge → knowledgeable: hiểu biết rộng.", "Sau was very cần tính từ → knowledgeable.", "Hướng dẫn viên của chúng tôi rất am hiểu cây cối địa phương. Cô ấy gọi được tên mọi loài cây.", ["knowledgeable|ˈnɒlɪdʒəbl|am hiểu"]),
 fw("Before the bridge was built, the village was ___ in the rainy season. (ACCESS)", "inaccessible", "in- + accessible = inaccessible: không thể tới được.", "Chưa có cầu nên không vào được làng → nghĩa phủ định inaccessible.", "Trước khi có cầu, ngôi làng không thể tới được vào mùa mưa.", ["inaccessible|ˌɪnækˈsesəbl|không thể tới được"]),
 fw("The view from the pass gave the painter the ___ for his best picture. (INSPIRE)", "inspiration", "inspire → inspiration: nguồn cảm hứng.", "Sau the cần danh từ → inspiration.", "Cảnh nhìn từ con đèo đã cho họa sĩ nguồn cảm hứng vẽ bức tranh đẹp nhất của ông.", ["inspiration|ˌɪnspəˈreɪʃn|nguồn cảm hứng"]),
 fw("Swapping fizzy drinks for water is a much ___ choice. (HEALTH)", "healthier", "health → healthy → healthier: lành mạnh hơn.", "much nhấn mạnh so sánh hơn → healthier.", "Đổi nước ngọt có ga lấy nước lọc là lựa chọn lành mạnh hơn nhiều."),
 fw("Farmers in our valley now use fewer ___ and pull the weeds by hand. (HERB)", "herbicides", "herb → herbicide: thuốc diệt cỏ.", "Sau fewer cần danh từ số nhiều → herbicides.", "Nông dân ở thung lũng chúng tôi giờ dùng ít thuốc diệt cỏ hơn và nhổ cỏ bằng tay.", ["herbicide|ˈhɜːbɪsaɪd|thuốc diệt cỏ"]),
 fw("If you need any ___ information, please ask at the front desk. (FAR)", ["further"], "far → further: thêm nữa.", "further information: thông tin thêm.", "Nếu cần thêm thông tin, vui lòng hỏi ở bàn lễ tân."),
 fw("Reading stories aloud leads to the ___ of a child's vocabulary. (RICH)", ["enrichment", "enriching"], "rich → enrich → enrichment: sự làm giàu thêm.", "Giữa the và of cần danh từ; vốn từ được làm giàu → enrichment.", "Đọc truyện thành tiếng giúp làm giàu vốn từ của trẻ.", ["enrichment|ɪnˈrɪtʃmənt|sự làm giàu thêm"]),
], """• Trạng từ: attractively. • Tính từ: knowledgeable, inaccessible (in- phủ định). • Danh từ: inspiration, herbicides (-cide: diệt), enrichment. • So sánh hơn: healthier, further.
Xem từ đứng trước và sau chỗ trống để biết cần loại từ nào.""")

errors = ([
 fix("Neither the teacher nor the students [was] in the hall when the lights went out.", "were", "Neither A nor B: động từ chia theo B (chủ ngữ gần nhất).", "the students số nhiều → were.", "Cả cô giáo lẫn học sinh đều không ở trong hội trường khi điện tắt."),
 fix("The number of visitors to the cave [have] doubled since 2015.", "has", "The number of + danh từ số nhiều + động từ số ít.", "The number of visitors → has doubled.", "Số khách đến thăm hang động đã tăng gấp đôi kể từ năm 2015."),
 fix("We are looking forward to [hear] from our friends in Canada.", "hearing", "look forward to + V-ing: mong đợi.", "to ở đây là giới từ → hearing.", "Chúng tôi đang mong nhận được tin của những người bạn ở Canada."),
 fix("My father used to [smoking], but he stopped ten years ago.", "smoke", "used to + V nguyên mẫu: đã từng (nay không còn).", "used to chỉ thói quen cũ → smoke.", "Bố tôi từng hút thuốc nhưng đã bỏ cách đây mười năm."),
 fix("It was [such] cold that the pond froze overnight.", "so", "so + tính từ + that; such + (a/an) + tính từ + danh từ + that.", "Sau chỗ này chỉ có tính từ cold → so.", "Trời lạnh đến mức cái ao đóng băng qua đêm."),
], """• Neither A nor B: chia theo B. • The number of + N số nhiều + V số ít. • look forward to + V-ing; used to + V. • so + adj + that; such + cụm danh từ + that.""")

preps = ([
 pp("Never look ___ on people who do simple jobs.", "down", "look down on somebody: coi thường.", "look … on với nghĩa coi thường → down.", "Đừng bao giờ coi thường những người làm công việc giản đơn."),
 pp("You're driving too fast. Please slow ___.", "down|up", "slow down: đi chậm lại (slow up cũng đúng nhưng ít gặp).", "Đang đi quá nhanh → slow down.", "Anh lái nhanh quá. Làm ơn chậm lại."),
 pp("Our old van broke ___ on the way to the airport, so we took a taxi.", "down", "break down: hỏng máy.", "Xe hỏng giữa đường → broke down.", "Chiếc xe tải nhỏ cũ của chúng tôi bị hỏng trên đường ra sân bay nên chúng tôi phải đi taxi."),
 pp("Two boys dropped ___ of school to work, but their teacher persuaded them to return.", "out", "drop out of school: bỏ học giữa chừng.", "dropped … of school → out.", "Hai cậu bé bỏ học để đi làm, nhưng cô giáo đã thuyết phục các em quay lại."),
 pp("I tried to phone you all morning, but I couldn't get ___ to you.", "through", "get through to somebody: liên lạc được qua điện thoại.", "Gọi cả sáng mà không được → get through.", "Tôi gọi cho bạn cả buổi sáng mà không liên lạc được."),
], """• look down on: coi thường. • slow down: chậm lại. • break down: hỏng máy. • drop out of: bỏ học. • get through to: liên lạc được qua điện thoại.""")

cl = ("Đọc bài về đài phát thanh của trường và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Every Friday morning, a small room behind our school library turns {1} a radio station. The idea came from three Grade 9 students who were tired of hearing nothing but announcements. They asked the head teacher for permission, and to their surprise she agreed at {2}.

The programme lasts only fifteen minutes, but it takes a whole week to prepare. One group collects news, another chooses the music, and a third {3} interviews with teachers and visitors. Mistakes are common. In the first month, a presenter forgot to {4} off her microphone, and the whole school heard her complaining about lunch.

The project has had an unexpected {5} on the students. Those who used to be shy now speak clearly, and everyone has learned how to {6} a deadline. Teachers say that the listeners have benefited too, {7} they hear English used for real purposes. Next year the team hopes to put the programme online {8} that parents can listen as well.""",
[
 ("into|out|up|over", "turn into something: biến thành.", "Căn phòng biến thành đài phát thanh → into.", ("turn out: hóa ra.", "turn up: xuất hiện.", "turn over: lật lại.")),
 ("once|first|least|last", "at once: ngay lập tức.", "Cô hiệu trưởng đồng ý ngay, nên học sinh ngạc nhiên → at once.", ("at first: lúc đầu.", "at least: ít nhất.", "at last: cuối cùng, sau khi chờ lâu.")),
 ("conducts|makes up|takes part|plays", "conduct an interview: thực hiện phỏng vấn.", "Đi với interviews → conducts.", ("make up: bịa ra.", "take part cần in và không đi trực tiếp với interviews.", "Không nói play an interview.")),
 ("switch|put|take|get", "switch off: tắt (thiết bị).", "Quên tắt micro → switch off.", ("put off: hoãn lại.", "take off: cởi ra, cất cánh.", "get off: xuống xe.")),
 ("effect|affect|cause|result", "have an effect on: có tác động đến.", "an … on the students → effect.", ("affect là động từ.", "cause: nguyên nhân, đi với of.", "result: kết quả, không đi với on theo nghĩa này.")),
 ("meet|catch|reach out|arrive", "meet a deadline: hoàn thành đúng hạn.", "Đi với deadline → meet.", ("Không nói catch a deadline.", "reach out: vươn tới, liên hệ.", "arrive không có tân ngữ trực tiếp.")),
 ("since|although|unless|so", "since = because: vì.", "Vế sau nêu lý do người nghe có lợi → since.", ("although chỉ sự đối lập.", "unless: trừ khi.", "so chỉ kết quả, không phải lý do.")),
 ("so|except|in|but", "so that + S + can …: để mà.", "Đưa lên mạng để phụ huynh nghe được → so that.", ("except that: chỉ có điều là.", "in that: ở chỗ là, vì lẽ.", "but that không chỉ mục đích.")),
],
"""• turn into; at once; conduct an interview; switch off; have an effect on; meet a deadline. • since + mệnh đề: vì. • so that + S + can: để mà.
Hãy học các cụm từ đi liền nhau thay vì học từng từ riêng lẻ.""",
"""Mỗi sáng thứ Sáu, căn phòng nhỏ phía sau thư viện trường tôi lại {1}biến thành một đài phát thanh. Ý tưởng này đến từ ba học sinh lớp 9 đã chán việc chỉ được nghe toàn thông báo. Các bạn xin phép cô hiệu trưởng, và thật bất ngờ, cô {2}đồng ý ngay.

Chương trình chỉ kéo dài mười lăm phút nhưng phải chuẩn bị cả tuần. Một nhóm thu thập tin tức, nhóm khác chọn nhạc, còn nhóm thứ ba {3}phỏng vấn thầy cô và khách đến thăm. Sai sót là chuyện thường. Trong tháng đầu, một bạn dẫn chương trình {4}quên tắt micro và cả trường nghe thấy bạn ấy phàn nàn về bữa trưa.

Dự án có {5}tác động bất ngờ đến học sinh. Những bạn từng nhút nhát nay nói năng rõ ràng, và ai cũng học được cách {6}hoàn thành việc đúng hạn. Thầy cô nói người nghe cũng được lợi, {7}vì các em được nghe tiếng Anh dùng vào mục đích thật. Năm tới, nhóm hi vọng đưa chương trình lên mạng {8}để phụ huynh cũng nghe được.""")

reading = ("Đọc bài về đèn năng lượng mặt trời ở một bản vùng cao và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Until a few years ago, night came early to Khuoi Slao, a small mountain village. The electricity line stopped seven kilometres away, and families used oil lamps. The lamps were dim, they filled the houses with smoke, and the oil cost each family about one tenth of its income.

Then a retired electrician called Mr Thinh brought a single solar lamp to the village and hung it outside the community house. He did not make a speech. He simply left it there. Within a week, children were doing their homework under it, women were weaving, and people who had hardly spoken to one another for years were chatting until ten o'clock.

When the villagers asked him for more lamps, Mr Thinh refused to give them away. Instead, he offered to teach two people from each group of houses how to build and repair the lamps, and he sold the parts at the price he had paid. Some people were disappointed at first. However, he had seen gifts from other projects thrown away as soon as something small went wrong, because nobody knew how to mend them.

Today every house has at least one solar lamp, and the oldest ones are still working. The young woman who runs the repair table, Miss Pham, is even training people from other villages. Asked what the lamps have changed, she does not mention money or smoke. "We used to go to bed because it was dark," she says. "Now we go to bed because we are tired.\"""",
[
 ask("What is the passage mainly about?", "How a village got light it could look after itself|Why oil lamps are better than electric ones|How to become a professional electrician|Why people leave mountain villages", "Ý chính bao trùm cả bài: đèn mặt trời và việc dân bản tự làm, tự sửa.", "Dân bản học cách lắp và sửa đèn nên tự duy trì được ánh sáng.", ("Bài nêu nhược điểm của đèn dầu.", "Bài không hướng dẫn nghề thợ điện chuyên nghiệp.", "Bài không nói về việc rời làng."), "Bài đọc chủ yếu nói về điều gì? – Một bản làng có được nguồn sáng mà họ tự chăm sóc được."),
 ask("The word “dim” in the first paragraph is closest in meaning to ___.", "not bright|not cheap|not heavy|not safe", "dim: mờ, không sáng.", "Bài nói về ánh đèn dầu → dim = not bright.", ("Giá dầu được nói ở ý sau, không phải nghĩa của dim.", "dim không nói về cân nặng.", "dim không nói về an toàn."), "Từ “dim” ở đoạn 1 gần nghĩa nhất với – không sáng."),
 ask("Why did Mr Thinh refuse to give the lamps away?", "He believed people should be able to repair them.|He wanted to make a large profit.|He had run out of parts.|He did not trust the children.", "Đoạn 3: các món quà khác bị vứt đi vì không ai biết sửa.", "Ông dạy cách lắp và sửa để đèn dùng được lâu.", ("Ông bán linh kiện đúng giá mua nên không có lãi.", "Bài không nói ông hết linh kiện.", "Bài không nói ông không tin bọn trẻ."), "Vì sao ông Thịnh không cho không những chiếc đèn? – Ông tin rằng mọi người cần tự sửa được đèn."),
 ask("According to the passage, which statement is TRUE?", "The first lamp brought neighbours together.|The electricity line reached the village last year.|Mr Thinh gave a long speech about solar power.|All the oldest lamps have broken.", "Đoạn 2: những người nhiều năm hầu như không nói chuyện nay trò chuyện đến mười giờ.", "Chiếc đèn đầu tiên kéo hàng xóm lại gần nhau.", ("Bài chỉ nói đường điện dừng cách bản bảy ki-lô-mét.", "Bài nói ông không phát biểu gì.", "Những chiếc cũ nhất vẫn hoạt động."), "Theo bài đọc, câu nào đúng? – Chiếc đèn đầu tiên đã gắn kết hàng xóm."),
 ask("What does Miss Pham mean by her final words?", "People can now decide for themselves how to use their evenings.|People in the village work too hard and need more sleep.|The lamps are too bright for people to sleep well.|Going to bed late is bad for the villagers' health.", "Trước đây trời tối thì phải đi ngủ; nay đi ngủ vì mệt, tức là đã tự chọn việc làm buổi tối.", "Có ánh sáng, người dân làm chủ buổi tối của mình.", ("Chị không phàn nàn về việc làm quá sức.", "Bài không nói đèn quá sáng.", "Bài không nói thức khuya hại sức khỏe."), "Câu nói cuối của cô Phấm có ý gì? – Giờ đây mọi người tự quyết định dùng buổi tối ra sao."),
],
"""• Câu hỏi ý chính: chọn ý bao trùm cả bài, tránh ý chỉ đúng một đoạn. • Từ vựng: dim = not bright. • Câu hỏi lý do: tìm however, because (đoạn 3). • Câu hỏi suy luận: so sánh used to … với now ….""",
"""Cách đây vài năm, đêm đến rất sớm ở Khuổi Slao, một bản nhỏ trên núi. Đường điện dừng cách bản bảy ki-lô-mét, và các gia đình phải dùng đèn dầu. Đèn thì mờ, khói đầy nhà, còn tiền dầu chiếm khoảng một phần mười thu nhập của mỗi gia đình.

Rồi ông Thịnh, một thợ điện đã nghỉ hưu, mang đến bản một chiếc đèn năng lượng mặt trời và treo ngoài nhà văn hóa. Ông không phát biểu gì. Ông chỉ để nó ở đó. Trong vòng một tuần, trẻ con làm bài tập dưới ánh đèn, phụ nữ ngồi dệt vải, và những người nhiều năm hầu như không nói chuyện với nhau trò chuyện đến mười giờ đêm.

Khi dân bản xin thêm đèn, ông Thịnh không cho không. Thay vào đó, ông đề nghị dạy hai người ở mỗi cụm nhà cách lắp và sửa đèn, và bán linh kiện đúng bằng giá ông mua. Lúc đầu một số người thất vọng. Tuy nhiên, ông từng thấy quà tặng của những dự án khác bị vứt đi ngay khi có trục trặc nhỏ, vì không ai biết sửa.

Ngày nay nhà nào cũng có ít nhất một chiếc đèn năng lượng mặt trời, và những chiếc cũ nhất vẫn hoạt động. Cô Phấm, người phụ trách bàn sửa đèn, còn hướng dẫn cho người ở các bản khác. Khi được hỏi những chiếc đèn đã thay đổi điều gì, cô không nhắc đến tiền hay khói. “Trước đây chúng tôi đi ngủ vì trời tối,” cô nói. “Bây giờ chúng tôi đi ngủ vì mệt.”""")

op = ("Đọc đoạn văn về gia đình ba thế hệ. Điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""There are seven people in our house, and the oldest is seventy years older {1} the youngest. My friends often ask me {2} it is difficult to live with so many relatives. To tell the truth, it sometimes is. There is only one bathroom, and my grandfather gets {3} at five o'clock every morning and turns on the radio.

But I would not change it. When my parents are {4} work, my grandmother looks {5} my little brother and tells him the stories she told me when I was his age. In return, we help her with things she finds hard, such {6} reading the small print on medicine boxes.

We have one rule: nobody may use a phone during dinner. At first my sister was against the idea, but now she enjoys it {7} much as everyone else. It is the only time of day {8} all seven of us sit down together.""",
[
 ("than", "So sánh hơn + than.", "older → than."),
 ("if|whether", "ask + O + if/whether + mệnh đề: hỏi liệu có … không.", "Câu hỏi Yes/No gián tiếp → if hoặc whether."),
 ("up", "get up: thức dậy.", "gets … at five o'clock → up."),
 ("at", "be at work: đang ở chỗ làm.", "Trước work chỉ nơi làm việc dùng at."),
 ("after", "look after: chăm sóc.", "Bà trông em trai → looks after."),
 ("as", "such as: chẳng hạn như.", "such … nêu ví dụ → as."),
 ("as", "as much as: nhiều như.", "… much as everyone else → as."),
 ("when|that", "the time (of day) when/that + mệnh đề.", "Chỉ thời gian → when (that cũng được)."),
],
"""• older than. • ask me if/whether. • get up; at work; look after; such as. • as much as: nhiều như. • the time when ….
Đọc cả từ đứng trước lẫn từ đứng sau: such … → as; … much as → as.""",
"""Nhà tôi có bảy người, và người lớn tuổi nhất {1}hơn người nhỏ nhất bảy mươi tuổi. Bạn bè thường hỏi tôi {2}sống với nhiều họ hàng như vậy có khó không. Nói thật là đôi khi cũng khó. Chỉ có một phòng tắm, và sáng nào ông tôi cũng {3}thức dậy lúc năm giờ rồi bật đài.

Nhưng tôi không muốn thay đổi điều đó. Khi {4}bố mẹ {5}đi làm, bà trông em trai tôi và kể cho em những câu chuyện bà từng kể cho tôi khi tôi bằng tuổi em. Đổi lại, chúng tôi giúp bà những việc bà thấy khó, {6}chẳng hạn như đọc chữ nhỏ trên hộp thuốc.

Nhà tôi có một quy định: không ai được dùng điện thoại trong bữa tối. Lúc đầu chị tôi phản đối, nhưng giờ chị {7}thích điều đó không kém gì mọi người. Đó là {8}khoảng thời gian duy nhất trong ngày cả bảy người chúng tôi ngồi lại cùng nhau.""")

rws = ([
 re_("“Your garden is beautiful, Mrs Lan,” said Tom. → Tom complimented ___.", ["Mrs Lan on her beautiful garden", "Mrs Lan on her garden", "Mrs Lan on the beauty of her garden", "Mrs Lan on how beautiful her garden was", "Mrs Lan on having a beautiful garden", "Mrs Lan on the beautiful garden", "Mrs Lan for her beautiful garden", "Mrs Lan's beautiful garden", "Mrs Lan's garden", "Mrs Lan about her beautiful garden", "Mrs Lan by saying that her garden was beautiful"], "compliment somebody on something: khen ai về điều gì.", "Khen khu vườn đẹp → complimented Mrs Lan on her beautiful garden.", "Tom khen cô Lan có khu vườn đẹp."),
 re_("I'm sure Nga didn't see the notice, because she went to the wrong room. → Nga can't ___ the notice, because she went to the wrong room.", "have seen|have noticed|have read|possibly have seen", "can't have + V3: chắc chắn đã không.", "I'm sure … didn't see → can't have seen.", "Chắc chắn Nga đã không nhìn thấy thông báo, vì bạn ấy vào nhầm phòng."),
 re_("The hotel was so noisy that we moved to another one. → It was ___ that we moved to another one.", ["such a noisy hotel", "so noisy a hotel", "so noisy", "so noisy in the hotel", "so noisy at the hotel", "such a noisy place"], "such + a/an + adj + N + that = so + adj + that.", "It was + cụm danh từ → such a noisy hotel.", "Khách sạn ồn đến mức chúng tôi chuyển sang nơi khác."),
 re_("The last time it snowed here was three years ago. → It is three years ___ here.", ["since it last snowed", "since it snowed", "since it has snowed", "since the last time it snowed", "since the last snow", "since the last snowfall", "since we last had snow", "since we had snow", "since there was snow", "since snow last fell"], "It is + khoảng thời gian + since + S + (last) + quá khứ đơn.", "The last time … was three years ago → since it last snowed.", "Lần cuối ở đây có tuyết là cách đây ba năm. → Đã ba năm ở đây không có tuyết."),
 re_("The manager made the staff work on Sunday. → The staff ___ on Sunday.", ["were made to work", "were made to work by the manager", "was made to work", "were forced to work", "were made by the manager to work", "had to work", "were forced by the manager to work"], "make somebody do → bị động: be made to do.", "made the staff work → were made to work.", "Người quản lí bắt nhân viên làm việc ngày Chủ nhật. → Nhân viên bị bắt làm việc ngày Chủ nhật."),
 re_("Although the old bicycle was rusty, it still worked well. → In spite of ___, the old bicycle still worked well.", ["being rusty", "its rust", "its being rusty", "the rust", "being so rusty", "its rusty condition", "the fact that it was rusty", "it being rusty", "having rust", "its rustiness", "the rust on it", "being rusted"], "In spite of + V-ing/N = Although + mệnh đề.", "was rusty → being rusty.", "Dù bị gỉ, chiếc xe đạp cũ vẫn chạy tốt."),
], """• compliment somebody on something. • can't have + V3: chắc chắn đã không. • so + adj + that = such + a/an + adj + N + that. • It is + thời gian + since + quá khứ đơn. • be made to do. • In spite of + V-ing/N.""")

kws = ([
 key("Half the class caught the flu last week. (DOWN) → Half the class ___ the flu last week.", "came down with|went down with", "come down with + bệnh: bị mắc (bệnh nhẹ).", "caught → came down with.", "Tuần trước một nửa lớp bị cúm."),
 key("I'm very excited about seeing my cousins again. (WAIT) → I ___ my cousins again.", ["can't wait to see", "can hardly wait to see", "just can't wait to see", "simply can't wait to see", "can't wait to meet"], "can't wait to V: nóng lòng muốn.", "very excited about seeing → can't wait to see.", "Tôi rất háo hức được gặp lại các anh chị em họ."),
 key("The two sisters like very different things. (COMMON) → The two sisters have ___.", ["very little in common", "little in common", "nothing in common", "almost nothing in common", "hardly anything in common", "not much in common", "very few things in common", "few things in common", "very few interests in common", "few interests in common", "practically nothing in common", "not got much in common", "no interests in common", "hardly any interests in common", "nothing much in common", "no common interests"], "have little/nothing in common: ít/không có điểm chung.", "Thích những thứ rất khác nhau → have very little in common.", "Hai chị em có rất ít điểm chung."),
 key("The lorry driver was about to leave when the phone rang. (POINT) → The lorry driver was ___ when the phone rang.", "on the point of leaving|at the point of leaving|just on the point of leaving", "be on the point of + V-ing = be about to V: sắp sửa.", "about to leave → on the point of leaving.", "Bác tài xế xe tải sắp đi thì điện thoại reo."),
 key("I can't tolerate that noise any longer. (PUT) → I can't ___ that noise any longer.", "put up with", "put up with = tolerate: chịu đựng.", "tolerate → put up with.", "Tôi không thể chịu đựng tiếng ồn đó thêm nữa."),
], """• come down with + bệnh. • can't wait to V. • have little/nothing in common. • be on the point of + V-ing. • put up with = tolerate.
Từ in hoa phải có trong câu trả lời, ở đúng dạng đã cho.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe Sam nói chuyện với bạn cũ Grace về nơi ở mới. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Grace: Sam! I haven't seen you for ages. How's the new flat?
Sam: The flat is great. It's bigger than the old one, and I've got my own room at last.
Grace: You don't sound very happy, though.
Sam: Well, it's the noise. There's a bakery under us, and they start work at three in the morning.
Grace: Three! But it must smell wonderful.
Sam: It does. My dad has put on two kilos since we moved.
Grace: Have you made any friends yet?
Sam: Not really. I say hello to a boy on the second floor, but he's always in a hurry.
Grace: Why don't you take him some cakes from downstairs?
Sam: That's not a bad idea! He plays the drums, you know. I can hear him every evening.
Grace: And what about school? Is it far?
Sam: It's nearer than before. I used to take two buses. Now I walk, and it takes ten minutes.
Grace: Lucky you! So is there anything that you miss?
Sam: The river. I used to go fishing with my grandfather after school. Here there's only a car park.
Grace: Come and stay with us next weekend, then. You can bring your fishing rod.
Sam: Really? I'd love to. I'll bring some bread, too!""",
[
 lq("What does Sam like about the new flat?", "He doesn't have to share a room.|It is very quiet.|It is near a river.|It has a garden.", "“I've got my own room at last.”", ("Sam than phiền vì ồn.", "Con sông ở nơi ở cũ.", "Bài không nhắc tới vườn."), "Sam thích điều gì ở căn hộ mới? – Cậu không phải ở chung phòng."),
 lq("Why is Sam woken up early?", "People are working in the bakery.|His neighbour plays the drums.|Cars make a lot of noise.|His father gets up at three.", "“There's a bakery under us, and they start work at three in the morning.”", ("Cậu hàng xóm chơi trống vào buổi tối.", "Bài chỉ nói có bãi đỗ xe, không nói xe ồn.", "Ba giờ là giờ tiệm bánh bắt đầu làm."), "Vì sao Sam bị đánh thức sớm? – Tiệm bánh bắt đầu làm việc."),
 lq("What does Grace suggest that Sam should do?", "Give his neighbour some cakes|Learn to play the drums|Move to another flat|Buy a new fishing rod", "“Why don't you take him some cakes from downstairs?”", ("Người chơi trống là cậu hàng xóm.", "Grace không khuyên chuyển nhà.", "Grace bảo mang cần câu tới, không bảo mua."), "Grace gợi ý Sam làm gì? – Mang bánh sang cho cậu hàng xóm."),
 lq("How does Sam go to school now?", "On foot|By bus|By car|By bicycle", "“Now I walk, and it takes ten minutes.”", ("Trước đây Sam đi hai chuyến xe buýt.", "Bài không nói Sam đi ô tô.", "Bài không nhắc tới xe đạp."), "Bây giờ Sam đi học bằng gì? – Đi bộ."),
 lq("What will Sam probably do next weekend?", "Go fishing|Work in the bakery|Visit his grandfather|Look for a new school", "Grace mời Sam tới chơi: “You can bring your fishing rod.” Sam trả lời: “I'd love to.”", ("Sam chỉ định mang bánh mì tới.", "Cậu tới nhà Grace, không phải nhà ông.", "Trường mới gần hơn trường cũ."), "Cuối tuần tới có lẽ Sam sẽ làm gì? – Đi câu cá."),
], """• put on two kilos: tăng hai cân. • be in a hurry: vội. • fishing rod: cần câu.
Mẹo làm bài: used to nói về thói quen cũ, Now nói về hiện tại. Đọc kĩ câu hỏi hỏi thời nào.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người gọi điện đặt bàn ở nhà hàng. Hoàn thành phiếu đặt bàn, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Waiter: Good afternoon. The Olive Tree Restaurant.
Clara: Hello. I'd like to book a table for Saturday evening, please.
Waiter: Certainly. How many people will there be?
Clara: Six. Oh, wait. My cousin is bringing her baby and her husband, so that makes eight.
Waiter: Eight people. And what time would you like to come?
Clara: Is seven o'clock possible?
Waiter: I'm sorry, we're full at seven. I can give you a table at half past eight, or at six.
Clara: With a baby, the earlier time is better.
Waiter: Fine. Would you like to sit inside, or on the terrace?
Clara: On the terrace, please, if it doesn't rain.
Waiter: Of course. Is it a special occasion?
Clara: Yes. My parents got married thirty years ago. We'd like to surprise them.
Waiter: How lovely! Shall we put some flowers on the table?
Clara: That's kind of you. Yes, please. One more thing. My father can't eat nuts.
Waiter: Thank you for telling me. I'll let the cook know. May I have your name?
Clara: It's Clara Woods.
Waiter: Thank you, Miss Woods. We close the car park on Saturdays, so please use the one behind the bank.""",
[
 ln("Table for ___ people", "8|eight", "“Six. Oh, wait. My cousin is bringing her baby and her husband, so that makes eight.”", "Bàn cho 8 người."),
 ln("Time of the booking: ___ o'clock", "6|six", "Nhà hàng còn chỗ lúc tám rưỡi hoặc sáu giờ; Clara chọn “the earlier time”.", "Giờ đặt bàn: 6 giờ."),
 ln("Place: a table on the ___", "terrace", "“On the terrace, please, if it doesn't rain.”", "Chỗ ngồi: một bàn ngoài sân hiên."),
 ln("Put some ___ on the table.", "flowers", "“Shall we put some flowers on the table?” – “Yes, please.”", "Đặt hoa lên bàn."),
 ln("One guest cannot eat ___.", "nuts", "“My father can't eat nuts.”", "Một vị khách không ăn được các loại hạt."),
 ln("Guests can park behind the ___.", "bank", "“please use the one behind the bank.” one = the car park.", "Khách có thể đỗ xe phía sau ngân hàng."),
], """• book a table: đặt bàn. • terrace: sân hiên ngoài trời. • occasion: dịp.
Mẹo làm bài: đáp án có khi phải suy ra: six và half past eight, the earlier time là six.""")

build(7, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
