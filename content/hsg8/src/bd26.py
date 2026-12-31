from kit8 import *

mcq = (
 mc(G, "Did Hai build that kite ___ his own, or did you help him?", "on|by|with|in", "on one's own: một mình.", "on his own.", ("by himself.", "Sai cụm.", "Sai cụm."), "Hải tự làm con diều đó hay bạn giúp?"),
 mc(G, "“Is lunch ready?” – “Dad is ___ it ready now.”", "getting|doing|cooking|having", "get sth ready: chuẩn bị.", "getting it ready.", ("Sai cụm.", "cook không đi với ready.", "Sai cụm."), "“Bữa trưa xong chưa?” – “Bố đang chuẩn bị.”"),
 mc(G, "I can't ___ my neighbour's loud music any longer!", "put up with|come up with|keep up with|catch up with", "put up with: chịu đựng.", "không chịu nổi.", ("come up with: nghĩ ra.", "keep up with: theo kịp.", "catch up with: đuổi kịp."), "Tôi không chịu nổi tiếng nhạc ầm ĩ của hàng xóm nữa!"),
 mc(V, "The pilot ___ the instructions from the tower very carefully.", "carried out|carried on|brought up|gave out", "carry out: thực hiện.", "thực hiện chỉ dẫn.", ("carry on: tiếp tục.", "bring up: nuôi dưỡng.", "give out: phát."), "Phi công làm theo chỉ dẫn từ đài rất cẩn thận."),
 mc(V, "We tried to ___ him to see a doctor, but he wouldn't listen.", "persuade|suggest|insist|make", "persuade sb to V.", "persuade him to see.", ("suggest + V-ing.", "insist on.", "make sb V (không to)."), "Chúng tôi cố thuyết phục ông đi khám nhưng ông không nghe."),
 mc(G, "The boy behaved as if he ___ a television before.", "had never seen|has never seen|never sees|would never see", "as if + quá khứ hoàn thành.", "before, trái thực tế → had never seen.", ("Chưa lùi thì.", "Sai thì.", "Sai thì."), "Cậu bé cư xử như thể chưa từng thấy ti vi."),
 mc(G, "It's about time you ___ to clean your own room.", "learnt|learn|to learn|learning", "It's (about) time + S + quá khứ đơn.", "about time you learnt.", ("Cần quá khứ đơn.", "Sai cấu trúc.", "Sai cấu trúc."), "Đã đến lúc con học cách tự dọn phòng."),
 mc(V, "The lift is ___, so we'll have to use the stairs.", "out of order|out of work|out of date|out of breath", "out of order: hỏng.", "Thang máy hỏng.", ("out of work: thất nghiệp.", "out of date: lỗi thời.", "out of breath: hụt hơi."), "Thang máy hỏng rồi nên phải đi cầu thang bộ."),
 mc(G, "He had ___ coins in his pocket, not enough for a bus ticket.", "only a few|only few|very a few|only a little", "only a few + đếm được: chỉ một ít.", "only a few coins.", ("only đi với a few.", "Sai trật tự.", "a little + không đếm được."), "Trong túi cậu chỉ có vài đồng xu, không đủ mua vé xe buýt."),
 mc(V, "There's a ___ going round that our teacher is leaving.", "rumour|headline|speech|message to", "rumour: tin đồn.", "going round → rumour.", ("headline: tít báo.", "speech: bài phát biểu.", "Thừa to."), "Có tin đồn là cô giáo mình sắp chuyển đi."),
 """• on your own. • get ready. • put up with. • carry out. • persuade sb to. • as if + had V3. • It's time you V2. • out of order. • only a few. • rumour.""")

verbs = (
 vb("I feel it is an honour ___ (ask) to speak here tonight.", "to be asked", "to be V3: được.", "được mời phát biểu.", "Tôi lấy làm vinh dự được mời phát biểu tối nay."),
 vb("The bus driver is said ___ (listen) to music at the time of the crash.", "to have been listening", "be said + to have been V-ing.", "Việc đang diễn ra trong quá khứ.", "Người ta nói tài xế xe buýt đang nghe nhạc lúc xảy ra tai nạn."),
 vb("The witness refused ___ (tell) the police what he had seen.", "to tell", "refuse + to V.", "refused to tell.", "Nhân chứng từ chối kể cho công an điều mình thấy."),
 vb("I wish I ___ (go) to your birthday party last night.", "had gone || could have gone", "wish về quá khứ: had V3.", "last night → had gone.", "Ước gì tối qua mình đã đến dự sinh nhật bạn."),
 vb("Hoa said that she ___ (not / meet) Linh since they left primary school.", "hadn't met || had not met", "Câu gián tiếp + since: had V3.", "said … since → hadn't met.", "Hoa nói chưa gặp lại Linh từ khi rời tiểu học."),
 """• to be asked. • to have been V-ing. • refuse to V. • wish + had V3. • hadn't met since.""")

wfs = (
 fw("The team waved to their ___ after the match. (SUPPORT)", "supporters", "support → supporter: cổ động viên.", "their + danh từ chỉ người.", "Đội bóng vẫy chào cổ động viên sau trận đấu.", ["supporter|səˈpɔːtə(r)|cổ động viên"]),
 fw("Without the ___ in the weather, we couldn't have sailed. (IMPROVE)", "improvement", "improve → improvement: sự cải thiện.", "the + danh từ + in.", "Nếu thời tiết không khá lên, chúng tôi đã không thể ra khơi.", ["improvement|ɪmˈpruːvmənt|sự cải thiện"]),
 fw("He refused to say sorry, which was very ___ of him. (CHILD)", "childish", "child → childish: trẻ con.", "very + tính từ.", "Anh ta không chịu xin lỗi, thật trẻ con.", ["childish|ˈtʃaɪldɪʃ|trẻ con"]),
 fw("Please accept my ___ for being late. (APOLOGISE)", "apology|apologies", "apologise → apology: lời xin lỗi.", "my + danh từ.", "Xin nhận lời xin lỗi vì tôi đến muộn.", ["apology|əˈpɒlədʒi|lời xin lỗi"]),
 fw("You need a letter of ___ from your old boss. (RECOMMEND)", "recommendation", "recommend → recommendation: sự giới thiệu.", "letter of + danh từ.", "Bạn cần thư giới thiệu của sếp cũ.", ["recommendation|ˌrekəmenˈdeɪʃn|sự giới thiệu"]),
 """• supporters. • improvement. • childish. • apology. • recommendation.""")

errors = (
 fix("Not until midnight [the rain stopped].", "did the rain stop", "Not until + đảo ngữ.", "→ did the rain stop.", "Mãi đến nửa đêm mưa mới tạnh."),
 fix("Neither [I have] seen the film nor have I read the book.", "have I", "Neither đầu câu + đảo ngữ.", "I have → have I.", "Mình chưa xem phim cũng chưa đọc sách."),
 fix("Hue is the city [which] my mother was born in 1980.", "where|in which", "where: nơi mà.", "which → where.", "Huế là thành phố nơi mẹ tôi sinh ra năm 1980."),
 fix("We are going to have the roof [repair] next week.", "repaired", "have sth V3.", "repair → repaired.", "Tuần tới nhà tôi sẽ thuê người sửa mái nhà."),
 fix("It is essential that every child [learns] to swim.", "learn|should learn", "essential that + S + V nguyên thể.", "learns → learn.", "Điều cần thiết là mọi trẻ em phải học bơi."),
 """• Not until … did. • Neither have I. • the city where. • have sth V3. • essential that + V.""")

preps = (
 pp("My grandfather passed ___ peacefully in his sleep last winter.", "away", "pass away: qua đời.", "passed + away.", "Ông tôi thanh thản qua đời trong giấc ngủ mùa đông năm ngoái."),
 pp("It was kind ___ you to help me with my suitcase.", "of", "It's kind of sb to V.", "kind + of.", "Bạn thật tốt khi giúp tôi mang va li."),
 pp("This is the photo album, two pages ___ which are missing.", "of", "two pages of which.", "pages + of.", "Đây là quyển an-bum, mất hai trang."),
 pp("Do you know who this bike belongs ___?", "to", "belong to.", "belongs + to.", "Bạn có biết xe đạp này của ai không?"),
 pp("There is a strong demand ___ fresh fruit in winter.", "for", "demand for: nhu cầu.", "demand + for.", "Mùa đông nhu cầu trái cây tươi rất cao."),
 """• pass away. • kind of you. • of which. • belong to. • demand for.""")

cl = ("""The first person to go over Niagara Falls in a barrel was a teacher. Annie Taylor had lost her husband and most of her money, and she was {1} of being poor. In 1901, on her sixty-third birthday, she climbed into a wooden barrel with a cushion and a metal weight at the bottom.

First, however, she sent the barrel over the falls with a cat inside. The cat survived, although it was not {2} pleased. Two days later her friends closed the barrel, pushed it into the river and hoped for the {3}. She fell more than fifty metres. Seventeen minutes later they pulled her out, alive, {4} only a small cut on her head.

Everybody knew her name for a few weeks, but she never became rich. Her manager even ran off with the famous barrel. When journalists asked her what she had learnt, she said {5} nobody should ever do it again. “I would rather walk up to the mouth of a cannon,” she told them.""", [
 ("afraid|proud|fond|full", "be afraid of: sợ.", "sợ nghèo.", ("proud of: tự hào.", "fond of: thích.", "full of: đầy.")),
 ("very|enough|such|much more", "not very pleased: không vui lắm.", "very + tính từ.", ("enough đứng sau tính từ.", "such + danh từ.", "Không có vế so sánh.")),
 ("best|better|good|well", "hope for the best: cầu mong điều tốt nhất.", "the best.", ("Sai thành ngữ.", "Sai thành ngữ.", "Sai thành ngữ.")),
 ("with|by|of|from", "with a cut: với một vết xước.", "with only a small cut.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ.")),
 ("that|what|about|if", "say that + mệnh đề.", "she said that nobody should.", ("what không hợp.", "Sau about không có mệnh đề.", "if không hợp nghĩa.")),
], """• afraid of. • not very. • hope for the best. • with. • said that.""",
"""Người đầu tiên vượt thác Niagara trong một chiếc thùng là một cô giáo. Annie Taylor mất chồng và gần hết tiền, và bà {1} sợ cảnh nghèo. Năm 1901, đúng sinh nhật sáu mươi ba tuổi, bà chui vào thùng gỗ có đệm và một quả tạ kim loại ở đáy.

Nhưng trước tiên bà thả chiếc thùng xuống thác với một con mèo bên trong. Con mèo sống sót, dù nó không {2} vui lắm. Hai ngày sau bạn bè đóng nắp, đẩy thùng xuống sông và {3} cầu mong điều tốt nhất. Bà rơi hơn năm mươi mét. Mười bảy phút sau họ kéo bà ra, còn sống, {4} với chỉ một vết xước nhỏ trên đầu.

Ai cũng biết tên bà trong vài tuần, nhưng bà không bao giờ giàu. Quản lí của bà còn bỏ trốn cùng chiếc thùng nổi tiếng. Khi nhà báo hỏi bà rút ra điều gì, bà nói {5} rằng không ai nên làm lại chuyện đó. “Tôi thà bước đến trước miệng khẩu đại bác,” bà bảo.""")

reading = ("""If you want to visit Mawlynnong, a village in the hills of north-east India, you won't find any litter bins made of plastic, because there is no plastic. The bins are made of bamboo, and there is one in front of every house. Visitors call it the cleanest village in Asia.

Nobody is paid to clean it. The children get up at half past six on Saturdays to sweep the paths before breakfast, and the adults empty the bins. Leaves and kitchen waste go into a hole in the ground and become compost for the gardens. If somebody drops a sweet paper, they have to pay a fine, and the money is used for planting trees.

The habit is old. More than a century ago there was cholera in the area, and a visitor told the villagers that dirt spread the disease. They took the advice seriously and never stopped.

In 2003 a travel magazine wrote about Mawlynnong. Since then thousands of tourists have come, and life has changed. Many families have opened guest houses and earn more than they did from farming. But there is a price. “People take photos of my kitchen without asking,” says Mrs. Khongthaw, “and we have twice as much rubbish to pick up as before, although it isn't ours.” In 2019 the village decided to close to visitors on Sundays. “One day a week,” she says, “we want to be a village and not a museum.”""", [
 ask("What are the bins in Mawlynnong made of?", "Bamboo|Plastic|Metal|Stone", "Đọc đoạn 1.", "The bins are made of bamboo.", ("Làng không dùng nhựa.", "Bài không nói vậy.", "Bài không nói vậy."), "Thùng rác ở Mawlynnong làm bằng gì? – Tre."),
 ask("What are the fines used for?", "Planting trees|Paying cleaners|Building guest houses|Buying new bins", "Đọc đoạn 2.", "the money is used for planting trees.", ("Không ai được trả tiền dọn.", "Bài không nói vậy.", "Bài không nói vậy."), "Tiền phạt dùng để làm gì? – Trồng cây."),
 ask("Why did the villagers begin to keep their village so clean?", "To stop a disease|To win a prize|To please tourists|To earn money", "Đọc đoạn 3.", "a visitor told the villagers that dirt spread the disease.", ("Bài không nói vậy.", "Du lịch đến sau.", "Bài không nói vậy."), "Vì sao dân làng bắt đầu giữ sạch? – Để chặn bệnh dịch."),
 ask("What does Mrs. Khongthaw complain about?", "Visitors who don't respect people's homes|The money from guest houses|The children who sweep the paths|The price of food", "Đọc đoạn cuối.", "People take photos of my kitchen without asking.", ("Bài không nói vậy.", "Bài không nói vậy.", "“Price” ở đây là cái giá phải trả."), "Bà Khongthaw phàn nàn điều gì? – Khách không tôn trọng nhà dân."),
 ask("Why does the village close on Sundays?", "People want a quiet normal day.|The museum is closed.|There is too little rubbish.|The road is being repaired.", "Đọc câu cuối.", "we want to be a village and not a museum.", ("“Museum” chỉ là cách nói.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao Chủ nhật làng đóng cửa? – Muốn có một ngày bình thường yên tĩnh."),
], """Ngôi làng sạch nhất châu Á: nguyên nhân, cách làm, mặt trái của du lịch.""",
"""Nếu bạn đến Mawlynnong, một ngôi làng trên đồi ở đông bắc Ấn Độ, bạn sẽ không thấy thùng rác nhựa nào, vì ở đó không có đồ nhựa. Thùng rác làm bằng tre, và trước mỗi nhà đều có một cái. Du khách gọi đây là ngôi làng sạch nhất châu Á.

Không ai được trả tiền để dọn. Trẻ em dậy lúc sáu rưỡi sáng thứ Bảy quét đường trước bữa sáng, còn người lớn đổ rác. Lá và rác bếp cho xuống hố đất, thành phân trộn bón vườn. Ai vứt giấy kẹo thì phải nộp phạt, và số tiền đó dùng để trồng cây.

Thói quen này đã có từ lâu. Hơn một thế kỉ trước vùng này có dịch tả, và một vị khách nói với dân làng rằng bụi bẩn làm lây bệnh. Họ nghiêm túc nghe theo và không bao giờ dừng lại.

Năm 2003 một tạp chí du lịch viết về Mawlynnong. Từ đó hàng nghìn du khách kéo đến và cuộc sống thay đổi. Nhiều gia đình mở nhà nghỉ, kiếm được nhiều hơn làm nông. Nhưng cũng có cái giá phải trả. “Người ta chụp bếp nhà tôi mà không hỏi,” bà Khongthaw nói, “và chúng tôi phải nhặt lượng rác gấp đôi trước đây, dù chẳng phải rác của mình.” Năm 2019 làng quyết định không đón khách vào Chủ nhật. “Mỗi tuần một ngày,” bà nói, “chúng tôi muốn là một ngôi làng chứ không phải bảo tàng.”""")

rws = (
 rw("Brazil produces more coffee than any other country.", "No other", "country produces {as|so} much coffee as Brazil || country produces more coffee than Brazil", "No other + N số ít + as … as.", "more … than any other → No other … as much as.", "Không nước nào sản xuất nhiều cà phê như Brazil."),
 rw("If the weather hadn't improved, we wouldn't have finished the wall.", "Without", "the improvement in the weather, we {wouldn't|would not|couldn't|could not} have finished the wall || an improvement in the weather, we {wouldn't|couldn't|would not|could not} have finished the wall", "Without + N = If … not.", "hadn't improved → Without the improvement in.", "Nếu thời tiết không khá lên thì chúng tôi đã không xây xong tường."),
 rw("Jane collects coins as a hobby.", "Jane is interested", "in collecting coins", "be interested in V-ing.", "→ interested in collecting.", "Jane thích sưu tầm tiền xu."),
 rw("He didn't start school until he was eight.", "Not until", "he was eight did he start school", "Not until + mệnh đề + đảo ngữ.", "→ did he start.", "Mãi đến tám tuổi cậu ấy mới đi học."),
 rw("A mechanic is going to check our motorbike tomorrow.", "We are going to have", "our motorbike checked (by a mechanic) tomorrow", "have sth V3.", "→ have our motorbike checked.", "Mai chúng tôi sẽ mang xe máy đi kiểm tra."),
 """• No other … as much as. • Without the improvement in. • interested in V-ing. • Not until … did. • have sth V3.""")

cues = (
 cu("It / be / kind / your uncle / lend / us / his van / yesterday.", "It was kind of your uncle to lend us his van yesterday", "It was kind of sb to V.", "kind of … to lend.", "Hôm qua chú bạn thật tốt khi cho chúng mình mượn xe tải."),
 cu("She / refuse / accept / his apology / although / he / be / really sorry.", "She refused to accept his apology although he was really sorry", "refuse to V.", "refused to accept.", "Cô ấy không nhận lời xin lỗi dù anh ấy thật lòng hối hận."),
 cu("This / be / the house / which / President Ho Chi Minh / live / and / work.", "This is the house in which President Ho Chi Minh lived and worked || This is the house which President Ho Chi Minh lived and worked in", "in which = where.", "the house in which.", "Đây là ngôi nhà nơi Bác Hồ từng sống và làm việc."),
 cu("Can / you / tell / me / whose / dictionary / this / be?", "Can you tell me whose dictionary this is", "Câu hỏi gián tiếp không đảo ngữ.", "whose dictionary this is.", "Bạn cho mình biết đây là từ điển của ai không?"),
 cu("Ann / have / her wedding dress / make / Hoi An / last summer.", "Ann had her wedding dress made in Hoi An last summer", "have sth V3.", "had … made.", "Hè năm ngoái Ann đặt may váy cưới ở Hội An."),
 """• kind of sb to V. • refuse to V. • in which. • whose … this is. • have sth V3.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
