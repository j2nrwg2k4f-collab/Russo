// Fa funzionare l'app senza internet. Online scarica sempre l'ultima versione.
const C='russo-2',F=['./','index.html','manifest.webmanifest','icona.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('russo-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const put=x=>{if(x.ok||x.type==='opaque'){const c=x.clone();e.waitUntil(caches.open(C).then(k=>k.put(r,c)))}return x};
 if(u.origin!==location.origin)return;
 e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||(r.mode==='navigate'?caches.match('index.html'):Response.error()))))});
