# Miso on a phone

The GitHub Pages app connects to a dedicated Supabase Edge Function in Mumbai. Once paired, it works with the Mac switched off. A browser still needs an internet connection and microphone permission.

1. Scan the private Boli QR with the phone camera. Alternatively open the site, choose **Free talk**, and paste the private device pass. The pass is a credential. Keep it and the QR out of Git, tickets and screenshots. Use a trusted browser. The QR uses a URL fragment that the app removes before navigating.
2. Choose a language, tap **Start live lesson**, and allow microphone access. Ask Miso to slow down, give an example or correct your last sentence. End with **End call**. Switching away also ends the session.
3. On a paired browser, **Speak** opens free conversation. **Words → Topics** offers role-play. To forget the pass, open voice settings and select **Unpair this browser**. This clears only that browser. To invalidate copies, rotate the pass hash in Vault.

## Key management

The current Google key is stored as GEMINI_API_KEY in [Supabase Vault](https://supabase.com/dashboard/project/vspvxytmvxxskhzpxukt/integrations/vault/secrets). Replace its value there when rotating. If you set GEMINI_API_KEY under [Edge Function Secrets](https://supabase.com/dashboard/project/vspvxytmvxxskhzpxukt/functions/secrets), that value takes priority. Delete old values from both places and revoke old keys in [Google AI Studio](https://aistudio.google.com/api-keys). Never enter a Google key on the public site.

BOLI_PAIR_HASH in Vault is the lowercase SHA-256 hex digest of a random 32-character lowercase hex pass, without a newline. Generate a new pass locally, store its digest in Vault, then enter the pass in Free talk on each phone. Do not distribute the pass publicly. The app uses the browser’s local storage, shared with other pages at the same origin. For a broader release use a dedicated domain and individual accounts.

## Deployment and limits

The Edge Function source is in supabase/functions/miso-live/index.ts. The function authenticates the device pass itself with platform JWT verification disabled. Boli imposes no daily call count or call duration limit on hosted Gemini sessions. Google quotas, billing and service availability still apply. Keep the browser in the foreground. Use End call to stop microphone access. There is no spending cap in Boli.

Miso uses [Gemini session resumption and context compression](https://ai.google.dev/gemini-api/docs/live-session) and [single-use credentials](https://ai.google.dev/gemini-api/docs/ephemeral-tokens). The browser requests a fresh token when reconnecting, keeps the latest resumption handle in memory for this call only and buffers up to four seconds of microphone audio during a handoff. Older context can be lost and recovery may fail after a network outage. Audio goes directly to Google. The optional OpenAI Mac server has separate limits.
