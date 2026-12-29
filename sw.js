const cacheName='numberlings-v1'
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html']))))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request).then(r=>{
 if(r.ok){const copy=r.clone();caches.open(cacheName).then(c=>c.put("./",copy)).catch(()=>{})}
 return r
 }).catch(()=>caches.match('./')))
})
