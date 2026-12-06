/* ArthFlow service worker — bump VERSION on each deploy (Netlify/GitHub Pages/Firebase Hosting). */
const VERSION='arthflow-v1.0.3',CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.allSettled(CORE.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 const ownOrSdk=u.origin===location.origin||u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/');if(!ownOrSdk)return;
 if(r.mode==='navigate'){
  const isApp=u.origin===location.origin&&(u.pathname==='/'||u.pathname.endsWith('/')||u.pathname.endsWith('/index.html'));
  if(!isApp)return; /* json, .well-known, other files: let the browser load them directly */
  e.respondWith(fetch(r).then(res=>{if(res.ok&&(res.headers.get('content-type')||'').includes('text/html')){const c=res.clone();caches.open(VERSION).then(x=>x.put('./index.html',c))}return res}).catch(()=>caches.match('./index.html').then(m=>m||caches.match('./'))));return}
 e.respondWith(caches.match(r).then(m=>{const n=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(VERSION).then(x=>x.put(r,c))}return res}).catch(()=>m);return m||n}))});
