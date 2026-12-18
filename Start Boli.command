#!/bin/bash
set -eu
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
cd "$(dirname "$0")"
file="../models/ggml-small-q5_1.bin"
if command -v whisper-cli >/dev/null; then
  if [ ! -f "$file" ]; then
    mkdir -p ../models
    echo 'Downloading the optional 190 MB speech recognizer for local practice.'
    curl -fsSL --retry 1 --max-time 150 -o "$file.part" https://huggingface.co/ggerganov/whisper.cpp/resolve/main/ggml-small-q5_1.bin && mv "$file.part" "$file"
  fi
  if echo "ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb  $file" | shasum -a 256 -c -; then
    export BOLI_WHISPER="$file"
  fi
fi
if [ -n "${BOLI_WHISPER:-}" ] && command -v clang++ >/dev/null && command -v brew >/dev/null; then
  prefix="$(brew --prefix)"
  helper="../models/boli-reader"
  if [ ! -x "$helper" ] || [ src/listen.cpp -nt "$helper" ]; then
    clang++ -std=c++17 -O2 -I"$prefix/include" -L"$prefix/lib" src/listen.cpp -lwhisper -lggml -o "$helper.tmp" && mv "$helper.tmp" "$helper" || echo 'Using command-line recognition.'
  fi
  if [ -x "$helper" ]; then export BOLI_READER="$helper"; fi
fi
exec node local.mjs
