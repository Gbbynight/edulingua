from kit10 import *
seed(12)

phon = ([
 p("arriv**ed**|əˈraɪvd|d|đã đến", "invit**ed**|ɪnˈvaɪtɪd|ɪd|đã mời", "attend**ed**|əˈtendɪd|ɪd|đã tham dự", "correct**ed**|kəˈrektɪd|ɪd|đã sửa lỗi"),
 p("s**ou**p|suːp|uː|món canh, súp", "cl**ou**d|klaʊd|aʊ|đám mây", "th**ou**sand|ˈθaʊznd|aʊ|nghìn", "ar**ou**nd|əˈraʊnd|aʊ|xung quanh"),
 p("s**ch**ool|skuːl|k|trường học", "**ch**ild|tʃaɪld|tʃ|đứa trẻ", "**ch**ase|tʃeɪs|tʃ|đuổi theo", "bea**ch**|biːtʃ|tʃ|bãi biển"),
 p("dream**s**|driːmz|z|giấc mơ", "book**s**|bʊks|s|quyển sách", "roof**s**|ruːfs|s|mái nhà", "ship**s**|ʃɪps|s|con tàu"),
 p("**e**vening|ˈiːvnɪŋ|iː|buổi tối", "cl**e**ver|ˈklevə|e|thông minh", "s**e**ven|ˈsevn|e|số bảy", "l**e**mon|ˈlemən|e|quả chanh"),
], """• -ed đọc /ɪd/ sau /t, d/; đọc /d/ sau âm hữu thanh /v/ (arrived). • ou thường đọc /aʊ/, nhưng trong soup, group đọc /uː/.
• ch trong school, chemistry đọc /k/. • -s đọc /z/ sau /m/; đọc /s/ sau /k, f, p/.
• e trong clever, seven, lemon đọc /e/; trong evening đọc /iː/.""")

mcq = ([
 mc(G, "Our class ___ a trip to Ba Be Lake last weekend.", "took|takes|has taken|will take", "last weekend → quá khứ đơn.", "take a trip, last weekend → took.", ("Hiện tại đơn không đi với last weekend.", "Hiện tại hoàn thành không đi với last weekend.", "Tương lai không đi với last weekend."), "Cuối tuần trước lớp tôi đi chơi hồ Ba Bể."),
 mc(G, "The taxi driver asked us if we ___ the way to the hospital.", "knew|know|are knowing|will know", "Câu hỏi gián tiếp: lùi một thì.", "“Do you know …?” → asked us if we knew.", ("Chưa lùi thì.", "know không dùng ở thì tiếp diễn.", "Sai nghĩa và chưa lùi thì."), "Người lái taxi hỏi chúng tôi có biết đường đến bệnh viện không."),
 mc(G, "Our English club meets ___ Tuesday afternoons.", "on|in|at|for", "on + thứ, kể cả khi có buổi trong ngày.", "Tuesday afternoons → on.", ("in the afternoon, nhưng on Tuesday afternoon.", "at + giờ.", "for + khoảng thời gian."), "Câu lạc bộ tiếng Anh của chúng tôi họp vào các chiều thứ Ba."),
 mc(G, "These photos were taken by your brother, ___?", "weren't they|were they|didn't they|wasn't it", "Câu hỏi đuôi dùng lại trợ động từ của vế trước.", "were taken → weren't they.", ("Vế trước khẳng định nên đuôi phải phủ định.", "Vế trước dùng were, không dùng did.", "These photos là số nhiều → they."), "Những bức ảnh này do anh trai bạn chụp, đúng không?"),
 mc(G, "The road was icy, ___ the driver went very slowly.", "so|since|because|but", "so + kết quả.", "Đường đóng băng → vì vậy lái chậm.", ("since nêu lí do.", "because nêu lí do.", "but nêu ý trái ngược."), "Đường đóng băng nên tài xế đi rất chậm."),
 mc(G, "You met my cousin at the party, ___?", "didn't you|don't you|weren't you|did you", "Vế trước là quá khứ đơn khẳng định → đuôi didn't + đại từ.", "met → didn't you.", ("Sai thì.", "met không dùng với were.", "Vế trước khẳng định nên đuôi phải phủ định."), "Bạn đã gặp em họ mình ở bữa tiệc, đúng không?"),
 mc(G, "If my uncle ___ younger, he would learn to play the guitar.", "were|is|will be|has been", "Câu điều kiện loại 2: If + quá khứ đơn (were), would + V.", "would learn → were.", ("is dùng trong câu loại 1.", "Mệnh đề if không dùng will.", "Không hợp với would ở mệnh đề chính."), "Nếu chú tôi trẻ hơn, chú sẽ học chơi ghi-ta."),
 mc(G, "Nam ___ the first lesson if he doesn't get up now.", "will miss|misses|missed|would miss", "Câu điều kiện loại 1: If + hiện tại đơn, will + V.", "if he doesn't get up now → will miss.", ("Nói về một việc sắp xảy ra → cần will.", "Sai thì.", "would dùng với mệnh đề if ở quá khứ đơn."), "Nam sẽ lỡ tiết học đầu nếu không dậy ngay."),
 mc(G, "The path ___ goes through the forest is closed today.", "which|where|who|whose", "which thay cho vật, làm chủ ngữ.", "The path làm chủ ngữ của goes → which.", ("where không làm chủ ngữ của goes.", "who thay cho người.", "whose cần danh từ theo sau."), "Con đường mòn đi qua rừng hôm nay bị đóng."),
 mc(C, "Mother: “___” – Son: “I've got a stomachache.”", "What's the matter with you?|What's your job?|How do you do?|What's the matter to you?", "What's the matter (with sb)?: hỏi ai có chuyện gì.", "Con trả lời bị đau bụng → mẹ hỏi có chuyện gì.", ("Hỏi nghề nghiệp.", "Lời chào khi mới gặp lần đầu.", "Sai giới từ: matter with, không phải matter to."), "Mẹ: “Con bị sao thế?” – Con: “Con bị đau bụng.”"),
], """• last weekend → quá khứ đơn. • asked if + lùi thì. • on + thứ. • câu hỏi đuôi: were → weren't, met → didn't. • so + kết quả. • điều kiện loại 1, loại 2. • which. • What's the matter with you?""")

wfs = ([
 fw("Fish cannot live in this lake because the water is ___. (POLLUTE)", "polluted", "pollute → polluted (tính từ): bị ô nhiễm.", "the water is + tính từ → polluted.", "Cá không sống được trong hồ này vì nước bị ô nhiễm.", ["polluted|pəˈluːtɪd|bị ô nhiễm"]),
 fw("Ho Chi Minh City is the largest ___ centre in Vietnam. (COMMERCE)", "commercial", "commerce → commercial (tính từ): thuộc thương mại.", "Đứng trước danh từ centre → commercial.", "Thành phố Hồ Chí Minh là trung tâm thương mại lớn nhất Việt Nam.", ["commercial|kəˈmɜːʃl|thuộc thương mại"]),
 fw("The film was ___. We expected something much better. (DISAPPOINT)", "disappointing", "disappoint → disappointing: gây thất vọng (tả vật).", "The film là vật → -ing.", "Bộ phim gây thất vọng. Chúng tôi mong đợi điều hay hơn nhiều.", ["disappointing|ˌdɪsəˈpɔɪntɪŋ|gây thất vọng"]),
 fw("The children sang ___ around the fire. (JOY)", "joyfully|joyously", "joy → joyful → joyfully (trạng từ): vui vẻ.", "Bổ nghĩa cho động từ sang → trạng từ.", "Bọn trẻ vui vẻ ca hát quanh đống lửa.", ["joyfully|ˈdʒɔɪfəli|một cách vui vẻ"]),
 fw("According to the weather ___, it will be windy tomorrow. (CAST)", "forecast", "fore- (trước) + cast → forecast: dự báo.", "weather forecast: dự báo thời tiết.", "Theo dự báo thời tiết, ngày mai trời sẽ có gió.", ["forecast|ˈfɔːkɑːst|dự báo"]),
], """• polluted: bị ô nhiễm. • commercial + danh từ. • -ing tả vật. • động từ + trạng từ. • weather forecast.""")

cl = ("""There is a phone app for almost everything today. First, there are apps for keeping in touch with friends and family. {1}, there are apps for learning, such as dictionaries and maths games. Third, some apps help people with their health by counting their steps.

Of course, not all {2} are useful. Many games are made to keep you looking at the screen for hours. Some phones can tell you how long you use {3} every day, and the number may surprise you. Doctors say that your eyes get tired when they {4} at a screen for too long. It is a good idea {5} your phone in another room when you do your homework.""", [
 ("Second|Two|Twice|The two", "Liệt kê ý: First, Second, Third.", "Giữa First và Third → Second.", ("Two là số đếm.", "Twice: hai lần.", "The two: hai cái, không dùng để liệt kê ý.")),
 ("apps|friends|dictionaries|doctors", "Dựa vào ý cả đoạn để chọn danh từ.", "Đoạn văn nói về các ứng dụng; câu sau nói về trò chơi → apps.", ("Đoạn văn không đánh giá bạn bè.", "Từ điển chỉ là một ví dụ.", "Bác sĩ được nhắc ở câu sau, không liên quan.")),
 ("them|it|they|its", "Đại từ tân ngữ thay cho danh từ số nhiều.", "Some phones … use them: dùng những chiếc điện thoại đó.", ("it thay cho danh từ số ít.", "they làm chủ ngữ.", "its là tính từ sở hữu.")),
 ("look|looking|are looking to|looked", "Sự thật chung dùng hiện tại đơn.", "your eyes get tired when they look.", ("Thiếu trợ động từ be, không làm động từ chính.", "Thừa to trước at.", "Sai thì so với get.")),
 ("to leave|to leaving|for leaving|leave", "It is a good idea + to V.", "It is a good idea to leave.", ("Sau to là động từ nguyên mẫu.", "Không dùng for + V-ing trong cấu trúc này.", "Thiếu to.")),
], """• First, Second, Third. • danh từ theo ý đoạn văn. • them thay cho phones. • sự thật chung: hiện tại đơn. • It is a good idea to V.""",
"""Ngày nay gần như việc gì cũng có ứng dụng điện thoại. Thứ nhất, có những ứng dụng để giữ liên lạc với bạn bè và gia đình. {1} Thứ hai, có những ứng dụng để học tập, như từ điển và trò chơi toán. Thứ ba, một số ứng dụng giúp chăm sóc sức khỏe bằng cách đếm số bước chân.

Tất nhiên, không phải {2} ứng dụng nào cũng có ích. Nhiều trò chơi được làm ra để giữ bạn nhìn màn hình hàng giờ. Một số điện thoại có thể cho biết bạn dùng {3} chúng bao lâu mỗi ngày, và con số đó có thể khiến bạn ngạc nhiên. Bác sĩ nói mắt sẽ mỏi khi {4} nhìn màn hình quá lâu. Tốt nhất là {5} để điện thoại ở phòng khác khi bạn làm bài tập.""")

reading = ("""NOTICE: WARM WINTER 2026

The weather in the mountains is getting colder, and many children in Na Lan village do not have enough warm clothes. Our school is collecting coats, sweaters, blankets and boots for them. School books and pens are also welcome. Please wash all clothes before you bring them, and do not give anything which is torn or broken.

You can leave your things in the school hall from Monday to Friday, between 4 p.m. and 6 p.m. We also need twenty volunteers to sort the clothes and pack them into boxes on Saturday morning. If you would like to help, please write your name on the list outside the library before Thursday. A lorry will take the boxes to Na Lan on Sunday.""", [
 ask("What is the purpose of the notice?", "To ask people to help children in a village.|To sell old clothes.|To invite people to a party.|To give news about the weather.", "Hỏi mục đích: thông báo kêu gọi mọi người làm gì?", "Trường quyên góp quần áo ấm cho trẻ em làng Nà Lan.", ("Quần áo được quyên góp, không bán.", "Không có bữa tiệc nào.", "Thời tiết lạnh chỉ là lí do."), "Mục đích của thông báo là gì? – Kêu gọi giúp đỡ trẻ em ở một ngôi làng."),
 ask("Which of these is NOT mentioned in the notice?", "Hats.|Boots.|Blankets.|Coats.", "Đọc danh sách đồ quyên góp ở đoạn 1.", "Đoạn 1: coats, sweaters, blankets and boots; không có hats.", ("Có trong đoạn 1.", "Có trong đoạn 1.", "Có trong đoạn 1."), "Thứ nào KHÔNG được nhắc trong thông báo? – Mũ."),
 ask("What will the volunteers do on Saturday morning?", "Sort and pack the clothes.|Drive a lorry to the village.|Wash the clothes.|Write names on a list.", "Tìm từ Saturday ở đoạn 2.", "Đoạn 2: sort the clothes and pack them into boxes on Saturday morning.", ("Xe tải chở đồ đi vào Chủ nhật.", "Người cho phải giặt trước khi mang đến.", "Việc ghi tên làm trước thứ Năm."), "Tình nguyện viên làm gì sáng thứ Bảy? – Phân loại và đóng gói quần áo."),
 ask("The word “torn” in the first paragraph describes clothes which ___.", "have holes in them|are too big|are very clean|look old-fashioned", "torn (V3 của tear): bị rách.", "do not give anything which is torn or broken → đồ rách, hỏng.", ("Không nói về kích cỡ.", "Đồ sạch thì được nhận.", "Bài không nói về kiểu dáng."), "Từ “torn” chỉ quần áo bị rách, thủng."),
 ask("When can people bring their things to the school hall?", "At 5 p.m. on Wednesday.|At 5 p.m. on Sunday.|At 9 a.m. on Monday.|At 7 p.m. on Friday.", "Đối chiếu cả ngày và giờ.", "Thứ Hai đến thứ Sáu, từ 4 đến 6 giờ chiều → 5 giờ chiều thứ Tư.", ("Chủ nhật không nhận đồ.", "Buổi sáng không nhận đồ.", "Sau 6 giờ không nhận đồ."), "Có thể mang đồ đến hội trường khi nào? – 5 giờ chiều thứ Tư."),
], """Bài đọc là một thông báo quyên góp. Với thông báo, chú ý: ai, cần gì, ở đâu, khi nào. Câu hỏi NOT mentioned: tìm từng phương án trong bài.""",
"""THÔNG BÁO: MÙA ĐÔNG ẤM 2026

Thời tiết vùng núi đang lạnh dần, và nhiều trẻ em ở làng Nà Lan không có đủ quần áo ấm. Trường ta đang quyên góp áo khoác, áo len, chăn và ủng cho các em. Sách vở và bút cũng rất cần. Xin hãy giặt sạch quần áo trước khi mang đến, và đừng cho những thứ đã rách hoặc hỏng.

Các bạn có thể để đồ ở hội trường từ thứ Hai đến thứ Sáu, từ 4 giờ đến 6 giờ chiều. Chúng tôi cũng cần hai mươi tình nguyện viên để phân loại quần áo và đóng vào hộp vào sáng thứ Bảy. Nếu bạn muốn giúp, hãy ghi tên vào danh sách bên ngoài thư viện trước thứ Năm. Một chiếc xe tải sẽ chở các hộp đến Nà Lan vào Chủ nhật.""")

rws = ([
 rw("Can your sister play the piano?", "Your sister can", "play the piano, can't she?", "Câu hỏi đuôi: vế trước can → đuôi can't + đại từ.", "Your sister can …, can't she?", "Chị bạn biết chơi đàn piano, đúng không?"),
 rw("I don't know the name of that beautiful flower.", "I wish", "{that |}I knew the name of that beautiful flower", "wish + quá khứ đơn: ước điều trái với hiện tại.", "don't know → knew.", "Ước gì tôi biết tên loài hoa đẹp kia."),
 rw("“I must finish my project tonight,” said Lam.", "Lam said", "{that |}he {had to|must} finish his project {that night|tonight}", "Câu tường thuật: must → had to, tonight → that night.", "I must → he had to; my → his.", "Lâm nói cậu ấy phải hoàn thành dự án tối hôm đó."),
 rw("Mrs Hoa spends two hours a day looking after her garden.", "It takes", "Mrs Hoa {two|2} hours a day to look after her garden", "It takes + sb + thời gian + to V.", "looking after → to look after.", "Mỗi ngày bà Hoa mất hai giờ để chăm vườn."),
 rw("We stayed inside because the wind was very strong.", "The wind was so", "strong that we stayed inside", "so + tính từ + that: … đến nỗi …", "very strong → so strong that.", "Gió mạnh đến nỗi chúng tôi ở trong nhà."),
], """• can → can't she? • wish + quá khứ đơn. • must → had to. • It takes sb … to V. • so … that.""")

cues = ([
 cu("Would / you / mind / close / the door / me / ?", "Would you mind closing the door for me?", "Would you mind + V-ing?: nhờ ai làm gì.", "mind closing.", "Bạn đóng cửa giúp tôi được không?"),
 cu("The baby / cry / so / loudly / we / can / not / sleep / last night.", "The baby cried so loudly {that |}we {could not|couldn't} sleep last night || The baby was crying so loudly {that |}we {could not|couldn't} sleep last night", "so + trạng từ + that; last night → quá khứ.", "cried so loudly {that |}we couldn't sleep.", "Đêm qua em bé khóc to đến nỗi chúng tôi không ngủ được."),
 cu("It / be / dangerous / children / play / near / the river.", "{It is|It's} dangerous for children to play near the river", "It is + tính từ + for sb + to V.", "dangerous for children to play.", "Trẻ em chơi gần sông thì nguy hiểm."),
 cu("This exercise / must / do / before / next Monday.", "This exercise must be done before next Monday", "Bị động với must: must be + V3.", "must be done.", "Bài tập này phải được làm trước thứ Hai tới."),
 cu("The train / Hanoi / arrive / fifteen minutes.", "The train {from|to} Hanoi {arrives|will arrive|is arriving} in {fifteen|15} minutes || The train {from|to} Hanoi arrived {fifteen|15} minutes ago", "in + khoảng thời gian: sau bao lâu nữa.", "arrives in fifteen minutes.", "Mười lăm phút nữa tàu từ Hà Nội sẽ đến."),
], """• mind + V-ing. • so + trạng từ + that. • dangerous for sb to V. • must be done. • in fifteen minutes.""")

build(12, Y21, phon, mcq, wfs, cl, reading, rws, cues)
