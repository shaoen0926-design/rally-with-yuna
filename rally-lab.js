// Shot-by-shot editor. A cursor always refers to the contact BEFORE the next choice.
// Scrubbing or replay never mutates the route. Only choosing a different shot branches it.
function rallyLab(opening='serve',back=studio78,resume=null){
 const R=RallyEngine,{names,S,starts,styles}=R
 let key=opening,mirror=false,style=0,rate=1,stepped=matchMedia('(prefers-reduced-motion: reduce)').matches
 let initial,shots=[],cursor=0,frame=0,playing=false,raf=0,previous=0,autoTimer=0,playTo=0,chain=false
 const stages=['發球','接發','第三拍','第四拍','第五拍']
 const hints={
  tee:'壓中線',wide:'拉開角度',jam:'擠壓空間',flick:'越過頭頂',highServe:'試看失誤',
  net:'貼網',hook:'調動前排',push:'過前排',xpush:'換邊',lift:'退守',xlift:'調後場',
  smash:'封直線',seam:'搶中間',body:'壓身側',xsmash:'變線',drop:'變速',xdrop:'調前排',
  clear:'爭取時間',punch:'壓後角',block:'跟進',xblock:'避封網',drive:'搶速度',xdrive:'反攻',
  middle:'壓接合部',trap:'逼短回',kill:'搶高點',killLine:'壓邊線',hold:'過網前',save:'先求穩',
  float:'試看失誤'
 }
 const glyph=(d)=>'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>'
 const startIcon=glyph('M7 4L20 12 7 20Z'),pauseIcon=glyph('M8 5V19M16 5V19')
 const scenarios=starts.map(([id,label],i)=>(i===0?'<optgroup label="發接發前五拍">':i===2?'</optgroup><optgroup label="指定發球">':i===7?'</optgroup><optgroup label="球路與攻守轉換">':'')+'<option value="'+id+'">'+label+'</option>').join('')+'</optgroup>'
 view('多拍組合',`<section id="rallyLab" aria-label="逐拍推演">
  <div class="labSetup">
   <select id="rallyStart" aria-label="選起手情境">${scenarios}</select>
   <button id="mirrorCourt" aria-label="左右換邊"></button>
   <select id="opposition" aria-label="對手選球方式">${styles.map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')}</select>
  </div>
  <div id="firstFive" aria-label="回到這一拍重新選球"></div>
  <div class="labCourt">
   <canvas width="510" height="980" id="labBoard" role="img" aria-label="從我方底線觀察四個人的站位"></canvas>
   <div class="labRead">
    <div id="labBeat"></div><strong id="labShot"></strong>
    <div class="labShape" id="labShape"></div>
    <div class="labRoles"><div><b>我</b><span id="myJob"></span></div><div><b>搭</b><span id="mateJob"></span></div></div>
    <div id="labInsight"></div>
    <svg id="labArc" viewBox="0 0 164 39" role="img" aria-label="本拍高度示意，從左往右"><path d="M6 34H158" stroke="var(--line)"/><path id="labNet" stroke="var(--muted)" stroke-width="1.8"/><path id="labPath" fill="none" stroke="var(--brand)" stroke-width="2"/><circle id="labCork" r="3.6" fill="var(--ball)" stroke="var(--paper)"/></svg>
   </div>
  </div>
  <div class="labControls">
   <button id="stepMode" title="切換連續或分步"></button>
   <button id="turnPrev" aria-label="上一拍">${glyph('M5 5V19M19 5L9 12 19 19Z')}</button>
   <button id="turnPlay" aria-label="播放"></button>
   <button id="turnNext" aria-label="下一拍">${glyph('M19 5V19M5 5L15 12 5 19Z')}</button>
   <button id="turnRate" aria-label="切換速度"></button>
  </div>
  <input type="range" id="turnSeek" min="0" max="1000" value="0" step="1" aria-label="拖曳回看每拍">
  <div class="labPrompt"><strong id="turnTitle" aria-live="polite"></strong><button id="autoPick"></button></div>
  <div id="labChoices"></div>
  <div id="situation"></div>
  <div class="labTools">
   <button id="replayLab">整段回放</button><button id="rebranch">改上一拍</button><button id="resetLab">重新開局</button>
  </div>
  <div id="fiveReview"></div>
  <details id="historyLab"><summary>逐拍紀錄與改打</summary><div id="labHistory"></div></details>
  <details><summary>怎麼練？</summary>
   <p>我方在下，金圈標出拍者或下一位接球者。黃線是球路，虛線是跑位。右側曲線從左向右顯示球的相對高度，短豎線代表球網。左右方向以畫面為準，深淺位置和移動速度為教學示意。</p>
   <p>「雙方自選」能指定四人的每一拍。「對手穩守、搶攻、變線」由情境規則選擇對方回球，我方兩人都由你選。若要看看別種回應，點前五拍或紀錄中的任一拍改打。</p>
   <p>連續模式會在需要你選球時停住。分步模式直接顯示每拍結果，按下一拍可採用對手建議。第 5 拍後可接著打。關閉視窗後這段練習會結束。</p>
  </details>
  <div class="labTools"><button id="oldRoutes">18 條示範</button><button id="labMatrix">球種對應</button><button id="labLesson">相關課程</button></div>
 </section>`,{},back)
 const root=$('#rallyLab'),board=$('#labBoard'),slider=$('#turnSeek')
 const state=()=>cursor?shots[cursor-1].b:initial
 const opponent=()=>state().who>=2
 const finished=()=>cursor===shots.length&&frame===0
 const write=(id,text)=>{const el=root.querySelector('#'+id);if(el.textContent!==text)el.textContent=text}
 const enable=(id,value)=>{root.querySelector('#'+id).disabled=!value}
 const capture=()=>({mirror,style,rate,stepped,initial,shots:shots.slice(),cursor})
 const restore=()=>{const saved=capture(),id=key;return ()=>rallyLab(id,back,saved)}
 function controls(){
  const end=finished(),still=frame===0
  const btn=$('#turnPlay')
  btn.innerHTML=playing?pauseIcon:startIcon
  btn.setAttribute('aria-label',playing?'暫停':end?'整段回放':'播放')
  write('stepMode',stepped?'分步':'連續')
  $('#stepMode').setAttribute('aria-pressed',String(stepped))
  $('#stepMode').setAttribute('aria-label',stepped?'分步，切換為連續':'連續，切換為分步')
  write('turnRate',rate+'×')
  enable('turnPlay',shots.length)
  enable('turnPrev',cursor||frame)
  enable('turnNext',!end||style&&opponent())
  enable('rebranch',cursor||frame)
  enable('replayLab',shots.length)
  enable('turnSeek',shots.length)
  enable('labLesson',still?cursor:shots.length)
  $('#labChoices').hidden=playing||!still
  $('#autoPick').hidden=playing||!still
  root.classList.toggle('isRunning',playing)
 }
 function routeBar(){
  const offset=cursor<=5&&(!shots[5]||cursor<5)?0:Math.max(0,cursor-4)
  $('#firstFive').innerHTML=Array.from({length:5},(_,j)=>{
   const i=offset+j,f=shots[i],name=f?f.label:initial.serve&&i<5?stages[i]:'待選'
   const who=f?names[f.a.who]:i===cursor?names[state().who]:''
   return '<button data-turn="'+i+'" '+(i>shots.length?'disabled':'')+(i===cursor?' aria-current="step"':'')+' class="'+(f?'played ':'')+((f?.a.who??state().who)>=2?'away':'')+'"><small>'+format(i+1)+' '+who+'</small><span>'+name+'</span></button>'
  }).join('')
 }
 function paint(){
  const active=playing||frame!==0,shot=active?shots[cursor]:shots[cursor-1]
  const snap=shot?R.sample(shot,active?frame:1):R.waiting(initial)
  CourtArt.draw(board,snap,{dark:dark78(),view:'full'})
  if(shot){
   const {a,b,jobs,shapes,label,index}=shot
   write('labBeat','第 '+index+' 拍　'+names[a.who]+' → '+names[b.who])
   write('labShot',label)
   write('labShape',shapes[0])
   write('myJob',jobs[0]);write('mateJob',jobs[1])
   write('labInsight',(a.who<2?'我方':'對方')+' · '+shot.reason)
   const x=u=>6+u*152,y=v=>34-5.9*v,u=snap.u
   const arc=$('#labArc')
   arc.removeAttribute('hidden')
   if(arc.dataset.pathKey!==index+'-'+shot.id){
    arc.dataset.pathKey=index+'-'+shot.id
    $('#labPath').setAttribute('d',Array.from({length:41},(_,i)=>(i?'L':'M')+x(i/40)+' '+y(shot.at(i/40).z)).join(' '))
    $('#labNet').setAttribute('d','M'+x(shot.net)+' 34V'+y(1.55)+'h-3h6')
   }
   $('#labCork').setAttribute('cx',x(u));$('#labCork').setAttribute('cy',y(snap.ball.z))
  }else{
   $('#labArc').setAttribute('hidden','')
   write('labBeat',initial.serve?'發接發 · 前五拍':'指定來球 · 起始站位')
   write('labShot',initial.serve?(opponent()?'我方接發':'我方發球'):'對手準備出拍')
   write('labShape',initial.serve?'前後準備':'觀察來球')
   write('myJob',initial.serve?(opponent()?'預備接發':'準備發球'):'讀取球路')
   write('mateJob',initial.serve?'守中後場':'留意空檔')
   write('labInsight',initial.serve?(opponent()?'先決定對方怎麼發，接著選我方回球。':'先選發球落點。看接發者怎麼回，再決定第三拍由誰接。'):'選擇對手來球，觀察我方防守。')
  }
  const label=board
  const desc=$('#labBeat').textContent+'，'+$('#labShot').textContent+'。我'+$('#myJob').textContent+'，搭檔'+$('#mateJob').textContent
  if(label.getAttribute('aria-label')!==desc)label.setAttribute('aria-label',desc)
  slider.value=shots.length?String(Math.round((cursor+frame)*1000/shots.length)):'0'
  slider.setAttribute('aria-valuetext','已完成 '+cursor+' 拍，共 '+shots.length+' 拍')
 }
 function review(){
  const list=shots.slice(0,5)
  $('#fiveReview').hidden=shots.length<5
  if(shots.length>=5){
   const changes=list.filter((s,i)=>i&&s.shapes[0]!==list[i-1].shapes[0])
   const last=list[4]
   $('#fiveReview').innerHTML='<b>'+(initial.serve?'前五拍回顧':'前五拍變化')+'</b><div>'+list.map(f=>f.label).join(' → ')+'</div><p>'+
    (changes.length?'我方第 '+changes.map(f=>f.index+' 拍改為'+f.shapes[0]).join('，第 ')+'。':'我方維持'+last.shapes[0]+'。')+
    '下一球由'+names[last.b.who]+'接。</p>'
  }
  $('#historyLab').hidden=!shots.length
  $('#labHistory').innerHTML=shots.map(f=>'<button data-turn="'+(f.index-1)+'"><b>'+format(f.index)+'　'+names[f.a.who]+' · '+f.label+'</b><small>我'+f.jobs[0]+'，搭檔'+f.jobs[1]+'</small><em>改打</em></button>').join('')
 }
 function showChoices(){
  const a=state()
  const busy=playing||frame!==0
  write('turnTitle',busy?(playing?'第 '+(cursor+1)+' 拍 · '+shots[cursor].label:'暫停中 · 續播或回到拍點'):('第 '+(cursor+1)+' 拍 · '+names[a.who]+(a.kind==='serve'?'發球':a.count===1&&a.serve?'接發':'選球')))
  const pick=R.auto(a,style||1)
  write('autoPick',opponent()&&style?'採用 '+S[pick][0]:opponent()?'對手代選':'看建議')
  root.dataset.side=opponent()?'opponent':'home'
  const saved=shots[cursor]
  $('#labChoices').innerHTML=R.choices(a).map(id=>{
   const [name]=S[id]
   return '<button data-stroke="'+id+'" '+(saved?.id===id?'aria-pressed="true"':'')+'><b>'+name+'</b><small>'+hints[id]+'</small></button>'
  }).join('')
  const note=cursor===5?'前五拍完成，可繼續選第六拍。':saved?'選另一球路會從這拍改打。':''
  write('situation',busy?(playing?'播放中可暫停、拖曳或逐拍檢視。':'用上、下一拍回到擊球點，就能改選球路。'):note+R.reads[a.kind])
  controls()
 }
 function sync(){routeBar();paint();showChoices()}
 function halt(){
  cancelAnimationFrame(raf);clearTimeout(autoTimer);playing=false;previous=0
 }
 function jump(i){
  halt();cursor=Math.max(0,Math.min(i,shots.length));frame=0;sync()
 }
 function autoReply(){
  if(!finished()||!opponent()||!style||stepped||cursor===5||document.hidden)return
  autoTimer=setTimeout(()=>{
   if(panel.open&&root.isConnected&&!document.hidden&&finished()&&opponent()&&style&&!stepped)choose(R.auto(state(),style))
  },550)
 }
 function tick(now){
  if(!playing||!root.isConnected||!panel.open)return
  const dt=previous?Math.min(90,now-previous):0
  previous=now
  const shot=shots[cursor]
  frame+=dt*rate/shot.duration
  if(frame>=1){
   cursor++;frame=0
   if(cursor>=playTo){
    halt();sync()
    if(chain)autoReply()
    return
   }
   routeBar();showChoices()
  }
  paint()
  raf=requestAnimationFrame(tick)
 }
 function play(end,allowResponse){
  halt()
  if(cursor>=shots.length||end<=cursor)return
  playTo=end;chain=allowResponse;playing=true
  sync();raf=requestAnimationFrame(tick)
 }
 function choose(id){
  const a=state()
  if(playing||frame||!R.choices(a).includes(id))return
  halt()
  if(shots[cursor]?.id!==id){
   delete $('#labArc').dataset.pathKey
   shots.splice(cursor,shots.length-cursor,R.step(a,id))
   review()
  }
  if(stepped)jump(cursor+1)
  else play(cursor+1,true)
 }
 function reset(){
  halt();initial=R.start(key,mirror);shots=[];cursor=0;frame=0
  $('#historyLab').open=false
  write('mirrorCourt',(mirror?'左':'右')+(initial.serve?'區':'側')+' ⇄')
  review()
  if(key!=='serve'&&key!=='return')choose(key)
  else{sync();autoReply()}
 }
 function branchAt(i){
  jump(i)
  panel.scrollTop=0
 }
 $('#rallyStart').onchange=e=>{key=e.target.value;reset()}
 $('#mirrorCourt').onclick=()=>{mirror=!mirror;reset()}
 $('#opposition').onchange=e=>{
  style=+e.target.value;clearTimeout(autoTimer);showChoices()
  if(!playing)autoReply()
 }
 root.onclick=e=>{
  const btn=e.target.closest('button')
  if(!btn||btn.disabled)return
  if(btn.dataset.turn!==undefined)branchAt(+btn.dataset.turn)
  if(btn.dataset.stroke)choose(btn.dataset.stroke)
 }
 $('#turnRate').onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;write('turnRate',rate+'×')}
 $('#stepMode').onclick=()=>{
  stepped=!stepped
  if(stepped)jump(cursor+Number(!!frame||playing))
  else {showChoices();autoReply()}
 }
 $('#turnPlay').onclick=()=>{
  if(playing){halt();showChoices();paint();return}
  if(finished()){cursor=0;play(shots.length,false)}
  else if(frame&&playTo>cursor)play(playTo,chain)
  else play(stepped?cursor+1:shots.length,false)
 }
 $('#turnPrev').onclick=()=>jump(frame?cursor:cursor-1)
 $('#turnNext').onclick=()=>{if(finished()&&style&&opponent())choose(R.auto(state(),style));else jump(cursor+1)}
 slider.oninput=()=>{
  halt();const t=Number(slider.value)*shots.length/1000
  cursor=stepped?Math.round(t):Math.floor(t);frame=stepped?0:t-cursor
  playTo=shots.length;chain=false;sync()
 }
 $('#autoPick').onclick=()=>{
  const id=R.auto(state(),style||1)
  if(opponent())return choose(id)
  const f=R.step(state(),id)
  write('situation','試試「'+f.label+'」。'+f.reason+' 搭檔'+f.jobs[1]+'。')
  root.querySelector('[data-stroke="'+id+'"]').classList.add('suggested')
 }
 $('#resetLab').onclick=reset
 $('#replayLab').onclick=()=>{cursor=0;frame=0;panel.scrollTop=0;play(shots.length,false)}
 $('#rebranch').onclick=()=>branchAt(frame?cursor:cursor-1)
 $('#labLesson').onclick=()=>{const f=shots[frame?cursor:cursor-1];if(f)study(f.lesson,'逐拍推演',restore())}
 $('#oldRoutes').onclick=()=>combo78()
 $('#labMatrix').onclick=()=>matrix78()
 function pauseHidden(){if(document.hidden){halt();showChoices()}}
 document.addEventListener('visibilitychange',pauseHidden)
 dispose=()=>{halt();document.removeEventListener('visibilitychange',pauseHidden)}
 $('#rallyStart').value=key
 if(resume){
  ;({initial,mirror,style,rate,stepped,shots,cursor}=resume)
  $('#opposition').value=style
  write('mirrorCourt',(mirror?'左':'右')+(initial.serve?'區':'側')+' ⇄')
  review();sync()
 }else reset()
}
