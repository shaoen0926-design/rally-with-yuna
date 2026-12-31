// Local coaching. No free text, video or training history is sent off device.
const problems=[
 ['兩人搶中路','中路 中間 搶球 漏球 沒人接 分工','middle mixed transition','約定短口令|換邊確認正手位置|依挑高或下壓重新分工','試 10 球，記下兩人同揮或都沒接的次數。'],
 ['接殺只會挑高','接殺 防守 擋殺 殺球接不到 回擋 反擊','defence follow cross','先接穩，再收拍|球夠低才跟進|留意空側，選擋或抽','各試 5 球，說出回擋後應跟進或留守的原因。'],
 ['接發常被封','接發 接球被撲 接短球 接小球 被封','return push pounce','觀察發球者拍頭|找兩腰的空間|浮高才撲，接著補位','試兩個落點各 5 球，比較被攔截的次數。'],
 ['平抽來不及','平抽 對抽 換握 反手慢 速度 抽球','switch backdrive foredrive','放鬆手指轉握|反手小幅向前|交替左右，收回身前','做 10 次，記下哪個方向最容易卡住。'],
 ['殺球後有空檔','殺完 殺球後 空檔 補位 殺直線 連殺','smash channel rotate','先控制直線落點|前場盯直線回擋|換位前先喊球','試 6 個回合，每回合指出最難守的空位。'],
 ['網前慢一拍','網前慢 慢一拍 腳步 步法 上網 起動 啟動 撲球','foot readnet kill','先墊步再跨步|讀取對手觸球高度|能下壓才封網','左右各 3 次，檢查跨步後能否回穩。'],
 ['後場變化少','只會殺 後場變化 點殺 長球 切球 高遠球 後場 殺球無力 殺球','clear drop stick','先試深球|同姿改切直線|縮短動作改點殺','長、切、點殺各 3 次，記錄哪一種最容易被猜到。'],
 ['挑球易出界','挑球 出界 挑高不夠深 挑不到 底角','forelift backlift corners','正手控制深度|反手送到後場|直線與對角交替','每側各試 5 球，分別記下短、深、出界。'],
 ['遇到左手搭檔','左手 左撇子 慣用手 左右手','mixed middle rotate','看清持拍手|每次換邊重訂中路|慢走前後輪轉','兩人各說一次換邊前後誰先接中路。'],
 ['反手後場受壓','壓反手 反手後場 反手長球 反拍 後場反手 繞頭 頭頂','backclear round cover','先退到來球後方|比較繞頭和反手的時機|擊球後回到空側','試 5 次，記下是到位晚、擊球短或回位慢。'],
 ['放網被反撲','放網 網前球 掛網 被撲 搓球 網前','net bnet follow','正手控制過網高度|換側輕托|觀察回球再決定是否跟進','左右各 5 次，記下有幾球讓對手直接下壓。'],
 ['平抽時撞位','撞位 撞拍 相撞 平抽輪轉 輪轉 搶拍','flat intercept middle','慢抽時看相鄰站位|高球攔截，低球平回|指定中路口令','試 5 個回合，記下換位前後的失誤。'],
 ['發球太高','發球過高 發球太高 短發 發小球 發球 偷後場 發不過 發太高 發球被撲','short flick third','確認發球站姿和球托|同姿短長交替|立即準備第三拍','短發與偷後場各 5 球，分別數浮高與出界次數。'],
 ['追身球難接','追身 身體 打到我 腰部 身上 貼身','body defence cross','屈膝讓出空間|先擋回網前|身前有空間再抽斜線','10 球當中，有幾球在身前迎到？'],
 ['攻守輪轉不順','攻守 站位 隊形 默契 換位 搭檔 雙打','transition rotate cover','挑高後左右防守|有機會下壓才站前後|看後角受壓時誰要補位','交替練攻防 8 次，留意兩人是否同時往前。']
].map(([title,words,keys,tips,goal])=>({title,words:words.split(' '),keys:keys.split(' '),tips:tips.split('|'),goal}))
extendLearning()
const weekNames=['發接發','中場平抽','防守轉攻','隨機輪搭']
const schedule=[12,2,3,11,13,1,0,8]
const routineNames={daily:'雙打攻防輪轉',clock:'自訂計時',feet:'六點步法'}
const dayKey=ms=>new Date(ms).toLocaleDateString('zh-TW',{month:'numeric',day:'numeric'})
const planName=i=>problems[i]?.title||routineNames[i]

let logbook=read('log',[]),weeks=read('weeks',{}),errorsQ=read('quiz',{}),prefs=read('prefs',{n:2,m:10,voice:false})
let lessonBack=null,dispose=null
function releaseTools(){const f=dispose;dispose=null;if(f)f()}
panel.addEventListener('close',()=>{if(!panel.open)releaseTools()})
function view(title,html,actions={},back=null){
 show(title,html);bindActions(actions);parentPage(back)
}
function chips(key,labels,sel,wide=false){
 return '<div class="chips '+(wide?'wide':'')+'">'+labels.map((x,i)=>'<button data-'+key+'="'+i+'" aria-pressed="'+(i===sel)+'">'+x+'</button>').join('')+'</div>'
}
function choices(key,callback){
 $$('[data-'+key+']').forEach((e,i,els)=>e.onclick=()=>{els.forEach(b=>b.setAttribute('aria-pressed',String(b===e)));callback(i)})
}
const lead=(a,b)=>'<div class="lead"><img src="img/apple-touch-icon.png" alt=""><div><b>'+a+'</b><small>'+b+'</small></div></div>'
const metrics=arr=>'<div class="metrics">'+arr.map(([n,s])=>'<div><strong>'+n+'</strong>'+s+'</div>').join('')+'</div>'
const tile=(id,ico,title,desc)=>'<button data-action="'+id+'">'+icon(ico)+title+'<small>'+desc+'</small></button>'
function appendLog(item){
 logbook.unshift({at:Date.now(),...item});logbook=logbook.slice(0,1500);save('log',logbook);coachRefresh()
}
function recordTime(id,seconds){appendLog({type:'time',id,seconds})}
function trackSet(id,i,yes){
 if(yes)appendLog({type:'set',id,i})
 else{const n=logbook.findIndex(x=>x.type==='set'&&x.id===id&&x.i===i);if(n>=0){logbook.splice(n,1);save('log',logbook)}}
}
function recommend(){
 const recent=logbook.filter(e=>e.type==='match').slice(0,10)
 const score=new Map()
 for(const [j,r] of recent.entries()){
  const a=score.get(r.id)||{count:0,value:0,id:r.id}
  a.count++;a.value+=(10-j)*.1+1+Math.min(r.misses,6)*.14;score.set(r.id,a)
 }
 const top=[...score.values()].sort((a,b)=>b.value-a.value)[0]
 if(top)return {id:top.id,why:'最近 '+recent.length+' 筆回顧有 '+top.count+' 筆提到「'+planName(top.id)+'」。先從最常卡住的球路練起。'}
 const bad=Object.keys(errorsQ).filter(k=>errorsQ[k].wrong).pop()
 if(bad!==undefined)return {id:questions[bad].problem,why:'你在「'+questions[bad].topic+'」有待複習的題目，今天可以把那一拍練熟。'}
 if(mate.hand===1)return {id:8,why:'你設定了左手搭檔。先練換邊後的中路分工。'}
 const next=schedule.findIndex((_,i)=>!weeks[i]?.state)
 return {id:next<0?14:weeks[next]?.id??schedule[next],why:next<0?'四週計畫已完成，換一組攻守輪轉。':'從第 '+(1+Math.floor(next/2))+' 週的「'+weekNames[Math.floor(next/2)]+'」開始，或直接告訴我今天的困擾。'}
}
function coachRefresh(){
 const next=recommend()
 const known=logbook.some(e=>e.type==='match')||Object.values(errorsQ).some(x=>x.wrong)
 $('#homePage .heroCopy h1').textContent=known?planName(next.id):'今天練什麼？'
 $('#homePage .heroCopy h1').style.fontSize=known?'6.1cqw':''
 $('#homePage .kicker').innerHTML='<span>✦</span> '+(known?'Yuna 推薦':'Yuna 排課')
 $('#homePage .stats').innerHTML=icon('time')+prefs.m+' 分鐘 <em></em>'+icon('people')+prefs.n+' 人'
 $('#startDaily').innerHTML=icon('play')+(timer?'繼續計時':'幫我排課')
 const b=$('#resumeLesson')
 b.hidden=!(root.dataset.page==='smash'&&(timer||lessonBack))
 if(!b.hidden){b.textContent=timer?'回到訓練計時':'回到'+lessonBack.label;b.onclick=timer?clockView:lessonBack.fn}
}
function study(k,label,fn){
 lessonBack={label,fn:()=>{lessonBack=null;go('home');fn()}};go(k);move(0);coachRefresh()
}
function practiceHub(){
 if(timer)return clockView()
 lessonBack=null
 view('練習',lead('今天練什麼？',recommend().why)+button('請 Yuna 幫我排課','plan',true)+button('多拍組合與進階學習','studio')+
 '<div class="taskGrid">'+tile('weeks','list','四週練習計畫','每週兩次 · 自訂主題')+tile('quiz','guide','戰術測驗','120 題 · 錯題回練')+tile('feet','time','六點步法','語音與方向口令')+tile('video','play','我的影片對照','逐格看自己的動作')+tile('match','people','賽後回顧','找出下一次重點')+tile('log','fav','訓練日誌','紀錄與備份')+'</div>'+
 row('全部 78 堂','已完成 '+completeCount()+' 堂 · 含 42 堂新課','all')+row('繼續練習 · '+classes[lastLesson].title,'已完成 '+trained(lastLesson)+' / 3 組','recent')+row('雙打攻防輪轉','2 人 · 10 分鐘','daily')+row('訓練計時','自訂時間','timer')+row('搭檔默契卡','慣用手與換邊分工','partner'),
 {studio:studio78,plan:()=>plan(),weeks:weekView,quiz:quizHub,feet:footSetup,video:()=>movie(),match:()=>matchReview(),log:()=>journal()})
 const a={all:()=>catalog(),daily:startDaily,recent:()=>{go(lastLesson);practice()},timer:timerOptions,partner}
 $$('#content [data-key]').forEach(e=>e.onclick=a[e.dataset.key])
}
function profile(){
 view('我的練習室',lead('RALLY with YUNA','右手持拍 · 雙打輪搭')+metrics([[Math.floor(stats.seconds/60),'分鐘'],[completeCount()+'/78','課程'],[saves.size+favourites.size,'收藏']])+
 button('訓練日誌與備份','log',true)+button('賽後回顧','report')+button('四週練習計畫','weeks')+button('我的影片對照','movie')+button('搭檔默契卡','partner')+button('開啟收藏','saved')+button('加入主畫面','install')+
 '<p>只保存在目前裝置的瀏覽器或網頁 App。換手機前請先匯出備份。</p>',
 {log:()=>journal(),report:()=>matchReview(),weeks:weekView,movie:()=>movie(),partner,saved,install:installInfo})
}
function matchWords(text){
 const s=text.trim().toLowerCase().replace(/\s/g,'').replaceAll('殺毬','殺球').replaceAll('搶拍子','搶拍')
 const intent=[/中[路間線].{0,9}(沒人|搶|漏)|搶.{0,4}中/,/接殺.{0,7}(只會|只能|一直|擋不)/,/接發.{0,8}(被|撲|封|慢)|接發球/,/抽.{0,6}(慢|趕不上|來不及)|換握/,/殺.{0,4}(完|後).{0,6}(空|補|漏)/,/網前.{0,6}慢|上網.{0,7}(晚|慢)/,/後場.{0,5}(變化|只有)|只會殺/,/挑.{0,5}(出界|不到|太短|不深)/,/左手|左撇/,/反[手拍].{0,5}(後場|打不遠|長球)|後場.{0,5}反[手拍]|繞頭|頭頂區/,/放網|網前.{0,4}撲/,/撞[拍位]|平抽.{0,4}(撞|搶)/,/發.{0,7}(高|不過|太短|掛網|沒過|下網)|發小球/,/追身|身體|腰腹|貼身|胸口|打到身/,/輪轉|攻守|前後站位/]
 return problems.map((p,i)=>({i,score:[...p.words,p.title].reduce((a,w)=>a+(s.includes(w)?w.length*w.length:0),(intent[i]?.test(s)?28:0)+(i>=15&&p.words.some(w=>s.includes(w))?62:0)+(s===p.title?150:0))})).filter(x=>x.score).sort((a,b)=>b.score-a.score)
}
function plan(id=recommend().id,week=null,why=null){
 if(timer)return clockView()
 const r=recommend(),p=problems[id]
 let n=prefs.n,m=prefs.m
 function chooseTopic(k){plan(k,week,'根據你的選擇，這次專練「'+planName(k)+'」。')}
 view(week===null?'Yuna 幫我排課':'第 '+(Math.floor(week/2)+1)+' 週 · 第 '+(week%2+1)+' 次',
 lead(p.title,why||(r.id===id?r.why:'這次先解決一個問題，三段練習逐步加難。'))+
 '<form id="problemForm"><div class="between"><input id="problemText" class="lineInput" maxlength="90" placeholder="例如 接殺常被打到身體" aria-label="描述你遇到的問題"><button class="tiny" style="flex-shrink:0">配課</button></div></form><div id="matchMsg" class="notice" role="status"></div>'+
 '<button class="subtle" id="chooseProblem">從 60 種球場困擾選擇 ›</button>'+
 '<h3>幾個人一起練？</h3>'+chips('team',['1 人','2 人','4 人'],[1,2,4].indexOf(n),true)+chips('length',['5 分鐘','10 分鐘','20 分鐘'],[5,10,20].indexOf(m),true)+
 button('開始連續練習','start',true)+'<div id="summary"></div><div class="goal" id="measure">'+p.goal+'</div>'+
 '<label class="switchLabel"><input type="checkbox" id="sayPlan" '+(prefs.voice?'checked':'')+'>語音換段與換人提醒</label><p class="mini">依本機關鍵字、最近 10 筆回顧和錯題推薦。每段含看示範與換人時間。請讓畫面保持開啟。</p>',
 {start:()=>startCoach(id,n,m,week)},week===null?practiceHub:weekView)
 on('chooseProblem',()=>pickProblem(id,chooseTopic,()=>plan(id,week,why)))
 $('#problemForm').onsubmit=e=>{
  e.preventDefault()
  const hits=matchWords($('#problemText').value)
  if(!hits.length){$('#matchMsg').textContent='還沒找到相符問題，試試「中路」、「發球」或從清單選擇。';return}
  const k=hits[0].i
  plan(k,week,'依你描述的問題，建議先練「'+planName(k)+'」。如果不符合，可以改選其他情境。')
 }
 function drawPlan(){
  prefs={n,m,voice:$('#sayPlan').checked};save('prefs',prefs);coachRefresh()
  $('#measure').textContent=n===1?'自己練習時，先照示範慢做，再關閉提示。記下最常忘記的一步。':p.goal
  $('#summary').innerHTML=program(id,n,m).map(([title,s,cue,k],i)=>'<button class="runrow" data-demo="'+k+'"><b>'+s/60+' 分鐘</b><span><strong>'+title+'</strong><small>'+cue+'</small></span>'+icon('nextSmall')+'</button>').join('')
  $$('[data-demo]').forEach(e=>e.onclick=()=>study(e.dataset.demo,'排課',()=>plan(id,week,why)))
 }
 choices('team',j=>{n=[1,2,4][j];drawPlan()});choices('length',j=>{m=[5,10,20][j];drawPlan()})
 $('#sayPlan').onchange=drawPlan;drawPlan()
}
function pickProblem(id,cb,back){
 view('今天卡在哪裡？','<p>挑一個最常遇到的狀況，Yuna 會調整三段練習。</p><input type="search" class="lineInput" aria-label="篩選情境" placeholder="搜尋情境，如接殺、搭檔" id="issue78"><div class="pairs">'+problems.map((p,j)=>'<button data-issue="'+j+'" aria-pressed="'+(j===id)+'">'+p.title+'</button>').join('')+'</div>',{},back)
 choices('issue',cb)
 $('#issue78').oninput=e=>$$('[data-issue]').forEach((b,i)=>{const p=problems[i];b.hidden=![p.title,...p.words].join(' ').includes(e.target.value.trim())})
}
function program(id,n,m){
 const p=problems[id],minutes={5:[1,2,2],10:[2,4,4],20:[4,8,8]}[m]
 const dose=m===5?3:m===10?6:10
 const mode={1:['看圖後慢做','停格比對','關提示再做'],2:['輪流示範','輪流餵球或模擬來球','變換來球再判斷'],4:['兩組分別走位','固定球路開局','從這個情境打到得分']}[n]
 return p.keys.map((k,i)=>[classes[k].title,minutes[i]*60,p.tips[i]+'。'+mode[i]+'，每輪 '+dose+(n===4?' 回合':' 次')+'。',k])
}
function speakCue(words){
 if(!('speechSynthesis'in window))return
 speechSynthesis.cancel()
 const u=new SpeechSynthesisUtterance(words);u.lang='zh-TW';u.rate=1.05;speechSynthesis.speak(u)
}
function startCoach(id,n,m,week=null){
 if(timer)return clockView()
 const parts=program(id,n,m),seconds=parts[0][1]
 if(week!==null){weeks[week]={id,state:0};save('weeks',weeks)}
 timer={yuna:true,id,n,m,week,program:parts,index:0,skip:0,end:Date.now()+seconds*1000,left:seconds,voice:prefs.voice,half:false}
 save('timer',timer);coachClock();runTimer();coachRefresh()
 if(timer?.voice)speakCue('開始，'+timer.program[0][0])
}
function cycleCoach(){
 if(!timer?.yuna)return
 const t=timer,part=t.program[t.index],delta=t.end?Math.max(0,Math.ceil((t.end-Date.now())/1000)):t.left
 if(delta<=0&&t.end){
  t.index++;t.half=false;t.manualSwap=false
  if(t.index<t.program.length){
   t.left=t.program[t.index][1];t.end+=t.left*1000;save('timer',t)
   if(t.voice&&t.end>Date.now())speakCue('下一段，'+t.program[t.index][0])
   return cycleCoach()
  }
  const actual=Math.max(0,t.m*60-t.skip),full=t.skip===0
  if(actual>0){stats.seconds+=actual;save('records',stats);recordTime(t.id,actual)}
  if(full&&t.week!==null){weeks[t.week]={state:1,id:t.id};save('weeks',weeks)}
  timer=null;save('timer',null);bindActionsIfDone();coachRefresh()
  if(t.voice)speakCue('練習結束')
  if(panel.open&&$('#remaining'))view('本次練習結束',lead(planName(t.id),'計時 '+formatTime(actual)+(full?' · 三段完成':' · 跳過時間未計入'))+'<p>'+(t.n===1?'回想剛才哪個步驟最容易忘記。':problems[t.id].goal)+'</p>'+button('記下這次狀況','review',true)+button('回練習室','hub'),{review:()=>matchReview(t.id),hub:practiceHub})
  else toast('本次練習結束')
  return
 }
 if(t.n>1&&!t.half&&!t.manualSwap&&delta<=part[1]/2){t.half=true;save('timer',t);if(t.voice)speakCue('交換角色')}
 $('#toPractice span').textContent=formatTime(delta);$('#toPractice').classList.add('countdown')
 if(root.dataset.page==='smash'){const back=$('#resumeLesson');back.textContent='回到計時 · '+part[0]+'　'+formatTime(delta)}
 if(!panel.open||!$('#remaining'))return
 $('#remaining').textContent=formatTime(delta);$('#clockTitle').textContent=(t.index+1)+' / 3　'+part[0]
 $('#clockCue').textContent=part[2]
 $('#phaseRole').textContent=t.n===1?'單人練習':(t.half?'已換人 · 繼續練習':t.manualSwap?'已換回原角色':'前半段 · 中途換人')
 $('#progressBar').style.width=(1-delta/part[1])*100+'%'
 $('[data-action=toggle]').textContent=t.end?'暫停':'繼續'
 $('[data-action=skip]').textContent=t.index===2?'提前收操':'下一段'
}
function coachClock(){
 if(!timer)return practiceHub()
 view(planName(timer.id),'<div class="clockFace"><div id="clockTitle"></div><strong id="remaining"></strong><div class="track"><div id="progressBar"></div></div><p id="clockCue"></p><b id="phaseRole"></b></div>'+button('暫停','toggle',true)+button('看本段示範','demo')+'<div class="pairs">'+(timer.n>1?'<button data-action="swap">提早換人</button>':'')+'<button data-action="skip">下一段</button></div>'+button('結束這次練習','end')+'<p>離開視窗仍會計時。可透過「練習」或教學頁的計時按鈕回來。</p>',{
 toggle:()=>{cycleCoach();if(!timer)return
 if(timer.end){timer.left=Math.ceil((timer.end-Date.now())/1000);timer.end=null}else timer.end=Date.now()+timer.left*1000
 save('timer',timer);cycleCoach()},
 demo:()=>{lessonBack=null;go(timer.program[timer.index][3]);move(0)},
 swap:()=>{timer.half=!timer.half;timer.manualSwap=true;save('timer',timer);if(timer.voice)speakCue('交換角色');cycleCoach()},
 skip:()=>{cycleCoach();if(!timer)return
 timer.skip+=timer.end?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.left;timer.end=Date.now();cycleCoach()},
 end:()=>view('提前結束？','<p>這次計時會停止，不列入完成時間。</p>'+button('回到計時','resume',true)+button('確定結束','cancel'),{resume:clockView,cancel:()=>{timer=null;save('timer',null);bindActionsIfDone();coachRefresh();practiceHub()}})
 })
 cycleCoach()
}


// Draw a rally from my baseline. Mirroring changes positions but preserves text and handedness.
function rallyMap(c,flip=false,side='',path=true){
 const X=x=>86+1.28*(flip?100-x:x),Y=y=>9+2.81*y
 let s='<svg class="playfield" role="img" aria-label="下方為我和搭檔，上方為對手，黃線代表球路" viewBox="0 0 300 300"><defs><linearGradient id="courtInk" x2=".4" y2="1"><stop stop-color="#7555ba"/><stop offset="1" stop-color="#422981"/></linearGradient></defs><rect x="78" y="1" width="144" height="298" rx="10" fill="url(#courtInk)"/><path d="M86 9H214V290H86Z M96 9V290 M204 9V290 M86 25H214 M86 274H214 M86 108H214 M86 191H214 M150 9V108 M150 191V290" fill="none" stroke="#fff" opacity=".8"/><path d="M78 149.5H222" stroke="white" stroke-width="4"/>'
 const label=(x,y,t,color='var(--muted)',size=15)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" text-anchor="middle" fill="'+color+'" font-weight="650">'+t+'</text>'
 s+=label(39,72,'對方')+label(39,154,'球網')+label(39,234,'我方')+label(262,72,'甲 · 乙')+label(262,219,'我 · 右', 'var(--brand)')+label(262,245,'搭 · '+(side||['右','左','？'][mate.hand]))
 if(path&&c.length>=12){
 const a=X(c[8]),b=Y(c[9]),u=X(c[10]),v=Y(c[11]),angle=Math.atan2(v-b,u-a)*180/Math.PI
 s+='<path d="M'+a+' '+b+'L'+u+' '+v+'" stroke="#ffdf77" stroke-width="3" stroke-dasharray="6 3"/>'
 if(Math.hypot(a-u,b-v)>24)s+='<path transform="translate('+u+' '+v+') rotate('+angle+')" fill="#ffe17d" d="M-8 0l-13 6v-12Z"/>'
 s+='<circle cx="'+u+'" cy="'+v+'" r="5" fill="#ffdf77"/>'
 }
 for(let i=3;i>=0;i--){const x=X(c[2*i]),y=Y(c[2*i+1]);s+='<circle cx="'+x+'" cy="'+y+'" r="11.8" fill="'+['#8621c4','#0361bd','#b3404d','#b3404d'][i]+'" stroke="white" stroke-width="1.7"/>'+label(x,y+5,['我','搭','甲','乙'][i],'white',14)}
 return s+'</svg>'
}
function partner(){
 let h=mate.hand,p=mate.pos,flip=false,leadBy=read('middle',0)
 view('搭檔默契卡','<p>你用右手。挑好搭檔慣用手，再試試換到另一邊。</p>'+chips('hand',['右手','左手','還不知道'],h,true)+
 '<div id="partnerCourt"></div><div class="between"><b id="sideName"></b><button id="flip" class="tiny">左右換邊</button></div><div class="goal" id="midCue"></div><h3>中路先由誰喊？</h3>'+chips('leadby',['先到位者','我先喊','搭檔先喊'],leadBy,true)+
 '<h3>進攻分工</h3>'+chips('pos',['彈性輪轉','我守前場','我守後場'],p,true)+'<div id="mateCue" class="card"></div>'+button('儲存並看站位','confirm',true)+button('練習中路分工','drill'),{confirm:()=>{storeMate();strategy(p===0?0:2,partner)},drill:()=>{storeMate();plan(h===1?8:0)}},practiceHub)
 function storeMate(){mate={hand:h,pos:p};save('mate',mate);save('middle',leadBy);hint();coachRefresh()}
 function paint(){
  $('#partnerCourt').innerHTML=rallyMap([26,73,74,73,33,14,63,35,33,14,50,73],flip,['右','左','？'][h])
  $('#sideName').textContent=flip?'我在右 · 搭檔在左':'我在左 · 搭檔在右'
  $('#midCue').textContent=(h===2?'先問清楚搭檔慣用手。':h===1?(flip?'中路是雙反手。':'中路是雙正手。'):(flip?'搭檔正手朝中路。':'你的正手朝中路。'))+['誰站穩能早接，誰先喊「我來」。','我先喊「我來」，失位就喊「你接」。','搭檔先喊，我讓出揮拍空間。'][leadBy]
  $('#mateCue').textContent=['誰先下壓就看誰能跟進，另一人補後。','搭檔下壓，我在前面先看直線。','我留後場下壓，搭檔在前面封網。'][p]+(flip?'我挑高後先守右，搭檔補左。':'我挑高後先守左，搭檔補右。')
 }
 on('flip',()=>{flip=!flip;paint()});choices('hand',i=>{h=i;paint()});choices('pos',i=>{p=i;paint()});choices('leadby',i=>{leadBy=i;paint()});paint()
}
function quizHub(){
 const saved=questions.filter(q=>errorsQ[q.id]?.pin||errorsQ[q.id]?.wrong)
 const done=questions.filter(q=>errorsQ[q.id]?.done)
 view('戰術測驗',lead('下一拍，你怎麼選？','看站位，選最符合當下的回法。換邊時以畫面左右為準。')+
 metrics([[done.length+'/120','已作答'],[done.filter(q=>!errorsQ[q.id].wrong).length,'上次選到首選'],[saved.length,'待回練']])+
 button('同一球，兩種結果','lab')+(saved.length?button('錯題與收藏 · 換邊再試','retry',true):'')+questionGroups.map((name,i)=>row(name,done.filter(q=>q.topic===name).length+' / 6 題','quiz'+i)).join('')+button('隨機挑戰 5 題','shuffle'),{
 lab:()=>heightLab(),retry:()=>quizRun(saved,0,true),shuffle:()=>quizRun(shuffleList(questions).slice(0,5))},practiceHub)
 $$('#content [data-key]').forEach((b,i)=>b.onclick=()=>quizRun(questions.slice(i*6,i*6+6)))
}
function shuffleList(arr){
 const a=[...arr]
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function quizRun(list,index=0,mirror=false,good=0){
 if(index>=list.length)return view('完成這一輪',lead('首選 '+good+' / '+list.length+' 題','其他合理球路也能用。想多看一次的情境，會留在錯題與收藏。')+button('回到戰術測驗','hub',true)+button('請 Yuna 排課','plan'),{hub:quizHub,plan:()=>plan()},quizHub)
 const q=list[index],order=shuffleList([0,1,2]),key=q.id
 let choice=null
 function draw(){
  const scene=classes[q.k].frames[q.s].coords
  const mirrorText=str=>mirror?str.replace(/[左右](?!手持拍|右兩邊)/g,c=>c==='左'?'右':'左'):str
  const answer=errorsQ[key]||{}
  const review=choice!==null
  const detail=review?'<div class="card"><b class="'+(choice===2?'warn':'yes')+'">'+['這是本題首選','可行，注意條件','先換個選擇'][choice]+'</b><p>你選了「'+mirrorText(q.opts[choice][0])+'」。'+mirrorText(q.opts[choice][1])+'</p>'+(choice===0?'':'<b class="yes">首選 · '+mirrorText(q.opts[0][0])+'</b><p>'+mirrorText(q.opts[0][1])+'</p>')+'<div class="goal">如果情況改變　'+mirrorText(q.alt)+'</div><details><summary>比較三種處理</summary>'+q.opts.map(([o,w],j)=>'<div class="copy"><b>'+['首選','備選','避開'][j]+' · '+mirrorText(o)+'</b><br>'+mirrorText(w)+'</div>').join('')+'</details></div>':''
  view(q.topic+'　'+(index+1)+' / '+list.length,
  '<div class="progress-pips">'+list.map((_,i)=>'<i class="'+(i<=index?'on':'')+'"></i>').join('')+'</div><div class="between"><span class="kTag">'+(mirror?'換邊練習':'從我方底線看')+'</span><button class="tiny" data-action="flip">左右換邊</button></div>'+
  rallyMap(scene,mirror,q.k==='mixed'?'左':'右',!q.decision||review)+'<h3>'+mirrorText(q.q)+'</h3>'+
  (review?detail+button(index+1===list.length?'看本輪結果':'下一題','next',true)+button('分步示範 · '+classes[q.k].title,'lesson')+button('真人教學與練法','film')+button('練這個問題','plan'):
  order.map((j,i)=>'<button class="quizAnswer" data-choice="'+j+'"><b>'+['A','B','C'][i]+'</b>'+mirrorText(q.opts[j][0])+'</button>').join(''))+
  button(answer.pin?'已收藏 · 移除收藏':'有點猶豫 · 收藏這題','pin')+(review?'<p class="mini">本題依圖中條件建議。回練時選到首選，就會從錯題移除。收藏另行保留。</p>':''),{
    flip:()=>{mirror=!mirror;draw()},
    next:()=>quizRun(list,index+1,mirror,good+Number(choice===0)),
    lesson:()=>study(q.k,'題目',draw),film:()=>watch(classes[q.k].films[0],draw),
    plan:()=>plan(q.problem),
    pin:()=>{errorsQ[key]={...answer,pin:!answer.pin};save('quiz',errorsQ);draw()}
  },quizHub)
  $$('[data-choice]').forEach(b=>b.onclick=()=>{choice=+b.dataset.choice;errorsQ[key]={...answer,done:true,wrong:choice!==0};save('quiz',errorsQ);coachRefresh();draw()})
 }
 draw()
}


function heightLab(low=true,index=0){
 const steps=low?[
 [[25,73,68,73,20,14,51,37,20,14,25,72],'對手從左後場殺直線，你在左邊擋球。'],
 [[24,69,68,73,26,18,35,39,24,69,19,45],'球貼網下墜，對方只能從網下撈。先看清對方觸球高度。'],
 [[25,58,55,82,35,24,21,43,21,43,70,89],'你向前跟進，搭檔往後照顧挑球，換成前後進攻。']]:
 [[[25,73,68,73,20,14,51,37,20,14,25,72],'同一記直線殺球，這次把回擋送高了一點。'],
 [[24,69,68,73,26,18,35,39,24,69,19,42],'球在網帶上方，對手前場可以往下撲，先別衝向球網。'],
 [[25,75,66,74,44,19,22,41,22,41,42,71],'兩人保持並排，縮小中路空檔，準備接下一拍。']]
 view('同一球，兩種結果',chips('quality',['貼網回擋','回擋過高'],low?0:1)+rallyMap(steps[index][0])+chips('moment',['來球','回擋','下一拍'],index,true)+lead(index===2?(low?'前後進攻':'保持防守'):'第 '+(index+1)+' 拍',steps[index][1])+button(index<2?'看下一拍':'對照另一種回擋','play',true),{play:()=>index<2?heightLab(low,index+1):heightLab(!low,2)},quizHub)
 choices('quality',i=>heightLab(!i,index));choices('moment',i=>heightLab(low,i))
}
const arrows=['左前','右前','左中','右中','左後','右後']
function footSetup(){
 if(timer)return clockView()
 let zonePick=0,order=0,pace=3,rest=15,rounds=2,voice=prefs.voice
 const c=(a,b,k)=>chips(a,b,k,true)
 view('六點步法',lead('聽方向，回中心','每組 6 個方向。可自訂順序、間隔、休息，或按一下走一步。')+
 '<h3>練習範圍</h3>'+chips('zonepick',['全場','前場','中場','後場'],0)+
 '<h3>順序</h3>'+c('order',['隨機','依序','自訂'],0)+'<div hidden id="customPath"><div class="pairs">'+arrows.map((a,i)=>'<button data-point="'+i+'">'+a+'</button>').join('')+'</div><div class="between"><div id="pathText">請點選方向</div><button id="popPoint" class="tiny">退回</button></div></div>'+
 '<h3>每次移動間隔</h3>'+c('pace',['2 秒','3 秒','5 秒'],1)+'<h3>組間休息</h3>'+c('rest',['不休息','15 秒','30 秒'],1)+'<h3>組數</h3>'+c('rounds',['1 組','2 組','3 組'],1)+
 '<label class="switchLabel"><input type="checkbox" id="footVoice" '+(voice?'checked':'')+'>語音口令</label><div class="notice" id="footMsg"></div>'+button('開始倒數','auto',true)+button('手動單步','manual')+'<p>請先清出空間並看清方向。離開步法視窗會停止本次練習。</p>',{auto:()=>start(false),manual:()=>start(true)},practiceHub)
 let seq=[]
 const filter=()=>zonePick===0?[0,1,2,3,4,5]:[2*zonePick-2,2*zonePick-1]
 const update=()=>{$$('#customPath [data-point]').forEach(b=>b.hidden=!filter().includes(+b.dataset.point));$('#pathText').textContent=seq.map(i=>arrows[i]).join(' → ')||'請點選方向'}
 choices('zonepick',i=>{zonePick=i;seq=[];update()})
 choices('order',i=>{order=i;$('#customPath').hidden=i!==2;update()})
 choices('point',i=>{if(seq.length<18)seq.push(i);update()});on('popPoint',()=>{seq.pop();update()})
 choices('pace',i=>pace=[2,3,5][i]);choices('rest',i=>rest=[0,15,30][i]);choices('rounds',i=>rounds=i+1)
 $('#footVoice').onchange=e=>voice=e.target.checked
 function start(manual){
  if(order===2&&!seq.length){$('#footMsg').textContent='請先選一個自訂方向。';return}
  let a=[]
  for(let i=0;i<rounds;i++){
   const points=order===2?seq:Array.from({length:6},(_,j)=>filter()[j%filter().length])
   if(i&&!manual&&rest)a.push({i,k:-1,sec:rest})
   ;(order===0?shuffleList(points):points).forEach((k,j)=>a.push({k,i,j,total:points.length,sec:pace}))
  }
  runSteps(a,manual,voice)
 }
}
function runSteps(items,manual,voice){
 let n=manual?0:-1,paused=false,remaining=0,until=0,tick,finished=false
 view('六點步法','<div class="footDisplay"><div id="rep"></div><svg viewBox="0 0 100 100" class="footArrow"><path id="needle" fill="#aaffef" d="M42 92V38H18L50 4L82 38H58V92Z"/></svg><strong id="direction" aria-live="polite"></strong><div id="sec"></div><div class="track"><div id="paceBar"></div></div></div>'+
 '<div class="mini" id="nextPoint"></div>'+button(manual?'下一步':'暫停','pause',true)+button(voice?'關閉語音':'開啟語音','voice')+button('停止並重新設定','reset'),{
 pause:()=>{if(manual){n++;return draw()}
   if(paused)until=Date.now()+remaining;else remaining=Math.max(0,until-Date.now())
   paused=!paused;$('[data-action=pause]').textContent=paused?'繼續':'暫停'
   if(paused)window.speechSynthesis?.cancel()
 },
 voice:()=>{voice=!voice;$('[data-action=voice]').textContent=voice?'關閉語音':'開啟語音';if(voice)speakCue($('#direction').textContent);else window.speechSynthesis?.cancel()},
 reset:footSetup},footSetup)
 function draw(){
  if(n===items.length){
   finished=true
   const seconds=manual?0:items.filter(x=>x.k>=0).reduce((z,x)=>z+x.sec,0)
   if(seconds){stats.seconds+=seconds;save('records',stats)}
   recordTime('feet',seconds)
   view('步法練習完成',lead('完成 '+items.filter(x=>x.k>=0).length+' 次移動',manual?'手動單步不計秒數。':'有效時間 '+formatTime(seconds)+'，已扣除休息。')+button('再練一次','again',true),{again:footSetup},practiceHub)
   return
  }
  const t=items[n]||{k:-2,sec:3},s=t.k===-2?'預備':t.k===-1?'休息':arrows[t.k]
  $('#rep').textContent=t.k>=0?'第 '+(t.i+1)+' 組 · '+(t.j+1)+' / '+t.total:'六點步法'
  $('#direction').textContent=s
  $('#needle').style.visibility=t.k<0?'hidden':'visible'
  $('#needle').setAttribute('transform','rotate('+([-45,45,-90,90,-135,135][t.k]||0)+' 50 50)')
  $('#nextPoint').textContent=t.k>=0?'移動後回到中心，再等下一個方向。':'把畫面放在看得見的位置，準備回到中心。'
  if(voice)speakCue(s)
  if(manual){$('#sec').textContent='手動單步';$('[data-action=pause]').textContent=n===items.length-1?'完成':'下一步'}
  else{until=Date.now()+t.sec*1000;paint()}
 }
 function paint(){
  if(paused||manual||finished)return
  const left=until-Date.now()
  if(left<=0){n++;draw();return}
  $('#sec').textContent=Math.ceil(left/1000)+' 秒'
  $('#paceBar').style.width=left/(items[n]?.sec||3)/10+'%'
 }
 function hide(){if(document.hidden&&!manual&&!paused&&$('#direction'))$('[data-action=pause]').click()}
 document.addEventListener('visibilitychange',hide)
 dispose=()=>{clearInterval(tick);window.speechSynthesis?.cancel();document.removeEventListener('visibilitychange',hide)}
 draw();if(!manual)tick=setInterval(paint,100)
}


function matchReview(id=recommend().id,edit=null){
 const prev=edit===null?null:logbook[edit]
 let feel=prev?.feel??1,misses=prev?.misses??0
 view(prev?'修改回顧':'賽後回顧',lead('剛才最想改善哪一球？','一次記一個問題。主觀感受和實際失分分開記，不記人名。')+
 '<label>遇到的狀況<select id="reviewId">'+problems.map((p,i)=>'<option value="'+i+'" '+(id===i?'selected':'')+'>'+p.title+'</option>').join('')+'</select></label><h3>自己的感受</h3>'+chips('feel',['偶爾失誤','有點卡住','常常失分'],feel,true)+
 '<label>這項實際失分次數（選填）<input class="lineInput" id="misses" inputmode="numeric" type="number" min="0" max="99" placeholder="沒統計就留空" value="'+(prev?.misses??'')+'"></label><div id="reviewMsg" class="notice"></div>'+
 button('儲存並看推薦','confirm',true)+button('查看訓練日誌','log'),{confirm:()=>{
 const input=$('#misses');if(!input.checkValidity()){$('#reviewMsg').textContent='請填 0 到 99 的整數，或留空。';return}
 id=+$('#reviewId').value;misses=input.value===''?null:Number(input.value)
 const entry={type:'match',id,feel,misses}
 if(prev){logbook[edit]={...entry,at:prev.at};save('log',logbook);coachRefresh()}else appendLog(entry)
 const rec=recommend()
 view('已記下這一局',lead('下次練 · '+planName(rec.id),rec.why)+button('查看自動排課','plan',true)+(rec.id!==id?button('先練這次的問題','this'):'')+button('再記一個狀況','more')+button('復原這次儲存','undo'),{
 plan:()=>plan(rec.id),this:()=>plan(id),more:()=>matchReview(),undo:()=>{if(prev)logbook[edit]=prev;else logbook.shift();save('log',logbook);coachRefresh();journal()}
 },()=>journal())
 },log:()=>journal()},practiceHub)
 choices('feel',i=>feel=i)
}
function weekView(){
 const total=Object.values(weeks).filter(a=>a.state===1).length,r=recommend()
 view('四週練習計畫',lead(total+' / 8 次完成','每週兩次，按自己的進度安排。點任一次可換主題、加入上次弱點或跳過。')+
 weekNames.map((name,i)=>'<h3>第 '+(i+1)+' 週 · '+name+'</h3><div class="pairs">'+[0,1].map(j=>{
 const k=i*2+j,a=weeks[k]
 return '<button data-session="'+k+'" class="'+(a?.state===1?'good':'')+'">'+planName(a?.id??schedule[k])+'<small>'+(a?.state===1?'✓ 已完成':a?.state===2?'已跳過':'第 '+(j+1)+' 次')+'</small></button>'
 }).join('')+'</div>').join('')+
 '<div class="goal">近期重點 · '+planName(r.id)+'<br>'+r.why+'</div>',{},practiceHub)
 choices('session',weekDetail)
}
function weekDetail(i){
 const id=weeks[i]?.id??schedule[i],rec=recommend(),title='第 '+(1+Math.floor(i/2))+' 週 · 第 '+(1+i%2)+' 次'
 const change=k=>{weeks[i]={id:k,state:0};save('weeks',weeks);weekDetail(i)}
 function mark(state){weeks[i]={id,state};save('weeks',weeks);weekView()}
 view(title,lead(planName(id),problems[id].goal)+button('安排本次練習','start',true)+button('更換主題','change')+
 (id!==rec.id?button('帶入近期重點 · '+planName(rec.id),'use'):'')+
 (weeks[i]?.state?button('重設為待練','reset'):button('已自行練完','finish')+button('跳過本次','skip')),
 {start:()=>plan(id,i),change:()=>pickProblem(id,change,()=>weekDetail(i)),use:()=>change(rec.id),reset:()=>mark(0),finish:()=>mark(1),skip:()=>mark(2)},weekView)
}
function recentStats(matches){
 if(!matches.length)return ''
 const recent=matches.slice(0,10)
 const list=problems.map((p,id)=>{
  const a=recent.filter(x=>x.id===id),measured=a.filter(x=>x.misses!==null)
  return {id,n:a.length,loss:measured.reduce((s,x)=>s+x.misses,0),count:measured.length}
 }).filter(a=>a.n).sort((a,b)=>b.n-a.n||b.loss-a.loss)
 return '<details class="recentStats"><summary>近期失分分析 · '+planName(list[0].id)+'</summary><p class="mini">近 '+recent.length+' 筆回顧，依提及次數排列。長條顯示提及次數，只有填入的失分才加總。</p>'+list.map(x=>'<button data-weak="'+x.id+'"><span class="between"><strong>'+planName(x.id)+'</strong><span>'+x.n+' 筆</span></span><span class="weakBar"><i style="width:'+100*x.n/recent.length+'%"></i></span><small>'+(x.count?x.count+' 筆有統計，共失 '+x.loss+' 分':'未填失分次數')+' · 點此排課 ›</small></button>').join('')+'</details>'
}
function journal(filter=0,limit=15){
 const all=logbook.filter(e=>!filter||e.type===['','match','time','set'][filter])
 const matches=logbook.filter(e=>e.type==='match')
 const draw=()=>journal(filter,limit)
 const statsView=metrics([[matches.length,'回顧筆數'],[Math.floor(stats.seconds/60),'計時分鐘'],[allKeys.reduce((s,k)=>s+trained(k),0),'目前組數']])
 const name=e=>e.type==='match'?planName(e.id):e.type==='time'?planName(e.id):classes[e.id].title
 const detail=e=>e.type==='match'?['偶爾失誤','有點卡住','常常失分'][e.feel]+' · '+(e.misses===null?'未統計':'失 '+e.misses+' 分'):e.type==='time'?(e.seconds?formatTime(e.seconds):'手動單步'):'完成第 '+(e.i+1)+' 組'
 view('訓練日誌',statsView+recentStats(matches)+button('記下這一局','add',true)+
 '<div class="between"><b>本機紀錄</b><button class="tiny" data-action="backup">匯出與匯入</button></div>'+chips('filterlog',['全部','賽後','計時','跟練'],filter)+
 (all.slice(0,limit).map((e,i)=>row(name(e),dayKey(e.at)+' · '+detail(e),'log'+i)).join('')||'<div class="empty">還沒有這類紀錄。</div>')+
 (all.length>limit?button('顯示更多','more'):'')+'<p class="mini">保留最近 1,500 筆日誌。計時與跟練總計包含更新前的進度。刪除日誌不會清除課程勾選和累計時間。</p>',
 {add:()=>matchReview(),backup:backupPage,more:()=>journal(filter,limit+15)},profile)
 $$('[data-weak]').forEach(b=>b.onclick=()=>plan(+b.dataset.weak))
 choices('filterlog',i=>journal(i))
 $$('#content [data-key]').forEach((b,i)=>b.onclick=()=>{
 const e=all[i],index=logbook.indexOf(e)
 view(name(e),lead(new Date(e.at).toLocaleString('zh-TW'),detail(e))+(e.type==='match'?button('照這筆排課','plan',true)+button('修改','edit'):e.type==='set'?button('回到示範','study'):'')+button('刪除這筆日誌','remove'),{
 plan:()=>plan(e.id),edit:()=>matchReview(e.id,index),study:()=>study(e.id,'日誌',draw),
 remove:()=>{logbook.splice(index,1);save('log',logbook);coachRefresh()
 view('已刪除日誌','<p>推薦已重新計算。</p>'+button('復原刪除','undo',true)+button('回到日誌','back'),{undo:()=>{logbook.splice(index,0,e);save('log',logbook);coachRefresh();draw()},back:draw})}
 },draw)
 })
}
// Import only known structured values. Arbitrary keys, markup and timers are never restored.
function makeBackup(){
 return {app:'RALLY-YUNA',version:1,date:Date.now(),assess:read("assess",[]),logbook,weeks,quiz:errorsQ,stats,prefs,mate,middle:read('middle',0),
  theme:document.documentElement.dataset.theme,lessons:[...favourites],films:[...saves],sets:allKeys.map(k=>[k,progress(k)])}
}
function validateBackup(x){
 function check(ok){if(!ok)throw Error('invalid backup')}
 function int(n,max){return Number.isInteger(n)&&n>=0&&n<=max}
 function flag(f){return typeof f==='boolean'}
 function entries(data,max){check(data&&typeof data==='object'&&!Array.isArray(data));return Object.entries(data).map(([k,v])=>{check(int(+k,max)&&String(+k)===k);return [k,v]})}
 check(x?.app==='RALLY-YUNA'&&x.version===1&&int(x.date,1e14))
 const b={date:x.date,app:x.app,version:x.version,theme:x.theme}
 check(['light','dark'].includes(x.theme)&&int(x.middle,2)&&int(x.mate.hand,2)&&int(x.mate.pos,2))
 b.middle=x.middle;b.mate={hand:x.mate.hand,pos:x.mate.pos}
 check([1,2,4].includes(x.prefs.n)&&[5,10,20].includes(x.prefs.m)&&flag(x.prefs.voice))
 b.prefs={n:x.prefs.n,m:x.prefs.m,voice:x.prefs.voice}
 check(int(x.stats.courses,1e8)&&int(x.stats.seconds,1e10))
 b.stats={courses:x.stats.courses,seconds:x.stats.seconds}
 check(Array.isArray(x.logbook)&&x.logbook.length<=1500)
 const assess=x.assess??[]
 check(Array.isArray(assess)&&assess.length<=30)
 b.assess=assess.map(({at,v})=>{check(int(at,1e14)&&Array.isArray(v)&&v.length===6&&v.every(n=>int(n,5)&&n>=1));return {at,v}})
 b.logbook=x.logbook.map(({at,type,id,feel,misses,i,seconds})=>{
  check(int(at,1e14))
  if(type==='match'){check(int(id,problems.length-1)&&int(feel,2)&&(misses===null||int(misses,99)));return {at,type,id,feel,misses}}
  if(type==='set'){check(allKeys.includes(id)&&int(i,2));return {type,at,id,i}}
  check(type==='time'&&(int(id,problems.length-1)||Object.keys(routineNames).includes(id))&&int(seconds,3600))
  return {type,at,id,seconds}
 })
 b.weeks=Object.fromEntries(entries(x.weeks,7).map(([k,v])=>{check(int(v.id,problems.length-1)&&int(v.state,2));return [k,{id:v.id,state:v.state}]}))
 b.quiz=Object.fromEntries(entries(x.quiz,questions.length-1).map(([k,v])=>{check(v&&typeof v==='object'&&Object.values(v).every(flag));return [k,{pin:!!v.pin,wrong:!!v.wrong,done:!!v.done}]}))
 check(Array.isArray(x.lessons)&&Array.isArray(x.films)&&x.lessons.every(k=>allKeys.includes(k))&&x.films.every(k=>byID(k)))
 b.lessons=[...new Set(x.lessons)];b.films=[...new Set(x.films)]
 if(Array.isArray(x.sets)&&x.sets.length===36&&x.sets.every(([k])=>classes[k]&&!classes[k].new78))x={...x,sets:x.sets.concat(allKeys.filter(k=>classes[k].new78).map(k=>[k,[false,false,false]]))}
 check(Array.isArray(x.sets)&&x.sets.length===allKeys.length&&new Set(x.sets.map(a=>a[0])).size===allKeys.length)
 b.sets=x.sets.map(([k,v])=>{check(allKeys.includes(k)&&Array.isArray(v)&&v.length===3&&v.every(flag));return [k,v]})
 return b
}
function restoreBackup(b){
 const pairs=[['assess',b.assess],['log',b.logbook],['middle',b.middle],['weeks',b.weeks],['mate',b.mate],['records',b.stats],['prefs',b.prefs],['quiz',b.quiz],['theme',b.theme],['favouriteLessons',b.lessons],['fav',b.lessons.includes('smash')],['films',b.films],...b.sets.map(([k,v])=>[setKey(k),v])]
 const before=pairs.map(([k])=>['yuna.v1.'+k,localStorage.getItem('yuna.v1.'+k)])
 try{for(const [k,v] of pairs)localStorage.setItem('yuna.v1.'+k,JSON.stringify(v))}
 catch(e){for(const [k,v] of before){if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}throw e}
 location.reload()
}
function backupPage(){
 view('備份與轉移','<p>備份收藏、深淺色、進度、搭檔、戰術題、排課偏好和日誌。不含個人影片及進行中的倒數。</p>'+button('下載 JSON 備份','download',true)+
 '<label class="filePick">選擇備份檔預覽<input id="importFile" type="file" accept=".json,application/json"></label><div id="importStatus" class="notice" role="status"></div>',
 {download:()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(makeBackup())],{type:'application/json'})),a=document.createElement('a')
 a.href=url;a.download='RALLY-YUNA-'+new Date().toISOString().slice(0,10)+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000)}},()=>journal())
 $('#importFile').onchange=async e=>{
  const f=e.target.files[0],el=$('#importStatus')
  if(!f)return
  try{
   if(f.size>1500000)throw Error()
   const b=validateBackup(JSON.parse(await f.text()))
   if(!el.isConnected)return
   el.innerHTML='<b>'+new Date(b.date).toLocaleString('zh-TW')+'</b>'+metrics([[b.logbook.length,'日誌筆數'],[b.films.length+b.lessons.length,'收藏'],[b.sets.filter(v=>v[1].every(Boolean)).length,'完成課程']])+'確認後會取代目前進度並重新載入。'+(timer?'請先結束本機計時。':button('確認取代並匯入','restore',true))+button('取消','cancel')
   if(!timer)$('[data-action=restore]').onclick=()=>{try{restoreBackup(b)}catch{el.textContent='儲存空間不足，請確認瀏覽器設定。'}}
   $('[data-action=cancel]').onclick=backupPage
  }catch{el.textContent='無法讀取這份備份，請使用本工具匯出的 JSON 檔。'}
 }
}


// A temporary object URL is always revoked on leaving this panel.
function movie(){
 const keys=allKeys.filter(k=>!classes[k].board)
 const init=keys.includes(lastLesson)?lastLesson:'smash'
 view('我的影片對照','<p>影片只在你的裝置播放。離開這個視窗會清除影片和時間標記。</p><label class="filePick">從相簿選擇影片<input id="localVideo" type="file" accept="video/*"></label>'+
 '<div id="movieMsg" class="notice" role="status"></div><label>對照動作<select id="model">'+keys.map(k=>'<option value="'+k+'" '+(k===init?'selected':'')+'>'+classes[k].title+'</option>').join('')+'</select></label>'+
 '<div class="filmStrip" style="margin-top:12px"><video class="localMovie" muted playsinline preload="metadata"></video><div id="modelArt" class="enlarge"></div></div>'+
 '<div class="between"><span class="smalltext" id="filmTime">尚未選取影片</span><button class="tiny" id="bigMovie">放大影片</button></div>'+
 '<input aria-label="影片位置" type="range" id="scrub" min="0" max="1" step="0.001" value="0">'+
 '<div class="periods"><button id="vprev">上一格</button><button id="vplay">播放</button><button id="vnext">下一格</button></div>'+
 chips('ratevideo',['0.25×','0.5×','1×'],1,true)+
 '<div class="between"><span>逐格間隔</span><select style="width:52%" id="fps" aria-label="影片每秒格數">'+[24,25,30,50,60,120,240].map(v=>'<option '+(v===30?'selected':'')+' value="'+v+'">'+v+' fps</option>').join('')+'</select></div>'+
 '<h3>對照時間點</h3><div class="mini">先選步驟，再把當前畫面記到這一格。點已標記的步驟可跳回對照。</div><div class="pairs" id="bookmarks"></div><div id="modelCue" class="copy"></div>'+
 button('標記目前時間','mark',true)+button('清除此步標記','erase')+
 '<p class="mini">逐格按設定的幀率換算時間。可變幀率影片可能有誤差。請用自己拍攝或可使用的影片。</p>',{},practiceHub)
 const v=$('.localMovie'),slider=$('#scrub'),msg=$('#movieMsg')
 let src=null,marks={},idx=0
 function update(){
  const ready=Number.isFinite(v.duration)&&v.duration>0
  if(ready){slider.max=v.duration;slider.value=v.currentTime;$('#filmTime').textContent=v.currentTime.toFixed(3)+' / '+v.duration.toFixed(2)+' 秒'}
  for(const e of [slider,$('#vprev'),$('#vnext'),$('#vplay'),$('[data-action=mark]')])e.disabled=!ready
  $('#vplay').textContent=v.paused?'播放':'暫停'
 }
 function seek(sec){v.pause();if(Number.isFinite(v.duration))v.currentTime=Math.max(0,Math.min(v.duration-.0001,sec));update()}
 function compare(){
  const k=$('#model').value,model=classes[k],f=model.frames[idx]
  $('#bookmarks').innerHTML=model.frames.map((a,j)=>'<button data-mark="'+j+'" aria-pressed="'+(idx===j)+'">'+a.name+'<small>'+(marks[j]!==undefined?marks[j].toFixed(3)+' 秒':'未標記')+'</small></button>').join('')
  choices('mark',i=>{idx=i;if(marks[i]!==undefined)seek(marks[i]);compare()})
  $('#modelCue').textContent=f.cue
  if(model.rig){
   $('#modelArt').innerHTML='<canvas width="640" height="640" style="width:100%"></canvas>'
   YunaArt.draw($('#modelArt canvas'),k,YMotion.marks[idx],{dark:dark78(),guides:false});return
  }
  const old={step,frames,bones,guides},prev=$('#figure').innerHTML,was=$('#figure').className
  const oldPos=$('#pos').innerHTML,oldCue=$('#cue').innerHTML
  let svg
  try{
   step=idx;frames=model.frames;bones=false;guides=false
   if(k==='smash'){drawSmash();svg=$('#figure svg').outerHTML}
   else svg=bodySVG(f)
  }finally{
   step=old.step;frames=old.frames;bones=old.bones;guides=old.guides
   $('#figure').innerHTML=prev;$('#figure').className=was;$('#pos').innerHTML=oldPos;$('#cue').innerHTML=oldCue
   if(root.dataset.page==='smash')figure()
  }
  $('#modelArt').innerHTML=svg.replace(/id="([^"]+)"/g,'id="ref-$1"').replace(/url\(#/g,'url(#ref-')
 }
 $('#localVideo').onchange=e=>{
  const f=e.target.files[0];if(!f)return
  if(src)URL.revokeObjectURL(src)
  marks={};idx=0;msg.textContent='';src=URL.createObjectURL(f);v.src=src;v.load();compare()
 }
 $('#model').onchange=()=>{idx=0;marks={};compare()}
 v.onloadedmetadata=()=>{v.playbackRate=+[...$$('[data-ratevideo]')].find(a=>a.getAttribute('aria-pressed')==='true').textContent.slice(0,-1);update()}
 v.ontimeupdate=v.ondurationchange=v.onpause=v.onplay=v.onseeked=update
 v.onerror=()=>{if(src)msg.textContent='這個瀏覽器無法解碼影片，請選擇相容的 MP4 或其他格式。'}
 on('vplay',()=>v.paused?v.play().catch(()=>msg.textContent='無法播放這部影片。'):v.pause())
 on('vprev',()=>seek(v.currentTime-1/Number($('#fps').value)));on('vnext',()=>seek(v.currentTime+1/Number($('#fps').value)))
 slider.oninput=()=>seek(+slider.value)
 choices('ratevideo',i=>v.playbackRate=[.25,.5,1][i])
 on('bigMovie',()=>{const large=$('.filmStrip').classList.toggle('large');$('#bigMovie').textContent=large?'並排對照':'放大影片'})
 $('[data-action=mark]').onclick=()=>{if(Number.isFinite(v.duration)){v.pause();marks[idx]=v.currentTime;compare()}}
 $('[data-action=erase]').onclick=()=>{delete marks[idx];compare()}
 dispose=()=>{v.pause();v.onerror=null;v.ontimeupdate=v.onloadedmetadata=v.ondurationchange=v.onpause=v.onplay=v.onseeked=null;v.removeAttribute('src');v.load();if(src)URL.revokeObjectURL(src);src=null}
 update();compare()
}
on('me',profile);on('toPractice',practiceHub);on('partner',partner)
on('startDaily',()=>plan());on('quiz',quizHub);on('footwork',footSetup);on('review',()=>matchReview())
on('tactics',()=>view('雙打戰術',lead('先看站位，再做判斷','選擇多拍組合自行推演，或從 41 堂球場動畫看四人跑位。')+button('多拍組合 · 每拍自己選','combo',true)+button('多拍組合 · 18 條固定示範','classic')+button('局末挑戰','clutch')+button('戰術測驗 · 120 題','quiz')+button('同一球，兩種結果','lab')+button('雙打攻防輪轉','sim')+button('搭檔默契卡','pair')+button('雙打戰術 · 41 堂球場動畫','catalog'),{combo:()=>rallyLab(),classic:()=>combo78(),clutch:()=>clutch78(),quiz:quizHub,lab:()=>heightLab(),sim:()=>strategy(0,()=>$('#tactics').click()),pair:partner,catalog:()=>catalog('雙打戰術')}))
function openRoute(){
 const routes={
  install:()=>{if(!isAppWindow())installInfo()},
  studio:studio78,combo:()=>rallyLab(),returnlab:()=>rallyLab('return'),defencelab:()=>rallyLab('smash'),
  classic:()=>combo78(),matrix:()=>matrix78(),radar:radar78,steps:()=>feet78(),challenge:()=>clutch78(),
  compare:()=>compare78(),analysis:()=>analysis78(),coach:()=>plan(),quiz:quizHub,footwork:footSetup,
  weeks:weekView,review:()=>matchReview(),log:()=>journal(),movie,practice:practiceHub,partner,
  lab:()=>heightLab(),advanced:()=>catalog('新課程'),skills:()=>catalog('技巧圖鑑'),doubles:()=>catalog('雙打戰術')
 }
 const hash=location.hash.slice(1)
 if(Object.hasOwn(routes,hash))routes[hash]()
}
window.addEventListener('hashchange',openRoute)
on('studio',studio78);coachRefresh();runTimer()
