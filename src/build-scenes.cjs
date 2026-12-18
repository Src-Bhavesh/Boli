const fs = require('node:fs'),
  path = require('node:path'),
  assert = require('node:assert/strict')
const rows = fs.readFileSync(path.join(__dirname, 'scenes.txt'), 'utf8').trim().split(/\r?\n/)
const scenes = []
for (let n = 0; n < rows.length; n += 7) {
  const [head, ...turns] = rows.slice(n, n + 7).map((x) => x.split('|'))
  assert.equal(head.length, 11)
  assert.equal(turns.length, 6)
  turns.forEach((t) => assert.ok(t.length === 8 && t.every(Boolean)))
  const [title, goal, focus, hi, ta, bn, q, a, b, c, challenge] = head
  scenes.push({
    title: title.slice(2),
    goal,
    focus,
    notes: [null, hi, ta, bn],
    q,
    answers: [a, b, c],
    challenge,
    turns,
  })
}
assert.equal(scenes.length, 24)
const messages = fs.readFileSync(path.join(__dirname, 'messages.txt'), 'utf8').trim().split(/\r?\n/)
assert.equal(messages.length, scenes.length)
messages.forEach((line, i) => {
  const m = line.split('|')
  assert.ok(m.length === 8 && m.every(Boolean) && new Set(m.slice(5)).size === 3)
  scenes[i].message = m
})
fs.writeFileSync(
  path.join(__dirname, '../scenes.js'),
  'const scenes=' +
    JSON.stringify(scenes, null, 1) +
    '\nif(typeof module!=="undefined")module.exports=scenes\n',
)
