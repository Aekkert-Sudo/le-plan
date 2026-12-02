const C='cockpit-202612021';
const FILES=['./','index.html','manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png'];
const OWN=FILES.map(f=>new URL(f,self.location).pathname);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.indexOf('cockpit-')===0&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin!==location.origin||OWN.indexOf(u.pathname)<0)return;
  e.respondWith((async()=>{
    const cache=await caches.open(C);
    try{const r=await fetch(e.request);if(r&&r.ok)cache.put(e.request,r.clone());return r;}
    catch(err){return (await cache.match(e.request,{ignoreSearch:true}))||(await cache.match('index.html'))||Response.error();}
  })());
});
