#!/bin/bash
# usage: pipeline/mux.sh <chunk_dir> <c0,c1,...> <mix.wav> "<Final name>.mp4"
# Two-pass loudnorm (EP03+): pass 1 measures the mix, pass 2 applies it linearly → lands on -14 LUFS (single pass undershot to about -15).
set -e; dir=$1; IFS=',' read -ra C <<< "$2"; : > "$dir/list.txt"
for c in "${C[@]}"; do echo "file '$c.mp4'" >> "$dir/list.txt"; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$dir/list.txt" -c copy "$dir/video.mp4"
J=$(ffmpeg -hide_banner -i "$3" -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
v(){ echo "$J" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
AF="loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true"
ffmpeg -y -loglevel error -i "$dir/video.mp4" -i "$3" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -af "$AF" -ar 48000 -shortest "$4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$4"
