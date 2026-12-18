// Each language has its own recall dates and grammar checks.
const canTalk = () =>
  (geminiLive || document.documentElement.dataset.live === 'yes') &&
  navigator.onLine
const chatURL = () => 'pet.html?lang=' + lang + '&chat=open'
const wordClip = (i, n) => 'w' + lang + '-' + i + '-' + n
function progressShelf() {
  return (stats.workshop ??= { words: {}, patterns: {} })
}
function restoreShelf(data) {
  if (!data) return
  const shelf = progressShelf()
  if (
    shelf.current == null &&
    Number.isInteger(data.current) &&
    topics[data.current]
  )
    shelf.current = data.current
  topics.forEach((_, i) => {
    if (data.patterns?.[i] === true) shelf.patterns[i] = true
    for (let id = i * 8; id < i * 8 + 8; id++) {
      const v = data.words?.[id]
      if (
        Array.isArray(v) &&
        v.length === 2 &&
        v.every(Number.isInteger) &&
        v[0] > 0 &&
        v[0] <= day() + 30 &&
        v[1] >= 0 &&
        v[1] < 5
      )
        shelf.words[id] ??= v
    }
  })
}
function dueShelf() {
  return Object.entries(progressShelf().words)
    .filter(([, v]) => v[0] <= day())
    .map(([id]) => +id)
}
function addWorkshop(title) {
  const line = document.createElement('div')
  line.className = 'workLinks'
  line.innerHTML =
    '<button class="soft" id="topics">' +
    ico('book-marked') +
    ' Topics & grammar</button><button class="soft" id="chat">' +
    ico('audio-lines') +
    ' Free talk</button>'
  title.nextElementSibling.after(line)
  el('#topics').onclick = () => wordLibraryPage()
  el('#chat').onclick = () => conversationSetup()
}
function conversationSetup(i) {
  const t = topics[i]
  conversationPage('Miso · Voice coaching', t ? t.title : 'Free talk', () =>
    t ? topicPage(i) : home(0),
  )
  html(
    '<div class="moment"><img src="miso.webp" alt=""><p>' +
      (t
        ? 'Choose a role-play. I’ll adapt to your answer.'
        : 'Pick any topic when we connect. I’ll listen and help you say it naturally.') +
      '</p></div>',
  )
  if (t)
    html(
      '<p>Try using <b>' +
        t.grammar[lang].mark +
        '</b> in your answer. If you get stuck, ask for an example.</p>',
    )
  if (canTalk()) {
    html(
      '<p>AI voice · Microphone audio goes to ' +
        (geminiLive ? 'Google Gemini' : 'OpenAI') +
        (geminiLive
          ? '. Calls use API credit. Tap End call when finished.</p>'
          : '. Calls use API credit and last up to five minutes.</p>'),
    )
    if (!t)
      html('<a class="primary" href="' + chatURL() + '">Talk with Miso</a>')
    else
      t.missions.forEach((goal, j) =>
        html(
          '<a class="primary" href="pet.html?lang=' +
            lang +
            '&pack=' +
            i +
            '&mission=' +
            j +
            '">' +
            goal +
            '</a>',
        ),
      )
    html(
      '<p>Tap <b>Correct me</b> after a reply, or say “Why is that wrong?” Ask for a recap before ending the call.</p>',
    )
  } else {
    if (cloudSite) html('<p>Connect to the internet to talk with Miso.</p>')
    else
      html(
        '<h3>Connect live voice</h3><p>Open <b>Voice API.command</b> on your Mac, enter your API key in Terminal and use the address it prints. For a phone, use <b>Phone Test.command</b> and pair with the QR code. Stay online for live coaching.</p>',
      )
    if (t)
      html(
        '<h3>Try these situations aloud</h3><ol>' +
          t.missions.map((m) => '<li>' + m + '</li>').join('') +
          '</ol>',
      )
    html(
      '<p>Recorded practice lets you compare your voice with a sample. It cannot respond to what you say.</p>',
    )
  }
  if (t)
    html(
      '<a class="soft" href="pet.html?lang=' +
        lang +
        '&pack=' +
        i +
        '&guided=1">Rehearse a sample exchange</a>',
    )
  else button('Explore 32 conversation topics', () => wordLibraryPage(), 'soft')
}
function wordLibraryPage() {
  home(2)
}
function wordLibrary() {
  main.innerHTML =
    '<div class="pageTitle"><h1>Word bank</h1></div><div class="wordActions"><button class="primary" id="talkNow">' +
    ico('mic') +
    ' Free talk</button><button class="soft" id="script">Script lab</button></div><div id="sources" class="switcher"></div><div id="topicList"></div>'
  el('#script').onclick = () => scriptLab()
  el('#talkNow').onclick = () => conversationSetup()
  const pending = dueShelf()
  if (pending.length)
    append(
      '.wordActions',
      'Review ' + pending.length + ' due',
      () => recallWords(mix(pending).slice(0, 12)),
      'soft',
    )
  const current = progressShelf().current
  if (topics[current])
    append(
      '.wordActions',
      'Continue · ' + topics[current].title,
      () => topicPage(current),
      'soft',
    )
  const sources = ['Topics', 'Core', 'Dialogues']
  sources.forEach((s, k) => append('#sources', s, () => list(k)))
  function list(k) {
    el('#sources')
      .querySelectorAll('button')
      .forEach((b, j) => b.setAttribute('aria-pressed', j === k))
    const target = el('#topicList')
    target.replaceChildren()
    const rows = [topics, course, scenes][k]
    const size = [8, 5, 6][k]
    if (k === 0)
      target.innerHTML =
        '<p class="introLine">256 vocabulary cards · 32 grammar patterns · 96 live role-plays</p>'
    if (k === 1)
      append(
        '#topicList',
        'Review core words',
        () => start(0, mix(dueCore()).slice(0, 8)),
        'soft',
      )
    rows.forEach((t, i) => {
      if (i % size === 0)
        target.insertAdjacentHTML(
          'beforeend',
          '<h2>' +
            (k === 1 ? 'Unit ' + (1 + i / size) : stages[i / size]) +
            '</h2><div class="group"></div>',
        )
      const b = document.createElement('button')
      b.className = 'row'
      const done = k === 0 && progressShelf().patterns[i]
      b.innerHTML =
        '<div class="tile t' +
        (i % 5) +
        '">' +
        (done ? ico('check') : String(i + 1).padStart(2, '0')) +
        '</div><div><b>' +
        (k === 1 ? t[0] : t.title) +
        '</b><span>' +
        (k === 1 ? '4 expressions' : t.focus) +
        '</span></div>' +
        ico('chevron-right')
      b.onclick = () => (k === 0 ? topicPage(i) : browsePrior(k, i))
      target.lastElementChild.append(b)
    })
  }
  function dueCore() {
    return due().length ? due() : studied()
  }
  list(0)
}
function browsePrior(k, i) {
  const isCore = k === 1,
    t = isCore ? course[i] : scenes[i],
    rows = isCore ? t[1] : t.turns
  conversationPage('Word bank', isCore ? t[0] : t.title, wordLibraryPage)
  rows.forEach((r, j) =>
    wordTile(
      isCore ? r[lang] : r[lang + 4],
      isCore ? r[0] : r[4],
      () => (isCore ? sound(r[lang]) : playSeries([clipFor(i, j)])),
      () =>
        handwriting(r[lang + (isCore ? 0 : 4)], isCore ? r[0] : r[4], () =>
          browsePrior(k, i),
        ),
      isCore ? '' : r[lang] + ' · ' + r[0],
    ),
  )
  button('Open lesson', () => (isCore ? intro(i) : sceneHub(i)), 'primary')
}
function wordTile(word, meaning, play, trace, context = '') {
  html(
    '<div class="wordTile"><button class="say" lang="' +
      codes[lang] +
      '">' +
      ico('volume-2') +
      '<span><b>' +
      word +
      '</b><small lang="en">' +
      meaning +
      '</small></span></button><button class="soft traceIt">Trace</button>' +
      (context ? '<p>' + context + '</p>' : '') +
      '</div>',
  )
  const card = main.lastElementChild
  card.querySelector('.say').onclick = play
  card.querySelector('.traceIt').onclick = trace
}
function topicPage(i) {
  const t = topics[i],
    g = t.grammar[lang]
  progressShelf().current = i
  storage(true)
  conversationPage(
    stages[Math.floor(i / 8)] + ' · Topic ' + (i + 1),
    t.title,
    wordLibraryPage,
  )
  html(
    '<div class="moment"><img src="miso.webp" alt=""><p>' +
      t.missions[0] +
      '</p></div>',
  )
  button('Speak with Miso', () => conversationSetup(i), 'primary')
  button(
    (progressShelf().patterns[i] ? '✓ ' : '') + t.focus,
    () => patternLesson(i),
    'soft',
  )
  html('<h3>Listen and trace</h3>')
  t.words[lang].forEach((w, n) =>
    wordTile(
      w,
      t.words[0][n],
      () => playSeries([wordClip(i, n)]),
      () => handwriting(w, t.words[0][n], () => topicPage(i), i, n),
    ),
  )
  button(
    'Practise eight words',
    () => recallWords(mix(Array.from({ length: 8 }, (_, n) => 8 * i + n)), i),
    'primary',
  )
  if (i + 1 < topics.length)
    button('Next · ' + topics[i + 1].title, () => topicPage(i + 1), 'soft')
}
function recallWords(ids, unit) {
  const total = ids.length,
    back = () => (unit == null ? wordLibraryPage() : topicPage(unit))
  const missed = new Set()
  function one() {
    const id = ids.shift(),
      i = Math.floor(id / 8),
      n = id % 8,
      t = topics[i],
      r = t.words
    conversationPage('Word review · ' + t.title, 'What does this mean?', back)
    html(
      '<div class="sample"><b lang="' +
        codes[lang] +
        '">' +
        r[lang][n] +
        '</b></div><div id="inputs"></div><p id="reason" role="status"></p>',
    )
    const play = () => playSeries([wordClip(i, n)])
    button('Hear again', play, 'soft')
    const pool = mix(r[0].filter((w) => w !== r[0][n])).slice(0, 3)
    for (const w of mix([...pool, r[0][n]])) {
      const b = append('#inputs', w, () => {
        b.disabled = true
        if (w !== r[0][n]) {
          missed.add(id)
          b.className = 'bad'
          el('#reason').textContent =
            w + ' is ' + r[lang][r[0].indexOf(w)] + '. Try again.'
          return
        }
        b.className = 'good'
        main
          .querySelectorAll('#inputs button')
          .forEach((x) => (x.disabled = true))
        const words = progressShelf().words,
          old = words[id],
          stage =
            missed.has(id) || !old
              ? 0
              : Math.min(4, old[1] + Number(old[0] <= day()))
        words[id] = [day() + [1, 3, 7, 14, 30][stage], stage]
        saveWork()
        el('#reason').textContent = r[lang][n] + ' · ' + w
        button(
          ids.length
            ? 'Next word'
            : unit == null
              ? 'Back to words'
              : 'Try the grammar',
          ids.length ? one : unit == null ? back : () => patternLesson(unit),
          'primary',
        )
      })
    }
    play()
  }
  if (total) one()
}
function patternLesson(i) {
  const t = topics[i],
    g = t.grammar[lang]
  conversationPage('Grammar · ' + t.title, t.focus, () => topicPage(i))
  html(
    '<div class="sample"><b lang="' +
      codes[lang] +
      '">' +
      g.mark +
      '</b><p>' +
      g.why +
      '</p></div>',
  )
  for (const [n, r] of [t.question, t.answer].entries()) {
    const b = button('', () => playSeries([wordClip(i, n + 8)]), 'soft phrase')
    b.innerHTML =
      '<span lang="' +
      codes[lang] +
      '">' +
      ico('volume-2') +
      ' ' +
      r[lang].replace(g.mark, '<mark>' + g.mark + '</mark>') +
      '</span><span>' +
      r[0] +
      '</span>'
  }
  button(
    'Complete the reply',
    () => {
      conversationPage(t.focus, t.answer[0], () => patternLesson(i))
      html(
        '<div class="sample"><b lang="' +
          codes[lang] +
          '">' +
          t.answer[lang].replace(g.mark, ' ___ ') +
          '</b></div><div id="inputs"></div><p id="reason" role="status"></p>',
      )
      const pool = [
        ...new Map(
          mix(
            topics.filter((x) => x !== t && x.grammar[lang].mark !== g.mark),
          ).map((x) => [x.grammar[lang].mark, x]),
        ).values(),
      ]
        .sort(
          (a, b) =>
            Math.abs(a.grammar[lang].mark.length - g.mark.length) -
            Math.abs(b.grammar[lang].mark.length - g.mark.length),
        )
        .slice(0, 2)
      for (const option of mix([t, ...pool])) {
        const b = append('#inputs', option.grammar[lang].mark, () => {
          b.disabled = true
          if (option !== t) {
            b.className = 'bad'
            el('#reason').textContent = option.grammar[lang].why
            return
          }
          progressShelf().patterns[i] = true
          saveWork()
          playSeries([wordClip(i, 9)])
          main
            .querySelectorAll('#inputs button')
            .forEach((x) => (x.disabled = true))
          b.className = 'good'
          el('.sample b').textContent = t.answer[lang]
          el('#reason').textContent = g.why
          button('Use it with Miso', () => conversationSetup(i), 'primary')
        })
        b.lang = codes[lang]
      }
    },
    'primary',
  )
}
function handwriting(word, meaning, back, i, n) {
  conversationPage('Handwriting · ' + languages[lang], meaning, back)
  html(
    '<p>Trace with your finger or stylus. Hide the guide to write from memory, then reveal it to compare.</p><div class="trace ink"><span lang="' +
      codes[lang] +
      '"></span><canvas width="1200" height="650" aria-label="Handwriting practice"></canvas></div><div id="pen" class="keys"></div>',
  )
  const guide = el('.ink span'),
    canvas = el('.ink canvas'),
    ctx = canvas.getContext('2d')
  guide.textContent = word
  function fit() {
    if (!canvas.isConnected) return
    guide.style.fontSize = '100px'
    guide.style.fontSize =
      Math.min(
        canvas.clientHeight * 0.45,
        (100 * canvas.clientWidth * 0.88) / Math.max(1, guide.offsetWidth),
      ) + 'px'
  }
  fit()
  document.fonts.ready.then(fit)
  const resize = new ResizeObserver(() => {
    if (canvas.isConnected) fit()
    else resize.disconnect()
  })
  resize.observe(canvas)
  let active = null,
    strokes = []
  function paint(a, b) {
    ctx.beginPath()
    ctx.lineCap = 'round'
    ctx.strokeStyle = '#5735c5'
    ctx.lineWidth = b.w
    ctx.moveTo(a.x, a.y)
    ctx.lineTo(b.x + 0.05, b.y + 0.05)
    ctx.stroke()
  }
  function draw(e) {
    if (e.pointerId !== active) return
    const r = canvas.getBoundingClientRect(),
      s = strokes.at(-1)
    const p = {
      x: ((e.clientX - r.left) * 1200) / r.width,
      y: ((e.clientY - r.top) * 650) / r.height,
      w: e.pointerType === 'pen' ? 5 + 13 * e.pressure : 11,
    }
    paint(s.at(-1) || p, p)
    s.push(p)
  }
  canvas.onpointerdown = (e) => {
    if (active !== null || e.button !== 0) return
    active = e.pointerId
    canvas.setPointerCapture(active)
    strokes.push([])
    draw(e)
  }
  canvas.onpointermove = (e) => {
    if (e.pointerId === active) {
      const events = e.getCoalescedEvents?.()
      ;(events?.length ? events : [e]).forEach(draw)
    }
  }
  canvas.onlostpointercapture =
    canvas.onpointercancel =
    canvas.onpointerup =
      (e) => {
        if (e.pointerId === active) active = null
      }
  const redraw = () => {
    ctx.clearRect(0, 0, 1200, 650)
    for (const s of strokes) s.forEach((p, j) => paint(s[j - 1] || p, p))
  }
  append(
    '#pen',
    'Undo',
    () => {
      active = null
      strokes.pop()
      redraw()
    },
    'soft',
  )
  append(
    '#pen',
    'Clear',
    () => {
      active = null
      strokes = []
      redraw()
    },
    'soft',
  )
  const toggle = append(
    '#pen',
    'Hide guide',
    () => {
      const hidden = guide.style.visibility === 'hidden'
      guide.style.visibility = hidden ? 'visible' : 'hidden'
      toggle.textContent = hidden ? 'Hide guide' : 'Show guide'
    },
    'soft',
  )
  if (i != null) {
    button('Hear the word', () => playSeries([wordClip(i, n)]), 'soft')
    const next = (n + 1) % 8
    button(
      'Next word',
      () =>
        handwriting(
          topics[i].words[lang][next],
          topics[i].words[0][next],
          back,
          i,
          next,
        ),
      'primary',
    )
  }
  button('Done', back, 'soft')
}
