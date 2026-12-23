// internetsiz çalışması için: önce ağ, olmazsa saklanan kopya
const N='oktem-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(['./','manifest.json','icon.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok&&new URL(r.url).origin===location.origin){const k=r.clone();caches.open(N).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
