const V='jogos-a6d32c8c4a',P=['/jogos/', '/jogos/amigo-ladrao/', '/jogos/masmorra/', '/jogos/dez/', '/jogos/cara/', '/jogos/ilha/'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(P)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jogos-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;let p=new URL(e.request.url).pathname.replace('index.html','');if(!p.endsWith('/'))p+='/';if(!P.includes(p))return;
e.respondWith(Promise.race([fetch(e.request),new Promise((_,n)=>setTimeout(n,4000))]).then(r=>{if(!r.ok)throw 0;return r}).catch(()=>caches.match(p).then(r=>r||fetch(e.request))))});
