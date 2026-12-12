const C='stabilplus-v3',A=['./','index.html','manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// Seite: zuerst Netz (immer aktueller Stand), offline aus dem Cache. Übrige Dateien: zuerst Cache.
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put('index.html',c));return res})
   .catch(()=>caches.match('index.html').then(x=>x||caches.match('./'))));
  return;
 }
 e.respondWith(caches.match(r).then(x=>x||fetch(r)));
});
