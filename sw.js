// Leo-One home service worker: caches the home page only.
// Each app folder (leo-health/, leo-ritual/, ...) has its own service worker,
// so requests for those folders are left alone here.
const CACHE = 'leo-one-9ab9a81d33';
const SHELL = ['index.html', 'manifest.json', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL.map((p) => './' + p).concat('./'))));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      // only Leo-One's own old caches: the apps share this origin and keep theirs
      Promise.all(keys.filter((k) => k !== CACHE && k.indexOf('leo-one-') === 0).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;
  const rel = url.pathname.slice(scope.pathname.length);
  if (rel !== '' && SHELL.indexOf(rel) === -1) return;   // an app folder: not ours
  e.respondWith(
    caches.open(CACHE).then((c) => c.match(e.request, { ignoreSearch: true }).then((hit) =>
      hit ||
      fetch(e.request).then((res) => {
        if (res.ok) c.put(e.request, res.clone()).catch(() => {});
        return res;
      }).catch(() => c.match('./index.html'))
    ))
  );
});

self.addEventListener('message', (e) => {
  if (!e.data) return;
  if (e.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (e.data.type === 'GET_VERSION' && e.ports && e.ports[0]) {
    e.ports[0].postMessage({ version: CACHE });
  }
});
