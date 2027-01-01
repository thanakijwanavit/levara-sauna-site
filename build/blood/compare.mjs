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
  if(!a.backend||!b.backend||a.black||b.black)process.exitCode=1
  for(const visit of ['cold','return']){
   const values=(side,key)=>pool.filter(r=>r.width===width&&r.visit===visit&&r.side===side)
    .map(r=>r[key]).sort((x,y)=>x-y)
   for(const key of visit==='cold'?['first','seconds','MB','fps']:['seconds','MB','fps']){
    const old=values('original',key),port=values('candidate',key)
    for(const sample of [old,port]){
     assert.equal(sample.length,5)
     assert.ok(sample.every(n=>Number.isFinite(n)&&n>0))
    }
    const limit=key==='MB'?old[4]:old[2]+0.050
    const slower=key==='fps'?port[2]<old[0]:port[2]>limit
    console.log(width,visit,key,'5-pair medians',old[2],port[2],'original range',old[0],old[4],slower?'regression':'within limit')
    if(slower)process.exitCode=1
   }
  }
 }
}finally{server.close()}
