#!/usr/bin/env python3
"""EVORK asset pipeline.

Reads the untouched originals in ../ASSETS (EVORK_ASSETS_V02) and writes
optimised derivatives to public/media/evk plus a generated manifest used by
src/content/assets.ts. Originals are never modified. Nothing is upscaled.

Cutouts (EVK_01/02/03) are alpha mattes derived from the dark studio backdrop
of the concept renders: a composition aid, not transparent source renders.
"""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), "ASSETS")
OUT = os.path.join(ROOT, "public", "media", "evk")
os.makedirs(OUT, exist_ok=True)

manifest = json.load(open(os.path.join(SRC, "manifest.json")))
out = {}

def save_webp(im, name, q=88):
    p = os.path.join(OUT, name)
    im.save(p, "WEBP", quality=q, method=6)
    return os.path.getsize(p)

# Dark garment panels that touch the backdrop through an arm gap and would be
# keyed out with it. Boxes are in source pixels: (x0, y0, x1, y1).
PROTECT = {"EVK_01_HERO_PRODUCT": [(356, 304, 480, 448)]}

def cutout(im, protect=()):
    a = np.asarray(im.convert("RGB")).astype(np.float32) / 255.0
    v = a.max(axis=2)
    sat = v - a.min(axis=2)
    cand = (v < 0.2) | ((sat < 0.06) & (v < 0.3))       # dark studio backdrop
    lab, n = ndi.label(cand)
    border = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    bg = np.isin(lab, border[border > 0])
    fg = ~bg
    for (x0, y0, x1, y1) in protect:
        fg[y0:y1, x0:x1] = True
    # keep only the main garment blob
    lab2, n2 = ndi.label(fg)
    sizes = ndi.sum(fg, lab2, range(1, n2 + 1))
    fg = lab2 == (1 + int(np.argmax(sizes)))
    fg = ndi.binary_fill_holes(fg) & ~ (bg & ndi.binary_erosion(bg, iterations=6))
    for (x0, y0, x1, y1) in protect:
        fg[y0:y1, x0:x1] = True
    # hem: last row with bright saturated orange, drop floor reflection below
    bright = (a[..., 0] > 0.62) & (sat > 0.4) & fg
    rows = np.where(bright.sum(axis=1) > 12)[0]
    hem = int(rows.max()) + 3
    # near the floor only saturated cloth survives (drops floor texture)
    yy0 = np.arange(a.shape[0])[:, None]
    fg &= ~((yy0 > hem - 170) & (sat < 0.22))
    # dark backdrop pockets that reach the floor line (between the legs)
    floor_lab = np.unique(lab[hem - 12:hem + 2])
    fg &= ~np.isin(lab, floor_lab[floor_lab > 0])
    fg = ndi.binary_closing(fg, iterations=3)
    fg = ndi.binary_opening(fg, iterations=2)
    lab3, n3 = ndi.label(fg)
    sz = ndi.sum(fg, lab3, range(1, n3 + 1))
    fg = lab3 == (1 + int(np.argmax(sz)))
    # backdrop enclosed between the legs (closed at the bottom by the floor glow)
    labd, nd = ndi.label(cand & fg)
    for i, sl in enumerate(ndi.find_objects(labd), start=1):
        if sl is None:
            continue
        area = int((labd[sl] == i).sum())
        if area > 2500 and sl[0].start > a.shape[0] * 0.42:
            fg[labd == i] = False
    fg = ndi.binary_opening(fg, iterations=2)
    for (x0, y0, x1, y1) in protect:
        fg[y0:y1, x0:x1] = True
    alpha = ndi.gaussian_filter(fg.astype(np.float32), 1.1)
    alpha = np.clip((alpha - 0.42) / 0.5, 0, 1)
    yy = np.arange(a.shape[0])[:, None]
    alpha *= np.clip((hem - yy) / 5.0, 0, 1)
    ys, xs = np.where(alpha > 0.5)
    bbox = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
    rgba = np.dstack([a, alpha])
    return Image.fromarray((rgba * 255).astype(np.uint8)), bbox

for e in manifest:
    rel = e["file"]
    id_ = os.path.splitext(os.path.basename(rel))[0]
    im = Image.open(os.path.join(SRC, rel))
    assert im.size == (e["width"], e["height"]), (rel, im.size)
    name = id_ + ".webp"
    size = save_webp(im.convert("RGB"), name, 90 if e["width"] > 600 else 92)
    rec = {
        "id": id_,
        "src": "/media/evk/" + name,
        "original": "ASSETS/" + rel,
        "width": e["width"],
        "height": e["height"],
        "status": "native" if e["status"].startswith("individual") else "preview",
        "group": rel.split("/")[0],
        "bytes": size,
    }
    if id_ in ("EVK_01_HERO_PRODUCT", "EVK_02_PRODUCT_PERSPECTIVE", "EVK_03_PRODUCT_REAR"):
        cut, bbox = cutout(im, PROTECT.get(id_, ()))
        cname = id_ + "_cutout.webp"
        p = os.path.join(OUT, cname)
        cut.save(p, "WEBP", quality=90, method=6, alpha_quality=95)
        rec["cutout"] = {"src": "/media/evk/" + cname, "bbox": bbox, "bytes": os.path.getsize(p)}
    out[id_] = rec

json.dump(out, open(os.path.join(ROOT, "src", "content", "assets.generated.json"), "w"), indent=2)
print(len(out), "assets;", sum(r["bytes"] for r in out.values()) // 1024, "KB")
for k in out:
    if "cutout" in out[k]:
        print(k, out[k]["cutout"])
