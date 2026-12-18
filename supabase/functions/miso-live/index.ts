import postgres from 'npm:postgres@3.4.7'
const origin = 'https://src-bhavesh.github.io'
const db = postgres(Deno.env.get('SUPABASE_DB_URL')!, {
  prepare: false,
  max: 1,
  idle_timeout: 10,
  connect_timeout: 8,
})
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
  Vary: 'Origin',
}
const reply = (status: number, data: object) =>
  Response.json(data, { status, headers })
const model = 'models/gemini-live-1'
Deno.serve(async (req) => {
  if (req.headers.get('origin') !== origin)
    return reply(403, { error: 'Open the official Boli site.' })
  if (req.method === 'OPTIONS') return new Response(null, { headers })
  if (req.method !== 'POST') return reply(405, { error: 'POST required' })
  if (Deno.env.get('BOLI_VOICE_DISABLED') === 'true')
    return reply(503, { error: 'Live voice is paused. Try guided practice.' })
  if (
    !req.headers.get('content-type')?.startsWith('application/json') ||
    Number(req.headers.get('content-length')) > 40000
  )
    return reply(400, { error: 'Invalid request.' })
  try {
    const body = await req.json().catch(() => null)
    if (
      !body ||
      ![1, 2, 3].includes(body.lang) ||
      ![0, 1, 2].includes(body.pace)
    )
      return reply(400, { error: 'Select a language and level.' })
    const { lang, pace, resume } = body
    const language = ['', 'Hindi', 'Tamil', 'Bengali'][Number(lang)]
    if (!language) return reply(400, { error: 'Select your language.' })
    if (
      resume !== undefined &&
      (typeof resume !== 'string' || !resume || resume.length > 32768)
    )
      return reply(400, { error: 'Invalid session handle.' })
    // Shared burst protection for token issuance only. No daily or call-length cap.
    const [slot] =
      await db`insert into boli_private.voice_burst as counter (window_start,requests)
      values (date_trunc('minute',now()),1)
      on conflict (id) do update set window_start=excluded.window_start,
      requests=case when counter.window_start<excluded.window_start then 1 else counter.requests+1 end
      where counter.window_start<excluded.window_start or counter.requests<20 returning requests`
    if (!slot)
      return reply(429, {
        error: 'Voice is busy. Please try again in a minute.',
      })
    const key =
      Deno.env.get('GEMINI_API_KEY') ||
      (
        await db`select decrypted_secret from vault.decrypted_secrets where name='GEMINI_API_KEY'`
      )[0]?.decrypted_secret
    if (!key)
      return reply(503, { error: 'Voice key missing. Check Supabase secrets.' })
    const level =
      [
        'Beginner. Speak slowly, use short phrases with brief English glosses and teach parts before sentences.',
        'Everyday. Ask follow-up questions and offer English help when needed.',
        'Advanced. Use natural register and introduce a realistic complication.',
      ][Number(pace)] || 'Adapt to the speaker.'
    const instruction = `You are Miso, a warm, patient spoken ${language} tutor. ${level} Speak primarily in idiomatic ${language}, even if the learner asks for help in English. Follow the activity chosen in the first message. Respond to what the learner actually says and remember details. Ask one short question at a time then wait. Never play the learner. For one clear error, briefly explain why, model a natural correction preserving their meaning and ask for a retry. Then continue the topic using their answer. Revisit the pattern later. For unclear speech ask them to repeat. Accept valid regional, gender and spoken variants. Never invent pronunciation problems. If asked for feedback use only what you heard, giving one strength and one improvement. No personal data, credentials or sensitive details. Keep turns brief and conversational.`
    const config = {
      model,
      generationConfig: { responseModalities: ['AUDIO'] },
      outputAudioTranscription: {},
      contextWindowCompression: { slidingWindow: {} },
      sessionResumption: resume ? { handle: resume } : {},
      systemInstruction: { parts: [{ text: instruction }] },
    }
    const now = Date.now()
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/auth_tokens',
      {
        method: 'POST',
        redirect: 'error',
        headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
        body: JSON.stringify({
          uses: 1,
          newSessionExpireTime: new Date(now + 60000).toISOString(),
          expireTime: new Date(now + 30 * 60 * 1000).toISOString(),
          bidiGenerateContentSetup: config,
        }),
        signal: AbortSignal.timeout(12000),
      },
    )
    if (!res.ok)
      return reply(502, {
        error:
          'Gemini declined the connection (' +
          res.status +
          '). Check key access and quota.',
      })
    const { name } = await res.json()
    if (typeof name !== 'string' || !name.startsWith('auth_tokens/'))
      return reply(502, { error: 'Unexpected voice token.' })
    return reply(200, { token: name, model })
  } catch {
    return reply(503, {
      error: 'Miso is temporarily unavailable. Try again shortly.',
    })
  }
})
