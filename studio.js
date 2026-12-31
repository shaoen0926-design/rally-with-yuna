// Interactive studies reuse the exact match and body timelines in the lesson player.
function dark78(){return document.documentElement.dataset.theme==='dark'}
function studio78(){
 view('多拍組合與進階學習',
 '<div class="hero78"><small>RALLY  /  PLAYBOOK</small><h3>看清下一拍</h3>從發接發前五拍開始。<br>自己選球，觀察搭檔如何補位。'+button('多拍組合 · 每拍自己選','combo')+'</div>'+
 '<div class="taskGrid">'+tile('matrix','guide','球種對應','來球與回法')+tile('clutch','play','局末挑戰','比分與選擇')+tile('feet','time','步法教室','腳印與重心')+tile('compare','bone','動作對照','同步與延遲')+tile('oppo','people','對手分析','找進攻方式')+tile('mate','people','搭檔分析','安排分工')+tile('radar','fav','能力雷達','六項自評')+tile('quiz','guide','戰術測驗','120 題')+'</div>'+
 button('新課程 · 18 堂技巧與 24 堂雙打','catalog'),
 {combo:()=>rallyLab(),matrix:matrix78,clutch:()=>clutch78(),feet:()=>feet78(),compare:()=>compare78(),oppo:()=>analysis78(),mate:()=>analysis78(1),radar:radar78,quiz:quizHub,catalog:()=>catalog('新課程')})
}
function transport78(){
 return '<div class="controls78"><button data-action="prev78" aria-label="前一步">−</button><button data-action="play78">播放</button><button data-action="next78" aria-label="下一步">＋</button><button data-action="rate78">1×</button></div><input type="range" id="slider78" min="0" max="1000" step="1" aria-label="控制播放進度">'
}
function player78(duration,marks,draw,start=0,until=1,done=()=>{}){
 let position=start,speed=1,playing=false,prev=0,raf=0
 const slider=$('#slider78'),get=k=>$('[data-action="'+k+'78"]'),play=get('play')
 function seek(t){
  position=YMotion.clamp(t,0,until)
  slider.value=String(Math.round(1000*position/until))
  draw(position)
 }
 function stop78(){cancelAnimationFrame(raf);playing=false;prev=0;play.textContent=position>=until?'重播':'播放'}
 function advance(now){
  if(!playing||!panel.open||!slider.isConnected)return
  seek(position+(prev?Math.min(85,now-prev)*speed/duration:0));prev=now
  if(position>=until){stop78();done();return}
  raf=requestAnimationFrame(advance)
 }
 function start78(){
  if(playing)return stop78()
  if(position>=until)seek(0)
  playing=true;play.textContent='暫停';raf=requestAnimationFrame(advance)
 }
 play.onclick=start78
 get('prev').onclick=()=>{stop78();seek(marks.slice().reverse().find(v=>v<position-.003)??0)}
 get('next').onclick=()=>{stop78();seek(marks.find(v=>v>position+.003)??until)}
 get('rate').onclick=()=>{speed=speed===1?.5:speed===.5?.25:1;get('rate').textContent=speed+'×'}
 slider.oninput=()=>{stop78();seek(+slider.value/1000*until)}
 function hide(){if(document.hidden)stop78()}
 document.addEventListener('visibilitychange',hide)
 dispose=()=>{stop78();document.removeEventListener('visibilitychange',hide)}
 seek(start);stop78()
 return start78
}
function combo78(group=0,branch=-1,auto=false){
 const groups=Object.keys(Exchanges.branches),ids=Exchanges.branches[groups[group]]
 const situations=[
 ['我方短發後，對方如何接？','回放','推兩腰','挑高'],
 ['對手挑左後場，你怎麼攻？','殺直線','殺斜線','切前場'],
 ['左側接殺，這一拍怎麼守？','擋直線','擋斜線','挑高深'],
 ['接到偷發，後退到位了嗎？','點壓直線','回深轉守','切直線'],
  ['接到短發，前場怎麼打？','回放','推右腰','挑右後'],
  ['對方挑高，先試哪個空檔？','殺身側','殺中縫','壓反手']
 ]
 const notes=[
 ['短回接短，前排先迎。搭檔等對方挑高，再接右後場。','球已過身就讓，搭檔接左腰。發球者向左守短擋。','球被挑高後由後排下壓，前排跟進攻方向移動。'],
 ['前場能守直線時，讓搭檔攔截短擋。','對角有空才打。搭檔要跟向另一側，後排收中。','守者退深時拉他向前，前排先守直線回放。'],
 ['回擋夠低才跟進。搭檔看到你上網就接後場。','身前有空間才變線。搭檔先守直線，再依挑高退後。','接點低就先求高深，並排重新準備。下一拍再找短擋。'],
 ['站穩可下壓，搭檔往前截直線。','退得慢或平衡不足時先爭時間，兩人退成並排。','到位且守者靠後，可切短再準備連續進攻。'],
  ['球在網帶下且對方離網較遠，放短後守前。搭檔接手挑球。','對手往中線靠，推過他右側，準備截直線平回。','接點偏低就先挑深。退到右邊守直線，搭檔回左側。'],
  ['對手向外伸拍時壓髖側，前場等倉促短回。','兩人站得寬就殺接合部，搭檔在中間等短擋。','這裡甲持左拍、站得靠前，用平高壓他外側反手，前排守直線。']
 ]
 const selected=branch>=0,id=ids[Math.max(0,branch)],program=Doubles.create({id}),contacts=program.rounds[0].contacts
 const decision=contacts[1].ms/program.duration,cut=decision-.004
 const labels=situations[group]
 const linked=classes[id]?id:({takeblock:'return',takepush:'push',takelift:'corners',flickdrop:'receive',flickclear:'transition',netreply:'third',highreply:'opening',shortdrop:'mixdrop'})[id]
 view('多拍組合 · 固定示範',chips('series78',groups,group)+
 '<div class="screen78"><canvas id="rally78" width="850" height="850" role="img" aria-label="四人站位與羽球飛行"></canvas><div id="line78"></div></div>'+
 '<h3 class="ask78">'+labels[0]+'</h3>'+chips('branch78',labels.slice(1),branch,true)+
 transport78()+'<div class="goal">'+(selected?notes[group][branch]:'動畫會在第二拍前停下。選一種球路，或用 ＋、− 逐拍看。')+'</div>'+
 (selected?'<p class="chain78">'+contacts.slice(0,-1).map(c=>Doubles.names[c.who]+'・'+c.label).join(' → ')+'</p>'+button('回到選擇前','reset')+button('對應課程 · '+classes[linked].title,'lesson'):'')+
 button('每拍自己選','free',true)+button('查其他來球的應對方式','matrix'),{free:()=>rallyLab(['serve','lift','smash','flick','tee','lift'][group]),
  reset:()=>combo78(group),matrix:matrix78,lesson:()=>study(linked,'組合',()=>combo78(group,branch))
 },studio78)
 choices('series78',i=>combo78(i))
 choices('branch78',i=>combo78(group,i,true))
 const run=player78(program.duration,contacts.map(c=>c.ms/program.duration),t=>{
  const state=program.sample(t),s=state.shot
  if(!selected)state.roles=['先讀來球','觀察空檔']
  CourtArt.draw($('#rally78'),state,{dark:dark78(),view:'lesson'})
  $('#line78').textContent=!selected&&t>=cut?'停在第 2 拍前 · 選球路':state.ms>=s.b.ms?'回合結束 · 再選一條路線':'第 '+s.index+' 拍　'+Doubles.names[s.a.who]+' → '+Doubles.names[s.b.who]+'　'+s.label
 },selected?cut:0,selected?1:cut)
 if(auto||(!selected&&!matchMedia('(prefers-reduced-motion: reduce)').matches))run()
}
function matrix78(index=0){
 const table=[
 ['短發靠中','浮高撲，貼網搶點回放，晚到先挑深。','pounce push return',4],
 ['短發外角','高點推兩腰，低點回直線；搭檔先顧身後。','wide push third',0],
 ['偷發後場','退到球後才壓。來不及就過渡，提醒搭檔並排。','receive flickplay escape',3],
 ['高遠挑球','站穩看空檔，守者靠後可切前場。','target mixdrop diagonal',1],
 ['平高壓反手','有時間繞頭，晚一步反手轉身，低點先求過人。','round backdrop lateback',5],
 ['快推兩腰','能早碰就截，過肩交後排，前排回收看短球。','intercept third cover',0],
 ['平抽追身','先讓出手肘空間，球在身前才變線。','body switch fast',2],
 ['直線重殺','看前場封哪邊，穩擋或挑深，身前高點才抽。','heavy crossblock counter',2],
 ['殺中路','先喊球再決定擋或挑，另一人先留守外側。','shield middle rescue',2],
 ['切球到網前','靠近網帶可放回；低點受壓挑深再退。','net forelift corners',1],
 ['斜線短擋','離球近的人先迎，搭檔收中後場，不要平行追球。','diagonal rotate cover',1],
 ['對手回放','到得早可勾、推，慢一步以直線小球或挑高解圍。','hook hold backlift',0]
 ]
 const [name,tip,keys,group]=table[index]
 view('球種對應',lead('對方打什麼球？','選來球，看接點、回法與下一拍站位。')+chips('ball78',table.map(r=>r[0]),index)+
 '<div class="card"><b>'+name+'</b><p>'+tip+'</p></div>'+keys.split(' ').map(cardLesson).join('')+button('自己選下一拍','live',true)+button('看示範 · '+Object.keys(Exchanges.branches)[group],'group'),{live:()=>rallyLab(['tee','wide','flick','lift','punch','push','drive','smash','seam','drop','xblock','net'][index],()=>matrix78(index)),group:()=>combo78(group)},studio78)
 choices('ball78',matrix78);$$('#content [data-key]').forEach(b=>b.onclick=()=>study(b.dataset.key.slice(7),'來球',()=>matrix78(index)))
}
function animationSelect78(k,keys=allKeys.filter(id=>!classes[id].board)){
 return '<select id="select78" aria-label="選擇示範課程">'+keys.map(id=>'<option value="'+id+'" '+(id===k?'selected':'')+'>'+classes[id].title+'</option>').join('')+'</select>'
}
function compare78(k=classes[lastLesson].board?'smash':lastLesson,i=2){
 const c=classes[k],s=YMotion.catalog[k],feet=s.family==='feet',grip=s.family==='grip',serve=s.family==='serve'
 const captions=feet?['跟上節奏','慢一步','觀察兩邊的腳落地時間。右圖啟動落後，回位時仍未站穩。']:grip?['提早換握','換握太晚','同一個換拍時間點，右圖拇指還來不及換到位。']:serve?['拍球同步','放球過早','右圖球已經下掉，拍面還沒來到接觸點。']:['準時迎球','出拍太慢','同一顆來球，右圖準備太遲，球已經越過理想接觸點。']
 view('動作對照',animationSelect78(k)+'<div class="duo78">'+captions.slice(0,2).map((x,j)=>'<div><b>'+x+'</b><canvas id="model78'+j+'" width="640" height="640" role="img" aria-label="'+x+'"></canvas></div>').join('')+'</div><div id="label78" class="beat78"></div>'+transport78()+
 '<p>'+captions[2]+'</p><div id="hints78" class="card"></div>'+button('回到這堂課','lesson'),{lesson:()=>{panel.close();if(current.id!==k||root.dataset.page!=='smash')go(k);move(i)}},studio78)
 $('#select78').onchange=e=>compare78(e.target.value)
 player78(s.duration,YMotion.marks,t=>{
  const opts={dark:dark78(),guides:false,bones:false}
  YunaArt.draw($('#model780'),k,t,opts)
  YunaArt.draw($('#model781'),k,t,{...opts,late:true})
  i=t<.29?0:t<.53?1:t<.715?2:3
  const f=c.frames[i],text=k==='smash'?mistakes[i]:[f.name,f.error,f.cue]
  $('#label78').textContent=(t*s.duration/1000).toFixed(2)+' 秒　'+(i+1)+' / 4　'+f.name
  if($('#hints78').dataset.i!==String(i)){
   $('#hints78').dataset.i=i
   $('#hints78').innerHTML='<b class="yes">動作提示</b><p>'+text[2]+'</p><b class="warn">這一步常見錯誤</b><p>'+text[1]+'</p>'
  }
 },YMotion.marks[i])
}
function feet78(id='scissor'){
 const keys=['foot','chasse','scissor','outjump','receive'],c=classes[id],s=YMotion.catalog[id]
 view('步法教室',animationSelect78(id,keys)+'<div class="stepView78"><canvas id="leg78" width="640" height="640"></canvas><svg viewBox="0 0 320 86" aria-label="側視左右腳支撐與重心投影" id="track78"></svg></div><div class="beat78" id="beat78"></div>'+
 transport78()+'<p class="mini">側視圖　紫色右腳、藍色左腳。淡色代表離地，橘點為骨盆中心的垂直投影。</p><div class="goal" id="hint78"></div>'+button('六點步法口令','steps')+button('開啟教學','lesson'),{steps:footSetup,lesson:()=>study(id,'步法',()=>feet78(id))},studio78)
 $('#select78').onchange=e=>feet78(e.target.value)
 const center=x=>122+1.78*x
 player78(s.duration,YMotion.marks,t=>{
  YunaArt.draw($('#leg78'),id,t,{dark:dark78(),guides:false,bones:true})
  const p=YMotion.pose(id,t),i=t<.29?0:t<.53?1:t<.715?2:3
  let line='<path d="M20 43H300" stroke="var(--line)" stroke-width="2"/>',support=[]
  ;[p.ankleR,p.ankleL].forEach(([x,h],j)=>{
   const y=j?23:63,on=h<7.45
   if(on)support.push(j?'左':'右')
   line+='<g transform="translate('+center(x)+' '+y+')" opacity="'+(on?1:.32)+'"><ellipse rx="17" ry="10" fill="'+(j?'#1374cb':'#8439db')+'"/><circle cx="20" r="5" fill="'+(j?'#1374cb':'#8439db')+'"/><text fill="white" y="4" font-size="12" text-anchor="middle">'+(j?'左':'右')+'</text></g>'
  })
  $('#track78').innerHTML=line+'<circle cx="'+center(p.hip[0])+'" cy="43" r="5" fill="var(--ball)"/>'
  $('#beat78').textContent=(i+1)+'　'+c.frames[i].name+'　'+(support.length?support.join('、')+'腳支撐':'騰空')
  $('#hint78').textContent=c.frames[i].cue
 },YMotion.marks[0])
}
function analysis78(mode=0,primary=0,second=0){
 const a=mode?[
  ['還不熟練','先約好中線口令，讓搭檔處理直線，自己靠中。','support'],
  ['後場攻擊強','把高球交給搭檔，自己跟進攻側找短回。','assist'],
  ['偏好網前','我先顧兩個底角，約定來不及時喊換。','fixed'],
  ['左右手輪搭','換邊後重訂中路優先權，避免兩人同時用正手。','mixed']
 ]:[
  ['重殺型','先穩住並排，來得及時把直線擋短。','heavy'],
  ['快抽型','用短引拍卸速，逼他往網前移動。','fast'],
  ['防守穩','拉動前後重心，用點殺和切球改變節奏。','mixdrop'],
  ['守中怕外角','發外角拉開起手範圍，後場準備接快推。','wide'],
  ['反手區較弱','確認持拍手和攔截高度，再試平高球。','backtarget']
 ]
 const b=mode?[
  ['中路搶球','先明講誰先接，另一人收拍。','middle'],
  ['搭檔被盯','先幫忙守中，再找能攔截的回球。','targeted'],
  ['來不及回位','先補最大空隙，回高後重排。','rescue'],
  ['輪轉時卡住','確認喊換後再移動，別同跑一路。','rotate']
 ]:[
  ['搶網積極','先把球推過伸拍範圍，減少浮高短球。','defpush'],
  ['退得很深','同姿切短拉他向前，再找深角。','mixdrop'],
  ['左右站太開','先壓接合部，找中間短擋。','seam'],
  ['常偷發後場','接發預留後撤空間，站穩才壓。','flickplay']
 ]
 const p=a[primary],q=b[second],keys=[...new Set([p[2],q[2]])]
 const issue=problems.findIndex(item=>item.title===classes[p[2]].title)
 view(mode?'搭檔分析':'對手分析',chips('mode78',['對手','搭檔'],mode,true)+'<h3>這一場遇到誰？</h3>'+chips('a78',a.map(x=>x[0]),primary)+'<h3>最常看到的狀況</h3>'+chips('b78',b.map(x=>x[0]),second)+
 '<div class="card"><b>先試三個回合</b><p>'+p[1]+'</p><b>遇到「'+q[0]+'」</b><p>'+q[1]+'</p>記錄能否拿回主動，再決定要不要換打法。</div>'+
 keys.map(cardLesson).join('')+button('依主要特性排課','plan',true)+(mode?button('調整搭檔站位','partner'):''),
 {plan:()=>plan(issue<0?8:issue),partner},studio78)
 choices('mode78',n=>analysis78(n));choices('a78',n=>analysis78(mode,n,second));choices('b78',n=>analysis78(mode,primary,n))
 $$('#content [data-key]').forEach(b=>b.onclick=()=>study(b.dataset.key.slice(7),'分析',()=>analysis78(mode,primary,second)))
}
function radar78(){
 const names=['進攻','防守','網前','步法','戰術','配合']
 const groups=['smash jump target tempo slice reverse punch stick mixdrop seam','defence body counter defpush heavy repeatdef shield escape foreguard','net bnet hook bhook kill spin hold readnet pounce','foot chasse outjump scissor receive round','third opening jam wide backtarget rebuild diagonal','rotate support assist targeted fixed rescue transition middle']
 const history=read('assess',[]),last=history.at(-1)
 const scores=last?last.v.slice():[3,3,3,3,3,3]
 const xy=(i,r)=>[160+Math.sin(i*Math.PI/3)*r,136-Math.cos(i*Math.PI/3)*r]
 const points=v=>v.map((n,i)=>xy(i,18*n).join(',')).join(' ')
 view('能力雷達','<p>依最近實戰自評，1 還在摸索、3 定點能做、5 對抗能穩定運用。'+(!last?'目前是示例值，調整後再儲存。':'紫色是本次，橘色是最近儲存值。')+'</p>'+
 '<svg class="radar78" viewBox="0 0 320 270" role="img" aria-label="羽球能力六軸自評">'+[1,2,3,4,5].map(i=>'<polygon points="'+points(names.map(()=>i))+'" fill="none" stroke="var(--ribbon)"/>').join('')+
 names.map((n,i)=>{const [x,y]=xy(i,115);return '<text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" fill="var(--ink)" font-size="14">'+n+'</text><path d="M160 136L'+xy(i,90).join(' ')+'" stroke="var(--line)"/>'}).join('')+
 (last?'<polygon points="'+points(last.v)+'" fill="none" stroke="var(--ball)" stroke-width="2" stroke-dasharray="4 3"/>':'')+
 '<polygon id="shape78" fill="#a042ff44" stroke="var(--brand)" stroke-width="2.5"/></svg>'+
 names.map((n,i)=>'<label class="axis78">'+n+'<input data-axis="'+i+'" type="range" min="1" max="5" step="1" value="'+scores[i]+'"><b></b><small>跟練 '+groups[i].split(' ').reduce((s,k)=>s+trained(k),0)+' 組</small></label>').join('')+
 button('儲存本次自評','save78',true)+button('從最低分項目開始練','train')+
 '<p class="mini">跟練組數僅統計各項代表課程，不會改寫自評。保留最近 30 次。</p>'+history.slice().reverse().map(x=>'<div class="copy">'+new Date(x.at).toLocaleString('zh-TW')+'<br>'+names.map((n,i)=>n+x.v[i]).join(' · ')+'</div>').join(''),
 {save78:()=>{save('assess',[...history,{at:Date.now(),v:scores}].slice(-30));radar78();toast('自評已儲存')},train:()=>{const i=scores.indexOf(Math.min(...scores));plan([6,1,10,30,50,0][i])}},studio78)
 function update(){ $('#shape78').setAttribute('points',points(scores));$$('.axis78 b').forEach((b,i)=>b.textContent=scores[i]) }
 $$('[data-axis]').forEach((e,i)=>e.oninput=()=>{scores[i]=+e.value;update()})
 update()
}
function clutch78(start=0,state=null){
 const setups=[[18,20,'落後救球'],[20,19,'拿下局點'],[20,20,'平手加分']]
 if(!state){
  view('局末挑戰',lead('你會怎麼處理局點？','這是決策練習。首選得一分，備選重打，失誤丟分。21 分起領先兩分或先到 30 分結束。')+setups.map(([a,b,t],i)=>button(t+'　'+a+' : '+b,'game'+i,!i)).join(''),Object.fromEntries(setups.map(([a,b],i)=>['game'+i,()=>clutch78(i,{a,b,round:0,list:shuffleList(questions.filter(q=>q.decision)),miss:[]})])),studio78)
  return
 }
 const {a,b,round,list,miss}=state,win=Math.max(a,b)===30||Math.max(a,b)>=21&&Math.abs(a-b)>=2
 if(win||round>=30){
  view('挑戰回顧',lead(a+' : '+b+'　'+(win?(a>b?'贏下這局':'這局再試'):'完成 30 拍判斷'),'共練 '+round+' 次決策。'+(miss.length?'以下是可以加練的情境。':'這輪都有把握住首選。'))+[...new Set(miss)].map(cardLesson).join('')+button('重選比分','back',true),{back:()=>clutch78()},studio78)
  $$('#content [data-key]').forEach(e=>e.onclick=()=>study(e.dataset.key.slice(7),'挑戰回顧',()=>clutch78(start,state)))
  return
 }
 const q=list[round]
 view('局末挑戰',metrics([[a,'我方'],[round+1,'決策'],[b,'對手']])+rallyMap(classes[q.k].frames[q.s].coords,false,'右',false)+
 '<h3>'+q.q+'</h3><div id="responses78">'+shuffleList([0,1,2]).map(i=>button(q.opts[i][0],'try'+i)).join('')+'</div>',Object.fromEntries(q.opts.map(([o,why],i)=>['try'+i,()=>{
  if(i)miss.push(q.k)
  state.a+=+(i===0);state.b+=+(i===2);state.round++
  errorsQ[q.id]={...errorsQ[q.id],done:true,wrong:i!==0};save('quiz',errorsQ);coachRefresh()
  $('#responses78').innerHTML='<div class="card"><b>'+['拿下一分','備選，重打','丟掉一分'][i]+'　'+state.a+' : '+state.b+'</b><p>'+why+'</p>首選　'+q.opts[0].join(' · ')+'</div>'+button('繼續','next78',true)
  $('[data-action="next78"]').onclick=()=>clutch78(start,state)
 }])),()=>clutch78())
}

// Court plan supplements the lateral body view, which cannot show left/right placement.
function placement78(k){
 const routes={
  backdrop:[19,86,19,38,'左側反手直線，先過網再下墜。'],
  latefore:[85,91,80,22,'受壓時把直線送過前排再回位。'],
  lateback:[15,91,21,22,'從左側回直線，縮短被攔截的時間。'],
  slice:[79,86,22,39,'本例由右後劈向左前。'],
  reverse:[79,86,76,38,'同樣的預備，反向滑拍送右前。'],
  jump:[72,83,70,27,'右肩前上方擊球，這球下壓直線。'],
  punch:[77,85,75,7,'平高球比一般長球平，仍須越過對方伸拍範圍。'],
  foreguard:[80,71,79,43,'正手側接殺，先擋直線。'],
  counter:[24,69,22,24,'平抽沿直線越過對方前場。'],
  defpush:[25,72,13,27,'控制前衝力，推到前後兩人之間的外側。'],
  hook:[82,55,18,42,'右前勾往左前，觸球太低時先放直線。'],
  bhook:[18,55,82,42,'左前勾往右前，注意對手直線回球。'],
  spin:[78,55,76,46,'拍面短擦球托，球要在網邊下墜。'],
  hold:[75,56,82,23,'先保留放網姿勢，看到對手往前才推後方。'],
  receive:[76,85,76,31,'接到偷發後場後，到位時點壓直線。']
 }
 const r=routes[k]
 if(!r)return ''
 const [x,y,a,b,desc]=r,X=v=>80+v*1.4,Y=v=>8+v*3.08
 return '<div class="card"><b>'+classes[k].title+' · 建議落點</b><div class="place78"><svg viewBox="68 0 164 324" aria-label="上方對手，下方自己。黃圈為目標區。"><rect x="80" y="8" width="140" height="308" fill="#176366" rx="3" stroke="#baf9ee"/><path d="M90 8V316M210 8V316M150 8V116M150 208V316M80 116H220M80 208H220M80 25H220M80 299H220" stroke="#baf9ee"/><path d="M74 162H226" stroke="white" stroke-width="4"/><circle cx="'+X(a)+'" cy="'+Y(b)+'" r="14" fill="#ffce4755" stroke="#ffdd4a" stroke-width="2"/><path d="M'+X(x)+' '+Y(y)+'L'+X(a)+' '+Y(b)+'" stroke="#ffe16d" stroke-width="3" stroke-dasharray="6 4"/><circle cx="'+X(x)+'" cy="'+Y(y)+'" r="8" fill="#8f3cf4" stroke="white" stroke-width="2"/></svg><div><b>我方在下</b><p>'+desc+'</p>紫點為擊球位置，黃圈為目標區。</div></div></div>'
}
