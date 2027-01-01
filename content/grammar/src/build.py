"""Ráp học liệu ngữ pháp: gradeN-source.json (tài liệu gốc) + gradeN-*.txt (phần biên soạn thêm) -> ../gradeN.json
Chạy: python3 -I content/grammar/src/build.py 6|7|8|9   |  Định dạng file .txt: xem ../README.md"""
import json, pathlib, random, re, sys
from collections import Counter
HERE = pathlib.Path(__file__).resolve().parent
G = int(sys.argv[1])
src = {t["order"]: t for t in json.loads((HERE / f"grade{G}-source.json").read_text("utf-8"))["topics"]}
# Chuyên đề tự soạn, không có trong tài liệu gốc (số tiếp theo sau tài liệu gốc).
extra = HERE / f"grade{G}-them.json"
if extra.exists():
    for t in json.loads(extra.read_text("utf-8"))["topics"]:
        if t["order"] in src: sys.exit(f"{extra.name}: trùng số {t['order']}")
        src[t["order"]] = t
LEVEL = {"R": "recognition", "U": "understanding", "A": "application"}
plain = lambda s: s.replace("*", "")
split = lambda s, sep="::": [x.strip() for x in re.split(rf"\s{re.escape(sep)}\s", s)]
blocks, cur = {}, None
for f in sorted(HERE.glob(f"grade{G}-*.txt")):
    for ln, line in enumerate(f.read_text("utf-8").splitlines(), 1):
        if not line.strip(): continue
        if line.startswith("# "):
            cur = blocks.setdefault(line[2:].strip(), []); continue
        head, _, rest = line.partition(" ")
        cur.append((head, rest.strip(), f"{f.name}:{ln}"))

def need(c, where, msg):
    if not c: sys.exit(f"{where}: {msg}")

def parse_map(r, w):
    p = split(r); need(len(p) == 2, w, "M sai dạng")
    out = []
    for x in split(p[1], "|"):
        a = split(x, "=>"); need(len(a) == 3, w, x); out.append(dict(when=a[0], use=a[1], example=a[2]))
    return dict(title=p[0], branches=out)

def parse_choice(qid, level, prompt, opts, explain, w):
    """opts: '*đúng | sai ~ lý do | ...'"""
    q = dict(id=qid, level=level, prompt=prompt, options=[], answer="", explain=explain, why={})
    o = split(opts, "|"); need(len(o) == 4, w, "cần 4 lựa chọn")
    for k, x in zip("ABCD", o):
        if x[0] == "*": need(not q["answer"], w, "hai đáp án"); q["answer"] = k; q["options"].append(dict(id=k, text=x[1:]))
        else:
            a = split(x, "~"); need(len(a) == 2, w, x); q["options"].append(dict(id=k, text=a[0])); q["why"][k] = a[1]
    need(q["answer"] and len({x["text"] for x in q["options"]}) == 4, w, "đáp án/lựa chọn lỗi")
    return q

# Công thức, biểu đồ, bài giải mẫu của các chuyên đề về thì (không bắt buộc với chuyên đề khác).
vf = HERE / f"grade{G}-cong-thuc.json"
visuals = json.loads(vf.read_text("utf-8")) if vf.exists() else {}
need(set(visuals) <= {str(n) for n in src}, vf.name, "có số chuyên đề không tồn tại")
def visual(n):
    v, w = visuals[str(n)], f"cong-thuc {n}"
    def row(r):
        need(len(r) == 4, w, "hàng công thức cần 4 phần")
        tiles = [dict(zip(("kind", "text"), x.split(":", 1))) for x in split(r[1], "|")]
        need(all(x["kind"] in set("sxvnawoq") and x["text"] for x in tiles), w, r[1])
        return dict(sign=r[0], tiles=tiles, example=r[2], note=r[3])
    out = dict(key=v["key"], chart=v["chart"], groups=[dict(title=g["title"], rows=[row(r) for r in g["rows"]]) for g in v["groups"]])
    if "cases" in v: out["cases"] = dict(title=v["cases"]["title"], left=v["cases"]["left"], rows=[dict(zip(("result", "when", "example"), r)) for r in v["cases"]["rows"]], **({"note": v["cases"]["note"]} if "note" in v["cases"] else {}))
    out["solved"] = dict(problem=v["solved"]["problem"], answer=v["solved"]["answer"], steps=[dict(zip(("ask", "do"), x)) for x in v["solved"]["steps"]])
    return out, v.get("replaces", []) + ([v["cases"]["title"]] if "cases" in v else [])

def marked_examples(s, r, w):
    """Mã B: đánh dấu phần cần chú ý trong từng ví dụ gốc."""
    marks, out = split(r, "|"), []; need(len(marks) == len(s["bilingual_examples"]), w, "B cần đủ phần cho mỗi ví dụ gốc")
    for x, m in zip(s["bilingual_examples"], marks):
        en, _, tail = x["en"].partition(" → ") if " → " in x["en"] else ("", "", x["en"])
        for k in re.split(r"\s*;\s*", m): need(tail.count(k) >= 1, w, f"“{tail}” không có “{k}”"); tail = tail.replace(k, f"*{k}*", 1)
        out.append(dict(en=f"{en} → {tail}" if en else tail, vi=x["vi"]))
    return out

def combine(key, c):
    t = {k: c[k] for k in ("id", "slug", "titleVi", "titleEn", "core", "units", "goal")} | dict(theory=[], formulas=[], examples=[], words=[], errors=[], questions=[])
    for n, take in c["from"].items():
        s = build(int(n))
        for k in ("formulas", "examples", "errors", "words"): t[k] += [s[k][i - 1] for i in take[k]]
        t["questions"] += [q for q in s["questions"] if take["questions"] == "all" or q["id"].split("-")[-1] in take["questions"]]
    k = 0
    for h, r, w in blocks[key]:
        p = split(r)
        if h == "M": t["map"] = parse_map(r, w)
        elif h == "T": t["theory"].append(dict(title=p[0], items=split(p[1], "|")))
        elif h == "F": t["formulas"].append(dict(pattern=p[0], use=p[1], example=p[2]))
        elif h == "B": t["examples"] += marked_examples(s, r, w)
        elif h == "V": t["examples"].append(dict(en=p[0], vi=p[1]))
        elif h == "K": t["words"] += [dict(zip(("word", "ipa"), re.fullmatch(r"(.+?) (/.+/)", x).groups())) for x in split(r, ";")]
        elif h == "E": a = split(p[0], "->"); t["errors"].append(dict(wrong=a[0], right=a[1], why=p[1]))
        elif h[0] == "C": k += 1; need(len(p) == 3, w, "C"); t["questions"].append(parse_choice(f"{c['id']}-c{k}", LEVEL[h[1]], *p, w))
        else: k += 1; need(len(p) == 3, w, h); t["questions"].append(dict(id=f"{c['id']}-c{k}", level=LEVEL[h], prompt=p[0], accept=split(p[1], "||"), explain=p[2]))
    order = list(LEVEL.values())
    t["questions"].sort(key=lambda q: (order.index(q["level"]), "accept" in q))
    return t

def review(key):
    out = []
    for i, (h, r, w) in enumerate(blocks[key], 1):
        p = split(r); need(len(p) == 4 and p[0] in slugs, w, "câu ôn tập sai dạng hoặc sai chuyên đề")
        q = parse_choice(f"g{G}-{key}-{i}", "review", *p[1:], w) if h == "C" else dict(id=f"g{G}-{key}-{i}", level="review", prompt=p[1], accept=split(p[2], "||") if G == 6 else shown(p[1], split(p[2], "||")), explain=p[3])
        out.append(q | dict(topic=p[0]))
    return out

def build(n):
    s = src[n]
    t = dict(id=s["id"], slug=s["slug"], titleVi=s["title_vi"], titleEn=s["title_en"], core=s["scope"] == "core", units=s["unit_refs"],
             goal=s["learning_objectives_vi"][0], theory=[dict(title=x["heading_vi"], items=[x["content_vi"]]) for x in s["theory"]],
             formulas=[], examples=[], words=[], errors=[dict(wrong=x["incorrect"], right=x["correct"], why=x["explanation_vi"]) for x in s["common_errors"]], questions=[])
    qs = {e["order"]: dict(id=e["id"], level=e["level"], prompt=e["prompt"], options=[dict(id=o["id"], text=o["text"]) for o in e["options"]],
                           answer=e["correct_option_id"], explain=e["explanation_vi"], why={}) for e in s["exercises"]}
    typed = []
    for h, r, w in blocks[str(n)]:
        p = split(r)
        if h == "M": t["map"] = parse_map(r, w)
        elif h == "T": t["theory"].append(dict(title=p[0], items=split(p[1], "|")))
        elif h[0] == "O": t["theory"][int(h[1:]) - 1] = dict(title=p[0], items=split(p[1], "|"))
        elif h[0] == "D": t["errors"][int(h[1:]) - 1]["why"] = r
        elif h == "F": need(len(p) == 3, w, "F cần 3 phần"); t["formulas"].append(dict(pattern=p[0], use=p[1], example=p[2]))
        elif h == "V": need(len(p) in (2, 3), w, "V cần 2-3 phần"); t["examples"].append(dict(en=p[0], vi=p[1], **(dict(say=p[2]) if len(p) == 3 else {})))
        elif h == "K":
            for x in split(r, ";"):
                m = re.fullmatch(r"(.+?) (/.+/)", x); need(m, w, x); t["words"].append(dict(word=m[1], ipa=m[2]))
        elif h == "E":
            a = split(p[0], "->"); need(len(a) == 2 and len(p) == 2, w, "E sai dạng"); t["errors"].append(dict(wrong=a[0], right=a[1], why=p[1]))
        elif h[0] == "W":
            for x in split(r, "|"): qs[int(h[1:])]["why"][x[0]] = x[2:].strip()
        elif h[0] == "X":
            q, f = h[1:].split("."); q = qs[int(q)]
            if f == "prompt": q["prompt"] = r
            elif f == "explanation": q["explain"] = r
            else: next(o for o in q["options"] if o["id"] == f)["text"] = r
        elif h in LEVEL:
            need(len(p) == 3, w, "câu tự điền cần 3 phần")
            a = split(p[1], "||"); typed.append(dict(id=f"{s['id']}-t{len(typed)+1}", level=LEVEL[h], prompt=p[0], accept=a, explain=p[2]))
        else: sys.exit(f"{w}: không hiểu {h}")
    w = s["id"]
    need(len(t["formulas"]) == len(s["formulas"]), w, "thiếu công thức"); need(len(t["examples"]) == 8, w, "cần 8 ví dụ")
    for a, b in zip(s["bilingual_examples"], t["examples"]): need(plain(b["en"]) == a["en"] and b["vi"] == a["vi"], w, f"ví dụ gốc lệch: {b['en']}")
    need(len(t["errors"]) == 6, w, "cần 6 lỗi sai"); need([x["level"] for x in typed] == list(LEVEL.values()), w, "cần 3 câu tự điền")
    for q in qs.values():
        ids = {o["id"] for o in q["options"]}
        need(set(q["why"]) == ids - {q["answer"]}, q["id"], "thiếu/thừa lý do sai"); need(len({o["text"] for o in q["options"]}) == 4, q["id"], "trùng lựa chọn")
    for l in LEVEL.values(): t["questions"] += [q for q in qs.values() if q["level"] == l] + [q for q in typed if q["level"] == l]
    if str(n) in visuals:
        t["visual"], gone = visual(n)
        # Mục lý thuyết đã chuyển thành bảng, biểu đồ thì bỏ để không nói hai lần.
        need(set(gone) <= {x["title"] for x in t["theory"]}, w, f"không thấy mục lý thuyết {gone}")
        t["theory"] = [x for x in t["theory"] if x["title"] not in gone]
    return t

LEAD_R = ("Chọn phương án điền vào chỗ trống.",)
LEAD_U = ("Chọn câu sửa đúng, giữ ý định diễn đạt.", "Chọn cách sửa đúng, giữ nguyên ý định diễn đạt.")
LEAD_A = ("Chọn câu hoàn chỉnh từ các cụm từ gợi ý: ", "Chọn câu hoàn chỉnh phù hợp với các cụm từ gợi ý: ")
def strip_lead(s, leads):
    for x in leads: s = s.removeprefix(x)
    return s

def bank_prompt(q, hint, wrong="Câu này sai"):
    """Đề mẫu trong tài liệu lớp 7, 8 gồm 2 dòng: lời dẫn (có thể kèm gợi ý nghĩa) và câu cần làm. Câu tường thuật có thêm dòng đầu là lời nói gốc."""
    *quote, a, b = q["prompt"].split("\n")
    if q["level"] == "recognition": extra, text = strip_lead(a, LEAD_R), b
    elif q["level"] == "understanding":
        extra = strip_lead(a, LEAD_U)
        text = f"{wrong}: “{b.removeprefix('Câu cần sửa: ')}” Chọn câu đã sửa đúng."
    elif quote: extra, text = "", "Chọn câu tường thuật đúng."
    else:
        extra, sit = "", a.removeprefix("Tình huống: ").rstrip(".")
        text = f"{sit}. Chọn câu đúng, dùng các từ: {strip_lead(b, LEAD_A)}"
    if quote: extra, text = "", f"{quote[0]} {'→ ' if q['level'] == 'recognition' else ''}{text}"
    if re.search(r"\b[ap]\.m$", text): text += "."
    extra = " ".join(x for x in (extra.strip().rstrip("."), hint) if x)
    return text + (f" ({extra})" if extra else "")

TERMS = {"clause": "mệnh đề", "Adj/Adv": "tính từ/trạng từ", "Adj": "tính từ", "N": "danh từ", "adj": "tính từ", "adv": "trạng từ", "pronoun": "đại từ", "Wh": "Từ hỏi", "distance": "khoảng cách", "place": "nơi chốn"}
def vi_terms(s): return re.sub(r"\b(" + "|".join(sorted(TERMS, key=len, reverse=True)) + r")\b", lambda m: TERMS[m[1]], s)
def tidy(s): return re.sub(r"(\b[ap]\.m\.)\.", r"\1", re.sub(r" +([.,?!])", r"\1", re.sub(r"  +", " ", s))).strip()

# Tài liệu lớp 7 soạn theo mẫu, nhiều câu na ná nhau: mỗi mức chỉ dùng 10 trong 20 câu, 2 câu khác nhau nhất cho mỗi kĩ năng. Sửa danh sách ở đây.
chosen_file = HERE / f"grade{G}-chon.json"
CHOSEN = json.loads(chosen_file.read_text("utf-8")) if chosen_file.exists() else {}

# Lớp 9: câu hỏi viết mới trong grade9-cau-*.txt. Trong { } phần đúng đứng đầu, ba phần sai theo sau; mẫu hay lặp viết gọn như dưới đây.
SETS = {"since": "since|for|yet|ever", "for": "for|since|yet|ever", "yet": "yet|for|just|never",
        "who": "who|which|whose|where", "which": "which|who|whose|whom", "whose": "whose|who|which|whom", "whom": "whom|who|that|whose",
        ",who": "who|that|which|whom", ",which": "which|that|who|whom", ",whose": "whose|who|which|that",
        "because": "because|because of|despite|in spite of", "Because": "Because|Because of|Despite|In spite of", "becauseof": "because of|because|because to|so",
        "so": "so|because of|such|despite", "sothat": "so|such|too|very", "although": "although|despite|in spite of|because of", "Although": "Although|Despite|In spite of|Because of",
        "despite": "despite|although|despite of|even though", "Despite": "Despite|Although|Despite of|Even though",
        "inspite": "in spite of|in spite|in spite to|despite of", "InSpite": "In spite of|In spite|In spite to|Despite of", "However": "However|Although|Because|Despite"}
MACROS = {"to": "to {0}|{1}|{0}|to {1}", "ing": "{0}|to {1}|{1}|to {0}", "wh": "{0} to {1}|{0} {1}|{0} to {2}|{0} {2}", "md": "{0} {1}|{0} to {1}|{0} {2}|{0} {3}",
          "comp": "{0}|{1}|more {0}|{2}", "gg": "{0} and {0}|{1} and {1}|more {0}|{2} and {2}", "mm": "more and more {0}|{0} and {0}|most and most {0}|more {0} and most {0}",
          "was": "was {0}|were {0}|is {0}|was {1}", "were": "were {0}|was {0}|are {0}|were {1}", "has": "has {0}|have {0}|has {1}|has {2}", "have": "have {0}|has {0}|have {1}|have {2}",
          "had": "had {0}|had {1}|had {2}|did {0}", "for": "to {0}|for {0}|for to {0}|to {1}"}
def slots(s):
    m = re.fullmatch(r"(\w+):(.+)", s)
    if s[0] == "=": s = SETS[s[1:]]
    elif m: s = MACROS[m[1]].format(*m[2].split(","))
    return s.split("|")

def new_questions(topic_id, blocks_):
    """Mỗi kĩ năng (@ tên :: giải thích) có 9 câu theo thứ tự: 2 nhận biết, 2 thông hiểu, 2 vận dụng, 3 kiểm tra (mỗi mức một câu)."""
    skills = []
    for h, r, w in blocks_:
        if h == "@": skills.append((split(r)[1], []))
        elif h == "q": skills[-1][1].append((r, w))
    need(len(skills) == 5, topic_id, "cần 5 kĩ năng")
    out, plan = [], [("recognition", 0), ("recognition", 1), ("understanding", 2), ("understanding", 3), ("application", 4), ("application", 5), ("recognition", 6), ("understanding", 7), ("application", 8)]
    count, keys = {"q": 0, "m": 0}, {}
    for part, size in (("recognition", 10), ("understanding", 10), ("application", 10), ("test", 15)):  # vị trí đáp án rải đều trong từng phần, thứ tự ngẫu nhiên nhưng cố định
        rng = random.Random(f"{topic_id}-{part}"); letters = rng.sample(range(4), 4); keys[part] = [letters[i % 4] for i in range(size)]; rng.shuffle(keys[part])
    for i, (level, k) in sorted(enumerate(plan), key=lambda x: (x[0] > 5, x[0])):
        for si, (explain, qs) in enumerate(skills):
            need(len(qs) == 9, topic_id, f"kĩ năng {si + 1} cần 9 câu"); r, w = qs[k]
            said, _, body = r.rpartition(" >> "); vi, _, body = body.rpartition(" => ")
            m = re.fullmatch(r"([^{]*)\{([^}]*)\}(.*)", body); need(m, w, "thiếu { }"); need(bool(vi or said) or level != "application", w, "câu vận dụng cần tình huống")
            parts = slots(m[2]); need(len(set(parts)) == 4, w, "cần 4 lựa chọn khác nhau")
            whole = [tidy(f"{m[1]}{x}{m[3]}") for x in parts]
            kind = "m" if k > 5 else "q"; count[kind] += 1; n = count[kind]
            if level == "recognition": prompt, texts = tidy(f"{m[1]}_____{m[3]}"), parts
            elif level == "understanding": prompt, texts = f"Câu này sai: “{whole[1 + (n + k) % 3]}” Chọn câu đã sửa đúng.", whole
            else: prompt, texts = f"Chọn câu đúng nghĩa: “{vi}”" if vi else "Chọn câu tường thuật đúng.", whole
            if said: prompt = f"{said} {'→ ' if level == 'recognition' else ''}{prompt}"
            pos = keys[level if k < 6 else 'test'].pop()
            order = [1, 2, 3]; order = order[n % 3:] + order[:n % 3]; order.insert(pos, 0)
            out.append(dict(id=f"{topic_id}-{kind}{n:02d}", level="test" if kind == "m" else level, prompt=prompt,
                            options=[dict(id="ABCD"[j], text=texts[o]) for j, o in enumerate(order)], answer="ABCD"[pos], explain=explain, **(dict(of=level) if kind == "m" else {})))
    return out

NAMES = "Lan Mai Hoa Nam Tom Tuan Minh Linh Vy Phong Ben Hue Hanoi Vietnam English Dad Mum".split()
def shown(prompt, accept):
    """Đáp án đầu tiên là câu hiện cho học sinh xem: viết hoa tên riêng, I và đầu câu (khi chấm không phân biệt hoa thường)."""
    a = re.sub(r"\bi\b", "I", accept[0]); a = re.sub(r"\bsa pa\b", "Sa Pa", a)
    for x in NAMES: a = re.sub(rf"\b{x.lower()}\b", x, a)
    if re.search(r"(^|[→:.?!] )_____", prompt) and not re.search(r"^Điền .*(ngăn bằng|dấu x)", prompt): a = a[0].upper() + a[1:]
    return [a, *accept[1:]]

def build_bank(n):
    """Tài liệu dạng ngân hàng câu (lớp 7): mỗi mức 20 câu theo 5 kĩ năng -> chọn 10 câu, thêm 1 câu tự điền; bài kiểm tra 15 câu giữ nguyên."""
    s = src[n]
    t = dict(id=s["id"], slug=s["slug"], titleVi=s["title_vi"], titleEn=s["title_en"], core=s["scope"] == "core", units=s["unit_refs"],
             goal=" ".join(s["learning_objectives_vi"]), theory=[dict(title=x["heading_vi"], items=[x["content_vi"]]) for x in s["theory"]],
             formulas=[], examples=[], words=[], errors=[dict(wrong=x["incorrect"], right=x["correct"], why=x["explanation_vi"]) for x in s["common_errors"]], questions=[])
    raw = {}
    fresh = new_questions(s["id"], blocks[str(n)]) if "exercises" not in s else []
    for part, q in [] if fresh else [("", q) for q in s["exercises"]] + [("test", q) for q in s["mastery_test"]["questions"]]:
        raw[q["id"].split("-")[-1]] = dict(id=q["id"], level=q["level"], test=part, skill=q["skill"], prompt=q["prompt"], options=[dict(o) for o in q["options"]], answer=q["correct_option_id"])
    # Câu sửa lỗi: câu sai trong đề cũng là một lựa chọn, sửa lựa chọn thì đề đổi theo
    bad = {k: next(o for o in q["options"] if tidy(o["text"]) == tidy(q["prompt"].split("Câu cần sửa: ")[1])) for k, q in raw.items() if q["level"] == "understanding"}
    signals, rule, hint, lead, typed, patches = [], {}, {}, {}, [], []
    skills = {q["skill"] for q in raw.values()}
    for h, r, w in blocks[str(n)]:
        p = split(r)
        if h == "M": t["map"] = parse_map(r, w)
        elif h in "@q": continue
        elif h == "S": signals = split(r, "|")
        elif h == "T": t["theory"].append(dict(title=p[0], items=split(p[1], "|")))
        elif h[0] == "O": t["theory"][int(h[1:]) - 1] = dict(title=p[0], items=split(p[1], "|"))
        elif h[0] == "D": t["errors"][int(h[1:]) - 1]["why"] = r
        elif h[0] == "Z": a = split(p[0], "->"); t["errors"][int(h[1:]) - 1] = dict(wrong=a[0], right=a[1], why=p[1])
        elif h == "F":
            i = len(t["formulas"]); f = s["formulas"][i]
            need(len(p) in (1, 3), w, "F cần 1 hoặc 3 phần")
            t["formulas"].append(dict(pattern=p[0], use=p[1], example=p[2]) if len(p) == 3 else dict(pattern=vi_terms(f["pattern"]), use=f["meaning_vi"].replace("Nghi vấn", "Câu hỏi"), example=p[0]))
        elif h == "B": t["examples"] += marked_examples(s, r, w)
        elif h == "N": t["examples"][int(p[0]) - 1]["vi"] = p[1]
        elif h == "V": t["examples"].append(dict(en=p[0], vi=p[1], **(dict(say=p[2]) if len(p) == 3 else {})))
        elif h == "K": t["words"] += [dict(zip(("word", "ipa"), re.fullmatch(r"(.+?) (/.+/)", x).groups())) for x in split(r, ";")]
        elif h == "E": a = split(p[0], "->"); need(len(a) == 2 and len(p) == 2, w, "E sai dạng"); t["errors"].append(dict(wrong=a[0], right=a[1], why=p[1]))
        elif h == "L": need(p[0] in skills, w, f"không có kĩ năng {p[0]}"); rule[p[0]] = p[1]
        elif h == "H": need(p[0] in skills, w, f"không có kĩ năng {p[0]}"); hint[p[0]] = p[1]
        elif h == "Y": need(p[0] in skills, w, f"không có kĩ năng {p[0]}"); lead[p[0]] = p[1]
        elif h == "P":
            q, new = r.split(".prompt ", 1); q = raw[q]; q["prompt"] = q["prompt"].rsplit("\n", 1)[0] + "\n" + new
        elif h == "G":
            m = re.fullmatch(r"(.+?) ::\s+(.*?) =>\s*(.*?)\s*::\s+(.+)", r); need(m and (m[1] in skills or m[1] == "@"), w, "G sai dạng hoặc sai kĩ năng")
            patches.append((m[1], m[2].strip(), m[3], m[4].replace("@opt", "").split(), "@opt" in m[4], w))
        elif h in LEVEL: need(len(p) == 3, w, "câu tự điền cần 3 phần"); typed.append(dict(id=f"{s['id']}-t{len(typed)+1}", level=LEVEL[h], prompt=p[0], accept=shown(p[0], split(p[1], "||")), explain=p[2]))
        else: sys.exit(f"{w}: không hiểu {h}")
    for skill, old, new, ids, only_options, w in patches:
        rx = re.compile(old[1:]) if old[0] == "~" else re.compile(f"^{re.escape(old[1:])}$") if old[0] == "^" else re.compile((r"(?<!\w)" if re.match(r"\w", old) else "") + re.escape(old) + (r"(?!\w)" if re.search(r"\w$", old) else "")); hits = 0
        for k, q in raw.items():
            if skill not in ("@", q["skill"]) or (ids != ["*"] and k not in ids): continue
            here = 0
            if not only_options: q["prompt"], c = rx.subn(new if old[0] == "~" else lambda _: new, q["prompt"]); here += c
            for o in q["options"]:
                if only_options and o["id"] == q["answer"]: continue
                o["text"], c = rx.subn(new if old[0] == "~" else lambda _: new, o["text"]); here += c
            hits += here; need(here or ids == ["*"], w, f"{k} không có “{old}”")
        need(hits, w, f"không thay được “{old}”")
    need(set(rule) == skills, s["id"], f"thiếu giải thích kĩ năng {skills - set(rule)}")
    for k, o in bad.items(): raw[k]["prompt"] = raw[k]["prompt"].split("Câu cần sửa: ")[0] + "Câu cần sửa: " + o["text"]
    for q in raw.values():
        for o in q["options"]: o["text"] = tidy(o["text"])
        if G == 8 and n == 11:  # "The Birds have wings" -> "The birds have wings"
            q["prompt"] = re.sub(r"(_{3,} |“(?:The|An|A) )([A-Z])(?=[a-z]+s )", lambda m: m[1] + m[2].lower(), q["prompt"].replace("sửa: A ", "sửa: “A ")).replace("sửa: “A ", "sửa: A ")
            for o in q["options"]: o["text"] = re.sub(r"^((?:The|An|A) )([A-Z])", lambda m: m[1] + m[2].lower(), o["text"])
        need(len({o["text"] for o in q["options"]}) == 4, q["id"], "trùng lựa chọn")
        q["prompt"] = tidy(re.sub(r" *\n", "\n", q["prompt"])); q["prompt"] = bank_prompt(q, hint.get(q["skill"], ""), lead.get(q["skill"], "Câu này sai"))
        q["explain"] = rule[q["skill"]]
    clean = lambda q, **k: dict(id=q["id"], level=q["level"], prompt=q["prompt"], options=q["options"], answer=q["answer"], explain=q["explain"]) | k
    w = s["id"]
    if signals: t["theory"].append(dict(title="Dấu hiệu nhận biết", items=signals))
    need(len(t["formulas"]) == len(s["formulas"]), w, "thiếu công thức"); need(len(t["examples"]) == 8, w, "cần 8 ví dụ")
    for a, b in zip(s["bilingual_examples"], t["examples"]):
        if plain(b["en"]) != a["en"] or b["vi"] != a["vi"]: print(w, "ví dụ khác bản gốc:", a, b)
    need(len(t["errors"]) == 6, w, "cần 6 lỗi sai"); need([x["level"] for x in typed] == list(LEVEL.values()), w, "cần 3 câu tự điền")
    if fresh:
        for l in LEVEL.values(): t["questions"] += [q for q in fresh if q["level"] == l] + [q for q in typed if q["level"] == l]
        t["questions"] += [q for q in fresh if q["level"] == "test"]
    pick = [raw[k] for k in CHOSEN.get(str(n), [])]
    for l in [] if fresh else LEVEL.values():
        qs = [q for q in pick if q["level"] == l]; need(sorted(Counter(q["skill"] for q in qs).values()) == [2] * 5, w, f"{l}: cần 2 câu cho mỗi kĩ năng")
        t["questions"] += [clean(q) for q in qs] + [q for q in typed if q["level"] == l]
    t["questions"] += [clean(q, level="test", of=q["level"]) for q in raw.values() if q["test"]]
    if str(n) in visuals:
        t["visual"], gone = visual(n)
        need(set(gone) <= {x["title"] for x in t["theory"]} | {t["visual"]["cases"]["title"] if "cases" in t["visual"] else ""}, w, f"không thấy mục lý thuyết {gone}")
        t["theory"] = [x for x in t["theory"] if x["title"] not in gone]
    return t

# Thứ tự học và chia chặng: chỉ cần sửa file này để đổi thứ tự, gộp hay tách chuyên đề.
path = json.loads((HERE / f"grade{G}-path.json").read_text("utf-8"))
one = build if G == 6 else build_bank
make = lambda n: one(n) if isinstance(n, int) else combine(n, path["combined"][n])
stages, topics, slugs = [], [], set()
for st in path["stages"]:
    ts = [make(n) for n in st["topics"]]; topics += ts; slugs |= {t["slug"] for t in ts}
    for t in ts: need("map" in t, t["slug"], "thiếu sơ đồ")
    stages.append(dict(title=st["title"], note=st["note"], topics=[t["slug"] for t in ts], review=dict(slug=st["review"], questions=review(st["review"]))))
out = dict(grade=G, stages=stages, topics=topics)
(HERE.parent / f"grade{G}.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", "utf-8")
print(len(topics), "chuyên đề,", sum(len(t["questions"]) for t in topics), "câu;", sum(len(s["review"]["questions"]) for s in stages), "câu ôn tập")
