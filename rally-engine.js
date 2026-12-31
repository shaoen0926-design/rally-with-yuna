// One node is an actual contact, including the four positions at that instant.
// Coordinates always face the far baseline. Depth is the distance from the net
// in hundredths of a court. Player IDs are stable, even when the pair rotates.
const RallyEngine=(()=>{
 const names=['我','搭檔','甲','乙']
 const S={
  // label, incoming situation, lane, depth, contact height, arc rise, lesson, purpose
  tee:['短發 T 點','short','tee',11,1.36,.46,'serve','縮小接發角度，留意回放與穿越。'],
  wide:['短發外角','wide','wide',12,1.35,.49,'wide','拉開接發者，也要守外側直線。'],
  jam:['短發追身','jam','jam',13,1.25,.54,'jam','擠壓出拍空間，先看回球會不會浮高。'],
  flick:['偷發後場','flick','flick',34,2.56,1.34,'flickplay','逼接發者轉身。發完先分邊防下壓。'],
  highServe:['短發偏高','loose','tee',10,1.92,.53,'pounce','這球冒高了，接發者有機會直接撲壓。'],
  net:['回放直線','tight','line',5,1.08,.52,'net','把球壓低，迫使前場從網帶下出手。'],
  hook:['勾對角','tight','cross',6,1.16,.55,'hook','對手守直線時換邊，提防對角回勾。'],
  push:['推直線腰位','push','line',24,1.26,.43,'push','穿過網前球員，落在後場球員身前。'],
  xpush:['推對側腰位','push','cross',23,1.27,.49,'push','改向另一側肋部，提防直線回抽。'],
  lift:['挑直線','high','line',36,2.75,2.59,'corners','爭取回位時間，身體轉正後並排守。'],
  xlift:['挑對角','high','cross',37,2.74,2.74,'corners','調動後場，兩人防守向落點側偏移。'],
  smash:['殺直線','smash','line',19,1.08,.07,'channel','直線路短，網前跟進攻側等短擋。'],
  seam:['殺中縫','seam','seam',20,1.05,.09,'seam','壓兩人交界，觀察誰讓拍、誰接。'],
  body:['殺追身','body','body',21,1.23,.07,'bodyhit','壓到身側，前場留意倉促擋高。'],
  xsmash:['殺斜線','smash','cross',19,1.12,.08,'diagonal','前場往對角跟，後場收中防挑空側。'],
  drop:['切直線','drop','line',8,1.04,.39,'mixdrop','用與殺球相同的準備，逼防守者向前。'],
  xdrop:['劈吊斜線','drop','cross',8,1.1,.42,'slice','以角度改變防守者的移動方向。'],
  clear:['回高深直線','high','line',37,2.7,1.94,'clear','重心不穩時先爭取時間，退出並排。'],
  punch:['平高換角','deep','cross',35,1.87,1.04,'punch','越過伸拍範圍，壓縮對手轉身時間。'],
  block:['直線短擋','block','line',6,1.07,.77,'follow','擋得夠低才跟進，另一人退補長球。'],
  xblock:['斜線短擋','block','cross',7,1.09,.79,'crossblock','避開直線封網。先看誰距離短擋更近。'],
  drive:['平抽直線','drive','line',18,1.49,.31,'counterplay','短揮穿越前場，回拍準備第二次平抽。'],
  xdrive:['平抽反線','drive','cross',18,1.41,.39,'cross','借來球速度換邊，空側有人才變線。'],
  middle:['平壓中路','flatbody','seam',19,1.4,.32,'middle','讓對方先喊球，壓縮兩人接拍空間。'],
  trap:['推壓追身','flatbody','body',20,1.38,.38,'body','縮小揮幅，壓迫正反手交界。'],
  kill:['撲壓中路','steep','seam',18,.78,.14,'pounce','網帶上方短揮，壓完守下一顆擋球。'],
  killLine:['撲壓直線','steep','line',17,.86,.17,'kill','短促封向直線，拍頭留在身前。'],
  hold:['假放真推','push','cross',26,1.17,.36,'hold','對方前壓時推過他身後，別急著後退。'],
  save:['被動過渡','block','line',11,1.34,.61,'escape','後場接點落後時，先控直線再回中。'],
  float:['回擋偏高','loose','line',6,1.88,.83,'repeatdef','比較失誤的後果。球冒高，先留在並排。']
 }
 const menu={
  serve:['tee','wide','jam','flick','highServe'],
  short:['net','push','xpush','lift','xlift','hook'],
  wide:['push','net','hook','xpush','lift','xlift'],
  jam:['net','lift','push','xlift'],
  flick:['smash','seam','drop','xdrop','clear','punch'],
  loose:['kill','killLine','push','net'],
  tight:['net','lift','xlift','float'],
  high:['smash','seam','body','xsmash','drop','xdrop','punch','clear'],
  deep:['save','clear','drive','drop'],
  smash:['block','xblock','lift','xlift','drive','float'],
  seam:['block','lift','xlift','drive','float'],
  body:['block','lift','xlift','xblock','float'],
  steep:['block','lift','xlift','float'],
  block:['net','hook','lift','xlift','push'],
  drive:['drive','xdrive','middle','trap','block','lift'],
  flatbody:['drive','block','xblock','lift','xlift'],
  push:['drive','xdrive','block','xblock','lift','xlift'],
  drop:['net','hook','lift','xlift','hold','push']
 }
 const reads={
  serve:'先看接發者站多前，短發和偷後場用同一個準備動作。',
  short:'球在網帶附近。能早碰就回放或推腰，慢一步先挑深。',
  wide:'接發被拉向外側。直線短、對角空，先看發球者往哪裡靠。',
  jam:'先給手肘空間。能在身前接才推，受擠時選短回或挑深。',
  flick:'側身退到球後。站穩可下壓，退慢了就先回深。',
  loose:'球高過網帶。前場短揮撲壓，另一人別跟著衝網。',
  tight:'球貼網且低，先求過網。挑高後立刻分邊。',
  high:'到位能下壓。看對方站距和前排位置，再選方向。',
  deep:'接點落後，先穩住回球。趕不上高點就別硬殺。',
  smash:'在身前接殺。能借力才反抽，低擋成功再跟進。',
  seam:'中路先喊球，沒接的人留出揮拍空間、顧外側。',
  body:'先讓出身側空間，縮短揮拍，失衡就挑高深。',
  steep:'球已到低點。先把球救起，別強行往下壓。',
  block:'短擋低過網帶，前排先到球下，另一人接管後場。',
  drive:'平抽還沒分出高低，兩人先守住左右半場。',
  flatbody:'中間來球先分工。讓出揮拍空間再抽或擋。',
  push:'球已過前排。後面的人向前接，前排守短回。',
  drop:'切球落在前場。提早迎球能回放、勾球或推腰。'
 }
 const starts=[
  ['serve','我方發球'],['return','我方接發'],
  ['tee','接短發 T 點'],['wide','接外角短發'],['jam','接追身短發'],['flick','接偷後場'],['highServe','搶撲高發球'],
  ['smash','接直線殺球'],['seam','守中路殺球'],['body','接追身殺球'],['xsmash','接斜線殺球'],
  ['lift','挑高轉進攻'],['punch','後場受壓'],['drop','接切球上網'],
  ['drive','平抽相持'],['push','對手推兩腰'],['block','對方擋直線'],['xblock','對方擋斜線'],['net','網前回放'],['float','擋高被反撲']
 ]
 const styles=['雙方自選','對手穩守','對手搶攻','對手變線']
 const serveIDs=menu.serve
 const team=i=>i<2?0:2
 const sign=i=>i<2?1:-1
 const depth=(i,d)=>50+sign(i)*d
 const clip=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
 const dist=(a,b)=>Math.hypot((a[0]-b[0])*.061,(a[1]-b[1])*.134)
 const point=(state,i)=>state.pos.slice(2*i,2*i+2)
 const left=(x,hint)=>x===50?hint:x<50?-1:1
 const sideName=x=>x<43?'左':x>57?'右':'中'
 const isRear=k=>['high','deep','flick'].includes(k)
 const isFront=k=>['short','wide','jam','block','drop','tight','loose'].includes(k)
 const attack=k=>['smash','body','seam','steep','drop','tight','short','wide','jam','block'].includes(k)
 function start(key='serve',mirror=false){
  if(!starts.some(([id])=>id===key))throw Error('Unknown opening')
  const serve=key==='serve'||key==='return'||serveIDs.includes(key)
  const actor=key==='serve'?0:2
  const flip=v=>mirror?100-v:v
  const at=(x,d,i)=>[flip(x),depth(i,d)]
  const pos=[]
  function place(i,x,d){pos.splice(2*i,2,...at(x,d,i))}
  let kind,x,d,z
  if(serve){
   kind='serve';x=actor===0?55:45;d=15;z=1.03
   place(0,59,19);place(1,39,32);place(2,41,19);place(3,61,32)
  }else if(['drive','float','block','xblock'].includes(key)){
   kind=key==='drive'?'drive':'smash';x=24;d=19;z=key==='drive'?1.54:1.02
   place(0,key==='drive'?28:26,key==='drive'?22:36)
   place(1,key==='drive'?70:47,key==='drive'?22:11)
   place(2,27,23);place(3,69,23)
  }else if(['net','push','lift'].includes(key)){
   kind='drop';x=24;d=7;z=1.18
   place(0,39,12);place(1,52,33);place(2,28,11);place(3,54,32)
  }else{
   kind='high';x=23;d=36;z=2.78
   place(0,29,23);place(1,70,23);place(2,25,39);place(3,46,11)
  }
  return {kind,who:actor,x:flip(x),y:depth(actor,d),z,pos,count:0,from:null,side:mirror?-1:1,serve}
 }
 function choices(state){return menu[state.kind]}
 function auto(state,style=1){
  const opts=choices(state),old=state.from
  const profiles=[
   [],['tee','net','block','push','smash','drive','lift','clear'],
   ['jam','killLine','push','body','smash','trap','drive','hook','block','lift'],
   ['wide','xpush','hook','xsmash','xdrive','xblock','xlift','xdrop','kill','save']
  ]
  // Read the open lane and the previous shot; never invent a winner or random score.
  let ranking=profiles[style]||profiles[1]
  const front=point(state,team(state.who)^2),rear=point(state,(team(state.who)^2)+1)
  const nearest=Math.abs(front[1]-50)<Math.abs(rear[1]-50)?front:rear
  if(style===1&&state.kind==='tight')ranking=['lift','net']
  if(style===1&&state.kind==='flick')ranking=['clear']
  if(style===1&&old==='smash'&&Math.abs(nearest[0]-state.x)<15)ranking=['xlift']
  if(style===2&&state.kind==='high'&&Math.abs(front[0]-rear[0])>43)ranking=['seam','body']
  if(style===2&&state.kind==='tight')ranking=['net']
  if(style===3&&state.kind==='high'&&old==='xlift')ranking=['xdrop']
  if(style===3&&state.kind==='push')ranking=['xdrive']
  return ranking.find(id=>opts.includes(id))||opts[0]
 }
 // Keep player identity while moving between a front-back and side-by-side pair.
 // A forced receiver is used only at service. Choose the nearer, unobstructed pair
 // of paths for other balls, giving the back player priority on a deep push.
 function assign(state,base,target,other,forced,kind){
  const score=i=>{
   const a=point(state,i),b=point(state,i^1)
   const va=[a[0]-b[0],a[1]-b[1]],vb=[target[0]-other[0],target[1]-other[1]]
   const opposed=va[0]*vb[0]*.061**2+va[1]*vb[1]*.134**2<0
   const through=kind==='push'&&Math.abs(a[1]-50)<16&&Math.abs(b[1]-50)>24
   return dist(a,target)*1.5+dist(b,other)+(opposed?3:0)+(through?5:0)
  }
  return forced!==null?forced:score(base)<=score(base+1)?base:base+1
 }
 function step(a,id){
  if(!choices(a).includes(id))throw Error('Shot unavailable: '+a.kind+' / '+id)
  const [label,kind,lane,d,z,rise,lesson,reason]=S[id],us=team(a.who),them=us^2
  const direction=left(a.x,a.side)
  const near=Math.abs(a.x-50)>20
  const x=({tee:50-direction*5,wide:50-direction*36,jam:50-direction*14,flick:50-direction*28,
   seam:50+direction*2,body:50+direction*18,
   line:50+direction*(near?28:20),cross:50-direction*30})[lane]
  const side=left(x,direction),rx=50+side*Math.min(29,Math.abs(x-50)*.87)
  const layout=a.pos.slice(),jobs=[],shapes=[]
  function set(i,p,role){layout[2*i]=p[0];layout[2*i+1]=p[1];jobs[i]=role}
  function here(base,x,d){return [x,depth(base,d)]}
  function pair(base,t,o,one,two,forced=null,k=''){
   const i=assign(a,base,t,o,forced,k)
   set(i,t,one);set(i^1,o,two);return i
  }
  const toNet=isFront(kind),toRear=isRear(kind),serve=a.kind==='serve'
  const xReceiver=kind==='seam'||kind==='flatbody'&&lane==='seam'?50+side*9:rx
  const receive=here(them,xReceiver,Math.min(d+(toRear?3.5:4),42))
  const cover=toNet?here(them,50+side*2,32):toRear?here(them,50+side*4,12):
   kind==='push'&&serve===false&&Math.min(...[them,them+1].map(i=>Math.abs(a.pos[2*i+1]-50)))<16?
    here(them,50-side*7,11):here(them,50-side*20,23)
  const coverDepth=Math.abs(cover[1]-50),facing=coverDepth>28?'後場':coverDepth<16?'網前':sideName(cover[0])+'半場'
  const who=pair(them,receive,cover,'接'+sideName(x)+(toNet?'前':toRear?'後':sideName(x)==='中'?'路':'側'),'補'+facing,serve?them:null,kind)
  shapes[them]=coverDepth===23?(['drive','flatbody'].includes(kind)?'左右平抽':'左右防守'):toNet?'前後接應':toRear?'前後進攻':'前後接應'
  // The hitter and their partner recover while the shuttle is in flight.
  if(attack(kind)||kind==='push'){
   const backHand=Math.abs(a.y-50)>26
   const front=backHand?a.who^1:a.who
   const f=here(us,50+side*(lane==='seam'?0:near?12:8),11),r=here(us,50+direction*7,33)
   const keep=serve||isFront(a.kind)||isRear(a.kind)
   pair(us,f,r,'守'+sideName(f[0])+'前','補中後場',keep?front:null)
   shapes[us]=kind==='block'||kind==='tight'?'跟進轉攻':'前後進攻'
  }else{
   const shift=side*(lane==='seam'?0:5),back=toRear||kind==='loose'
   pair(us,here(us,28+shift,back?24:21),here(us,72+shift,back?24:21),
    '守左半場','守右半場')
   shapes[us]=back?'並排轉守':'左右平抽'
  }
  const b={kind,who,x,y:depth(them,d),z,pos:layout,count:a.count+1,from:id,side,serve:a.serve}
  const net=(50-a.y)/(b.y-a.y),bump=Math.max(rise,(1.58-(a.z+(b.z-a.z)*net))/(4*net*(1-net)))
  const at=u=>({x:a.x+(x-a.x)*u,y:a.y+(b.y-a.y)*u,z:a.z+(z-a.z)*u+4*bump*u*(1-u)})
  // Smoothstep keeps positions identical when pausing and branching at a contact.
  const travel=Math.max(...names.map((_,i)=>dist(point(a,i),point(b,i))))
  const duration=Math.round(Math.max(bump>1?2180:toNet?1560:1270,travel*440))
  // On crossing shots, the non-hitter moves off the flight line before recovering.
  // A smooth lateral step keeps both keyframes unchanged. High lifts can pass overhead.
  const offsets=[0,0,0,0],path=ms=>{
   const t=clip(ms/duration,0,1),k=t*t*(3-2*t),w=16*t*t*(1-t)*(1-t)
   return a.pos.map((v,i)=>v+(b.pos[i]-v)*k+(i%2?0:w*offsets[i/2]))
  }
  const travelAt=t=>t+t*(1-t)*(bump>1?.3:.2)
  for(const i of [a.who^1,b.who^1]){
   function safe(offset){
    offsets[i]=offset
    for(let j=1;j<41;j++){
     const t=j/41,p=path(duration*t),px=p[i*2],py=p[i*2+1],ball=at(travelAt(t))
     if(px<8||px>92)return false
     if(ball.z<2.35&&dist([px,py],[ball.x,ball.y])<.66)return false
     if(offset&&dist([px,py],p.slice((i^1)*2,(i^1)*2+2))<1.17)return false
    }
    return true
   }
   if(!safe(0)){
    for(let amount=2;amount<=24;amount+=2){
     if(safe(amount)||safe(-amount))break
     offsets[i]=0
    }
   }
  }
  return {a,b,id,index:b.count,label,lesson,reason,jobs,shapes,net,bump,at,path,travelAt,duration}
 }
 function sample(shot,t){
  const ms=shot.duration*t,u=shot.travelAt(t)
  return {shot,ms,u,ball:shot.at(u),pos:shot.path(ms),path:shot.path,opacity:1,
   roles:shot.jobs,live:true,ready:t===1,delta:Math.min(ms,shot.duration-ms)}
 }
 function waiting(a){
  const shot={a,b:a,label:'',at:()=>a}
  return {shot,pos:a.pos,path:()=>a.pos,ball:a,u:0,ms:0,opacity:1,roles:[],live:true,ready:true,idle:true,delta:0}
 }
 return {S,names,menu,styles,starts,reads,start,choices,step,auto,point,dist,team,sign,sideName,sample,waiting}
})()
if(typeof module!=='undefined')module.exports=RallyEngine
