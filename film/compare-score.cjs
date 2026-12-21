// 80 BPM, ten bars. Glass bells, bowed harmonics, filtered air and ceramic clicks.
const sr=48000,N=30*sr,L=new Float32Array(N),R=new Float32Array(N),tau=Math.PI*2
let seed=396
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const hz=m=>440*2**((m-69)/12)
function voice(t,d,p,f){
 const l=Math.sqrt(1-p),r=Math.sqrt(p)
 for(let i=0,j=Math.round(t*sr);i<d*sr&&j<N;i++,j++){
   const s=i/sr,v=f(s,s/d)
   if(j>=0){L[j]+=l*v;R[j]+=r*v}
 }
}
function bell(t,m,a,p=.5){
 const w=hz(m)*tau
 voice(t,3.9,p,(s,u)=>a*(1-Math.exp(-s*245))*Math.exp(-s*1.8)*(1-u)*(Math.sin(w*s)+.34*Math.sin(w*s*2.003)+.13*Math.sin(w*s*3.98)*Math.exp(-6*s)))
}
function pad(t,m,a,p){
 const w=hz(m)*tau
 voice(t,4.4,p,(s,u)=>a*Math.pow(Math.sin(Math.PI*u),1.7)*(Math.sin(w*s)+.43*Math.sin(w*s*1.003)+.21*Math.sin(w*s*2.003+.34*Math.sin(11*s))+.11*Math.sin(w*s*3.001)))
}
const chords=[[38,57,62,65,76],[34,53,57,62,69],[41,53,60,64,69],[36,55,60,64,67],[34,53,57,62,69],[38,57,62,65,72],[33,52,57,60,64],[34,53,60,62,69],[36,55,60,64,74],[38,57,62,65,76]]
chords.forEach((c,k)=>{
 const t=k*3
 c.forEach((m,i)=>pad(t-.65,m,i?.051:.105,i?.15+i*.15:.5))
 bell(t,c[0],.19)
 const notes=k===9?[1,2,3,4]:k===7?[4,3,2]:[2,1,3,4,2,3,1,3]
 notes.forEach((j,i)=>bell(t+.375*i,c[j]+(i===3?12:0),.098*(i%2?.63:1),.27+.46*rand()))
 if([0,2,5,8,9].includes(k))voice(t,1.9,.5,(s,u)=>.29*Math.exp(-s*3.6)*(1-Math.exp(-s*110))*Math.sin(tau*(hz(c[0])*s+2*(1-Math.exp(-24*s)))))
})
for(let i=0;i<840;i++){
 const t=3+rand()*12.55,w=tau*(520+rand()*1650),a=.021+rand()**4*.087
 voice(t,.063,rand(),s=>a*Math.exp(-s*121)*(.52*Math.sin(w*s)+.25*Math.sin(w*s*2.73)+rand()-.5))
}
for(const t of [3,6,16,18.35,21,24,27]){
 let lo=0,hi=0
 voice(t-.81,1.35,.5,(s,u)=>{
   const raw=rand()-.5
   lo+=.027*(raw-lo);hi+=(.05+.37*u)*(raw-hi)
   return .15*(hi-lo)*Math.sin(u*Math.PI)**4
 })
}
const pcm=Buffer.alloc(N*4)
for(let i=0;i<N;i++){
 for(const delay of [5471,8467,12197,17581])if(i>=delay){
   L[i]+=.132*R[i-delay];R[i]+=.133*L[i-delay]
 }
 const fade=Math.min(1,i/480,Math.max(0,(N-i)/51000))
 pcm.writeInt16LE(Math.round(31000*fade*Math.tanh(3.05*L[i])),4*i)
 pcm.writeInt16LE(Math.round(31000*fade*Math.tanh(3.05*R[i])),4*i+2)
}
require('fs').writeFileSync('film/compare.pcm',pcm)
