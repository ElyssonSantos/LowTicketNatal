const BUILD_VERSION = '__BUILD_VERSION__';
const FALLBACK_CACHE = BUILD_VERSION !== '__BUILD_VERSION__' ? BUILD_VERSION : 'natal-da-familia-v2';
const STATUS_DB_CACHE = 'natal-offline-meta-v2';

async function precacheFromManifest() {
  try {
    const res = await fetch('/precache-manifest.json', { cache: 'no-store' });
    if (!res.ok) {
      return { ready: false, version: FALLBACK_CACHE };
    }
    const manifest = await res.json();
    const version = manifest.version || FALLBACK_CACHE;
    const assets = Array.isArray(manifest.assets) ? manifest.assets : [];

    const cache = await caches.open(version);
    await Promise.all(
      assets.map(async (url) => {
        const response = await fetch(url, { cache: 'reload' });
        if (!response.ok) {
          throw new Error(`Failed to precache ${url}: ${response.status}`);
        }
        await cache.put(url, response);
      })
    );

    // Clean up older versioned caches
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k !== version && k !== STATUS_DB_CACHE)
        .map((k) => caches.delete(k))
    );

    const metaCache = await caches.open(STATUS_DB_CACHE);
    await metaCache.put(
      '/__offline_status__',
      new Response(JSON.stringify({ ready: true, version, count: assets.length }), {
        headers: { 'Content-Type': 'application/json' },
      })
    );

    return { ready: true, version, count: assets.length };
  } catch (err) {
    return { ready: false, error: String(err) };
  }
}

async function notifyClients(payload) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true, type: 'window' });
  for (const client of clients) {
    client.postMessage(payload);
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    precacheFromManifest().then((result) => {
      if (result.ready) {
        return notifyClients({ type: 'OFFLINE_READY', ...result });
      }
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim();
      const metaCache = await caches.open(STATUS_DB_CACHE);
      const match = await metaCache.match('/__offline_status__');
      if (match) {
        const data = await match.json();
        if (data.ready && (BUILD_VERSION === '__BUILD_VERSION__' || data.version === FALLBACK_CACHE)) {
          await notifyClients({ type: 'OFFLINE_READY', ...data });
        }
      }
    })()
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CHECK_OFFLINE_STATUS') {
    event.waitUntil(
      (async () => {
        const metaCache = await caches.open(STATUS_DB_CACHE);
        const match = await metaCache.match('/__offline_status__');
        if (match) {
          const data = await match.json();
          const hasCache = data.version ? await caches.has(data.version) : false;
          const versionMatches =
            BUILD_VERSION === '__BUILD_VERSION__' || data.version === FALLBACK_CACHE;
          if (data.ready && hasCache && versionMatches) {
            await notifyClients({ type: 'OFFLINE_READY', ...data });
            return;
          }
        }
        const res = await precacheFromManifest();
        if (res.ready) {
          await notifyClients({ type: 'OFFLINE_READY', ...res });
        }
      })()
    );
  }
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js' || url.pathname === '/precache-manifest.json') return;

  event.respondWith(
    (async () => {
      const cached = await caches.match(event.request, { ignoreSearch: true });
      if (cached) return cached;

      try {
        const networkResponse = await fetch(event.request);
        if (networkResponse.ok && event.request.mode !== 'navigate') {
          const keys = await caches.keys();
          const activeCacheName =
            keys.find((k) => k.startsWith('natal-da-familia-')) || FALLBACK_CACHE;
          const cache = await caches.open(activeCacheName);
          cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      } catch {
        if (event.request.mode === 'navigate') {
          const fallback = await caches.match('/index.html');
          if (fallback) return fallback;
        }
        return new Response('Sem conexão e recurso não armazenado em cache.', {
          status: 503,
          headers: { 'Content-Type': 'text/plain; charset=utf-8' },
        });
      }
    })()
  );
});
