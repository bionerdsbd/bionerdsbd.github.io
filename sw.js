/* BIO NERDS এখন https://bionerds.info.bd — পুরনো ঠিকানার service worker নিজেকে সরিয়ে দেয় */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k))))
    .then(() => self.registration.unregister())
    .then(() => self.clients.matchAll({type: "window"}))
    .then(cs => cs.forEach(c => c.navigate(c.url)))
));
