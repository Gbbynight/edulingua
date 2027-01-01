"""Chọn lại file nghe cho những từ khó, sau make_audio.py.
Chạy: python3 refine_audio.py <kokoro-v1.0.onnx> <voices-v1.0.bin> <thư mục faster-whisper-small.en> [--check | từ ...]
Máy nghe (Whisper small.en) không đoán tự do mà chấm: file này giống từ đang học hơn từ dễ nhầm với nó bao nhiêu (chênh lệch log xác suất, dương là đúng).
--check: chấm lại mọi từ và ghi pair-check.json: [chênh với từ dễ nhầm (99 nếu không có), log xác suất của chính từ đó]. Có danh sách từ: thử mọi cách đọc, giữ bản có điểm cao nhất."""
import json, math, pathlib, subprocess, sys, tempfile
from concurrent.futures import ProcessPoolExecutor
import numpy as np, onnxruntime as rt, soundfile as sf
import make_audio as m

CHECK = pathlib.Path(__file__).with_name("pair-check.json")
# Từ khác hay bị nghe thành, ngoài từ cùng cặp
EXTRA = {"much": ["march"], "teach": ["teacher"], "touch": ["touchy"], "batch": ["bat"], "box": ["boxes"], "stops": ["stop"], "wants": ["want"], "roofs": ["roof"], "boats": ["boat"], "dug": ["dog", "duck"], "ran": ["run"], "than": ["then", "van"], "warn": ["want"], "sort": ["thought", "sought"], "ridge": ["rich"], "rear": ["real"], "year": ["ear", "yes"], "mine": ["mind"], "who": ["whose"], "whose": ["who"], "manner": ["manor", "man"], "ferry": ["fairy"], "sung": ["song"], "fine": ["find"], "called": ["cold"], "whole": ["hall"]}

def rivals():
    out = {}
    for s in json.loads((m.ROOT / "content/pronunciation/lessons.json").read_text(encoding="utf-8")):
        for l in s["lessons"]:
            for a, b in l["pairs"]: out.setdefault(a["word"], set()).add(b["word"]); out.setdefault(b["word"], set()).add(a["word"])
    for w, x in EXTRA.items(): out.setdefault(w, set()).update(x)
    return out

def listener(folder):
    from faster_whisper import WhisperModel
    from faster_whisper.tokenizer import Tokenizer
    w = WhisperModel(folder, compute_type="int8", cpu_threads=1); tk = Tokenizer(w.hf_tokenizer, False)
    lead = [tk.sot_prev, *tk.encode(" Vocabulary words: apple. book. cat."), *tk.sot_sequence, tk.no_timestamps]
    def score(x, word, others):
        """(chênh với từ dễ nhầm nhất, log xác suất của chính từ đó)"""
        f = w.feature_extractor(np.pad(x.astype("f4"), 4000)); n = f.shape[-1]
        enc = w.encode(np.pad(f[:, :3000], ((0, 0), (0, max(0, 3000 - n)))))
        def logp(t):
            best = -99
            for v in (" " + t, " " + t.capitalize()):
                ids = tk.encode(v + "."); r = w.model.align(enc, lead, [ids], min(n, 3000))[0]
                best = max(best, sum(math.log(max(p, 1e-9)) for p in r.text_token_probs[:len(ids)]))
            return best
        own = logp(word)
        return round(own - max(map(logp, others), default=own - 99), 2), round(own, 2)
    return score

def encode(a, sr, path):
    with tempfile.NamedTemporaryFile(suffix=".wav") as t:
        sf.write(t.name, a, sr); subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t.name, "-ac", "1", "-b:a", "40k", str(path)], check=True)

def decode(path):
    return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], capture_output=True, check=True).stdout, dtype="f4")

def check(args):
    words, folder = args; score = listener(folder); out = {}
    for w, o in words:
        out[w] = score(decode(m.OUT / f"{w.lower()}.mp3"), w, o)
    return out

def refine(args):
    words, model, voices, folder = args
    from kokoro_onnx import Kokoro
    tts, score, style, sr = Kokoro(model, voices), listener(folder), None, 24000
    one = rt.SessionOptions(); one.intra_op_num_threads = 1; tts.sess = rt.InferenceSession(model, one); style = tts.get_voice_style("bf_isabella")
    trial = pathlib.Path(tempfile.mkdtemp()) / "trial.mp3"
    for name, text, ipa, others in words:
        best = None
        for lead, end, speed, tight in [(*v, t) for t in (True, False) for v in m.VARIANTS]:
            a = m.tidy(m.say(tts, style, lead, m.kokoro_ipa(ipa), end, speed), sr, True, tight)
            encode(a, sr, trial); gap, own = score(decode(trial), text, others)  # chấm trên đúng file mp3 học sinh sẽ nghe
            value = min(gap, 5) + own
            if best is None or value > best[0]: best = (value, trial.read_bytes(), gap, own)
            if gap > 4 and own > -1.2: break
        print(f"{best[2]:6} {best[3]:6} {text}", flush=True)
        (m.OUT / f"{name}.mp3").write_bytes(best[1])

if __name__ == "__main__":
    model, voices, folder, *words = sys.argv[1:]
    near, every = rivals(), m.items()
    with ProcessPoolExecutor(4) as ex:
        if words == ["--check"]:
            todo, out = [(t, sorted(near.get(t, []))) for t, ipa in every.values() if ipa], {}
            for r in ex.map(check, [(todo[i::4], folder) for i in range(4)]): out.update(r)
            CHECK.write_text(json.dumps(dict(sorted(out.items())), ensure_ascii=False, indent=0) + "\n")
            print(len(out), "từ; dễ lẫn với từ cùng cặp:", sorted((v[0], k) for k, v in out.items() if v[0] < 1))
            print("nghe chưa rõ:", sorted((v[1], k) for k, v in out.items() if v[1] < -2.5))
        else:
            todo = [(w, *every[w], sorted(near.get(every[w][0], []))) for w in words]
            list(ex.map(refine, [(todo[i::4], m.with_times(model), voices, folder) for i in range(4)]))
