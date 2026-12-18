const fs = require('node:fs'),
  vm = require('node:vm'),
  assert = require('node:assert/strict')
const { course, guide, clips, glossClips, readings, letterExamples, scriptSets, transfer } =
  vm.runInNewContext(
    ['course', 'guide', 'clips']
      .map((n) => fs.readFileSync(__dirname + '/' + n + '.js', 'utf8'))
      .join('\n') + '\n;({course,guide,clips,glossClips,readings,letterExamples,scriptSets,transfer})',
  )
const check = (stem) =>
  assert.ok(stem && fs.statSync(__dirname + '/audio/' + stem + '.mp3').size > 180, stem)
const flat = course.flatMap((x) => x[1])
assert.equal(flat.length, guide.length)
for (let i = 1; i <= 3; i++) {
  for (const [n, row] of flat.entries()) {
    const parts = guide[n][i]
    assert.equal(parts.map((x) => x[0]).join(' '), row[i].replace(/[.,।?]/g, ''))
    assert.ok(readings[n][i - 1].length && guide[n][0])
    check(clips[i][row[i]])
    for (const [w, g] of parts) {
      check(clips[i][w])
      if (parts.length > 1) check(glossClips[g])
    }
  }
  for (const ch of scriptSets[i].slice(1, 4).join(' ').split(' ')) {
    assert.ok(letterExamples[ch][0].includes(ch))
    check('letter' + clips[i][ch])
  }
  for (const t of transfer) check(clips[i][t[i]])
}
console.log('All phrase, part, meaning, script and transfer references passed')
