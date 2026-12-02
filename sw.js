/* Cantiere · Capitano — serve solo quando l'app sta su un indirizzo web: la fa aprire anche senza rete.
   Mostra subito la copia salvata e intanto scarica quella nuova per la volta dopo. */
const C='cantiere-v1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});const net=fetch(r).then(x=>{if(x&&x.ok)c.put(r,x.clone());return x;}).catch(()=>hit);return hit||net;}));});
