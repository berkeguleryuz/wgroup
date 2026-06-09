#!/bin/zsh
# usage: v3-sheet.sh <candidates-subdir> <out.png> <tile WxH like 4x2>
set -e
cd /Users/berke/Desktop/Developer/web/wgroup
DIR="public/ad-render-v3/candidates/$1"
OUT="$2"
TILE="$3"
tmp=$(mktemp -d)
n=1
for f in "$DIR"/*.png; do
  ffmpeg -y -loglevel error -i "$f" -vf "scale=620:349" "$tmp/$(printf '%02d' $n).png"
  n=$((n+1))
done
ffmpeg -y -loglevel error -framerate 1 -i "$tmp/%02d.png" -frames:v 1 -vf "tile=$TILE:padding=8:margin=8:color=0x141414" "$OUT"
rm -rf "$tmp"
echo "built $OUT ($(($n-1)) tiles)"; sips -g pixelWidth -g pixelHeight "$OUT" 2>/dev/null | tail -2
