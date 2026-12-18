const { chromium } = require('playwright-core'),
  assert = require('node:assert/strict')
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const p = await browser.newPage({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      serviceWorkers: 'block',
    })
    const errors = []
    p.setDefaultTimeout(7000)
    p.on('pageerror', (e) => {
      errors.push(e.message)
      console.error(e.message)
    })
    const shot = async (name) => {
      if (process.env.SCREENSHOTS)
        await p.screenshot({ path: process.env.SCREENSHOTS + '/' + name + '-390.png' })
    }
    await p.goto('http://127.0.0.1:8743/index.html#conversations')
    await p.tap('[data-language="1"]')
    await p.tap('#topics')
    await shot('wordbank')
    await p.tap('#topicList .row:first-child')
    await shot('topic')
    await p.tap('.traceIt')
    const pen = p.locator('.ink canvas')
    const box = await pen.boundingBox()
    await p.touchscreen.tap(box.x + 60, box.y + 60)
    const drawn = () =>
      pen.evaluate((c) =>
        c
          .getContext('2d')
          .getImageData(0, 0, c.width, c.height)
          .data.some((v) => v !== 0),
      )
    assert(await drawn())
    await p.getByText('Undo', { exact: true }).tap()
    assert(!(await drawn()))
    await p.getByText('Hide guide', { exact: true }).tap()
    assert(await p.locator('.ink span').isHidden())
    await p.getByText('Show guide', { exact: true }).tap()
    await shot('handwriting')
    await p.tap('.close')
    await p.tap('.panel > .primary')
    await p.tap('main a[href*="guided"]')
    await p.tap('#call')
    await p.waitForFunction(() => phase === 'reply')
    await p.tap('#next')
    await p.waitForFunction(() => phase === 'model')
    await p.tap('#call')
    await p.waitForSelector('.traceIt')
    assert.equal(await p.locator('textarea,input:not([type=file],[type=checkbox])').count(), 0)
    for (const l of [1, 2, 3]) {
      await p.evaluate((l) => {
        lang = l
        home(2)
        playSeries = () => {}
        const click = (sel, text) => {
          const b = [...main.querySelectorAll(sel)].find((b) => b.textContent === text)
          if (!b) throw Error(text + ' / ' + main.innerText)
          b.click()
        }
        for (let i = 0; i < topics.length; i++) {
          const t = topics[i]
          topicPage(i)
          if (main.querySelectorAll('.traceIt').length !== 8) throw Error('word tiles')
          recallWords(
            Array.from({ length: 8 }, (_, j) => 8 * i + j),
            i,
          )
          for (let j = 0; j < 8; j++) {
            click('#inputs button', t.words[0][j])
            click('button', j === 7 ? 'Try the grammar' : 'Next word')
          }
          click('button', 'Complete the reply')
          click('#inputs button', t.grammar[l].mark)
          click('button', 'Use it with Miso')
          if (main.querySelectorAll('li').length !== 3) throw Error('missions')
        }
        if (
          Object.keys(progressShelf().patterns).length !== 32 ||
          Object.keys(progressShelf().words).length !== 256
        )
          throw Error('progress')
      }, l)
    }
    assert.deepEqual(errors, [])
    console.log(
      'Three courses passed vocabulary, grammar, role selection, touch ink, undo, reveal and rehearsal playback',
    )
  } finally {
    await browser.close()
  }
})()
