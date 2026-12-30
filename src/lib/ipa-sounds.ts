/**
 * Bảng 44 âm tiếng Anh (giọng Anh – Anh) và các cặp âm học sinh Việt Nam dễ nhầm.
 * Nội dung do nhóm biên soạn, chờ giáo viên rà soát. Mẹo khẩu hình dùng chung với `PHONEME_TIPS`.
 */
export type SoundWord = { word: string; ipa: string; vi: string };
export type Sound = { symbol: string; words: SoundWord[]; note?: string };
export type SoundGroup = { id: string; title: string; hint: string; sounds: Sound[] };
export type PairWord = { word: string; ipa: string; vi: string };
export type SoundPair = { id: string; a: string; b: string; tip: string; pairs: [PairWord, PairWord][] };

const w = (s: string): SoundWord => {
  const [word, ipa, vi] = s.split("|");
  return { word, ipa, vi };
};
const s = (symbol: string, words: string[], note?: string): Sound => ({ symbol, words: words.map(w), ...(note ? { note } : {}) });
const p = (id: string, a: string, b: string, tip: string, pairs: [string, string][]): SoundPair => ({ id, a, b, tip, pairs: pairs.map(([x, y]) => [w(x), w(y)]) });

export const SOUND_GROUPS: SoundGroup[] = [
  {
    id: "nguyen-am-don",
    title: "Nguyên âm đơn",
    hint: "12 âm. Dấu ː nghĩa là đọc kéo dài.",
    sounds: [
      s("iː", ["see|siː|nhìn thấy", "tea|tiː|trà", "green|ɡriːn|màu xanh lá"]),
      s("ɪ", ["sit|sɪt|ngồi", "fish|fɪʃ|cá", "big|bɪɡ|to"]),
      s("e", ["bed|bed|giường", "pen|pen|bút mực", "red|red|màu đỏ"]),
      s("æ", ["cat|kæt|con mèo", "map|mæp|bản đồ", "hand|hænd|bàn tay"]),
      s("ʌ", ["cup|kʌp|cái cốc", "bus|bʌs|xe buýt", "sun|sʌn|mặt trời"]),
      s("ɑː", ["car|kɑː(r)|ô tô", "park|pɑːk|công viên", "father|ˈfɑːðə(r)|bố"]),
      s("ɒ", ["hot|hɒt|nóng", "dog|dɒɡ|con chó", "box|bɒks|cái hộp"], "Người Mỹ thường đọc âm này gần như /ɑː/."),
      s("ɔː", ["door|dɔː(r)|cửa ra vào", "ball|bɔːl|quả bóng", "four|fɔː(r)|số bốn"]),
      s("ʊ", ["book|bʊk|sách", "good|ɡʊd|tốt", "foot|fʊt|bàn chân"]),
      s("uː", ["food|fuːd|thức ăn", "blue|bluː|màu xanh dương", "school|skuːl|trường học"]),
      s("ɜː", ["bird|bɜːd|con chim", "girl|ɡɜːl|cô gái", "work|wɜːk|làm việc"]),
      s("ə", ["about|əˈbaʊt|về, khoảng", "teacher|ˈtiːtʃə(r)|giáo viên", "banana|bəˈnɑːnə|quả chuối"], "Âm này chỉ có ở âm tiết không nhấn."),
    ],
  },
  {
    id: "nguyen-am-doi",
    title: "Nguyên âm đôi",
    hint: "8 âm. Đọc trượt từ âm đầu sang âm sau, âm đầu dài hơn.",
    sounds: [
      s("eɪ", ["day|deɪ|ngày", "name|neɪm|tên", "rain|reɪn|mưa"]),
      s("aɪ", ["my|maɪ|của tôi", "time|taɪm|thời gian", "bike|baɪk|xe đạp"]),
      s("ɔɪ", ["boy|bɔɪ|cậu bé", "toy|tɔɪ|đồ chơi", "noise|nɔɪz|tiếng ồn"]),
      s("aʊ", ["now|naʊ|bây giờ", "house|haʊs|ngôi nhà", "mouth|maʊθ|miệng"]),
      s("əʊ", ["go|ɡəʊ|đi", "home|həʊm|nhà", "boat|bəʊt|thuyền"], "Người Mỹ đọc là /oʊ/."),
      s("ɪə", ["ear|ɪə(r)|tai", "near|nɪə(r)|gần", "dear|dɪə(r)|thân mến"], "Người Mỹ đọc là /ɪr/, có cong lưỡi ở cuối."),
      s("eə", ["hair|heə(r)|tóc", "chair|tʃeə(r)|cái ghế", "bear|beə(r)|con gấu"], "Người Mỹ đọc là /er/. Nhiều người Anh ngày nay đọc thành “e” kéo dài."),
      s("ʊə", ["tour|tʊə(r)|chuyến tham quan", "tourist|ˈtʊərɪst|khách du lịch", "sure|ʃʊə(r)|chắc chắn"], "Nhiều người Anh ngày nay đọc các từ này với /ɔː/, nên giọng máy có thể đọc /ʃɔː(r)/. Cả hai đều đúng."),
    ],
  },
  {
    id: "phu-am-vo-thanh",
    title: "Phụ âm vô thanh",
    hint: "9 âm. Đặt tay lên cổ họng: không thấy rung.",
    sounds: [
      s("p", ["pen|pen|bút mực", "happy|ˈhæpi|vui", "stop|stɒp|dừng lại"]),
      s("t", ["ten|ten|số mười", "water|ˈwɔːtə(r)|nước", "cat|kæt|con mèo"]),
      s("k", ["key|kiː|chìa khóa", "cake|keɪk|bánh ngọt", "book|bʊk|sách"]),
      s("f", ["fish|fɪʃ|cá", "coffee|ˈkɒfi|cà phê", "leaf|liːf|chiếc lá"]),
      s("θ", ["think|θɪŋk|suy nghĩ", "three|θriː|số ba", "mouth|maʊθ|miệng"]),
      s("s", ["sun|sʌn|mặt trời", "rice|raɪs|gạo, cơm", "bus|bʌs|xe buýt"]),
      s("ʃ", ["she|ʃiː|cô ấy", "shop|ʃɒp|cửa hàng", "wash|wɒʃ|rửa, giặt"]),
      s("tʃ", ["chair|tʃeə(r)|cái ghế", "cheap|tʃiːp|rẻ", "watch|wɒtʃ|xem, đồng hồ đeo tay"]),
      s("h", ["hat|hæt|cái mũ", "house|haʊs|ngôi nhà", "behind|bɪˈhaɪnd|phía sau"]),
    ],
  },
  {
    id: "phu-am-huu-thanh",
    title: "Phụ âm hữu thanh",
    hint: "15 âm. Đặt tay lên cổ họng: thấy rung.",
    sounds: [
      s("b", ["bag|bæɡ|cái túi", "baby|ˈbeɪbi|em bé", "job|dʒɒb|công việc"]),
      s("d", ["dog|dɒɡ|con chó", "day|deɪ|ngày", "food|fuːd|thức ăn"]),
      s("ɡ", ["go|ɡəʊ|đi", "girl|ɡɜːl|cô gái", "big|bɪɡ|to"]),
      s("v", ["very|ˈveri|rất", "seven|ˈsevn|số bảy", "five|faɪv|số năm"]),
      s("ð", ["this|ðɪs|này, cái này", "mother|ˈmʌðə(r)|mẹ", "they|ðeɪ|họ"]),
      s("z", ["zoo|zuː|sở thú", "busy|ˈbɪzi|bận", "nose|nəʊz|mũi"]),
      s("ʒ", ["television|ˈtelɪvɪʒn|ti vi", "usually|ˈjuːʒuəli|thường, thông thường", "measure|ˈmeʒə(r)|đo"]),
      s("dʒ", ["job|dʒɒb|công việc", "orange|ˈɒrɪndʒ|quả cam", "bridge|brɪdʒ|cây cầu"]),
      s("m", ["man|mæn|người đàn ông", "summer|ˈsʌmə(r)|mùa hè", "time|taɪm|thời gian"]),
      s("n", ["no|nəʊ|không", "dinner|ˈdɪnə(r)|bữa tối", "sun|sʌn|mặt trời"]),
      s("ŋ", ["sing|sɪŋ|hát", "long|lɒŋ|dài", "morning|ˈmɔːnɪŋ|buổi sáng"]),
      s("l", ["leg|leɡ|cái chân", "yellow|ˈjeləʊ|màu vàng", "ball|bɔːl|quả bóng"]),
      s("r", ["red|red|màu đỏ", "road|rəʊd|con đường", "sorry|ˈsɒri|xin lỗi"]),
      s("w", ["we|wiː|chúng ta, chúng tôi", "window|ˈwɪndəʊ|cửa sổ", "quick|kwɪk|nhanh"]),
      s("j", ["yes|jes|có, vâng", "year|jɪə(r)|năm", "music|ˈmjuːzɪk|âm nhạc"]),
    ],
  },
];

export const SOUND_COUNT = SOUND_GROUPS.reduce((n, g) => n + g.sounds.length, 0);

export const SOUND_PAIRS: SoundPair[] = [
  p("i-dai-ngan", "iː", "ɪ", "/iː/ kéo dài và căng môi như cười; /ɪ/ ngắn, môi thả lỏng.", [["sheep|ʃiːp|con cừu", "ship|ʃɪp|con tàu"], ["seat|siːt|chỗ ngồi", "sit|sɪt|ngồi"], ["feel|fiːl|cảm thấy", "fill|fɪl|làm đầy"]]),
  p("ae-e", "æ", "e", "/æ/ mở miệng rộng hơn hẳn; /e/ mở vừa.", [["bad|bæd|tệ, xấu", "bed|bed|giường"], ["man|mæn|người đàn ông", "men|men|những người đàn ông"], ["pan|pæn|cái chảo", "pen|pen|bút mực"]]),
  p("th-s", "θ", "s", "/θ/ đặt đầu lưỡi giữa hai hàm răng; /s/ lưỡi ở sau răng.", [["think|θɪŋk|suy nghĩ", "sink|sɪŋk|bồn rửa; chìm"], ["thick|θɪk|dày", "sick|sɪk|ốm"], ["mouth|maʊθ|miệng", "mouse|maʊs|con chuột"]]),
  p("d-th", "d", "ð", "/d/ lưỡi chạm lợi trên rồi bật ra; /ð/ đầu lưỡi giữa hai hàm răng.", [["day|deɪ|ngày", "they|ðeɪ|họ"], ["dare|deə(r)|dám", "there|ðeə(r)|ở đó"], ["den|den|hang thú", "then|ðen|sau đó"]]),
  p("sh-ch", "ʃ", "tʃ", "/ʃ/ là hơi thổi liên tục; /tʃ/ chặn hơi rồi bật ra.", [["shop|ʃɒp|cửa hàng", "chop|tʃɒp|chặt, thái"], ["wash|wɒʃ|rửa, giặt", "watch|wɒtʃ|xem, đồng hồ đeo tay"], ["share|ʃeə(r)|chia sẻ", "chair|tʃeə(r)|cái ghế"]]),
  p("s-sh", "s", "ʃ", "/s/ môi dẹt; /ʃ/ môi chu ra trước.", [["see|siː|nhìn thấy", "she|ʃiː|cô ấy"], ["sort|sɔːt|loại", "short|ʃɔːt|ngắn, thấp"], ["save|seɪv|cứu, tiết kiệm", "shave|ʃeɪv|cạo râu"]]),
  p("s-z", "s", "z", "/s/ không rung cổ họng; /z/ có rung.", [["ice|aɪs|băng, đá", "eyes|aɪz|đôi mắt"], ["price|praɪs|giá tiền", "prize|praɪz|giải thưởng"], ["place|pleɪs|nơi chốn", "plays|pleɪz|những vở kịch; chơi"]]),
  p("l-n", "l", "n", "/l/ hơi đi ra hai bên lưỡi; /n/ hơi đi qua mũi. Bịt mũi lại thì không đọc được /n/.", [["light|laɪt|ánh sáng", "night|naɪt|ban đêm"], ["low|ləʊ|thấp", "no|nəʊ|không"], ["line|laɪn|đường kẻ, hàng", "nine|naɪn|số chín"]]),
  p("l-r", "l", "r", "/l/ đầu lưỡi chạm lợi trên; /r/ lưỡi cong lên, không chạm.", [["light|laɪt|ánh sáng", "right|raɪt|đúng; bên phải"], ["long|lɒŋ|dài", "wrong|rɒŋ|sai"], ["glass|ɡlɑːs|thủy tinh; cái cốc", "grass|ɡrɑːs|cỏ"]]),
  p("n-ng", "n", "ŋ", "/n/ đầu lưỡi chạm lợi trên; /ŋ/ cuống lưỡi nâng lên, không thêm /ɡ/.", [["thin|θɪn|gầy, mỏng", "thing|θɪŋ|đồ vật"], ["win|wɪn|chiến thắng", "wing|wɪŋ|cánh"], ["ran|ræn|đã chạy", "rang|ræŋ|đã reo"]]),
  p("t-d-cuoi", "t", "d", "Ở cuối từ, nguyên âm trước /d/ đọc dài hơn nguyên âm trước /t/.", [["seat|siːt|chỗ ngồi", "seed|siːd|hạt giống"], ["hat|hæt|cái mũ", "had|hæd|đã có"], ["wrote|rəʊt|đã viết", "road|rəʊd|con đường"]]),
  p("a-ngan-dai", "ʌ", "ɑː", "/ʌ/ ngắn, miệng mở vừa; /ɑː/ dài, miệng mở rộng.", [["cut|kʌt|cắt", "cart|kɑːt|xe đẩy, xe bò"], ["hut|hʌt|túp lều", "heart|hɑːt|trái tim"], ["much|mʌtʃ|nhiều", "march|mɑːtʃ|diễu hành"]]),
];

/** Các từ mẫu trong bảng (không trùng) – dùng để tìm mục từ điển tương ứng. */
export const SOUND_WORDS = [...new Set(SOUND_GROUPS.flatMap((g) => g.sounds.flatMap((x) => x.words.map((y) => y.word))))];
