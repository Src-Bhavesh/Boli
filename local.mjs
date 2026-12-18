import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { execFile, spawn } from 'node:child_process'
import { files } from './assets.mjs'
const host = '127.0.0.1:8743'
const model = process.env.BOLI_WHISPER
let busy = false
// Keep the model in memory, with no open network service and no cross-turn context.
let worker,
  ready = false
if (model && process.env.BOLI_READER) {
  worker = spawn(process.env.BOLI_READER, [model], { stdio: ['pipe', 'pipe', 'ignore'] })
  worker.on('error', () => (ready = false))
  worker.on('exit', () => (ready = false))
  worker.stdin.on('error', () => {})
  worker.stdout.once('data', () => {
    ready = true
  })
  process.on('exit', () => worker.kill())
}
function transcribe(pcm, lang) {
  if (!ready) return onceOnly(pcm, lang)
  return new Promise((resolve) => {
    const header = Buffer.alloc(6)
    header.writeUInt32LE(pcm.length)
    header.write(lang, 4)
    let pending = ''
    const timeout = setTimeout(failed, 8000)
    function clear() {
      clearTimeout(timeout)
      worker.off('exit', failed)
      worker.stdout.off('data', read)
    }
    function failed() {
      clear()
      ready = false
      worker.kill()
      resolve(onceOnly(pcm, lang))
    }
    function read(chunk) {
      pending += chunk
      if (pending.includes('\n')) {
        clear()
        resolve(pending.trim())
      }
    }
    worker.stdout.setEncoding('utf8')
    worker.stdout.on('data', read)
    worker.once('exit', failed)
    worker.stdin.write(Buffer.concat([header, pcm]))
  })
}
function onceOnly(pcm, lang) {
  const wav = Buffer.alloc(44)
  wav.write('RIFF')
  wav.writeUInt32LE(pcm.length + 36, 4)
  wav.write('WAVEfmt ', 8)
  wav.writeUInt32LE(16, 16)
  wav.writeUInt16LE(1, 20)
  wav.writeUInt16LE(1, 22)
  wav.writeUInt32LE(16000, 24)
  wav.writeUInt32LE(32000, 28)
  wav.writeUInt16LE(2, 32)
  wav.writeUInt16LE(16, 34)
  wav.write('data', 36)
  wav.writeUInt32LE(pcm.length, 40)
  return new Promise((resolve, reject) => {
    const child = execFile(
      'whisper-cli',
      ['-otxt', '-np', '-nt', '-nf', '-m', model, '-l', lang, '-f', '-'],
      { timeout: 15000, maxBuffer: 65536 },
      (err, out) => (err ? reject(err) : resolve(out.trim())),
    )
    child.stdin.on('error', () => {})
    child.stdin.end(Buffer.concat([wav, pcm]))
  })
}
createServer(async (req, res) => {
  const end = (status, body = '', type = 'text/plain') => {
    res.writeHead(status, {
      'Content-Type': type,
      'Cache-Control': type === 'audio/mpeg' ? 'private, max-age=3600' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Permissions-Policy': 'microphone=(self), camera=()',
    })
    res.end(body)
  }
  try {
    if (req.headers.host !== host) return end(403)
    const path = req.url.split('?')[0]
    if (req.method === 'GET') {
      const file = path === '/' ? '/index.html' : path
      if (!Object.hasOwn(files, file)) return end(404)
      let data = await readFile(new URL('.' + file, import.meta.url))
      if (model && file === '/pet.html')
        data = data.toString().replace('<html lang="en">', '<html lang="en" data-local="yes">')
      return end(200, data, files[file])
    }
    const lang = req.headers['x-language']
    if (
      !model ||
      path !== '/listen' ||
      req.method !== 'POST' ||
      req.headers.origin !== 'http://' + host ||
      !['hi', 'ta', 'bn'].includes(lang) ||
      req.headers['content-type'] !== 'application/octet-stream'
    )
      return end(403)
    if (busy) return end(429)
    const parts = []
    let size = 0
    for await (const part of req) {
      size += part.length
      if (size > 400000) return end(413)
      parts.push(part)
    }
    if (size < 3200 || size % 2) return end(400)
    if (busy) return end(429)
    busy = true
    try {
      return end(200, await transcribe(Buffer.concat(parts), lang), 'text/plain; charset=utf-8')
    } finally {
      busy = false
    }
  } catch {
    end(500)
  }
}).listen(8743, '127.0.0.1', () =>
  console.log(
    'Open http://' +
      host +
      '/index.html • ' +
      (model ? 'Mac speech recognition' : 'Browser speech recognition') +
      ' • Control-C to stop',
  ),
)
