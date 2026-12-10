const CACHE = "kamali-offline-PQl9xzOtvEQM9OOD0No_Y";
const BASE = "/kamalit";
const ASSETS = ["/kamalit/","/kamalit/manifest.webmanifest","/kamalit/invoice/logo.jpg","/kamalit/fonts/Vazirmatn-Regular.ttf","/kamalit/fonts/Vazirmatn-Bold.ttf","/kamalit/icons/icon-192.png","/kamalit/icons/icon-512.png","/kamalit/_next/static/PQl9xzOtvEQM9OOD0No_Y/_buildManifest.js","/kamalit/_next/static/PQl9xzOtvEQM9OOD0No_Y/_ssgManifest.js","/kamalit/_next/static/chunks/457b55d5-4c19c7df65ee7d79.js","/kamalit/_next/static/chunks/862-332170983918419b.js","/kamalit/_next/static/chunks/app/_not-found/page-638cf0edf9c56e46.js","/kamalit/_next/static/chunks/app/admin/page-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/api/action/route-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/api/admin/route-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/api/google/callback/route-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/api/google/start/route-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/api/login/route-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/api/logout/route-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/api/setup/route-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/layout-bbf8d4ff4251c8be.js","/kamalit/_next/static/chunks/app/login/page-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/app/page-59db3bc2fe43ef56.js","/kamalit/_next/static/chunks/app/setup/page-4aad1637a9f9dab7.js","/kamalit/_next/static/chunks/framework-39d150b41cc9726e.js","/kamalit/_next/static/chunks/main-8396d19af4840898.js","/kamalit/_next/static/chunks/main-app-dbf529441f20bf03.js","/kamalit/_next/static/chunks/pages/_app-f303475dc739e982.js","/kamalit/_next/static/chunks/pages/_error-24cd7773007d94bf.js","/kamalit/_next/static/chunks/polyfills-42372ed130431b0a.js","/kamalit/_next/static/chunks/webpack-35bfc7e9afa1e7c5.js","/kamalit/_next/static/css/612773fb5a553cc6.css","/kamalit/_next/static/media/Vazirmatn-Bold.c635278e.ttf","/kamalit/_next/static/media/Vazirmatn-Regular.6bbfec96.ttf"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener("message", (event) => {
  if (event.data === "activate-update") event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(caches.keys().then((keys) => Promise.all(
    keys.filter((key) => key.startsWith("kamali-offline-") && key !== CACHE).map((key) => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  if (event.request.mode === "navigate" && (url.pathname === BASE || url.pathname === BASE + "/")) {
    event.respondWith(caches.open(CACHE).then((cache) => cache.match(BASE + "/")));
  } else if (url.pathname.startsWith(BASE + "/_next/static/") || ASSETS.includes(url.pathname)) {
    event.respondWith(caches.match(event.request).then((cached) => cached || fetch(event.request)));
  }
});
