const sr=48000,n=25.5*sr,a=new Float32Array(n*2);
function add(t,f,d,v,p,noise=0){let l=Math.sqrt(1-p),r=Math.sqrt(p),b=0;
for(let i=0;i<d*sr*5;i++){let k=(Math.floor(t*sr)+i)*2;if(k>=a.length)break;let s=i/sr;
b+=Math.min(.92,f/7000)*(Math.random()*2-1-b);
let x=v*(1-Math.exp(-s/(noise?.001:.018)))*Math.exp(-s/d)*((1-noise)*(Math.sin(s*f*6.283)+.29*Math.sin(s*f*12.582)+.11*Math.sin(s*f*18.91))+noise*b);
a[k]+=x*l;a[k+1]+=x*r}}
for(let [j,c] of [[0,[38,57,62,65,69,76]],[3,[34,53,57,62,65,72]],[6,[41,53,60,64,69,72]],[9,[36,55,60,64,67,74]],[12,[34,53,57,62,65,77]],[15,[33,52,57,61,64]],[21,[38,57,62,66,69,76]]])c.forEach((m,i)=>add(j+i*.22,440*2**((m-69)/12),i?1.1:1.8,i?.087:.13,.32+.37*Math.random()));
for(let j=0;j<600;j++){let t=Math.random()*8.7;add(t,600+Math.random()*1800,.009,.08,Math.random(),.68)}
for(let j=0;j<730;j++){let t=16.7+Math.random()**1.6*3.2;add(t,180+Math.random()*1600,.021,.076,Math.random(),.81)}
add(16.67,52,.63,.33,.5,.18);
for(let i=0;i<220;i++)add(21+Math.random()*1.68,900+Math.random()*1500,.012,.08,Math.random(),.61);
require('fs').writeFileSync(__dirname+'/br.pcm',Buffer.from(a.buffer))
