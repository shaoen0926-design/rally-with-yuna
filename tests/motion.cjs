// node tests/motion.cjs · verify the mathematical rig, independent of playback frame rate.
const assert=require('node:assert/strict')
const {pose,shuttle,len,sub,catalog,hit}=require('../kinematics.js')
const bones=[
 ['hip','chest',50],['chest','neck',8],['neck','head',12],
 ['shoulderR','elbow',29.5],['elbow','wrist',25],['wrist','handle',7],
 ['shoulderL','elbowL',29.5],['elbowL','wristL',25],['wristL','handL',8],
 ['hipR','kneeR',42],['hipL','kneeL',42],['kneeL','ankleL',40],['kneeR','ankleR',40],
 ['butt','handle',8.5],['handle','strings',46.5],['strings','tip',12.5],['butt','tip',67.5]
]
const same=(v,d,msg)=>assert.ok(Math.abs(v-d)<1e-6,msg+' · '+v+' vs '+d)
assert.equal(Object.keys(catalog).length,19)
let count=0,impacts=0
for(const s of Object.values(catalog)){
 const id=s.id,first=pose(id,0),last=pose(id,1)
 const points=[...new Set(bones.flatMap(([a,b])=>[a,b]))]
 for(const key of points)same(len(sub(first[key],last[key])),0,id+' loop '+key)
 let prev
 for(let i=0;i<=600;i++){
  const t=i/600,p=pose(id,t),note=id+'@'+i
  for(const [a,b,d] of bones)same(len(sub(p[a],p[b])),d,note+' '+a+'–'+b)
  same(len(sub(p.tip,p.butt).slice(0,2)),67.5,note+' projected shaft')
  assert.ok(len(sub(p.handle,p.head).slice(0,2))>14,note+' grip / face')
  assert.ok(len(sub(p.strings,p.head).slice(0,2))>21,note+' hoop / face')
  for(const key of ['ankleR','ankleL']){
   assert.ok(p[key][1]>=6.99999,note+' planted foot')
   if(prev&&prev[key][1]===7&&p[key][1]===7)same(p[key][0],prev[key][0],note+' sliding foot')
   if(s.family==='serve'&&t<=hit)same(len(sub(p[key],first[key])),0,note+' service foot')
  }
  if(prev)for(const key of points){
   const jump=len(sub(p[key],prev[key]))
   assert.ok(jump<7,note+' '+key+' discontinuity '+jump)
  }
  prev=p;count++
 }
 const at=pose(id,hit),ball=shuttle(at)
 if(s.family==='grip'||s.family==='feet')assert.equal(ball,null)
 else{
  same(len(sub(ball,at.strings)),0,id+' contact');impacts++
  if(s.family==='serve')assert.ok(ball[1]+10<115)
 }
}
assert.equal(impacts,17)
console.log(count+' poses · '+impacts+' contacts · '+bones.length+' fixed dimensions · 19 loops OK')
