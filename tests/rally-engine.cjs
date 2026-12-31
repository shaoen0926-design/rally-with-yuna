// node tests/rally-engine.cjs — exercise the state graph, not just example routes.
const assert=require('node:assert/strict')
const R=require('../rally-engine.js')
const seen=new Map(),shotsUsed=new Set()
const key=s=>[s.kind,s.who,s.x,s.y,s.z,...s.pos,s.from,s.side].join(',')
function add(s){if(!seen.has(key(s)))seen.set(key(s),s)}
let edges=0,minGap=Infinity,minPass=Infinity,fastest=0
for(const [name] of R.starts)for(const mirror of [true,false]){
 const s=R.start(name,mirror)
 assert.ok(R.waiting(s).ready)
 if(name!=='serve'&&name!=='return')assert.ok(R.choices(s).includes(name),name)
 add(s)
}
for(const a of seen.values()){
 const options=R.choices(a)
 assert.ok(options.length>=3)
 for(const mode of [1,2,3])assert.ok(options.includes(R.auto(a,mode)))
 for(const id of options){
  const f=R.step(a,id),{b}=f
  shotsUsed.add(id);add(b);edges++
  assert.equal(b.count,a.count+1)
  assert.notEqual(R.team(a.who),R.team(b.who))
  assert.ok(R.dist(R.point(b,b.who),[b.x,b.y])<.92)
  assert.ok(f.jobs.every(Boolean)&&f.jobs.length===4&&f.shapes[0]&&f.shapes[2])
  assert.ok(f.net>0&&f.net<1&&Math.abs(f.at(f.net).y-50)<1e-7&&f.at(f.net).z>=1.57999)
  if(a.kind==='serve'){
   assert.equal(b.who,R.team(a.who)^2)
   assert.ok((a.x-50)*(b.x-50)<0&&a.z<1.15)
   for(const i of [a.who,b.who]){
    const p=R.point(a,i)
    assert.ok(Math.abs(p[1]-50)>14.7&&Math.abs(p[1]-50)<44.33)
   }
  }
  for(const [node,t] of [[a,0],[b,1]]){
   const {pos,ball}=R.sample(f,t)
   assert.ok(pos.every((x,i)=>Math.abs(x-node.pos[i])<1e-7))
   assert.ok(Math.hypot(ball.x-node.x,ball.y-node.y,ball.z-node.z)<1e-7)
  }
  let last
  for(let i=0;i<=100;i++){
   const {pos,ball}=R.sample(f,i/100)
   assert.ok(ball.z>=.5&&Number.isFinite(ball.z))
   for(let j=0;j<4;j++){
    const p=pos.slice(j*2,j*2+2)
    assert.ok(p[0]>0&&p[0]<100&&(j<2?p[1]>53&&p[1]<100:p[1]<47&&p[1]>0))
    if(j%2===0)minGap=Math.min(minGap,R.dist(p,pos.slice(j*2+2,j*2+4)))
    if(j!==a.who&&j!==b.who&&ball.z<2.3)minPass=Math.min(minPass,R.dist(p,[ball.x,ball.y]))
    if(last)fastest=Math.max(fastest,R.dist(p,last.slice(2*j,2*j+2))*100000/f.duration)
   }
   last=pos
  }
 }
}
assert.equal(shotsUsed.size,Object.keys(R.S).length)
console.log({states:seen.size,edges,shots:shotsUsed.size,minGap,minPass,fastest})
assert.ok(minGap>1.1&&minPass>.6&&fastest<4.5)
function openings(a,remaining){
 if(!remaining)return 1
 return R.choices(a).reduce((n,k)=>n+openings(R.step(a,k).b,remaining-1),0)
}
const routes=openings(R.start(),5)
assert.equal(routes,openings(R.start('return'),5))
assert.equal(routes,5307)
const tee=R.step(R.start(),'tee').b
assert.equal(R.step(tee,'push').b.who,1)
assert.equal(R.step(tee,'net').b.who,0)
assert.equal(R.step(tee,'lift').b.who,1)
assert.equal(R.step(R.start('return'),'flick').b.who,0)
assert.ok(!R.choices(R.step(tee,'net').b).includes('smash'))
assert.throws(()=>R.step(tee,'smash'))
assert.deepEqual(R.styles.slice(1).map((_,i)=>R.auto(tee,i+1)),['net','push','xpush'])
for(const mirror of [false,true]){
 let state=R.start('serve',mirror)
 for(let k=0;k<100;k++){
  const f=R.step(state,R.auto(state,k%3+1))
  assert.equal(f.index,k+1);state=f.b
 }
}
console.log(routes,'distinct five-shot sequences per service role, extended rallies OK')
