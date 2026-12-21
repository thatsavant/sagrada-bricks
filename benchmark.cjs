const {chromium}=require('playwright-core')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs')
const assert=require('node:assert/strict')
const viewport={width:1280,height:720}
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
 const report={chrome:browser.version(),viewport,runs:[]}
 try{
  for(const file of ['index','atelier','atelier','index','atelier','index','index','atelier']){
   const page=await browser.newPage({viewport,deviceScaleFactor:1})
   const errors=[]
   page.on('pageerror',e=>errors.push(e.message))
   await page.context().setOffline(true)
   await page.goto(pathToFileURL(file+'.html').href+'?skipintro=1&orbit=0&labels=0')
   await page.waitForFunction(()=>window.__sagrada?.snapshot().introDone&&window.__frames>6)
   await page.evaluate(()=>{window.requestAnimationFrame=()=>0})
   await page.waitForTimeout(200)
   const {gpu,images,ms}=await page.evaluate(()=>{
    const {world:w,snapshot}=window.__sagrada
    if(snapshot().standingPieces!==12060)throw Error('Incomplete build')
    const gl=w.renderer.getContext(), info=gl.getExtension('WEBGL_debug_renderer_info')
    const gpu=info?gl.getParameter(info.UNMASKED_RENDERER_WEBGL):'undisclosed'
    const pixel=new Uint8Array(4),ms=[],images={}
    function draw(angle){
     w.camera.position.set(179*Math.sin(angle),70,179*Math.cos(angle)-2)
     w.camera.lookAt(0,39,-2)
     w.render()
     gl.readPixels(640,360,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
    }
    for(let n=-16;n<48;n++){
     const t=performance.now()
     draw(.2+n*.015)
     if(n>=0)ms.push(performance.now()-t)
    }
    for(const mood of ['golden','night']){
     w.setMood(mood)
     draw(.57)
     images[mood]=w.canvas.toDataURL('image/jpeg',.96).split(',')[1]
    }
    if(gl.getError()!==gl.NO_ERROR||gl.isContextLost())throw Error('WebGL failed')
    return {gpu,images,ms}
   })
   assert.deepEqual(errors,[])
   if(!report.runs.some(r=>r.file===file))for(const [mood,data] of Object.entries(images))
    fs.writeFileSync('media/'+file+'-'+mood+'.jpg',Buffer.from(data,'base64'))
   report.gpu=gpu
   report.runs.push({file,ms:ms.map(v=>+v.toFixed(2))})
   console.log(file,gpu,ms.reduce((a,b)=>a+b)/ms.length)
   await page.close()
  }
  for(const file of ['index','atelier']){
   const sorted=report.runs.filter(r=>r.file===file).flatMap(r=>r.ms).sort((a,b)=>a-b)
   report[file]={bytes:fs.statSync(file+'.html').size,median:(sorted[95]+sorted[96])/2,p95:sorted[182]}
   console.log(file,report[file])
  }
  fs.writeFileSync('benchmark.json',JSON.stringify(report,null,2)+'\n')
 }finally{await browser.close()}
})()
