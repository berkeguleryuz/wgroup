#!/bin/zsh
set -e
cd /Users/berke/Desktop/Developer/web/wgroup
CARD=public/w-new/W-Studio.webp
OUT=public/ad-render-v3/references
tmp=$(mktemp -d)
# A: full-bleed cover-crop (card fills 16:9, top/bottom trimmed)
ffmpeg -y -loglevel error -i "$CARD" -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,format=yuv420p" "$OUT/start_A_cover.png"
# B: full card (height-fit) + edges smeared outward to fill sides (no second card)
ffmpeg -y -loglevel error -i "$CARD" -vf "scale=1080:1080,pad=1920:1080:(ow-iw)/2:0,fillborders=left=420:right=420:mode=smear,format=yuv420p" "$OUT/start_B_smear.png"
# C: full card (height-fit) + matching dark extension + soft vignette
ffmpeg -y -loglevel error -i "$CARD" -vf "scale=1080:1080,pad=1920:1080:(ow-iw)/2:0:color=0x070912,vignette=PI/6,format=yuv420p" "$OUT/start_C_darkpad.png"
# contact sheet (3 stacked)
for f in A_cover B_smear C_darkpad; do ffmpeg -y -loglevel error -i "$OUT/start_$f.png" -vf "scale=900:506" "$tmp/$f.png"; done
ffmpeg -y -loglevel error -i "$tmp/A_cover.png" -i "$tmp/B_smear.png" -i "$tmp/C_darkpad.png" -filter_complex "[0][1][2]vstack=inputs=3" -frames:v 1 public/ad-render-v3/references/start_options.png
rm -rf "$tmp"
echo "built start_options.png (top=A cover-crop, mid=B smear-extend, bottom=C dark-pad)"
sips -g pixelWidth -g pixelHeight public/ad-render-v3/references/start_options.png 2>/dev/null | tail -2
