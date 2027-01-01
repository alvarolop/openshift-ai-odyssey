#!/usr/bin/env bash
# Sends 100 requests, 5 at a time.
#   ./traffic.sh shared     25 assistants, each one with its own long instructions, used 4 times
#   ./traffic.sh different  the instructions change in every request
set -euo pipefail
: "${MAAS_URL:?}" "${MAAS_API_KEY:?}" "${MODEL:?}"
kind=${1:-shared}

run=$RANDOM$RANDOM # so that the cache does not remember the last time that you ran this
# About 2,000 tokens. What comes first decides if the cache can help.
rules=$(for i in $(seq 150); do printf 'Rule %s: be kind and answer in one sentence. ' "$i"; done)

ask() {
  local assistant=$1 question=$2 name="assistant $1 of run $run"
  [ "$kind" = different ] && name="assistant $1 of question $2 of run $run"
  curl -s -o /dev/null -w '%{http_code}\n' "$MAAS_URL/v1/chat/completions" \
    -H "Authorization: Bearer $MAAS_API_KEY" -H "Content-Type: application/json" \
    -d '{"model": "'"$MODEL"'", "max_tokens": 50, "messages": [
          {"role": "system", "content": "You are '"$name. $rules"'"},
          {"role": "user", "content": "Tell me fact number '"$question"' about space"}]}' || true
}

for question in $(seq 4); do
  for assistant in $(seq 25); do
    ask "$assistant" "$question" &
    [ $((assistant % 5)) = 0 ] && wait
  done
done | sort | uniq -c # how many requests got each HTTP code
