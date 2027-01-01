const V='areen-offline-23',B=new URL('./',self.registration.scope).pathname;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.allSettled(['','manifest.json','icon-192.png','icon-512.png'].map(p=>c.add(B+p)))))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('areen-offline-')&&k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
const rel=u.origin===location.origin?u.pathname.slice(B.length):'';
if(/^manifest(-admin)?\.json$/.test(rel))return e.respondWith(caches.open('areen-app').then(c=>c.match(rel)).then(x=>x||fetch(r)));
if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
e.respondWith(caches.open(V).then(async c=>{const hit=await c.match(r,{ignoreSearch:u.origin===location.origin});
if(r.mode==='navigate'){const fresh=fetch(r,{cache:'no-cache'}).then(async n=>{if(n.ok){const changed=hit&&n.headers.get('etag')&&n.headers.get('etag')!==hit.headers.get('etag');await c.put(r,n.clone());if(changed)setTimeout(async()=>(await self.clients.matchAll()).forEach(x=>x.postMessage('update')),2500)}return n});if(hit){e.waitUntil(fresh.catch(()=>{}));return Promise.race([fresh.catch(()=>hit),new Promise(ok=>setTimeout(()=>ok(hit),2500))])}return fresh.catch(async()=>await c.match(B)||Response.error())}
const net=fetch(r).then(n=>{if(n.ok&&(n.type==='basic'||n.type==='cors')&&!/no-store|private/i.test(n.headers.get('cache-control')||''))c.put(r,n.clone());return n});if(hit){e.waitUntil(net.catch(()=>{}));return hit}
return net.catch(async()=>(r.mode==='navigate'&&await c.match(B))||Response.error())}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.openWindow(B))});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{};e.waitUntil(caches.open('areen-app').then(c=>c.match('notif.json')).then(r=>r?r.json():{}).then(n=>self.registration.showNotification((n.name||'عرين')+' · '+(d.title||''),{body:d.body||'',icon:n.icon||B+'icon-192.png',image:n.image||undefined,badge:n.badge||B+'badge.png',tag:d.body,dir:'rtl'})))});
