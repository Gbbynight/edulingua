from kit7 import *

mcq = (
 mc(G, "Your bag is the same ___ mine. Don't mix them up!", "as|like|with|than", "the same as: giống như.", "the same as mine.", ("like không đi với the same.", "Sai giới từ.", "than đi với so sánh hơn."), "Túi của bạn giống túi của mình. Đừng nhầm nhé!"),
 mc(G, "How long have you ___ your best friend?", "known|knew|been knowing|know", "How long + have + S + V3.", "have you known.", ("knew là quá khứ đơn.", "know không dùng tiếp diễn.", "Cần V3."), "Bạn quen bạn thân bao lâu rồi?"),
 mc(G, "She failed the test because she didn't study ___ enough.", "hard|hardly|harder|hardest", "study hard: học chăm.", "didn't study hard enough.", ("hardly: hầu như không.", "enough đi với dạng nguyên.", "enough đi với dạng nguyên."), "Cô ấy trượt vì học chưa đủ chăm."),
 mc(G, "Most of the phones ___ in this shop come from Korea.", "sold|selling|sell|are sold", "V3 rút gọn mệnh đề quan hệ bị động.", "phones which are sold → sold.", ("Điện thoại được bán.", "Câu đã có động từ come.", "Câu đã có động từ come."), "Hầu hết điện thoại bán ở cửa hàng này đến từ Hàn Quốc."),
 mc(G, "Lan walks to school, but on rainy days her father ___ her there.", "takes|is taking|took|has taken", "Thói quen → hiện tại đơn.", "on rainy days → takes.", ("Không phải lúc này.", "Không phải quá khứ.", "Không dùng hoàn thành."), "Lan đi bộ đến trường, nhưng ngày mưa bố chở bạn ấy đi."),
 mc(V, "I'm ___ of heights, so I never go near the edge of a cliff.", "scared|tired|proud|fond", "scared of: sợ.", "never go near → sợ.", ("tired of: chán.", "proud of: tự hào.", "fond of: thích."), "Tôi sợ độ cao nên không bao giờ đến gần mép vách đá."),
 mc(G, "The new bridge is going to be ___ next spring.", "opened|to open|opening|opens", "be going to be + V3: bị động.", "Cầu được khánh thành.", ("Cần V3.", "Cần V3.", "Cần V3."), "Cây cầu mới sẽ được khánh thành mùa xuân tới."),
 mc(G, "I said to him that I ___ coffee, but he gave me coffee anyway.", "didn't like|not like|won't like|haven't liked", "said → lùi thì.", "don't like → didn't like.", ("Thiếu trợ động từ.", "Không hợp nghĩa.", "Không hợp thì."), "Tôi nói với anh ấy là không thích cà phê, nhưng anh vẫn đưa cà phê."),
 mc(V, "The hotel was full, so we had to ___ for another place to stay.", "look|see|watch|find", "look for: tìm.", "look for another place.", ("see: nhìn thấy.", "watch: xem.", "find không đi với for ở đây."), "Khách sạn kín phòng nên chúng tôi phải tìm chỗ khác."),
 mc(C, "“How often do you go to the dentist?” – “___”", "Twice a year.|For twenty minutes.|Last Monday.|With my mother.", "How often? hỏi mức độ thường xuyên.", "Twice a year.", ("Trả lời How long.", "Trả lời When.", "Trả lời With whom."), "“Bạn đi nha sĩ bao lâu một lần?” – “Hai lần một năm.”"),
 """• the same as. • How long have you known. • study hard. • phones sold. • scared of. • going to be V3. • said … didn't like. • look for. • How often?""")

verbs = (
 vb("I don't enjoy ___ (tell) what to do all the time.", "being told", "enjoy + being V3 (bị động).", "bị bảo phải làm gì → being told.", "Tôi không thích suốt ngày bị bảo phải làm gì."),
 vb("My cousin ___ (write) a book about sea birds since last year.", "has been writing || has written", "since → hiện tại hoàn thành (tiếp diễn).", "since last year → has been writing.", "Anh họ tôi viết cuốn sách về chim biển từ năm ngoái."),
 vb("If I have enough money, I ___ (buy) a new bicycle.", "will buy || 'll buy || am going to buy || can buy", "Điều kiện loại 1: will + V.", "have → will buy.", "Nếu đủ tiền, tôi sẽ mua xe đạp mới."),
 vb("The dog barked loudly when the postman ___ (come) to the gate.", "came", "Quá khứ đơn.", "barked → came.", "Con chó sủa to khi bác đưa thư đến cổng."),
 vb("Would you mind if I ___ (use) your computer?", "used", "Would you mind if + quá khứ đơn.", "Would → used.", "Mình dùng máy tính của bạn có được không?"),
 """• enjoy being V3. • has been writing since. • If loại 1. • came. • Would you mind if + quá khứ.""")

wfs = (
 fw("Her ___ of the machine was clear and simple. (DESCRIBE)", "description", "describe → description: sự mô tả.", "Her + danh từ + of.", "Lời mô tả chiếc máy của cô ấy rõ ràng và đơn giản.", ["description|dɪˈskrɪpʃn|sự mô tả"]),
 fw("The ___ of the ring has made my grandmother very sad. (LOSE)", "loss", "lose → loss: sự mất mát.", "The + danh từ + of.", "Việc mất chiếc nhẫn làm bà tôi rất buồn.", ["loss|lɒs|sự mất mát"]),
 fw("The two boys greeted each other in a ___ way. (FRIEND)", "friendly", "friend → friendly: thân thiện.", "a + tính từ + way.", "Hai cậu bé chào nhau thân thiện.", ["friendly|ˈfrendli|thân thiện"]),
 fw("This river is rich in many kinds of ___ fish. (TROPICS)", "tropical", "tropics → tropical: thuộc nhiệt đới.", "tính từ + fish.", "Con sông này có nhiều loài cá nhiệt đới.", ["tropical|ˈtrɒpɪkl|thuộc nhiệt đới"]),
 fw("There is a ___ bus to the airport every half hour. (REGULARLY)", "regular", "regularly → regular: đều đặn.", "a + tính từ + bus.", "Nửa tiếng có một chuyến xe buýt ra sân bay đều đặn.", ["regular|ˈreɡjələ(r)|đều đặn"]),
 """• describe → description. • lose → loss. • friendly. • tropical. • regular.""")

errors = (
 fix("Her brother speaks Chinese very [fluent].", "fluently", "speaks + trạng từ.", "fluent → fluently.", "Anh cô ấy nói tiếng Trung rất trôi chảy."),
 fix("Nobody [have] lived in that house for years.", "has", "Nobody + động từ số ít.", "have → has.", "Nhiều năm không ai sống trong ngôi nhà đó."),
 fix("She swims [as] a fish.", "like", "like + danh từ: giống như.", "as → like.", "Cô ấy bơi như cá."),
 fix("I've lost my umbrella. I must buy [other] one.", "another", "another + danh từ số ít.", "other one → another one.", "Tôi mất ô rồi. Phải mua cái khác."),
 fix("Yesterday was [more hot] than today.", "hotter", "hot → hotter.", "more hot → hotter.", "Hôm qua nóng hơn hôm nay."),
 """• speak fluently. • Nobody has. • like a fish. • another one. • hotter.""")

preps = (
 pp("Bobby started school ___ the age of six.", "at", "at the age of.", "at the age of six.", "Bobby bắt đầu đi học lúc sáu tuổi."),
 pp("This box is full. Can you put the toys ___ that one?", "in|into", "in/into: vào trong.", "put … in that one.", "Hộp này đầy rồi. Bạn bỏ đồ chơi vào hộp kia được không?"),
 pp("They have been waiting for the bus ___ half past six.", "since", "since + mốc.", "half past six → since.", "Họ đợi xe buýt từ sáu rưỡi."),
 pp("A tall man with a beard walked ___ to me and asked the time.", "up|over", "walk up to: tiến lại gần.", "walked up to me.", "Một người đàn ông cao có râu tiến lại hỏi giờ tôi."),
 pp("What is the English word ___ “chuồn chuồn”?", "for", "the word for: từ chỉ.", "the English word for.", "“Chuồn chuồn” tiếng Anh là gì?"),
 """• at the age of • put in • since + mốc • walk up to • the word for""")

cl = ("""Popcorn is one of the oldest snacks we know. In a cave in Mexico, scientists found small ears of corn that were more than five thousand years {1}. The people who lived there threw the corn into the fire and caught it when it jumped out.

Why does it jump? Inside every grain there is a tiny drop of water. When the grain gets hot, the water turns {2} steam and needs more room. At last the hard skin can {3} longer hold it, and pop! The soft white part comes out.

In the 1920s cinema owners in America did not want popcorn in their beautiful halls because it was noisy and {4} the carpets dirty. Then came hard times, and they discovered that people who had little money could still {5} a five-cent bag. Popcorn saved many cinemas from closing.""", [
 ("old|age|long|ago", "số tuổi + years old.", "five thousand years old.", ("Sai cụm.", "long chỉ độ dài.", "ago đi với quá khứ, không đi sau were … years ở đây.")),
 ("into|on|of|for", "turn into: biến thành.", "turns into steam.", ("turn on: bật.", "Sai giới từ.", "Sai giới từ.")),
 ("no|not|any|none", "no longer: không còn nữa.", "can no longer hold it.", ("Phải nói cannot … any longer.", "any longer cần not.", "none là đại từ.")),
 ("made|did|gave|let", "make sth + adj.", "made the carpets dirty.", ("Không dùng did.", "Không dùng gave.", "let + O + V.")),
 ("afford|offer|charge|cost", "afford: đủ tiền mua.", "could afford a five-cent bag.", ("offer: mời.", "charge: tính tiền.", "cost: có giá.")),
], """• years old. • turn into. • no longer. • make sth dirty. • afford.""",
"""Bỏng ngô là một trong những món ăn vặt lâu đời nhất ta biết. Trong một hang ở Mexico, các nhà khoa học tìm thấy những bắp ngô nhỏ hơn năm nghìn năm {1} tuổi. Người sống ở đó ném ngô vào lửa và bắt lấy khi nó nhảy ra.

Vì sao nó nhảy? Trong mỗi hạt có một giọt nước tí xíu. Khi hạt nóng lên, nước biến {2} thành hơi và cần nhiều chỗ hơn. Cuối cùng lớp vỏ cứng {3} không còn giữ được, và bốp! Phần trắng mềm bật ra.

Những năm 1920, chủ rạp phim ở Mỹ không muốn có bỏng ngô trong rạp đẹp của mình vì nó ồn và {4} làm bẩn thảm. Rồi thời buổi khó khăn đến, và họ phát hiện người ít tiền vẫn {5} đủ tiền mua một túi giá năm xu. Bỏng ngô đã cứu nhiều rạp khỏi đóng cửa.""")

reading = ("""The night train from Hanoi to Lao Cai was almost empty. Nam had a bed by the window, and his mother was asleep above him. Under the other window sat an old woman with a basket on her knees. From time to time the basket moved.

“Is that a cat?” asked Nam. The woman put a finger on her lips and lifted the lid a little. Two round yellow eyes looked at him. It was a baby owl. “It fell out of a tree in the city,” she whispered. “Somebody was selling it at the market. I'm taking it home to the forest.”

“Did you buy it?” Nam asked. “I gave my gold earrings for it,” she said. “They were heavy, and I'm too old for gold.”

They talked until midnight. She told him how owls can turn their heads almost all the way round, and how they fly without a sound. When Nam woke up, it was light. The train was standing in a small station, and the bed opposite was empty. On his blanket lay one soft brown feather.

He never saw the woman again. But whenever he hears an owl at night, he opens the window to listen.""", [
 ask("What was in the basket?", "A young bird|A cat|Some fruit|A pair of earrings", "Tìm baby owl ở đoạn 2.", "It was a baby owl.", ("Nam đoán là mèo.", "Bài không nói vậy.", "Bà đã đổi hoa tai lấy cú."), "Trong giỏ có gì? – Một con chim non."),
 ask("Where was the old woman taking the owl?", "To the place where it could live freely|To a market in the city|To her grandson|To an animal doctor", "Tìm taking it home to the forest.", "home to the forest.", ("Bà mua nó ở chợ.", "Bài không nói vậy.", "Bài không nói vậy."), "Bà cụ đưa con cú đi đâu? – Về nơi nó sống tự do."),
 ask("How did she pay for the owl?", "With her jewellery|With money from Nam's mother|With a basket|With a train ticket", "Tìm gold earrings.", "I gave my gold earrings for it.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Bà trả giá con cú bằng gì? – Bằng đồ trang sức."),
 ask("What did Nam learn about owls?", "They fly very quietly.|They sleep at night.|They live in cities.|They have brown eyes.", "Tìm without a sound ở đoạn 4.", "they fly without a sound.", ("Bài không nói vậy.", "Bài không nói vậy.", "Mắt cú màu vàng."), "Nam biết thêm gì về cú? – Chúng bay rất êm."),
 ask("Why does Nam open the window when he hears an owl?", "He remembers the night on the train.|He is afraid of the dark.|He wants to catch it.|He cannot sleep.", "Suy luận từ cả bài.", "Tiếng cú gợi nhớ bà cụ và con cú trên tàu.", ("Bài không nói vậy.", "Bạn ấy chỉ muốn lắng nghe.", "Bài không nói vậy."), "Vì sao Nam mở cửa sổ khi nghe tiếng cú? – Bạn ấy nhớ đêm trên tàu."),
], """Câu chuyện về cuộc gặp gỡ trên chuyến tàu đêm.""",
"""Chuyến tàu đêm từ Hà Nội đi Lào Cai gần như vắng tanh. Nam nằm giường cạnh cửa sổ, mẹ ngủ ở giường trên. Bên cửa sổ kia, một bà cụ ngồi với chiếc giỏ trên đầu gối. Thỉnh thoảng chiếc giỏ lại động đậy.

“Con mèo ạ?” Nam hỏi. Bà đặt ngón tay lên môi và hé nắp. Hai con mắt tròn màu vàng nhìn Nam. Đó là một con cú non. “Nó rơi từ trên cây ở thành phố,” bà thì thầm. “Có người bán nó ở chợ. Bà đưa nó về rừng.”

“Bà mua nó ạ?” Nam hỏi. “Bà đổi đôi hoa tai vàng,” bà nói. “Chúng nặng, mà bà già rồi, đeo vàng làm gì.”

Hai bà cháu nói chuyện đến nửa đêm. Bà kể cú có thể quay đầu gần trọn một vòng, và bay không một tiếng động. Khi Nam thức dậy, trời đã sáng. Tàu đang dừng ở một ga nhỏ, và giường đối diện trống không. Trên chăn của Nam có một chiếc lông nâu mềm.

Nam không bao giờ gặp lại bà. Nhưng mỗi khi nghe tiếng cú trong đêm, bạn ấy lại mở cửa sổ lắng nghe.""")

rws = (
 rw("The last time I rode a bicycle was in 2022.", "I haven't", "ridden a bicycle since 2022", "The last time … was in = haven't V3 since.", "in 2022 → since 2022.", "Từ năm 2022 tôi chưa đi xe đạp."),
 rw("They are going to plant flowers along this street.", "Flowers", "are going to be planted along this street", "Bị động của be going to.", "→ are going to be planted.", "Hoa sẽ được trồng dọc con phố này."),
 rw("“I can't find my keys,” Dad said.", "Dad said that he", "{couldn't|could not} find his keys", "Gián tiếp: can't → couldn't; my → his.", "→ couldn't find his keys.", "Bố nói không tìm thấy chìa khóa."),
 rw("“Do you like coffee?” I asked Mr. Lee.", "I asked Mr. Lee", "{if|whether} he liked coffee", "Gián tiếp: if/whether + S + V lùi thì.", "Do you like → if he liked.", "Tôi hỏi ông Lee có thích cà phê không."),
 rw("The suitcase was very heavy. Nobody could lift it.", "The suitcase was so", "heavy that nobody could lift it", "so + adj + that.", "Nối hai câu bằng so … that.", "Chiếc va-li nặng đến mức không ai nhấc nổi."),
 """• haven't V3 since. • are going to be V3. • said he couldn't. • asked if he liked. • so … that nobody could.""")

cues = (
 cu("It / dangerous / walk / alone / the forest / night.", "It is dangerous to walk alone in the forest at night", "It is + adj + to V; at night.", "dangerous to walk alone in.", "Đi bộ một mình trong rừng ban đêm rất nguy hiểm."),
 cu("The children / eat / dinner / when / the lights / go out.", "The children were eating dinner when the lights went out", "Quá khứ tiếp diễn + when + quá khứ đơn.", "were eating when … went out.", "Bọn trẻ đang ăn tối thì mất điện."),
 cu("My father / use / take / me / the zoo / Sundays.", "My father used to take me to the zoo on Sundays", "used to V; on Sundays.", "used to take me to.", "Bố tôi từng đưa tôi đi sở thú vào các Chủ nhật."),
 cu("She / learn / English / five years / and / speak / it / well.", "She {has learned|has learnt|has been learning} English for five years and speaks it well || She {has learned|has learnt|has been learning} English for five years and she speaks it well", "for + khoảng thời gian → hoàn thành.", "has learned … and speaks.", "Cô ấy học tiếng Anh năm năm và nói tốt."),
 cu("You / can / borrow / two books / a time / the library.", "You can borrow two books at a time from the library", "at a time: mỗi lần; borrow from.", "at a time from.", "Mỗi lần bạn được mượn hai cuốn sách ở thư viện."),
 """• It is dangerous to V. • were eating when. • used to V. • has learned for. • at a time.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
