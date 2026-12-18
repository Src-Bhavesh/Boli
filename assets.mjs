export const files = {
  '/index.html': 'text/html',
  '/motion.css': 'text/css',
  '/fredoka.woff2': 'font/woff2',
  '/plus-jakarta-sans.woff2': 'font/woff2',
  '/pet.html': 'text/html',
  '/miso3d.js': 'text/javascript',
  '/room.css': 'text/css',
  '/style.css': 'text/css',
  '/nunito.woff2': 'font/woff2',
  '/manifest.webmanifest': 'application/manifest+json',
  '/miso.webp': 'image/webp',
  '/wave.webp': 'image/webp',
  '/icon192.png': 'image/png',
  '/icon512.png': 'image/png',
}
for (const f of [
  'pairing',
  'capture',
  'gemini',
  'topics',
  'workshop',
  'scenes',
  'conversation',
  'pet',
  'guide',
  'clips',
  'art',
  'course',
  'sw',
  'app',
])
  files['/' + f + '.js'] = 'text/javascript'
for (const clip of await (
  await import('node:fs/promises')
).readdir(new URL('./audio/', import.meta.url))) {
  if (/^[a-z0-9-]+[.]mp3$/.test(clip)) files['/audio/' + clip] = 'audio/mpeg'
}
