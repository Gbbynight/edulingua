"""Khuôn gọn cho Bộ đề 3 trở đi (mã BD07+): 9 dạng bài. Phương án đúng luôn viết đầu tiên, kit tự rải vị trí A–D.
Đoạn văn điền từ đánh dấu chỗ trống bằng {1}, {2}…; bản dịch đặt cùng dấu trong câu tương ứng để kit lấy câu dịch."""
import random, re
from dsl9 import t as m_t, m, group, wf, br, pre, rw, kw, rd, gap, og, exam9

G, V, C = "Ngữ pháp", "Từ vựng", "Giao tiếp"
_state = {"rng": random.Random(9), "bag": []}

def _pos():
    if not _state["bag"]:
        _state["bag"] = [0, 1, 2, 3]
        _state["rng"].shuffle(_state["bag"])
    return _state["bag"].pop()

def _place(opts, wrong, k=None):
    o = [x.strip() for x in opts.split("|")]
    assert len(o) == 4 and len(wrong) == 3, opts
    k = _pos() if k is None else k
    rest = o[1:]
    return rest[:k] + [o[0]] + rest[k:], k, list(wrong)

def mc(kind, prompt, opts, rule, why, wrong, vi, voc=None):
    o, k, w = _place(opts, wrong)
    return m(kind, prompt, o, k, rule, why, w, vi, voc, skill="Grammar" if kind == G else "Vocabulary")

def ask(prompt, opts, rule, why, wrong, vi):
    o, k, w = _place(opts, wrong)
    q = rd(prompt, o, k, rule, why, w, vi)
    if "___" in prompt: q["speakEn"] = prompt.replace("___", o[k])
    return q

def _acc(a): return [x.strip() for x in a.split("|")] if isinstance(a, str) else list(a)

def fw(prompt, acc, rule, why, vi, voc=None): return wf(prompt, _acc(acc), rule, why, vi, voc)
def fix(prompt, acc, rule, why, vi): return br(prompt, _acc(acc), rule, why, vi, re.sub(r"\[.+?\]", lambda _: _acc(acc)[0], prompt))
def pp(prompt, acc, rule, why, vi): return pre(prompt, _acc(acc), rule, why, vi)
def _say(prompt, acc): return prompt.split("→", 1)[1].strip().replace("___", _acc(acc)[0])
def re_(prompt, acc, rule, why, vi): return rw(prompt, _acc(acc), rule, why, vi, _say(prompt, acc))
def key(prompt, acc, rule, why, vi): return kw(prompt, _acc(acc), rule, why, vi, _say(prompt, acc))

def _curl(p):
    """Nháy kép thẳng thành nháy cong, tính theo từng đoạn."""
    return "\n\n".join(re.sub(r'"([^"]*)"', r"“\1”", para).replace('"', "”") for para in p.split("\n\n"))

def _sentences(p):
    out = []
    for para in p.split("\n\n"):
        for i, s in enumerate(re.split(r"(?<=[.!?])\s+|(?<=[.!?]”)\s+", para)):
            if i and s[0].islower(): out[-1] += " " + s  # câu còn tiếp sau lời trích dẫn
            else: out.append(s)
    return out

def _quotes(s):
    """Câu tách khỏi lời trích dẫn dài: thêm hoặc bỏ nháy cho cân."""
    d = s.count("“") - s.count("”")
    return s + "”" if d > 0 else s.replace("”", "", 1) if d < 0 else s

def cloze(title, instructions, text, items, summary, text_vi):
    """items: MCQ ("đúng|sai|sai|sai", rule, why, (3 lý do)) hoặc điền từ tự do ("từ|từ", rule, why)."""
    text, text_vi = _curl(text), _curl(text_vi)
    ans = {i: _acc(it[0])[0] for i, it in enumerate(items, 1)}
    qs = []
    for n, it in enumerate(items, 1):
        s = [x for x in _sentences(text) if f"{{{n}}}" in x]
        v = [x for x in _sentences(text_vi) if f"{{{n}}}" in x]
        assert len(s) == 1 and len(v) == 1, (title, n)
        raw = _quotes(s[0])
        sent = re.sub(r"\{(\d+)\}", lambda g: "___" if int(g[1]) == n else ans[int(g[1])], raw)
        vi = _quotes(re.sub(r"\{\d+\}", "", v[0]))
        if len(it) == 4:
            o, k, w = _place(it[0], it[3])
            qs.append(gap(n, sent, o, k, it[1], it[2], w, vi))
        else:
            qs.append(og(n, sent, _acc(it[0]), it[1], it[2], vi))
        # Câu có hai chỗ trống: không để lộ đáp án của chỗ trống kia
        qs[-1]["prompt"] = f"Chỗ trống ({n}): " + re.sub(r"\{(\d+)\}", lambda g: "___" if int(g[1]) == n else f"({g[1]}) …", raw)
    shown = re.sub(r"\{(\d+)\}", r"(\1) ___", text)
    return group("READING", title, instructions, qs, summary, shown, re.sub(r"\{\d+\}", "", text_vi))

_ears = {"rng": None, "bag": []}  # bộ tráo riêng: thêm bài nghe không làm đổi phương án của các bài khác

def lq(prompt, opts, why, wrong, vi):
    """Câu nghe trắc nghiệm. why: câu làm chứng trong lời bài nghe và cách suy ra đáp án."""
    if not _ears["bag"]:
        _ears["rng"] = _ears["rng"] or random.Random(prompt)  # gieo theo câu đầu của đề, để mỗi đề có thứ tự đáp án riêng
        _ears["bag"] = [0, 1, 2, 3]
        _ears["rng"].shuffle(_ears["bag"])
    o, k, w = _place(opts, wrong, _ears["bag"].pop())
    a = o[k]
    say = prompt.replace("___", a) if "___" in prompt else f"{prompt} {a}{'' if a[-1] in '.!?' else '.'}"
    return m("Nghe hiểu", prompt, o, k, "Nghe kĩ câu có chứa thông tin; phương án sai thường dùng lại từ trong bài nghe nhưng khác ý.", why, w, vi, None, say, skill="Listening")

def ear_keys(ks):
    """Đặt sẵn vị trí đáp án của các câu nghe (0–3), để đáp án A–D của cả đề rải đều."""
    _ears["bag"] = ks[::-1]

def ln(prompt, acc, why, vi):
    """Câu nghe điền từ: prompt là một dòng ghi chú có ___."""
    acc = _acc(acc)
    return m_t("Nghe điền từ", prompt, acc, "Đọc trước dòng ghi chú để đoán loại từ cần điền (tên nơi chốn, số, ngày, danh từ…), rồi nghe để điền.", why, vi, None, prompt.replace("___", acc[0]), skill="Listening")

def listen(title, instructions, script, qs, summary):
    """Bài nghe: mỗi dòng một lượt nói ngắn "Tên: lời" (giọng máy đổi giọng theo tên). Dòng dài dễ bị trình duyệt ngắt giữa chừng."""
    script = "\n".join(x.strip() for x in script.strip().split("\n"))
    for line in script.split("\n"):
        who, _, said = line.partition(": ")
        assert said and len(who) <= 20 and len(said) <= 230 and ":" not in said and not re.search(r"\d", said), line  # số viết bằng chữ để giọng máy đọc đúng
    g = group("LISTENING", title, instructions, qs, summary)
    return {**{k: v for k, v in g.items() if k != "questions"}, "transcript": script, "maxPlays": 2, "questions": g["questions"]}

def _with_audio(n, i, g):
    """Gắn file nghe do make_audio.py tạo."""
    qs = g.pop("questions")
    return {**g, "audioUrl": f"/audio/hsg9/HSG9-BD{n:02d}-{i}.mp3", "questions": qs}

def with_listening(n, la, lb, groups):
    """Hai bài nghe đứng đầu đề soạn theo khuôn cũ (BD05, BD06); các bài sau được đánh số lại, nội dung giữ nguyên."""
    ls = [_with_audio(n, i, listen(f"Bài {i}. {x[0]}", x[1], x[2], x[3], x[4])) for i, x in enumerate((la, lb), 1)]
    return ls + [{**g, "title": re.sub(r"^Bài (\d+)\.", lambda k: f"Bài {int(k[1]) + 2}.", g["title"])} for g in groups]

def build(n, mcq, wfs, errors, preps, cl, reading, op, rws, kws, la=None, lb=None):
    """Mỗi phần: (câu hỏi…, tổng kết). cl/op: (hướng dẫn, đoạn, items, tổng kết, dịch). reading: (hướng dẫn, đoạn, câu, tổng kết, dịch).
    la, lb: (tên dạng, hướng dẫn, lời bài nghe, câu hỏi, tổng kết) – hai bài nghe đứng đầu đề."""
    ls = [_with_audio(n, i, listen(f"Bài {i}. {x[0]}", x[1], x[2], x[3], x[4])) for i, x in enumerate((la, lb), 1) if x]
    b = lambda i: f"Bài {i + len(ls)}."
    exam9(n, ls + [
        group("LANGUAGE", b(1) + " Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", *mcq),
        group("LANGUAGE", b(2) + " Cấu tạo từ", "Viết dạng đúng của từ in hoa trong ngoặc để hoàn thành câu.", *wfs),
        group("LANGUAGE", b(3) + " Tìm và sửa lỗi sai", "Mỗi câu có một từ hoặc cụm từ trong ngoặc vuông bị sai. Viết dạng đúng của phần đó.", *errors),
        group("LANGUAGE", b(4) + " Giới từ", "Điền một giới từ hoặc tiểu từ thích hợp vào chỗ trống.", *preps),
        cloze(b(5) + " Đọc và chọn từ điền vào chỗ trống", *cl),
        group("READING", b(6) + " Đọc hiểu", reading[0], reading[2], reading[3], _curl(reading[1]), _curl(reading[4])),
        cloze(b(7) + " Điền một từ vào đoạn văn", *op),
        group("WRITING", b(8) + " Viết lại câu", "Hoàn thành câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", *rws),
        group("WRITING", b(9) + " Viết lại câu với từ cho sẵn", "Dùng từ in hoa trong ngoặc, giữ nguyên dạng đã cho, để hoàn thành câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", *kws),
    ], 105 if ls else 90)
