// ACZC Bells offline cache. Bump VERSION whenever any file changes.
const VERSION='aczc-bells-v1';
const SHELL=["./", "index.html", "manifest.webmanifest", "surf.jpg", "icon-180.png", "icon-192.png", "icon-512.png", "audio/aczc-gradual-singing-alarm.mp3", "audio/aczc-high-bell-stop.mp3", "audio/aczc-high-bell-x3.mp3", "audio/aczc-high-bell.mp3", "audio/aczc-low-bell-stop.mp3", "audio/aczc-low-bell-x3.mp3", "audio/aczc-low-bell.mp3", "audio/aczc-medium-bell-stop.mp3", "audio/aczc-medium-bell-x3.mp3", "audio/aczc-medium-bell.mp3", "audio/aczc-muted-bell-strike-x3.mp3", "audio/aczc-muted-bell-strike.mp3", "audio/silence.mp3", "audio/tj24-big-bell.mp3", "audio/tj24-bonsho.mp3", "audio/tj24-dennan.mp3", "audio/tj24-four-vows.mp3", "audio/tj24-hand-bell.mp3", "audio/tj24-high-bell.mp3", "audio/tj24-ko-otsu.mp3", "audio/tj24-koten.mp3", "audio/tj24-medium-bell.mp3", "audio/tj24-nenju.mp3", "audio/tj24-sodo-bell.mp3", "audio/tj24-taiko-bell.mp3", "audio/tj24-taiko.mp3", "audio/tj24-ting-boom-clash.mp3", "audio/tj24-umpan.mp3"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  // The 50-minute morning track streams with range requests; let the browser handle it directly.
  if(u.pathname.endsWith('birds-bells-boards.mp3'))return;
  if(e.request.mode==='navigate'){
    e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(VERSION).then(x=>x.put('./',c));return r}).catch(()=>caches.match('./')));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request)));
});
