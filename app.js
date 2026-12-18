const el = (s) => document.querySelector(s),
  main = el('main'),
  codes = ['en', 'hi', 'ta', 'bn']
let lang, stats, unit, queue, errors
const memory = {}

function storage(save) {
  const key = 'boli-v1-' + lang
  try {
    if (save) localStorage.setItem(key, JSON.stringify(stats))
    else memory[key] ??= JSON.parse(localStorage.getItem(key))
  } catch {
    el('footer span').textContent = 'Memory only'
  }
  if (!save) {
    stats = memory[key]
    if (!Array.isArray(stats?.dates) || !valid(stats.level))
      stats = memory[key] = { level: 0, dates: [] }
    stats.review ??= {}
    stats.completed ??= Array.from({ length: stats.level }, (_, i) => i)
    stats.level = firstPending()
  }
}
function day() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
  }).formatToParts(new Date())
  const d = Object.fromEntries(parts.map((p) => [p.type, p.value]))
  return Date.UTC(d.year, d.month - 1, d.day) / 86400000
}
function title(label, text, l = 0) {
  let d = day(),
    n = 0
  if (!stats.dates.includes(d)) d--
  while (stats.dates.includes(d--)) n++
  el('aside').innerHTML =
    '<b title="Day streak">' +
    ico('flame') +
    n +
    '</b><b title="Experience">' +
    ico('zap') +
    stats.completed.length * 20 +
    ' XP</b>'
  main.className = 'panel'
  window.scrollTo(0, 0)
  main.innerHTML = '<small></small><h1 tabindex="-1"></h1>'
  el('small').textContent = label
  el('h1').textContent = text
  el('h1').lang = codes[l]
  el('h1').focus()
}
function button(text, fn, style = '', l = 0) {
  const b = document.createElement('button')
  b.textContent = text
  b.onclick = fn
  b.className = style
  b.lang = codes[l]
  main.append(b)
  return b
}
const languages = ['English', 'Hindi', 'Tamil', 'Bengali']
const nativeNames = ['', 'हिन्दी', 'தமிழ்', 'বাংলা']
const preferred = () => {
  try {
    return Number(localStorage.getItem('boli-language'))
  } catch {
    return 0
  }
}
const labels = ['Learn', 'Speak', 'Practice', 'Words', 'Progress']
function choose(first = true) {
  cleanup()
  document.body.className = 'choosing'
  main.className = ''
  main.innerHTML = `<section class="welcome"><div class="greet">${sky}${plushMiso}<div class="hello">Hi, I’m Miso!</div></div><div class="options"><small>${first ? 'Let’s get started' : 'Your settings'}</small><h1>What do you want <br>to learn?</h1><p>${first ? 'I’ll say it first. Then it’s your turn.' : 'Each language keeps its own progress.'}</p><div id="languages"></div>${first ? '' : '<button id="cancel" class="soft">Keep learning ' + languages[lang] + '</button>'}</div></section>`
  ;[1, 2, 3].forEach((i) => {
    const b = document.createElement('button')
    b.dataset.language = i
    b.innerHTML = `<div class="script-icon" lang="${codes[i]}">${['', 'अ', 'அ', 'অ'][i]}</div><strong>${languages[i]}</strong><span lang="${codes[i]}">${nativeNames[i]}</span>${ico('arrow-right')}`
    b.onclick = () => {
      lang = i
      try {
        localStorage.setItem('boli-language', String(i))
        localStorage.setItem('boli-course', String(i))
      } catch {}
      if (first && location.hash === '#speak') return location.replace('pet.html?lang=' + i)
      home()
    }
    el('#languages').append(b)
  })
  if (!first) el('#cancel').onclick = () => home(3)
  window.scrollTo(0, 0)
}
function overview(tab) {
  storage(false)
  document.body.className = 'dashboard'
  title('', '')
  main.className = ''
  el('nav').innerHTML = labels
    .map((label, j) => {
      const i = [0, 1, 4, 2, 3][j]
      const content =
        ico(['compass', 'audio-lines', 'dumbbell', 'book-marked', 'chart-no-axes-column'][j]) +
        label
      return i === 1
        ? '<a href="' +
            (canTalk()
              ? chatURL()
              : stats.conversations?.selected
                ? roomLink(stats.conversations.current ?? 0)
                : speakLink()) +
            '">' +
            content +
            '</a>'
        : '<button data-page="' +
            i +
            '" ' +
            (i === tab ? 'aria-current="page"' : '') +
            '>' +
            content +
            '</button>'
    })
    .join('')
  el('#notice').textContent = ''
  main.focus()
  window.scrollTo(0, 0)
}
function spokenLessons() {
  try {
    const a = JSON.parse(localStorage.getItem('boli-talk-' + lang) || '[]')
    if (Array.isArray(a)) return [...new Set(a.filter((i) => valid(i) && i < course.length))]
  } catch {}
  return []
}
function voicePosition() {
  try {
    const r = JSON.parse(localStorage.getItem('boli-position-' + lang))
    return r &&
      Number.isInteger(r.index) &&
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
function speakingLesson() {
  const saved = voicePosition()
  if (saved) return saved.index
  try {
    const target = localStorage.getItem('boli-last-live-' + lang)
    if (target !== null && course[+target]) return +target
  } catch {}
  try {
    const n = localStorage.getItem('boli-next-' + lang)
    if (n !== null && course[+n] && !spokenLessons().includes(+n)) return +n
  } catch {}
  if (course[stats.last] && !spokenLessons().includes(stats.last)) return stats.last
  const done = spokenLessons()
  const next = course.findIndex((_, i) => !done.includes(i) && !stats.completed.includes(i))
  return next === -1
    ? Math.max(
        0,
        course.findIndex((_, i) => !done.includes(i)),
      )
    : next
}
function speakLink() {
  return 'pet.html?lang=' + lang + '&topic=' + speakingLesson()
}
let example
function playSeries(files, speed = 1) {
  example?.pause()
  const audio = (example = new Audio())
  const next = () => {
    if (example !== audio || !files.length) return
    const stem = files.shift()
    if (!stem) {
      el('#notice').textContent = 'This example is unavailable.'
      return
    }
    audio.src = 'audio/' + stem + '.mp3'
    audio.playbackRate = speed
    audio.play().catch(() => {
      if (example === audio) el('#notice').textContent = 'Could not play the example. Please retry.'
    })
  }
  audio.onended = next
  next()
}
function sound(text, speed = 1) {
  playSeries([clips[lang][text]], speed)
}
function audioButton(u, r) {
  return (
    '<button class="sound" aria-label="Hear pronunciation" data-unit="' +
    u +
    '" data-word="' +
    r +
    '">' +
    ico('volume-2') +
    '</button>'
  )
}
function firstPending() {
  const pending = course.findIndex((_, i) => !stats.completed.includes(i))
  return pending < 0 ? course.length : pending
}
function chapterDone(n) {
  return stats.completed.filter((i) => Math.floor(i / 5) === n).length
}
function studied() {
  return (stats.completed.length ? stats.completed : [0]).flatMap((i) =>
    [0, 1, 2, 3].map((j) => 4 * i + j),
  )
}
function valid(n) {
  return Number.isInteger(n) && n >= 0 && n <= course.length
}

const tipsFor = (idx) => grammar[lang][Math.floor(idx / 5)]
let chapter = 0,
  session,
  wrong,
  recorder,
  stream,
  audioUrl
function cleanup() {
  example?.pause()
  example = null

  el('#notice').textContent = ''

  if (recorder?.state === 'recording') recorder.stop()
  stream?.getTracks().forEach((t) => t.stop())
  if (audioUrl) URL.revokeObjectURL(audioUrl)
}
function mix(arr) {
  const copy = arr.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}
function due() {
  return Object.keys(stats.review)
    .map(Number)
    .filter((n) => stats.review[n][0] <= day())
    .sort((a, b) => stats.review[a][0] - stats.review[b][0])
}
const symbols = [
  'hand',
  'coffee',
  'navigation',
  'circle-user-round',
  'hand-heart',
  'layers',
  'shopping-basket',
  'utensils',
  'bus',
  'clock',
  'users',
  'house',
  'shirt',
  'cloud-sun',
  'smile',
  'heart',
  'sun',
  'map-pin',
  'shopping-basket',
  'train-front',
  'phone',
  'briefcase-business',
  'graduation-cap',
  'handshake',
  'route',
  'messages-square',
  'umbrella',
  'speech',
  'briefcase-business',
  'handshake',
]
let fromPage = 0
function home(tab = 0, section) {
  if (location.hash === '#words') {
    history.replaceState(null, '', location.href.split('#')[0])
    tab = 2
  }
  fromPage = tab
  cleanup()
  overview(tab)
  const name = languages[lang],
    d = day(),
    u = Math.min(stats.level, 29)
  chapter = section ?? Math.floor(u / 5)
  const review = due(),
    week = Array.from({ length: 7 }, (_, i) => d - 6 + i)
  const daily = `<section class="box daily"><div class="between flex"><h3>Study streak</h3><strong>${ico('flame')} ${el('aside b').textContent}</strong></div><div class="week">${week.map((x) => '<div class="' + (x === d ? 'today' : '') + '">' + ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][new Date(x * 86400000).getUTCDay()] + '<i class="' + (stats.dates.includes(x) ? 'met' : '') + '">' + (stats.dates.includes(x) ? ico('check') : x === d ? ico('star') : '') + '</i></div>').join('')}</div><p>${stats.dates.includes(d) ? 'Today’s practice is in the books.' : 'Finish one lesson to earn today’s star.'}</p></section>`
  if (tab === 2) return library()
  if (tab === 3) {
    main.innerHTML = `<div class="pageTitle"><small>Personal best</small><h1>Your progress</h1></div><div class="cards">${daily}<section class="box"><h3>${name} course</h3><div class="score">${stats.completed.length}<span> / 30 lessons</span></div><div class="meter"><i style="width:${(stats.completed.length * 100) / 30}%"></i></div><p>${stats.completed.length * 4} expressions practised · ${review.length} due</p></section><section class="box"><h3>Milestones</h3>${[1, 5, 15, 30].map((n, i) => '<p class="flex badge ' + (stats.completed.length >= n ? 'won' : '') + '">' + ico(stats.completed.length >= n ? 'circle-check' : 'lock-keyhole') + ['First lesson', 'Five lessons', 'Halfway there', 'Path complete'][i] + '</p>').join('')}</section></div><section class="box preferences flex between"><div><small>Learning language</small><h3>${name} · ${nativeNames[lang]}</h3></div><button class="soft" id="change">Change language</button></section>`
    el('#change').onclick = () => choose(false)
    const spoken = spokenLessons()
    const log = document.createElement('section')
    log.className = 'box preferences flex between'
    log.innerHTML =
      '<div><small>Speaking practice</small><h3>' +
      spoken.length +
      ' of 30 spoken lessons</h3></div><a class="soft" href="' +
      speakLink() +
      '">Continue speaking</a>'
    main.append(log)
    const panel = document.createElement('section')
    panel.className = 'box preferences flex between'
    panel.innerHTML =
      '<div><small>Conversation path</small><h3>' +
      totalScenes() +
      ' of 24 scenes</h3><p>' +
      Object.keys(recordBook().projects).length +
      ' of 4 speaking tests self-assessed</p></div>'
    main.append(panel)
    const open = button('Practise', closeScene, 'soft')
    panel.append(open)
    const workshop = document.createElement('section')
    workshop.className = 'box preferences flex between'
    workshop.innerHTML =
      '<div><small>Topics & grammar</small><h3>' +
      Object.keys(progressShelf().patterns).length +
      ' of 32 grammar checks</h3><p>' +
      Object.keys(progressShelf().words).length +
      ' of 256 vocabulary cards practised · ' +
      dueShelf().length +
      ' due</p></div>'
    main.append(workshop)
    workshop.append(button('Word bank', wordLibraryPage, 'soft'))
    progressTools()
    return
  }
  if (tab === 4) {
    main.innerHTML = `<div class="pageTitle"><small>${name} · Skill practice</small><h1>Pick a challenge</h1><p>Use your own voice, work on a tricky word or play a quick round.</p></div><div class="cards practice"></div><h2>Stories & speaking tasks</h2><div id="projects"></div>`
    activities('.practice', true)
    append('.practice', 'Conversations · Beginner to advanced', closeScene, 'soft')
    chapters.forEach((c, i) => {
      const box = document.createElement('section')
      box.className = 'box project'
      box.innerHTML = '<h3>' + c + '</h3><div class="flex"></div>'
      el('#projects').append(box)
      for (const [label, fn] of [
        ['Listen & read', story],
        ['Role-play', project],
        ['Check yourself', checkpoint],
      ]) {
        const b = button(
          label,
          () => {
            chapter = i
            fn()
          },
          'soft',
        )
        box.lastElementChild.append(b)
      }
    })
    return
  }
  const welcome = course[speakingLesson()][0]
  main.innerHTML = `<div class="landing"><div class="pageTitle flex between"><h1>My ${name} journey</h1><span class="progressCount">${stats.completed.length} / 30 lessons</span></div>
 <section class="banner">${sky}<div class="friend">${plushMiso}</div>
 <div class="overline">${ico('audio-lines')} Voice lesson</div><h2>Speak with Miso</h2><p>${welcome} · Listen, repeat and try it yourself.</p>
 <a class="cta" href="${speakLink()}">${ico('mic')} ${voicePosition() ? 'Resume · ' + (voicePosition().step + 1) + ' of 5' : 'Start speaking'}</a></section>
 <div class="layout"><div class="path"><div class="between flex"><h2>Lesson path</h2><button id="jump" class="link">${ico('map-pin')} ${stats.level === 30 ? 'Last lesson' : 'Continue'}</button></div><div id="road"></div></div>
 <div class="rail"><section class="box routes"><h3>Jump to a topic</h3><div id="map"></div></section>${daily}<section class="box quick"><h3>Quick practice</h3><div id="quick"></div></section></div></div></div>`
  if (course[stats.last]) {
    const n = stats.last
    const resume = append(
      '.path',
      'Continue · ' + course[n][0],
      () => (stats.rounds?.[n] ? resumeRound(n) : intro(n)),
      'primary resume',
    )
    el('.path').prepend(resume)
  }
  const road = el('#road')
  chapters.forEach((c, i) => {
    const group = document.createElement('section')
    group.className = 'group'
    group.id = 'group' + i
    group.innerHTML =
      '<div class="groupHeading"><span>' +
      String(i + 1).padStart(2, '0') +
      '</span><h3>' +
      c +
      '</h3><span>' +
      chapterDone(i) +
      '/5</span></div>'
    road.append(group)
    const jump = append('#map', '', () => group.scrollIntoView({ block: 'start' }))
    jump.innerHTML = '<span>0' + (i + 1) + '</span>' + c + ico('chevron-right')
    for (let j = 0; j < 5; j++) {
      const n = i * 5 + j,
        done = stats.completed.includes(n),
        next = stats.level === n
      const b = document.createElement('button')
      b.id = 'lesson' + n
      b.className = 'row ' + (next ? 'primary' : done ? 'completed' : '')
      b.innerHTML = `<div class="tile t${j}">${ico(done ? 'check' : symbols[n])}</div><div><b>${course[n][0]}</b><span>${done ? 'Completed' : 'Lesson ' + (n + 1)} · 4 expressions</span></div><span class="go">${next ? 'Start ' : done ? 'Review ' : ''}${ico('chevron-right')}</span>`
      b.onclick = () => {
        chapter = i
        intro(n)
      }
      group.append(b)
    }
    const links = document.createElement('div')
    links.className = 'extras'
    for (const [label, icon, fn] of [
      ['Story', 'headphones', story],
      ['Role-play', 'mic', project],
      ['Quiz', 'trophy', checkpoint],
    ]) {
      const b = button(
        '',
        () => {
          chapter = i
          fn()
        },
        'soft',
      )
      b.innerHTML = ico(icon) + label
      links.append(b)
    }
    group.append(links)
  })
  el('#jump').onclick = () => {
    if (course[stats.last])
      return stats.rounds?.[stats.last] ? resumeRound(stats.last) : intro(stats.last)
    const b = el('#lesson' + u)
    b.scrollIntoView({ block: 'center' })
    b.focus({ preventScroll: true })
  }
  activities('#quick', false)
  pathSwitch()
  if (!recordBook().selected) addWorkshop(el('.landing .pageTitle'))
  if (/^#pack-\d+$/.test(location.hash)) {
    const n = Number(location.hash.split('-')[1])
    history.replaceState(null, '', location.href.split('#')[0])
    if (topics[n]) topicPage(n)
  }
  if (section != null) el('#group' + section)?.scrollIntoView({ block: 'start' })
}
function activities(parent, full) {
  const u = Math.min(stats.level, 29),
    review = due()
  const options = [
    [
      'review',
      'rotate-ccw',
      'Quick review',
      review.length ? review.length + ' ready to revisit' : 'Refresh familiar words',
      () => start(u, mix(review.length ? review : studied()).slice(0, 8)),
    ],
    [
      'script',
      'pencil',
      'Script lab',
      'Trace ' + scriptSets[lang][0] + ' characters',
      () => scriptLab(),
    ],
    ['open-pairs', 'layers', 'Pair puzzle', 'Match five expressions', matchGame],
    ['studio', 'headphones', 'Voice studio', 'Record and compare', () => studio(u, 0)],
    ['roleplay', 'mic', 'Role-play', 'Practise a real conversation', project],
    [
      'warm',
      'mic',
      'Question words',
      'What, where, when and why',
      () => (location.href = 'pet.html?lang=' + lang + '&topic=-1'),
    ],
  ]
  options.slice(0, full ? 6 : 3).forEach(([id, icon, label, desc, fn], i) => {
    const b = append(parent, '', fn, full ? 'exercise box' : 'action')
    b.id = id
    b.innerHTML =
      '<div class="tile t' +
      (i % 5) +
      '">' +
      ico(icon) +
      '</div><div><b>' +
      label +
      '</b><p>' +
      desc +
      '</p></div>' +
      ico('chevron-right')
  })
}
function append(selector, label, fn, cl = '') {
  const b = button(label, fn, cl)
  el(selector).append(b)
  return b
}
function panel(label, heading) {
  document.body.className = 'focused'
  cleanup()
  title(label, heading)
  const back = document.createElement('button')
  back.className = 'close'
  back.innerHTML = ico('x')
  back.setAttribute('aria-label', 'Back to learning path')
  back.onclick = () => (fromPage ? home(fromPage) : home(0, chapter))
  main.prepend(back)
}
function library() {
  wordLibrary()
}
function scriptLab() {
  const [name, v, c, k, note] = scriptSets[lang]
  panel('Script lab', name)
  main.insertAdjacentHTML(
    'beforeend',
    '<p>' +
      note +
      '</p><div class="trace"><span></span><canvas width="500" height="320" aria-label="Draw over the letter"></canvas></div><p id="letterWord" class="phonetic"></p><div class="flex" id="pen"></div><div id="letters"></div>',
  )
  const canvas = el('canvas'),
    ctx = canvas.getContext('2d')
  let drawing = false
  const clear = () => ctx.clearRect(0, 0, 500, 320)
  const draw = (e) => {
    const r = canvas.getBoundingClientRect()
    ctx.lineTo(((e.clientX - r.left) * 500) / r.width, ((e.clientY - r.top) * 320) / r.height)
    ctx.stroke()
  }
  ctx.lineWidth = 9
  ctx.strokeStyle = '#5d3fc2'
  ctx.lineCap = 'round'
  canvas.onpointerdown = (e) => {
    drawing = true
    canvas.setPointerCapture(e.pointerId)
    ctx.beginPath()
    draw(e)
  }
  canvas.onpointermove = (e) => {
    if (drawing) draw(e)
  }
  canvas.onpointerup = canvas.onpointercancel = () => (drawing = false)
  function traceWord(ch, play = true) {
    el('.trace span').textContent = ch
    const [word, meaning] = letterExamples[ch]
    el('#letterWord').textContent = ch + ' · ' + word + ' · ' + meaning
    if (play) playSeries(['letter' + clips[lang][ch]], 0.94)
  }
  traceWord(k.split(' ')[0], false)
  append('#pen', 'Clear', clear, 'soft')
  append('#pen', 'Hear the word', () => traceWord(el('.trace span').textContent), 'soft')
  ;[v, c, k].forEach((group, i) => {
    el('#letters').insertAdjacentHTML(
      'beforeend',
      '<h3>' +
        ['Vowels', 'Consonants', 'Vowel marks'][i] +
        '</h3><div class="keys" id="g' +
        i +
        '"></div>',
    )
    group.split(' ').forEach(
      (ch) =>
        (append('#g' + i, ch, () => {
          clear()
          traceWord(ch)
          canvas.scrollIntoView({ block: 'center' })
        }).lang = codes[lang]),
    )
  })
}
function studio(u, i) {
  panel('Voice studio', course[u][0])
  const row = course[u][1][i]
  main.insertAdjacentHTML(
    'beforeend',
    `<div class="sample"><div class="word" lang="${codes[lang]}">${row[lang]}</div><p>${row[0]}</p>${audioButton(u, i)}</div><p>Listen, say it aloud and compare your rhythm. Your recording stays on this page and clears when you leave.</p><audio controls hidden></audio><p id="rec" role="status">Up to 15 seconds</p>`,
  )
  const target = el('audio'),
    note = el('#rec')
  const b = button(
    'Record my voice',
    async () => {
      if (recorder?.state === 'recording') {
        recorder.stop()
        return
      }
      b.disabled = true

      example?.pause()
      target.pause()
      try {
        const input = await navigator.mediaDevices.getUserMedia({ audio: true })
        if (!b.isConnected) {
          input.getTracks().forEach((t) => t.stop())
          return
        }
        stream = input
        const rec = (recorder = new MediaRecorder(input)),
          chunks = []
        rec.ondataavailable = (e) => chunks.push(e.data)
        rec.onstop = () => {
          input.getTracks().forEach((t) => t.stop())
          if (!b.isConnected) return
          if (audioUrl) URL.revokeObjectURL(audioUrl)
          target.src = audioUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
          target.hidden = false
          note.textContent = 'Play your recording, then listen to the example again.'
          b.textContent = 'Record again'
        }
        rec.start()
        b.textContent = 'Stop recording'
        note.textContent = 'Listening…'
        setTimeout(() => {
          if (rec.state === 'recording') rec.stop()
        }, 15000)
      } catch {
        stream?.getTracks().forEach((t) => t.stop())
        note.textContent = 'Allow microphone access in a supported browser over HTTPS.'
      } finally {
        b.disabled = false
      }
    },
    'primary',
  )
  button(
    'Next expression',
    () => studio((u + Math.floor((i + 1) / 4)) % course.length, (i + 1) % 4),
    'soft',
  )
}
function story() {
  const [u, question, opts] = stories[chapter],
    rows = course[u][1]
  panel('Story break', course[u][0])
  main.insertAdjacentHTML(
    'beforeend',
    '<div class="sample">' +
      rows.map((r) => '<p lang="' + codes[lang] + '">' + r[lang] + '</p>').join('') +
      '</div>',
  )
  button('Listen to the story', () => playSeries(rows.map((r) => clips[lang][r[lang]])), 'soft')
  main.insertAdjacentHTML('beforeend', '<h3>' + question + '</h3>')
  const bs = mix(opts).map((o) =>
    button(o, () => {
      if (o !== opts[0]) {
        bs.find((b) => b.textContent === o).className = 'bad'
        el('#notice').textContent = 'Look for a clue in the story and try again.'
        return
      }
      bs.forEach((b) => (b.disabled = true))
      el('#notice').textContent = ''
      main.insertAdjacentHTML(
        'beforeend',
        '<p role="status">Correct! ' + rows.map((r) => r[0]).join(' ') + '</p>',
      )
      button('Back to path', () => home(0, chapter), 'primary')
    }),
  )
}
function intro(i, requested) {
  const [name, rows] = course[i]
  const k = requested ?? stats.cards?.[i] ?? 0
  const id = 4 * i + k,
    row = rows[k],
    [scene] = guide[id],
    segments = guide[id][lang]
  const saved = stats.rounds?.[i]
  stats.last = i
  stats.cards ??= {}
  stats.cards[i] = k
  storage(true)
  panel('Lesson ' + (i + 1) + ' · ' + (k + 1) + ' of 4', name)
  main.insertAdjacentHTML(
    'beforeend',
    `
 <div class="learnsteps">${rows.map((r, j) => `<button data-index="${j}" aria-label="Expression ${j + 1}" aria-pressed="${k === j}">${j + 1}</button>`).join('')}</div>
 <div class="moment"><img src="miso.webp" alt=""><p>${scene}</p></div>
 <section class="lessoncard"><small>${segments.length > 1 ? 'Tap a part to hear it' : 'Listen and repeat'}</small>
 <div class="glosses">${segments.map(([piece, meaning], j) => `<button data-part="${j}"><b lang="${codes[lang]}">${piece}</b><span>${meaning}</span></button>`).join('')}</div>
 <div class="fullExample"><b lang="${codes[lang]}">${row[lang]}</b><div class="phonetic">${readings[id][lang - 1]}</div><p>${row[0]}</p></div>
 <div class="listenrow"><button class="soft" id="whole">${ico('volume-2')} Listen</button><button class="soft" id="slowly">${ico('turtle')} Slower</button></div></section>
 `,
  )
  for (const b of main.querySelectorAll('[data-index]'))
    b.onclick = () => intro(i, +b.dataset.index)
  for (const b of main.querySelectorAll('[data-part]'))
    b.onclick = () => {
      const [piece, meaning] = segments[b.dataset.part]
      main.querySelectorAll('[data-part]').forEach((x) => x.classList.toggle('heard', x === b))
      playSeries([clips[lang][piece], glossClips[meaning]].filter(Boolean))
    }
  el('#whole').onclick = () => sound(row[lang])
  el('#slowly').onclick = () => sound(row[lang], 0.78)
  if (saved)
    button(
      saved.queue.length
        ? 'Resume practice · ' + (saved.total - saved.queue.length + 1) + ' of ' + saved.total
        : 'Finish practice',
      () => resumeRound(i),
      'primary',
    )
  button(
    k === 3 ? 'Check and practise' : 'Try this expression',
    () => quickCheck(i, k),
    saved ? 'soft' : 'primary',
  )
  main.insertAdjacentHTML('beforeend', '<p class="contextNote">' + patterns[i] + '</p>')
  button(
    k === 3 ? 'Review the first expression' : 'Next expression',
    () => intro(i, (k + 1) % 4),
    'soft',
  )
  main.insertAdjacentHTML(
    'beforeend',
    '<a class="soft" href="pet.html?lang=' +
      lang +
      '&topic=' +
      i +
      '&at=' +
      k +
      '">' +
      ico('mic') +
      ' Say it with Miso</a>',
  )
  if (k !== 3 && !saved) button('I know these · Start practice', () => start(i), 'link')
  main.insertAdjacentHTML(
    'beforeend',
    '<details><summary>More about this pattern</summary><p>' +
      tips[i] +
      ' ' +
      tipsFor(i) +
      '</p></details>',
  )
}
function quickCheck(i, k) {
  const row = course[i][1][k],
    id = i * 4 + k
  panel('Try it · ' + (k + 1) + ' of 4', guide[id][0])
  const choices = mix(course[i][1])
  main.insertAdjacentHTML(
    'beforeend',
    '<div class="moment"><img src="miso.webp" alt=""><p>Which expression fits? Listen to your choice.</p></div><div id="inputs"></div><p id="reason" role="status"></p>',
  )
  for (const r of choices) {
    const b = append('#inputs', r[lang], () => {
      sound(r[lang])
      const ok = r === row
      b.className = ok ? 'good' : 'bad'
      el('#reason').textContent = r[lang] + ' · ' + r[0] + (ok ? '' : ' — Try another choice.')
      if (!ok) return
      main.querySelectorAll('#inputs button').forEach((x) => (x.disabled = true))
      const next = k === 3 ? () => start(i) : () => intro(i, k + 1)
      if (k < 3) {
        stats.cards[i] = k + 1
        storage(true)
      }
      button(k === 3 ? 'Start practice' : 'Next expression', next, 'primary').focus()
    })
    b.lang = codes[lang]
  }
  button('Hear the example', () => sound(row[lang]), 'soft')
}
function saveRound(pending) {
  if (session.review) return
  stats.rounds ??= {}
  stats.rounds[unit] = { queue: pending, errors, wrong: [...wrong], ...session }
  stats.last = unit
  storage(true)
}
function resumeRound(i) {
  const saved = stats.rounds?.[i]
  if (!saved) return intro(i)
  unit = i
  errors = saved.errors
  wrong = new Set(saved.wrong)
  queue = saved.queue.slice()
  session = { total: saved.total, review: false, ids: saved.ids }
  if (!queue.length) return finish()
  ask()
}
function start(i, items) {
  unit = i
  errors = 0
  wrong = new Set()
  queue = items
    ? items.map((id, j) => [id, (j + 1) % 4])
    : [0, 1, 2, 3, 1, 3, 0, 2].map((q, j) => [4 * i + q, [0, 1, 0, 1, 2, 3, 3, 2][j]])
  session = { total: queue.length, review: !!items, ids: [...new Set(queue.map((x) => x[0]))] }
  ask()
}
const normal = (s) =>
  s
    .normalize('NFC')
    .trim()
    .replace(/[!?.,।]/g, '')
    .replace(/\s+/g, ' ')
function ask() {
  saveRound(queue.slice())
  const [id, kind] = queue.shift(),
    u = Math.floor(id / 4),
    q = id % 4,
    [name, rows] = course[u],
    row = rows[q]
  const parts = row[lang].split(' '),
    mode = kind === 2 && parts.length === 1 ? 3 : kind
  const answer = mode < 2 ? row[0] : row[lang]
  const n = session.total - queue.length
  panel(
    (session.review ? 'Review' : name) + ' · ' + n + ' / ' + session.total,
    ['Find the meaning', 'Listen & choose', 'Build the sentence', 'Choose the expression'][mode],
  )
  main.insertAdjacentHTML(
    'beforeend',
    `<div class="meter"><i style="width:${((n - 1) * 100) / session.total}%"></i></div><div class="prompt flex">${plushMiso}<div>${mode === 1 ? '<button id="listen" class="soft">Play audio</button><details><summary>Show transcript</summary>' + row[lang] + '</details>' : '<b lang="' + codes[mode ? 0 : lang] + '">' + row[mode ? 0 : lang] + '</b>' + (mode ? '' : audioButton(u, q))}</div></div><div id="inputs"></div>`,
  )
  let settled = false
  function evaluate(value, assisted = false) {
    if (settled) return
    settled = true
    const correct = normal(value) === normal(answer)
    if (!correct || assisted) wrong.add(id)
    if (!correct) {
      errors++
      queue.push([id, mode === 3 ? 0 : kind])
    }
    el('#inputs')
      .querySelectorAll('button,input')
      .forEach((b) => {
        b.disabled = true
        if (b.dataset.opt === answer) b.className = 'good'
        else if (b.dataset.opt === value) b.className = 'bad'
      })
    main.classList.add(correct ? 'win' : 'try')
    main.insertAdjacentHTML(
      'beforeend',
      '<div class="result" role="status"><b>' +
        (correct ? (assisted ? 'Good practice!' : 'Nicely done!') : 'Let’s revisit that.') +
        '</b><p>' +
        row[lang] +
        ' · ' +
        row[0] +
        '</p><p>' +
        readings[id][lang - 1] +
        '</p></div>',
    )
    saveRound(queue.slice())
    button(queue.length ? 'Continue' : 'Finish', queue.length ? ask : finish, 'primary').focus()
  }
  if (mode === 1) {
    el('#listen').onclick = () => sound(row[lang])
    sound(row[lang])
  }
  function options(assisted = false) {
    el('#inputs').replaceChildren()
    mix(rows).forEach((r) => {
      const a = r[mode < 2 ? 0 : lang]
      const b = append('#inputs', a, () => evaluate(a, assisted))
      b.dataset.opt = a
      b.lang = codes[mode < 2 ? 0 : lang]
    })
  }
  if (mode !== 2) options()
  if (mode === 2) {
    el('#inputs').innerHTML =
      '<div id="sentence" class="keys"></div><div class="keys" id="tokens"></div>'
    const check = append(
      '#inputs',
      'Check sentence',
      () => evaluate([...el('#sentence').children].map((b) => b.textContent).join(' ')),
      'primary',
    )
    check.disabled = true
    mix(parts).forEach((word) => {
      const b = append('#tokens', word, () => {
        el(b.parentNode.id === 'tokens' ? '#sentence' : '#tokens').append(b)
        check.disabled = !!el('#tokens').children.length
      })
      b.lang = codes[lang]
    })
  }
}
function finish() {
  if (!session.review) {
    delete stats.rounds?.[unit]
    delete stats.cards?.[unit]
    if (stats.last === unit) delete stats.last
  }
  const fresh = !session.review && !stats.completed.includes(unit)
  if (fresh) {
    stats.completed.push(unit)
    stats.level = firstPending()
  }
  if (!stats.dates.includes(day())) stats.dates.push(day())
  for (const id of session.ids) {
    const old = stats.review[id],
      stage = wrong.has(id) ? 0 : old ? Math.min(4, old[1] + Number(old[0] <= day())) : 0
    stats.review[id] = [day() + [1, 3, 7, 14, 30][stage], stage]
  }
  storage(true)
  panel(
    fresh ? 'Lesson complete · +20 XP' : session.review ? 'Review complete' : 'Practice complete',
    session.total + ' correct · ' + errors + (errors === 1 ? ' retry' : ' retries'),
  )
  main.classList.add('reward', 'win')
  main.insertAdjacentHTML('afterbegin', plushMiso)
  main.insertAdjacentHTML(
    'beforeend',
    '<p>' +
      (stats.completed.length === course.length
        ? 'Path complete! Try a role-play or a new story.'
        : 'Your next review is scheduled in the practice studio.') +
      '</p>',
  )
  button('Back to path', () => home(), 'primary')
  if (stats.level === 30) button('Continue to conversations', closeScene, 'soft')
  main.insertAdjacentHTML(
    'beforeend',
    '<a class="soft" href="pet.html?lang=' +
      lang +
      '&topic=' +
      unit +
      '">Practise with Miso ' +
      ico('mic') +
      '</a>',
  )
}
window.addEventListener('pagehide', cleanup)
lang = preferred()
if (![1, 2, 3].includes(lang)) choose()
else if (location.hash === '#speak') location.replace('pet.html?lang=' + lang)
else home(location.hash === '#practice' ? 4 : location.hash === '#settings' ? 3 : 0)
if (lang && /^#conversation-\d+$/.test(location.hash)) {
  const id = +location.hash.split('-')[1]
  if (scenes[id]) {
    history.replaceState(null, '', location.href.split('#')[0])
    performanceTask(id)
  }
}
document.addEventListener('click', (event) => {
  const b = event.target.closest('button')
  if (!b) return
  if (b.dataset.page != null) home(+b.dataset.page)
  if (b.dataset.word != null) sound(course[b.dataset.unit][1][b.dataset.word][lang])
})
function progressTools() {
  const section = document.createElement('section')
  section.className = 'box'
  section.style.marginTop = '24px'
  section.innerHTML =
    '<h3>Manage this course</h3><p>Save your progress before switching to a new phone link. Backups contain completed lessons, practice dates and review schedules.</p><div class="flex" style="flex-wrap:wrap;margin-top:14px"><button class="soft" id="save">Save backup</button><button class="soft" id="restore">Restore backup</button><button id="erase">Reset course</button></div>'
  main.append(section)
  el('#save').onclick = () => {
    const file = new Blob(
      [
        JSON.stringify({
          version: 1,
          lang,
          level: stats.level,
          completed: stats.completed,
          conversations: recordBook(),
          workshop: progressShelf(),
          spoken: spokenLessons(),
          dates: stats.dates,
          review: stats.review,
        }),
      ],
      { type: 'application/json' },
    )
    const a = document.createElement('a')
    a.href = URL.createObjectURL(file)
    a.download = 'boli-' + codes[lang] + '.json'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 30000)
  }
  el('#restore').onclick = () => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = async () => {
      try {
        const f = input.files[0]
        if (!f || f.size > 100000) throw Error()
        const data = JSON.parse(await f.text())
        if (
          data.version !== 1 ||
          data.lang !== lang ||
          !valid(data.level) ||
          !Array.isArray(data.dates) ||
          !data.dates.every((n) => Number.isInteger(n) && n >= 0 && n <= day())
        )
          throw Error()
        const spoken = data.spoken ?? []
        if (!Array.isArray(spoken) || spoken.some((i) => !valid(i) || i === course.length))
          throw Error()
        for (const [id, r] of Object.entries(data.review || {}))
          if (
            /^\d{1,3}$/.test(id) &&
            +id < 120 &&
            Array.isArray(r) &&
            r.length === 2 &&
            Number.isInteger(r[0]) &&
            r[0] <= day() + 30 &&
            Number.isInteger(r[1]) &&
            r[1] >= 0 &&
            r[1] <= 4
          )
            stats.review[id] ??= r
        const passed = data.completed ?? Array.from({ length: data.level }, (_, i) => i)
        if (!Array.isArray(passed) || passed.some((i) => !valid(i) || i === course.length))
          throw Error()
        localStorage.setItem(
          'boli-talk-' + lang,
          JSON.stringify([...new Set([...spokenLessons(), ...spoken])]),
        )
        stats.completed = [...new Set([...stats.completed, ...passed])]
        mergeConversations(data.conversations)
        restoreShelf(data.workshop)
        stats.level = firstPending()
        stats.dates = [...new Set([...stats.dates, ...data.dates])]
        storage(true)
        home(3)
        el('#notice').textContent = 'Progress merged.'
      } catch {
        el('#notice').textContent = 'Choose a valid backup for the selected language.'
      }
    }
    input.click()
  }
  el('#erase').onclick = () => {
    if (!confirm('Erase progress for ' + languages[lang] + ' on this device?')) return
    stats.level = 0
    stats.completed = []
    delete stats.cards
    delete stats.rounds
    delete stats.workshop
    delete stats.conversations
    delete stats.last
    try {
      localStorage.removeItem('boli-position-' + lang)
      scenes.forEach((_, i) => localStorage.removeItem('boli-turn-' + lang + '-' + i))
      localStorage.removeItem('boli-next-' + lang)
      localStorage.removeItem('boli-last-live-' + lang)
      course.forEach((_, i) => {
        localStorage.removeItem('boli-position-' + lang + '-' + i)
        localStorage.removeItem('boli-live-' + lang + '-' + i)
      })
    } catch {}
    try {
      localStorage.removeItem('boli-talk-' + lang)
    } catch {}
    stats.dates = []
    stats.review = {}
    storage(true)
    home(3)
  }
}

function roleplay(turn = 0) {
  const paths = [
    [0, 13, 15, 12],
    [39, 30, 24],
    [40, 49, 52],
    [65, 73, 77],
    [91, 93, 97],
    [108, 111, 118],
  ]
  const path = paths[chapter],
    id = path[turn],
    u = Math.floor(id / 4),
    r = course[u][1][id % 4]
  panel(
    'Role-play · ' + (turn + 1) + ' / ' + path.length,
    [
      'New introductions',
      'Lunch with a friend',
      'Visiting home',
      'Yesterday and tomorrow',
      'Reschedule a film',
      'Plan a meeting',
    ][chapter],
  )
  main.insertAdjacentHTML(
    'beforeend',
    '<div class="moment"><img src="miso.webp" alt=""><p>' +
      guide[id][0] +
      '</p></div><p>Say your reply aloud. Then choose what you said.</p><div id="inputs"></div><p id="reason" role="status"></p>',
  )
  for (const other of mix(course[u][1])) {
    const b = append('#inputs', other[lang], () => {
      sound(other[lang])
      const ok = other === r
      b.className = ok ? 'good' : 'bad'
      el('#reason').textContent = other[0] + (ok ? ' · That fits!' : ' · Try a different reply.')
      if (!ok) return
      main.querySelectorAll('#inputs button').forEach((b) => (b.disabled = true))
      button(
        turn + 1 === path.length ? 'Finish role-play' : 'Next turn',
        () => (turn + 1 === path.length ? home(4) : roleplay(turn + 1)),
        'primary',
      )
    })
    b.lang = codes[lang]
  }
  button('Hear a hint', () => sound(r[lang], 0.78), 'soft')
}
function project() {
  roleplay()
}
function matchGame() {
  const list = mix(Array.from({ length: 20 }, (_, i) => i + chapter * 20)).slice(0, 5)
  panel(chapters[chapter] + ' · Pair puzzle', 'Find five pairs')
  main.insertAdjacentHTML(
    'beforeend',
    '<p id="pairs" role="status">Pick an expression, then its meaning.</p><div class="pairs"><div id="left"></div><div id="right"></div></div>',
  )
  let first = null,
    done = 0,
    attempts = 0
  for (const column of ['left', 'right'])
    for (const id of mix(list)) {
      const row = course[Math.floor(id / 4)][1][id % 4]
      const b = append('#' + column, row[column === 'left' ? lang : 0], () => {
        if (first?.column === column || !first) {
          first?.b.classList.remove('soft')
          first = { id, b, column }
          b.classList.add('soft')
          el('#pairs').textContent = 'Find the match in the other column.'
          return
        }
        attempts++
        if (id === first.id) {
          first.b.disabled = b.disabled = true
          first.b.className = b.className = 'matched'
          done++
          el('#pairs').textContent = done + ' of 5 pairs found.'
          if (done === 5) {
            el('#pairs').textContent = 'All five pairs in ' + attempts + ' tries!'
            button('Play another round', matchGame, 'primary')
            button('Return to lessons', () => home(0, chapter), 'soft')
          }
        } else {
          el('#pairs').textContent = 'Try another pair. Listen to the expression again.'
          const missed = column === 'left' ? id : first.id
          sound(course[Math.floor(missed / 4)][1][missed % 4][lang])
          first.b.classList.remove('soft')
        }
        first = null
      })
      b.lang = column === 'left' ? codes[lang] : 'en'
    }
}

function checkpoint() {
  const questions = mix(
    Array.from({ length: 5 }, (_, n) => [chapter * 5 + n, Math.floor(Math.random() * 4)]),
  )
  const missed = []
  let turn = 0
  function next() {
    if (turn === questions.length) {
      panel('Topic check', 'Use a new sentence')
      const task = transfer[chapter]
      main.insertAdjacentHTML(
        'beforeend',
        '<p>Say it aloud first, then reveal the example.</p><h3>' + task[0] + '</h3>',
      )
      const compare = button(
        'Reveal the example',
        () => {
          compare.remove()
          main.insertAdjacentHTML(
            'beforeend',
            '<div class="sample"><small>One possible answer</small><h3 lang="' +
              codes[lang] +
              '">' +
              task[lang] +
              '</h3><p>' +
              grammar[lang][chapter] +
              '</p></div>',
          )
          button('Listen to the example', () => sound(task[lang]), 'soft')
          button(
            'See results',
            () => {
              panel('Topic check', 'You recognised ' + (5 - missed.length) + ' of 5')
              main.insertAdjacentHTML(
                'beforeend',
                '<p>The open translation is for self-review. Your score covers the five recognition questions.</p>',
              )
              if (missed.length) {
                for (const id of missed) {
                  const [topic, rows] = course[Math.floor(id / 4)],
                    row = rows[id % 4]
                  main.insertAdjacentHTML(
                    'beforeend',
                    '<div class="sample"><small>' +
                      topic +
                      '</small><p>' +
                      row[lang] +
                      ' · ' +
                      row[0] +
                      '</p></div>',
                  )
                }
                button(
                  'Practise missed expressions',
                  () => start(Math.floor(missed[0] / 4), missed),
                  'primary',
                )
              } else button('Try a role-play', project, 'primary')
              button('Back to lessons', () => home(0, chapter), 'soft')
            },
            'primary',
          )
        },
        'primary',
      )
      return
    }
    const [u, q] = questions[turn],
      rows = course[u][1],
      reverse = turn % 2
    panel('Topic check · ' + (turn + 1) + ' of 5', rows[q][reverse ? 0 : lang])
    main.insertAdjacentHTML(
      'beforeend',
      '<p>Choose the meaning. Review your results at the end.</p>',
    )
    mix(rows).forEach((r) =>
      button(
        r[reverse ? lang : 0],
        () => {
          if (r !== rows[q]) missed.push(4 * u + q)
          turn++
          next()
        },
        '',
        reverse ? lang : 0,
      ),
    )
  }
  next()
}
window.addEventListener('hashchange', () => {
  if (lang && ['#words', '#conversations'].includes(location.hash)) home(0)
})
