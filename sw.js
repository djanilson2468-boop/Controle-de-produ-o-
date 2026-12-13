// Sempre busca a versão mais nova na internet; a cópia guardada só é usada sem conexão.
const CACHE='producao-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(
    fetch(r,{cache:'no-cache'}).then(resposta=>{
      if(resposta.ok){const copia=resposta.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copia)))}
      return resposta;
    }).catch(async()=>(await caches.match(r,{ignoreSearch:true}))||Response.error())
  );
});
