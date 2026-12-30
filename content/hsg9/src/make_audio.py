"""Tạo file nghe MP3 cho các bài LISTENING từ lời bài nghe trong JSON, bằng mô hình giọng đọc Kokoro-82M (giấy phép Apache-2.0).
Cách chạy: python3 make_audio.py <kokoro-v1.0.onnx> <voices-v1.0.bin> 05 17 18 … (cần pip install kokoro-onnx soundfile, và ffmpeg).
Kết quả: public/audio/hsg9/<mã đề>-<số bài>.mp3. Đổi lời bài nghe thì phải chạy lại để file nghe khớp với lời."""
import json, pathlib, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from voices9 import voice_of

ROOT = pathlib.Path(__file__).resolve().parents[3]
SPEED, GAP, SAME = 0.9, 0.65, 0.4  # chậm hơn nói thường một chút; nghỉ giữa hai người nói / giữa hai câu của cùng một người

def main(model, voices, nums):
    tts = Kokoro(model, voices)
    out = ROOT / "public/audio/hsg9"; out.mkdir(parents=True, exist_ok=True)
    for n in nums:
        d = json.loads((ROOT / f"content/hsg9/HSG9-BD{n}.json").read_text(encoding="utf-8"))
        for i, g in enumerate(d["groups"], 1):
            if g["part"] != "LISTENING": continue
            parts, last, sr = [], None, 24000
            for line in g["transcript"].split("\n"):
                who, said = line.split(": ", 1)
                wav, sr = tts.create(said, voice=voice_of(n, i, who), speed=SPEED, lang="en-gb")
                if last: parts.append(np.zeros(int(sr * (SAME if who == last else GAP)), dtype=np.float32))
                parts.append(wav); last = who
            audio = np.concatenate([np.zeros(sr // 2, dtype=np.float32), *parts, np.zeros(sr // 2, dtype=np.float32)])
            p = out / f"{d['code']}-{i}.mp3"
            with tempfile.NamedTemporaryFile(suffix=".wav") as t:
                sf.write(t.name, audio, sr)
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t.name, "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "24000", "-ac", "1", "-b:a", "56k", str(p)], check=True)
            print(p.name, round(len(audio) / sr), "giây", p.stat().st_size // 1024, "KB", flush=True)

if __name__ == "__main__": main(sys.argv[1], sys.argv[2], sys.argv[3:])
