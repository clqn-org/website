#!/usr/bin/env bash
set -euo pipefail

cd "${1:?Pass the built site directory}"
site_url=${2:-https://clqn.org}
attempts=${3:-1}
response=$(mktemp)
trap 'rm -f "$response"' EXIT

while IFS= read -r -d '' file; do
  route=${file#./}
  route=${route%index.html}
  for ((attempt = 1; attempt <= attempts; attempt++)); do
    if curl --fail --silent --show-error --location --max-time 20 \
      "$site_url/$route" --output "$response" && cmp -s "$file" "$response"; then
      break
    fi
    if ((attempt == attempts)); then
      printf '%s differs from the build or could not be fetched.\n' "$site_url/$route" >&2
      exit 1
    fi
    sleep 3
  done
done < <(find . -type f ! -name vercel.json ! -path './.vercel/*' -print0)
