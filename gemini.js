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
  let handle,
    ready = false,
    retry,
    refresh,
    wake,
    attempts = 0,
    stable
  const backlog = []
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
      clearTimeout(retry)
      clearTimeout(refresh)
      clearTimeout(stable)
      wake?.release().catch(() => {})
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
    if (navigator.wakeLock)
      navigator.wakeLock
        .request('screen')
        .then((lock) => {
          if (active()) wake = lock
          else lock.release().catch(() => {})
        })
        .catch(() => {})
    function reconnect(delay = 250) {
      if (!active() || !handle)
        return finish('Gemini disconnected. Please reconnect.')
      if (++attempts > 3)
        return finish('Unable to resume. Check your connection and try again.')
      clearTimeout(timer)
      clearTimeout(stable)
      clearTimeout(refresh)
      ready = false
      const old = ws
      ws = null
      if (old && old.readyState < 2) old.close()
      state('Reconnecting to Miso…')
      timer = setTimeout(
        () => finish('Unable to resume. Microphone off.'),
        30000,
      )
      retry = setTimeout(
        () =>
          connect(handle).catch((e) => {
            if (active() && attempts < 3 && e.name === 'TypeError')
              reconnect(1500)
            else finish(e.message || 'Could not resume the call.')
          }),
        delay,
      )
    }
    async function connect(resume) {
      const { token, model } = await voiceToken(
        phonePass(),
        { lang: l, pace, resume },
        abort.signal,
      )
      if (!active()) return
      const socket = (ws = new WebSocket(
        'wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContentConstrained?access_token=' +
          encodeURIComponent(token),
      ))
      socket.binaryType = 'arraybuffer'
      socket.onopen = () => {
        if (ws === socket) send({ setup: { model } })
      }
      socket.onclose = (e) => {
        if (!active() || ws !== socket) return
        if (
          handle &&
          [1000, 1001, 1005, 1006, 1011, 1012, 1013].includes(e.code)
        )
          reconnect(500 * (attempts + 1))
        else finish('Gemini disconnected. Check your network and quota.')
      }
      socket.onmessage = receive
    }
    let lastSpeech = 0,
      transcript = ''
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
    function receive(e) {
      if (!active() || e.target !== ws) return
      try {
        const msg = JSON.parse(
          typeof e.data === 'string'
            ? e.data
            : new TextDecoder().decode(e.data),
        )
        if (msg.error) return finish('Voice session interrupted. Try again.')
        const update = msg.sessionResumptionUpdate
        if (update?.resumable && update.newHandle) handle = update.newHandle
        if (msg.goAway) {
          // Reconnect at a quiet point before Google recycles this socket.
          const seconds = parseFloat(msg.goAway.timeLeft)
          const deadline =
            Date.now() +
            Math.max(0, (Number.isFinite(seconds) ? seconds : 5) * 1000 - 1800)
          clearTimeout(refresh)
          const check = () => {
            if (!active() || e.target !== ws) return
            if (
              handle &&
              ((!playing.size &&
                !transcript &&
                Date.now() - lastSpeech > 900) ||
                Date.now() >= deadline)
            )
              reconnect(50)
            else if (Date.now() < deadline) refresh = setTimeout(check, 200)
          }
          check()
          return
        }
        if (msg.setupComplete) {
          clearTimeout(timer)
          ready = true
          stable = setTimeout(() => {
            attempts = 0
          }, 15000)
          if (started) {
            for (const packet of backlog.splice(0)) send(packet)
            if (!playing.size) pose('listen', 'Listening')
            state('Reconnected. Keep speaking.')
            return
          }
          started = true
          follow(meter)
          node.port.onmessage = ({ data }) => {
            if (!active()) return
            const samples = new Int16Array(data)
            if (samples.some((v) => Math.abs(v) > 1000)) lastSpeech = Date.now()
            const packet = {
              realtimeInput: {
                audio: {
                  data: btoa(String.fromCharCode(...new Uint8Array(data))),
                  mimeType: 'audio/pcm;rate=16000',
                },
              },
            }
            if (!ready) {
              if (backlog.length >= 100) backlog.shift()
              backlog.push(packet)
            } else if (ws.bufferedAmount <= 64000) send(packet)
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
              if (!ready) return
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
    await connect()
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
