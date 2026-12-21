const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const crypto=require('node:crypto')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
 try {
  let reference
  for(const file of ['index.html','atelier.html']){
   const page=await browser.newPage({viewport:{width:1440,height:900}})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   page.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,300))})
   page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())})
   await page.context().setOffline(true)
   await page.goto(pathToFileURL(file).href+'?skipintro=1&orbit=0')
   const wait=predicate=>page.waitForFunction(predicate,null,{timeout:30000})
   await wait(()=>window.__sagrada?.snapshot().introDone&&window.__frames>5)
   const data=await page.evaluate(()=>{
    const {model:m,world:w}=__sagrada
    return {pieces:m.pieces,steps:m.steps,shapes:w.geoCache.size,batches:w.buckets.size,core:m.chapters.reduce((n,c)=>n+c.coreCount,0)}
   })
   const {pieces,steps,shapes,batches,core}=data
   assert.equal(pieces.length,12060)
   assert.equal(steps.length,255)
   assert.deepEqual(steps.flatMap(s=>s.pieces),pieces.map((p,i)=>{assert.equal(p.id,i);return i}))
   const hash=crypto.createHash('sha256').update(JSON.stringify({pieces,steps})).digest('hex')
   console.log(file,{shapes,batches,core,hash})
   if(reference)assert.equal(hash,reference)
   reference=hash
   if(file==='atelier.html'){
    await page.keyboard.press('h')
    await wait(()=>document.body.classList.contains('clean'))
    await page.keyboard.press('h')
    await page.setViewportSize({width:390,height:844})
    await page.waitForTimeout(800)
    await page.setViewportSize({width:1440,height:900})
   }
   await page.keyboard.press('4')
   await wait(()=>__sagrada.snapshot().mood==='night')
   await page.keyboard.press('d')
   await wait(()=>__sagrada.snapshot().mode==='destroy')
   await page.click('#btnCollapse')
   await wait(()=>__sagrada.snapshot().falling>0)
   await page.click('#btnRebuild')
   await wait(()=>__sagrada.snapshot().standingPieces===12060)
   await page.keyboard.press('d')
   await page.click('#btnReset')
   await wait(()=>__sagrada.snapshot().cursor===0)
   await page.keyboard.press('ArrowRight')
   await wait(()=>__sagrada.snapshot().cursor>0)
   assert.deepEqual(errors,[])
   console.log('PASS',file)
   await page.close()
  }
 }finally{await browser.close()}
})()
