// Run locally with port 8744 free. All upstream calls are intercepted in this process.
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { createHash } from 'node:crypto'
import { request } from 'node:http'
import assert from 'node:assert/strict'
import { once } from 'node:events'
const dir = await mkdtemp(join(tmpdir(), 'boli-check-'))
const origin = 'https://boli.example'
Object.assign(process.env, {
  BOLI_PHONE: '0',
  BOLI_ORIGIN: origin,
  BOLI_DATA: dir,
  OPENAI_API_KEY: 'fake',
  BOLI_MEMBERS: JSON.stringify({ test: createHash('sha256').update('demo').digest('hex') }),
})
let starts = 0,
  ends = 0
globalThis.fetch = async (url, options) => {
  assert.equal(options.headers.Authorization, 'Bearer fake')
  if (url.endsWith('/hangup')) {
    ends++
    return new Response('ok')
  }
  const plan = JSON.parse(options.body.get('session')).instructions
  if (!starts) assert.match(plan, /Defending a proposal/)
  if (starts === 1) assert.match(plan, /Free conversation/)
  if (starts === 2) assert.match(plan, /Mediat[e] between two clubs/)
  assert.match(plan, /one useful correction/i)
  starts++
  return new Response('v=0', { headers: { Location: '/v1/realtime/calls/rtc_' + starts } })
}
let cookie = ''
function send(path, body = '', headers = {}) {
  return new Promise((resolve, reject) => {
    const req = request(
      {
        hostname: '127.0.0.1',
        port: 8744,
        path,
        method: body ? 'POST' : 'GET',
        headers: {
          host: 'boli.example',
          origin,
          cookie,
          'content-type': 'application/sdp',
          'x-course': '1',
          ...headers,
        },
      },
      (res) => {
        res.resume()
        res.on('end', () => resolve(res))
      },
    )
    req.on('error', reject)
    req.end(body)
  })
}
const { server } = await import('./voice.mjs')
try {
  if (!server.listening) await once(server, 'listening')
  assert.equal((await send('/call', 'v=0')).statusCode, 401)
  assert.equal((await send('/pair', 'code=bad')).statusCode, 401)
  const login = await send('/pair', 'code=demo')
  assert.equal(login.statusCode, 303)
  cookie = login.headers['set-cookie'][0].split(';')[0]
  assert.equal((await send('/voice.mjs')).statusCode, 404)
  assert.equal(
    (await send('/call', 'v=0', { origin: 'https://untrusted.example' })).statusCode,
    403,
  )
  const now = Date.now()
  let step = 0
  Date.now = () => now + step
  for (let n = 0; n < 5; n++) {
    assert.equal(
      (
        await send(
          '/call',
          'v=0',
          n === 1
            ? { 'x-chat': 'open' }
            : n === 2
              ? { 'x-workshop': '31', 'x-mission': '1' }
              : n
                ? {}
                : { 'x-scene': '23', 'x-topic': '-2' },
        )
      ).statusCode,
      200,
    )
    step += 6000
    assert.equal((await send('/call', 'v=0')).statusCode, 429)
    await send('/end', 'end')
  }
  assert.equal((await send('/call', 'v=0')).statusCode, 429)
  assert.equal(starts, 5)
  assert.equal(ends, 5)
  step += 3601000
  assert.equal((await send('/call', 'v=0')).statusCode, 401)
  console.log('Access, origin, expiry, single-call, daily quota and hangup checks passed')
} finally {
  server.close()
  await rm(dir, { recursive: true, force: true })
}
