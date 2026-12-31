// Procedural, shaded vector character. All features follow the rig; no bitmap tweening.
const YunaArt=(()=>{
 const {catalog,pose,shuttle,dir,add,sub,unit,len,clamp,rad,cos,sin}=YMotion
 const cache=new Map(), angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0])/rad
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
  let scale=Math.min(380/(max-min),292/top)
  const view={ox:200-(min+max)*scale/2,oy:365,scale,top,min,max}
  cache.set(id,view);return view
 }
 function draw(canvas,id,time,{bones=false,guides=true,dark=false,zoom='',plain=false,late=false}={}){
  const p=pose(id,late?Math.max(0,time-.14):time),{s,t,hip,chest,head,neck,shoulderR,shoulderL,elbow,wrist,handle,handL,wristL,elbowL,ankleR,ankleL,kneeL,kneeR,hipL,hipR,roll,r,look,yaw,lean,grip}=p
  const c=canvas.getContext('2d'),W=canvas.width,H=canvas.height
  let {ox,oy,scale}=camera(id)
  if(zoom){
   const v=zoom==='grip'?handle:zoom==='feet'?[(ankleR[0]+ankleL[0])*.5,40]:[chest[0]+3,chest[1]+17]
   scale=zoom==='grip'?8:zoom==='feet'?2.7:2.25
   ox=200-scale*v[0];oy=200+scale*v[1]
  }
  const ink=dark?'#f5ceff':'#60239f',rim=dark?'#eddcff':'#422454',gold=dark?'#ffcb63':'#f5660d'
  const outline='#884e53',skin=['#bb7365','#edac92','#ffdab9','#ffe0c4','#edab90']
  const purple=['#643690','#9f61e6','#d3a3ff','#bf8aef'],cloth=['#9386b3','#e5ddf8','#ffffff','#fafaff','#c5b7dc']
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
    const hue=far?['#ae635b','#dd947f','#f7c3a2','#f2b291']:skin
    const top=w+muscle,base=v*.94
    shape('M0 '+w+' C'+[d*.35,top,d*.59,base,d,v]+' A'+[v,v,0,0,0,d,-v]+' C'+[d*.67,-v,d*.42,-top,0,-w]+' A'+[w,w,0,0,0,0,w]+'Z',shade(-w,w,hue,true),outline,.38)
    shape('M0 '+(w*.54)+' Q'+[d*.25,w*.62,d*.68,v*.55],null,'#fff8df77',.74)
   })
  }
  function shoe(foot,near){
   const lift=foot[1]-7,angle=-Math.min(23,lift*2.1)
   local(foot,angle,()=>{
    shape('M-5 2 Q-3 3 1 1 L5 2 Q9 -1 15 -2 Q19 -3 17 -6 Q12 -7 -4 -6 Q-7 -4 -5 2',shade(-5,16,cloth),rim,.53)
    shape('M-5 -4 Q2 -5 17 -4 L17 -6 Q11 -8 -5 -7Z','#b69bd7','#604387',.4)
    shape('M-5 1 L1 -2 L6 -1 L3 -4 L-5 -3Z','#9259d2')
    shape('M-3 0 L1 -3 L5 -2 M8 -1 L5 0 M10 -1 L7 0 M12 -2 L9 -1',null,'#fff',.72)
    shape('M10 -5 L16 -5',null,'#fff',.7)
   })
  }
  function leg(h,k,a,near){
   limb(h,k,9.4,5.45,1.9,!near);limb(k,a,5.6,3.27,3.4,!near)
   ring(k,5.32,near?'#f5bfa0':'#e6a388')
   local(a,angle(a,k)-90,()=>{
    shape('M-3.9 -1 L-4.3 13 Q0 12 4.3 13 L3.6 -1Z',shade(-4,4,cloth),'#a294ba')
    shape('M-4 11 Q0 10 4 11 M-4 9 Q0 8 4 9',null,'#ae70e3',.84)
   })
   shoe(a,near)
  }
  function hair(){
   const prev=pose(id,Math.max(0,t-.06)),swing=clamp((hip[0]-prev.hip[0])*1.3+(hip[1]-prev.hip[1])*1.4,-18,21)
   local(head,-look*.18,()=>{
    local([-7,8],-swing-lean*.57,()=>{
     shape('M1 1 C-13 14 -27 3 -21 -18 Q-17 -29 -27 -36 Q-17 -34 -15 -24 Q-12 -35 -20 -42 C-2 -34 -18 -13 -8 -5 Q-3 -1 0 -3Z',shade(-23,0,['#24162e','#58354f','#2c1b36','#734756']),rim,.45)
     shape('M-5 2 Q-24 12 -24 -9 T-29 -31 M-6 -1 Q-16 -2 -13 -16 T-11 -35',null,'#4e3049',.77)
     shape('M-6 3 Q-16 8 -19 -6 M-17 -12 Q-12 -25 -20 -32 M-9 0 Q-17 -5 -15 -16',null,'#9e6775',.7)
     oval(-2,.5,2,4,'#b981f9','#552661',.36,-31)
    })
   })
  }
  function face(){
   local(head,look*.86-lean*.17,()=>{
    oval(-.7,1,10.7,12.3,shade(-11,9,['#261832','#583645','#321e32']),rim,.48)
    shape('M-7 3 C-5 10 6 11 9 5 Q10 3 9 1 L10.6 -2 L9 -2.8 C9 -6 8 -10 5 -11 Q-3 -10 -6 -5Z',shade(-6,10,skin),outline,.4)
    oval(-4.8,-2,1.9,2.85,'#f0a387','#a76059',.4,17)
    oval(-4.85,-4.5,.85,.85,'#fff9dc','#bd8292',.26)
    oval(1.7,-3.2,2.7,1.35,'#f88a7a66')
    shape('M-.2 2.75 Q2 4.35 4.8 3.2 M7 3.3 Q8 3.8 9 3.2',null,'#5b3042',.6)
    for(const x of yaw>125?[4.7]:[3,8.3])local([x,.27],0,()=>{
     if(x>5)c.scale(.51,.94)
     shape('M-2.05 0 Q-.6 1.8 1.9 .35 Q.7 -1.7 -1.5 -.7Z','#fffbff')
     oval(.53,-.04,1.02,1.19,'#3c2031')
     oval(.79,.36,.4,.4,'#fff')
     shape('M-2.7 .89 Q-2 .22 -1.6 .58 Q.27 1.92 1.94 .43',null,'#27182a',.65)
    })
    shape('M6 -1 L6.9 -2.66 L6 -3 M3.3 -5.5 Q5.3 -6.65 7.1 -5.2',null,'#ac4952',.5)
    shape('M4.45 -6.64 L6.04 -6.58',null,'#fff0d6',.46)
    shape('M-9 -5 Q-17 9 -4 13 Q7 17 11 6 Q9 6 7 5 Q9 6 7.8 1 Q7 6 3 7 Q-2 6 -3 -3 Q-4 0 -6 0 L-7 -8Z',shade(-9,10,['#241834','#513048','#764756','#372136','#241730']),'#321e36',.52)
    shape('M-10 -1 Q-9 9 .6 12.2',null,'#b376ee',2.2)
    shape('M-10 0 Q-8 8 -1 12.6 M-1 7 Q-5 4 -4 1 M1 10 Q7 10 9 7',null,'#f7b1d1aa',.57)
    shape('M4 8 Q-.5 6 -.2 1 M-4 0 Q-1 -9 -5 -13',null,'#613345',.51)
   })
  }
  function torso(){
   local(hip,-lean,()=>{
    const a=12+Math.abs(cos(yaw))*4,turn=clamp((yaw-92)/42)
    shape('M-13 -2 Q-9 11 -10 24 L11 25 Q8 10 13 0Z',shade(-12,12,skin),outline)
    shape('M-4 62 L-5 54 L-11 50 L6 42 L11 51 L4 54 L4 62Z',shade(-4,6,skin),outline)
    shape('M-5 54 Q2 45 5 54 L'+[a,51]+' Q'+[a-1,46,a+2,40]+' Q'+[a+4,36,a,32]+' Q'+[a-4,25,12,14]+' Q0 11 -12 14 Q-10 24 -'+a+' 41 L-'+a+' 50Z',shade(-a,a+3,['#6c3a96','#9b56d2','#b97ff1','#dab2ff','#b16be5']),'#55376e',.64)
    shape('M-10 16 Q0 13 11 16 M-11 43 L-8 25 M-10 20 Q-8 19 -3 19',null,'#fff6ff99',.83)
    c.save();c.globalAlpha*=1-turn
    shape('M-5 54 L-9 51 L-4 45 L0 48 L4 39 L6 48 L10 46 L8 52 L5 54 L3 47Z',shade(-6,10,cloth),'#704290',.41)
    shape('M-4 52 L4 43 L5 52 L3 48Z','#d9947e')
    c.restore()
    shape('M-9 34 Q-6 30 6 29 M-9 22 L-4 21',null,'#853daf99',.87)
    c.save();c.globalAlpha*=1-turn
    shape('M-6 42 L-4 39 L-2 42 M-4 39 L-4 37',null,'#fff',.85)
    c.restore()
    if(turn){
     c.save();c.globalAlpha*=turn
     shape('M-7 54 Q0 52 7 54 L9 51 Q0 47 -9 51Z','#f6edff','#80529f',.55)
     shape('M-12 47 L-9 45 M12 47 L9 45 M-7 42 L-2 37 L4 42 M-2 37 L-2 33',null,'#f5e7ff',1.1)
     c.restore()
    }
   })
   local(hip,-lean*.36,()=>{
    const flare=19+Math.min(6,Math.abs(ankleL[0]-ankleR[0])*.064)
    shape('M-13 8 Q0 6 13 8 Q14 -4 '+flare+' -17 Q0 -24 -'+flare+' -17 Q-15 -4 -13 8Z',shade(-flare,flare,cloth),'#77668f',.55)
    for(let i=-3;i<=3;i++){
     const x=i*3.64,end=i*flare/3.5,y=-20+i*i*.27
     shape('M'+[x,2]+' L'+[end-2.3,y]+' L'+[end+2.2,y-.22]+'Z',shade(end-2,end+2,['#a699c2','#f9f7ff','#ffffff']))
    }
    shape('M-13 7 Q0 5 13 7 L14 2 Q0 -.4 -14 2Z',shade(-13,13,cloth),'#ab92c5',.45)
    shape('M-'+(flare-1)+' -15 Q0 -22 '+(flare-1)+' -15',null,'#cfa5ef',.86)
   })
  }
  function freeArm(){
   limb(shoulderL,elbowL,5.7,3.97,1.1,true);limb(elbowL,wristL,4,2.47,1.13,true);ring(elbowL,3.82,'#e6a589')
   local(wristL,angle(wristL,handL),()=>{
    shape('M-1 2.25 Q5 4 8 2 L8 -2.5 Q4 -3.5 -1 -2Z','#ecb092',outline,.38)
    for(let j=0;j<4;j++){
     const y=2-j*1.26
     const reach=s.family==='serve'&&t<.58?9:14-Math.abs(j-1)*1.2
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
   ring(elbow,3.94,'#fac5a3')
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
  c.globalAlpha=bones?.64:1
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
 return {draw,camera}
})()
