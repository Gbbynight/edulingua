"""Thêm phần Nghe (2 bài, 10 câu) vào đầu Bộ đề HSG lớp 7 đã có. Chạy: python3 listening7.py [số đề…], ví dụ 01.
Nội dung ở listening/*.txt, mỗi đề một khối mở đầu bằng "=== NN":
  A lời giới thiệu, dòng kế là từ mới "từ: nghĩa; từ: nghĩa", rồi lời bài nghe "Tên: câu nói";
  5 dòng "? câu hỏi|đúng|3 sai|câu làm chứng|lí do sai;lí do sai;lí do sai|bản dịch";
  B như A, rồi 5 dòng "> ghi chú có ___|cách trả lời//cách khác|câu làm chứng|bản dịch".
Giọng từng nhân vật ở VOICES. Các bài cũ chỉ đánh lại số thứ tự, nội dung giữ nguyên. Chạy lại nhiều lần được; sinh lại đề bằng bdNN.py
hoặc kit7_txt.py thì phải chạy lại file này. Đổi lời bài nghe thì chạy lại make_audio.py."""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE.parents[1] / "hsg9" / "src"))
import kit9_txt as k9  # noqa: E402

VOICES = {"bf_emma": "Mum Mrs Woman Guide Aunt Receptionist Teacher Nurse Librarian Presenter", "bm_george": "Dad Mr Man Uncle Grandpa Coach Driver Manager Doctor", "bf_isabella": "Anna Lucy Kate Lan Sally Grace Ruby Helen Mia",
          "bf_alice": "Emma Mai Jane Rose Amy Ella Zoe Sophie Nina", "bf_lily": "Lily Hoa Alice Daisy Megan Chloe Laura Vicky", "bm_lewis": "Tom Jack Peter Sam Harry Oliver Max Luke Henry",
          "bm_daniel": "Ben Nam David Leo Mark Ryan Alex Paul Jim", "bm_fable": "Nick Minh Adam Tony Joe Danny Simon Will Eric"}
VOICE = {name: v for v, names in VOICES.items() for name in names.split()}
voice_of = lambda who: VOICE[who.split()[0]]


def sets():
    """{"01": {"A": (giới thiệu, từ mới, lời), "AQ": […], "B": …, "BQ": […]}}"""
    out = {}
    for f in sorted((HERE / "listening").glob("*.txt")):
        for block in re.split(r"^=== ", f.read_text(encoding="utf-8"), flags=re.M)[1:]:
            n, _, body = block.partition("\n"); n = n.strip()
            assert n not in out, f"trùng đề {n}"
            a, b = re.split(r"^B ", re.sub(r"^A ", "", body.strip()), flags=re.M)
            d = {}
            for key, part, mark in (("A", a, "? "), ("B", b, "> ")):
                rows = [x.strip() for x in part.split("\n") if x.strip()]
                d[key] = "\n".join(x for x in rows if not x.startswith(mark)); d[key + "Q"] = [k9.curl(x[2:]) for x in rows if x.startswith(mark)]
            out[n] = d
    return out


def build(n, s):
    k9.kit6.rng.seed(7800 + int(n)); k9.kit6.bag.clear()
    k9.voice_of = lambda _n, _i, who: voice_of(who)
    (ia, wa, ta), (ib, wb, tb) = k9.script(s["A"], n, 1), k9.script(s["B"], n, 2)
    assert (len(s["AQ"]), len(s["BQ"])) == (5, 5), (len(s["AQ"]), len(s["BQ"]))
    url = lambda i: f"/audio/hsg7/HSG7-BD{n}-{i}.mp3"
    new = [
        k9.group(1, "LISTENING", "Nghe và chọn đáp án đúng", f"{ia} Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.", [k9.LAQ(x, ta) for x in s["AQ"]], wa, transcript=ta, maxPlays=2, audioUrl=url(1)),
        k9.group(2, "LISTENING", "Nghe và điền từ", f"{ib} Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.", [k9.LBQ(x, tb) for x in s["BQ"]], wb, transcript=tb, maxPlays=2, audioUrl=url(2))]
    for q in new[1]["questions"]:
        assert all(" " not in x for x in q["accepted"]) and q["prompt"].count("___") == 1, q["prompt"]
        q["accepted"] += [x.replace("-", " ") for x in q["accepted"] if "-" in x]  # "thirty five" viết thiếu gạch nối vẫn đúng
    path = HERE.parent / f"HSG7-BD{n}.json"
    d = json.loads(path.read_text(encoding="utf-8"))
    old = [g for g in d["groups"] if g["part"] != "LISTENING"]
    for i, g in enumerate(old, 3): g["title"] = re.sub(r"^Bài \d+\.", f"Bài {i}.", g["title"])
    d["groups"], d["durationMinutes"] = new + old, 85
    # Giữ nguyên sourceNote: đổi thì trang quản trị không coi là "chỉ thêm phần Nghe" và bỏ qua khi nhập nhiều file
    path.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    return [len(" ".join(x.split(": ", 1)[1] for x in t.split("\n")).split()) for t in (ta, tb)]


if __name__ == "__main__":
    every, bad = sets(), 0
    for n in sys.argv[1:] or every:
        try: print(n, build(n, every[n]), end="  ")
        except (AssertionError, KeyError, ValueError, IndexError, TypeError) as e: bad += 1; print(f"\n!! {n}: {type(e).__name__} {str(e)[:300]}")
    print(); sys.exit(bad > 0)
