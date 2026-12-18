const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict')
;(async () => {
  const b = await chromium.launch({
    channel: 'chrome',
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  })
  try {
    const base = process.env.BOLI_TEST_URL || 'http://127.0.0.1:8743/'
    const p = await b.newPage({ viewport: { width: 360, height: 800 }, serviceWorkers: 'block' })
    const errors = []
    p.on('pageerror', (e) => {
      console.error(e.message)
      errors.push(e.message)
    })
    p.setDefaultTimeout(12000)
    await p.goto(base + 'index.html#conversations')
    await p.click('[data-language="1"]')
    await p.click('#beginScene')
    await p.click('.tasks button:last-child')
    await p.click('a.primary')
    await p.click('#call')
    const phaseIs = (v) => p.waitForFunction((x) => phase === x, v)
    await phaseIs('reply')
    await p.click('#call')
    await phaseIs('record')
    await p.waitForTimeout(800)
    await p.click('#call')
    await phaseIs('model')
    assert(await p.evaluate(() => stream.getTracks().every((t) => t.readyState === 'ended')))
    await p.click('#call')
    await p.reload()
    await p.waitForSelector('#call')
    assert.equal(await p.evaluate(() => round), 1)
    await p.click('#back')
    await p.waitForSelector('a.primary')
    for (let l = 1; l <= 3; l++) {
      await p.setViewportSize({ width: [0, 320, 390, 1280][l], height: 800 })
      await p.evaluate((l) => {
        lang = l
        home()
        openPath()
        const click = (sel, t) =>
          [...main.querySelectorAll(sel)].find((b) => b.textContent === t).click()
        const reflect = () => {
          click('button', 'Reveal a follow-up')
          main.querySelectorAll('.criterion input').forEach((x) => x.click())
          click('button', 'Save reflection')
        }
        playSeries = () => {}
        if (contrasts.length !== 24 || contrasts.some((r) => r.length !== 8))
          throw Error('Grammar data')
        scenes.forEach((s, i) => {
          sceneHub(i)
          hearScene(i)
          click('#inputs button', s.answers[0])
          click('button', 'Learn the expressions')
          for (let j = 0; j < 6; j++) {
            click('#inputs button', s.turns[j][4])
            click('button', j < 5 ? 'Next expression' : 'Explore the grammar')
          }
          click('button', 'Check the pattern')
          const r = contrasts[i]
          click('#inputs button', r[2 * l + r.indexOf(el('h1').textContent)])
          click('button', 'Rebuild a reply')
          const n = [1, 3, 5].sort((a, b) => s.turns[b][l].length - s.turns[a][l].length)[0]
          for (const w of s.turns[n][l].replace(/[।?!.,]/g, '').split(/\s+/))
            click('#tokens button', w)
          click('button', 'Check order')
          click('button', 'New voice message')
          el('#playAll').click()
          click('#inputs button', s.message[5])
          click('button', 'Take a role with Miso')
          click('button', 'Try without a script')
          reflect()
          if (evidence(i) !== 5) throw Error('Incomplete ' + i)
          if (i % 6 === 5) {
            challenge(band(i))
            reflect()
          }
        })
        if (
          totalScenes() !== 24 ||
          Object.keys(recordBook().projects).length !== 4 ||
          Object.keys(recordBook().reviews).length !== 144
        )
          throw Error('Missing evidence')
      }, l)
      console.log(
        '24 scenarios, 144 context questions and four speaking checklists passed for language',
        l,
      )
    }
    await p.reload()
    await p.waitForSelector('#beginScene')
    assert.equal(await p.evaluate(() => totalScenes()), 24)
    await p.evaluate(() => {
      recordBook().reviews[0] = [day(), 0]
      openPath()
      if (dueTerms().length !== 1) throw Error('Due queue failed')
      playSeries = () => {}
      speakFromMemory()
      for (let n = 0; n < 5; n++) {
        const click = t => [...main.querySelectorAll('button')].find(b => b.textContent === t).click()
        click('Compare my answer')
        click('Yes, without help')
      }
      if (!el('h1').textContent.includes('5 of 5')) throw Error('Self review failed')
      messageCheck(0)
      el('#playAll').click()
      el('#slowAll').click()
      const m = scenes[0].message
      const answer = t => [...main.querySelectorAll('#inputs button')].find(b => b.textContent === t).click()
      answer(m[6])
      answer(m[5])
      if (!logFor(0).firstListen) throw Error('Retry overwrote original record')
    })
    assert.deepEqual(errors, [])
    console.log('Playback, simulated mic, resume and persistence passed')
  } finally {
    await b.close()
  }
})()
