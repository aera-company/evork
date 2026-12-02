#!/usr/bin/env python3
"""EVORK V02: local colour variants of the garment cutouts.

Derives carbon, navy and graphite versions of the three view cutouts by
remapping the orange cloth while keeping its shading. This is a local recolour
of a concept render, used only by the V02 product scene. It is NOT a new
render and must be replaced by real colour renders (slots V2_COLOR_*).
Originals in ../ASSETS are never touched.
"""
import colorsys, os
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "media", "evk")
VIEWS = ["EVK_01_HERO_PRODUCT", "EVK_02_PRODUCT_PERSPECTIVE", "EVK_03_PRODUCT_REAR"]

# target cloth colours (mid-tone) and how much of the original shading to keep
TARGETS = {
    "carbon": ((0x30, 0x33, 0x37), 1.0),
    "navy": ((0x1f, 0x33, 0x72), 1.0),
    "graphite": ((0x62, 0x67, 0x6c), 1.0),
}

for view in VIEWS:
    SRC = os.path.join(OUT, f"{view}_cutout.webp")
    im = Image.open(SRC).convert("RGBA")
    a = np.asarray(im).astype(np.float32) / 255.0
    rgb, alpha = a[..., :3], a[..., 3:]
    mx, mn = rgb.max(axis=2), rgb.min(axis=2)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1e-6), 0)
    # hue of every pixel (vectorised, degrees)
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    d = np.maximum(mx - mn, 1e-6)
    hue = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    # orange cloth: warm hue, saturated. Soft membership so seams do not alias.
    m_h = np.clip(1 - np.abs(hue - 20) / 26, 0, 1)
    m_s = np.clip((sat - 0.28) / 0.25, 0, 1)
    m = (np.clip(m_h * 2.2, 0, 1) * m_s)[..., None]
    ref = float(np.median(mx[(m[..., 0] > 0.9)]))  # typical cloth brightness

    for name, (target, keep) in TARGETS.items():
        t = np.array(target, dtype=np.float32) / 255.0
        shade = (mx / ref)[..., None] ** keep
        # shading from the original, plus a little of the specular lift on highlights
        cloth = np.clip(t * shade + np.clip(shade - 1.05, 0, 1) * 0.35, 0, 1)
        out = rgb * (1 - m) + cloth * m
        res = np.concatenate([out, alpha], axis=2)
        Image.fromarray((res * 255).round().astype(np.uint8)).save(
            os.path.join(OUT, f"{view}_cutout_{name}.webp"), "WEBP", quality=88, method=6
        )
        print("wrote", view, name)
