#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")"

# A fresh checkout may still need the render worker and generated models.
if [[ ! -f experiments/render/trace.bundle.js || ! -f assets/js/catalog.js || ! -f assets/js/manual-data.js ]]; then
  npm run build
else
  if [[ experiments/render/worker.js -nt experiments/render/trace.bundle.js || experiments/render/materials.js -nt experiments/render/trace.bundle.js ]]; then
    npm run build --workspace experiments/render
  fi
  node assets/scripts/stage-pages.mjs
  node assets/scripts/check-pages.mjs
fi

echo 'Preview at http://localhost:8736/ or http://<LAN-IP>:8736/ (Ctrl+C to stop)'
exec python3 -m http.server 8736 --bind 0.0.0.0 --directory "$PWD/dist"
