// v7 — the page itself is always fetched fresh from the server (no browser cache);
// the saved copy is used only when there is no internet.
const C="hall-v7";
self.addEventListener("install",e=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET"||new URL(r.url).origin!==location.origin)return;
 const page=r.mode==="navigate"||/\.html?$|\/$/.test(new URL(r.url).pathname);
 const net=page?fetch(r.url,{cache:"no-store",credentials:"same-origin"}):fetch(r,{cache:"no-cache"});
 e.respondWith(net.then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))});
