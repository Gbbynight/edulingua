"""Ghép sẵn 5 câu phát âm và 5 câu trọng âm (đề lẻ) hoặc từ khác nhóm (đề chẵn) cho Bộ đề 32–100 lớp 6 → sounds6.json.
Từ và phiên âm lấy từ các câu đã soát của Bộ đề 1–31 lớp 6 và Bộ đề lớp 7. Chỉ chạy lại khi muốn đổi toàn bộ: sounds6.json đã được sửa tay sau rà soát (chính tả Anh, từ trùng)."""
import collections, json, pathlib, random, re
here = pathlib.Path(__file__).resolve().parent
rng = random.Random(6)
load = lambda f: json.loads(pathlib.Path(f).read_text(encoding="utf-8"))
old6 = [here.parent / f"HSG6-BD{n:02d}.json" for n in range(1, 32)]
old7 = sorted((here.parents[1] / "hsg7").glob("*.json"))
others = [f for d in ("hsg7", "hsg8", "hsg9", "vao10") for f in (here.parents[1] / d).glob("*.json")]
CLASH = [{"i", "ɪ"}, {"uː", "juː"}, {"ɒ", "ɑː"}, {"ə", "ɪ"}, {"ɒ", "ɔː"}, {"ʊ", "uː"}, {"ɪə", "iː"}, {"æ", "ɑː"}, {"iː", "i"}, {"e", "ə"}, {"ʊə", "ɔː"}]
HARD = set((here / "hard.txt").read_text(encoding="utf-8").split())
bank = collections.defaultdict(lambda: collections.defaultdict(dict))
S, ipa, seen = {}, {}, set()
key = lambda ws: tuple(sorted(w.lower() for w in ws))
for f in old6 + others:
    for g in load(f)["groups"]:
        for q in g["questions"]:
            if q.get("options"): seen.add(key(q["options"]))
for f in old6 + old7:
    for g in load(f)["groups"]:
        for q in g["questions"]:
            v = q.get("vocabulary", [])
            for x in v:
                if x.get("note", "").startswith("/") and x["note"].endswith("/"): ipa.setdefault(x["term"].lower(), [x["note"], x["meaningVi"]])
            if q["section"] == "Phát âm" and q["type"] == "MCQ":
                right = re.search(r"đọc (?:là )?/([^/]+)/; .*đọc (?:là )?/([^/]+)/", q["whyCorrect"])
                if not right: continue
                for i, (o, x) in enumerate(zip(q["options"], v)):
                    m = re.fullmatch(r"(.*)\*\*(.+?)\*\*(.*)", o)
                    k = m[2].lower()
                    if k in ("s", "ed", "es"): k = {"s": "s cuối"}.get(k, k) if m[3] == "" else k
                    if x["term"].lower() not in HARD: bank[k][right[1] if i == q["correctIndex"] else right[2]][o] = f"{o}|{x['note'].strip('/')}|{right[1] if i == q['correctIndex'] else right[2]}|{x['meaningVi']}"
            if q["section"] == "Trọng âm" and len(v) == 4:
                where = lambda s: {"thứ nhất": "1", "thứ hai": "2", "thứ ba": "3"}.get(s)
                m = re.search(r"âm tiết (thứ \w+); .*âm tiết (thứ \w+)", q["whyCorrect"])
                if not m: continue
                for i, x in enumerate(v):
                    if x["term"].lower() not in HARD: S[x["term"]] = f"{x['term']}|{x['note'].strip('/')}|{where(m[1] if i == q['correctIndex'] else m[2])}|{x['meaningVi']}"
used = collections.Counter()
def quad(g):
    d = bank[g]
    for _ in range(400):
        big = [s for s in d if len(d[s]) >= 3]
        if not big: return None
        base = rng.choice(big); odds = [s for s in d if s != base and {s, base} not in CLASH and "ə" not in (s, base)]
        if not odds: continue
        o = rng.choice(odds)
        least = lambda s, k: sorted(rng.sample(sorted(d[s]), len(d[s])), key=lambda w: used[w.replace("**", "").lower()])[:k]
        ws = least(o, 1) + least(base, 3); low = [w.replace("**", "").lower() for w in ws]
        if len(set(low)) == 4 and key(ws) not in seen and max(used[w] for w in low) < 7:
            seen.add(key(ws)); used.update(low); return [d[o][ws[0]]] + [d[base][w] for w in ws[1:]]
        used[low[1]] += 0.1
    return None
def syl(p): return len(re.findall(r"[iuɑɔɜ]ː|[aeɔ]ɪ|[aə]ʊ|[ɪeʊ]ə|[ɪeæɒʌʊəiu]|(?<=[tdszʃnpbkfv])[ln](?=$|t$|[^aeiouɪəæʌɒʊɑɔɜj])", p.replace("(r)", "").replace("aɪə", "aɪ")))
by = collections.defaultdict(lambda: collections.defaultdict(list))
for w in S.values(): by[min(3, max(2, syl(w.split("|")[1])))][w.split("|")[2]].append(w)
use2 = collections.Counter()
def squad(n):
    d = by[n]
    while True:
        base = rng.choice([s for s in d if len(d[s]) >= 6]); o = rng.choice([s for s in d if s != base and len(d[s]) > 2])
        least = lambda s, k: sorted(rng.sample(d[s], len(d[s])), key=lambda w: use2[w])[:k]
        ws = least(o, 1) + least(base, 3); k = key(w.split("|")[0] for w in ws)
        if k in seen: use2[ws[1]] += 1; continue
        seen.add(k); use2.update(ws); return ws
topics = {}
for line in (here / "topics6.txt").read_text(encoding="utf-8").strip().split("\n"):
    name, avoid, words = line.split("|")
    ws = []
    for w in words.split(","):
        w = w.strip()
        if "=" in w: w, note = w.split("="); a, b = note.split("~"); ipa[w.lower()] = [f"/{a}/", b]
        if w.lower() in ipa: ws.append(w)
        else: print("thiếu phiên âm:", w)
    topics[name] = (set(avoid.split(",")), ws)
use3, turn = collections.Counter(), []
def oddq(skip):
    global turn
    while True:
        if not turn: turn = rng.sample(sorted(topics), len(topics))
        t = next((x for x in turn if x not in skip), None)
        if t is None: turn = []; continue
        turn.remove(t); avoid, ws = topics[t]
        other = rng.choice([x for x in topics if x != t and x not in avoid and t not in topics[x][0]])
        least = lambda x, k: sorted(rng.sample(x, len(x)), key=lambda w: use3[w])[:k]
        a = least(ws, 3); b = least([w for w in topics[other][1] if w not in ws], 1); k = key(a + b)
        if k in seen: continue
        seen.add(k); use3.update(a + b)
        f = lambda w: f"{w}|{ipa[w.lower()][0].strip('/')}|{ipa[w.lower()][1]}"
        return t, {"words": [f(w) for w in b + a], "topic": t, "why": f"thuộc nhóm {other}"}
common = ["s cuối", "ed", "ea", "th", "ch", "a", "i", "u", "o", "ou", "ow", "oo", "y", "c", "g", "s", "e", "es"]
out, bag = {}, []
for n in range(32, 101):
    qs, gs = [], []
    while len(qs) < 5:
        if not bag: bag = common[:]; rng.shuffle(bag)
        g = next((x for x in bag if x not in gs and not (x in ("s cuối", "es", "s") and {"s cuối", "es", "s"} & set(gs))), None)
        if g is None: bag = []; continue
        bag.remove(g); q = quad(g)
        have = {w.split("|")[0].replace("**", "") for x in qs for w in x}
        if q and not have & {w.split("|")[0].replace("**", "") for w in q}: qs.append(q); gs.append(g)
    out[n] = {"phon": qs, "keys": gs}
    if n % 2: out[n]["stress"] = [squad(k) for k in (2, 2, 2, 3, 3)]
    else:
        ts, os = [], []
        while len(os) < 5: t, o = oddq(ts); ts.append(t); os.append(o)
        out[n]["odd"] = os
(here / "sounds6.json").write_text(json.dumps({"ipa": ipa, "sets": out}, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
if __name__ == "__main__":
    print({g: {s: len(w) for s, w in d.items()} for g, d in bank.items() if g in common})
    print({n: {s: len(w) for s, w in d.items()} for n, d in by.items()})
