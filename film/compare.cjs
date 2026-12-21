// Run from the repository root. Two unmodified pages share one capture clock.
const {chromium}=require('playwright-core'),fs=require('node:fs'),{spawn}=require('node:child_process'),{once}=require('node:events')
const preview=process.argv.includes('--preview')
async function main(){
 const b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']})
 let ff
 try{
 const p=await b.newPage({viewport:{width:1440,height:1080}})
 p.on('pageerror',e=>console.error(e))
 await p.route('**/*',route=>{
   const file=new URL(route.request().url()).pathname.slice(1)
   if(!file)return route.fulfill({contentType:'text/html',body:'<style>iframe{position:absolute;inset:0;width:1440px;height:1080px;border:none}</style><iframe src="/index.html?skipintro=1&orbit=0"></iframe><iframe src="/atelier.html?skipintro=1&orbit=0"></iframe>'})
   if(!['index.html','atelier.html'].includes(file))return route.abort()
   route.fulfill({contentType:'text/html',body:fs.readFileSync(file,'utf8')})
 })
 await p.goto('http://capture.test/?skipintro=1')
 await p.waitForFunction(()=>[...document.querySelectorAll('iframe')].every(f=>f.contentWindow.__sagrada?.snapshot().introDone),null,{timeout:90000})
 await p.evaluate(()=>{for(const f of document.querySelectorAll('iframe')) f.contentWindow.requestAnimationFrame=()=>0})
 await p.waitForTimeout(250)
 await p.evaluate(()=>{
 const apps=Array.from(document.querySelectorAll('iframe'),f=>f.contentWindow.__sagrada)
 const [original,atelier]=apps
 for(const key of ['pieces','steps'])if(JSON.stringify(original.model[key])!==JSON.stringify(atelier.model[key]))throw Error('Different '+key)
 const W=1440,H=1080,output=document.createElement('canvas')
 output.width=W;output.height=H
 const g=output.getContext('2d',{alpha:false}),gold='#ffdaa0',ice='#a8e6ff'
 const ease=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)}
 function text(str,x,y,size,color='#fff',align='left',serif=false,tracking=0){
   g.font=(serif?'normal ':'600 ')+size+'px '+(serif?'Georgia':'"Segoe UI"')
   g.letterSpacing=tracking+'px';g.textAlign=align;g.fillStyle=color;g.shadowColor='rgba(0,0,0,.48)';g.shadowBlur=9;g.shadowOffsetY=2;g.fillText(str,x,y);g.shadowBlur=g.shadowOffsetY=0
 }
 function shade(x,y,dx,dy,opacity){
   const grad=g.createLinearGradient(x,y,x+dx,y+dy)
   grad.addColorStop(0,'rgba(3,8,16,'+opacity+')');grad.addColorStop(1,'rgba(3,8,16,0)')
   g.fillStyle=grad;g.fillRect(0,0,W,H)
 }
 function line(x,y,w,h,c){g.fillStyle=c;g.fillRect(x,y,w,h)}
 function label(x,name,desc,color){
  line(x,55,46,4,color);text(name,x,110,38);text(desc,x,149,21,color,'left',false,3)
 }
 for(const {world:w} of apps){w.setOrbit(false);w.setLabels(false)}
 window.frame=(n,quick)=>{
   const t=n/30,split=t>=6&&t<16||t>=24&&t<27,hero=t<3||t>=27
   let a,d,h,y,v=-2,x=0,shift=0
   const prog=ease((t-3)/12.3),total=original.model.total
   const count=t<3?total:Math.round(total*Math.min(1,.005+.995*(.42*prog+.58*Math.max(0,Math.min(1,(t-3)/12.3)))))
   if(hero){
     const k=t<3?t:t-30
     a=.54+.127*k;d=180-5*Math.sin(k*.73);h=39;y=72-k*3;shift=.177
   }else if(t<6){
     const u=(t-3)/3
     a=3.92-u*1.04;d=80+u*38;h=3+u*14;y=59-u*16;v=-11+u*7
   }else if(t<16){
     const u=(t-6)/10
     a=2.02-1.66*u;d=183+21*ease(u);h=24+15*ease((u-.25)/.65);y=70+18*Math.sin(u*3.14)
   }else if(t<21){
     const u=(t-16)/5
     a=-.86+u*1.35;d=59+u*14;h=10+u*17;y=7+u*21;v=12-u*4
   }else if(t<24){
     const u=(t-21)/3
     a=1.45+u*.94;d=84+9*u;h=43+u*19;y=40+u*48
   }else{
     a=.97-(t-24)*.19;d=204;h=39;y=83-(t-24)*4
   }
   for(const app of apps){
     const {world:w,state:s}=app
     if(t>=3&&t<16){
       if(s.cursor>count)w.canvas.ownerDocument.querySelector('#btnReset').click()
       while(s.cursor<count){
         const f=w.rtByPiece[s.cursor++]
         Object.assign(f,{st:1,animT:0,animDelay:0,animDur:.34,grow:.0001,liftY:f.animLift*.92,alert:0})
         w.growSet.add(f.idx)
       }
       w.markDirty();w.colorsDirty=true
     }
     const mood=t>=21&&t<27?'night':'golden'
     if(w.moodName!==mood)w.setMood(mood)
     w.update(quick ? .5 : 1/30,t)
     w.camera.position.set(x+d*Math.sin(a),y,v+d*Math.cos(a));w.camera.lookAt(x,h,v)
     w.camera.setViewOffset(W,H,-shift*W,0,W,H)
     if(s.cursor!==count)throw Error('Out of sync '+n+' '+s.cursor+' '+count)
   }
   function layer(app,src,dest,width){
     if(width<1)return
     app.world.render()
     g.drawImage(app.world.canvas,src,0,width,H,dest,0,width,H)
   }
   if(split){
     layer(original,360,0,720);layer(atelier,360,720,720)
     line(719,0,2,H,'#ffffffac')
     shade(0,0,0,240,.94);shade(0,H,0,-195,.86)
     label(52,'DeepSeek','ORIGINAL BUILD',gold)
     label(772,'Astra 6.3 Ultra','VISUAL PASS',ice)
     if(t<16){
       const step=original.model.steps.findIndex(s=>s.last>=count-1)+1
       text(count.toLocaleString('en-US')+' / 12,060 PIECES',54,1004,28,'#fff','left',false,1)
       text('STEP '+String(step).padStart(3,'0')+' / 255',W-54,1004,28,'#fff','right',false,1)
       line(55,1030,W-110,5,'#ffffff42');line(55,1030,(W-110)*count/total,5,gold)
     }else text('Same 12,060 pieces. Same camera.',720,1011,40,'#fff','center',true)
   }else if(hero){
     layer(atelier,0,0,W)
     shade(0,0,730,0,.91)
     line(66,360,74,4,gold)
     text('SAGRADA FAMÍLIA',62,425,28,gold,'left',false,5)
     text(t<3?'One build.':'DeepSeek',60,531,84,'#fff','left',true)
     text(t<3?'Two looks.':'× Astra',60,624,84,'#fff','left',true)
     text(t<3?'DeepSeek  ×  Astra 6.3 Ultra':'12,060 virtual pieces',65,695,31,ice)
   }else if(t<6){
     layer(original,0,0,W);shade(0,H,0,-365,.94)
     text('DEEPSEEK   /   FROM THE PDF',64,910,26,gold,'left',false,3)
     text('We gave DeepSeek the LEGO instructions.',60,991,55,'#fff','left',true)
   }else{
     const edge=Math.round(W*(1-ease((t-17.2)/2.3)))
     layer(original,0,0,edge);layer(atelier,edge,edge,W-edge)
     if(edge>0&&edge<W)line(edge-2,0,4,H,'#ffecc6')
     shade(0,H,0,-285,.93)
     const left=edge>W/2
     text(left?'DEEPSEEK':'ASTRA 6.3 ULTRA',59,938,25,left?gold:ice,'left',false,4)
     text(left?'Original render':t<21?'Same build. New lighting.':'Atelier at night',56,1010,54,'#fff','left',true)
   }
   return output.toDataURL('image/jpeg',.96).split(',')[1]
 }
 })
 if(!preview){
   ff=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-r','30','-i','pipe:0','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','16','-threads','6','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','film/picture.mp4'],{stdio:['pipe','inherit','inherit'],windowsHide:true})
 }
 for(let n=0;n<900;n+=preview?15:1){
   const bytes=Buffer.from(await p.evaluate(([n,q])=>frame(n,q),[n,preview]),'base64')
   if(preview||n===476)fs.writeFileSync('film/view'+String(n).padStart(3,'0')+'.jpg',bytes)
   if(ff&&!ff.stdin.write(bytes))await once(ff.stdin,'drain')
   if(n%90===0)console.log(n)
 }
 if(ff){ff.stdin.end();if((await once(ff,'close'))[0])throw Error('Encoder failed')}
 }finally{await b.close();if(ff&&ff.exitCode==null)ff.kill()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
