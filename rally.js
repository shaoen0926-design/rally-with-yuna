
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const art={swing:"img/impact.webp",other:"img/ready.webp"}
const paths={
 back:'<path d="m15 4-8 8 8 8"/>',
 fav:'<path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1Z"/>',
 moon:'<path d="M21 14A9.4 9.4 0 0 1 10 2 10 10 0 1 0 21 14Z"/>',
 sun:'<circle cx="12" cy="12" r="4.6"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4.3 4.3l1.4 1.4m12.6 12.6 1.4 1.4M4.3 19.7l1.4-1.4M18.3 5.7l1.4-1.4"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12s-8-7-8-12a8 8 0 1 1 16 0"/><circle cx="12" cy="10" r="2.6"/>',
 bone:'<circle cx="13" cy="4" r="2.3"/><path d="m5 5 3 4 5-1 3 6 5-2M12 9l-2 5 5 2 2 6m-7-8-3 5-5 1"/>',
 guide:'<path d="M2 18Q7-4 21 13m-1-6 1 6-6 1" stroke-dasharray="3.1 3"/><circle cx="4" cy="18" r="2.5"/>',
 play:'<path fill="currentColor" d="M5.9 4.2Q6 1.9 8 3l13 7.5q2.1 1.4 0 2.8L8 21q-2 1.1-2.1-1Z"/>',
 pause:'<rect x="5" y="3" width="5" height="18" rx="1.5"/><rect x="14" y="3" width="5" height="18" rx="1.5"/>',
 loop:'<path d="m16 2 4 4-4 4M3 11V9a3 3 0 0 1 3-3h14M8 22l-4-4 4-4m13-1v2a3 3 0 0 1-3 3H4"/>',
 prev:'<path d="M5 5v14m14-14L9 12l10 7Z" stroke-width="2.4" fill="currentColor"/>',
 next:'<path d="M19 5v14M5 5l10 7-10 7Z" stroke-width="2.4" fill="currentColor"/>',
 voice:'<path d="M3 9h4l5-5v16l-5-5H3Zm13-1a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
 demo:'<circle cx="12" cy="12" r="9.5"/><path d="m10 8 6 4-6 4Z"/>',
 mistakes:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="M12 4v16M5 11l1.3 1.5L9 9m6.2 1.3 3 3m0-3-3 3"/>',
 videos:'<rect x="2" y="4.5" width="20" height="15" rx="4"/><path d="m10 9 5 3-5 3Z" fill="currentColor"/>',
 drill:'<circle cx="12" cy="14" r="8"/><path d="M12 6V2M9 2h6m-3 12 3-4m3-2 2-2"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 open:'<path d="M14 4h6v6m-9 3 9-9m-1 10v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>'
}
const icon=n=>'<svg aria-hidden="true" class="icon" viewBox="0 0 24 24">'+paths[n]+'</svg>'
for(let id of ['back','fav','loop','prev','play','next','pin','voice','close']) $('#'+id).innerHTML=icon(id)
for(let [id,label] of Object.entries({bone:'骨架',guide:'提示',demo:'動作示範',mistakes:'錯誤對照',videos:'真人教學',drill:'跟著練'})) $('#'+id).innerHTML=icon(id)+label
const smashFrames=[
 {name:'側身架拍',src:'other',clip:[0,0,627,1254],box:[172,29,172.425,344.85],anchor:[322,24],desc:'左手找球',to:[529,100],cue:'先退到球的後方，側身架拍。左手舉起找球，右手放鬆握拍。',pts:[[238,411],[142,522],[99,417],[405,368],[472,242],[521,140],[309,642],[406,646],[206,878],[517,885],[125,1087],[511,1090],[329,338],[323,271]],shadow:[263,363,83],cut:'M0 0H230V150L147 260L125 317L52 291H0Z',butt:[68,415],cone:[106.5,308]},
 {name:'轉體引拍',src:'other',clip:[627,0,627,1254],box:[173,29,172.425,344.85],anchor:[145,186],desc:'右肘後引',to:[88,463],cue:'先轉髖，右肘稍留在身後。握拍放鬆，再轉肩帶動手肘向前。',pts:[[242,408],[89,462],[87,353],[427,393],[538,466],[422,445],[312,641],[414,640],[239,888],[496,892],[134,1072],[478,1094],[336,336],[326,270]],shadow:[258,362,84],cut:'M0 0H255V143L158 237L140 272L61 244H0Z',butt:[67,352],cone:[108,261]},
 {name:'高點擊球',src:'swing',clip:[0,0,568,1254],box:[144,27,156.2,344.85],anchor:[338,33],desc:'擊球點',to:[440,65],cue:'在右肩前上方迎球。前臂內旋，擊球瞬間握緊拍柄，將球向下壓。',pts:[[351,496],[305,374],[271,252],[474,550],[542,650],[511,659],[335,715],[441,745],[245,932],[495,950],[130,1095],[386,996],[393,469],[395,408]],shadow:[240,377,65],cut:'M195 0H568V258L330 207L279 154Z',butt:[240,244],cone:[304,175]},
 {name:'隨揮回位',src:'swing',clip:[568,0,686,1254],box:[149,27,188.65,344.85],anchor:[353,187],desc:'收拍回位',to:[452,728],cue:'讓球拍順勢揮過身體，穩住重心再舉拍。留意搭檔的位置，準備接下一球。',pts:[[280,558],[356,638],[437,701],[345,565],[375,660],[433,624],[212,789],[275,773],[211,974],[389,942],[92,1057],[377,1132],[336,510],[338,444]],shadow:[224,361,79],cut:'M443 896L552 742H686V1010H443Z',butt:[428,728],cone:[507,791]}
]
let step=2, guides=true,bones=false,playing=false,repeat=false,rate=1,t=0,readout=false,toastTime=0,zone=5
const format=(x)=>String(x).padStart(2,'0')
const press=(id,state)=>$(id).setAttribute('aria-pressed',String(state))
function toast(s){clearTimeout(toastTime);$('#toast').textContent=s;$('#toast').hidden=false;toastTime=setTimeout(()=>$('#toast').hidden=true,1900)}
function themeUI(){
 const night=document.documentElement.dataset.theme==='dark'
 $('#theme').innerHTML=icon(night?'sun':'moon')
 $('#theme').setAttribute('aria-label',night?'切換淺色':'切換深色')
 $('meta[name=theme-color]').content=night?'#100d26':'#fcf9ff'
}
themeUI()
$('#theme').onclick=()=>{const next=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=next;themeUI();window.YPlayer?.paint();save('theme',next)}
function label(txt,anchor,p){
 let [x,y]=anchor,width=txt.length*12.8+18
 let edge=p[0]<x?x-width/2:x+width/2
 return '<g><path d="M'+p.join(' ')+' L'+edge+' '+y+'" class="leader"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="3.8" fill="var(--selected)" stroke="white" stroke-width="1.6"/><rect x="'+(x-width/2)+'" y="'+(y-12.5)+'" width="'+width+'" height="25" rx="12.5" class="a-bg"/><text x="'+x+'" y="'+(y+4.5)+'" text-anchor="middle" class="annot">'+txt+'</text></g>'
}
function skeleton(pts){
 let draw='<g stroke-linecap="round" stroke-linejoin="round">'
 const path=[[2,1,0,3,4,5],[0,6,7,3],[10,8,6],[7,9,11],[13,12], [12,0], [12,3]]
 const lines=(d,c,w)=>'<polyline points="'+d.map(n=>pts[n].join(',')).join(' ')+'" fill="none" stroke="'+c+'" stroke-width="'+w+'"/>'
 for(const chain of path){draw+=lines(chain,'#38205fbb',5.1)+lines(chain,'#94fefc',2.8)}
 draw+=lines([2,1,0],'#ffb35c',3.2)
 for(const [i,[x,y]] of pts.entries())if(i<12)draw+='<circle cx="'+x+'" cy="'+y+'" r="4.1" stroke="#fff" stroke-width="1.7" fill="'+(i<3?'#f58336':'#7039b8')+'"/>'
 const [a,b,c]=pts,rad=p=>Math.atan2(p[1]-b[1],p[0]-b[0])
 let A=rad(a),B=rad(c),delta=Math.atan2(Math.sin(B-A),Math.cos(B-A))
 const point=(angle)=>[b[0]+17*Math.cos(angle),b[1]+17*Math.sin(angle)]
 draw+='<path d="M'+point(A).join(' ')+' A17 17 0 0 '+(delta>0?1:0)+' '+point(B).join(' ')+'" fill="none" stroke="#ff9e48" stroke-width="2.4"/>'
 const tag=step===0?[127,206]:step===1?[146,190]:step===2?[142,164]:[162,217]
 draw+=label('右肘約 '+Math.round(Math.abs(delta)*180/Math.PI)+'°',tag,b)
 return draw+'</g>'
}
// The grip belongs to the illustrated hand. The shaft and head use one rigid reusable
// vector component. Distances are in the common 400-unit court coordinate system.
const racketSize=112
function racketGeometry(f,coord) {
 const [ox,oy]=coord(f.butt), [sx,sy]=coord(f.cone)
 const deg=Math.atan2(sy-oy,sx-ox), len=Math.hypot(sx-ox,sy-oy)
 const tip=racketSize,center=tip-21.5,top=center-20.4
 const head=[ox+center*Math.cos(deg),oy+center*Math.sin(deg)]
 return {head,len,ox,oy,deg,center,top}
}
function equipment(f,coord) {
 const {head,len,ox,oy,deg,center,top}=racketGeometry(f,coord)
 let lines=''
 for(let k=-14;k<=14;k+=2)lines+='<path d="M-22 '+k+'h44" />'
 for(let k=-20;k<=20;k+=2)lines+='<path d="M'+k+' -16v32" />'
 const shape='<g id="racket" transform="translate('+ox+' '+oy+') rotate('+(deg*180/Math.PI)+')" stroke-linejoin="round" stroke-linecap="round">'+
 '<defs><linearGradient id="rod" x2="0" y2="1"><stop stop-color="#381459"/><stop offset=".45" stop-color="#9668c6"/><stop offset="1" stop-color="#2b134a"/></linearGradient>'+
 '<linearGradient id="frame" x1="0" x2="0.8" y1="0" y2="1"><stop stop-color="#391458"/><stop offset=".32" stop-color="#8f48c5"/><stop offset=".6" stop-color="#542782"/><stop offset=".8" stop-color="#9e56da"/><stop offset="1" stop-color="#38144c"/></linearGradient>'+
 '<clipPath id="woven"><ellipse rx="20" ry="15.5"/></clipPath></defs>'+
 '<path d="M'+(len-1.55)+' -2.08 L'+(len+2.4)+' -.76 L'+top+' -.85 L'+top+' .85 L'+(len+2.4)+' .76 L'+(len-1.55)+' 2.08Z" fill="url(#rod)" stroke="#471655" stroke-width=".34"/>'+
 '<path d="M'+(len+1)+' -.32H'+top+'" stroke="#dfa2ff" stroke-width=".45"/>'+
 '<path d="M'+(top-2)+' 0l3-1.5v3Z" fill="#6b2aa8"/>'+
 '<g transform="translate('+center+' 0)"><ellipse rx="20.4" ry="15.5" fill="#dabafa" fill-opacity=".34" stroke="#7a47aa" stroke-width=".9"/><g clip-path="url(#woven)" stroke="#fff" stroke-width=".59" opacity=".9">'+lines+'</g>'+
 '<ellipse rx="20.4" ry="15.5" fill="none" stroke="url(#frame)" stroke-width="2.2"/><ellipse rx="21.12" ry="16.26" fill="none" stroke="#eec8ff" stroke-width=".43"/><path d="M-19 4q3 8 12 10M10-13q7 3 9 8" fill="none" stroke="#e0baff" stroke-width=".8"/></g></g>'
 return {shape,head,len,ox,oy,deg}
}
function drawSmash(){
 const f=frames[step],[x,y,w,h]=f.box, [a,b,sw,sh]=f.clip
 const coord=([u,v])=>[x+w*u/sw,y+h*v/sh]
 const [sx,sy,sr]=f.shadow
 if(f.fullArt){
  const [hx,hy]=f.contact
  let markup='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="右手正手殺球，'+f.name+'"><defs><radialGradient id="blur"><stop stop-color="#2f1256" stop-opacity=".44"/><stop offset="1" stop-color="#230742" stop-opacity="0"/></radialGradient><linearGradient id="feather"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#ddccff"/></linearGradient><clipPath id="playerClip"><rect width="'+sw+'" height="'+sh+'"/></clipPath></defs><ellipse cx="'+sx+'" cy="'+sy+'" rx="'+sr+'" ry="10" fill="url(#blur)"/>'
  markup+='<g class="art"><g transform="translate('+x+' '+y+') scale('+(w/sw)+')"><g clip-path="url(#playerClip)"><image x="'+(-a)+'" y="'+(-b)+'" width="'+f.atlasW+'" height="'+f.atlasH+'" href="'+art[f.src]+'"/></g></g></g>'
  if(step===2){
   markup+='<g transform="translate('+hx+' '+hy+')">'
   if(guides)markup+='<g fill="none" stroke="var(--ball)" stroke-linecap="round" stroke-linejoin="round"><path d="M14 10 Q86 58 106 142" stroke-width="2.7" stroke-dasharray="5 6"/><path d="m96 135 10 9 5-14" stroke-width="3"/><circle r="9.7" stroke-width="2"/></g>'
   markup+='<g transform="translate(1.9 -1.6) rotate(-39)"><g fill="url(#feather)" stroke="#9d7bc3" stroke-width=".8"><path d="M4-3 20-8Q22-7 22 0T20 8L4 3Z"/><path d="M4-2 21-4M4 2 21 4M4 0H22M12-5V5"/><path d="M6-3.6H1a3.6 3.6 0 0 0 0 7.2H6Z"/></g><path d="M5-3.6V3.6" stroke="#7625c8" stroke-width="2"/></g></g>'
  }
  if(guides&&step===2)markup+=label(f.desc,[332,38],f.contact)
  markup+='</svg>'
  $('#figure').classList.toggle('boned',false)
  $('#figure').innerHTML=markup
  $('#pos').innerHTML='<strong>'+format(step+1)+'</strong> / 04'
  $('#cue').textContent=f.cue
  $$('.steps button').forEach((e,i)=>{e.classList.toggle('done',i<step);if(i===step)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current')})
  $('.steps').style.setProperty('--progress',(step/3*100)+'%')
  return
 }
 const gear=equipment(f,coord)
 const [hx,hy]=gear.head
 let markup='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" role="img" aria-label="右手正手殺球，'+f.name+'"><defs><radialGradient id="blur"><stop stop-color="#2f1256" stop-opacity=".44"/><stop offset="1" stop-color="#230742" stop-opacity="0"/></radialGradient><linearGradient id="feather"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#ddccff"/></linearGradient><clipPath id="playerClip"><path clip-rule="evenodd" fill-rule="evenodd" d="M0 0H'+sw+'V1254H0Z '+f.cut+'"/></clipPath></defs><ellipse cx="'+sx+'" cy="'+sy+'" rx="'+sr+'" ry="10" fill="url(#blur)"/>'
 if(step===2&&guides)markup+='<path d="M193 89 Q182 38 239 29 Q193 44 193 89" fill="#ad5afa" opacity=".62"/><path d="M183 80Q180 36 234 25" stroke="#b77ef0" stroke-width="1.5" stroke-dasharray="3 5" fill="none"/>'
 markup+='<g class="art"><g transform="translate('+x+' '+y+') scale('+(w/sw)+')"><g clip-path="url(#playerClip)"><image x="'+(-a)+'" y="0" width="1254" height="1254" href="'+art[f.src]+'"/></g></g>'+gear.shape+'</g>'
 if(step===2){
 markup+='<g transform="translate('+hx+' '+hy+')">'
 if(guides)markup+='<g fill="none" stroke="var(--ball)" stroke-linecap="round" stroke-linejoin="round"><path d="M16 13 Q92 67 105 147" stroke-width="2.7" stroke-dasharray="5 6"/><path d="m95 140 10 9 5-14" stroke-width="3"/><circle r="9.7" stroke-width="2"/></g>'
 markup+='<g transform="translate(1.9 -1.6) rotate(-39)"><g fill="url(#feather)" stroke="#9d7bc3" stroke-width=".8"><path d="M4-3 20-8Q22-7 22 0T20 8L4 3Z"/><path d="M4-2 21-4M4 2 21 4M4 0H22M12-5V5"/><path d="M6-3.6H1a3.6 3.6 0 0 0 0 7.2H6Z"/></g><path d="M5-3.6V3.6" stroke="#7625c8" stroke-width="2"/></g></g>'
 }
 if(bones)markup+=skeleton(f.pts.map(coord))
 if(guides&&!(step===1&&bones))markup+=label(f.desc,f.anchor,step===2?gear.head:coord(f.to))
 markup+='</svg>'
 $('#figure').classList.toggle('boned',bones)
 $('#figure').innerHTML=markup
 $('#pos').innerHTML='<strong>'+format(step+1)+'</strong> / 04'
 $('#cue').textContent=bones?'右肘角度依這張圖的平面投影估算，僅供比較各步驟，不是動作標準。':f.cue
 $$('.steps button').forEach((e,i)=>{e.classList.toggle('done',i<step);if(i===step)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current')})
 $('.steps').style.setProperty('--progress',(step/3*100)+'%')
}
function speechStop(){
 if(readout){readout=false;press('#voice',false);window.speechSynthesis?.cancel()}
}
$('#voice').onclick=()=>{
 if(readout)return speechStop()
 if(!('speechSynthesis' in window))return toast('此瀏覽器未支援語音朗讀')
 stop()
 const talk = new SpeechSynthesisUtterance(frames[step].name+'。'+$('#cue').textContent)
 talk.lang='zh-TW';talk.rate=.91;const voice=window.speechSynthesis.getVoices().find(v=>/zh[-_]TW/i.test(v.lang))
 if(voice)talk.voice=voice
 readout=true;press('#voice',true)
 talk.onend=()=>{readout=false;press('#voice',false)}
 talk.onerror=()=>{if(readout)toast('裝置無法朗讀，請查看文字提示');talk.onend()}
 window.speechSynthesis.speak(talk)
}
function playUI(){
 if($('#detailPlay')){
  $('#detailPlay').textContent=playing?'暫停':'播放'
  $('#detailPlay').setAttribute('aria-label',playing?'暫停放大動畫':'播放放大動畫')
 }
 $('#play').innerHTML=icon(playing?'pause':'play');$('#play').setAttribute('aria-label',playing?'暫停':window.YPlayer?.active?'播放連續動畫':'播放分解圖')
}
function stop(){window.YPlayer?.pause();clearTimeout(t);playing=false;playUI();speechStop()}
function move(i){hasStarted=true;stop();step=(i+4)%4;window.YPlayer?.snap();figure()}
function tick(){
 if(window.YPlayer?.active){YPlayer.start();return}
 clearTimeout(t)
 t=setTimeout(()=>{
 if(!playing)return
 if(step===3&&!repeat){stop();return}
 step=(step+1)%4;figure();tick()
 },1250/rate)
}
let hasStarted=false
function togglePlay(){
 if(playing){stop();return}
 speechStop()
 if(window.YPlayer?.active){playing=true;playUI();tick();return}
 if(step===3||(!hasStarted&&step===2)){step=0;figure()}
 hasStarted=true;playing=true;playUI();tick()
}
$('#play').onclick=togglePlay
$('#prev').onclick=()=>move(step-1)
$('#next').onclick=()=>move(step+1)
$$('.steps button').forEach((e,i)=>e.onclick=()=>move(i))
$('#loop').onclick=()=>{repeat=!repeat;press('#loop',repeat);toast(repeat?'已開啟循環播放':'已關閉循環播放')}
$('#guide').onclick=()=>{guides=!guides;press('#guide',guides);figure()}
$('#bone').onclick=()=>{speechStop();bones=!bones;press('#bone',bones);figure()}
$('#demo').onclick=()=>{move(0);window.YPlayer?.rewind();togglePlay()}
const panel=$('#panel'), content=$('#content')
function show(title,html){
 if(typeof releaseTools==='function') releaseTools()
 if(panel.open) panel.querySelector('#sheetBack').hidden=true;stop();$('#panelTitle').textContent=title;content.innerHTML=html
 if(!panel.open){panel.querySelector("#sheetBack").hidden=true;panel.showModal()}
 panel.scrollTop=0
}
$('#close').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel&&e.clientY<panel.getBoundingClientRect().top)panel.close()}
$('#speed').onclick=()=>{
 const was=playing
 const continuous=window.YPlayer?.active
 show(continuous?'動畫播放速度':'分解圖播放速度',(continuous?'<p>1× 是教學節奏。用 0.25× 看動作銜接，或拖曳進度條停在任一刻。</p>':'<p>每次顯示一張動作圖，放慢速度能延長每張圖的停留時間。</p>')+[1,.5,.25].map((v,i)=>'<button class="block '+(v===rate?'chosen':'')+'" data-rate="'+v+'">'+v+'×　'+['一般速度','慢速','逐步觀察'][i]+'</button>').join(''))
 $$('[data-rate]').forEach(b=>b.onclick=()=>{rate=+b.dataset.rate;$('#speed span').textContent=rate+'×';panel.close();if(was){playing=true;playUI();tick()}})
}
const mistakes=[
 ['未到位就拉拍','球落在頭後方，揮拍時身體往後倒。','及早側身移到球後，舉起左手追蹤來球。'],
 ['只靠手臂硬拉','握拍從頭到尾都很緊，轉體與揮拍脫節。','先轉髖、轉肩，讓手肘帶動前臂，再加速。'],
 ['接觸點太低','等球降到身旁才打，球路容易偏平。','先用半力練習，找右肩前上方能舒服伸展的擊球點。'],
 ['殺完留在原地','揮完拍就停住看球，下一拍追不上。','順勢收拍，恢復平衡並重新架拍，觀察搭檔和對手。']
]
$('#mistakes').onclick=()=>{
 if(!current.board)return compare78(current.id,step)
 show('常見錯誤對照','<p>比較每個階段的狀況，點選下方按鈕回到對應步驟。</p>'+(current.id==='smash'?mistakes:frames.map(f=>[f.name,f.error,f.cue])).map(([title,no,yes],i)=>'<div class="card '+(i===step?'chosen':'')+'"><b>'+format(i+1)+'　'+title+'</b><div class="no">'+no+'</div><div class="yes">'+yes+'</div><button class="block" data-go="'+i+'">查看'+frames[i].name+'</button></div>').join(''))
 $$('[data-go]').forEach(b=>b.onclick=()=>{panel.close();move(+b.dataset.go)})
}
function link(title,detail,href){
 return '<a class="card" target="_blank" rel="noopener noreferrer" href="'+(href.startsWith('https')?href:'https://www.youtube.com/watch?v='+href)+'"><span><b>'+title+'</b><small>'+detail+'</small></span>'+icon('open')+'</a>'
}
$('#videos').onclick=()=>show('真人教學','<p>連網後可開啟原作者的 YouTube 影片，對照 Yuna 的分解圖。</p>'+
link('殺球的擊球點與發力','黃嘉欣羽球小教室　中文','H5sQqae5HF4')+
link('殺球動作要領與下一拍','黃嘉欣羽球小教室　中文','K65OpygdIHA')+
link('雙打連續進攻步法','Bonny 波力羽球　中文','K5cmaZuib6w')+
link('Smash Tutorial 力量與時機','Badminton Insight　英文','H7kpZ9inc10')+
link('雙打後場怎麼選球路？','Badminton Insight　從 01:35 開始','QLYJJ3Jpzsc&t=95s')+
'<h3>延伸圖解</h3>'+link('正手殺球分步教學','Badminton Insight　英文圖文','https://badminton-insight.com/how-to-smash-in-badminton/'))
document.addEventListener('keydown',e=>{if(e.target.type==='range'||panel.open||$('main').dataset.page!=='smash')return;if(e.key==='ArrowLeft')move(step-1);if(e.key==='ArrowRight')move(step+1);if(e.code==='Space'&&e.target===document.body){e.preventDefault();togglePlay()}})
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
Object.values(art).forEach(url=>{const preload=new Image();preload.src=url})
$('#portrait').src=art.other
playUI()
const videos=[{"id":"A01","v":"dJzAxkjDiuY","category":"站位分工","problem":"挑球後要退去哪裡？","teacher":"瓜仔羽毛球教室","lang":"粵語","term":"Lift and recover","focus":"留意挑高後，前場球員退到哪一側。片名註明有英文字幕。","people":2,"task":"一人模擬挑球，搭檔補另一側。左右各走 5 次。","title":"[🏸瓜仔羽毛球篇EP.11] | 雙打基本走位 | 遲啲會拍條Q&A, 大家快啲留言問問題啦| 瓜仔羽毛球教室 | 廣東話教學with English subtitle | Poon Lok Yan","cuts":[]},{"id":"A02","v":"5nu8jVpQPQM","category":"站位分工","problem":"中間球該誰接？","teacher":"樂體育 Luv sports Media","lang":"中文","term":"Middle coverage","focus":"看李黛安示範中路防守，留意兩支球拍何時可能相撞。","people":3,"task":"一人慢速餵中路，另外兩人先喊聲再接，記錄 10 球中有幾次搶拍或漏球。","title":"打到中間的球誰來接？-羽球雙打基本移動與站位#李黛安#羽球教學#雙打站位#左手握拍","cuts":[]},{"id":"A03","v":"HtMyJatnImM","category":"站位分工","problem":"前後站、左右站怎麼換？","teacher":"JNICE SPORTS","lang":"中文","term":"Doubles formation","focus":"看葉小夫示範隊形轉換，特別追蹤沒碰球的搭檔。","people":2,"task":"一人喊「挑高」或「下壓」，兩人同步變換隊形，停住檢查空檔。","title":"「教練！隊友又來搶我的球啦！」😡 三分鐘搞懂雙打跑位基礎&進階觀念 | 羽球學堂 |  feat.葉小夫","cuts":[]},{"id":"A04","v":"A4xJY0GiFic","category":"站位分工","problem":"對手移到邊線，兩人怎麼守？","teacher":"Badminton Famly","lang":"英文","term":"Defensive shift","focus":"觀察攻擊者橫向移動時，防守兩人的相對位置。","people":3,"task":"一人在對場兩個後角移動，兩名防守者同步調整，停下檢查中路。","title":"Doubles Defense Tactics - Positioning","cuts":[]},{"id":"A05","v":"3Eynosv63sQ","category":"站位分工","problem":"雙打戰術有哪些基本概念？","teacher":"BWF Development","lang":"英文","term":"Doubles tactics","focus":"世界羽聯一級教練教材的雙打導論，適合和搭檔統一用語。","people":2,"task":"輪流畫出攻守站位，再向搭檔說明自己負責的區域。","title":"CE1M8V5 - Tactics - Doubles introduction","cuts":[]},{"id":"B01","v":"B5jYxYMhYtM","category":"發接發","problem":"反手短發容易冒高？","teacher":"黃嘉欣羽球小教室","lang":"中文","term":"Backhand low serve","focus":"對照拿球位置、引拍幅度以及放球的時機。","people":1,"task":"放兩個落點標記，朝左右發球區各發 10 顆，分別記錄落點。","title":"黃嘉欣羽球小教室_雙打反拍發小球_20191213","cuts":[]},{"id":"B02","v":"Voay2EDsFx0","category":"發接發","problem":"發完球，拍子該跟到哪裡？","teacher":"Bonny 波力羽球","lang":"中文","term":"First three shots","focus":"看接發後拍頭怎麼跟著來球調整，雙腳何時再次啟動。","people":2,"task":"發短球、接發、回第三拍就停。互換角色，各做 8 組。","title":"羽球發球、接發球技巧！關鍵前三拍，製造得分機會！｜羽球教學：發接發的訣竅，羽球拍舉起來去跟下一顆球｜羽毛球發接發教學","cuts":[]},{"id":"B03","v":"y8pd9IDlwZM","category":"發接發","problem":"怎麼用落點安排下一拍？","teacher":"Gronya Somerville","lang":"英文","term":"Serve placement","focus":"比較一般雙打與混雙的發球、接發落點如何影響開局。","people":2,"task":"分別發向中線和外側，記錄同一位接球者最常回哪裡。","title":"Tactics: Where to serve and return to for doubles and mixed doubles","cuts":[]},{"id":"B04","v":"MZbHMXMidyI","category":"發接發","problem":"接發能把對手調離原位嗎？","teacher":"PB Djarum","lang":"印尼文","term":"Return of serve","focus":"看 Christian Hadinata 如何用接發落點迫使對方移位。","people":2,"task":"試推中路和兩側，觀察發球者在哪種落點需要移動最遠。","title":"Tips & Tricks Bermain di Sektor Ganda ala Christian Hadinata","cuts":[]},{"id":"B05","v":"afO82sELGHE","category":"發接發","problem":"第三拍誰來補？","teacher":"Basicfeather","lang":"英文","term":"Third-shot coverage","focus":"追蹤發球方如何分工，爭取第三拍主動權。","people":3,"task":"一人接發，發球方兩人先約定回球分工，接完第三拍就重來。","title":"The SECRET Behind Covering The 3rd Shot In Doubles | Presented by Basic Feather | Badminton tutorial","cuts":[]},{"id":"B06","v":"vajC2XEJOC8","category":"發接發","problem":"被偷發後場時怎麼回？","teacher":"The Badminton Zone","lang":"英文","term":"Flick serve return","focus":"分開觀察起始站姿、後移、回球選擇及回位。","people":2,"task":"搭檔隨機發短球或偷後場，接完先回位再換球。","title":"Returning a flick serve technique | Doubles Badminton","cuts":[]},{"id":"B07","v":"ksGDXRVpJeI","category":"發接發","problem":"接發只有回小球一種選擇？","teacher":"Badminton Insight","lang":"英文","term":"Men’s doubles returns","focus":"以男雙為例，觀察直線、中路和兩人之間的接發路線。","people":2,"task":"選兩條接發路線各試 6 球，記錄對手有幾次只能挑高。","title":"The 5 Best RETURNS OF SERVE To Play In Men’s Doubles - Badminton Strategy","cuts":["00:26 接發站位","01:10 直線接發後移位","02:50 兩人之間的空檔","03:49 推中路","05:42 迫使對方挑球","07:49 假動作"]},{"id":"C01","v":"uZm-ZHY_XnU","category":"前場封網","problem":"站在網前卻攔不到球？","teacher":"安東羽球","lang":"中文","term":"Interception","focus":"先看三個抓球觀念，再比較兩位球友做練習時的起步。","people":2,"task":"慢速餵直線或斜線，能提早碰到球就算一次，先不要求得分。","title":"祕技公開：雙打網前進化，不可能再攔不到球｜素人實測你會遇到的問題｜素人改造系列｜安東羽球","cuts":["00:13 前場抓球的三個觀念","04:18 第一位球友練習","06:47 第二位球友練習","08:22 左半區跨步問題"]},{"id":"C02","v":"4Hm4TYJpjPA","category":"前場封網","problem":"怎麼預判對方下一拍？","teacher":"Jacobs Badminton","lang":"英文","term":"Anticipation","focus":"把自己上一拍的落點和對手回球方向一起看。","people":2,"task":"一人推球後預判回球方向，搭檔選擇直線或斜線，打完再對答案。","title":"Anticipate At The Net In Doubles - Dos and Don'ts","cuts":[]},{"id":"C03","v":"5VNL43j0-XI","category":"前場封網","problem":"正手放網常浮起來？","teacher":"Badminton Insight","lang":"英文","term":"Forehand net shot","focus":"分開看架拍及持拍手和步法如何配合。","people":2,"task":"固定餵正手網前球 10 顆，比較每球過網高度和落點。","title":"How To Play A Perfect Doubles Net Shot EVERY TIME - Forehand Side","cuts":["00:24 正手架拍","02:04 持拍手與步法","03:44 放網練習"]},{"id":"C04","v":"vmBLaPy75Uc","category":"前場封網","problem":"正反手挑球深度差很多？","teacher":"Basicfeather","lang":"英文","term":"Net lift","focus":"從左右交替練到隨機餵球，觀察兩側最後一步和拍面。","people":2,"task":"先左右交替餵 10 球，再隨機餵 10 球，比較進入後場的次數。","title":"How to Practice the NET LIFT in Badminton | Presented by Basic Feather","cuts":["00:45 左右交替挑球","02:35 隨機挑球"]},{"id":"C05","v":"TUBMglwU1_s","category":"前場封網","problem":"第一拍封到，第二拍跟不上？","teacher":"North Star Creation","lang":"日文","term":"Front-court follow-up","focus":"看正手壓向中路後，如何移到另一側接續攔截。","people":2,"task":"餵球者先給正手，再給另一側。兩拍一組，換邊再試。","title":"【バドミントン練習メニュー】ダブルス前衛ノック","cuts":[]},{"id":"D01","v":"cWU5ZLa8U60","category":"中場平抽","problem":"正反手來不及換握？","teacher":"黃嘉欣羽球小教室","lang":"中文","term":"Grip change","focus":"看食指和拇指如何轉動拍柄，注意其餘手指的配合。","people":1,"task":"先慢速換握 20 次，再對牆做正反手交替。","title":"黃嘉欣羽球小教室_正反拍轉換練習_20200207","cuts":[]},{"id":"D02","v":"Fvz_SJbQ5b0","category":"中場平抽","problem":"平抽揮太大，第二拍來不及？","teacher":"How視頻","lang":"中文","term":"Flat drive","focus":"觀察短揮拍如何配合正反手交替，特別看球偏低時的拍面。","people":2,"task":"半場慢速平抽，先求連續 10 拍，再變換方向。","title":"羽毛球如何打平抽球？|羽毛球技巧Badminton Technique：Badminton Drive","cuts":[]},{"id":"D03","v":"VICxkR6BijI","category":"中場平抽","problem":"反手平抽怎麼控制落點？","teacher":"Badminton Insight","lang":"英文","term":"Backhand drive","focus":"從腳步、技術到落點，再比較單球和多球練法。","people":2,"task":"選兩個目標區，反手平抽各 8 球，記錄哪一側偏差較大。","title":"How To Perfect Your Backhand Drive - A step-by-step tutorial!","cuts":["00:25 腳步","01:14 反手平抽技術","02:56 落點選擇","04:19 多球練習","04:44 單球練習","05:00 對牆擊球","05:12 兩拍組合"]},{"id":"D04","v":"6QvdrPDAoe8","category":"中場平抽","problem":"球到正手側，反手還能擋嗎？","teacher":"Badminton Famly","lang":"英文","term":"Backhand drive","focus":"看正手側用反拍處理平球的特定情境，留意球與身體的距離。","people":2,"task":"慢速餵身前到正手側，找出自己需要切換正拍的距離。","title":"Flat Drive Backhand in Forehand Side, Badminton","cuts":[]},{"id":"E01","v":"xRv1JLg4NMM","category":"後場進攻","problem":"長球總是到不了底線？","teacher":"Badminton Insight","lang":"英文","term":"Forehand clear","focus":"先對照準備和擊球，再比較三種長球的高度與用途。","people":2,"task":"搭檔餵高球，先定點打 10 顆，再加後移，分兩組看深度。","title":"Forehand Clear Tutorial - How To Improve Your Technique, Timing and POWER In Badminton!","cuts":["00:28 準備動作","02:25 擊球動作","04:50 三種長球","06:00 四種練習"]},{"id":"E02","v":"H5sQqae5HF4","category":"後場進攻","problem":"殺球只靠手臂？","teacher":"黃嘉欣羽球小教室","lang":"中文","term":"Smash","focus":"比較長球和殺球的擊球位置，觀察身體轉動與揮拍的先後。","people":2,"task":"同一落點交替打長球和半力殺球，請搭檔觀察擊球位置。","title":"女生也能殺出鏗鏘有力的球 殺球教學 - 黃嘉欣羽球小教室","cuts":[]},{"id":"E03","v":"mvE_2rk0KXk","category":"後場進攻","problem":"切球一出手就被看穿？","teacher":"VICTOR Taiwan","lang":"中文","term":"Drop shot","focus":"看周教練的示範，比較長球與切球在出手前的相似處。","people":2,"task":"相同準備動作隨機打長、切，請搭檔猜球路並記錄猜中幾次。","title":"VICTOR周教練教室─羽球特定球路訓練：切球","cuts":[]},{"id":"E04","v":"5m2_gkfrF24","category":"後場進攻","problem":"反手出力卻打不遠？","teacher":"黃嘉欣羽球小教室","lang":"中文","term":"Backhand power","focus":"對照反手挑球與後場出力，留意拇指、手肘和前臂。","people":2,"task":"先從中場反手回深球，再移到後場，找出容易失去控制的位置。","title":"反拍總是打不遠？正確反手發力教學 【黃嘉欣羽球小教室】","cuts":[]},{"id":"E05","v":"K5cmaZuib6w","category":"後場進攻","problem":"殺球後怎麼跟進？","teacher":"Bonny 波力羽球","lang":"中文","term":"Attack follow-up","focus":"看後場移至中場和網前的銜接步法，注意同伴是否已在前場。","people":2,"task":"餵一深一短，先半力下壓再上前，兩拍後重新開始。","title":"羽球雙打攻擊技巧，連續進攻銜接步法｜雙打進攻銜接技巧：兩個墊步是流暢攻擊關鍵｜殺球後從後場到中場、再從中場到網前｜羽毛球步伐","cuts":[]},{"id":"F01","v":"MFEF2l3X_P8","category":"接殺防守","problem":"接殺時該怎麼準備？","teacher":"楊濟鍇 Kyle Yang","lang":"中文","term":"Smash defence","focus":"只追蹤防守者，觀察對手擊球前拍頭和身體的位置。","people":2,"task":"一人固定方向輕殺 10 球，另一人每次回球後重新架拍。","title":"羽球雙打接殺球(防守)｜【楊教練的羽球課Badminton Training】","cuts":[]},{"id":"F02","v":"FgAGrTbuiBY","category":"接殺防守","problem":"接殺之前，怎麼站、怎麼握？","teacher":"Olympic Games","lang":"英文","term":"Defensive stance","focus":"看 Marcus Ellis 和 Lauren Smith 示範防守站姿、握拍與打牆練習。","people":1,"task":"對牆連續短擋 20 秒，換一次站距，比較哪次更容易接下一拍。","title":"How to improve your badminton defense technique ft. Marcus Ellis & Lauren Smith | Olympians' Tips","cuts":[]},{"id":"F03","v":"dA6e1CjKLiM","category":"接殺防守","problem":"防守一定要把球回給殺球者嗎？","teacher":"安東羽球","lang":"中文","term":"Defensive placement","focus":"觀察直線與斜線分球，想想對方前場球員正在封哪裡。","people":2,"task":"固定來球方向，交替擋直線和斜線，比較出界和掛網次數。","title":"雙打防守一擊必勝技巧｜雙打防守&分球觀念｜Badminton Double Defend｜安東羽球教室","cuts":[]},{"id":"F04","v":"h6mAB8_dEEU","category":"接殺防守","problem":"兩個人如何練連續防守？","teacher":"The Badminton Zone","lang":"英文","term":"Defence routines","focus":"觀察兩人如何安排連續攻守練習，以及每拍之間的準備。","people":2,"task":"攻方用可連續回擊的速度下壓，守方連接 5 拍後換人。","title":"How to practice your DOUBLES DEFENCE","cuts":[]},{"id":"G01","v":"fwMAZeMkscM","category":"步法輪轉","problem":"上網後卡住，下一步太慢？","teacher":"黃嘉欣羽球小教室","lang":"中文","term":"Split step","focus":"看左右前場的起動步、後腳跟進與回位節奏。","people":1,"task":"左右交替上網，每次回位後直接銜接下一次啟動。","title":"黃嘉欣羽球小教室_兩邊前場起動步_20221007","cuts":["02:45 上網時後腳的跟進"]},{"id":"G02","v":"n5p6DA6ZjkM","category":"步法輪轉","problem":"單一步法會做，連起來就亂？","teacher":"Badminton Insight","lang":"英文","term":"Footwork combinations","focus":"先選一組移動，再對照最後的回位章節。","people":1,"task":"跟一組步法做 5 次，最後一次停住，檢查能否往兩側再次起動。","title":"The Secret To Fast Footwork In Doubles","cuts":["00:47 第一組步法","02:50 第二組步法","04:49 第三組步法","06:45 第四組步法","08:14 回位位置"]},{"id":"G03","v":"fzPSlRAT99s","category":"步法輪轉","problem":"擋網後，誰該往前跟？","teacher":"Tobias Wadenka","lang":"英文","term":"Block and follow-up","focus":"與 Gronya Somerville 合作。先看防守站位，再看擋網之後的跟進。","people":3,"task":"一人對面輕壓，防守兩人擋網後定格，確認誰顧前場、誰補後場。","title":"Badminton Tactics: How to Position in Doubles and Mixeddoubles - with Gronya Somerville","cuts":["00:36 攻守隊形","01:46 輪轉","03:10 防守站位","04:10 進攻範圍","05:25 前場球員的任務","07:14 擋網後跟進"]},{"id":"G04","v":"ChA7xNT7h-o","category":"步法輪轉","problem":"平抽時，兩個人都想往前？","teacher":"full-swing","lang":"英韓文","term":"Partnership","focus":"比較接發與平抽相持時的分工，觀察搭檔和對手在哪裡。","people":2,"task":"慢速無球走位，一人向前跨一步，另一人指出場上空檔並移位。","title":"Doubles Positioning Basics: Who Takes the Front, Who Takes the Back","cuts":["01:55 站位","05:53 觀察對手","09:50 搭檔配合","12:14 移動時機"]},{"id":"G05","v":"tQhnKYxvd0g","category":"步法輪轉","problem":"前場球員怎麼換到後場？","teacher":"마형TV","lang":"韓文","term":"Attacking rotation","focus":"聚焦前場球員向後移動的輪轉，觀察兩人何時交換工作。","people":2,"task":"從前後站位慢走一次換位，先說清楚啟動訊號，再交換角色。","title":"[배드민턴 레슨]상급 복식으로 가기 위한 공격 로테이션! 복식 경기에서 로테이션은 필수 입니다. 필수!","cuts":[]},{"id":"G06","v":"QLYJJ3Jpzsc","category":"步法輪轉","problem":"搭檔被逼到後角怎麼補？","teacher":"Badminton Insight","lang":"英文","term":"Rear-court cover","focus":"男雙範例。對照後場需要支援時的換位與守轉攻的兩種走法。","people":4,"task":"對手交替挑到兩個後角，攻方溝通是否換位，回合結束後再討論。","title":"How To ATTACK + ROTATE In Men’s Doubles - Badminton Tactics You Need To Know","cuts":["00:58 各自負責哪一球","01:35 後場選擇球路","04:05 前場選擇球路","05:02 後場需要支援","06:09 避免打到搭檔","07:05 維持進攻壓力","07:55 守轉攻第一種走法","08:41 守轉攻第二種走法","10:09 培養默契"]},{"id":"H01","v":"RB28Owopbno","category":"組合練習","problem":"自己一人怎麼練防守反應？","teacher":"Howard Shu","lang":"英文","term":"Wall drill","focus":"先看站位和動作，再從三個打牆練習中選一項。","people":1,"task":"每輪 20 秒，做 3 輪，記錄最長連續回擊拍數。","title":"Badminton Training - Wall Defensive Drill","cuts":["01:06 打牆站位和動作","02:22 三項打牆練習"]},{"id":"H02","v":"E7haTIAWnLg","category":"組合練習","problem":"空間有限，如何練正反手？","teacher":"邱利昌","lang":"中文","term":"Wall practice","focus":"黃仲軒老師講解有限空間裡的對牆正反手擊球。","people":1,"task":"在允許打牆且淨空的區域，分別練正手、反手與交替擊球。","title":"羽球對牆擊球教學","cuts":[]},{"id":"H03","v":"INcLU8H7_jM","category":"組合練習","problem":"三人到場怎麼練輪轉？","teacher":"楊濟鍇 Kyle Yang","lang":"中文","term":"Two against one","focus":"比較半場一打二與全場輪轉，留意雙人端如何分工。","people":3,"task":"一人守半場，兩人練銜接，每 6 球更換單人端。","title":"半場一打二 全場輪轉練習｜【楊教練的羽球課Badminton Training】","cuts":[]},{"id":"H04","v":"ahYBKV5kaEw","category":"組合練習","problem":"四個人到齊，怎麼練到實戰？","teacher":"Badminton Insight","lang":"英文","term":"Doubles drills","focus":"從十種練法中選平抽、壓力防守和接發第三拍三段。","people":4,"task":"先兩兩平抽，再四人只打前三拍，最後打一局並記錄開局失誤。","title":"10 Drills To Improve Your Doubles Game","cuts":["00:18 殺球與回擋","01:03 後場與中場","01:59 中場平抽","02:34 中場控制","03:10 全場分區對抗","03:44 向下推壓","04:11 壓力防守","05:03 接發與第三拍","05:39 網前一上一下","06:17 網前反應"]}]
// Shared route, appearance and trainer portrait
Object.assign(paths,{
 home:'<path d="M3 10 12 2.3 21 10v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z"/>',
 me:'<circle cx="12" cy="7" r="4.8"/><path d="M2.5 21a9.6 8 0 0 1 19 0Z"/>',
 list:'<rect x="3" y="4" width="18" height="17.5" rx="3"/><path d="M8 2v4m8-4v4m-8 8 2.6 2.6L16 11"/>',
 search:'<circle cx="10.3" cy="10.3" r="7.7"/><path d="m16 16 5.5 5.5"/>',
 time:'<circle cx="12" cy="12" r="9.5"/><path d="M12 5v7h5"/>',
 people:'<circle cx="8.3" cy="7.4" r="3.5"/><path d="M1 20a7.3 6 0 0 1 14.6 0ZM15 4a3.5 3.5 0 0 1 0 7m2 3a6 6 0 0 1 5.5 6h-3"/>',
 racquet:'<ellipse cx="15.5" cy="8.4" rx="5.4" ry="7.3" transform="rotate(40 15.5 8.4)" fill="currentColor" fill-opacity=".14"/><path d="m11 14-8 8m1.1-1.2 3-3" stroke-width="2.5"/>',
 share:'<path d="M7 8H5.5A1.5 1.5 0 0 0 4 9.5v11A1.5 1.5 0 0 0 5.5 22h13a1.5 1.5 0 0 0 1.5-1.5v-11A1.5 1.5 0 0 0 18.5 8H17M12 15V2m-4 4 4-4 4 4"/>',
 nextSmall:'<path d="m9 5 7 7-7 7"/>', check:'<path d="m3.5 12 6 6L21 6"/>',
 info:'<circle cx="12" cy="12" r="9.25"/><path d="M12 11v5m0-9v.2"/>'
})
const root=$('main'),coachURL='img/yuna.webp'
for(const [key,sel] of [['--darkArt','.night'],['--lightArt','.day']]) document.documentElement.style.setProperty(key,'url("'+$('.brand '+sel).src+'")')
$$('.coach img').forEach(n=>n.src=coachURL)
$$('[data-icon]').forEach(n=>n.innerHTML=icon(n.dataset.icon))
for(const [id,n,txt] of [['toHome','home','首頁'],['toPractice','list','練習'],['saved','fav','收藏'],['me','me','我的'],['install','share',''],['sheetBack','back','']]) $('#'+id).innerHTML=icon(n)+'<span>'+txt+'</span>'
const on=(id,cb)=>$('#'+id).onclick=cb
const zones=['左前場','右前場','左中場','右中場','左後場','右後場']
const skillSets=[
 [['反手挑球','Backhand Lift','C04'],['網前封球','Net Kill','C01'],['上網步法','Net Footwork','G01']],
 [['正手放網','Forehand Net Shot','C03'],['正手挑球','Forehand Lift','C04'],['網前預判','Anticipation','C02']],
 [['反手平抽','Backhand Drive','D03'],['接殺準備','Smash Defence','F01'],['擋網跟進','Block & Follow','G03']],
 [['正手平抽','Forehand Drive','D02'],['正反手換握','Grip Change','D01'],['平抽輪轉','Drive Rotation','G04']],
 [['反手長球','Backhand Clear','E04'],['後場補位','Rear Coverage','G06'],['前後輪轉','Rotation','G05']],
 [['正手長球','Forehand Clear','E01'],['正手殺球','Forehand Smash','smash'],['正手切球','Forehand Drop Shot','E03']]
]
const byID=id=>videos.find(v=>v.id===id)
zone=Number(read('area',5))
if(!Number.isInteger(zone)||!zones[zone])zone=5
// Absolute landmark coordinates in each 1254 px atlas, including each individual grip.
// Layout position, floor, scale; grip end, cone; right shoulder, elbow and wrist,
// near hip, knee, ankle; far hip, knee and ankle. Optional trim window.
const poses={
 d1:['drive',0,311,618,213,.397,416,316,474,222,298,184,301,299,389,295,269,323,215,404,146,549,343,327,466,409,448,530],
 d2:['drive',1,938,618,215,.397,1065,271,1053,184,904,211,951,262,1031,259,887,332,871,399,796,546,955,336,1068,420,1053,533],
 d3:['drive',2,300,1244,182,.397,457,822,542,765,307,809,367,816,439,811,251,970,178,1092,123,1159,313,963,427,1056,438,1177],
 d4:['drive',3,938,1239,184,.397,1065,999,1158,1001,920,870,974,954,1044,976,863,996,818,1026,745,1174,963,987,1079,1041,1084,1157],
 g1:['guard',0,321,622,211,.411,292,283,356,215,278,163,253,258,288,261,285,331,254,458,201,558,355,329,424,459,417,552],
 g2:['guard',1,947,614,208,.408,934,340,1006,262,897,201,866,304,915,319,887,350,816,446,745,558,980,344,1090,444,1139,551],
 g3:['guard',2,305,1236,178,.398,491,899,561,840,299,872,379,898,459,887,231,995,204,1047,89,1154,328,993,458,1060,495,1167],
 g4:['guard',3,943,1244,225,.413,1086,750,1065,685,1013,778,1117,803,1109,741,919,948,882,1071,798,1169,995,951,1078,1045,1064,1177],
 n1:['net',0,263,613,195,.394,398,222,435,151,309,171,294,258,369,219,220,331,204,472,120,491,267,324,363,400,331,544,[0,0,531,630]],
 n2:['net',1,900,580,154,.376,1176,193,1235,167,967,224,1060,225,1147,202,870,374,756,458,641,517,935,385,1040,370,1053,521,[543,0,711,627]],
 n3:['net',2,290,1202,171,.377,499,985,587,1028,354,859,418,927,494,976,233,963,174,1057,69,1116,306,964,425,960,441,1142],
 n4:['net',3,934,1210,170,.377,1140,996,1221,1034,1023,833,1082,914,1140,973,886,957,796,1064,683,1128,950,961,1061,969,1057,1146,[615,628,639,626]],
 f1:['front',0,330,625,211,.408,182,302,138,231,270,183,251,273,201,285,306,342,248,457,198,565,375,342,460,462,466,557,[0,0,628,630]],
 f2:['front',1,934,625,223,.408,774,200,792,117,892,179,805,228,788,201,898,341,837,454,785,558,979,341,1066,458,1087,563,[627,0,627,628]],
 f3:['front',2,350,1248,242,.407,142,807,65,762,287,804,220,803,151,791,303,969,258,1061,195,1190,386,968,480,1090,511,1157,[0,634,626,620]],
 f4:['front',3,928,1244,225,.405,708,718,683,640,851,815,796,760,732,716,919,981,843,1047,825,1176,1003,982,1078,1088,1147,1166,[625,631,629,623]],
 o1:['over',0,305,632,243,.462,239,74,258,11,305,216,269,148,248,91,309,360,262,485,177,557,362,353,412,464,394,592,[0,0,622,642]],
 o2:['over',1,920,631,220,.462,1031,108,1084,53,911,208,975,164,1019,119,873,362,810,496,742,555,938,358,1009,462,989,591,[628,0,626,634]],
 o3:['over',2,302,1240,199,.44,433,937,506,959,308,819,359,873,422,911,268,962,233,1099,151,1158,337,955,396,1055,392,1191,[0,647,628,607]],
 o4:['over',3,937,1243,211,.461,1104,686,1125,637,969,782,1042,743,1102,692,916,948,866,1081,778,1171,982,953,1045,1066,1040,1187,[625,633,629,621]]
}
Object.assign(art,{drive:'img/drive.webp',front:'img/front.webp',net:'img/net.webp',over:'img/over.webp',guard:'img/guard.webp'})
const arcLabel={deep:'高遠到後場',drop:'輕落前場',drive:'平快過網',lift:'往上送深',block:'卸力擋短',net:'貼網落下',kill:'高點下壓',smash:'向下突擊',feet:'上網回位',grip:'換握接球'}
function frameFor(key){
 if(key==='a'||key==='b'){
  const f=smashFrames[key==='a'?0:1],sc=.242
  return {...f,box:[170,367-(key==='a'?1234:1226)*sc,627*sc,1254*sc],shadow:[244,364,79],joints:[0,1,2,6,8,10,7,9,11,5].map(i=>f.pts[i])}
 }
 const [src,q,c,foot,mid,s,bx,by,tx,ty,...rest]=poses[key]
 const clip=rest[18]||[q%2*627,q<2?0:627,627,627]
 const [a,b,w,h]=clip,local=(u,v)=>[u-a,v-b]
 const y=368-(foot-b)*s,x=mid-(c-a)*s
 const joints=Array.from({length:9},(_,i)=>local(rest[i*2],rest[i*2+1]))
 return {src,box:[x,y,w*s,h*s],clip,butt:local(bx,by),cone:local(tx,ty),cut:'',shadow:[mid,364,Math.min(131,Math.max(57,Math.abs(rest[16]-rest[10])*s*.55))],joints}
}
function overlayBody(pts){
 const links=[[0,3,6,0],[3,4,5],[6,7,8],[0,1,2]]
 return '<g stroke-linecap="round" stroke-linejoin="round">'+links.map((a,i)=>[5,2.7].map(w=>'<polyline points="'+a.map(j=>pts[j].join(',')).join(' ')+'" stroke="'+(w===5?'#220f46a6':i===3?'#ffab49':'#71fff1')+'" fill="none" stroke-width="'+w+'"/>').join('')).join('')+pts.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+(i<3?'#ff9228':'#7b45c5')+'" stroke="white" stroke-width="1.6"/>').join('')+'</g>'
}
function bodySVG(f){
 const [x,y,w,h]=f.box,[a,b,sw,sh]=f.clip
 const [sx,sy,sr]=f.shadow,hit=f.focus==='hit',left=f.left||f.pose[0]==='f'
 if(f.fullArt){
  let m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="shade"><stop stop-color="#220646" stop-opacity=".38"/><stop offset="1" stop-color="#25013c" stop-opacity="0"/></radialGradient><clipPath id="playerClip"><rect width="'+sw+'" height="'+sh+'"/></clipPath></defs><ellipse cx="'+sx+'" cy="'+sy+'" rx="'+sr+'" ry="10" fill="url(#shade)"/>'
  m+='<g class="art"><g transform="translate('+x+' '+y+') scale('+(w/sw)+')"><g clip-path="url(#playerClip)"><image x="'+(-a)+'" y="'+(-b)+'" width="'+f.atlasW+'" height="'+f.atlasH+'" href="'+art[f.src]+'"/></g></g></g>'
  if(hit&&f.contact){
   const [hx,hy]=f.contact
   m+='<g transform="translate('+hx+' '+hy+')">'+(guides?'<circle r="12" fill="#ffb56533" stroke="#ff962e" stroke-width="2.3"/>':'')+
   '<g transform="rotate('+(left?211:hx>350?-73:hy<43?-8:-33)+')" stroke="#804bbe" stroke-width=".95" fill="#f7efff" stroke-linejoin="round"><path d="M5 -3L22 -8Q26 0 22 8L5 3Z"/><path d="M5-2L23-4M5 2L23 4M4 0H24M14 -5V5M5-3H2a3.2 3.2 0 0 0 0 6H5Z"/><path d="M6 -3.5V3.5" stroke-width="2.2"/></g></g>'
   if(guides)m+=label(f.desc,[left?68:332,Math.max(40,Math.min(180,hy+10))],f.contact)
  }
  return m+'</svg>'
 }
 const project=([u,v])=>[x+u*w/sw,y+v*h/sh]
 const gear=equipment(f,project),j=f.joints.map(project)
 let m='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="shade"><stop stop-color="#220646" stop-opacity=".38"/><stop offset="1" stop-color="#25013c" stop-opacity="0"/></radialGradient><clipPath id="playerClip"><path clip-rule="evenodd" fill-rule="evenodd" d="M0 0H'+sw+'V'+sh+'H0Z '+f.cut+'"/></clipPath></defs><ellipse cx="'+sx+'" cy="'+sy+'" rx="'+sr+'" ry="10" fill="url(#shade)"/>'
 m+='<g class="art">'+(f.behind?gear.shape:'')+'<g transform="translate('+x+' '+y+') scale('+(w/sw)+')"><g clip-path="url(#playerClip)"><image x="'+(-a)+'" y="'+(-b)+'" width="1254" height="1254" href="'+art[f.src]+'"/></g></g>'+(f.behind?'':gear.shape)+'</g>'
 const point=f.pose==='a'?project(f.to):hit||f.focus==='head'?gear.head:f.focus==='hand'?[(gear.ox+project(f.cone)[0])/2,(gear.oy+project(f.cone)[1])/2]:j[+f.focus]
 if(bones)m+=overlayBody(j.slice(0,9))
 if(hit||f.pose==='s2'){
 const [hx,hy]=gear.head
 m+='<g transform="translate('+hx+' '+hy+')">'+(guides&&hit?'<circle r="12" fill="#ffb56533" stroke="#ff962e" stroke-width="2.3"/>':'')+
 '<g transform="rotate('+(f.pose?.startsWith('s')?-94:left?211:hx>350?-73:hy<43?-8:-33)+')" stroke="#804bbe" stroke-width=".95" fill="#f7efff" stroke-linejoin="round"><path d="M5 -3L22 -8Q26 0 22 8L5 3Z"/><path d="M5-2L23-4M5 2L23 4M4 0H24M14 -5V5M5-3H2a3.2 3.2 0 0 0 0 6H5Z"/><path d="M6 -3.5V3.5" stroke-width="2.2"/></g></g>'
 }
 if((f.pose==='s4'||f.pose==='s3')&&guides){
  const [hx,hy]=gear.head,far=current.id==='flick',d=far?'M0 0Q46 -88 108 -105':'M0 0Q58 -48 108 -21'
  const dx=f.pose==='s4'?-18:0
  m+='<g transform="translate('+(hx+dx)+' '+hy+')" fill="none" stroke="#fd9e36" stroke-width="2.3" stroke-linecap="round"><path stroke-dasharray="4 5" d="'+d+'"/><path d="'+(far?'M99 -108L108 -105L102 -97':'M104 -30L108 -21L99 -19')+'"/></g>'
 }
 if(guides){
 let [px,py]=point
 const cap=f.desc.length*6.4+16
 const high=['a','b','o1','o2','o4','g4','f2','f4'].includes(f.pose)
 let lx=px>202?400-cap:cap,ly=Math.max(138,Math.min(py-35,330))
 if(high&&py<130){lx=px>200?400-cap:cap;ly=Math.min(170,py+45)}
 if(Math.abs(lx-px)<45)ly=py>110?py-64:py+65
 if(f.pose==='a')ly=24
 if(f.pose==='o1'&&hit)ly=64
 if(f.pose==='f3'&&hit){lx=cap;ly=95}
 if(f.pose==='f4'&&hit){lx=cap;ly=62}
 if(f.pose==='n4'&&hit)ly=220
 if(f.pose==='n3'&&hit)ly=205
 if(f.pose==='r1'&&hit){lx=400-cap;ly=55}
 if(f.pose==='d2'&&py<160)ly=60
 if(f.pose==='s3'||f.pose==='s2'||f.pose==='s4'||f.pose==='s1'){lx=cap;ly=194}
 if(!left&&lx<150)ly=Math.max(ly,147)
 if(left&&lx>250)ly=Math.max(ly,139)
 m+=label(f.desc,[lx,ly],point)
 }
 return m+'</svg>'
}

// Each row carries a pose, a focus point, a checkpoint, a cue and its specific error.
const classes={}
function stroke(id,arc,film,rows,plan){
 classes[id]={id,arc,films:film.split(' '),plan,frames:rows.map(r=>{
  const [pose,name,focus,desc,cue,error]=r.split('|')
  return {...frameFor(pose),pose,name,focus,desc,cue,error}
 })}
}
stroke('clear','deep','E01 G02',[
'a|退到球後|5|左手找球|提早側身退到球後，右腳在後，左手抬起追蹤來球。|球落到頭後才開始側身。',
'b|轉髖帶肘|1|手肘帶動|重心從右腳往前移，髖部先轉，右肘帶動前臂向上。|手臂先用完力，身體還留在後面。',
'o1|高點送深|hit|高點向上|在右肩上方略靠前迎球。前臂旋轉、手指收緊，讓球往高處飛向底線。|擊球太晚或拍面下壓，球只到中場。',
'o3|隨揮回位|2|放鬆收拍|順勢隨揮，放鬆握把，重新舉拍。觀察長球深度再和搭檔分邊。|停在底線等球，不看搭檔。'
],['無球側身 6 次，抬左手找球，再由右肘帶動揮拍。','搭檔固定餵 8 顆高球。瞄準對面雙打後發球線與底線之間，數落點。','再餵 8 球，從中後場退一步再擊球，記錄能打深並回穩的次數。'])
stroke('drop','drop','E03 E01',[
'a|同姿架拍|5|保持架拍|像準備長球一樣退到來球後方，舉左手，右手放鬆握拍。|一看到高球就把拍頭放低，對手太早看出落點。',
'b|轉身引拍|0|轉肩帶拍|保持和長球相近的轉體節奏，讓手肘先往前，最後一段才調整力量。|引拍途中就停住，只用手腕撥球。',
'o2|高點控力|hit|輕送過網|在身體前上方高點迎球，縮小最後的加速，輕送過網，落在對方前場。|等球掉下來才碰，容易掛網或浮高。',
'o3|收拍銜接|2|收拍再舉|讓拍頭自然往前下方走，再收回身前。搭檔守網時，自己留意後場。|兩個人都衝向網前，後面沒人顧。'
],['無球做長球、切球各 4 次，請搭檔觀察前半段是否一致。','餵 8 顆高球，切直線到網與短發球線之間，記錄過網高度。','搭檔在你架拍後才喊長或短，做 10 球，記錄落點與回位。'])
stroke('backdrive','drive','D03 D01 D02',[
'd1|拍在身前|hand|拇指支撐|雙膝微彎，握把放鬆。拇指抵住拍柄寬面，手肘和身體之間留空間。|球拍垂在身側，來球時才急著換握。',
'd2|短距引拍|1|肘在身前|看清平球高度，手肘留在前面，前臂小幅回收，準備向前。|整支拍拉過身體，下一拍趕不上。',
'd3|向前快抽|hit|身前擊球|在身前迎球，拇指往前頂，其他手指短促收緊。讓球平快通過網帶上方。|等球貼近胸口才大幅甩腕。',
'd1|收拍再接|hand|鬆握還原|擊球後放鬆手指，手肘微彎，把拍子收回身前，準備連續平抽。|手臂伸直停住，下一球來不及收拍。'
],['空揮 10 次，拇指輕頂後立刻放鬆，手肘留在身前。','搭檔慢餵胸前反手側，直線回 10 球。記錄過網後不明顯上飄的次數。','兩人平抽 3 回合，每回合 20 秒，記錄最長連續拍數。'])
stroke('defence','block','F01 F02 F03 F04',[
'g1|判斷來球|4|準備移動|我方挑高後先和搭檔並排，面向對方擊球點。觀察殺球者，準備分腿墊步。|只看自己挑出的球，兩人仍站前後。',
'g2|降重心|4|屈膝待球|雙腳拉開，屈髖屈膝，握拍手放到身體前方。先放鬆，等球路清楚再動。|膝蓋打直、手肘貼身，身體擋住出拍空間。',
'd4|借力擋網|hit|低位短擋|這球往反手側下墜。把拍面放到來球下方，在身前短擋，借對方的力量回到網前。|引拍太大，回球冒高或來不及碰到球。',
'd1|回拍判讀|hand|再備一拍|收拍再看回球品質。對手只能從低點撈球才跟進，若對手仍能下壓，先守住半場。|擋完不看高度就直接衝上網。'
],['兩人並排，一人指向左或右後場，另一人面向指定攻擊點，重複 8 次。','搭檔輕殺反手側 10 球，目標擋到對面前場，回球後重新架拍。','搭檔交替輕壓和放短，練 8 組。每次擋球後說出要跟進或留守的原因。'])
stroke('foredrive','drive','D02 D01 G04',[
'f1|正手準備|hand|鬆握正手|握拍手離開腰側，虎口對準握柄斜面，食指與中指稍微分開。|像握拳般抓緊，拍面不易調整。',
'f2|抬拍迎球|1|短引拍|判斷球往右側來，先抬拍，手肘留在身前，前臂小幅往後帶。|整個肩膀往後拉，出拍變慢。',
'f3|平推快抽|hit|向前出拍|在右前方碰球，前臂帶動拍頭，握拍手指短促收緊，讓球低平過網。|從下往上撈球，給對手下壓的機會。',
'f1|收回身前|2|手腕放鬆|拍頭回到準備高度，鬆開指力，預備下一拍正反手轉換。|橫掃到另一側，拍頭來不及回來。'
],['對空做 8 次短引拍，請搭檔確認肘部沒有拉到背後。','定點正手平抽 10 球，先求直線過網再加快。','左右隨機平餵 12 球，記錄能平回且及時收拍的次數。'])
stroke('switch','grip','D01 D04 D03',[
'g1|放鬆待球|hand|指尖控制|以手指輕握，讓拍柄能在指間轉動，先看球來哪一側。|整個手掌握死拍柄。',
'f1|切正手|hand|虎口呈 V|球到右側，手指微調拍柄，拇指和食指形成 V 字，食指留空間。|手掌平貼在握柄寬面，拍面提早翻開。',
'd1|切反手|hand|拇指靠寬面|球轉到身前反手側，指尖捻動握柄，讓拇指抵住寬面，準備向前發力。|用整條手臂翻拍，手肘也跟著收回。',
'g1|回到鬆握|hand|解除指力|出拍後即刻放鬆，再判斷下一球。實際換握細節可對照真人教學。|擊球後仍用力握住上一拍的位置。'
],['看著拍柄做正反手交替 12 次，確認拇指能順利轉到寬面。','搭檔隨機喊正手或反手，換握 10 次，每次停住核對拍面。','搭檔交替平餵左右各 6 球，觀察有沒有因換握太慢而卡在身側。'])
stroke('net','net','C03 C05 G01',[
'g1|分腿啟動|4|看清落點|對方擊球前後輕墊步，看清球往右前場落，再出發。|提早猜方向，對手一變線就來不及。',
'n1|拍先到位|hand|拍在身前|往右前方移動，先把拍頭送向球網，最後一步由持拍腳跨出。|腳已經跨到網前，拍頭還垂在身旁。',
'n2|輕放過網|hit|輕觸球托|在身前能控制的高點輕碰球托，依來球速度調整拍面，讓球貼網落下。|手腕大幅往上勾，回球浮得太高。',
'g1|回收再守|head|舉拍待球|前腳推回重心，拍子留在身前。能持續壓網就留前，挑高則退守。|放完球垂拍，看著球不動。'
],['徒手練右前場最後一步與推回，各做 6 次。','搭檔固定餵網前球 10 顆，記錄過網後能落在短發球線前的球數。','搭檔餵短球後再回網前，練 6 組兩拍連接。'])
stroke('forelift','lift','C04 C03 G01',[
'g1|判斷低球|4|準備啟動|對手回球貼網且已低於網帶，先決定把球挑高送到後場。|球已掉低仍想硬往下壓。',
'n1|右腳上步|8|往前跨步|持拍腳往落點跨出，拍子跟著送出，左臂自然往後平衡。|只伸手碰球，腳步沒跟上。',
'n3|由下送深|hit|低點上挑|拍頭進到球托下方，前臂由下往前上方送，手指收緊把球挑高挑深。|只往前推，球平送到對方中場。',
'd1|退回防守|4|準備並排|從前腳推回，往原側退守，和搭檔並排面向對手的擊球點。|挑高後繼續守網，後面只剩搭檔。'
],['上右前場空揮 6 次，拍頭先低於想像中的球托。','餵 8 球挑直線，數落到雙打後發球線以後的球。','左右交替餵球 10 次，每次挑高後都要還原到防守位置。'])
stroke('backlift','lift','C04 E04 G01',[
'd1|換反手握|hand|拇指支撐|來球在左前側，先鬆握換到反手，以拇指支撐握把。|跑到落點才急著把手翻過去。',
'd4|降低拍頭|head|拍頭下沉|向左前場靠近，拍頭降到來球下方，右手留在身前。|拍子仍舉在胸前，球已落到膝旁。',
'n4|跨步上挑|hit|反手托高|右腳跨向左前方，讓拍面托住球底。拇指輔助，前臂向前上方送出。|只用手腕往上抬，挑球又短又平。',
'g2|推回分邊|4|重建防線|推離前場，和搭檔各守一側。依挑球方向調整兩人站位。|回場時穿過搭檔的防區。'
],['徒手做反手跨步和推回 6 次。','左前方定點餵 8 球，直線挑到後場，記錄深度。','兩側隨機餵 10 球，挑完回位並喊出自己守哪一邊。'])
stroke('kill','kill','C01 C02 C05',[
'f1|靠前準備|4|重心向前|搭檔在後場下壓，移到網前準備封截，保留左右移動的空間。|身體貼在網前，來不及看清回球。',
'f2|抬拍觀察|head|拍頭抬高|把拍頭放到預期路徑上，等對手回球確實高於網帶再出手。|低於網帶也直接下壓。',
'f4|高點封截|hit|短促下壓|在我方網前高點，手指短促收緊向下封球。拍子走小幅度，避免碰網。|手臂往後拉再全力揮，錯過高點。',
'f2|再封一拍|head|收拍守網|立刻收拍看回球。搭檔仍在後場時，繼續處理前半場。|封完第一拍就低頭或轉身。'
],['搭檔用手指向不同方向，舉拍對準 8 次。','餵高於網帶的球 8 顆，短促下壓後收拍。','高低混餵 10 顆，只封高球，低球改放或挑，記錄判斷。'])
stroke('foot','feet','G01 G02',[
'g1|墊步判向|4|雙膝放鬆|對手將擊球時做小墊步，落地後依來球方向推離地面。|先起跑再判斷，容易被反方向調動。',
'n1|向前接近|8|調整步距|先用小步調整與球的距離，拍子先到身前，保留最後一步。|第一步太長，後面沒有調整空間。',
'n4|弓步取球|7|腳尖同向|以左前場低球為例，右腳跨向來球，腳尖和膝蓋方向一致，左臂平衡。|跨出後上身仍往前倒，下一步推不回來。',
'g1|推回準備|4|回到平衡|前腳推回，後腳接重心。回到能接下一球的位置，再做下一次墊步。|站直後才轉身走回去，節奏中斷。'
],['不拿球拍，做左右上網和推回各 4 次。','搭檔隨機指左右前場，連做 8 次，最後一步停住確認平衡。','一前一後連續餵 6 組，記錄能接上第二拍的次數。'])
stroke('backclear','deep','E04 G02',[
'g1|先判斷|4|左後來球|球越過左肩，來不及繞頭用正手時，轉身朝左後場移動。|硬留在原地，球落到背後才追。',
'g4|轉背引肘|1|右肘抬起|右腳靠近落點，握柄在手指間轉向斜面握法，右肘先抬起。|拇指鎖死在寬面，前臂轉不出去。',
'o4|高點外旋|hit|向上送深|在持拍肩外上方迎球，前臂向外旋，擊球瞬間收緊握把，讓球飛向後場。|靠整條手臂掄圓，接觸點落得太低。',
'g1|轉回面網|0|轉回看球|擊球後把身體轉回面向球網，觀察回球深度，和搭檔重新分區。|背對球網停得太久，看不到對方出手。'
],['從中場做轉身、抬肘、回正各 6 次。','搭檔先從中後場餵高球，半力回深 8 次，觀察接觸點。','退到左後場接 6 球，擊球後立刻轉回，說出搭檔所在位置。'])


// Top-down coordinates in % from the far baseline, me / partner / opponents / shuttle path.
function tacticsClass(id,vid,rows,plan){
 classes[id]={id,films:vid.split(' '),board:true,plan,frames:rows.map(z=>{
 const [name,cue,error,coords]=z.split('|')
 return {name,cue,error,coords:coords.split(' ').map(Number)}
 })}
}
tacticsClass('readnet','C02 C01',[
'跟隨攻方|搭檔從右後場下壓，你跟著往右側靠，拍頭舉高，先顧直線。|站在左前角，離最短的回球路線太遠。|60 62 78 89 26 28 73 27 78 89 73 27',
'看觸球點|對手在低點接殺，可能擋網或挑高。腳下先穩住，留意拍面。|只看對手眼睛就往前衝。|64 61 73 86 27 29 78 32 73 27 78 32',
'截直線球|這球回到右前場。確認它過網後仍偏高，再迎上去封直線。|球低於網帶也用力下壓。|75 56 64 83 25 29 77 36 77 36 78 57',
'補回中路|封球後往中間靠半步，搭檔留後場，準備處理對方的挑球。|留在邊線，讓對手輕鬆回中間。|58 62 58 82 29 27 73 32 75 56 52 30'
],['搭檔站左右後角，你在前場各移動 4 次。','第三人隨機擋直線或挑球，做 8 次判斷。','連打 6 個回合，記下自己提前猜錯方向的次數。'])
tacticsClass('follow','G03 F03',[
'分邊防守|你守左半場，搭檔守右。對面後場從左邊直線下壓。|兩個人被吸到同一側。|25 73 69 72 21 12 49 38 21 12 24 74',
'短擋直線|借力把球擋到對方左前場，先看過網高度。|擋得太高，對手仍有下壓空間。|23 70 67 73 26 17 45 39 23 70 17 45',
'低球跟進|對手只能低手接時，你沿直線跟進，搭檔往後場中央移。|搭檔也上前，後場空了。|26 58 55 81 37 21 21 43 21 43 67 90',
'前後接力|對方挑到我方右後角，交給搭檔。你回到前場，準備封下一拍。|跟著挑球往後跑，兩人搶到一起。|52 61 69 88 35 26 72 26 67 90 66 28'
],['兩人從並排開始，輪流模擬擋網後跟進 6 次。','搭檔喊高或低，只有低回球才上前，做 10 次。','三人練擋網接挑高 8 組，每次確認都有人守後。'])
tacticsClass('flat','G04 D02',[
'並排起拍|雙方連續平抽。你在右邊，搭檔略偏左，兩人拍子都留身前。|兩人分得太開，中路留出空檔。|70 71 30 70 29 27 74 28 74 28 69 70',
'平抽施壓|你在身前搶到高點，向對手身側平壓。搭檔先照顧中間。|還在被動低點就試著往前衝。|68 66 37 73 28 26 75 29 68 66 68 28',
'一人前壓|看到對手回球變短，你向前搶，搭檔往後補。平球還很快就維持並排。|兩個人同時前壓。|65 58 45 79 30 26 71 32 71 32 67 57',
'建立前後|回球被挑起，搭檔從後場接手，你守住前場中路。|前場的人後退追球，打亂搭檔節奏。|48 61 33 86 33 25 69 28 71 32 32 87'
],['兩人並排影子平抽 20 秒，聽到短球才前壓。','一人上前一人補後，左右各做 5 次。','打 8 次半場平抽銜接，記錄是否發生兩人同上。'])
tacticsClass('cover','G06 A03',[
'後角受壓|你在前場，搭檔被推向左後角。觀察他是否還能在身前擊球。|球過頭就直接退到底線。|45 61 16 87 36 26 72 29 36 26 12 91',
'先守空檔|搭檔移得很深，你稍往後移，準備補另一側。先看他怎麼回。|留在網前，右半場完全空掉。|55 67 13 90 33 32 66 25 17 91 27 10',
'挑高轉守|搭檔回高球爭取時間，你退守右半場，讓搭檔留在左側。|兩人交叉換邊，錯過防守時機。|70 74 26 80 28 13 53 39 12 90 27 10',
'一起移防|對方在左後角進攻，你和搭檔一起偏左，兼顧中路空檔。|各守自己的邊線，沒人看中間。|59 73 20 74 19 15 46 38 19 15 46 73'
],['搭檔走向兩個後角，你各做 4 次補位。','搭檔隨機喊下壓或挑高，依口令保持前後或分邊 10 次。','兩人接 8 組深球再防守，記錄哪側補位慢。'])
tacticsClass('rotate','G05 G06',[
'後場下壓|搭檔在左後場進攻，你在網前稍偏左，留意直線回擋。|一開始就讓出前場。|42 60 22 86 23 30 68 30 22 86 24 30',
'辨認短球|對方擋到左側中前場，搭檔沿直線趕上來並喊球，你準備讓位。|沒有人喊球，兩人都往左伸拍。|47 64 22 73 25 34 69 29 25 34 19 62',
'繞開讓位|搭檔從左側接手前場。你從右側後退，避免穿過他的揮拍路徑。|從搭檔身前直接橫切。|63 76 22 61 24 36 71 26 22 61 29 41',
'交換前後|搭檔接管網前，你接對方挑向右後角的球。若沒喊換位就繼續原本分工。|雙方都在等對方回後場。|72 88 45 60 31 39 68 29 31 39 74 90'
],['兩人走位 6 次，交換前後前先喊「我來」。','固定一側練後場跟進 5 次，換邊再做。','三人餵短球接挑高 8 組，記錄有沒有交叉搶拍。'])
tacticsClass('serve','B01 B03 B02',[
'選發球區|示範從右發球區發球。你站短發球線後方，搭檔留在後方中央。|兩人並排發球，接發一推就出現後場空檔。|56 69 46 86 39 30 64 15 56 69 56 69',
'瞄準中線|對角發到對方發球區。這球瞄準對方短發球線與中線交接附近的 T 點。|直接瞄準正對面的發球區。|56 69 46 86 39 30 64 15 56 69 46 33',
'短發過網|讓球貼網過去，落點略過對角短發球線。觀察接發者的前腳與拍頭。|只求貼網，球沒有過短發球線。|56 69 46 86 44 35 63 15 56 69 46 33',
'舉拍守前|發完球馬上舉拍，顧前場和中路，搭檔預備接推向後場的球。|發完往後退，網前沒人守。|51 61 47 82 42 36 62 20 44 35 36 57'
],['標出對角短發球線內側的 T 點練習區。','左右發球區各短發 10 球，記錄合法落在目標附近的次數。','搭檔回放或推後場 8 球，發完立刻舉拍分工。'])
tacticsClass('return','B04 B07 B06',[
'接發準備|你在左發球區準備接對角發球。拍頭舉起，讓自己也能應付偷後場。|整個人向網前倒，回不了後場。|38 69 64 84 56 31 46 12 56 31 38 68',
'前點迎球|這次是短發。球過網後向前迎，先看對方發球員的拍頭。|等球降到腰下才接。|41 60 62 82 54 34 43 15 56 31 41 60',
'推向空檔|示範推向左側腰部空檔，避開發球員的封網範圍。低點來球可改放網。|每次都直接推回發球員拍子上。|36 59 56 81 51 39 34 18 36 59 14 28',
'守住直線|推球後守直線回擋，搭檔照顧身後。對方若能下壓，就一起轉守。|打完退走，直線短球沒人跟。|30 61 55 81 43 39 17 25 17 25 25 58'
],['搭檔模擬短發或偷後場，先做 10 次判斷。','短發後分別回放和推邊各 6 球。','兩種接發隨機使用 10 球，記錄哪一條線較常被攔。'])
tacticsClass('third','B05 B02 B03',[
'第一拍|我方右區短發到 T 點附近。搭檔在後方看住快推。|只練發球落點，沒約好誰接下一拍。|56 69 45 84 42 31 64 14 56 69 46 33',
'第二拍|接發者低平推向我方左側，發球者先判斷能不能在身前攔到。|回球已過肩仍往後伸手搶球。|50 61 39 80 43 37 61 22 43 37 17 76',
'第三拍|球已通過前場，交給搭檔。搭檔從左側接手，沿直線推回。|前場的人轉身擋住搭檔。|48 61 21 77 33 37 57 21 21 77 15 20',
'連接第四拍|你留前場並向來球側微調，搭檔補中後場，預備對手的下一拍。|兩人都跟著直線推球往前走。|35 61 45 81 43 33 19 19 19 19 28 58'
],['發球前說好誰接過身球，空走 5 次。','三人固定短發、推球、直線回球，做 8 組。','改成接發者隨機回放或推球，練 10 組第三拍。'])
tacticsClass('middle','A02 A04',[
'約好分工|示範兩位右手並排防守。先約好正手順的一方優先，位置更好的人可以喊球。|預設所有搭檔都會讓中路。|29 73 71 73 49 12 46 38 49 12 49 12',
'辨認中球|對手朝中線下壓，兩人都先準備。你在左邊，正手能碰到中路。|兩人同時大幅伸拍搶球。|31 73 68 73 49 12 46 38 49 12 48 70',
'先喊再接|你先喊「我」，往中間移一小步。搭檔留右側，把出拍空間讓出來。|兩支球拍交叉，回球後來不及收拍。|41 71 72 74 50 14 44 37 45 70 25 37',
'回到分邊|回球後重新分開。位置交換或有人失去重心時，重新喊出由誰處理。|兩人都停在中間，邊線露出空檔。|28 72 66 73 42 17 24 40 24 40 75 76'
],['站在兩邊各說一次中路的處理方式。','第三人餵中路 10 球，記錄搶拍或漏球次數。','交換位置再做 10 球，比較分工是否仍順手。'])
tacticsClass('transition','A03 A01 G03',[
'前後進攻|你在前場，搭檔在後面下壓，兩人一前一後。|進攻時兩個人都退到後場。|49 61 68 87 31 26 69 28 68 87 69 28',
'被迫起球|對手擋到左前角，來球太低，你選擇挑高。出拍後先退回左側。|挑完仍黏在網前。|22 58 64 82 30 27 68 32 22 58 76 11',
'並排防守|搭檔移向右半場，你補左側。兩人一起朝對方攻擊方向調整。|退回中路，和搭檔擠在同一側。|34 74 77 73 54 37 76 13 76 13 76 73',
'擋網轉攻|搭檔擋得貼網，對手只能往上撈。搭檔向前跟進，你移到後面接手進攻。|球還在低處時就提早後退，漏掉下一記重殺。|46 82 69 59 56 39 73 18 73 72 73 43'
],['兩人聽「下壓」「挑高」口令，變換隊形 10 次。','交替做擋網和跟進，各走 5 次。','自由對打 8 回合，記錄從防守成功轉成進攻的次數。'])
tacticsClass('mixed','A02 A03',[
'確認慣用手|你是右手，搭檔用左手。你在左、搭檔在右時，中間是兩個人的正手。|沒確認慣用手就沿用平常分工。|29 73 71 73 48 15 52 38 48 15 50 71',
'雙正手區|此例由你先喊球接中路，搭檔留在右側防下一拍。也可以依站位另行約定。|都覺得自己順手，一起出拍。|43 72 72 73 49 16 51 39 47 71 27 31',
'交換位置|另一個回合，兩人換邊，現在中間都是反手。開球前先說好誰補。|換邊後忘了中間變成雙反手。|71 74 29 73 53 15 46 36 53 15 50 72',
'重新分工|這次搭檔先喊球接中路，你留右側。接完再各自還原。|以為中路永遠固定給同一個人。|74 74 40 71 53 15 46 36 46 72 25 41'
],['交換站位各一次，指出中路是雙正手還是雙反手。','分兩側站位各接中路 8 球，記錄誰先喊。','再練 6 回合隨機球，換邊時重喊分工。'])


const groupKeys=[
 ['backlift','kill','foot'],['net','forelift','readnet'],['backdrive','defence','follow'],['foredrive','switch','flat'],['backclear','cover','rotate'],['clear','smash','drop'],['serve','return','third','middle','transition','mixed']]
skillSets[2][1][0]='接殺防守'
skillSets.push([['短發落點','Short Serve'],['接發選線','Serve Return'],['第三拍銜接','Third Shot'],['中路分工','Middle Coverage'],['攻守轉換','Transition'],['左右手輪搭','Left–Right Pair']])
classes.smash={id:'smash',arc:'smash',films:['E02','E05','G06'],frames:smashFrames,plan:['站穩後側身架拍再轉身，慢做 6 次。','請搭檔餵高球，先不跳，朝固定落點打 8 球。','搭檔餵高球再回擋，殺球後回穩接第二拍，做 6 組。']}
addDoublesCourses()
expandLibrary()
installIllustrations()
const groupNames=[...zones,'雙打專題']
groupKeys.forEach((g,z)=>g.forEach((k,i)=>{
 const [title,en]=skillSets[z][i]
 Object.assign(classes[k],{title,en,z,i})
}))
const allKeys=[5,2,3,0,1,4,6].flatMap(i=>groupKeys[i])
let current=classes.smash,frames=smashFrames
const favourites=new Set(read('favouriteLessons',[]))
if(read('fav',false))favourites.add('smash')
const setKey=id=>id==='smash'?'sets':'course.'+id
const progress=id=>read(setKey(id),[false,false,false])
const trained=id=>progress(id).filter(Boolean).length
const completeCount=()=>allKeys.filter(k=>trained(k)===3).length
let sets=progress('smash'),lastLesson=read('recentLesson','smash')
if(!allKeys.includes(lastLesson))lastLesson='smash'
function setLesson(k){
 if(k!==current.id){bones=!!classes[k].board;guides=true;hasStarted=false;step=bones?0:2;press('#bone',bones);press('#guide',true)}
 current=classes[k];frames=current.frames;sets=progress(k)
 lastLesson=k;save('recentLesson',k)
 if(current.z<6&&zone!==current.z)choose(current.z)
 root.dataset.lesson=k
 root.classList.toggle('new78',!!current.new78)
 const stage=$('#stage')
 stage.classList.toggle('courtLesson',!!current.board)
 stage.classList.toggle('studio',k!=='smash')
 stage.setAttribute('aria-label',current.title+'四步示範')
 $('#fav').setAttribute('aria-label','收藏'+current.title)
 press('#fav',favourites.has(k))
 $('.title h1').textContent=current.title
 $('.title p').textContent=current.en
 $('.title .tag').innerHTML=icon('pin')+lessonArea(current)+'<i></i>'+(current.board?'雙打戰術':'右手持拍')
 $$('.steps button').forEach((b,i)=>b.innerHTML='<b>'+(i+1)+'</b>'+frames[i].name)
 $('#bone').innerHTML=icon(current.board?'people':'bone')+(current.board?'走位':'骨架')
 $('#flight').innerHTML=icon(current.board?'list':'guide')+(current.board?'圖例':current.arc==='grip'?'握法':current.arc==='feet'?'步法':'球路')
 $('#demo').innerHTML=icon('demo')+(current.board?'站位示範':'動作示範')
}
function figure(){
 if(window.YPlayer?.active){YPlayer.refresh();return}
 const f=frames[step]
 $('#stage').classList.toggle('leftPose',!current.board&&(f.pose?.startsWith('f')===true||f.pose==='p-reverse2'))
 if(current.id==='smash'){drawSmash();return}
 $('#figure').classList.toggle('boned',bones&&!current.board)
 $('#figure').innerHTML=current.board?mapSVG(f):bodySVG(f)
 $('#figure svg').setAttribute('role','img')
 $('#figure svg').removeAttribute('aria-hidden')
 $('#figure svg').setAttribute('aria-label',current.title+'，'+f.name+'。'+f.cue)
 $('#pos').innerHTML='<strong>'+format(step+1)+'</strong> / 04'
 $('#cue').textContent=f.cue
 $$('.steps button').forEach((e,i)=>{e.classList.toggle('done',i<step);if(i===step)e.setAttribute('aria-current','step');else e.removeAttribute('aria-current')})
 $('.steps').style.setProperty('--progress',(step/3*100)+'%')
}
on('fav',()=>{
 const key=current.id
 if(favourites.has(key))favourites.delete(key);else favourites.add(key)
 save('favouriteLessons',[...favourites]);save('fav',favourites.has('smash'))
 press('#fav',favourites.has(key));toast(favourites.has(key)?'已收藏'+current.title:'已取消收藏')
})
function render(){
 const route=location.hash.slice(1),lesson=allKeys.includes(route),page=lesson?'smash':route==='court'?'court':'home'
 if(panel.open)panel.close()
 stop()
 root.dataset.page=page
 if(lesson){setLesson(route);window.YPlayer?.configure();figure()}else{delete root.dataset.lesson;window.YPlayer?.configure()}
 $('#back').setAttribute('aria-label',page==='court'?'返回首頁':'返回互動羽球場')
 document.title=(lesson?current.title:page==='court'?'互動羽球場':'羽球練習室')+'｜RALLY with YUNA'
 window.scrollTo(0,0);if(window.coachRefresh)coachRefresh()
}
function go(route){
 const hash='#'+route
 if(location.hash!==hash)history.pushState({from:root.dataset.page},'',hash)
 render()
}
function back(){
 const prev=root.dataset.page==='smash'?'court':'home'
 if(history.state?.from===prev)history.back()
 else{history.replaceState(null,'','#'+prev);render()}
}
const lessonKind=c=>c.board?'雙打戰術':'技巧圖鑑'
const lessonArea=c=>c.z===6&&!c.board?'發球與接發':groupNames[c.z]
const lessonFormat=c=>c.board?'球場動畫':'插畫分步'
const lessonTerms=c=>[c.title,c.en,lessonArea(c),lessonKind(c),lessonFormat(c),c.words||'',c.board?'站位 跑位 分工':'動作 示範 Yuna '+(c.arc==='feet'?'步法':'擊球')]
const cardLesson=k=>{
 const c=classes[k]
 return row(c.title,lessonArea(c)+' · '+lessonFormat(c)+' · 跟練 '+trained(k)+'/3','course-'+k)
}
function catalog(filter='所有課程',query=''){
 const filters={
  所有課程:()=>true,技巧圖鑑:k=>!classes[k].board,雙打戰術:k=>!!classes[k].board,
  新課程:k=>classes[k].new78,已開始:k=>trained(k)>0&&trained(k)<3,已完成:k=>trained(k)===3
 }
 const group=allKeys.filter(filters[filter])
 const title=(filter==='所有課程'?'全部 ':filter+' · ')+group.length+' 堂'
 show(title,'<div class="countRow"><b>已完成 '+group.filter(k=>trained(k)===3).length+' / '+group.length+' 堂</b><span>每堂 4 步 · 3 組跟練</span></div><div class="chips categoryGrid">'+Object.keys(filters).map(n=>'<button data-filter="'+n+'" aria-pressed="'+(filter===n)+'">'+n+'</button>').join('')+'</div><input id="course78" type="search" class="lineInput" placeholder="搜尋這一組課程" aria-label="搜尋這一組課程"><div id="courseList"></div>')
 const input=$('#course78')
 function list(){
  const terms=input.value.trim().toLowerCase().split(/\s+/)
  const groups=new Map()
  for(const k of group){
   const c=classes[k],area=lessonArea(c),haystack=lessonTerms(c).join(' ').toLowerCase()
   if(!terms.every(t=>haystack.includes(t)))continue
   if(!groups.has(area))groups.set(area,[])
   groups.get(area).push(k)
  }
  const empty=input.value.trim()?'這個分類沒有符合的課程。試試其他關鍵字或選「所有課程」。':'這裡目前沒有課程。完成跟練後，就能在這裡查看進度。'
  $('#courseList').innerHTML=Array.from(groups,([name,keys])=>'<h3>'+name+'</h3>'+keys.map(cardLesson).join('')).join('')||'<p class="empty">'+empty+'</p>'
  $$('#courseList [data-key]').forEach(e=>e.onclick=()=>go(e.dataset.key.slice(7)))
 }
 input.value=query;input.oninput=list;list()
 $$('[data-filter]').forEach(e=>e.onclick=()=>catalog(e.dataset.filter,input.value))
}
on('catalog',()=>catalog('技巧圖鑑'));on('lessonsMenu',()=>catalog())
function saved(){
 const items=Array.from(saves).map(byID).filter(Boolean)
 show('我的收藏',[...favourites].filter(k=>classes[k]).map(cardLesson).join('')+items.map(videoRow).join('')+(!items.length&&!favourites.size?'<p>在教學頁按右上角的書籤，或在影音教室收藏影片，之後就能快速回來。</p>':'')+button('瀏覽全部課程','catalog')+button('開啟影音教室','video'))
 $$('#content [data-key]').forEach(e=>e.onclick=()=>e.dataset.key.startsWith('course-')?go(e.dataset.key.slice(7)):watch(e.dataset.key,saved))
 bindActions({catalog:()=>catalog(),video:()=>library('','全部',false,false)})
}
function practice(){
 const names=current.board?['確認分工','走位演練','情境對練']:['準備與動作','定點練習','變化與銜接']
 show(current.title+'跟練','<div id="tipline">'+icon('drill')+'已完成 '+sets.filter(Boolean).length+' / 3 組</div><p>依自己和搭檔的程度調整次數，練完點選下方按鈕。</p>'+current.plan.map((body,i)=>'<div class="card"><b>'+format(i+1)+'　'+names[i]+'</b><p>'+body+'</p><button data-set="'+i+'" aria-pressed="'+sets[i]+'" class="block '+(sets[i]?'chosen':'primary')+'">'+(sets[i]?'已完成，點此取消':'完成這一組')+'</button></div>').join('')+(sets.every(Boolean)?'<button id="nextCourse" class="block primary">下一課 · '+classes[allKeys[(allKeys.indexOf(current.id)+1)%allKeys.length]].title+'</button><button id="again" class="block">重新練這一課</button>':''))
 $$('[data-set]').forEach(b=>b.onclick=()=>{let y=panel.scrollTop,i=+b.dataset.set;sets[i]=!sets[i];trackSet(current.id,i,sets[i]);save(setKey(current.id),sets);practice();panel.scrollTop=y})
 if($('#again')){
  on('again',()=>{sets=[false,false,false];save(setKey(current.id),sets);practice()})
  on('nextCourse',()=>go(allKeys[(allKeys.indexOf(current.id)+1)%allKeys.length]))
 }
}
on('drill',practice)
const smashFilms=$('#videos').onclick
function courseVideos(){
 if(current.id==='smash')return smashFilms()
 const refs={short:['BWF 羽球規則第 9 條','https://system.bwfbadminton.com/documents/folder_1_81/Statutes/CHAPTER-4---RULES-OF-THE-GAME/SECTION%204.1-%20Laws%20of%20Badminton.pdf#page=5'],flick:['反手偷後場','https://badminton-insight.com/how-to-do-a-backhand-flick-serve-in-badminton/'],stick:['點殺分解','https://badminton-insight.com/how-to-do-a-stick-smash-in-badminton/'],round:['頭頂區移動','https://badminton-insight.com/learn-the-scissor-kick-footwork-in-badminton/'],backdrive:['反手平抽圖解','https://badminton-insight.com/how-to-hit-a-backhand-drive-in-badminton/'],switch:['四種基本握法','https://badminton-insight.com/the-4-grips-in-badminton/'],defence:['接殺防守圖解','https://www.sikana.tv/en/sport/badminton/how-to-defend-a-smash'],serve:['BWF 羽球規則','https://system.bwfbadminton.com/documents/folder_1_81/Statutes/CHAPTER-4---RULES-OF-THE-GAME/SECTION%204.1-%20Laws%20of%20Badminton.pdf']}
 const ref=refs[current.id]||refs[({pounce:'serve',push:'serve'})[current.id]]
 show('真人教學','<p>配合「'+current.title+'」觀察動作和站位。點選影片可看練習建議、收藏或前往 YouTube。</p>'+current.films.map(k=>videoRow(byID(k))).join('')+(ref?link(ref[0],'延伸閱讀 · 英文',ref[1]):'')+(['clear','drop','net','foredrive','backlift','forelift'].includes(current.id)?link('BWF Shuttle Time','羽球教學手冊 · 英文','https://badminton.gr/wp-content/uploads/2025/11/Shuttle-Time-Manual.pdf#page=73'):''))
 $$('#content [data-key]').forEach(b=>b.onclick=()=>watch(b.dataset.key,courseVideos))
}
on('videos',courseVideos)



// Full doubles court, scaled from a 6.10 by 13.40 m rectangle.
function mapSVG(f){
 const x=v=>129+v*1.42,y=v=>62+v*3.12
 const teams=['我','搭','甲','乙'],colours=['#9632d9','#186cc8','#ac413c','#ac413c']
 const textAt=(u,v,z,size=12,color='var(--ink)',weight=660)=>'<text x="'+u+'" y="'+v+'" font-size="'+size+'" fill="'+color+'" font-weight="'+weight+'" text-anchor="middle">'+z+'</text>'
 let s='<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="floorTint" x2="0" y2="1"><stop stop-color="#5a468d"/><stop offset=".5" stop-color="#886abd"/><stop offset="1" stop-color="#604699"/></linearGradient><marker id="arr2" markerWidth="4" markerHeight="4" refX="3" refY="2" orient="auto"><path d="M0 0L4 2L0 4Z" fill="#ffdf78"/></marker></defs>'
 s+='<rect x="119" y="52" width="162" height="332" rx="14" fill="url(#floorTint)" stroke="#ddbcff" stroke-width="1.2"/><path stroke="#fff" stroke-width="1.2" fill="none" opacity=".92" d="M129 62H271V374H129Z M139.7 62V374 M260.3 62V374 M129 79.7H271 M129 356.3H271 M129 172H271 M129 264H271 M200 62V172 M200 264V374"/><path d="M121 218H279" stroke="white" stroke-width="3.5"/>'
 s+=textAt(65,115,'對方',14)+textAt(65,302,'我方',14)+textAt(66,222,'球網',12,'var(--muted)')+'<path d="M86 218H116" stroke="var(--muted)"/>'
 s+='<rect x="291" y="111" width="100" height="198" rx="16" fill="var(--glass)" stroke="var(--line)"/>'
 const marker=(a,b,i,sz)=>'<circle cx="'+a+'" cy="'+b+'" r="'+sz+'" fill="'+colours[i]+'" stroke="white" stroke-width="1.6"/>'+textAt(a,b+4,teams[i],11,'white',740)
 for(let i=0;i<3;i++)s+=marker(312,139+i*32,i,10)+textAt(355,143+i*32,['自己','搭檔','對手'][i])
 s+='<path d="M302 234h20" stroke="#f39b1a" stroke-width="3"/><path d="M302 267h20" stroke="#329fd7" stroke-width="3" stroke-dasharray="4 2"/>'+textAt(355,238,'球路')+textAt(355,271,'移動')
 const c=f.coords,pr=frames[Math.max(0,step-1)].coords
 if(bones){
  for(let i=0;i<8;i+=2){
   const a=x(pr[i]),b=y(pr[i+1]),u=x(c[i]),v=y(c[i+1])
   if(Math.hypot(a-u,b-v)>5)s+='<circle cx="'+a+'" cy="'+b+'" r="8" fill="#a7faff66" stroke="#85faff"/><path d="M'+a+' '+b+' L'+u+' '+v+'" fill="none" stroke="#85faff" stroke-width="3.5" stroke-dasharray="4 2"/>'
  }
 }
 const [a,b,u,v]=[x(c[8]),y(c[9]),x(c[10]),y(c[11])]
 const len=Math.hypot(a-u,b-v)
 if(guides&&len>4){
  const n=Math.max(.65,1-12/len)
  s+='<path d="M'+a+' '+b+' L'+(a+(u-a)*n)+' '+(b+(v-b)*n)+'" stroke="#ffdf78" stroke-linecap="round" stroke-width="2.7" fill="none" marker-end="url(#arr2)"/>'
 }
 for(let i=0;i<4;i++)s+=marker(x(c[i*2]),y(c[i*2+1]),i,10)
 if(guides)s+='<circle cx="'+u+'" cy="'+v+'" r="3.6" stroke="#733505" stroke-width=".7" fill="#ffdc54" transform="translate(7 -6)"/>'
 s+=textAt(65,153,format(step+1)+' / 04',13,'var(--brand)')+textAt(65,176,f.name,15)
 return s+'</svg>'
}
const profiles={
 deep:[20,60,307,'M20 60Q230 -50 307 157','越過對手頭頂，落向後場。正手或反手都能打出深球。'],
 drop:[20,60,206,'M20 60Q172 39 206 157','和長球同樣高點準備，後段減速，讓球越網後落在前場。'],
 smash:[20,53,266,'M20 53Q156 73 266 157','從高點向下壓，過網後繼續下降。'],
 drive:[97,96,282,'M97 96Q198 78 282 132','用短動作平快送過網，爭取下一拍的時間。'],
 net:[140,103,188,'M140 103Q168 57 188 157','緩衝來球，讓球剛好越過網帶後落下。'],
 lift:[137,136,308,'M137 136Q218 -92 308 157','低點從下往上送，爭取退回防守位置的時間。'],
 block:[83,125,201,'M83 125Q158 44 201 157','擋住來球，讓球低過網。對手只能從低點接球時再跟進。'],
 kill:[144,62,212,'M144 62L212 157','球在我方且高於網帶時，用短動作封向對方場地。']
}
Object.assign(profiles,{
 short:[110,125,231,'M110 125Q160 43 231 157','短發球向上過網，落到對角發球區的短發球線後方。'],
 flick:[110,125,294,'M110 125Q214 -62 294 157','相同準備動作，最後一段手指加速，把球送過接發者，控制在雙打後發球線內。']
})
function trajectory(k){
 const [a,b,x,d,note]=profiles[k],yy=k==='drive'?132:157
 const html='<svg class="curve" role="img" aria-label="'+arcLabel[k]+'側視圖" viewBox="0 0 330 195"><path d="M12 158H318M165 102V158" stroke="var(--muted)" stroke-width="2" fill="none"/><path d="M160 102H170" stroke="var(--brand)" stroke-width="3"/><path d="'+d+'" fill="none" stroke="var(--brand)" stroke-width="2.8" stroke-linecap="round" stroke-dasharray="6 5"/><circle cx="'+a+'" cy="'+b+'" r="5" fill="var(--brand)"/><circle cx="'+x+'" cy="'+yy+'" r="6" fill="var(--ball)"/><g fill="var(--muted)" text-anchor="middle" font-size="12"><text x="69" y="179">我方</text><text x="165" y="179">球網</text><text x="271" y="179">對方</text></g></svg>'
 $('#curveArea').innerHTML='<b>'+arcLabel[k]+'</b>'+html+'<p>'+note+'</p>'
 $$('[data-arc]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.arc===k)))
}
function flight(){
 if(current.board){
  if(window.YPlayer?.active){
   show('怎麼看四人跑位','<div class="card"><b>下方是我方</b><p>紫色「我」、藍色「搭」是你的搭檔組合。紅色的甲、乙在球網另一側。左右以畫面為準。</p></div><div class="card"><b>先看球，再看補位</b><p>金圈標出出拍者，黃色實線是這一拍的球路。右側小圖從左到右顯示出拍、過網和接球的相對高度。</p></div><div class="card"><b>追蹤四個人的移動</b><p>「走位」顯示我方的淺藍線和對手的橘線。點線從剛才的位置延伸過來，虛線箭頭指向下一步。「提示」可切換球路和分工。</p></div><p>按「＋」放大任一半場。拖動時間軸或按「前一拍」「下一拍」看交接。教學節奏與球高是示意，每堂演出一種處理方式。</p>')
   return
  }
  show('怎麼看站位圖','<div class="card"><b>從我方底線往前看</b><p>下方紫色是你，藍色是搭檔。上方紅色的甲、乙是對手。圖中的球員圓點代表站位，不代表身體大小。</p></div><div class="card"><b>黃色球路、淺藍移動線</b><p>「提示」顯示此步的球路，「走位」比較四人與上一步的位置。第一步是起始站位。</p></div><p>這是一種可能的回合。實際站位會隨回球高度、方向和搭檔移動調整。</p>')
  return
 }
 if(current.arc==='grip'||current.arc==='feet'){
  const grip=current.arc==='grip'
  return show(grip?'正反手換握':current.title,frames.map(f=>'<div class="card"><b>'+f.name+'</b><div>'+f.cue+'</div></div>').join('')+(grip?link('握拍近照','Badminton Insight · 英文','https://badminton-insight.com/the-4-grips-in-badminton/'):''))
 }
 show('球路比較',placement78(current.id)+'<p>側面示意。點選球種，對照出手高度、弧線和落點。</p><div id="curveArea" class="card"></div><div class="chips">'+Object.keys(profiles).map((a,i)=>'<button data-arc="'+a+'">'+['長球','切球','殺球','平抽','放網','挑球','擋網','封球','短發球','偷後場'][i]+'</button>').join('')+'</div>')
 $$('[data-arc]').forEach(e=>e.onclick=()=>trajectory(e.dataset.arc))
 trajectory(current.arc)
}
on('flight',flight)


function zoomView(kind){
 const f=frames[step],isBoard=current.board
 stop()
 const art=$('#figure svg').cloneNode(true)
 art.querySelectorAll('.leader,.annot').forEach(e=>e.parentNode?.remove())
 const choices=isBoard?['站位全圖']:['握拍','腳步','全身']
 let box=[0,0,400,384]
 if(!isBoard){
  if(f.fullArt){
   if(kind===0)box=f.zoom?.upper||[85,20,230,230]
   if(kind===1)box=f.zoom?.feet||[110,248,180,140]
  }else{
   const [x,y,w,h]=f.box,[a,b,sw,sh]=f.clip
   const coord=([u,v])=>[x+u*w/sw,y+v*h/sh]
   const [ax,ay]=coord(f.butt),[bx,by]=coord(f.cone)
   const legs=f.joints?[f.joints[5],f.joints[8]]:[f.pts[10],f.pts[11]]
   const [p1,p2]=legs.map(coord)
   const wide=Math.max(174,Math.abs(p2[0]-p1[0])+108)
   if(kind===0)box=[(ax+bx)/2-49,(ay+by)/2-37,98,74]
   if(kind===1)box=[(p1[0]+p2[0])/2-wide/2,384-wide*.65,wide,wide*.65]
  }
 }
 art.setAttribute('viewBox',box.join(' '))
 const canvas=art.outerHTML.replace(/id="([^"]+)"/g,'id="detail-$1"').replace(/url\(#/g,'url(#detail-')
 show(current.title+' · '+f.name,(isBoard?'':'<div class="chips magnify">'+choices.map((n,i)=>'<button data-detail="'+i+'" aria-pressed="'+(i===kind)+'">'+n+'</button>').join('')+'</div>')+'<div class="enlarge">'+canvas+'</div><div class="stepNav"><button id="less" aria-label="上一步">'+icon('prev')+'</button><b>'+format(step+1)+' / 04</b><button id="more" aria-label="下一步">'+icon('next')+'</button></div><p>'+f.cue+'</p>')
 $$('#content [data-detail]').forEach(el=>el.onclick=()=>zoomView(+el.dataset.detail))
 on('less',()=>{move(step-1);zoomView(kind)})
 on('more',()=>{move(step+1);zoomView(kind)})
}
on('pos',()=>window.YPlayer?.active?YPlayer.zoom():zoomView(0))

function choose(z){
 zone=z;save('area',z)
 $$('#zoneButtons button').forEach((b,i)=>{b.setAttribute('aria-pressed',String(i===z));b.innerHTML=zones[i]+(i===z?icon('check'):'')})
 const keys=groupKeys[z]
 const rows=board=>keys.filter(k=>!!classes[k].board===board).map(k=>{
  const c=classes[k]
  return '<button data-skill="'+k+'"><i class="streak"></i><span>'+c.title+'<em lang="en">'+c.en+'</em></span>'+icon('nextSmall')+'</button>'
 }).join('')
 const tactics=rows(true)
 $('#zoneTitle').textContent=zones[z]+'技巧'
 $('#lessons').innerHTML=rows(false)+(tactics?'<h2>'+icon('people')+zones[z]+'戰術<small>球場動畫</small></h2>'+tactics:'')
 $$('#lessons button').forEach(el=>el.onclick=()=>go(el.dataset.skill))
}
$('#zoneButtons').innerHTML=zones.map((v,i)=>'<button data-zone="'+i+'"></button>').join('')
$$('#zoneButtons button').forEach((el,i)=>el.onclick=()=>choose(i))
choose(zone)
window.addEventListener('popstate',render)
window.addEventListener('hashchange',render)
on('back',back)
on('atlas',()=>go('court'))
on('toHome',()=>go('home'));on('brand',()=>go('home'))
on('rightInfo',()=>show('右手持拍','<p>從你站在場上、面向球網的視角看，右半場是正手側，左半場是反手側。Yuna 會用右手示範。</p><button class="block primary" id="rightRear">選擇右後場</button>')||on('rightRear',()=>{choose(5);panel.close()}))
function parentPage(cb){$('#sheetBack').hidden=!cb;if(cb)on('sheetBack',()=>cb())}
const button=(txt,event,primary=false)=>'<button class="block '+(primary?'primary':'')+'" data-action="'+event+'">'+txt+'</button>'
const bindActions=obj=>$$('#content [data-action]').forEach(e=>e.onclick=obj[e.dataset.action])
let saves=new Set(read('films',[]))
function saveFilm(id){
 if(saves.has(id))saves.delete(id);else saves.add(id)
 save('films',Array.from(saves))
}
function watch(id,from,skill){
 const v=byID(id)
 const cuts=v.cuts.map(str=>{
  const [stamp,...desc]=str.split(' '), sec=stamp.split(':').reduce((s,n)=>60*s+Number(n),0)
  return link(desc.join(' '),stamp,v.v+'&t='+sec+'s')
 }).join('')
 show(skill?skill[0]:v.category,'<p class="label">'+(skill?zones[skill[2]]+'　'+skill[1]:v.term)+'</p><div class="card"><b>'+v.problem+'</b><p>'+v.focus+'</p><div class="workout">跟著練 · '+v.people+' 人</div>'+v.task+'</div>'+'<p class="mini">'+v.title+'</p>'+link('前往 YouTube 觀看',v.teacher+' · '+v.lang,v.v)+
 button(saves.has(id)?'已收藏影片 ✓':'收藏影片','bookmark')+(id==='E02'?button('開啟正手殺球示範','smash',true):'')+(cuts?'<h3>影片段落</h3>'+cuts:'')+(v.id.startsWith('I')&&v.id!=='I07'?'<p class="mini">影片資料核對於 2026 年 12 月 30 日。播放狀態依原頻道而定。</p>':''))
 parentPage(from)
 bindActions({bookmark:()=>{saveFilm(id);const e=$('[data-action=bookmark]');e.textContent=saves.has(id)?'已收藏影片 ✓':'收藏影片';e.setAttribute('aria-pressed',String(saves.has(id)))},smash:()=>go('smash')})
}
function row(n,caption,key){return '<button class="result" data-key="'+key+'"><span><b>'+n+'</b><small>'+caption+'</small></span>'+icon('nextSmall')+'</button>'}
function videoRow(v){return row(v.problem,v.teacher+' · '+v.lang+' · '+v.category,v.id)}
function library(q='',cat='全部',focus=false,all=true,scroll=0,kind='全部'){
 const tags=all?['全部','技巧圖鑑','雙打戰術','影音教室']:['全部',...new Set(videos.map(v=>v.category))]
 const active=all?kind:cat
 show(all?'搜尋技巧、戰術或影片':'影音教室','<label class="filter">'+icon('search')+'<input id="query" type="search" autocomplete="off" aria-label="搜尋" placeholder="'+(all?'輸入課程、球路或教練名稱':'搜尋頻道、技巧或術語')+'"></label><div class="chips '+(all?'searchGrid':'categoryGrid')+'" id="cats">'+tags.map((n,i)=>'<button data-cat="'+i+'" aria-pressed="'+(active===n)+'">'+n+'</button>').join('')+'</div><div id="results"></div>')
 const input=$('#query');input.value=q
 function fill(){
  const terms=input.value.toLowerCase().trim().split(/\s+/)
  const matches=vals=>terms.every(s=>vals.join(' ').toLowerCase().includes(s))
  const hits=all&&kind!=='全部'&&kind!=='影音教室'?[]:videos.filter(v=>(cat==='全部'||cat===v.category)&&matches([v.term,v.title,v.problem,v.lang,v.teacher,v.category,v.focus,v.task,...v.cuts]))
  const sections=[]
  if(all){
   for(const name of ['技巧圖鑑','雙打戰術']){
    if(kind!=='全部'&&kind!==name)continue
    const keys=allKeys.filter(k=>lessonKind(classes[k])===name&&matches(lessonTerms(classes[k])))
    if(!keys.length)continue
    const list=kind==='全部'?keys.slice(0,3):keys
    sections.push('<h3>'+name+' · '+keys.length+' 堂</h3>'+list.map(k=>row(classes[k].title,lessonArea(classes[k])+' · '+classes[k].en,'course-'+k)).join('')+(keys.length>list.length?button('查看全部 '+keys.length+' 堂'+(name==='技巧圖鑑'?'技巧':'戰術'),name):''))
   }
   if(input.value.trim()&&(kind==='全部'||kind==='雙打戰術')&&matches(['雙打攻防輪轉 戰術 站位 分工 搭檔 跑位 攻擊 模擬 Rotation']))sections.push('<h3>情境練習</h3>'+row('雙打攻防輪轉','雙打戰術 · 2 人','tactics'))
  }
  if(hits.length)sections.push('<h3>'+(all?'影音教室':cat==='全部'?'教學影片':cat)+' · '+hits.length+' 部</h3>'+hits.map(videoRow).join(''))
  $('#results').innerHTML=sections.join('')||'<div class="empty">找不到符合的項目。試試「殺球」或更換分類。</div>'
  $$('#results [data-action]').forEach(b=>b.onclick=()=>$('#cats [data-cat="'+tags.indexOf(b.dataset.action)+'"]').click())
  $$('#results [data-key]').forEach(b=>b.onclick=()=>{
   const value=input.value,y=panel.scrollTop,from=()=>library(value,cat,false,all,y,kind),k=b.dataset.key
   if(k==='tactics')return strategy(0,from)
   if(k.startsWith('course-'))return go(k.slice(7))
   watch(k,from)
  })
 }
 input.oninput=fill
 $$('#cats button').forEach(b=>b.onclick=()=>{
  if(all)kind=tags[+b.dataset.cat];else cat=tags[+b.dataset.cat]
  $$('#cats button').forEach(c=>c.setAttribute('aria-pressed',String(c===b)))
  fill();panel.scrollTop=0
 })
 fill();if(focus)input.focus()
 panel.scrollTop=scroll
}
on('openSearch',()=>library('','全部',true))
on('library',()=>library('','全部',false,false))
on('saved',saved)
render()


// Doubles coaching, timed practice and saved settings
const stages=[
 {label:'並排防守',pos:[[29,69],[70,69],[44,33],[62,12]],comment:'我方挑高後，兩人各守半場。搭檔靠右時，你補左半邊，先約好中路誰喊球。',film:'A01'},
 {label:'擋網跟進',pos:[[34,56],[63,82],[35,35],[66,17]],comment:'你擋出貼網球，看到對手得從低點撈球，就往前跟。搭檔稍微退後，準備照顧兩側後場。',film:'G03'},
 {label:'前後進攻',pos:[[48,58],[68,85],[29,26],[71,26]],comment:'搭檔在右後場下壓，你留在前面，留意直線回擋與中路。下次若被迫挑高，兩人再退回並排。',film:'G06'}
]
let mate=read('mate',{hand:0,pos:0})
function hint(){
 $('#partnerHint').textContent=read('mate',null)?['右手','左手','慣用手待確認'][mate.hand]+'搭檔 · '+['彈性輪轉','我守前場','我守後場'][mate.pos]:'30 秒找到搭檔站位'
}
hint()


function strategy(index=0,from=null){
 show('雙打攻防輪轉','<p>下方是我方。選一個情境，觀察你和搭檔如何換位。</p><div class="diagram"><div class="pitch"><div class="net"></div>'+['我','搭檔','對手','對手'].map((s,i)=>'<b class="token token'+i+'">'+s+'</b>').join('')+'</div></div><div class="chips switcher">'+stages.map((s,i)=>'<button data-phase="'+i+'">'+s.label+'</button>').join('')+'</div><div class="card" id="tacticCopy"></div>'+button('看這個情境的影片','watch')+button('開始 10 分鐘輪轉練習','train',true))
 parentPage(from)
 function setStage(i){
   index=i
   const item=stages[i],reverse=mate.pos===2
   let coords=item.pos.slice()
   if(reverse)[coords[0],coords[1]]=[coords[1],coords[0]]
   $$('.token').forEach((el,j)=>{const [x,y]=coords[j];el.style.left=x+'%';el.style.top=y+'%'})
   $$('[data-phase]').forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
   $('#tacticCopy').innerHTML='<b>'+item.label+'</b><div>'+(reverse?['你在右側，搭檔在左側。挑高後先各守半場，球到中路要喊聲。','搭檔擋網後跟進，你往後補位，照顧兩側後場。','你在右後場進攻，搭檔看住網前。對方回高就接著下壓，轉守時回到並排。'][i]:item.comment)+'</div>'
 }
 $$('[data-phase]').forEach((b,i)=>b.onclick=()=>setStage(i));setStage(index)
 bindActions({watch:()=>watch(stages[index].film,()=>strategy(index,from)),train:()=>startDaily()})
}
on('tactics',()=>strategy())
const daily=[
 ['並排防守',120,'兩人各守一側，一人喊左或右，兩人一起橫移。回中時喊出誰接中路。'],
 ['擋網跟進',180,'想像接殺後回擋貼網。擋球的人上前，另一人往後補。每做 5 次就換角色。'],
 ['前後進攻',180,'假想對方挑高，後場的人揮拍下壓，前場封網。每 5 次交換前後站位。'],
 ['攻防切換',120,'隨機喊「挑高」或「下壓」，分別站成左右或前後。最後比對哪個位置最常漏。']
]
const formatTime=s=>format(Math.floor(s/60))+':'+format(s%60)
let timer=read('timer',null),tickId,stats=read('records',{courses:0,seconds:0})
function countdown(){
 if(timer?.yuna)return cycleCoach()
 if(!timer)return
 let delta=timer.end?Math.max(0,Math.ceil((timer.end-Date.now())/1000)):timer.left
 if(delta===0&&timer.end){
  const end=timer.end
  timer.index++
  if(timer.index<timer.program.length){timer.left=timer.program[timer.index][1];timer.end=end+timer.left*1000;save('timer',timer);return countdown()}
  else{
   const total=timer.program.reduce((a,s)=>a+s[1],0)
   stats.seconds+=total;if(timer.daily)stats.courses++;recordTime(timer.daily?'daily':'clock',total)
   save('records',stats);timer=null;save('timer',null)
   if(panel.open&&$('#remaining'))show('完成練習','<div class="finish">'+icon('check')+'完成 '+formatTime(total)+'</div><p>休息一下，和搭檔聊聊剛剛哪個位置最容易漏球。</p>'+button('回到練習','done',true))
   else toast('本次計時已結束')
   bindActionsIfDone()
   return countdown()
  }
 }
 $('#toPractice span').textContent=formatTime(delta)
 $('#toPractice').classList.add('countdown')
 if(panel.open&&$('#remaining')){
  const [title,duration,cue]=timer.program[timer.index]
  $('#remaining').textContent=formatTime(delta)
  $('#clockTitle').textContent=(timer.index+1)+' / '+timer.program.length+'　'+title
  $('#clockCue').textContent=cue
  $('#progressBar').style.width=100*(1-delta/duration)+'%'
  $('[data-action=toggle]').textContent=timer.end?'暫停':'繼續'
 }
}
function bindActionsIfDone(){
 if($('#content [data-action=done]'))bindActions({done:practiceHub})
 $('#toPractice span').textContent='練習';$('#toPractice').classList.remove('countdown')
 clearInterval(tickId)
 coachRefresh()
}
function runTimer(){
 if(!timer)return
 clearInterval(tickId);tickId=setInterval(countdown,300);countdown()
}
function clockView(){
 if(timer?.yuna)return coachClock()
 if(!timer)return practiceHub()
 show(timer.daily?'雙打攻防輪轉':'訓練計時','<div class="clockFace"><div id="clockTitle"></div><strong id="remaining"></strong><div class="track"><div id="progressBar"></div></div><p id="clockCue"></p></div>'+button('暫停','toggle',true)+button('結束本次練習','end')+'<p>可以關閉視窗繼續瀏覽，從「練習」回到計時器。</p>')
 bindActions({toggle:()=>{
  if(!timer)return
  countdown()
  if(!timer)return
  if(timer.end){timer.left=Math.max(1,Math.ceil((timer.end-Date.now())/1000));timer.end=null}
  else timer.end=Date.now()+timer.left*1000
  save('timer',timer);countdown()
 },end:()=>{
  if(!timer)return
  show('結束練習？','<p>提前結束不會列入已完成的訓練時間。</p>'+button('繼續本次練習','resume',true)+button('確認結束','cancel'))
  bindActions({resume:clockView,cancel:()=>{timer=null;save('timer',null);bindActionsIfDone();practiceHub()}})
 }})
 countdown()
}
function begin(program,isDaily=false){
 if(timer)return clockView()
 timer={program,index:0,daily:isDaily,left:program[0][1],end:Date.now()+program[0][1]*1000}
 save('timer',timer);clockView();runTimer();coachRefresh()
}
function startDaily(){
 if(timer)return clockView()
 show('雙打攻防輪轉','<p>10 分鐘 · 2 人 · 可徒手走位。計時器會依序切換四段練習。</p>'+daily.map(([title,sec,cue])=>'<div class="card"><b>'+title+' · '+sec/60+' 分鐘</b><div>'+cue+'</div></div>').join('')+button('開始計時','go',true)+button('先看站位','demo'))
 bindActions({go:()=>begin(daily,true),demo:()=>strategy(0,startDaily)})
}
function timerOptions(){
 if(timer)return clockView()
 show('訓練計時','<p>選好時間就開始。計時中可以切到技巧圖鑑，練習分頁會顯示剩餘時間。</p><div class="chips">'+[30,60,120,180,300,600].map(s=>'<button data-sec="'+s+'">'+(s<60?s+' 秒':s/60+' 分鐘')+'</button>').join('')+'</div><form id="custom"><label>自訂秒數<input aria-label="自訂秒數" type="number" required inputmode="numeric" min="1" max="3600" value="90"></label><button class="block primary">開始計時</button></form>')
 const launch=s=>begin([['定時練習',s,'選一個今天想加強的動作，專注練到倒數結束。']])
 $$('[data-sec]').forEach(b=>b.onclick=()=>launch(+b.dataset.sec))
 $('#custom').onsubmit=e=>{e.preventDefault();launch(Number($('#custom input').value))}
}
on('timer',timerOptions)

let installPrompt
const isAppWindow=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true
// The browser can announce installation after the #install sheet has opened.
function setInstallPrompt(prompt){
 installPrompt=prompt
 const action=$('#content [data-action="install"]')
 if(action&&$('#offlineReady'))action.hidden=!prompt
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();setInstallPrompt(e)})
window.addEventListener('appinstalled',()=>setInstallPrompt(null))
function installInfo(){
 const file=location.protocol==='file:'
 const standalone=isAppWindow()
 const base=new URL('./',location.href).href
 const site='https://shaoen0926-design.github.io/rally-with-yuna/'
 const qr=base===site&&matchMedia('(min-width:650px)').matches?'<div class="scanYuna"><img src="img/qr.png" alt="RALLY with YUNA 手機版網址 QR Code"><div><b>用手機接著練</b><small>打開相機掃描，前往練習室首頁。</small></div></div>':''
 const instructions=standalone?'':'<h3>iPhone 或 iPad</h3><p>用 Safari 開啟，點「分享」→「加入主畫面」。若有「打開為網頁 App」，請開啟後點「加入」。</p><h3>Android</h3><p>用 Chrome 開啟，點右上角「⋮」→「安裝並建立捷徑」→「安裝」。部分版本會顯示「加到主畫面」。</p>'
 show(standalone?'手機練習室':'加入主畫面',qr+'<div class="card"><b>RALLY with YUNA</b><small role="status" id="offlineReady">正在確認離線教材…</small></div>'+(!standalone?button('安裝 RALLY','install',true):'')+instructions+(!file&&navigator.share?button('分享網頁','share'):'')+'<p>影片與外部文章需要連網。收藏和訓練紀錄僅保存在目前的瀏覽器或網頁 App。</p>')
 const status=$('#offlineReady')
 setInstallPrompt(installPrompt)
 if(file||!('serviceWorker' in navigator))status.textContent='請用支援離線快取的瀏覽器開啟 HTTPS 網頁版。'
 else{
  const wait=setTimeout(()=>{status.textContent='尚未確認離線教材。請保持連線，稍後再查看。'},12000)
  navigator.serviceWorker.ready.then(reg=>{
   if(reg.scope!==base||!reg.active)return
   clearTimeout(wait)
   status.textContent='離線教材已就緒，可以練習 78 課、看站位和計時。'
  }).catch(()=>{status.textContent='請保持連線使用本練習室。'})
 }
 bindActions({install:async()=>{
  const prompt=installPrompt
  if(!prompt)return
  setInstallPrompt(null)
  const result=await prompt.prompt().catch(()=>null)
  if(result?.outcome==='accepted'&&status.isConnected)panel.close()
 },share:()=>navigator.share({title:'RALLY with YUNA',url:site+'#install'}).catch(()=>{})})
}
on('install',installInfo)
