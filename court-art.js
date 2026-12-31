// Plan view uses metric court proportions. The height strip shares the same flight parameter.
const CourtArt=(()=>{
 const labels=['我','搭','甲','乙']
 const palette=['#8726dc','#0967cf','#c8394d','#bd354b']
 function draw(canvas,state,{dark=false,bones=true,guides=true,view='lesson'}={}){
  const {pos,shot,ball,ms,u,roles,opacity,path}=state
  const {a,b}=shot,detail=view!=='lesson',half=view==='us'||view==='them'
  const c=canvas.getContext('2d')
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height)
  c.save()
  c.scale(canvas.width/400,canvas.height/400);c.lineCap=c.lineJoin='round'
  const ink=dark?'#fcf7ff':'#271942',muted=dark?'#d8c8ee':'#695b7f',accent=dark?'#e0b1ff':'#7428bf'
  const paper=dark?'#211937ef':'#fffcffeb',edge=dark?'#59446f':'#e1d6f1',gold='#ffdb54',mint='#7cfff0',peach='#ffd4bf'
  const sideGold=dark?'#ffd477':'#b85908'
  const font='"PingFang TC","Heiti TC","Microsoft JhengHei",system-ui,sans-serif'
  function text(str,x,y,size,color=ink,weight=660,align='center'){
   c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=color;c.fillText(str,x,y+.4)
  }
  function finish(fill,stroke,w){
   if(fill){c.fillStyle=fill;c.fill()}
   if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke()}
  }
  function box(x,y,w,h,r,fill,stroke,sw=.9){
   c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r)
   c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();finish(fill,stroke,sw)
  }
  function line(pts,color,w=1,dash=[]){
   c.beginPath();pts.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
   c.setLineDash(dash);finish(null,color,w);c.setLineDash([])
  }
  function disc(x,y,r,fill,edge,sw=1){
   c.beginPath();c.arc(x,y,r,0,2*Math.PI);finish(fill,edge,sw)
  }
  function marker(i,x,y,r){
   disc(x,y+1.6,r+.55,'#10062940')
   disc(x,y,r,palette[i],'#fff',1.45)
   text(labels[i],x,y,r*1.16,'white',800)
  }
  function arrow(x,y,angle,color,r=4){
   c.save();c.translate(x,y);c.rotate(angle)
   c.beginPath();c.moveTo(1,0);c.lineTo(-r*1.5,-r);c.lineTo(-r,0);c.lineTo(-r*1.5,r);c.closePath()
   finish(color,null);c.restore()
  }
  if(detail){
   box(0,0,400,400,15,dark?'#151329':'#ebe4fc')
   // Keep the court isotropic even when the full-court canvas is a tall rectangle.
   const scale=half?2.18:1.17
   c.translate(200,200)
   c.scale(scale*canvas.height/canvas.width,scale)
   c.translate(-200,view==='us'?-291:view==='them'?-137:-214)
  }
  const X=x=>130+1.4*x,Y=y=>60.25+3.075*y,netY=Y(50)
  const project=(p,i)=>[X(p[2*i]),Y(p[2*i+1])]
  const floor=c.createLinearGradient(0,51,0,377)
  floor.addColorStop(0,dark?'#103b47':'#15595f');floor.addColorStop(.51,dark?'#106068':'#25847d')
  floor.addColorStop(1,dark?'#113d4f':'#176069')
  c.save();c.shadowBlur=9;c.shadowColor='#17102c35';c.shadowOffsetY=3
  box(119,50,162,328,12,floor,dark?'#45888d':'#ffffff',1.2)
  c.restore()
  if(guides){
   // Highlight the receiver's service box only during the opening serve.
   if(shot.label.includes('發')&&(!state.live||a.kind==='serve')){
    c.fillStyle='#fff3a436'
    const left=b.x<50
    c.fillRect(left?130:200,b.y<50?Y(5.67):Y(64.7),70,29.63*3.075)
   }
  }
  const grid=dark?'#c3f5efb8':'#e1fffae3'
  for(const y of [0,5.67,35.3,64.7,94.33,100])line([[X(0),Y(y)],[X(100),Y(y)]],grid,1.08)
  for(const x of [0,7.54,92.46,100])line([[X(x),Y(0)],[X(x),Y(100)]],grid,1.08)
  for(const [y1,y2] of [[0,35.3],[64.7,100]])line([[200,Y(y1)],[200,Y(y2)]],grid,1.08)
  line([[124,netY+2],[276,netY+2]],'#00243677',4)
  line([[124,netY],[276,netY]],'#f3fffa',2.8)
  for(const x of [124,276])disc(x,netY,2.6,'#edffff','#163d4a',.85)
  c.save();c.globalAlpha=opacity
  const start=[X(a.x),Y(a.y)],end=[X(b.x),Y(b.y)],here=[X(ball.x),Y(ball.y)]
  const theta=Math.atan2(end[1]-start[1],end[0]-start[0])
  if(bones){
   // Past paths taper to each player's current position. Dashes point to the next move.
   const track=Array.from({length:17},(_,i)=>path(ms+(i-8)*149))
   for(let i=0;i<4;i++){
    const pts=track.map(p=>project(p,i)),color=i<2?mint:peach
    const distance=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
    if(distance(pts[0],pts[8])>12){
     disc(...pts[0],3.4,'#173e52',color,1.25)
     line(pts.slice(0,9),'#00273f88',3.9);line(pts.slice(0,9),color,2.25,[1,4])
    }
    if(distance(pts[8],pts[16])>13){
     line(pts.slice(8),'#103947aa',4);line(pts.slice(8),color,2.3,[4,3.3])
     const from=pts.slice(8).reverse().find(pt=>distance(pt,pts[16])>4)
     arrow(...pts[16],Math.atan2(pts[16][1]-from[1],pts[16][0]-from[0]),color,4)
    }
   }
  }
  if(guides&&!state.idle){
   line([start,end],'#48371477',3.8)
   line([start,end],'#ffe786a8',1.8)
   line([start,here],gold,2.4)
   const ahead=Math.min(.78,Math.max(.28,u+.17))
   const tip=shot.at(ahead)
   arrow(X(tip.x),Y(tip.y),theta,gold,4.1)
   disc(...end,5.5,'#ffcb2e55',gold,1.35)
  }
  const active=state.ready?b.who:a.who
  for(let i=0;i<4;i++){
   const [x,y]=project(pos,i)
   if(guides&&i===active)disc(x,y,13.2,'#facc4766',gold,1.55)
   marker(i,x,y,10.3)
  }
  // Cork, skirt and feathers. Do not move the plan-view cork for the height effect.
  const delta=state.delta??Math.min(Math.abs(ms-a.ms),Math.abs(ms-b.ms))
  if(delta<245&&!state.ready){
   c.save();c.globalAlpha*=1-delta/245
   disc(...here,6+delta*.055,null,'#fff49c',2);c.restore()
  }
  if(state.ready){
   // Keep the receiver's letter visible at the decision point.
   disc(...here,3.6,gold,'#795118',1)
  }else{
   c.save();c.translate(...here);c.rotate(theta)
   const grow=1+Math.min(.27,ball.z*.055)
   c.scale(grow,grow)
   c.beginPath();c.moveTo(-2.2,-1.75);c.lineTo(-8.5,-3.6);c.lineTo(-8.5,3.6);c.lineTo(-2.2,1.75);c.closePath()
   finish('#fffef2','#673f12',.72)
   line([[-3,0],[-8.3,0]],'#d39432',.8)
   disc(0,0,3.85,'#ffdc35','#693405',.95);disc(.35,-.95,1.32,'#ffffdf')
   c.restore()
  }
  c.restore()
  if(!detail){
   const shotX=340
   if(guides){
    const team=(first,y,caption)=>{
     box(8,y,102,99,14,paper,edge)
     text(caption,59,y+18,12.5,muted)
     for(let j=0;j<2;j++){
      const i=first+j,cy=y+45+30*j
      marker(i,26,cy,10)
      const task=i<2?roles[i]:i===a.who?'出拍':i===b.who?'準備接':pos[i*2+1]>34?'顧網前':pos[i*2+1]<21?'守後場':'補中場'
      text(task,71,cy,Math.min(13,61/task.length),ink,680)
     }
    }
    team(2,83,'對方');team(0,245,'我方分工')
    line([[74,214],[115,214]],muted,.9)
    text('球網',52,214,13,muted)
    box(290,83,102,133,14,paper,edge)
    text(shot.label,shotX,104,14.6,ink,750)
    text(labels[a.who]+'  →  '+labels[b.who],shotX,128,13.5,accent,720)
    // Side view, from sender (left) to receiver (right), including off-centre crossings.
    const sx=v=>302+76*v,sy=z=>187-9.2*z
    line([[301,188],[380,188]],edge,1.6)
    line([[sx(shot.net),188],[sx(shot.net),sy(1.55)]],muted,1.45)
    line([[sx(shot.net)-2,sy(1.55)],[sx(shot.net)+2,sy(1.55)]],muted,1.45)
    const arc=Array.from({length:33},(_,j)=>[sx(j/32),sy(shot.at(j/32).z)])
    line(arc,sideGold,1.65)
    disc(sx(u),sy(ball.z),3.7,gold,sideGold,1.05)
    text('高度示意',shotX,201,11.6,muted,560)
    box(290,245,102,99,14,paper,edge)
    for(const [j,txt] of ['出拍','球路','跑位'].entries())text(txt,358,265+29*j,12.8)
    disc(316,265,7,'#523977',dark?gold:'#ec9c0c',2)
    line([[305,294],[325,294]],sideGold,2.4);arrow(327,294,0,sideGold,3.5)
    const teal=dark?mint:'#10786f'
    line([[305,323],[325,323]],teal,2.3,[3,3.5]);arrow(327,323,0,teal,3.4)
   }else{
    text('對方',62,134,15,muted);text('我方',62,294,15,muted)
   }
   if(state.swap)box(111,190,178,45,13,paper,edge)
   if(state.swap)text('下一回合 · 交換站位',200,213,15,accent,760)
  }else if(state.swap){
   const y=view==='us'?290:view==='them'?137:214
   box(126,y-16,148,32,10,paper,edge);text('下一回合 · 換邊',200,y,13.5,ink,740)
  }
  c.restore()
 }
 return {draw}
})()
if(typeof module!=='undefined')module.exports=CourtArt
