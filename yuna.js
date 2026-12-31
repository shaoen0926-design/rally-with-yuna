// Yuna’s illustrated layers follow the same right-handed rig as the shot and racket.
const YunaArt=(()=>{
 const {catalog,pose,shuttle,dir,add,sub,unit,len,clamp,rad,cos,sin}=YMotion
 const cache=new Map(), angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/rad
 // Rigid costume and portrait layers come from the original lesson artwork.
 // Keep each source at its native aspect ratio and rotate it about its joint.
 let ready=false
 const layers={},pending=new Map()
 // name, sheet, crop bounds, joint origin, cm per pixel, outline
 const pieces=[
  ['openHand','other',479,30,601,176,512,145,.132,'M508 165 L481 148 V30 H601 V163Z'],
  ['portrait','swing',821,349,979,503,893,424,.187,'M820 354 H980 V502 H947 Q939 493 925 492 Q900 489 882 472 L857 473 Q827 461 823 427Z'],
  ['tail','swing',628,329,896,558,855,389,.181,'M628 329 H907 L875 382 Q828 417 852 467 L831 509 L779 558 H628Z'],
  ['skirt','other',171,560,538,792,353,624,.163,'M279 571 Q348 625 423 570 L542 725 L493 751 Q452 768 405 773 Q339 786 265 758 L187 727Z'],
  ['polo','front',270,125,410,300,335,337,.264,'M282 154 L301 145 L309 132 Q329 153 339 186 Q348 155 351 132 L362 146 L385 154 Q371 183 395 220 L381 280 Q340 296 289 284 L286 249 L278 229 L280 211 Q293 180 282 154Z'],
  ['shoe','other',455,1119,622,1229,508,1165,.151,'M457 1119 L471 1140 Q507 1146 539 1129 L608 1159 L621 1228 H455Z']
 ]
 const loaded=new Map()
 function prepare(){
  if(loaded.size)return
  for(const [,key] of pieces){
   if(loaded.has(key))continue
   const image=new Image()
   loaded.set(key,new Promise(resolve=>{
    image.onload=()=>{
     for(const [name,src,x,y,x1,y1,ax,ay,unit,mask] of pieces){
      if(src!==key)continue
      const tile=document.createElement('canvas')
      tile.width=x1-x;tile.height=y1-y
      const ctx=tile.getContext('2d')
      ctx.translate(-x,-y);ctx.clip(new Path2D(mask));ctx.drawImage(image,0,0)
      layers[name]={tile,x:x-ax,y:y-ay,unit}
     }
     resolve()
    }
    image.onerror=resolve
    image.src=art[key]
   }))
  }
  Promise.all(loaded.values()).then(()=>{
   ready=pieces.every(([key])=>layers[key])
   if(!ready){
    // Never show an incomplete player when a sheet could not be loaded.
    for(const canvas of pending.keys()){
     const ctx=canvas.getContext('2d')
     ctx.save();ctx.clearRect(0,0,canvas.width,canvas.height)
     ctx.fillStyle='#ae74db';ctx.font='bold '+canvas.width*.04+'px sans-serif';ctx.textAlign='center'
     ctx.fillText('插畫未載入，請連網後重試',canvas.width/2,canvas.height/2);ctx.restore()
    }
    setTimeout(()=>loaded.clear(),3000)
   }else for(const render of pending.values())render()
   pending.clear()
  })
 }
 function camera(id){
  if(cache.has(id))return cache.get(id)
  let min=0,max=0,top=180
  for(let i=0;i<=160;i++){
   const p=pose(id,i/160)
   for(const [v,d] of [[p.tip,8],[p.butt,5],[p.strings,13],[p.handL,13],[p.head,43],[p.ankleL,20],[p.ankleR,22],[p.elbow,8]]){
    min=Math.min(min,v[0]-d);max=Math.max(max,v[0]+d)
   }
   top=Math.max(top,p.tip[1]+5,p.strings[1]+12,p.butt[1]+5,p.handL[1]+12,p.head[1]+17)
  }
  const scale=Math.min(380/(max-min),305/top)
  const view={ox:200-(min+max)*scale/2,oy:365,scale,top,min,max}
  cache.set(id,view);return view
 }
 function draw(canvas,id,time,{bones=false,guides=true,dark=false,zoom='',plain=false,late=false}={}){
  if(!ready){
   pending.set(canvas,()=>draw(canvas,id,time,{bones,guides,dark,zoom,plain,late}))
   prepare()
   return
  }
  const p=pose(id,late?Math.max(0,time-.14):time),{s,t,hip,chest,head,neck,shoulderR,shoulderL,elbow,wrist,handle,handL,wristL,elbowL,ankleR,ankleL,kneeL,kneeR,hipL,hipR,roll,r,look,yaw,lean,grip}=p
  const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height
  let {ox,oy,scale}=camera(id)
  if(zoom){
   const v=zoom==='grip'?handle:zoom==='feet'?[(ankleR[0]+ankleL[0])*.5,40]:[chest[0]+3,chest[1]+17]
   scale=zoom==='grip'?8:zoom==='feet'?2.7:2.25
   ox=200-scale*v[0];oy=200+scale*v[1]
  }
  const ink=dark?'#f5ceff':'#60239f',rim=dark?'#eddcff':'#422454',gold=dark?'#ffcb63':'#f5660d'
  const outline='#9a5f51',skin=['#b77c68','#e5ae96','#f8ccb6','#f6c7b2','#d79e8b']
  const purple=['#81579f','#b88bcd','#dcc6ef','#a972bd'],cloth=['#9386b3','#e5ddf8','#ffffff','#fafaff','#c5b7dc']
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H)
  c.save();c.scale(W/400,H/400)
  c.lineJoin='round';c.lineCap='round'
  c.translate(ox,oy);c.scale(scale,-scale)
  function local(v,a,fn){c.save();c.translate(v[0],v[1]);c.rotate(a*rad);fn();c.restore()}
  function shade(a,b,colors,vertical=false){
   const g=vertical?c.createLinearGradient(0,a,0,b):c.createLinearGradient(a,0,b,0)
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
  }
  function finish(path,fill,edge,w){
   if(fill){c.fillStyle=fill;c.fill(path)}
   if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke(path)}
  }
  const shape=(str,fill,edge,w=.48)=>finish(new Path2D(str),fill,edge,w)
  function oval(x,y,w,h,fill,edge,l=.5,angle=0){
   const q=new Path2D();q.ellipse(x,y,w,h,angle*rad,0,2*Math.PI);finish(q,fill,edge,l)
  }
  function line(points,color,w=.5,dash=[]){
   const q=new Path2D();points.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y))
   c.setLineDash(dash);finish(q,null,color,w);c.setLineDash([])
  }
  const ring=(v,w,fill,edge)=>oval(v[0],v[1],w,w,fill,edge,.8)
  function limb(a,b,w,v,muscle,far=false){
   const d=Math.hypot(...sub(b,a).slice(0,2))
   local(a,angle(a,b),()=>{
    const hue=far?['#ad7568','#de9d8b','#f3bfa8','#dfa894']:skin
    const top=w+muscle,base=v*.94
    shape('M0 '+w+' C'+[d*.35,top,d*.59,base,d,v]+' A'+[v,v,0,0,0,d,-v]+' C'+[d*.67,-v,d*.42,-top,0,-w]+' A'+[w,w,0,0,0,0,w]+'Z',shade(-w,w,hue,true), '#a56a592d',.22)
    shape('M0 '+(w*.54)+' Q'+[d*.25,w*.62,d*.68,v*.55],null,'#fff8df38',.74)
   })
  }
  function garment(name){
   const layer=layers[name]
   if(!layer)return
   const {tile,x,y,unit}=layer
   c.save()
   c.scale(unit,-unit)
   c.drawImage(tile,x,y)
   c.restore()
  }
  function shoe(foot){
   const lift=foot[1]-7
   local(foot,-Math.min(23,lift*2.1),()=>garment('shoe'))
  }
  function leg(h,k,a,near){
   limb(h,k,6.1,5.45,5.6,!near);limb(k,a,5.6,3.27,3.9,!near)
   local(a,angle(a,k)-90,()=>{
    shape('M-3.9 -1 L-4.3 13 Q0 12 4.3 13 L3.6 -1Z',shade(-4,4,cloth),'#a294ba',.21)
    shape('M-4 11 Q0 10 4 11 M-4 9 Q0 8 4 9',null,'#b897cd',.73)
   })
   shoe(a)
  }
  const tilt=look*.72-lean*.12-5
  function hair(){
   const prev=pose(id,Math.max(0,t-.06))
   const swing=clamp((hip[0]-prev.hip[0])*1.1+(hip[1]-prev.hip[1])*1.4,-17,22)
   local(head,tilt,()=>local([-7.1,6.55],14-tilt-swing-lean*.52,()=>garment('tail')))
  }
  function face(){
   local(head,tilt,()=>garment('portrait'))
  }
  function torso(){
   local(hip,-lean,()=>{
    const a=11+Math.abs(cos(yaw))*5
    shape('M-12 1 Q-9 14 -10 23 L10 23 Q8 13 12 1Z',shade(-12,12,skin))
    shape('M-4.9 64 Q-3.8 57 -6 55 C-8 53 '+[-a,55,-a,50]+' Q-'+[a,42,0,37]+' Q'+[a,42,a,50]+' C'+[a,55,8,53,6,55]+' Q4 57 4.6 64Z',shade(43,64,['#efc3ae','#f0c0a6','#bc7c6c'],true))
    garment('polo')
    const turn=clamp((yaw-82)/44)
    if(turn){
     c.save();c.globalAlpha*=turn
     shape('M-13 47 L-7 54 Q1 50 5 54 L12 47 L11 31 L-12 31Z',shade(33,52,['#be9eda00','#d1b9e8','#ceafe6'],true))
     shape('M-8 51 Q0 48 8 51 L5 54 Q0 52 -6 54Z','#dac3ed','#a785c0',.22)
     c.restore()
    }
   })
   local(hip,-lean*.36,()=>garment('skirt'))
  }
  function freeArm(){
   limb(shoulderL,elbowL,5.7,3.97,1.1,true);limb(elbowL,wristL,4,2.47,1.13,true)
   if(s.family!=='serve')return local(wristL,angle(wristL,handL)-57,()=>garment('openHand'))
   local(wristL,angle(wristL,handL),()=>{
    shape('M-1 2.25 Q5 4 8 2 L8 -2.5 Q4 -3.5 -1 -2Z','#ecb092',outline,.38)
    for(let j=0;j<4;j++){
     const y=2-j*1.26
     const reach=t<.58?9:14-Math.abs(j-1)*1.2
     line([[6,y],[reach-2,y*1.21],[reach,y*1.38-.3]],outline,1.48)
     line([[5,y],[reach-2,y*1.21],[reach,y*1.38-.3]],'#f7c4a3',1.12)
    }
    shape('M3 2 Q4 5 8 5 L9 4 L5 2',skin[2],outline,.32)
   })
  }
  function racket(){
   local(handle,r,()=>{
    const w=9.35*Math.sin(roll*rad)
    shape('M5 0 H34.3',null,dark?'#eed9ff':'#2d1a50',1.26)
    shape('M6 .19 L34.25 .19',null,dark?'#9f70ed':'#d89aff',.46)
    shape('M-8 -1.52 H6 L10 -.55 L10 .55 L6 1.52 H-8Z',shade(-1.5,1.5,cloth,true),'#3c2155',.43)
    for(let i=-7;i<6;i++)line([[i,1.39],[i+.69,-1.39]],'#997cb5',.23)
    shape('M-8.5 -1.9 H-7 V1.9 H-8.5Z M5.8 1.6 H7 V-1.6 H5.8Z','#572879')
    oval(46.5,0,12.5,w,dark?'#f5eaff26':'#ffffff6b',dark?'#f4dcff':'#39234c',1.8)
    const grid=dark?'#f8ecffb0':'#543e7f91'
    for(let i=-8;i<=8;i++){
     let y=i*w/9,x=12.5*Math.sqrt(1-(i/9)**2)
     line([[46.5-x,y],[46.5+x,y]],grid,.22)
    }
    for(let i=-10;i<=10;i++){
     let x=46.5+12.5*i/11,y=w*Math.sqrt(1-(i/11)**2)
     line([[x,-y],[x,y]],grid,.23)
    }
    oval(46.5,0,12.5,w,null,dark?'#b381ff':'#8d49cb',.92)
    for(const side of [-1,1])line([[43,w*.96*side],[47,w*side],[49,w*.98*side]],'#fff6ff',.59)
   })
  }
  function rightArm(){
   limb(shoulderR,elbow,5.85,4,1)
   limb(elbow,wrist,4.08,2.52,1.2)
   local(wrist,angle(elbow,wrist),()=>{
    shape('M-9 3.83 Q-5 3.55 -2 3.21 L-2 -3.21 L-9 -3.83Z',shade(-4,4,purple,true),'#704090',.43)
    for(let i=0;i<=4;i++)line([[-8.5+i*1.5,-3.2],[-8.5+i*1.5,3.1]],'#f9e1ff66',.46)
    shape('M-5 1.5 L-6 0 L-5 -1.5 L-4 0Z','#fff')
   })
   limb(wrist,handle,2.55,3.51,.36)
   racket()
   local(handle,r,()=>{
    if(cos(p.f-r)<-.05)c.scale(1,-1)
    const h=grip/10
    shape('M-4 -1.4 Q-5 -4.7 .5 -4.8 Q4 -4.3 4 -1.6 L3 -1 L-4 -1Z','#dc9276',outline,.36)
    for(let j=0;j<4;j++){
     const x=-3.15+j*1.83+(j===3?.66*(1-h):0)
     local([x,-.28],j===3?-12+10*h:-6,()=>{
      shape('M-.86 -2 Q-1.34 -.6 -.97 1.72 C-.92 3.13 .79 3.18 .92 1.7 L.9 -1.3 Q.37 -2.7 -.86 -2Z',shade(-2,2,skin,true),outline,.28)
      shape('M-.48 1.48 Q0 1.74 .52 1.48',null,'#bd776b',.17)
     })
    }
    shape('M-1 -3.64 Q.8 -2.5 1.5 -1 L'+[2.45+3.6*h,.88-1.3*h]+' Q'+[4.1+3.3*h,1.16-1.53*h,4.3+3*h,-.55-1.4*h]+' Q1.7 -4.75 -.53 -4.08',shade(-4,1,skin,true),outline,.36)
   })
  }
  function bird(){
   let v=shuttle(p)
   if(late&&v){
    const dt=time-.6,serve=s.family==='serve'
    if(serve)v=add(s.contact,[0,Math.min(1,-Math.max(0,time-.49)*180),0])
    else v=dt<=0?shuttle({...p,t:time}):add(s.contact,[-290*dt,-(s.family==='high'?250:133)*dt-260*dt*dt,0])
   }
   if(!v)return
   const serve=s.family==='serve'&&t<.6
   if(s.family==='serve'&&t>.89)return
   const rotation=serve?51:t<.6?s.family==='high'?42:s.guard?37:s.family==='mid'?3:19:180+s.exit
   local(v,rotation,()=>{
    if(guides&&Math.abs(t-.6)<.04){
     oval(0,0,5+Math.abs(t-.6)*94,5+Math.abs(t-.6)*94,'#ffb43244',gold,1.04)
    }
    shape('M1.2 1.45 L8 3.6 L7.4 0 L8 -3.6 L1.2 -1.45Z','#fffef9','#745491',.54)
    shape('M2 0 L8 2 M2 0 L8 -2 M3 2 L3 -2',null,'#b789d8',.42)
    oval(.86,0,1.64,1.55,'#fff7df','#4c3063',.45)
    line([[1.8,-1.37],[1.8,1.37]],'#da6a14',.82)
   })
  }
  // Contact curve and short, fading trace are in the same coordinates as the string bed.
  if(guides&&s.family!=='grip'){
   if(s.family==='feet'){
    const y=1
    const feet=[ankleR[0],ankleL[0]]
    line([[Math.min(...feet),y],[Math.max(...feet),y]],ink,1,[3,3])
    for(const x of feet)oval(x,y,12,2.4,'#ca7ef859',ink,.8)
   }else{
    if(t>.44&&t<.86){
     const pts=Array.from({length:19},(_,i)=>shuttle({...p,t:.60+i/160}))
     line(pts,gold,1.35,[3,4])
    }
    for(let i=0;i<10;i++){
     const path=[i,i+1].map(j=>pose(id,clamp(t-(10-j)*.007)).strings)
     c.globalAlpha=.09+i*.057;line(path,ink,1+i*.28)
    }
    c.globalAlpha=1
   }
  }
  for(const a of [ankleL,ankleR]){
   const lift=clamp((a[1]-7)/12)
   oval(a[0]+5,-.45,19+4*lift,2.26,'#35155130')
   if(lift<.1)oval(a[0]+5,0,13,1,'#42204e55')
  }
  c.globalAlpha=bones?.78:1
  hair();leg(hipL,kneeL,ankleL,false);leg(hipR,kneeR,ankleR,true);freeArm();torso();face();rightArm()
  c.globalAlpha=1
  bird()
  if(bones){
   for(const points of [[ankleR,kneeR,hipR,hipL,kneeL,ankleL],[hip,chest,neck],[handL,wristL,elbowL,shoulderL,shoulderR,elbow,wrist,handle]]){
    line(points,dark?'#fff':'#fffaf9',3.2);line(points,'#6420bc',1.55)
    for(const v of points)ring(v,2.15,'#fff','#7233c6')
   }
  }
  if(guides&&!zoom){
   const cue=s.family==='serve'?(t<.26?ankleR:t<.5?handL:t<.56?handle:t<.66?p.strings:handle):s.family==='grip'?handle:s.family==='feet'?(t<.26?ankleL:t<.74?kneeR:ankleR):t<.25?hip:t<.375?chest:t<.48?elbow:t<.555?wrist:t<.686?p.strings:t<.80?handle:hip
   const dotColor=t>.552&&t<.68?gold:ink
   ring(cue,4,'#ffffff33',dotColor);ring(cue,1.92,dotColor,'#fff')
  }
  c.restore()
 }
 return {draw,camera,cancel:canvas=>pending.delete(canvas)}
})()
