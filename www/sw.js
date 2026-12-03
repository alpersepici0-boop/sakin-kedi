// Sakin Kedi: çevrimdışı çalışma için uygulama kabuğunu önbelleğe alır.
const CACHE='sakin-kedi-v1';
const ASSETS=["./","index.html","fonts.css","manifest.webmanifest","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","fonts/inter-latin-400-normal.woff2","fonts/inter-latin-500-normal.woff2","fonts/inter-latin-600-normal.woff2","fonts/inter-latin-700-normal.woff2","fonts/inter-latin-ext-400-normal.woff2","fonts/inter-latin-ext-500-normal.woff2","fonts/inter-latin-ext-600-normal.woff2","fonts/inter-latin-ext-700-normal.woff2","fonts/jetbrains-mono-latin-500-normal.woff2","fonts/jetbrains-mono-latin-ext-500-normal.woff2","fonts/outfit-latin-500-normal.woff2","fonts/outfit-latin-600-normal.woff2","fonts/outfit-latin-700-normal.woff2","fonts/outfit-latin-ext-500-normal.woff2","fonts/outfit-latin-ext-600-normal.woff2","fonts/outfit-latin-ext-700-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  // Sayfa: önce ağ (güncellemeler gelsin), olmazsa önbellek. Diğerleri: önce önbellek.
  if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put('index.html',c));return r}).catch(()=>caches.match('index.html')));return}
  e.respondWith(caches.match(e.request).then(m=>m||fetch(e.request)));
});
