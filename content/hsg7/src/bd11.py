from kit7 import *

mcq = (
 mc(G, "After the match, the players were ___ tired to speak.", "too|so|very|enough", "too + adj + to V: quá … không thể.", "too tired to speak.", ("so đi với that.", "very không đi với to V theo nghĩa này.", "enough đứng sau tính từ."), "Sau trận đấu, các cầu thủ quá mệt, không nói nổi."),
 mc(G, "The results of the survey ___ at tomorrow's meeting.", "will be announced|will announce|were announced|announced", "Bị động tương lai: will be + V3.", "tomorrow's; kết quả được công bố.", ("Kết quả không tự công bố.", "tomorrow không đi với quá khứ.", "tomorrow không đi với quá khứ."), "Kết quả khảo sát sẽ được công bố trong cuộc họp ngày mai."),
 mc(G, "The neighbours saw him ___ the flowers in the garden and waved.", "watering|to water|watered|waters", "see sb + V-ing: thấy ai đang làm gì.", "saw him watering.", ("see sb không đi với to V ở câu chủ động.", "watered: bị động, sai nghĩa.", "Sau tân ngữ không chia thì."), "Hàng xóm thấy anh ấy đang tưới hoa trong vườn và vẫy tay."),
 mc(G, "“___ your sister sings!” – “Thank you. She practises every day.”", "How well|How good|What good|How well does", "Câu cảm thán: How + adv + S + V!", "sings + trạng từ → How well.", ("good là tính từ.", "What + danh từ.", "Câu cảm thán không đảo ngữ."), "“Chị bạn hát hay quá!” – “Cảm ơn. Ngày nào chị cũng luyện tập.”"),
 mc(G, "There were so ___ mistakes in his essay that he had to write it again.", "many|much|few|a lot", "so many + danh từ đếm được số nhiều + that.", "mistakes đếm được → many.", ("much + danh từ không đếm được.", "few: ít, không cần viết lại.", "Không nói so a lot."), "Bài văn của cậu ấy nhiều lỗi đến mức phải viết lại."),
 mc(V, "I don't eat fast food often, just now and ___.", "then|than|that|when", "now and then: thỉnh thoảng.", "Cụm cố định.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Tôi không hay ăn đồ ăn nhanh, chỉ thỉnh thoảng thôi."),
 mc(G, "The boys whispered so as ___ the baby.", "not to wake|to not waking|not waking|don't wake", "so as (not) to V: để (không).", "so as not to wake.", ("Sau to cần nguyên mẫu.", "Cần to V.", "Sai cấu trúc."), "Các cậu bé nói thầm để không làm em bé thức giấc."),
 mc(G, "Of the two bags, the red one is ___.", "the lighter|lightest|the most light|most light", "Hai vật: the + so sánh hơn.", "Of the two → the lighter.", ("So sánh nhất dùng từ ba vật.", "light dùng -er/-est.", "light dùng -er/-est."), "Trong hai chiếc túi, chiếc màu đỏ nhẹ hơn."),
 mc(G, "I'd rather my brother ___ so much noise when I'm studying.", "didn't make|doesn't make|not make|won't make", "would rather + S + quá khứ đơn.", "I'd rather my brother didn't.", ("Không dùng hiện tại.", "Có chủ ngữ mới thì phải chia động từ.", "Không dùng will."), "Tôi muốn em trai đừng làm ồn quá khi tôi đang học."),
 mc(C, "“What does your new teacher look like?” – “___”", "She's tall with short hair.|She likes music.|She is very well.|She looks at us.", "What … look like? hỏi ngoại hình.", "Tả ngoại hình.", ("Đó là sở thích.", "Đáp câu hỏi sức khỏe.", "Không trả lời câu hỏi."), "“Cô giáo mới trông thế nào?” – “Cô cao, tóc ngắn.”"),
 """• too … to V. • will be V3. • see sb V-ing. • How well + S + V! • so many … that. • now and then. • so as not to V. • the lighter of the two. • 'd rather S + quá khứ.""")

verbs = (
 vb("People ___ (not use) to have mobile phones forty years ago.", "{did not|didn't} use", "Phủ định của used to: didn't use to.", "forty years ago → didn't use to.", "Bốn mươi năm trước người ta không có điện thoại di động."),
 vb("We had our piano ___ (tune) before the concert.", "tuned", "have sth + V3.", "had our piano tuned.", "Chúng tôi nhờ người lên dây đàn piano trước buổi hòa nhạc."),
 vb("The doctor advised him ___ (not stay) up too late.", "not to stay", "advise sb (not) to V.", "advised him → not to stay.", "Bác sĩ khuyên anh ấy không nên thức quá khuya."),
 vb("Lan asked me if I ___ (see) the new film yet.", "had seen", "Gián tiếp: hiện tại hoàn thành → quá khứ hoàn thành.", "Have you seen … yet? → had seen.", "Lan hỏi tôi đã xem bộ phim mới chưa."),
 vb("If it stops raining, we ___ (play) football this afternoon.", "will play || 'll play || are going to play || can play", "Điều kiện loại 1: If + hiện tại đơn, will + V.", "If it stops → will play.", "Nếu trời tạnh mưa, chiều nay chúng tôi sẽ chơi bóng đá."),
 """• didn't use to. • have sth V3. • advise sb not to V. • asked if … had V3. • If loại 1.""")

wfs = (
 fw("The police are looking for the ___ of the stolen car. (OWN)", "owner", "own → owner: chủ sở hữu.", "the + danh từ chỉ người.", "Công an đang tìm chủ của chiếc ô tô bị đánh cắp.", ["owner|ˈəʊnə(r)|chủ sở hữu"]),
 fw("My father bought some new ___ for the living room. (FURNISH)", "furniture", "furnish → furniture (không đếm được): đồ nội thất.", "some new + danh từ.", "Bố tôi mua ít đồ nội thất mới cho phòng khách.", ["furniture|ˈfɜːnɪtʃə(r)|đồ nội thất"]),
 fw("The two sisters look alike but have quite ___ characters. (DIFFER)", "different", "differ → different: khác nhau.", "quite + tính từ + danh từ.", "Hai chị em trông giống nhau nhưng tính cách khá khác nhau.", ["different|ˈdɪfrənt|khác nhau"]),
 fw("The boy was punished for his ___ behaviour. (RESPONSIBLE)", "irresponsible", "responsible → irresponsible: vô trách nhiệm.", "Bị phạt → nghĩa phủ định.", "Cậu bé bị phạt vì hành vi vô trách nhiệm.", ["irresponsible|ˌɪrɪˈspɒnsəbl|vô trách nhiệm"]),
 fw("Swimming will ___ your heart. (STRONG)", "strengthen", "strong → strengthen (động từ): làm khỏe.", "will + động từ nguyên mẫu.", "Bơi lội sẽ làm tim bạn khỏe hơn.", ["strengthen|ˈstreŋθn|làm mạnh thêm"]),
 """• own → owner. • furnish → furniture. • differ → different. • ir- phủ định. • strong → strengthen (v).""")

errors = (
 fix("Lan can sing as [good] as her mother.", "well", "sing + trạng từ: as well as.", "good → well.", "Lan có thể hát hay như mẹ."),
 fix("Although he was ill, [but he] went to school.", "he", "Không dùng although cùng but.", "Bỏ but.", "Dù bị ốm, bạn ấy vẫn đi học."),
 fix("What [a lovely flowers] these are!", "lovely flowers", "What + adj + danh từ số nhiều (không a).", "flowers số nhiều → bỏ a.", "Những bông hoa này đẹp quá!"),
 fix("I am used to [get] up at five in the morning.", "getting", "be used to + V-ing.", "am used to → getting.", "Tôi quen dậy lúc năm giờ sáng."),
 fix("Last night I [have watched] a film about elephants.", "watched", "Last night → quá khứ đơn.", "have watched → watched.", "Tối qua tôi xem một bộ phim về voi."),
 """• as well as. • Although không đi với but. • What + adj + N số nhiều. • be used to V-ing. • Last night + quá khứ đơn.""")

preps = (
 pp("Could you look ___ my dog while I'm on holiday?", "after", "look after: chăm sóc.", "Nhờ trông chó → after.", "Bạn trông chó giúp mình khi mình đi nghỉ được không?"),
 pp("The shop is closed ___ Sundays.", "on", "on + ngày trong tuần.", "Sundays → on.", "Cửa hàng đóng cửa vào các ngày Chủ nhật."),
 pp("He was late ___ school because of the heavy rain.", "for", "late for: muộn.", "late + for.", "Cậu ấy đi học muộn vì mưa to."),
 pp("The little girl jumped ___ of the box and shouted.", "out", "out of: ra khỏi.", "jumped out of.", "Cô bé nhảy ra khỏi chiếc hộp và hét lên."),
 pp("This song reminds me ___ my first school.", "of", "remind sb of: gợi nhớ.", "reminds me + of.", "Bài hát này làm tôi nhớ ngôi trường đầu tiên."),
 """• look after • on Sundays • late for • out of • remind of""")

cl = ("""Every year more than a million people visit the Giant's Causeway in Northern Ireland. It is a place by the sea with about forty thousand stone columns, and most of {1} have six sides. They fit together so well that they look as if somebody had {2} them by hand.

According to an old story, a giant called Finn built a road of stones {3} the sea because he wanted to fight another giant in Scotland. Scientists tell a different story. About sixty million years ago hot rock came out of the ground. When it became cold, it {4} into these strange shapes. {5} story do you like better?""", [
 ("them|they|it|which", "most of + đại từ tân ngữ.", "columns → them.", ("they là chủ ngữ.", "columns số nhiều.", "Đã có and nên không dùng which.")),
 ("made|make|making|makes", "had + V3.", "as if somebody had made them.", ("Sau had cần V3.", "Sau had cần V3.", "Sau had cần V3.")),
 ("across|along|above|between", "across: ngang qua.", "đường đá băng qua biển.", ("along: dọc theo.", "above: phía trên.", "between: giữa hai.")),
 ("broke|broken|breaks|was breaking", "Quá khứ đơn.", "When it became cold, it broke.", ("Cần quá khứ đơn, không phải V3.", "Đoạn ở quá khứ.", "Việc hoàn thành, không tiếp diễn.")),
 ("Which|Who|How|Whom", "Which: chọn giữa hai chuyện.", "Which story do you like better?", ("Who không đứng trước danh từ.", "How không đứng trước danh từ.", "Whom: ai.")),
], """• most of them. • had made. • across the sea. • broke into. • Which story.""",
"""Mỗi năm hơn một triệu người đến thăm Con đường của người khổng lồ ở Bắc Ireland. Đó là nơi bên bờ biển có khoảng bốn mươi nghìn cột đá, và hầu hết {1} chúng có sáu cạnh. Chúng khớp với nhau đến mức trông như thể có ai đó đã {2} làm ra bằng tay.

Theo một câu chuyện cổ, người khổng lồ tên Finn đã xây con đường đá {3} băng qua biển vì muốn đánh nhau với một người khổng lồ khác ở Scotland. Các nhà khoa học kể chuyện khác. Khoảng sáu mươi triệu năm trước, đá nóng trào ra khỏi mặt đất. Khi nguội đi, nó {4} vỡ thành những hình thù kì lạ này. Bạn thích câu chuyện {5} nào hơn?""")

reading = ("""Would you like to sleep in a hotel made of ice? In the north of Sweden there is one, and it has to be built again every year. In spring workers cut huge blocks of ice from the river and keep them in a cold building. In November, when the snow comes, artists from many countries arrive and begin to build. By the middle of December the first rooms are ready.

Everything inside is ice: the walls, the chairs, the lamps and even the glasses. The temperature in the bedrooms is about five degrees below zero. Guests sleep on beds of ice, but they lie on warm animal skins and get into thick sleeping bags. In the morning a waiter wakes them with a cup of hot berry juice.

Most visitors stay for only one night in the ice rooms and then move to an ordinary warm room next door. They say that one night is unforgettable but two would be too many. In April the walls begin to drip, and the hotel slowly runs back into the river it came from.""", [
 ask("When is the ice taken from the river?", "In spring|In November|In December|In summer", "Tìm cut huge blocks of ice.", "Đoạn 1: In spring workers cut huge blocks of ice.", ("Tháng Mười một bắt đầu xây.", "Tháng Mười hai có phòng đầu tiên.", "Bài không nói vậy."), "Băng được lấy từ sông khi nào? – Vào mùa xuân."),
 ask("Who builds the hotel in winter?", "Artists from different countries|Guests of the hotel|Waiters|River workers from Sweden only", "Tìm artists ở đoạn 1.", "Đoạn 1: artists from many countries arrive and begin to build.", ("Khách đến ngủ.", "Bồi bàn phục vụ.", "Người xây đến từ nhiều nước."), "Ai xây khách sạn vào mùa đông? – Nghệ sĩ từ nhiều nước."),
 ask("How do the guests keep warm at night?", "They use thick sleeping bags.|They sit near a fire.|They drink hot juice all night.|They turn on electric heaters.", "Tìm sleeping bags ở đoạn 2.", "Đoạn 2: get into thick sleeping bags.", ("Bài không nói vậy.", "Nước quả nóng uống buổi sáng.", "Bài không nói vậy."), "Ban đêm khách giữ ấm thế nào? – Dùng túi ngủ dày."),
 ask("What do most visitors do after one night?", "They change to a warm room.|They go home at once.|They ask for a second night in the ice.|They help to repair the walls.", "Tìm Most visitors ở đoạn 3.", "Đoạn 3: then move to an ordinary warm room next door.", ("Bài nói họ chuyển phòng.", "two would be too many.", "Bài không nói vậy."), "Hầu hết khách làm gì sau một đêm? – Chuyển sang phòng ấm."),
 ask("What happens to the hotel in April?", "It melts.|It is sold.|It is painted.|It opens to visitors.", "Đọc câu cuối bài.", "the walls begin to drip … runs back into the river.", ("Bài không nói vậy.", "Bài không nói vậy.", "Khách sạn mở vào mùa đông."), "Tháng Tư khách sạn ra sao? – Nó tan chảy."),
], """Bài đọc giới thiệu khách sạn băng ở miền bắc Thụy Điển.""",
"""Bạn có muốn ngủ trong một khách sạn làm bằng băng không? Ở miền bắc Thụy Điển có một khách sạn như vậy, và mỗi năm phải xây lại. Mùa xuân, công nhân cắt những khối băng khổng lồ từ dòng sông và cất trong một tòa nhà lạnh. Tháng Mười một, khi tuyết rơi, các nghệ sĩ từ nhiều nước đến và bắt đầu xây. Đến giữa tháng Mười hai những phòng đầu tiên đã xong.

Mọi thứ bên trong đều là băng: tường, ghế, đèn và cả những chiếc cốc. Nhiệt độ trong phòng ngủ khoảng âm năm độ. Khách ngủ trên giường băng, nhưng nằm trên những tấm da thú ấm và chui vào túi ngủ dày. Buổi sáng, bồi bàn đánh thức họ bằng một cốc nước quả mọng nóng.

Hầu hết khách chỉ ở phòng băng một đêm rồi chuyển sang phòng ấm bình thường bên cạnh. Họ nói một đêm thì không thể quên nhưng hai đêm thì quá nhiều. Tháng Tư, tường bắt đầu nhỏ nước, và khách sạn từ từ chảy trở lại dòng sông nơi nó sinh ra.""")

rws = (
 rw("Do you own this bicycle?", "Does", "this bicycle belong to you", "own = belong to: thuộc về.", "you own X = X belongs to you.", "Chiếc xe đạp này có phải của bạn không?"),
 rw("We started to learn French two years ago.", "We have", "{learned|learnt|been learning|studied} French for two years || been studying French for two years", "started … ago = have V3 for.", "two years ago → for two years.", "Chúng tôi học tiếng Pháp được hai năm rồi."),
 rw("The teacher made the class write the poem again.", "The class was", "made to write the poem again || made to write the poem again by the teacher || made by the teacher to write the poem again", "Bị động của make: be made to V.", "made the class write → was made to write.", "Cả lớp bị yêu cầu viết lại bài thơ."),
 rw("Ha is a very careful driver.", "Ha drives", "very carefully", "adj + N chỉ người = V + adv.", "careful driver → drives carefully.", "Hà lái xe rất cẩn thận."),
 rw("“You should drink more water, Nam,” said the nurse.", "The nurse advised", "Nam to drink more water", "should → advise sb to V.", "→ advised Nam to drink.", "Cô y tá khuyên Nam uống nhiều nước hơn."),
 """• belong to. • have V3 for. • be made to V. • drives carefully. • advise sb to V.""")

cues = (
 cu("My cousin / can / speak / three languages / fluently.", "My cousin can speak three languages fluently", "can + V; trạng từ cuối câu.", "can speak … fluently.", "Anh họ tôi nói trôi chảy ba thứ tiếng."),
 cu("This river / used / be / much cleaner / than / it / now.", "This river used to be much cleaner than it is now", "used to V; much + so sánh hơn.", "used to be much cleaner.", "Con sông này từng sạch hơn bây giờ nhiều."),
 cu("They / build / a new hospital / our town / next year.", "They {will|'ll|are going to} build a new hospital in our town next year || They {are|'re} building a new hospital in our town next year", "next year → tương lai.", "will build … in our town.", "Năm tới họ sẽ xây một bệnh viện mới ở thị trấn chúng tôi."),
 cu("What / a / beautiful / picture / your sister / paint!", "What a beautiful picture your sister {painted|has painted|paints|is painting}", "What a + adj + N + S + V!", "What a beautiful picture!", "Chị bạn vẽ bức tranh đẹp quá!"),
 cu("Nobody / tell / me / about / the meeting / yesterday.", "Nobody told me about the meeting yesterday", "tell sb about; yesterday → quá khứ đơn.", "told me about.", "Hôm qua không ai nói với tôi về cuộc họp."),
 """• can speak fluently. • used to be. • next year → tương lai. • What a + adj + N! • tell sb about.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
