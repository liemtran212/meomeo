const K='meomeo-bome-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(K).then(c=>c.addAll(['./','manifest.webmanifest','bm-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('meomeo-bome-')&&x!=K).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;
 e.respondWith(fetch(q,{cache:'no-store'}).then(r=>{if(r.ok){const b=r.clone();caches.open(K).then(c=>c.put(q.mode=='navigate'?'./':q,b))}return r}).catch(()=>caches.match(q.mode=='navigate'?'./':q)))});
