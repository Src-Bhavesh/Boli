const fs = require('node:fs'),
  vm = require('node:vm')
const read = (x) => fs.readFileSync(__dirname + '/../' + x + '.js', 'utf8')
const { course, scriptSets, transfer, guide } = vm.runInNewContext(
  read('course') + '\n' + read('guide') + '\n;({course,scriptSets,transfer,guide})',
)
const qs = [
  [],
  ['क्या', 'कहाँ', 'कब', 'क्यों'],
  ['என்ன', 'எங்கே', 'எப்போது', 'ஏன்'],
  ['কী', 'কোথায়', 'কখন', 'কেন'],
]
const catalog = [null]
const rows = course.flatMap((x) => x[1])
for (let i = 1; i <= 3; i++) {
  const bank = {}
  const tag = ['', 'hi', 'ta', 'bn'][i]
  rows.forEach((r, n) => (bank[r[i]] = tag + n))
  qs[i].forEach((t, n) => (bank[t] = 'sample' + i + '-' + n))
  const more = [
    ...transfer.map((r) => r[i]),
    ...scriptSets[i].slice(1, 4).join(' ').split(' '),
    ...guide.flatMap((r) => r[i].map((x) => x[0])),
  ]
  more.forEach((t, n) => (bank[t] ??= tag + 'x' + n))
  catalog.push(bank)
}
fs.writeFileSync(__dirname + '/../clips.js', 'const clips=' + JSON.stringify(catalog) + '\n')
console.log(JSON.stringify(catalog))
