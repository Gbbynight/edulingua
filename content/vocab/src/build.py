"""Dựng content/vocab/gradeN.json từ src/gradeN.txt: python3 -I content/vocab/src/build.py 6"""
import json, re, sys
from pathlib import Path

SRC = Path(__file__).resolve().parent
ROOT = SRC.parents[2]
grade = int(sys.argv[1])
POS = ("n", "v", "adj", "adv", "prep", "phr")
topics, words = [], set()


def fail(n, msg):
    sys.exit(f"grade{grade}.txt dòng {n}: {msg}")


for n, line in enumerate((SRC / f"grade{grade}.txt").read_text("utf-8").splitlines(), 1):
    if not line.strip():
        continue
    if line.startswith("## "):
        topics[-1]["groups"].append({"title": line[3:].strip(), "words": []})
        continue
    if line.startswith("# "):
        slug, unit, en, vi = (x.strip() for x in line[2:].split(" | "))
        if not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", slug) or slug in {t["slug"] for t in topics}:
            fail(n, "slug sai hoặc trùng")
        topics.append({"slug": slug, "unit": int(unit), "titleEn": en, "titleVi": vi, "groups": []})
        continue
    if line[:2] in ("~ ", "= ", "? "):
        w = topics[-1]["groups"][-1]["words"][-1]
        f = [x.strip() for x in line[2:].split(" | ")]
        if line[0] == "?" and len(f) == 1:
            w["hint"] = f[0]
        elif line[0] == "=" and len(f) == 2:
            w.setdefault("patterns", []).append({"en": f[0], "vi": f[1]})
        elif line[0] == "~" and len(f) == 3 and f[1] in POS:
            w.setdefault("family", []).append({"word": f[0], "pos": f[1], "meaning": f[2]})
        else:
            fail(n, "dòng bổ sung sai định dạng")
        continue
    f = [x.strip() for x in line.split(" | ")]
    if len(f) not in (8, 9):
        fail(n, f"cần 8 hoặc 9 cột, đang có {len(f)}")
    word, pos, ipa, meaning, cefr, image, example, vi = f[:8]
    if pos not in POS:
        fail(n, "từ loại lạ")
    if not re.fullmatch(r"/[^/]+/", ipa):
        fail(n, "phiên âm phải nằm giữa hai dấu /")
    if cefr not in ("-", "A1", "A2", "B1", "B2"):
        fail(n, "mức CEFR lạ")
    if image != "-" and not (ROOT / f"public/vocab/{image}.svg").exists():
        fail(n, f"thiếu hình public/vocab/{image}.svg")
    marked = re.findall(r"\*([^*]+)\*", example)
    if [m.lower() for m in marked] != [word.lower()]:
        fail(n, "câu ví dụ phải có đúng một *từ* ở dạng gốc")
    if (word.lower(), pos) in words:
        fail(n, "từ bị trùng trong khối")
    words.add((word.lower(), pos))
    w = {"word": word, "pos": pos, "ipa": ipa, "meaning": meaning, "example": example, "exampleVi": vi}
    if cefr != "-":
        w["cefr"] = cefr
    if image != "-":
        w["image"] = image
    if len(f) == 9:
        w["accept"] = [x.strip() for x in f[8].split(";")]
    topics[-1]["groups"][-1]["words"].append(w)

for t in topics:
    for g in t["groups"]:
        if not 6 <= len(g["words"]) <= 8:
            sys.exit(f"{t['slug']} / {g['title']}: mỗi nhóm cần 6 đến 8 từ")
        if len({w["meaning"] for w in g["words"]}) != len(g["words"]):
            sys.exit(f"{t['slug']} / {g['title']}: hai từ trùng nghĩa")

(SRC.parent / f"grade{grade}.json").write_text(json.dumps({"grade": grade, "topics": topics}, ensure_ascii=False, indent=1) + "\n", "utf-8")
print(f"Lớp {grade}: {len(topics)} chủ đề, {len(words)} từ")
