// The generic comparator treats "Play the evening" below the fold as a
// start gate. Measure the actual pool before any input, independently.
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import fs from 'node:fs'
const require=createRequire(process.env.PLAYWRIGHT_AT)
const {chromium}=require('playwright'), {PNG}=require('pngjs')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-gpu','--disable-webgl']})
const {capture}=await import(new URL('./compare.js','file://'+process.env.PLAYWRIGHT_AT))
const rows=[]
try{
 for(const width of [390,1440]){
  const height=width===390?844:900
  for(let pair=0;pair<5;pair++)for(const side of pair%2?['candidate','original']:['original','candidate']){
   const errors=[]
   const url=process.argv[side==='original'?2:3]
   const {info}=await capture(browser,url,width,1)
   assert.ok(info.first&&info.backend==='WebGPU'&&!info.black)
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1})
   page.on('pageerror',e=>errors.push(e.message))
   await page.addInitScript(()=>{
    window.samples={draws:0,firstDraw:null,software:false}
    const adapter=GPUAdapter.prototype.requestDevice
    GPUAdapter.prototype.requestDevice=function(...args){
     if(this.info?.isFallbackAdapter)samples.software=true
     return adapter.apply(this,args)
    }
    for(const k of ['draw','drawIndexed']){
     const f=GPURenderPassEncoder.prototype[k]
     GPURenderPassEncoder.prototype[k]=function(...args){
      const out=f.apply(this,args)
      samples.draws++;samples.firstDraw??=performance.now()
      return out
     }
    }
   })
   const cdp=await page.context().newCDPSession(page)
   await cdp.send('Network.enable')
   let bytes=0
   cdp.on('Network.loadingFinished',e=>{bytes+=e.encodedDataLength})
   for(const visit of ['cold','return']){
    bytes=0
    await page.goto(url,{waitUntil:'commit'})
    await page.waitForFunction(()=>{
     const layer=document.querySelector('.stage canvas.air')
     return samples.draws>1&&layer?.checkVisibility({checkVisibilityCSS:true})&&layer.getBoundingClientRect().height>0
    },null,{timeout:12000})
    const clip={x:0,y:Math.floor(height*.84),width,height:Math.floor(height*.14)}
    const first=PNG.sync.read(await page.screenshot({clip}))
    // The first two compositor captures can contain the same frame.
    // Keep the original baseline and clock. Count all delay until visible motion.
    let changed=0, intervals=0
    while(changed<=10&&intervals<12){
     const before=await page.evaluate(()=>samples.draws)
     await page.waitForFunction(n=>samples.draws>=n+6,before,{timeout:3000})
     const second=PNG.sync.read(await page.screenshot({clip}))
     changed=0
     for(let i=0;i<first.data.length;i+=4)if(Math.abs(first.data[i]-second.data[i])>2)changed++
     intervals++
    }
    const state=await page.evaluate(()=>({...samples,seconds:performance.now()/1000,scroll:scrollY,wasm:typeof window.sauna?.segment==='function'}))
    assert.equal(state.software,false)
    assert.equal(state.scroll,0)
    assert.equal(state.wasm,side==='candidate')
    assert.ok(changed>10,'No visible water movement')
    assert.deepEqual(errors,[])
    const fps=await page.evaluate(async()=>{
     const start=samples.draws
     await new Promise(resolve=>setTimeout(resolve,1000))
     return samples.draws-start
    })
    const row={width,intervals,fps,pair,side,visit,first:info.first,changed,MB:bytes/1e6,...state}
    console.log(JSON.stringify(row))
    rows.push(row)
    fs.writeFileSync('evidence/pool.json',JSON.stringify(rows,null,2))
    if(visit==='cold'&&pair===0)await page.screenshot({path:'evidence/'+side+'-'+width+'.png'})
   }
   await page.context().setOffline(true)
   const offline=await page.reload({waitUntil:'domcontentloaded',timeout:8000}).then(r=>r?.ok()||false,()=>false)
   rows.at(-1).offline=offline
   await page.close()
   if(side===(pair%2?'original':'candidate'))assert.equal(rows.at(-1).offline,rows.at(-3).offline)
  }
 }
}finally{
 fs.writeFileSync('evidence/pool.json',JSON.stringify(rows,null,2))
 await browser.close()
}
