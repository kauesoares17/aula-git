#!/usr/bin/env bash
# Tira um quadro do MP4 como capa (alternativa à capa.png da tecla C).
# Uso: tools/capa.sh short.mp4 [segundo=3]
set -euo pipefail
v="${1:?vídeo}"; s="${2:-3}"
out="$(dirname "$v")/capa-${s}s.jpg"
ffmpeg -y -loglevel error -ss "$s" -i "$v" -frames:v 1 -q:v 2 "$out"
echo "→ $out"
