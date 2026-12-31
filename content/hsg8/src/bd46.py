from kit8 import *

mcq = (
 mc(V, "The opening of the new road has been ___ by bad weather.", "held up|held out|held on|held onto", "hold up: làm chậm trễ.", "thời tiết xấu làm trễ.", ("hold out: chìa ra.", "hold on: giữ máy, bám.", "Bám chặt vào."), "Việc khánh thành con đường mới bị trễ vì thời tiết xấu."),
 mc(G, "The whole class congratulated Kiet ___ winning the medal.", "on|for that|with|at", "congratulate sb on.", "congratulated + on.", ("Sai cấu trúc.", "Sai giới từ.", "Sai giới từ."), "Cả lớp chúc mừng Kiệt giành huy chương."),
 mc(G, "I can't quite make ___ what that sign says. It's too far away.", "out|up|off|for", "make out: nhìn ra, đọc được.", "biển ở xa không đọc được.", ("make up: bịa.", "make off: chuồn.", "make for: đi về phía."), "Mình không đọc ra biển kia viết gì. Xa quá."),
 mc(V, "One ___ of living in the city centre is the noise.", "drawback|advantage|shortage|benefit", "drawback: nhược điểm.", "tiếng ồn → drawback.", ("advantage: ưu điểm.", "shortage: sự thiếu hụt.", "benefit: lợi ích."), "Một nhược điểm của sống ở trung tâm là tiếng ồn."),
 mc(G, "___ honey can stay good for hundreds of years is widely believed.", "That|What|It|Because", "Mệnh đề That làm chủ ngữ.", "That honey can … is believed.", ("What thiếu thành phần.", "Thừa chủ ngữ.", "Mệnh đề because không làm chủ ngữ."), "Nhiều người tin rằng mật ong có thể để được hàng trăm năm."),
 mc(G, "Had it not been for the fog, the plane ___ on time.", "would have landed|will land|would land|landed", "Đảo ngữ điều kiện loại 3.", "would have landed.", ("Sai loại.", "Loại 2.", "Sai cấu trúc."), "Nếu không vì sương mù, máy bay đã hạ cánh đúng giờ."),
 mc(G, "Many funny situations happen ___ a misunderstanding between two languages.", "because of|because|although|in spite", "because of + N.", "because of a misunderstanding.", ("because + mệnh đề.", "although + mệnh đề.", "Thiếu of."), "Nhiều tình huống buồn cười xảy ra vì hiểu lầm giữa hai ngôn ngữ."),
 mc(G, "Nobody knows exactly ___ a joke funny.", "what makes|what does make|which makes it|that makes", "Câu hỏi gián tiếp: what + V.", "knows what makes.", ("Không dùng does.", "Thừa it.", "that không hợp."), "Không ai biết chính xác điều gì làm một câu đùa buồn cười."),
 mc(V, "It is with deep ___ that we have to close our little shop.", "regret|rejection|respect of|reward", "with deep regret: vô cùng tiếc.", "Cụm with deep regret.", ("rejection: sự từ chối.", "Thừa of, sai nghĩa.", "reward: phần thưởng."), "Chúng tôi vô cùng tiếc phải đóng cửa hàng nhỏ của mình."),
 mc(C, "“Congratulations on your new baby sister!” – “___”", "Thank you very much.|The same to you.|What a pity!|Never mind.", "Đáp lời chúc mừng: Thank you.", "Cảm ơn lời chúc.", ("Đáp lời chúc lễ, tết.", "Tỏ ý tiếc.", "Đáp lời xin lỗi."), "“Chúc mừng bạn có em gái mới!” – “Cảm ơn nhiều.”"),
 """• hold up. • congratulate on. • make out. • drawback. • That + mệnh đề. • Had it not been for. • because of. • what makes. • deep regret. • Thank you.""")

verbs = (
 vb("The gate ___ (paint) at the moment, so please use the back door.", "is being painted", "Bị động hiện tại tiếp diễn.", "at the moment → is being painted.", "Cổng đang được sơn, xin hãy đi cửa sau."),
 vb("Would you mind ___ (tell) me how old you are?", "telling", "mind + V-ing.", "mind telling.", "Bạn cho mình biết bạn bao nhiêu tuổi được không?"),
 vb("Look at the baby's red eyes. She ___ (cry) for two hours.", "has been crying", "Hành động kéo dài vừa kết thúc → hiện tại hoàn thành tiếp diễn.", "for two hours → has been crying.", "Nhìn đôi mắt đỏ của em bé kìa. Bé khóc suốt hai tiếng."),
 vb("My father remembers ___ (take) to the circus by his grandfather when he was four.", "being taken || having been taken", "remember + being V3.", "được đưa đi → being taken.", "Bố tôi nhớ được ông đưa đi xem xiếc năm bốn tuổi."),
 vb("Everyone is fed up with the neighbours ___ (argue) all night.", "arguing", "fed up with sb V-ing.", "neighbours arguing.", "Ai cũng chán cảnh hàng xóm cãi nhau suốt đêm."),
 """• is being painted. • mind V-ing. • has been crying. • remember being V3. • fed up with sb V-ing.""")

wfs = (
 fw("Paris is well known for its ___ and its food. (MONUMENTAL)", "monuments", "monumental → monument: di tích.", "its + danh từ số nhiều.", "Paris nổi tiếng về di tích và ẩm thực.", ["monument|ˈmɒnjumənt|di tích"]),
 fw("Without the villagers' ___, the plan will never succeed. (AGREE)", "agreement", "agree → agreement: sự đồng ý.", "'s + danh từ.", "Không có dân làng đồng ý, kế hoạch sẽ không bao giờ thành công.", ["agreement|əˈɡriːmənt|sự đồng ý"]),
 fw("My mother gave me some ___ words before the contest. (COURAGE)", "encouraging", "courage → encouraging: động viên.", "some + tính từ + words.", "Mẹ nói mấy lời động viên trước cuộc thi.", ["encouraging|ɪnˈkʌrɪdʒɪŋ|động viên"]),
 fw("It is ___ to finish this puzzle: half of the pieces are missing. (POSSIBLE)", "impossible", "possible → impossible: không thể.", "Thiếu mảnh → nghĩa phủ định.", "Không thể xếp xong bộ ghép hình này: thiếu một nửa số mảnh.", ["puzzle|ˈpʌzl|trò ghép hình"]),
 fw("Please write more ___. I can't read a word of this. (CLEAR)", "clearly", "clear → clearly: rõ ràng.", "write + trạng từ.", "Hãy viết rõ hơn. Tôi chẳng đọc được chữ nào.", ["clearly|ˈklɪəli|rõ ràng"]),
 """• monuments. • agreement. • encouraging. • impossible. • clearly.""")

errors = (
 fix("Farmers grow rice in areas [which] there is plenty of water.", "where|in which", "where: nơi mà.", "which → where.", "Nông dân trồng lúa ở nơi nhiều nước."),
 fix("They have [went] to the market already.", "gone", "have + V3: go – went – gone.", "went → gone.", "Họ đã đi chợ rồi."),
 fix("Our city is famous [about] its lakes.", "for", "famous for.", "about → for.", "Thành phố tôi nổi tiếng về hồ."),
 fix("[Almost] of the students in my class walk to school.", "Most|Almost all", "Most of the + N.", "Almost → Most.", "Phần lớn học sinh lớp tôi đi bộ đến trường."),
 fix("I found this [amazed] old coin in our garden.", "amazing", "Tính chất của vật → amazing.", "amazed → amazing.", "Mình tìm thấy đồng xu cổ tuyệt vời này trong vườn."),
 """• where. • have gone. • famous for. • Most of the. • amazing.""")

preps = (
 pp("We looked everywhere for the ring. ___ the end we found it in the cake!", "In", "in the end: cuối cùng.", "Cụm In the end.", "Chúng tôi tìm chiếc nhẫn khắp nơi. Cuối cùng thấy nó trong bánh!"),
 pp("Many children are afraid ___ the dark.", "of", "afraid of.", "afraid + of.", "Nhiều trẻ em sợ bóng tối."),
 pp("The thief climbed ___ the wall and disappeared.", "over|up", "climb over: trèo qua.", "climbed + over.", "Tên trộm trèo qua tường rồi biến mất."),
 pp("We stayed ___ a small hotel near the beach.", "at|in", "stay at/in a hotel.", "stayed + at.", "Chúng tôi ở một khách sạn nhỏ gần biển."),
 pp("The house next door is ___ sale. Do you know anybody who wants to buy it?", "for|on", "for sale: để bán.", "Cụm for sale.", "Nhà bên cạnh đang bán. Bạn biết ai muốn mua không?"),
 """• in the end. • afraid of. • climb over. • stay at. • for sale.""")

cl = ("""What do you do with a broken bowl? Most people throw it away. In Japan some people do the opposite: they mend it with gold.

The art is called kintsugi, {1} means “joining with gold”. The story goes that about five hundred years ago a Japanese ruler broke his favourite tea bowl and sent it back to China to be repaired. It came back held together by ugly pieces of metal. He asked the craftsmen in his own country to find a {2} way.

They stuck the pieces together with the sap of a special tree and covered the lines with gold powder. They did not try to {3} the damage. You could see at once where the bowl had been broken, and it was more beautiful than before.

The work cannot be hurried. The glue needs weeks to become hard, and a big bowl may {4} three months. “People often cry when they collect their things,” says Ms. Naoko, who teaches kintsugi in Kyoto. “It's never only about a cup.” She has a small plate with seven golden lines on her own table. She {5} it with her daughter, who dropped it when she was four.""", [
 ("which|that|who|what", "which sau dấu phẩy.", "kintsugi, which means.", ("that không đứng sau dấu phẩy.", "Chỉ người.", "Không làm đại từ quan hệ.")),
 ("better|best|more good|well", "a + so sánh hơn + N.", "a better way.", ("Cần the.", "So sánh hơn của good là better.", "Trạng từ.")),
 ("hide|show|find|sell", "hide: che giấu.", "Vết vỡ vẫn thấy rõ → không che.", ("Trái logic.", "Sai nghĩa.", "Sai nghĩa.")),
 ("take|spend|cost|last for", "take + thời gian.", "take three months.", ("Chủ ngữ là người.", "cost + tiền.", "last: kéo dài, không hợp với bát.")),
 ("mended|broke up|bought to|lost", "mend: sửa, hàn gắn.", "đường vàng → đã sửa.", ("Sai cấu trúc.", "Sai cấu trúc.", "Trái logic.")),
], """• which. • a better way. • hide. • take + thời gian. • mend.""",
"""Bạn làm gì với cái bát vỡ? Phần lớn mọi người vứt đi. Ở Nhật có người làm ngược lại: họ hàn nó bằng vàng.

Nghệ thuật đó gọi là kintsugi, {1} nghĩa là “nối bằng vàng”. Chuyện kể rằng khoảng năm trăm năm trước một nhà cầm quyền Nhật làm vỡ bát trà yêu thích và gửi về Trung Quốc sửa. Bát trở về được giữ bằng những mẩu kim loại xấu xí. Ông bảo thợ trong nước tìm cách {2} tốt hơn.

Họ dán các mảnh bằng nhựa của một loại cây đặc biệt rồi phủ bột vàng lên đường nối. Họ không cố {3} che vết vỡ. Bạn thấy ngay bát từng vỡ ở đâu, và nó đẹp hơn trước.

Việc này không vội được. Keo cần nhiều tuần mới cứng, và một chiếc bát lớn có thể {4} mất ba tháng. “Nhiều người khóc khi đến lấy đồ,” cô Naoko, người dạy kintsugi ở Kyoto, nói. “Chẳng bao giờ chỉ là chuyện cái cốc.” Trên bàn nhà cô có chiếc đĩa nhỏ với bảy đường vàng. Cô đã {5} hàn nó cùng con gái, người làm rơi nó hồi bốn tuổi.""")

reading = ("""Far in the north, on an island where polar bears walk past the school, there is a door in the side of a mountain. Behind it, at the end of a long tunnel, more than a million kinds of seeds are asleep.

The Global Seed Vault on Svalbard was opened by Norway in 2008. It is not a museum, and nobody plants anything there. It is a kind of insurance. Most countries have their own seed banks, but such places can be destroyed by war, floods or simply by a broken refrigerator. If that happens, there is a copy in the mountain. The temperature inside is eighteen degrees below zero, and even if the electricity failed, the frozen rock would keep the seeds cold for a very long time.

The boxes are like letters: only the sender may open them. North Korea has boxes there, and they stand quietly on the same shelf as those from the United States.

Many people thought that nobody would need the vault for a hundred years. It took only seven. During the war in Syria scientists had to leave their seed bank near Aleppo, one of the most important in the world for wheat that can live with little water. In 2015 they asked for their boxes back. They planted the seeds in Lebanon and Morocco, harvested them, and two years later sent fresh ones to the north again.

“I hope that we never have to use it,” people often say about insurance. Here it has already been used, and it worked.""", [
 ask("What is the seed vault for?", "Keeping copies of the world's seeds|Growing vegetables in the cold|Showing seeds to visitors|Selling seeds to farmers", "Đọc đoạn 2.", "It is a kind of insurance. … there is a copy in the mountain.", ("nobody plants anything there.", "It is not a museum.", "Bài không nói vậy."), "Hầm hạt giống để làm gì? – Giữ bản sao hạt giống thế giới."),
 ask("What would happen if there were no electricity?", "The seeds would stay cold anyway.|The seeds would die at once.|The door would open.|The tunnel would be flooded.", "Đọc đoạn 2.", "the frozen rock would keep the seeds cold for a very long time.", ("Trái ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Mất điện thì sao? – Hạt vẫn lạnh."),
 ask("Why does the writer compare the boxes to letters?", "Only the owner can open them.|They are sent by post.|They are made of paper.|They contain messages.", "Đọc đoạn 3.", "only the sender may open them.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao so sánh hộp với thư? – Chỉ chủ mới được mở."),
 ask("Who was the first to ask for seeds back?", "Scientists who had worked in Syria|Farmers in Norway|The United States|People in North Korea", "Đọc đoạn 4.", "scientists had to leave their seed bank near Aleppo … asked for their boxes back.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Ai xin lại hạt đầu tiên? – Các nhà khoa học ở Syria."),
 ask("What did they do two years later?", "They returned new seeds to the vault.|They closed the vault.|They moved to Svalbard.|They sold the wheat.", "Đọc cuối đoạn 4.", "two years later sent fresh ones to the north again.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Hai năm sau họ làm gì? – Gửi lại hạt mới."),
], """Hầm hạt giống Svalbard: mục đích, cách hoạt động, lần dùng đầu tiên.""",
"""Ở tận phía bắc, trên hòn đảo nơi gấu trắng đi ngang trường học, có một cánh cửa bên sườn núi. Phía sau, cuối đường hầm dài, hơn một triệu loại hạt giống đang ngủ.

Hầm hạt giống toàn cầu ở Svalbard do Na Uy mở năm 2008. Đó không phải bảo tàng, và không ai trồng gì ở đó. Nó là một kiểu bảo hiểm. Phần lớn các nước có ngân hàng hạt giống riêng, nhưng những nơi đó có thể bị chiến tranh, lũ lụt hay đơn giản là tủ lạnh hỏng phá hủy. Khi đó vẫn có bản sao trong núi. Nhiệt độ bên trong là âm mười tám độ, và kể cả mất điện, đá đóng băng vẫn giữ hạt lạnh rất lâu.

Các hộp giống như thư: chỉ người gửi được mở. Triều Tiên có hộp ở đó, và chúng nằm yên cùng kệ với hộp của Mĩ.

Nhiều người nghĩ trăm năm nữa chưa cần đến hầm. Chỉ mất bảy năm. Trong chiến tranh Syria, các nhà khoa học phải rời ngân hàng hạt giống gần Aleppo, một trong những nơi quan trọng nhất thế giới về lúa mì chịu hạn. Năm 2015 họ xin lại các hộp. Họ trồng hạt ở Lebanon và Morocco, thu hoạch, và hai năm sau lại gửi hạt mới lên phương bắc.

“Mong là không bao giờ phải dùng,” người ta hay nói về bảo hiểm. Ở đây nó đã được dùng, và có tác dụng.""")

rws = (
 rw("Hoang is the best guitarist in our school.", "No one in our school plays", "the guitar {as|so} well as {Hoang|Hoang does} || the guitar better than {Hoang|Hoang does}", "No one + as … as / better than.", "the best → No one … as well as.", "Trong trường không ai chơi ghi-ta hay bằng Hoàng."),
 rw("I haven't eaten this kind of fish before.", "This is", "the first time (that) I have eaten this kind of fish || the first time (that) I've eaten this kind of fish || the first time {that |}{I have|I've} ever eaten this kind of fish", "This is the first time + have V3.", "haven't … before → the first time.", "Đây là lần đầu mình ăn loại cá này."),
 rw("They are repairing the roof of the school.", "The roof of the school", "is being repaired", "Bị động hiện tại tiếp diễn.", "are repairing → is being repaired.", "Mái trường đang được sửa."),
 rw("The film was so sad that everybody cried.", "It was such", "a sad film that everybody cried", "such a + adj + N + that.", "so sad → such a sad film.", "Phim buồn đến mức ai cũng khóc."),
 rw("“Did you enjoy the party, Ly?” Phuc asked.", "Phuc asked Ly", "{if|whether} she {had enjoyed|enjoyed} the party", "Câu hỏi gián tiếp Yes/No.", "Did you enjoy → if she had enjoyed.", "Phúc hỏi Ly có thích bữa tiệc không."),
 """• No one … as well as. • This is the first time. • is being repaired. • such a … that. • asked if.""")

cues = (
 cu("We / not / give / children / everything / they / ask / for.", "We {shouldn't|should not|don't|do not|must not|mustn't} give children everything (that) they ask for", "should not V; ask for.", "shouldn't give … they ask for.", "Ta không nên cho trẻ mọi thứ chúng đòi."),
 cu("The strike / last / three weeks / and / many trains / cancel.", "The strike lasted three weeks and many trains were cancelled || The strike lasted for three weeks and many trains were cancelled || The strike lasted three weeks and many trains were canceled || The strike lasted {for |}three weeks, and many trains were cancelled || The strike has lasted {for |}three weeks, and many trains have been cancelled", "last + thời gian; bị động quá khứ.", "lasted … were cancelled.", "Cuộc đình công kéo dài ba tuần và nhiều chuyến tàu bị hủy."),
 cu("How / you / feel / when / you / lose / the final / last year?", "How did you feel when you lost the final last year", "Quá khứ đơn.", "did you feel when you lost.", "Bạn cảm thấy thế nào khi thua chung kết năm ngoái?"),
 cu("She / would / rather / work / at home / than / go / the office.", "She would rather work at home than go to the office || She'd rather work at home than go to the office", "would rather V than V.", "would rather work than go to.", "Cô ấy thích làm ở nhà hơn đến văn phòng."),
 cu("This village / know / for / its / hand-made / paper.", "This village is known for its hand-made paper || This village is known for its handmade paper", "be known for.", "is known for.", "Làng này nổi tiếng về giấy thủ công."),
 """• ask for. • last; were cancelled. • did you feel when. • would rather V than V. • be known for.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
