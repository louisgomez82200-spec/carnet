const PORTE='porte-9e5293c37ccc',BASE=new URL('./',self.location).pathname;
const REGLE="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; worker-src 'self' blob:; connect-src 'self' wss:; img-src 'self' data: blob: https:; font-src 'self'; frame-src https://open.spotify.com; object-src 'none'; base-uri 'none'; form-action 'none'";
const lire=async(c,k)=>{const r=await c.match(k);return r?r.json().catch(()=>null):null},ecrire=(c,k,o)=>c.put(k,new Response(JSON.stringify(o)));
self.addEventListener('install',e=>e.waitUntil(caches.open(PORTE).then(c=>c.addAll(['./','icone.png'].map(u=>new Request(u,{cache:'reload'})))).catch(e=>{if(self.registration.active)throw e})));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const n of await caches.keys())if(n.startsWith('porte-')&&n!==PORTE)await caches.delete(n);await self.clients.claim()})()));
async function page(){const c=await caches.open('appli'),e=await lire(c,'etat');if(!e||!e.f)return null;
 const x=await lire(c,'essais')||{};let n=e.recu&&e.recu.n>e.n?e.recu.n:e.n,k=x.n===n?x.k:0;
 if(n!==e.n&&k>=3){await ecrire(c,'refus',{n});delete e.recu;await ecrire(c,'etat',e);await c.delete('p/'+n);n=e.n;k=0}
 if(k>=4)return null;
 const r=await c.match(n===e.n?'f/'+e.f['index.html']:'p/'+n);if(!r)return null;await ecrire(c,'essais',{n,k:k+1});
 return new Response(await r.blob(),{headers:{'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':REGLE}})}
const porte=async()=>{try{const r=await fetch('./',{cache:'no-store'});if(r.ok)return r}catch(e){}return await caches.match('./',{cacheName:PORTE})||Response.error()};
async function fichier(q,p){if(!p.endsWith('.bin')){const c=await caches.open('appli'),e=await lire(c,'etat'),r=e&&e.f&&e.f[p]&&await c.match('f/'+e.f[p])||await caches.match(q,{cacheName:PORTE,ignoreSearch:true});if(r)return r}return fetch(q)}
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(BASE))return;const p=decodeURIComponent(u.pathname.slice(BASE.length));
 if(q.mode==='navigate'){if(p===''||p==='index.html')e.respondWith((async()=>{const r=u.search?null:await page().catch(()=>null);return r||porte()})());return}
 e.respondWith(fichier(q,p))});
