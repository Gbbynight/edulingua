"""Ráp học liệu ngữ pháp: gradeN-source.json (tài liệu gốc) + gradeN-*.txt (phần biên soạn thêm) -> ../gradeN.json
Chạy: python3 -I content/grammar/src/build.py 6|7   |  Định dạng file .txt: xem ../README.md"""
import json, pathlib, re, sys
from collections import Counter
HERE = pathlib.Path(__file__).resolve().parent
G = int(sys.argv[1])
src = {t["order"]: t for t in json.loads((HERE / f"grade{G}-source.json").read_text("utf-8"))["topics"]}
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
        q = parse_choice(f"g{G}-{key}-{i}", "review", *p[1:], w) if h == "C" else dict(id=f"g{G}-{key}-{i}", level="review", prompt=p[1], accept=split(p[2], "||"), explain=p[3])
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

def bank_prompt(q, hint, wrong="Câu này sai"):
    """Đề mẫu trong tài liệu lớp 7 gồm 2 dòng: lời dẫn (có thể kèm gợi ý nghĩa) và câu cần làm."""
    a, b = q["prompt"].split("\n")
    if q["level"] == "recognition": extra, text = a.removeprefix("Chọn phương án điền vào chỗ trống."), b
    elif q["level"] == "understanding":
        extra = a.removeprefix("Chọn câu sửa đúng, giữ ý định diễn đạt.")
        text = f"{wrong}: “{b.removeprefix('Câu cần sửa: ')}” Chọn câu đã sửa đúng."
    else:
        extra, sit = "", a.removeprefix("Tình huống: ").rstrip(".")
        text = f"{sit}. Chọn câu đúng, dùng các từ: {b.removeprefix('Chọn câu hoàn chỉnh từ các cụm từ gợi ý: ')}"
    if re.search(r"\b[ap]\.m$", text): text += "."
    extra = " ".join(x for x in (extra.strip().rstrip("."), hint) if x)
    return text + (f" ({extra})" if extra else "")

TERMS = {"N": "danh từ", "adj": "tính từ", "adv": "trạng từ", "pronoun": "đại từ", "Wh": "Từ hỏi", "distance": "khoảng cách", "place": "nơi chốn"}
def vi_terms(s): return re.sub(r"\b(" + "|".join(TERMS) + r")\b", lambda m: TERMS[m[1]], s)
def tidy(s): return re.sub(r" +([.,?!])", r"\1", re.sub(r"  +", " ", s)).strip()

# Tài liệu lớp 7 soạn theo mẫu, nhiều câu na ná nhau: mỗi mức chỉ dùng 10 trong 20 câu, 2 câu khác nhau nhất cho mỗi kĩ năng. Sửa danh sách ở đây.
CHOSEN = json.loads((HERE / f"grade{G}-chon.json").read_text("utf-8")) if G > 6 else {}

def build_bank(n):
    """Tài liệu dạng ngân hàng câu (lớp 7): mỗi mức 20 câu theo 5 kĩ năng -> chọn 10 câu, thêm 1 câu tự điền; bài kiểm tra 15 câu giữ nguyên."""
    s = src[n]
    t = dict(id=s["id"], slug=s["slug"], titleVi=s["title_vi"], titleEn=s["title_en"], core=s["scope"] == "core", units=s["unit_refs"],
             goal=" ".join(s["learning_objectives_vi"]), theory=[dict(title=x["heading_vi"], items=[x["content_vi"]]) for x in s["theory"]],
             formulas=[], examples=[], words=[], errors=[dict(wrong=x["incorrect"], right=x["correct"], why=x["explanation_vi"]) for x in s["common_errors"]], questions=[])
    raw = {}
    for part, q in [("", q) for q in s["exercises"]] + [("test", q) for q in s["mastery_test"]["questions"]]:
        raw[q["id"].split("-")[-1]] = dict(id=q["id"], level=q["level"], test=part, skill=q["skill"], prompt=q["prompt"], options=[dict(o) for o in q["options"]], answer=q["correct_option_id"])
    # Câu sửa lỗi: câu sai trong đề cũng là một lựa chọn, sửa lựa chọn thì đề đổi theo
    bad = {k: next(o for o in q["options"] if tidy(o["text"]) == tidy(q["prompt"].split("Câu cần sửa: ")[1])) for k, q in raw.items() if q["level"] == "understanding"}
    signals, rule, hint, lead, typed, patches = [], {}, {}, {}, [], []
    skills = {q["skill"] for q in raw.values()}
    for h, r, w in blocks[str(n)]:
        p = split(r)
        if h == "M": t["map"] = parse_map(r, w)
        elif h == "S": signals = split(r, "|")
        elif h == "T": t["theory"].append(dict(title=p[0], items=split(p[1], "|")))
        elif h[0] == "O": t["theory"][int(h[1:]) - 1] = dict(title=p[0], items=split(p[1], "|"))
        elif h[0] == "D": t["errors"][int(h[1:]) - 1]["why"] = r
        elif h[0] == "Z": a = split(p[0], "->"); t["errors"][int(h[1:]) - 1] = dict(wrong=a[0], right=a[1], why=p[1])
        elif h == "F":
            i = len(t["formulas"]); f = s["formulas"][i]
            need(len(p) in (1, 3), w, "F cần 1 hoặc 3 phần")
            t["formulas"].append(dict(pattern=p[0], use=p[1], example=p[2]) if len(p) == 3 else dict(pattern=vi_terms(f["pattern"]), use=f["meaning_vi"].replace("Nghi vấn", "Câu hỏi"), example=p[0]))
        elif h == "V": t["examples"].append(dict(en=p[0], vi=p[1], **(dict(say=p[2]) if len(p) == 3 else {})))
        elif h == "K": t["words"] += [dict(zip(("word", "ipa"), re.fullmatch(r"(.+?) (/.+/)", x).groups())) for x in split(r, ";")]
        elif h == "E": a = split(p[0], "->"); need(len(a) == 2 and len(p) == 2, w, "E sai dạng"); t["errors"].append(dict(wrong=a[0], right=a[1], why=p[1]))
        elif h == "L": need(p[0] in skills, w, f"không có kĩ năng {p[0]}"); rule[p[0]] = p[1]
        elif h == "H": need(p[0] in skills, w, f"không có kĩ năng {p[0]}"); hint[p[0]] = p[1]
        elif h == "Y": need(p[0] in skills, w, f"không có kĩ năng {p[0]}"); lead[p[0]] = p[1]
        elif h == "P":
            q, new = r.split(".prompt ", 1); q = raw[q]; q["prompt"] = q["prompt"].split("\n")[0] + "\n" + new
        elif h == "G":
            m = re.fullmatch(r"(.+?) ::\s+(.*?) =>\s*(.*?)\s*::\s+(.+)", r); need(m and (m[1] in skills or m[1] == "@"), w, "G sai dạng hoặc sai kĩ năng")
            patches.append((m[1], m[2].strip(), m[3], m[4].replace("@opt", "").split(), "@opt" in m[4], w))
        elif h in LEVEL: need(len(p) == 3, w, "câu tự điền cần 3 phần"); typed.append(dict(id=f"{s['id']}-t{len(typed)+1}", level=LEVEL[h], prompt=p[0], accept=split(p[1], "||"), explain=p[2]))
        else: sys.exit(f"{w}: không hiểu {h}")
    for skill, old, new, ids, only_options, w in patches:
        rx = re.compile(f"^{re.escape(old[1:])}$") if old[0] == "^" else re.compile((r"(?<!\w)" if re.match(r"\w", old) else "") + re.escape(old) + (r"(?!\w)" if re.search(r"\w$", old) else "")); hits = 0
        for k, q in raw.items():
            if skill not in ("@", q["skill"]) or (ids != ["*"] and k not in ids): continue
            here = 0
            if not only_options: q["prompt"], c = rx.subn(lambda _: new, q["prompt"]); here += c
            for o in q["options"]:
                if only_options and o["id"] == q["answer"]: continue
                o["text"], c = rx.subn(lambda _: new, o["text"]); here += c
            hits += here; need(here or ids == ["*"], w, f"{k} không có “{old}”")
        need(hits, w, f"không thay được “{old}”")
    need(set(rule) == skills, s["id"], f"thiếu giải thích kĩ năng {skills - set(rule)}")
    for k, o in bad.items(): raw[k]["prompt"] = raw[k]["prompt"].split("Câu cần sửa: ")[0] + "Câu cần sửa: " + o["text"]
    for q in raw.values():
        for o in q["options"]: o["text"] = tidy(o["text"])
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
    pick = [raw[k] for k in CHOSEN[str(n)]]
    for l in LEVEL.values():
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
