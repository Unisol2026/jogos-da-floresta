// Guarda tudo no aparelho para abrir sem internet. A página vem da rede quando há conexão, para receber versões novas.
const C='floresta-6cf59370062f',ARQ=['./','jogo.bin?6cf59370062f','bicicleta.bin?6cf59370062f','skate.bin?6cf59370062f','esqui.bin?6cf59370062f','camarim.bin?6cf59370062f','manifest.webmanifest','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('floresta-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(r.mode==='navigate')e.respondWith(Promise.race([fetch(r).then(x=>x.ok?x:Promise.reject()),new Promise((_,n)=>setTimeout(n,4000))]).catch(async()=>await caches.match('./')||fetch(r)));
  else e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
