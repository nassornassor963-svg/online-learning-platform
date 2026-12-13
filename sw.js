const CACHE_NAME = "smart-learn-v2";
const APP_SHELL = [
  "/online-learning-platform/",
  "/online-learning-platform/index.html",
  "/online-learning-platform/courses.html",
  "/online-learning-platform/about.html",
  "/online-learning-platform/contact.html",
  "/online-learning-platform/quiz.html",
  "/online-learning-platform/css/style.css",
  "/online-learning-platform/js/courses.js",
  "/online-learning-platform/js/progress.js",
  "/online-learning-platform/js/main.js",
  "/online-learning-platform/manifest.webmanifest",
  "/online-learning-platform/assets/icon-192.png",
  "/online-learning-platform/assets/icon-512.png",
  "/online-learning-platform/assets/learning-hero.svg",
  "/online-learning-platform/assets/learning-community.svg"
];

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
      .catch(() => caches.match(event.request).then(cached => cached || caches.match("/online-learning-platform/index.html")))
  );
});
