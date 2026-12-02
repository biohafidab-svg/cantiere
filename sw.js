/* Cantiere · Capitano — serve solo quando l'app sta su un indirizzo web: la fa aprire anche senza rete.
   v2: PRIMA prova a prendere la pagina nuova dalla rete (così una versione nuova caricata sul sito arriva subito);
   se la rete non risponde entro 4 secondi, o manca, mostra la copia salvata. */
const C='cantiere-v2';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r,{ignoreSearch:true});
  const net=fetch(r,{cache:'no-cache'}).then(x=>{if(x&&x.ok)c.put(r,x.clone());return x;});
  if(!hit)return net;
  return Promise.race([net,new Promise(ok=>setTimeout(()=>ok(null),4000))]).then(x=>x&&x.ok?x:hit).catch(()=>hit);}));});
