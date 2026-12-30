"""Khuôn soạn bộ đề tổng hợp HSG lớp 9 (mã BD05 trở đi; BD05 là Bộ đề 1, BD06 là Bộ đề 2). Dùng lại khuôn của lớp 6."""
import json, pathlib, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "hsg6" / "src"))
sys.dont_write_bytecode = True
from dsl import ph, stress, m, group  # noqa: F401
from dsl import t as _t

def t(section, prompt, acc, *a, **k):
    q = _t(section, prompt, acc, *a, **k)
    if not any("would" in x for x in ([acc] if isinstance(acc, str) else acc)):  # 'd = had, không khai triển thành would
        q["accepted"] = [x for x in q["accepted"] if "would" not in x]
    return q

def wf(prompt, acc, rule, why, vi, voc=None): return t("Cấu tạo từ", prompt, acc, rule, why, vi, voc, skill="Vocabulary")
def br(prompt, acc, rule, why, vi, speak): return t("Sửa lỗi", prompt, acc, rule, why, vi, None, speak, skill="Grammar")
def pre(prompt, acc, rule, why, vi): return t("Giới từ", prompt, acc, rule, why, vi, skill="Vocabulary")
def rw(prompt, acc, rule, why, vi, speak): return t("Viết lại câu", prompt, acc, rule, why, vi, None, speak, skill="Writing")
def kw(prompt, acc, rule, why, vi, speak): return t("Viết lại câu với từ cho sẵn", prompt, acc, rule, why, vi, None, speak, skill="Writing")
def rd(prompt, opts, ans, rule, why, wrong, vi):
    a = opts[ans]
    return m("Đọc hiểu", prompt, opts, ans, rule, why, wrong, vi, None, f"{prompt} {a}{'' if a[-1] in '.!?' else '.'}", skill="Reading")
def gap(n, sent, opts, ans, rule, why, wrong, vi): return m("Điền từ vào đoạn văn", f"Chỗ trống ({n}): {sent}", opts, ans, rule, why, wrong, vi, None, sent.replace("___", opts[ans]), skill="Reading")
def og(n, sent, acc, rule, why, vi):
    acc = [acc] if isinstance(acc, str) else acc
    return t("Điền từ vào đoạn văn", f"Chỗ trống ({n}): {sent}", acc, rule, why, vi, None, sent.replace("___", acc[0]), skill="Reading")

def exam9(n, groups, minutes=90):
    for g in groups:
        for q in g["questions"]:
            if not q.get("vocabulary"): q.pop("vocabulary", None)
    d = {"code": f"HSG9-BD{n:02d}", "title": f"Bộ đề {n - 4} – Học sinh giỏi Tiếng Anh 9", "grade": 9, "difficulty": "VAN_DUNG_CAO", "durationMinutes": minutes,
         "sourceNote": "Biên soạn theo dạng đề tổng hợp ôn luyện HSG Tiếng Anh 9 (tài liệu tham khảo của nhà trường). Câu chữ, ngữ cảnh và bài đọc được viết mới.", "groups": groups}
    p = pathlib.Path(__file__).resolve().parent.parent / f"{d['code']}.json"
    p.write_text(json.dumps(d, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(d["code"], sum(len(g["questions"]) for g in groups), "câu,", len(groups), "bài")
