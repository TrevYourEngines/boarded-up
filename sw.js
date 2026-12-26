/* Keeps a copy of the game in the browser, so the website opens with no signal. build.py fills in the hash of index.html, so each
   build is a new worker. A visit plays the saved copy at once and fetches a newer one behind it, for the next visit. */
const HASH='586b4422525a18729f0c3870ea0d915e520b831c33cc373a17c5785ec1ce3970',PRE='boarded-up-',CACHE=PRE+HASH,ROOT=new URL('./',self.location).href;
const hex=b=>[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,'0')).join('');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const r=await fetch(ROOT,{cache:'reload'}),body=await r.arrayBuffer();
 // GitHub can serve the old page beside the new worker for a few minutes, and hotel Wi-Fi can answer with its own page.
 // Then the install fails, the last good copy stays, and the next visit tries again
 if(!r.ok||hex(await crypto.subtle.digest('SHA-256',body))!==HASH)throw Error('not the page this worker was built for');
 await(await caches.open(CACHE)).put(ROOT,new Response(body,{headers:{'content-type':'text/html; charset=utf-8'}}));
 await self.skipWaiting()})()));
// other sites on the same address share the cache list, so only touch our own
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(PRE)&&k!==CACHE)await caches.delete(k);
 await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=e.request.url.split(/[?#]/)[0];
 if(e.request.mode==='navigate'&&(u===ROOT||u===ROOT+'index.html'))e.respondWith((async()=>await(await caches.open(CACHE)).match(ROOT)||fetch(e.request))())});
