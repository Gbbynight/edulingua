from kit8 import *

mcq = (
 mc(G, "Mai isn't going to the picnic, and ___.", "neither are her brothers|her brothers aren't neither|either aren't her brothers|her brothers aren't too", "Phủ định cũng vậy: neither + trợ động từ + S.", "neither are her brothers.", ("Phủ định hai lần.", "either đứng cuối câu.", "too dùng cho khẳng định."), "Mai không đi dã ngoại, các em trai bạn ấy cũng không."),
 mc(G, "Don't worry. You will soon get used to ___ in front of the class.", "speaking|speak|spoken|be speaking", "get used to + V-ing.", "to → speaking.", ("Cần V-ing.", "Cần V-ing.", "Sai cấu trúc."), "Đừng lo. Bạn sẽ sớm quen nói trước lớp."),
 mc(G, "Phong ___ that he had left his homework at home.", "told his teacher|said his teacher|told to his teacher|spoke his teacher", "tell sb that.", "told his teacher that.", ("say to sb.", "Thừa to.", "speak to sb."), "Phong nói với cô là để quên bài tập ở nhà."),
 mc(G, "___ have so many visitors come to our village.", "Never before|Ever before|Before never|Not never", "Never before + đảo ngữ.", "Never before have …", ("Thiếu nghĩa phủ định.", "Sai trật tự.", "Phủ định hai lần."), "Chưa bao giờ làng tôi có nhiều khách đến thế."),
 mc(G, "When I got home, my father was lying in the hammock ___ to the radio.", "listening|listened|listens|was listening", "V-ing chỉ hành động kèm theo.", "was lying … listening.", ("Cần V-ing.", "Cần V-ing.", "Thiếu liên từ."), "Khi tôi về, bố đang nằm võng nghe đài."),
 mc(G, "The more people want a ticket, ___ it becomes.", "the more expensive|more expensive|the most expensive|the expensive", "The more …, the more …", "the more expensive.", ("Thiếu the.", "So sánh nhất.", "Thiếu more."), "Càng nhiều người muốn mua vé thì vé càng đắt."),
 mc(G, "He wouldn't have caught a cold if he ___ his raincoat.", "had worn|wore|has worn|would wear", "Điều kiện loại 3.", "wouldn't have caught … had worn.", ("Loại 2.", "Sai thì.", "Không dùng would sau if."), "Nếu mặc áo mưa thì cậu ấy đã không bị cảm."),
 mc(G, "___ people today have more free time, many of them say they are busier.", "Although|Despite|But|However", "although + mệnh đề.", "Đối lập → Although.", ("despite + danh từ.", "but không đứng đầu mệnh đề phụ.", "However không nối mệnh đề."), "Dù người ta ngày nay có nhiều thời gian rảnh hơn, nhiều người vẫn nói mình bận hơn."),
 mc(V, "The scientist hopes that her ___ will help people with heart disease.", "research|researcher|researching for|search party", "research: công trình nghiên cứu.", "her + danh từ.", ("researcher: nhà nghiên cứu.", "Sai cụm.", "search party: đội tìm kiếm."), "Nhà khoa học mong nghiên cứu của mình sẽ giúp người bị bệnh tim."),
 mc(C, "“Do you mind if I sit here?” – “___”", "Not at all. Go ahead.|Yes, please do.|You're welcome.|No, you can't.", "Đáp lại Do you mind: Not at all.", "Cho phép: Not at all.", ("Yes = có phiền, mâu thuẫn please do.", "Đáp lại cảm ơn.", "No = không phiền, mâu thuẫn can't."), "“Mình ngồi đây có phiền không?” – “Không đâu. Mời bạn.”"),
 """• neither are. • get used to V-ing. • tell sb that. • Never before have. • V-ing kèm theo. • the more … the more. • Điều kiện loại 3. • although. • research.""")

verbs = (
 vb("If I take this shirt back to the shop, they ___ (give) me my money back.", "will give || 'll give", "Điều kiện loại 1.", "If I take → will give.", "Nếu mình mang áo trả lại, cửa hàng sẽ hoàn tiền."),
 vb("I'd rather ___ (read) a comic than play this game.", "read", "would rather + V.", "would rather read.", "Mình thích đọc truyện tranh hơn chơi trò này."),
 vb("Tooth decay can ___ (prevent) if you brush your teeth regularly.", "be prevented", "Bị động với can.", "can be prevented.", "Có thể ngừa sâu răng nếu đánh răng đều đặn."),
 vb("There are many children ___ (fly) kites on the river bank now.", "flying", "Rút gọn chủ động: V-ing.", "children flying kites.", "Lúc này có nhiều trẻ em đang thả diều trên bờ sông."),
 vb("By the time the fire engine came, the neighbours ___ (put) out the fire.", "had put", "By the time + quá khứ đơn → quá khứ hoàn thành.", "had put out.", "Khi xe cứu hỏa đến, hàng xóm đã dập xong lửa."),
 """• will give. • would rather V. • can be prevented. • V-ing rút gọn. • By the time … had V3.""")

wfs = (
 fw("Chopin was a famous composer and a brilliant ___. (PIANO)", "pianist", "piano → pianist: nghệ sĩ piano.", "a + adj + danh từ chỉ người.", "Chopin là nhà soạn nhạc nổi tiếng và nghệ sĩ piano xuất sắc.", ["pianist|ˈpɪənɪst|nghệ sĩ piano"]),
 fw("Nam has a lot of ___ in himself, so he is never nervous. (CONFIDENT)", "confidence", "confident → confidence: sự tự tin.", "a lot of + danh từ.", "Nam rất tự tin nên chẳng bao giờ hồi hộp.", ["confidence|ˈkɒnfɪdəns|sự tự tin"]),
 fw("The fog was so ___ that we couldn't see the ferry. (THICKEN)", "thick", "thicken → thick: dày đặc.", "so + tính từ + that.", "Sương mù dày đến mức chúng tôi không nhìn thấy phà.", ["thick|θɪk|dày"]),
 fw("There is a wide ___ of shoes in this shop. (SELECT)", "selection", "select → selection: sự lựa chọn.", "a wide + danh từ + of.", "Cửa hàng này có nhiều loại giày để chọn.", ["selection|sɪˈlekʃn|sự lựa chọn"]),
 fw("People who study the stars are called ___. (ASTRONOMY)", "astronomers", "astronomy → astronomer: nhà thiên văn.", "Người → số nhiều.", "Người nghiên cứu các vì sao gọi là nhà thiên văn.", ["astronomer|əˈstrɒnəmə(r)|nhà thiên văn"]),
 """• pianist. • confidence. • thick. • selection. • astronomers.""")

errors = (
 fix("The number of visitors to the museum [are] increasing every year.", "is", "The number of + N số nhiều → động từ số ít.", "are → is.", "Số khách đến bảo tàng tăng mỗi năm."),
 fix("He is widely regarded [like] the best goalkeeper in the league.", "as", "regard as.", "like → as.", "Anh ấy được coi là thủ môn hay nhất giải."),
 fix("You had better [to brush] your teeth after every meal.", "brush", "had better + V.", "to brush → brush.", "Bạn nên đánh răng sau mỗi bữa ăn."),
 fix("I could [hard] see the road through the thick fog.", "hardly", "hardly: hầu như không.", "hard → hardly.", "Tôi hầu như không thấy đường qua sương mù dày."),
 fix("Would you rather [to have] the red one or the blue one?", "have", "would rather + V.", "to have → have.", "Bạn thích lấy cái đỏ hay cái xanh hơn?"),
 """• The number of … is. • regard as. • had better V. • hardly. • would rather V.""")

preps = (
 pp("We'll have to go ___ him whether we like it or not.", "with|without", "go with sb.", "go + with.", "Dù thích hay không chúng tôi cũng phải đi với anh ta."),
 pp("The policeman is still ___ duty, so he can't talk to you now.", "on", "on duty: đang làm nhiệm vụ.", "Cụm on duty.", "Chú công an vẫn đang trực nên giờ chưa nói chuyện với bạn được."),
 pp("She shouted ___ help when she saw the smoke.", "for", "shout for help.", "shouted + for.", "Cô ấy kêu cứu khi thấy khói."),
 pp("He deleted the photo ___ mistake.", "by", "by mistake: do nhầm lẫn.", "Cụm by mistake.", "Anh ấy lỡ tay xóa tấm ảnh."),
 pp("The bridge is still ___ construction. It will open in May.", "under", "under construction: đang xây.", "Cụm under construction.", "Cây cầu vẫn đang xây. Tháng Năm sẽ thông xe."),
 """• go with. • on duty. • shout for help. • by mistake. • under construction.""")

cl = ("""In 1977 two spacecraft called Voyager left the earth. They were sent to {1} Jupiter and Saturn, and scientists hoped that they would work for five years. They are still flying today.

Each of them carries a golden record. On it there are greetings in fifty-five languages, the song of a whale, the sound of rain and a mother's first words to her baby. There is also {2} from many countries, including a song by Chuck Berry. The team even thought about how to play it: a simple drawing on the cover {3} which way to turn the record.

Voyager 1 is now more than twenty billion kilometres away. A message from it takes about a day to {4} us, although it travels at the speed of light. In the 2030s the machine will probably have no electricity left, and it will become silent. The record, however, may {5} for a billion years. Perhaps nobody will ever find it. But if somebody does, one of the voices they hear will say, “Hello from the children of planet Earth.”""", [
 ("study|teach|build|visit to", "study: nghiên cứu.", "Gửi đi để nghiên cứu sao Mộc.", ("teach: dạy.", "build: xây.", "Thừa to.")),
 ("music|picture|noise of|musical", "music: âm nhạc.", "including a song.", ("Thiếu mạo từ.", "Thừa of.", "Tính từ.")),
 ("shows|hides|asks|tells to", "show: chỉ ra.", "Hình vẽ chỉ cách quay đĩa.", ("hide: giấu.", "ask: hỏi.", "Sai cấu trúc.")),
 ("reach|arrive|come|get", "reach + tân ngữ: đến được.", "reach us.", ("arrive at/in.", "come to.", "get to.")),
 ("last|end|break|finish", "last: tồn tại, kéo dài.", "last for a billion years.", ("end: kết thúc.", "break: vỡ.", "finish: kết thúc.")),
], """• study. • music. • show. • reach us. • last.""",
"""Năm 1977 hai tàu vũ trụ tên Voyager rời Trái Đất. Chúng được gửi đi để {1} nghiên cứu sao Mộc và sao Thổ, và các nhà khoa học hi vọng chúng hoạt động được năm năm. Đến nay chúng vẫn đang bay.

Mỗi tàu mang một đĩa hát bằng vàng. Trên đó có lời chào bằng năm mươi lăm thứ tiếng, tiếng hát cá voi, tiếng mưa và những lời đầu tiên của người mẹ với con. Còn có {2} âm nhạc của nhiều nước, trong đó có một bài của Chuck Berry. Nhóm còn nghĩ cả cách phát đĩa: một hình vẽ đơn giản trên bìa {3} chỉ ra phải quay đĩa theo chiều nào.

Voyager 1 nay đã cách ta hơn hai mươi tỉ ki-lô-mét. Tin nhắn từ tàu mất khoảng một ngày để {4} đến được chỗ ta, dù đi với tốc độ ánh sáng. Vào những năm 2030, tàu có lẽ sẽ hết điện và im lặng. Thế nhưng đĩa hát có thể {5} tồn tại một tỉ năm. Có thể chẳng ai tìm thấy nó. Nhưng nếu có, một trong những giọng nói họ nghe được sẽ nói: “Xin chào từ những đứa trẻ của hành tinh Trái Đất.”""")

reading = ("""Ella Fitzgerald became one of the greatest jazz singers in history because of her knees.

In November 1934 she was seventeen. Her mother had died, she had run away from a school for orphans, and she often slept in the street in New York. One evening she put her name down for a talent show at the Apollo Theatre. Her plan was to dance.

Just before her turn, two sisters danced on the stage. They were the best dancers in Harlem, and they wore shining dresses. Ella was wearing old clothes and a pair of men's boots. When she walked out, the audience started to laugh, and her knees began to shake. She knew that she couldn't dance a step.

“What are you going to do?” asked the man with the microphone.

“I'm going to sing,” said Ella. She chose a song that her mother had loved. At first her voice broke, and she had to start again. By the end of the song nobody was laughing. The audience shouted for another one. She won the first prize: twenty-five dollars.

She was also supposed to sing at the theatre for a week, but the manager refused because of the way she looked. It did not matter. A few months later a band took her on, and she sang all over the world for nearly sixty years. She sold forty million records. People who knew her said that she was shy all her life – except on the stage.""", [
 ask("What was Ella going to do at the talent show at first?", "Dance|Sing|Tell jokes|Play the piano", "Đọc đoạn 2.", "Her plan was to dance.", ("Việc cô làm sau khi đổi ý.", "Bài không nói vậy.", "Bài không nói vậy."), "Lúc đầu Ella định làm gì? – Nhảy."),
 ask("Why did she change her mind?", "She was too nervous to dance.|She had hurt her knees.|The sisters asked her to.|The music was too loud.", "Đọc đoạn 3.", "her knees began to shake. She knew that she couldn't dance a step.", ("Đầu gối run chứ không đau.", "Bài không nói vậy.", "Bài không nói vậy."), "Vì sao cô đổi ý? – Quá run nên không nhảy được."),
 ask("What happened after she finished her song?", "People wanted to hear more.|People laughed at her.|She ran away.|She forgot the words.", "Đọc đoạn 5.", "The audience shouted for another one.", ("Họ cười lúc đầu.", "Bài không nói vậy.", "Bài không nói vậy."), "Sau khi hát xong thì sao? – Khán giả muốn nghe nữa."),
 ask("Which part of her prize did she NOT get?", "A week of singing at the theatre|Twenty-five dollars|The first place|A new dress", "Đọc đoạn cuối.", "supposed to sing for a week, but the manager refused.", ("Cô nhận được.", "Cô đạt được.", "Bài không nói đến."), "Phần thưởng nào cô không nhận được? – Một tuần hát ở nhà hát."),
 ask("What was special about Ella's character?", "She was only brave on the stage.|She was proud of her clothes.|She disliked singing.|She was never afraid.", "Đọc câu cuối.", "she was shy all her life – except on the stage.", ("Bài không nói vậy.", "Sai ý.", "Cô từng run sợ."), "Tính cách Ella có gì đặc biệt? – Chỉ mạnh dạn trên sân khấu."),
], """Ella Fitzgerald: trình tự sự việc, nguyên nhân, tính cách.""",
"""Ella Fitzgerald trở thành một trong những ca sĩ jazz vĩ đại nhất lịch sử nhờ… đầu gối của mình.

Tháng 11 năm 1934 cô mười bảy tuổi. Mẹ đã mất, cô trốn khỏi trường dành cho trẻ mồ côi và thường ngủ ngoài đường ở New York. Một tối cô ghi tên dự cuộc thi tài năng ở nhà hát Apollo. Cô định nhảy.

Ngay trước lượt cô, hai chị em nọ nhảy trên sân khấu. Họ là những người nhảy giỏi nhất Harlem và mặc váy lấp lánh. Ella mặc quần áo cũ và đi đôi bốt đàn ông. Khi cô bước ra, khán giả cười, và đầu gối cô bắt đầu run. Cô biết mình không nhảy nổi một bước.

“Cô định làm gì?” người cầm micro hỏi.

“Em sẽ hát,” Ella nói. Cô chọn bài mẹ cô từng yêu thích. Lúc đầu giọng cô vỡ ra và phải bắt đầu lại. Đến cuối bài không còn ai cười. Khán giả đòi nghe bài nữa. Cô thắng giải nhất: hai mươi lăm đô la.

Đáng ra cô còn được hát ở nhà hát một tuần, nhưng quản lí từ chối vì vẻ ngoài của cô. Chẳng sao cả. Vài tháng sau một ban nhạc nhận cô, và cô hát khắp thế giới gần sáu mươi năm. Cô bán được bốn mươi triệu đĩa. Người quen cô kể rằng cô nhút nhát cả đời – trừ khi đứng trên sân khấu.""")

rws = (
 rw("Lan would rather listen to music than watch television.", "Lan prefers", "listening to music to watching television || to listen to music rather than watch television || to listen to music rather than watching television || listening to music rather than watching television", "prefer V-ing to V-ing.", "would rather V than V → prefer V-ing to V-ing.", "Lan thích nghe nhạc hơn xem ti vi."),
 rw("It is possible to prevent this disease.", "This disease", "can be prevented || is preventable || is possible to prevent", "can be V3.", "possible to prevent → can be prevented.", "Có thể phòng được bệnh này."),
 rw("You aren't allowed to take photos in this temple.", "Taking", "photos {is not|isn't} allowed in this temple || photos in this temple {is not|isn't} allowed || photos {is forbidden|is prohibited} in this temple || photos in this temple {is forbidden|is prohibited}", "V-ing làm chủ ngữ + bị động.", "→ Taking photos is not allowed.", "Không được chụp ảnh trong đền này."),
 rw("She got wet because she didn't take an umbrella.", "If she", "had taken an umbrella, she {would not|wouldn't} have got wet || had taken an umbrella, she {would not|wouldn't} have gotten wet", "Điều kiện loại 3.", "→ had taken … wouldn't have got.", "Nếu mang ô thì cô ấy đã không bị ướt."),
 rw("As he gets older, he becomes more forgetful.", "The older", "he gets, the more forgetful he becomes || he gets, the more forgetful he gets", "The + so sánh hơn, the + so sánh hơn.", "→ The older …, the more forgetful …", "Càng già ông càng hay quên."),
 """• prefer V-ing to V-ing. • can be prevented. • V-ing is not allowed. • Điều kiện loại 3. • the older … the more.""")

cues = (
 cu("Dogs / be / popular / pets / because / they / be / friendly / loyal.", "Dogs are popular pets because they are friendly and loyal", "be + danh từ; nối tính từ bằng and.", "friendly and loyal.", "Chó là thú cưng được ưa chuộng vì thân thiện và trung thành."),
 cu("Shakespeare / be / one / greatest / playwright / the world.", "Shakespeare {is|was} one of the greatest playwrights in the world", "one of the + so sánh nhất + N số nhiều.", "one of the greatest playwrights.", "Shakespeare là một trong những nhà soạn kịch vĩ đại nhất thế giới."),
 cu("Could / you / do / me / favour / and / post / this letter?", "Could you do me a favour and post this letter || Could you do me a favor and post this letter", "do sb a favour.", "do me a favour.", "Bạn giúp mình gửi lá thư này được không?"),
 cu("He / leave / the room / without / say / a word.", "He left the room without saying a word", "without + V-ing.", "left … without saying.", "Anh ấy rời phòng mà không nói một lời."),
 cu("I / not / tell / her / truth / for fear / hurt / her.", "I {didn't|did not} tell her the truth for fear of hurting her || I {haven't|have not} told her the truth for fear of hurting her", "for fear of + V-ing.", "for fear of hurting.", "Mình không nói thật vì sợ làm bạn ấy tổn thương."),
 """• be + N. • one of the greatest + Ns. • do me a favour. • without V-ing. • for fear of V-ing.""")

build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues)
