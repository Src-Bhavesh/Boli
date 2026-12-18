# Talk with Miso on your phone

**Hosted Gemini voice** · [Talk with Miso](https://src-bhavesh.github.io/Boli/index.html#speak) · Choose a language, tap **Start live lesson** and allow microphone access. No account or code is required. [Hosting notes](GEMINI.md). The Mac launcher instructions below are for the optional OpenAI setup.

After pairing, **Speak** starts free conversation on the live server. For a specific situation choose **Words → Topics**, open a topic and tap **Speak with Miso**. Pick one of the three goals. Tap **Start live lesson**. Try saying “I want to practise a job interview. Correct my grammar and let me answer again.” After a reply, tap **Correct me** for focused feedback or **Slower** for a repeat. Before ending, ask Miso to summarise one improvement. The host limits calls to five minutes and five starts per user per day. Feedback can be mistaken.

For the new conversations, after pairing close the default speaking room and go to **Learn → Conversations**. Pick a scene, select **Take a role with Miso → Live role-play** and start the call. Rehearsal is scripted and does not use API credit.

1. On your Mac, open **Phone Test.command** in this folder. In Terminal you can also type `bash ` with a trailing space, drag that file in and press Return.
2. At **OpenAI API key (hidden, for this session only)** paste a [project API key](https://platform.openai.com/api-keys) and press Return. Nothing appears as you paste. The launcher also accepts OPENAI_API_KEY from your shell. The key stays on the Mac and is used to authenticate requests to OpenAI. Don't enter it into the phone, chat or source code.
3. Keep Terminal open and the Mac awake. Scan the QR in Preview with your phone camera or open the printed HTTPS link in Safari or Chrome. Only use the exact address from Terminal. If the QR helper cannot run, the address still works.
4. Enter the eight-digit pairing code from Terminal on your phone. It works once within ten minutes. Choose Hindi, Tamil or Bengali once. Tap **Start live lesson**, allow the microphone and wait for Miso. Try “Help me order a cup of tea. Say it slowly, then let me try.”
5. Tap **End call** before leaving. For a new address, save your lessons using **Progress → Save backup** for each language. Select the same language and **Restore backup** on the new address. This merges practice dates and preserves the higher lesson level.
6. Choose **Speak → Voice settings → Sign out**. Press Control-C on the Mac to stop sharing immediately. A new pairing needs a fresh launch. Sharing automatically stops after one hour.

To practise another situation, open **Learn**, pick a lesson and tap **Speak with Miso**. Miso uses the four expressions in that lesson. Ask for a slower example, a correction or a role-play. Live conversation does not award automatic completion credit.

## Troubleshooting

- The Mac needs Node 24 and cloudflared. The optional QR helper uses Apple command line tools. A firewall, VPN or an existing cloudflared configuration may interrupt quick tunnels. The printed address is temporary. Don't install it as a permanent home-screen app.
- Open the URL in a full browser. Allow microphone access in the site's permissions and check your phone's audio output. Avoid locking the screen during practice.
- API error 401 usually means an invalid key. Check project billing, usage and Realtime access for 403 or 429. A separate app message indicates the daily allowance. The host pays for API usage. Use a dedicated project and monitor actual charges. Call limits do not guarantee a maximum bill.
- The test launcher connects the Mac to Cloudflare for HTTPS pairing and signaling. Your phone sends live audio to OpenAI via WebRTC. This is an adult-only private pilot. Do not use personal or sensitive details. Review the [OpenAI data controls](https://platform.openai.com/docs/guides/your-data) and [Cloudflare Quick Tunnel guidance](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/) before testing.
- The alternative **Voice API.command** is Mac-only. **Start Boli.command** runs the separate local model. Neither creates a phone link.
