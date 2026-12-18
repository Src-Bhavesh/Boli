// Exercise the hosted call path without credentials, a microphone or a billable session.
const vm = require('node:vm'),
  assert = require('node:assert/strict')
const { mock } = require('node:test')
const timers = mock.timers
timers.enable({ apis: ['setTimeout'] })
const mint = [],
  texts = []
let socket,
  closed = false
class WebSocket {
  readyState = 1
  constructor() {
    socket = this
  }
  send(s) {
    const t = JSON.parse(s).realtimeInput?.text
    if (t) texts.push(t)
  }
  receive(msg) {
    this.onmessage({ target: this, data: JSON.stringify(msg) })
  }
  close() {
    this.readyState = 3
  }
}
const stub = () => {}
const env = {
  WebSocket,
  AbortController,
  setTimeout,
  clearTimeout,
  document: { addEventListener: stub },
  navigator: {
    mediaDevices: {
      getUserMedia: async () => ({ getAudioTracks: () => [{}] }),
    },
  },
  AudioContext: class {
    resume() {}
    audioWorklet = { addModule: stub }
    createMediaStreamSource() {
      return { connect: stub, disconnect: stub }
    }
    createAnalyser() {
      return { connect: stub }
    }
    createGain() {
      return { gain: {}, connect: stub }
    }
  },
  AudioWorkletNode: class {
    port = {}
    connect(x) {
      return x
    }
    disconnect() {}
  },
  stage: { classList: { remove: stub }, style: { removeProperty: stub } },
  peer: null,
  stream: null,
  context: null,
  timer: null,
  freeChat: true,
  follow: stub,
  controls: stub,
  pose: stub,
  state: stub,
  endCall: () => {
    closed = true
  },
  $: () => ({ setAttribute: stub }),
  l: 1,
  pace: 0,
  phonePass: stub,
  voiceToken: async (_, options) => {
    mint.push(options)
    return { token: 'stub', model: 'stub' }
  },
}
vm.runInNewContext(require('fs').readFileSync('gemini.js', 'utf8'), env)
;(async () => {
  await env.callGemini()
  socket.receive({ setupComplete: {} })
  socket.receive({
    sessionResumptionUpdate: { resumable: true, newHandle: 'sample' },
  })
  timers.tick(61 * 60000)
  assert.equal(closed, false)
  socket.receive({ goAway: { timeLeft: '1s' } })
  timers.tick(100)
  await new Promise((resolve) => setImmediate(resolve))
  assert.equal(mint[1].resume, 'sample')
  socket.receive({ setupComplete: {} })
  assert.equal(texts.length, 1)
  env.peer.close()
  assert.equal(socket.readyState, 3)
  timers.reset()
  console.log('Simulated 61 minutes and handoff passed')
})()
