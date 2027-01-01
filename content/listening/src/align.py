"""Chia lời bài nghe thành câu ngắn và tìm mốc thời gian từng câu trong file MP3 (chế độ Luyện nghe 6 bước).
Cách chạy: python3 align.py <thư mục kết quả nhận dạng> [khối lớp, mặc định 9]   (cần ffmpeg, numpy)
Mỗi bài cần một file <mã>-<số bài>.json dạng {"dur": giây, "w": [[từ, bắt đầu, kết thúc], …]} do bộ nhận dạng giọng nói có
mốc từng từ tạo ra (đã dùng faster-whisper base.en; từ BD57 dùng NVIDIA Parakeet TDT 0.6b qua sherpa-onnx). Bài không có
file nhận dạng thì giữ mốc cũ, nên chỉ cần nhận dạng bài mới hoặc bài vừa tạo lại. Lời hiện trên web luôn lấy từ content/hsg<khối>, không lấy từ máy nhận dạng;
máy nhận dạng chỉ để tìm chỗ cắt, rồi chỗ cắt được dời vào khoảng lặng thật của file nghe.
Kết quả: content/listening/timings.json (lớp 9), timings-<khối>.json (khối khác). Đổi lời hoặc tạo lại file nghe thì phải chạy lại."""
import difflib, json, pathlib, re, subprocess, sys
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parents[3]
SR, HOP = 16000, 160  # khung 10 ms
LONG, SHORT = 12, 5   # lượt nói dài hơn 12 từ thì tách theo câu; mảnh dưới 5 từ thì gộp với câu bên cạnh
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())

def pieces(said):
    if len(said.split()) <= LONG: return [said]
    out = []
    for s in re.split(r"(?<=[.!?])(?<!Mr\.)(?<!Mrs\.)(?<!Ms\.)(?<!Dr\.)(?<!St\.)(?<!a\.m\.)(?<!p\.m\.) (?=[A-Z0-9“\"'])", said):
        if out and len(out[-1].split()) < SHORT: out[-1] += " " + s
        else: out.append(s)
    if len(out) > 1 and len(out[-1].split()) < SHORT: out[-2:] = [out[-2] + " " + out[-1]]
    return out

def silences(path):
    pcm = np.frombuffer(subprocess.run(["ffmpeg", "-loglevel", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"], capture_output=True, check=True).stdout, np.float32)
    n = len(pcm) // HOP
    power = (pcm[: n * HOP].reshape(n, HOP) ** 2).mean(1)
    def find(quiet):
        runs, start = [], None
        for i, q in enumerate([*quiet, False]):
            if q and start is None: start = i
            elif not q and start is not None:
                if i - start >= 8: runs.append((start / 100, i / 100))
                start = None
        return runs
    # Giữa hai lượt nói file nghe lặng hẳn; chỗ nghỉ hơi trong một lượt còn tiếng thở nhẹ nên lấy trung bình 70 ms và nới ngưỡng
    return find(np.sqrt(power) < 0.006), find(np.sqrt(np.convolve(power, np.ones(7) / 7, "same")) < 0.022), len(pcm) / SR

def align(segs, asr, runs, breaths, dur):
    words = [(norm(w), i) for i, (_, t) in enumerate(segs) for w in re.split(r"[\s—–-]+", t) if norm(w)]
    heard = [(norm(p), a + (b - a) * k / len(ps), a + (b - a) * (k + 1) / len(ps)) for w, a, b in asr for ps in [[x for x in re.split(r"[\s-]+", w) if norm(x)]] for k, p in enumerate(ps)]
    at = {}
    for m in difflib.SequenceMatcher(None, [w for w, _ in words], [h[0] for h in heard], autojunk=False).get_matching_blocks():
        for k in range(m.size): at[m.a + k] = heard[m.b + k]
    score = len(at) / len(words)
    # Mốc ước lượng ở mỗi ranh giới, rồi dời vào khoảng lặng gần nhất (ưu tiên khoảng lặng dài)
    cuts, worst = [], 9.0
    for c in (k for k in range(1, len(words)) if words[k][1] != words[k - 1][1]):
        l = next(k for k in range(c - 1, -1, -1) if k in at); r = next((k for k in range(c, len(words)) if k in at), None)
        left = at[l][2] + 0.28 * (c - 1 - l); right = at[r][1] - 0.28 * (r - c) if r is not None else dur
        turn = segs[words[c][1]][0] != segs[words[c - 1][1]][0]
        need = 0.34 if turn else 0.12  # giữa hai lượt nói file nghe luôn nghỉ từ 0,4 giây
        reach = 1.5 if turn else 0.25
        near = [(min(b - a, 0.7) - 0.9 * max(0, (left + right) / 2 - b, a - (left + right) / 2), a, b) for a, b in (runs if turn else breaths) if b - a >= need and b > left - reach and a < right + reach and (not cuts or a > cuts[-1][1])]
        if not near: return None, score, None if turn else words[c][1]  # chỗ này không có khoảng lặng để cắt
        _, a, b = max(near)
        cuts.append((a, b)); worst = min(worst, b - a - need)
    bounds = [runs[0][1] if runs[0][0] < 0.05 else 0.0, *[x for c in cuts for x in c], runs[-1][0] if dur - runs[-1][1] < 0.05 else dur]
    # Chừa 0,08 giây im lặng hai đầu để không mất âm đầu, âm cuối
    return [(round(max(0, bounds[2 * i] - 0.08), 2), round(min(dur, bounds[2 * i + 1] + 0.08), 2)) for i in range(len(segs))], score, worst

def main(asr_dir, grade="9"):
    out, bad = {}, 0
    p = ROOT / ("content/listening/timings.json" if grade == "9" else f"content/listening/timings-{grade}.json")
    old = json.loads(p.read_text(encoding="utf-8")) if p.exists() else {}
    for f in sorted((ROOT / f"content/hsg{grade}").glob(f"HSG{grade}-BD*.json")):
        d = json.loads(f.read_text(encoding="utf-8"))
        for i, g in enumerate(d["groups"], 1):
            if g["part"] != "LISTENING": continue
            key = f"{d['code']}-{i}"
            if not (pathlib.Path(asr_dir) / f"{key}.json").exists():  # không có bản nhận dạng mới: giữ mốc cũ
                if key in old: out[key] = old[key]
                else: bad += 1; print(key, "thiếu bản nhận dạng")
                continue
            segs = [(n, p) for n, line in enumerate(g["transcript"].split("\n")) for p in pieces(line.split(": ", 1)[1])]
            runs, breaths, dur = silences(ROOT / f"public/audio/hsg{grade}/{key}.mp3")
            asr = json.loads((pathlib.Path(asr_dir) / f"{key}.json").read_text())["w"]
            t, score, worst = align(segs, asr, runs, breaths, dur)
            while t is None and worst is not None:  # hai câu đọc liền nhau: gộp lại
                segs[worst - 1: worst + 1] = [(segs[worst][0], segs[worst - 1][1] + " " + segs[worst][1])]
                t, score, worst = align(segs, asr, runs, breaths, dur)
            rate = [len(re.sub(r"\W", "", s[1])) / (b - a - 0.16) for s, (a, b) in zip(segs, t or [])]
            if t is None or score < 0.85 or min(rate) < 6 or max(rate) > 22:
                bad += 1; print(key, "CẦN XEM", round(score, 2), worst, [(s[1], r, round(q, 1)) for s, r, q in zip(segs, t or [], rate) if not 6 <= q <= 22])
            out[key] = [[n, s, *x] for (n, s), x in zip(segs, t or [])]
    p.write_text("{\n" + ",\n".join(f'"{k}": [\n' + ",\n".join(json.dumps(x, ensure_ascii=False) for x in v) + "\n]" for k, v in out.items()) + "\n}\n", encoding="utf-8")
    L = [len(x[1].split()) for v in out.values() for x in v]
    print(len(out), "bài,", len(L), "câu, dài nhất", max(L), "từ,", bad, "bài cần xem")

if __name__ == "__main__": main(*sys.argv[1:3])
