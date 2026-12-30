const VERSION = "v4"; // har deploy pe bara badlav ho to barha dein
const PAGES = `aurex-pages-${VERSION}`;
const STATIC = `aurex-static-${VERSION}`;
const OFFLINE_URL = "/offline";

const APP_SHELL = [
  "/", "/about", "/booking", "/contact", "/gallery",
  "/privacy", "/services", "/terms", OFFLINE_URL,
  "/manifest.webmanifest",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(PAGES).then((cache) =>
      // allSettled: koi ek URL fail ho to poora install fail na ho
      Promise.allSettled(APP_SHELL.map((url) => cache.add(url)))
    ).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k.startsWith("aurex-") && k !== PAGES && k !== STATIC)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function save(cacheName, request, response) {
  if (response.ok) {
    const cache = await caches.open(cacheName);
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || request.headers.has("range")) return;

  // Pages: pehle network, net na ho to cache, warna offline page
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((res) => save(PAGES, request, res))
        .catch(async () =>
          (await caches.match(request, { ignoreSearch: true })) ||
          (await caches.match(OFFLINE_URL)) ||
          Response.error()
        )
    );
    return;
  }

  // Next.js ki hashed files kabhi badalti nahi: cache first
  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(request).then(
        (hit) => hit || fetch(request).then((res) => save(STATIC, request, res))
      )
    );
    return;
  }

  // Images aur fonts: cache dikhao, background mein update karo
  if (["image", "font"].includes(request.destination)) {
    const fresh = fetch(request).then((res) => save(STATIC, request, res));
    event.waitUntil(fresh.catch(() => {}));
    event.respondWith(caches.match(request).then((hit) => hit || fresh));
  }
});
