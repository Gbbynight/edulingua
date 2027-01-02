"""Sinh content/placement/blocks.json từ blocks.txt; thêm tham số <kokoro.onnx> <voices.bin> thì tạo luôn file nghe còn thiếu.
Mỗi khối "=== <lớp><đề>" là một chặng 18 câu. Dòng đầu chữ cái:
  V từ vựng, G ngữ pháp, Q câu hỏi của bài đọc/nghe ngay trên: "câu|đúng|3 sai|lời giải"   T điền từ: "câu|đáp án//đáp án khác|lời giải"
  P phát âm, S trọng âm: "3 từ giống|từ khác|lời giải"   O sắp xếp từ   C viết câu từ gợi ý   W viết lại câu: "câu gốc|phần cho sẵn|phần viết tiếp//cách khác|lời giải"
  R bài đọc, L bài nghe: tên bài, các dòng sau là nội dung.
Đổi lời bài nghe thì xóa file MP3 cũ rồi chạy lại kèm hai tham số."""
import json, pathlib, random, re, sys
H = pathlib.Path(__file__).resolve().parent
ROOT = H.parents[2]
SK = {"V": "VOCABULARY", "G": "GRAMMAR", "T": "GRAMMAR", "P": "PRONUNCIATION", "S": "PRONUNCIATION", "O": "WRITING", "C": "WRITING", "W": "WRITING"}
ORDER = ["VOCABULARY", "GRAMMAR", "PRONUNCIATION", "READING", "LISTENING", "WRITING"]
WANT = {"VOCABULARY": 3, "GRAMMAR": 4, "PRONUNCIATION": 2, "READING": 3, "LISTENING": 3, "WRITING": 3}
# Học sinh chép lại cả câu bằng dạng rút gọn vẫn được chấm đúng
SHORT = [("It is", "It's"), ("is not", "isn't"), ("I have", "I've"), ("doesn't", "does not"), ("don't", "do not")]
blocks = []
for raw in re.split(r"^=== ", (H / "blocks.txt").read_text(encoding="utf-8"), flags=re.M)[1:]:
    name, _, body = raw.partition("\n")
    grade, form = int(name[0]), name[1]
    b = {"grade": grade, "form": form, "groups": [], "items": []}
    n, spots, group = {}, {}, None

    def add(skill, kind, prompt, answer, why, options=None, **kw):
        n[skill] = n.get(skill, 0) + 1
        it = {"id": f"p{name}-{skill[:3].lower()}{n[skill]}", "skill": skill, "kind": kind, "prompt": prompt}
        if options:
            # Rải đáp án đúng đều bốn vị trí, cố định theo câu
            assert len(set(options)) == 4, (name, prompt)
            rnd = random.Random(it["id"]); bag = spots.setdefault("b", [])
            if not bag: bag.extend(rnd.sample(range(4), 4))
            at, rest = bag.pop(), options[1:]; rnd.shuffle(rest); rest.insert(at, options[0])
            it["options"], it["answer"] = rest, {"correctIndex": at}
        else: it["answer"] = {"accepted": answer}
        b["items"].append({**it, "explanationVi": why, **kw})

    def free(xs):  # thiếu dấu phẩy không tính là sai
        out = []
        for x in xs:
            for y in (x, x.replace(",", "")):
                if y not in out: out.append(y)
        return out

    for line in body.strip().split("\n"):
        m = re.match(r"([VGTPSOCWRLQ]) (.+)$", line) if not (group and group.get("open") and re.match(r"\w+: ", line)) else None
        if not m:
            g = b["groups"][-1]; key = "transcript" if g["skill"] == "LISTENING" else "passage"
            g[key] = (g[key] + "\n" + line).strip(); continue
        k, f = m[1], m[2].split("|")
        if k in "RL":
            skill = "READING" if k == "R" else "LISTENING"
            group = {"open": True}
            b["groups"].append({"id": f"p{name}-{'read' if k == 'R' else 'listen'}", "skill": skill, "title": f[0],
                "instructions": "Đọc đoạn văn rồi chọn đáp án đúng." if k == "R" else "Đọc câu hỏi trước, rồi nghe và chọn đáp án đúng. Em được nghe hai lần.",
                **({"passage": ""} if k == "R" else {"transcript": "", "audioUrl": f"/audio/placement/P{name}.mp3", "maxPlays": 2})})
        elif k == "Q": g = b["groups"][-1]; add(g["skill"], "MCQ", f[0], None, f[5], f[1:5], groupId=g["id"])
        elif k in "VG": add(SK[k], "MCQ", f[0], None, f[5], f[1:5])
        elif k == "T": add(SK[k], "TEXT", f[0], f[1].split("//"), f[2])
        elif k in "PS":
            head = "Chọn từ có phần gạch chân phát âm khác ba từ còn lại:" if k == "P" else "Chọn từ có trọng âm chính khác ba từ còn lại:"
            add(SK[k], "MCQ", head, None, f[4], [f[3], *f[:3]])
        elif k in "OC": add(SK[k], "TEXT", ("Sắp xếp các từ thành câu hoàn chỉnh: " if k == "O" else "Viết câu hoàn chỉnh từ các từ gợi ý: ") + f[0], free(f[1].split("//")), f[2])
        else: add(SK[k], "TEXT", f"Viết lại câu, giữ nguyên nghĩa: {f[0]}\n→ {f[1]} ___", free([x for r in f[2].split("//") for x in (f"{f[1]} {r}", r, *(f"{f[1].replace(a, c)} {r}" for a, c in SHORT if a in f[1]))]), f[3])
    assert n == WANT, (name, n)
    b["items"].sort(key=lambda i: ORDER.index(i["skill"]))
    blocks.append(b)
assert [(b["grade"], b["form"]) for b in blocks] == [(g, f) for g in (6, 7, 8, 9) for f in "AB"]
(H.parent / "blocks.json").write_text(json.dumps(blocks, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
print(len(blocks), "chặng,", sum(len(b["items"]) for b in blocks), "câu")

if len(sys.argv) > 2:
    sys.path.insert(0, str(ROOT / "content/hsg7/src"))
    import make_audio as ma  # cùng máy đọc với phần Nghe lớp 7
    from listening7 import VOICE
    VOICE.update({"Maya": "bf_isabella"})
    ma.OUT = ROOT / "public/audio/placement"; ma.OUT.mkdir(parents=True, exist_ok=True)
    tts = ma.load(sys.argv[1], sys.argv[2])
    for b in blocks:
        key = f"P{b['grade']}{b['form']}"
        if (ma.OUT / f"{key}.mp3").exists(): continue
        ma.SPEED = {6: 0.8, 7: 0.85, 8: 0.9, 9: 0.92}[b["grade"]]
        g = next(g for g in b["groups"] if g["skill"] == "LISTENING")
        print(key, ma.one(tts, key, g["transcript"].split("\n"))[1], "giây", flush=True)
