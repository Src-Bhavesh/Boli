const $ = (id) => document.getElementById(id)
const query = new URLSearchParams(location.search)
function read(key) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}
const language = Number(read('boli-language')) || Number(query.get('lang'))
if (![1, 2, 3].includes(language)) location.replace('index.html#speak')
const l = [1, 2, 3].includes(language) ? language : 1,
  name = ['', 'Hindi', 'Tamil', 'Bengali'][l],
  code = ['', 'hi', 'ta', 'bn'][l] + '-IN'
const api = geminiLive || document.documentElement.dataset.live === 'yes'
const live = api && navigator.onLine && !query.has('guided')
const sceneId = query.has('scene') ? Number(query.get('scene')) : -1
const packId = Number(query.get('pack') ?? -1)
const pack = topics[packId]
const mission = [0, 1, 2].includes(+query.get('mission'))
  ? +query.get('mission')
  : 0
const freeChat = live && !pack && sceneId === -1 && !query.has('topic')
const scene = pack
  ? {
      title: pack.title,
      goal: live ? pack.missions[mission] : pack.focus,
      turns: [pack.question, pack.answer],
    }
  : freeChat
    ? { title: 'Talk with Miso', goal: 'What’s on your mind?', turns: [] }
    : scenes[sceneId]
const roomExit = pack
  ? 'index.html#pack-' + packId
  : freeChat
    ? 'index.html#conversations'
    : 'index.html#conversation-' + sceneId
const positionKey = 'boli-position-' + l
function position(key = positionKey) {
  try {
    const r = JSON.parse(read(key))
    return Number.isInteger(r?.index) &&
      course[r.index] &&
      Number.isInteger(r.step) &&
      r.step >= 0 &&
      r.step <= 4
      ? r
      : null
  } catch {
    return null
  }
}
function currentTopic() {
  if (position()) return position().index
  if (
    live &&
    read('boli-last-live-' + l) !== null &&
    course[+read('boli-last-live-' + l)]
  )
    return +read('boli-last-live-' + l)
  if (read('boli-next-' + l) !== null && course[+read('boli-next-' + l)])
    return +read('boli-next-' + l)
  try {
    const done = JSON.parse(read('boli-talk-' + l) || '[]')
    const completed = JSON.parse(read('boli-v1-' + l) || '{}').completed || []
    const next = course.findIndex(
      (_, i) => !done.includes(i) && !completed.includes(i),
    )
    return Math.max(0, next)
  } catch {
    return 0
  }
}
const index = scene
  ? -2
  : query.get('topic') === '-1'
    ? -1
    : query.has('topic') && course[Number(query.get('topic'))]
      ? Number(query.get('topic'))
      : currentTopic()
const topic = scene
  ? scene.title
  : index === -1
    ? 'Asking questions'
    : course[index][0]
const words = [
  ['What', 'क्या', 'என்ன', 'কী'],
  ['Where', 'कहाँ', 'எங்கே', 'কোথায়'],
  ['When', 'कब', 'எப்போது', 'কখন'],
  ['Why', 'क्यों', 'ஏன்', 'কেন'],
]
const roman = [
  [],
  ['Kya', 'Kahaan', 'Kab', 'Kyon'],
  ['Enna', 'Enge', 'Eppodhu', 'Yen'],
  ['Ki', 'Kothay', 'Kokhon', 'Keno'],
]
const source = scene ? scene.turns : index === -1 ? words : course[index][1]
const situation = scene ? null : index === -1 ? null : situations[index]
const rows = situation ? [...source, source[situation[1]]] : source
const romanStart = [
  [],
  ['Namaste', 'Dhanyavaad', 'Haan', 'Nahin'],
  ['Vanakkam', 'Nandri', 'Aam', 'Illai'],
  ['Nomoshkar', 'Dhonnobad', 'Hyan', 'Na'],
]
const isScene = () => step === 4 && situation
const slot = () => (isScene() ? situation[1] : step)
const pace = Number(
  query.get('level') ??
    (pack
      ? Math.min(2, Math.floor(packId / 8))
      : freeChat
        ? 1
        : scene
          ? Math.min(2, Math.floor(sceneId / 6))
          : 0),
)
const recognitionAPI =
  window.SpeechRecognition || window.webkitSpeechRecognition
const stage = document.querySelector('.stage')
const audio = new Audio()
audio.autoplay = true
audio.setAttribute('playsinline', '')
let context,
  frame,
  analyser,
  remote,
  peer,
  stream,
  timer,
  answerTimer,
  rec,
  recording,
  playback,
  step = 0,
  tries = 0,
  run = 0,
  phase = 'ready',
  score = 0
const resumeKey = positionKey + '-' + index
const saved = position(resumeKey)
const initial = Number(query.get('at'))
const liveKey = 'boli-live-' + l + '-' + index
let liveStart =
  query.has('at') && source[initial] ? initial : Number(read(liveKey)) || 0
if (!source[liveStart]) liveStart = 0
if (index >= 0 && !live) {
  step =
    query.has('at') && Number.isInteger(initial) && initial >= 0 && initial < 4
      ? initial
      : saved?.step || 0
  score = Math.min(step, Number(saved?.score) || 0)
  if (query.has('at')) {
    query.delete('at')
    history.replaceState(null, '', '?' + query)
  }
}
function remember(n = step) {
  if (live || index < 0) return
  try {
    if (n >= rows.length) {
      localStorage.removeItem(resumeKey)
      if (position()?.index === index) localStorage.removeItem(positionKey)
      localStorage.setItem(
        'boli-next-' + l,
        String(Math.min(course.length - 1, index + 1)),
      )
    } else {
      const value = JSON.stringify({ index, step: n, score })
      localStorage.setItem(positionKey, value)
      localStorage.setItem(resumeKey, value)
    }
  } catch {}
}
const mac =
  document.documentElement.dataset.local === 'yes' &&
  !!window.MediaRecorder &&
  !!window.AudioContext
let compare = !mac && !recognitionAPI,
  heard = false,
  clipEnd,
  wordTimer
const state = (t) => ($('state').textContent = t)
function pose(c, label) {
  stage.className = 'stage ' + c
  $('mode').textContent = label || 'Miso'
}
$('back').innerHTML = ico('x')
$('gear').innerHTML = ico('settings')
$('close').innerHTML = ico('x')
$('scene').innerHTML = sky
$('actor').innerHTML = '<img class="miso" src="miso.webp" alt="Miso">'
$('level').textContent =
  name + ' · ' + (live ? 'Live coaching' : 'Speak & repeat')
$('topic').textContent = topic
$('soundwave').innerHTML = Array.from(
  { length: 27 },
  (_, i) =>
    '<i style="--i:' +
    i +
    ';--h:' +
    (4 +
      Math.round(
        25 * Math.sin((i / 26) * Math.PI) * (0.4 + Math.abs(Math.cos(i * 8))),
      )) +
    'px"></i>',
).join('')
$('privacy').textContent = live
  ? 'AI voice · Microphone audio goes to ' +
    (geminiLive ? 'Google Gemini' : 'OpenAI') +
    (geminiLive
      ? '. API usage charges may apply.'
      : '. Paid call, up to 5 minutes.')
  : compare
    ? 'AI voice · Compare your own recording on this device.'
    : mac
      ? 'AI voice · Speech is checked on your Mac. Audio isn’t saved.'
      : 'AI voice · Your browser may send speech to its recognition service.'
function setting(text, fn) {
  const b = document.createElement('button')
  b.className = 'soft'
  b.textContent = text
  b.onclick = fn
  $('options').append(b)
}
if (!live)
  setting('Restart this lesson', () => {
    stop()
    step = score = tries = 0
    remember()
    if (scene) {
      round = 0
      bookmark()
    }
    $('settings').close()
    ready()
  })
if (live) {
  if (index >= 0)
    setting('Start this topic over', () => {
      localStorage.removeItem(liveKey)
      query.delete('at')
      location.search = query
    })
  for (const [i, style] of ['Starter', 'Conversation', 'Challenge'].entries())
    setting((pace === i ? '✓ ' : '') + style, () => {
      query.set('level', i)
      location.search = query
    })
  setting('Use guided practice', () => {
    query.set('guided', '1')
    location.search = query
  })
} else {
  if (api)
    setting('Use live coaching', () => {
      query.delete('guided')
      location.search = query
    })
  if (!scene && (recognitionAPI || mac))
    setting('Switch listening mode', () => {
      compare = !compare
      $('settings').close()
      if (phase === 'done') {
        location.reload()
        return
      }
      ready()
      $('privacy').textContent = compare
        ? 'AI voice · Your recording stays on this page.'
        : mac
          ? 'AI voice · Speech is checked on your Mac. Audio isn’t saved.'
          : 'AI voice · Your browser may send speech to its recognition service.'
    })
}
if (geminiLive)
  setting('Unpair this browser', () => {
    localStorage.removeItem(passKey)
    location.replace('index.html')
  })
else if (api && location.protocol === 'https:')
  setting('Sign out', async () => {
    await fetch('/logout', { method: 'POST' })
    location.replace('/index.html')
  })
$('detail').textContent = live
  ? 'Opening settings ends a call. Your speech goes to ' +
    (geminiLive ? 'Google Gemini' : 'OpenAI') +
    '. The app stores daily call counts, not recordings. For private adult testing.'
  : 'Guided mode compares recognised words or lets you listen back yourself. It cannot certify pronunciation. For live coaching, open Free talk to pair your browser.'
$('gear').onclick = () => {
  if (peer) endCall('Call ended.')
  else if (!live && phase !== 'done') {
    stop()
    ready()
  }
  $('settings').showModal()
}
$('close').onclick = () => $('settings').close()
function display() {
  const word = rows[step] || rows[0]
  $('example').classList.toggle('long', word[l].length > 13)
  $('term').textContent = word[l]
  $('term').lang = code
  $('meaning').textContent =
    (index === -1
      ? roman[l][step] + ' · '
      : readings[index * 4 + slot()][l - 1] + ' · ') + word[0]
  if (isScene()) {
    $('term').lang = 'en'
    $('term').textContent = 'Your turn'
    $('meaning').textContent = situation[0]
  }
  $('steps').innerHTML = rows
    .map(
      (_, i) =>
        '<span class="' +
        (i < step ? 'past' : i === step ? 'now' : '') +
        '"></span>',
    )
    .join('')
}
function controls(label, icon = 'mic') {
  $('call').innerHTML = ico(icon) + label
  $('replay').innerHTML = ico('rotate-ccw') + 'Replay'
  $('slow').innerHTML = ico('turtle') + 'Slower'
  $('replay').hidden = $('slow').hidden = live || phase === 'done'
  $('next').hidden = live || phase === 'done'
}
function ready() {
  if (scene) return roomReady()
  phase = 'ready'
  display()
  pose('', 'Miso is ready')
  state(
    live
      ? 'I’ll teach you one expression at a time. Listen, then repeat it.'
      : 'Listen first. Then say it back to Miso.',
  )
  controls(live ? 'Start live lesson' : step ? 'Resume' : 'Begin lesson')
  if (!live && step)
    state('Continue from expression ' + (step + 1) + ' of ' + rows.length + '.')
}
function graph() {
  if (!window.AudioContext || location.protocol === 'file:') return
  try {
    context ??= new AudioContext()
    context.resume().catch(() => {})
    if (!analyser) {
      analyser = context.createAnalyser()
      const source = context.createMediaElementSource(audio)
      source.connect(analyser)
      analyser.connect(context.destination)
    }
  } catch {}
}
function follow(meter) {
  if (!meter) return
  cancelAnimationFrame(frame)
  meter.fftSize = 512
  const samples = new Uint8Array(512)
  const draw = () => {
    meter.getByteTimeDomainData(samples)
    let power = 0
    for (const s of samples) power += (s - 128) ** 2
    const level = Math.sqrt(power / 512)
    stage.classList.toggle('liveAudio', level > 0.35)
    stage.style.setProperty('--jaw', Math.min(1.16, 0.15 + level / 14))
    frame = requestAnimationFrame(draw)
  }
  draw()
}
function stop() {
  run++
  clearTimeout(answerTimer)
  clearTimeout(wordTimer)
  const old = rec
  rec = null
  old?.abort()
  if (recording?.state === 'recording') recording.stop()
  stream?.getTracks().forEach((t) => t.stop())
  audio.pause()
  clipEnd?.()
  stage.style.removeProperty('--jaw')
  cancelAnimationFrame(frame)
  if (playback) {
    URL.revokeObjectURL(playback)
    playback = null
  }
}
function play(file, speed = 1) {
  return new Promise((resolve, reject) => {
    const end = (ok) => {
      audio.onended = audio.onerror = null
      clipEnd = null
      cancelAnimationFrame(frame)
      stage.classList.remove('liveAudio')
      if (ok) resolve()
      else reject(Error('Audio unavailable'))
    }
    clipEnd = () => end(true)
    audio.onended = () => end(true)
    audio.onerror = () => end(false)
    audio.src = file.startsWith('blob:') ? file : 'audio/' + file + '.mp3'
    audio.playbackRate = speed
    if (!file.startsWith('blob:')) follow(analyser)
    const handler = audio.onerror
    audio.play().catch(() => {
      if (audio.onerror === handler) end(false)
    })
  })
}
const details = () =>
  index >= 0 && !isScene() && rows[step] ? guide[index * 4 + step][l] : []
const warmed = new Set()
function warm(list) {
  if (live || location.protocol === 'file:') return
  for (const f of list) {
    if (!f || warmed.has(f)) continue
    warmed.add(f)
    fetch('audio/' + f + '.mp3', { cache: 'force-cache' })
      .then((r) => r.arrayBuffer())
      .catch(() => warmed.delete(f))
  }
}
function preload() {
  if (live || !rows[step]) return
  warm([
    isScene()
      ? 'scene' + index
      : index < 0
        ? 'question' + step
        : index === 0
          ? 'h' + step
          : 'en' + (index * 4 + step),
    clips[l][rows[step][l]],
    ['after', 'next', 'try', 'turn'][step],
    ...details()
      .slice(0, 2)
      .flatMap(([w, g]) => [clips[l][w], glossClips[g]]),
  ])
}
async function sequence(files, speed = 1) {
  const id = run
  for (const file of files) {
    if (id !== run) return false
    if (file === 'target') {
      await play(clips[l][rows[step][l]], speed)
      if (id !== run) return false
      await new Promise((resolve) => setTimeout(resolve, 120))
    } else await play(file)
  }
  return id === run
}
async function buildPhrase(id, parts) {
  const cue = 'en' + (index * 4 + step)
  const files = parts.flatMap(([w, g]) => [clips[l][w], glossClips[g]])
  warm([...files, cue, 'next'])
  state(guide[index * 4 + step][0])
  await play(cue)
  for (const [j, [word, meaning]] of parts.entries()) {
    if (id !== run) return false
    $('term').textContent = word
    $('meaning').textContent = meaning
    state(
      'Part ' + (j + 1) + ' of ' + parts.length + ' · Listen for the meaning.',
    )
    await play(clips[l][word], 0.92)
    if (id !== run) return false
    await play(glossClips[meaning])
  }
  if (id !== run) return false
  display()
  state('Now listen to the whole phrase.')
  return sequence(['target', 'next'], 0.93)
}
function fail(text) {
  stop()
  phase = 'blocked'
  pose('', 'Paused')
  state(text)
  controls('Try again')
  $('next').textContent = 'Continue without speaking'
}
async function teach(mode = 'teach') {
  stop()
  graph()
  remember()
  preload()
  display()
  const id = run
  phase = 'demo'
  controls('Pause', 'pause')
  pose('talk', 'Miso is speaking')
  $('next').textContent = isScene() ? 'Finish practice' : 'Skip phrase'
  if (isScene() && mode !== 'teach') {
    $('term').textContent = rows[step][l]
    $('term').lang = code
    $('meaning').textContent = rows[step][0]
  }

  state(
    mode === 'slow'
      ? 'Listen for each sound.'
      : 'Listen first. I’ll tell you when to speak.',
  )
  if (isScene() && mode === 'teach')
    state('Try to remember the phrase without a hint.')
  const files =
    mode === 'retry'
      ? [
          'revisit',
          ...(step === 0 && index === -1 && tries === 1 ? ['hint' + l] : []),
          'target',
          'try',
        ]
      : mode === 'slow'
        ? ['slow', 'target', 'turn']
        : mode === 'replay'
          ? ['target', 'try']
          : isScene()
            ? ['scene' + index]
            : index === -1
              ? [
                  'question' + step,
                  'target',
                  ['after', 'next', 'try', 'turn'][step],
                ]
              : index === 0
                ? ['h' + step, 'target', ['after', 'next', 'try', 'turn'][step]]
                : [
                    'en' + (index * 4 + step),
                    'target',
                    ['after', 'next', 'try', 'turn'][step],
                  ]
  try {
    if (details().length > 1 && mode === 'teach') {
      if (!(await buildPhrase(id, details()))) return
    } else if (
      !(await sequence(files, mode === 'slow' || mode === 'retry' ? 0.79 : 1))
    )
      return
    answerTimer = setTimeout(() => {
      if (id === run) listen()
    }, 130)
  } catch {
    if (id === run) fail('Audio unavailable. Check your connection and retry.')
  }
}
const normal = (s) =>
  s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\p{P}\p{Z}\u200c\u200d]/gu, '')
function matches(t) {
  const expected = [rows[step][l]]
  if (index >= 0) expected.push(readings[index * 4 + slot()][l - 1])
  // Whisper can transcribe a short isolated greeting with a retroflex stop.
  if (mac && l === 1 && index === 0 && slot() === 0) expected.push('नमस्टे')
  if (mac && l === 1 && index === 0 && slot() === 1) expected.push('तन्यवाद')
  if (index === -1)
    expected.push(
      roman[l][step],
      ...[
        [],
        [['kyaa'], ['kahan'], [], ['kyun', 'kyon', 'क्यूँ']],
        [[], ['yenge'], ['eppothu'], ['en']],
        [['কি'], ['কোথায়'], [], ['keno']],
      ][l][step],
    )
  return expected.some((x) => normal(x) === normal(t))
}
async function feedback(ok) {
  stop()
  const id = run
  if (!ok) {
    tries++
    if (tries < 3) return teach('retry')
    phase = 'retry'
    pose('thinking', 'Let’s try again')
    state('I’m still missing that word. Hear it slowly, or move on for now.')
    controls('Try again')
    return
  }
  score++
  remember(step + 1)
  phase = 'praise'
  pose('happy', 'Nice work!')
  controls('Continue', 'arrow-right')
  state('That matched!')
  stage.classList.add('talk')
  try {
    await play(
      isScene()
        ? 'ending'
        : step === 3
          ? situation
            ? 'bravo'
            : 'done'
          : ['great', 'nice', 'good'][(step + Math.max(0, index)) % 3],
    )
  } catch {}
  if (id === run) advance()
}
function advance() {
  stop()
  tries = 0
  step++
  remember()
  if (step < rows.length) return teach()
  phase = 'done'
  pose('happy', 'Practice complete')
  $('steps').innerHTML = '<span class="past"></span>'.repeat(rows.length)
  $('term').textContent = 'Well done!'
  $('meaning').textContent = compare
    ? 'Listen-back complete'
    : score + ' of ' + rows.length + ' replies recognised'
  state('Ready for your next lesson?')
  controls(
    index >= 0 && index < 29 ? 'Next lesson' : 'Back to lessons',
    'check',
  )
  try {
    if (index >= 0 && score === rows.length) {
      const done = new Set(JSON.parse(read('boli-talk-' + l) || '[]'))
      done.add(index)
      localStorage.setItem('boli-talk-' + l, JSON.stringify([...done]))
    }
  } catch {}
}
async function selfCheck(id) {
  try {
    const input = await navigator.mediaDevices.getUserMedia({ audio: true })
    if (run !== id) {
      input.getTracks().forEach((t) => t.stop())
      return
    }
    stream = input
    const chunks = [],
      r = (recording = new MediaRecorder(input))
    r.ondataavailable = (e) => chunks.push(e.data)
    r.onstop = async () => {
      input.getTracks().forEach((t) => t.stop())
      if (id !== run) return
      playback = URL.createObjectURL(new Blob(chunks, { type: r.mimeType }))
      phase = 'demo'
      pose('talk', 'Listen back')
      controls('Pause', 'pause')
      try {
        if (!(await sequence(['compare', 'target']))) return
        pose('listen', 'Your recording')
        await play(playback)
        if (id !== run) return
        phase = 'self'
        pose('', 'Your turn')
        controls('Try again')
        state('Compare the two sounds. Repeat or move on.')
        $('next').textContent = 'Next expression'
      } catch {
        if (id === run) fail('Recording could not play. Please try again.')
      }
    }
    r.start()
    state('Repeat the expression. Tap Stop when you finish.')
    controls('Stop', 'pause')
    answerTimer = setTimeout(() => {
      if (r.state === 'recording') r.stop()
    }, 6000)
  } catch {
    if (id === run) fail('Allow microphone access and try again.')
  }
}
async function macListen(id) {
  try {
    const input = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
    })
    if (id !== run) {
      input.getTracks().forEach((t) => t.stop())
      return
    }
    stream = input
    const samples = [],
      meter = context.createAnalyser(),
      mic = context.createMediaStreamSource(input)
    mic.connect(meter)
    meter.fftSize = 2048
    const data = new Float32Array(meter.fftSize)
    const r = (recording = new MediaRecorder(input))
    let start = performance.now(),
      last = 0,
      count = 0
    r.ondataavailable = (e) => samples.push(e.data)
    r.onstop = async () => {
      cancelAnimationFrame(frame)
      mic.disconnect()
      input.getTracks().forEach((t) => t.stop())
      if (run !== id) return
      if (!last)
        return fail('I didn’t hear a word. Try again when you’re ready.')
      pose('thinking', 'Thinking…')
      state('Checking what I heard…')
      phase = 'checking'
      controls('Pause', 'pause')
      try {
        const decoded = await context.decodeAudioData(
          await new Blob(samples).arrayBuffer(),
        )
        const offline = new OfflineAudioContext(
          1,
          Math.ceil(decoded.duration * 16000),
          16000,
        )
        const src = offline.createBufferSource()
        src.buffer = decoded
        src.connect(offline.destination)
        src.start()
        const wave = (await offline.startRendering()).getChannelData(0)
        if (run !== id) return
        const pcm = new Int16Array(wave.length + 9600)
        wave.forEach(
          (v, i) => (pcm[i] = Math.round(Math.max(-1, Math.min(1, v)) * 32767)),
        )
        const res = await fetch('/listen', {
          method: 'POST',
          headers: {
            'X-Language': code.slice(0, 2),
            'Content-Type': 'application/octet-stream',
          },
          body: pcm,
        })
        if (!res.ok) throw Error()
        const text = await res.text()
        if (id !== run) return
        if (text) feedback(matches(text))
        else
          fail(
            'I couldn’t make that out. Try again, a little closer to the microphone.',
          )
      } catch {
        if (id === run) {
          compare = true
          fail('Let’s try listening to your recording instead.')
        }
      }
    }
    r.start()
    state(
      isScene()
        ? 'Answer Miso in ' + name + '.'
        : 'Your turn. Say it out loud.',
    )
    controls('Stop', 'pause')
    const measure = () => {
      if (id !== run || r.state !== 'recording') return
      const now = performance.now()
      meter.getFloatTimeDomainData(data)
      const rms = Math.sqrt(data.reduce((s, x) => s + x * x, 0) / data.length)
      count = rms > 0.009 ? count + 1 : 0
      if (count >= 2) last = now
      if (
        (last && now - last > (rows[step][l].length > 18 ? 620 : 430)) ||
        now - start > 9000
      ) {
        r.stop()
        return
      }
      frame = requestAnimationFrame(measure)
    }
    measure()
  } catch {
    if (id === run) fail('Allow microphone access, then try again.')
  }
}

function listen() {
  const id = run
  phase = 'listen'
  pose('listen', 'Listening')
  state(
    isScene() ? 'Answer Miso in ' + name + '.' : 'Your turn. Say it out loud.',
  )
  controls('Pause', 'pause')
  if (compare) return selfCheck(id)
  if (mac) return macListen(id)
  const r = (rec = new recognitionAPI())
  r.lang = code
  r.continuous = false
  r.interimResults = false
  r.maxAlternatives = 4
  const valid = () => rec === r && id === run
  r.onresult = (e) => {
    if (valid())
      feedback(
        Array.from(e.results[e.resultIndex ?? 0]).some((x) =>
          matches(x.transcript),
        ),
      )
  }
  r.onerror = (e) => {
    if (!valid()) return
    if (
      ['network', 'service-not-allowed', 'language-not-supported'].includes(
        e.error,
      )
    ) {
      compare = true
      fail(
        'Speech recognition is unavailable. Try recording and comparing instead.',
      )
      return
    }
    fail(
      e.error === 'not-allowed'
        ? 'Allow the microphone in your browser, then try again.'
        : 'I couldn’t hear that. Try again when you’re ready.',
    )
  }
  r.onend = () => {
    if (valid()) fail('I didn’t catch that. Try again when you’re ready.')
  }
  try {
    r.start()
    answerTimer = setTimeout(() => {
      if (valid()) fail('Tap to try again.')
    }, 10000)
  } catch {
    fail('Check your microphone permissions.')
  }
}
$('slow').onclick = () => teach('slow')
$('replay').onclick = () => teach('replay')
$('next').onclick = advance
$('call').onclick = () => {
  if (live) return call()
  if (phase === 'done')
    return (location.href =
      index >= 0 && index < 29
        ? 'pet.html?lang=' +
          l +
          '&topic=' +
          (index + 1) +
          (api ? '&guided=1' : '')
        : 'index.html')
  if (phase === 'praise') return advance()
  if (phase === 'listen' && recording?.state === 'recording')
    return recording.stop()
  if (['listen', 'demo', 'praise', 'checking'].includes(phase)) {
    stop()
    phase = 'paused'
    pose('', 'Paused')
    state('Resume when you’re ready.')
    controls('Resume', 'play')
    return
  }
  teach(phase === 'paused' && !isScene() ? 'replay' : 'teach')
}
function endCall(text) {
  const pc = peer
  peer = null
  clearTimeout(timer)
  cancelAnimationFrame(frame)
  if (pc && !geminiLive)
    fetch('/end', { method: 'POST', keepalive: true }).catch(() => {})
  stream?.getTracks().forEach((t) => t.stop())
  pc?.close()
  if (remote) {
    remote.pause()
    remote.srcObject = null
  }
  context?.close()
  context = null
  pose('', 'Miso is ready')
  state(text)
  controls('Start live lesson')
}
async function call() {
  if (peer) return endCall('Call ended. Microphone off.')
  if (geminiLive) return callGemini()
  if (!window.RTCPeerConnection)
    return state('Open in Safari or Chrome to use live voice.')
  const pc = (peer = new RTCPeerConnection())
  controls('End call', 'phone-off')
  state('Connecting to Miso…')
  pose('thinking', 'Connecting')
  try {
    if (window.AudioContext) context = new AudioContext()
    const input = await navigator.mediaDevices.getUserMedia({
      audio: { echoCancellation: true, noiseSuppression: true },
    })
    if (pc !== peer) {
      input.getTracks().forEach((t) => t.stop())
      return
    }
    stream = input
    pc.addTrack(input.getAudioTracks()[0], input)
    timer = setTimeout(() => {
      if (pc === peer) endCall('Connection timed out.')
    }, 30000)
    remote = new Audio()
    remote.autoplay = true
    remote.setAttribute('playsinline', '')
    pc.ontrack = (e) => {
      if (pc !== peer) return
      const sound = e.streams[0] || new MediaStream([e.track])
      remote.srcObject = sound
      remote.play().catch(() => {
        if (pc === peer) endCall('Please allow audio playback.')
      })
      if (context) {
        const meter = context.createAnalyser()
        context.createMediaStreamSource(sound).connect(meter)
        follow(meter)
      }
    }
    const dc = pc.createDataChannel('oai-events')
    let busy = false
    dc.onopen = () => {
      if (pc !== peer) return
      if (index >= 0)
        try {
          localStorage.setItem('boli-last-live-' + l, String(index))
        } catch {}
      state('Speak naturally. Ask for a correction whenever you want.')
      function help(id, label, cue) {
        const b = $(id)
        b.hidden = false
        b.textContent = label
        b.setAttribute('aria-label', label)
        b.onclick = () => {
          if (pc !== peer || dc.readyState !== 'open') return
          if (busy) {
            state('Wait for Miso to finish, then tap again.')
            return
          }
          busy = true
          dc.send(
            JSON.stringify({
              type: 'conversation.item.create',
              item: {
                type: 'message',
                role: 'user',
                content: [{ type: 'input_text', text: cue }],
              },
            }),
          )
          dc.send(JSON.stringify({ type: 'response.create' }))
        }
      }
      help(
        'replay',
        'Correct me',
        'Please check my last spoken answer. Correct one real error, explain briefly, and let me retry. If correct, say so. If no answer was heard, ask me to speak first.',
      )
      help(
        'slow',
        'Slower',
        'Repeat your last sentence more slowly in short chunks, then wait for me.',
      )
      dc.send(JSON.stringify({ type: 'response.create' }))
      clearTimeout(timer)
      timer = setTimeout(
        () => endCall('Five minutes complete. Microphone off.'),
        300000,
      )
    }
    dc.onmessage = (e) => {
      if (pc !== peer) return
      const event = JSON.parse(e.data)
      if (event.type === 'response.created') busy = true
      if (event.type === 'response.done') busy = false
      if (event.type === 'response.output_audio_transcript.done') {
        $('state').textContent = event.transcript
        if (index >= 0) {
          const line = normal(event.transcript)
          const found = source.findIndex(
            (r, j) => j > liveStart && line.includes(normal(r[l])),
          )
          if (found >= 0) {
            liveStart = found
            try {
              localStorage.setItem(liveKey, String(found))
            } catch {}
          }
        }
      }
      if (event.type === 'input_audio_buffer.speech_stopped')
        pose('thinking', 'Thinking…')
      if (event.type === 'output_audio_buffer.started')
        pose('talk', 'Miso is speaking')
      if (
        [
          'output_audio_buffer.stopped',
          'input_audio_buffer.speech_started',
        ].includes(event.type)
      )
        pose('listen', 'Listening')
      if (event.type === 'error')
        endCall('Voice session interrupted. Try reconnecting.')
    }
    pc.onconnectionstatechange = () => {
      if (
        pc === peer &&
        ['disconnected', 'failed'].includes(pc.connectionState)
      )
        endCall('Disconnected. Microphone off.')
    }
    const offer = await pc.createOffer()
    await pc.setLocalDescription(offer)
    const res = await fetch('/call', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/sdp',
        'X-Course': String(l),
        'X-Topic': String(index),
        'X-Scene': String(sceneId),
        'X-Workshop': String(packId),
        'X-Mission': String(mission),
        'X-Chat': freeChat ? 'open' : 'lesson',
        'X-Start': String(liveStart),
        'X-Level': String(pace),
      },
      body: offer.sdp,
    })
    const answer = await res.text()
    if (pc !== peer) return
    if (!res.ok) return endCall(answer)
    await pc.setRemoteDescription({ type: 'answer', sdp: answer })
  } catch {
    if (peer === pc) endCall('Check microphone permission and your connection.')
  }
}
window.onpagehide = () => {
  if (peer) endCall('Call ended.')
  stop()
}
let round =
  scene && !pack && !freeChat
    ? Math.min(
        2,
        Math.max(0, parseInt(read('boli-turn-' + l + '-' + sceneId)) || 0),
      )
    : 0
ready()
if (!scene) preload()
if (live && !scene) {
  $('steps').hidden = true
  $('term').textContent = index === -1 ? words[0][l] : topic
  $('meaning').textContent =
    index === -1
      ? roman[l][0] + ' · What'
      : liveStart
        ? 'Continue with “' + source[liveStart][0] + '”'
        : 'Live voice coaching'
}
function bookmark() {
  if (pack || freeChat) return
  try {
    localStorage.setItem('boli-turn-' + l + '-' + sceneId, String(round))
  } catch {}
}
function roomReady() {
  $('back').href = roomExit
  $('topic').textContent = scene.title
  $('level').textContent =
    name +
    ' · ' +
    (live ? (freeChat ? 'Open conversation' : 'Live role-play') : 'Rehearsal')
  $('privacy').textContent = live
    ? (geminiLive
        ? 'AI voice · Usage charges may apply. Audio goes to '
        : 'AI voice · Paid call up to 5 minutes. Audio goes to ') +
      (geminiLive ? 'Google Gemini' : 'OpenAI') +
      '.'
    : 'Self-check · Your recording stays on this page.'
  $('detail').textContent = live
    ? 'Opening settings ends the live role-play.'
    : 'Miso plays one side. Record your reply and compare it with an example, or practise aloud without recording.'
  $('example').classList.add('long')
  $('term').lang = 'en'
  $('term').textContent = scene.goal
  $('meaning').textContent = live
    ? 'Speak freely. I’ll help with mistakes as we go.'
    : 'Miso speaks first. Take the other role.'
  $('steps').hidden = live || !!pack
  if (!live) turnDots()
  phase = 'ready'
  controls(live ? 'Start live lesson' : round ? 'Resume' : 'Begin')
  state(
    live
      ? 'Ask for help whenever you need it.'
      : 'Tap record after the question, or answer aloud and reveal the model.',
  )
  if (live) return
  $('next').hidden = true
  $('replay').hidden = true
  $('slow').hidden = true
  warm([lineClip(0), lineClip(1)])
  $('call').onclick = () => {
    if (phase === 'record') return recording?.stop()
    if (phase === 'reply') return recordReply()
    if (phase === 'model') return nextTurn()
    if (phase === 'demo') {
      stop()
      roomReady()
      return
    }
    promptTurn()
  }
  $('replay').onclick = () => promptTurn()
  $('slow').onclick = () => promptTurn(0.78)
  $('next').onclick = () => (phase === 'model' ? promptTurn() : showModel())
}
function turnDots() {
  $('steps').innerHTML = [0, 1, 2]
    .map(
      (n) =>
        '<span class="' +
        (n < round ? 'past' : n === round ? 'now' : '') +
        '"></span>',
    )
    .join('')
}
function lineClip(offset) {
  if (pack) return 'w' + l + '-' + packId + '-' + (8 + offset)
  return 'c' + l + '-' + sceneId + '-' + (round * 2 + offset)
}
function showLine(offset) {
  const t = scene.turns[round * 2 + offset]
  $('term').textContent = t[l]
  $('term').lang = code
  $('meaning').textContent = t[0]
}
async function promptTurn(rate = 1) {
  stop()
  graph()
  turnDots()
  const id = run
  showLine(0)
  phase = 'demo'
  pose('talk', 'Miso is speaking')
  controls('Pause', 'pause')
  $('next').hidden = true
  state(
    pack
      ? 'Listen, then give your own answer.'
      : 'Turn ' + (round + 1) + ' of 3 · Listen to Miso.',
  )
  try {
    await play(lineClip(0), rate)
  } catch {
    if (id === run) {
      roomReady()
      pose('', 'Audio unavailable')
      state('Check your connection and tap to retry.')
    }
    return
  }
  if (id !== run) return
  phase = 'reply'
  pose('', 'Your turn')
  state('Reply in ' + name + '. Use your own words.')
  controls('Record reply')
  $('next').hidden = false
  $('next').textContent = 'Reveal a possible reply'
}
async function recordReply() {
  stop()
  const id = run
  phase = 'permission'
  $('call').disabled = true
  try {
    const m = await navigator.mediaDevices.getUserMedia({ audio: true })
    if (id !== run) {
      m.getTracks().forEach((t) => t.stop())
      return
    }
    stream = m
    const rec = (recording = new MediaRecorder(m)),
      chunks = []
    rec.ondataavailable = (e) => chunks.push(e.data)
    rec.onstop = async () => {
      if (id === run) clearTimeout(answerTimer)
      m.getTracks().forEach((t) => t.stop())
      if (id !== run) return
      const clip = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
      playback = clip
      phase = 'demo'
      pose('', 'Your recording')
      controls('Pause', 'pause')
      $('next').hidden = true
      state('Listen to your reply.')
      try {
        await play(clip)
      } catch {
        if (id === run) {
          roomReady()
          state('Could not play the recording. Please try this turn again.')
        }
        return
      }
      if (run === id) showModel()
    }
    rec.start()
    phase = 'record'
    pose('listen', 'Recording')
    controls('Stop', 'pause')
    $('next').hidden = $('slow').hidden = $('replay').hidden = true
    state('Speak now. Tap Stop when you finish.')
    answerTimer = setTimeout(() => {
      if (rec.state === 'recording') rec.stop()
    }, 30000)
  } catch {
    if (id === run) {
      stop()
      phase = 'reply'
      pose('', 'Microphone unavailable')
      state('Allow microphone access or answer aloud and reveal the example.')
      controls('Retry')
      $('next').hidden = false
    }
  } finally {
    $('call').disabled = false
  }
}
async function showModel() {
  stop()
  graph()
  const id = run
  showLine(1)
  phase = 'demo'
  pose('talk', 'Example reply')
  controls('Pause', 'pause')
  $('next').hidden = true
  state('One possible answer. Listen for the meaning.')
  let failed = false
  try {
    await play(lineClip(1))
  } catch {
    failed = true
  }
  if (id !== run) return
  phase = 'model'
  pose('happy', 'Compare')
  state(
    failed
      ? 'Example audio unavailable. Compare your reply with the text.'
      : 'Did you communicate the same idea?',
  )
  controls(pack || round === 2 ? 'Finish' : 'Next turn', 'arrow-right')
  $('replay').hidden = $('slow').hidden = true
  $('next').textContent = 'Practise this turn again'
  $('next').hidden = false
}
function nextTurn() {
  if (pack || round === 2) {
    round = 0
    bookmark()
    location.href = roomExit
    return
  }
  round++
  bookmark()
  promptTurn()
}
