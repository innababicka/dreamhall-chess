#!/bin/bash
# DREAMHALL Chess — One-Click Offline Mac Launcher
DIR="$(cd "$(dirname "$0")" && pwd)"
PORT=4173
URL="http://127.0.0.1:${PORT}/"

# Build if dist does not exist yet
if [ ! -d "${DIR}/dist" ]; then
  cd "${DIR}" && npm run build
fi

# Start local static server if port 4173 is not already serving
if ! lsof -iTCP:${PORT} -sTCP:LISTEN -t >/dev/null 2>&1; then
  nohup python3 -m http.server ${PORT} --bind 127.0.0.1 --directory "${DIR}/dist" >/tmp/dreamhall-chess.log 2>&1 &
  sleep 0.6
fi

open "${URL}"
echo "DREAMHALL Chess opened at ${URL}"
echo "Close this window anytime — the board stays live in your browser."
