// Qurilish Qayta: oflayn rejim. index.html har dəfə əvvəl internetdən yoxlanır, yoxdursa saxlanmış nüsxə açılır.
const C='qq-v51';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./index.html','./config.js','./supabase.js']).catch(()=>{})))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=='GET'||u.protocol!=='https:'&&u.hostname!=='localhost')return;
 if(u.pathname.endsWith('version.txt')||u.hostname.endsWith('supabase.co'))return;
 const same=u.origin===location.origin;
 if(r.mode==='navigate'||(same&&/\.(html|js)$|\/$/.test(u.pathname))){
  e.respondWith(fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match('./index.html'))));return}
 if(/\/storage\/v1\/object\/public\//.test(u.pathname)||(same&&/\.(png|jpg|jpeg|svg|webp|ico|json)$/.test(u.pathname))){
  e.respondWith(caches.match(r).then(m=>{const n=fetch(r).then(x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x}).catch(()=>m);return m||n}))}
});
