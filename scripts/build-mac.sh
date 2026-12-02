#!/bin/zsh
set -e
cd "${0:A:h:h}"
if [[ "$(uname -m)" != arm64 ]]; then
  echo 'Este build DMG é para Apple Silicon. Use um Mac arm64.'
  exit 1
fi
[[ -f assets/icon.png ]] || { echo "Ícone não encontrado: assets/icon.png"; exit 1; }
mkdir -p .tmp/icon.iconset
for size in 16 32 128 256 512; do
  sips -z "$size" "$size" assets/icon.png --out ".tmp/icon.iconset/icon_${size}x${size}.png" >/dev/null
  double=$((size * 2))
  sips -z "$double" "$double" assets/icon.png --out ".tmp/icon.iconset/icon_${size}x${size}@2x.png" >/dev/null
done
iconutil -c icns .tmp/icon.iconset -o assets/icon.icns
npm run build:mac
