// lets the app open with no signal. It keeps only the app's own files (the ones on GitHub), never anything about a room.
// It always asks for the newest file first, so an update shows the next time the app opens.
const KEEP = "app-2", FILES = ["./", "app.css", "app.js", "config.js", "manifest.webmanifest", "art/art-2-wide.webp", "art/art-2-tall.webp", "icons/icon-180.png", "icons/icon-192.png", ...["maple", "gum", "oak", "willow", "blossom", "elm"].map(l => "leaves/" + l + ".webp")];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(KEEP).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== KEEP).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || u.search) return;   // (Google is never touched)
  e.respondWith((async () => {
    const c = await caches.open(KEEP), stop = new AbortController(), t = setTimeout(() => stop.abort(), 5000);   // (a very slow signal: use the kept one)
    try { const r = await fetch(e.request.url, { signal: stop.signal, cache: "no-cache", credentials: "omit" }); if (r.ok) { c.put(e.request.url, r.clone()); return r; } return (await c.match(e.request.url)) || r; }
    catch (x) { return (await c.match(e.request.url)) || Response.error(); } finally { clearTimeout(t); }
  })());
});
