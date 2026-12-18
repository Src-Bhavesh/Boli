import teaching from './course.js'
import topics from './topics.js'
import scenes from './scenes.js'
import { createServer } from 'node:http'
import { readFile, mkdir, writeFile, rename } from 'node:fs/promises'
import { randomBytes, randomInt, createHash, timingSafeEqual } from 'node:crypto'
import { resolve } from 'node:path'
import { tunnel } from './tunnel.mjs'
const key = process.env.OPENAI_API_KEY?.trim()
if (!key) throw Error('Set OPENAI_API_KEY')
delete process.env.OPENAI_API_KEY
const phone = process.env.BOLI_PHONE === '1'
const hosted = !!process.env.BOLI_ORIGIN && !phone
const local = 'http://127.0.0.1:8744'
let remote = hosted ? process.env.BOLI_ORIGIN : null
if (hosted && (!remote.startsWith('https://') || new URL(remote).origin !== remote))
  throw Error('BOLI_ORIGIN must be an exact HTTPS origin')
const digest = (s) => createHash('sha256').update(s).digest()
const token = () => randomBytes(32).toString('hex')
const accounts = new Map(),
  sessions = new Map(),
  calls = new Map()
const stateDir = resolve(process.env.BOLI_DATA || '../.boli-private')
await mkdir(stateDir, { recursive: true, mode: 0o700 })
const usageFile = stateDir + '/usage.json'
let counts = {}
try {
  counts = JSON.parse(await readFile(usageFile, 'utf8'))
} catch (e) {
  if (e.code !== 'ENOENT') throw e
}
if (hosted) {
  for (const [user, hash] of Object.entries(JSON.parse(process.env.BOLI_MEMBERS || '{}'))) {
    if (!/^[a-z0-9-]{1,40}$/.test(user) || !/^[a-f0-9]{64}$/.test(hash))
      throw Error('Invalid BOLI_MEMBERS')
    accounts.set(user, Buffer.from(hash, 'hex'))
  }
  if (!accounts.size) throw Error('Set BOLI_MEMBERS to the private membership hash list')
}
const login = (
  message = '',
) => `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Pair with Miso</title>
<style>body{margin:12vh auto;padding:20px;max-width:400px;font:17px/1.5 system-ui;background:#f6f4ff;color:#282644}main{background:white;padding:28px;border-radius:26px}b{color:#5a40cf;font-size:28px}input,button{display:block;width:100%;font:inherit;margin:12px 0;padding:14px;box-sizing:border-box;border-radius:14px;border:2px solid #ddd8ff}button{background:#5a40cf;color:white;font-weight:800}small{color:#605a76}</style>
<main><b>boli</b><h1>Meet Miso</h1><p role="alert">${message}</p><form method="post" action="/pair"><label>${phone ? 'Enter the 8-digit code on your Mac' : 'Enter your private access code'}<input name="code" type="password" ${phone ? 'inputmode="numeric" maxlength="8" autocomplete="one-time-code"' : 'autocomplete="current-password"'} required></label><button>Continue</button></form><small>Never enter an API key here. Live voice sends microphone audio to OpenAI and uses the host’s credits. For adult testers only.</small></main></html>`
let stopTunnel,
  expires = 0,
  failures = [],
  next = 0,
  stopping = false,
  writing = false
const auth = { Authorization: 'Bearer ' + key }
const endpoint = 'https://api.openai.com/v1/realtime/calls'
async function hangup(user) {
  const call = calls.get(user)
  if (!call) return
  call.ended = true
  if (!call.id || call.closing) return
  call.closing = true
  clearTimeout(call.timer)
  for (let n = 0; n < 3; n++) {
    try {
      const r = await fetch(endpoint + '/' + call.id + '/hangup', {
        method: 'POST',
        headers: auth,
        signal: AbortSignal.timeout(4000),
      })
      if (r.ok || r.status === 404) {
        calls.delete(user)
        return
      }
    } catch {}
  }
  console.error('Could not confirm voice disconnect. Check OpenAI usage.')
  calls.delete(user)
}
async function body(req, max) {
  let text = ''
  for await (const part of req) {
    text += part
    if (text.length > max) throw Error('size')
  }
  return text
}
import { files } from './assets.mjs'
const server = createServer(async (req, res) => {
  const end = (status, text, type = 'text/plain') => {
    res.writeHead(status, { 'Content-Type': type })
    res.end(text)
  }
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('Referrer-Policy', 'same-origin')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Permissions-Policy', 'microphone=(self), camera=(), geolocation=()')
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; style-src 'self' 'unsafe-inline'; object-src 'none'; media-src 'self' blob:",
  )
  try {
    const external = remote && req.headers.host === new URL(remote).host
    if (!external && (hosted || phone || req.headers.host !== '127.0.0.1:8744'))
      return end(403, 'Invalid host')
    const origin = external ? remote : local
    const path = req.url.split('?')[0]
    const post = req.method === 'POST'
    if (post && req.headers.origin !== origin) return end(403, 'Invalid origin')
    const sid = req.headers.cookie?.match(/(?:^|; *)__Host-boli=([a-f0-9]{64})(?:;|$)/)?.[1]
    const session = sessions.get(sid)
    const user = external ? (session?.expires > Date.now() ? session.user : null) : 'desktop'
    if (external && post && path === '/pair') {
      failures = failures.filter((t) => Date.now() - t < 60000)
      if (failures.length >= 8)
        return end(429, login('Too many attempts. Wait one minute.'), 'text/html')
      const supplied = digest(new URLSearchParams(await body(req, 300)).get('code')?.trim() || '')
      const account = [...accounts].find(([, hash]) => timingSafeEqual(hash, supplied))?.[0]
      if (!account || (phone && Date.now() > expires)) {
        failures.push(Date.now())
        return end(
          401,
          login('Invalid or expired code. Restart Phone Test if needed.'),
          'text/html',
        )
      }
      if (phone) accounts.clear()
      for (const [id, s] of sessions)
        if (s.user === account || s.expires < Date.now()) sessions.delete(id)
      const id = token()
      sessions.set(id, { user: account, expires: Date.now() + 3600000 })
      res.setHeader(
        'Set-Cookie',
        '__Host-boli=' + id + '; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=3600',
      )
      res.setHeader('Location', '/index.html#speak')
      return end(303, '')
    }
    if (!user) {
      if (!post && ['/', '/pet.html', '/index.html'].includes(path))
        return end(401, login(), 'text/html')
      return end(401, 'Session expired. Reload and pair again.')
    }
    if (req.method === 'GET') {
      const file = path === '/' ? '/index.html' : path
      if (!Object.hasOwn(files, file)) return end(404, 'Not found')
      const data = await readFile(new URL('.' + file, import.meta.url))
      if (file === '/pet.html' || file === '/index.html')
        return end(
          200,
          data.toString().replace('<html lang="en">', '<html lang="en" data-live="yes">'),
          files[file],
        )
      return end(200, data, files[file])
    }
    if (!post) return end(405, 'Invalid request')
    if (path === '/logout') {
      sessions.delete(sid)
      res.setHeader(
        'Set-Cookie',
        '__Host-boli=; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=0',
      )
      await hangup(user)
      return end(200, 'Signed out.')
    }
    if (path === '/end') {
      await hangup(user)
      return end(200, 'Ended')
    }
    if (path !== '/call' || req.headers['content-type'] !== 'application/sdp')
      return end(403, 'Forbidden')
    const language = { 1: 'Hindi', 2: 'Tamil', 3: 'Bengali' }[req.headers['x-course']]
    if (typeof language !== 'string') return end(400, 'Choose a language')
    const offer = await body(req, 64000)
    if (!offer.startsWith('v=0')) return end(400, 'Invalid offer')
    if (stopping || writing || calls.has(user) || Date.now() < next)
      return end(429, 'A call is active or closing. Wait a few seconds.')
    const today = new Date().toISOString().slice(0, 10)
    if (counts.date !== today) counts = { date: today, total: 0, users: {} }
    if (counts.total >= 30 || (counts.users[user] || 0) >= 5)
      return end(429, 'Daily voice allowance used. Try guided practice.')
    next = Date.now() + 5000
    const call = {}
    calls.set(user, call)
    try {
      writing = true
      counts.total++
      counts.users[user] = (counts.users[user] || 0) + 1
      try {
        await writeFile(usageFile + '.tmp', JSON.stringify(counts), { mode: 0o600 })
        await rename(usageFile + '.tmp', usageFile)
      } finally {
        writing = false
      }
      const requested = Number(req.headers['x-topic'])
      const idNumber = teaching.course[requested] ? requested : 0
      const [topic, lesson] = teaching.course[idNumber]
      const [scene, targetIndex] = teaching.situations[idNumber]
      const examples = lesson.map((row) => row[0] + ' = ' + row[Number(req.headers['x-course'])])
      const requestedStart = Number(req.headers['x-start'])
      const start = Number.isInteger(requestedStart) && lesson[requestedStart] ? requestedStart : 0
      const strategy =
        [
          'Use short turns. Speak slowly. Give a brief English gloss for each new phrase. Offer two short sample replies when the learner hesitates.',
          'Stay in the target language unless asked for help. Ask follow-ups about reasons, past experiences and plans.',
          'Use natural conversational speed. Introduce a complication in the scenario. Ask the learner to defend a choice or propose a compromise. Ask for clarification if the meaning is unclear.',
        ][Number(req.headers['x-level'])] || 'Speak slowly.'
      const questions = {
        Hindi: ['क्या (kya)', 'कहाँ', 'कब', 'क्यों'],
        Tamil: ['என்ன (enna)', 'எங்கே', 'எப்போது', 'ஏன்'],
        Bengali: ['কী (ki)', 'কোথায়', 'কখন', 'কেন'],
      }
      const example = questions[language]
      const first = requested === -1
      const sceneId = Number(req.headers['x-scene'])
      const sceneData = scenes[sceneId]
      const unit = topics[Number(req.headers['x-workshop'])]
      const goals = unit?.missions[Number(req.headers['x-mission'])]
      const open = req.headers['x-chat'] === 'open'
      const target = Number(req.headers['x-course'])
      const plan = open
        ? 'Free conversation. Begin with a friendly short question about what the learner wants to talk about in ' +
          language +
          '. Accept any everyday topic and follow their lead, including changes of subject. No fixed drill or script. ' +
          strategy
        : unit && goals
          ? 'Act as the other person in a realistic conversation about ' +
            unit.title +
            '. The learner wants to ' +
            goals +
            '. Invent a plausible detail and start in character with one relevant question in ' +
            language +
            '. Adapt to their decisions and introduce one complication that depends on what they say. Work in a few of these words naturally: ' +
            unit.words[target].join(', ') +
            '. Coach this pattern if relevant: ' +
            unit.grammar[target].mark +
            ' — ' +
            unit.grammar[target].why +
            '. ' +
            strategy
          : sceneData
            ? roleInstructions(
                sceneData,
                language,
                Number(req.headers['x-course']),
                Number(req.headers['x-level']),
              )
            : first
              ? `Teach the question words ${example.join(', ')} one at a time. Start with a short example in context, explain what it means in English, say the first word clearly and ask the learner to say it. Do not give the other words yet.`
              : `Today's lesson is ${topic}. Begin with the current item ${examples[start]}. Do not restart earlier material. Remaining teaching notes, never read as a list: ${examples.slice(start).join('; ')}. Begin by setting up a relatable situation in one short sentence. Before each sentence, teach one short part at a time with its plain English meaning. Ask for a repeat and wait. Once the pieces are familiar, combine them, explain the word order in one sentence, then ask for the full expression. Then STOP. After their response, give specific brief feedback. Wait for a good attempt before advancing. Give a new mini-situation for each expression. After teaching the remaining expressions, ask: "${scene}" Do not give the answer, which is ${examples[targetIndex]}. Accept other natural replies, then recap one point to remember. ${strategy}`
      const session = {
        type: 'realtime',
        model: process.env.OPENAI_REALTIME_MODEL || 'gpt-realtime-2.1',
        audio: {
          input: {
            turn_detection: {
              type: 'semantic_vad',
              eagerness: 'auto',
              interrupt_response: true,
              create_response: true,
            },
          },
          output: { voice: process.env.BOLI_VOICE || 'cedar' },
        },
        instructions: `You are Miso, a warm patient language teacher. Talk to one adult learner. Sound relaxed and conversational, with natural changes in pitch and small pauses. Use English for explanations when appropriate and idiomatic ${language} with native pronunciation for examples. Avoid lists, canned praise and long speeches. ${plan} In a conversation always respond to the learner’s actual meaning first. Carry a specific detail from their last answer into the next turn. For a clear error, choose ONE useful correction: repeat only the short fragment you heard, model the corrected version preserving their meaning, give a brief reason in plain English, ask for a natural retry, then WAIT. On retry acknowledge what changed and resume the interrupted topic. Revisit that pattern later with a different prompt. If uncertain ask for clarification. Never invent a mistake or force your wording on a valid alternative. Accept regional variation, gender and appropriate spoken forms, including colloquial Tamil. For code switching supply a natural phrase for the missing part. On request for feedback give one real example from this call and a small practice task. Never ask for credentials, personal data or real account details. Never simulate the learner. One prompt per turn. If you hear a specific sound error, explain one small correction in plain English, model the sound, and invite another attempt. If unclear ask to hear it again. Do not claim to hear details you cannot distinguish. Never score an accent. If the learner wants to chat, adapt to their interests. Avoid personal questions. For clinic language never diagnose.`,
      }
      const data = new FormData()
      data.set('sdp', offer)
      data.set('session', JSON.stringify(session))
      const response = await fetch('https://api.openai.com/v1/realtime/calls', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + key },
        body: data,
        signal: AbortSignal.timeout(20000),
      })
      if (!response.ok)
        return end(
          502,
          'Voice API returned ' + response.status + '. Check key, billing and model access.',
        )
      const id = response.headers
        .get('location')
        ?.match(/\/calls\/([a-zA-Z0-9_-]+)\/?(?:\?.*)?$/)?.[1]
      if (!id) return end(502, 'Missing call ID. Session was not connected.')
      call.id = id
      call.timer = setTimeout(() => hangup(user), 300000)
      const answer = await response.text()
      if (call.ended || res.destroyed || stopping) {
        await hangup(user)
        return end(409, 'Call cancelled')
      }
      end(200, answer, 'application/sdp')
    } finally {
      if (!call.id) calls.delete(user)
    }
  } catch (e) {
    if (!res.headersSent)
      end(
        e.message === 'size' ? 413 : 502,
        'Unable to start voice. Check the connection and server.',
      )
  }
})
async function stop() {
  if (stopping) return
  stopping = true
  stopTunnel?.()
  server.close()
  await Promise.all([...calls.keys()].map(hangup))
}
process.on('SIGINT', stop)
process.on('SIGTERM', stop)
server.listen(8744, '127.0.0.1', () => {
  if (!phone)
    return console.log(
      'Open ' + (remote || local) + '/index.html#conversations • Control-C stops the server',
    )
  console.log('Creating a temporary HTTPS link…')
  stopTunnel = tunnel(
    local,
    (url) => {
      remote = url
      const code = String(randomInt(10000000, 100000000))
      accounts.set('phone', digest(code))
      expires = Date.now() + 600000
      console.log(
        'Scan the QR or open ' +
          url +
          '/pet.html\nPairing code: ' +
          code +
          ' (one use, expires in 10 minutes)\nLeave this window open. Sharing stops after 60 minutes or Control-C.',
      )
      setTimeout(stop, 3600000).unref()
    },
    stop,
  )
})
export { server }

function roleInstructions(s, language, l, pace) {
  const hints =
    [
      'For a beginner give a short English hint if needed. Ask one simple question, allow a brief reply, then model a natural alternative.',
      'Stay in the target language unless asked for help. Ask for a reason or clarification.',
      'Use natural conversational speed and register. Challenge a weak assumption, ask for evidence and require a revised response.',
    ][pace] || 'Adjust to their level.'
  return `Role-play ${s.title} in ${language}. You are the other person, never supply the learner’s lines. Learner goal: ${s.goal} Start immediately by saying only “${s.turns[0][l]}” and wait. React to what they actually say. These are reference phrases, never a script to read aloud: ${s.turns.map((r) => r[l]).join(' / ')}. Focus on ${s.focus}. Teaching note: ${s.notes[l]}. ${hints} After two exchanges, introduce a new constraint inspired by this challenge: ${s.challenge}. Let them solve it in their own words. Give a short recast for one important mistake and have them try again. After five learner turns or when asked to finish, recap with a specific strength, one correction and a fresh example. Never claim a proficiency score. Use fictional details.`
}
