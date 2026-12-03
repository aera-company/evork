#!/bin/zsh
set -e
R() { npx remotion render src/index.ts "$@"; }
R Cut06 out/EVORK_FILM_FINAL_MASTER.mp4 --codec h264 --crf 15 --concurrency 4 --log=error
R Cut06 out/EVORK_FILM_FINAL_PUBLIC_MASTER.mp4 --props='{"pub":true}' --codec h264 --crf 15 --concurrency 4 --log=error
# landing: public text, no grain (grain is what makes the file heavy)
R Cut06 out/_web_src.mp4 --props='{"pub":true,"grain":false}' --codec h264 --crf 14 --concurrency 4 --log=error
ffmpeg -v error -y -i out/_web_src.mp4 -c:v libx264 -profile:v high -level 4.1 -crf 23.5 -maxrate 6M -bufsize 10M -preset veryslow -g 60 -pix_fmt yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -c:a aac -b:a 160k -movflags +faststart out/EVORK_FILM_FINAL_WEB.mp4
rm out/_web_src.mp4
C=../CAMPAIGN_ASSETS; mkdir -p $C/key_visuals $C/symbol_E
A=../../ASSETS
cp $A/v2/editorial/E06_SILHOUETTE.png $C/key_visuals/EVORK_KV_01_SILHOUETTE_2688x1520.png
cp $A/v2/editorial/E01_LOW_ANGLE.png $C/key_visuals/EVORK_KV_02_MONUMENTAL_2688x1520.png
cp $A/materials/EVK_06_FIBER_STRUCTURE.png $C/key_visuals/EVORK_KV_03_FIBER_1122x1402.png
ffmpeg -v error -y -ss 2.4 -i public/c_fiber.mp4 -frames:v 1 $C/key_visuals/EVORK_KV_03_FIBER_FILM_1920x1080.png
npx remotion still src/index.ts KvNumber $C/key_visuals/EVORK_KV_04_3X_INTERNAL_3840x2160.png --frame=50 --scale=2 --log=error
cp $A/v2/cut05/AERIAL_A.png $C/key_visuals/EVORK_KV_05_OFFSHORE_1280x720.png
npx remotion still src/index.ts KvProduct $C/key_visuals/EVORK_KV_06_PRODUCT_REVEAL_3840x2160.png --frame=62 --scale=2 --log=error
npx remotion still src/index.ts SymbolE $C/key_visuals/EVORK_KV_07_SYMBOL_E_ALPHA_3840x2160.png --frame=100 --scale=2 --image-format=png --log=error
cat > $C/symbol_E/EVORK_SYMBOL_E.svg <<'SVG'
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 78 100"><path fill="#FF6B18" d="M0 0h78l-7.4 24H0zM0 38h64l-7.4 24H0zM0 76h78l-7.4 24H0z"/></svg>
SVG
R SymbolE $C/symbol_E/EVORK_SYMBOL_E_ANIM_ALPHA_PRORES4444.mov --codec prores --prores-profile 4444 --pixel-format yuva444p10le --image-format png --muted --log=error
R SymbolE $C/symbol_E/EVORK_SYMBOL_E_ANIM_ALPHA.webm --codec vp9 --pixel-format yuva420p --image-format png --crf 22 --muted --log=error
ffmpeg -v error -y -i $C/symbol_E/EVORK_SYMBOL_E_ANIM_ALPHA_PRORES4444.mov -c:v hevc_videotoolbox -alpha_quality 0.9 -q:v 70 -tag:v hvc1 -pix_fmt bgra -movflags +faststart $C/symbol_E/EVORK_SYMBOL_E_ANIM_ALPHA_SAFARI.mov || echo "hevc alpha failed"
echo DONE
