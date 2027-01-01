"""Tạo file nghe MP3 cho phần Nghe lớp 6, bằng giọng đọc Kokoro-82M (Apache-2.0), cùng cách với hsg9/src/make_audio.py nhưng đọc chậm hơn và nghỉ lâu hơn.
Cách chạy: python3 make_audio.py <kokoro-v1.0.onnx> <voices-v1.0.bin> [01 02 …] (cần kokoro-onnx, soundfile, ffmpeg). Bỏ trống số đề thì chỉ làm đề còn thiếu file hoặc lời mới hơn file.
Kết quả: public/audio/hsg6/<mã đề>-<số bài>.mp3. Đổi lời bài nghe thì phải chạy lại."""
import pathlib, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from listening6 import SRC, script, sections, voices

ROOT = pathlib.Path(__file__).resolve().parents[3]
SPEED, GAP = 0.8, 0.8  # chậm hơn lớp 9 (0.9), nghỉ giữa hai người nói 0,8 giây


def main(model, voice_file, nums):
    out = ROOT / "public/audio/hsg6"; out.mkdir(parents=True, exist_ok=True)
    stale = lambda n: any(not (p := out / f"HSG6-BD{n}-{i}.mp3").exists() or p.stat().st_mtime < (SRC / f"{n}.txt").stat().st_mtime for i in (1, 2))
    nums = nums or [n for n in sorted((p.stem for p in SRC.glob("*.txt")), key=int) if stale(n)]
    if not nums: return
    tts = Kokoro(model, voice_file)
    for n in nums:
        sec = sections(n)
        for i, key in ((1, "LA"), (2, "LB")):
            lines = [x.split(": ", 1) for x in script(sec[key])[2].split("\n")]
            cast = voices({w for w, _ in lines})
            parts, sr = [], 24000
            for who, said in lines:
                wav, sr = tts.create(said, voice=cast[who], speed=SPEED, lang="en-gb")
                parts += [wav, np.zeros(int(sr * GAP), dtype=np.float32)]
            audio = np.concatenate([np.zeros(sr // 2, dtype=np.float32), *parts[:-1], np.zeros(sr // 2, dtype=np.float32)])
            p = out / f"HSG6-BD{n}-{i}.mp3"
            with tempfile.NamedTemporaryFile(suffix=".wav") as t:
                sf.write(t.name, audio, sr)
                subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", t.name, "-af", "loudnorm=I=-16:TP=-1.5", "-ar", "24000", "-ac", "1", "-b:a", "56k", "-f", "mp3", str(p) + ".tmp"], check=True)
            pathlib.Path(str(p) + ".tmp").replace(p)  # dừng giữa chừng thì không để lại file cụt
            print(p.name, round(len(audio) / sr), "giây", p.stat().st_size // 1024, "KB", flush=True)


if __name__ == "__main__": main(sys.argv[1], sys.argv[2], sys.argv[3:])
