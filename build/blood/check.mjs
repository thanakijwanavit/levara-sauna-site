import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import vm from 'node:vm'
const host = {}
vm.runInNewContext(readFileSync('assets/sauna.js','utf8'), {window:host,atob})
const w=host.sauna
for(const page of ['index','index-th','docs','docs-th']){
 const html=readFileSync(page+'.html','utf8')
 assert.match(html,/sauna\.js"><\/script>\s*<script defer src="assets\/(walk|library)\.js/)
}
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x))
let end=0
const ends=[.06,1.7,.6,1.5,.6,.4,.6,1.5,.6,.4,.6,1.5,.6,.4,.6].map(x=>end+=x)
for (const y of [...ends,...Array.from({length:13001},(_,i)=>i/1000)]){
 const ix=ends.findIndex(x=>y<=x)
 assert.equal(w.segment(y),ix<0?14:ix)
 assert.equal(w.part(y,1,3),clamp((y-1)/2,0,1))
 assert.equal(w.mix(26,90,y),26+64*y)
 const t=clamp(y,0,1)
 assert.equal(w.soft(t),t*t*(3-2*t))
 assert.ok(Math.abs(w.rush(t)-(t<.5?4*t**3:1-(2-2*t)**3/2))<1e-14)
 assert.equal(w.advance(t,1,.04),Math.min(1,t+.04))
 assert.equal(w.advance(t,0,.04),Math.max(0,t-.04))
}
for(const first of [0,1])for(let cool=5;cool<=30;cool+=5){
 const h=first?5:15, mins=[45,h,cool,h,30]
 let time=1000-45
 for(let i=0;i<5;i++){
  assert.equal(w.duration(i,first,cool),mins[i])
  assert.equal(w.start(i,1000,first,cool),time)
  time+=mins[i]
 }
 assert.equal(w.start(5,1000,first,cool),time)
}
for(let h=120;h<=205;h++)for(const up of [0,1]){
 assert.equal(w.headroom(h,up),Math.round(225-((up?85:45)+.52*h)))
}
for(const size of [100,500,1200])for(const x of [-2000,-1,0,99]){
 assert.equal(w.pan(500,size,x),size<=500?(500-size)/2:clamp(x,500-size,0))
 assert.equal(w.zoom(.5,x),clamp(x,.5,7))
}
console.log('Walk boundaries, easing, planner, benches and drawing checks passed')
