#!/bin/sh
# Turns a generated clip into a seamless web loop: plays forward then backward,
# no audio, H.264, faststart. Usage: scripts/make_loop.sh <in.mp4> <out.mp4> [crf] [max_height]
set -e
IN="$1"; OUT="$2"; CRF="${3:-24}"; H="${4:-1080}"
ffmpeg -v error -y -i "$IN" -filter_complex "[0:v]scale=-2:'min($H,ih)',split[a][b];[b]reverse[r];[a][r]concat=n=2:v=1[v]" \
  -map "[v]" -an -c:v libx264 -crf "$CRF" -preset slow -pix_fmt yuv420p -movflags +faststart "$OUT"
ls -la "$OUT"
