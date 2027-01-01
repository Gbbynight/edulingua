"""Tạo file nghe MP3 và mốc từng câu cho phần Nghe lớp 7, bằng giọng đọc Kokoro-82M (giấy phép Apache-2.0).
Cách chạy: python3 make_audio.py <kokoro-v1.0.onnx> <voices-v1.0.bin> [01 02 …] (cần kokoro-onnx, soundfile, ffmpeg). Chạy sau listening7.py.
Kết quả: public/audio/hsg7/<mã đề>-<số bài>.mp3 và content/listening/timings-7.json (cùng dạng với timings.json).
Mỗi câu được đọc riêng rồi ghép lại nên mốc lấy thẳng từ chỗ ghép, không cần máy nhận dạng giọng nói.
Lời không đổi thì bỏ qua, nên chạy lại chỉ làm các bài mới hoặc vừa sửa."""
import importlib.util, json, os, pathlib, subprocess, sys, tempfile
import numpy as np, onnxruntime as rt, soundfile as sf
from kokoro_onnx import Kokoro
from listening7 import voice_of

ROOT = pathlib.Path(__file__).resolve().parents[3]
TIMES, OUT = ROOT / "content/listening/timings-7.json", ROOT / "public/audio/hsg7"
SPEED, TURN, SAME, PART = 0.82, 0.75, 0.5, 0.35  # đọc chậm; nghỉ khi đổi người nói, giữa hai lượt cùng người, giữa hai câu trong một lượt
spec = importlib.util.spec_from_file_location("align", ROOT / "content/listening/src/align.py")
align = importlib.util.module_from_spec(spec); spec.loader.exec_module(align)


def one(tts, key, lines):
    rows, parts, at, last, sr = [], [], 0.5, None, 24000
    for n, line in enumerate(lines):
        who, said = line.split(": ", 1)
        for k, p in enumerate(align.pieces(said)):
            if last is not None: gap = PART if k else SAME if who == last else TURN; parts.append(np.zeros(int(sr * gap), dtype=np.float32)); at += gap
            wav, sr = tts.create(p, voice=voice_of(who), speed=SPEED, lang="en-gb")
            loud = np.flatnonzero(np.abs(wav) > 0.01); wav = wav[max(0, loud[0] - 480): loud[-1] + 1200].astype(np.float32)
            parts.append(wav); rows.append([n, p, round(at - 0.08, 2), round(at + len(wav) / sr + 0.08, 2)]); at += len(wav) / sr; last = who
    audio = np.concatenate([np.zeros(sr // 2, dtype=np.float32), *parts, np.zeros(sr // 2, dtype=np.float32)])
    with tempfile.NamedTemporaryFile(suffix=".wav") as t:
        sf.write(t.name, audio, sr)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t.name, "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "24000", "-ac", "1", "-b:a", "56k", str(OUT / f"{key}.mp3")], check=True)
    return rows, round(len(audio) / sr)


def load(model, voices):
    o = rt.SessionOptions(); o.intra_op_num_threads = os.cpu_count() or 1  # mặc định của kokoro-onnx chỉ dùng một nhân
    return Kokoro.from_session(rt.InferenceSession(model, o, providers=["CPUExecutionProvider"]), voices)


def main(model, voices, nums):
    tts = None; OUT.mkdir(parents=True, exist_ok=True)
    for f in sorted((ROOT / "content/hsg7").glob("HSG7-BD*.json")):
        d = json.loads(f.read_text(encoding="utf-8"))
        if nums and d["code"].split("BD")[1] not in nums: continue
        for i, g in enumerate(d["groups"], 1):
            if g["part"] != "LISTENING": continue
            key, lines = f"{d['code']}-{i}", g["transcript"].split("\n")
            old = (json.loads(TIMES.read_text(encoding="utf-8")) if TIMES.exists() else {}).get(key)
            want = [[n, p] for n, x in enumerate(lines) for p in align.pieces(x.split(": ", 1)[1])]
            if old and [r[:2] for r in old] == want and (OUT / f"{key}.mp3").exists(): continue
            tts = tts or load(model, voices)
            rows, sec = one(tts, key, lines)
            t = json.loads(TIMES.read_text(encoding="utf-8")) if TIMES.exists() else {}
            t[key] = rows
            TIMES.write_text("{\n" + ",\n".join(f"{json.dumps(k)}: {json.dumps(t[k], ensure_ascii=False, separators=(',', ':'))}" for k in sorted(t, key=lambda k: [int(x) for x in k.split("BD")[1].split("-")])) + "\n}\n", encoding="utf-8")
            print(key, sec, "giây", flush=True)


if __name__ == "__main__": main(sys.argv[1], sys.argv[2], sys.argv[3:])
