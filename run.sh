#!/bin/sh
# Opens the site on your computer: ./run.sh [port]. Stop it with Ctrl+C.
cd "$(dirname "$0")" || exit 1
url="http://localhost:${1:-8000}"
echo "The site is at $url (Ctrl+C to stop)"
(sleep 1; kill -0 $$ 2>/dev/null && python3 -m webbrowser "$url" >/dev/null 2>&1) & # only if the server is running
exec python3 -m http.server "${1:-8000}" --bind 127.0.0.1
