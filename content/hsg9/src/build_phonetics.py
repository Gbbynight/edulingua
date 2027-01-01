"""Dựng 20 chuyên đề Ngữ âm lớp 9 (HSG9-PA02 … PA21, 200 bài, 1.000 câu) từ phonetics.json.
Muốn sửa câu nào thì sửa trong phonetics.json hoặc phonetics_tips.py rồi chạy lại: python3 content/hsg9/src/build_phonetics.py

phonetics.json: mỗi câu có t ("P" phát âm, "S" trọng âm), k (vị trí đáp án), w (bốn từ).
- Phát âm: từ có đánh dấu|phiên âm|âm của phần gạch chân ("-" là âm câm)|nghĩa; g là dạng chữ.
- Trọng âm: từ|phiên âm|âm tiết nhấn|nghĩa|mã quy tắc|lý do.
Từ đã được chọn từ những từ mà các từ điển phát âm Anh – Anh, Anh – Mỹ thống nhất về âm hoặc trọng âm đang hỏi."""
import json, pathlib
from phonetics_tips import RULE, TIP

here = pathlib.Path(__file__).resolve().parent
ORD = {1: "thứ nhất", 2: "thứ hai", 3: "thứ ba", 4: "thứ tư"}
NOTE = ("Biên soạn mới theo ma trận, đặc tả và cấu trúc đề tham khảo thi chọn HSG lớp 9 tỉnh Lạng Sơn 2024–2025 "
        "(phần Ngữ âm 5 câu: 2 câu phát âm, 3 câu trọng âm). Từ và câu hỏi do nhóm biên soạn tự chọn.")
PHON = "Chọn từ có phần gạch chân được phát âm khác với các từ còn lại."
STRESS = "Chọn từ có trọng âm chính rơi vào vị trí khác với các từ còn lại."
plain = lambda w: w.replace("**", "")


def notes(texts):
    """Khuôn nhập đề giới hạn 300 ký tự mỗi ý: quy tắc dài thì tách ở dấu chấm phẩy hoặc hết câu."""
    out = []
    for t in texts:
        while len(t) > 290:
            at = max(t.rfind("; ", 0, 290), t.rfind(". ", 0, 290))
            out.append(t[:at + 1])
            t = t[at + 2:]
        out.append(t)
    return out


def common(q, rows):
    words = [plain(r[0]) for r in rows]
    return {
        "vocabulary": [{"term": w, "meaningVi": r[3], "note": f"/{r[1]}/"} for w, r in zip(words, rows)],
        "translationVi": "; ".join(f"{w}: {r[3]}" for w, r in zip(words, rows)) + ".",
        "speakEn": ", ".join(words) + ".",
    }


def phon(q):
    rows, k = [x.split("|") for x in q["w"]], q["k"]
    part = lambda r: r[0].split("**")[1]
    say = lambda r: "là âm câm" if r[2] == "-" else f"đọc là /{r[2]}/"
    other = rows[(k + 1) % 4]
    return {
        "section": "Phát âm", "skill": "Pronunciation", "type": "MCQ", "prompt": PHON,
        "options": [r[0] for r in rows], "correctIndex": k,
        "explanationVi": "So sánh phần gạch chân: " + "; ".join(f"{plain(r[0])} /{r[1]}/ {say(r)}" for r in rows) + ".",
        "whyCorrect": f"Trong {plain(rows[k][0])} /{rows[k][1]}/, phần “{part(rows[k])}” {say(rows[k])}; ba từ còn lại {say(other)}.",
        "wrongOptions": [{"index": i, "why": f"{plain(r[0])} /{r[1]}/ – phần gạch chân {say(r)}, giống hai từ khác."} for i, r in enumerate(rows) if i != k],
        "grammar": notes([TIP[q["g"]]]), **common(q, rows),
    }


def stress(q):
    rows, k = [x.split("|") for x in q["w"]], q["k"]
    pos = lambda r: f"âm tiết {ORD[int(r[2])]}"
    return {
        "section": "Trọng âm", "skill": "Pronunciation", "type": "MCQ", "prompt": STRESS,
        "options": [r[0] for r in rows], "correctIndex": k,
        "explanationVi": "Dấu ˈ trong phiên âm đứng ngay trước âm tiết mang trọng âm chính: " + "; ".join(f"{r[0]} /{r[1]}/" for r in rows) + ".",
        "whyCorrect": f"{rows[k][0]} có trọng âm ở {pos(rows[k])}; ba từ còn lại có trọng âm ở {pos(rows[(k + 1) % 4])}. Lý do: {rows[k][5]}.",
        "wrongOptions": [{"index": i, "why": f"{r[0]} /{r[1]}/ – trọng âm ở {pos(r)}, giống hai từ khác. Lý do: {r[5]}."} for i, r in enumerate(rows) if i != k],
        "grammar": notes(RULE[c] for c in dict.fromkeys(r[4] for r in rows)), **common(q, rows),
    }


def group(name, n, qs):
    tips = list(dict.fromkeys([TIP[q["g"]] for q in qs if q["t"] == "P"] + [RULE[c] for q in qs if q["t"] == "S" for c in dict.fromkeys(x.split("|")[4] for x in q["w"])]))
    kinds = {q["t"] for q in qs}
    ask = {"P": PHON, "S": STRESS}[kinds.pop()] if len(kinds) == 1 else "Câu 1, 2: chọn từ có phần gạch chân được phát âm khác. Câu 3, 4, 5: chọn từ có trọng âm chính ở vị trí khác."
    return {"part": "LANGUAGE", "title": f"Bài {n}. {name}", "instructions": ask, "summaryVi": "Điểm cần nhớ:\n" + "\n".join(f"• {t}" for t in tips),
            "questions": [phon(q) if q["t"] == "P" else stress(q) for q in qs]}


if __name__ == "__main__":
    for i, s in enumerate(json.loads((here / "phonetics.json").read_text(encoding="utf-8")), 1):
        code = f"HSG9-PA{i + 1:02d}"
        exam = {"code": code, "title": f"Chuyên đề {s['name'].split(':')[0]} – {s['title']}", "grade": 9, "difficulty": s["level"], "durationMinutes": 50, "sourceNote": NOTE,
                "groups": [group(s["name"], n, qs) for n, qs in enumerate(s["lessons"], 1)]}
        (here.parent / f"{code}.json").write_text(json.dumps(exam, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
