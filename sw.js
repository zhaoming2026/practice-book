
const cacheName='practice-book-14655d6221ff',files=['./','./index.html','./data.bin','./icon.png','./icon.svg','./app.webmanifest','./focus.html','./focus.webmanifest'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName);
 await Promise.all(files.map(async path=>{const r=await fetch(path,{cache:'reload'});if(!r.ok)throw Error();await c.put(path,r)}));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('practice-book-')&&k!==cacheName)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const u=new URL(e.request.url);if(!u.href.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const c=await caches.open(cacheName),cached=await c.match(e.request,{ignoreSearch:true});
 return cached||fetch(e.request)
 })())
})

