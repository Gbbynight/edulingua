"""Thêm phần Nghe (2 bài, 11 câu) vào đầu Bộ đề HSG lớp 8 đã có. Chạy: python3 listening8.py [số đề…], ví dụ 01; không ghi số là chạy hết.
Nội dung ở listening/NN.txt: #LA, #LAQ (5), #LB, #LBQ (6); quy ước từng dòng như hsg9/src/kit9_txt.py. Lí do sai ghi "-" là bài nghe không nhắc tới.
Giọng đọc chọn theo tên nhân vật (NAMES); hai người cùng giới trong một bài tự nhận hai giọng khác nhau.
Các bài cũ chỉ đánh lại số thứ tự, nội dung giữ nguyên. Chạy lại nhiều lần được. Sinh lại đề bằng bdNN.py hoặc kit8_txt.py thì phải chạy lại file này.
Đổi lời bài nghe thì chạy lại make_audio.py."""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE.parents[1] / "hsg9" / "src"))
import kit9_txt as k9  # noqa: E402

SRC = HERE / "listening"
NAMES = {
    "F": "Chloe|Mia|Lily|Emma|Ruby|Ella|Sophie|Grace|Anna|Lucy|Zoe|Nora|Kate|Megan|Holly|Molly|Mrs Lane|Mrs Reed|Miss Hill|Mrs Fox|Mrs Park|Woman|Nurse|Mum|Grandma|Receptionist|Teacher|Presenter|Librarian".split("|"),
    "M": "Adam|Ben|Jake|Leo|Oscar|Sam|Tom|Max|Harry|Noah|Dan|Luke|Jack|Mr Stone|Mr West|Mr Green|Mr Ford|Mr Bell|Man|Dad|Grandpa|Guide|Coach|Ranger|Clerk|Driver|Manager|Officer|Farmer".split("|"),
}
VOICES = {"F": ("bf_isabella", "bf_emma"), "M": ("bm_george", "bm_fable")}


def cast_of(n, i, transcript):
    """Giọng của từng nhân vật trong một bài; đề chẵn, lẻ và bài 1, bài 2 đổi giọng cho đỡ đều."""
    used, cast = {"F": 0, "M": 0}, {}
    for line in transcript.split("\n"):
        who = line.split(": ", 1)[0]
        if who in cast: continue
        sex = next(s for s in NAMES if who in NAMES[s])
        cast[who] = VOICES[sex][(used[sex] + int(n) + i) % 2]
        used[sex] += 1
    assert len(set(cast.values())) == len(cast), cast
    return cast


def build(n):
    raw = (SRC / f"{n}.txt").read_text(encoding="utf-8")
    sec = {k: v.strip() for k, v in re.findall(r"^#(\w+)\n(.*?)(?=^#|\Z)", raw, re.S | re.M)}
    k9.kit6.rng.seed(8800 + int(n)); k9.kit6.bag.clear()
    k9.voice_of = lambda _n, _i, who: who
    rows = lambda k: [k9.curl(x) for x in sec[k].split("\n") if x.strip()]
    (ia, wa, ta), (ib, wb, tb) = k9.script(sec["LA"], n, 1), k9.script(sec["LB"], n, 2)
    cast_of(n, 1, ta); cast_of(n, 2, tb)
    url = lambda i: f"/audio/hsg8/HSG8-BD{n}-{i}.mp3"

    def mcq(x):
        c = x.split("|")
        assert len(c) == 8, x
        c[6] = ";".join("Bài nghe không nhắc tới chi tiết này" if y.strip() == "-" else y for y in c[6].split(";"))
        return k9.LAQ("|".join(c), ta)
    la, lb = [mcq(x) for x in rows("LAQ")], [k9.LBQ(x, tb) for x in rows("LBQ")]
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
    words = [sum(len(x.split(": ", 1)[1].split()) for x in t.split("\n")) for t in (ta, tb)]
    print(n, "ok", [q["correctIndex"] for q in la], words)


if __name__ == "__main__":
    for n in sys.argv[1:] or sorted((p.stem for p in SRC.glob("*.txt")), key=int):
        try: build(n)
        except (AssertionError, KeyError, StopIteration, ValueError, IndexError) as e: print(f"!! {n}: {type(e).__name__} {str(e)[:300]}")
