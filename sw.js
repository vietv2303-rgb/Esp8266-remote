// Service Worker cache name for offline UI preview
const CACHE_NAME = "esp-ir-5ac-5tv-en-v1";
const CORE_ASSETS = ["./", "./index.html"];

self.addEventListener("install", (event) => {
  // Pre-cache core UI assets so buttons remain visible when offline or connected to ESP AP
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  // Clean up outdated cache versions
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  // Bypass cache for direct hardware control requests to the ESP access point
  if (event.request.url.includes("192.168.4.1")) return;
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
