"""Chọn câu phát âm cho Bộ đề 43–100 từ các từ đã có phiên âm trong kho đề, không lặp lại câu cũ → sounds10.json.
Đã chạy một lần để tạo sounds10.json; sau đó phần quy tắc và một từ (political) được sửa tay trong sounds10.json, nên đừng chạy lại đè lên."""
import collections, glob, json, pathlib, random, re, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
pool, old = collections.defaultdict(dict), set()
for f in sorted(glob.glob(str(ROOT / "hsg*" / "*.json")) + glob.glob(str(ROOT / "vao10" / "*.json"))):
    num = int(re.search(r"BD(\d+)", f)[1]) if "BD" in f else 0
    if "vao10" in f and num > 42: continue
    for q in (q for g in json.loads(pathlib.Path(f).read_text(encoding="utf-8"))["groups"] for q in g["questions"]):
        if q["section"] != "Phát âm": continue
        old.add(frozenset(q["options"]))
        ipa = dict(re.findall(r"([A-Za-z'’ -]+) /([^/]+)/", q["explanationVi"] if ":" not in q["explanationVi"] else q["explanationVi"].split(": ", 1)[1]))
        odd = re.search(r"là /([^/]+)/; ba từ còn lại đọc là /([^/]+)/", q["whyCorrect"])
        voc = {v["term"]: v["meaningVi"] for v in q["vocabulary"]}
        if not odd: continue
        for i, o in enumerate(q["options"]):
            w = o.replace("**", ""); g = re.search(r"\*\*(.+?)\*\*", o)[1]
            if w not in ipa and w not in {k.strip() for k in ipa}: continue
            pool[g].setdefault(odd[1] if i == q["correctIndex"] else odd[2], {})[o] = (ipa.get(w) or ipa[" " + w], voc.get(w, ""))

sys.path.insert(0, str(ROOT / "hsg6" / "src"))
from kit6 import TIPS  # noqa: E402
SKIP = set("politics color theater center circle drugstore chic moustache brochure champagne parachute myths seldom thorough method wolf goose sock boot boots honest use wicked evil bathe either neither gather worthy chaos orchid chorus eyebrow elbow owl naked ragged woman lyrics".split())
rng, used = random.Random(1010), collections.Counter()
kind = lambda g, o: "s cuối" if g == "s" and o.endswith("**s**") else g
banks = collections.defaultdict(lambda: collections.defaultdict(list))
for g, d in pool.items():
    for snd, ws in d.items():
        for o, (ipa, vi) in ws.items():
            if o.replace("**", "") in SKIP or not vi or "(" in ipa: continue
            banks[kind(g, o)][snd].append((o, ipa, snd, vi))

def pick(key):
    """Một từ khác âm và ba từ cùng âm, ưu tiên từ ít dùng, không trùng câu đã có."""
    b = banks[key]; big = [x for x in b if len(b[x]) >= 5]
    for _ in range(500):
        same = rng.choice(big); other = rng.choice([x for x in b if x != same and {x, same} != {"i", "ɪ"} for _ in range(min(len(b[x]), 8))])
        least = lambda ws, k: sorted(ws, key=lambda w: (used[w[0]], rng.random()))[:k]
        ws = least(b[other], 1) + least(b[same], 3)
        if len({w[0].replace("**", "") for w in ws}) == 4 and frozenset(w[0] for w in ws) not in old:
            old.add(frozenset(w[0] for w in ws)); used.update(w[0] for w in ws); return ["|".join(w) for w in ws]
    raise SystemExit(key)

V1, CO, V2, END = ["a", "ea", "i", "ou", "a", "oo"], ["ch", "th", "c", "s", "th", "g", "ch"], ["o", "i", "u", "ow", "e", "o", "y"], ["ed", "ed", "s cuối", "ed", "es"]
out = {}
for k, n in enumerate(range(43, 101)):
    keys = [V1[k % 6], CO[k % 7], V2[k % 7], END[k % 5]]
    if keys[0] == keys[2]: keys[2] = "o"
    out[n] = {"phon": [pick(x) for x in keys], "tips": [TIPS[x] for x in keys]}
(HERE / "sounds10.json").write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
if "-v" in sys.argv:
    for n, x in out.items(): print(n, " / ".join(" ".join(f"{w.split('|')[0].replace('**', '')}:{w.split('|')[2]}" for w in q) for q in x["phon"]))
