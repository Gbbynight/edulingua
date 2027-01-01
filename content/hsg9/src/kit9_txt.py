"""Soạn Bộ đề HSG lớp 9 từ Bộ đề 53 (mã HSG9-BD57) bằng tệp chữ sets/NN.txt, NN là số trong mã. Chạy: python3 kit9_txt.py [số…].
Khuôn đề y như Bộ đề 3–52 (kit9.py): 73 câu, 11 bài, 105 phút. Mỗi dòng một câu, các ô ngăn bằng "|", các cách trả lời ngăn bằng "//",
{a/b} = a hoặc b; phương án đúng viết đầu tiên, khuôn tự rải vị trí A–D. Các phần:
#LA, #LB: dòng đầu lời giới thiệu; dòng hai "từ: nghĩa; từ: nghĩa"; còn lại là lời bài nghe "Tên: câu nói" (giọng khai báo ở voices9.py).
#LAQ (5): câu hỏi|đúng|3 sai|câu làm chứng|3 lí do sai|bản dịch.   #LBQ (6): dòng ghi chú có ___|cách trả lời|câu làm chứng|bản dịch.
#MG, #MV, #MC (tổng 12): ngữ pháp, từ vựng, giao tiếp: câu|đúng|3 sai|quy tắc|3 lí do sai|bản dịch.
#W (8): câu (TỪ GỐC)|cách trả lời|quy tắc|bản dịch[|phiên âm].   #E (5): câu có [phần sai]|cách sửa|quy tắc|bản dịch.   #P (5): câu có ___|…
#C (8 chỗ trống): {đúng/sai/sai/sai;quy tắc^lí do sai^lí do sai^lí do sai}, #CV bản dịch đánh dấu (1)…(8).   #O (8): {=từ/từ;quy tắc}, #OV.
#R, #RV, #RQ (5): câu hỏi|đúng|3 sai|câu làm chứng|bản dịch.
#X (6): câu gốc → câu có ___|cách trả lời|quy tắc|bản dịch.   #K (5): câu gốc (TỪ) → câu có ___|cách trả lời|quy tắc|bản dịch.
Đổi lời bài nghe thì chạy lại make_audio.py cho đề đó."""
import itertools, json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE.parents[1] / "hsg6" / "src"))
import kit6  # noqa: E402
from dsl import variants  # noqa: E402
from kit6 import cut, curl, ex, stop, cap, three  # noqa: E402
from voices9 import voice_of  # noqa: E402
IPA = json.loads((HERE / "ipa9.json").read_text(encoding="utf-8"))
kit6.IPA.clear(); kit6.IPA.update(IPA)

NEG = [("did not", "didn't"), ("does not", "doesn't"), ("do not", "don't"), ("was not", "wasn't"), ("were not", "weren't"), ("is not", "isn't"), ("are not", "aren't"), ("had not", "hadn't"), ("has not", "hasn't"),
       ("have not", "haven't"), ("will not", "won't"), ("would not", "wouldn't"), ("could not", "couldn't"), ("cannot", "can't"), ("should not", "shouldn't"), ("must not", "mustn't"), ("need not", "needn't")]

def rewrite(line, section):
    """Viết lại câu: chỗ trống ở đâu cũng được; tự nhận thêm dạng viết tắt, đầy đủ và chính tả Anh–Mỹ."""
    p, a, rule, vi = cut(line, 4)
    orig, new = [x.strip() for x in p.split("→")]
    assert new.count("___") == 1, p
    acc = ex(a)
    word = re.search(r"\(([A-Z']+)\)$", orig)
    if "từ cho sẵn" in section:
        assert re.search(rf"\b{re.escape(word[1])}\b", acc[0], re.I), (word[1], acc[0])
    full = list(kit6.short(new, acc))
    for x in list(full):
        for long, s in NEG:
            if re.search(rf"\b{long}\b(?! (I|you|he|she|it|we|they)\b)", x, re.I): full.append(re.sub(rf"\b{long}\b", s, x))
            if s in x and not re.search(rf"{s} (I|you|he|she|it|we|they)\b", x): full.append(x.replace(s, long))
    full = list(dict.fromkeys(x for y in full for x in variants([y])))[:200]
    say = cap(new.replace("___", acc[0]))
    return kit6.text(section, "Writing", f"{orig} → {new}", full, rule, f"→ {acc[0]}", vi, say)

def script(raw, n, i):
    intro, words, *lines = [x.strip() for x in raw.split("\n") if x.strip()]
    voices = {}
    for x in lines:
        who, _, said = x.partition(": ")
        assert said and len(said) <= 230 and ":" not in said and not re.search(r'[\d“”"]', said), x
        voices[who] = voice_of(n, i, who)
    assert len(set(voices.values())) == len(voices), voices
    return intro, "\n".join("• " + x.strip() + "." for x in words.split(";")), "\n".join(lines)

def quoted(ev, text):
    flat = " ".join(x.partition(": ")[2] for x in text.split("\n")).lower()
    for part in ev.split("…"): assert part.strip().lower().rstrip(".,") in flat, ev
    return f"“{ev}”"

def LAQ(line, text):
    p, a, b, c, d, ev, why, vi = cut(line, 8)
    say = p.replace("___", a) if "___" in p else f"{p} {stop(a)}"
    return kit6.mcq("Nghe hiểu", "Listening", p, a, [b, c, d], "Nghe kĩ câu có chứa thông tin; phương án sai thường dùng lại từ trong bài nghe nhưng khác ý.", quoted(ev, text), three(why), vi, say)

def LBQ(line, text):
    p, a, ev, vi = cut(line, 4)
    acc = ex(a)
    return kit6.text("Nghe điền từ", "Listening", p, acc, "Đọc trước dòng ghi chú để đoán loại từ cần điền (tên nơi chốn, số, ngày, danh từ…), rồi nghe để điền.", quoted(ev, text), vi, p.replace("___", acc[0]))

def M(line, section):
    q = kit6.M(line)
    return {**q, "section": section, "skill": "Grammar" if section == "Ngữ pháp" else "Vocabulary"}

def W(line):
    f = [x.strip() for x in line.split("|")]
    if len(f) == 5: kit6.IPA[f[1].split("//")[0].lower()] = [f"/{f[4]}/", f[2].rstrip(".").split(": ", 1)[-1]]
    return {**kit6.W("|".join(f[:4])), "skill": "Vocabulary"}

def E(line): return {**kit6.E(line), "section": "Sửa lỗi", "skill": "Grammar"}
def P(line):
    q = kit6.P(line)
    return {**q, "skill": "Vocabulary", "prompt": q["prompt"].split("\n", 1)[1]}

def gaps(en, vi):
    """Như kit6.C nhưng tám chỗ trống, có lí do riêng cho từng phương án sai."""
    en, vi = [curl(x) for x in kit6.split(en)], [curl(x) for x in kit6.split(vi)]
    assert len(en) == len(vi), (len(en), len(vi))
    items = [x.split(";", 1) for p in en for x in re.findall(r"\{(.+?)\}", p)]
    assert len(items) == 8, len(items)
    free = items[0][0].startswith("=")
    opts = [x[0].lstrip("=").strip().split("/") for x in items]
    n = itertools.count(1)
    marked = [re.sub(r"\{.+?\}", lambda _: f"⟦{next(n)}⟧", p) for p in en]
    qs = []
    for i, (o, it) in enumerate(zip(opts, items), 1):
        rule, *bad = [x.strip() for x in it[1].split("^")]; rule = stop(cap(rule))
        assert len(bad) == (0 if free else 3), it
        s = next(x for p in marked for x in kit6.sentences(p) if f"⟦{i}⟧" in x)
        v = [x for p in vi for x in kit6.sentences(p) if f"({i})" in x]
        assert len(v) == 1, (i, "bản dịch thiếu dấu")
        v = re.sub(r"\s+", " ", re.sub(r"\(\d\)\s*", "", v[0]))
        prompt = f"Chỗ trống ({i}): " + re.sub(r"⟦(\d)⟧", lambda g: "___" if int(g[1]) == i else f"({g[1]}) …", s)
        say = cap(re.sub(r"⟦(\d)⟧", lambda g: opts[int(g[1]) - 1][0], s))
        if free: qs.append(kit6.text("Điền từ vào đoạn văn", "Reading", prompt, o, rule, f"Câu hoàn chỉnh: {say}", v, say))
        else: qs.append(kit6.mcq("Điền từ vào đoạn văn", "Reading", prompt, o[0], o[1:], rule, f"Câu hoàn chỉnh: {say}", three(";".join(bad)), v, say))
    return qs, "\n\n".join(re.sub(r"⟦(\d)⟧", r"(\1) ___", p) for p in marked), "\n\n".join(vi)

def group(i, part, title, ins, qs, summ, **more): return {"part": part, "title": f"Bài {i}. {title}", "instructions": ins, "summaryVi": summ, **more, "questions": qs}

def build(n):
    kit6.rng.seed(9000 + n); kit6.bag.clear()
    raw = (HERE / "sets" / f"{n}.txt").read_text(encoding="utf-8")
    raw = re.sub(r"^%%.*\n", "", raw, flags=re.M)  # dòng bỏ đi
    sec = {k: v.strip() for k, v in re.findall(r"^#(\w+)\n(.*?)(?=^#|\Z)", raw, re.S | re.M)}
    rows = lambda k: [curl(x) for x in sec.get(k, "").split("\n") if x.strip()]
    url = lambda i: f"/audio/hsg9/HSG9-BD{n}-{i}.mp3"
    (ia, wa, ta), (ib, wb, tb) = script(sec["LA"], n, 1), script(sec["LB"], n, 2)
    topic, rtopic, otopic = [x.strip() for x in sec["T"].split("|")]  # chủ đề của ba bài đọc, dùng trong lời hướng dẫn
    c, cen, cvi = gaps(sec["C"], sec["CV"])
    la = [LAQ(x, ta) for x in rows("LAQ")]
    mc = [M(x, s) for k, s in (("MG", "Ngữ pháp"), ("MV", "Từ vựng"), ("MC", "Giao tiếp")) for x in rows(k)]
    rq = [kit6.RQ(x) for x in rows("RQ")]
    o, oen, ovi = gaps(sec["O"], sec["OV"])
    en, vi = kit6.split(curl(sec["R"])), kit6.split(curl(sec["RV"])); assert len(en) == len(vi), "RV"
    for q in rq: assert re.sub(r"[“”.]", "", q["whyCorrect"].split(": ", 1)[1]) in re.sub(r"[“”.]", "", " ".join(en)), q["whyCorrect"]
    s = kit6.summary
    gs = [
        group(1, "LISTENING", "Nghe và chọn đáp án đúng", f"{ia} Chọn phương án đúng nhất cho mỗi câu. Em được nghe hai lần.", la, wa, transcript=ta, maxPlays=2, audioUrl=url(1)),
        group(2, "LISTENING", "Nghe và điền từ", f"{ib} Hoàn thành phiếu, mỗi chỗ trống điền MỘT từ hoặc một số. Em được nghe hai lần.", [LBQ(x, tb) for x in rows("LBQ")], wb, transcript=tb, maxPlays=2, audioUrl=url(2)),
        group(3, "LANGUAGE", "Chọn đáp án đúng", "Chọn phương án đúng nhất để hoàn thành câu.", mc, s(mc))]
    for i, k, title, ins, f in ((4, "W", "Cấu tạo từ", "Viết dạng đúng của từ in hoa trong ngoặc để hoàn thành câu.", W), (5, "E", "Tìm và sửa lỗi sai", "Mỗi câu có một từ hoặc cụm từ trong ngoặc vuông bị sai. Viết dạng đúng của phần đó.", E),
                                (6, "P", "Giới từ", "Điền một giới từ hoặc tiểu từ thích hợp vào chỗ trống.", P)):
        qs = [f(x) for x in rows(k)]; gs.append(group(i, "LANGUAGE", title, ins, qs, s(qs)))
    gs += [
        group(7, "READING", "Đọc và chọn từ điền vào chỗ trống", f"Đọc bài về {topic} và chọn phương án đúng nhất cho mỗi chỗ trống.", c, s(c), passage=cen, passageVi=cvi),
        group(8, "READING", "Đọc hiểu", f"Đọc bài về {rtopic} và chọn phương án đúng nhất cho mỗi câu hỏi.", rq, "Các chi tiết trả lời câu hỏi:\n" + "\n".join("• " + q["whyCorrect"].split(": ", 1)[1] for q in rq), passage="\n\n".join(en), passageVi="\n\n".join(vi)),
        group(9, "READING", "Điền một từ vào đoạn văn", f"Đọc bài về {otopic} và điền MỘT từ thích hợp vào mỗi chỗ trống.", o, s(o), passage=oen, passageVi=ovi)]
    x, k = [rewrite(l, "Viết lại câu") for l in rows("X")], [rewrite(l, "Viết lại câu với từ cho sẵn") for l in rows("K")]
    gs += [group(10, "WRITING", "Viết lại câu", "Hoàn thành câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", x, s(x)),
           group(11, "WRITING", "Viết lại câu với từ cho sẵn", "Dùng từ in hoa trong ngoặc, giữ nguyên dạng đã cho, để hoàn thành câu thứ hai sao cho nghĩa không đổi. Chỉ viết phần còn thiếu.", k, s(k))]
    size = [len(g["questions"]) for g in gs]
    assert size == [5, 6, 12, 8, 5, 5, 8, 5, 8, 6, 5], size
    d = {"code": f"HSG9-BD{n}", "title": f"Bộ đề {n - 4} – Học sinh giỏi Tiếng Anh 9", "grade": 9, "difficulty": "VAN_DUNG_CAO", "durationMinutes": 105,
         "sourceNote": "Biên soạn theo dạng đề tổng hợp ôn luyện HSG Tiếng Anh 9 (tài liệu do giáo viên cung cấp). Câu chữ, ngữ cảnh, bài đọc và bài nghe được viết mới.", "groups": gs}
    (HERE.parent / f"HSG9-BD{n}.json").write_text(json.dumps(d, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

def main():
    for n in [int(x) for x in sys.argv[1:]] or sorted(int(p.stem) for p in (HERE / "sets").glob("*.txt")):
        try: build(n); print(n, "ok", end="; ")
        except (AssertionError, KeyError, StopIteration, ValueError, TypeError, IndexError) as e: print(f"\n!! {n}: {type(e).__name__} {str(e)[:400]}")
    print()

if __name__ == "__main__": main()
