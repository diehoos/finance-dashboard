// Keeps the app itself on the device, so it opens without internet. It only ever asks for the files listed here, from its own address,
// and never sees statements, amounts or anything else that is typed or imported.
const VERSION = 'b42cac5ae0f2', FILES = ["./","./icon-180.png","./icon-192.png","./icon-512.png","./manifest.webmanifest"], CACHE = 'app-' + VERSION
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))))
// A new version waits until the app has been closed, so a running app never changes underneath the user
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('app-') && n !== CACHE).map(n => caches.delete(n))))))
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), base = new URL('./', self.location)
  if (e.request.method !== 'GET' || u.origin !== base.origin || !u.pathname.startsWith(base.pathname)) return
  const page = e.request.mode === 'navigate'
  e.respondWith(caches.open(CACHE).then(c => c.match(page ? base.href : e.request, { ignoreSearch: true })).then(r => r ?? fetch(e.request)))
})
