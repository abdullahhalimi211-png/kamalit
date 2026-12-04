const CACHE = "kamali-offline-y5o0ZxGiHTJgjDSOR-vms";
const BASE = "/kamalit";
const ASSETS = ["/kamalit/","/kamalit/manifest.webmanifest","/kamalit/invoice/logo.jpg","/kamalit/fonts/Vazirmatn-Regular.ttf","/kamalit/fonts/Vazirmatn-Bold.ttf","/kamalit/icons/icon-192.png","/kamalit/icons/icon-512.png","/kamalit/_next/static/chunks/255-1bc1adb912dea885.js","/kamalit/_next/static/chunks/4bd1b696-c023c6e3521b1417.js","/kamalit/_next/static/chunks/app/_not-found/page-b8954ceb18a630d8.js","/kamalit/_next/static/chunks/app/admin/page-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/api/action/route-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/api/admin/route-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/api/google/callback/route-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/api/google/start/route-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/api/login/route-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/api/logout/route-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/api/setup/route-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/layout-e295a88aca1935f9.js","/kamalit/_next/static/chunks/app/login/page-44c38331d1736d59.js","/kamalit/_next/static/chunks/app/page-f5fe1a2943697910.js","/kamalit/_next/static/chunks/app/setup/page-44c38331d1736d59.js","/kamalit/_next/static/chunks/framework-28b60818f5cffd83.js","/kamalit/_next/static/chunks/main-app-0ca64050c9584ca5.js","/kamalit/_next/static/chunks/main-b73c02516aa9a36e.js","/kamalit/_next/static/chunks/pages/_app-7d307437aca18ad4.js","/kamalit/_next/static/chunks/pages/_error-cb2a52f75f2162e2.js","/kamalit/_next/static/chunks/polyfills-42372ed130431b0a.js","/kamalit/_next/static/chunks/webpack-505927b8b604a8e4.js","/kamalit/_next/static/css/0d7637a4ad081f7c.css","/kamalit/_next/static/media/Vazirmatn-Bold.c635278e.ttf","/kamalit/_next/static/media/Vazirmatn-Regular.6bbfec96.ttf","/kamalit/_next/static/y5o0ZxGiHTJgjDSOR-vms/_buildManifest.js","/kamalit/_next/static/y5o0ZxGiHTJgjDSOR-vms/_ssgManifest.js"];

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
