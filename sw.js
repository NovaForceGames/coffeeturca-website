const C='coffeeturca-v19';
const BRIDGE='https://coffeeturca-bridge-production.up.railway.app';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['/','/index.html','/app-v17.js','/manifest.json','/icon-192.png','/icon-512.png'])))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const cl=r.clone();caches.open(C).then(c=>c.put(e.request,cl));return r}).catch(()=>caches.match(e.request)))});
self.addEventListener('push',e=>{
  let d={title:'🔔 CoffeeTurca — Yeni Sipariş!',body:'Yeni bir sipariş geldi.',badge:1};
  try{const j=e.data.json(); d.title=j.title||d.title; d.body=j.body||d.body; if(j.badge)d.badge=j.badge;}catch(_){}
  const opts={body:d.body, icon:'/icon-192.png', badge:'/icon-192.png', data:{url:'/'}};
  e.waitUntil(Promise.all([
    self.registration.showNotification(d.title, opts),
    (navigator.setAppBadge ? navigator.setAppBadge(d.badge).catch(()=>{}) : Promise.resolve())
  ]));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(fetch(BRIDGE+'/seen',{method:'POST'}).catch(()=>{}).then(()=>clients.openWindow('/')));
});
