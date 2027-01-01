"""Tạo file nghe MP3 cho phần Nghe lớp 8, bằng giọng đọc Kokoro-82M (Apache-2.0), cùng cách với hsg9/src/make_audio.py nhưng đọc chậm hơn một chút.
Cách chạy: python3 make_audio.py <kokoro-v1.0.onnx> <voices-v1.0.bin> 01 02 … (cần kokoro-onnx, soundfile, ffmpeg). Chạy sau listening8.py.
Kết quả: public/audio/hsg8/<mã đề>-<số bài>.mp3. Giọng từng nhân vật: cast_of trong listening8.py."""
import json, pathlib, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from listening8 import cast_of

ROOT = pathlib.Path(__file__).resolve().parents[3]
SPEED, GAP, SAME = 0.85, 0.7, 0.4


def main(model, voices, nums):
    tts = Kokoro(model, voices)
    out = ROOT / "public/audio/hsg8"; out.mkdir(parents=True, exist_ok=True)
    for n in nums:
        d = json.loads((ROOT / f"content/hsg8/HSG8-BD{n}.json").read_text(encoding="utf-8"))
        for i, g in enumerate(d["groups"], 1):
            if g["part"] != "LISTENING": continue
            cast, parts, last, sr = cast_of(n, i, g["transcript"]), [], None, 24000
            for line in g["transcript"].split("\n"):
                who, said = line.split(": ", 1)
                wav, sr = tts.create(said, voice=cast[who], speed=SPEED, lang="en-gb")
                if last: parts.append(np.zeros(int(sr * (SAME if who == last else GAP)), dtype=np.float32))
                parts.append(wav); last = who
            audio = np.concatenate([np.zeros(sr // 2, dtype=np.float32), *parts, np.zeros(sr // 2, dtype=np.float32)])
            p = out / f"{d['code']}-{i}.mp3"
            with tempfile.NamedTemporaryFile(suffix=".wav") as t:
                sf.write(t.name, audio, sr)
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t.name, "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "24000", "-ac", "1", "-b:a", "56k", str(p)], check=True)
            print(p.name, round(len(audio) / sr), "giây", p.stat().st_size // 1024, "KB", flush=True)


if __name__ == "__main__": main(sys.argv[1], sys.argv[2], sys.argv[3:])
