"""Dựng content/vocab/maps/<kiểu>.json từ src/<kiểu>*.txt: python3 -I content/vocab/maps/src/build.py"""
import json, re, sys
from pathlib import Path

SRC = Path(__file__).resolve().parent
ROOT = SRC.parents[3]
POS = ("n", "v", "adj", "adv", "prep", "pron", "conj", "phr")
KINDS = ("family", "topic")
LEVELS = ("A1", "A2", "B1", "B2")

cefr = {}
for x in json.loads((ROOT / "src/server/db/seed-data/oxford3000.json").read_text("utf-8")):
    k = x["headword"].strip().lower()
    if x.get("cefr") in LEVELS:
        cefr[k] = min(cefr.get(k, "B2"), x["cefr"])

maps, slugs, errors = [], set(), []
for kind, path in [(k, p) for k in KINDS for p in sorted(SRC.glob(f"{k}*.txt"))]:
    for n, line in enumerate(path.read_text("utf-8").splitlines(), 1):
        if not line.strip():
            continue
        fail = lambda msg: errors.append(f"{path.name} dòng {n}: {msg}")
        if line.startswith("# "):
            slug, tip, *theme = line[2:].split("|")
            if len(theme) != (kind == "topic"):
                fail("sơ đồ chủ đề cần đúng một tên nhóm, họ từ thì không có")
            if not re.fullmatch(r"[a-z]+(-[a-z]+)*", slug) or slug in slugs:
                fail("slug sai hoặc trùng")
            slugs.add(slug)
            maps.append({"slug": slug, "kind": kind, "tip": tip, **({"theme": theme[0]} if theme else {}), "words": []})
            continue
        f = line.split("|")
        if len(f) not in (7, 8) or any(x != x.strip() or not x for x in f):
            fail(f"cần 7 hoặc 8 cột, không thừa dấu cách, đang có {len(f)}")
            continue
        word, pos, ipa, meaning, image, example, vi = f[:7]
        if pos not in POS:
            fail(f"từ loại lạ: {pos}")
        if not re.fullmatch(r"/[^/]+/", ipa):
            fail("phiên âm phải nằm giữa hai dấu /")
        if image != "-" and not (ROOT / f"public/vocab/{image}.svg").exists():
            fail(f"thiếu hình public/vocab/{image}.svg")
        if [m.lower() for m in re.findall(r"\*([^*]+)\*", example)] != [word.lower()]:
            fail("câu ví dụ phải có đúng một *từ* ở dạng gốc")
        w = {"word": word, "pos": pos, "ipa": ipa, "meaning": meaning, "example": example, "exampleVi": vi}
        if word.lower() in cefr:
            w["cefr"] = cefr[word.lower()]
        if image != "-":
            w["image"] = image
        if len(f) == 8:
            w["accept"] = [x.strip() for x in f[7].split(";")]
        if "hub" in maps[-1]:
            maps[-1]["words"].append(w)
        else:
            maps[-1]["hub"] = w

seen = {}
for m in maps:
    ws = m["words"]
    if not 3 <= len(ws) <= 8:
        errors.append(f"{m['slug']}: cần 3 đến 8 từ quanh từ gốc, đang có {len(ws)}")
    everyone = [m["hub"], *ws]
    if len({w["meaning"] for w in everyone}) != len(everyone):
        errors.append(f"{m['slug']}: hai từ trùng nghĩa")
    # Từ ở giữa sơ đồ chủ đề chỉ là tên chủ đề nên được trùng; các từ cần học thì không
    for w in everyone if m["kind"] == "family" else ws:
        if w["word"] in seen:
            errors.append(f"{w['word']}: có ở cả {seen[w['word']]} và {m['slug']}")
        seen[w["word"]] = m["slug"]
if errors:
    sys.exit("\n".join(errors))

level = lambda m: LEVELS.index(m["hub"].get("cefr", "B2"))
for kind in KINDS:
    group = [m for m in maps if m["kind"] == kind]
    # Họ từ: dễ trước, khó sau theo mức của từ gốc. Chủ đề: giữ thứ tự soạn, vì xếp theo nhóm
    if kind == "family":
        group.sort(key=level)
    words = {w["word"].lower() for m in group for w in [m["hub"], *m["words"]]}
    (SRC.parent / f"{kind}.json").write_text(json.dumps(group, ensure_ascii=False, indent=1) + "\n", "utf-8")
    print(f"{kind}: {len(group)} sơ đồ, {len(words)} từ, {sum(w in cefr for w in words)} từ thuộc Oxford 3000")
