#!/usr/bin/env bash
# Junta música (e/ou narração) ao vídeo mudo.
# Uso: tools/musica.sh short.mp4 musica.mp3 [volume=0.25] [narracao.wav]
# Use faixa da Biblioteca de áudio do YouTube Studio (sem Content ID).
set -euo pipefail
v="${1:?vídeo}"; m="${2:?música}"; vol="${3:-0.25}"; n="${4:-}"
out="$(dirname "$v")/final.mp4"
if [ -n "$n" ]; then
  ffmpeg -y -loglevel error -i "$v" -i "$m" -i "$n" -filter_complex \
    "[1:a]volume=$vol[m];[2:a]volume=1.0[n];[m][n]amix=inputs=2:duration=longest:normalize=0[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$out"
else
  ffmpeg -y -loglevel error -i "$v" -i "$m" -filter_complex "[1:a]volume=$vol[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest "$out"
fi
echo "→ $out"
