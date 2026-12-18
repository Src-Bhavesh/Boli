# Boli

**Hosted Gemini voice** · [Talk with Miso](https://src-bhavesh.github.io/Boli/index.html#speak) · Choose a language, tap **Start live lesson** and allow microphone access. No account or code is required. [Hosting notes](GEMINI.md). The Mac launcher instructions below are for the optional OpenAI setup.

Open [Words](http://127.0.0.1:8743/index.html#words) on the local server for [32 more topics](TOPICS.md). Tap a word to hear it or **Trace** to write with a finger or pen. For adaptive conversation on the deployed site, choose **Free talk**. Recorded practice runs without a key.

Open **Learn → Conversations** for the [four-stage speaking curriculum](CURRICULUM.md). Each language adds 24 six-turn conversations, 24 separate listening messages, grammar contrasts, spaced vocabulary review and four self-assessed speaking tasks. For the optional adaptive voice mode see [phone setup](PHONE.md).

An English-language introduction to everyday Hindi, Tamil and Bengali. Each course has 30 lessons, 120 expressions, six topic checks and 30 guided speaking scenarios. See [the course guide](COURSE.md) for teaching goals and limits.

## Try a lesson

On a Mac with Node 24, run `bash "Start Boli.command"` from this directory and open [Boli](http://127.0.0.1:8743/index.html). Choose your language once. Tap Start speaking, then Begin lesson. Miso demonstrates a phrase, listens and invites another attempt when needed. After four phrases, answer a new situation from memory. Replay or slow the example for help. Open any lesson to speak on that topic. Choose Progress to change language, save or restore a backup. Data is per browser and origin. Clearing site storage removes it.

If whisper-cli is installed, the launcher checks or downloads a [Whisper small quantized model](https://huggingface.co/ggerganov/whisper.cpp) of about 190 MB into the sibling models directory and verifies its checksum. In this mode short audio samples are processed on the Mac. Otherwise browser recognition may send audio to its provider. Listen-back mode uses self-assessment. Recognition can miss valid replies. A transcript match cannot assess an accent. Guided completion requires five matches. Live sessions and self-assessment are ungraded.

## Live coaching

Follow [phone pairing](PHONE.md) or run `bash "Voice API.command"` for desktop and open the address printed in Terminal. Enter your OpenAI project key only in the Mac prompt or server environment. Live lessons use [GPT-Realtime-2.1](https://developers.openai.com/api/docs/models/gpt-realtime-2.1) and the [Cedar voice](https://developers.openai.com/api/docs/guides/realtime-conversations). Set OPENAI_REALTIME_MODEL or BOLI_VOICE before launch to override. Live speech goes to OpenAI, incurs API charges and can include incorrect explanations.

## Guided speech and animation

The app plays packaged audio for every lesson, story, topic check and Script lab button. The browser’s text-to-speech voice is never selected. English teaching prompts, English meanings and Hindi expressions use [Supertonic 3](https://huggingface.co/Supertone/supertonic-3), preset F1. See SUPERTONIC-LICENSE. Tamil and Bengali examples and Hindi script drills use Sulabh Katiyar’s Indic Tiny TTS models. See [voice credits](VOICES.md) for licences and generation notes. The paid live voice remains separate.

The learner’s last card, unfinished quiz and guided turn are stored on this browser for this language. Use Resume to return. Guided Restart is in voice settings. Live practice remembers the most recent matching course phrase detected in Miso’s caption on this browser. A new call starts a new conversation. No raw voice or call transcript is persisted by the app. A temporary phone link changes the storage origin. Export completed progress before changing addresses. Mid-exercise checkpoints stay on the original origin.

On supported Macs the launcher builds src/listen.cpp against Homebrew whisper.cpp and ggml. It warms a private child process, sends one PCM clip at a time through standard input and disables decoder context between requests. The existing command-line recognizer handles startup and failures. The model and compiled helper stay outside the site.

The 3D Miso is built from original geometry in src/miso.js using Three.js (THREE-LICENSE). Tap the character to wave. Head movement follows pointer position and audio amplitude drives the mouth. A 2D character remains available on devices without WebGL2. To rebuild the browser bundle run `npm ci` and `npm run build:avatar`. The prebuilt bundle is included.

## Development

The interface uses plain JS, HTML and CSS. Course rows and scenario answer indices live in course.js. The Mac and private voice servers share an asset allowlist. Keep secrets outside this directory. Fredoka, Plus Jakarta Sans, Nunito and Lucide retain their included licenses. The application license is in LICENSE.

See [release and test instructions](RELEASE.md) for simulated browser checks, physical-device acceptance and launch requirements. This is a private pilot.

Run `node content-check.cjs` to check every phrase breakdown, reading and audio reference. Run the Chrome tests in RELEASE.md for interaction and simulated calls.

## Public demo

[Open Boli](https://src-bhavesh.github.io/Boli/). GitHub Pages runs the recorded lessons and local practice. The public demo includes Gemini Live voice. To publish a clean checkout of main, run `node publish.mjs` from the repository root. Pages serves the root of gh-pages.
