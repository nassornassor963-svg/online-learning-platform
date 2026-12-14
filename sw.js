const CACHE_NAME = "smart-learn-v10";
const APP_BASE = new URL("./", self.location.href);
const APP_SHELL = [
  "",
  "index.html",
  "courses.html",
  "about.html",
  "contact.html",
  "quiz.html",
  "css/style.css",
  "js/courses.js",
  "js/progress.js",
  "js/main.js",
  "manifest.webmanifest",
  "assets/icon-192.png",
  "assets/icon-512.png"
].map(path => new URL(path, APP_BASE).href);

self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true }).then(cached => cached || caches.match(new URL("index.html", APP_BASE).href)))
  );
});
