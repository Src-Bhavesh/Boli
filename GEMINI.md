# Public Gemini Live demo

[Open Miso](https://src-bhavesh.github.io/Boli/index.html#speak). Select Hindi, Tamil or Bengali, tap **Start live lesson** and allow microphone access. Try asking Miso to help order breakfast, then change the order. Tap **End call** when finished. Backgrounding the app also stops the call.

No account, pairing pass or personal API key is required. Audio goes to Google. Avoid sharing personal information. The site owner pays for usage.

## Hosting

Keep GEMINI_API_KEY in Supabase Vault or Edge Function secrets. Set BOLI_VOICE_DISABLED to true in Edge Function secrets to pause new calls. Deploy supabase/setup.sql before the miso-live function. Public token issuance uses an origin check, a fixed Gemini model and a shared burst limit of 20 token requests per minute. This is a public endpoint, and the origin check cannot authenticate a caller. Monitor usage during evaluation. There is no daily or per-call timer.

Miso uses [Gemini session resumption and context compression](https://ai.google.dev/gemini-api/docs/live-session) and [single-use credentials](https://ai.google.dev/gemini-api/docs/ephemeral-tokens). The browser requests a fresh token when reconnecting, keeps the latest resumption handle in memory for this call only and buffers up to four seconds of microphone audio during a handoff. Older context can be lost and recovery may fail after a network outage. Audio goes directly to Google. The optional OpenAI Mac server has separate limits.
