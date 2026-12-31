from kit7 import *

mcq = (
 mc(G, "The library doesn't open ___ nine o'clock on Saturdays.", "until|since|by|from", "not … until: mãi đến.", "doesn't open until nine.", ("since đi với hoàn thành.", "by: muộn nhất là.", "from không đi với phủ định này."), "Thứ Bảy, thư viện mãi chín giờ mới mở cửa."),
 mc(G, "My little sister made this card ___. Nobody helped her.", "herself|her|hers|himself", "Đại từ phản thân nhấn mạnh.", "sister → herself.", ("Cần phản thân.", "hers: của cô ấy.", "himself chỉ nam."), "Em gái tôi tự làm tấm thiệp này. Không ai giúp em."),
 mc(V, "The school choir gave a wonderful ___ at the festival.", "performance|performer|perform|audience", "performance: buổi biểu diễn.", "gave a performance.", ("performer: người biểu diễn.", "perform là động từ.", "audience: khán giả."), "Dàn hợp xướng trường biểu diễn rất hay ở lễ hội."),
 mc(G, "She ___ her homework yet, so she can't watch TV.", "hasn't finished|didn't finish|doesn't finish|hadn't finished", "yet → hiện tại hoàn thành.", "yet → hasn't finished.", ("yet đi với hoàn thành.", "yet đi với hoàn thành.", "Mốc là hiện tại."), "Bạn ấy chưa làm xong bài tập nên chưa được xem ti-vi."),
 mc(G, "Everything will be all right, ___?", "won't it|will it|won't they|isn't it", "Everything → it; khẳng định → đuôi phủ định.", "will → won't it.", ("Cần đuôi phủ định.", "Everything thay bằng it.", "Trợ động từ là will."), "Mọi thứ sẽ ổn, đúng không?"),
 mc(V, "I'm sorry, all our rooms are ___ for this weekend.", "booked|broken|brought|borrowed", "booked: đã đặt hết.", "Khách sạn hết phòng.", ("broken: hỏng.", "brought: mang.", "borrowed: mượn."), "Rất tiếc, cuối tuần này tất cả các phòng đã được đặt."),
 mc(G, "What a ___ story! Did it really happen?", "strange|strangely|stranger|strangeness", "What a + tính từ + N!", "What a strange story!", ("Cần tính từ.", "Không dùng so sánh hơn.", "Cần tính từ."), "Câu chuyện lạ quá! Có thật không?"),
 mc(G, "He spoke so quickly that ___ of us could understand him.", "none|no|nobody|no one", "none of us: không ai trong chúng tôi.", "none + of us.", ("no + danh từ.", "nobody không đi với of.", "no one không đi với of."), "Ông ấy nói nhanh đến mức không ai trong chúng tôi hiểu."),
 mc(V, "I'd like to ___ friends with the new boy in our class.", "make|do|build|take", "make friends with: kết bạn.", "Cụm make friends.", ("Sai cụm.", "Sai cụm.", "Sai cụm."), "Mình muốn kết bạn với cậu bạn mới trong lớp."),
 mc(C, "“May I borrow your ruler?” – “___”", "Sure, here you are.|Never mind.|You're welcome.|It's a ruler.", "Đồng ý cho mượn.", "Sure, here you are.", ("Đáp lời xin lỗi.", "Đáp lời cảm ơn.", "Không hợp nghĩa."), "“Cho mình mượn thước nhé?” – “Ừ, đây này.”"),
 """• not … until. • herself. • performance. • hasn't finished yet. • Everything …, won't it? • booked. • What a + adj + N! • none of us. • make friends with.""")

verbs = (
 vb("The sun ___ (shine) when we woke up this morning.", "was shining", "Quá khứ tiếp diễn: cảnh nền.", "woke → was shining.", "Sáng nay khi chúng tôi thức dậy, trời đang nắng."),
 vb("This castle ___ (build) of wood nine hundred years ago.", "was built", "Bị động quá khứ đơn.", "ago → was built.", "Lâu đài này được xây bằng gỗ cách đây chín trăm năm."),
 vb("I'd love ___ (visit) the Amazon one day.", "to visit", "would love + to V.", "'d love → to visit.", "Tôi rất muốn một ngày nào đó đến thăm vùng Amazon."),
 vb("How often ___ (your grandmother / visit) you?", "does your grandmother visit", "How often → hiện tại đơn.", "your grandmother → does … visit.", "Bà bạn đến thăm bạn bao lâu một lần?"),
 vb("If people ___ (stop) cutting down trees, there would be fewer floods.", "stopped", "Điều kiện loại 2: If + quá khứ đơn.", "would be → stopped.", "Nếu con người ngừng chặt cây, sẽ ít lũ lụt hơn."),
 """• was shining. • was built. • would love to V. • How often does. • If loại 2.""")

wfs = (
 fw("The house was so ___ that I could hear my own heart. (QUIETLY)", "quiet", "quietly → quiet: yên tĩnh.", "so + tính từ + that.", "Ngôi nhà yên tĩnh đến mức tôi nghe được nhịp tim mình.", ["quiet|ˈkwaɪət|yên tĩnh"]),
 fw("My mother is a skilful ___. Her cakes are famous in our street. (BAKE)", "baker", "bake → baker: thợ làm bánh.", "a skilful + danh từ chỉ người.", "Mẹ tôi là thợ làm bánh khéo tay. Bánh của mẹ nổi tiếng cả phố.", ["baker|ˈbeɪkə(r)|thợ làm bánh"]),
 fw("The teacher was pleased with our ___ to the problem. (SOLVE)", "solution", "solve → solution: lời giải.", "our + danh từ + to.", "Cô giáo hài lòng với lời giải của chúng tôi.", ["solution|səˈluːʃn|lời giải"]),
 fw("Smoking is ___ to your health. (HARM)", "harmful", "harm → harmful: có hại.", "is + tính từ + to.", "Hút thuốc có hại cho sức khỏe.", ["harmful|ˈhɑːmfl|có hại"]),
 fw("The old man walked ___ down the stairs. (SLOW)", "slowly", "slow → slowly.", "walked + trạng từ.", "Ông cụ chậm rãi đi xuống cầu thang.", ["slowly|ˈsləʊli|chậm rãi"]),
 """• quiet. • baker. • solve → solution. • harmful. • slowly.""")

errors = (
 fix("Nam is [tall] than his older brother.", "taller", "So sánh hơn: taller than.", "tall → taller.", "Nam cao hơn anh trai."),
 fix("My aunt has [work] in this factory for ten years.", "worked|been working", "has + V3.", "work → worked.", "Dì tôi làm ở nhà máy này mười năm."),
 fix("Let's [going] to the cinema this evening.", "go", "Let's + V.", "going → go.", "Tối nay đi xem phim đi."),
 fix("These flowers smell very [sweetly].", "sweet", "smell + tính từ.", "sweetly → sweet.", "Những bông hoa này rất thơm."),
 fix("I bought a [pair of shoe] for my father.", "pair of shoes", "a pair of + danh từ số nhiều.", "shoe → shoes.", "Tôi mua cho bố một đôi giày."),
 """• taller than. • has worked for. • Let's V. • smell sweet. • a pair of shoes.""")

preps = (
 pp("The museum is open every day ___ nine to five.", "from", "from … to.", "from nine to five.", "Bảo tàng mở cửa hằng ngày từ chín giờ đến năm giờ."),
 pp("My shoes are full ___ sand!", "of", "full of: đầy.", "full + of.", "Giày của mình đầy cát!"),
 pp("The children swam ___ the river to the other side.", "across", "across: ngang qua.", "swam across the river.", "Bọn trẻ bơi qua sông sang bờ bên kia."),
 pp("I'm not very interested ___ politics.", "in", "interested in.", "interested + in.", "Tôi không quan tâm lắm đến chính trị."),
 pp("She lives with her aunt ___ the third floor.", "on", "on + tầng.", "on the third floor.", "Cô ấy sống với dì ở tầng ba."),
 """• from … to • full of • across • interested in • on the third floor""")

cl = ("""Everybody knows the smell of coffee, but few people know how it was discovered. An old story says that a goatherd in Ethiopia noticed that his goats danced all night after {1} the red berries of a certain bush. He tried some himself and could not sleep, either.

He took the berries to some monks. They made a drink from them, and it helped them {2} stay awake during their long prayers.

From Africa coffee travelled to Arabia and then to Europe. In the seventeenth century there were more {3} three hundred coffee houses in London. People went there to read newspapers and talk. For a penny you could sit all day and listen to clever men, so the coffee houses were called “penny universities”.

Coffee first {4} to Viet Nam in 1857. Today our country is the second largest producer in the world. In Hanoi you can even drink it {5} egg, a recipe that a barman invented in 1946, when milk was hard to find.""", [
 ("eating|having|tasting|trying|chewing", "after + V-ing.", "after eating the red berries."),
 ("to", "help sb (to) V; chỗ trống là to.", "helped them to stay awake."),
 ("than", "more than: hơn.", "more than three hundred."),
 ("came|travelled|traveled|got", "come – came: quá khứ đơn (1857).", "Coffee first came to Viet Nam."),
 ("with", "with egg: với trứng.", "drink it with egg."),
], """• after V-ing. • help sb to V. • more than. • came in 1857. • with egg.""",
"""Ai cũng biết mùi cà phê, nhưng ít người biết nó được phát hiện thế nào. Chuyện xưa kể rằng một người chăn dê ở Ethiopia nhận thấy đàn dê nhảy nhót suốt đêm sau khi {1} ăn quả đỏ của một loại cây bụi. Anh ăn thử và cũng không ngủ được.

Anh mang quả đến cho mấy nhà tu hành. Họ làm thành đồ uống, và nó giúp họ {2} thức trong những buổi cầu nguyện dài.

Từ châu Phi, cà phê đi đến Ả Rập rồi sang châu Âu. Vào thế kỉ mười bảy, London có {3} hơn ba trăm quán cà phê. Người ta đến đó đọc báo và trò chuyện. Với một xu bạn có thể ngồi cả ngày nghe những người thông thái, nên các quán được gọi là “trường đại học một xu”.

Cà phê {4} đến Việt Nam lần đầu năm 1857. Ngày nay nước ta là nước sản xuất lớn thứ hai thế giới. Ở Hà Nội bạn còn có thể uống cà phê {5} với trứng, công thức một người pha chế nghĩ ra năm 1946, khi sữa khan hiếm.""")

reading = ("""My name is Bao, and I am the slowest runner in Class 7C. I am not complaining; somebody has to be.

Every March our school holds a cross-country race of three kilometres. Last year I came last, eleven minutes after the winner. When I reached the school gate, the teachers had already taken away the finish line, and a man was sweeping the yard. He put down his broom and clapped. He was the only one.

This year I decided to finish before the broom came out. I ran every morning with my neighbour, a retired soldier called Mr. Vinh. He never told me to run faster. He told me to breathe, and to choose a tree and run to it, and then to choose another tree.

On the day of the race it rained. At the second kilometre I passed one boy, and then a girl who had stopped to tie her shoe. Near the bridge I found Long, the best runner in our class, sitting in the mud and holding his ankle. I took his arm over my shoulder. We chose a tree, and then another tree.

We came last, both of us. But this time the finish line was still there, and so was the whole school. The man with the broom was clapping hardest of all.""", [
 ask("What happened at the end of last year's race?", "Almost nobody was there when Bao arrived.|Bao won a prize.|Bao did not finish.|The teachers clapped for Bao.", "Đọc đoạn 2.", "Vạch đích đã dọn, chỉ có một người vỗ tay.", ("Bạn ấy về cuối.", "Bạn ấy đã về đến cổng.", "Chỉ người quét sân vỗ tay."), "Cuối cuộc đua năm ngoái ra sao? – Gần như không còn ai khi Bảo về."),
 ask("What was Mr. Vinh's advice?", "Think about one short part at a time.|Run faster than the others.|Rest under the trees.|Run only in the rain.", "Tìm choose a tree and run to it.", "Chọn một cái cây, chạy đến đó, rồi chọn cây khác.", ("He never told me to run faster.", "Cây là mốc để chạy đến.", "Bài không nói vậy."), "Lời khuyên của ông Vinh là gì? – Nghĩ đến từng đoạn ngắn một."),
 ask("Why was Long sitting in the mud?", "He had hurt himself.|He was waiting for Bao.|He was tying his shoe.|He was tired of the rain.", "Tìm holding his ankle.", "sitting in the mud and holding his ankle.", ("Bài không nói vậy.", "Người buộc dây giày là một bạn gái.", "Bài không nói vậy."), "Vì sao Long ngồi trong bùn? – Bạn ấy bị đau chân."),
 ask("How did Bao help Long?", "He walked with him to the end.|He called a doctor.|He carried his shoes.|He finished first and came back.", "Đọc cuối đoạn 4 và đoạn 5.", "I took his arm over my shoulder. We came last, both of us.", ("Bài không nói vậy.", "Bài không nói vậy.", "Hai bạn cùng về cuối."), "Bảo giúp Long thế nào? – Dìu bạn về đích."),
 ask("What is different about this year's finish?", "Everyone was waiting for Bao.|Bao was not last.|It was sunny.|The man with the broom was not there.", "Đọc đoạn cuối.", "the finish line was still there, and so was the whole school.", ("Hai bạn vẫn về cuối.", "Trời mưa.", "Người quét sân vỗ tay to nhất."), "Về đích năm nay khác gì? – Mọi người đều đợi Bảo."),
], """Câu chuyện của Bảo, người chạy chậm nhất lớp 7C.""",
"""Tớ tên là Bảo, người chạy chậm nhất lớp 7C. Tớ không than phiền đâu; phải có ai đó chứ.

Tháng Ba nào trường tớ cũng tổ chức chạy việt dã ba cây số. Năm ngoái tớ về cuối, sau người thắng mười một phút. Khi tớ đến cổng trường, các thầy cô đã dọn vạch đích, và một bác đang quét sân. Bác đặt chổi xuống và vỗ tay. Chỉ có mình bác.

Năm nay tớ quyết về đích trước khi chiếc chổi xuất hiện. Sáng nào tớ cũng chạy với bác hàng xóm, bác Vinh, một bộ đội về hưu. Bác không bao giờ bảo tớ chạy nhanh hơn. Bác bảo tớ hít thở, chọn một cái cây rồi chạy đến đó, rồi lại chọn cây khác.

Hôm thi trời mưa. Đến cây số thứ hai tớ vượt một bạn trai, rồi một bạn gái dừng lại buộc dây giày. Gần cầu tớ thấy Long, người chạy giỏi nhất lớp, ngồi trong bùn ôm mắt cá chân. Tớ khoác tay bạn ấy qua vai. Bọn tớ chọn một cái cây, rồi một cái cây nữa.

Bọn tớ về cuối, cả hai đứa. Nhưng lần này vạch đích vẫn còn đó, và cả trường cũng vậy. Bác cầm chổi vỗ tay to nhất.""")

rws = (
 rw("I have never tasted such good noodles.", "These are the", "best noodles {that |}I have ever {tasted|eaten|had}", "never … such = the best … ever.", "→ the best noodles I have ever tasted.", "Đây là món mì ngon nhất tôi từng ăn."),
 rw("The film started before we arrived at the cinema.", "When we arrived at the cinema, the film", "{had already started|had started}", "Quá khứ hoàn thành.", "started trước → had started.", "Khi chúng tôi đến rạp thì phim đã bắt đầu."),
 rw("Please open the window for me.", "Would you mind", "opening the window for me || opening the window", "Would you mind + V-ing.", "open → opening.", "Bạn mở cửa sổ giúp mình được không?"),
 rw("Huong is a careful writer.", "Huong writes", "carefully", "careful writer → writes carefully.", "careful → carefully.", "Hương viết cẩn thận."),
 rw("“Where did you buy this lamp?” she asked me.", "She asked me where", "I had bought {that|the|this} lamp || I bought {that|the|this} lamp", "Gián tiếp: where + S + V lùi thì.", "did you buy → I had bought.", "Cô ấy hỏi tôi mua chiếc đèn ở đâu."),
 """• the best … ever. • had started. • Would you mind V-ing. • write carefully. • asked where I had bought.""")

cues = (
 cu("There / not / be / any / milk / left / the fridge.", "There {is not|isn't|was not|wasn't} any milk left in the fridge", "There isn't + không đếm được + left.", "isn't any milk left.", "Trong tủ lạnh không còn sữa."),
 cu("My parents / let / me / go / camping / last weekend.", "My parents let me go camping last weekend", "let sb V; quá khứ của let là let.", "let me go camping.", "Cuối tuần trước bố mẹ cho tôi đi cắm trại."),
 cu("It / be / kind / you / help / us.", "It {is|was|'s} {|very }kind of you to help us", "It is kind of sb to V.", "kind of you to help.", "Bạn thật tốt bụng khi giúp chúng tôi."),
 cu("I / be / used / live / a noisy street.", "I {am|'m} used to living {on|in} a noisy street", "be used to + V-ing.", "am used to living.", "Tôi quen sống ở con phố ồn ào."),
 cu("The thief / arrest / the police / two hours / later.", "The thief was arrested by the police two hours later", "Bị động quá khứ đơn.", "was arrested by.", "Hai tiếng sau tên trộm bị cảnh sát bắt."),
 """• isn't any … left. • let sb V. • It is kind of you to V. • be used to V-ing. • was arrested by.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
