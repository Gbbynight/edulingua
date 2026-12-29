"""Khuôn soạn nhanh bộ đề HSG lớp 6 → JSON nhập đề (docs/HSG-IMPORT-FORMAT.md).
Mỗi câu: đáp án, quy tắc, vì sao đúng/sai, dịch tiếng Việt, câu tiếng Anh để nghe, từ vựng kèm phiên âm."""
import json, pathlib, re

def _voc(items):
    out = []
    for it in items or []:
        term, ipa, vi = [x.strip() for x in it.split("|")]
        out.append({"term": term, "meaningVi": vi, "note": f"/{ipa}/"})
    return out

def _fill(prompt, ans):
    """Câu tiếng Anh hoàn chỉnh để nghe: điền đáp án vào chỗ trống, bỏ gợi ý trong ngoặc."""
    s = re.sub(r"\s*\((?:[A-Za-z' /,-]+)\)\s*(?=[.?!]|$)", "", prompt)
    parts = re.split(r"\s*…|\s*/\s*", ans) if prompt.count("___") > 1 else [ans]
    for p in parts:
        s = s.replace("___", p, 1)
    return re.sub(r"\s+", " ", s.replace("**", "").replace("–", " ")).strip()

PAIRS = [("do not", "don't"), ("does not", "doesn't"), ("is not", "isn't"), ("are not", "aren't"), ("i am", "i'm"), ("it is", "it's"), ("he is", "he's"),
         ("she is", "she's"), ("they are", "they're"), ("we are", "we're"), ("you are", "you're"), ("what is", "what's"), ("where is", "where's"),
         ("who is", "who's"), ("how is", "how's"), ("that is", "that's"), ("there is", "there's"), ("can not", "can't"), ("cannot", "can't"),
         ("they will", "they'll"), ("we will", "we'll"), ("he will", "he'll"), ("she will", "she'll"), ("i will", "i'll"), ("there are", "there're"), ("i would", "i'd"), ("she would", "she'd")]

SPELL = [("color", "colour"), ("favorite", "favourite"), ("neighbor", "neighbour"), ("Mr.", "Mr"), ("Mrs.", "Mrs")]

def variants(acc):
    """Thêm dạng viết tắt/đầy đủ và chính tả Anh–Mỹ; bản gốc đứng trước. Không viết tắt ở cuối câu (Yes, she is)."""
    out, low = [], set()
    def add(a):
        if a.lower() not in low: low.add(a.lower()); out.append(a)
    for a in acc: add(a)
    k = 0
    while k < len(out):
        a = out[k]; k += 1
        for full, short in PAIRS + SPELL:
            for x, y in ((full, short), (short, full)):
                add(re.sub(rf"(?<![\w'.]){re.escape(x)}(?![\w'.])(?=[\s?!,]|$)" if (full, short) in SPELL else rf"(?<![\w']){re.escape(x)}(?![\w'])(?=\s+\S)",
                           lambda g: y[0].upper() + y[1:] if g.group()[0].isupper() else y, a, flags=re.I))
    for a in list(out):  # hai cách viết tên riêng, Math/Maths
        for x, y in (("Viet Nam", "Vietnam"), ("Ha Noi", "Hanoi")):
            add(a.replace(x, y))
        add(re.sub(r"\bMath\b", "Maths", a))
        add(re.sub(r"\b(Mrs?)\. ", r"\1.", a))  # Mr.Khoa viết liền
    for a in list(out):  # Hoa is going → Hoa's going; is washing → 's washing
        add(re.sub(r"(?:(?<=[a-zA-Z]) |^)is(?= \w+ing\b)", "'s", a, count=1))
    # "Why don't we" không viết thành "Why do not we"
    out = [a for a in out if not re.search(r"\b(do|does|is|are|am) not (we|you|they|he|she|it|i)\b", a, re.I)]
    assert len(out) <= 200, (len(out), acc[0])
    return out

def chunks(sent, fixed, core):
    """Bài sửa lỗi: nhận phần đã sửa, hoặc phần đã sửa kèm các từ liền kề, hoặc cả câu."""
    clean = lambda ws: " ".join(ws).strip(" ,.?!")
    fw, sw, cw = fixed.split(), sent.split(), core.split()
    diff = next(i for i, w in enumerate(fw) if i >= len(sw) or sw[i] != w)
    spots = [i for i in range(len(fw)) if clean(fw[i:i + len(cw)]).lower() == core.lower()]
    p = min(spots, key=lambda i: 0 if i <= diff < i + len(cw) else 1 + abs(i - diff))
    out = [core] + [clean(fw[a:b]) for a in range(p, -1, -1) for b in range(p + len(cw), len(fw) + 1)
                    if b == p + len(cw) or fw[b - 1] not in ("a", "an", "the")]  # bỏ cụm dừng ở mạo từ
    return out + [fixed]

def ph(section, *words, ans):
    """Phát âm: mỗi từ 'c**a**p|kæp|æ|nghĩa'."""
    ws = [w.split("|") for w in words]
    clean = [w[0].replace("**", "") for w in ws]
    part = re.search(r"\*\*(.+?)\*\*", ws[ans][0]).group(1)
    other = next(w[2] for i, w in enumerate(ws) if i != ans)
    assert all((w[2] == other) != (i == ans) for i, w in enumerate(ws)), words
    return {"section": section, "skill": "Pronunciation", "type": "MCQ", "prompt": "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.",
            "options": [w[0] for w in ws], "correctIndex": ans,
            "explanationVi": f"So sánh cách đọc phần gạch chân: " + "; ".join(f"{c} /{w[1]}/" for c, w in zip(clean, ws)) + ".",
            "whyCorrect": f"Trong {clean[ans]} /{ws[ans][1]}/, phần “{part}” đọc là /{ws[ans][2]}/; ba từ còn lại đọc là /{other}/.",
            "wrongOptions": [{"index": i, "why": f"{clean[i]} /{w[1]}/ – phần gạch chân đọc /{w[2]}/, giống hai từ khác."} for i, w in enumerate(ws) if i != ans],
            "vocabulary": [{"term": c, "meaningVi": w[3], "note": f"/{w[1]}/"} for c, w in zip(clean, ws)],
            "translationVi": "; ".join(f"{c}: {w[3]}" for c, w in zip(clean, ws)) + ".", "speakEn": ", ".join(clean) + "."}

def m(section, prompt, opts, ans, rule, why, wrong, vi, voc=None, speak=None, skill="Language"):
    idx = [i for i in range(len(opts)) if i != ans]
    assert len(wrong) == len(idx), prompt
    return {"section": section, "skill": skill, "type": "MCQ", "prompt": prompt, "options": opts, "correctIndex": ans, "explanationVi": rule, "whyCorrect": why,
            "wrongOptions": [{"index": i, "why": w} for i, w in zip(idx, wrong)], "vocabulary": _voc(voc),
            "translationVi": vi, "speakEn": speak or _fill(prompt, opts[ans])}

def t(section, prompt, acc, rule, why, vi, voc=None, speak=None, skill="Language"):
    acc = [acc] if isinstance(acc, str) else acc
    return {"section": section, "skill": skill, "type": "TEXT", "prompt": prompt, "accepted": variants(acc), "explanationVi": rule, "whyCorrect": why,
            "vocabulary": _voc(voc), "translationVi": vi, "speakEn": speak or _fill(prompt, acc[0])}

# Các dạng tự luận ngắn dùng chung
def ask(sent, under, acc, rule, why, vi, ans_vi):
    """Đặt câu hỏi cho phần gạch chân."""
    return t("Đặt câu hỏi", f"Đặt câu hỏi cho phần gạch chân: {sent.replace(under, '**' + under + '**', 1)}", acc, rule, why, f"{vi} – {ans_vi}", None, f"{acc[0]} {sent}", skill="Writing")

def rewrite(orig, start, acc, rule, why, vi, full, voc=None):
    """Viết tiếp câu thứ hai, giữ nguyên nghĩa."""
    return t("Viết lại câu", f"{orig}\n→ {start} ___", acc, rule, why, vi, voc, full, skill="Writing")

def corrections(sent, fixed, acc, more=()):
    """acc: các cách sửa thay được vào đúng chỗ acc[0] trong câu fixed; more: [(phần sửa, cả câu)] cho cách sửa khác."""
    acc = [acc] if isinstance(acc, str) else acc
    out = []
    for core, full in [(a, re.sub(rf"(?<!\w){re.escape(acc[0])}(?!\w)", lambda _: a, fixed, count=1)) for a in acc] + list(more):
        out += chunks(sent, full, core)
    out += [x.replace(",", "") for x in out if "," in x]  # thiếu dấu phẩy sau trạng ngữ vẫn chấp nhận
    return [*acc, *dict.fromkeys(out)]

def fix(sent, wrong, acc, rule, why, vi, fixed, voc=None, more=()):
    """Tìm lỗi sai trong một câu riêng lẻ."""
    return t("Tìm lỗi sai", f"Câu sau có một lỗi sai. Viết lại từ hoặc cụm từ đã sửa đúng.\n{sent}", corrections(sent, fixed, acc, more), rule, why, vi, voc, fixed)

def order(words, acc, rule, why, vi):
    """Sắp xếp từ thành câu."""
    return t("Sắp xếp từ", f"Sắp xếp các từ sau thành câu hoàn chỉnh:\n{words}", acc, rule, why, vi, None, acc[0], skill="Writing")

def odd(*words, ans, topic, why):
    """Tìm từ khác nhóm: mỗi từ 'word|ipa|nghĩa'."""
    ws = [w.split("|") for w in words]
    return {"section": "Từ khác nhóm", "skill": "Vocabulary", "type": "MCQ", "prompt": "Chọn từ không cùng nhóm với các từ còn lại.", "options": [w[0] for w in ws], "correctIndex": ans,
            "explanationVi": f"Ba từ cùng nhóm: {topic}.", "whyCorrect": f"{ws[ans][0]} ({ws[ans][2]}) khác nhóm: {why}.",
            "wrongOptions": [{"index": i, "why": f"{w[0]} ({w[2]}) thuộc nhóm {topic}."} for i, w in enumerate(ws) if i != ans],
            "vocabulary": [{"term": w[0], "meaningVi": w[2], "note": f"/{w[1]}/"} for w in ws],
            "translationVi": "; ".join(f"{w[0]}: {w[2]}" for w in ws) + ".", "speakEn": ", ".join(w[0] for w in ws) + "."}

def stress(*words, ans):
    """Trọng âm: mỗi từ 'word|ipa|số thứ tự âm tiết nhấn|nghĩa'."""
    ws = [w.split("|") for w in words]
    base = next(w[2] for i, w in enumerate(ws) if i != ans)
    assert all((w[2] == base) != (i == ans) for i, w in enumerate(ws)), words
    nth = {"1": "thứ nhất", "2": "thứ hai", "3": "thứ ba"}
    return {"section": "Trọng âm", "skill": "Pronunciation", "type": "MCQ", "prompt": "Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.", "options": [w[0] for w in ws], "correctIndex": ans,
            "explanationVi": "Dấu ˈ trong phiên âm đứng ngay trước âm tiết mang trọng âm chính: " + "; ".join(f"{w[0]} /{w[1]}/" for w in ws) + ".",
            "whyCorrect": f"{ws[ans][0]} có trọng âm ở âm tiết {nth[ws[ans][2]]}; ba từ còn lại có trọng âm ở âm tiết {nth[base]}.",
            "wrongOptions": [{"index": i, "why": f"{w[0]} /{w[1]}/ – trọng âm ở âm tiết {nth[w[2]]}, giống hai từ khác."} for i, w in enumerate(ws) if i != ans],
            "vocabulary": [{"term": w[0], "meaningVi": w[3], "note": f"/{w[1]}/"} for w in ws],
            "translationVi": "; ".join(f"{w[0]}: {w[3]}" for w in ws) + ".", "speakEn": ", ".join(w[0] for w in ws) + "."}

def cues(words, acc, rule, why, vi, full=None):
    """Viết câu hoàn chỉnh từ gợi ý, giữ nguyên thứ tự gợi ý."""
    return t("Viết câu theo gợi ý", f"Dùng từ gợi ý viết thành câu hoàn chỉnh:\n{words}", acc, rule, why, vi, None, full or acc[0], skill="Writing")

def two(a, b):
    """Đáp án hai từ cho hai chỗ trống: nhận mọi cách ngăn cách thường gặp."""
    return [a + sep + b for sep in (" ", ", ", " / ", "/", " … ", " ... ", " - ", "…", "...", ",", "-")]

def pick(sent, ans, right, rule, why, vi, voc=None):
    """Chọn phần gạch chân sai (A–D). sent có đúng bốn phần **…**; right là phần sửa đúng."""
    parts = re.findall(r"\*\*(.+?)\*\*", sent)
    assert len(parts) == 4 and len(set(parts)) == 4, sent
    fixed = sent.replace(f"**{parts[ans]}**", right, 1).replace("**", "")
    return {"section": "Tìm lỗi sai", "skill": "Language", "type": "MCQ", "prompt": f"Chọn phần gạch chân có lỗi sai:\n{sent}", "options": parts, "correctIndex": ans, "explanationVi": rule,
            "whyCorrect": f"{why} Sửa: {parts[ans]} → {right}.", "wrongOptions": [{"index": i, "why": f"“{p}” dùng đúng trong câu này."} for i, p in enumerate(parts) if i != ans],
            "vocabulary": _voc(voc), "translationVi": vi, "speakEn": fixed}

def group(part, title, instructions, questions, summary, passage=None, passage_vi=None):
    g = {"part": part, "title": title, "instructions": instructions, "summaryVi": summary, "questions": questions}
    if passage: g["passage"] = passage
    if passage_vi: g["passageVi"] = passage_vi
    return g

def exam(n, groups, minutes=90):
    for g in groups:
        for q in g["questions"]:
            if not q.get("vocabulary"): q.pop("vocabulary", None)
    d = {"code": f"HSG6-BD{n:02d}", "title": f"Bộ đề {n} – Học sinh giỏi Tiếng Anh 6", "grade": 6, "difficulty": "VAN_DUNG", "durationMinutes": minutes,
         "sourceNote": f"Biên soạn lại theo dạng bài của Bộ đề HSG lớp 6 (đề {n}) do giáo viên cung cấp: đã đổi câu, ngữ cảnh và phương án.", "groups": groups}
    p = pathlib.Path(__file__).resolve().parent.parent / f"{d['code']}.json"
    p.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(d["code"], sum(len(g["questions"]) for g in groups), "câu,", len(groups), "bài")
