/* Service worker 4S: simpan kulit aplikasi supaya pembuka & halaman "tiada internet" sentiasa keluar.
   Sistem 4S sendiri (script.google.com) tidak disimpan — sentiasa data terkini. */
const VERSI = "4s-v3";
const KULIT = ["./", "./index.html", "./guru/", "./guru/index.html", "./guru/manifest.json", "./ibubapa/", "./ibubapa/index.html", "./ibubapa/manifest.json",
  "./ikon/ikon-192.png", "./ikon/ikon-512.png", "./ikon/ikon-maskable-512.png", "./ikon/apple-touch-icon.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSI).then(c => c.addAll(KULIT)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSI).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  // Rangkaian dahulu (dapat versi terbaharu), simpanan jika luar talian
  e.respondWith(fetch(e.request).then(r => { const s = r.clone(); caches.open(VERSI).then(c => c.put(e.request, s)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
