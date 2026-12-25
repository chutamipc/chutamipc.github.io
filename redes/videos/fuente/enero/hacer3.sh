#!/bin/bash
# ./hacer3.sh <nombre> muestras [paso_s]     hoja de contacto en hojas/<nombre>.png y cuadros en muestras/<nombre>-<hora>/
# ./hacer3.sh <nombre> lista t1,t2,...       cuadros sueltos en grande
# ./hacer3.sh <nombre> todo [partes]         video final con audio en listo/<nombre>.mp4
set -e
cd "$(dirname "$0")"; V=$(cd .. && pwd)/voz/lib; n=$1; modo=${2:-muestras}
python3 pagina3.py guiones/$n.js
if [ "$modo" != todo ]; then
  d=muestras/$n-$(date +%H%M%S)-$RANDOM; mkdir -p $d; node grabar3.js html/$n.html - $d $modo ${3:-0.5}
  python3 hoja3.py $d $n hojas/$n.png; echo "cuadros en $d"
else
  node grabar3.js html/$n.html final/$n.mp4 muestras todo - ${3:-2}
  PYTHONPATH=$V python3 mezcla3.py html/$n.json audio/$n.wav
  I=$(ffmpeg -hide_banner -i audio/$n.wav -af loudnorm=print_format=json -f null - 2>&1 | grep '"input_i"' | sed 's/[^0-9.-]//g'); G=$(python3 -c "print(round(-14 - ($I), 2))")
  ffmpeg -y -loglevel error -i final/$n.mp4 -i audio/$n.wav -map 0:v -map 1:a -c:v copy -af "volume=${G}dB,alimiter=limit=0.86:level=false:attack=3:release=60" -c:a aac -b:a 192k -ar 44100 -shortest -movflags +faststart listo/$n.mp4
  echo "LISTO listo/$n.mp4 (entrada $I LUFS, ajuste $G dB) $(du -h listo/$n.mp4 | cut -f1) $(ffprobe -v error -show_entries format=duration -of csv=p=0 listo/$n.mp4) s"
fi
