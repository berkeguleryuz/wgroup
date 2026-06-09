#!/bin/zsh
set -e
cd /Users/berke/Desktop/Developer/web/wgroup
M="public/ad-render-v2/final/master_brian.mp4"
echo "=== master streams ==="
ffprobe -v error -show_entries stream=codec_type,codec_name,width,height -of default=nw=1 "$M"
echo "duration: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$M")"

tmp=$(mktemp -d)
i=1
for spec in "1.0" "24.4" "28.0" "34.6" "38.0" "44.6" "48.0" "56.0" "62.0" "68.5"; do
  ffmpeg -y -loglevel error -ss "$spec" -i "$M" -frames:v 1 -vf scale=640:360 "$tmp/$(printf '%02d' $i).png"
  i=$((i+1))
done
ffmpeg -y -loglevel error -framerate 1 -i "$tmp/%02d.png" -frames:v 1 -vf "tile=2x5:padding=8:margin=8:color=0x141414" public/ad-render-v2/verify_brian.png
rm -rf "$tmp"
echo "built verify_brian.png"
sips -g pixelWidth -g pixelHeight public/ad-render-v2/verify_brian.png 2>/dev/null | tail -2
