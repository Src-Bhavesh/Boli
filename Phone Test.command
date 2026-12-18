#!/bin/bash
set -eu
cd "$(dirname "$0")"
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"
command -v cloudflared >/dev/null || { echo 'Install cloudflared first with brew install cloudflared'; exit 1; }
echo 'Boli • Private phone test'
echo 'Creates a temporary Cloudflare HTTPS address. Only pair your own phone.'
echo 'OpenAI voice calls use paid API credits. Press Control-C to stop sharing.'
export BOLI_PHONE=1
exec bash 'Voice API.command'
