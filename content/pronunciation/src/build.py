"""Dựng content/pronunciation/lessons.json từ các file .txt cùng thư mục và kiểm tra nội dung.
Chạy: python3 build.py [britfone.csv]. Có file Britfone (giấy phép MIT, github.com/JoseLlarena/Britfone) thì đối chiếu thêm từng phiên âm Anh – Anh.
Đáp án không ghi tay: suy ra từ phần trong ngoặc vuông của phiên âm (phát âm) hoặc vị trí dấu ˈ (trọng âm)."""
import zlib, csv, json, pathlib, re, sys

HERE = pathlib.Path(__file__).parent
PHONE = re.compile(r"tʃ|dʒ|eɪ|aɪ|ɔɪ|aʊ|əʊ|ɪə|eə|ʊə|.ː|.")
VOWEL = re.compile(r"eɪ|aɪ|ɔɪ|aʊ|əʊ|ɪə|eə|ʊə|[iuɑɔɜ]ː|[iueæɪʊʌɒəɑɔɜ]")
errors, seen, words = [], {}, {}
err = lambda where, msg: errors.append(f"{where}: {msg}")
plain = lambda s: re.sub(r"[\[\]]", "", s)
phones = lambda ipa: PHONE.findall(re.sub(r"[ˈˌ]|\(r\)", "", ipa))

def token(raw, where):
    """'br[ea]d=br[e]d=nghĩa' → từ, phiên âm, nghĩa, phần gạch chân, âm của phần gạch chân"""
    p = [x.strip() for x in raw.split("=")]
    if len(p) < 2 or not p[1]: err(where, f"thiếu phiên âm: {raw}"); return None
    w, ipa = plain(p[0]), plain(p[1])
    if seen.setdefault(w, ipa) != ipa: err(where, f"{w} có hai phiên âm {seen[w]} / {ipa}")
    t = {"word": w, "ipa": ipa}
    if len(p) > 2:
        t["vi"] = p[2]
        if words.setdefault(w, p[2]) != p[2]: err(where, f"{w} có hai nghĩa: {words[w]} / {p[2]}")
    a, b = re.search(r"\[(.*?)\]", p[0]), re.search(r"\[(.*?)\]", p[1])
    if bool(a) != bool(b): err(where, f"ngoặc vuông lệch: {raw}")
    if a and b: t["mark"] = [a.start(), a.end() - 2]; t["sound"] = re.sub("[ˈˌ]", "", b[1])
    return t

def syllable(ipa): return 1 + len(VOWEL.findall(ipa.split("ˈ")[0])) if "ˈ" in ipa else 1

def question(kind, body, where, n):
    body, _, note = body.partition(" | ")
    o = [token(x, where) for x in body.split(";")]
    if len(o) != 4 or None in o or len({x["word"] for x in o}) != 4: err(where, f"cần 4 từ khác nhau: {body}"); return None
    keys = [x.get("sound") if kind == "sound" else syllable(x["ipa"]) for x in o]
    if kind == "stress" and any("ˈ" not in x["ipa"] for x in o): err(where, f"thiếu dấu trọng âm: {body}")
    if None in keys: err(where, f"thiếu phần gạch chân: {body}"); return None
    odd = [i for i, k in enumerate(keys) if keys.count(k) == 1]
    if len(odd) != 1 or len(set(keys)) != 2: err(where, f"không có đúng một đáp án: {body} {keys}"); return None
    i, rest = odd[0], keys[odd[0] - 1]
    say = (lambda k: f"đọc /{k}/" if k else "không đọc (âm câm)") if kind == "sound" else (lambda k: f"nhấn âm tiết thứ {k}")
    part = "phần gạch chân " if kind == "sound" else ""
    explain = f"“{o[i]['word']}”: {part}{say(keys[i])}. Ba từ còn lại {say(rest)}." + (f" {note.strip()}" if note else "")
    at = zlib.crc32("".join(sorted(x["word"] for x in o)).encode()) % 4  # vị trí đáp án không theo quy luật nhưng dựng lại vẫn giữ nguyên
    o.insert(at, o.pop(i))
    return {"kind": kind, "options": [{k: x[k] for k in ("word", "ipa", "mark") if k in x and (k != "mark" or kind == "sound")} for x in o], "answer": at, "explain": explain}

def side(t, other, symbols):
    """Từ trong cặp minh họa âm thứ mấy của bài; None nếu không thuộc âm nào."""
    a, b = phones(t["ipa"]), phones(other["ipa"])
    i = 0
    while i < min(len(a), len(b)) and a[i] == b[i]: i += 1
    rest = "".join(a[i:])
    if len(a) == len(b): return symbols.index(a[i]) if i < len(a) and a[i] in symbols else None
    if rest in symbols: return symbols.index(rest)
    return symbols.index(a[i]) if i < len(a) and a[i] in symbols and len(a) > len(b) else None

def one_apart(a, b):
    a, b = phones(a["ipa"]), phones(b["ipa"])
    if len(a) == len(b): return sum(x != y for x, y in zip(a, b)) == 1
    if len(a) > len(b): a, b = b, a
    return any(b[:i] + b[i + (len(b) - len(a)):] == a for i in range(len(a) + 1))

stages, count = [], 0
for f in sorted(HERE.glob("[0-9]*.txt")):
    les = None
    for no, line in enumerate(f.read_text(encoding="utf-8").splitlines(), 1):
        if not line.strip(): continue
        where = f"{f.name}:{no}"
        key, _, v = line.partition(":"); v = v.strip(); c = [x.strip() for x in v.split(" | ")]
        if key == "stage": stages.append({"title": c[0], "note": c[1], "lessons": []})
        elif key == "lesson":
            les = {"slug": c[0], "title": c[1], "intro": "", "sounds": [], "tips": [], "pairHeads": None, "pairs": [], "spelling": [], "sentences": [], "questions": [], "remember": []}
            stages[-1]["lessons"].append(les)
        elif key == "intro": les["intro"] = v
        elif key == "sound": les["sounds"].append(dict(zip(("symbol", "word", "label", "how"), c)))
        elif key == "tip": les["tips"].append({"title": c[0], "text": c[1]})
        elif key == "pairhead": les["pairHeads"] = c
        elif key in ("pair", "near"):
            a, b = (token(x, where) for x in v.split(" / "))
            if "vi" not in a or "vi" not in b: err(where, "thiếu nghĩa")
            if key == "pair" and not one_apart(a, b): err(where, f"cặp từ khác nhau nhiều hơn một âm: {v}")
            sym = [s["symbol"] for s in les["sounds"]]
            a["side"], b["side"] = (0, 1) if sym[0] == "●·" else (side(a, b, sym), side(b, a, sym))
            if key == "near" and a["side"] is None: a["side"], b["side"] = 0, 1
            les["pairs"].append([a, b])
        elif key == "spell":
            n, title, note, body = [x.strip() for x in v.split("|", 3)]
            ws = [token(x, where) for x in body.split(";")]
            for w in ws:
                s = w.pop("sound", None)
                if s is None: err(where, f"thiếu phần gạch chân: {w['word']}")
                sym = [x["symbol"] for x in les["sounds"]]
                if n != "0" and sym[0] != "●·" and s != sym[int(n) - 1] and s not in ("juː",): err(where, f"{w['word']} đọc /{s}/, không phải /{sym[int(n) - 1]}/")
            les["spelling"].append({"side": int(n) - 1 if n != "0" else None, "title": title, "note": note, "words": ws})
        elif key == "say":
            parts = [{"text": t} if i % 3 == 0 else None for i, t in enumerate(re.split(r"\{(\d):([^}]+)\}", c[0]))]
            raw = re.split(r"\{(\d):([^}]+)\}", c[0])
            parts = []
            for i in range(0, len(raw), 3):
                if raw[i]: parts.append({"text": raw[i]})
                if i + 2 < len(raw):
                    if not 1 <= int(raw[i + 1]) <= len(les["sounds"]): err(where, "số âm sai")
                    parts.append({"text": raw[i + 2], "side": int(raw[i + 1]) - 1})
            if "{" in "".join(p["text"] for p in parts) or len(c) < 2 or not c[1]: err(where, "câu nói theo sai định dạng")
            les["sentences"].append({"parts": parts, "vi": c[-1]})
        elif key in ("q", "st"):
            q = question("sound" if key == "q" else "stress", v, where, count); count += 1
            if q: les["questions"].append({"id": f"c{len(les['questions']) + 1}", **q})
        elif key == "rem": les["remember"].append(v)
        else: err(where, f"không hiểu dòng: {line}")

ALL = [l for s in stages for l in s["lessons"]]
for l in ALL:
    for k, lo in (("sounds", 2), ("tips", 4), ("pairs", 6), ("spelling", 3), ("sentences", 3), ("questions", 7), ("remember", 2)):
        if len(l[k]) < lo: err(l["slug"], f"{k} chỉ có {len(l[k])}")
if len({l["slug"] for l in ALL}) != len(ALL): err("lessons", "trùng slug")

if len(sys.argv) > 1:
    norm = lambda s: re.sub(r"[ˈˌ ]|\(r\)", "", s).replace("ɛ", "e").replace("ɹ", "r").replace("g", "ɡ").replace("ɐ", "ʌ")
    loose = lambda s: re.sub("ə(?=[nl])|(?<=[ɪeʊ])ə", "", norm(s)).replace("i", "ɪ").replace("ɪː", "iː").replace("eː", "e").replace("ɪː", "iː")
    brit = {}
    for r in csv.reader(open(sys.argv[1], encoding="utf-8")): brit.setdefault(re.sub(r"\(\d+\)", "", r[0]).lower(), []).append(r[1])
    miss = []
    for w, i in sorted(seen.items()):
        b = brit.get(w.lower())
        if not b: miss.append(w); continue
        if loose(i) not in [loose(x) for x in b]: print("KHÁC Britfone:", w, i, [norm(x) for x in b])
        st = lambda s: syllable(s.replace(" ", ""))
        if "ˈ" in i and st(i) not in [st(x.replace("ɛ", "e")) for x in b]: print("KHÁC trọng âm:", w, i, b)
    print("Không có trong Britfone:", " ".join(f"{w}/{seen[w]}/" for w in miss))

if errors: print("\n".join(errors)); sys.exit(1)
(HERE.parent / "lessons.json").write_text(json.dumps(stages, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(len(ALL), "bài,", sum(len(l["questions"]) for l in ALL), "câu,", len(seen), "từ")
