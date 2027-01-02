// The still and the player share entire drawings, including face, grip and limbs.
// Exposure sheets list extra cels in thousandths. The four teaching marks always
// use the lesson's own artwork. Changes of pose are drawn, never cross-faded.
const YunaArt=(()=>{
 const {marks,hit,curve,catalog,clamp}=YMotion
 const exposures={
  smash:'0:windup1 270:windup2 455:windup3 505:windup4 551:strike1 648:strike2 694:strike3 755:strike4 969:windup1',
  jump:'0:windup1 272:windup2 477:windup4 540:strike1 651:strike2 712:strike3 772:strike4 969:windup1',
  clear:'0:windup1 287:windup2 478:windup4 551:punch1 656:punch3 745:strike3 955:approach1',
  drop:'0:windup1 265:windup2 478:windup3 545:strike1 677:slice3 753:strike3 960:approach1',
  stick:'0:windup1 288:windup2 497:windup4 555:strike1 672:punch3 737:strike3 793:approach1',
  round:'0:windup1 286:windup2 470:windup3 539:reverse3 675:o2 748:strike3 960:approach1',
  backclear:'0:approach1 292:lateback1 493:backdrop2 554:backdrop3 673:backdrop4 758:lateback4 945:approach1',
  backdrop:'0:lateback1 295:lateback4 508:o4 689:bhook2 950:lateback4',
  punch:'0:windup1 285:slice2 495:windup4 548:strike1 675:slice3 739:strike3 954:approach1',
  slice:'0:windup1 260:windup2 486:windup4 551:strike1 670:approach2 749:strike3 949:approach1',
  reverse:'0:windup1 289:windup2 481:windup4 547:strike1 660:o2 722:approach2 790:strike3 958:approach1',
  receive:'0:hold1 260:scissor1 341:windup2 485:windup4 548:strike1 667:approach2 751:strike3 954:approach1',
  foredrive:'0:shift1 295:shift2 504:shift1 663:shift3 731:shift4 790:shift2 962:shift1',
  backdrive:'0:approach1 292:counter4 511:counter2 668:counter3 751:counter4 955:approach1',
  defence:'0:approach1 289:counter1 512:defpush2 684:defpush3 766:counter4 954:approach1',
  body:'0:counter4 300:defpush1 493:counter2 678:approach3 765:defpush2 957:counter4',
  foreguard:'0:g1 290:shift2 517:shift4 708:shift4 771:shift2 961:g1',
  counter:'0:approach1 299:defpush1 513:d2 675:d3 758:defpush4 965:approach1',
  defpush:'0:approach1 305:counter1 519:counter2 689:d3 755:counter4 948:approach1',
  switch:'0:counter1 288:shift2 495:g1 546:counter1 727:counter4 947:counter1',
  latefore:'0:approach1 282:approach4 517:approach3 691:spin3 777:approach4 943:approach1',
  lateback:'0:counter1 300:backdrop1 514:bhook2 697:spin3 781:backdrop4 952:lateback1',
  net:'0:approach1 284:spin1 496:spin2 547:approach2 692:hold2 769:approach4 942:approach1',
  bnet:'0:counter1 310:bhook1 513:approach2 692:spin3 776:bhook4 952:counter1',
  forelift:'0:approach1 298:spin1 514:approach4 674:approach3 746:spin3 789:spin2 950:approach1',
  backlift:'0:counter1 281:defpush2 510:approach3 681:r2 743:bhook2 785:bhook1 955:counter1',
  hook:'0:shift1 270:f2 520:shift3 691:shift3 775:shift1 957:shift1',
  bhook:'0:counter1 290:spin1 510:approach2 689:r2 765:spin2 953:bhook1',
  spin:'0:approach1 293:hold1 513:approach2 692:r2 764:approach4 956:approach1',
  hold:'0:approach1 286:spin1 501:spin2 664:approach2 729:spin3 798:spin2 950:hold1',
  kill:'0:shift1 301:hook1 510:hook2 684:shift3 778:hook4 953:shift1',
  short:'0:toss1 285:toss2 514:toss3 707:toss4 964:approach1',
  flick:'0:toss1 296:toss2 533:toss3 674:toss4 940:approach1 990:g1',
  foot:'0:approach1 280:spin1 491:spin2 534:approach3 720:approach4 782:approach1',
  scissor:'0:windup1 305:windup2 490:windup4 555:strike1 665:strike2 729:strike4 964:approach1',
  chasse:'0:foreguard1 290:foreguard4 486:chasse1 737:chasse2 960:foreguard1',
  outjump:'0:shift1 287:shift2 490:shift1 545:shift3 703:shift4 930:shift2 988:shift1'
 }
 const tracks=new Map()
 // Register each drawing by its pelvis. Keep a single ground line and allow
 // for the moving contact point, camera edge, and the player's weight transfer.
 function register(id,t,f){
  const {family,body}=catalog[id]
  if(family==='serve'&&t<.9)return 0
  const side=id==='outjump'?-1:1
  const base=({hook:238,kill:230,foredrive:221,outjump:232,chasse:162,
    foreguard:230,latefore:150,lateback:150,foot:150})[id]??({net:151,mid:171,high:196}[family]??200)
  const {joints,gear}=project(f)
  const shift=base+side*body(t)[0]*1.13-(joints[3][0]+joints[6][0])/2
  const [x,,w]=f.box
  return clamp(shift,Math.max(6-x,24-gear.head[0]),Math.min(394-x-w,376-gear.head[0]))
 }
 function project(f,dx=0,dy=0){
  const [x,y,w,h]=f.box,[,,sw,sh]=f.clip
  if(f.fullArt){
   const head=f.contact||[200,80]
   const joints=[[200,130],[170,155],[155,120],[188,215],[175,285],[162,355],[212,215],[228,285],[242,355]]
   return {f,x:x+dx,y:y+dy,scale:w/sw,joints,gear:{head,len:24,ox:head[0],oy:head[1]+40,deg:-Math.PI/2,center:90.5,top:70.1}}
  }
  const point=([u,v])=>[x+dx+w*u/sw,y+dy+h*v/sh]
  const joints=(f.joints||[0,1,2,6,8,10,7,9,11].map(i=>f.pts[i])).map(point)
  return {f,x:x+dx,y:y+dy,scale:w/sw,joints,gear:racketGeometry(f,point)}
 }
 function timeline(id){
  if(tracks.has(id))return tracks.get(id)
  if(typeof basicSheets!=='undefined'&&basicSheets[id]){
   const sheet=basicSheets[id],cels=basicFrames[id]
   const keys=sheet.times.map((ms,i)=>({f:cels[i],t:ms/1000,dx:0}))
   const contact=sheet.contact||[200,80]
   const headPath=()=>contact
   const track={keys,sources:[cels[0].src],headPath,contact,fullArt:true}
   tracks.set(id,track)
   return track
  }
  const lesson=classes[id]
  const keys=lesson.frames.map((f,i)=>({f,t:marks[i]}))
  for(const row of exposures[id].split(' ')){
   const [ms,k]=row.split(':'),sheet=painted[k.slice(0,-1)]
   const f=sheet?sheet[Number(k.slice(-1))-1]:frameFor(k)
   keys.push({f,t:Number(ms)/1000})
  }
  keys.sort((a,b)=>a.t-b.t)
  for(const key of keys){
   if(id==='smash'&&key.f===lesson.frames[0])key.f=frameFor('a')
   if(id==='smash'&&key.f===lesson.frames[1])key.f=frameFor('b')
   key.dx=register(id,key.t,key.f)
  }
  const headPath=curve(keys.map(({f,t,dx})=>[t,...project(f,dx).gear.head]))
  const sources=[...new Set(keys.map(({f})=>f.src))]
  const contact=headPath(hit)
  const track={keys,sources,headPath,contact}
  tracks.set(id,track)
  return track
 }
 function sample(id,t){
  const {keys,fullArt}=timeline(id)
  let i=0
  while(i+1<keys.length&&2*t>=keys[i].t+keys[i+1].t)i++
  const {f,t:at,dx:shift}=keys[i]
  if(fullArt)return project(f,0,0)
  // Register the full drawing in court space. Only translate, never stretch a limb.
  const travel=catalog[id].body
  const dx=t===at?shift:register(id,t,f)
  const lift=id==='jump'||id==='scissor'||id==='outjump'
  const dy=lift?(Math.max(0,travel(at)[6])-Math.max(0,travel(t)[6]))*.7:0
  return project(f,dx,dy)
 }
 // A decoded sheet serves all views. Drop old lessons from the phone's working set.
 const cache=new Map(),pending=new WeakMap()
 function load(src){
  const found=cache.get(src)
  if(found){cache.delete(src);cache.set(src,found);return found}
  const image=new Image(),entry={image,loaded:false}
  entry.done=new Promise((resolve,reject)=>{
   image.onload=()=>{entry.loaded=true;resolve()}
   image.onerror=()=>{cache.delete(src);reject(new Error(art[src]))}
  })
  cache.set(src,entry)
  if(cache.size>10)cache.delete(cache.keys().next().value)
  image.src=art[src]
  return entry
 }
 function ready(id){return Promise.all(timeline(id).sources.map(src=>load(src).done))}
 function line(c,pts,color,width,dash=[]){
  c.beginPath()
  for(const [x,y] of pts)c.lineTo(x,y)
  c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.stroke();c.setLineDash([])
 }
 function oval(c,x,y,rx,ry,fill,stroke,width){
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,2*Math.PI)
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke()}
 }
 function racket(c,{ox,oy,len,center,top,deg},dark){
  c.save();c.translate(ox,oy);c.rotate(deg)
  line(c,[[len-1.5,0],[top,0]],dark?'#dfa5ff':'#441461',2.1)
  line(c,[[len+1,-.25],[top,-.25]],dark?'#582582':'#d9a2ef',.64)
  line(c,[[len-1,0],[len+1,0]],'#4b226c',3.6)
  c.translate(center,0)
  oval(c,0,0,20.4,15.5,'#e4ceff57',dark?'#c384ff':'#5b2689',2.2)
  oval(c,0,0,21,16.1,null,dark?'#f0deff':'#db9cff',.45)
  c.clip()
  c.beginPath()
  for(let k=-20;k<=20;k+=2){
   c.moveTo(-21,k);c.lineTo(21,k);c.moveTo(k,-16);c.lineTo(k,16)
  }
  c.lineWidth=.55;c.strokeStyle=dark?'#fffaffcd':'#ffffffed';c.stroke()
  c.restore()
 }
 function player(c,image,{f,x,y,scale,joints,gear},dark,bones){
  const [a,b,w,h]=f.clip
  if(f.fullArt){
   c.save();c.translate(x,y);c.scale(scale,scale)
   c.drawImage(image,a,b,w,h,0,0,w,h)
   c.restore()
   return
  }
  if(f.behind)racket(c,gear,dark)
  c.save();c.translate(x,y);c.scale(scale,scale)
  if(f.cut)c.clip(new Path2D('M0 0H'+w+'V'+h+'H0Z '+f.cut),'evenodd')
  c.drawImage(image,a,b,w,h,0,0,w,h)
  c.restore()
  if(!f.behind)racket(c,gear,dark)
  if(!bones)return
  for(const chain of [[0,3,6,0],[3,4,5],[6,7,8],[0,1,2]]){
   const points=chain.map(n=>joints[n])
   line(c,points,'#25124599',5)
   line(c,points,chain[1]===1?'#ffae56':'#83ffeb',2.9)
  }
  joints.slice(0,9).forEach(([x,y],i)=>oval(c,x,y,3.8,3.8,i<3?'#ff933a':'#733dcc','#fff',1.5))
 }

 function flight(id,t,late){
  const s=catalog[id],{contact:[x,y]}=timeline(id)
  if(s.family==='feet'||s.family==='grip')return null
  const d=t-hit,serve=s.family==='serve'
  if(late&&d>=0)return [x-d*(serve?0:295),y+d*(serve?345:205)+d*d*510]
  if(serve&&d<0){
   const hand=curve([[0,220,251],[.17,239,229],[.4,260,228],[.52,266,225],[hit,x,y]])
   return hand(t)
  }
  const [u,v]=YMotion.shuttle({s,t})
  const sign=['hook','kill','foredrive','foreguard'].includes(id)?-1:1
  return [x+sign*(u-s.contact[0])*1.45,y-(v-s.contact[1])*1.45]
 }
 function shuttle(c,p,q,serve){
  c.save();c.translate(...p)
  c.rotate(serve?-Math.PI/2:Math.atan2(p[1]-q[1],p[0]-q[0]))
  c.fillStyle='#fbf6ff';c.strokeStyle='#714198';c.lineWidth=.9
  const feathers=new Path2D('M4 -3L20 -8Q24 0 20 8L4 3Z')
  c.fill(feathers);c.stroke(feathers)
  for(const v of [-4,0,4])line(c,[[4,v/2],[21,v]],'#a786cf',.8)
  line(c,[[13,-5],[13,5]],'#a786cf',.8)
  oval(c,1,0,3.7,3.7,'#fff','#72439a',1)
  line(c,[[5,-3],[5,3]],'#762bbe',2)
  c.restore()
 }
 function camera(c,zoom,{f,joints:j,gear:g}){
  let x=200,y=200,w=400
  if(f.fullArt&&zoom){
   const rect=f.zoom?.[zoom]||(zoom==='feet'?[110,248,180,140]:zoom==='grip'?[130,30,180,180]:[85,20,230,230])
   w=Math.max(rect[2],rect[3]);x=rect[0]+rect[2]/2;y=rect[1]+rect[3]/2
  }else if(zoom==='grip'){
   x=g.ox+Math.cos(g.deg)*g.len/2;y=g.oy+Math.sin(g.deg)*g.len/2;w=95
  }else if(zoom==='upper'){
   const points=[j[0],j[1],j[2],j[3],j[6],g.head,[j[0][0],j[0][1]-74]]
   const [xs,ys]=[0,1].map(i=>points.map(p=>p[i]))
   x=(Math.min(...xs)+Math.max(...xs))/2;y=(Math.min(...ys)+Math.max(...ys))/2
   w=Math.max(208,Math.max(...xs)-Math.min(...xs)+65,Math.max(...ys)-Math.min(...ys)+54)
  }else if(zoom==='feet'){
   x=(j[5][0]+j[8][0])/2;w=Math.max(192,Math.abs(j[5][0]-j[8][0])+112);y=394-w/2
  }
  c.scale(c.canvas.width/w,c.canvas.height/w);c.translate(w/2-x,w/2-y)
 }
 function draw(canvas,id,time,options={}){
  const {bones=false,guides=true,dark=false,zoom='',late=false}=options
  const t=clamp(time-(late ? .14 : 0)),state=sample(id,t)
  const {f,joints,gear}=state,c=canvas.getContext('2d')
  const entry=load(f.src)
  pending.delete(canvas)
  if(!entry.loaded){
   c.clearRect(0,0,canvas.width,canvas.height)
   const token={}
   pending.set(canvas,token)
   entry.done.then(()=>{
    if(pending.get(canvas)===token)draw(canvas,id,time,options)
   }).catch(()=>{if(pending.get(canvas)===token)toast('插畫讀取失敗，請連線後再試一次。')})
   return
  }
  const {headPath}=timeline(id),s=catalog[id],ball=flight(id,time,late)
  c.clearRect(0,0,canvas.width,canvas.height)
  c.save();c.lineCap=c.lineJoin='round';c.imageSmoothingQuality='high'
  camera(c,zoom,state)
  if(!zoom){
   const [sx,y,w]=f.shadow,x=f.fullArt?sx:(joints[5][0]+joints[8][0])/2
   c.save();c.translate(x,y);c.scale(w,10)
   const shadow=c.createRadialGradient(0,0,0,0,0,1)
   shadow.addColorStop(0,'#240b5066');shadow.addColorStop(1,'#240b5000')
   oval(c,0,0,1,1,shadow);c.restore()
  }
  const ink=dark?'#d8acff':'#7732b4',gold=dark?'#ffd36a':'#fd8929'
  if(guides&&ball){
   if(!f.fullArt&&t>.41&&t<.77){
    const from=headPath(Math.max(.4,t-.116)),[x,y]=gear.head
    const dx=x-from[0],dy=y-from[1]
    if(Math.hypot(dx,dy)>12){
     c.beginPath();c.moveTo(...from)
     c.quadraticCurveTo(x-.45*dx+.19*dy,y-.45*dy-.19*dx,x,y)
     c.strokeStyle=ink+'ac';c.lineWidth=2.4;c.setLineDash([4,4]);c.stroke();c.setLineDash([])
    }
   }
   if(time>.48&&time<.87&&!late){
    line(c,Array.from({length:23},(_,i)=>flight(id,hit+i*.01,false)),gold,1.9,[4,6])
   }
  }
  player(c,entry.image,state,dark,bones)
  if(guides&&(!f.fullArt||Math.abs(time-hit)<.06)){
   const foot=s.family==='feet',grip=s.family==='grip'
   const cue=f.fullArt?gear.head:foot?joints[t<.3?5:t<.72?4:8]:grip?[gear.ox,gear.oy]:
    t<.25?joints[3]:t<.375?joints[0]:t<.48?joints[1]:t<.555?joints[2]:t<.686?gear.head:t<.8?joints[2]:joints[3]
   const color=cue===gear.head?gold:ink
   oval(c,...cue,10,10,color+'28',color,1.8)
   oval(c,...cue,3.6,3.6,color,'#fff',1.5)
  }
  if(ball)shuttle(c,ball,flight(id,time+.001,late),s.family==='serve'&&time<hit)
  c.restore()
 }
 return {draw,ready,sample,timeline,flight,cancel:canvas=>pending.delete(canvas)}
})()
