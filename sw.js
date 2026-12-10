// Service worker Kantin KVKS: cache-first supaya app terbuka tanpa internet.
// Tukar nombor versi setiap kali fail app dikemas kini.
const CACHE = "kantin-kvks-v1";

const FAIL_CACHE = [
  "./",
  "./index.html",
  "./css/style.css",
  "./js/app.js",
  "./img/logo.png",
  "./img/icon-192.png",
  "./img/icon-512.png",
  "./manifest.json",
];

// Pasang: simpan semua fail penting ke cache
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(FAIL_CACHE))
  );
  self.skipWaiting();
});

// Aktif: buang cache versi lama
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((nama) =>
      Promise.all(nama.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: cache dahulu, rangkaian jika tiada
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((hit) => {
      if (hit) return hit;
      return fetch(event.request)
        .then((res) => {
          if (res && res.ok && new URL(event.request.url).origin === location.origin) {
            const salinan = res.clone();
            caches.open(CACHE).then((c) => c.put(event.request, salinan));
          }
          return res;
        })
        .catch(() => caches.match("./index.html"));
    })
  );
});
