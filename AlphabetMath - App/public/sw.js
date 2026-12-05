/* AlphabetMath — offline helper (service worker).

   Rule: INTERNET FIRST, SAVED COPY SECOND.
     - Online: every file comes fresh from the website, and a copy is saved.
     - Offline: the saved copy is used instead, so the installed app still opens.

   Only the website build (AlphabetMath - App) uses this file; src/register-sw.js
   turns it on. It lives at /alphabetmath/sw.js, so it only looks after pages
   under /alphabetmath/. Change CACHE (e.g. -v2) to throw all saved copies away. */
const CACHE = 'alphabetmath-v1';

// Install: save the start page straight away, and take over without waiting.
self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add('./')));
});

// Activate: delete saved copies from any older CACHE name, then look after open pages.
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The page sends the list of files it already loaded before this helper was
// running (scripts, styles, fonts), so the very first visit is saved too.
self.addEventListener('message', (event) => {
  if (!event.data || event.data.type !== 'cache-urls') return;
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      Promise.all(event.data.urls.map((url) => cache.add(url).catch(() => {})))
    )
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  // Only our own files. Links to GitHub, email, etc. are left alone.
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      // ignoreVary: some servers label files "Vary: Origin", which would make the
      // lookup miss a saved copy we really have (scripts ask with an Origin, saves didn't).
      .catch(() =>
        caches.match(req, { ignoreVary: true }).then((saved) =>
          saved || (req.mode === 'navigate' ? caches.match('./', { ignoreVary: true }) : Response.error())
        )
      )
  );
});
