#!/usr/bin/env bash
# Cria a pasta de um Short novo a partir do template.
# Uso: tools/novo-short.sh nome-da-historia
set -euo pipefail
slug="${1:?uso: tools/novo-short.sh nome-da-historia}"
root="$(cd "$(dirname "$0")/.." && pwd)"
dir="$root/shorts/$slug"
[ -e "$dir" ] && { echo "já existe: $dir"; exit 1; }
mkdir -p "$dir"
cp "$root/template/short.html" "$dir/short.html"
cp "$root/template/roteiro.md" "$dir/roteiro.md"
echo "criado: $dir"
echo "próximo passo: preencher $dir/roteiro.md (etapa 1 do prompt mestre)"
