const C='matsuyama-v31';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('matsuyama-v')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(q).then(r=>{if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(q,c))}return r})
      .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));return}
  if(/(^|\.)gstatic\.com$|^fonts\.googleapis\.com$/.test(u.hostname)){
    e.respondWith(caches.match(q).then(r=>r||fetch(q).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(q,c));return res})))}
});
