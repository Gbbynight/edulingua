"""Vẽ tranh đầu trang Thư viện (tranh gốc của dự án): giá sách, cửa sổ nhìn ra núi, bàn đọc; chú cáo ghép từ ảnh linh vật.
Chạy: python3 design/student/thu-vien.py  →  public/images/student/thu-vien.webp và thu-vien-phone.webp (cần playwright, Pillow)."""
import base64, io, pathlib, random, subprocess, tempfile
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "public/images/student"
random.seed(11)
W, H = 664, 328
BG = "#ffe3a8"
C = ["#e2574c", "#f2a33a", "#2f7fd6", "#16937f", "#8a4fc4", "#ef7d9a", "#f6c945", "#3aa6c9", "#c94a12", "#4b5bb5"]
o = []
def r(x, y, w, h, f, rx=0, extra=""): o.append(f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{rx}" fill="{f}" {extra}/>')
def p(d, f, extra=""): o.append(f'<path d="{d}" fill="{f}" {extra}/>')

def books(x, end, base, hmax):
    prev = None
    while x < end - 9:
        w = random.choice([10, 12, 14, 17]); w = min(w, end - x)
        h = hmax - random.choice([2, 6, 11, 16])
        c = random.choice([k for k in C if k != prev]); prev = c
        if random.random() < 0.1 and end - x > 46:  # một cuốn tựa nghiêng
            o.append(f'<g transform="rotate(-14 {x+4:.1f} {base})">'); r(x + 10, base - h + 3, 13, h - 3, c, 1.5); r(x + 10, base - h + 12, 13, 3.5, "#fff", 0, 'opacity=".75"'); o.append("</g>"); x += 30; continue
        r(x, base - h, w - 1, h, c, 1.5)
        r(x, base - h, 2.4, h, "#fff", 1, 'opacity=".28"')
        r(x, base - h + 8, w - 1, 3.5, "#fff", 0, 'opacity=".78"')
        if random.random() < 0.6: r(x, base - 13, w - 1, 2.6, "#fff", 0, 'opacity=".6"')
        x += w

# tường
r(0, 0, W, H, "url(#wall)")
# cửa sổ nhìn ra núi
r(84, 26, 150, 158, "#fff", 12); o.append('<clipPath id="w"><rect x="92" y="34" width="134" height="142" rx="7"/></clipPath><g clip-path="url(#w)">')
r(92, 34, 134, 142, "url(#sky)")
o.append('<circle cx="190" cy="68" r="17" fill="#fff3b8"/>')
p("M80 134 L118 90 L140 112 L172 74 L206 116 L240 96 V180 H80Z", "#6fb7c9"); p("M172 74 L184 89 L174 94 L166 90 L160 88Z", "#fff", 'opacity=".85"')
p("M80 152 Q112 122 146 146 T240 136 V180 H80Z", "#2f9d80"); p("M80 168 Q130 146 176 162 T240 156 V180 H80Z", "#7cc55a")
o.append("</g>"); r(156, 34, 6, 142, "#fff"); r(92, 100, 134, 6, "#fff"); r(74, 180, 170, 10, "#e9a24f", 4)
# giá sách
X0, X1 = 268, 664
r(X0, 0, X1 - X0, 262, "#b8692c"); r(X0 + 9, 0, X1 - X0, 262, "#8a4a1c")
for base in (72, 160, 248):
    books(X0 + 14, 450, base, 66); books(466, X1, base, 66)
    r(X0, base, X1 - X0, 10, "#d98a42"); r(X0, base + 10, X1 - X0, 4, "#6f3a14", 0, 'opacity=".45"')
r(450, 0, 11, 262, "#d98a42"); r(X0, 0, 11, 262, "#d98a42")
# dây đèn nhỏ
p("M268 14 Q330 42 392 16 T520 16 T664 14", "none", 'stroke="#6f3a14" stroke-width="2"')
for x, y in ((296, 24), (330, 29), (364, 25), (424, 7), (458, 5), (488, 8), (552, 24), (586, 28), (620, 25)): o.append(f'<circle cx="{x}" cy="{y+4}" r="9" fill="#fff2a8" opacity=".45"/><circle cx="{x}" cy="{y+4}" r="4.6" fill="#ffe36b"/>')
# bàn
p("M26 328 L66 262 H664 V328Z", "#f0a455"); p("M66 262 H664 V269 H62Z", "#ffc680")
# chồng sách + chậu cây bên trái
def flat(x, y, w, c): r(x, y, w, 15, c, 3); r(x + 5, y + 4, w - 5, 7, "#fffaf0", 2); r(x, y, 7, 15, c, 3)
flat(84, 284, 104, "#2f7fd6"); flat(92, 269, 92, "#e2574c"); flat(88, 254, 86, "#16937f")
for a, c in ((-52, "#3fa24a"), (-26, "#62c057"), (0, "#3fa24a"), (26, "#62c057"), (52, "#3fa24a")): o.append(f'<ellipse cx="130" cy="196" rx="9" ry="27" fill="{c}" transform="rotate({a} 130 224)"/>')
p("M112 220 H148 L143 254 H117Z", "#fff"); r(109, 216, 42, 8, "#f3e6d2", 3)
# quyển sách mở
p("M206 300 Q262 272 314 292 Q366 272 424 300 L432 318 Q368 296 315 312 Q262 296 198 318Z", "#24406a")
p("M212 296 Q264 268 314 289 V306 Q262 290 206 310Z", "#fffdf6"); p("M418 296 Q366 268 314 289 V306 Q368 290 424 310Z", "#fff6e0")
for i in range(3): p(f"M{228-i*3} {292+i*5} Q264 {278+i*5} 302 {290+i*5}", "none", 'stroke="#a9b8cc" stroke-width="2" stroke-linecap="round"')
o.append('<text x="368" y="300" font-family="Lexend,Be Vietnam Pro,sans-serif" font-weight="800" font-size="17" fill="#e2574c" text-anchor="middle" transform="rotate(5 368 296)">ABC</text>')
# quả địa cầu
p("M600 306 h40 l-6 -9 h-28Z", "#8a4a1c"); r(617, 286, 6, 12, "#8a4a1c")
o.append('<path d="M642 240 A31 31 0 0 1 600 284" fill="none" stroke="#f6c945" stroke-width="5"/><circle cx="620" cy="257" r="27" fill="#37a3dc"/>')
p("M603 243 q8 -11 19 -9 q5 7 -3 11 q-3 9 -10 9 q-7 -3 -6 -11Z M625 258 q11 -5 18 1 q-2 13 -13 18 q-8 -7 -5 -19Z", "#69c35a")
# chữ cái tiếng Anh và kí hiệu IPA bay lên từ trang sách
for x, y, t, c, s in ((232, 236, "A", "#e2574c", 30), (270, 212, "ə", "#2f7fd6", 26), (306, 240, "ʃ", "#16937f", 28)):
    o.append(f'<circle cx="{x}" cy="{y}" r="{s*.66:.1f}" fill="#fff"/><text x="{x}" y="{y+s*.27:.1f}" font-family="Lexend,Noto Sans,sans-serif" font-weight="700" font-size="{s*.78:.1f}" fill="{c}" text-anchor="middle">{t}</text>')
fox = base64.b64encode((OUT / "cao-420.webp").read_bytes()).decode()
o.append('<ellipse cx="494" cy="304" rx="72" ry="9" fill="#7a3d10" opacity=".35"/>')
o.append(f'<image href="data:image/webp;base64,{fox}" x="380" y="66" width="222" height="239"/>')
# mép trái tan vào nền đầu trang
r(0, 0, 130, H, "url(#fade)")
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>
<linearGradient id="wall" x1="0" x2="1"><stop offset="0" stop-color="{BG}"/><stop offset="1" stop-color="#ffd07a"/></linearGradient>
<linearGradient id="sky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8fd6f2"/><stop offset="1" stop-color="#e6f8ff"/></linearGradient>
<linearGradient id="fade" x1="0" x2="1"><stop offset=".1" stop-color="{BG}"/><stop offset=".6" stop-color="{BG}" stop-opacity="0"/></linearGradient>
</defs>{"".join(o)}</svg>'''
with tempfile.TemporaryDirectory() as t:
    (pathlib.Path(t) / "a.html").write_text(f'<meta charset="utf-8"><style>body{{margin:0}}svg{{display:block}}</style>{svg}')
    js = f"const {{chromium}}=require('{ROOT}/node_modules/@playwright/test');(async()=>{{const b=await chromium.launch({{executablePath:process.env.PW_CHROMIUM_EXECUTABLE||undefined}});const p=await b.newPage({{viewport:{{width:{W},height:{H}}},deviceScaleFactor:2}});await p.goto('file://{t}/a.html');await p.screenshot({{path:'{t}/a.png'}});await b.close()}})()"
    subprocess.run(["node", "-e", js], check=True)
    im = Image.open(f"{t}/a.png").convert("RGB")
im.save(OUT / "thu-vien.webp", quality=84, method=6)
im.resize((500, 247), Image.LANCZOS).save(OUT / "thu-vien-phone.webp", quality=84, method=6)
