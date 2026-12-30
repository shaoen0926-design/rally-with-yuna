// The illustrated four-step player and continuous timeline share cues, controls and voice.
window.YPlayer=(()=>{
 const {catalog,marks,clamp}=YMotion,stage=$('#stage'),canvas=$('#motionCanvas')
 let lesson=null,continuous=true,position=.6,fresh=true,raf=0,last=null,detail='grip'
 const modes=['持拍手','上半身','步法'],views=['grip','upper','feet']
 function configure(){
  const next=root.dataset.page==='smash'?catalog[current.id]:null
  if(lesson!==next){position=marks[step];fresh=!hasStarted||step===2;lesson=next}
  const active=!!lesson&&continuous
  stage.classList.toggle('inMotion',active)
  $('#figure').hidden=active
  canvas.hidden=!active
  if(!active)$('#motionFocus').hidden=true
  $('#motionBar').hidden=!lesson
  $('#motionBar').classList.toggle('isStill',!active)
  press('#animated',active);press('#stills',!active)
  $('#pos').setAttribute('aria-label',active?'放大連續動作，查看持拍、上半身與步法':'放大分步細節')
  if(lesson)stage.setAttribute('aria-label',current.title+(active?'連續動畫':'四步示範'))
  playUI()
 }
 function switchMode(value){
  if(continuous===value)return
  stop();continuous=value;configure()
  if(continuous){position=marks[step];fresh=step===2}
  figure()
 }
 $('#animated').onclick=()=>switchMode(true)
 $('#stills').onclick=()=>switchMode(false)
 function focus(){
  const t=position,f=lesson.family
  if(f==='grip')return t<.26?'手指放鬆':t<.51?'虎口成 V':t<.75?'拇指抵寬面':'回到鬆握'
  if(f==='feet')return t<.26?'墊步落地':t<.51?'右腳上步':t<.72?'膝與腳尖同向':'右腳推回'
  if(f==='serve')return t<.26?'雙腳站穩':t<.5?'放鬆握拍':t<.56?'鬆開羽毛':t<.66?'拇指推送':'收拍準備'
  if(t<.25)return lesson.guard?'降低重心':f==='high'?'側身蓄力':'屈膝準備'
  if(t<.375)return f==='high'?'轉髖帶肩':f==='net'?'蹬地上步':lesson.guard?'屈膝讓位':'肩膀放鬆'
  if(t<.48)return f==='high'?'右肘帶動':'手肘留空間'
  if(t<.555)return f==='high'?'前臂加速':'放鬆握把'
  if(t<.686)return t<.594?'迎球':t<=.61?'觸球點':'順勢送拍'
  if(t<.80)return '放鬆收拍'
  return '重心回穩'
 }
 function progress(el){
  el.value=Math.round(position*1000)
  el.style.setProperty('--filled',(position*100)+'%')
  el.setAttribute('aria-valuetext',frames[step].name+'，'+Math.round(position*100)+'%')
 }
 function paint(){
  if(!lesson||!continuous)return
  const dark=document.documentElement.dataset.theme==='dark',options={bones,guides,dark}
  YunaArt.draw(canvas,lesson.id,position,options)
  const label=focus(),badge=$('#motionFocus')
  badge.hidden=!guides
  if(badge.textContent!==label)badge.textContent=label
  progress($('#motionSeek'))
  const elapsed=(lesson.duration*position/1000).toFixed(1)+'s'
  if($('#motionTime').value!==elapsed)$('#motionTime').value=elapsed
  if(panel.open&&$('#detailCanvas')){
   YunaArt.draw($('#detailCanvas'),lesson.id,position,{bones:detail!=='grip'&&bones,guides:false,dark,zoom:detail})
   progress($('#detailRange'))
   $('#detailCue').textContent=frames[step].name+' · '+label
  }
 }
 function refresh(){
  const f=frames[step]
  $('#pos').innerHTML='<strong>'+format(step+1)+'</strong> / 04'
  $('#cue').textContent=f.cue
  canvas.setAttribute('aria-label',current.title+'，右手持拍。'+f.name+'。'+f.cue)
  $$('.steps button').forEach((e,i)=>{
   e.classList.toggle('done',i<step)
   if(step===i)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current')
  })
  $('.steps').style.setProperty('--progress',step/3*100+'%')
  paint()
 }
 function seek(value){
  position=clamp(value);hasStarted=true;fresh=false
  const i=position<.29?0:position<.53?1:position<.715?2:3
  if(i!==step){step=i;refresh()}else paint()
 }
 function pause(){cancelAnimationFrame(raf);last=null}
 function advance(now){
  if(!playing||!continuous||!lesson)return
  const dt=last===null?0:Math.min(now-last,90)
  last=now
  let next=position+rate*dt/lesson.duration
  if(next>=1){
   if(!repeat){seek(1);stop();return}
   next%=1
  }
  seek(next)
  raf=requestAnimationFrame(advance)
 }
 function start(){
  pause()
  if(fresh||position>=1)seek(0)
  raf=requestAnimationFrame(advance)
 }
 const bind=el=>{
  el.addEventListener('pointerdown',stop)
  el.oninput=()=>{stop();seek(Number(el.value)/1000)}
 }
 bind($('#motionSeek'))
 function zoom(){
  detail=lesson.family==='feet'?'feet':lesson.family==='high'?'upper':'grip'
  show(current.title+' · 動作近看','<div class="detailModes">'+modes.map((m,i)=>'<button data-zoom="'+views[i]+'">'+m+'</button>').join('')+'</div><canvas id="detailCanvas" role="img" aria-label="放大連續動作" width="960" height="960"></canvas><div class="detailLine"><button id="microBack" aria-label="往前微調">−</button><input id="detailRange" type="range" min="0" max="1000" step="1" aria-label="拖曳細看動作"><button id="microNext" aria-label="往後微調">＋</button></div><center id="detailCue"></center><p>拖曳看銜接，按 − 或 ＋ 微調時間。動畫採右手持拍的教學節奏，實際動作可對照真人教學。</p>')
  const select=view=>{
   detail=view
   $$('#content [data-zoom]').forEach(e=>e.setAttribute('aria-pressed',e.dataset.zoom===view))
   paint()
  }
  $$('#content [data-zoom]').forEach(e=>e.onclick=()=>select(e.dataset.zoom))
  bind($('#detailRange'))
  $('#microBack').onclick=()=>seek(position-.005)
  $('#microNext').onclick=()=>seek(position+.005)
  select(detail)
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing&&lesson)stop()})
 configure()
 if(lesson)refresh()
 return {configure,refresh,paint,pause,start,zoom,snap(){if(lesson){position=marks[step];fresh=false}},rewind(){if(lesson&&continuous)seek(0)},get active(){return !!lesson&&continuous},get position(){return position}}
})()
