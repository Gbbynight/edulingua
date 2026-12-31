from kit7 import *

mcq = (
 mc(G, "This is the second time I ___ this museum.", "have visited|visit|am visiting|visited", "This is the first/second time + hiện tại hoàn thành.", "the second time → have visited.", ("Không dùng hiện tại đơn.", "Không dùng tiếp diễn.", "Đi với It was."), "Đây là lần thứ hai tôi đến thăm bảo tàng này."),
 mc(G, "I was going to my friend's house when my mother ___ me to come home.", "called|calls|has called|was calling", "Quá khứ tiếp diễn + when + quá khứ đơn.", "việc xen vào → called.", ("Câu ở quá khứ.", "Không dùng hiện tại hoàn thành.", "Việc ngắn xen vào dùng quá khứ đơn."), "Tôi đang đến nhà bạn thì mẹ gọi về."),
 mc(G, "I think someone is behind us. We ___!", "are being followed|are following|follow|have followed", "Bị động hiện tại tiếp diễn.", "Chúng ta đang bị theo dõi.", ("Chủ động, sai nghĩa.", "Chủ động, sai nghĩa.", "Chủ động, sai nghĩa."), "Mình nghĩ có ai đó phía sau. Chúng ta đang bị theo dõi!"),
 mc(G, "The lady ___ to the headmaster is Hung's mother.", "talking|talked|talks|is talking", "V-ing rút gọn mệnh đề quan hệ.", "The lady who is talking → talking.", ("Người nói → chủ động, không dùng V3.", "Câu đã có động từ is.", "Câu đã có động từ is."), "Người phụ nữ đang nói chuyện với thầy hiệu trưởng là mẹ Hùng."),
 mc(G, "If they checked their work more carefully, they ___ so many mistakes.", "wouldn't make|won't make|don't make|didn't make", "Điều kiện loại 2: If + quá khứ đơn, would + V.", "checked → wouldn't make.", ("Đi với loại 1.", "Đi với hiện tại.", "Cần would ở mệnh đề chính."), "Nếu họ kiểm tra bài kĩ hơn, họ sẽ không mắc nhiều lỗi thế."),
 mc(G, "General Vo Nguyen Giap, ___ was born in Quang Binh, was once a history teacher.", "who|that|whose|whom", "Mệnh đề quan hệ có dấu phẩy: who.", "who was born.", ("Sau dấu phẩy không dùng that.", "whose + danh từ.", "whom là tân ngữ."), "Đại tướng Võ Nguyên Giáp, người sinh ở Quảng Bình, từng là thầy giáo dạy Lịch sử."),
 mc(G, "Could you pass me ___ salt, please?", "the|a|an|many", "the: vật đã xác định (lọ muối trên bàn).", "pass me the salt.", ("salt không đếm được.", "salt không đếm được.", "many + danh từ đếm được."), "Bạn chuyển giúp mình lọ muối được không?"),
 mc(V, "The price of petrol has ___ a lot, so many people now go by bus.", "increased|grown up|lifted|become", "increase: tăng.", "Giá tăng nên đi xe buýt.", ("grow up: lớn lên (người).", "lift: nâng (cần tân ngữ).", "become + tính từ/danh từ."), "Giá xăng tăng nhiều nên giờ nhiều người đi xe buýt."),
 mc(V, "Water becomes ice at zero ___.", "degrees|grades|metres|marks", "degree: độ (nhiệt độ).", "zero degrees.", ("grade: lớp, điểm.", "metre: mét.", "mark: điểm."), "Nước thành băng ở không độ."),
 mc(C, "“Would you mind putting out your cigarette?” – “___”", "No, of course not.|Yes, of course.|No, thank you.|I don't smoke it.", "Would you mind …? đồng ý bằng No, of course not.", "Không phiền, sẽ tắt ngay.", ("Yes nghĩa là có phiền.", "Dùng từ chối lời mời.", "Không hợp ngữ cảnh."), "“Anh tắt thuốc lá được không?” – “Vâng, tất nhiên rồi.”"),
 """• the second time + have V3. • was going when. • are being followed. • the lady talking to. • If loại 2. • , who …. • the salt. • increase. • zero degrees. • No, of course not.""")

verbs = (
 vb("Hardly had he sat down when his phone ___ (ring).", "rang", "Hardly had … V3 when + quá khứ đơn.", "when → rang.", "Anh ấy vừa ngồi xuống thì điện thoại reo."),
 vb("Can you imagine what I ___ (find) in the attic yesterday?", "found", "yesterday → quá khứ đơn.", "find → found.", "Bạn có tưởng tượng được hôm qua tôi tìm thấy gì trên gác mái không?"),
 vb("The thief was made ___ (pay) back the money.", "to pay", "be made + to V.", "was made → to pay.", "Tên trộm bị buộc trả lại tiền."),
 vb("I'll have finished lunch before you ___ (arrive).", "arrive", "Mệnh đề before chỉ tương lai dùng hiện tại đơn.", "before → arrive.", "Tôi sẽ ăn trưa xong trước khi bạn đến."),
 vb("Please stop ___ (argue)! I'm trying to work.", "arguing", "stop + V-ing: ngừng.", "stop → arguing.", "Đừng cãi nhau nữa! Tôi đang cố làm việc."),
 """• Hardly … when + quá khứ đơn. • found. • be made to V. • before + hiện tại đơn. • stop V-ing.""")

wfs = (
 fw("My sister is a good ___; she sings and dances very well. (ENTERTAIN)", "entertainer", "entertain → entertainer: người làm trò giải trí.", "a good + danh từ chỉ người.", "Chị tôi là người biểu diễn giỏi; chị hát và múa rất hay.", ["entertainer|ˌentəˈteɪnə(r)|người biểu diễn giải trí"]),
 fw("Bell ___ showed his invention to the public in 1876. (SUCCESS)", "successfully", "success → successfully (trạng từ).", "Bổ nghĩa cho showed.", "Bell trình diễn thành công phát minh trước công chúng năm 1876.", ["successfully|səkˈsesfəli|một cách thành công"]),
 fw("There are two ___ a day from Da Nang to Phu Quoc. (FLY)", "flights", "fly → flight: chuyến bay; two + số nhiều.", "two + danh từ số nhiều.", "Mỗi ngày có hai chuyến bay từ Đà Nẵng đến Phú Quốc.", ["flight|flaɪt|chuyến bay"]),
 fw("My cousin is good at science and wants to be an ___. (ENGINE)", "engineer", "engine → engineer: kĩ sư.", "wants to be an + nghề.", "Anh họ tôi giỏi khoa học và muốn làm kĩ sư.", ["engineer|ˌendʒɪˈnɪə(r)|kĩ sư"]),
 fw("It was ___ of you to leave the door open all night. (CARE)", "careless", "care → careless: bất cẩn.", "Để cửa mở cả đêm → bất cẩn.", "Bạn thật bất cẩn khi để cửa mở cả đêm.", ["careless|ˈkeələs|bất cẩn"]),
 """• entertain → entertainer. • success → successfully. • fly → flight. • engine → engineer. • care → careless.""")

errors = (
 fix("If I [will see] Nga, I will give her your message.", "see", "Mệnh đề if loại 1 dùng hiện tại đơn.", "will see → see.", "Nếu gặp Nga, tôi sẽ chuyển lời của bạn."),
 fix("This is the [worse] storm we have had for ten years.", "worst", "the + so sánh nhất: worst.", "worse → worst.", "Đây là cơn bão tệ nhất trong mười năm qua."),
 fix("My brother is good at [draw] cartoons.", "drawing", "good at + V-ing.", "draw → drawing.", "Anh tôi giỏi vẽ hoạt hình."),
 fix("Some of the [milks] in the fridge has gone bad.", "milk", "milk không đếm được.", "milks → milk.", "Một ít sữa trong tủ lạnh đã hỏng."),
 fix("They [have moved] to Hai Phong in 2019.", "moved", "in 2019 → quá khứ đơn.", "have moved → moved.", "Họ chuyển đến Hải Phòng năm 2019."),
 """• If + hiện tại đơn. • the worst. • good at V-ing. • milk không đếm được. • in 2019 + quá khứ đơn.""")

preps = (
 pp("He was so angry that he threw a book ___ the wall.", "at|against", "throw at: ném vào.", "threw … at.", "Anh ấy tức đến mức ném cuốn sách vào tường."),
 pp("We've been friends ___ more than five years.", "for", "for + khoảng thời gian.", "five years → for.", "Chúng tôi là bạn hơn năm năm rồi."),
 pp("This is our stop. Let's get ___ the bus.", "off", "get off: xuống xe.", "Đến trạm rồi → xuống.", "Đến trạm của chúng ta rồi. Xuống xe thôi."),
 pp("I'm worried ___ my dog. It hasn't eaten all day.", "about", "worried about: lo lắng về.", "worried + about.", "Tôi lo cho con chó. Cả ngày nó chưa ăn gì."),
 pp("Mrs. Thu paid thirty thousand dong ___ the mangoes.", "for", "pay … for: trả tiền cho.", "paid … for.", "Bà Thu trả ba mươi nghìn đồng mua xoài."),
 """• throw at • for + khoảng thời gian • get off • worried about • pay for""")

cl = ("""In the mountains of Venezuela there are villages that no car can reach. For many years the children there had very few books. Then a university had an {1}: why not send the books by mule? The mules know the narrow paths well, and they {2} carry heavy bags without falling.

Twice a week, two or three mules leave the valley {3} their bags full of books. When they reach a village, the children shout “Bibliomula!” and run to meet them. There is no time {4} waste. The books are spread out under a tree, somebody reads a story aloud, and everyone chooses something to borrow. Two weeks later the mules come back with new ones.

Diana, a teacher, says the mules have changed the lives of the villagers. Even parents have started {5}. Similar libraries travel by camel in Kenya and by boat in Laos.""", [
 ("idea|advice|information|mind", "have an idea: nảy ra ý tưởng.", "an + idea.", ("advice không đếm được.", "information không đếm được.", "Không nói have a mind ở nghĩa này.")),
 ("can|must|should|need", "can: có thể.", "có thể chở túi nặng.", ("must: phải.", "should: nên.", "need: cần.")),
 ("with|by|of|for", "with + O + adj: với.", "with their bags full of books.", ("by: bằng.", "of: của.", "for: cho.")),
 ("to|for|of|in", "no time to V.", "no time to waste.", ("for + danh từ/V-ing.", "Sai giới từ.", "Sai giới từ.")),
 ("reading|read|reads|to be read", "start + V-ing/to V.", "have started reading.", ("Cần to read hoặc reading.", "Sai dạng.", "Bị động, sai nghĩa.")),
], """• have an idea. • can carry. • with their bags full. • no time to V. • start reading.""",
"""Ở vùng núi Venezuela có những ngôi làng mà ô tô không đến được. Nhiều năm trẻ em ở đó có rất ít sách. Rồi một trường đại học nảy ra {1} ý tưởng: sao không gửi sách bằng la? Con la biết rõ những lối mòn hẹp, và chúng {2} có thể chở túi nặng mà không ngã.

Mỗi tuần hai lần, hai ba con la rời thung lũng {3} với những chiếc túi đầy sách. Khi chúng đến làng, bọn trẻ hét “Bibliomula!” và chạy ra đón. Không có thời gian {4} để lãng phí. Sách được bày dưới gốc cây, ai đó đọc to một câu chuyện, và mỗi người chọn một cuốn để mượn. Hai tuần sau đàn la quay lại với sách mới.

Cô giáo Diana nói đàn la đã thay đổi cuộc sống dân làng. Ngay cả bố mẹ cũng bắt đầu {5} đọc sách. Những thư viện tương tự đi bằng lạc đà ở Kenya và bằng thuyền ở Lào.""")

reading = ("""People say that an elephant never forgets, and science shows that there is some truth in this. Elephants live in families that are led by the oldest female. She may be sixty years old, and she remembers where water can be found in the driest years. Families with an old leader lose fewer babies when the rains do not come.

Elephants also remember friends. In 1999 two circus elephants, Shirley and Jenny, met in a park in the United States. At once they became very excited and tried to touch each other through the bars. The keepers were puzzled. Later they discovered that the two animals had worked in the same circus for a few months, twenty-three years before.

They are kind, too. When one elephant is hurt, others stay with it and help it to stand. They have been seen covering dead elephants with leaves and standing beside them for hours.

Sadly, every year thousands of elephants are killed for their tusks. When an old female dies, her family loses more than a mother. It loses its library.""", [
 ask("Why is an old female leader useful to her family?", "She knows where to find water.|She is the strongest fighter.|She has the longest tusks.|She can walk the fastest.", "Tìm water ở đoạn 1.", "Đoạn 1: she remembers where water can be found.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao con cái già đầu đàn có ích? – Nó biết chỗ có nước."),
 ask("Why were the keepers puzzled?", "They did not know the elephants had met before.|The elephants started to fight.|Jenny did not eat.|The bars were broken.", "Đọc nửa sau đoạn 2.", "Later they discovered that the two animals had worked in the same circus.", ("Hai con muốn chạm vào nhau.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao người trông thú bối rối? – Họ không biết hai con từng gặp nhau."),
 ask("When did Shirley and Jenny work together?", "In about 1976|In 1999|In about 1923|For twenty-three years", "Tính 1999 trừ 23.", "twenty-three years before 1999 → 1976.", ("1999 là lúc gặp lại.", "23 là số năm trôi qua.", "Chúng chỉ làm cùng vài tháng."), "Shirley và Jenny làm cùng nhau khi nào? – Khoảng năm 1976."),
 ask("What do elephants do when another one is hurt?", "They help it to get up.|They leave it alone.|They cover it with leaves.|They call the keepers.", "Tìm hurt ở đoạn 3.", "others stay with it and help it to stand.", ("Chúng ở lại bên cạnh.", "Phủ lá là với con đã chết.", "Bài không nói vậy."), "Voi làm gì khi có con bị thương? – Giúp nó đứng dậy."),
 ask("What does “library” in the last sentence mean?", "The knowledge the old elephant had|A building in the park|Books about elephants|The place where elephants die", "Suy luận từ cả bài.", "Con cái già nhớ nhiều điều, như một thư viện.", ("Đây là cách nói ẩn dụ.", "Voi không có sách.", "Bài không nói vậy."), "Từ “library” ở câu cuối nghĩa là gì? – Hiểu biết của con voi già."),
], """Bài đọc nói về trí nhớ và tình cảm của loài voi.""",
"""Người ta nói voi không bao giờ quên, và khoa học cho thấy điều này có phần đúng. Voi sống thành gia đình do con cái già nhất dẫn đầu. Nó có thể sáu mươi tuổi, và nhớ nơi có nước trong những năm khô hạn nhất. Gia đình có con đầu đàn già mất ít voi con hơn khi trời không mưa.

Voi cũng nhớ bạn bè. Năm 1999 hai con voi xiếc, Shirley và Jenny, gặp nhau ở một công viên tại Mỹ. Ngay lập tức chúng rất phấn khích và cố chạm vào nhau qua song sắt. Người trông thú bối rối. Sau đó họ phát hiện hai con từng làm cùng một rạp xiếc vài tháng, hai mươi ba năm trước.

Chúng cũng tốt bụng. Khi một con bị thương, những con khác ở lại và giúp nó đứng dậy. Người ta từng thấy chúng phủ lá lên voi đã chết và đứng cạnh hàng giờ.

Đáng buồn là mỗi năm hàng nghìn con voi bị giết để lấy ngà. Khi một con cái già chết, gia đình nó mất nhiều hơn một người mẹ. Nó mất cả thư viện của mình.""")

rws = (
 rw("The noise outside made it impossible for me to sleep.", "I couldn't", "sleep because of the noise outside || sleep because it was noisy outside || sleep because of the outside noise || sleep due to the noise outside", "because of + danh từ.", "made it impossible to sleep → couldn't sleep.", "Tôi không ngủ được vì tiếng ồn bên ngoài."),
 rw("The last time it rained here was three weeks ago.", "It hasn't", "rained here for three weeks", "The last time … ago = haven't V3 for.", "three weeks ago → for three weeks.", "Ba tuần nay ở đây không mưa."),
 rw("You must get rid of all that rubbish at once.", "All that rubbish", "must be got rid of at once", "Bị động của cụm get rid of.", "get rid of → be got rid of.", "Tất cả rác đó phải được dọn đi ngay."),
 rw("Shall we have dinner in the garden tonight?", "What about", "having dinner in the garden tonight", "What about + V-ing?", "Shall we have → What about having.", "Tối nay ăn tối ngoài vườn nhé?"),
 rw("“I'm waiting for my sister now,” said Hien.", "Hien said that she", "was waiting for her sister then || was waiting for her sister at that time", "Gián tiếp: am V-ing → was V-ing; now → then.", "my → her.", "Hiền nói lúc đó đang đợi em gái."),
 """• couldn't … because of. • hasn't rained for. • must be got rid of. • What about V-ing. • said she was V-ing then.""")

cues = (
 cu("Our school / have / more students / than / theirs.", "Our school has more students than theirs", "more + N + than; đại từ sở hữu theirs.", "has more students than.", "Trường tôi có nhiều học sinh hơn trường họ."),
 cu("The boys / be / tired / because / they / play / football / all afternoon.", "The boys were tired because they {had played|had been playing|played} football all afternoon || The boys are tired because they {have been playing|have played|played} football all afternoon", "because + lí do xảy ra trước.", "were tired because they had played.", "Các cậu bé mệt vì đã đá bóng cả chiều."),
 cu("It / not be / easy / learn / a foreign language / a short time.", "It {is not|isn't} easy to learn a foreign language in a short time", "It is + adj + to V; in a short time.", "isn't easy to learn.", "Học ngoại ngữ trong thời gian ngắn không dễ."),
 cu("My grandparents / be / married / fifty years.", "My grandparents have been married for fifty years", "have been married for.", "have been married for fifty years.", "Ông bà tôi đã cưới nhau được năm mươi năm."),
 cu("Remember / turn off / the gas / before / leave / the kitchen.", "Remember to turn off the gas before leaving the kitchen || Remember to turn off the gas before you leave the kitchen || Remember to turn the gas off before {leaving|you leave} the kitchen", "remember to V: nhớ phải làm; before + V-ing.", "Remember to turn off.", "Nhớ tắt ga trước khi ra khỏi bếp."),
 """• more … than theirs. • because … had played. • It isn't easy to V. • have been married for. • remember to V.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
