import { spawn } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
export function tunnel(local, ready, stop) {
  const env = { PATH: process.env.PATH, HOME: process.env.HOME, TMPDIR: tmpdir() }
  const dir = mkdtempSync(join(tmpdir(), 'boli-'))
  const child = spawn('cloudflared', ['tunnel', '--no-autoupdate', '--url', local], {
    env,
    stdio: ['ignore', 'ignore', 'pipe'],
  })
  let found = false,
    closed = false
  const fail = () => {
    if (!closed) {
      console.error('Tunnel closed. Check internet access and cloudflared configuration.')
      stop()
    }
  }
  const timeout = setTimeout(fail, 60000)
  child.on('error', fail).on('exit', fail)
  let log = ''
  child.stderr.on('data', (chunk) => {
    log = (log + chunk).slice(-8000)
    const url = log.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com(?=\s)/)?.[0]
    if (found || !url) return
    found = true
    clearTimeout(timeout)
    ready(url)
    const file = join(dir, 'Miso.png')
    const qr = spawn(
      '/bin/bash',
      [
        '-c',
        'clang -framework AppKit -framework CoreImage -framework CoreGraphics phone.m -o "$1" && "$1" "$2" "$3"',
        'qr',
        join(dir, 'qr'),
        url + '/pet.html',
        file,
      ],
      { env, stdio: 'ignore' },
    )
    qr.on('error', () => console.log('Use the printed URL instead of the QR code.'))
    qr.on('exit', (code) => {
      if (!code && !closed && !process.env.BOLI_NO_PREVIEW)
        spawn('open', [file], { env, stdio: 'ignore' }).on('error', () => {})
    })
  })
  return () => {
    closed = true
    clearTimeout(timeout)
    child.kill()
    rmSync(dir, { recursive: true, force: true })
  }
}
