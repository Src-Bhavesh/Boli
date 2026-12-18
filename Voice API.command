#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
if [ -z "${OPENAI_API_KEY:-}" ]; then
 read -rsp 'OpenAI API key (hidden, for this session only): ' OPENAI_API_KEY
 echo
 export OPENAI_API_KEY
fi
exec node voice.mjs
