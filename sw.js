const prefix = 'orfo-shell-v1-';
const cacheName = prefix + 'kim31-1';
const scope = new URL(self.registration.scope);
const home = new URL('index.html', scope).href;
const assets = [
  'expert/unique31.js',
  'workbook/brief30.js','workbook/quick31.js','workbook/quick30.css',
  'workbook/reading.css','workbook/library30.js','workbook/desk28.css','workbook/practice28.js','workbook/desk28.js','workbook/library.css','expert/focus.js','expert/review29.js','expert/corpus.js','expert/proof28.js','expert/assessment27.js','workbook/words27.js','workbook/lessons27.js','workbook/chapters27.js','workbook/reader27.js','workbook/reader27.css','workbook/full.css',
  'workbook/night.css','workbook/atelier.css','workbook/atelier.js',
  ...Array.from({length:16},(_,i)=>`workbook/scenes/${i}.svg`),
  "workbook/interface.css", "workbook/paper.css", "workbook/themes.css", "workbook/types.css", "workbook/fonts/jetbrains-mono-cyrillic-wght-normal.woff2", "workbook/fonts/manrope-cyrillic-wght-normal.woff2", "workbook/fonts/jetbrains-mono-latin-wght-normal.woff2", "workbook/fonts/pt-serif-latin-400-normal.woff2", "workbook/fonts/pt-serif-latin-700-normal.woff2", "workbook/fonts/pt-serif-cyrillic-700-normal.woff2", "workbook/fonts/manrope-latin-wght-normal.woff2", "workbook/fonts/pt-serif-cyrillic-400-normal.woff2","workbook/fonts/ui.woff", "workbook/fonts/inter-latin.woff2", "workbook/fonts/lora-cyrillic.woff2", "workbook/fonts/inter-cyrillic.woff2", "workbook/fonts/lora-latin.woff2", "workbook/fonts.css", "workbook/study.css", "workbook/study.js", "workbook/seminars.js",
  'manifest.webmanifest','workbook/edition.css','workbook/edition30.js','workbook/units.js',...['texts','rows','passages','syntax','cases','atlas','scoring26','selection31'].map(file=>'expert/'+file+'.js'),...Array.from({length:6},(_,i)=>'studio/characters/face-'+i+'.webp'),
  ...[32,180,192,512].map(size=>'studio/mark-'+size+'.png'),
  ...Array.from({length:16},(_,i)=>['tap','nav','ok','err'].map(action=>'workbook/sounds/packs30/'+i+'-'+action+'.wav')).flat()]
  .map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll([home, ...assets].map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== scope.origin) return;
  const asset = url.origin + url.pathname;
  if (request.mode === 'navigate' && (url.pathname === scope.pathname || asset === home)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response.status < 500) return response;
      } catch { /* Recover the preloaded app when the network is unavailable. */ }
      return (await caches.open(cacheName)).match(home);
    })());
  } else if (assets.includes(asset)) {
    event.respondWith((async () => (await (await caches.open(cacheName)).match(asset)) || fetch(request))());
  }
});

// Confirm readiness only after this worker controls the client and its assets are installed.
self.addEventListener('message', event => {
  if (event.data === 'offline-release') event.ports[0]?.postMessage(cacheName);
});
