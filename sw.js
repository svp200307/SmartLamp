self.addEventListener('install',e=>{
  e.waitUntil(caches.open('steppa-v1').then(c=>c.addAll(['./','index.html','app.js','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'])));
});
self.addEventListener('fetch',e=>{
  e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));
});
