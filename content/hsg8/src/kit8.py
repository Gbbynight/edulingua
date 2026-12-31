"""Khuôn soạn Bộ đề HSG lớp 8 (mã HSG8-BD01 trở đi): dùng nguyên khuôn lớp 7, 60 câu, 11 bài, 75 phút. Phương án đúng luôn viết đầu tiên."""
import json, pathlib, random, re, sys
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parents[2] / "hsg7" / "src"))
sys.dont_write_bytecode = True
import kit7  # noqa: E402
from kit7 import *  # noqa: E402,F401,F403

kit7.HERE = pathlib.Path(__file__).resolve().parent
kit7.GRADE = 8
kit7.SOUNDS = json.loads((kit7.HERE / "sounds8.json").read_text(encoding="utf-8"))
kit7._state.update(rng=random.Random(800 + kit7.N), bag=[])
kit7.TIPS.update({
    "a": "a có nhiều cách đọc: /eɪ/ (take), /æ/ (bag), /ɑː/ (ask), /ɔː/ (small), /ɒ/ (watch, want), /e/ (any, many), /ɪ/ (đuôi -age của village).",
    "u": "u thường đọc /ʌ/ (cup), /juː/ (student), /uː/ (rule, include, flute) hoặc /ʊ/ (push); busy đọc /ɪ/.",
    "o": "o đọc /ɒ/ (hot), /əʊ/ (home), /ʌ/ (mother), /uː/ (move) hoặc /ʊ/ (woman, wolf).",
    "ea": "ea thường đọc /iː/; đọc /e/ trong bread, heavy; /eɪ/ trong great, break, steak; /ɪə/ trong dear, hear, theatre; /eə/ trong wear, bear; /ɜː/ trong earth, heard.",
    "y": "y cuối từ một âm tiết và trong động từ như reply, apply, deny, rely đọc /aɪ/; cuối tính từ, danh từ nhiều âm tiết đọc /i/. Ở giữa từ, y đọc /aɪ/ (cycle) hoặc /ɪ/ (system).",
})


def _opt(acc):
    """(that) trong đáp án = có hoặc không có từ đó. Máy chấm so nguyên chuỗi nên phải tách ra."""
    return re.sub(r"\(([^()]*)\)", r"{\1|}", acc)


def rw(orig, start, acc, *rest): return kit7.rw(orig, start, _opt(acc), *rest)
def cu(words, acc, *rest): return kit7.cu(words, _opt(acc), *rest)


_tidy7 = kit7._tidy
_INTRO = r"^(Up to now|Last \w+|In spring|Nowadays|These days|By the end of [\w ]+?|In \d{4}|Before \w+ing [\w ]+?) (?=(we|I|he|she|they|you|the|our|my)\b)"
_SING = r"\b(?!it|he|she|that|there|what|who|where|how|let|here)\w+'s (?=(been|going|a|an|the|not|very|so|as|too|interesting|really|\w+ing)\b)"


def _tidy(acc):
    out = []
    for a in _tidy7(acc):
        a = re.sub(r"\s+", " ", a).strip()
        if re.search(r"\b[Ii]t is been\b|'s he\b|the better it's\b|she is seen", a) or re.search(_SING, a, re.I): continue
        for v in (a, re.sub(r"(?<!,) and (?=(he|she|it|we|they|there)\b)", ", and ", a), re.sub(_INTRO, r"\1, ", a, flags=re.I)):
            if v not in out: out.append(v)
    return out


kit7._tidy = _tidy
