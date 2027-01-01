"""Khuôn soạn Bộ đề HSG lớp 8 từ Bộ đề 57, nội dung ở sets/NN.txt, chạy: python3 kit8_txt.py [số đề…]. Quy ước từng dòng: xem đầu hsg6/src/kit6.py.
Dùng lại mẹo phát âm của lớp 7. Phát âm, trọng âm lấy từ sounds57.json (python3 ../../hsg7/src/make_sounds.py 8 57)."""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "hsg7" / "src"))
from kit7_txt import kit6  # noqa: E402
kit6.GRADE, kit6.SEED, kit6.HERE = 8, 8000, HERE
kit6.SND = json.loads((HERE / "sounds57.json").read_text(encoding="utf-8"))
kit6.IPA.clear()
kit6.IPA.update(kit6.SND["ipa"])
kit6.TIPS["ea"] = "ea thường đọc /iː/; đọc /e/ trong bread, heavy; /eɪ/ trong great, break, steak; /ɜː/ trong earth, heard; /ɑː/ trong heart; /ɪə/ trong dear, hear, theatre."
if __name__ == "__main__": kit6.main()
