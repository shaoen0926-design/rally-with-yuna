const files=["rally-lab.css","rally-engine.js","rally-lab.js","exchanges.js","strategy78.js","skills78.js","learning.js","films78.js","studio.js","index.html","rally.css","coach.css","courses.js","rally.js","questions.js","coach.js","kinematics.js","yuna.js","doubles.js","court-art.js","motion.js","motion.css","manifest.webmanifest","img/apple-touch-icon.png","img/arena.webp","img/brand-day.webp","img/brand-night.webp","img/court-day.webp","img/court-night.webp","img/drive.webp","img/front.webp","img/guard.webp","img/icon-192.png","img/icon-512.png","img/impact.webp","img/net.webp","img/over.webp","img/qr.png","img/ready.webp","img/round.webp","img/service.webp","img/yuna.webp","plates.js","img/basic/smash.webp","img/basic/drop.webp","img/basic/backclear.webp","img/basic/foredrive.webp","img/basic/backdrive.webp","img/basic/switch.webp","img/basic/defence.webp","img/skills/jump.webp","img/skills/backdrop.webp","img/skills/slice.webp","img/skills/reverse.webp","img/skills/latefore.webp","img/skills/lateback.webp","img/skills/foreguard.webp","img/skills/counter.webp","img/skills/defpush.webp","img/skills/hook.webp","img/skills/bhook.webp","img/skills/spin.webp","img/skills/hold.webp","img/skills/punch.webp","img/skills/receive.webp","img/skills/outjump.webp","img/skills/scissor.webp","img/skills/chasse.webp","img/skills/windup.webp","img/skills/strike.webp","img/skills/shift.webp","img/skills/approach.webp","img/skills/toss.webp"],version=1798884000002
const prefix='rally-v1-'+self.registration.scope+'-', nameOfCache=prefix+version
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(nameOfCache)
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==nameOfCache)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url),base=self.registration.scope
 if(event.request.method!=='GET'||!url.href.startsWith(base))return
 url.hash='';url.search=''
 const asset=url.href.slice(base.length)||'index.html'
 if(files.includes(asset))event.respondWith(caches.open(nameOfCache).then(async c=>(await c.match(asset))||fetch(event.request)))
})

