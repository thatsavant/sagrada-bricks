const {chromium}=require('playwright-core'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url'),{spawn}=require('child_process'),{once}=require('events');
(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--ignore-gpu-blocklist']});try{
let p=await b.newPage({viewport:{width:1920,height:1080}});p.on('pageerror',e=>console.error(e));await p.context().setOffline(true);
await p.goto(pathToFileURL(path.resolve('atelier.html')).href+'?skipintro=1&orbit=0');await p.waitForTimeout(3100);
console.log(await p.evaluate(()=>{window.requestAnimationFrame=()=>0;return __sagrada.snapshot()}));
await p.waitForTimeout(200);
await p.evaluate(()=>{const {world:w,state:s,model}=__sagrada;w.setOrbit(false);w.setLabels(false);window.frame=(n)=>{
let t=n/30;if(n===0)document.querySelector('#btnReset').click();
if(t<9){let goal=Math.floor(model.total*Math.min(1,(t+.12)/8.5));while(s.cursor<goal){let f=w.rtByPiece[s.cursor++];Object.assign(f,{st:1,animT:0,animDelay:0,animDur:.36,grow:.0001,liftY:f.animLift*.88,alert:0});w.growSet.add(f.idx)}w.markDirty();w.colorsDirty=true}
if(n===300)document.dispatchEvent(new KeyboardEvent('keydown',{key:'4',bubbles:true}));
if(n===435)document.dispatchEvent(new KeyboardEvent('keydown',{key:'1',bubbles:true}));
if(n===480)document.querySelector('#modeDestroy').click();
if(n===501)document.querySelector('#btnCollapse').click();
if(n===630)document.querySelector('#btnRebuild').click();
const ease=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
let a,d,h,y,x=0,v=-2;
if(t<3){a=3.65-t*.24;d=70+15*t;h=1+6*t;y=45+t*6;v=-13+3*t}
else if(t<6){a=1.85-t*.17;d=99+7*t;h=27+1*(t-3);y=43+5*(t-3)}
else if(t<10){a=.21+.12*(t-6);d=160+20*ease((t-6)/2.5);h=36+4*ease((t-6)/2);y=82-5*(t-6)}
else if(t<12.5){a=-.7+.23*(t-10);d=54+2*(t-10);h=11+5*(t-10);y=8+6*(t-10);v=10}
else if(t<14.5){a=1.8+.26*(t-12.5);d=86;h=59+5*(t-12.5);y=83}
else {a=.73-.1*(t-14.5);let zoom=ease((t-17.5)/2.5)-ease((t-21)/2.45);d=179-53*zoom;h=39-35*zoom;y=70+zoom*29+10*Math.cos(t-14.5)}
w.update(1/30,t);w.camera.position.set(x+d*Math.sin(a),y,v+d*Math.cos(a));w.camera.lookAt(x,h,v);w.render();return w.canvas.toDataURL('image/jpeg',.958).split(',')[1]}});
const test=false;let ff=test?null:spawn(require('@ffmpeg-installer/ffmpeg').path,['-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r','30','-i','pipe:0','-vf','scale=1920:1080:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','16','-threads','6','-movflags','+faststart','-y',path.join(__dirname,'atelier.mp4')],{stdio:['pipe','inherit','inherit'],windowsHide:true});
for(let i=0;i<765;i+=test?15:1){let data=Buffer.from(await p.evaluate(i=>frame(i),i),'base64');if(!test&&!ff.stdin.write(data))await once(ff.stdin,'drain');if([30,90,180,270,315,360,420,450,540,570,720].includes(i))fs.writeFileSync(path.join(__dirname,'atelier'+i+'.jpg'),data);if(i%150===0)console.log(i)}
if(ff){ff.stdin.end();await once(ff,'close')}
}finally{await b.close()}})()




