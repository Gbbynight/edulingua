from kit7 import *

mcq = (
 mc(G, "Mrs. Brown asked Alice ___ her son to school two hours ago.", "to take|take|taking|took", "ask sb to V.", "asked Alice to take.", ("Thiếu to.", "ask không đi với V-ing.", "Cần to V."), "Hai giờ trước bà Brown nhờ Alice đưa con trai đến trường."),
 mc(V, "Could you ___ the dog out for a walk, please? It's bored.", "take|bring|carry|fetch", "take sb/sth out: đưa ra ngoài.", "take the dog out.", ("bring: mang đến.", "carry: bế, vác.", "fetch: đi lấy về."), "Bạn dắt chó đi dạo được không? Nó đang chán."),
 mc(G, "Life in the countryside is changing ___ the better.", "for|to|in|with", "for the better: theo hướng tốt hơn.", "changing for the better.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Cuộc sống ở nông thôn đang thay đổi tốt lên."),
 mc(G, "They're travelling to the airport ___ a small bus.", "on|by|with|at", "on a bus (có mạo từ).", "a small bus → on.", ("by bus, không có mạo từ.", "Sai giới từ.", "Sai giới từ."), "Họ đang ra sân bay trên một chiếc xe buýt nhỏ."),
 mc(G, "My dad is looking for a second-hand car that isn't ___ expensive.", "too|enough|such|as", "too + adj: quá.", "isn't too expensive.", ("enough đứng sau tính từ.", "such + danh từ.", "as cần as phía sau."), "Bố tôi tìm một chiếc xe cũ không quá đắt."),
 mc(G, "You can't sit there. The bench ___.", "has just been painted|has just painted|just painted|is just painting", "Bị động hiện tại hoàn thành.", "Ghế vừa được sơn.", ("Ghế không tự sơn.", "Ghế không tự sơn.", "Ghế không tự sơn."), "Bạn không ngồi đó được. Ghế vừa được sơn."),
 mc(V, "The hen has six baby ___.", "chickens|children|kittens|puppies", "baby chicken: gà con.", "The hen → chickens.", ("children: trẻ em.", "kitten: mèo con.", "puppy: chó con."), "Gà mái có sáu con gà con."),
 mc(G, "We'll be late ___ we leave right now.", "unless|if|because|when", "unless: trừ khi.", "Trễ trừ khi đi ngay.", ("if: nếu, trái nghĩa.", "because: vì.", "when: khi."), "Chúng ta sẽ muộn trừ khi đi ngay bây giờ."),
 mc(G, "The boy wouldn't admit ___ the vase.", "breaking|to break|break|broke", "admit + V-ing: thừa nhận.", "admit breaking.", ("admit không đi với to V.", "Cần V-ing.", "Cần V-ing."), "Cậu bé không chịu thừa nhận làm vỡ lọ hoa."),
 mc(C, "“Excuse me, is this seat free?” – “___”", "I'm afraid not. My friend is sitting here.|Yes, it costs nothing.|Not at all.|It's very comfortable.", "I'm afraid not: rất tiếc là không.", "Ghế đã có người.", ("free ở đây là trống, không phải miễn phí.", "Đáp lời cảm ơn.", "Không trả lời câu hỏi."), "“Xin lỗi, ghế này còn trống không?” – “Rất tiếc là không. Bạn tôi ngồi đây.”"),
 """• ask sb to V. • take the dog out. • for the better. • on a bus/by bus. • too + adj. • has just been V3. • unless. • admit V-ing. • I'm afraid not.""")

verbs = (
 vb("The birds ___ (fly) away when they saw the cat.", "flew", "Hai việc nối tiếp trong quá khứ → quá khứ đơn.", "saw → flew.", "Đàn chim bay đi khi thấy con mèo."),
 vb("My uncle has decided ___ (open) a small café.", "to open", "decide + to V.", "decided → to open.", "Chú tôi quyết định mở một quán cà phê nhỏ."),
 vb("Everything ___ (prepare) for the party before the guests arrived.", "had been prepared || was prepared", "Bị động quá khứ hoàn thành.", "before … arrived → had been prepared.", "Mọi thứ đã được chuẩn bị trước khi khách đến."),
 vb("Please turn down the TV. Your father ___ (work) in the next room.", "{is|'s} working", "Việc đang diễn ra → hiện tại tiếp diễn.", "is working.", "Hãy vặn nhỏ ti-vi. Bố đang làm việc ở phòng bên."),
 vb("He kept ___ (ask) me the same question.", "asking", "keep + V-ing: cứ làm gì.", "kept → asking.", "Anh ấy cứ hỏi tôi mãi một câu."),
 """• flew. • decide to V. • had been prepared. • is working. • keep V-ing.""")

wfs = (
 fw("Cao Bang is one of the ___ provinces of Viet Nam. (NORTH)", "northern|northernmost", "north → northern: thuộc phía bắc.", "the + tính từ + provinces.", "Cao Bằng là một trong những tỉnh phía bắc Việt Nam.", ["northern|ˈnɔːðən|thuộc phía bắc"]),
 fw("I can't see any ___ between these two cups. (DIFFERENT)", "difference|differences", "different → difference.", "any + danh từ.", "Tôi không thấy khác nhau gì giữa hai chiếc cốc.", ["difference|ˈdɪfrəns|sự khác biệt"]),
 fw("The ___ of the old tower surprised everyone. (BEAUTIFUL)", "beauty", "beautiful → beauty: vẻ đẹp.", "The + danh từ + of.", "Vẻ đẹp của tòa tháp cổ làm mọi người ngạc nhiên.", ["beauty|ˈbjuːti|vẻ đẹp"]),
 fw("My little brother cried when he saw his ___ toy. (BREAK)", "broken", "break → broken: bị hỏng.", "his + tính từ + toy.", "Em trai tôi khóc khi thấy món đồ chơi bị hỏng.", ["broken|ˈbrəʊkən|bị hỏng, vỡ"]),
 fw("Fortunately, the medicine worked and the fever went down ___. (QUICK)", "quickly", "quick → quickly (trạng từ).", "went down + trạng từ.", "May mắn là thuốc có tác dụng và cơn sốt giảm nhanh.", ["quickly|ˈkwɪkli|một cách nhanh chóng"]),
 """• northern. • difference. • beautiful → beauty. • break → broken. • quickly.""")

errors = (
 fix("My father has worked [like] an engineer for ten years.", "as", "work as + nghề nghiệp.", "like → as.", "Bố tôi làm kĩ sư mười năm nay."),
 fix("I finished [to read] the book and went to bed.", "reading", "finish + V-ing.", "to read → reading.", "Tôi đọc xong sách rồi đi ngủ."),
 fix("That woman can tell us where [does John live].", "John lives", "Câu hỏi gián tiếp không đảo ngữ.", "where + S + V.", "Người phụ nữ kia có thể cho biết John sống ở đâu."),
 fix("She felt [sadly] when her best friend moved away.", "sad", "feel + tính từ.", "sadly → sad.", "Cô ấy buồn khi bạn thân chuyển đi."),
 fix("My grandmother told us [a] interesting story last night.", "an", "interesting bắt đầu bằng nguyên âm → an.", "a → an.", "Tối qua bà kể cho chúng tôi một câu chuyện hay."),
 """• work as. • finish V-ing. • where John lives. • feel + adj. • an interesting story.""")

preps = (
 pp("The baby was crying ___ her mother.", "for", "cry for: khóc đòi.", "crying for her mother.", "Em bé khóc đòi mẹ."),
 pp("My mother is allergic ___ cats, so we can't keep one.", "to", "allergic to.", "allergic + to.", "Mẹ tôi dị ứng với mèo nên nhà không nuôi được."),
 pp("They import bananas ___ the Philippines.", "from", "import from: nhập khẩu từ.", "import … from.", "Họ nhập chuối từ Philippines."),
 pp("The picture on page ten is similar ___ the one in our classroom.", "to", "similar to: giống với.", "similar + to.", "Bức tranh ở trang mười giống bức trong lớp chúng tôi."),
 pp("I'll meet you ___ the library entrance after school.", "at|by|near|outside", "at + địa điểm.", "at the entrance.", "Tan học mình gặp bạn ở cổng thư viện."),
 """• cry for • allergic to • import from • similar to • at the entrance""")

cl = ("""Coconut trees can live for a hundred years, and people in the south of Viet Nam use {1} part of them. They drink the water, cook with the milk and make sweets from the white flesh. The leaves become roofs, and the hard shells are {2} into bowls, spoons and buttons.

In the Mekong Delta {3} is even a house made completely from coconut wood. It took three years to build and has {4} than ten thousand pieces of shell on its walls.

A coconut can also travel. It is light and full of air, so it can float across the sea for months. When it finally lands on a beach, a new tree starts {5}. That is how coconut trees reached so many small islands long before people did.""", [
 ("every|all|many|both", "every + danh từ số ít.", "every part: mọi phần.", ("all + số nhiều/không đếm được.", "many + số nhiều.", "both + số nhiều.")),
 ("made|make|making|done", "Bị động: are made into.", "make into: biến thành.", ("Cần V3.", "Cần V3.", "Không nói do into.")),
 ("there|it|this|here", "there is: có.", "there is even a house.", ("it không giới thiệu sự tồn tại.", "Sai cấu trúc.", "Sai nghĩa.")),
 ("more|most|much|many", "more than: hơn.", "more than ten thousand.", ("Cần so sánh hơn.", "Cần so sánh hơn.", "Cần so sánh hơn.")),
 ("growing|grow|grown|grows", "start + V-ing/to V.", "starts growing.", ("Cần to grow hoặc growing.", "Sai dạng.", "Sai dạng.")),
], """• every part. • made into. • there is. • more than. • start growing.""",
"""Cây dừa có thể sống một trăm năm, và người miền Nam Việt Nam dùng {1} mọi bộ phận của nó. Họ uống nước, nấu ăn bằng nước cốt và làm kẹo từ cùi trắng. Lá làm mái nhà, và vỏ cứng được {2} làm thành bát, thìa và cúc áo.

Ở đồng bằng sông Cửu Long {3} còn có một ngôi nhà làm hoàn toàn bằng gỗ dừa. Ngôi nhà xây mất ba năm và có {4} hơn mười nghìn mảnh gáo dừa trên tường.

Quả dừa còn biết đi xa. Nó nhẹ và chứa đầy không khí nên có thể trôi trên biển hàng tháng. Khi dạt vào bãi biển, một cây mới bắt đầu {5} mọc. Nhờ thế dừa đã đến nhiều hòn đảo nhỏ từ lâu trước con người.""")

reading = ("""Miss Thu's history lessons are never boring. Last month she came into our classroom with an old suitcase. She put it on the table and did not open it. “This belonged to my grandmother,” she said. “Tell me what you think is inside.”

We guessed clothes, letters and money. Then she let us take out the things one by one. There was a tin cup with a hole in it, a photograph of a young man in uniform, a small bag of seeds and half of a comb. “Now,” said Miss Thu, “you are detectives. Tell me her story.”

We worked in groups for the whole lesson. My group thought that the comb had been broken in two when the young man went to war, and that each of them had kept one half. Miss Thu listened and smiled. “My grandfather came home in 1975,” she said. She took a small box out of her pocket and opened it. Inside was the other half of the comb.

Nobody moved when the bell rang. That evening I asked my own grandmother if she had an old suitcase. She laughed and said no. Then she went to the cupboard and brought out a biscuit tin.""", [
 ask("Why did Miss Thu bring the suitcase?", "To make the students think about the past|To show them her new clothes|Because she was going on a trip|To give it to a student", "Đọc lời cô ở đoạn 2.", "you are detectives. Tell me her story.", ("Đồ trong va-li là của bà cô.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao cô Thu mang va-li đến? – Để học sinh suy nghĩ về quá khứ."),
 ask("Which thing was NOT in the suitcase?", "Some letters|A tin cup|A photograph|Some seeds", "Đối chiếu danh sách ở đoạn 2.", "Thư chỉ là điều học sinh đoán.", ("Có chiếc cốc thiếc.", "Có bức ảnh.", "Có túi hạt giống nhỏ."), "Thứ nào không có trong va-li? – Thư từ."),
 ask("What did the writer's group guess about the comb?", "Two people each kept a half.|It was broken by a child.|It was very expensive.|Miss Thu had bought it.", "Tìm My group thought.", "each of them had kept one half.", ("Bài không nói vậy.", "Bài không nói vậy.", "Va-li của bà cô."), "Nhóm người viết đoán gì về chiếc lược? – Hai người mỗi người giữ một nửa."),
 ask("How did the students feel at the end of the lesson?", "They were deeply interested.|They were bored.|They were angry.|They were in a hurry to leave.", "Tìm Nobody moved.", "Nobody moved when the bell rang.", ("Giờ học không hề chán.", "Bài không nói vậy.", "Không ai nhúc nhích khi chuông reo."), "Cuối tiết học sinh thấy thế nào? – Bị cuốn hút."),
 ask("What was probably in the biscuit tin?", "Things from the grandmother's past|Biscuits for the writer|The other half of a comb|Money for a new suitcase", "Suy luận từ câu hỏi của người viết.", "Bà không có va-li nhưng có hộp kỉ vật.", ("Người viết hỏi về kỉ vật, không phải bánh.", "Nửa lược ở túi cô Thu.", "Bài không nói vậy."), "Trong hộp bánh có lẽ có gì? – Những kỉ vật của bà."),
], """Câu chuyện về giờ Lịch sử và chiếc va-li kỉ vật của cô Thu.""",
"""Giờ Lịch sử của cô Thu không bao giờ chán. Tháng trước cô vào lớp với một chiếc va-li cũ. Cô đặt lên bàn và không mở. “Cái này của bà cô,” cô nói. “Các em nghĩ bên trong có gì?”

Chúng tôi đoán quần áo, thư và tiền. Rồi cô cho chúng tôi lấy từng thứ ra. Có một chiếc cốc thiếc bị thủng, ảnh một chàng trai mặc quân phục, một túi hạt giống nhỏ và một nửa chiếc lược. “Bây giờ,” cô Thu nói, “các em là thám tử. Hãy kể cho cô câu chuyện của bà.”

Chúng tôi làm việc theo nhóm cả tiết. Nhóm tôi nghĩ chiếc lược đã được bẻ đôi khi chàng trai ra trận, và mỗi người giữ một nửa. Cô Thu lắng nghe và mỉm cười. “Ông cô trở về năm 1975,” cô nói. Cô lấy từ túi ra một chiếc hộp nhỏ và mở ra. Bên trong là nửa kia của chiếc lược.

Không ai nhúc nhích khi chuông reo. Tối đó tôi hỏi bà mình có chiếc va-li cũ nào không. Bà cười và nói không. Rồi bà ra tủ và lấy một chiếc hộp bánh quy.""")

rws = (
 rw("He was ill, but he still went to work.", "In spite of", "his illness, he still went to work || being ill, he still went to work || his illness, he went to work || being ill, he went to work", "In spite of + danh từ/V-ing.", "was ill → his illness.", "Dù ốm, anh ấy vẫn đi làm."),
 rw("The girl won the prize. Her poem was about the sea.", "The girl whose", "poem was about the sea won the prize", "whose + danh từ.", "Her poem → whose poem.", "Cô bé có bài thơ về biển đã đoạt giải."),
 rw("My brother is interested in learning Japanese.", "My brother finds", "learning Japanese interesting || it interesting to learn Japanese", "find sth + adj.", "interested in → finds … interesting.", "Anh tôi thấy học tiếng Nhật thú vị."),
 rw("The teacher let us leave early.", "We were", "allowed to leave early || allowed to leave early by the teacher || allowed by the teacher to leave early || permitted to leave early", "let sb V → be allowed to V.", "→ were allowed to leave.", "Chúng tôi được phép về sớm."),
 rw("“Could you lend me your pen, Binh?” Hoa said.", "Hoa asked Binh to", "lend her {his|a} pen || lend {his|a} pen to her", "Lời nhờ: asked sb to V.", "me → her; your → his.", "Hoa nhờ Bình cho mượn bút."),
 """• In spite of + N. • whose + N. • find sth + adj. • be allowed to V. • asked sb to V.""")

cues = (
 cu("The earth / be / smaller / the sun / but / bigger / the moon.", "The earth is smaller than the sun but bigger than the moon || The earth is smaller than the sun, but bigger than the moon || The earth is smaller than the sun but it is bigger than the moon || The earth is smaller than the sun but is bigger than the moon", "So sánh hơn + than.", "smaller than … bigger than.", "Trái đất nhỏ hơn mặt trời nhưng lớn hơn mặt trăng."),
 cu("How many times / you / be / Ho Chi Minh City?", "How many times have you been to Ho Chi Minh City", "have been to: đã đến.", "have you been to.", "Bạn đã đến Thành phố Hồ Chí Minh mấy lần?"),
 cu("Next summer / my parents / let / me / go / camping / my friends.", "Next summer my parents will let me go camping with my friends || Next summer, my parents will let me go camping with my friends || Next summer my parents are going to let me go camping with my friends", "let sb V; go camping.", "will let me go camping with.", "Hè tới bố mẹ sẽ cho tôi đi cắm trại với bạn."),
 cu("Playing / sports / help / us / keep / fit.", "Playing sports helps us {|to }keep fit", "V-ing làm chủ ngữ + động từ số ít; help sb (to) V.", "Playing sports helps us keep fit.", "Chơi thể thao giúp ta giữ sức khỏe."),
 cu("She / not go / the party / because / she / have / a high temperature.", "She {did not|didn't} go to the party because she had a high temperature || She {is not|isn't} going to the party because she has a high temperature || She {will not|won't} go to the party because she has a high temperature", "Quá khứ đơn; have a high temperature: sốt cao.", "didn't go … because she had.", "Cô ấy không đi dự tiệc vì bị sốt cao."),
 """• smaller than. • How many times have you been to. • let sb V. • V-ing + động từ số ít. • have a high temperature.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
