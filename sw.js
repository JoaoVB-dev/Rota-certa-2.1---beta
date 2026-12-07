const C='rotacerta-local-29-calendar';
const files=['./','./index.html','./app.js','./app.js?v=29','./manifest.webmanifest','./manifest.webmanifest?v=29','./logo-rota.svg','./rota-180.png','./rota-192.png','./rota-512.png'];
const scope=self.registration.scope;
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(files.map(f=>new Request(new URL(f,scope),{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('rotacerta-')&&k!==C)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==new URL(scope).origin||!u.href.startsWith(scope))return;
const known=files.some(f=>new URL(f,scope).href===u.href);
if(r.mode!=='navigate'&&!known)return;
e.respondWith((async()=>{const c=await caches.open(C);try{const response=await fetch(r,{cache:'no-cache'});if(response.ok){await c.put(r,response.clone());return response}}catch{}return (await c.match(r))||(r.mode==='navigate'?await c.match(new URL('./index.html',scope).href):undefined)||Response.error()})())});