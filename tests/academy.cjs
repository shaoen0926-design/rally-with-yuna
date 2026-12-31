// Static-data integration tests. No network, DOM, or dependencies required.
const assert=require('node:assert/strict')
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8')
const run=src=>vm.runInContext(src,context)
const context=vm.createContext({})
for(const name of ['skills78','strategy78','exchanges','films78','questions','learning'])run(read(name+'.js'))
const rally=read('rally.js'),coach=read('coach.js')
run(rally.match(/^const videos=.+/m)[0])
run('const classes={},groupKeys=Array.from({length:7},()=>[]),skillSets=groupKeys.map(()=>[])')
const old=Array.from((rally+read('courses.js')).matchAll(/(?:stroke|tacticsClass)\('([a-z]+)'/g),m=>m[1])
assert.equal(old.length,35)
run('for(const id of '+JSON.stringify([...old,'smash'])+')classes[id]={films:[],frames:Array(4).fill({name:id,cue:id}),plan:[id,id,id]}')
run('expandLibrary()')
run(coach.slice(coach.indexOf('const problems='),coach.indexOf('const weekNames=')))
run(coach.slice(coach.indexOf('function matchWords('),coach.indexOf('function plan(')))
const {classes,videos,questions,problems,matchWords,Exchanges}=run('({classes,videos,questions,problems,matchWords,Exchanges})')
assert.equal(Object.keys(classes).length,78)
assert.equal(questions.length,120)
assert.equal(problems.length,60)
const videoIDs=[...videos.map(v=>v.v),...Array.from(read('courses.js').matchAll(/\['I\d+','([\w-]+)'/g),m=>m[1])]
assert.equal(new Set(videoIDs).size,124)
assert.ok(videoIDs.every(v=>/^[\w-]{11}$/.test(v)))
const catalog=require('../kinematics.js').catalog,D=require('../doubles.js')
for(const [id,c] of Object.entries(classes)){
 assert.ok(catalog[id]||D.programs[id],id)
 if(!c.new78)continue
 assert.equal(c.frames.length,4)
 assert.ok(c.frames.every(f=>f.cue&&f.error&&f.name&&!f.cue.includes('undefined')))
 assert.ok(c.films.length>=2&&c.films.every(v=>videos.some(x=>x.id===v)),id)
 assert.equal(c.plan.length,3)
 if(c.board)assert.equal(c.decisions.length,4)
}
for(const [i,p] of problems.entries()){
 assert.equal(matchWords(p.title)[0].i,i,p.title)
 assert.ok(p.keys.length===3&&p.keys.every(k=>classes[k]))
}
for(const [i,q] of questions.entries()){
 assert.equal(q.id,i)
 assert.ok(problems[q.problem]&&classes[q.k]?.frames[q.s])
 assert.equal(new Set(q.opts.map(o=>o[0])).size,3)
 assert.ok(q.opts.every(o=>o[0]&&o[1]))
}
assert.equal(new Set(questions.map(q=>q.q)).size,120)
for(const [name,ids] of Object.entries(Exchanges.branches)){
 assert.equal(ids.length,3)
 const prefix=ids.map(id=>JSON.stringify(D.programs[id].events.slice(0,2).map(e=>e.slice(0,6))))
 assert.equal(new Set(prefix).size,1,name)
 assert.equal(new Set(ids.map(id=>D.programs[id].events[1][7])).size,3)
}
const shell=JSON.parse(read('sw.js').match(/^const files=(\[.*?\])/)[1])
for(const f of shell)assert.ok(read(f).length)
for(const tag of read('index.html').matchAll(/(?:src|href)="([\w.-]+\.(?:js|css))"/g))assert.ok(shell.includes(tag[1]),tag[1])
console.log('78 courses, 60 plans, 120 questions, 124 video IDs, 18 branches and offline assets OK')
