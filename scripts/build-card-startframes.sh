#!/bin/zsh
set -e
cd /Users/berke/Desktop/Developer/web/wgroup
build() {
  card="$1"; out="$2"
  # 16:9 start frame: card's own art blurred to fill (no black bars) + sharp card centered
  ffmpeg -y -loglevel error -i "$card" -filter_complex \
"[0:v]split=2[a][b];\
[a]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,gblur=sigma=30,eq=brightness=-0.06:saturation=1.08[bg];\
[b]scale=-1:1000[fg];\
[bg][fg]overlay=(W-w)/2:(H-h)/2,format=yuv420p" -frames:v 1 "$out"
  echo "built $out"
}
build public/w-new/W-Quality.webp public/ad-render-v2/references/start_q_16x9.png
build public/w-new/W-Digilab.webp public/ad-render-v2/references/start_d_16x9.png
build public/w-new/W-Studio.webp  public/ad-render-v2/references/start_s_16x9.png
