"""Sinh src/app/fonts.css từ @fontsource (Latin + tiếng Việt, font-display: optional).

Chạy lại khi nâng phiên bản @fontsource hoặc đổi độ đậm phông: python3 scripts/gen-fonts-css.py
"""
import re

FAMILIES = [
    ("be-vietnam-pro", "Be Vietnam Pro", [400, 500, 600, 700]),
    ("lexend", "Lexend", [500, 600, 700]),
    ("jetbrains-mono", "JetBrains Mono", [500, 700]),
]
HEADER = """/* v0.12.1 – Phông chữ giao diện (Be Vietnam Pro, Lexend, JetBrains Mono): chỉ bảng chữ Latin + tiếng Việt.
 * font-display: optional – lần đầu mở trên mạng yếu: chữ hiện ngay bằng phông có sẵn trên máy và KHÔNG đổi phông giữa chừng
 * (trước đây đổi phông sau khi tải xong làm vẽ lại cả trang, đẩy thời điểm hiện nội dung chính (LCP) lên 3,5–4,2 giây).
 * Phông vẫn được tải về bộ nhớ đệm, các lần mở sau hiển thị đúng phông thiết kế D.
 * Phiên âm IPA (Noto Sans Mono) vẫn nạp riêng trong layout.tsx với font-display: swap để luôn đủ ký hiệu.
 * Sinh tự động từ @fontsource (giữ unicode-range đúng) – scripts/gen-fonts-css.py. Không sửa tay. */
"""


def main() -> None:
    out = [HEADER]
    for slug, name, weights in FAMILIES:
        for w in weights:
            css = open(f"node_modules/@fontsource/{slug}/{w}.css", encoding="utf-8").read()
            for label, body in re.findall(r"/\* ([^*]+) \*/\s*@font-face \{(.*?)\}", css, re.S):
                label = label.strip()
                if not (label.startswith(f"{slug}-latin-{w}") or label.startswith(f"{slug}-vietnamese-{w}")):
                    continue
                rng = re.search(r"unicode-range: ([^;]+);", body).group(1)
                out.append(
                    f"/* {label} */\n@font-face {{\n  font-family: '{name}';\n  font-style: normal;\n  font-display: optional;\n"
                    f"  font-weight: {w};\n  src: url(\"../../node_modules/@fontsource/{slug}/files/{label}.woff2\") format('woff2');\n"
                    f"  unicode-range: {rng};\n}}\n"
                )
    open("src/app/fonts.css", "w", encoding="utf-8").write("\n".join(out))


if __name__ == "__main__":
    main()
