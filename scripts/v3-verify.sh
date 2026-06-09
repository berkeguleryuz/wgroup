#!/bin/zsh
# usage: v3-verify.sh <V1_brian>
set -e
cd /Users/berke/Desktop/Developer/web/wgroup
NAME="$1"
M="public/ad-render-v3/final/$NAME.mp4"
echo "=== $NAME ==="
ffprobe -v error -show_entries format=duration:stream=codec_type,codec_name,sample_rate,channels -of default=nw=1 "$M" 2>&1 | tr '\n' ' '; echo
echo "audio: $(ffmpeg -hide_banner -nostats -i "$M" -map 0:a -af volumedetect -f null - 2>&1 | grep mean_volume | sed 's/.*mean_volume: //')"
tmp=$(mktemp -d); i=1
for t in 1 10 18 24 31 41 50 58; do
  ffmpeg -y -loglevel error -ss $t -i "$M" -frames:v 1 -vf scale=640:360 "$tmp/$(printf '%02d' $i).png"
  i=$((i+1))
done
ffmpeg -y -loglevel error -framerate 1 -i "$tmp/%02d.png" -frames:v 1 -vf "tile=4x2:padding=6:margin=6:color=0x141414" "public/ad-render-v3/${NAME}_verify.png"
rm -rf "$tmp"
echo "built ${NAME}_verify.png"
