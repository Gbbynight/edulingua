"""Khuôn soạn Bộ đề ôn thi vào 10 THPT (mã V10-BD01 trở đi): 40 câu, 60 phút; build = 7 bài (đề đến năm học 2024–2025), build26 = 8 bài (đề từ năm học 2025–2026).
Dùng lại khuôn lớp 9 (kit9): phương án đúng luôn viết đầu tiên, kit tự rải vị trí A–D."""
import itertools, json, pathlib, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "hsg9" / "src"))
sys.dont_write_bytecode = True
from dsl9 import ph  # noqa: E402
from kit9 import G, V, C, mc, ask, fw, cloze, group, m, m_t, _pos, _curl, _state  # noqa: E402,F401

def seed(n):
    """Từ Bộ đề 9: mỗi đề có thứ tự đáp án A–D riêng (Bộ đề 1–8 dùng chung một thứ tự)."""
    import random
    _state.update(rng=random.Random(n), bag=[])

def ex(pattern):
    """"I {am|was} here || Here I am" → mọi cách viết. Bản đầu tiên là đáp án mẫu; câu có dấu phẩy nhận cả bản thiếu phẩy."""
    out = []
    for alt in pattern.split("||"):
        parts = re.split(r"\{([^{}]*)\}", alt.strip())
        slots = [[x] if i % 2 == 0 else x.split("|") for i, x in enumerate(parts)]
        out += [re.sub(r"\s+(?=,|'(?:ll|s|d|re|ve|m)\b)", "", re.sub(r"\s+", " ", "".join(c))).strip() for c in itertools.product(*slots)]
    return list(dict.fromkeys(out + [v for x in out for v in _commas(x)]))

def _commas(x):
    """Các bản thiếu một, vài hoặc tất cả dấu phẩy."""
    parts = x.split(",")
    return ["".join(a + b for a, b in zip(parts, [*c, ""])) for c in itertools.product([",", ""], repeat=len(parts) - 1)][1:]

def p(odd, *same):
    """Phát âm: từ khác âm viết đầu tiên. Mỗi từ 'c**a**p|kæp|æ|nghĩa'."""
    k = _pos()
    ws = list(same)
    ws.insert(k, odd)
    q = ph("Phát âm", *ws, ans=k)
    return json.loads(json.dumps(q, ensure_ascii=False).replace("đọc là /âm câm/", "là âm câm (không đọc)"))

def rw(orig, start, acc, rule, why, vi):
    """Viết lại câu: học sinh viết phần còn thiếu; viết cả câu cũng được tính đúng."""
    acc = ex(acc)
    return m_t("Viết lại câu", f"{orig}\n→ {start} ___", acc + [f"{start} {a}" for a in acc], rule, why, vi, None, f"{start} {acc[0]}{'' if acc[0][-1] in '.?!' else '.'}", skill="Writing")

def cu(words, acc, rule, why, vi):
    """Viết câu hoàn chỉnh từ gợi ý."""
    acc = ex(acc)
    acc = [acc[0] + ("" if acc[0][-1] in ".?!" else ".")] + acc[1:]
    return m_t("Viết câu theo gợi ý", f"Dùng từ gợi ý viết thành câu hoàn chỉnh:\n{words}", acc, rule, why, vi, None, acc[0], skill="Writing")

def _cloze(title, instructions, text, items, summary, text_vi):
    """Như cloze của kit9, thêm số chỗ trống (1)–(5) vào bản dịch đoạn văn và bỏ khoảng trắng thừa."""
    g = cloze(title, instructions, text, items, summary, text_vi)
    g["passageVi"] = re.sub(r"\{(\d+)\}", r"(\1)", _curl(text_vi))
    for q in g["questions"]: q["translationVi"] = re.sub(r"\s+", " ", q["translationVi"]).strip()
    return g

def build(n, source, phon, mcq, wfs, cl, reading, rws, cues, grammar_first=False):
    """cl: (đoạn, items, tổng kết, dịch). reading: (đoạn, câu hỏi, tổng kết, dịch). Các phần khác: (câu hỏi, tổng kết)."""
    a = [("LANGUAGE", "Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", *phon),
         ("LANGUAGE", "Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", *mcq)]
    if grammar_first: a.reverse()
    groups = [group(k, f"Bài {i}. {title}", ins, qs, summ) for i, (k, title, ins, qs, summ) in enumerate(a, 1)]
    groups += [
        group("LANGUAGE", "Bài 3. Cấu tạo từ", "Viết dạng đúng của từ in hoa trong ngoặc để hoàn thành câu.", *wfs),
        _cloze("Bài 4. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn, chọn phương án đúng nhất cho mỗi chỗ trống.", *cl),
        group("READING", "Bài 5. Đọc hiểu", "Đọc đoạn văn và chọn đáp án đúng nhất cho mỗi câu hỏi.", reading[1], reading[2], _curl(reading[0]), _curl(reading[3])),
        group("WRITING", "Bài 6. Viết lại câu", "Hoàn thành câu thứ hai sao cho nghĩa giống với câu đã cho. Chỉ cần viết phần còn thiếu.", *rws),
        group("WRITING", "Bài 7. Viết câu theo gợi ý", "Viết câu hoàn chỉnh từ những từ gợi ý. Giữ thứ tự gợi ý, thêm từ và chia động từ khi cần.", *cues),
    ]
    assert [len(g["questions"]) for g in groups] == ([10, 5] if grammar_first else [5, 10]) + [5] * 5
    _save(n, source, groups)

def err(sent, fixed, rule, why, wrong, vi):
    """Tìm phần gạch chân sai: bốn phần đánh dấu **…** theo thứ tự trong câu, phần sai viết **!…**."""
    parts = re.findall(r"\*\*(!?[^*]+)\*\*", sent)
    assert sum(x[0] == "!" for x in parts) == 1, sent
    k = [x[0] == "!" for x in parts].index(True)
    opts = [x.lstrip("!") for x in parts]
    assert len(opts) == 4 and len(wrong) == 3, sent
    clean = sent.replace("**!", "**")
    say = clean.replace(f"**{opts[k]}**", fixed).replace("**", "")
    return m("Tìm lỗi sai", f"Chọn phần gạch chân có lỗi sai:\n{clean}", opts, k, rule, f"{why} Sửa: {opts[k]} → {fixed}.", list(wrong), vi, None, say, skill="Grammar")

def pick(words, opts, rule, why, wrong, vi):
    """Chọn câu hoàn chỉnh ghép đúng từ các từ gợi ý."""
    q = mc(G, f"Chọn câu viết đúng từ các từ gợi ý:\n{words}", opts, rule, why, wrong, vi)
    return {**q, "section": "Viết câu theo gợi ý", "skill": "Writing", "speakEn": opts.split("|")[0]}

def build26(n, source, phon, mcq, wfs, cl, reading, errs, picks, rws):
    """Cấu trúc đề tuyển sinh từ năm học 2025–2026: 8 bài, 40 câu."""
    groups = [
        group("LANGUAGE", "Bài 1. Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", *phon),
        group("LANGUAGE", "Bài 2. Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", *mcq),
        group("LANGUAGE", "Bài 3. Cấu tạo từ", "Viết dạng đúng của từ in hoa trong ngoặc để hoàn thành câu.", *wfs),
        _cloze("Bài 4. Đọc và chọn từ điền vào chỗ trống", "Đọc đoạn văn, chọn phương án đúng nhất cho mỗi chỗ trống.", *cl),
        group("READING", "Bài 5. Đọc hiểu", "Đọc đoạn văn và chọn đáp án đúng nhất cho mỗi câu hỏi.", reading[1], reading[2], _curl(reading[0]), _curl(reading[3])),
        group("LANGUAGE", "Bài 6. Tìm phần gạch chân sai", "Mỗi câu có bốn phần gạch chân, một phần bị sai. Chọn phần sai.", *errs),
        group("WRITING", "Bài 7. Chọn câu viết đúng", "Chọn câu phù hợp nhất được viết từ các từ gợi ý.", *picks),
        group("WRITING", "Bài 8. Viết lại câu", "Hoàn thành câu thứ hai sao cho nghĩa giống với câu đã cho. Chỉ cần viết phần còn thiếu.", *rws),
    ]
    assert [len(g["questions"]) for g in groups] == [4, 8, 4, 6, 6, 4, 4, 4]
    _save(n, source, groups)

LEVEL = "THONG_HIEU"  # kit10_txt đặt VAN_DUNG cho đề nhỉnh hơn đề chính thức

def _save(n, source, groups):
    for q in (q for g in groups for q in g["questions"]):
        if q.get("accepted"): q["accepted"] = [a for a in q["accepted"] if not re.search(r",? \w+ ?not (I|you|he|she|it|we|they)\?$", a)]
        if not q.get("vocabulary"): q.pop("vocabulary", None)
    d = {"code": f"V10-BD{n:02d}", "title": f"Bộ đề {n} – Ôn thi vào 10 THPT môn Tiếng Anh", "grade": 10, "difficulty": LEVEL, "durationMinutes": 60,
         "sourceNote": f"Biên soạn theo cấu trúc đề thi tuyển sinh lớp 10 THPT {source}. Câu chữ, ngữ cảnh và bài đọc được viết mới.", "groups": groups}
    f = pathlib.Path(__file__).resolve().parent.parent / f"{d['code']}.json"
    f.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(d["code"], sum(len(g["questions"]) for g in groups), "câu,", len(groups), "bài")

# Nguồn cấu trúc của Bộ đề 9 trở đi: đề ôn tuyển sinh lớp 10 của các năm học này.
Y20, Y21 = "(đề ôn luyện năm học 2020–2021)", "(đề ôn luyện năm học 2021–2022)"
