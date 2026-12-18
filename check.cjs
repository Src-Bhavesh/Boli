const { chromium } = require('playwright-core')
const assert = require('node:assert/strict')
const AxeBuilder = require('@axe-core/playwright').default
;(async () => {
  const browser = await chromium.launch({ channel: 'chrome' })
  try {
    const context = await browser.newContext({
      viewport: { width: 360, height: 800 },
      reducedMotion: 'reduce',
    })
    const p = await context.newPage()
    p.setDefaultTimeout(5000)
    const errors = []
    p.on('pageerror', (e) => errors.push(e.message))
    await p.goto(new URL('index.html', require('url').pathToFileURL(__filename)).href)
    const audit = async () =>
      assert.deepEqual(
        (await new AxeBuilder({ page: p }).analyze()).violations.map((v) => v.id),
        [],
      )
    await audit()
    await p.click('[data-language="1"]')
    await audit()
    await p.click('.row.primary')
    await audit()
    await p.click('.panel .primary')
    await audit()
    await p.reload()
    for (let l = 1; l <= 3; l++) {
      await p.click('[data-page="3"]')
      await p.click('#change')
      await p.click('[data-language="' + l + '"]')
      for (let u = 0; u < 30; u++) {
        const result = await p.evaluate(
          ({ l, u }) => {
            const click = (s) => document.querySelector(s).click()
            click('.row.primary')
            for (let card = 0; card < 4; card++) {
              if (document.querySelector('textarea,.entry')) throw Error('Unexpected typing')
              if (!document.querySelector('[data-part]')) throw Error('Missing meaning')
              click('.panel .primary')
              const option = [...document.querySelectorAll('#inputs button')].find(
                (b) => b.textContent === course[u][1][card][l],
              )
              option.click()
              click('.panel .primary')
            }
            const rows = course[u][1]
            let overflow = false
            for (let j = 0; j < 9; j++) {
              const row = rows[[0, 1, 2, 3, 1, 3, 0, 2, 0][j]]
              overflow ||= document.documentElement.scrollWidth > innerWidth
              if (document.querySelector('textarea,.entry')) throw Error('Unexpected typing')
              if (document.querySelector('#tokens')) {
                for (const word of row[l].split(' ')) {
                  const b = [...document.querySelectorAll('#tokens button')].find(
                    (n) => n.textContent === word,
                  )
                  b.click()
                }
                click('#inputs .primary')
              } else {
                const bs = [...document.querySelectorAll('#inputs button')]
                bs.find((b) => [row[0], row[l]].includes(b.textContent) === (j !== 0)).click()
              }
              if (!document.querySelector('.result')) throw Error('No feedback for ' + u + ' / ' + j)
              click('.panel > .primary')
            }
            const title = document.querySelector('h1').innerText
            click('.panel .primary')
            return { title, overflow }
          },
          { l, u },
        )
        assert.equal(result.overflow, false, 'overflow in ' + l + ' ' + u)
        assert.match(result.title, /1 retry/)
      }
      await p.reload()
      assert.match(await p.innerText('aside'), /600 XP/)
      await p.evaluate(() => {
        for (let c = 0; c < chapters.length; c++) {
          home(0, c)
          el('#group' + c + ' .extras button:last-child').click()
          for (let n = 0; n < 5; n++) el('.panel button:not(.close)').click()
          el('.panel .primary').click()
          el('.panel .primary').click()
          if (!el('h1').textContent.includes('of 5')) throw Error('No results')
          home(0, c)
          el('#group' + c + ' .extras button:first-child').click()
          const answer = stories[c][2][0]
          ;[...main.querySelectorAll('button')].find((b) => b.textContent === answer).click()
          if (!el('[role=status]')?.textContent.includes('Correct'))
            throw Error('Missing story feedback')
        }
        home()
      })
      console.log('Passed 30 lessons, 6 checks and 6 story rounds in language', l)
    }
    await p.click('[data-page="4"]')
    await p.click('#open-pairs')
    assert.equal(await p.locator('.pairs button').count(), 10)
    await p.click('.close')
    await p.click('#roleplay')
    assert.equal(await p.locator('textarea,.entry').count(), 0)
    await p.click('#inputs button:first-child')
    await p.click('.close')
    await p.click('#script')
    await p.waitForSelector('canvas')
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
})()
