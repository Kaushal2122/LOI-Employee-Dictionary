const CACHE_NAME = 'loesche-directory-v3';
const CORE_FILES = ['./', './index.html', './manifest.webmanifest', './Employee_Data.xlsx'];
const XLSX_LIB = 'https://cdn.sheetjs.com/xlsx-0.20.3/package/dist/xlsx.full.min.js';

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(CORE_FILES.map(url => cache.add(url)));
    try {
      const response = await fetch(XLSX_LIB, { mode: 'no-cors' });
      await cache.put(XLSX_LIB, response);
    } catch (e) {
      // The app can still load the library from the CDN when online.
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('loesche-directory-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  if (url.href === XLSX_LIB) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(XLSX_LIB);
      if (cached) return cached;
      try {
        const fresh = await fetch(request);
        if (fresh.ok || fresh.type === 'opaque') await cache.put(XLSX_LIB, fresh.clone());
        return fresh;
      } catch (e) {
        return cached || Response.error();
      }
    })());
    return;
  }

  if (url.origin === self.location.origin && url.pathname.endsWith('/Employee_Data.xlsx')) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(request, { cache: 'no-store' });
        if (fresh.ok) await cache.put(request, fresh.clone());
        return fresh;
      } catch (e) {
        return (await cache.match(request)) || Response.error();
      }
    })());
    return;
  }

  if (url.origin === self.location.origin && (url.pathname.endsWith('/index.html') || url.pathname.endsWith('/manifest.webmanifest'))) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      try {
        const fresh = await fetch(request);
        if (fresh.ok) await cache.put(request, fresh.clone());
        return fresh;
      } catch (e) {
        return (await cache.match(request)) || Response.error();
      }
    })());
  }
});
