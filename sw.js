const CACHE = "counter-v1";
const FILES = ["./", "index.html", "style.css", "app.js", "manifest.json", "icon.png"];

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES)));
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.open(CACHE)
      .then(cache => cache.match(event.request))
      .then(saved => saved ?? fetch(event.request))
  );
});