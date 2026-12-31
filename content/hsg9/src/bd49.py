from kit9 import *

mcq = ([
 mc(G, "___ surprised me most was the size of the kitchen.", "What|That|Which|It", "What = the thing that, làm chủ ngữ.", "→ What surprised me most.", ("That + mệnh đề đầy đủ.", "Which dùng khi chọn.", "It không mở đầu mệnh đề danh ngữ."), "Điều làm tôi ngạc nhiên nhất là căn bếp rộng thế nào."),
 mc(G, "You can keep the puppy ___ you promise to walk it every day.", "provided that|unless|even if|in case", "provided that: miễn là.", "Điều kiện để được nuôi → provided that.", ("unless: trừ khi, ngược nghĩa.", "even if: dù cho.", "in case: phòng khi."), "Con được giữ chú cún miễn là con hứa ngày nào cũng dắt nó đi dạo."),
 mc(G, "The gardener was tired of digging, planting and ___.", "watering|to water|watered|water", "Cấu trúc song song: V-ing, V-ing and V-ing.", "→ watering.", ("Không song song.", "Không song song.", "Không song song."), "Người làm vườn đã chán đào đất, trồng cây và tưới nước."),
 mc(G, "I regret ___ your letter before I read the last page.", "having burnt|to burn|burnt|to have burn", "regret + V-ing/having V3: tiếc đã làm.", "→ having burnt.", ("regret to V: lấy làm tiếc phải (báo tin).", "Thiếu dạng V-ing.", "Sai dạng động từ."), "Tôi tiếc là đã đốt lá thư của bạn trước khi đọc trang cuối."),
 mc(G, "The tourist asked me where ___ a map.", "he could buy|could he buy|can he buy|he buys could", "Câu hỏi gián tiếp: không đảo ngữ.", "→ where he could buy.", ("Còn đảo ngữ.", "Còn đảo ngữ, chưa lùi thì.", "Sai trật tự."), "Du khách hỏi tôi có thể mua bản đồ ở đâu."),
 mc(G, "The train was late ___ account of the snow.", "on|in|by|for", "on account of: vì.", "→ on account of.", ("Không nói in account of.", "Không nói by account of.", "Không nói for account of."), "Tàu đến muộn vì tuyết."),
 mc(V, "She has ___ her whole life to helping street children.", "devoted|spent|paid|used", "devote something to V-ing: cống hiến.", "+ to helping → devoted.", ("spend + time + V-ing, không có to.", "pay for.", "use không đi với cấu trúc này."), "Bà đã cống hiến cả đời giúp trẻ em đường phố."),
 mc(V, "We thought it would rain, but it turned ___ to be a lovely day.", "out|up|off|over", "turn out to be: hóa ra là.", "+ to be → turned out.", ("turn up: xuất hiện.", "turn off: tắt.", "turn over: lật."), "Chúng tôi tưởng trời sẽ mưa, nhưng hóa ra hôm đó rất đẹp."),
 mc(V, "After the marathon he was ___ exhausted.", "utterly|only|hugely of|merely", "utterly exhausted: kiệt sức hoàn toàn.", "Nhấn mạnh tính từ mạnh → utterly.", ("only: chỉ.", "Thừa of.", "merely: chỉ, đơn thuần."), "Sau cuộc chạy marathon, anh ấy kiệt sức hoàn toàn."),
 mc(V, "His story is not ___ with what he told us yesterday.", "consistent|constant|content|convenient", "consistent with: nhất quán với.", "+ with what he told us → consistent.", ("constant: liên tục.", "content with: hài lòng với.", "convenient: thuận tiện."), "Câu chuyện của anh ta không khớp với điều anh ta kể hôm qua."),
 mc(V, "Looking after three small boys was more than she had ___ for.", "bargained|bought|paid|cared", "more than one bargained for: hơn mình tưởng.", "Thành ngữ → bargained.", ("Không có thành ngữ này.", "Không có thành ngữ này.", "care for: chăm sóc, không hợp cấu trúc."), "Trông ba cậu nhóc vất vả hơn cô tưởng."),
 mc(C, "“I'm sorry I forgot to water your plants.” – “___”", "Let's forget about it. They look fine.|You'd better remember, I was.|Yes, I'm sorry too much.|With pleasure.", "Bỏ qua lỗi: Let's forget about it.", "Xin lỗi → bỏ qua.", ("Sai nghĩa và ngữ pháp.", "Sai cách nói.", "With pleasure: rất sẵn lòng."), "“Xin lỗi, mình quên tưới cây cho bạn.” – “Bỏ qua đi. Trông chúng vẫn ổn mà.”"),
], """• What surprised me. • provided that. • song song V-ing. • regret having V3. • where he could buy. • on account of. • devote … to V-ing; turn out to be; utterly exhausted; consistent with; more than … bargained for; Let's forget about it.""")

wfs = ([
 fw("I'm sorry I'm late. I ___ this morning. (SLEEP)", "overslept", "sleep → oversleep → overslept: ngủ quên.", "this morning → quá khứ đơn.", "Xin lỗi, tôi đến muộn. Sáng nay tôi ngủ quên.", ["oversleep|ˌəʊvəˈsliːp|ngủ quên"]),
 fw("The weather has ___ since noon, so the boats are staying in the harbour. (BAD)", "worsened", "bad → worse → worsen: xấu đi.", "has + V3.", "Thời tiết xấu đi từ trưa, nên thuyền đều ở lại bến.", ["worsen|ˈwɜːsn|xấu đi"]),
 fw("The minister's ___ was a surprise to the whole country. (RESIGN)", "resignation", "resign → resignation: sự từ chức.", "sở hữu cách + danh từ.", "Việc bộ trưởng từ chức làm cả nước bất ngờ.", ["resignation|ˌrezɪɡˈneɪʃn|sự từ chức"]),
 fw("This is ___. Please don't tell anyone what I've said. (CONFIDENCE)", "confidential", "confidence → confidential: bí mật.", "is + tính từ.", "Chuyện này là bí mật. Xin đừng kể với ai điều tôi vừa nói.", ["confidential|ˌkɒnfɪˈdenʃl|bí mật"]),
 fw("What is the correct ___ of this word? (PRONOUNCE)", "pronunciation", "pronounce → pronunciation: cách phát âm (chú ý chính tả).", "the correct + danh từ.", "Từ này phát âm thế nào mới đúng?", ["pronunciation|prəˌnʌnsiˈeɪʃn|cách phát âm"]),
 fw("Being tall is ___ in basketball. (ADVANTAGE)", "advantageous|an advantage", "advantage → advantageous: có lợi.", "is + tính từ.", "Cao là một lợi thế trong bóng rổ.", ["advantageous|ˌædvənˈteɪdʒəs|có lợi"]),
 fw("My sister is an ___ worker; she never stops until the job is done. (INDUSTRY)", "industrious", "industry → industrious: chăm chỉ.", "Trước worker cần tính từ; chú ý industrial: thuộc công nghiệp.", "Chị tôi làm việc rất chăm chỉ; chưa xong việc thì chị chưa nghỉ.", ["industrious|ɪnˈdʌstriəs|chăm chỉ"]),
 fw("We were all shocked by the ___ of the little boat. (DISAPPEAR)", "disappearance", "disappear → disappearance: sự biến mất.", "the … of → danh từ.", "Tất cả chúng tôi đều sốc trước sự mất tích của con thuyền nhỏ.", ["disappearance|ˌdɪsəˈpɪərəns|sự biến mất"]),
], """• overslept, worsened. • resignation, pronunciation, disappearance. • confidential, advantageous, industrious.""")

errors = ([
 fix("The table was [beautiful] decorated with yellow flowers.", "beautifully", "Bổ nghĩa cho decorated → trạng từ.", "→ beautifully decorated.", "Chiếc bàn được trang trí rất đẹp bằng hoa vàng."),
 fix("There was so [many] traffic that we walked home.", "much", "traffic không đếm được → much.", "→ so much traffic.", "Xe cộ đông đến mức chúng tôi đi bộ về nhà."),
 fix("[Although] the noise, the baby slept for three hours.", "Despite|In spite of", "Trước cụm danh từ → Despite.", "the noise → Despite.", "Mặc dù ồn, em bé vẫn ngủ ba tiếng."),
 fix("My cousin has found [a work] in a bookshop.", "a job|work", "work (việc làm) không đếm được; job đếm được.", "→ a job.", "Anh họ tôi đã tìm được việc ở một hiệu sách."),
 fix("The castle was built about [hundred] years ago.", "a hundred|one hundred|100", "a hundred years.", "Thiếu a/one trước hundred.", "Lâu đài được xây khoảng một trăm năm trước."),
], """• beautifully decorated. • so much traffic. • Despite + N. • a job/work. • a hundred years ago.""")

preps = ([
 pp("Please fill ___ this form in black ink.", "in|out", "fill in/out a form: điền mẫu đơn.", "→ fill in.", "Vui lòng điền mẫu đơn này bằng mực đen."),
 pp("There has been a rise ___ the price of eggs.", "in", "a rise in: sự tăng về.", "→ a rise in.", "Giá trứng đã tăng."),
 pp("The jacket was so elegant that I fell ___ it at once.", "for", "fall for: mê ngay.", "→ fell for it.", "Chiếc áo khoác thanh lịch đến mức tôi mê ngay."),
 pp("I prefer walking ___ cycling when I visit a new city.", "to", "prefer A to B.", "→ prefer walking to cycling.", "Khi thăm một thành phố mới, tôi thích đi bộ hơn đạp xe."),
 pp("Slow down! I can't keep up ___ you.", "with", "keep up with: theo kịp.", "→ keep up with.", "Đi chậm lại! Tôi không theo kịp bạn."),
], """• fill in/out; a rise in; fall for; prefer A to B; keep up with.""")

cl = ("Đọc bài về chú diều hâu ở sân quần vợt Wimbledon và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""The most unusual worker at the Wimbledon tennis championships has no telephone and is paid {1} meat. His name is Rufus, and he is a hawk.

The problem was the pigeons. They like the grass, because it is full of seeds, and they are not {2} of tennis players. Some matches had to be stopped {3} a pigeon was walking across the court. People tried different ways of getting rid of them, but nothing {4}.

Then somebody thought of a hawk. Rufus does not actually catch the pigeons. He flies {5} the empty courts early in the morning, before the crowds arrive, and that is enough. When a pigeon sees his shadow, it decides to have breakfast somewhere {6}.

Rufus became so famous that he had his own photograph pass, {7} his job on it: Bird Scarer. In 2012 he was stolen from a car, and the story was in newspapers all over the world. Luckily, he was found a few days later, safe and well, although one of his legs was a little {8}. The pigeons had had a very quiet weekend.""",
[
 ("in|on|at|of", "be paid in + thứ dùng để trả.", "→ paid in meat.", ("Không nói paid on.", "Không nói paid at.", "Không nói paid of.")),
 ("afraid|frighten|scary|fearful by", "be afraid of: sợ.", "+ of → afraid.", ("frighten là động từ.", "scary: đáng sợ.", "Sai cụm từ.")),
 ("because|because of|so|despite", "because + mệnh đề.", "a pigeon was walking → because.", ("because of + danh từ.", "so: vì vậy, ngược nghĩa.", "despite + danh từ.")),
 ("worked|did|made|succeeded in", "work: có hiệu quả.", "nothing worked: chẳng cách nào hiệu quả.", ("Thiếu nghĩa.", "Thiếu tân ngữ.", "succeed in + V-ing/danh từ.")),
 ("over|through out|onto|between", "fly over: bay qua phía trên.", "→ flies over the empty courts.", ("Không có cụm này.", "onto: lên trên bề mặt.", "between dùng cho hai vật.")),
 ("else|other|another|different place", "somewhere else: chỗ khác.", "→ somewhere else.", ("other đứng trước danh từ.", "another đứng trước danh từ.", "Thừa place sau somewhere.")),
 ("with|by|on|has", "with + danh từ + cụm giới từ: có … trên đó.", "→ with his job on it.", ("by: bởi.", "Không hợp nghĩa.", "Câu đã có động từ chính, thiếu từ nối.")),
 ("sore|hurting it|pain|ache", "sore: đau, nhức (tính từ).", "was a little + tính từ → sore.", ("Thừa it.", "pain là danh từ.", "ache là danh từ/động từ.")),
],
"""• be paid in; afraid of; because + mệnh đề; nothing worked; fly over; somewhere else; with … on it; sore.""",
"""{1}Nhân viên đặc biệt nhất ở giải quần vợt Wimbledon không có điện thoại và được trả công bằng thịt. Tên cậu là Rufus, và cậu là một con diều hâu.

Vấn đề nằm ở bọn bồ câu. {2}Chúng thích bãi cỏ vì ở đó đầy hạt, và chúng không sợ các tay vợt. {3}Một số trận phải tạm dừng vì có con bồ câu đang đi ngang sân. {4}Người ta thử nhiều cách để đuổi chúng, nhưng chẳng cách nào hiệu quả.

Rồi có người nghĩ tới một con diều hâu. Thực ra Rufus không bắt bồ câu. {5}Cậu bay phía trên các sân vắng vào sáng sớm, trước khi khán giả tới, và thế là đủ. {6}Khi thấy bóng cậu, bồ câu quyết định đi ăn sáng ở chỗ khác.

{7}Rufus nổi tiếng đến mức có cả thẻ ra vào dán ảnh, trên đó ghi nghề nghiệp: Người dọa chim. Năm 2012, cậu bị lấy trộm khỏi ô tô, và câu chuyện lên báo khắp thế giới. {8}May thay, vài ngày sau người ta tìm thấy cậu bình an, dù một chân hơi đau. Bọn bồ câu thì đã có một kì cuối tuần rất yên tĩnh.""")

reading = ("Đọc bài về những củ quả xấu xí và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Have you ever seen a carrot with two legs? Farmers see them every day. Shoppers almost never do, because long before the carrots reach the shop, somebody has taken the strange ones out.

My aunt grows vegetables outside Da Lat. She once showed me what happens after a harvest. Her tomatoes travelled along a table, and three women picked out those that were too big, too small, or not round enough. There was nothing wrong with them. They had had the same sun and the same water, and they tasted the same. But the supermarket had sent her a list of rules, and a tomato that looked like a duck was not on it. About one in five was turned away. Some went to the pigs, and in a good year, when there were too many even for the pigs, the rest were left on the ground.

My cousin Tra, who is twenty, could not stand it. She borrowed a van and took two hundred kilos of rejected vegetables to the university where she was studying. She was afraid that students would laugh, so she decided to laugh first. She put up a sign that said "Ugly but honest", gave each box a silly name, and asked for half the normal price. By lunchtime everything had gone. The duck tomato had been photographed so many times that she did not want to sell it.

That was two years ago. Now Tra works with eleven farms, and even a supermarket has asked her about the boxes. She is pleased, but also a little worried. Last month a customer complained. He had opened his box and found that all the potatoes were perfectly round. He wanted his money back.

"I explained that we don't make them ugly," Tra told me. "We just don't throw them away.\"""",
[
 ask("Why do shoppers seldom see strange carrots?", "They are removed before they reach the shop.|Farmers no longer grow them.|They are more expensive.|They go bad quickly.", "Tìm ý: “somebody has taken the strange ones out”.", "Củ lạ bị loại từ trước.", ("“Farmers see them every day.”", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao người mua ít thấy cà rốt lạ? – Chúng bị loại trước khi tới cửa hàng."),
 ask("What was wrong with the tomatoes that were turned away?", "Only their size or shape|Their taste|They had not had enough water.|Pigs had touched them.", "Tìm ý: “too big, too small, or not round enough”; “There was nothing wrong with them.”", "Chỉ khác về hình dáng, kích cỡ.", ("“they tasted the same”", "“the same water”", "Lợn ăn chúng sau khi bị loại."), "Cà chua bị loại vì sao? – Chỉ vì cỡ hoặc hình dáng."),
 ask("Why did Tra use a funny sign?", "She expected people to make jokes anyway.|She wanted to make the supermarket angry.|Her aunt asked her to do so.|It was a rule of the university.", "Tìm ý: “She was afraid that students would laugh, so she decided to laugh first.”", "Trà chủ động đùa trước.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Trà dùng tấm biển vui? – Cô đoán đằng nào mọi người cũng đùa."),
 ask("What happened to the tomato that looked like a duck at the university?", "It became too popular to sell.|It was the first thing to be sold.|It was given to a photographer.|It was eaten at lunchtime.", "Tìm ý: “photographed so many times that she did not want to sell it”.", "Ai cũng chụp ảnh nên Trà không nỡ bán.", ("Trà không muốn bán nó.", "Sinh viên chụp ảnh nó.", "Bài không nói vậy."), "Quả cà chua hình con vịt ở trường đại học ra sao? – Nó được yêu thích đến mức không nỡ bán."),
 ask("Why did the customer complain?", "His potatoes looked normal.|His potatoes were too ugly.|The box was too expensive.|Some potatoes were missing.", "Tìm ý: “all the potatoes were perfectly round”.", "Anh ta muốn khoai xấu xí mà lại nhận khoai tròn đẹp.", ("Ngược lại.", "Hộp bán nửa giá.", "Bài không nói vậy."), "Vì sao vị khách phàn nàn? – Khoai của anh trông bình thường."),
], """• harvest: vụ thu hoạch. • turn away: từ chối, loại. • reject: loại bỏ. • van: xe tải nhỏ. • honest: thật thà. • complain: phàn nàn. • throw away: vứt đi.
Mẹo làm bài: khi câu chuyện kết bằng một chi tiết trái khoáy (phàn nàn vì khoai quá đẹp), câu hỏi thường nhắm vào chính chi tiết đó.""",
"""Bạn đã bao giờ thấy củ cà rốt có hai chân chưa? Nông dân thấy hằng ngày. Người mua hàng thì hầu như chẳng bao giờ, vì từ lâu trước khi cà rốt tới cửa hàng, đã có người nhặt những củ lạ ra.

Dì tôi trồng rau ở ngoại ô Đà Lạt. Có lần dì cho tôi xem chuyện gì xảy ra sau vụ thu hoạch. Cà chua của dì chạy dọc một chiếc bàn, và ba người phụ nữ nhặt ra những quả quá to, quá nhỏ hoặc không đủ tròn. Chúng chẳng bị làm sao cả. Chúng hưởng cùng một mặt trời, cùng một nguồn nước, và ăn cũng như nhau. Nhưng siêu thị đã gửi cho dì một danh sách quy định, và quả cà chua trông như con vịt không có trong đó. Khoảng một phần năm bị loại. Một số cho lợn ăn, và vào năm được mùa, khi lợn cũng ăn không xuể, số còn lại bị bỏ lại trên đất.

Chị họ Trà của tôi, hai mươi tuổi, không chịu nổi điều này. Chị mượn một chiếc xe tải nhỏ và chở hai trăm ki-lô rau củ bị loại tới trường đại học nơi chị đang học. Chị sợ sinh viên sẽ cười, nên chị quyết định cười trước. Chị dựng tấm biển "Xấu nhưng thật thà", đặt cho mỗi hộp một cái tên ngớ ngẩn, và bán nửa giá. Đến giờ ăn trưa, mọi thứ đã hết sạch. Quả cà chua hình con vịt được chụp ảnh nhiều đến mức chị không muốn bán nó.

Đó là chuyện hai năm trước. Giờ Trà làm việc với mười một trang trại, và ngay cả một siêu thị cũng hỏi chị về những chiếc hộp. Chị vui, nhưng cũng hơi lo. Tháng trước có một vị khách phàn nàn. Anh ta mở hộp ra và thấy khoai tây củ nào cũng tròn xoe. Anh ta đòi lại tiền.

"Em giải thích là bọn em không làm cho chúng xấu đi," Trà kể với tôi. "Bọn em chỉ không vứt chúng đi thôi.\"""")

op = ("Đọc bài về chiếc ván trượt làm từ nắp chai và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""It takes about five hundred bottle tops to {1} a skateboard. I know, because I have counted them. Last winter our science club decided to turn plastic rubbish {2} something useful, and we asked every class to help us.

Collecting the tops was the easy {3}. People brought them in bags, boxes and even an old boot. Then we had to wash them, {4} took three weeks. We sorted them by colour and cut them {5} small pieces. After that, a teacher melted them in a special oven and poured the plastic into a mould.

Our first skateboard broke as {6} as Quan stood on it. The second one was so soft that it bent in the sun. But the third was perfect. It is blue, green and orange, and there are no two boards in the world that look the {7}.

The local newspaper wrote a story about us. Since then, people we have never met have been leaving bags of bottle tops outside the school gate. We have enough for forty {8} boards. What we need now is a bigger club.""",
[
 ("make|build|produce|create", "It takes … to make: cần … để làm.", "→ to make a skateboard."),
 ("into", "turn … into: biến thành.", "→ into something useful."),
 ("part|bit|job|step", "the easy part: phần dễ.", "→ the easy part."),
 ("which", "Mệnh đề quan hệ thay cho cả ý trước.", "Sau dấu phẩy → which."),
 ("into", "cut … into pieces: cắt thành.", "→ into small pieces."),
 ("soon", "as soon as: ngay khi.", "→ as soon as Quan stood on it."),
 ("same", "look the same: trông giống nhau.", "→ the same."),
 ("more|new|extra|additional|other", "forty more: thêm bốn mươi.", "→ forty more boards."),
],
"""• It takes … to make; turn … into; the easy part; , which; cut … into; as soon as; look the same; forty more.""",
"""{1}Cần khoảng năm trăm nắp chai để làm một chiếc ván trượt. Tôi biết, vì tôi đã đếm. {2}Mùa đông vừa rồi, câu lạc bộ khoa học của chúng tôi quyết định biến rác nhựa thành thứ có ích, và chúng tôi nhờ mọi lớp giúp đỡ.

{3}Thu gom nắp chai là phần dễ. Mọi người mang tới bằng túi, hộp và cả một chiếc ủng cũ. {4}Rồi chúng tôi phải rửa chúng, việc này mất ba tuần. {5}Chúng tôi phân loại theo màu và cắt thành những mảnh nhỏ. Sau đó, một thầy giáo nấu chảy chúng trong lò đặc biệt rồi đổ nhựa vào khuôn.

{6}Chiếc ván đầu tiên gãy ngay khi Quân đứng lên. Chiếc thứ hai mềm đến mức bị cong dưới nắng. Nhưng chiếc thứ ba thì hoàn hảo. {7}Nó có màu xanh dương, xanh lá và cam, và trên đời không có hai chiếc ván nào trông giống nhau.

Báo địa phương viết bài về chúng tôi. Từ đó, những người chúng tôi chưa từng gặp cứ để các túi nắp chai ngoài cổng trường. {8}Chúng tôi có đủ cho bốn mươi chiếc ván nữa. Thứ chúng tôi cần bây giờ là một câu lạc bộ đông người hơn.""")

rws = ([
 re_("I'm sure he didn't know that the paint was wet. → He can't ___ that the paint was wet.", ["have known"], "can't have V3: chắc chắn đã không.", "→ can't have known.", "Chắc chắn anh ấy không biết sơn còn ướt."),
 re_("I'm hungry now because I didn't have breakfast. → If I had had breakfast, I ___ hungry now.", ["wouldn't be", "would not be"], "Điều kiện hỗn hợp: If + had V3, would V (now).", "→ wouldn't be.", "Nếu tôi ăn sáng thì giờ đã không đói."),
 re_("Tuan's mother is a pilot. Tuan wants to fly too. → Tuan, ___ is a pilot, wants to fly too.", ["whose mother"], "whose + danh từ.", "Tuan's mother → whose mother.", "Tuấn, có mẹ là phi công, cũng muốn bay."),
 re_("The last time it snowed here was in 1998. → It ___ here since 1998.", ["hasn't snowed", "has not snowed"], "The last time … = hasn't V3 since.", "→ hasn't snowed.", "Từ năm 1998 đến nay ở đây chưa có tuyết."),
 re_("Since we had no umbrella, we waited in the shop. → ___ no umbrella, we waited in the shop.", ["Having", "With", "As we had", "Because we had"], "V-ing chỉ lí do, cùng chủ ngữ.", "Since we had → Having.", "Vì không có ô, chúng tôi đợi trong cửa hàng."),
 re_("We lost the match because of the wind. → Had it not been ___, we would have won the match.", ["for the wind"], "Had it not been for + N: nếu không vì.", "→ for the wind.", "Nếu không vì gió thì chúng tôi đã thắng trận."),
], """• can't have known. • If + had V3, would V now. • whose mother. • hasn't snowed since. • Having …. • Had it not been for.""")

kws = ([
 key("I was surprised to hear that Quoc had sold his boat. (SURPRISE) → It ___ to me that Quoc had sold his boat.", ["came as a surprise", "was a surprise", "came as a big surprise", "came as a great surprise"], "come as a surprise to: làm ai bất ngờ.", "→ came as a surprise.", "Tôi bất ngờ khi nghe tin Quốc đã bán thuyền."),
 key("The noise stopped us from sleeping. (PREVENTED) → The noise ___ sleeping.", ["prevented us from", "prevented us"], "prevent somebody from V-ing: ngăn.", "→ prevented us from.", "Tiếng ồn khiến chúng tôi không ngủ được."),
 key("Have you decided what to cook? (MIND) → Have you ___ what to cook?", ["made up your mind", "made up your mind about"], "make up one's mind: quyết định.", "→ made up your mind.", "Bạn đã quyết định nấu món gì chưa?"),
 key("Uncle Dat doesn't eat meat. He doesn't eat fish either. (NOR) → Uncle Dat eats ___.", ["neither meat nor fish", "neither fish nor meat"], "neither … nor: không … cũng không.", "→ neither meat nor fish.", "Chú Đạt không ăn thịt cũng không ăn cá."),
 key("“What do you think of my drawing?” Han said to her father. (ASKED) → Han asked her father ___ her drawing.", ["what he thought of", "for his opinion of", "for his opinion on", "for his opinion about", "what he thought about"], "Câu hỏi gián tiếp: what + S + V lùi thì.", "→ what he thought of.", "Hân hỏi bố nghĩ gì về bức vẽ của mình."),
], """• come as a surprise to. • prevent somebody from V-ing. • make up one's mind. • neither … nor. • asked … what he thought of.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe cuộc phỏng vấn trên đài với Alice, 81 tuổi, người vừa học lái xe. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Alice, you passed your driving test last week, at the age of eighty-one. Why did you wait so long?
Alice: My husband always drove. He was a wonderful man, but he drove very slowly. After he died, I took the bus. Then they stopped the bus.
Host: Did your children teach you?
Alice: My son offered, but he shouts. I went to a driving school instead. My teacher was twenty-two and very calm.
Host: Did you enjoy the lessons?
Alice: I loved them! I felt like a teenager. My teacher didn't always enjoy them. He used to shut his eyes at corners.
Host: And what happened on the day of the test?
Alice: I nearly missed it. I was ready at six in the morning, so I sat down to wait and fell asleep in my chair. My neighbour had to knock on the window.
Host: But you passed!
Alice: Yes, and I was so happy that I kissed the examiner. He went as red as a stop light.
Host: So are you going to buy a car?
Alice: No, dear. They're far too expensive. I'm going to borrow my son's. He doesn't know yet.""",
[
 lq("Why did Alice decide to learn to drive?", "There was no longer a bus.|Her husband asked her to.|She got a new job.|Her son moved away.", "“Then they stopped the bus.”", ("Chồng bà luôn là người lái xe.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Alice quyết định học lái xe? – Không còn xe buýt nữa."),
 lq("Why didn't her son teach her?", "She thought he would get angry.|He was too busy.|He was only twenty-two.|He didn't have a car.", "“My son offered, but he shouts.”", ("Anh ấy đã đề nghị dạy.", "Đó là tuổi của thầy dạy lái.", "Bà định mượn xe của anh."), "Vì sao con trai không dạy bà? – Bà nghĩ anh ấy sẽ nổi nóng."),
 lq("How did Alice feel during the lessons?", "Young and happy|Calm and sleepy|Worried about corners|Tired of the teacher", "“I loved them! I felt like a teenager.”", ("calm là tả thầy giáo.", "Thầy giáo mới là người sợ các góc cua.", "Bà rất thích các buổi học."), "Alice cảm thấy thế nào khi học? – Trẻ trung và vui vẻ."),
 lq("Why was she almost late for the test?", "She fell asleep.|She got up too late.|Her neighbour forgot to call her.|The bus didn't come.", "“I sat down to wait and fell asleep in my chair”", ("Bà sẵn sàng từ sáu giờ sáng.", "Hàng xóm đã gõ cửa sổ gọi bà.", "Xe buýt đã ngừng chạy từ trước."), "Vì sao bà suýt muộn giờ thi? – Bà ngủ quên trên ghế."),
 lq("What is Alice going to do about a car?", "Use her son's|Buy a cheap one|Share one with her neighbour|Hire one from the school", "“I'm going to borrow my son's.”", ("“They're far too expensive.”", "Bài không nói vậy.", "Bài không nói vậy."), "Alice định thế nào về xe? – Dùng xe của con trai."),
], """• pass a test: thi đỗ. • offer: đề nghị giúp. • calm: điềm tĩnh. • corner: góc cua. • examiner: giám khảo. • borrow: mượn.
Mẹo làm bài: câu hỏi có đáp án diễn đạt lại (he shouts = he would get angry); nghe ý chứ không chỉ nghe từ.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một người đàn ông gọi điện đặt thuê căn hộ nghỉ mát. Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Amy: Palm Beach Apartments, Amy speaking.
Mr Hughes: Good morning. I'd like to rent a flat for a family holiday.
Amy: Certainly. When would you like to come?
Mr Hughes: On the ninth of August, for twelve days.
Amy: And how many of you are there?
Mr Hughes: Four. My wife and I, and our two sons. Oh, and we need a flat with a big kitchen. The boys are always hungry.
Amy: That's fine. I've got a nice one on the third floor for ninety-five euros a day.
Mr Hughes: Can you see the sea from there?
Amy: You can see the swimming pool. The sea's behind the supermarket.
Mr Hughes: I see. Is there anything for teenagers to do?
Amy: There's a tennis court, and you can hire bicycles at the front desk.
Mr Hughes: Lovely. One more question. Do you allow musical instruments?
Amy: What kind of instruments?
Mr Hughes: My younger son plays the trumpet.
Amy: I'm very sorry, sir. I've just seen that August is full.""",
[
 ln("Starting date: 9th ___", "August", "“On the ninth of August”", "Ngày bắt đầu: 9 tháng Tám."),
 ln("The family will stay for ___ days.", "12|twelve", "“for twelve days”", "Thời gian ở: 12 ngày."),
 ln("The flat must have a big ___.", "kitchen", "“we need a flat with a big kitchen”", "Căn hộ phải có bếp rộng."),
 ln("Price: ___ euros a day", "95|ninety-five|ninety five", "“for ninety-five euros a day”", "Giá: 95 euro một ngày."),
 ln("From the flat you can see the swimming ___.", "pool", "“You can see the swimming pool.”", "Từ căn hộ nhìn thấy bể bơi."),
 ln("At the front desk you can hire ___.", "bicycles|bikes", "“you can hire bicycles at the front desk”", "Ở quầy lễ tân có thể thuê xe đạp."),
], """• rent: thuê (nhà). • hire: thuê (xe, đồ). • front desk: quầy lễ tân. • musical instrument: nhạc cụ. • full: kín chỗ.
Mẹo làm bài: khách hỏi về the sea nhưng câu trả lời là the pool; nghe hết câu trả lời.""")

build(49, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
