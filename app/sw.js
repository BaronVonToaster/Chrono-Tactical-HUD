const CACHE_NAME = 'chrono-galactic-v24';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/themes.js',
  './js/recurrence.js',
  './js/audio.js',
  './js/storage.js',
  './js/app.js',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './assets/audio/consoleTypeConfirm_01.wav',
  './assets/audio/int_GEN_selThermDet_01.wav',
  './assets/audio/fol_GEN_ccFol_HUDcomnd_01.wav',
  './assets/audio/SW02_UX_Navigation_MatchmakingSuccess_02.wav',
  './assets/audio/SW02_UX_EOR_Victory_02.wav',
  './assets/audio/end_1.wav',
  './assets/audio/drd_GEN_r5_whistle_01.wav',
  './assets/audio/drd_GEN_r5_OK_01.wav',
  './assets/audio/drd_GEN_r5_angry_01.wav'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok && event.request.url.startsWith(self.location.origin)) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
        }
        return res;
      })
      .catch(() => caches.match(event.request))
  );
});
