from kit7 import *

mcq = (
 mc(G, "My brother asked me ___ I had seen his football boots.", "if|that|what|which", "ask + if/whether: hỏi có … không.", "asked me if I had seen.", ("asked không đi với that ở câu hỏi.", "what cần thiếu tân ngữ.", "which cần danh từ."), "Anh tôi hỏi tôi có thấy đôi giày đá bóng của anh không."),
 mc(G, "There aren't ___ eggs left. I'll buy a dozen on my way home.", "any|some|much|a little", "any trong câu phủ định.", "aren't any eggs.", ("some dùng câu khẳng định.", "much + không đếm được.", "a little + không đếm được."), "Không còn quả trứng nào. Trên đường về mình sẽ mua một tá."),
 mc(V, "The bus was so ___ that we had to stand all the way.", "crowded|empty|quick|punctual", "crowded: đông đúc.", "Phải đứng → đông.", ("empty: trống, trái nghĩa.", "quick: nhanh.", "punctual: đúng giờ."), "Xe buýt đông đến mức chúng tôi phải đứng suốt dọc đường."),
 mc(G, "My uncle prefers fishing ___ watching television.", "to|than|from|with", "prefer V-ing to V-ing.", "prefers fishing to watching.", ("than đi với rather/so sánh hơn.", "Sai giới từ.", "Sai giới từ."), "Chú tôi thích câu cá hơn xem ti-vi."),
 mc(G, "Look at those dark clouds! It ___ any minute.", "is going to rain|rains|rained|has rained", "be going to: dự đoán có dấu hiệu.", "dark clouds → is going to rain.", ("Hiện tại đơn chỉ thói quen.", "Không phải quá khứ.", "Mưa chưa xảy ra."), "Nhìn đám mây đen kìa! Trời sắp mưa đến nơi."),
 mc(G, "Neither of the two answers ___ correct, so I had to try again.", "was|were being|have|have been", "Neither of + N số nhiều + động từ số ít.", "Neither → was.", ("Cần động từ số ít.", "Sai nghĩa và sai số.", "Cần động từ số ít."), "Cả hai đáp án đều không đúng nên tôi phải thử lại."),
 mc(V, "My aunt ___ twins last week: a boy and a girl.", "gave birth to|took part in|brought up|looked like", "give birth to: sinh con.", "sinh đôi tuần trước.", ("take part in: tham gia.", "bring up: nuôi nấng (thời gian dài).", "look like: trông giống."), "Tuần trước dì tôi sinh đôi: một trai một gái."),
 mc(G, "It's such ___ that we should go for a walk.", "nice weather|a nice weather|nice a weather|the nice weather", "such + adj + N không đếm được (không a).", "weather không đếm được.", ("weather không dùng a.", "Sai trật tự.", "such không đi với the."), "Thời tiết đẹp thế này chúng ta nên đi dạo."),
 mc(G, "Neil Armstrong was the first man ___ on the moon.", "to walk|walk|walked|who walk", "the first + N + to V.", "the first man to walk.", ("Thiếu to.", "Thiếu who.", "Sai thì."), "Neil Armstrong là người đầu tiên đi trên mặt trăng."),
 mc(C, "“How do you feel today, Grandma?” – “___”", "Much better, thank you.|I feel it's Tuesday.|How do you do?|I'm eighty.", "Hỏi sức khỏe → đáp tình trạng.", "Much better, thank you.", ("Trả lời ngày tháng.", "Lời chào lần đầu gặp.", "Trả lời tuổi."), "“Hôm nay bà thấy thế nào ạ?” – “Đỡ nhiều rồi, cảm ơn cháu.”"),
 """• asked if. • not any. • crowded. • prefer V-ing to V-ing. • be going to: có dấu hiệu. • Neither of + số ít. • give birth to. • such nice weather. • the first to V.""")

verbs = (
 vb("I'm sorry I'm late. ___ you ___ (wait) long?", "Have … been waiting || have, been waiting || Have you been waiting || Have … waited || have, waited", "Hiện tại hoàn thành tiếp diễn: việc kéo dài đến nay.", "waiting long → Have you been waiting.", "Xin lỗi mình đến muộn. Bạn đợi lâu chưa?"),
 vb("Water ___ (freeze) at zero degrees Celsius.", "freezes", "Sự thật → hiện tại đơn.", "Water → freezes.", "Nước đóng băng ở không độ C."),
 vb("The thief ran away when he ___ (hear) the dog.", "heard", "Quá khứ đơn: hear – heard.", "ran away → heard.", "Tên trộm bỏ chạy khi nghe tiếng chó."),
 vb("My parents don't let me ___ (stay) up late on school nights.", "stay", "let sb + V.", "let me → stay.", "Bố mẹ không cho tôi thức khuya vào những tối hôm sau đi học."),
 vb("All the tickets ___ (sell) before we got to the cinema.", "had been sold || were sold", "before + quá khứ đơn → quá khứ hoàn thành bị động.", "before we got → had been sold.", "Vé đã bán hết trước khi chúng tôi đến rạp."),
 """• Have you been waiting. • Sự thật → hiện tại đơn. • hear – heard. • let sb V. • had been sold.""")

wfs = (
 fw("Read the ___ on the packet before you cook the noodles. (INSTRUCT)", "instructions", "instruct → instructions: chỉ dẫn.", "the + danh từ.", "Hãy đọc hướng dẫn trên gói trước khi nấu mì.", ["instruction|ɪnˈstrʌkʃn|chỉ dẫn"]),
 fw("This plant is ___. Don't let the baby touch it! (POISON)", "poisonous", "poison → poisonous: có độc.", "is + tính từ.", "Cây này có độc. Đừng để em bé chạm vào!", ["poisonous|ˈpɔɪzənəs|có độc"]),
 fw("There is a big ___ between the two brothers. (DIFFER)", "difference", "differ → difference: sự khác biệt.", "a big + danh từ.", "Hai anh em có khác biệt lớn.", ["difference|ˈdɪfrəns|sự khác biệt"]),
 fw("The weather is very ___ in spring, so take an umbrella. (CHANGE)", "changeable", "change → changeable: hay thay đổi.", "very + tính từ.", "Thời tiết mùa xuân hay thay đổi, nên hãy mang ô.", ["changeable|ˈtʃeɪndʒəbl|hay thay đổi"]),
 fw("You have to make a ___ between the red bag and the blue one. (CHOOSE)", "choice", "choose → choice: sự lựa chọn.", "make a + danh từ.", "Bạn phải chọn giữa túi đỏ và túi xanh.", ["choice|tʃɔɪs|sự lựa chọn"]),
 """• instruct → instructions. • poisonous. • differ → difference. • changeable. • choose → choice.""")

errors = (
 fix("I have two brothers. One is a pilot and [another] is a teacher.", "the other", "one … the other: trong hai.", "Có hai người → the other.", "Tôi có hai anh trai. Một người là phi công, người kia là giáo viên."),
 fix("We have [less] lessons on Saturday than on Monday.", "fewer", "fewer + danh từ đếm được.", "lessons → fewer.", "Thứ Bảy chúng tôi có ít tiết hơn thứ Hai."),
 fix("The teacher made us [to write] the poem ten times.", "write", "make sb + V.", "made us → write.", "Thầy bắt chúng tôi chép bài thơ mười lần."),
 fix("I [am living] here since I was born.", "have lived|have been living|'ve lived|'ve been living", "since → hiện tại hoàn thành.", "since I was born → have lived.", "Tôi sống ở đây từ khi sinh ra."),
 fix("She sings [beautiful] and dances well.", "beautifully", "sing + trạng từ.", "beautiful → beautifully.", "Cô ấy hát hay và múa giỏi."),
 """• one … the other. • fewer lessons. • make sb V. • have lived since. • sing beautifully.""")

preps = (
 pp("The cat jumped ___ the wall and ran into our garden.", "over|off|from", "over: qua.", "jumped over the wall.", "Con mèo nhảy qua tường rồi chạy vào vườn nhà tôi."),
 pp("My name is ___ the top of the list.", "at", "at the top of.", "at the top of the list.", "Tên tôi ở đầu danh sách."),
 pp("Mr. Son is responsible ___ the school garden.", "for", "responsible for: chịu trách nhiệm.", "responsible + for.", "Thầy Sơn phụ trách khu vườn trường."),
 pp("The baby has been asleep ___ two hours.", "for|over", "for + khoảng thời gian.", "two hours → for.", "Em bé ngủ được hai tiếng rồi."),
 pp("Could you turn the music ___, please? I can't hear you on the phone.", "down|off", "turn down: vặn nhỏ.", "Không nghe được → turn down.", "Bạn vặn nhỏ nhạc được không? Mình không nghe thấy bạn qua điện thoại."),
 """• over the wall • at the top of • responsible for • for + khoảng thời gian • turn down""")

cl = ("""Camels are often called the ships of the desert, and it is easy to understand why. They can walk for more than a week {1} drinking. When they do find water, they can drink a hundred litres in about ten minutes.

Many people think that the hump is full {2} water. In fact, it is made of fat, which the animal uses when there is nothing to eat. As the fat is used up, the hump becomes soft and falls to one side.

The camel's body is perfect for its home. It can close its nose {3} keep out the sand, and it has two rows of long eyelashes. Its wide feet do not sink into the ground. Its thick coat looks too warm, but it {4} the animal from the hot sun.

Camels are not always friendly. If they are angry, they throw the food in their stomachs at the person who has annoyed them, so it is {5} to be polite!""", [
 ("without|before|instead|unless", "without + V-ing: mà không.", "walk without drinking.", ("before không hợp nghĩa.", "Cần instead of.", "unless + mệnh đề.")),
 ("of|with|by|in", "full of: đầy.", "full of water.", ("filled with.", "Sai giới từ.", "Sai giới từ.")),
 ("to|for|by|that", "to V chỉ mục đích.", "to keep out the sand.", ("for + V-ing/N.", "by + V-ing.", "that cần mệnh đề.")),
 ("protects|protest|prevents|provides", "protect sb from sth: bảo vệ khỏi.", "protects the animal from the hot sun.", ("protest: phản đối.", "prevent sb from + V-ing.", "provide: cung cấp.")),
 ("better|well|worse|rather", "it is better to V.", "it is better to be polite.", ("well là trạng từ.", "worse: tệ hơn, trái nghĩa.", "rather không hợp ở đây.")),
], """• without V-ing. • full of. • to V: mục đích. • protect from. • it is better to V.""",
"""Lạc đà thường được gọi là con tàu của sa mạc, và dễ hiểu vì sao. Chúng có thể đi hơn một tuần {1} mà không uống nước. Khi tìm được nước, chúng có thể uống một trăm lít trong khoảng mười phút.

Nhiều người nghĩ cái bướu {2} chứa đầy nước. Thật ra nó làm bằng mỡ, để con vật dùng khi không có gì ăn. Khi mỡ dùng hết, bướu mềm đi và đổ sang một bên.

Cơ thể lạc đà hoàn hảo cho nơi nó sống. Nó có thể khép mũi {3} để ngăn cát, và có hai hàng mi dài. Bàn chân rộng không lún xuống đất. Bộ lông dày trông quá ấm, nhưng nó {4} bảo vệ con vật khỏi nắng gắt.

Lạc đà không phải lúc nào cũng thân thiện. Nếu tức giận, chúng phun thức ăn trong dạ dày vào người làm chúng bực, nên {5} tốt hơn là hãy lịch sự!""")

reading = ("""Every morning at half past five, long before the first bell, a light goes on in the kitchen of Ban Lac School in the mountains. Mrs. Seo is lighting the fire.

She is not paid to do it. Six years ago the school had no kitchen, and children who lived far away brought cold rice wrapped in a leaf. Some of them had walked for two hours, and by eleven o'clock they were too hungry to listen. Mrs. Seo lived next door. One winter day she carried a pot of hot soup across the road. The next day she did the same.

Soon other parents began to help. One father built a table. A grandmother gave ten chickens. The teachers and pupils dug a garden behind the classrooms, and now it produces most of the vegetables that they need. Each class works there for one hour a week, and the pupils write what they have learnt in a “garden book”.

Last year the number of pupils who missed school in winter fell from thirty to three. A newspaper wanted to take Mrs. Seo's picture, but she was too busy. “Take a picture of the soup,” she told them.""", [
 ask("What did children who lived far away use to eat at school?", "Cold rice|Hot soup|Chicken|Nothing", "Tìm cold rice ở đoạn 2.", "brought cold rice wrapped in a leaf.", ("Món bà Seo nấu sau này.", "Gà do một bà cụ tặng sau này.", "Các em có mang cơm."), "Trẻ ở xa từng ăn gì ở trường? – Cơm nguội."),
 ask("Why couldn't some pupils listen at eleven o'clock?", "They were hungry.|They were late.|The room was dark.|The lesson was difficult.", "Tìm too hungry to listen.", "they were too hungry to listen.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao lúc mười một giờ vài em không nghe giảng được? – Các em đói."),
 ask("Where do most of the vegetables come from now?", "The school garden|The market|Mrs. Seo's house|A newspaper", "Tìm garden behind the classrooms.", "it produces most of the vegetables.", ("Bài không nói vậy.", "Bà Seo nấu bếp.", "Báo chỉ muốn chụp ảnh."), "Phần lớn rau giờ lấy từ đâu? – Vườn trường."),
 ask("What changed last year?", "More children came to school in winter.|The school closed in winter.|Thirty new pupils arrived.|The soup became expensive.", "Tìm fell from thirty to three.", "Số em nghỉ học mùa đông giảm từ ba mươi xuống ba.", ("Bài không nói vậy.", "Ba mươi là số em từng nghỉ học.", "Bài không nói vậy."), "Năm ngoái có gì thay đổi? – Nhiều em đến trường hơn vào mùa đông."),
 ask("What kind of person is Mrs. Seo?", "Kind and modest|Proud and lazy|Rich and famous|Shy and unfriendly", "Suy luận từ cả bài.", "Nấu ăn không lấy tiền và không muốn lên báo.", ("Bà làm từ năm rưỡi sáng.", "Bài không nói bà giàu.", "Bà rất tốt với trẻ em."), "Bà Seo là người thế nào? – Tốt bụng và khiêm tốn."),
], """Câu chuyện về nồi canh của bà Seo ở trường Bản Lác.""",
"""Năm rưỡi sáng nào cũng vậy, rất lâu trước hồi chuông đầu tiên, đèn bếp trường Bản Lác trên núi lại sáng. Bà Seo đang nhóm lửa.

Bà không được trả công. Sáu năm trước trường chưa có bếp, trẻ ở xa mang cơm nguội gói trong lá. Có em đi bộ hai tiếng, và đến mười một giờ thì đói quá không nghe giảng được. Bà Seo ở ngay bên cạnh. Một ngày mùa đông bà bê nồi canh nóng qua đường. Hôm sau bà lại làm thế.

Chẳng bao lâu các phụ huynh khác cùng giúp. Một ông bố đóng bàn. Một bà cụ tặng mười con gà. Thầy trò cuốc vườn sau lớp học, và giờ vườn cho phần lớn số rau họ cần. Mỗi lớp làm vườn một giờ mỗi tuần, và học sinh ghi những gì học được vào “cuốn sổ vườn”.

Năm ngoái số học sinh nghỉ học mùa đông giảm từ ba mươi xuống ba. Một tờ báo muốn chụp ảnh bà Seo, nhưng bà quá bận. “Chụp nồi canh ấy,” bà bảo họ.""")

rws = (
 rw("Remember to bring your raincoat.", "Don't", "forget {to bring your raincoat|your raincoat}", "Remember to V = Don't forget to V.", "→ Don't forget to bring.", "Đừng quên mang áo mưa."),
 rw("The bookshop is behind the bank.", "The bank is", "in front of the bookshop", "behind ↔ in front of.", "→ in front of the bookshop.", "Ngân hàng ở trước hiệu sách."),
 rw("Someone has stolen Mr. Park's motorbike.", "Mr. Park's motorbike", "{has|'s} been stolen", "Bị động hiện tại hoàn thành.", "has stolen → has been stolen.", "Xe máy của ông Park đã bị trộm."),
 rw("I haven't got time, so I can't help you.", "If I", "had time, I {could|would|would be able to} help you || had got time, I {could|would} help you", "Điều kiện loại 2: trái hiện tại.", "→ If I had time, I could help.", "Nếu có thời gian, tôi có thể giúp bạn."),
 rw("What is the height of that tower?", "How", "{high|tall} is that tower", "height → How high/tall.", "→ How tall is that tower?", "Tòa tháp kia cao bao nhiêu?"),
 """• Don't forget to V. • behind ↔ in front of. • has been stolen. • If loại 2. • How high.""")

cues = (
 cu("My father / give up / smoke / two years / ago.", "My father gave up smoking two years ago", "give up + V-ing.", "gave up smoking.", "Bố tôi bỏ thuốc cách đây hai năm."),
 cu("Nam / so / tired / he / go / bed / at eight / last night.", "Nam was so tired that he went to bed at eight last night || Nam was so tired that he went to bed at eight o'clock last night", "so + adj + that; go to bed.", "was so tired that he went.", "Tối qua Nam mệt đến mức đi ngủ lúc tám giờ."),
 cu("We / look forward / see / you / next month.", "We {are looking|'re looking|look} forward to seeing you next month", "look forward to + V-ing.", "looking forward to seeing.", "Chúng tôi mong gặp bạn tháng tới."),
 cu("This / be / the restaurant / we / have / dinner / last Sunday.", "This is the restaurant where we had dinner last Sunday || This is the restaurant {which|that|} we had dinner {at|in} last Sunday || This is the restaurant {at|in} which we had dinner last Sunday", "where thay cho nơi chốn.", "the restaurant where we had dinner.", "Đây là nhà hàng nơi chúng tôi ăn tối Chủ nhật trước."),
 cu("How long / it / take / you / finish / the test / yesterday?", "How long did it take you to finish the test yesterday", "How long did it take sb to V?", "did it take you to finish.", "Hôm qua bạn làm bài kiểm tra mất bao lâu?"),
 """• give up V-ing. • so … that. • look forward to V-ing. • the restaurant where. • How long did it take.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
