"""Soạn Bộ đề vào 10 từ Bộ đề 43 bằng tệp chữ sets/NN.txt (khuôn 8 bài, ma trận 2026–2027 của tỉnh Lạng Sơn). Chạy: python3 kit10_txt.py [số đề…].
Mỗi dòng một câu, các ô ngăn bằng "|"; phương án đúng viết đầu tiên, khuôn tự rải vị trí A–D; lí do sai ngăn bằng ";". Các phần:
#T: "thường" (sát đề chính thức) hoặc "nâng" (nhỉnh hơn một chút).   Phát âm lấy từ sounds10.json (make_sounds10.py).
#G (4), #V (4, câu cuối là giao tiếp): câu có ___|đúng|sai|sai|sai|quy tắc|3 lí do|bản dịch. Hai câu đầu: nhận biết; hai câu sau: thông hiểu.
#W (4): câu (TỪ GỐC)|đáp án|quy tắc|bản dịch.
#C: đoạn văn, chỗ trống {mức đúng/sai/sai/sai;quy tắc^lí do^lí do^lí do}, mức 1–3; cần 3 câu mức 1, 2 câu mức 2, 1 câu mức 3.   #CV: bản dịch có (1)…(6).
#R, #RV: bài đọc và bản dịch.   #Q (6): mức câu hỏi|đúng|sai|sai|sai|câu làm chứng (chép nguyên văn, hoặc ~lời giải thích)|bản dịch.
#E (4): câu có bốn phần *…*, phần sai viết *sai>đúng*|quy tắc|bản dịch.
#K (4): từ gợi ý|đúng|sai|sai|sai|quy tắc|3 lí do|bản dịch.   #X (4): câu gốc → phần đầu ___|cách trả lời ({a/b}, //)|quy tắc|bản dịch."""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
import kit10 as K
from kit10 import G, V, C, mc, ask, fw, err, pick, m_t, seed, build26, _commas
from kit6 import cap, curl, cut, ex, stop, three

SND = HERE / "sounds10.json"

def bullets(rules): return "\n".join(f"• {x}" for x in dict.fromkeys(stop(r) for r in rules))

def MC(line, kind):
    p, a, b, c, d, rule, why, vi = cut(line, 8)
    q = mc(kind, p, "|".join((a, b, c, d)), stop(rule), "", three(why), vi)
    return {**q, "whyCorrect": f"Câu hoàn chỉnh: {q['speakEn']}"}

def W(line):
    p, a, rule, vi = cut(line, 4)
    assert re.search(r"\([A-Z]+\)$", p) and "___" in p, p
    acc = [x.strip() for x in a.split("//")]
    if p.startswith("___"): acc = [cap(x) for x in acc]
    return fw(p, "|".join(acc), stop(rule), f"Câu hoàn chỉnh: {re.sub(r' *[(][A-Z]+[)]$', '', p).replace('___', acc[0])}", vi)

def gaps(raw):
    items, lv = [], []
    def take(g):
        opts, rest = g[1].split(";", 1); rule, *bad = [stop(cap(x.strip())) for x in rest.split("^")]
        lv.append(int(opts[0])); o = opts[1:].strip().split("/"); assert len(o) == 4 and len(bad) == 3, g[1]
        items.append(("|".join(o), rule, f"Đáp án “{o[0]}” hợp nghĩa và đúng ngữ pháp ở chỗ trống này.", tuple(bad)))
        return f"{{{len(items)}}}"
    text = re.sub(r"\{(\d.+?)\}", take, raw)
    assert sorted(lv) == [1, 1, 1, 2, 2, 3], ("C", lv)
    return text, items, lv

def paras(s): return "\n\n".join(x.strip() for x in s.strip().split("\n") if x.strip())

def Q(line, text):
    p, a, b, c, d, ev, vi = cut(line, 7)
    lv, p = int(p[0]), p[1:].strip()
    flat = lambda s: re.sub(r"[“”\"]", "", s)
    if ev[0] != "~": assert all(x.strip().rstrip(".") in flat(text) for x in flat(ev).split("…") if x.strip()), ("dẫn chứng", ev)
    ev = ev.replace("“", "‘").replace("”", "’")
    hint = stop(ev[1:]) if ev[0] == "~" else f"Chi tiết trong bài: “{ev.strip('.')}”."
    rule = "Đọc lướt cả bài, chú ý ý chung của các đoạn." if ev[0] == "~" else "Tìm câu chứa thông tin trong bài rồi so với từng phương án."
    if re.match(r"The (word|phrase)", p): rule = "Đọc câu chứa từ và các câu xung quanh để đoán nghĩa."
    return ask(p, "|".join((a, b, c, d)), rule, hint, [f"“{x.rstrip('.')}” không đúng với bài. {hint}" for x in (b, c, d)], vi), lv, hint

def E(line):
    p, rule, vi = cut(line, 3)
    parts = re.findall(r"\*([^*]+)\*", p); assert len(parts) == 4, p
    bad, fix = next(x for x in parts if ">" in x).split(">")
    marked = re.sub(r"\*([^*]+)\*", lambda g: f"**!{bad}**" if ">" in g[1] else f"**{g[1]}**", p)
    good = re.sub(r"\*([^*]+)\*", lambda g: fix if ">" in g[1] else g[1], p)
    return err(marked, fix, stop(rule), f"Câu đúng: {good}", [f"“{x}” dùng đúng trong câu này, không cần sửa." for x in parts if ">" not in x], vi)

def Kx(line):
    p, a, b, c, d, rule, why, vi = cut(line, 8)
    return pick(p, "|".join((a, b, c, d)), stop(rule), f"Câu đúng: {a}", three(why), vi)

PRON = "I|you|he|she|it|we|they|who"
NOT = [("can not", "can't"), ("cannot", "can't"), ("will not", "won't")] + [(f"{v} not", f"{v}n't") for v in "do does did is are was were has have had could would should must".split()]
def short(a):
    """Thêm cách viết rút gọn hoặc đầy đủ của một đáp án: he would → he'd, did not ↔ didn't…"""
    out = [a]
    def add(f):
        for x in list(out):
            y = f(x)
            if y != x and y not in out: out.append(y)
    for full, cut_ in NOT:
        add(lambda x: re.sub(rf"\b{full}\b", cut_, x)); add(lambda x: re.sub(rf"(?<!\w){re.escape(cut_)}\b", "cannot" if full == "can not" else full, x))
    add(lambda x: re.sub(rf"\b({PRON}) would\b(?! not)", r"\1'd", x, flags=re.I))
    add(lambda x: re.sub(rf"\b({PRON}) had (?=(?:\w+ed|\w+en|been|lost|left|had|made|told|gone|done|told|bought|got|met)\b)", r"\1'd ", x, flags=re.I))
    add(lambda x: re.sub(rf"\b({PRON}) will\b(?! not)", r"\1'll", x, flags=re.I))
    add(lambda x: re.sub(r"\b(I|you|we|they) have (?=(?:ever |never )?(?:\w+ed|\w+en|been|read|had|met|made|done|seen|visited)\b)", r"\1've ", x, flags=re.I))
    return out

def X(line):
    p, a, rule, vi = cut(line, 4)
    orig, start = [x.strip() for x in p.split("→")]; assert start.endswith("___"), p
    start = start[:-3].strip()
    acc = [y for x in ex(a) for y in short(x)]
    if start.endswith(" so"): acc += [x.replace(" that ", " ", 1) for x in acc if " that " in x]
    acc = list(dict.fromkeys(acc + [v for x in acc for v in _commas(x)]))
    asks = re.match(r"(How|What|When|Whose|Do|Are|Is|Did|Would|Shall)\b", start)
    full = f"{start} {acc[0].rstrip('.')}?" if asks else f"{start} {stop(acc[0])}"
    return m_t("Viết lại câu", f"{orig}\n→ {start} ___", acc + [f"{start} {x}" for x in acc], stop(rule), f"Câu hoàn chỉnh: {full}", vi, None, full, skill="Writing")

def sec_of(n): return {k: v.strip() for k, v in re.findall(r"^#(\w+)\n(.*?)(?=^#|\Z)", (HERE / "sets" / f"{n}.txt").read_text(encoding="utf-8"), re.S | re.M)}

def build(n):
    seed(n)
    sec = sec_of(n); rows = lambda k: [curl(x) for x in sec[k].split("\n") if x.strip()]
    part = lambda f, k: (lambda qs: (qs, bullets(q["explanationVi"] for q in qs)))([f(x) for x in rows(k)])
    s = json.loads(SND.read_text(encoding="utf-8"))[str(n)]
    gv = [MC(x, G) for x in rows("G")] + [MC(x, C if i == 3 else V) for i, x in enumerate(rows("V"))]
    text, items, _ = gaps(paras(sec["C"]))
    cvi = re.sub(r"\((\d)\)", r"{\1}", paras(sec["CV"])); assert re.findall(r"\{(\d)\}", cvi) and sorted(re.findall(r"\{(\d)\}", cvi)) == list("123456"), "CV"
    r, rv = curl(paras(sec["R"])), curl(paras(sec["RV"]))
    assert r.count("\n\n") == rv.count("\n\n") and text.count("\n\n") == cvi.count("\n\n"), "số đoạn"
    qs = [Q(x, r) for x in rows("Q")]; assert sorted(x[1] for x in qs) == [1, 1, 1, 2, 2, 3], ("Q", [x[1] for x in qs])
    words = lambda t: len(re.sub(r"\{\d\}", "x", t).split())
    hard = sec["T"].startswith("nâng")
    lo, hi = ((145, 199), (200, 250)); a, b = words(text), words(r)
    if not (lo[0] <= a <= lo[1] and hi[0] <= b <= hi[1]): print(f"\n?? {n}: điền từ {a} từ, đọc hiểu {b} từ")
    K.LEVEL = "VAN_DUNG" if hard else "THONG_HIEU"
    build26(n, "tỉnh Lạng Sơn năm học 2026–2027", ([K.p(*x) for x in s["phon"]], bullets(s["tips"])), (gv, bullets(q["explanationVi"] for q in gv)), part(W, "W"),
            (text, items, bullets(x[1] for x in items), cvi), (r, [x[0] for x in qs], "Các chi tiết trả lời câu hỏi:\n" + bullets(x[2] for x in qs), rv), part(E, "E"), part(Kx, "K"), part(X, "X"))

def main():
    for n in [int(x) for x in sys.argv[1:]] or sorted(int(p.stem) for p in (HERE / "sets").glob("*.txt")):
        try: build(n)
        except (AssertionError, KeyError, StopIteration, ValueError, AttributeError, IndexError) as e: print(f"!! {n}: {type(e).__name__} {str(e)[:300]}")

if __name__ == "__main__": main()
