import { createHash, randomBytes } from 'node:crypto'
const id = process.argv[2]
if (!/^[a-z0-9-]{1,40}$/.test(id || '')) throw Error('Use a short pseudonymous ID, such as tester-01')
const code = randomBytes(24).toString('base64url')
console.log('Private member code (store securely)\n' + code)
console.log(
  'BOLI_MEMBERS entry\n' + JSON.stringify({ [id]: createHash('sha256').update(code).digest('hex') }),
)
