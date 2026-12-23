/* Lets the site open without internet. It always tries the internet first, so you never get
   stuck on an old version. Sync requests are left alone. */
const CACHE = "arzoo-os-1", WAIT = 4000;

self.addEventListener("install", e => e.waitUntil((async () => {
  const c = await caches.open(CACHE), page = await fetch("./", { cache: "no-cache" }), html = await page.clone().text();
  await c.put("./", page);
  const files = [...html.matchAll(/(?:src|href)="((?:js|css)\/[^"]+|[\w-]+\.(?:svg|png|webmanifest))"/g)].map(m => m[1]);
  await c.addAll(files);
  self.skipWaiting();
})()));

self.addEventListener("activate", e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith("arzoo-os-") && k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

self.addEventListener("fetch", e => {
  const u = new URL(e.request.url), font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (e.request.method !== "GET" || !(font || u.origin === location.origin) || u.pathname.startsWith("/api/")) return;
  const key = e.request.mode === "navigate" ? "./" : e.request;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), saved = await c.match(key);
    if (font && saved) return saved;
    const net = fetch(e.request).then(r => { if (r.ok && !r.redirected) c.put(key, r.clone()); return r; });
    if (!saved) return net;
    net.catch(() => {});
    return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(ok, WAIT, saved))]);
  })());
});
