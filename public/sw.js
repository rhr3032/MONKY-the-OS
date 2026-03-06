/*
  Reset service worker for localhost/dev cache issues.
  This worker clears old caches, takes control, then unregisters itself.
*/

self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const cacheKeys = await caches.keys();
      await Promise.all(cacheKeys.map((key) => caches.delete(key)));

      await self.clients.claim();
      await self.registration.unregister();

      const clients = await self.clients.matchAll({
        type: "window",
        includeUncontrolled: true,
      });

      for (const client of clients) {
        client.navigate(client.url);
      }
    })()
  );
});

self.addEventListener("fetch", () => {
  // No runtime caching. This file only exists to retire stale workers.
});
