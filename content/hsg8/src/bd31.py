from kit8 import *

mcq = (
 mc(V, "Maths and Literature are ___ subjects. Everybody has to study them.", "compulsory|optional|additional|religious", "compulsory: bắt buộc.", "has to study → compulsory.", ("optional: tự chọn.", "additional: thêm.", "religious: thuộc tôn giáo."), "Toán và Văn là môn bắt buộc. Ai cũng phải học."),
 mc(G, "He is a generous man. He is well ___ for his kindness in our village.", "known|know|knowing|knew", "be well known for: nổi tiếng về.", "is well known for.", ("Cần V3.", "Cần V3.", "Cần V3."), "Ông ấy là người rộng lượng. Cả làng biết đến lòng tốt của ông."),
 mc(G, "I don't know ___ the story is true or not.", "whether|that|unless|whenever", "whether … or not: có … hay không.", "whether … or not.", ("that không đi với or not.", "unless: trừ khi.", "whenever: bất cứ khi nào."), "Mình không biết chuyện đó có thật hay không."),
 mc(G, "Your drawing is ___ better than mine.", "much|more|very|too", "much + so sánh hơn.", "much better.", ("Không nói more better.", "very không đi với so sánh hơn.", "too không đi với so sánh hơn."), "Tranh của bạn đẹp hơn tranh mình nhiều."),
 mc(G, "You look ___ you have seen a ghost! What happened?", "as if|like as|though|even", "look as if: trông như thể.", "look as if you have seen.", ("Sai cụm.", "though: mặc dù.", "even không nối mệnh đề."), "Trông bạn cứ như vừa gặp ma! Chuyện gì thế?"),
 mc(V, "It was only a ___ attack of flu, and she was back at school in two days.", "mild|soft|light-hearted|slim", "mild: nhẹ (bệnh).", "hai ngày đã khỏi → mild.", ("soft: mềm.", "light-hearted: vui vẻ.", "slim: mảnh mai."), "Chỉ là cúm nhẹ, hai ngày sau bạn ấy đi học lại."),
 mc(G, "My grandparents used to ___ to the market on foot.", "go|going|went|gone", "used to + V.", "used to go.", ("be used to going.", "Cần nguyên thể.", "Cần nguyên thể."), "Ông bà tôi ngày trước đi bộ ra chợ."),
 mc(G, "Teachers' Day is celebrated ___ the country on 20 November.", "throughout|between|among|along with", "throughout the country: khắp cả nước.", "throughout the country.", ("between + hai vật.", "among + nhiều vật.", "along with: cùng với."), "Ngày Nhà giáo được tổ chức khắp cả nước vào 20 tháng 11."),
 mc(V, "We must keep the forest ___ for our children.", "preserved|preserve|preservation|preserving", "keep sth + V3: giữ cho được bảo tồn.", "keep the forest preserved.", ("Cần V3.", "Danh từ.", "Chủ động, sai nghĩa."), "Ta phải giữ gìn rừng cho con cháu."),
 mc(C, "“How often does the ferry run in winter?” – “___”", "Twice a day.|For an hour.|Two days ago.|Across the river.", "How often → tần suất.", "Twice a day.", ("Trả lời How long.", "Trả lời When.", "Trả lời Where."), "“Mùa đông bao lâu có một chuyến phà?” – “Một ngày hai chuyến.”"),
 """• compulsory. • well known for. • whether … or not. • much better. • look as if. • mild. • used to V. • throughout. • twice a day.""")

verbs = (
 vb("This house ___ (paint) more than three years ago.", "was painted", "Bị động quá khứ đơn.", "ago → was painted.", "Ngôi nhà được sơn hơn ba năm trước."),
 vb("We've been here for only one day, but we ___ (take) two hundred photos already.", "have taken || 've taken", "already → hiện tại hoàn thành.", "already → have taken.", "Mới ở đây một ngày mà chúng mình đã chụp hai trăm ảnh."),
 vb("The children are only allowed ___ (watch) television at the weekend.", "to watch", "be allowed + to V.", "allowed to watch.", "Bọn trẻ chỉ được xem ti vi cuối tuần."),
 vb("One way of saving money is ___ (join) the public library.", "joining || to join", "Chủ ngữ là V-ing/way → bổ ngữ V-ing hoặc to V.", "is joining.", "Một cách tiết kiệm là đăng kí thư viện công."),
 vb("If there ___ (be) no moon, the nights would be much darker.", "were || was", "Điều kiện loại 2.", "would be → were.", "Nếu không có mặt trăng, đêm sẽ tối hơn nhiều."),
 """• was painted ago. • have taken already. • be allowed to V. • is joining. • Điều kiện loại 2.""")

wfs = (
 fw("The most ___ thing about her is her smile. (ATTRACT)", "attractive", "attract → attractive: cuốn hút.", "The most + tính từ.", "Điều cuốn hút nhất ở cô ấy là nụ cười.", ["attractive|əˈtræktɪv|cuốn hút"]),
 fw("Our travel ___ forgot to tell us about the extra cost. (REPRESENT)", "representative", "represent → representative: người đại diện.", "travel + danh từ chỉ người.", "Người đại diện công ti du lịch quên báo cho chúng tôi khoản phụ thu.", ["representative|ˌreprɪˈzentətɪv|người đại diện"]),
 fw("I'm writing to ___ about the service in your hotel. (COMPLAINT)", "complain", "complaint → complain: phàn nàn.", "to + V.", "Tôi viết thư để phàn nàn về dịch vụ khách sạn.", ["complain|kəmˈpleɪn|phàn nàn"]),
 fw("There was a very friendly ___ in the little café. (ATMOSPHERIC)", "atmosphere", "atmospheric → atmosphere: bầu không khí.", "a very friendly + danh từ.", "Quán cà phê nhỏ có không khí rất thân thiện.", ["atmosphere|ˈætməsfɪə(r)|bầu không khí"]),
 fw("___, we lost our tickets on the way to the station. (FORTUNE)", "Unfortunately", "fortune → unfortunately: thật không may.", "Trạng từ đầu câu, nghĩa xấu.", "Thật không may, chúng tôi mất vé trên đường ra ga.", ["unfortunately|ʌnˈfɔːtʃənətli|không may"]),
 """• attractive. • representative. • complain. • atmosphere. • unfortunately.""")

errors = (
 fix("Could you put [few] sugar in my lemon juice, please?", "a little|some", "sugar không đếm được.", "few → a little/some.", "Cho ít đường vào nước chanh giúp tôi nhé?"),
 fix("[Unless] the bus comes soon, we will still catch the train.", "If", "Điều kiện khẳng định → if.", "Unless → If.", "Nếu xe buýt đến sớm, chúng ta vẫn kịp tàu."),
 fix("There was a report [on] the newspaper about the new law.", "in", "in the newspaper.", "on → in.", "Có bài trên báo về luật mới."),
 fix("I've lived here for years, and I know [well the area].", "the area well", "V + O + trạng từ.", "know the area well.", "Tôi sống đây nhiều năm nên biết rõ khu này."),
 fix("She looks healthy because she is [on] perfect condition.", "in", "in perfect condition: tình trạng hoàn hảo.", "on → in.", "Trông cô ấy khỏe vì cơ thể ở trạng thái hoàn hảo."),
 """• a little sugar. • if. • in the newspaper. • know the area well. • in perfect condition.""")

preps = (
 pp("My wife and I fell in love ___ the old gardens.", "with", "fall in love with.", "in love + with.", "Vợ chồng tôi đem lòng yêu khu vườn cổ."),
 pp("The boat trip had to be paid ___ separately.", "for", "pay for sth.", "be paid + for.", "Chuyến đi thuyền phải trả tiền riêng."),
 pp("Apart ___ the food, we enjoyed everything.", "from", "apart from: ngoại trừ.", "Apart + from.", "Trừ đồ ăn, chúng tôi thích mọi thứ."),
 pp("We hope to return to Hue at some time ___ the future.", "in", "in the future.", "in the future.", "Chúng tôi mong có lúc trở lại Huế trong tương lai."),
 pp("We were already ___ sea when the storm began.", "at", "at sea: ngoài khơi.", "Cụm at sea.", "Chúng tôi đã ở ngoài khơi khi bão bắt đầu."),
 """• in love with. • pay for. • apart from. • in the future. • at sea.""")

cl = ("""Dear Sir or Madam,

I am writing to complain about the “Quiet Forest Weekend” that I booked with your company from 6 to 8 May.

Your website promised a room {1} a view of the lake. When we opened the curtains, we saw the hotel car park. There was a lake, but you could only see it if you stood on the bath. The word “quiet” was not true, {2}. A new swimming pool was being built under our window, and the workers started at six o'clock every morning.

I spoke to the manager, {3} was very polite. He gave us two pairs of earplugs.

To be fair, the breakfast was excellent, and the guide on the forest walk was so {4} that we have already bought two books about birds because of her. However, we paid 3,200,000 dong for peace and quiet, and we came home more tired than before.

I would be grateful {5} you could return half of the money. I am also sending back the earplugs, which my wife has washed.

Yours faithfully,
Le Van Tam""", [
 ("with|in|by|for", "a room with a view: phòng có tầm nhìn.", "with a view of.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("either|too|neither|also", "either: cũng không (câu phủ định).", "was not true, either.", ("too cho khẳng định.", "Phủ định hai lần.", "also không đứng cuối câu phủ định.")),
 ("who|which|that|whom", "who chỉ người, sau dấu phẩy.", "the manager, who was.", ("Chỉ vật.", "that không đứng sau dấu phẩy.", "whom làm tân ngữ.")),
 ("interesting|interested|interest|boring", "interesting: hấp dẫn.", "mua sách về chim → hay.", ("Chỉ cảm giác.", "Danh từ.", "Trái nghĩa.")),
 ("if|that|unless|when", "I would be grateful if you could.", "grateful if.", ("Sai cấu trúc.", "unless: trừ khi.", "Sai cấu trúc.")),
], """• a room with a view. • not … either. • who. • interesting. • I would be grateful if.""",
"""Kính gửi quý công ti,

Tôi viết thư này để phàn nàn về gói “Cuối tuần yên tĩnh trong rừng” tôi đã đặt từ ngày 6 đến 8 tháng 5.

Trang web của quý vị hứa phòng {1} có tầm nhìn ra hồ. Khi mở rèm, chúng tôi thấy bãi đỗ xe. Đúng là có hồ, nhưng phải đứng lên bồn tắm mới nhìn thấy. Từ “yên tĩnh” {2} cũng không đúng. Một bể bơi mới đang được xây dưới cửa sổ, và thợ bắt đầu làm từ sáu giờ mỗi sáng.

Tôi nói chuyện với quản lí, {3} người rất lịch sự. Ông đưa chúng tôi hai đôi nút bịt tai.

Công bằng mà nói, bữa sáng rất tuyệt, và cô hướng dẫn đi rừng {4} thú vị đến mức chúng tôi đã mua hai cuốn sách về chim. Nhưng chúng tôi trả 3.200.000 đồng để được yên tĩnh, vậy mà về nhà còn mệt hơn trước.

Tôi sẽ rất biết ơn {5} nếu quý vị hoàn lại một nửa số tiền. Tôi cũng gửi trả đôi nút bịt tai, vợ tôi đã giặt sạch.

Trân trọng,
Lê Văn Tâm""")

reading = ("""On 20 July 1969 about six hundred million people watched a man climb down a ladder. Everybody remembers Neil Armstrong. Far fewer people remember a few hours before, when the whole journey almost failed.

The landing craft, called Eagle, was coming down towards the moon when a yellow light began to flash: “1202”. Armstrong and Buzz Aldrin had never seen that number. The computer was telling them that it had too much to do. It had less memory than a modern washing machine.

On the earth, a twenty-four-year-old engineer named Jack Garman looked at a piece of paper under the glass on his desk. A few weeks earlier his boss had told him to write down every possible alarm by hand, even the ones that would “never happen”. He found 1202. “We're go,” he said: it was safe to continue.

Then Armstrong looked out of the window. The computer was taking them to a field of rocks as big as cars. He switched to hand control and flew on, looking for a flat place, while a voice from the earth counted the seconds of fuel that were left. Sixty. Thirty. At last there was dust, and then silence. “The Eagle has landed,” said Armstrong. A man in the control room answered that some people there had almost turned blue. “We're breathing again,” he said.

Garman got a medal. He always said that the real hero was the piece of paper.""", [
 ask("What does the passage say about the moments before the landing?", "Most people have forgotten how dangerous they were.|Everybody remembers them well.|They were shown again and again.|They lasted for two days.", "Đọc đoạn 1.", "Far fewer people remember … when the whole journey almost failed.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Bài nói gì về lúc trước khi hạ cánh? – Ít người nhớ nó nguy hiểm ra sao."),
 ask("What was wrong with the computer?", "It had too much work.|It had no electricity.|It was washing something.|It was switched off.", "Đọc đoạn 2.", "it had too much to do.", ("Bài không nói vậy.", "Chỉ là so sánh.", "Bài không nói vậy."), "Máy tính bị gì? – Quá nhiều việc."),
 ask("How did Garman know what 1202 meant?", "He had made a list.|He asked Armstrong.|He had seen it on television.|He guessed.", "Đọc đoạn 3.", "his boss had told him to write down every possible alarm by hand.", ("Bài không nói vậy.", "Bài không nói vậy.", "Ông tra danh sách."), "Sao Garman biết 1202 nghĩa là gì? – Ông đã lập danh sách."),
 ask("Why did Armstrong take control himself?", "The place chosen by the computer was full of rocks.|The fuel was finished.|Aldrin was ill.|He wanted to land first.", "Đọc đoạn 4.", "The computer was taking them to a field of rocks as big as cars.", ("Nhiên liệu còn rất ít.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Armstrong tự lái? – Chỗ máy tính chọn đầy đá."),
 ask("What does “some people there had almost turned blue” mean?", "They had been very worried.|They were cold.|They were sad.|They wore blue clothes.", "Hiểu nghĩa bóng.", "“We're breathing again” → họ lo đến nín thở.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Câu đó nghĩa là gì? – Họ rất lo lắng."),
], """Apollo 11: sự cố, nguyên nhân, nghĩa bóng.""",
"""Ngày 20 tháng 7 năm 1969 khoảng sáu trăm triệu người xem một người đàn ông trèo xuống thang. Ai cũng nhớ Neil Armstrong. Ít người hơn nhiều nhớ vài giờ trước đó, khi cả hành trình suýt thất bại.

Tàu đổ bộ tên Đại Bàng đang hạ xuống mặt trăng thì đèn vàng nhấp nháy: “1202”. Armstrong và Buzz Aldrin chưa từng thấy con số đó. Máy tính báo rằng nó quá nhiều việc. Bộ nhớ của nó còn ít hơn máy giặt hiện đại.

Trên Trái Đất, kĩ sư Jack Garman, hai mươi tư tuổi, nhìn tờ giấy dưới tấm kính trên bàn. Vài tuần trước sếp bảo anh chép tay mọi báo động có thể có, kể cả những cái “không bao giờ xảy ra”. Anh tìm thấy 1202. “Đi tiếp,” anh nói: tiếp tục là an toàn.

Rồi Armstrong nhìn ra cửa sổ. Máy tính đang đưa họ đến bãi đá to như ô tô. Ông chuyển sang lái tay và bay tiếp tìm chỗ phẳng, trong khi giọng nói từ Trái Đất đếm số giây nhiên liệu còn lại. Sáu mươi. Ba mươi. Cuối cùng là bụi, rồi im lặng. “Đại Bàng đã hạ cánh,” Armstrong nói. Một người ở phòng điều khiển đáp rằng vài người ở đó suýt tím tái mặt mày. “Chúng tôi thở lại được rồi,” ông nói.

Garman được tặng huân chương. Ông luôn nói người hùng thật sự là tờ giấy.""")

rws = (
 rw("Your composition is not as good as Hoa's.", "Hoa's composition", "is better than yours || is better than your composition", "So sánh hơn.", "not as good as → better than.", "Bài văn của Hoa hay hơn bài của bạn."),
 rw("They will build a new bridge here next year.", "A new bridge", "will be built here next year", "Bị động tương lai.", "will build → will be built.", "Năm tới một cây cầu mới sẽ được xây ở đây."),
 rw("What a pity it isn't sunny today!", "If only", "it {were|was} sunny today", "If only + quá khứ đơn.", "isn't → were.", "Giá mà hôm nay trời nắng!"),
 rw("He went on working even though he was very tired.", "Despite", "being very tired, he went on working || the fact that he was very tired, he went on working || his tiredness, he went on working", "despite + V-ing/N.", "even though → Despite being.", "Dù rất mệt ông vẫn làm tiếp."),
 rw("It took us four hours to drive to Ha Long.", "We spent", "four hours driving to Ha Long", "spend time V-ing.", "It took us → We spent … driving.", "Chúng tôi mất bốn tiếng lái xe đến Hạ Long."),
 """• better than. • will be built. • If only + V2. • Despite V-ing. • spend time V-ing.""")

cues = (
 cu("I / would / be / grateful / if / you / could / send / me / more information.", "I would be grateful if you could send me more information || I'd be grateful if you could send me more information", "I would be grateful if you could.", "would be … could send.", "Tôi rất biết ơn nếu ông bà gửi thêm thông tin."),
 cu("It / be / too late / change / our minds.", "It {was|is} too late to change our minds", "too + adj + to V.", "too late to change.", "Đã quá muộn để đổi ý."),
 cu("Mother's Day / should / celebrate / all over / the country.", "Mother's Day should be celebrated all over the country", "should be V3.", "should be celebrated.", "Ngày của Mẹ nên được tổ chức trên cả nước."),
 cu("Neil Armstrong / be / the first man / walk / the moon.", "Neil Armstrong was the first man to walk on the moon", "the first + N + to V.", "the first man to walk on.", "Neil Armstrong là người đầu tiên đi trên mặt trăng."),
 cu("Whatever / happen, / I / always / be / your friend.", "Whatever happens, I will always be your friend || Whatever happens, I'll always be your friend", "Whatever + hiện tại; will.", "Whatever happens … will.", "Dù chuyện gì xảy ra, mình vẫn luôn là bạn của bạn."),
 """• I would be grateful if. • too … to V. • should be V3. • the first … to V. • Whatever happens.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
