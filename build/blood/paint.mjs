// Separate browser presentation time from screenshot capture and PNG encoding.
// Use fresh contexts and reverse the order on alternating pairs.
import {createRequire} from 'node:module'
import assert from 'node:assert/strict'
import {writeFile} from 'node:fs/promises'
const {chromium}=createRequire(process.env.PLAYWRIGHT_AT)('playwright')
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--enable-gpu','--disable-webgl']})
const rows=[]
try{
 for(const width of [390,1440]){
  for(let pair=0;pair<8;pair++)for(const side of pair%2?[1,0]:[0,1]){
   const page=await browser.newPage({viewport:{width,height:width===390?844:900}})
   try{
    await page.addInitScript(()=>{
     const watch=new MutationObserver(()=>{
      const image=document.querySelector('.scene img[fetchpriority="high"]')
      if(image){image.setAttribute('elementtiming','pool');watch.disconnect()}
     })
     watch.observe(document,{childList:true,subtree:true})
     new PerformanceObserver(list=>{
      for(const e of list.getEntries())if(e.identifier==='pool'&&e.renderTime>0&&e.intersectionRect.width>0)window.poolPaint??=e.renderTime
     }).observe({type:'element',buffered:true})
    })
    await page.goto(process.argv[side+2],{waitUntil:'commit'})
    await page.waitForFunction(()=>window.poolPaint>0,null,{timeout:5000})
    rows.push({width,pair,side,ms:await page.evaluate(()=>window.poolPaint)})
   }finally{await page.close()}
  }
  const median=side=>{
   const t=rows.filter(r=>r.width===width&&r.side===side).map(r=>r.ms).sort((a,b)=>a-b)
   assert.equal(t.length,8)
   return (t[3]+t[4])/2
  }
  console.log(width,'pool image median presentation ms',median(0),median(1))
  if(median(1)>median(0))process.exitCode=1
 }
}finally{
 await browser.close()
 await writeFile('evidence/paint.json',JSON.stringify(rows,null,2))
}
