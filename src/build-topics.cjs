const fs = require('node:fs'),
  assert = require('node:assert/strict')
const lines = (file) =>
  fs
    .readFileSync(__dirname + '/' + file + '.txt', 'utf8')
    .trim()
    .split(/\r?\n/)
    .map((x) => x.split('|'))
const data = lines('topics'),
  patterns = lines('patterns')
assert.equal(patterns.length, 32)
assert.equal(data.length, patterns.length * 3)
const topics = patterns.map(([focus, ...p], i) => {
  const [[title, ...columns], question, answer] = data.slice(i * 3, i * 3 + 3)
  const words = columns.map((x) => x.split(','))
  assert.equal(words.length, 4)
  assert.equal(p.length, 6)
  assert.ok(words.every((w) => w.length === 8 && w.every(Boolean)))
  const grammar = [
    null,
    ...p.slice(0, 3).map((s, j) => {
      const [mark, why] = s.split(': ')
      assert.ok(answer[j + 1].includes(mark) && why, title + ' ' + mark)
      return { mark, why }
    }),
  ]
  return { title, words, question, answer, grammar, focus, missions: p.slice(3) }
})
fs.writeFileSync(
  __dirname + '/../topics.js',
  'const topics=' +
    JSON.stringify(topics, null, 1) +
    '\nif(typeof module!=="undefined")module.exports=topics\n',
)
