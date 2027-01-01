"""Thêm phần Nghe (2 bài, 10 câu) vào đầu Bộ đề HSG lớp 6 đã có. Chạy: python3 listening6.py [số đề…], ví dụ 01.
Nội dung ở listening/NN.txt, mỗi dòng một câu, các ô ngăn bằng "|", phương án đúng viết đầu tiên (máy tự rải vị trí A–D):
#LA, #LB: dòng đầu là lời giới thiệu; dòng hai "từ: nghĩa; từ: nghĩa"; còn lại là lời bài nghe "Tên: câu nói" (không dùng chữ số).
#LAQ (6): câu hỏi|đúng|3 phương án sai|câu làm chứng trong bài|3 lí do sai|bản dịch.
#LBQ (4): dòng ghi chú có ___|cách trả lời, ngăn bằng "//"|câu làm chứng|bản dịch.
Các bài cũ chỉ đánh lại số thứ tự, nội dung giữ nguyên. Chạy lại nhiều lần được. Sinh lại đề bằng bdNN.py hoặc kit6.py thì phải chạy lại file này.
Đổi lời bài nghe thì chạy lại make_audio.py và content/listening/src/align.py."""
import json, pathlib, re, sys
sys.dont_write_bytecode = True
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import kit6  # noqa: E402
from kit6 import curl, cut, ex, stop, three  # noqa: E402

SRC = HERE / "listening"
MINUTES = 15  # cộng thêm vào thời gian làm bài
# Giọng đọc Kokoro: trẻ em và người lớn mỗi bên hai giọng; hai người trong một bài luôn khác giọng
GIRLS = "Amy Anna Ella Emma Grace Hannah Jane Jenny Kate Lan Lily Lisa Lucy Mary Mia Molly Nina Rose Ruby Sally Sara Sue Zoe".split()
BOYS = "Adam Alex Ben Billy Dan David Eric Harry Jack James Jim Leo Luke Mark Max Nam Nick Oscar Paul Peter Sam Tim Toby Tom".split()
WOMEN = ("Mum", "Grandma", "Aunt", "Miss", "Mrs", "Nurse", "Woman", "Waitress", "Coach Kim", "Guide Helen")
MEN = ("Dad", "Grandpa", "Uncle", "Mr", "Man", "Doctor", "Driver", "Waiter", "Farmer", "Guard", "Robot", "Baker", "Presenter", "Guide", "Coach")


def kind(who):
    if who in GIRLS: return "girl"
    if who in BOYS: return "boy"
    if who.startswith(WOMEN): return "woman"
    if who.startswith(MEN): return "man"
    raise AssertionError(f"chưa khai báo giọng cho {who}")


def voices(names):
    order = {"girl": ("bf_isabella", "bf_emma"), "woman": ("bf_emma", "bf_isabella"), "boy": ("bm_fable", "bm_george"), "man": ("bm_george", "bm_fable")}
    out = {}
    for who in sorted(names, key=lambda w: (kind(w) in ("girl", "boy"), w)):  # người lớn chọn giọng trước
        out[who] = next(v for v in order[kind(who)] if v not in out.values())
    return out


def sections(n):
    raw = (SRC / f"{n}.txt").read_text(encoding="utf-8")
    return {k: v.strip() for k, v in re.findall(r"^#(\w+)\n(.*?)(?=^#|\Z)", raw, re.S | re.M)}


def script(raw):
    intro, words, *lines = [x.strip() for x in raw.split("\n") if x.strip()]
    for x in lines:
        said = x.partition(": ")[2]
        assert said and len(said) <= 200 and ":" not in said and not re.search(r'[\d“”"|]', said), x
    assert len(voices({x.partition(": ")[0] for x in lines})) == 2, lines
    return intro, "\n".join("• " + x.strip() + "." for x in words.split(";")), "\n".join(lines)


def quoted(ev, text):
    flat = " ".join(x.partition(": ")[2] for x in text.split("\n")).lower()
    for part in ev.split("…"): assert part.strip().lower().rstrip(".,") in flat, ("câu làm chứng không có trong bài", ev)
    return f"“{ev}”"


def choose(line, text):
    p, a, b, c, d, ev, why, vi = cut(line, 8)
    return kit6.mcq("Nghe hiểu", "Listening", p, a, [b, c, d], "Nghe kĩ câu có chứa thông tin; phương án sai thường dùng lại từ trong bài nghe nhưng khác ý.", quoted(ev, text), three(why), vi, p.replace("___", a) if "___" in p else f"{p} {stop(a)}")


def fill(line, text):
    p, a, ev, vi = cut(line, 4)
    assert p.count("___") == 1, p
    return kit6.text("Nghe điền từ", "Listening", p, ex(a), "Đọc trước dòng ghi chú để đoán loại từ cần điền (tên nơi chốn, số, ngày, danh từ…), rồi nghe để điền.", quoted(ev, text), vi, p.replace("___", ex(a)[0]))


def build(n):
    sec = sections(n)
    kit6.rng.seed(6600 + int(n)); kit6.bag.clear()
    rows = lambda k: [curl(x) for x in sec[k].split("\n") if x.strip()]
    (ia, wa, ta), (ib, wb, tb) = script(sec["LA"]), script(sec["LB"])
    la, lb = [choose(x, ta) for x in rows("LAQ")], [fill(x, tb) for x in rows("LBQ")]
    assert (len(la), len(lb)) == (6, 4), (n, len(la), len(lb))
    path = HERE.parent / f"HSG6-BD{n}.json"
    d = json.loads(path.read_text(encoding="utf-8"))
    def group(i, title, ins, words, transcript, qs):
        return {"part": "LISTENING", "title": f"Bài {i}. {title}", "instructions": ins, "summaryVi": words, "transcript": transcript, "maxPlays": 2, "audioUrl": f"/audio/hsg6/HSG6-BD{n}-{i}.mp3", "questions": qs}
    old = [g for g in d["groups"] if g["part"] != "LISTENING"]
    if len(old) == len(d["groups"]): d["durationMinutes"] += MINUTES
    for i, g in enumerate(old, 3): g["title"] = re.sub(r"^Bài \d+\.", f"Bài {i}.", g["title"])
    d["groups"] = [
        group(1, "Nghe và chọn đáp án đúng", f"{ia} Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.", wa, ta, la),
        group(2, "Nghe và điền từ", f"{ib} Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.", wb, tb, lb), *old]
    path.write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")


if __name__ == "__main__":
    nums = sys.argv[1:] or sorted((p.stem for p in SRC.glob("*.txt")), key=int)
    for n in nums:
        try: build(n)
        except AssertionError as e: print(n, "LỖI", e)
    print(len(nums), "đề")
