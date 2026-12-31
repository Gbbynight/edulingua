from kit10 import *
seed(19)

phon = ([
 p("ano**th**er|əˈnʌðə|ð|một cái khác", "tru**th**|truːθ|θ|sự thật", "**th**ought|θɔːt|θ|suy nghĩ", "sou**th**|saʊθ|θ|phía nam"),
 p("**ch**ampion|ˈtʃæmpiən|tʃ|nhà vô địch", "bro**ch**ure|ˈbrəʊʃə|ʃ|tờ quảng cáo", "mousta**ch**e|məˈstɑːʃ|ʃ|ria mép", "**ch**ic|ʃiːk|ʃ|sang, hợp mốt"),
 p("sh**ee**p|ʃiːp|iː|con cừu", "b**ee**r|bɪə|ɪə|bia", "d**ee**r|dɪə|ɪə|con hươu", "ch**ee**r|tʃɪə|ɪə|cổ vũ"),
 p("ques**ti**on|ˈkwestʃən|tʃ|câu hỏi", "posi**ti**on|pəˈzɪʃn|ʃ|vị trí", "collec**ti**on|kəˈlekʃn|ʃ|bộ sưu tập", "emo**ti**on|ɪˈməʊʃn|ʃ|cảm xúc"),
 p("de**s**ign|dɪˈzaɪn|z|thiết kế", "per**s**on|ˈpɜːsn|s|người", "u**s**eful|ˈjuːsfl|s|có ích", "in**s**ect|ˈɪnsekt|s|côn trùng"),
], """• th trong another, brother đọc /ð/. • ch trong các từ gốc Pháp như brochure, chic đọc /ʃ/.
• ee trước r đọc /ɪə/ (beer, deer, cheer). • -tion thường đọc /ʃn/, nhưng sau s (question, suggestion) đọc /tʃən/. • s trong design đọc /z/.""")

mcq = ([
 mc(G, "The guide spoke slowly ___ everyone could follow her.", "in order that|because of|in order to|despite", "in order that + mệnh đề: để mà.", "Theo sau là mệnh đề everyone could follow → in order that.", ("because of + danh từ.", "in order to + động từ nguyên mẫu.", "despite + danh từ/V-ing."), "Hướng dẫn viên nói chậm để mọi người theo kịp."),
 mc(G, "For most farmers, harvest time is ___ time of the year.", "the busiest|busier|the most busy|the busier", "So sánh nhất: busy → the busiest.", "of the year → so sánh nhất.", ("So sánh hơn, không hợp với of the year.", "busy là tính từ hai âm tiết tận cùng -y → busiest.", "the busier dùng khi có hai đối tượng."), "Với phần lớn nông dân, vụ gặt là thời gian bận rộn nhất trong năm."),
 mc(G, "The doctor asked my father how long he ___ a headache.", "had had|has had|had he had|does he have", "Câu hỏi gián tiếp: hiện tại hoàn thành → quá khứ hoàn thành, không đảo ngữ.", "“How long have you had …?” → how long he had had.", ("Chưa lùi thì.", "Sai vì đảo ngữ.", "Sai vì đảo ngữ và chưa lùi thì."), "Bác sĩ hỏi bố tôi bị đau đầu bao lâu rồi."),
 mc(G, "I wish I ___ read people's minds.", "could|can|will|may", "wish + could: ước có khả năng làm điều không thể.", "Hiện tại không thể → could.", ("Sau wish không dùng can.", "Sau wish không dùng will.", "Sau wish không dùng may."), "Ước gì tôi có thể đọc được suy nghĩ của người khác."),
 mc(G, "People in my village ___ mobile phones, but now everyone has one.", "didn't use to have|didn't used to have|use not to have|didn't use to having", "Phủ định của used to: didn't use to + V.", "but now everyone has one → trước đây không có.", ("Sau didn't phải là use.", "Thiếu dạng quá khứ.", "Sau use to là động từ nguyên mẫu."), "Trước đây người làng tôi không có điện thoại di động, nhưng nay ai cũng có."),
 mc(G, "We have to study in the hall this week because our classroom ___.", "is being painted|is painting|paints|has painted", "Bị động hiện tại tiếp diễn: is being + V3.", "Phòng học đang được sơn → is being painted.", ("Chủ động, sai nghĩa.", "Chủ động, sai nghĩa.", "Chủ động, sai nghĩa."), "Tuần này chúng tôi phải học ở hội trường vì lớp học đang được sơn."),
 mc(G, "When I met Hoa last Friday, she said she had finished her painting ___.", "the day before|yesterday|tomorrow|last night", "Câu tường thuật: yesterday → the day before.", "last Friday, had finished → the day before.", ("Chưa đổi trạng ngữ thời gian.", "had finished chỉ việc đã xong.", "last night → the night before."), "Khi tôi gặp Hoa thứ Sáu tuần trước, bạn ấy nói đã vẽ xong bức tranh hôm trước đó."),
 mc(G, "Can you show my grandmother how ___ a video call?", "to make|making|to making|make", "how + to V: cách làm gì.", "show somebody how to do something.", ("Sau how không dùng V-ing trong cấu trúc này.", "Sau to là động từ nguyên mẫu.", "Thiếu to."), "Bạn chỉ cho bà mình cách gọi video được không?"),
 mc(G, "When we arrived at the station, the train ___, so we had to wait for the next one.", "had left|has left|leaves|was leaving soon", "Việc xảy ra trước một việc khác trong quá khứ dùng quá khứ hoàn thành.", "Tàu rời đi trước khi chúng tôi đến → had left.", ("Hiện tại hoàn thành không đi với arrived.", "Hiện tại đơn không hợp với arrived.", "Nếu tàu sắp chạy thì chưa phải chờ chuyến sau."), "Khi chúng tôi đến ga thì tàu đã chạy, nên phải chờ chuyến sau."),
 mc(G, "The policeman asked the driver ___ him his licence.", "to show|show|showing|showed", "ask somebody to V: yêu cầu ai làm gì.", "asked the driver to show.", ("Thiếu to.", "ask không đi với V-ing trong cấu trúc này.", "Sai dạng động từ."), "Viên cảnh sát yêu cầu tài xế cho xem bằng lái."),
], """• in order that + mệnh đề. • the busiest. • câu hỏi gián tiếp lùi thì. • wish + could. • didn't use to V. • is being V3. • the day before. • how to V. • quá khứ hoàn thành. • ask sb to V.""")

wfs = ([
 fw("The craftsman carved the wooden horse ___. (SKILL)", "skilfully|skillfully", "skill → skilful → skilfully (trạng từ): khéo léo.", "Bổ nghĩa cho động từ carved → trạng từ.", "Người thợ thủ công khắc con ngựa gỗ rất khéo léo.", ["skilfully|ˈskɪlfəli|khéo léo"]),
 fw("The number of visitors is ___ every year. (INCREASE)", "increasing", "is + V-ing: hiện tại tiếp diễn; increase: tăng.", "is … every year → đang tăng.", "Số du khách đang tăng lên mỗi năm.", ["increase|ɪnˈkriːs|tăng"]),
 fw("They made a short video to ___ the charity concert. (PUBLIC)", "publicise|publicize", "public → publicise (động từ): quảng bá, làm cho nhiều người biết.", "to + động từ nguyên mẫu → publicise.", "Họ làm một video ngắn để quảng bá buổi hòa nhạc từ thiện.", ["publicise|ˈpʌblɪsaɪz|quảng bá"]),
 fw("My sister works part-time because she wants to be ___ of our parents. (INDEPENDENCE)", "independent", "independence → independent (tính từ): độc lập.", "be + tính từ + of: independent of.", "Chị tôi làm thêm vì muốn tự lập, không phụ thuộc bố mẹ.", ["independent|ˌɪndɪˈpendənt|độc lập"]),
 fw("The clowns ___ the crowd for two hours last night. (ENTERTAINMENT)", "entertained", "entertainment → entertain (động từ): giải trí, làm vui.", "last night → quá khứ đơn: entertained.", "Tối qua các chú hề làm khán giả vui suốt hai tiếng.", ["entertain|ˌentəˈteɪn|làm vui, giải trí"]),
], """• động từ + trạng từ. • is + V-ing. • will + động từ. • independent of. • last night → V-ed.""")

cl = ("""Joining a school club is a good way to find out what you like. Before you choose, think about your own {1} and weaknesses. Are you patient? Do you like working with other people?

If you want an important {2} in the club, such as leader or secretary, you must be ready to work hard. Nobody is good {3} everything, so do not be afraid of making mistakes. A shy person can become a good speaker by {4} part in small group talks first.

Do not join too many clubs at once. Homework, sport and family also need your time. Most teachers say that students should {5} no more than three hours a week on club activities. If you choose well, a club can give you new skills, more confidence and, best of all, new friends.""", [
 ("strengths|strong|strengthen|strongly", "strength (danh từ): điểm mạnh; đi cùng weaknesses.", "your own + danh từ and weaknesses → strengths.", ("strong là tính từ.", "strengthen là động từ.", "strongly là trạng từ.")),
 ("position|location|room|spot of", "position: vị trí, chức vụ.", "leader or secretary là chức vụ → position.", ("location: địa điểm.", "room: phòng.", "spot of không hợp cấu trúc.")),
 ("at|in|on|for", "good at: giỏi về.", "Nobody is good at everything.", ("Không nói good in everything với nghĩa giỏi việc gì.", "Không nói good on.", "good for: tốt cho.")),
 ("taking|making|doing|giving", "take part in: tham gia; by + V-ing.", "by taking part in small group talks.", ("Không nói make part in.", "Không nói do part in.", "Không nói give part in.")),
 ("spend|take|use up of|lose", "spend + thời gian + on: dành thời gian cho.", "spend no more than three hours a week on.", ("It takes + thời gian.", "Sai cấu trúc.", "lose time: mất thời gian, không đi với on theo nghĩa này.")),
], """• strengths and weaknesses. • position: chức vụ. • good at. • take part in. • spend time on.""",
"""Tham gia câu lạc bộ ở trường là cách hay để biết mình thích gì. Trước khi chọn, hãy nghĩ về {1} điểm mạnh và điểm yếu của bản thân. Bạn có kiên nhẫn không? Bạn có thích làm việc cùng người khác không?

Nếu bạn muốn giữ một {2} chức vụ quan trọng trong câu lạc bộ, như trưởng nhóm hay thư kí, bạn phải sẵn sàng làm việc chăm chỉ. Không ai giỏi {3} về mọi thứ, nên đừng sợ mắc lỗi. Một người nhút nhát có thể trở thành người nói giỏi bằng cách {4} tham gia những buổi nói chuyện nhóm nhỏ trước.

Đừng tham gia quá nhiều câu lạc bộ cùng lúc. Bài tập, thể thao và gia đình cũng cần thời gian của bạn. Phần lớn giáo viên nói học sinh chỉ nên {5} dành không quá ba giờ mỗi tuần cho hoạt động câu lạc bộ. Nếu chọn đúng, câu lạc bộ có thể cho bạn kĩ năng mới, thêm tự tin và, hay nhất là, những người bạn mới.""")

reading = ("""Every year, between May and October, hundreds of female sea turtles swim to the beaches of Con Dao to lay their eggs. They come at night, dig a deep hole in the sand, lay about a hundred eggs and go back to the sea before sunrise.

Sadly, life is dangerous for a baby turtle. Crabs, birds and rats eat many of the eggs. The babies which do hatch have to run across the sand to the water, and most of them die before they grow up. People have made the problem worse. Some hunters used to take the eggs to sell, and plastic bags in the sea look like jellyfish, so turtles eat them and become ill.

But there is good news. For many years, rangers at Con Dao National Park have moved eggs from dangerous places to safe areas and watched over them until they hatch. Each summer, volunteers from all over the country join them. They sleep very little, because they have to walk along the beach all night, but few of them complain. “I held a baby turtle in my hand and then watched it swim away,” says one volunteer. “It weighed almost nothing, but it was the most important thing I have ever carried.”""", [
 ask("When do the turtles usually come to the beach?", "At night.|At noon.|After sunrise.|In winter.", "Đọc câu 2 đoạn 1.", "Đoạn 1: They come at night.", ("Bài không nói vậy.", "Chúng trở về biển trước khi mặt trời mọc.", "Chúng đến từ tháng 5 đến tháng 10."), "Rùa thường lên bãi biển khi nào? – Vào ban đêm."),
 ask("Why do turtles eat plastic bags?", "They think the bags are jellyfish.|They cannot find any crabs.|The bags smell of fish.|People give the bags to them.", "Tìm cụm plastic bags ở đoạn 2.", "Đoạn 2: plastic bags in the sea look like jellyfish, so turtles eat them.", ("Bài không nói vậy.", "Bài không nhắc đến mùi.", "Bài không nói vậy."), "Vì sao rùa ăn túi ni lông? – Vì tưởng là sứa."),
 ask("What do the rangers do with the eggs?", "They move them to safe areas.|They sell them to visitors.|They put them in the sea.|They take them to a museum.", "Tìm từ rangers ở đoạn 3.", "Đoạn 3: have moved eggs from dangerous places to safe areas.", ("Người săn trộm mới lấy trứng đem bán.", "Trứng cần ở trong cát để nở.", "Bài không nhắc bảo tàng."), "Kiểm lâm làm gì với trứng? – Chuyển đến khu vực an toàn."),
 ask("What can we learn about the volunteers?", "They work hard but are happy to do it.|They are paid a lot of money.|They all live in Con Dao.|They sleep during the whole night.", "Đọc hai câu về tình nguyện viên ở đoạn 3.", "They sleep very little … but few of them complain.", ("Họ là tình nguyện viên.", "Họ đến từ khắp cả nước.", "Họ ngủ rất ít vì phải đi dọc bãi biển cả đêm."), "Ta biết gì về các tình nguyện viên? – Họ vất vả nhưng vui lòng làm."),
 ask("The volunteer's words at the end show that this person felt ___.", "proud|bored|angry|afraid", "Suy ra cảm xúc từ lời nói.", "“the most important thing I have ever carried” → tự hào.", ("Không có dấu hiệu chán.", "Không có dấu hiệu giận.", "Không có dấu hiệu sợ."), "Lời của tình nguyện viên cho thấy người đó thấy tự hào."),
], """Bài đọc nói về rùa biển ở Côn Đảo: tập tính → nguy hiểm → cách bảo vệ. Câu hỏi suy luận: dựa vào lời nói để đoán cảm xúc.""",
"""Hằng năm, từ tháng 5 đến tháng 10, hàng trăm con rùa biển cái bơi đến các bãi biển Côn Đảo để đẻ trứng. Chúng đến vào ban đêm, đào một cái hố sâu trên cát, đẻ khoảng một trăm quả trứng rồi trở về biển trước khi mặt trời mọc.

Đáng buồn là cuộc sống của rùa con rất nguy hiểm. Cua, chim và chuột ăn nhiều trứng. Những con nở được phải chạy qua bãi cát để xuống nước, và phần lớn chết trước khi trưởng thành. Con người làm vấn đề tệ hơn. Trước đây một số người săn trộm lấy trứng đem bán, còn túi ni lông dưới biển trông giống sứa nên rùa ăn phải và bị bệnh.

Nhưng cũng có tin vui. Nhiều năm nay, kiểm lâm ở Vườn quốc gia Côn Đảo chuyển trứng từ nơi nguy hiểm đến khu vực an toàn và trông coi cho đến khi nở. Mỗi mùa hè, tình nguyện viên từ khắp cả nước đến cùng làm. Họ ngủ rất ít vì phải đi dọc bãi biển cả đêm, nhưng ít ai than phiền. “Tôi đã cầm một chú rùa con trong tay rồi nhìn nó bơi đi,” một tình nguyện viên kể. “Nó gần như chẳng nặng chút nào, nhưng đó là thứ quan trọng nhất tôi từng mang.”""")

rws = ([
 rw("This shirt is too tight for Nam to wear.", "This shirt isn't", "{big|large|loose|wide} enough for Nam {|to wear}", "too + tính từ = not + tính từ trái nghĩa + enough.", "too tight → isn't big/loose enough.", "Chiếc áo này không đủ rộng để Nam mặc."),
 rw("Please turn the music down, Huy.", "Huy, would you mind", "turning the music down? || turning down the music?", "Would you mind + V-ing?", "Please turn → mind turning.", "Huy ơi, bạn vặn nhỏ nhạc được không?"),
 rw("“You took my umbrella, Lan,” said Mai.", "Mai accused", "Lan of {taking|having taken} her umbrella", "accuse somebody of + V-ing: buộc tội, trách ai đã làm gì.", "You took my → accused Lan of taking her.", "Mai trách Lan lấy ô của mình."),
 rw("Let's have dinner by the river tonight.", "How about", "having dinner by the river tonight?", "How about + V-ing?", "Let's have → How about having.", "Tối nay ăn tối bên bờ sông nhé?"),
 rw("The doctor can't help you if you don't tell him the truth.", "The doctor can't help you unless", "you tell him the truth", "unless = if … not.", "if you don't tell → unless you tell.", "Bác sĩ không thể giúp nếu bạn không nói thật."),
], """• not … enough. • mind + V-ing. • accuse sb of V-ing. • How about + V-ing. • unless + khẳng định.""")

cues = ([
 cu("There / be / not enough / seats / bus, / so / some people / have to / stand.", "There are not enough seats on the bus, so some people have to stand || There aren't enough seats on the bus, so some people have to stand || There {were not|weren't} enough seats on the bus, so some people had to stand", "not enough + danh từ; on the bus; so + kết quả.", "There are not enough seats on the bus.", "Trên xe buýt không đủ ghế nên một số người phải đứng."),
 cu("Although / the shop / small, / it / sell / many beautiful / gifts.", "Although the shop is small, it sells many beautiful gifts || Although the shop was small, it sold many beautiful gifts", "Although + mệnh đề, cần động từ is.", "Although the shop is small, it sells.", "Mặc dù cửa hàng nhỏ, nó bán nhiều quà đẹp."),
 cu("Quan / feel / worried / because / he / lose / his wallet / yesterday.", "Quan {feels|felt} worried because he lost his wallet yesterday || Quan {is feeling|feels very|felt very} worried because he lost his wallet yesterday", "feel + tính từ; yesterday → lost.", "feels worried because he lost.", "Quân lo lắng vì hôm qua cậu ấy làm mất ví."),
 cu("This year / my family / want / welcome / Tet / by / plant / a peach tree.", "This year my family {wants|want} to welcome Tet by planting a peach tree || This year, my family {wants|want} to welcome Tet by planting a peach tree", "want to V; by + V-ing: bằng cách.", "wants to welcome … by planting.", "Năm nay gia đình tôi muốn đón Tết bằng việc trồng một cây đào."),
 cu("In / my town, / the lake / be / popular / because / people / enjoy / walk / around / it.", "In my town, the lake is {|very }popular because people enjoy walking around it", "enjoy + V-ing.", "is popular because people enjoy walking.", "Ở thị trấn tôi, hồ nước được yêu thích vì mọi người thích đi dạo quanh hồ."),
], """• not enough + danh từ. • Although + mệnh đề. • feel + tính từ. • by + V-ing. • enjoy + V-ing.""")

build(19, Y20, phon, mcq, wfs, cl, reading, rws, cues)
