// Хранит страницу на устройстве, чтобы она открывалась без интернета
const C='jeans-1',F=['./','index.html','manifest.json','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jeans-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||!r.url.startsWith(self.registration.scope))return;
  const key=r.mode==='navigate'?'index.html':r;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(key,{ignoreSearch:true});
    const net=fetch(r.mode==='navigate'?new Request('index.html',{cache:'no-cache'}):r).then(x=>{if(x.ok)c.put(key,x.clone());return x});
    if(hit){e.waitUntil(net.catch(()=>{}));return hit}return net}))});
