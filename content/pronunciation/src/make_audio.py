"""Tạo file nghe cho mục Học phát âm bằng giọng đọc máy Kokoro-82M (giấy phép Apache-2.0), giọng Anh – Anh bf_isabella.
Chạy: python3 make_audio.py <kokoro-v1.0.onnx> <voices-v1.0.bin> <britfone.csv> [mô hình Whisper, mặc định base.en; từ khó nên chạy lại với small.en]   (cần pip install kokoro-onnx onnx faster-whisper soundfile, và ffmpeg)
- Từ được đọc từ chính phiên âm trong lessons.json, không để máy tự đoán cách đọc.
- Máy nhận dạng giọng nói (Whisper base.en) nghe lại; chưa nhận ra đúng từ thì thử cách đọc khác, giữ bản tốt nhất.
  Đọc từ đơn một mình máy hay thêm tiếng lạ, nên có thêm cách đọc trong câu dẫn rồi cắt riêng từ đó ra theo mốc thời gian của chính mô hình.
- File đã có thì bỏ qua: đổi phiên âm hoặc câu thì xóa file cũ rồi chạy lại. Kết quả nghe lại nằm ở audio-check.json (2: nhận ra cả hai lần, 1: một lần, 0: chưa)."""
import csv, json, pathlib, re, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
import numpy as np, onnxruntime as rt, soundfile as sf

ROOT = pathlib.Path(__file__).resolve().parents[3]
OUT = ROOT / "public/audio/pronunciation"
LEAD = ["ðə wˈɜːd ɪz: ", "nˈaʊ lˈɪsən: ", "ɹˈɛdi? "]
# (câu dẫn, dấu cuối, tốc độ)
VARIANTS = [("", ".", .85), (LEAD[0], ".", .9), ("", "", .85), (LEAD[1], ".", .85), ("", ".", 1), (LEAD[0], "!", .8), ("", "!", .9), (LEAD[2], ".", .9), ("", "", 1), (LEAD[1], "!", .95), ("", ".", .78), (LEAD[0], ".", 1), ("", ",", .92), (LEAD[2], "!", .8), ("", "?", .9), (LEAD[1], ".", .75)]
CHECK = pathlib.Path(__file__).with_name("audio-check.json")

NUMBERS = {"ten": "10", "three": "3", "nine": "9", "six": "6", "two": "2", "five": "5", "seven": "7", "four": "4", "eight": "8", "thirty": "30", "forty": "40", "fifty": "50", "sixty": "60", "seventy": "70", "eighty": "80", "ninety": "90", "thirteen": "13", "fourteen": "14", "fifteen": "15", "sixteen": "16", "seventeen": "17", "eighteen": "18", "nineteen": "19"}
def plain(t):
    t = re.sub("[^a-z0-9 ]", "", t.lower())
    return "".join(NUMBERS.get(w, w) for w in t.split())

def items():
    """Tên file → (chữ, phiên âm). Câu nói theo không có phiên âm."""
    out = {}
    for s in json.loads((ROOT / "content/pronunciation/lessons.json").read_text(encoding="utf-8")):
        for l in s["lessons"]:
            for w in [*(x for p in l["pairs"] for x in p), *(x for g in l["spelling"] for x in g["words"]), *(x for q in l["questions"] for x in q["options"])]:
                out[w["word"].lower()] = (w["word"], w["ipa"])
            for i, x in enumerate(l["sentences"], 1): out[f"{l['slug']}-{i}"] = ("".join(p["text"] for p in x["parts"]), None)
    return out

def kokoro_ipa(s):
    """Phiên âm trong bài → kiểu kí hiệu mà Kokoro học (espeak en-gb): dấu nhấn đứng ngay trước nguyên âm."""
    V = "iueæɪʊʌɒəɑɔɜa"
    s = re.sub(r"\(r\)", "", s).replace("r", "ɹ")
    s = re.sub(r"(?<=[ptkbdɡfvszʃʒ])([ln])(?=$|[tdzs]$|i)", lambda m: m[0] if s[m.end():m.end() + 1] == "i" else "ə" + m[1], s)
    if "ˈ" not in s: s = "ˈ" + s
    s = re.sub(rf"([ˈˌ])([^{V}ˈˌ]*)", r"\2\1", s)
    return re.sub(r"e(?![ɪə])", "ɛ", s).replace("æ", "a")

BATH = {"past": "pˈɑːst", "after": "ˈɑːftə", "blue": "blˈuː"}
def sentence_ipa(text, tts, known):
    """Máy đoán cách đọc cả câu, rồi thay từ được nhấn bằng đúng phiên âm trong bài ("class" là /ɑː/, động từ "live" là /ɪ/)."""
    ph, ws = re.sub(r"(?<=[nmfvtz])ðə(?= )", " ðə", tts.tokenizer.phonemize(text, "en-gb")).replace("wʌzɐ", "wʌz ɐ").replace("fəɹə", "fəɹ ɐ").split(" "), text.split(" ")  # "in the" thường bị viết liền
    if len(ph) != len(ws): raise SystemExit(f"Không khớp số từ: {text} / {ph}")
    for i, w in enumerate(ws):
        k = re.sub(r"[^a-z]", "", w.lower()) if "'" not in w else w
        new = BATH.get(k) or (kokoro_ipa(known[k]) if known.get(k) else None)
        if new and "ˈ" in ph[i]: ph[i] = new + re.sub(r"[^.,?!]", "", ph[i])
    return " ".join(ph)

def tidy(a, sr, word, tight=False):
    if word:  # cắt tiếng lạ ở đuôi từ đơn
        m = int(sr * .02); e = np.array([np.sqrt(np.mean(a[i:i + m] ** 2)) for i in range(0, len(a) - m, m)]); top = int(e.argmax())
        n, floor = (6, -25) if tight else (3, -36)  # tight: bỏ cả tiếng nhả hơi kéo dài ở cuối
        end = next((j for j in range(top, len(e) - n) if (e[j:j + n] < e.max() * 10 ** (floor / 20)).all()), len(e)); a = a[:end * m].copy()
        d = min(len(a), int(sr * .03)); a[-d:] *= np.linspace(1, 0, d)
    return np.concatenate([np.zeros(sr // 20, dtype="f4"), a * (.8 / max(abs(a))), np.zeros(sr // 8, dtype="f4")])

def with_times(model):
    """Bản mô hình trả thêm độ dài từng âm, để cắt từ ra khỏi câu dẫn."""
    import onnx
    out = pathlib.Path(tempfile.gettempdir()) / "kokoro-durations.onnx"
    if not out.exists():
        m = onnx.load(model); m.graph.output.append(onnx.helper.make_tensor_value_info("/encoder/Round_output_0", onnx.TensorProto.FLOAT, None)); onnx.save(m, str(out))
    return str(out)

def say(tts, style, lead, ipa, end, speed):
    ids = tts._tokenize(lead + ipa + end)
    a, d = tts.sess.run(None, {"tokens": [[0, *ids, 0]], "style": np.array(style[len(ids)], dtype="f4").reshape(1, -1), "speed": np.array([speed], dtype="f4")})
    a = a.ravel()
    if not lead: return a
    at, n = np.concatenate([[0], np.cumsum(d.ravel())]) * 600, 1 + len(tts._tokenize(lead))
    return a[max(0, int(at[n]) - 1800):int(at[n + len(tts._tokenize(ipa)) + 1])]

def work(args):
    todo, known, model, voices, britfone, listener = args
    from faster_whisper import WhisperModel
    from kokoro_onnx import Kokoro
    tts, asr = Kokoro(model, voices), WhisperModel(listener, compute_type="int8", cpu_threads=1)
    one = rt.SessionOptions(); one.intra_op_num_threads = 1; tts.sess = rt.InferenceSession(model, one)
    brit = {}
    for r in csv.reader(open(britfone, encoding="utf-8")): brit.setdefault(re.sub(r"\(\d+\)", "", r[0]).lower(), set()).add(re.sub("[ˈˌ ]", "", r[1]))
    def hear(a, prompt):
        x = np.interp(np.arange(0, len(a), 1.5), np.arange(len(a)), a).astype("f4")
        g, _ = asr.transcribe(np.pad(x, 4000), beam_size=1, without_timestamps=True, initial_prompt=prompt)
        return re.sub(r"[^a-z0-9']", "", "".join(y.text for y in g).lower())
    style, sr, found = tts.get_voice_style("bf_isabella"), 24000, {}
    for name, text, ipa in todo:
        same = lambda h: h == text.lower() or bool(brit.get(h, set()) & brit.get(text.lower(), set())) or h == NUMBERS.get(text.lower())
        best = None
        for lead, end, speed, tight in [(*v, t) for t in (False, True) for v in VARIANTS] if ipa else [("", "", x, False) for x in (.9, .85, .95, .8, 1, .88, .92, .83)]:
            a = tidy(say(tts, style, lead, kokoro_ipa(ipa) if ipa else sentence_ipa(text, tts, known), end, speed), sr, bool(ipa), tight)
            heard = hear(a, "Vocabulary words: apple. book. cat. house." if ipa else None)
            score = int(same(heard)) + int(same(heard) and same(hear(a, None))) if ipa else 2 * (heard.replace("'", "") in (plain(text), re.sub("[^a-z0-9]", "", text.lower())))
            if best is None or score > best[0]: best = (score, a, heard)
            if score == 2: break
        found[name] = best[0]
        print(best[0], text, ipa or "", best[2], flush=True)
        with tempfile.NamedTemporaryFile(suffix=".wav") as t:
            sf.write(t.name, best[1], sr)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t.name, "-ac", "1", "-b:a", "40k", str(OUT / f"{name}.mp3")], check=True)
    return found

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    every = items()
    for f in OUT.glob("*.mp3"):
        if f.stem not in every: f.unlink(); print("xóa file thừa", f.name)
    todo = [(n, *v) for n, v in every.items() if not (OUT / f"{n}.mp3").exists()]
    print(len(every), "mục, cần tạo", len(todo), flush=True)
    check = {k: v for k, v in (json.loads(CHECK.read_text()) if CHECK.exists() else {}).items() if k in every}
    model, known = with_times(sys.argv[1]), {n: v[1] for n, v in every.items() if v[1]}
    with ProcessPoolExecutor(4) as ex:
        for found in ex.map(work, [(todo[i::40], known, model, *sys.argv[2:4], sys.argv[4] if len(sys.argv) > 4 else "base.en") for i in range(40)]):
            check.update(found); CHECK.write_text(json.dumps(dict(sorted(check.items())), indent=0) + "\n")
    print("xong; máy chưa nhận ra:", ", ".join(k for k, v in check.items() if v == 0))
