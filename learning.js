function expandLibrary(){
 addSkills78()
 addStrategies78()
 for(const [k,n] of Object.entries({receive:81,foot:79,defence:104,flick:76,backdrop:106}))classes[k].films.push('V'+n)
 for(const [num,v,teacher,title,topic,lang] of extraFilms){
  const id='V'+num,lesson=Object.values(classes).find(c=>c.films.includes(id))
  const {en,board,frames}=lesson
  const category=board?'雙打實戰':lesson.arc==='feet'?'移動步法':lesson.z<2?'前場變化':lesson.z<4?'防守反擊':lesson.z===6?'發接發':'後場變化'
  const key=frames[2]
  videos.push({id,v,teacher,title,lang,term:en||topic,category,people:board?4:2,cuts:[],problem:topic+'？',
   focus:'觀察「'+topic+'」，再對照課程的「'+key.name+'」。',task:lesson.plan[1]})
 }
}
// Preserve the first 15 problem IDs and first 30 question IDs for local progress.
function extendLearning(){
 const added=Object.values(classes).filter(c=>c.new78)
 function add(title,words,keys,goal){
  const items=keys.split(' ')
  problems.push({title,words:[...new Set(words.split(' '))],keys:items,goal:'試 10 次，記錄有幾次能'+goal+'。',tips:items.map((k,i)=>{const c=classes[k],j=i+1;return c.roles?'我'+c.roles[j][0]+'，搭檔'+c.roles[j][1]:c.frames[j].cue.replace(/[。；].*$/,'')})})
 }
 for(const c of added)add(c.title,c.words,c.id+' '+c.related,c.goal)
 add('局末發球緊張','局末發球 發球緊張 關鍵分','short opening third','按原本節奏發球並接第三拍')
 add('快慢球接不上','快慢球 忽快忽慢 節奏被帶走','chasse tempo fast','在對方擊球時穩住重心')
 add('短長發判斷慢','短長發 長短發 判斷發球 接發判斷','return receive flickplay','先判向再決定進退')
 const topics=['看空檔選線','追身與中縫','變速進攻','殺吊與斜線','二次組織','反手區與分球','防守找機會','連續防守','緊急補位與中路','守中與偷發','外角與追身','追身與第三拍','搭檔強弱分工','隨機輪搭','限制對手']
 questionGroups.push(...topics)
 strategyRows.forEach(([k],i)=>{
  const c=classes[k],problem=problems.findIndex(p=>p.keys[0]===k&&p.title===c.title)
  for(const s of (i<18?[0,1,2,3]:[0,1,2])){
   const {scene,me,mate,why,alt,error}=c.decisions[s],id=questions.length
   const q=scene+'。'+['開局先做什麼？','這時怎麼處理？','下一步如何銜接？','接著如何補位？'][s]
   const opts=[[me,why+'。搭檔'+mate+'。'],[alt,'這是條件改變時的備案。依目前的站位，先考慮「'+me+'」。'],[error,'這樣會破壞這一拍的分工。'+why+'。搭檔應'+mate+'。']]
   questions.push({id,topic:questionGroups[Math.floor(id/6)],k,s,q,problem,opts,alt:alt+'。',decision:true})
  }
 })
}
