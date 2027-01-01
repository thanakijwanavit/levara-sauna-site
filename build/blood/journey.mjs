import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
const {chromium}=createRequire(process.env.PLAYWRIGHT_AT||import.meta.url)('playwright')
const browser=await chromium.launch({args:['--enable-gpu','--disable-webgl']})
try {
 for(const width of [390,1440])for(const th of ['', '-th']){
  const results=[]
  for(const root of process.argv.slice(2)){
   const page=await browser.newPage({viewport:{width,height:width===390?844:900}})
   const errors=[], states=[]
   page.on('pageerror',e=>errors.push(e.message))
   for(const doc of ['index','docs']){
    await page.goto(new URL(doc+th+'.html',root).href)
    if(doc==='index'){
     const snapshot=()=>page.evaluate(()=>['#r-air','#r-door','#ends','#s-title','#cool'].map(id=>document.querySelector(id).textContent))
     states.push(await snapshot())
     await page.locator('#height').press('End')
     await page.locator('#upper').press('Space')
     await page.locator('#first').press('Space')
     await page.locator('#at').press('End')
     await page.locator('.more').click()
     await page.locator('.bar button').last().click()
     states.push(await snapshot())
     assert.notDeepEqual(states[0],states[1])
     await page.locator('.plan .room').last().press('Enter')
     assert.equal(await page.locator('.plan .room').last().getAttribute('aria-pressed'),'true')
    }else{
     const button=page.locator('.open').first()
     await button.evaluate(e=>{for(let d=e.closest('details');d;d=d.parentElement.closest('details'))d.open=true})
     await button.click()
     const pane=page.locator('.v-pane')
     for(const key of ['+','ArrowDown','0']){
      await pane.press(key)
      states.push(await pane.locator('img').evaluate(e=>e.style.transform))
     }
     await pane.press('Escape')
     await page.waitForFunction(()=>document.activeElement===document.querySelector('.open'))
    }
   }
   assert.deepEqual(errors,[])
   results.push(states)
   await page.close()
  }
  assert.equal(results.length,2)
  assert.deepEqual(results[1],results[0])
  console.log('Matched section, planner, plan and viewer',width,th||'en')
 }
}finally{await browser.close()}
