from kit8 import *

mcq = (
 mc(G, "Before ___ the race, every runner must have a medical check.", "entering|enter|to enter|entered", "before + V-ing.", "Before entering.", ("Cần V-ing.", "Cần V-ing.", "Cần V-ing."), "Trước khi dự cuộc đua, mọi vận động viên phải kiểm tra sức khỏe."),
 mc(V, "Students in this village now have ___ to the Internet at the library.", "access|excess|assess|success", "have access to: tiếp cận.", "access + to.", ("excess: sự dư thừa.", "assess: đánh giá.", "success: thành công."), "Học sinh làng này nay được dùng Internet ở thư viện."),
 mc(G, "Trust me. I won't let you ___.", "down|off|out|in", "let sb down: làm thất vọng.", "let you down.", ("let off: tha.", "let out: thả ra.", "let in: cho vào."), "Tin mình đi. Mình sẽ không làm bạn thất vọng."),
 mc(G, "___ finishes first should help the others.", "Whoever|Who|Anyone|The one", "whoever: bất cứ ai mà.", "Whoever finishes.", ("Who không mở đầu mệnh đề danh ngữ này.", "Cần anyone who.", "Cần the one who."), "Ai xong trước nên giúp các bạn khác."),
 mc(G, "I'm quite confused ___ the rules of this game. Can you explain them again?", "about|on|for|at", "confused about.", "confused + about.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Mình khá rối về luật chơi này. Bạn giải thích lại nhé?"),
 mc(C, "“Can I help you?” – “No, thanks. I ___.”", "'m just looking|just look|have just looked|just looked", "Trong cửa hàng: I'm just looking.", "Đang xem lúc này.", ("Cần tiếp diễn.", "Sai thì.", "Sai thì."), "“Tôi giúp gì được cho anh?” – “Cảm ơn, tôi chỉ xem thôi.”"),
 mc(G, "People ___ to bring a small present when they visit a new baby.", "are supposed|suppose|are supposing|supposed", "be supposed to V: được cho là nên.", "are supposed to bring.", ("Chủ động, sai nghĩa.", "Sai dạng.", "Thiếu are."), "Người ta thường nên mang món quà nhỏ khi đến thăm em bé mới sinh."),
 mc(V, "In winter the mountain road is closed, so the village is ___ by car.", "inaccessible|accessible|access|unable", "inaccessible: không đến được.", "đường đóng → inaccessible.", ("Trái nghĩa.", "Danh từ/động từ.", "Sai nghĩa."), "Mùa đông đường núi đóng nên ô tô không vào được làng."),
 mc(G, "The church ___ they are getting married is over two hundred years old.", "where|which|that|when", "where: nơi mà.", "The church where they are getting married.", ("which cần in.", "that cần in ở cuối.", "Chỉ thời gian."), "Nhà thờ nơi họ làm lễ cưới đã hơn hai trăm tuổi."),
 mc(G, "The door is open. Someone must ___ to lock it last night.", "have forgotten|forget|forgot|be forgotten", "must have V3: suy đoán quá khứ.", "last night → must have forgotten.", ("Hiện tại.", "Sau must không dùng V2.", "Bị động, sai nghĩa."), "Cửa mở. Chắc tối qua ai đó quên khóa."),
 """• before V-ing. • access to. • let sb down. • whoever. • confused about. • I'm just looking. • be supposed to. • inaccessible. • must have V3.""")

verbs = (
 vb("We are going to have our kitchen ___ (repaint) next month.", "repainted", "have sth V3.", "have our kitchen repainted.", "Tháng sau nhà tôi sẽ thuê sơn lại bếp."),
 vb("After ___ (stop) by the police, the driver showed his papers.", "being stopped || having been stopped", "after + being V3 (bị động).", "bị dừng lại → being stopped.", "Sau khi bị công an yêu cầu dừng xe, tài xế trình giấy tờ."),
 vb("The hen hid under the cart to avoid ___ (catch).", "being caught || getting caught", "avoid + being V3.", "bị bắt → being caught.", "Con gà mái trốn dưới xe để khỏi bị bắt."),
 vb("Can you tell me what time the next train to Lao Cai ___ (leave)? – At nine, as usual.", "leaves", "Lịch tàu xe → hiện tại đơn.", "as usual → leaves.", "Bạn cho mình biết mấy giờ có chuyến tàu tiếp theo đi Lào Cai? – Chín giờ như mọi khi."),
 vb("I've decided what to do with my old books. I ___ (give) them to the school library.", "am going to give || 'm going to give || am giving || 'm giving", "be going to: dự định đã quyết.", "I've decided → am going to give.", "Mình đã quyết làm gì với sách cũ. Mình sẽ tặng thư viện trường."),
 """• have sth V3. • after being V3. • avoid being V3. • lịch tàu: hiện tại đơn. • be going to.""")

wfs = (
 fw("How do you like the latest ___ to my stamp collection? (ADD)", "addition", "add → addition to: thứ mới thêm vào.", "the latest + danh từ.", "Bạn thấy con tem mới nhất trong bộ sưu tập của mình thế nào?", ["collection|kəˈlekʃn|bộ sưu tập"]),
 fw("You look rather ___. Is anything wrong? (WORRY)", "worried", "worry → worried: lo lắng.", "look + tính từ.", "Trông bạn có vẻ lo lắng. Có chuyện gì à?", ["worried|ˈwʌrid|lo lắng"]),
 fw("He is a very keen ___. He takes hundreds of pictures of birds. (PHOTOGRAPH)", "photographer", "photograph → photographer: người chụp ảnh.", "a very keen + danh từ chỉ người.", "Anh ấy rất mê chụp ảnh. Anh chụp hàng trăm bức ảnh chim.", ["keen|kiːn|say mê"]),
 fw("The ___ of the birthday party took a whole week. (PREPARE)", "preparation|preparations", "prepare → preparation: sự chuẩn bị.", "The + danh từ + of.", "Việc chuẩn bị tiệc sinh nhật mất cả tuần.", ["preparation|ˌprepəˈreɪʃn|sự chuẩn bị"]),
 fw("In a democracy people can speak ___ about their opinions. (FREEDOM)", "freely", "freedom → freely: tự do.", "speak + trạng từ.", "Trong nền dân chủ, mọi người được tự do nói ý kiến.", ["freely|ˈfriːli|một cách tự do"]),
 """• addition. • worried. • photographer. • preparation. • freely.""")

errors = (
 fix("In most European [country], people blow out candles on their birthday.", "countries", "most + N số nhiều.", "country → countries.", "Ở phần lớn các nước châu Âu, người ta thổi nến ngày sinh nhật."),
 fix("All the players are supposed [being] on the field at six.", "to be", "be supposed to V.", "being → to be.", "Mọi cầu thủ phải có mặt trên sân lúc sáu giờ."),
 fix("When you turn eighteen, you are old enough [voting].", "to vote", "adj + enough + to V.", "voting → to vote.", "Khi tròn mười tám, bạn đủ tuổi bầu cử."),
 fix("I advised my brother [don't] smoke in the house.", "not to", "advise sb not to V.", "don't smoke → not to smoke.", "Mình khuyên anh đừng hút thuốc trong nhà."),
 fix("The present was wrapped [on] gold paper.", "in", "wrapped in.", "on → in.", "Món quà được gói bằng giấy vàng."),
 """• most countries. • supposed to V. • old enough to V. • advise sb not to V. • wrapped in.""")

preps = (
 pp("Ten candles were burning on top ___ the cake.", "of", "on top of: trên đỉnh.", "top + of.", "Mười ngọn nến cháy trên chiếc bánh."),
 pp("She made a speech and thanked everybody ___ coming.", "for", "thank sb for V-ing.", "thanked + for.", "Cô ấy phát biểu và cảm ơn mọi người đã đến."),
 pp("The man was accused ___ stealing a car.", "of", "accuse sb of V-ing.", "accused + of.", "Người đàn ông bị buộc tội trộm xe."),
 pp("Japan lies ___ the edge of the Pacific Ocean.", "on|at", "on the edge of: ở rìa.", "on the edge.", "Nhật Bản nằm ở rìa Thái Bình Dương."),
 pp("I'm not very keen ___ frogs' legs.", "on", "keen on: thích.", "keen + on.", "Mình không thích đùi ếch lắm."),
 """• on top of. • thank for. • accuse of. • on the edge of. • keen on.""")

cl = ("""In Britain a birthday means a cake with candles. In other countries people have their own ideas {1} how to become a year older.

In Korea everybody used to get older on the same day. When the New Year came, one year was added to each person's age, and it did not matter {2} they had been born. A baby born on the last day of the year was already two the next morning! South Korea changed this rule {3} law in 2023, and millions of people suddenly became a year or two younger.

In Jamaica friends may cover you in flour from head to {4}. In parts of Canada they rub butter on your nose, so that bad luck cannot stick to you. In China long noodles are served, and you should try not to bite them, because they stand for a long life.

My favourite custom comes from Ghana. On the morning of their birthday, children are woken up early and given a special dish of mashed sweet potato and egg. There are no presents until {5} in the day. First, you are just quietly fed by the people who love you.""", [
 ("about|on|of", "ideas about: ý tưởng về.", "ideas about how to."),
 ("when", "it doesn't matter when: khi nào cũng vậy.", "Nói về ngày sinh → when."),
 ("by", "by law: bằng luật.", "changed by law."),
 ("toe|toes|foot", "from head to toe: từ đầu đến chân.", "from head to toe."),
 ("later|late", "later in the day: muộn hơn trong ngày.", "until later in the day."),
], """• ideas about. • it doesn't matter when. • by law. • from head to toe. • later in the day.""",
"""Ở Anh sinh nhật nghĩa là bánh có nến. Ở nước khác, người ta có những ý tưởng riêng {1} về cách thêm một tuổi.

Ở Hàn Quốc trước đây mọi người thêm tuổi cùng một ngày. Khi năm mới đến, mỗi người được cộng một tuổi, bất kể họ sinh {2} khi nào. Em bé sinh ngày cuối năm thì sáng hôm sau đã hai tuổi! Hàn Quốc thay đổi quy định này {3} bằng luật vào năm 2023, và hàng triệu người bỗng trẻ đi một hai tuổi.

Ở Jamaica bạn bè có thể phủ bột mì lên bạn từ đầu đến {4} chân. Ở vài nơi của Canada người ta bôi bơ lên mũi để vận rủi không bám được. Ở Trung Quốc người ta dọn mì sợi dài, và bạn nên cố không cắn đứt vì nó tượng trưng cho trường thọ.

Phong tục tôi thích nhất đến từ Ghana. Sáng sinh nhật, trẻ em được đánh thức sớm và cho ăn món khoai lang nghiền với trứng. Phải đến {5} muộn hơn trong ngày mới có quà. Trước hết, bạn được những người yêu thương lặng lẽ cho ăn.""")

reading = ("""SHOULD WE WEAR UNIFORMS EVERY DAY? Two students of Le Loi School give their opinions.

YES, says Quoc Anh, 8B.
My family isn't rich. In a uniform, nobody can see that. When we had a “free clothes day” in March, I spent more time thinking about my trousers than about the maths test, and I know I wasn't the only one. Uniforms are cheap, they last for years, and my cousin will wear mine when I've grown out of it. People say that uniforms make us all look the same. We don't all look the same! Look at our faces, listen to what we say. If you need a T-shirt to show who you are, perhaps you should work on something else.

NO, says Hai Yen, 8A.
I've got nothing against uniforms on Mondays, when the whole school stands in the yard. But five days a week? In May it's thirty-eight degrees, and our shirts are made of thick material that doesn't let the air through. Choosing clothes is also something that we have to learn. My sister wore a uniform for twelve years, and on her first day at university she cried in front of the wardrobe. As for money, my mother paid for two uniforms, a sports suit and a jacket this year. For the same price I could have bought ordinary clothes and worn them at the weekend, too.

What do you think? Write to the school magazine before 15 October. The headmistress has promised to read every letter. She has also promised to answer one question that both writers asked us: why don't teachers have to wear a uniform?""", [
 ask("Why did Quoc Anh dislike the “free clothes day”?", "He worried about what he was wearing.|He failed the maths test.|He had to buy a new uniform.|His friends laughed at him.", "Đọc bài Quoc Anh.", "I spent more time thinking about my trousers than about the maths test.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Quốc Anh không thích ngày mặc tự do? – Lo về quần áo."),
 ask("What will happen to Quoc Anh's uniform?", "Somebody in the family will use it.|It will be sold.|It will be thrown away.|It will be given to the school.", "Đọc bài Quoc Anh.", "my cousin will wear mine.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Đồng phục của Quốc Anh sẽ ra sao? – Người trong nhà mặc tiếp."),
 ask("What does Hai Yen suggest?", "Wearing uniforms only once a week|Never wearing uniforms|Buying thicker shirts|Wearing uniforms at the weekend", "Đọc bài Hai Yen.", "nothing against uniforms on Mondays … But five days a week?", ("Bạn chấp nhận thứ Hai.", "Áo dày là điều bạn than.", "Bài không nói vậy."), "Hải Yến gợi ý gì? – Chỉ mặc một ngày mỗi tuần."),
 ask("Why does Hai Yen mention her sister?", "To show that choosing clothes takes practice|To show that university is difficult|To show that uniforms are beautiful|To show that her family is poor", "Suy luận.", "Choosing clothes is also something that we have to learn.", ("Không phải ý chính.", "Trái ý.", "Bài không nói vậy."), "Vì sao Hải Yến nhắc chị? – Để cho thấy chọn đồ cần luyện tập."),
 ask("What do both students want to know?", "Why teachers don't wear uniforms|How much uniforms cost|When the magazine comes out|Who made the rule", "Đọc câu cuối.", "one question that both writers asked us: why don't teachers have to wear a uniform?", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Cả hai muốn biết gì? – Vì sao thầy cô không mặc đồng phục."),
], """Hai ý kiến về đồng phục: lập luận, ví dụ, mục đích.""",
"""CÓ NÊN MẶC ĐỒNG PHỤC MỖI NGÀY? Hai học sinh trường Lê Lợi nêu ý kiến.

CÓ, Quốc Anh, lớp 8B.
Nhà mình không giàu. Mặc đồng phục thì không ai thấy điều đó. Hôm “ngày mặc tự do” tháng Ba, mình nghĩ về cái quần nhiều hơn bài kiểm tra toán, và mình biết không chỉ mình như vậy. Đồng phục rẻ, dùng được nhiều năm, và em họ sẽ mặc lại khi mình lớn hơn. Người ta nói đồng phục làm bọn mình giống nhau. Đâu có! Hãy nhìn gương mặt, hãy nghe điều bọn mình nói. Nếu cần một chiếc áo phông để chứng tỏ mình là ai, có lẽ bạn nên rèn thứ khác.

KHÔNG, Hải Yến, lớp 8A.
Mình không phản đối đồng phục vào thứ Hai, khi cả trường đứng dưới sân. Nhưng năm ngày một tuần? Tháng Năm nóng ba mươi tám độ, mà áo làm bằng vải dày không thoáng khí. Chọn quần áo cũng là điều phải học. Chị mình mặc đồng phục mười hai năm, và ngày đầu vào đại học chị khóc trước tủ quần áo. Còn chuyện tiền, năm nay mẹ mình mua hai bộ đồng phục, một bộ thể thao và một áo khoác. Với số tiền đó mình mua được quần áo thường, mặc được cả cuối tuần.

Bạn nghĩ sao? Hãy viết cho báo trường trước 15 tháng 10. Cô hiệu trưởng hứa sẽ đọc từng lá thư. Cô cũng hứa trả lời một câu mà cả hai bạn đều hỏi: vì sao thầy cô không phải mặc đồng phục?""")

rws = (
 rw("“You broke my window,” Mr. Can said to the boy.", "Mr. Can accused", "the boy of breaking his window || the boy of having broken his window", "accuse sb of V-ing.", "→ accused the boy of breaking.", "Ông Cẩn buộc tội cậu bé làm vỡ cửa sổ."),
 rw("I never learnt to swim, and I'm sorry about that now.", "I wish", "I had learnt to swim || I had learned to swim", "wish + had V3.", "never learnt → had learnt.", "Ước gì hồi trước mình đã học bơi."),
 rw("It's possible that Nam is ill today.", "Nam", "{may|might|could} be ill today", "may/might + V.", "It's possible that → may be.", "Có thể hôm nay Nam ốm."),
 rw("They have given her a gold watch.", "She", "has been given a gold watch || has been given a gold watch by them", "Bị động hiện tại hoàn thành.", "have given → has been given.", "Cô ấy được tặng một chiếc đồng hồ vàng."),
 rw("“Don't smoke in the office, David,” I said.", "I told David", "not to smoke in the office", "tell sb not to V.", "Don't smoke → not to smoke.", "Tôi bảo David đừng hút thuốc trong văn phòng."),
 """• accuse of V-ing. • wish + had V3. • may/might be. • has been given. • tell sb not to V.""")

cues = (
 cu("Students / should / allow / wear / casual clothes / Fridays.", "Students should be allowed to wear casual clothes on Fridays", "should be V3; allow sb to V.", "should be allowed to wear.", "Học sinh nên được mặc đồ thường vào thứ Sáu."),
 cu("She / be / pleased / receive / so many / birthday cards.", "She {was|is} pleased to receive so many birthday cards", "pleased to V.", "pleased to receive.", "Cô ấy vui vì nhận được nhiều thiệp sinh nhật."),
 cu("Most earthquakes / occur / around / the Pacific Ocean.", "Most earthquakes occur around the Pacific Ocean", "Hiện tại đơn: sự thật.", "earthquakes occur.", "Phần lớn động đất xảy ra quanh Thái Bình Dương."),
 cu("I / never / eat / snails / before / so / I / not / know / what / they / taste / like.", "I have never eaten snails before, so I {don't|do not} know what they taste like", "have never V3; câu hỏi gián tiếp.", "have never eaten … what they taste like.", "Mình chưa ăn ốc bao giờ nên không biết vị ra sao."),
 cu("Who / be / this letter / write / by?", "Who was this letter written by", "Câu hỏi bị động.", "was … written by.", "Lá thư này do ai viết?"),
 """• be allowed to V. • pleased to V. • Hiện tại đơn. • have never V3. • Who was … by?""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
