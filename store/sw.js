// RELEASE STEPS: change VERSION below (e.g. '5.4'), then run ./build_store.sh so the store copy matches, commit, push. Installed copies will prompt to update.
const VERSION='5.3';
const STORE=self.registration.scope.includes('/store/'),PFX=STORE?'chordkeys-store-':'chordkeys-',CACHE=PFX+VERSION;
const mine=k=>k.startsWith(PFX)&&(STORE||!k.startsWith('chordkeys-store-'));
const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>mine(x)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('message',e=>{
  if(e.data==='SKIP_WAITING')self.skipWaiting();
  if(e.data==='GET_VERSION'&&e.ports[0])e.ports[0].postMessage(VERSION);
});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
