from kit8 import *

mcq = (
 mc(G, "I'll give you back your umbrella as soon as the rain ___.", "stops|will stop|stopped|stopping", "as soon as + hiện tại.", "Không dùng will sau as soon as.", ("Không dùng will.", "Sai thì.", "Thiếu động từ chính."), "Tạnh mưa mình sẽ trả ô cho bạn ngay."),
 mc(G, "My cousin is getting married ___ a doctor this Saturday.", "to|with|for|by", "get married to sb.", "married + to.", ("Sai giới từ.", "Sai giới từ.", "Sai giới từ."), "Thứ Bảy này chị họ tôi cưới một bác sĩ."),
 mc(V, "Days of heavy rain have caused ___ along the river.", "floods|droughts|fires|deserts", "flood: lũ lụt.", "mưa to → floods.", ("drought: hạn hán.", "fire: cháy.", "desert: sa mạc."), "Nhiều ngày mưa to đã gây lũ dọc sông."),
 mc(G, "The old man could ___ read nor write, but he told wonderful stories.", "neither|either|both|not", "neither … nor.", "nor → neither.", ("either … or.", "both … and.", "Sai cấu trúc."), "Ông cụ không biết đọc cũng không biết viết nhưng kể chuyện rất hay."),
 mc(V, "In 1905 his great-grandparents ___ from Ireland to America to find work.", "emigrated|delivered|demonstrated|decorated", "emigrate: di cư.", "from … to … tìm việc.", ("deliver: giao hàng.", "demonstrate: trình diễn.", "decorate: trang trí."), "Năm 1905 các cụ của anh ấy di cư từ Ireland sang Mĩ tìm việc."),
 mc(G, "The doctor insisted that Mr. Kim ___ in bed for a week.", "stay|stays|to stay|staying", "insist that + S + V nguyên thể.", "insisted that he stay.", ("Không chia s.", "Không dùng to V.", "Cần nguyên thể."), "Bác sĩ nhất quyết yêu cầu ông Kim nằm nghỉ một tuần."),
 mc(G, "The number of motorbikes in our town ___ every year.", "is increasing|are increasing|increase|have increased", "The number of → động từ số ít.", "The number … is increasing.", ("Phải số ít.", "Phải số ít.", "Phải số ít."), "Số xe máy ở thị trấn tôi tăng mỗi năm."),
 mc(G, "I ___ a big breakfast. I can't work on an empty stomach.", "am used to eating|used to eating|am used to eat|use to eat", "be used to + V-ing: quen.", "am used to eating.", ("Thiếu am.", "Cần V-ing.", "Sai dạng."), "Mình quen ăn sáng no. Đói thì không làm việc được."),
 mc(G, "The path ___ to the waterfall is very slippery.", "leading|leads|to lead|led", "Rút gọn chủ động: V-ing.", "The path leading to.", ("Câu đã có is.", "Sai cấu trúc.", "Sai nghĩa bị động."), "Con đường dẫn đến thác rất trơn."),
 mc(C, "“Do you think it'll rain tomorrow?” – “___ We're going camping.”", "I hope not.|I hope so.|I don't hope.|I'm not hoping it.", "Mong là không: I hope not.", "đi cắm trại → mong không mưa.", ("Trái nghĩa.", "Sai cấu trúc.", "Sai cấu trúc."), "“Bạn nghĩ mai có mưa không?” – “Mong là không. Bọn mình đi cắm trại.”"),
 """• as soon as + hiện tại. • married to. • floods. • neither … nor. • emigrate. • insist that + V. • The number of … is. • used to V-ing. • V-ing rút gọn. • I hope not.""")

verbs = (
 vb("The coach had the team ___ (train) every night last week.", "train || training", "have sb V.", "had the team train.", "Tuần trước huấn luyện viên cho đội tập mỗi tối."),
 vb("The harder he ___ (try), the worse he danced.", "tried", "Cùng thì quá khứ.", "danced → tried.", "Anh ấy càng cố càng nhảy dở."),
 vb("When we came home, the cat ___ (lie) on the kitchen table.", "was lying", "lie → lying; quá khứ tiếp diễn.", "was lying.", "Khi về nhà chúng tôi thấy con mèo đang nằm trên bàn bếp."),
 vb("This cheese should ___ (keep) in a cool place.", "be kept", "should be V3.", "should be kept.", "Phô mai này nên giữ ở nơi mát."),
 vb("My brother has already ___ (write) three letters to the newspaper about the noise.", "written", "have + V3: write – wrote – written.", "has written.", "Anh tôi đã viết ba lá thư cho báo về tiếng ồn."),
 """• have sb V. • the harder … the worse. • was lying. • should be kept. • have written.""")

wfs = (
 fw("Swimming is a good ___ for people of all ages. (ACT)", "activity", "act → activity: hoạt động.", "a good + danh từ.", "Bơi là hoạt động tốt cho mọi lứa tuổi.", ["activity|ækˈtɪvəti|hoạt động"]),
 fw("That film is ___ for young children. It's full of blood. (SUIT)", "unsuitable", "suit → unsuitable: không phù hợp.", "full of blood → nghĩa phủ định.", "Phim đó không phù hợp với trẻ nhỏ. Toàn máu me.", ["unsuitable|ʌnˈsuːtəbl|không phù hợp"]),
 fw("Her ___ in the kitchen saved the family a lot of money. (CREATE)", "creativity", "create → creativity: sự sáng tạo.", "Her + danh từ.", "Sự sáng tạo trong bếp của cô ấy tiết kiệm được nhiều tiền cho gia đình.", ["creativity|ˌkriːeɪˈtɪvəti|sự sáng tạo"]),
 fw("Keep the fish ___ by putting it on ice. (FRESHLY)", "fresh", "keep sth + tính từ.", "keep the fish fresh.", "Giữ cá tươi bằng cách để trên đá.", ["fresh|freʃ|tươi"]),
 fw("In ___ life she is quite different from the woman in the film. (REALLY)", "real", "really → real: thật.", "in real life.", "Ngoài đời cô ấy khá khác người phụ nữ trong phim.", ["real|ˈriːəl|thật"]),
 """• activity. • unsuitable. • creativity. • keep fresh. • in real life.""")

errors = (
 fix("Bac Ninh is known [like] the home of folk songs.", "as", "be known as: được biết đến là.", "like → as.", "Bắc Ninh được biết đến là quê hương dân ca."),
 fix("The top of the mountain was covered [of] snow.", "with|in|by", "covered with/in snow.", "of → with.", "Đỉnh núi phủ đầy tuyết."),
 fix("Sound travels [slow] than light.", "more slowly|slower", "So sánh hơn của trạng từ.", "slow → more slowly.", "Âm thanh truyền chậm hơn ánh sáng."),
 fix("The book [what] you lent me was very funny.", "which|that", "which/that chỉ vật.", "what → which.", "Cuốn sách bạn cho mình mượn rất hài hước."),
 fix("He told me that he [has finished] his homework the day before.", "had finished", "Câu gián tiếp lùi thì.", "the day before → had finished.", "Cậu ấy nói đã làm xong bài tập hôm trước."),
 """• known as. • covered with. • more slowly. • which/that. • had finished.""")

preps = (
 pp("Wrap each apple ___ newspaper and keep them in a dark place.", "in|with", "wrap sth in.", "wrap + in.", "Bọc từng quả táo bằng giấy báo và để chỗ tối."),
 pp("We are looking forward ___ the summer holidays.", "to", "look forward to.", "forward + to.", "Chúng mình mong đến kì nghỉ hè."),
 pp("She is allergic ___ nuts, so read the label first.", "to", "allergic to: dị ứng với.", "allergic + to.", "Bạn ấy dị ứng các loại hạt, nên hãy đọc nhãn trước."),
 pp("The bridge was named ___ a brave engineer.", "after", "name after: đặt theo tên.", "named + after.", "Cây cầu được đặt theo tên một kĩ sư dũng cảm."),
 pp("He danced ___ front of eight hundred people.", "in", "in front of.", "in front of.", "Anh ấy nhảy trước tám trăm người."),
 """• wrap in. • look forward to. • allergic to. • name after. • in front of.""")

cl = ("""Fifty years ago the kakapo, a fat green parrot from New Zealand, had almost disappeared. It cannot fly, it smells of honey, and when it is frightened, it simply {1} still. That was a good plan before people brought cats to the country.

In 1995 only fifty-one birds were left. A group of scientists moved {2} to small islands without cats or rats. They gave every bird a name and a tiny radio. When a mother leaves her nest to look for food, a volunteer in a tent wakes up and puts a warm blanket {3} the eggs.

The birds are not very helpful. They have babies only every two to four years, when a certain tree is full of fruit. The males sit in a hole at night and make a deep noise like a drum, and the females may walk several kilometres to choose {4} of them.

Today there are more than two hundred kakapos. That is not many, but each of them has a name, and somebody knows {5} it slept last night.""", [
 ("stands|stays|keeps|sits|remains", "stand still: đứng im.", "it stands still."),
 ("them", "them = the birds.", "moved them to islands."),
 ("over|on", "phủ lên trứng.", "a blanket over the eggs."),
 ("one", "one of them: một trong số đó.", "choose one of them."),
 ("where|how", "where: nơi nào.", "knows where it slept."),
], """• stand still. • them. • over. • one of them. • Câu hỏi gián tiếp where.""",
"""Năm mươi năm trước kakapo, loài vẹt xanh béo ở New Zealand, gần như biến mất. Nó không biết bay, có mùi mật ong, và khi sợ, nó chỉ {1} đứng im. Đó là cách hay trước khi con người mang mèo đến.

Năm 1995 chỉ còn năm mươi mốt con. Một nhóm nhà khoa học chuyển {2} chúng đến những đảo nhỏ không có mèo và chuột. Họ đặt tên cho từng con và gắn máy phát tí hon. Khi chim mẹ rời tổ kiếm ăn, một tình nguyện viên trong lều thức dậy đắp chăn ấm {3} lên trứng.

Lũ chim không hợp tác lắm. Hai đến bốn năm chúng mới đẻ một lần, khi một loài cây nhất định sai quả. Ban đêm chim trống ngồi trong hố phát tiếng trầm như trống, và chim mái có thể đi vài ki-lô-mét để chọn {4} một con.

Nay có hơn hai trăm con kakapo. Không nhiều, nhưng con nào cũng có tên, và có người biết đêm qua nó ngủ {5} ở đâu.""")

reading = ("""Welcome to the Night Walk!

Thank you for joining us in Cuc Phuong National Park. My name is Hien, and I'll be your guide for the next two hours. Before we start, please listen to some rules. They are short, and they are there because somebody once broke them.

Please turn your phones off. I don't mean silent, I mean off. The light of a screen can blind a small owl for several minutes, and an owl that cannot see cannot hunt. We'll use my torch, which has a red filter. Most animals don't notice red light.

Stay behind me and walk where I walk. If you see a branch that moves, it's probably not a branch.

Don't touch anything, even if it's beautiful. Last year a gentleman picked up a caterpillar because it looked like a soft toy. He spent the rest of his holiday with his hand in a bucket of ice.

We may see flying squirrels, stick insects and, with luck, a slow loris. She has enormous eyes and looks as though she needs a hug. She doesn't. She is one of the very few venomous mammals in the world. People buy lorises as pets because of funny videos, and this is one reason why they are disappearing. If you want to help her, don't click on those videos.

If anyone wants to turn back, tell me. Nobody will laugh. In my first year I ran away from a frog.

One last thing. After about ten minutes your eyes will get used to the dark, and you will notice that it isn't dark at all. That is my favourite part. Ready? Then let's switch off the lights.""", [
 ask("Why must phones be switched off?", "Their light can harm animals.|They may get lost.|There is no signal.|The guide wants to be heard.", "Đọc đoạn 3.", "The light of a screen can blind a small owl for several minutes.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao phải tắt điện thoại? – Ánh sáng hại động vật."),
 ask("“If you see a branch that moves, it's probably not a branch.” What could it be?", "A snake|A bird's nest|The guide|A torch", "Suy luận.", "Vật giống cành cây biết động đậy → rắn.", ("Không động đậy.", "Hướng dẫn viên đi trước.", "Không giống cành cây."), "Cành cây động đậy có thể là gì? – Con rắn."),
 ask("What was the matter with the gentleman?", "The caterpillar had hurt his hand.|He had lost a toy.|He had fallen into cold water.|He had broken the torch.", "Đọc đoạn 5.", "spent the rest of his holiday with his hand in a bucket of ice.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Người đàn ông bị gì? – Sâu làm đau tay."),
 ask("According to Hien, how can visitors help lorises?", "By not watching pet videos|By giving them a hug|By buying one|By feeding them", "Đọc đoạn 6.", "If you want to help her, don't click on those videos.", ("Bài nói đừng.", "Đó là lí do chúng biến mất.", "Bài không nói vậy."), "Giúp cu li bằng cách nào? – Không xem video nuôi cu li."),
 ask("What does Hien like best about the walk?", "The moment when you can see in the dark|The end of the walk|The red torch|The rules", "Đọc đoạn cuối.", "you will notice that it isn't dark at all. That is my favourite part.", ("Bài không nói vậy.", "Bài không nói vậy.", "Bài không nói vậy."), "Hiền thích nhất điều gì? – Lúc mắt nhìn được trong tối."),
], """Đi bộ đêm trong rừng: quy định, lí do, suy luận.""",
"""Chào mừng đến với Đi bộ đêm!

Cảm ơn các bạn đã tham gia cùng chúng tôi ở Vườn quốc gia Cúc Phương. Tôi là Hiền, hướng dẫn viên trong hai giờ tới. Trước khi đi, xin nghe vài quy định. Chúng ngắn thôi, và có chúng là vì từng có người vi phạm.

Xin tắt điện thoại. Không phải chế độ im lặng, mà tắt hẳn. Ánh màn hình có thể làm cú nhỏ lóa mắt vài phút, và cú không nhìn thấy thì không săn được. Ta dùng đèn của tôi, có kính lọc đỏ. Phần lớn động vật không nhận ra ánh đỏ.

Hãy đi sau tôi, bước vào chỗ tôi bước. Nếu thấy cành cây động đậy, có lẽ nó không phải cành cây.

Đừng chạm vào gì cả, dù đẹp. Năm ngoái một ông nhặt con sâu vì trông như thú bông. Phần còn lại kì nghỉ ông ngâm tay trong xô đá.

Ta có thể thấy sóc bay, bọ que và, nếu may, một con cu li. Nó có đôi mắt to tướng, trông như cần được ôm. Không đâu. Nó là một trong rất ít loài thú có nọc độc trên thế giới. Người ta mua cu li làm thú cưng vì mấy video vui, và đó là một lí do chúng đang biến mất. Muốn giúp nó, đừng bấm vào những video ấy.

Ai muốn quay lại cứ nói. Không ai cười đâu. Năm đầu tiên tôi từng bỏ chạy vì một con ếch.

Điều cuối. Sau khoảng mười phút mắt bạn sẽ quen bóng tối, và bạn sẽ nhận ra trời chẳng tối chút nào. Đó là phần tôi thích nhất. Sẵn sàng chưa? Ta tắt đèn nhé.""")

rws = (
 rw("My uncle started working here twenty years ago.", "My uncle has", "{worked|been working} here for twenty years", "has V3 for.", "started … ago → has worked for.", "Chú tôi làm ở đây hai mươi năm rồi."),
 rw("She sings more beautifully than anyone else in the choir.", "Nobody", "{else |}in the choir sings {as|so} beautifully as {she does|her|she} || {else |}in the choir sings more beautifully than {she does|her|she}", "Nobody + as … as.", "more … than anyone → Nobody … as … as.", "Không ai trong đội hợp xướng hát hay bằng cô ấy."),
 rw("The box was so heavy that I couldn't lift it.", "It was such", "a heavy box that I {couldn't|could not} lift it", "such a + adj + N + that.", "so heavy → such a heavy box.", "Cái hộp nặng quá tôi không nhấc nổi."),
 rw("“Shall I help you with the dishes, Mum?” said Lien.", "Lien offered", "to help her {mum|mother|mom} with the dishes || to help Mum with the dishes", "offer + to V.", "Shall I → offered to.", "Liên đề nghị giúp mẹ rửa bát."),
 rw("If you don't have a ticket, you can't go in.", "You can't go in", "unless you have a ticket || without a ticket || if you don't have a ticket", "unless = if … not.", "If you don't have → unless you have.", "Không có vé thì bạn không vào được."),
 """• has worked for. • Nobody … as … as. • such a … that. • offer to V. • unless.""")

cues = (
 cu("Each / student / have / a card / and / show / it / the librarian.", "Each student has a card and shows it to the librarian", "Each + động từ số ít; show sth to sb.", "has … and shows it to.", "Mỗi học sinh có thẻ và đưa cho cô thủ thư."),
 cu("What / be / the most important / thing / your life?", "What is the most important thing in your life || What's the most important thing in your life", "the most + adj; in your life.", "the most important thing in.", "Điều quan trọng nhất đời bạn là gì?"),
 cu("The team / play / better / than / it / do / last month.", "The team {played|is playing|plays|has played} better than it did last month", "better than it did.", "better than it did.", "Đội chơi hay hơn tháng trước."),
 cu("If / it / not / stop / rain / soon, / the river / flood / the fields.", "If it {doesn't|does not} stop raining soon, the river will flood the fields", "Điều kiện loại 1; stop V-ing.", "doesn't stop raining … will flood.", "Nếu mưa không sớm tạnh, sông sẽ làm ngập ruộng."),
 cu("Deaf people / communicate / each other / use / sign language.", "Deaf people communicate with each other (by) using sign language", "communicate with; by V-ing.", "communicate with each other by using.", "Người khiếm thính giao tiếp với nhau bằng ngôn ngữ kí hiệu."),
 """• each + số ít. • the most important. • better than it did. • stop V-ing. • communicate with.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
