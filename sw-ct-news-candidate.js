const C='coffeeturca-v39';
const BRIDGE='https://coffeeturca-bridge-production.up.railway.app';
// Match the versioned URL in index.html exactly so a fresh offline PWA
// can populate the product shelf immediately after the cache upgrade.
const CORE=['/','/index.html','/app-v17.js','/app-v17.js?v=28','/manifest.json','/icon-192.png','/icon-512.png','/photos/p/2eff209c5cd9.jpg','/photos/p/2eab4a634b36.jpg'];
function publicAsset(req){
  const u=new URL(req.url);
  if(u.origin!==self.location.origin || req.method!=='GET')return false;
  return CORE.includes(u.pathname+u.search) ||
    (/^\/(photos|media)\//.test(u.pathname)&&!u.search);
}
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  // Navigations are NETWORK-FIRST: a stale cached shell must never pin a
  // phone to an old layout. Fresh HTML updates the cache for offline use;
  // the cache answers only when the network is unreachable.
  if((e.request.mode==='navigate'||e.request.destination==='document')&&new URL(e.request.url).origin===self.location.origin){
    e.respondWith(fetch(e.request).then(r=>{
      if(r.ok&&!r.redirected){const cl=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,cl)).catch(()=>{}))}
      return r
    }).catch(()=>caches.match(e.request)));
    return;
  }
  // Network only for cart, checkout, private/account and cross-origin requests.
  // A cached empty cart or an old checkout response is never a valid fallback.
  if(!publicAsset(e.request))return;
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&!r.redirected){const cl=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,cl)).catch(()=>{}))}
    return r
  }).catch(()=>caches.match(e.request)));
});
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
