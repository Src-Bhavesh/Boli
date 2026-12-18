const name = 'boli-app-v20'
const files = [
  'index.html',
  'pet.html',
  'room.css',
  'miso3d.js',
  'art.js',
  'app.js',
  'guide.js',
  'clips.js',
  'pet.js',
  'topics.js',
  'workshop.js',
  'scenes.js',
  'conversation.js',
  'course.js',
  'style.css',
  'motion.css',
  'fredoka.woff2',
  'plus-jakarta-sans.woff2',
  'nunito.woff2',
  'manifest.webmanifest',
  'icon192.png',
  'miso.webp',
  'wave.webp',
  'icon512.png',
]
self.addEventListener('install', (e) =>
  e.waitUntil(
    caches
      .open(name)
      .then((cache) => cache.addAll(files))
      .then(() => self.skipWaiting()),
  ),
)
self.addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k.startsWith('boli-app-') && k !== name).map((k) => caches.delete(k)),
        ),
      ),
  ),
)
self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  const path = files.find((f) => new URL(f, self.registration.scope).pathname === url.pathname)
  if (/^\/audio\/[a-z0-9-]+\.mp3$/.test(url.pathname)) {
    e.respondWith(
      caches.open(name).then(async (cache) => {
        const hit = await cache.match(e.request)
        if (hit) return hit
        const response = await fetch(e.request)
        if (response.status === 200) await cache.put(e.request, response.clone())
        return response
      }),
    )
    return
  }
  if (path)
    e.respondWith(
      fetch(e.request).catch(() => caches.open(name).then((cache) => cache.match(path))),
    )
})
