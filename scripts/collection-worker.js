// The production build supplies version and urls.
const prefix = 'mg-collection-'
const name = prefix + version
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(name)
      await cache.addAll(urls.map((url) => new Request(url, { cache: 'reload' })))
      await self.skipWaiting()
    })(),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== name) await caches.delete(key)
      }
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (request.mode === 'navigate' && (url.pathname === '/' || url.pathname === '/index.html')) {
    // Prefer the live catalog so new releases are visible immediately.
    event.respondWith(fetch(request).catch(() => caches.match('/', { cacheName: name })))
  } else if (url.pathname !== '/' && urls.includes(url.pathname)) {
    event.respondWith(caches.match(url.pathname, { cacheName: name }).then((hit) => hit || fetch(request)))
  }
})
