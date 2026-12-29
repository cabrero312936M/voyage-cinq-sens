// Mode hors ligne : ne s'active qu'en HTTPS (GitHub Pages) ou sur localhost.
// Réseau d'abord (toujours la dernière version), cache en secours.
// Changer VERSION à chaque mise en ligne, et ajouter ici toute nouvelle image.
const VERSION = "voyage-cinq-sens-v3";
const FICHIERS = ["./", "index.html", "style.css", "app.js", "escales.js", "monde.js", "carte.js", "manifest.webmanifest", "img/drapeaux.png",
  "polices/figtree.woff2", "icones/icone-180.png", "icones/icone-192.png", "icones/icone-512.png"];

self.addEventListener("install", e => {
  // tout ou rien : l'application n'est prête hors ligne que si elle est complète
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS.map(u => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith("voyage-cinq-sens-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copie = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put(e.request, copie))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
