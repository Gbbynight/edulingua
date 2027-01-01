"""Khuôn soạn Bộ đề HSG lớp 7 từ Bộ đề 51, nội dung ở sets/NN.txt, chạy: python3 kit7_txt.py [số đề…]. Quy ước từng dòng: xem đầu hsg6/src/kit6.py.
Mỗi bộ 60 câu, 11 bài như Bộ đề 1–50. Phát âm, trọng âm lấy từ sounds51.json (python3 make_sounds.py 7 51)."""
import json, pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parents[1] / "hsg6" / "src"))
import kit6  # noqa: E402
kit6.GRADE, kit6.SEED, kit6.HERE = 7, 7000, HERE
kit6.SND = json.loads((HERE / "sounds51.json").read_text(encoding="utf-8"))
kit6.IPA.update(kit6.SND["ipa"])
kit6.TIPS.update({
    "u": "u thường đọc /ʌ/ (cup), /juː/ (student), /uː/ (ruler, truth) hoặc /ʊ/ (push); busy đọc /ɪ/.",
    "a": "a có nhiều cách đọc: /eɪ/ (take), /æ/ (bag), /ɑː/ (ask), /ɔː/ (small), /ɒ/ (watch), /ɪ/ (đuôi -age của village), /e/ (many).",
    "e": "e có trọng âm thường đọc /e/; trong be-, re-, de- không nhấn đọc /ɪ/; evening, these đọc /iː/.",
    "ou": "ou thường đọc /aʊ/ (house); đọc /ʌ/ (young), /uː/ (soup), /əʊ/ (shoulder), /ʊ/ (would).",
    "y": "y cuối từ một âm tiết đọc /aɪ/ (sky); cuối từ nhiều âm tiết thường đọc /i/ (happy), nhưng đọc /aɪ/ khi âm tiết cuối có trọng âm (reply, supply, deny).",
    "ed": kit6.TIPS["ed"].rstrip(".") + ". Tính từ ragged, naked, wicked đọc /ɪd/.",
    "or": "or thường đọc /ɔː/ (sport); đọc /ɜː/ sau w (work, world).", "ar": "ar thường đọc /ɑː/ (star); đọc /ɔː/ sau w, qu (award, quarter).",
    "ear": "ear đọc /ɪə/ (near, year) hoặc /eə/ (bear, wear).", "tion": "-tion đọc /ʃn/; sau s đọc /tʃən/ (question).",
    "ow": "ow đọc /aʊ/ (now) hoặc /əʊ/ (snow); knowledge đọc /ɒ/.", "c": "c đọc /s/ trước e, i, y; các chỗ khác đọc /k/. Riêng ocean đọc /ʃ/.",
    "ea": "ea thường đọc /iː/; đọc /e/ trong bread, heavy; /eɪ/ trong great, break, steak; /ɜː/ trong earth, heard; /ɑː/ trong heart."})
if __name__ == "__main__": kit6.main()
