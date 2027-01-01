"""Khuôn soạn Bộ đề HSG lớp 6 từ Bộ đề 32: 60 câu, 11 bài, 75 phút. Nội dung nằm ở sets/NN.txt, chạy: python3 kit6.py [số đề…].
Mỗi dòng một câu, các ô ngăn bằng "|", các cách trả lời ngăn bằng "//", {a/b} = a hoặc b. Phương án đúng luôn viết đầu tiên, khuôn tự rải vị trí A–D.
Các phần: M trắc nghiệm, V chia động từ, W cấu tạo từ, E sửa lỗi, P giới từ hoặc Q đặt câu hỏi, C điền từ (CV: bản dịch), R đọc hiểu (RV, RQ), X viết lại câu,
O sắp xếp từ (từ nối bằng "_" giữ thành cụm) hoặc U viết câu theo gợi ý. Phát âm, trọng âm, từ khác nhóm lấy từ sounds6.json (make_sounds6.py)."""
import itertools, json, pathlib, random, re, sys
sys.dont_write_bytecode = True
from dsl import ph, stress, odd, group, chunks, variants

HERE = pathlib.Path(__file__).resolve().parent
SND = json.loads((HERE / "sounds6.json").read_text(encoding="utf-8"))
IPA = SND["ipa"]
rng, bag = random.Random(0), []
KINDS = "MVWEPQCRXOU"
GRADE, SEED = 6, 600  # hsg7/src/kit7_txt.py đổi GRADE, SEED, HERE, SND, IPA rồi dùng lại toàn bộ khuôn

TIPS = {"s cuối": "Đuôi -s đọc /s/ sau /p, t, k, f, θ/, đọc /z/ sau các âm hữu thanh còn lại.", "es": "Đuôi -es đọc /ɪz/ sau /s, z, ʃ, tʃ, dʒ/; các từ khác đọc /z/ hoặc /s/.",
        "ed": "Đuôi -ed đọc /ɪd/ sau /t, d/; đọc /t/ sau /p, k, f, s, ʃ, tʃ/; còn lại đọc /d/.", "ea": "ea thường đọc /iː/; đọc /e/ trong bread, head, weather; /eɪ/ trong great, break.",
        "th": "th đọc /ð/ trong this, mother, weather và đọc /θ/ trong think, three, month.", "ch": "ch thường đọc /tʃ/; đọc /k/ trong school, chemist; đọc /ʃ/ trong machine, chef.",
        "a": "a có nhiều cách đọc: /eɪ/ (cake), /æ/ (bag), /ɑː/ (father), /ɔː/ (small), /ɒ/ (watch).", "i": "i thường đọc /aɪ/ khi từ tận cùng bằng e câm (ride) và đọc /ɪ/ trong sit, milk.",
        "u": "u thường đọc /ʌ/ (cup), /juː/ (music) hoặc /ʊ/ (put); busy đọc /ɪ/.", "o": "o đọc /ɒ/ (hot), /əʊ/ (home), /ʌ/ (mother) hoặc /uː/ (move).",
        "ou": "ou thường đọc /aʊ/ (house); đọc /ʌ/ (young), /uː/ (soup), /ʊ/ (would).", "ow": "ow đọc /aʊ/ (now) hoặc /əʊ/ (snow).", "oo": "oo thường đọc /uː/ (food); đọc /ʊ/ (book), /ʌ/ (blood), /ɔː/ (door).",
        "y": "y cuối từ một âm tiết đọc /aɪ/ (sky); cuối từ nhiều âm tiết đọc /i/ (happy).", "c": "c đọc /s/ trước e, i, y; các chỗ khác đọc /k/.", "g": "g thường đọc /dʒ/ trước e, i, y, nhưng đọc /ɡ/ trong girl, gift, tiger.",
        "e": "e có trọng âm thường đọc /e/; trong be-, re-, de- không nhấn đọc /ɪ/.", "s": "s thường đọc /s/, nhưng đọc /z/ trong music, visit, noisy và /ʃ/ trong sure, sugar."}

def ex(pattern):
    """"I {am/was} here // Here I am" → mọi cách viết; câu có dấu phẩy nhận cả bản thiếu phẩy."""
    out = []
    for alt in pattern.split("//"):
        slots = [[x] if i % 2 == 0 else x.split("/") for i, x in enumerate(re.split(r"\{([^{}]*)\}", alt.strip()))]
        out += [re.sub(r"\s+(?=[,.?!])", "", re.sub(r"\s+", " ", "".join(c))).strip() for c in itertools.product(*slots)]
    return list(dict.fromkeys(out + [x.replace(",", "") for x in out]))

def pos():
    if not bag: bag.extend([0, 1, 2, 3]); rng.shuffle(bag)
    return bag.pop()

def voc(w):
    e = IPA.get(w.lower())
    return [{"term": w.lower(), "meaningVi": e[1], "note": e[0]}] if e else []

def mcq(section, skill, prompt, right, wrongs, rule, why, reasons, vi, speak):
    assert len(wrongs) == 3 and len(reasons) == 3 and len({right.lower(), *map(str.lower, wrongs)}) == 4, prompt
    k = pos(); opts = list(wrongs); opts.insert(k, right)
    return {"section": section, "skill": skill, "type": "MCQ", "prompt": prompt, "options": opts, "correctIndex": k, "explanationVi": rule, "whyCorrect": why,
            "wrongOptions": [{"index": i, "why": w} for i, w in zip([i for i in range(4) if i != k], reasons)], "translationVi": vi, "speakEn": speak}

def text(section, skill, prompt, acc, rule, why, vi, speak, vocab=None):
    q = {"section": section, "skill": skill, "type": "TEXT", "prompt": prompt, "accepted": acc, "explanationVi": rule, "whyCorrect": why, "translationVi": vi, "speakEn": speak}
    return {**q, "vocabulary": vocab} if vocab else q

def cap(s): return s[0].upper() + s[1:]
def stop(s, q=False): return s if s[-1] in ".?!”" else s + ("?" if q else ".")
def cut(line, n):
    f = [x.strip() for x in line.split("|")]
    assert len(f) == n and all(f), (len(f), n, line)
    return f
def three(s):
    r = [cap(x.strip()) for x in s.split(";")]
    r = r * 3 if len(r) == 1 else r
    assert len(r) == 3, s
    return [stop(x) for x in r]

def M(line):
    p, a, b, c, d, rule, why, vi = cut(line, 8)
    if "___" in p:
        parts = a.split(" / ") if p.count("___") > 1 else [a]
        say = p
        for x in parts: say = say.replace("___", "" if x == "∅" else x, 1)
        say = re.sub(r"\s+", " ", say)
    else: say = f"{p} {stop(a)}"
    return mcq("Chọn đáp án đúng", "Language", p, a, [b, c, d], rule, f"Đáp án đúng là “{a}”: {say}", three(why), vi, say)

PRO = r"(I|you|he|she|it|we|they|there|that|who|what|where)"
def short(prompt, acc):
    """Dạng viết tắt của trợ động từ đứng đầu phần điền: He ___ → 's going, isn't going."""
    before = prompt.split("___")[0].rstrip()
    out = list(acc)
    for a in acc:
        for full, neg in (("is not", "isn't"), ("are not", "aren't"), ("was not", "wasn't"), ("were not", "weren't"), ("do not", "don't"), ("does not", "doesn't"), ("did not", "didn't"), ("will not", "won't"), ("have not", "haven't"), ("has not", "hasn't")):
            if a.startswith(full + " "): out.append(neg + a[len(full):])
            if a.startswith(neg + " "): out.append(full + a[len(neg):])
    if before and before[-1].isalpha():
        for a in list(out):
            for full, s, subj in (("is", "'s", r"\w+"), ("has", "'s", PRO), ("are", "'re", r"(you|we|they)"), ("am", "'m", "I"), ("will", "'ll", PRO), ("have", "'ve", r"(I|you|we|they)")):
                if a.startswith(full + " ") and re.search(rf"\b{subj}$", before, re.I) and not (full == "has" and not re.match(r"has (not |just |already |never )?\w+(ed|en|ne|t|n|e)\b", a)): out.append(s + a[len(full):])
    return list(dict.fromkeys(out))

def V(line):
    p, a, rule, vi = cut(line, 4)
    assert re.search(r"___ \([^)]+\)", p), p
    acc = ex(a); say = re.sub(r"___ \([^)]*\)", lambda _: acc[0], p)
    return text("Chia động từ", "Language", p, short(p, acc), rule, f"Câu hoàn chỉnh: {say}", vi, say)

def W(line):
    p, a, rule, vi = cut(line, 4)
    assert re.search(r"\([A-Z]+\)$", p) and "___" in p, p
    acc = ex(a); say = re.sub(r"\s*\([A-Z]+\)$", "", p).replace("___", acc[0])
    return text("Cấu tạo từ", "Language", p, acc, rule, f"Câu hoàn chỉnh: {say}", vi, say, voc(acc[0]))

def E(line):
    p, a, rule, vi = cut(line, 4)
    bad = re.search(r"\[(.+?)\]", p)[1]; acc = ex(a)
    plain = p.replace("[", "").replace("]", "")
    full = [p.replace(f"[{bad}]", x) for x in acc]
    more = [y for x, f in zip(acc, full) for y in chunks(plain, f, x) if len(y) < 190]
    return text("Tìm lỗi sai", "Language", p, list(dict.fromkeys(acc + more))[:200], rule, f"Sửa: {bad} → {acc[0]}. Câu đúng: {full[0]}", vi, full[0])

def P(line):
    p, a, rule, vi = cut(line, 4)
    acc = ex(a); say = cap(p.replace("___", acc[0]))
    return text("Giới từ", "Language", f"Điền một giới từ:\n{p}", acc, rule, f"Câu hoàn chỉnh: {say}", vi, say)

def Q(line):
    p, a, rule, vi = cut(line, 4)
    assert p.count("**") == 2, p
    acc = [stop(x, True) for x in variants(ex(a))]
    return text("Đặt câu hỏi", "Writing", f"Đặt câu hỏi cho phần gạch chân: {p}", acc, rule, f"Câu hỏi đúng: {acc[0]}", vi, f"{acc[0]} {p.replace('**', '')}")

def X(line):
    p, a, rule, vi = cut(line, 4)
    orig, start = [x.strip() for x in p.split("→")]
    acc = variants(ex(a)); assert start, p
    is_q = re.match(r"(How|What|Why|Who|Where|When|Which|Whose|Is|Are|Do|Does|Did|Can|Could|Shall|Will|Would)\b", start) and not start.startswith("What a") and not re.match(r"How \w+ (he|she|it|they)\b", acc[0]) and "!" not in acc[0]
    say = stop(f"{start} {acc[0]}", bool(is_q))
    return text("Viết lại câu", "Writing", f"{orig}\n→ {start} ___", [x for a in acc for x in (a, f"{start} {a}")][:200], rule, f"Câu hoàn chỉnh: {say}", vi, say)

def O(line):
    s, rule, vi = cut(line, 3)
    alts = [x.strip() for x in s.split("//")]
    is_q = alts[0].endswith("?")
    toks = re.sub(r"[,.?!]", "", alts[0]).split()
    if not re.match(r"I\b|I'|[A-Z][a-z]+(_|$)", toks[0]) or toks[0].split("_")[0] not in NAMES: toks[0] = toks[0][0].lower() + toks[0][1:] if not re.match(r"I\b", toks[0]) else toks[0]
    mix = toks[:]
    while len(mix) > 2 and any(a == b for a, b in zip(mix, toks)) and mix[:2] != toks[-2:]:
        rng.shuffle(mix)
        if sum(a == b for a, b in zip(mix, toks)) <= 1 and mix[0] != toks[0]: break
    acc = [stop(x, is_q) for x in variants(ex("//".join(alts).replace("_", " ")))]
    norm = lambda x: sorted(re.sub(r"[,.?!]", "", x.replace("_", " ")).lower().split())
    assert all(norm(x) == norm(alts[0]) for x in alts), s
    words = " / ".join(x.replace("_", " ") for x in mix)
    return text("Sắp xếp từ", "Writing", f"Sắp xếp các từ sau thành câu hoàn chỉnh:\n{words} ({'câu hỏi' if is_q else 'câu kể'})", acc, rule, f"Câu đúng: {acc[0]}", vi, acc[0])

def U(line):
    p, a, rule, vi = cut(line, 4)
    is_q = p.endswith("?")
    acc = [stop(x, is_q) for x in variants(ex(a))]
    return text("Viết câu theo gợi ý", "Writing", f"Dùng từ gợi ý viết thành câu hoàn chỉnh:\n{p}", acc, rule, f"Câu đúng: {acc[0]}", vi, acc[0])

NAMES = set("Lan Mai Nam Hoa Minh Linh Phong Tom Anna Peter Mary Jack Ben Lucy David Emma Viet Ha Hue Da Ms Mr Mrs Vietnam Quang Long Trang Hung Tuan Vy Khoa Duc An Binh Thu Nga Son Hai Dung Phuc Lam Tet Lang London English".split())

def split(p): return [re.sub(r"\s+", " ", x).strip() for x in p.strip().split("\n")if x.strip()]
def sentences(para): return re.split(r"(?<=[.!?”])\s+(?=[A-ZĐÀ-Ỹ“{(])", para)

def curl(s): return re.sub(r'"([^"]*)"', r"“\1”", s)

def C(en, vi):
    """{đúng/sai/sai/sai;quy tắc} hoặc điền tự do {=từ/từ;quy tắc}; bản dịch đánh dấu (1)…(5) ngay trước phần tương ứng."""
    en, vi = [curl(x) for x in split(en)], [curl(x) for x in split(vi)]
    assert len(en) == len(vi)
    items = [x.split(";", 1) for p in en for x in re.findall(r"\{(.+?)\}", p)]
    assert len(items) == 5, items
    free = items[0][0].startswith("=")
    opts = [x[0].lstrip("=").strip().split("/") for x in items]
    n = itertools.count(1)
    marked = [re.sub(r"\{.+?\}", lambda _: f"⟦{next(n)}⟧", p) for p in en]
    qs = []
    for i, (o, (_, rule)) in enumerate(zip(opts, items), 1):
        rule = stop(cap(rule.strip()))
        s = next(x for p in marked for x in sentences(p) if f"⟦{i}⟧" in x)
        v = [x for p in vi for x in sentences(p) if f"({i})" in x]
        assert len(v) == 1, (i, vi)
        v = re.sub(r"\s+", " ", re.sub(r"\(\d\)\s*", "", v[0]))
        prompt = f"Chỗ trống ({i}): " + re.sub(r"⟦(\d)⟧", lambda g: "___" if int(g[1]) == i else f"({g[1]}) …", s)
        say = cap(re.sub(r"⟦(\d)⟧", lambda g: opts[int(g[1]) - 1][0], s))
        why = f"Câu hoàn chỉnh: {say}"
        if free: qs.append(text("Điền từ vào đoạn văn", "Reading", prompt, o, rule, why, v, say))
        else: qs.append(mcq("Điền từ vào đoạn văn", "Reading", prompt, o[0], o[1:], rule, why, [f"“{x}” không hợp ở chỗ trống này. {rule}" for x in o[1:]], v, say))
    return ("Điền một từ vào đoạn văn" if free else "Đọc và chọn từ điền vào chỗ trống", qs, "\n\n".join(re.sub(r"⟦(\d)⟧", r"(\1) ___", p) for p in marked), "\n\n".join(vi))

def RQ(line):
    p, a, b, c, d, ev, vi = cut(line, 7)
    say = p.replace("___", a) if "___" in p else f"{p} {stop(a)}"
    return mcq("Đọc hiểu", "Reading", p, a, [b, c, d], "Tìm câu chứa thông tin trong bài rồi so với từng phương án.", f"Chi tiết trong bài: {stop(ev)}", [f"“{x.rstrip('.')}” không đúng với bài. Chi tiết cần xem: {stop(ev)}" for x in (b, c, d)], vi, say)

INS = {"M": ("LANGUAGE", "Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu."), "V": ("LANGUAGE", "Chia động từ", "Viết dạng đúng của động từ trong ngoặc."),
       "W": ("LANGUAGE", "Cấu tạo từ", "Viết dạng đúng của từ in hoa trong ngoặc để hoàn thành câu."), "E": ("LANGUAGE", "Tìm và sửa lỗi sai", "Mỗi câu có một từ hoặc cụm từ trong ngoặc vuông bị sai. Viết dạng đúng của phần đó."),
       "P": ("LANGUAGE", "Giới từ", "Điền một giới từ thích hợp vào chỗ trống."), "Q": ("WRITING", "Đặt câu hỏi", "Viết câu hỏi cho phần gạch chân. Viết cả câu, có thể bỏ dấu hỏi ở cuối."),
       "X": ("WRITING", "Viết lại câu", "Hoàn thành câu thứ hai sao cho nghĩa giống với câu đã cho. Chỉ cần viết phần còn thiếu."),
       "O": ("WRITING", "Sắp xếp câu", "Sắp xếp các từ thành câu hoàn chỉnh, dùng hết các từ. Cuối mỗi dòng có ghi câu kể hoặc câu hỏi."),
       "U": ("WRITING", "Viết câu theo gợi ý", "Viết câu hoàn chỉnh từ những từ gợi ý. Giữ thứ tự gợi ý, thêm từ và chia động từ khi cần.")}
FUN = dict(M=M, V=V, W=W, E=E, P=P, Q=Q, X=X, O=O, U=U)

def summary(qs):
    seen = dict.fromkeys(q["explanationVi"].rstrip(".") for q in qs)
    return "Điểm cần nhớ:\n" + "\n".join(f"• {x}." for x in seen)

def build(n):
    rng.seed(SEED + n); bag.clear()
    raw = (HERE / "sets" / f"{n}.txt").read_text(encoding="utf-8")
    sec = {k: v.strip() for k, v in re.findall(r"^#(\w+)\n(.*?)(?=^#|\Z)", raw, re.S | re.M)}
    rows = lambda k: [x for x in sec[k].split("\n") if x.strip()]
    s = SND["sets"][str(n)]
    def placed(ws): k = pos(); w = list(ws[1:]); w.insert(k, ws[0]); return w, k
    gs = []
    def add(part, title, ins, qs, summ, pe=None, pv=None): gs.append(group(part, f"Bài {len(gs) + 1}. {title}", ins, qs, summ, pe, pv))
    phon = [ph("Phát âm", *w, ans=k) for w, k in map(placed, s["phon"])]
    add("LANGUAGE", "Phát âm", "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại.", phon, "Điểm cần nhớ:\n" + "\n".join("• " + TIPS[k] for k in s["keys"]))
    if "stress" in s:
        add("LANGUAGE", "Trọng âm", "Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại.", [stress(*w, ans=k) for w, k in map(placed, s["stress"])],
            "Điểm cần nhớ:\n• Danh từ, tính từ hai âm tiết thường nhấn âm đầu; động từ hai âm tiết thường nhấn âm hai. Có ngoại lệ như hotel, visit, answer.\n• Từ tận cùng -tion, -ic, -ity, -graphy nhấn vào âm tiết ngay trước đuôi.")
    else:
        qs = [odd(*w, ans=k, topic=t, why=y) for (w, k), t, y in ((placed(o["words"]), o["topic"], o["why"]) for o in s["odd"])]
        add("LANGUAGE", "Tìm từ khác nhóm", "Chọn từ không cùng nhóm với các từ còn lại.", qs, "Các nhóm từ trong bài:\n" + "\n".join(f"• {cap(o['topic'])}." for o in s["odd"]))
    for k in KINDS:
        if k == "C":
            title, qs, en, vi = C(sec["C"], sec["CV"])
            add("READING", title, "Đọc đoạn văn, điền MỘT từ thích hợp vào mỗi chỗ trống." if "một từ" in title else "Đọc đoạn văn, chọn phương án đúng nhất cho mỗi chỗ trống.", qs, summary(qs), en, vi)
        elif k == "R":
            en, vi = split(curl(sec["R"])), split(curl(sec["RV"])); assert len(en) == len(vi), n
            qs = [RQ(x) for x in rows("RQ")]
            add("READING", "Đọc hiểu", "Đọc đoạn văn và chọn đáp án đúng nhất cho mỗi câu hỏi.", qs, "Các chi tiết trả lời câu hỏi:\n" + "\n".join("• " + q["whyCorrect"].split(": ", 1)[1] for q in qs), "\n\n".join(en), "\n\n".join(vi))
        elif k in sec:
            part, title, ins = INS[k]
            qs = [FUN[k](curl(x)) for x in rows(k)]
            add(part, title, ins, qs, summary(qs))
    size = [len(g["questions"]) for g in gs]
    assert size == [5, 5, 10] + [5] * 8, (n, size)
    d = {"code": f"HSG{GRADE}-BD{n:02d}", "title": f"Bộ đề {n} – Học sinh giỏi Tiếng Anh {GRADE}", "grade": GRADE, "difficulty": "VAN_DUNG", "durationMinutes": 75,
         "sourceNote": f"Biên soạn theo dạng bài của các bộ đề ôn luyện HSG Tiếng Anh do giáo viên cung cấp, chọn kiến thức vừa sức lớp {GRADE}. Câu chữ, ngữ cảnh và bài đọc được viết mới.", "groups": gs}
    (HERE.parent / f"{d['code']}.json").write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

def main():
    for n in [int(x) for x in sys.argv[1:]] or [int(p.stem) for p in sorted((HERE / "sets").glob("*.txt"))]:
        try: build(n); print(n, "ok", end="; ")
        except (AssertionError, KeyError, StopIteration, ValueError) as e: print(f"\n!! {n}: {type(e).__name__} {str(e)[:400]}")
    print()

if __name__ == "__main__": main()
