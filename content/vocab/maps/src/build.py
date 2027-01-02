"""Dựng content/vocab/maps/<kiểu>.json và các từ cần thêm vào Từ điển từ src/<kiểu>*.txt: python3 -I content/vocab/maps/src/build.py"""
import json, re, sys
from pathlib import Path

SRC = Path(__file__).resolve().parent
ROOT = SRC.parents[3]
POS = ("n", "v", "adj", "adv", "prep", "pron", "conj", "num", "phr")
KINDS = ("family", "topic", "rhyme")
LEVELS = ("A1", "A2", "B1", "B2")

SEED = ROOT / "src/server/db/seed-data"
# Chỗ trống hai từ của sơ đồ, số nhiều và cách viết khác của từ đã có: không phải mục từ riêng
NOT_ENTRIES = {"busy with", "promise to", "children", "realise", "criticise"}
DICT_POS = {"n": "n.", "v": "v.", "adj": "adj.", "adv": "adv.", "prep": "prep.", "pron": "pron.", "conj": "conj.", "num": "number", "phr": "phr. v."}
cefr, in_dictionary = {}, set()
# Mục của bộ biên soạn lớp 6-9: ["từ", "từ loại", ...
in_dictionary |= {m.lower() for m in re.findall(r'^\s*\["([^"]+)"', (SEED / "dictionary.ts").read_text("utf-8"), re.M)}
for x in json.loads((SEED / "oxford3000.json").read_text("utf-8")):
    k = x["headword"].strip().lower()
    in_dictionary.add(k)
    if x.get("cefr") in LEVELS:
        cefr[k] = min(cefr.get(k, "B2"), x["cefr"])

# Nhóm của sơ đồ cùng vần, theo âm ở cuối từ
def vowel(sound):
    s = sound.strip("/")
    return "Âm dài" if s[1:2] == "ː" else "Âm đôi và âm ba" if s[:2] in ("eɪ", "aɪ", "ɔɪ", "aʊ", "əʊ", "ɪə", "eə", "ʊə") else "Âm ngắn"
bare = lambda ipa: re.sub(r"[/ˈˌ ]", "", ipa)

maps, slugs, errors = [], set(), []
for kind, path in [(k, p) for k in KINDS for p in sorted(SRC.glob(f"{k}*.txt"))]:
    for n, line in enumerate(path.read_text("utf-8").splitlines(), 1):
        if not line.strip():
            continue
        fail = lambda msg: errors.append(f"{path.name} dòng {n}: {msg}")
        if line.startswith("# "):
            slug, tip, *extra = line[2:].split("|")
            if len(extra) != (kind != "family"):
                fail("sơ đồ chủ đề cần đúng một tên nhóm, cùng vần cần đúng một âm, họ từ thì không có")
                continue
            group = {"topic": lambda: {"theme": extra[0]}, "rhyme": lambda: {"theme": vowel(extra[0]), "sound": extra[0]}, "family": dict}[kind]()
            if not re.fullmatch(r"[a-z]+(-[a-z]+)*", slug) or slug in slugs:
                fail("slug sai hoặc trùng")
            slugs.add(slug)
            maps.append({"slug": slug, "kind": kind, "tip": tip, **group, "words": []})
            continue
        f = line.split("|")
        if len(f) not in (7, 8) or any(x != x.strip() or not x for x in f):
            fail(f"cần 7 hoặc 8 cột, không thừa dấu cách, đang có {len(f)}")
            continue
        word, pos, ipa, meaning, image, example, vi = f[:7]
        word, rhyme_at = word.replace("_", ""), word.find("_")
        if (rhyme_at >= 0) != (kind == "rhyme"):
            fail("chỉ từ ở sơ đồ cùng vần mới có một dấu _ trước phần cùng vần")
        if kind == "rhyme" and not bare(ipa).endswith(bare(maps[-1]["sound"])):
            fail(f"{word} {ipa} không kết thúc bằng âm {maps[-1]['sound']}")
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
        if kind == "rhyme":
            w["rhymeAt"] = rhyme_at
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
    # Từ ở giữa sơ đồ chủ đề chỉ là tên chủ đề nên được trùng; các từ cần học thì không.
    # Sơ đồ cùng vần luyện phát âm và chính tả nên được lấy lại từ của hai kiểu kia
    for w in ws if m["kind"] == "topic" else everyone:
        key = (m["kind"] == "rhyme", w["word"])
        if key in seen:
            errors.append(f"{w['word']}: có ở cả {seen[key]} và {m['slug']}")
        seen[key] = m["slug"]
if errors:
    sys.exit("\n".join(errors))

level = lambda m: LEVELS.index(m["hub"].get("cefr", "B2"))
for kind in KINDS:
    group = [m for m in maps if m["kind"] == kind]
    # Họ từ: dễ trước, khó sau theo mức của từ gốc. Chủ đề, cùng vần: giữ thứ tự soạn, vì xếp theo nhóm
    if kind == "family":
        group.sort(key=level)
    words = {w["word"].lower() for m in group for w in [m["hub"], *m["words"]]}
    (SRC.parent / f"{kind}.json").write_text(json.dumps(group, ensure_ascii=False, indent=1) + "\n", "utf-8")
    print(f"{kind}: {len(group)} sơ đồ, {len(words)} từ, {sum(w in cefr for w in words)} từ thuộc Oxford 3000")

# Từ ngoài bộ Oxford và bộ biên soạn: đưa vào Từ điển qua db:update-content. Không đoán mức CEFR
extra = {}
for m in maps:
    for w in [m["hub"], *m["words"]]:
        k = w["word"].lower()
        if k not in in_dictionary and k not in NOT_ENTRIES and k not in extra:
            pos = "phr." if w["pos"] == "phr" and k.startswith("as ") else DICT_POS[w["pos"]]
            extra[k] = {"headword": w["word"], "ipa": w["ipa"], "pos": pos, "cefr": None, "meaningVi": w["meaning"], "example": w["example"].replace("*", ""), "exampleVi": w["exampleVi"]}
(SEED / "mind-map-words.json").write_text("[" + ",\n".join(json.dumps(extra[k], ensure_ascii=False) for k in sorted(extra)) + "]\n", "utf-8")
print(f"Từ điển: {len(extra)} từ ngoài bộ có sẵn")
