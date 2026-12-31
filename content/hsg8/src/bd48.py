from kit8 import *

mcq = (
 mc(G, "The dog ran in and hid under the table as if it ___ a tiger.", "had seen|has seen|sees|will see", "as if + had V3 (trái thực tế quá khứ).", "ran, hid → had seen.", ("Sai thì.", "Sai thì.", "Sai thì."), "Con chó chạy vào trốn dưới bàn như thể vừa gặp hổ."),
 mc(V, "Everyone has many ___, but only a few true friends.", "acquaintances|appointments|apartments|attendants", "acquaintance: người quen.", "người quen ↔ bạn thật sự.", ("appointment: cuộc hẹn.", "apartment: căn hộ.", "attendant: người phục vụ."), "Ai cũng nhiều người quen, nhưng chỉ vài người bạn thật sự."),
 mc(G, "It is important that the letter ___ at once.", "be sent|is sending|sends|to be sent", "It is important that + S + V nguyên thể.", "Bị động: be sent.", ("Sai cấu trúc.", "Chủ động.", "Sai cấu trúc."), "Điều quan trọng là lá thư phải được gửi ngay."),
 mc(V, "She finds it hard to accept ___ from other people, even when they are right.", "criticism|critical|criticise|critically", "accept + danh từ.", "criticism: lời phê bình.", ("Tính từ.", "Động từ.", "Trạng từ."), "Cô ấy khó chấp nhận lời phê bình, kể cả khi người ta đúng."),
 mc(G, "A good friend will stand by you when you are ___ trouble.", "in|at|on|with", "in trouble: gặp rắc rối.", "Cụm in trouble.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Bạn tốt sẽ ở bên khi bạn gặp rắc rối."),
 mc(G, "“My sister has never tried durian.” – “___”", "Neither have I.|So have I.|I haven't neither.|Neither I have.", "Neither + trợ động từ + S.", "has never → Neither have I.", ("Dùng cho khẳng định.", "Phủ định hai lần.", "Thiếu đảo ngữ."), "“Chị mình chưa ăn sầu riêng bao giờ.” – “Mình cũng chưa.”"),
 mc(G, "The boy ___ this morning is my brother. He had broken a window.", "punished|punishing|was punished|punishes", "Rút gọn bị động: V3.", "The boy (who was) punished.", ("Chủ động.", "Thiếu who.", "Sai cấu trúc."), "Cậu bé bị phạt sáng nay là em tôi. Nó làm vỡ cửa sổ."),
 mc(V, "The film is exciting, but it is full of historical ___.", "mistakes|faults of|wrongs|failures", "historical mistake: lỗi lịch sử.", "full of + N số nhiều.", ("Thừa of.", "Sai cách dùng.", "failure: thất bại."), "Phim hấp dẫn nhưng đầy lỗi về lịch sử."),
 mc(G, "I'm not used to staying up late, ___ I feel sleepy at ten.", "so|but|although|or", "so: nên.", "Kết quả → so.", ("but: nhưng.", "although: mặc dù.", "or: hoặc."), "Mình không quen thức khuya nên mười giờ đã buồn ngủ."),
 mc(C, "“I'm sorry I can't come to your party.” – “___”", "That's a pity. Maybe next time.|I'm glad to hear that.|Yes, please.|Here it is.", "Tỏ ý tiếc: That's a pity.", "Tin không vui → tiếc.", ("Vui khi nghe tin tốt.", "Nhận lời mời.", "Đưa đồ."), "“Tiếc là mình không đến dự tiệc được.” – “Tiếc thật. Để lần sau nhé.”"),
 """• as if + had V3. • acquaintance. • important that … be. • criticism. • in trouble. • Neither have I. • V3 rút gọn. • mistakes. • so. • That's a pity.""")

verbs = (
 vb("Don't phone at eight tomorrow evening. I ___ (travel) home on the night bus then.", "will be travelling || 'll be travelling || will be traveling || 'll be traveling", "at eight tomorrow evening → tương lai tiếp diễn.", "will be travelling.", "Tám giờ tối mai đừng gọi. Lúc đó mình đang trên xe khách đêm về nhà."),
 vb("Up to now we ___ (complete) four of the ten exercises.", "have completed || 've completed", "Up to now → hiện tại hoàn thành.", "Up to now → have completed.", "Đến giờ chúng mình làm xong bốn trong mười bài."),
 vb("I didn't do well in the test. I ___ (should / prepare) for it more carefully.", "should have prepared || ought to have prepared", "should have V3: đáng lẽ nên.", "should have prepared.", "Mình làm bài không tốt. Đáng lẽ phải chuẩn bị kĩ hơn."),
 vb("By the time he became champion, he ___ (win) over thirty fights.", "had won", "By the time + quá khứ → had V3.", "had won.", "Đến khi thành nhà vô địch, anh đã thắng hơn ba mươi trận."),
 vb("Listen! The play ___ (perform) in the school hall now.", "is being performed", "Bị động hiện tại tiếp diễn.", "now → is being performed.", "Nghe kìa! Vở kịch đang được diễn ở hội trường."),
 """• will be travelling. • have completed. • should have V3. • had won by the time. • is being performed.""")

wfs = (
 fw("Their ___ has lasted for more than fifty years. (FRIENDLY)", "friendship", "friendly → friendship: tình bạn.", "Their + danh từ.", "Tình bạn của họ kéo dài hơn năm mươi năm.", ["friendship|ˈfrendʃɪp|tình bạn"]),
 fw("After his illness he worried that he was ___. (WEIGHT)", "underweight|overweight", "weight → underweight: thiếu cân.", "Sau ốm → underweight.", "Sau trận ốm ông ấy lo mình thiếu cân.", ["underweight|ˌʌndəˈweɪt|thiếu cân"]),
 fw("They live in an attractive ___ area outside the city. (RESIDENT)", "residential", "resident → residential: thuộc khu dân cư.", "Tính từ trước area.", "Họ sống ở khu dân cư đẹp ngoài thành phố.", ["residential|ˌrezɪˈdenʃl|thuộc dân cư"]),
 fw("All of us must learn how to keep the river ___. (POLLUTE)", "unpolluted", "pollute → unpolluted: không ô nhiễm.", "keep + O + tính từ.", "Tất cả chúng ta phải học cách giữ dòng sông không ô nhiễm.", ["unpolluted|ˌʌnpəˈluːtɪd|không ô nhiễm"]),
 fw("It was a very ___ evening with music and good food. (ENJOY)", "enjoyable", "enjoy → enjoyable: thú vị.", "very + tính từ.", "Đó là buổi tối rất vui với âm nhạc và đồ ăn ngon.", ["enjoyable|ɪnˈdʒɔɪəbl|thú vị"]),
 """• friendship. • underweight. • residential. • unpolluted. • enjoyable.""")

errors = (
 fix("We haven't finished our project [already].", "yet", "Câu phủ định dùng yet.", "already → yet.", "Chúng mình chưa làm xong dự án."),
 fix("Hai Phong is not [as larger] as Ho Chi Minh City.", "as large|so large", "not as + adj + as.", "larger → large.", "Hải Phòng không lớn bằng Thành phố Hồ Chí Minh."),
 fix("She asked me [that] I liked Chinese food.", "if|whether", "asked if/whether.", "that → if.", "Bạn ấy hỏi mình có thích đồ ăn Trung Quốc không."),
 fix("My uncle [gave up to smoke] last year.", "gave up smoking", "give up + V-ing.", "to smoke → smoking.", "Năm ngoái chú tôi bỏ thuốc lá."),
 fix("There were [much] foreigners at the festival.", "many|a lot of|lots of|plenty of|a large number of", "many + đếm được.", "much → many.", "Có nhiều người nước ngoài ở lễ hội."),
 """• not … yet. • not as … as. • asked if. • give up V-ing. • many foreigners.""")

preps = (
 pp("Half the class was ill ___ the flu last winter.", "with", "ill with: bị bệnh gì.", "ill + with.", "Mùa đông trước nửa lớp bị cúm."),
 pp("I'm ___ having more homework. We've got enough already!", "against", "against: phản đối.", "đã đủ rồi → against.", "Mình phản đối thêm bài tập. Bọn mình đã đủ rồi!"),
 pp("She will stay here ___ the rest of the day.", "for", "for the rest of the day.", "for + khoảng thời gian.", "Cô ấy sẽ ở đây đến hết ngày."),
 pp("He goes to school ___ foot, although it is raining.", "on", "on foot: đi bộ.", "Cụm on foot.", "Cậu ấy đi bộ đến trường dù trời mưa."),
 pp("The match was put ___ until Saturday because the referee was ill.", "off|back", "put off: hoãn.", "put + off.", "Trận đấu hoãn đến thứ Bảy vì trọng tài ốm."),
 """• ill with. • against. • for the rest of. • on foot. • put off.""")

cl = ("""Are people honest when nobody is looking? Some scientists wanted to find out, so they “lost” more than seventeen thousand wallets in forty countries.

An assistant walked into a bank, a hotel or a museum and gave a wallet to the person at the desk. “I found this in the street,” he said. “I'm in a {1}. Can you take care of it?” Then he left. Inside there were a key, a shopping list and three business cards with an email {2}. Some wallets contained a little money, some a lot, and some none at all.

What would you guess? Most people, including experts, thought that wallets with money {3} be kept more often. The opposite was true. In nearly every country the more money there was, the more often people wrote {4} the owner.

Why? The key tells us something. When the key was missing, fewer wallets came back, because a key matters only to the person who has lost it. It seems that people think of the stranger. They also don't want to look in the mirror and {5} a thief.""", [
 ("hurry|rush hour|speed|trouble to", "in a hurry: đang vội.", "I'm in a hurry.", ("rush hour: giờ cao điểm.", "Sai cụm.", "Sai cụm.")),
 ("address|letter from|number of|house", "email address: địa chỉ thư điện tử.", "an email address.", ("Sai cấu trúc.", "Sai cấu trúc.", "Không hợp nghĩa.")),
 ("would|will|can|must", "Tương lai trong quá khứ.", "thought that … would.", ("Chưa lùi thì.", "Chưa lùi thì.", "Sai nghĩa.")),
 ("to|for|at|from", "write to sb.", "wrote to the owner.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("see|look|watch at|hear", "see: nhìn thấy.", "look in the mirror and see a thief.", ("look at.", "Sai cấu trúc.", "Không hợp nghĩa.")),
], """• in a hurry. • email address. • would. • write to. • see.""",
"""Khi không ai nhìn, con người có trung thực không? Vài nhà khoa học muốn biết, nên họ “đánh mất” hơn mười bảy nghìn chiếc ví ở bốn mươi nước.

Một trợ lí vào ngân hàng, khách sạn hay bảo tàng rồi đưa ví cho người ở quầy. “Tôi nhặt được ngoài đường,” anh nói. “Tôi đang {1} vội. Anh giữ giúp nhé?” Rồi anh đi. Trong ví có một chìa khóa, danh sách mua sắm và ba danh thiếp có {2} địa chỉ thư điện tử. Có ví ít tiền, có ví nhiều, có ví không đồng nào.

Bạn đoán sao? Phần lớn mọi người, kể cả chuyên gia, nghĩ ví có tiền {3} sẽ hay bị giữ lại hơn. Sự thật ngược lại. Ở gần như mọi nước, ví càng nhiều tiền người ta càng hay viết {4} cho chủ ví.

Vì sao? Chiếc chìa khóa cho ta biết đôi điều. Khi không có chìa khóa, ít ví được trả hơn, vì chìa khóa chỉ quan trọng với người đánh mất. Có vẻ người ta nghĩ đến người lạ kia. Họ cũng không muốn soi gương mà {5} thấy một kẻ trộm.""")

reading = ("""Every December a hotel is built in Jukkasjärvi, a village in the north of Sweden, and every April it runs into the river.

It is made of ice and packed snow. The workers cut the ice from the River Torne in March, when it is thickest, and keep the blocks in a cold hall through the summer. In November artists arrive from all over the world. Each team gets one room and two weeks. One year there was a room like the inside of a whale. Another had a bed on an ice elephant's back. No room is ever repeated.

Guests sleep on reindeer skins in very warm sleeping bags. The temperature in the room is about five degrees below zero, which sounds terrible, but outside it may be minus thirty. “You don't wear a lot of clothes in the bag,” explains the receptionist. “You put tomorrow's socks in with you. That's the trick.” In the morning somebody wakes you with a cup of hot berry juice.

It all started by accident. In 1990 there was an exhibition of ice art in the village. One night all the ordinary rooms were full, and some visitors asked whether they might sleep in the exhibition hall. They woke up happy, and an idea was born.

I asked one of the artists whether it didn't hurt to see her work disappear. She was cutting a feather into the wall, and she didn't stop. “My mother is a cook,” she said. “Nobody asks her that.”""", [
 ask("When is the ice for the hotel taken from the river?", "In March|In November|In December|In April", "Đọc đoạn 2.", "The workers cut the ice from the River Torne in March.", ("Nghệ sĩ đến.", "Khách sạn được xây.", "Khách sạn tan."), "Băng được lấy khi nào? – Tháng Ba."),
 ask("What is special about the rooms?", "They are different every year.|They are all like whales.|They have warm beds with heaters.|They are made of wood.", "Đọc đoạn 2.", "No room is ever repeated.", ("Chỉ một phòng.", "Bài không nói vậy.", "Bằng băng và tuyết."), "Phòng có gì đặc biệt? – Mỗi năm một khác."),
 ask("Why should guests put their socks in the sleeping bag?", "To have warm socks in the morning|To make the bag softer|Because socks are often stolen|Because the floor is wet", "Suy luận.", "“You put tomorrow's socks in with you. That's the trick.”", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao để tất trong túi ngủ? – Sáng có tất ấm."),
 ask("Who were the first people to sleep in the ice?", "Visitors who couldn't find a room|Artists who were tired|Workers from the river|Reindeer farmers", "Đọc đoạn 4.", "all the ordinary rooms were full, and some visitors asked …", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Ai ngủ trong băng đầu tiên? – Khách không tìm được phòng."),
 ask("What does the artist mean by her answer?", "Beautiful things needn't last for ever.|She would rather be a cook.|She misses her mother.|She is hungry.", "Suy luận.", "Món ăn cũng hết ngay mà không ai thấy tiếc.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Nghệ sĩ có ý gì? – Cái đẹp không cần tồn tại mãi."),
], """Khách sạn băng: quy trình, mẹo, ý nghĩa.""",
"""Tháng Mười hai hằng năm một khách sạn được xây ở Jukkasjärvi, ngôi làng phía bắc Thụy Điển, và tháng Tư hằng năm nó chảy ra sông.

Nó làm bằng băng và tuyết nén. Thợ cắt băng từ sông Torne vào tháng Ba, khi băng dày nhất, rồi giữ các khối trong kho lạnh qua mùa hè. Tháng Mười một nghệ sĩ khắp thế giới đến. Mỗi nhóm một phòng và hai tuần. Có năm một phòng giống bụng cá voi. Phòng khác có giường trên lưng voi băng. Không phòng nào lặp lại.

Khách ngủ trên da tuần lộc trong túi ngủ rất ấm. Trong phòng khoảng âm năm độ, nghe thật kinh khủng, nhưng bên ngoài có thể âm ba mươi. “Trong túi đừng mặc nhiều quần áo,” cô lễ tân giải thích. “Hãy cho đôi tất ngày mai vào cùng. Mẹo là ở đó.” Buổi sáng có người đánh thức bạn bằng cốc nước quả mọng nóng.

Mọi chuyện bắt đầu tình cờ. Năm 1990 làng có triển lãm nghệ thuật băng. Một đêm mọi phòng thường đều kín, vài du khách hỏi có thể ngủ trong phòng triển lãm không. Sáng ra họ rất vui, và ý tưởng ra đời.

Tôi hỏi một nghệ sĩ có đau lòng khi thấy tác phẩm biến mất không. Chị đang khắc chiếc lông vũ lên tường và không dừng tay. “Mẹ tôi là đầu bếp,” chị nói. “Chẳng ai hỏi mẹ tôi câu đó.”""")

rws = (
 rw("Getting a good job doesn't interest him.", "He isn't", "interested in getting a good job", "be interested in V-ing.", "doesn't interest him → isn't interested in.", "Anh ấy không quan tâm đến việc có công việc tốt."),
 rw("“I'll come back tomorrow,” Vy said.", "Vy said that", "she would come back the {next|following} day || she would come back the day after", "Câu gián tiếp: will → would; tomorrow → the next day.", "→ would come back the next day.", "Vy nói ngày hôm sau sẽ quay lại."),
 rw("Do you own this motorbike?", "Does this motorbike", "belong to you", "belong to.", "own → belong to.", "Xe máy này của bạn à?"),
 rw("He couldn't afford to buy the car.", "The car was too", "expensive for him to buy || expensive for him", "too + adj + for sb + to V.", "couldn't afford → too expensive.", "Chiếc xe quá đắt với anh ấy."),
 rw("It is thought that the thief escaped through the window.", "The thief is", "thought to have escaped through the window", "be thought to have V3.", "escaped → to have escaped.", "Người ta cho rằng tên trộm thoát qua cửa sổ."),
 """• interested in V-ing. • would … the next day. • belong to. • too … for sb to V. • thought to have V3.""")

cues = (
 cu("The government / should / help / poor people / improve / their lives.", "The government should help poor people (to) improve their lives", "help sb (to) V.", "should help … improve.", "Chính phủ nên giúp người nghèo cải thiện cuộc sống."),
 cu("My cat / suppose / be / clever / but / it / be / afraid / mice.", "My cat is supposed to be clever, but it is afraid of mice", "be supposed to V; afraid of.", "is supposed to be … afraid of.", "Mèo nhà mình được cho là khôn, nhưng nó sợ chuột."),
 cu("How / old / you / be / when / you / learn / swim?", "How old were you when you {learnt|learned} to swim || How old were you when you {learnt|learned} how to swim", "Quá khứ đơn; learn to V.", "were you when you learnt to.", "Bạn học bơi năm mấy tuổi?"),
 cu("If / people / drive / more slowly, / there / be / fewer accidents.", "If people drove more slowly, there would be fewer accidents || If people drive more slowly, there will be fewer accidents", "Câu điều kiện.", "drove … would be.", "Nếu người ta lái chậm hơn, sẽ ít tai nạn hơn."),
 cu("He / spend / the whole evening / play / cards / his cousins.", "He spent the whole evening playing cards with his cousins", "spend time V-ing.", "spent … playing cards with.", "Cậu ấy chơi bài với anh em họ cả buổi tối."),
 """• help sb V. • be supposed to. • learn to V. • Câu điều kiện. • spend time V-ing.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
