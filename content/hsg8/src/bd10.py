from kit8 import *

mcq = (
 mc(V, "Mai's skin is very ___, so she can't stay in the sun for long.", "sensitive|sensible|senseless|sensational", "sensitive: nhạy cảm.", "Da nhạy cảm.", ("sensible: hợp lí, biết điều.", "senseless: vô nghĩa.", "sensational: giật gân."), "Da Mai rất nhạy cảm nên bạn ấy không ở ngoài nắng lâu được."),
 mc(V, "There is a serious ___ of clean water in some parts of Africa.", "shortage|plenty|amount|storage", "shortage: sự thiếu hụt.", "a shortage of water.", ("plenty of: nhiều (không có a serious).", "amount: lượng.", "storage: sự lưu trữ."), "Một số vùng ở châu Phi thiếu nước sạch trầm trọng."),
 mc(G, "Da Lat, ___ as the City of Flowers, is cool all year round.", "known|knows|is known|knowing", "Rút gọn mệnh đề bị động: known as.", "(which is) known as.", ("Câu đã có động từ is.", "Thừa is.", "Sai nghĩa chủ động."), "Đà Lạt, được mệnh danh là Thành phố Hoa, mát mẻ quanh năm."),
 mc(C, "“Would you like some more soup?” – “___ I'm full.”", "No, thanks.|Yes, please.|No, I don't.|Yes, I would.", "Từ chối lời mời: No, thanks.", "I'm full → từ chối.", ("Trái với I'm full.", "Không đáp Would you like.", "Trái với I'm full."), "“Bạn dùng thêm canh nhé?” – “Thôi, cảm ơn. Mình no rồi.”"),
 mc(C, "“Can you do me a favour?” – “___ What is it?”", "Certainly.|Thank you.|Never mind.|No, you can't.", "Đồng ý giúp: Certainly.", "Đồng ý rồi hỏi lại What is it?", ("Lời cảm ơn.", "Đáp lời xin lỗi.", "Không hợp nghĩa."), "“Giúp mình một việc được không?” – “Được chứ. Việc gì thế?”"),
 mc(G, "___ of the houses in this village have solar panels.", "Two thirds|Two third|Second three|Two threes", "Phân số: tử số đếm, mẫu số thứ tự (số nhiều).", "2/3 = two thirds.", ("Mẫu số thiếu s.", "Sai cách đọc.", "Sai cách đọc."), "Hai phần ba số nhà trong làng này có tấm pin mặt trời."),
 mc(G, "Lan is wearing a ___ dress.", "lovely long blue silk|blue lovely silk long|silk lovely long blue|long blue silk lovely", "Trật tự tính từ: ý kiến – kích cỡ – màu – chất liệu.", "lovely – long – blue – silk.", ("Sai trật tự.", "Sai trật tự.", "Sai trật tự."), "Lan mặc một chiếc váy lụa dài màu xanh rất đẹp."),
 mc(G, "Her parents never ___ her to go out after 9 p.m.", "allow|let|make|see", "allow sb to V.", "allow her to go.", ("let sb V.", "make sb V.", "see sb V."), "Bố mẹ không bao giờ cho cô ấy ra ngoài sau 9 giờ tối."),
 mc(V, "We caught ___ of a deer at the edge of the forest.", "sight|view|look|scene", "catch sight of: bắt gặp, thoáng thấy.", "Cụm catch sight of.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Chúng tôi thoáng thấy một con nai ở bìa rừng."),
 mc(V, "This phone is still under ___, so the shop will repair it for free.", "guarantee|control|pressure|repair", "under guarantee: còn bảo hành.", "Sửa miễn phí → còn bảo hành.", ("under control: trong tầm kiểm soát.", "under pressure: chịu áp lực.", "under repair: đang sửa."), "Điện thoại này còn bảo hành nên cửa hàng sẽ sửa miễn phí."),
 """• sensitive ≠ sensible. • shortage of. • known as. • two thirds. • Ý kiến – cỡ – màu – chất liệu. • allow sb to V. • catch sight of. • under guarantee.""")

verbs = (
 vb("The girl ___ (look) through the telescope wants to become an astronomer.", "looking || who is looking || that is looking", "Rút gọn mệnh đề chủ động: V-ing.", "who is looking → looking.", "Cô bé đang nhìn qua kính thiên văn muốn trở thành nhà thiên văn."),
 vb("All the classrooms ___ (decorate) before the school festival started.", "had been decorated || were decorated", "Bị động quá khứ hoàn thành.", "before … started → had been decorated.", "Các phòng học đã được trang trí trước khi lễ hội trường bắt đầu."),
 vb("Mr. Bach had his house ___ (paint) last month.", "painted", "have sth V3.", "had … painted.", "Tháng trước ông Bách thuê sơn nhà."),
 vb("My brother would rather we ___ (leave) his model ships alone.", "left", "would rather + S + quá khứ đơn.", "we → left.", "Anh tôi muốn chúng tôi đừng động vào mấy mô hình tàu của anh."),
 vb("My sister ___ (work) for this company since she left college.", "has worked || has been working", "since → hiện tại hoàn thành.", "since → has worked.", "Chị tôi làm cho công ty này từ khi ra trường."),
 """• V-ing rút gọn. • had been V3 before. • have sth V3. • would rather S + quá khứ. • has worked since.""")

wfs = (
 fw("The clown lost his voice but not his sense of ___. (HUMOROUS)", "humour|humor", "humorous → humour: tính hài hước.", "sense of + danh từ.", "Chú hề mất giọng chứ không mất khiếu hài hước.", ["humour|ˈhjuːmə(r)|sự hài hước"]),
 fw("A family of ___ lives under the kitchen floor. (MOUSE)", "mice", "mouse → mice (số nhiều bất quy tắc).", "family of + danh từ số nhiều.", "Một gia đình chuột sống dưới sàn bếp.", ["mouse|maʊs|chuột"]),
 fw("What is the ___ of the Red River? (LONG)", "length", "long → length: chiều dài.", "the + danh từ + of.", "Sông Hồng dài bao nhiêu?", ["length|leŋθ|chiều dài"]),
 fw("My uncle doesn't eat meat. He's a ___. (VEGETABLE)", "vegetarian", "vegetable → vegetarian: người ăn chay.", "a + danh từ chỉ người.", "Chú tôi không ăn thịt. Chú ăn chay.", ["vegetarian|ˌvedʒəˈteəriən|người ăn chay"]),
 fw("You should see your dentist ___. (REGULAR)", "regularly", "regular → regularly: đều đặn.", "see + trạng từ.", "Bạn nên đi khám nha sĩ đều đặn.", ["regularly|ˈreɡjələli|đều đặn"]),
 """• humour. • mice. • length. • vegetarian. • regularly.""")

errors = (
 fix("Mathematics [are] my favourite subject at school.", "is", "Tên môn học tận cùng -s + động từ số ít.", "are → is.", "Toán là môn học yêu thích của tôi ở trường."),
 fix("Nobody likes waiting in the rain, [does he]?", "do they", "Nobody → they; vế trước phủ định.", "does he → do they.", "Chẳng ai thích đứng đợi dưới mưa, phải không?"),
 fix("Could you give me some [informations] about the course?", "information", "information không đếm được.", "informations → information.", "Bạn cho mình ít thông tin về khóa học được không?"),
 fix("My little sister is used to [tell] stories to her dolls.", "telling", "be used to + V-ing.", "tell → telling.", "Em gái tôi quen kể chuyện cho búp bê nghe."),
 fix("I made very [little] mistakes in the last test.", "few", "few + danh từ đếm được số nhiều.", "little → few.", "Bài kiểm tra vừa rồi mình mắc rất ít lỗi."),
 """• Mathematics is. • nobody … do they. • information. • be used to V-ing. • few mistakes.""")

preps = (
 pp("In the end she came up ___ a clever idea.", "with", "come up with: nghĩ ra.", "came up with an idea.", "Cuối cùng cô ấy nghĩ ra một ý hay."),
 pp("Don't leave ___ saying goodbye to your grandparents.", "without|before", "without + V-ing.", "leave without saying.", "Đừng đi mà không chào ông bà."),
 pp("The baby really takes ___ his father. They have the same nose.", "after", "take after: giống (người thân).", "takes after his father.", "Em bé rất giống bố. Hai bố con có cái mũi y hệt."),
 pp("She goes to work ___ her own car.", "in", "in + tính từ sở hữu + car.", "in her own car (by car).", "Cô ấy đi làm bằng ô tô riêng."),
 pp("I couldn't tell the difference ___ the twins.", "between", "difference between.", "between hai người.", "Mình không phân biệt được cặp sinh đôi."),
 """• come up with. • without V-ing. • take after. • in her own car. • difference between.""")

cl = ("""The telephone carried clear words for the first time on 10 March 1876. Alexander Graham Bell was working in one room and his assistant, Thomas Watson, was in {1}. Suddenly Watson heard a voice from the machine: “Mr. Watson, come here. I want to see you.”

Bell had not planned to become an inventor. He was a teacher of deaf children, and he was interested {2} how sound travels because his mother could hardly hear. He used to speak close to her head {3} she could feel his voice.

When he tried to sell his invention, the biggest telegraph company in America refused to buy it. The managers said that it was only a toy. They soon regretted {4} so, because within ten years more than 150,000 Americans owned a telephone.

Bell himself did not like the noise of it. He never had a telephone in his own study, because he wanted to work {5} being disturbed.""", [
 ("another|other|others|each other", "another: một cái khác (số ít).", "in another (room).", ("other + danh từ.", "others: những cái khác.", "each other: lẫn nhau.")),
 ("in|on|at|with", "interested in.", "interested in how.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("so that|in order to|because of|even though", "so that + mệnh đề: để.", "so that she could feel.", ("+ động từ nguyên mẫu.", "+ danh từ.", "Sai nghĩa.")),
 ("saying|to say|said|say", "regret + V-ing.", "regretted saying so.", ("regret to say: tiếc phải nói.", "Cần V-ing.", "Cần V-ing.")),
 ("without|by|from|after", "without being V3: mà không bị.", "work without being disturbed.", ("Sai nghĩa.", "Sai cấu trúc.", "Sai nghĩa.")),
], """• another. • interested in. • so that. • regret V-ing. • without being V3.""",
"""Điện thoại lần đầu truyền được lời nói rõ ràng vào ngày 10 tháng 3 năm 1876. Alexander Graham Bell làm việc ở một phòng còn trợ lí Thomas Watson ở {1} phòng khác. Bỗng Watson nghe giọng nói từ chiếc máy: “Anh Watson, đến đây. Tôi muốn gặp anh.”

Bell không định trở thành nhà phát minh. Ông dạy trẻ khiếm thính, và quan tâm {2} đến cách âm thanh truyền đi vì mẹ ông hầu như không nghe được. Ông thường nói sát đầu mẹ {3} để bà cảm nhận được giọng mình.

Khi ông tìm cách bán phát minh, công ty điện báo lớn nhất nước Mỹ từ chối mua. Các quản lí nói nó chỉ là món đồ chơi. Họ sớm hối tiếc vì {4} đã nói thế, vì trong vòng mười năm hơn 150.000 người Mỹ có điện thoại.

Bản thân Bell không thích tiếng ồn của nó. Ông không bao giờ đặt điện thoại trong phòng làm việc, vì muốn làm việc {5} mà không bị quấy rầy.""")

reading = ("""Water covers most of our planet, but only about three litres in every hundred are fresh, and most of that is ice. The rest has to be shared by eight billion people, their animals and their fields.

In Bangladesh, a young architect called Mohammed Rezwan saw his village disappear a little more every year. During the rainy season the roads were under water, and children missed months of lessons. “If the children cannot come to school,” he thought, “the school must go to the children.” In 2002 he built a school on a boat.

Every morning the boat stops along the river and picks up about thirty pupils. Then it ties up at the bank, and the lesson begins. There are books, a computer and lights that get their power from the sun. After three hours the pupils are taken home, and the boat goes to fetch another group.

There are now more than twenty school boats, as well as floating libraries and hospitals. Rezwan's team also teaches farmers how to grow vegetables on beds of water plants, which rise when the river rises. Visitors from other countries often come to look. “People ask me how to stop the water,” says Rezwan. “I tell them how to live with it.”""", [
 ask("What does the first paragraph say about fresh water?", "There isn't much of it.|It covers most of the earth.|It is found only in rivers.|Animals don't need it.", "Đọc đoạn 1.", "only about three litres in every hundred are fresh.", ("Nước nói chung mới bao phủ phần lớn trái đất.", "Phần lớn là băng.", "Động vật cũng cần."), "Đoạn 1 nói gì về nước ngọt? – Không có nhiều."),
 ask("Why did children in the village miss lessons?", "They couldn't travel in the rainy season.|There were no teachers.|They worked on boats.|The school was too expensive.", "Đọc đoạn 2.", "the roads were under water.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao trẻ nghỉ học? – Mùa mưa không đi lại được."),
 ask("How long does a group stay on the boat for lessons?", "Three hours|All day|Thirty minutes|All night", "Đọc đoạn 3.", "After three hours the pupils are taken home.", ("Còn nhóm khác học tiếp.", "Thirty là số học sinh.", "Bài không nói vậy."), "Mỗi nhóm học trên thuyền bao lâu? – Ba tiếng."),
 ask("What is clever about the vegetable beds?", "They move up with the water.|They need no sun.|They are made of ice.|They are on the school roof.", "Đọc đoạn 4.", "which rise when the river rises.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Luống rau có gì hay? – Nổi lên theo nước."),
 ask("What is Rezwan's idea about floods?", "We should learn to live with them.|We should stop them with walls.|People should move to the city.|They will end soon.", "Đọc câu cuối.", "I tell them how to live with it.", ("Ông không bàn cách ngăn nước.", "Bài không nói vậy.", "Bài không nói vậy."), "Rezwan nghĩ gì về lũ lụt? – Nên học cách sống chung."),
], """Trường học trên thuyền: vấn đề – giải pháp – kết quả.""",
"""Nước bao phủ phần lớn hành tinh, nhưng cứ một trăm lít chỉ khoảng ba lít là nước ngọt, và phần lớn trong đó là băng. Phần còn lại phải chia cho tám tỉ người, gia súc và đồng ruộng của họ.

Ở Bangladesh, một kiến trúc sư trẻ tên Mohammed Rezwan thấy làng mình mỗi năm mất dần đi một ít. Vào mùa mưa đường chìm dưới nước, và trẻ em nghỉ học hàng tháng trời. “Nếu trẻ không đến trường được,” ông nghĩ, “trường phải đến với trẻ.” Năm 2002 ông dựng một ngôi trường trên thuyền.

Mỗi sáng thuyền dừng dọc sông đón khoảng ba mươi học sinh. Rồi thuyền neo vào bờ và giờ học bắt đầu. Có sách, một máy tính và đèn chạy bằng năng lượng mặt trời. Sau ba tiếng học sinh được đưa về nhà, và thuyền đi đón nhóm khác.

Nay có hơn hai mươi thuyền trường học, cùng thư viện và bệnh viện nổi. Nhóm của Rezwan còn dạy nông dân trồng rau trên những luống bằng cây thủy sinh, nổi lên khi nước sông dâng. Khách nước ngoài hay đến xem. “Người ta hỏi tôi cách ngăn nước,” Rezwan nói. “Tôi chỉ họ cách sống chung với nước.”""")

rws = (
 rw("“You should see your doctor, Tom,” said his wife.", "Tom's wife advised", "him to see his doctor || that he should see his doctor || that he see his doctor", "advise sb to V.", "You should → advised him to.", "Vợ Tom khuyên anh đi khám bác sĩ."),
 rw("It takes five hours to go from Ha Noi to Vinh by train.", "It is a", "{five-hour|5-hour} train {journey|ride|trip} from {Ha Noi|Hanoi} to Vinh || {five-hour|5-hour} {journey|trip|ride} from {Ha Noi|Hanoi} to Vinh by train || {five-hour|5-hour} {journey|trip|ride} by train from {Ha Noi|Hanoi} to Vinh", "Tính từ ghép: five-hour (không s).", "five hours → a five-hour journey.", "Từ Hà Nội vào Vinh mất năm tiếng đi tàu."),
 rw("It isn't necessary for you to finish the work today.", "You", "{don't have to|do not have to|don't need to|do not need to|needn't|need not} finish the work today", "don't have to V: không cần.", "It isn't necessary → don't have to.", "Hôm nay bạn không cần làm xong việc."),
 rw("My nephew repaired my watch, but it has stopped again.", "My watch", "was repaired by my nephew, but it has stopped again || has stopped again {although|even though} my nephew repaired it || was repaired by my nephew, but has stopped again || was repaired by my nephew, but it has stopped again", "Bị động quá khứ đơn.", "repaired → was repaired by.", "Đồng hồ của tôi được cháu trai sửa nhưng lại chết."),
 rw("David has read a lot of books, but he can't answer this question.", "Although", "David has read a lot of books, he {can't|cannot} answer this question || he has read a lot of books, David {can't|cannot} answer this question", "Although thay cho but.", "Bỏ but, thêm Although.", "Dù đọc nhiều sách, David không trả lời được câu này."),
 """• advise sb to V. • a five-hour journey. • don't have to. • was repaired by. • Although.""")

cues = (
 cu("The Nile / be / one / the longest rivers / the world.", "The Nile is one of the longest rivers in the world", "one of the + so sánh nhất + N số nhiều.", "one of the longest rivers in.", "Sông Nin là một trong những con sông dài nhất thế giới."),
 cu("Remember / turn off / the lights / before / you / go / bed.", "Remember to turn off the lights before you go to bed", "remember to V; go to bed.", "Remember to turn off.", "Nhớ tắt đèn trước khi đi ngủ."),
 cu("He / hate / ask / about / his exam results.", "He {hates|hated} being asked about his exam results || He hates to be asked about his exam results", "hate being V3.", "hates being asked.", "Cậu ấy ghét bị hỏi về điểm thi."),
 cu("Up to now / we / plant / two hundred trees / around / the school.", "Up to now we have planted two hundred trees around the school || Up to now, {we have|we've} planted two hundred trees around the school", "Up to now → hiện tại hoàn thành.", "have planted.", "Đến nay chúng tôi đã trồng hai trăm cây quanh trường."),
 cu("How / far / it / be / your house / the nearest hospital?", "How far is it from your house to the nearest hospital", "How far is it from … to …?", "is it from … to.", "Từ nhà bạn đến bệnh viện gần nhất bao xa?"),
 """• one of the longest. • remember to V. • hate being asked. • Up to now. • How far is it from … to.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
