#!/usr/bin/env bash
# Build locally. The existing GitHub Pages workflow uploads only dist/.
set -euo pipefail
cd "$(dirname "$0")/../.."
case "${1:-}" in
  ''|--offline) ;;
  *) echo 'Usage: assets/scripts/deploy.sh [--offline]' >&2; exit 2 ;;
esac
npm run build
if [[ ${1:-} == --offline ]]; then
  node assets/scripts/offline.mjs
fi
