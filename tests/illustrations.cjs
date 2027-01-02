// Exercise the shipped art maps and timeline without a browser or third-party packages.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8')
const ctx=vm.createContext({YMotion:require('../kinematics.js')})
const run=src=>vm.runInContext(src,ctx)
const rally=read('rally.js')
const block=(start,end)=>rally.slice(rally.indexOf(start),rally.indexOf(end,rally.indexOf(start)))
run('const videos=[],skillSets=Array.from({length:6},()=>[[0],[0]])')
run(rally.match(/^const art=.+/m)[0])
run(block('const smashFrames=','let step='))
run(block('const racketSize=','function equipment('))
for(const file of ['courses.js','skills78.js','plates.js'])run(read(file))
run(block('const poses=','expandLibrary()'))
run('addSkills78();installIllustrations()')
run(read('yuna.js'))
const {classes,art,poseSheets,YunaArt,racketSize}=run('({classes,art,poseSheets,YunaArt,racketSize})')
const shell=JSON.parse(read('sw.js').match(/^const files=(\[.*?\])/)[1])
const all=Object.keys(ctx.YMotion.catalog)
assert.equal(all.length,37)
const fresh=all.filter(k=>classes[k].new78)
assert.equal(fresh.length,18)
const clips=new Set(),used=new Set()
for(const id of fresh){
 const frames=classes[id].frames
 assert.equal(frames.length,4)
 for(const f of frames){
  assert.equal(f.src,'full-'+id)
  const [x,y,w,h]=f.clip
  assert.ok(x>=0&&y>=0&&x+w<=1254&&y+h<=1254,id)
  for(const [u,v] of [f.butt,f.cone,...f.joints])assert.ok(u>=0&&v>=0&&u<=w&&v<=h,id+' landmark')
  clips.add([f.src,...f.clip].join())
 }
}
assert.equal(clips.size,72)
let checks=0
for(const id of all){
 const {keys,sources}=YunaArt.timeline(id)
 for(const src of sources)assert.ok(shell.includes(art[src]),id+' offline sheet '+src)
 for(const {f} of keys)used.add(f.src+':'+f.clip)
 assert.ok(new Set(keys.map(({f})=>f.src+':'+f.clip)).size>=6,id+' in-betweens')
 ctx.YMotion.marks.forEach((t,i)=>{
  const {f}=YunaArt.sample(id,t),ref=classes[id].frames[i]
  assert.equal(f.src,ref.src,id+' source')
  assert.deepEqual(f.clip,ref.clip,id+' still/motion match')
 })
 const hit=YunaArt.flight(id,.6,false)
 if(hit){
  const [x,y]=YunaArt.sample(id,.6).gear.head
  assert.ok(Math.hypot(hit[0]-x,hit[1]-y)<.0001,id+' contact')
 }
 for(let ms=0;ms<=1000;ms++){
  const {gear:g,joints,scale,f}=YunaArt.sample(id,ms/1000)
  const [x,y]=g.head
  const tag=id+' '+ms+' '+f.src+' '+[x,y]
  if(f.fullArt){
   const [cx,cy,cw,ch]=f.clip
   assert.ok(scale>0&&cx>=0&&cy>=0&&cx+cw<=f.atlasW&&cy+ch<=f.atlasH,tag+' fullArt bounds')
   assert.ok(x>=21&&x<=379&&y>=21&&y<=379,tag+' contact')
  }else{
   assert.ok(scale>0&&g.len>10&&g.len<52,tag+' grip')
   assert.ok(Math.abs(Math.hypot(x-g.ox,y-g.oy)+21.5-racketSize)<1e-6,tag+' length')
   assert.ok(x>=21&&x<=379&&y>=21&&y<=379,tag+' hoop')
   assert.ok(joints.every(([u,v])=>u>0&&u<400&&v>0&&v<400),tag+' body')
  }
  checks++
 }
}
for(const [id,rows] of Object.entries(poseSheets)){
 for(const [clip,...points] of rows){
  assert.equal(points.length,22,id)
  assert.ok(used.has('full-'+id+':'+clip),id+' unused '+clip)
 }
}
console.log(all.length+' motion timelines, '+clips.size+' dedicated new steps, '+checks+' checks of racket length, bounds and joints OK')
