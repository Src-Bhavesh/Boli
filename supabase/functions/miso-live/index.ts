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
  'Access-Control-Allow-Headers': 'content-type,x-boli-pass',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
  Vary: 'Origin',
}
const reply = (status: number, data: object) =>
  Response.json(data, { status, headers })
const model = 'models/gemini-live-1'
const digest = async (s: string) =>
  Array.from(
    new Uint8Array(
      await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)),
    ),
  )
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')
Deno.serve(async (req) => {
  if (req.headers.get('origin') !== origin)
    return reply(403, { error: 'Open the official Boli site.' })
  if (req.method === 'OPTIONS') return new Response(null, { headers })
  if (req.method !== 'POST') return reply(405, { error: 'POST required' })
  const pass = req.headers.get('x-boli-pass') || ''
  const denied = () =>
    reply(401, { error: 'Pair this device with your private Boli pass.' })
  if (!/^[a-f0-9]{32}$/.test(pass)) return denied()
  try {
    const hash = await digest(pass)
    const [match] =
      await db`select 1 from vault.decrypted_secrets where name='BOLI_PAIR_HASH' and decrypted_secret=${hash}`
    if (!match) return denied()
    const { lang, check, pace } = await req.json()
    if (check === true) return reply(200, { paired: true })
    const language = ['', 'Hindi', 'Tamil', 'Bengali'][Number(lang)]
    if (!language) return reply(400, { error: 'Select your language.' })
    const [allowed] =
      await db`insert into boli_private.calls as c values ((now() at time zone 'Asia/Kolkata')::date,1,now()) on conflict(day) do update set starts=c.starts+1,last_call=now() where c.starts<10 and c.last_call<now()-interval '15 seconds' returning starts`
    if (!allowed)
      return reply(429, {
        error:
          'Wait 15 seconds between calls. Limit of 10 starts per India calendar day.',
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
          expireTime: new Date(now + 300000).toISOString(),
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
