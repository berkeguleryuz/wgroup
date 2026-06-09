#!/bin/zsh
set -e
cd /Users/berke/Desktop/Developer/web/wgroup
BASE="https://d8j0ntlcm91z4.cloudfront.net/user_37r2eWyE7G0MlfIH44IKc6STPQU"
DIR=public/ad-render-v3/candidates/wstudio
FONT=/System/Library/Fonts/Supplemental/Arial.ttf
# download 8 world candidates
i=1
for u in \
  hf_20260604_163957_5748a893-e4c6-468e-be67-5ddeca688aa3.png \
  hf_20260604_164001_39f373f4-df9a-46c3-ae56-77a42cfeab7f.png \
  hf_20260604_164008_dc56ac25-a8b9-4f93-96b6-15a29bfe9865.png \
  hf_20260604_164012_3da78ae9-dd50-4106-9302-72987fefbbd6.png \
  hf_20260604_164018_b76e8d71-c8d2-4e07-b21d-0420feb5b2ee.png \
  hf_20260604_164022_2ee10f42-205a-4f2b-a6d4-d38794172aed.png \
  hf_20260604_164025_707398b7-856a-48af-88d0-e065394dc150.png \
  hf_20260604_164028_ba306b9b-ee63-43d6-af8b-fb342b6ee16e.png ; do
  curl -sS "$BASE/$u" -o "$DIR/w$i.png"
  i=$((i+1))
done
tmp=$(mktemp -d)
# tile 0 = START (adapted card), tiles 1-8 = worlds
scaleimg(){ ffmpeg -y -loglevel error -i "$1" -vf "scale=600:338" "$2"; }
scaleimg public/ad-render-v3/references/start_wstudio_16x9.png "$tmp/00.png"
for n in 1 2 3 4 5 6 7 8; do scaleimg "$DIR/w$n.png" "$tmp/$(printf '%02d' $n).png"; done
ffmpeg -y -loglevel error -framerate 1 -i "$tmp/%02d.png" -frames:v 1 -vf "tile=3x3:padding=8:margin=8:color=0x141414" public/ad-render-v3/candidates/wstudio_sheet.png
rm -rf "$tmp"
echo "built wstudio_sheet.png"; sips -g pixelWidth -g pixelHeight public/ad-render-v3/candidates/wstudio_sheet.png 2>/dev/null | tail -2
