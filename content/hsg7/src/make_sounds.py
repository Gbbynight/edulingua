"""Ghép sẵn 5 câu phát âm và 5 câu trọng âm cho mỗi bộ đề lớp 7 (sounds7.json) hoặc lớp 8 (python make_sounds.py 8 → hsg8/src/sounds8.json).
Ngân hàng từ: bank7.json (chữ → âm → từ, lấy từ các đề đã soát của lớp 6, 9 và vào 10), stress7.txt (từ|phiên âm|âm tiết nhấn|nghĩa).
Chỉ chạy lại khi muốn đổi toàn bộ hai bài này."""
import collections, glob, json, pathlib, random, re, sys
here = pathlib.Path(__file__).resolve().parent
GRADE = int(sys.argv[1]) if len(sys.argv) > 1 else 7
rng = random.Random(GRADE)
bank = json.loads((here / "bank7.json").read_text(encoding="utf-8"))
# Cặp âm dễ gây tranh cãi giữa các giọng, không dùng trong cùng một câu
CLASH = [{"i", "ɪ"}, {"uː", "juː"}, {"ɒ", "ɑː"}, {"ə", "ɪ"}, {"ɒ", "ɔː"}, {"ʊ", "uː"}, {"ɪə", "iː"}, {"æ", "ɑː"}]
clash = lambda a, b: {a, b} in CLASH
final = lambda w: w.endswith("**s**")
bank["s cuối"] = {s: {w: v for w, v in ws.items() if final(w)} for s, ws in bank["s"].items()}
bank["s"] = {s: {w: v for w, v in ws.items() if not final(w)} for s, ws in bank["s"].items()}
used = collections.Counter()
seen = set()
key = lambda ws: tuple(sorted(w.replace("**", "").lower() + w for w in ws))
for f in glob.glob(str(here.parents[1] / ("hsg[69]" if GRADE == 7 else "hsg[679]") / "*.json")) + glob.glob(str(here.parents[1] / "vao10" / "*.json")):
    for g in json.loads(pathlib.Path(f).read_text(encoding="utf-8"))["groups"]:
        for q in g["questions"]:
            if q.get("options"): seen.add(key(q["options"]))

def take(pool, k):
    pool = sorted(pool); rng.shuffle(pool)
    got = sorted(pool, key=lambda w: used[w.replace("**", "")])[:k]
    return got

def quad(g):
    d = {s: ws for s, ws in bank[g].items()}
    if not any(len(x) >= 3 for x in d.values()): return None
    for _ in range(300):
        base = rng.choices([s for s in d if len(d[s]) >= 3], [len(d[s]) ** 0.5 for s in d if len(d[s]) >= 3])[0]
        odds = [s for s in d if s != base and d[s] and not clash(s, base) and not {s, base} & {"ə"}]
        if not odds: continue
        o = rng.choices(odds, [len(d[s]) ** 0.5 for s in odds])[0]
        ws = take(d[o], 1) + take(d[base], 3)
        low = [w.replace("**", "") for w in ws]
        if len(set(low)) == 4 and key(ws) not in seen and max(used[w] for w in low) < 9:
            seen.add(key(ws)); used.update(low)
            return [f"{w}|{d[s][w][0]}|{s}|{d[s][w][1]}" for w, s in zip(ws, [o] + [base] * 3)]
    return None

def syl(ipa): return len(re.findall(r"[iuɑɔɜ]ː|[aeɔ]ɪ|[aə]ʊ|[ɪeʊ]ə|[ɪeæɒʌʊəiu]|(?<=[tdszʃnpbkfv])[ln](?=$|t$|[^aeiouɪəæʌɒʊɑɔɜj])", ipa))
S = [l.split("|") for l in (here / "stress7.txt").read_text(encoding="utf-8").split("\n") if l]
by = collections.defaultdict(lambda: collections.defaultdict(list))
for w in S: by[max(2, syl(w[1].replace("aɪə", "aɪ")))][w[2]].append(w)
use2 = collections.Counter()
def squad(n):
    d = by[n]
    while True:
        base = rng.choice([s for s in d if len(d[s]) >= 5])
        o = rng.choice([s for s in d if s != base])
        pick = lambda s, k: sorted(rng.sample(d[s], len(d[s])), key=lambda w: use2[w[0]])[:k]
        ws = pick(o, 1) + pick(base, 3)
        k = tuple(sorted(w[0] for w in ws))
        if k in seen: use2[ws[1][0]] += 1; continue
        seen.add(k); use2.update(w[0] for w in ws)
        return ["|".join(w) for w in ws]

common = ["s cuối", "ed", "ea", "th", "ch", "a", "i", "u", "o", "ou", "ow", "oo", "y", "c", "g", "s", "e", "es"]
rare = [g for g in bank if g not in common]
out = {}
bag = []
for n in range(1, 51 if GRADE == 7 else 57):
    qs, gs = [], []
    while len(qs) < 5:
        if not bag: bag = common * 2 + rng.sample(rare, min(4, len(rare))); rng.shuffle(bag)
        g = next((x for x in bag if x not in gs and not (x in ("s cuối", "es", "s") and {"s cuối", "es", "s"} & set(gs))), None)
        if g is None: bag = []; continue
        bag.remove(g)
        have = {x.split("|")[0].replace("**", "") for q in qs for x in q}
        q = quad(g)
        if q and not have & {x.split("|")[0].replace("**", "") for x in q}: qs.append(q); gs.append(g)
    out[n] = {"phon": qs, "stress": [squad(k) for k in (2, 2, 3, 3, 4)]}
(here.parents[1] / f"hsg{GRADE}" / "src" / f"sounds{GRADE}.json").write_text(json.dumps(out, ensure_ascii=False, indent=0) + "\n", encoding="utf-8")
if __name__ == "__main__":
    for n, d in out.items():
        print(n, " ; ".join(" ".join(x.split("|")[0] + "/" + x.split("|")[2] for x in q) for q in d["phon"]))
        print("   ", " ; ".join(" ".join(x.split("|")[0] + x.split("|")[2] for x in q) for q in d["stress"]))
