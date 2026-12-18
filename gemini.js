function warmup() {
  if (freeChat)
    return 'Start free conversation with one warm greeting and ask what I want to talk about.'
  if (pack)
    return (
      'Play the other person in this situation: ' +
      pack.missions[mission] +
      '. Start with one in-character question. Work in ' +
      pack.words[l].join(', ') +
      ' when appropriate. Practise ' +
      pack.focus +
      ' using ' +
      pack.grammar[l].mark +
      '.'
    )
  if (scene)
    return (
      'Role-play ' +
      scene.title +
      '. My goal: ' +
      scene.goal +
      ' Begin with ' +
      scene.turns[0][l] +
      ' then wait. Adapt to me. Later add this challenge: ' +
      scene.challenge
    )
  if (index === -1)
    return 'Teach me one question word at a time and let me try it in a sentence.'
  return (
    'Guide me through ' +
    topic +
    '. Begin with ' +
    source[liveStart][l] +
    '. Explain it in parts before asking me to say it. Then have a conversation involving ' +
    source.map((r) => r[l]).join(', ') +
    '.'
  )
}
async function callGemini() {
  const abort = new AbortController()
  let ws,
    mic,
    node,
    at = 0,
    started = false
  const playing = new Set()
  function interrupt() {
    for (const s of playing) {
      s.onended = null
      s.stop()
    }
    playing.clear()
    at = 0
  }
  const session = (peer = {
    close() {
      abort.abort()
      node?.disconnect()
      mic?.disconnect()
      interrupt()
      if (ws && ws.readyState < 2) ws.close()
      stage.classList.remove('liveAudio')
      stage.style.removeProperty('--jaw')
    },
  })
  const active = () => peer === session
  const finish = (msg) => {
    if (active()) endCall(msg)
  }
  const send = (payload) => {
    if (active() && ws?.readyState === 1) ws.send(JSON.stringify(payload))
  }
  controls('End call', 'phone-off')
  pose('thinking', 'Connecting')
  state('Connecting to Gemini Live…')
  timer = setTimeout(() => finish('Connection timed out. Try again.'), 30000)
  try {
    const ctx = (context = new AudioContext())
    await ctx.resume()
    if (!active()) return
    const input = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        channelCount: 1,
      },
    })
    if (!active()) {
      input.getTracks().forEach((t) => t.stop())
      return
    }
    stream = input
    input.getAudioTracks()[0].onended = () => finish('Microphone disconnected.')
    await ctx.audioWorklet.addModule('capture.js')
    if (!active()) return
    mic = ctx.createMediaStreamSource(input)
    node = new AudioWorkletNode(ctx, 'boli-capture')
    const meter = ctx.createAnalyser()
    meter.connect(ctx.destination)
    const mute = ctx.createGain()
    mute.gain.value = 0
    node.connect(mute).connect(ctx.destination)
    const { token, model } = await voiceToken(
      phonePass(),
      { lang: l, pace },
      abort.signal,
    )
    if (!active()) return
    ws = new WebSocket(
      'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=' +
        encodeURIComponent(token),
    )
    ws.binaryType = 'arraybuffer'
    ws.onopen = () => send({ setup: { model } })
    ws.onclose = (e) =>
      finish(
        e.code === 1000
          ? 'Call complete. Microphone off.'
          : 'Gemini disconnected. Check your network and quota.',
      )
    ws.onerror = () => finish('Could not connect to Gemini Live. Try again.')
    let transcript = ''
    function playPCM(part) {
      const raw = atob(part.data)
      const pcm = new Int16Array(
        Uint8Array.from(raw, (c) => c.charCodeAt(0)).buffer,
      )
      const rate = Number(part.mimeType.match(/rate=(\d+)/)?.[1]) || 24000
      const buf = ctx.createBuffer(1, pcm.length, rate)
      const float = buf.getChannelData(0)
      for (let i = 0; i < pcm.length; i++) float[i] = pcm[i] / 32768
      const out = ctx.createBufferSource()
      out.buffer = buf
      out.connect(meter)
      if (!playing.size) pose('talk', 'Miso is speaking')
      playing.add(out)
      out.onended = () => {
        playing.delete(out)
        if (active() && !playing.size) pose('listen', 'Your turn')
      }
      at = Math.max(at, ctx.currentTime + 0.035)
      out.start(at)
      at += buf.duration
    }
    ws.onmessage = (e) => {
      if (!active()) return
      try {
        const msg = JSON.parse(
          typeof e.data === 'string'
            ? e.data
            : new TextDecoder().decode(e.data),
        )
        if (msg.error) return finish('Voice session interrupted. Try again.')
        if (msg.setupComplete && !started) {
          started = true
          clearTimeout(timer)
          timer = setTimeout(
            () => finish('Five minutes complete. Microphone off.'),
            300000,
          )
          follow(meter)
          node.port.onmessage = ({ data }) => {
            if (!active() || ws.bufferedAmount > 64000) return
            send({
              realtimeInput: {
                audio: {
                  data: btoa(String.fromCharCode(...new Uint8Array(data))),
                  mimeType: 'audio/pcm;rate=16000',
                },
              },
            })
          }
          mic.connect(node)
          for (const [id, label, prompt] of [
            [
              'replay',
              'Correct me',
              'Give feedback on my last spoken answer and ask me to retry.',
            ],
            ['slow', 'Slower', 'Repeat more slowly in short chunks.'],
          ]) {
            const b = $(id)
            b.hidden = false
            b.setAttribute('aria-label', label)
            b.textContent = label
            b.onclick = () => {
              interrupt()
              send({ realtimeInput: { text: prompt } })
            }
          }
          state('Connected. Speak naturally.')
          send({ realtimeInput: { text: warmup() } })
        }
        const c = msg.serverContent
        if (!c) return
        if (c.interrupted) {
          interrupt()
          pose('listen', 'Listening')
          transcript = ''
          return
        }
        if (c.outputTranscription?.text) {
          transcript += c.outputTranscription.text
          $('state').textContent = transcript
          $('state').scrollTop = $('state').scrollHeight
        }
        for (const part of c.modelTurn?.parts || [])
          if (part.inlineData?.mimeType?.startsWith('audio/pcm'))
            playPCM(part.inlineData)
        if (c.turnComplete) transcript = ''
      } catch {
        finish('Unable to play this response. Please reconnect.')
      }
    }
  } catch (e) {
    finish(
      e.name === 'NotAllowedError'
        ? 'Allow microphone access in your browser and try again.'
        : e.message || 'Check your connection and microphone.',
    )
  }
}
document.addEventListener('visibilitychange', () => {
  if (geminiLive && document.hidden && peer)
    endCall('Paused in background. Microphone off.')
})
