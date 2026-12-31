"""Khuôn soạn Bộ đề HSG lớp 7 (mã HSG7-BD01 trở đi): 60 câu, 11 bài, 75 phút. Dùng lại khuôn lớp 9 và vào 10:
phương án đúng luôn viết đầu tiên, kit tự rải vị trí A–D. Hai bài phát âm, trọng âm lấy từ sounds7.json (make_sounds.py)."""
import json, pathlib, random, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "vao10" / "src"))
sys.dont_write_bytecode = True
from kit10 import G, V, C, mc, ask, fw, group, m_t, p, rw, cu, ex, _cloze, _curl, _pos, _state  # noqa: E402,F401
from kit9 import fix, pp  # noqa: E402,F401
from dsl9 import stress  # noqa: E402

HERE = pathlib.Path(__file__).resolve().parent
SOUNDS = json.loads((HERE / "sounds7.json").read_text(encoding="utf-8"))
N = int(re.search(r"(\d+)", pathlib.Path(sys.argv[0]).stem)[1])
GRADE = 7  # kit8 đổi GRADE, HERE, SOUNDS rồi dùng lại toàn bộ khuôn
_state.update(rng=random.Random(700 + N), bag=[])

TIPS = {
 "s": "s ở đầu hoặc giữa từ thường đọc /s/, nhưng đọc /z/ trong music, visit, noisy, design và /ʃ/ trong sure, sugar.",
 "s cuối": "Đuôi -s đọc /s/ sau /p, t, k, f, θ/, đọc /z/ sau các âm hữu thanh còn lại.",
 "es": "Đuôi -es đọc /ɪz/ sau /s, z, ʃ, tʃ, dʒ/; các từ khác đọc /z/ hoặc /s/ theo âm đứng trước.",
 "ed": "Đuôi -ed đọc /ɪd/ sau /t, d/; đọc /t/ sau /p, k, f, s, ʃ, tʃ/; còn lại đọc /d/. Tính từ wicked, naked, ragged đọc /ɪd/.",
 "ea": "ea thường đọc /iː/; đọc /e/ trong bread, heavy; /eɪ/ trong great, break, steak; /ɜː/ trong earth, heard.",
 "th": "th đọc /ð/ trong this, other, weather và đọc /θ/ trong think, health, month.",
 "ch": "ch thường đọc /tʃ/; đọc /k/ trong school, chemist, character; đọc /ʃ/ trong machine, chef.",
 "a": "a có nhiều cách đọc: /eɪ/ (take), /æ/ (bag), /ɑː/ (ask), /ɔː/ (small), /ɪ/ (đuôi -age của village).",
 "i": "i thường đọc /aɪ/ khi từ tận cùng bằng e câm (ride) và đọc /ɪ/ khi đứng trước phụ âm cuối (sit).",
 "u": "u thường đọc /ʌ/ (cup), /juː/ (student) hoặc /ʊ/ (push); busy đọc /ɪ/.",
 "o": "o đọc /ɒ/ (hot), /əʊ/ (home), /ʌ/ (mother) hoặc /uː/ (move).",
 "ou": "ou thường đọc /aʊ/ (house); đọc /ʌ/ (young), /uː/ (soup), /əʊ/ (shoulder), /ʊ/ (would).",
 "ow": "ow đọc /aʊ/ (now) hoặc /əʊ/ (snow); knowledge đọc /ɒ/.",
 "oo": "oo thường đọc /uː/ (food); đọc /ʊ/ (book), /ʌ/ (blood), /ɔː/ (door).",
 "y": "y cuối từ một âm tiết và trong reply, apply đọc /aɪ/; cuối tính từ, danh từ nhiều âm tiết đọc /i/.",
 "c": "c đọc /s/ trước e, i, y; các chỗ khác đọc /k/. Riêng ocean đọc /ʃ/.",
 "g": "g thường đọc /dʒ/ trước e, i, y (page, gym), nhưng đọc /ɡ/ trong girl, gift, tiger, together.",
 "e": "e có trọng âm thường đọc /e/; trong be-, re-, de- không nhấn đọc /ɪ/; evening, these đọc /iː/.",
 "or": "or thường đọc /ɔː/ (sport); đọc /ɜː/ sau w (work, world).",
 "ar": "ar thường đọc /ɑː/ (star); đọc /ɔː/ sau w, qu (award, quarter).",
 "ear": "ear đọc /ɪə/ (near, year) hoặc /eə/ (bear, wear).",
 "tion": "-tion đọc /ʃn/; sau s đọc /tʃən/ (question).",
}
ST = {2: "Từ hai âm tiết: danh từ, tính từ thường nhấn âm đầu; động từ thường nhấn âm hai. Có ngoại lệ như polite, machine, visit, finish.",
      3: "Từ ba âm tiết trở lên: từ tận cùng -tion, -ic, -ity, -logy, -graphy nhấn vào âm tiết ngay trước đuôi; -ee, -eer, -ese nhấn vào chính đuôi."}

def _sounds():
    d = SOUNDS[str(N)]
    keys = []
    for q in d["phon"]:
        w = q[0].split("|")[0]
        k = re.search(r"\*\*(.+?)\*\*", w)[1].lower()
        keys.append("s cuối" if k == "s" and w.endswith("**s**") else k)
    st = []
    for q in d["stress"]:
        k = _pos()
        ws = q[1:]
        ws.insert(k, q[0])
        st.append(stress(*ws, ans=k))
    tips = "Điểm cần nhớ:\n" + "\n".join("• " + TIPS[k] for k in keys if k in TIPS)
    return ([p(*q) for q in d["phon"]], tips), (st, "Điểm cần nhớ:\n• " + ST[2] + "\n• " + ST[3])

def vb(prompt, acc, rule, why, vi):
    """Chia động từ: động từ nguyên mẫu để trong ngoặc ngay sau chỗ trống."""
    acc = ex(acc)
    say = re.sub(r"___ \([^)]*\)", lambda _: acc[0], prompt)
    q = m_t("Chia động từ", prompt, acc, rule, why, vi, None, say, skill="Grammar")
    return q

def _tidy(acc):
    """Bỏ dạng rút gọn sai chỗ (than it's now, careful you're); sửa khoảng trắng; dấu phẩy trong câu có hay không đều nhận."""
    out = []
    for a in acc:
        a = a.replace(" 'd ", "'d ").replace(" ,", ",")
        if re.search(r"(than|careful|how|where|what|as \w+ as) \w+'(s|re|m)(,|\.|\?|$| now)", a): continue
        for v in (a, a.replace(",", ""), re.sub(r"(?<!,) but (?=\w+ )", ", but ", a), re.sub(r"(?<!,) so (?=(we|he|she|they|I|it|you|there|\w+ (has|had|can|must)) )", ", so ", a)):
            if v not in out: out.append(v)
    return out

BR = "Mỗi câu có một từ hoặc cụm từ trong ngoặc vuông bị sai. Viết dạng đúng của phần đó."

def build(mcq, verbs, wfs, errors, preps, cl, reading, rws, cues, minutes=75):
    """cl: (đoạn, items, tổng kết, dịch) – items có 4 phương án hoặc điền một từ. reading: (đoạn, câu hỏi, tổng kết, dịch). Các phần khác: (câu hỏi…, tổng kết)."""
    phon, st = _sounds()
    part = lambda x: (list(x[:-1]), x[-1])
    choose = len(cl[1][0]) == 4
    groups = [
        group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", *phon),
        group("LANGUAGE", "Bài 2. Trọng âm", "Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.", *st),
        group("LANGUAGE", "Bài 3. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", *part(mcq)),
        group("LANGUAGE", "Bài 4. Chia động từ", "Viết dạng đúng của động từ trong ngoặc.", *part(verbs)),
        group("LANGUAGE", "Bài 5. Cấu tạo từ", "Viết dạng đúng của từ in hoa trong ngoặc để hoàn thành câu.", *part(wfs)),
        group("LANGUAGE", "Bài 6. Tìm và sửa lỗi sai", BR, *part(errors)),
        group("LANGUAGE", "Bài 7. Giới từ", "Điền một giới từ hoặc tiểu từ thích hợp vào chỗ trống.", *part(preps)),
        _cloze("Bài 8. " + ("Đọc và chọn từ điền vào chỗ trống" if choose else "Điền một từ vào đoạn văn"),
               "Đọc đoạn văn, chọn phương án đúng nhất cho mỗi chỗ trống." if choose else "Đọc đoạn văn, điền MỘT từ thích hợp vào mỗi chỗ trống.", *cl),
        group("READING", "Bài 9. Đọc hiểu", "Đọc đoạn văn và chọn đáp án đúng nhất cho mỗi câu hỏi.", reading[1], reading[2], _curl(reading[0]), _curl(reading[3])),
        group("WRITING", "Bài 10. Viết lại câu", "Hoàn thành câu thứ hai sao cho nghĩa giống với câu đã cho. Chỉ cần viết phần còn thiếu.", *part(rws)),
        group("WRITING", "Bài 11. Viết câu theo gợi ý", "Viết câu hoàn chỉnh từ những từ gợi ý. Giữ thứ tự gợi ý, thêm từ và chia động từ khi cần.", *part(cues)),
    ]
    assert [len(g["questions"]) for g in groups] == [5, 5, 10] + [5] * 8, [len(g["questions"]) for g in groups]
    for q in groups[10]["questions"]:  # câu hỏi kết thúc bằng dấu hỏi
        if q["prompt"].rstrip().endswith("?"):
            q["speakEn"] = q["speakEn"].rstrip(".") + "?"
            q["accepted"][0] = q["accepted"][0].rstrip(".") + "?"
    for q in groups[9]["questions"]:  # câu viết lại là câu hỏi
        if re.match(r"((How|What|Why|Who|Where|When|Which|Whose)( long| much| many| often| far| old| high| tall| about| time| \w+)?( ago)? )?(Would|Can|Could|Do|Does|Did|Is|Are|Was|Were|Will|Shall|Have|Has|do|does|did|is|are|was|were|will|would|can|could|have|has|don't)\b", q["speakEn"]) and "→" in q["prompt"]:
            q["speakEn"] = q["speakEn"].rstrip(".") + "?"
    for q in groups[9]["questions"] + groups[10]["questions"]:
        q["accepted"] = _tidy(q["accepted"])
    for q in (q for g in groups for q in g["questions"]):
        if q.get("accepted"): q["accepted"] = [a for a in q["accepted"] if not re.search(r",? \w+ ?not (I|you|he|she|it|we|they)\?$", a)]
        if not q.get("vocabulary"): q.pop("vocabulary", None)
    d = {"code": f"HSG{GRADE}-BD{N:02d}", "title": f"Bộ đề {N} – Học sinh giỏi Tiếng Anh {GRADE}", "grade": GRADE, "difficulty": "VAN_DUNG", "durationMinutes": minutes,
         "sourceNote": f"Biên soạn theo dạng đề ôn luyện HSG Tiếng Anh {GRADE} (tài liệu tham khảo do giáo viên cung cấp). Câu chữ, ngữ cảnh và bài đọc được viết mới.", "groups": groups}
    f = HERE.parent / f"{d['code']}.json"
    f.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(d["code"], sum(len(g["questions"]) for g in groups), "câu,", len(groups), "bài")
