// Conversation progress is separate from core XP and from speech recognition.
const stages = ['Beginner', 'Everyday', 'Intermediate', 'Advanced']
const themes = [
  'Handle a first exchange',
  'Explain what happened',
  'Repair a misunderstanding',
  'Defend a point of view',
]
const projectsByStage = [
  [
    'A visitor in town',
    'A friend arrives by train. Agree where to meet, correct a mistaken time and order a drink.',
    'The café has closed. Where else could you meet?',
    'Greet and ask a question',
    'Correct the time',
    'Suggest another place',
  ],
  [
    'A disrupted journey',
    'A visitor has missed the bus. Explain what happened, ask about another route and agree a new arrival time.',
    'The next bus is full. Your friend cannot wait another hour.',
    'Sequence two past events',
    'Ask about an alternative',
    'Make a clear commitment',
  ],
  [
    'A change at work',
    'Two colleagues received different meeting instructions. Explain each version, apologise for the confusion and agree on a plan.',
    'The original organiser cannot be reached. Decide what to tell the group.',
    'Attribute each report',
    'Explain a condition',
    'Confirm an agreement',
  ],
  [
    'A town hall debate',
    'A town has money for either a late bus or longer library hours. Make a case, give evidence and explain who loses out.',
    'A resident says your evidence excludes shift workers. Summarise their concern before revising your proposal.',
    'Separate facts from assumptions',
    'Answer an objection fairly',
    'Specify how to evaluate the change',
  ],
]
const band = (i) => Math.floor(i / 6)
const clipFor = (i, n) => 'c' + lang + '-' + i + '-' + n
const roomLink = (i, guided = true) =>
  'pet.html?lang=' + lang + '&scene=' + i + (guided ? '&guided=1' : '')
function recordBook() {
  return (stats.conversations ??= { units: {}, reviews: {}, projects: {} })
}
function logFor(i) {
  return (recordBook().units[i] ??= {})
}
function evidence(i) {
  const u = logFor(i)
  return [u.listen, u.vocab, u.grammar, u.transfer, u.spoken].filter(Boolean).length
}
function totalScenes() {
  return scenes.filter((_, i) => evidence(i) === 5).length
}
function saveWork() {
  if (!stats.dates.includes(day())) stats.dates.push(day())
  storage(true)
}
function conversationPage(label, title, back) {
  panel(label, title)
  el('.close').onclick = back
}
function html(s) {
  main.insertAdjacentHTML('beforeend', s)
}
function closeScene() {
  recordBook().selected = true
  storage(true)
  home(0)
}
function pathSwitch() {
  const section = el('.landing')
  section.insertAdjacentHTML(
    'afterbegin',
    '<div class="switcher"><button aria-pressed="true" id="basePath">Core lessons</button><button aria-pressed="false" id="speakPath">Conversations</button></div>',
  )
  el('#speakPath').onclick = openPath
  el('#basePath').onclick = () => {
    recordBook().selected = false
    storage(true)
    home(0)
  }
  if (location.hash === '#conversations') {
    history.replaceState(null, '', location.href.split('#')[0])
    openPath()
  } else if (recordBook().selected) openPath()
}
function dueTerms() {
  return Object.keys(recordBook().reviews)
    .map(Number)
    .filter((id) => recordBook().reviews[id][0] <= day())
}
function openPath() {
  const book = recordBook()
  book.selected = true
  storage(true)
  el('#speakPath').setAttribute('aria-pressed', 'true')
  el('#basePath').setAttribute('aria-pressed', 'false')
  for (const child of [...el('.landing').children]) if (!child.matches('.switcher')) child.remove()
  const current = Number.isInteger(book.current)
    ? book.current
    : Math.max(
        0,
        scenes.findIndex((s, i) => evidence(i) < 5),
      )
  el('nav a').href = canTalk() ? chatURL() : roomLink(current)
  const count = totalScenes()
  el('.landing').insertAdjacentHTML(
    'beforeend',
    `<div class="pageTitle flex between"><h1>Speak ${languages[lang]}</h1><span class="progressCount">${count} / ${scenes.length} scenes</span></div>
 <section class="banner">${sky}<div class="friend">${plushMiso}</div><div class="overline">${ico('mic')} ${stages[band(current)]}</div><h2>${scenes[current].title}</h2><p>${scenes[current].goal}</p><button id="beginScene" class="cta">${book.current == null ? 'Start here' : 'Continue'} ${ico('arrow-right')}</button></section>
 <div class="levels"></div><div class="layout"><div class="path" id="tracks"></div><div class="rail"><div class="box" id="dailyTalk"><h3>Recall practice</h3><p>${dueTerms().length} words and phrases due</p><p>${scenes.filter((_, i) => logFor(i).firstListen).length} of ${scenes.filter((_, i) => logFor(i).transfer).length} messages answered on the first try with one play</p></div><div class="box"><h3>How to practise</h3><p>Listen without reading. Learn the key words, check the grammar, then take a role with Miso. Each level ends with a new situation.</p></div></div></div>`,
  )
  addWorkshop(el('.landing .pageTitle'))
  el('#beginScene').onclick = () => sceneHub(current)
  if (dueTerms().length) el('.levels').after(el('#dailyTalk'))
  append('#dailyTalk', 'Review words', () => reviewTerms(), 'soft')
  if (scenes.some((s, i) => logFor(i).vocab))
    append('#dailyTalk', 'Speak from memory', speakFromMemory, 'soft')
  stages.forEach((name, j) => {
    append('.levels', name, () => el('#band' + j).scrollIntoView({ block: 'start' }), 'soft')
    const block = document.createElement('section')
    block.id = 'band' + j
    block.className = 'group'
    block.innerHTML = `<div class="groupHeading"><span>0${j + 1}</span><h3>${name}</h3><span>${scenes.slice(j * 6, j * 6 + 6).filter((s, k) => evidence(j * 6 + k) === 5).length}/6</span></div><p class="aim">${themes[j]}</p>`
    el('#tracks').append(block)
    for (let i = j * 6; i < j * 6 + 6; i++) {
      const b = document.createElement('button')
      b.className = 'row ' + (current === i ? 'primary' : '')
      b.innerHTML = `<div class="tile t${i % 5}">${ico(evidence(i) === 5 ? 'check' : 'headphones')}</div><div><b>${scenes[i].title}</b><span>${scenes[i].focus}</span></div><span class="go">${evidence(i)}/5 ${ico('chevron-right')}</span>`
      b.onclick = () => sceneHub(i)
      block.append(b)
    }
    append(
      '#band' + j,
      (book.projects[j] ? '✓ ' : '') + 'Speaking test · ' + projectsByStage[j][0],
      () => challenge(j),
      'soft cap',
    )
  })
  window.scrollTo(0, 0)
}
function sceneHub(i) {
  const s = scenes[i],
    u = logFor(i),
    book = recordBook()
  book.current = i
  book.selected = true
  storage(true)
  conversationPage(stages[band(i)] + ' · Conversation ' + (i + 1), s.title, closeScene)
  html(
    `<div class="moment"><img src="miso.webp" alt=""><p>${s.goal}</p></div><div class="tasks"></div>`,
  )
  const preview = document.createElement('details')
  preview.className = 'dialogue'
  preview.innerHTML =
    '<summary>Preview six key expressions</summary>' +
    s.turns
      .map(
        (r, n) =>
          `<button data-line="${n}"><b>${r[lang + 4]} · ${r[4]}</b><span>${r[lang]}</span><span>${r[0]}</span></button>`,
      )
      .join('')
  el('.tasks').before(preview)
  preview
    .querySelectorAll('button')
    .forEach((b) => (b.onclick = () => playSeries([clipFor(i, b.dataset.line)])))
  const tasks = [
    ['listen', 'Listen for detail', s.q, () => hearScene(i)],
    ['vocab', 'Learn six expressions', 'Hear each one in context', () => reviewTerms(i)],
    ['grammar', s.focus, 'Study the pattern and rebuild a reply', () => syntax(i)],
    [
      'transfer',
      'New voice message',
      u.transfer
        ? u.firstListen
          ? 'First try · one play'
          : 'Completed with support'
        : 'Use the pattern in a new setting',
      () => messageCheck(i),
    ],
    [
      'spoken',
      'Take a role with Miso',
      'Three turns, then a new situation',
      () => performanceTask(i),
    ],
  ]
  for (const [key, label, desc, fn] of tasks) {
    const b = append('.tasks', '', fn, 'row')
    b.innerHTML = `<div class="tile t${tasks.findIndex((t) => t[0] === key)}">${u[key] ? ico('check') : tasks.findIndex((t) => t[0] === key) + 1}</div><div><b>${label}</b><span>${desc}</span></div>${ico('chevron-right')}`
  }
  const next = tasks.find((t) => !u[t[0]])
  if (next) button('Continue · ' + next[1], next[3], 'primary')
  else
    button(
      (i + 1) % 6 ? 'Next conversation' : 'Take the speaking test',
      () => {
        book.current = Math.min(23, i + 1)
        storage(true)
        ;(i + 1) % 6 ? sceneHub(i + 1) : challenge(band(i))
      },
      'primary',
    )
  button('Back to all conversations', closeScene, 'soft')
}
function transcript(i) {
  const s = scenes[i]
  html(
    '<details class="dialogue"><summary>Read the conversation</summary>' +
      s.turns
        .map(
          (r, n) =>
            `<button data-audio="${n}"><small>${n % 2 ? 'You' : 'Miso'} · ${ico('volume-2')}</small><b lang="${codes[lang]}">${r[lang]}</b><span>${r[0]}</span></button>`,
        )
        .join('') +
      '</details>',
  )
  main
    .querySelectorAll('[data-audio]')
    .forEach((b) => (b.onclick = () => playSeries([clipFor(i, +b.dataset.audio)])))
}
function hearScene(i) {
  const s = scenes[i]
  conversationPage('Listening · ' + s.title, s.q, () => sceneHub(i))
  const run = (rate) =>
    playSeries(
      s.turns.map((_, n) => clipFor(i, n)),
      rate,
    )
  html(
    '<div class="listenrow"><button id="playAll" class="soft">Play dialogue</button><button class="soft" id="slowAll">Slower</button></div><div id="inputs"></div><p role="status" id="reason"></p>',
  )
  el('#playAll').onclick = () => run(1)
  el('#slowAll').onclick = () => run(0.8)
  let tries = 0
  for (const a of mix(s.answers)) {
    const b = append('#inputs', a, () => {
      if (a !== s.answers[0]) {
        tries++
        b.className = 'bad'
        b.disabled = true
        el('#reason').textContent = 'Listen again for the detail that changes the answer.'
        return
      }
      b.className = 'good'
      el('#reason').textContent = 'Yes. ' + a + '.'
      el('#inputs')
        .querySelectorAll('button')
        .forEach((x) => (x.disabled = true))
      const u = logFor(i)
      u.listen = true
      u.support = !!(tries || el('.dialogue').open)
      saveWork()
      button('Learn the expressions', () => reviewTerms(i), 'primary')
    })
  }
  transcript(i)
  run(1)
}
function scheduleWord(id, success) {
  const r = recordBook().reviews
  const prior = r[id]
  const n = success ? Math.min(4, prior ? prior[1] + Number(prior[0] <= day()) : 0) : 0
  r[id] = [day() + [1, 3, 7, 14, 30][n], n]
  saveWork()
}
function reviewTerms(i) {
  const targeted = Number.isInteger(i),
    book = recordBook()
  const all = Object.keys(book.reviews).map(Number)
  const ids = targeted
    ? Array.from({ length: 6 }, (_, j) => i * 6 + j)
    : mix(dueTerms().length ? dueTerms() : all.length ? all : [0, 1, 2, 3, 4, 5]).slice(0, 10)
  let learned = targeted ? (logFor(i).words || []).slice() : []
  if (learned.length === 6) learned = []
  const queue = ids.filter((n) => !learned.includes(n)),
    missed = new Set()
  function one() {
    const id = queue.shift(),
      scene = Math.floor(id / 6),
      n = id % 6,
      s = scenes[scene],
      r = s.turns[n]
    conversationPage(
      'Recall · ' + (learned.length + 1) + ' of ' + ids.length,
      r[lang + 4],
      targeted ? () => sceneHub(i) : closeScene,
    )
    html(
      `<div class="sample"><b lang="${codes[lang]}">${r[lang]}</b><p>What does the term above mean?</p></div><div id="inputs"></div><p id="reason" role="status"></p>`,
    )
    const hear = () => playSeries([clipFor(scene, n)])
    button('Hear in context', hear, 'soft')
    const pool = mix([...new Set(s.turns.map((t) => t[4]))].filter((x) => x !== r[4])).slice(0, 2)
    let tried = false
    const hint = button(
      'Show translation',
      () => {
        tried = true
        missed.add(id)
        hint.remove()
        el('.sample p').textContent = r[0]
      },
      'soft',
    )
    for (const a of mix([r[4], ...pool])) {
      const b = append('#inputs', a, () => {
        if (a !== r[4]) {
          missed.add(id)
          tried = true
          b.className = 'bad'
          b.disabled = true
          el('#reason').textContent = 'Try another meaning. Listen to the whole line for a clue.'
          return
        }
        hint.remove()
        b.className = 'good'
        el('#reason').textContent = r[0]
        main.querySelectorAll('#inputs button').forEach((x) => (x.disabled = true))
        if (tried) queue.push(id)
        else learned.push(id)
        if (targeted) {
          const u = logFor(i)
          u.words = learned.slice()
          if (!queue.length) u.vocab = true
        }
        scheduleWord(id, !missed.has(id))
        button(
          queue.length
            ? 'Next expression'
            : targeted
              ? 'Explore the grammar'
              : 'Back to conversations',
          queue.length ? one : targeted ? () => syntax(i) : closeScene,
          'primary',
        )
      })
    }
  }
  one()
}
function syntax(i) {
  const s = scenes[i]
  conversationPage('Grammar · ' + s.title, s.focus, () => sceneHub(i))
  html(
    '<div class="sample"><p>' +
      s.notes[lang] +
      '</p></div><p>Listen for the pattern in these turns.</p>',
  )
  transcript(i)
  el('.dialogue').open = true
  const b = button('Check the pattern', () => grammarCheck(i), 'primary')
  el('.dialogue').before(b)
}
function rebuild(i) {
  const s = scenes[i],
    n = [1, 3, 5].sort((a, b) => s.turns[b][lang].length - s.turns[a][lang].length)[0],
    r = s.turns[n]
  conversationPage(s.focus, 'Rebuild the reply', () => sceneHub(i))
  const bits = r[lang].replace(/[।?!.,]/g, '').split(/\s+/)
  html(
    `<div class="moment"><img src="miso.webp" alt=""><p>${s.turns[n - 1][lang]}</p></div><p>${r[0]}</p><div class="keys" id="sentence"></div><div class="keys" id="tokens"></div><p id="reason" role="status"></p>`,
  )
  const check = button(
    'Check order',
    () => {
      const actual = [...el('#sentence').children].map((b) => b.textContent)
      if (actual.join(' ') !== bits.join(' ')) {
        const k = actual.findIndex((x, j) => x !== bits[j])
        el('#reason').textContent =
          'For this model reply, try “' +
          bits[k] +
          '” in position ' +
          (k + 1) +
          '. Other word orders can be valid.'
        return
      }
      logFor(i).grammar = true
      saveWork()
      playSeries([clipFor(i, n)])
      el('#reason').textContent = r[lang] + ' · ' + r[0]
      main.querySelectorAll('.keys button').forEach((x) => (x.disabled = true))
      check.remove()
      button('New voice message', () => messageCheck(i), 'primary')
    },
    'primary',
  )
  check.disabled = true
  for (const word of mix(bits)) {
    const b = append('#tokens', word, () => {
      el(b.parentNode.id === 'tokens' ? '#sentence' : '#tokens').append(b)
      check.disabled = !!el('#tokens').children.length
    })
  }
  button('Listen to the model', () => playSeries([clipFor(i, n)], 0.86), 'soft')
}
function performanceTask(i) {
  const s = scenes[i]
  conversationPage(stages[band(i)] + ' · Speaking', s.title, () => sceneHub(i))
  html(
    `<div class="moment"><img src="miso.webp" alt=""><p>${s.goal}</p></div><p>Miso speaks first. Record your answer, listen back and compare it with one possible reply.</p><a class="primary" href="${roomLink(i)}">Rehearse with Miso</a>`,
  )
  if (document.documentElement.dataset.live === 'yes')
    html(`<a class="soft" href="${roomLink(i, false)}">Live role-play · uses API credit</a>`)
  html('<h3>Change the situation</h3><p>' + s.challenge + '</p>')
  button('Try without a script', () => challenge(band(i), i), 'primary')
  transcript(i)
}
function challenge(j, i) {
  const task = projectsByStage[j],
    specific = Number.isInteger(i)
  conversationPage(
    stages[j] + ' · Independent speaking',
    specific ? scenes[i].title : task[0],
    specific ? () => sceneHub(i) : closeScene,
  )
  html(
    '<p>' +
      (specific ? scenes[i].challenge : task[1]) +
      '</p><p id="twist" role="status"></p><audio controls hidden></audio><p id="timing">Your recording stays on this page. You can also practise aloud without recording.</p>',
  )
  const seconds = [45, 60, 90, 120][j]
  let handle,
    started,
    asked = false
  const record = button(
    'Record up to ' + seconds + 's',
    async () => {
      if (recorder?.state === 'recording') return recorder.stop()
      record.disabled = true
      try {
        const input = await navigator.mediaDevices.getUserMedia({ audio: true })
        if (!record.isConnected) {
          input.getTracks().forEach((t) => t.stop())
          return
        }
        stream = input
        const rec = (recorder = new MediaRecorder(input)),
          chunks = []
        rec.ondataavailable = (e) => chunks.push(e.data)
        rec.onstop = () => {
          clearInterval(handle)
          input.getTracks().forEach((t) => t.stop())
          if (!record.isConnected) return
          const player = main.querySelector('audio')
          if (audioUrl) URL.revokeObjectURL(audioUrl)
          player.src = audioUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType }))
          player.hidden = false
          record.textContent = 'Record again'
          el('#timing').textContent = 'Listen back. Could a listener follow your meaning?'
        }
        rec.start()
        record.disabled = false
        record.textContent = 'Stop recording'
        started = Date.now()
        handle = setInterval(() => {
          if (!record.isConnected || rec.state !== 'recording') return clearInterval(handle)
          const t = Math.floor((Date.now() - started) / 1000)
          el('#timing').textContent = t + ' / ' + seconds + ' seconds'
          if (t >= seconds) rec.stop()
        }, 250)
      } catch {
        stream?.getTracks().forEach((t) => t.stop())
        if (record.isConnected) {
          record.disabled = false
          el('#timing').textContent =
            'Microphone unavailable. Practise aloud and use the checklist.'
        }
      }
    },
    'primary',
  )
  const twist = button(
    'Reveal a follow-up',
    () => {
      asked = true
      twist.remove()
      el('#twist').textContent = specific
        ? [
            'Ask a question back.',
            'Add a reason and offer another option.',
            'Restate your answer more politely.',
            'What would make you change your mind?',
          ][j]
        : task[2]
    },
    'soft',
  )
  const criteria = specific
    ? ['I answered in my own words', 'I used the grammar pattern', 'I handled the follow-up']
    : task.slice(3)
  html(
    '<h3>Self-assessment</h3>' +
      criteria
        .map((c) => '<label class="criterion"><input type="checkbox"> ' + c + '</label>')
        .join('') +
      '<p id="reason" role="status"></p>',
  )
  button(
    'Save reflection',
    () => {
      if (!asked || main.querySelectorAll('input:checked').length < 3) {
        el('#reason').textContent =
          'Try the follow-up and revisit any unchecked skills before marking this complete.'
        return
      }
      const book = recordBook()
      if (specific) {
        logFor(i).spoken = true
        book.current = evidence(i) === 5 && i % 6 !== 5 ? i + 1 : i
      } else {
        book.projects[j] = day()
        book.current = Math.min(23, 6 * (j + 1))
      }
      saveWork()
      if (specific) {
        sceneHub(i)
        if (evidence(i) === 5 && i % 6 !== 5) {
          book.current = i + 1
          storage(true)
        }
      } else closeScene()
    },
    'primary',
  )
}
function mergeConversations(input) {
  if (!input || typeof input !== 'object') return
  const book = recordBook()
  if (book.current == null && Number.isInteger(input.current) && scenes[input.current])
    book.current = input.current
  scenes.forEach((_, i) => {
    const row = input.units?.[i]
    if (!row) return
    const dest = logFor(i)
    for (const k of ['listen', 'grammar', 'transfer', 'spoken', 'vocab'])
      if (row[k] === true) dest[k] = true
    if (typeof row.firstListen === 'boolean') dest.firstListen ??= row.firstListen
    if (Array.isArray(row.words))
      dest.words = [
        ...new Set([
          ...(dest.words || []),
          ...row.words.filter((id) => Number.isInteger(id) && Math.floor(id / 6) === i),
        ]),
      ]
  })
  stages.forEach((_, j) => {
    const v = input.projects?.[j]
    if (Number.isInteger(v) && v > 0 && v <= day()) book.projects[j] = v
  })
  for (let id = 0; id < scenes.length * 6; id++) {
    const r = input.reviews?.[id]
    if (
      Array.isArray(r) &&
      r.length === 2 &&
      r.every(Number.isInteger) &&
      r[0] > 0 &&
      r[0] <= day() + 30 &&
      r[1] >= 0 &&
      r[1] < 5
    )
      book.reviews[id] ??= r
  }
}

// Meaning contrasts. Both options are possible language, only one matches the cue.
const contrasts =
  `Invite an older stranger to sit politely|Offer a direct command to a close friend|बैठिए|बैठ|உட்காருங்கள்|உட்கார்|বসুন|বস
Ask for tea without sugar|Ask for tea with sugar|बिना चीनी की चाय|चीनी वाली चाय|சர்க்கரை இல்லாமல் தேநீர்|சர்க்கரையுடன் தேநீர்|চিনি ছাড়া চা|চিনি দিয়ে চা
Order half a kilo|Order one and a half kilos|आधा किलो|डेढ़ किलो|அரை கிலோ|ஒன்றரை கிலோ|আধা কিলো|দেড় কিলো
Say the shop is behind the bank|Say the shop is in front of the bank|दुकान बैंक के पीछे है।|दुकान बैंक के सामने है।|கடை வங்கிக்குப் பின்னால் உள்ளது.|கடை வங்கிக்கு முன்னால் உள்ளது.|দোকানটা ব্যাঙ্কের পিছনে।|দোকানটা ব্যাঙ্কের সামনে।
Reject the first number and give a correction|Confirm the first number and reject the second|सात नहीं, आठ।|आठ नहीं, सात।|ஏழு இல்லை, எட்டு.|எட்டு இல்லை, ஏழு.|সাত নয়, আট।|আট নয়, সাত।
Give a range from six to eight|Give a choice between six and eight|छह से आठ तक|छह या आठ|ஆறு முதல் எட்டு வரை|ஆறு அல்லது எட்டு|ছয়টা থেকে আটটা পর্যন্ত|ছয়টা অথবা আটটা
Say she is coming now|Say she has already arrived|वह अभी आ रही है।|वह आ चुकी है।|அவள் இப்போது வந்துகொண்டிருக்கிறாள்.|அவள் ஏற்கெனவே வந்துவிட்டாள்.|সে এখন আসছে।|সে আগেই এসে গেছে।
Report that she bought the shirt|Say she will buy the shirt|उसने कमीज़ खरीदी।|वह कमीज़ खरीदेगी।|அவள் சட்டை வாங்கினாள்.|அவள் சட்டை வாங்குவாள்.|সে জামাটা কিনেছে।|সে জামাটা কিনবে।
Say payment is required|Say payment is optional or possible|पैसे देने होंगे।|पैसे दे सकते हैं।|பணம் கொடுக்க வேண்டும்.|பணம் கொடுக்கலாம்.|টাকা দিতে হবে।|টাকা দেওয়া যায়।
Say before leaving|Say after leaving|निकलने से पहले|निकलने के बाद|கிளம்பும் முன்|கிளம்பிய பிறகு|বেরোনোর আগে|বেরোনোর পরে
Promise you will do it|Say you can do it|मैं कर दूँगी।|मैं कर सकती हूँ।|நான் செய்வேன்.|என்னால் செய்ய முடியும்.|আমি করে দেব।|আমি করতে পারি।
Describe a repeated past visit|Describe a single past visit|हम हर साल जाते थे।|हम एक बार गए थे।|ஒவ்வொரு ஆண்டும் செல்வது வழக்கம்.|ஒரு முறை சென்றோம்.|আমরা প্রতি বছর যেতাম।|আমরা একবার গিয়েছিলাম।
Report that Ravi said he would come|Say Ravi asked whether you would come|रवि ने कहा कि वह आएगा।|रवि ने पूछा कि क्या मैं आऊँगा।|தான் வருவதாக ரவி சொன்னான்.|நான் வருவேனா என்று ரவி கேட்டான்.|রবি বলল যে সে আসবে।|রবি জিজ্ঞেস করল আমি আসব কি না।
Identify the person who called yesterday|Identify the person who will call tomorrow|जिसने कल फ़ोन किया था|जो कल फ़ोन करेगा|நேற்று அழைத்தவர்|நாளை அழைப்பவர்|যিনি গতকাল ফোন করেছিলেন|যিনি কাল ফোন করবেন
Make the plan conditional on no rain|Make the plan conditional on rain|अगर बारिश नहीं हुई तो|अगर बारिश हुई तो|மழை பெய்யாவிட்டால்|மழை பெய்தால்|বৃষ্টি না হলে|বৃষ্টি হলে
Describe an accidental deletion|Describe a deliberate deletion|मुझसे फ़ाइल गलती से मिट गई।|मैंने जानबूझकर फ़ाइल मिटाई।|தவறுதலாகக் கோப்பு அழிந்துவிட்டது.|வேண்டுமென்றே கோப்பை அழித்தேன்.|ভুল করে ফাইলটা মুছে গেছে।|আমি ইচ্ছে করে ফাইলটা মুছেছি।
Describe a routine check without naming the person|Say who performs the check|जाँच की जाती है।|रीना जाँच करती है।|சோதனை செய்யப்படுகிறது.|ரீனா சோதனை செய்கிறார்.|পরীক্ষা করা হয়।|রিনা পরীক্ষা করেন।
Introduce a point that still holds despite an objection|Give the cause of something|फिर भी|क्योंकि|இருந்தாலும்|ஏனெனில்|তবুও|কারণ
Imagine having known earlier|State that you knew earlier|अगर मुझे पहले पता होता|मुझे पहले पता था।|முன்பே தெரிந்திருந்தால்|முன்பே தெரியும்.|আগে জানলে|আগেই জানতাম।
Signal that a report is uncertain|Express certainty|शायद|निश्चित रूप से|ஒருவேளை|நிச்சயமாக|হয়তো|নিশ্চয়ই
Limit a claim to two days|Give two days as the minimum|सिर्फ़ दो दिन|कम से कम दो दिन|இரண்டு நாட்கள் மட்டும்|குறைந்தது இரண்டு நாட்கள்|মাত্র দুদিন|অন্তত দুদিন
Introduce a contrasting perspective|Add an example|दूसरी ओर|उदाहरण के लिए|மறுபுறம்|உதாரணமாக|অন্যদিকে|যেমন
Soften the request with a condition|Insist on immediate action|हो सके तो आज भेजिए।|अभी भेजिए।|முடிந்தால் இன்று அனுப்புங்கள்.|உடனே அனுப்புங்கள்.|সম্ভব হলে আজ পাঠান।|এখনই পাঠান।
Explain a purpose|Introduce a consequence|ताकि|इसलिए|அதற்காக|அதனால்|যাতে|তাই`
    .split('\n')
    .map((r) => r.split('|'))
function grammarCheck(i) {
  const r = contrasts[i],
    s = scenes[i],
    target = Math.floor(Math.random() * 2)
  conversationPage('Grammar · ' + s.focus, r[target], () => syntax(i))
  html(
    '<p>Which wording fits this intention?</p><div id="inputs"></div><p id="reason" role="status"></p>',
  )
  for (const k of mix([0, 1])) {
    const b = append('#inputs', r[lang * 2 + k], () => {
      b.disabled = true
      if (k !== target) {
        b.className = 'bad'
        el('#reason').textContent =
          'That wording fits a different intention — ' + r[k].toLowerCase() + '. Try again.'
        return
      }
      b.className = 'good'
      main.querySelectorAll('#inputs button').forEach((x) => (x.disabled = true))
      el('#reason').textContent = s.notes[lang]
      button('Rebuild a reply', () => rebuild(i), 'primary')
    })
    b.lang = codes[lang]
  }
}
function messageCheck(i) {
  const s = scenes[i],
    m = s.message,
    u = logFor(i)
  conversationPage('New voice message · ' + s.title, m[4], () => sceneHub(i))
  html(
    '<div class="listenrow"><button id="playAll" class="soft">Play message</button><button id="slowAll" class="soft">Slower</button></div><div id="inputs"></div><p id="reason" role="status"></p><details class="dialogue"><summary>Show transcript</summary><button><b lang="' +
      codes[lang] +
      '">' +
      m[lang] +
      '</b><span>' +
      m[0] +
      '</span></button></details>',
  )
  let plays = 0,
    help = false,
    done = false
  const play = (rate) => {
    plays++
    playSeries([clipFor(i, 6)], rate)
  }
  el('#playAll').onclick = () => play(1)
  el('#slowAll').onclick = () => play(0.8)
  el('.dialogue button').onclick = () => play(1)
  el('.dialogue').ontoggle = () => {
    if (el('.dialogue')?.open) help = true
  }
  for (const a of mix(m.slice(5))) {
    const b = append('#inputs', a, () => {
      if (done) return
      if (!plays && !help) {
        el('#reason').textContent = 'Play the message first or open its transcript.'
        return
      }
      if (a !== m[5]) {
        help = true
        b.className = 'bad'
        b.disabled = true
        el('#reason').textContent = 'Listen again. Which detail rules out this answer?'
        return
      }
      done = true
      u.firstListen ??= plays === 1 && !help && !el('.dialogue').open
      u.transfer = true
      saveWork()
      main.querySelectorAll('#inputs button').forEach((x) => (x.disabled = true))
      b.className = 'good'
      el('.dialogue').open = true
      el('#reason').textContent = 'Correct. Now summarise the message in your own words.'
      button('Take a role with Miso', () => performanceTask(i), 'primary')
    })
  }
}

function speakFromMemory() {
  const seen = scenes.flatMap((s, i) => (logFor(i).vocab ? [1, 3, 5].map((n) => 6 * i + n) : []))
  const deck = mix(seen).slice(0, 5)
  const limit = deck.length
  let count = 0
  function prompt() {
    if (!deck.length) {
      conversationPage(
        'From memory',
        'You recalled ' + count + ' of ' + limit + ' replies',
        closeScene,
      )
      html('<p>Self-assessed. Replies you wanted to revisit are due for review tomorrow.</p>')
      button('Back to conversations', closeScene, 'primary')
      return
    }
    const id = deck.shift(),
      i = Math.floor(id / 6),
      n = id % 6,
      s = scenes[i],
      r = s.turns[n]
    conversationPage('From memory · ' + (limit - deck.length) + ' of ' + limit, s.title, closeScene)
    html(
      '<p>Listen to Miso, then express this idea aloud in ' +
        languages[lang] +
        '.</p><div class="sample"><b>' +
        r[0] +
        '</b></div>',
    )
    const hear = () => playSeries([clipFor(i, n - 1)])
    button('Hear Miso again', hear, 'soft')
    const reveal = button(
      'Compare my answer',
      () => {
        reveal.remove()
        html(
          '<div class="sample"><b lang="' +
            codes[lang] +
            '">' +
            r[lang] +
            '</b><p>' +
            s.notes[lang] +
            '</p></div><p>Did your own wording convey the same meaning?</p>',
        )
        playSeries([clipFor(i, n)])
        button(
          'Yes, without help',
          () => {
            count++
            prompt()
          },
          'primary',
        )
        button(
          'Practise again tomorrow',
          () => {
            scheduleWord(id, false)
            prompt()
          },
          'soft',
        )
      },
      'primary',
    )
    hear()
  }
  prompt()
}
