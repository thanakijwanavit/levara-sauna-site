// Run on the test Mac with a frozen copy of the original and the candidate.
// Only the published HTML and assets are served. Both use the same loopback link.
import http from 'node:http'
import {readFile,mkdir} from 'node:fs/promises'
import {resolve,sep} from 'node:path'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'
const [original,candidate,kit]=process.argv.slice(2).map(p=>resolve(p))
const types={html:'text/html; charset=utf-8',js:'text/javascript',css:'text/css',webp:'image/webp',png:'image/png',jpg:'image/jpeg',svg:'image/svg+xml',woff2:'font/woff2',wasm:'application/wasm'}
const server=http.createServer(async(req,res)=>{
 try{
  const [,side,...parts]=decodeURIComponent(new URL(req.url,'http://localhost').pathname).split('/')
  const root={original,candidate}[side],path=parts.join('/')||'index.html'
  if(!root||!(/^(?:assets|drawings|floor-plans)\//.test(path)||/^(index|docs)(-th)?\.html$/.test(path)))throw Error()
  const file=resolve(root,path)
  if(!file.startsWith(root+sep))throw Error()
  const body=await readFile(file)
  res.writeHead(200,{'content-type':types[file.split('.').pop()]||'application/octet-stream','content-length':body.length})
  res.end(body)
 }catch{res.writeHead(404);res.end()}
})
server.listen(0,'127.0.0.1')
await once(server,'listening')
try{
 const roots=['original','candidate'].map(s=>'http://127.0.0.1:'+server.address().port+'/'+s+'/')
 await mkdir('evidence',{recursive:true})
 for(const [file,...args] of [['build/blood/paint.mjs'],['build/blood/motion.mjs'],[kit+'/bloodport','compare'],['build/blood/journey.mjs']]){
  const job=spawn(process.execPath,[file,...args,...roots],{stdio:'inherit',env:{...process.env,PLAYWRIGHT_AT:kit+'/package.json'}})
  const [status]=await once(job,'exit')
  if(status!==0)process.exitCode=1
 }
 const rows=JSON.parse(await readFile('evidence/report.json','utf8'))
 assert.deepEqual(rows.map(r=>r.width),[390,1440])
 const pool=JSON.parse(await readFile('evidence/pool.json','utf8'))
 for(const {original:a,blood:b,width} of rows){
  console.log(width,'first picture seconds',a.first,b.first,'movement seconds',a.moving,b.moving,'MB',a.MB,b.MB)
  // Preserve the generic verdict, but distinguish the optional evening
  // planner from a gate in front of the automatically animated pool.
  const timings=pool.filter(r=>r.width===width&&r.visit==='cold')
  assert.deepEqual(timings.map(r=>r.side),['original','candidate'])
  const [old,port]=timings
  const plannerOnly=s=>s.gate&&s.controls.filter(c=>/^(button|a|link|input) (start|enter|begin|launch|play|open tour|explore in 3d|tap to|click to)/i.test(c)).every(c=>c==='button Play the evening')
  const motion=(s,r)=>plannerOnly(s)?r.seconds:s.moving
  const before=motion(a,old),after=motion(b,port)
  console.log(width,'confirmed motion seconds',before,after)
  if(!a.backend||!b.backend||!before||!after||after>before||b.first>a.first)process.exitCode=1
 }
}finally{server.close()}
