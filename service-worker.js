'use strict';
const CACHE = 'OneSparkOfficial-v1.4.3';
const HOME = new URL('./index.html', self.location).href;
const ASSETS = ['style-v1.4.css', 'app-v1.4.js', 'onespark-logo-white.svg', 'onespark-home-180.png', 'onespark-home-192.png', 'onespark-home-512.png'].map(file => new URL(file, self.location).href);
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const home = await fetch(HOME, {cache:'reload'});
    if (!home.ok || !(await home.clone().text()).includes('OneSpark Digital Studio · v1.4')) throw new Error('OneSpark v1.4 is not ready');
    await cache.addAll(ASSETS.map(url => new Request(url, {cache:'reload'})));
    await cache.put(HOME, home);
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== CACHE && /^(OneSparkCache-v\d+|OneSparkOfficial-v[\d.]+)$/.test(key)).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.mode === 'navigate' && (url.href.split(/[?#]/)[0] === HOME || url.href.split(/[?#]/)[0] === self.registration.scope)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        return await fetch(req, {cache:'no-cache'});
      } catch {
        return await cache.match(HOME) || Response.error();
      }
    })());
  } else if (ASSETS.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      return await cache.match(req) || fetch(req);
    })());
  }
});
