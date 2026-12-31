from kit9 import *

mcq = ([
 mc(G, "My sister bought a ___ bag at the craft fair.", "lovely small red silk|red lovely silk small|silk small lovely red|small red silk lovely", "Trật tự tính từ: ý kiến – kích cỡ – màu – chất liệu.", "lovely – small – red – silk.", ("Ý kiến phải đứng đầu.", "Chất liệu phải đứng cuối.", "Ý kiến phải đứng đầu."), "Chị tôi mua một chiếc túi lụa đỏ nhỏ xinh ở hội chợ thủ công."),
 mc(G, "Grandpa has trouble ___ people's names these days.", "remembering|to remember|remember|remembered", "have trouble + V-ing: gặp khó khăn khi.", "→ remembering.", ("Không dùng to V sau have trouble.", "Cần V-ing.", "Cần V-ing."), "Dạo này ông khó nhớ tên mọi người."),
 mc(G, "Most students in our class prefer ___ in small groups.", "to be taught|to be teaching|being teach|teach", "prefer + to be V3 (bị động): thích được.", "Học sinh được dạy → to be taught.", ("Chủ động tiếp diễn, sai nghĩa.", "Phải là being taught.", "Thiếu to và sai nghĩa."), "Hầu hết học sinh lớp tôi thích được dạy theo nhóm nhỏ."),
 mc(G, "___ the walls are, you can still hear the neighbours' television.", "Thick as|As thick|Thick although|Despite thick", "Tính từ + as + S + be: mặc dù.", "→ Thick as the walls are.", ("Sai trật tự.", "Không nói Thick although.", "Despite + danh từ."), "Tường dày thế mà vẫn nghe được tiếng ti vi nhà hàng xóm."),
 mc(G, "Children under twelve must be ___ by an adult.", "accompanied|accompany|accompanying|accompany with", "Bị động: must be + V3.", "→ accompanied by.", ("Cần V3 sau be.", "Dạng chủ động, sai nghĩa.", "accompany không đi với with ở đây."), "Trẻ dưới mười hai tuổi phải có người lớn đi cùng.", ["accompany|əˈkʌmpəni|đi cùng"]),
 mc(V, "The match was cancelled on ___ of the heavy rain.", "account|reason|cause|behalf", "on account of: vì.", "Cụm cố định → on account of.", ("Phải là for the reason.", "Không nói on cause of.", "on behalf of: thay mặt."), "Trận đấu bị hủy vì mưa to."),
 mc(V, "Our neighbour is always ___ his new car. We're tired of hearing about it.", "showing off|putting off|seeing off|taking off", "show off: khoe khoang.", "Nghe mãi phát chán → khoe.", ("put off: hoãn.", "see off: tiễn.", "take off: cất cánh, cởi."), "Bác hàng xóm lúc nào cũng khoe xe mới. Chúng tôi nghe phát chán."),
 mc(V, "Please ___ your toys before you go to bed.", "put away|put off|put on|put through", "put away: cất đi.", "toys → cất đồ chơi.", ("put off: hoãn.", "put on: mặc vào.", "put through: nối máy."), "Con cất đồ chơi đi rồi hẵng đi ngủ."),
 mc(V, "She was ___ for a broken wrist at the local hospital.", "treated|cured of|healed up|mended", "treat somebody for: chữa trị cho ai (bệnh gì).", "+ for a broken wrist → treated.", ("cure somebody of: chữa khỏi, đi với of.", "heal up: (vết thương) lành lại.", "mend: vá, sửa đồ."), "Cô ấy được điều trị gãy cổ tay ở bệnh viện địa phương."),
 mc(V, "The museum isn't closing for repairs; it's closing ___. It will never open again.", "permanently|temporarily|punctually|occasionally", "permanently: vĩnh viễn.", "never open again → permanently.", ("temporarily: tạm thời, trái nghĩa.", "punctually: đúng giờ.", "occasionally: thỉnh thoảng."), "Bảo tàng không đóng cửa để sửa; nó đóng cửa vĩnh viễn. Nó sẽ không mở lại nữa.", ["permanently|ˈpɜːmənəntli|vĩnh viễn"]),
 mc(V, "Even at seventy, my aunt has a ___ love of balloons.", "childlike|childish behaviour|children|child's", "childlike: hồn nhiên như trẻ thơ (nghĩa tốt).", "Trước love cần tính từ nghĩa tốt → childlike.", ("Cụm danh từ, không bổ nghĩa cho love.", "children: danh từ số nhiều, không bổ nghĩa cho love.", "a child's love of: tình yêu của một đứa trẻ, bà không phải trẻ con."), "Dù đã bảy mươi, bác tôi vẫn thích bóng bay một cách hồn nhiên như trẻ thơ."),
 mc(C, "“Good evening. I'd like to check in, please.” – “___”", "Certainly. Have you got a reservation?|Your flight has just left the hotel.|No, you can't have the bill.|Here's your change, sir.", "Lễ tân đáp khách nhận phòng.", "check in → hỏi khách đã đặt phòng chưa.", ("Chuyến bay không rời khách sạn.", "bill: hóa đơn, dùng khi trả phòng.", "change: tiền thừa, khi mua hàng."), "“Chào buổi tối. Tôi muốn nhận phòng.” – “Vâng ạ. Quý khách đã đặt phòng chưa?”"),
], """• Trật tự tính từ: ý kiến – kích cỡ – màu – chất liệu. • have trouble V-ing. • prefer to be V3. • Adj + as + S + be. • on account of; show off; put away; treat … for. • childlike khác childish.""")

wfs = ([
 fw("Whether he will win or not, he has shown that he is not afraid of being ___. (SPEAK)", "outspoken", "speak → outspoken: thẳng thắn.", "being + tính từ → outspoken.", "Dù thắng hay không, anh ấy đã cho thấy mình không ngại nói thẳng.", ["outspoken|aʊtˈspəʊkən|thẳng thắn"]),
 fw("It is ___ to drive without a licence in every country in Europe. (LEGAL)", "illegal", "legal → illegal: bất hợp pháp.", "Lái xe không bằng là trái luật → illegal.", "Ở mọi nước châu Âu, lái xe không có bằng là bất hợp pháp.", ["illegal|ɪˈliːɡl|bất hợp pháp"]),
 fw("If you are in trouble with the police, you should talk to a ___. (LAW)", "lawyer", "law → lawyer: luật sư.", "Sau a, talk to → danh từ chỉ người.", "Nếu gặp rắc rối với cảnh sát, bạn nên nói chuyện với luật sư.", ["lawyer|ˈlɔːjə|luật sư"]),
 fw("The sudden ___ of the bees worries fruit farmers. (APPEAR)", "disappearance", "appear → disappear → disappearance: sự biến mất.", "worries → nghĩa xấu, danh từ.", "Việc ong đột ngột biến mất khiến người trồng cây ăn quả lo lắng.", ["disappearance|ˌdɪsəˈpɪərəns|sự biến mất"]),
 fw("There is a strong ___ that it will snow in Sa Pa tonight. (PROBABLE)", "probability", "probable → probability: khả năng.", "Sau a strong cần danh từ → probability.", "Có nhiều khả năng tối nay tuyết sẽ rơi ở Sa Pa.", ["probability|ˌprɒbəˈbɪləti|khả năng"]),
 fw("Quite ___, I don't think your plan will work. (FRANK)", "frankly", "frank → frankly: thẳng thắn mà nói.", "Bổ nghĩa cho cả câu → trạng từ.", "Nói thật, tôi không nghĩ kế hoạch của bạn sẽ thành công.", ["frankly|ˈfræŋkli|thẳng thắn mà nói"]),
 fw("Washing your hands often will ___ the risk of catching flu. (MINIMUM)", "minimize|minimise", "minimum → minimize: giảm đến mức thấp nhất.", "Sau will cần động từ → minimize.", "Rửa tay thường xuyên sẽ giảm tối đa nguy cơ mắc cúm.", ["minimize|ˈmɪnɪmaɪz|giảm thiểu"]),
 fw("The country began to ___ in the 1960s, when many factories were built. (INDUSTRY)", "industrialize|industrialise", "industry → industrial → industrialize: công nghiệp hóa.", "Sau began to cần động từ.", "Đất nước bắt đầu công nghiệp hóa vào những năm 1960, khi nhiều nhà máy được xây dựng.", ["industrialize|ɪnˈdʌstriəlaɪz|công nghiệp hóa"]),
], """• outspoken. • illegal, lawyer. • disappearance, probability. • frankly. • -ize: minimize, industrialize.""")

errors = ([
 fix("The roof of this house is in need [for] repair.", "of", "in need of: cần.", "→ in need of repair.", "Mái ngôi nhà này cần được sửa."),
 fix("It's already nine o'clock and Bin hasn't woken up [already].", "yet", "yet trong câu phủ định hoàn thành.", "hasn't … yet.", "Đã chín giờ rồi mà Bin vẫn chưa dậy."),
 fix("My mother [is used to] ride a buffalo to school when she was a girl.", "used to", "used to V: đã từng (thói quen quá khứ).", "ride (V nguyên mẫu) → used to.", "Hồi nhỏ mẹ tôi thường cưỡi trâu tới trường."),
 fix("The baby tried [stand] up, but he fell down again.", "to stand|standing", "try to V: cố gắng.", "→ tried to stand.", "Em bé cố đứng dậy nhưng lại ngã."),
 fix("I looked for some milk in the fridge, but there wasn't [some].", "any", "any trong câu phủ định.", "wasn't → any.", "Tôi tìm sữa trong tủ lạnh nhưng không còn chút nào."),
], """• in need of. • hasn't … yet. • used to V khác be used to V-ing. • try to V. • not … any.""")

preps = ([
 pp("The old king passed ___ peacefully in his sleep.", "away|on", "pass away: qua đời.", "→ passed away.", "Vị vua già qua đời thanh thản trong giấc ngủ."),
 pp("We've run ___ of eggs, so I can't make a cake.", "out", "run out of: hết.", "→ run out of.", "Nhà hết trứng rồi nên tôi không làm bánh được."),
 pp("You are ___ no obligation to answer these questions; just skip them if you like.", "under", "under no obligation to: không bắt buộc phải.", "→ under no obligation.", "Bạn không bắt buộc phải trả lời những câu hỏi này; cứ bỏ qua nếu muốn."),
 pp("The teacher was surprised ___ how much we had learned.", "at|by", "surprised at/by: ngạc nhiên về.", "→ surprised at.", "Cô giáo ngạc nhiên vì chúng tôi đã học được nhiều đến thế."),
 pp("The pay is not in line ___ the difficulty of the job.", "with", "in line with: tương xứng với.", "→ in line with.", "Tiền công không tương xứng với độ khó của công việc."),
], """• pass away; run out of; under no obligation; surprised at/by; in line with.""")

cl = ("Đọc bài về nghề nếm trà và chọn phương án đúng nhất cho mỗi chỗ trống.",
"""Mrs Thoa drinks about two hundred cups of tea a day, or rather, she tastes them. She works for a tea company in Thai Nguyen, and her job is to {1} which leaves are good enough to be sold.

“People think that it is an easy way to {2} a living,” she says, “but it took me five years to learn.” Every morning a long row of white cups is {3} for her. She takes a spoonful from each, keeps it in her mouth for a few seconds and then spits it {4}. From the taste alone she can tell how high the tea was grown and {5} it rained too much that month.

Of course there are rules. She is not {6} to wear perfume, and she never eats garlic or chilli before work. A cold is a small disaster, because if she can't smell, she can't taste {7}.

Will machines do her job one day? Mrs Thoa is not {8} about that. “A machine can tell you what is in the cup,” she smiles, “but it can't tell you whether it's nice.\"""",
[
 ("decide|agree|persuade|suggest to", "decide which: quyết định cái nào.", "Bà chọn lá trà đủ ngon → decide.", ("agree: đồng ý.", "persuade cần tân ngữ chỉ người.", "Thừa to.")),
 ("earn|win|gain up|do", "earn a living: kiếm sống.", "Cụm cố định → earn a living.", ("win: thắng.", "Không nói gain up.", "Không nói do a living.")),
 ("prepared|repaired|preparing|compared", "Bị động: is prepared.", "Hàng chén được chuẩn bị sẵn.", ("repair: sửa.", "Cần V3.", "compare: so sánh.")),
 ("out|off|over|down with", "spit something out: nhổ ra.", "→ spits it out.", ("Không nói spit off.", "Không nói spit it over.", "Thừa with.")),
 ("whether|that|unless|although", "whether: liệu có … không.", "can tell whether it rained too much.", ("that không hợp: bà phân biệt có hay không.", "unless: trừ khi.", "although: mặc dù.")),
 ("allowed|let|agreed|permit", "be allowed to V: được phép.", "→ is not allowed to wear.", ("let không dùng be let to V.", "agree: đồng ý.", "Cần V3: permitted.")),
 ("either|neither|too|also", "either cuối câu phủ định: cũng không.", "can't … can't taste either.", ("neither không đi với can't.", "too dùng trong câu khẳng định.", "also không đứng cuối câu phủ định.")),
 ("worried|worry|worrying|worries", "be worried about: lo lắng về.", "is not worried about.", ("Sau is cần tính từ.", "worrying tả điều gây lo lắng.", "worries là động từ/danh từ.")),
],
"""• decide which; earn a living; spit out; whether; be allowed to V; not … either; worried about.""",
"""Bà Thoa uống khoảng hai trăm chén trà mỗi ngày, hay đúng hơn là bà nếm chúng. {1}Bà làm cho một công ti chè ở Thái Nguyên, và việc của bà là quyết định loại lá nào đủ ngon để bán.

{2}“Người ta nghĩ đó là cách kiếm sống dễ dàng,” bà nói, “nhưng tôi mất năm năm mới học được.” {3}Mỗi sáng, một dãy dài chén trắng được chuẩn bị sẵn cho bà. {4}Bà múc một thìa từ mỗi chén, ngậm vài giây rồi nhổ ra. {5}Chỉ từ mùi vị, bà có thể biết chè được trồng ở độ cao nào và tháng đó mưa có nhiều quá không.

Tất nhiên là có quy tắc. {6}Bà không được phép dùng nước hoa, và không bao giờ ăn tỏi hay ớt trước giờ làm. {7}Bị cảm là một tai họa nhỏ, vì nếu không ngửi được thì bà cũng không nếm được.

Liệu một ngày nào đó máy móc có làm việc của bà không? {8}Bà Thoa không lo về chuyện đó. “Máy có thể cho ta biết trong chén có gì,” bà mỉm cười, “nhưng không thể cho ta biết nó có ngon không.\"""")

reading = ("Đọc bài về một ngôi trường thử sống chậm và chọn phương án đúng nhất cho mỗi câu hỏi.",
"""Last February, our school rang its bell for the last time. There had been a bell every forty-five minutes since the school opened, and nobody had ever thought about it. Then a doctor came to give a talk about stress. She asked us to put a hand on our hearts and wait for the bell. When it rang, she told us to count. "You see?" she said. "Your heart thinks there's a fire. Nine times a day."

So the head teacher decided on an experiment. For one month there would be no bell. Clocks were hung in every classroom, and each lesson would simply end when the teacher said so. The break in the middle of the morning became ten minutes longer.

The first week was a mess. Some classes finished early, others forgot to finish at all, and the canteen ran out of noodles because everybody came at once. A few parents phoned to complain. "Life has bells," one father said. "Children must get used to them."

But slowly things changed. Teachers began to notice when a class was tired. Students started looking at the clock and packing their books without being told. The school nurse, who had expected no difference, reported that visits for headaches had fallen by a third. When the month was over, we voted, and 81 per cent of us wanted to keep the silence.

The old bell is in a glass box near the front door now. Visitors often ask whether it is valuable. "It is to us," the head teacher answers. "It reminds us that you can change something just because you have finally listened to it.\"""",
[
 ask("What did the doctor want to show?", "How the bell affected the students' bodies|How to act when there is a fire|How old the bell was|How to count in English", "Suy luận: “Your heart thinks there's a fire.”", "Chuông reo làm tim đập nhanh → chuông gây căng thẳng.", ("“fire” chỉ là cách so sánh.", "Bài không nói tuổi của chuông.", "Đếm để thấy nhịp tim."), "Bác sĩ muốn cho thấy điều gì? – Tiếng chuông ảnh hưởng tới cơ thể học sinh thế nào."),
 ask("What happened in the first week?", "There was a lot of confusion.|Everybody was happier at once.|The clocks stopped working.|Lessons became shorter for all classes.", "Tìm ý: “The first week was a mess.”", "Lớp tan sớm, lớp quên tan, căng tin hết mì → lộn xộn.", ("Phụ huynh còn gọi điện phàn nàn.", "Bài không nói đồng hồ hỏng.", "Có lớp quên cả tan."), "Tuần đầu có chuyện gì? – Rất lộn xộn."),
 ask("The father who phoned thought that ___.", "children should learn to live with bells|the bell was too loud|the break was too short|the canteen needed more food", "Tìm ý: “Life has bells. Children must get used to them.”", "Ông cho rằng trẻ phải quen với chuông.", ("Ông không chê chuông to.", "Ông không nhắc tới giờ nghỉ.", "Ông không nhắc tới căng tin."), "Người bố gọi điện nghĩ rằng trẻ em nên học cách sống với tiếng chuông."),
 ask("What surprised the nurse?", "Fewer students came to her with headaches.|More students were ill.|Students asked for longer breaks.|Teachers were more tired.", "Tìm ý: “who had expected no difference, reported that visits for headaches had fallen by a third”.", "Cô tưởng không có gì khác, nhưng số học sinh đau đầu giảm một phần ba.", ("Số lượt tới phòng y tế vì đau đầu giảm.", "Bài không nói học sinh xin thêm giờ nghỉ.", "Bài không nói giáo viên mệt hơn."), "Điều gì làm cô y tế ngạc nhiên? – Ít học sinh tới vì đau đầu hơn."),
 ask("Why does the school keep the old bell?", "As a reminder that things can be changed|Because it is made of gold|To use it again next year|To sell it to a visitor", "Tìm ý ở câu cuối: “It reminds us that you can change something…”", "Giữ chuông để nhớ rằng ta có thể thay đổi.", ("Chuông quý với trường vì ý nghĩa của nó.", "Học sinh đã bỏ phiếu giữ sự yên lặng.", "Bài không nói bán chuông."), "Vì sao trường giữ chiếc chuông cũ? – Để nhắc rằng mọi thứ có thể thay đổi."),
], """• stress: căng thẳng. • experiment: thử nghiệm. • mess: sự lộn xộn. • at once: cùng một lúc. • fall by a third: giảm một phần ba. • vote: bỏ phiếu.
Mẹo làm bài: “had expected no difference” cho biết điều xảy ra sau đó là bất ngờ.""",
"""Tháng Hai vừa rồi, trường tôi rung chuông lần cuối cùng. Từ khi trường mở cửa, cứ bốn mươi lăm phút lại có một hồi chuông, và chưa ai từng nghĩ về nó. Rồi một bác sĩ tới nói chuyện về căng thẳng. Bà bảo chúng tôi đặt tay lên tim và đợi chuông. Khi chuông reo, bà bảo chúng tôi đếm. "Thấy chưa?" bà nói. "Tim các em tưởng là có cháy. Chín lần một ngày."

Thế là thầy hiệu trưởng quyết định làm một thử nghiệm. Trong một tháng sẽ không có chuông. Đồng hồ được treo ở mọi lớp, và mỗi tiết học đơn giản là kết thúc khi giáo viên nói. Giờ nghỉ giữa buổi sáng dài thêm mười phút.

Tuần đầu thật lộn xộn. Có lớp tan sớm, có lớp quên cả tan, và căng tin hết mì vì mọi người tới cùng một lúc. Vài phụ huynh gọi điện phàn nàn. "Cuộc đời có những hồi chuông," một ông bố nói. "Trẻ con phải quen với chúng."

Nhưng mọi thứ dần thay đổi. Giáo viên bắt đầu nhận ra khi nào lớp mệt. Học sinh bắt đầu nhìn đồng hồ và cất sách vở mà không cần ai nhắc. Cô y tế, người vốn nghĩ sẽ chẳng có gì khác, báo rằng số lượt đến vì đau đầu đã giảm một phần ba. Khi hết tháng, chúng tôi bỏ phiếu, và 81 phần trăm muốn giữ sự yên lặng.

Chiếc chuông cũ giờ nằm trong hộp kính gần cửa chính. Khách thường hỏi nó có giá trị không. "Với chúng tôi thì có," thầy hiệu trưởng trả lời. "Nó nhắc chúng tôi rằng ta có thể thay đổi một điều chỉ vì cuối cùng ta đã chịu lắng nghe nó.\"""")

op = ("Đọc bài về loài kiến cắt lá và điền MỘT từ thích hợp vào mỗi chỗ trống.",
"""If you walk through a forest in Central America, you may see a thin green line moving {1} the ground. Look closer, and you will find thousands of ants, each carrying a piece of leaf {2} is bigger than its own body.

These are leafcutter ants. Most people think that they eat the leaves, {3} they do not. The ants take them down to their nest and use them to grow a kind {4} fungus. This is their real food. In other words, they are farmers, and ants like these have {5} farming for about fifty million years, much longer {6} we have.

Everyone in the nest has a job. The biggest ants are soldiers and the smallest {7} care of the garden. Some even ride on top of the leaves in {8} to protect the carriers from flies. Next time somebody tells you that farming was invented by people, you will know what to say.""",
[
 ("across|along|over|on", "move across the ground: di chuyển trên mặt đất.", "→ moving across/along the ground."),
 ("which|that", "Đại từ quan hệ thay cho vật, làm chủ ngữ.", "a piece of leaf which is bigger."),
 ("but|yet|though|although", "Nối hai ý trái ngược.", "Mọi người nghĩ … nhưng không phải → but."),
 ("of", "a kind of: một loại.", "→ a kind of fungus."),
 ("been|practised|practiced|done", "Hiện tại hoàn thành tiếp diễn: have been V-ing.", "have been farming for."),
 ("than", "So sánh hơn: longer than.", "→ much longer than we have."),
 ("take", "take care of: chăm sóc.", "→ take care of the garden."),
 ("order", "in order to V: để.", "→ in order to protect."),
],
"""• across the ground; a leaf which; but; a kind of; have been V-ing for; longer than; take care of; in order to.""",
"""{1}Nếu đi bộ qua một khu rừng ở Trung Mỹ, bạn có thể thấy một vệt xanh mảnh di chuyển trên mặt đất. {2}Nhìn gần hơn, bạn sẽ thấy hàng nghìn con kiến, mỗi con mang một mẩu lá lớn hơn cả cơ thể nó.

Đó là kiến cắt lá. {3}Hầu hết mọi người nghĩ chúng ăn lá, nhưng không phải vậy. {4}Kiến mang lá xuống tổ và dùng để trồng một loại nấm. Đây mới là thức ăn thật sự của chúng. {5}{6}Nói cách khác, chúng là nông dân, và những loài kiến như thế này đã làm nông khoảng năm mươi triệu năm, lâu hơn chúng ta nhiều.

Trong tổ ai cũng có việc. {7}Những con kiến to nhất là lính, còn những con nhỏ nhất chăm sóc khu vườn. {8}Một số con thậm chí cưỡi trên lá để bảo vệ những con khuân vác khỏi ruồi. Lần tới khi có người bảo bạn rằng con người phát minh ra nghề nông, bạn sẽ biết phải nói gì.""")

rws = ([
 re_("The newspaper said the mayor was wrong to close the park. → The newspaper criticized the mayor ___ the park.", ["for closing", "for having closed"], "criticize somebody for V-ing: chỉ trích ai vì.", "→ for closing.", "Tờ báo chỉ trích thị trưởng vì đóng cửa công viên."),
 re_("People believe that the climbers died in the storm. → The climbers ___ in the storm.", ["are believed to have died", "are believed to have been killed"], "be believed to have V3.", "died → to have died.", "Người ta tin rằng những người leo núi đã chết trong cơn bão."),
 re_("When Giang was asked about his plans, he just smiled. → On ___ about his plans, Giang just smiled.", ["being asked"], "On + V-ing (bị động: being V3): khi.", "was asked → being asked.", "Khi được hỏi về kế hoạch của mình, Giang chỉ mỉm cười."),
 re_("As a tree gets taller, it needs more water. → The taller a tree gets, ___ it needs.", ["the more water"], "The + so sánh hơn …, the + so sánh hơn ….", "→ the more water.", "Cây càng cao thì càng cần nhiều nước."),
 re_("Although her eyesight is poor, Grandma still knits every day. → In spite ___, Grandma still knits every day.", ["of her poor eyesight", "of having poor eyesight", "of the fact that her eyesight is poor", "of her bad eyesight", "of her weak eyesight"], "In spite of + N/V-ing.", "her eyesight is poor → her poor eyesight.", "Dù mắt kém, ngày nào bà vẫn đan len."),
 re_("I last ate ice cream in August. → I haven't ___ August.", ["eaten ice cream since", "had ice cream since", "eaten any ice cream since", "had any ice cream since"], "haven't V3 since + mốc thời gian.", "last ate in → haven't eaten since.", "Từ tháng Tám tới giờ tôi chưa ăn kem."),
], """• criticize somebody for V-ing. • be believed to have V3. • On being asked. • The taller …, the more …. • In spite of + N. • haven't V3 since.""")

kws = ([
 key("I'm not sorry that I left the city. (REGRETS) → I have ___ leaving the city.", ["no regrets about", "no regrets at all about", "no regrets over", "no regrets at"], "have no regrets about: không hối tiếc.", "→ no regrets about.", "Tôi không hối tiếc vì đã rời thành phố."),
 key("My uncle isn't planning to sell his land. (INTENTION) → My uncle has ___ his land.", ["no intention of selling"], "have no intention of V-ing: không có ý định.", "→ no intention of selling.", "Chú tôi không có ý định bán đất."),
 key("They said that the fire was the cook's fault. (BLAMED) → They ___ the fire.", ["blamed the cook for"], "blame somebody for something: đổ lỗi cho ai.", "→ blamed the cook for.", "Họ đổ lỗi cho người đầu bếp về đám cháy."),
 key("Huy and his roommate were good friends. (GOT) → Huy ___ his roommate.", ["got on well with", "got along well with", "got on very well with", "got along very well with", "got on with", "got along with"], "get on well with: hòa hợp với.", "→ got on well with.", "Huy rất hòa hợp với bạn cùng phòng."),
 key("It's useless to call him; his phone is off. (POINT) → There's ___ him; his phone is off.", ["no point in calling", "no point calling"], "There's no point (in) V-ing: vô ích.", "→ no point in calling.", "Gọi cho anh ấy cũng vô ích; điện thoại anh ấy tắt rồi."),
], """• have no regrets about. • have no intention of V-ing. • blame somebody for. • get on well with. • There's no point in V-ing.""")

la = ("Nghe và chọn đáp án đúng", "Em sẽ nghe một chương trình phát thanh phỏng vấn Zara, tay trống của một ban nhạc. Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.",
"""Host: Our guest today is Zara Bright, who plays the drums. Zara, when did you start?
Zara: When I was six. I used my mother's cooking pots. She wasn't very pleased.
Host: I can imagine! Did she buy you a drum?
Zara: No, my grandfather did. He lived on a farm, so I could play there and nobody heard me except the sheep.
Host: And did you have lessons?
Zara: Not at first. I listened to records and copied them. I had my first teacher when I was thirteen.
Host: What did you learn from him?
Zara: To play quietly. Anyone can hit a drum hard. Playing softly is the difficult part.
Host: Is it hard work, being in a band?
Zara: The concerts are wonderful. What I don't like is the travelling. We spend hours and hours on a bus.
Host: What do you do to stay healthy?
Zara: I swim every day. Drummers often have bad backs, and swimming helps.
Host: And what's next for you?
Zara: I'm writing a book for children, about a mouse who plays the drums. My daughter is drawing the pictures.
Host: How lovely! And does your daughter play?
Zara: She does. The violin, thank goodness.""",
[
 lq("What did Zara first play on?", "Things from the kitchen|A drum from her mother|Her grandfather's violin|A box on the farm", "“I used my mother's cooking pots.”", ("Mẹ không mua trống cho Zara.", "Đàn vi-ô-lông là của con gái Zara.", "Ở trang trại, cô chơi chiếc trống ông mua."), "Ban đầu Zara chơi trên cái gì? – Đồ trong bếp."),
 lq("Why was the farm a good place to play?", "She didn't disturb anybody.|Her teacher lived there.|The sheep liked music.|It was near a concert hall.", "“I could play there and nobody heard me except the sheep.”", ("Mười ba tuổi cô mới có thầy.", "Bài không nói cừu thích nhạc.", "Bài không nhắc tới phòng hòa nhạc."), "Vì sao trang trại là nơi tốt để chơi? – Cô không làm phiền ai."),
 lq("What was the most important thing her teacher taught her?", "How to play softly|How to hit the drum hard|How to read music|How to copy records", "“To play quietly. Anyone can hit a drum hard.”", ("Zara nói ai cũng đánh mạnh được.", "Bài không nhắc tới đọc nhạc.", "Cô tự nghe và bắt chước trước khi có thầy."), "Điều quan trọng nhất thầy dạy cô là gì? – Chơi nhẹ nhàng."),
 lq("What does Zara dislike about her job?", "The long journeys|The loud concerts|The other musicians|The early mornings", "“What I don't like is the travelling.”", ("Cô nói các buổi diễn rất tuyệt.", "Bài không nói cô ghét đồng đội.", "Bài không nhắc tới buổi sáng."), "Zara không thích điều gì trong nghề? – Những chuyến đi dài."),
 lq("What is Zara doing now?", "Writing a story|Learning to draw|Teaching her daughter the drums|Buying a violin", "“I'm writing a book for children, about a mouse who plays the drums.”", ("Con gái cô vẽ tranh.", "Con gái cô chơi vi-ô-lông.", "Bài không nói cô mua đàn."), "Hiện Zara đang làm gì? – Viết một câu chuyện."),
], """• drums: trống. • pot: nồi. • record: đĩa nhạc. • softly = quietly: nhẹ, khẽ. • thank goodness: ơn trời.
Mẹo làm bài: What I don't like is … nhấn mạnh ngay điều người nói không thích.""")

lb = ("Nghe và điền từ", "Em sẽ nghe một cô giáo dặn học sinh về chuyến đi xem giải bơi. Hoàn thành ghi chú, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.",
"""Miss Hall: Right, everybody, listen, please. Here is the plan for our trip to the swimming championship next Wednesday.
Miss Hall: We're not going by coach this time. The train is faster, and it stops right behind the pool.
Miss Hall: Please be at the station at a quarter to eight. The train leaves at eight o'clock, and it won't wait for us.
Miss Hall: You'll need a packed lunch. The cafe at the pool is small and very expensive.
Miss Hall: It's hot inside the building, even in winter, so wear a T-shirt under your coat.
Miss Hall: In the morning we'll watch the diving, and after lunch there are the races. Our own Emily is swimming at half past two!
Miss Hall: After the last race, you can meet one of the swimmers and ask questions. So please prepare one question each.
Miss Hall: We'll be back here at about seven in the evening. Give me your parents' letter by Monday, or you can't come.""",
[
 ln("Travel by: ___", "train", "“We're not going by coach this time. The train is faster”", "Đi bằng: tàu hỏa."),
 ln("Bring a packed ___.", "lunch", "“You'll need a packed lunch.”", "Mang theo: bữa trưa đóng hộp."),
 ln("Wear a ___ under your coat.", "T-shirt|t shirt|tshirt|tee shirt", "“wear a T-shirt under your coat.”", "Mặc áo phông bên trong áo khoác."),
 ln("In the morning: watch the ___", "diving", "“In the morning we'll watch the diving”", "Buổi sáng: xem nhảy cầu."),
 ln("Each student prepares one ___.", "question", "“please prepare one question each.”", "Mỗi học sinh chuẩn bị một câu hỏi."),
 ln("Parents' letter: give it to the teacher by ___", "Monday", "“Give me your parents' letter by Monday”", "Thư của phụ huynh: nộp chậm nhất vào thứ Hai."),
], """• championship: giải vô địch. • coach: xe khách. • packed lunch: bữa trưa mang theo. • diving: môn nhảy cầu.
Mẹo làm bài: We're not going by … this time là bẫy; đáp án nằm ở câu ngay sau.""")

build(32, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la, lb)
