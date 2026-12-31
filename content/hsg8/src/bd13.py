from kit8 import *

mcq = (
 mc(G, "My dad doesn't mind ___ me up from school every day.", "picking|pick|to pick|picked", "mind + V-ing.", "doesn't mind picking.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Bố không ngại đón tôi ở trường mỗi ngày."),
 mc(G, "Using phones at night can have a harmful effect ___ your eyes.", "on|to|with|for", "effect on: ảnh hưởng đến.", "effect + on.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Dùng điện thoại ban đêm có thể gây hại cho mắt."),
 mc(V, "People in my village are very ___. They always offer visitors a cup of tea.", "hospitable|hostile|vast|inconvenient", "hospitable: hiếu khách.", "Mời khách uống trà → hiếu khách.", ("hostile: thù địch.", "vast: rộng lớn.", "inconvenient: bất tiện."), "Người làng tôi rất hiếu khách. Họ luôn mời khách chén trà."),
 mc(V, "The Tay are one of the largest ethnic ___ in Viet Nam.", "minorities|majorities|cultures|customs", "ethnic minority: dân tộc thiểu số.", "The Tay → ethnic minorities.", ("majority: đa số.", "culture: văn hóa.", "custom: phong tục."), "Người Tày là một trong những dân tộc thiểu số đông nhất Việt Nam."),
 mc(G, "The birds in the forest sing ___ than those in cages.", "more happily|happier|happily|more happy", "Trạng từ dài: more + adv + than.", "sing + more happily.", ("happier là tính từ.", "Thiếu more.", "Cần trạng từ."), "Chim trong rừng hót vui hơn chim trong lồng."),
 mc(G, "I don't have a bike. I wish I ___ one.", "had|have|will have|have had", "wish + quá khứ đơn: ước ở hiện tại.", "wish I had.", ("Sau wish phải lùi thì.", "Không dùng will.", "Sai thì."), "Mình không có xe đạp. Ước gì mình có một chiếc."),
 mc(V, "My uncle is a ___. He writes songs for children.", "composer|conductor|carpenter|cashier", "composer: nhạc sĩ sáng tác.", "writes songs → composer.", ("conductor: nhạc trưởng, người soát vé.", "carpenter: thợ mộc.", "cashier: thu ngân."), "Chú tôi là nhạc sĩ. Chú viết bài hát cho thiếu nhi."),
 mc(G, "If I ___ it was a fancy party, I wouldn't have worn my old jeans.", "had known|knew|have known|would know", "Điều kiện loại 3: If + had V3.", "wouldn't have worn → had known.", ("Loại 2.", "Sai thì.", "Không dùng would sau if."), "Nếu biết là tiệc sang trọng, tôi đã không mặc quần bò cũ."),
 mc(G, "If you take the morning flight, you ___ change planes.", "won't have to|hadn't to|wouldn't have to|don't had to", "Điều kiện loại 1: will.", "take → won't have to.", ("Sai cấu trúc.", "Dùng cho loại 2.", "Sai dạng."), "Nếu đi chuyến sáng, bạn sẽ không phải đổi máy bay."),
 mc(C, "“Do you fancy a game of chess?” – “___”", "I'd love one.|I'm a chess player.|Yes, I am.|No, I'm not.", "Nhận lời mời: I'd love one.", "Do you fancy …? = Bạn có muốn …?", ("Không trả lời lời mời.", "Sai trợ động từ.", "Sai trợ động từ."), "“Chơi một ván cờ không?” – “Thích chứ.”"),
 """• mind V-ing. • effect on. • hospitable. • ethnic minority. • more happily. • wish + quá khứ. • composer. • Điều kiện loại 1, 3.""")

verbs = (
 vb("Mai enjoys ___ (make) bracelets out of old buttons.", "making", "enjoy + V-ing.", "enjoys making.", "Mai thích làm vòng tay từ cúc áo cũ."),
 vb("___ you ever ___ (ride) a buffalo?".replace("___ you ever", "Have you ever"), "ridden", "Have you ever + V3?", "ride – rode – ridden.", "Bạn đã bao giờ cưỡi trâu chưa?"),
 vb("The children used to ___ (walk) five kilometres to school.", "walk", "used to + V.", "used to walk.", "Bọn trẻ từng đi bộ năm cây số đến trường."),
 vb("The school ___ (build) in 1998 by the villagers.", "was built", "Bị động quá khứ đơn.", "in 1998 → was built.", "Ngôi trường được dân làng xây năm 1998."),
 vb("My cousin is really into ___ (skateboard) at the moment.", "skateboarding", "be into + V-ing: mê.", "into → skateboarding.", "Dạo này em họ tôi mê trượt ván."),
 """• enjoy V-ing. • Have you ever V3. • used to V. • was built. • be into V-ing.""")

wfs = (
 fw("The countryside is quiet and ___. (PEACE)", "peaceful", "peace → peaceful: yên bình.", "quiet and + tính từ.", "Nông thôn yên tĩnh và thanh bình.", ["peaceful|ˈpiːsfl|yên bình"]),
 fw("Buffaloes are ___ to farmers because they pull the plough. (HELP)", "helpful", "help → helpful: có ích.", "are + tính từ.", "Trâu có ích cho nông dân vì kéo cày.", ["helpful|ˈhelpfl|có ích"]),
 fw("There are fifty-three ethnic ___ in Viet Nam. (MINOR)", "minorities", "minor → minority; số nhiều minorities.", "fifty-three + danh từ số nhiều.", "Việt Nam có năm mươi ba dân tộc thiểu số.", ["minority|maɪˈnɒrəti|thiểu số"]),
 fw("The dancers wore ___ costumes. (COLOUR)", "colourful|colorful", "colour → colourful: sặc sỡ.", "Tính từ trước costumes.", "Các vũ công mặc trang phục sặc sỡ.", ["colourful|ˈkʌləfl|nhiều màu sắc"]),
 fw("What is your favourite leisure ___? (ACTIVE)", "activity", "active → activity: hoạt động.", "leisure + danh từ.", "Hoạt động giải trí bạn yêu thích là gì?", ["activity|ækˈtɪvəti|hoạt động"]),
 """• peaceful. • helpful. • minority. • colourful. • activity.""")

errors = (
 fix("My village is [more quieter] than yours.", "quieter|more quiet|much quieter", "Không dùng more với dạng -er.", "more quieter → quieter.", "Làng tôi yên tĩnh hơn làng bạn."),
 fix("The white dress is not as expensive [than] the black one.", "as", "not as … as.", "than → as.", "Váy trắng không đắt bằng váy đen."),
 fix("They hate [see] their son texting all the time.", "seeing|to see", "hate + V-ing/to V.", "see → seeing.", "Họ ghét thấy con trai nhắn tin suốt."),
 fix("Thu is the [more] intelligent student in our group.", "most", "the most + tính từ dài.", "more → most.", "Thu là học sinh thông minh nhất nhóm."),
 fix("English, [who] is an international language, is taught in every school.", "which", "which chỉ vật.", "who → which.", "Tiếng Anh, một ngôn ngữ quốc tế, được dạy ở mọi trường."),
 """• quieter. • not as … as. • hate V-ing. • the most. • which chỉ vật.""")

preps = (
 pp("On summer nights we lie on the grass and look ___ at the stars.", "up", "look up at: ngước nhìn.", "stars → look up.", "Đêm hè chúng tôi nằm trên cỏ ngước nhìn sao."),
 pp("My little brother is fond ___ feeding the ducks.", "of", "fond of + V-ing.", "fond + of.", "Em trai tôi thích cho vịt ăn."),
 pp("They usually wear T-shirts ___ hot days.", "on|during", "on + ngày cụ thể.", "on hot days.", "Những ngày nóng họ thường mặc áo phông."),
 pp("I got lost because I was looking ___ my phone, not at the road.", "at", "look at.", "looking at my phone.", "Mình lạc vì mải nhìn điện thoại, không nhìn đường."),
 pp("Farmers here are busy ___ the harvest in June.", "with|during", "busy with: bận rộn với.", "busy + with.", "Nông dân ở đây bận gặt vào tháng Sáu."),
 """• look up at. • fond of. • on hot days. • look at. • busy with.""")

cl = ("""Pham Thi Dung is thirteen and lives in a Hmong village in Ha Giang. Last year her family moved to a new house, but Dung did not take part {1} the move – she was at boarding school, forty kilometres away.

She comes home only once {2} month. The bus stops at the bottom of the mountain, and then she has to walk for two hours. She doesn't mind, because there is always something to {3}: horses, corn drying on the walls, children with babies on their backs.

At home nobody asks about her marks first. Her grandmother gives her hot corn soup and {4} her all the news about the animals. In the evening Dung teaches her grandmother to read. They began {5} the word “horse”, because the old woman wanted to write the name of the one she loved most.""", [
 ("in", "take part in: tham gia.", "take part in the move."),
 ("a|each|every|per", "once a month: mỗi tháng một lần.", "once a month."),
 ("see|watch|enjoy|admire", "something to see.", "horses, corn … → see."),
 ("tells", "tell sb about.", "Chủ ngữ số ít → tells her about."),
 ("with", "begin with: bắt đầu bằng.", "began with the word."),
], """• take part in. • once a month. • something to see. • tell sb about. • begin with.""",
"""Phạm Thị Dung mười ba tuổi, sống ở bản người Mông tại Hà Giang. Năm ngoái gia đình em chuyển sang nhà mới, nhưng Dung không {1} tham gia chuyển nhà – em ở trường nội trú cách đó bốn mươi cây số.

Em chỉ về nhà một lần {2} mỗi tháng. Xe buýt dừng ở chân núi, rồi em phải đi bộ hai tiếng. Em không ngại, vì lúc nào cũng có gì đó để {3} ngắm: ngựa, ngô phơi trên tường, những đứa trẻ địu em bé trên lưng.

Ở nhà không ai hỏi điểm số trước tiên. Bà cho em bát cháo ngô nóng và {4} kể cho em nghe về đàn gia súc. Buổi tối Dung dạy bà đọc chữ. Hai bà cháu bắt đầu {5} bằng từ “ngựa”, vì bà muốn viết tên con ngựa bà yêu nhất.""")
cl = (cl[0].replace("Pham Thi Dung is thirteen", "Vang Thi Mai is thirteen").replace("Dung", "Mai"), *cl[1:3], cl[3].replace("Phạm Thị Dung", "Vàng Thị Mai").replace("Dung", "Mai"))

reading = ("""Hello! I'm Duy. Last month I moved from Ho Chi Minh City to my grandparents' village in Dong Thap, because my parents have started a fish farm here. My friends in the city keep asking me the same question: “Aren't you bored?”

The answer was yes – for exactly one week. There was no cinema, no swimming pool, and the internet disappeared every time it rained. I sat on the steps and counted chickens. There were nineteen.

Then the boy next door, Phat, asked me if I could catch fish with my hands. I couldn't. I fell into the pond three times, and he laughed so much that he fell in, too. The next day he showed me how to make a kite from newspaper, and I helped him with his English homework.

Now I know the names of birds that I had never even noticed before. I can tell when it is going to rain by looking at the ants. I still miss my old friends, and I miss ice cream at midnight. But in the city I lived on the fifteenth floor for six years, and I never learned the name of the boy next door.

By the way, there are eighteen chickens now. Phat's dog says sorry.""", [
 ask("Why did Duy move to the village?", "Because of his parents' work|Because of his school|Because he was ill|Because he loves kites", "Đọc đoạn 1.", "my parents have started a fish farm here.", ("Bài không nói vậy.", "Bài không nói vậy.", "Cậu học làm diều sau khi chuyển về."), "Vì sao Duy chuyển về quê? – Vì công việc của bố mẹ."),
 ask("How did Duy feel in the first week?", "Bored|Excited|Angry|Frightened", "Đọc đoạn 2.", "The answer was yes – for exactly one week.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Tuần đầu Duy thấy thế nào? – Chán."),
 ask("What did Duy do for Phat?", "He helped him with English.|He taught him to swim.|He gave him a chicken.|He made him a kite.", "Đọc cuối đoạn 3.", "I helped him with his English homework.", ("Bài không nói vậy.", "Bài không nói vậy.", "Phát dạy Duy làm diều."), "Duy giúp gì cho Phát? – Bài tập tiếng Anh."),
 ask("What does Duy say about living in the city?", "He didn't know his neighbours.|He hated his old friends.|He lived near a pond.|He saw many birds.", "Đọc cuối đoạn 4.", "I never learned the name of the boy next door.", ("I still miss my old friends.", "Ao ở quê.", "Cậu chỉ để ý chim khi về quê."), "Duy nói gì về cuộc sống thành phố? – Không quen hàng xóm."),
 ask("What probably happened to one of the chickens?", "Phat's dog killed it.|Duy ate it.|It flew to the city.|It fell into the pond.", "Suy luận từ hai câu cuối.", "Mười chín con còn mười tám; “Phat's dog says sorry”.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Chuyện gì có lẽ đã xảy ra với một con gà? – Bị chó của Phát cắn."),
], """Chuyển về quê: cảm xúc thay đổi theo thời gian; chú ý câu đùa ở cuối.""",
"""Xin chào! Mình là Duy. Tháng trước mình chuyển từ Thành phố Hồ Chí Minh về làng của ông bà ở Đồng Tháp, vì bố mẹ mình bắt đầu nuôi cá ở đây. Bạn bè thành phố cứ hỏi mình một câu: “Cậu không chán à?”

Câu trả lời là có – đúng một tuần. Không rạp chiếu phim, không bể bơi, và mạng mất mỗi khi trời mưa. Mình ngồi ở bậc thềm đếm gà. Có mười chín con.

Rồi cậu bạn hàng xóm, Phát, hỏi mình có biết bắt cá bằng tay không. Mình không biết. Mình ngã xuống ao ba lần, và cậu ấy cười đến nỗi cũng ngã theo. Hôm sau cậu ấy chỉ mình làm diều bằng giấy báo, còn mình giúp cậu làm bài tập tiếng Anh.

Giờ mình biết tên những loài chim trước đây mình còn chẳng để ý. Mình biết khi nào trời sắp mưa nhờ nhìn đàn kiến. Mình vẫn nhớ bạn cũ, và nhớ kem lúc nửa đêm. Nhưng ở thành phố mình sống trên tầng mười lăm sáu năm mà chẳng bao giờ biết tên cậu bạn sát vách.

À, giờ còn mười tám con gà. Chó của Phát gửi lời xin lỗi.""")

rws = (
 rw("My house is smaller than your house.", "Your house is", "{bigger|larger} than {my house|mine} || not {as|so} small as {my house|mine}", "So sánh hơn trái nghĩa.", "smaller → bigger.", "Nhà bạn to hơn nhà mình."),
 rw("I am keen on listening to folk music.", "I am fond", "of listening to folk music", "keen on = fond of + V-ing.", "keen on → fond of.", "Tôi thích nghe nhạc dân ca."),
 rw("The black shoes cost more than the brown shoes.", "The brown shoes", "are cheaper than the black {shoes|ones} || {are not|aren't} as expensive as the black {shoes|ones} || cost less than the black {shoes|ones} || {don't|do not} cost as much as the black {shoes|ones} || are less expensive than the black {shoes|ones}", "cost more ↔ cheaper.", "→ are cheaper than.", "Đôi giày nâu rẻ hơn đôi đen."),
 rw("What a pity we don't have a garden!", "We wish", "we had a garden", "wish + quá khứ đơn.", "don't have → had.", "Ước gì chúng tôi có một khu vườn."),
 rw("People here have grown rice for hundreds of years.", "Rice", "has been grown here for hundreds of years || has been grown for hundreds of years here || has been grown by people here for hundreds of years", "Bị động hiện tại hoàn thành.", "have grown → has been grown.", "Lúa đã được trồng ở đây hàng trăm năm."),
 """• bigger than. • fond of. • cheaper than. • wish + quá khứ. • has been grown.""")

cues = (
 cu("My sister / adore / spend / time / her grandparents / the countryside.", "My sister {adores|adored} spending time with her grandparents in the countryside", "adore + V-ing.", "adores spending time with.", "Em tôi rất thích ở bên ông bà ở quê."),
 cu("The air / the countryside / be / much / fresh / than / that / the city.", "The air in the countryside is much fresher than that in the city", "much + so sánh hơn; that thay cho the air.", "much fresher than that in.", "Không khí ở nông thôn trong lành hơn nhiều so với ở thành phố."),
 cu("What / your cousins / usually / do / their free time?", "What do your cousins usually do in their free time", "in one's free time.", "do your cousins usually do in.", "Các em họ bạn thường làm gì lúc rảnh?"),
 cu("Playing / sports / help / us / make / new friends.", "Playing sports helps us {to make|make} new friends || Playing sports can help us {to make|make} new friends", "V-ing chủ ngữ số ít; help sb (to) V.", "Playing … helps us make.", "Chơi thể thao giúp chúng ta có thêm bạn mới."),
 cu("The ethnic people / this village / make / beautiful cloth / hand.", "The ethnic people in this village make beautiful cloth by hand || The ethnic people of this village make beautiful cloth by hand", "by hand: bằng tay.", "make … by hand.", "Người dân tộc ở bản này dệt vải đẹp bằng tay."),
 """• adore V-ing. • much fresher than that in. • in your free time. • V-ing helps. • by hand.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
