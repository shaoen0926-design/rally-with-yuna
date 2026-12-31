// RALLY with YUNA · right-handed movement study. Coordinates in cm, +Y up, +Z towards camera.
// Use shape-preserving Hermite curves so planted feet stay put between equal keys.
const YMotion=(()=>{
 const rad=Math.PI/180,cos=a=>Math.cos(a*rad),sin=a=>Math.sin(a*rad)
 const add=(p,v,k=1)=>p.map((x,i)=>x+k*v[i]), sub=(p,q)=>add(p,q,-1)
 const len=v=>Math.hypot(...v),unit=v=>v.map(n=>n/(len(v)||1)),dot=(p,q)=>p.reduce((s,a,i)=>s+a*q[i],0)
 const dir=(angle,depth=0)=>[cos(angle)*cos(depth),sin(angle)*cos(depth),sin(depth)]
 const clamp=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x))
 function curve(rows){
  const slope=(i,j)=>(rows[i+1][j]-rows[i][j])/(rows[i+1][0]-rows[i][0])
  const ds=rows.map((r,i)=>r.map((_,j)=>{
   if(!i||i===rows.length-1)return 0
   const a=slope(i-1,j),b=slope(i,j)
   return a*b<=0?0:2*a*b/(a+b)
  }))
  return t=>{
   let i=0
   while(i<rows.length-2&&rows[i+1][0]<t)i++
   const a=rows[i],b=rows[i+1],h=b[0]-a[0],s=clamp((t-a[0])/h)
   return a.slice(1).map((v,j)=>v+(b[j+1]-v)*s*s*(3-2*s)+h*s*(1-s)*((1-s)*ds[i][j+1]-s*ds[i+1][j+1]))
  }
 }
 // Two-link IK. Project the preferred bend direction perpendicular to the bone axis.
 function hinge(a,b,pole,l1,l2){
  const v=sub(b,a),d=len(v),u=unit(v),x=(l1*l1-l2*l2+d*d)/(2*d)
  return add(add(a,u,x),unit(add(pole,u,-dot(pole,u))),Math.sqrt(Math.max(0,l1*l1-x*x)))
 }
 const catalog={},marks=[.17,.4,.60,.86],hit=.6
 const ready=[-52,25,48,58,24,22,-54,13,20,4],neutral=[0,79,9,64,62,16,0,-18,0,0]
 // Body keys: weight centre x/y, lean, pelvis yaw, shoulder yaw, right & left ankle x/lift, gaze.
 // Arms: right upper/forearm angle, racket angle/roll, upper/forearm depth, free arm angles, depth, grip rotation.
 function stroke(id,duration,body,arms,options={}){
  const track=(rows)=>curve([[0,...rows[0].slice(1)],...rows,[1,...rows[0].slice(1).map((v,i)=>i===0&&v>200?v-360:v)]])
  catalog[id]={id,duration,body:track(body),arms:track(arms),...options}
 }
 const high={
  // contact angle, racket, body lean, exit angle and curvature, follow-through
  smash:[97,73,60,12,-31,-13,-48,3030],
  clear:[104,86,82,3,42,-30,-22,3190],
  drop:[99,77,69,7,2,-25,2,3440],
  stick:[94,73,65,7,-25,-11,23,2490],
  round:[108,88,81,6,39,-28,-17,3450]
 }
 for(const [id,[u,f,r,l,exit,bend,end,ms]] of Object.entries(high)){
  const compact=id==='stick',round=id==='round',down=id==='smash',back=round?-14:-7,turn=compact?43:22
  stroke(id,ms,[
   [.035,0,78,7,52,49,-20,0,19,0,14],
   [.1,back*.5,77,4,46,38,-21,3,19,0,23],
   [.17,back,76,1,turn+9,turn,-23,0,19,0,29],
   [.33,back-2,73,-5,turn+6,turn-6,-23,0,19,0,38],
   [.44,-5,76,-5,57,turn+3,-23,0,19,0,42],
   [.53,0,81,l-10,75,53,-23,0,19,0,44],
   [.60,5,84,l,88,77,-23,down?7:3,19,0,42],
   [.71,10,77,down?22:14,97,109,-13,7,19,0,7],
   [.79,8,74,15,84,91,-11,0,19,0,0],
   [.835,6,77,12,71,80,-16,4,19,0,2],
   [.88,2,78,9,63,64,-20,0,19,0,6]
  ],[
   [.035,-114,14,56,53,36,19,-24,42,19,3],
   [.17,-166,71,82,67,26,17,29,61,16,0],
   [.34,-189,103,137,52,19,12,52,73,12,0],
   [.43,-211,compact?103:112,compact?145:169,31,26,14,25,64,18,0],
   [.505,-238,compact?109:116,compact?160:186,24,33,19,-36,26,30,0],
   [.55,-250,104,151,31,30,15,-65,12,34,1],
   [.60,u-360,f,r,id==='drop'?41:79,17,9,-85,14,41,2],
   [.653,-307,compact?39:17,compact?31:end+14,49,43,28,-85,-3,43,5],
   [.729,compact?-370:-404,compact?6:-37,end,27,48,32,-88,-48,28,5],
   [.84,-441,7,26,46,45,29,-60,3,28,4],
   [.94,-459,14,51,54,38,19,-28,35,22,3]
  ].map(row=>{row[1]+=360;return row}),
  {family:'high',exit,bend})
 }
 // Turn the back toward the net, lead with the elbow, then unwind and recover.
 stroke('backclear',3370,[
  [.06,...neutral],[.21,-4,75,9,96,106,19,2,-18,0,18],
  [.4,13,71,12,133,156,47,0,-18,0,32],[.52,15,74,6,144,162,47,0,-18,0,37],
  [.6,18,79,2,130,137,47,0,-18,0,41],[.71,15,76,9,109,114,47,0,-18,0,13],[.83,3,74,12,74,81,28,6,-18,0,4],[.94,...neutral]
 ],[
  [.06,...ready],[.22,-29,73,100,29,27,27,-73,-145,7,7],
  [.4,13,105,137,29,21,36,-125,-170,4,8],
  [.51,39,132,169,23,22,34,-147,-168,7,8],[.6,61,79,74,72,14,7,-124,-123,9,8],
  [.68,52,39,32,57,26,11,-107,-117,12,6],[.82,-26,15,26,48,32,30,-98,-65,11,5],[.94,...ready]
 ],{family:'high',exit:41,bend:-27,back:true})
 const middle={
  // Right-hand drive, thumb-led drive, low block, body defence and grip change
  foredrive:[[-61,36,67,60],[-20,67,88,32],[3,14,11,78],[0,-12,-9,44],45,69,77,2],
  backdrive:[[-43,38,58,52],[-22,67,96,33],[-8,22,14,75],[-7,12,-1,40],98,108,76,8],
  defence:[[-58,12,31,64],[-57,-11,-25,44],[-39,-14,-6,68],[-37,-8,2,48],89,101,64,9],
  body:[[-58,12,28,58],[-69,7,-4,41],[-54,18,8,71],[-52,22,16,59],81,96,68,9],
  switch:[[-53,22,47,51],[-50,32,55,28],[-48,34,59,81],[-50,30,56,71],54,76,79,10]
 }
 for(const [id,[a,b,c,d,yaw,turn,h,grip]] of Object.entries(middle)){
  const guard=['defence','body'].includes(id),change=id==='switch',dx=id==='body'?-10:guard?4:change?0:6
  const key=(t,arr,g,z1,z2)=>[t,...arr,z1,z2,guard?-125:-62-(turn-69)*.65,guard?-142:-18-(yaw-45)*1.85,19,g]
  stroke(id,change?4050:guard?2830:2310,[
   [.07,...neutral],[.18,0,change?79:77,10,67,67,16,0,-18,0,1],
   [.28,0,change?79:78,11,70,yaw,guard?24:16,guard?3:0,-18,guard?2:0,0],
   [.40,dx*.67,h,guard?21:10,yaw,yaw,guard?26:16,0,guard?-26:-18,0,guard?-4:1],
   [.6,dx,h+1,guard?19:8,turn-4,turn,guard?26:16,0,guard?-26:-18,0,guard?-7:1],
   [.71,dx*.8,h,guard?18:9,turn,turn+2,guard?26:16,0,guard?-26:-18,0,0],
   [.805,dx*.4,(h+79)*.5,12,76,79,guard?21:16,guard?2:0,guard?-21:-18,guard?2:0,1],[.89,...neutral]
  ],[
   [.07,...ready],key(.19,a,change?4:grip,32,25),key(.4,b,change?0:grip,42,27),
   key(change?.46:.51,b,change?0:grip,42,30),key(.6,c,grip,guard?43:26,guard?35:16),
   key(.675,d,grip,guard?44:26,guard?36:14),key(.79,a,change?6:grip,35,23),[.9,...ready]
  ],{family:change?'grip':'mid',back:grip>5,exit:guard?32:3,bend:guard?-24:-7,guard})
 }

 const front={
  // prepare, approach, meet, release
  net:[[-34,22,35],[-22,11,19],[-6,8,6],[-6,11,10],23,-28],
  bnet:[[-42,28,52],[-27,16,21],[-12,13,5],[-11,18,8],27,-30],
  forelift:[[-47,17,29],[-39,-6,-37],[-28,-9,-24],[-5,31,49],55,-39],
  backlift:[[-47,19,33],[-41,-8,-45],[-35,-4,-20],[-11,36,60],59,-42],
  kill:[[-22,48,63],[7,54,74],[26,31,24],[19,8,-8],-34,-7],
  foot:[[-56,18,32],[-42,4,-13],[-33,-6,-8],[-22,12,17],0,0]
 }
 for(const [id,[prep,set,impact,release,exit,bend]] of Object.entries(front)){
  const back=['bnet','backlift','foot'].includes(id),low=id.includes('lift')||id==='foot',kill=id==='kill'
  const yaw=back?122:72,reach=kill?46:low?78:68,h=kill?78:low?57:67,lean=kill?10:low?26:17
  const arm=(t,v,el,roll,z,az)=>[t,...v,roll,z,az,el,el-10,10,back?9:1]
  stroke(id,kill?2180:id==='foot'?3890:3140,[
   [.04,...neutral],[.105,0,82,8,65,63,19,3,-19,3,1],
   [.18,0,73,11,70,68,23,0,-23,0,1],
   [.29,7,76,12,76,yaw*.7,23,0,-15,3,0],
   [.395,14,73,14,82,yaw*.83,reach*.64,10,-12,0,low?-6:4],
   [.51,kill?19:26,h+5,lean-3,91,yaw,reach,0,-12,0,low?-14:kill?13:1],
   [.6,kill?22:33,h,lean,93,yaw,reach,0,-12,0,low?-16:kill?15:0],
   [.69,kill?20:31,h+2,lean-2,93,yaw,reach,0,-12,0,low?3:1],
   [.79,11,73,12,79,81,reach*.58,8,-12,0,0],
   [.865,3,76,10,70,69,16,0,-16,3,0],[.94,...neutral]
  ],[
   [.04,...ready],[.18,-49,28,46,40,35,16,-73,-75,16,back?9:1],
   arm(.38,prep,-132,47,26,20),arm(.51,set,-158,23,21,16),
   arm(.60,impact,-166,low?54:kill?77:19,15,9),arm(.69,release,-153,low?75:31,20,13),
   [.8,-43,33,46,51,35,21,-93,-110,17,back?8:1],[.92,...ready]
  ],{family:id==='foot'?'feet':'net',back,exit,bend,low})
 }
 for(const id of ['short','flick']){
  const flick=id==='flick'
  stroke(id, flick?2790:3080,[
   [.08,0,82,5,78,81,15,0,-15,0,0],[.25,1,81,7,80,82,15,0,-15,0,-9],
   [.5,1,81,7,80,82,15,0,-15,0,-12],[.6,1,81,7,80,82,15,0,-15,0,-6],
   [.7,2,81,8,81,82,15,0,-15,0,3],[.82,0,77,12,76,75,flick?23:18,3,flick?-22:-14,2,3],
   [.88,0,75,10,74,73,flick?24:19,0,flick?-23:-14,0,2],[.955,0,80,8,76,74,15,3,-15,2,1]
  ],[
   [.08,-86,33,-42,44,34,54,-46,-9,12,9],
   [.4,-92,30,-46,39,34,56,-38,-14,10,9],
   [.51,-96,29,-49,35,34,56,-37,-13,10,9],
   [.6,-87,34,-37,62,36,55,-34,4,8,10],
   [.68,-80,flick?53:36,flick?3:-27,67,35,51,-48,31,10,9],
   [.78,-64,42,flick?47:24,59,31,35,-67,19,25,7],
   [.87,-52,38,51,59,32,24,-63,0,21,6]
  ],{family:'serve',back:true,exit:flick?48:25,bend:flick?-24:-18})
 }
 // Shared preparation, distinct contact and recovery. Elevation is in cm.
 function variation(id,base,ms,exit,bend,changes,settings={}){
  const src=catalog[base],offset=curve([[0,0,0,0,0,0,0,0],...changes,[1,0,0,0,0,0,0,0]])
  catalog[id]={...src,id,duration:ms,exit,bend,
   body(t){const b=src.body(t),v=offset(t);b[2]+=v[4];b[4]+=v[5];return b},
   arms(t){const a=src.arms(t),v=offset(t);for(let j=0;j<4;j++)a[j]+=v[j];a[4]+=v[6];return a},...settings}
 }
 const rest=t=>[t,0,0,0,0,0,0,0]
 variation('backdrop','backclear',3220,1,-18,[rest(.4),[.56,-4,-4,-5,-17,3,4,1],[.6,-6,-12,-14,-34,4,1,3],[.7,-2,6,10,-20,2,0,0],rest(.86)])
 variation('slice','drop',3100,-9,-16,[rest(.49),[.6,-2,-4,-11,-24,3,6,9],[.69,-10,-9,-24,-9,1,9,12],rest(.84)])
 variation('reverse','drop',3300,-5,-17,[rest(.5),[.6,1,3,6,21,-1,-5,-7],[.68,9,7,10,32,-3,-9,-12],rest(.86)])
 variation('punch','clear',2810,18,-14,[rest(.45),[.6,-7,-13,-15,0,6,3,0],[.7,7,12,6,7,4,0,3],rest(.85)])
 const spring=curve([[0,0],[.35,0],[.43,-4],[.49,0],[.56,18],[.595,20],[.665,13],[.72,0],[.765,-6],[.86,0],[1,0]])
 variation('jump','smash',3670,-36,-11,[rest(.38),[.52,0,0,0,0,-5,-5,0],[.6,-3,-2,-3,1,2,4,0],[.7,0,-7,-10,0,4,1,0],rest(.82)],{
  body(t){const b=catalog.smash.body(t),y=spring(t)[0];b[1]+=y;b[6]+=Math.max(0,y);b[8]+=Math.max(0,y);return b}
 })
 for(const back of [false,true]){
  const a=back?142:43
  stroke(back?'lateback':'latefore',3580,[
   [.06,...neutral],[.19,0,72,12,70,back?99:50,16,0,-18,0,12],
   [.31,9,75,13,80,a,30,6,-11,4,12],[.41,22,70,15,94,a,54,9,2,0,8],
   [.54,36,62,21,105,a,77,0,2,0,-1],[.6,39,59,24,105,a,77,0,2,0,-3],
   [.7,34,65,18,101,a,77,0,2,0,6],[.81,14,73,15,86,79,37,7,2,0,4],[.88,5,76,10,73,71,16,0,-10,5,1],[.95,...neutral]
  ],[
   [.06,...ready],[.22,-40,44,68,40,23,29,-82,-109,19,back?9:1],
   [.41,-26,back?57:26,back?84:49,27,29,36,-132,-150,18,back?9:0],
   [.53,-21,back?29:7,back?44:9,29,21,21,-151,-167,17,back?9:0],
   [.6,-19,back?4:-5,back?-6:-18,60,18,12,-154,-170,12,back?9:0],
   [.695,-15,14,19,54,28,16,-131,-159,17,back?9:1],[.88,...ready]
  ],{family:'mid',back,exit:back?28:25,bend:-19})
 }
 variation('foreguard','defence',2860,26,-22,[rest(.2),[.41,-5,-5,-13,-13,-2,-41,-8],[.6,10,6,6,3,-4,-50,-18],[.69,11,9,9,0,-4,-48,-13],rest(.88)],{back:false})
 const fg=catalog.foreguard.arms
 catalog.foreguard.arms=t=>{const a=fg(t);a[9]=1;return a}
 variation('counter','defence',2390,10,-6,[rest(.2),[.45,5,23,32,-15,-3,2,-4],[.6,20,27,19,9,-6,8,-15],[.68,19,16,12,5,-5,10,-17],rest(.86)])
 variation('defpush','defence',2970,18,-18,[rest(.24),[.47,6,9,15,0,-4,0,-2],[.6,16,17,10,-9,-2,5,-12],[.71,18,18,12,2,-3,5,-10],rest(.89)])
 variation('hook','net',3300,21,-26,[rest(.47),[.6,-2,1,-8,31,2,15,18],[.67,-10,-8,-24,24,1,19,29],rest(.84)])
 variation('bhook','bnet',3270,23,-25,[rest(.48),[.6,1,3,-4,28,0,-15,-10],[.67,6,2,-18,38,-2,-22,-12],rest(.85)])
 variation('spin','net',3520,31,-43,[rest(.46),[.54,-3,-4,-12,2,0,0,0],[.6,0,1,-5,-10,1,2,10],[.645,0,4,3,7,1,3,16],rest(.79)])
 variation('hold','net',3500,12,-11,[rest(.45),[.55,-4,0,-6,3,0,-3,2],[.6,4,4,-1,47,1,3,-3],[.68,10,7,4,34,0,7,-5],rest(.85)])
 // Recovery paths include explicit airborne intervals for the foot exchange.
 const scissor=[
 [.04,...neutral],[.16,0,73,10,61,51,16,0,-18,0,21],
 [.29,-7,75,6,38,27,-15,10,-18,0,30],[.39,-18,74,2,35,20,-38,0,2,6,33],
 [.46,-19,71,-4,34,23,-38,0,3,0,36],[.52,-17,83,0,54,37,-38,4,3,6,38],
 [.6,-14,94,6,90,78,-9,14,-22,13,41],[.695,-9,78,14,107,108,13,8,-34,0,16],
 [.75,-6,72,14,96,92,18,0,-34,0,3],[.86,1,77,9,73,70,17,3,-14,6,2],[.94,...neutral]]
 const side=[
 [.04,...neutral],[.16,0,73,10,67,45,16,0,-18,0,11],[.27,7,78,6,64,55,37,7,-18,0,23],
 [.36,18,75,5,63,47,43,0,1,6,30],[.44,25,71,6,62,46,43,0,12,0,32],
 [.52,39,82,3,61,50,56,8,19,6,39],[.60,54,90,8,72,80,74,13,31,10,40],
 [.69,64,76,11,82,99,84,0,43,4,15],[.73,61,72,13,81,86,84,0,41,0,4],
 [.8,37,74,11,74,74,63,7,16,5,3],[.87,19,76,9,69,68,41,0,1,0,2],[.925,8,77,9,65,65,21,5,-12,4,1],[.975,...neutral]]
 for(const [id,base,body] of [['scissor','clear',scissor],['outjump','stick',side],['receive','stick',scissor]]){
  const src=catalog[base]
  catalog[id]={...src,id,body:curve([[0,...neutral],...body,[1,...neutral]]),duration:id==='receive'?3550:4300,family:id==='receive'?'high':'feet'}
 }
 stroke('chasse',4580,[
  [.045,...neutral],[.155,0,72,11,69,71,16,0,-18,0,0],
  [.23,12,78,10,68,64,43,8,-18,0,2],[.3,28,74,8,65,63,50,0,8,7,4],
  [.36,34,73,9,65,63,50,0,18,0,4],[.43,48,78,8,66,62,74,7,18,0,5],
  [.51,59,75,11,72,74,80,0,34,6,6],[.57,59,72,10,77,82,80,0,38,0,3],
  [.64,41,78,10,97,94,53,9,38,0,1],[.71,22,74,10,111,97,6,0,38,0,1],
  [.805,3,75,9,78,76,6,0,-20,7,0],[.865,0,74,10,67,63,16,4,-18,0,0],[.94,...neutral]
 ],[[.05,...ready],[.27,-44,25,43,55,30,24,-68,-28,20,4],[.55,-35,32,43,60,30,21,-82,-48,20,4],[.72,-51,22,51,50,29,25,-72,-38,20,4],[.92,...ready]],{family:'feet'})

 function pose(id,t){
  const s=catalog[id], [x,height,lean,pelvis,yaw,rx,ru,lx,lu,look]=s.body(t)
  const [u,f,r,roll,zu,zf,la,lb,zl,grip]=s.arms(t)
  const ax=a=>[-cos(a),0,sin(a)],hr=ax(pelvis),side=ax(yaw),tilt=dir(90-lean)
  side[1]=-side[0]*Math.tan(lean*rad)
  const ankleR=[rx,7+ru,13],ankleL=[lx,7+lu,-13]
  const maxY=(a,off)=>a[1]+Math.sqrt(Math.max(0,81.6**2-(x+off[0]-a[0])**2-(off[2]-a[2])**2))
  const hip=[x,Math.min(height,maxY(ankleR,add([0,0,0],hr,9)),maxY(ankleL,add([0,0,0],hr,-9))),0]
  const hipR=add(hip,hr,9),hipL=add(hip,hr,-9),chest=add(hip,tilt,50)
  const shoulderR=add(chest,unit(side),16), shoulderL=add(chest,unit(side),-16)
  const neck=add(chest,tilt,8),head=add(neck,dir(90-lean*.32),12)
  const leg=(a,b,q)=>hinge(a,b,[.94,0,q*.48],42,40)
  const kneeR=leg(hipR,ankleR,1),kneeL=leg(hipL,ankleL,-1)
  const elbow=add(shoulderR,dir(u,zu),29.5), wrist=add(elbow,dir(f,zf),25)
  const handle=add(wrist,dir(f,zf*.55),7),axis=dir(r)
  const butt=add(handle,axis,-8.5),tip=add(handle,axis,59),strings=add(handle,axis,46.5)
  let elbowL=add(shoulderL,dir(la,-zl),29.5),wristL=add(elbowL,dir(lb,-15),25)
  let handL=add(wristL,dir(lb,-10),8)
  if(s.family==='serve'){
   const target=add(s.contact||strings,[3.3,4.8,0]);target[2]=shoulderL[2]+4
   const fade=t>.88?clamp((t-.88)/.12):clamp((.658-t)/.105)
   const ease=fade*fade*(3-2*fade)
   const dst=add(handL,sub(target,handL),ease),delta=sub(dst,shoulderL)
   handL=add(shoulderL,unit(delta),clamp(len(delta),12,62.3))
   elbowL=hinge(shoulderL,handL,[0,-1,-.45],29.5,33)
   wristL=add(elbowL,sub(handL,elbowL),25/33)
  }
  return {s,t,lean,yaw,look,hip,hipR,hipL,ankleR,ankleL,kneeR,kneeL,chest,neck,head,shoulderR,shoulderL,elbow,wrist,handle,elbowL,wristL,handL,butt,tip,strings,r,roll,grip,u,f}
 }
 for(const s of Object.values(catalog))s.contact=pose(s.id,hit).strings
 function shuttle(p){
  const {s,t}=p,d=t-hit
  if(['feet','grip'].includes(s.family))return null
  if(s.family==='serve'&&d<0)return add(s.contact,[0,Math.min(1,-d*21),0])
  const incoming=s.family==='high'?-40:s.guard?-36:s.family==='mid'?-3:-19
  const x=d<0?-d*(s.family==='high'?270:385):d*(s.family==='net'?395:510)
  const dy=x*Math.tan(rad*(d<0?-incoming:s.exit))+x*x*(d<0?-.002:s.bend/10000)
  return add(s.contact,[x,dy,0])
 }
 return {catalog,marks,hit,pose,shuttle,curve,dir,add,sub,unit,len,clamp,rad,cos,sin}
})()
if(typeof module!=='undefined')module.exports=YMotion
