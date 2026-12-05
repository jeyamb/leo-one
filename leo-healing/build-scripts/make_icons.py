# -*- coding: utf-8 -*-
"""Generate icon-192.png / icon-512.png for Leo Healing (eight-petal mark).

usage: python build-scripts/make_icons.py [output_dir]   (default: the app folder)
"""
import math
import os
import sys

from PIL import Image, ImageDraw

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BG = (60, 47, 82)        # --accent #3c2f52
PETAL = (228, 220, 239)  # --accent-soft #e4dcef
CORE = (244, 242, 247)   # --bg #f4f2f7


def make(size):
    ss = 4
    S = size * ss
    img = Image.new("RGB", (S, S), BG)
    d = ImageDraw.Draw(img)
    c = S / 2
    ring, petal = S * 0.20, S * 0.12      # kept inside the maskable safe zone
    for i in range(8):
        a = math.pi * 2 * i / 8
        x, y = c + ring * math.cos(a), c + ring * math.sin(a)
        d.ellipse([x - petal, y - petal, x + petal, y + petal], fill=PETAL)
    core = S * 0.12
    d.ellipse([c - core, c - core, c + core, c + core], fill=CORE)
    return img.resize((size, size), Image.LANCZOS)


for s in (192, 512):
    make(s).save(os.path.join(OUT, "icon-%d.png" % s))
    print("wrote icon-%d.png" % s)
