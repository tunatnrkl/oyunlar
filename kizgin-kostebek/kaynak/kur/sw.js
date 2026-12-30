// Telefona kurulan oyun internetsiz de açılsın. Önce ağdan yenisini ister, olmazsa saklanan sürüm açılır
const AD='kostebek-1',L=['./','manifest.webmanifest','ikon-192.png','ikon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(AD).then(c=>c.addAll(L)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(q=>q.startsWith('kostebek-')&&q!=AD).map(q=>caches.delete(q)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.startsWith(registration.scope))return;
 e.respondWith((async()=>{const c=await caches.open(AD),k=r.mode=='navigate'?'./':r;const d=new AbortController(),z=setTimeout(()=>d.abort(),6000);try{const y=await fetch(r.url,{cache:'no-cache',signal:d.signal});if(y.ok){await c.put(k,y.clone())}clearTimeout(z);return y}catch(_){clearTimeout(z);return await c.match(k,{ignoreSearch:true})||Response.error()}})())});
