#!/usr/bin/env python3
"""EVORK V02 hero montage.

Cuts the hero loop out of graphic stills and two transition clips:
flash cuts, wireframe to chrome, flash cuts, x-ray to worker, hold.
Sources live in ../ASSETS/v2/hero (F_*.png stills, V_*.mp4 clips).
Output: public/media/v2/hero.mp4 (silent, H.264, 1920x1080, 25 fps).

Pacing rule: no still shorter than 0.24 s (at most ~3 cuts per second) and the
two full-bleed macros are dimmed, so the sequence stays under the general
flash threshold. With reduced motion the site shows the poster instead.
"""
import os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(os.path.dirname(ROOT), "ASSETS", "v2", "hero")
OUT = os.path.join(ROOT, "public", "media", "v2", "hero.mp4")
FPS = 25

# (kind, file, seconds or speed, extra filter)
DIM = "eq=brightness=-0.16:contrast=1.05"
TIMELINE = [
    ("still", "F_HALFTONE.png", 0.28, ""),
    ("still", "F_NEGATIVE.png", 0.24, ""),
    ("still", "F_WEAVE_BLUE.png", 0.28, DIM),
    ("still", "F_WIRE.png", 0.36, ""),
    ("clip", "V_WIRE_CHROME.mp4", 1.6, ""),      # speed factor
    ("still", "F_CHROME.png", 0.28, ""),
    ("still", "F_SCAN.png", 0.4, ""),
    ("still", "F_FIBER_MONO.png", 0.24, DIM),
    ("still", "F_XRAY_SHIFT.png", 0.44, ""),
    ("clip", "V_XRAY_FIGURE.mp4", 1.3, ""),
    ("hold", "F_FIGURE_A.png", 1.8, ""),         # slow push so the loop breathes
]

inputs, filters, labels = [], [], []
for i, (kind, name, val, extra) in enumerate(TIMELINE):
    path = os.path.join(SRC, name)
    if not os.path.exists(path):
        sys.exit(f"missing {path}")
    base = f"scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,setsar=1,fps={FPS},format=yuv420p"
    if kind == "clip":
        inputs += ["-i", path]
        f = f"[{i}:v]setpts=PTS/{val},{base}"
    elif kind == "hold":
        frames = round(val * FPS)
        inputs += ["-i", path]
        f = (f"[{i}:v]scale=2304:1296,zoompan=z='1+0.05*on/{frames}':x='iw*0.73-(iw/zoom)*0.73':y='ih*0.4-(ih/zoom)*0.4'"
             f":d={frames}:s=1920x1080:fps={FPS},setsar=1,format=yuv420p")
    else:
        inputs += ["-loop", "1", "-t", f"{val}", "-i", path]
        f = f"[{i}:v]{base}"
    if extra:
        f += "," + extra
    filters.append(f + f"[s{i}]")
    labels.append(f"[s{i}]")

graph = ";".join(filters) + ";" + "".join(labels) + f"concat=n={len(labels)}:v=1:a=0[v]"
cmd = ["ffmpeg", "-v", "error", "-y", *inputs, "-filter_complex", graph, "-map", "[v]", "-an",
       "-c:v", "libx264", "-crf", "23", "-preset", "slow", "-pix_fmt", "yuv420p", "-movflags", "+faststart", OUT]
subprocess.run(cmd, check=True)
dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", OUT], capture_output=True, text=True).stdout.strip()
print(f"{OUT}  {os.path.getsize(OUT) / 1e6:.1f} MB  {dur} s")
