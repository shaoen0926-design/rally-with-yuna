// Run with node tests/doubles.cjs. Use the actual 4-step diagrams as the source of formations.
const {readFileSync}=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const D=require('../doubles.js')
const src=['rally.js','courses.js'].map(k=>readFileSync(path.join(__dirname,'..',k),'utf8')).join('\n')
const lessons=[...src.matchAll(/tacticsClass\('([a-z]+)',[^\n]+\n([^\]]+)\]/g)].map(m=>({
 id:m[1],frames:m[2].trim().split('\n').map(row=>({coords:row.split('|')[3].split("'")[0].trim().split(' ').map(Number)}))
}))
assert.equal(lessons.length,17)
for(const [id,p] of Object.entries(D.programs))if(p.indices)lessons.push({id,frames:p.indices.map(k=>({coords:p.events[k][1]}))})
assert.equal(lessons.length,49)
assert.deepEqual(lessons.map(l=>l.id).sort(),Object.keys(D.programs).sort())
let flights=0,frames=0,rounds=0,minGap=Infinity,minPass=Infinity,maxReach=0
for(const data of lessons){
 const {id}=data
 assert.equal(data.frames.length,4)
 const p=D.create(data)
 p.marks.forEach((t,i)=>{
  assert.equal(p.phaseAt(t),i,id+' step')
  assert.equal(p.sample(t).opacity,1,id+' marker at cut')
 })
 if(id==='mixed'){
  assert.equal(p.rounds.length,2)
  assert.equal(p.sample((p.cut[0]+p.cut[1])/2/p.duration).opacity,0)
 }
 for(const round of p.rounds){
  rounds++
  for(const {ms,who,x,y,z} of round.contacts){
   const pos=round.path(ms)
   const dist=Math.hypot((pos[who*2]-x)*.061,(pos[who*2+1]-y)*.134)
   assert.ok(dist<.92,id+' reach '+dist)
   maxReach=Math.max(dist,maxReach)
   assert.ok(x>=0&&x<=100&&y>=0&&y<=100&&z>0)
   assert.ok(who<2?y>50:y<50)
  }
  for(const {a,b,net,at} of round.shots){
   flights++
   assert.ok(b.ms>a.ms&&a.label)
   assert.notEqual(a.who<2,b.who<2,id+' wrong side')
   assert.ok(net>0&&net<1&&at(net).z>=1.57999,id+' net')
   assert.ok(Math.abs(at(net).y-50)<1e-7)
   for(const [v,time] of [[a,0],[b,1]]){
    const q=at(time)
    assert.ok(Math.hypot(q.x-v.x,q.y-v.y,q.z-v.z)<1e-6)
   }
   if(a.label.includes('發'))assert.ok((a.x-50)*(b.x-50)<0)
  }
 }
 let last
 for(let ms=0;ms<=p.duration;ms+=10){
  const state=p.sample(ms/p.duration),{pos,shot,ball,round}=state
  frames++
  assert.ok(Number.isFinite(ball.x+ball.y+ball.z))
  assert.ok(ball.z>=.5)
  for(let j=0;j<8;j+=2){
   const x=pos[j],y=pos[j+1]
   assert.ok(x>=0&&x<=100&&(j<4?y>=53&&y<100:y<=47&&y>0),id+' player boundary')
   if(j===0||j===4){
    const gap=Math.hypot((x-pos[j+2])*1.4,(y-pos[j+3])*3.075)
    minGap=Math.min(gap,minGap)
    assert.ok(gap>25,id+' overlapping players')
   }
   if(j/2!==shot.a.who&&j/2!==shot.b.who){
    const pass=Math.hypot((x-ball.x)*1.4,(y-ball.y)*3.075)
    minPass=Math.min(pass,minPass)
    assert.ok(pass>=14,id+' passing another player at '+ms+' ('+pass.toFixed(2)+')')
   }
   if(last&&last.round===round){
    const speed=Math.hypot((x-last.pos[j])*6.1,(y-last.pos[j+1])*13.4)
    assert.ok(speed<4.5,id+' skipped position '+ms+' '+speed)
    assert.ok(Math.hypot(ball.x-last.ball.x,ball.y-last.ball.y)<1.25,id+' shuttle jump')
   }
  }
  last=state
 }
}
console.log({lessons:lessons.length,rounds,flights,frames,minGap,minPass,maxReach})
