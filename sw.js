const CACHE = "kamali-offline-ASdmAJClwqhtgtetRqtzJ";
const BASE = "/kamalit";
const ASSETS = ["/kamalit/","/kamalit/manifest.webmanifest","/kamalit/invoice/logo.jpg","/kamalit/fonts/Vazirmatn-Regular.ttf","/kamalit/fonts/Vazirmatn-Bold.ttf","/kamalit/icons/icon-192.png","/kamalit/icons/icon-512.png","/kamalit/_next/static/ASdmAJClwqhtgtetRqtzJ/_buildManifest.js","/kamalit/_next/static/ASdmAJClwqhtgtetRqtzJ/_ssgManifest.js","/kamalit/_next/static/chunks/724-100d05c9561fd2e3.js","/kamalit/_next/static/chunks/a6a0cd53-fa1e19a3ec34226f.js","/kamalit/_next/static/chunks/app/_not-found/page-72d9ed8557c5007a.js","/kamalit/_next/static/chunks/app/admin/page-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/api/action/route-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/api/admin/route-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/api/google/callback/route-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/api/google/start/route-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/api/login/route-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/api/logout/route-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/api/setup/route-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/layout-9ce78653ea4e3cd9.js","/kamalit/_next/static/chunks/app/login/page-7e90b495264e180e.js","/kamalit/_next/static/chunks/app/page-92654e4713dc1b18.js","/kamalit/_next/static/chunks/app/setup/page-7e90b495264e180e.js","/kamalit/_next/static/chunks/framework-f5cd48b0932fb310.js","/kamalit/_next/static/chunks/main-237d27507fde7b18.js","/kamalit/_next/static/chunks/main-app-7b9d782a2bb90689.js","/kamalit/_next/static/chunks/pages/_app-8d65bdc4fbac0127.js","/kamalit/_next/static/chunks/pages/_error-5455e14603c88119.js","/kamalit/_next/static/chunks/polyfills-42372ed130431b0a.js","/kamalit/_next/static/chunks/webpack-c105f2d434487c53.js","/kamalit/_next/static/css/de3eeeece6fbeb9c.css","/kamalit/_next/static/media/Vazirmatn-Bold.c635278e.ttf","/kamalit/_next/static/media/Vazirmatn-Regular.6bbfec96.ttf"];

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
