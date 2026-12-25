/* Keeps the whole app on the phone. Change the hash whenever a file changes. */
const P='manta-ray:', V=P+'721e0fec2a';
const FILES=["OrbitControls.js", "gabarito-latin-500-normal.woff2", "gabarito-latin-700-normal.woff2", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "mesh.js", "skin.js", "three.min.js"];
const url=f=>new URL(f=='index.html'?'./':f,registration.scope).href;
const tell=async m=>{for(const c of await clients.matchAll({includeUncontrolled:true}))c.postMessage(m)};
let job;
const fill=()=>job||(job=(async()=>{
  const c=await caches.open(V),have=new Set((await c.keys()).map(r=>r.url)),todo=FILES.filter(f=>!have.has(url(f)));
  let n=FILES.length-todo.length;
  const next=async()=>{for(let f;f=todo.shift();){const r=await fetch(url(f),{cache:'reload'});if(!r.ok)throw Error(f);await c.put(url(f),r);tell({n:++n,of:FILES.length})}};
  await Promise.all([next(),next(),next(),next()]);
})().finally(()=>job=null));
addEventListener('install',e=>e.waitUntil(fill().then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith(P)&&k!=V)await caches.delete(k);await clients.claim()})()));
addEventListener('message',e=>{if(e.data=='check')e.waitUntil(fill().then(()=>tell({ok:1}),()=>tell({bad:1})))});
addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.href.startsWith(registration.scope))return;
  e.respondWith((async()=>{const c=await caches.open(V);return await c.match(e.request.mode=='navigate'?url('index.html'):e.request,{ignoreSearch:true})||fetch(e.request)})());
});
