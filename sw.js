// Guarda os arquivos do app para abrir mesmo sem internet.
const CACHE='monster-v19';
const FILES=['/','/index.html','/moves.js','/manifest.json','/icon-192.png','/icon-512.png','/mascote/nivel1.webp','/mascote/nivel2.webp','/mascote/nivel3.webp','/mascote/nivel4.webp','/mascote/nivel5.webp','/mascote/f-nivel1.webp','/mascote/f-nivel2.webp','/mascote/f-nivel3.webp','/mascote/f-nivel4.webp','/mascote/f-nivel5.webp'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  // Rede primeiro (para pegar atualizações), cache se estiver offline.
  e.respondWith(fetch(e.request).then(r=>{
    if(r.ok&&new URL(e.request.url).origin===location.origin){const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}
    return r;
  }).catch(()=>caches.match(e.request).then(m=>m||caches.match('/index.html'))));
});
