const root=self.registration.scope, doc=new URL('index.html',root).href;
const prefix='physics-c-', key=prefix+'ba79803af9';
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key);
 const res=await fetch(doc,{cache:'reload'});
 if(!res.ok || !(res.headers.get('Content-Type')||'').includes('text/html')||!(await res.clone().text()).includes('physicsC-workbook-1'))throw Error('Unavailable');
 await cache.put(doc,res);await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const t of await caches.keys())if(t.startsWith(prefix)&&t!==key)await caches.delete(t);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.mode!=='navigate'||e.request.method!=='GET'||![doc,root].includes(url.origin+url.pathname))return;
 e.respondWith((async()=>{const c=await caches.open(key);return await c.match(doc)||fetch(e.request)})());
});
