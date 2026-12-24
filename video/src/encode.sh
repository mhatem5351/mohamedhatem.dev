#!/bin/bash
# encode.sh <lang-shape> <crf>  → out/final/<name>.mp4 and its poster
cd "$(dirname "$0")/.."; mkdir -p out/final
ffmpeg -nostdin -v error -y -i out/$1.mkv -i out/score-master.wav -map 0:v -map 1:a -c:v libx264 -preset slow -crf $2 -profile:v high -level:v 4.2 -pix_fmt yuv420p -g 240 -keyint_min 30 -bf 5 -refs 4 -x264-params "aq-mode=3:aq-strength=0.7" -threads 5 \
 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv -c:a aac_at -b:a 128k -ar 48000 -t 67.5 -movflags +faststart -map_metadata -1 out/final/$1.mp4
ls -l out/final/$1.mp4 | awk '{print $5/1048576 " MB", $NF}'
