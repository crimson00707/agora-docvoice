#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
envfile="${DOCVOICE_ENV:-$HOME/.docvoice.env}"
set --
if [[ -f "$envfile" ]]; then
 set -- "--env-file=$envfile"
elif [[ -n "${DOCVOICE_ENV:-}" ]]; then
 echo "DOCVOICE_ENV must point to a readable file" >&2
 exit 1
fi
bun run build:widget
bun "$@" server/local.mts &
api=$!
trap 'kill "$api" ${ui:+"$ui"} 2>/dev/null || true' EXIT
trap 'exit 130' INT TERM
sleep 1
kill -0 "$api"
node_modules/.bin/vite example --host 127.0.0.1 --port 3210 --strictPort &
ui=$!
while kill -0 "$api" && kill -0 "$ui";do sleep 2;done
exit 1
