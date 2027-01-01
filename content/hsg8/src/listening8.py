"""Thêm phần Nghe (2 bài, 11 câu) vào đầu Bộ đề HSG lớp 8 đã có. Chạy: python3 listening8.py [số đề…], ví dụ 01.
Nội dung ở listening/NN.txt: #CAST (tên=giọng Kokoro; …), #LA, #LAQ (5), #LB, #LBQ (6); quy ước từng dòng như hsg9/src/kit9_txt.py.
Các bài cũ chỉ đánh lại số thứ tự, nội dung giữ nguyên. Chạy lại nhiều lần được. Sinh lại đề bằng bdNN.py hoặc kit8_txt.py thì phải chạy lại file này.
Đổi lời bài nghe thì chạy lại make_audio.py."""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE.parents[1] / "hsg9" / "src"))
import kit9_txt as k9  # noqa: E402

SRC = HERE / "listening"


def read(n):
    raw = (SRC / f"{n}.txt").read_text(encoding="utf-8")
    sec = {k: v.strip() for k, v in re.findall(r"^#(\w+)\n(.*?)(?=^#|\Z)", raw, re.S | re.M)}
    cast = {a.strip(): b.strip() for a, b in (x.split("=") for x in sec["CAST"].split(";"))}
    return sec, cast


def build(n):
    sec, cast = read(n)
    k9.kit6.rng.seed(8800 + int(n)); k9.kit6.bag.clear()
    k9.voice_of = lambda _n, _i, who: cast[who]
    rows = lambda k: [k9.curl(x) for x in sec[k].split("\n") if x.strip()]
    (ia, wa, ta), (ib, wb, tb) = k9.script(sec["LA"], n, 1), k9.script(sec["LB"], n, 2)
    url = lambda i: f"/audio/hsg8/HSG8-BD{n}-{i}.mp3"
    la, lb = [k9.LAQ(x, ta) for x in rows("LAQ")], [k9.LBQ(x, tb) for x in rows("LBQ")]
    assert (len(la), len(lb)) == (5, 6), (len(la), len(lb))
    new = [
        k9.group(1, "LISTENING", "Nghe và chọn đáp án đúng", f"{ia} Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.", la, wa, transcript=ta, maxPlays=2, audioUrl=url(1)),
        k9.group(2, "LISTENING", "Nghe và điền từ", f"{ib} Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.", lb, wb, transcript=tb, maxPlays=2, audioUrl=url(2))]
    path = HERE.parent / f"HSG8-BD{n}.json"
    d = json.loads(path.read_text(encoding="utf-8"))
    old = [g for g in d["groups"] if g["part"] != "LISTENING"]
    for i, g in enumerate(old, 3): g["title"] = re.sub(r"^Bài \d+\.", f"Bài {i}.", g["title"])
    d["groups"] = new + old
    d["durationMinutes"] = 85
    d["sourceNote"] = d["sourceNote"].replace("ngữ cảnh và bài đọc được", "ngữ cảnh, bài đọc và bài nghe được")
    path.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(n, "ok", [q["correctIndex"] for q in la])


if __name__ == "__main__":
    for n in sys.argv[1:] or sorted(p.stem for p in SRC.glob("*.txt")): build(n)
