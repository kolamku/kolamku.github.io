const CACHE='kolamku-v1';
const FILE=['./','./index.html','./manifest.json','./icon-512.png','./logo.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILE)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
e.respondWith(fetch(e.request).then(r=>{const salin=r.clone();caches.open(CACHE).then(c=>c.put(e.request,salin));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{let d={judul:'KolamKu',isi:'Ana notifikasi anyar'};
try{d=Object.assign(d,e.data.json())}catch(x){if(e.data)d.isi=e.data.text()}
e.waitUntil(self.registration.showNotification(d.judul,{body:d.isi,icon:'icon-512.png',badge:'icon-512.png'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();
e.waitUntil(clients.matchAll({type:'window'}).then(cs=>{for(const c of cs){if('focus'in c)return c.focus()}return clients.openWindow('./')}))});
