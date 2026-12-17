"""OG image + touch icon for The Alarm: a red street alarm box and its register tape. No brand marks."""
import os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("ALARM_OUT", "/home/claude/alarm")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
BG, CREAM, RED, DRED, BRASS, INK, MUTED = (22, 17, 14), (242, 237, 228), (196, 22, 28), (138, 12, 17), (201, 162, 74), (22, 17, 14), (205, 191, 178)


def box(d, x, y, w, h, s=1.0):
    r = w // 2
    d.rectangle([x, y + r, x + w, y + h], fill=RED); d.pieslice([x, y, x + w, y + 2 * r], 180, 360, fill=RED)
    d.rectangle([x + w - int(18 * s), y + r, x + w, y + h], fill=DRED)
    d.ellipse([x + w // 2 - int(14 * s), y + int(26 * s), x + w // 2 + int(14 * s), y + int(54 * s)], fill=BRASS)
    m = int(34 * s); d.rectangle([x + m, y + int(h * .42), x + w - m, y + int(h * .82)], fill=CREAM, outline=BRASS, width=max(2, int(5 * s)))
    d.rectangle([x + w // 2 - int(30 * s), y + int(h * .66), x + w // 2 + int(30 * s), y + int(h * .76)], fill=BRASS)


im = Image.new("RGB", (W, Hh), BG); d = ImageDraw.Draw(im)
box(d, 820, 70, 250, 430)
d.text((883, 282), "1212", font=T("alfa-slab-one-latin-400-normal", 54), fill=INK)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((60, 70), "COLD.FYI DEEP DIVE NO. 24", font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
d.text((56, 112), "The", font=T("alfa-slab-one-latin-400-normal", 104), fill=CREAM)
d.text((56, 228), "Alarm", font=T("alfa-slab-one-latin-400-normal", 150), fill=RED)
d.rectangle([60, 440, 760, 486], fill=(247, 241, 227))
x = 76
for k, dg in enumerate("1212"):
    for _ in range(int(dg)):
        d.rectangle([x, 452, x + 6, 474], fill=INK); x += 14
    x += 26
d.text((60, 548), "ALARM.COLD.FYI" + (f"  -  {n_src} SOURCES" if n_src else ""), font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
im.save(f"{OUT}/og.png")
ic = Image.new("RGB", (180, 180), BG); box(ImageDraw.Draw(ic), 50, 14, 80, 152, .34)
ic.save(f"{OUT}/apple-touch-icon.png")
print("og ok")
