const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const { spawn } = require('node:child_process')
const path = require('node:path')
;(async () => {
  const server = spawn(process.execPath, [path.join(__dirname, 'voice.mjs')], {
    env: { ...process.env, OPENAI_API_KEY: 'test-only' },
  })
  let b
  try {
    await Promise.race([
      require('node:events').once(server.stdout, 'data'),
      require('node:events')
        .once(server, 'exit')
        .then(() => {
          throw Error('Stop the voice server before testing')
        }),
    ])
    b = await chromium.launch({
      channel: 'chrome',
      args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
    })
    const p = await b.newPage({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })
    p.setDefaultTimeout(7000)
    const base = 'http://127.0.0.1:8744/pet.html'
    const problems = []
    p.on('pageerror', (e) => problems.push(e.message))
    await p.addInitScript(() => {
      window.SpeechRecognition = class {
        start() {
          window.testRecognition = this
        }
        abort() {
          this.aborted = true
        }
      }
    })
    await p.goto(base + '?guided=1&lang=1')
    await p.click('#call')
    await p.waitForFunction(() => window.testRecognition !== undefined, {}, { timeout: 12000 })
    assert.equal(await p.innerText('#term'), 'नमस्ते')
    assert.equal(await p.locator('form,input,textarea').count(), 0)
    assert.equal(
      await p.evaluate(() => audio.currentTime > 0.4 && audio.src.endsWith('/after.mp3')),
      true,
    )
    await p.evaluate(() => testRecognition.onresult({ results: [[{ transcript: 'नमस्ते' }]] }))
    await p.waitForFunction(() => step === 1)
    await p.click('#call')
    await p.reload()
    assert.equal(await p.innerText('#term'), 'धन्यवाद')
    assert.equal(await p.evaluate(() => score), 1)
    await p.evaluate(() => localStorage.clear())
    console.log('Real Hindi example playback and automatic listening passed with simulated input')
    for (let i = 1; i <= 3; i++)
      for (let t = -1; t < 30; t++) {
        await p.goto(base + '?guided=1&lang=' + i + ('&topic=' + t))
        await p.evaluate(async () => {
          sequence = async () => true
          play = async () => {}
          for (let n = 0; n < rows.length; n++) {
            listen()
            if (n === 0) {
              testRecognition.onresult({ results: [[{ transcript: 'incorrect' }]] })
              await new Promise((r) => setTimeout(r, 0))
              if (tries !== 1 || step !== 0) throw Error('Retry failed')
              clearTimeout(answerTimer)
              listen()
            }
            testRecognition.onresult({ results: [[{ transcript: rows[n][l] }]] })
            await new Promise((r) => setTimeout(r, 0))
            clearTimeout(answerTimer)
          }
          if (score !== rows.length || phase !== 'done') throw Error('Coach did not advance')
        })
      }
    console.log('93 guided lesson state checks passed')
    await p.goto(base + '?lang=1')
    await p.route('**/call', async (r) => {
      const sdp = await p.evaluate(async (offer) => {
        window.rtc = new RTCPeerConnection()
        rtc.ondatachannel = (e) => {
          e.channel.onmessage = (msg) => {
            ;(window.received ??= []).push(JSON.parse(msg.data))
            e.channel.send(
              JSON.stringify({
                type: 'response.output_audio_transcript.done',
                transcript: 'Hello from mock',
              }),
            )
          }
        }
        await rtc.setRemoteDescription({ type: 'offer', sdp: offer })
        await rtc.setLocalDescription(await rtc.createAnswer())
        await new Promise((r) => setTimeout(r, 500))
        return rtc.localDescription.sdp
      }, r.request().postData())
      await r.fulfill({ body: sdp })
    })
    await p.click('#call')
    await p.waitForSelector('#state:has-text("Hello from mock")')
    await p.click('#replay')
    await p.waitForFunction(() =>
      window.received.some((x) => x.item?.content[0]?.text.includes('last spoken answer')),
    )
    await p.click('#call')
    assert.equal(
      await p.evaluate(() => stream.getTracks().every((t) => t.readyState === 'ended')),
      true,
    )
    await p.goto(base + '?lang=3&scene=23')
    const request = p.waitForRequest('**/call')
    await p.click('#call')
    assert.equal((await request).headers()['x-scene'], '23')
    await p.waitForSelector('#state:has-text("Hello from mock")')
    await p.click('#call')
    await p.goto(base + '?lang=2&pack=31&mission=1')
    const role = p.waitForRequest('**/call')
    await p.click('#call')
    const headers = (await role).headers()
    assert.equal(headers['x-workshop'], '31')
    assert.equal(headers['x-mission'], '1')
    await p.waitForSelector('#state:has-text("Hello from mock")')
    await p.click('#call')
    assert.deepEqual(problems, [])
    console.log('Simulated call, captions and microphone shutdown passed')
  } finally {
    server.kill()
    await b?.close()
  }
})()
