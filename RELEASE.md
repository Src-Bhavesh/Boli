# Boli private pilot

**Hosted Gemini voice** · [Talk with Miso](https://src-bhavesh.github.io/Boli/index.html#speak) · Choose a language, tap **Start live lesson** and allow microphone access. No account or code is required. [Hosting notes](GEMINI.md). The Mac launcher instructions below are for the optional OpenAI setup.

Edit src/topics.txt and src/patterns.txt together and run `node src/build-topics.cjs`. Keep the order stable. To generate missing topic clips run src/topic-audio.py with arguments `0 1` in the model environment described below. Files wL-T-N use language 1 to 3, topic 0 to 31 and clip 0 to 9. Delete stale clips before regenerating. Run `node workshop-check.cjs` with the app on port 8743.

The voice server uses the [Realtime WebRTC connection](https://developers.openai.com/api/docs/guides/voice-webrtc) and [semantic turn detection](https://developers.openai.com/api/docs/guides/realtime-vad). The tests verify call routing and correction requests with mocks. Before release, test pauses, accents, valid regional variants, code switching and intentionally incorrect replies with fluent reviewers. Check that feedback preserves meaning and allows a retry.

Run `node src/build-scenes.cjs` after editing src/scenes.txt or src/messages.txt. Keep scene IDs stable for saved progress. In a Python environment with Supertonic, NumPy, ffmpeg and Indic Tiny TTS, run src/dialogue-audio.py from the model directory with s3, indic/tamil and indic/bengali. It skips existing files. Remove only the old clips for changed lines before regenerating. Restart the local server after adding assets.

With the local app running on port 8743, run `node conversation-check.cjs` after npm ci. This uses Chrome and a simulated microphone. The full-course loop simulates answers and skips audio playback. Review the actual recordings with native speakers for pace, register and pronunciation. Verify on physical phones with a private test key before release.

## Hosting

For a stable invite-only host, run one Node 24 process behind an HTTPS reverse proxy on the same machine. Bind the proxy to your own domain and preserve Host and Origin. Allow only the proxy to reach 127.0.0.1 port 8744. Do not proxy the local development server or the source directory.

Set OPENAI_API_KEY through the host's secret manager. Set BOLI_ORIGIN to the full HTTPS origin with no trailing slash. Use a dedicated private writable BOLI_DATA directory outside the site. Run `node invite.mjs tester-01` on a trusted machine to generate an access code and SHA-256 membership entry. Combine membership entries into a single JSON object in BOLI_MEMBERS. Keep the codes private. Start `node voice.mjs` with BOLI_PHONE unset. Each login replaces the prior session for that ID. Remove a membership entry and restart to revoke access. Restarting ends in-memory sessions. A member signs out in Voice settings. Keep one account per browser profile on shared devices because progress is scoped to the browser origin and course.

The login has a global eight-failed-attempts-per-minute throttle. The server allows one active call per ID, a five-second global cooldown, five attempts per ID and 30 total attempts each UTC day. Failed provider attempts also count. The server requests [provider hangup](https://developers.openai.com/api/reference/resources/realtime/subresources/calls/methods/hangup/) on disconnect notification or after five minutes. Shutdown, power loss or failed upstream calls may prevent hangup. Project monitoring is still necessary. The on-disk usage file holds the current usage date, pseudonymous IDs and counts, replaced at the next day's first call. No application recordings or transcript files are stored. Disable body and cookie logging on the proxy. Browser site storage contains progress and cached assets until cleared.

## Verification

Run `npm ci --ignore-scripts`, then `node check.cjs`, `node voice-check.cjs` and `node guard-check.mjs` sequentially with Chrome installed and port 8744 free. These tests use simulated media or provider responses. They do not require a paid key.

Before accepting external users, assign a support contact, publish terms and a privacy notice for the actual operator, review applicable data protection and child-safety duties, arrange human language review, validate the live model and spending controls, and test on physical devices. The private access mechanism is intended for a single-instance pilot. Broad public registration, paid subscriptions, store listings and production hosting have not been configured.

## Device acceptance record

For both iPhone Safari and Android Chrome record OS/browser, language, topic, date and pass/fail. Test pairing, microphone denial and recovery, audible greeting, a learner interruption, answer relevance, captions, jaw movement, leaving mid-call, microphone indicator shutdown, sign-out, backup restore and browser zoom. Check provider usage after the test. Do not collect raw speech or identifying details. Native reviewers should independently check every course row in both directions and sample AI corrections before publication.
