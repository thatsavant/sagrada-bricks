// Reproducible presentation layer for the archived single-file test.
const fs=require('node:fs'),crypto=require('node:crypto')
let html=fs.readFileSync('index.html','utf8')
if(crypto.createHash('sha256').update(html).digest('hex')!=='a9b47111c8eb62758158f243950148a5cd73277d73cd655858540fa23f0fef41')throw Error('Unexpected input. Check the original hash.')
function patch(from,to){
 if(html.split(from).length!==2)throw Error(from)
 html=html.replace(from,()=>to)
}
patch('try{Ex()}catch(n)', 'try{('+studio.toString()+')()}catch(n)')
patch('labelsOn:Pn.get("labels")!=="0"','labelsOn:Pn.get("labels")==="1"')
patch('<title>Sagrada','<title>Atelier · Sagrada')
patch('<b>LEGO</b><span>®</span> Architecture','<b>Atelier</b> &nbsp; / &nbsp; Barcelona')
patch('</head>',`<style>
:root{--glass:rgba(8,16,23,.78);--glass-strong:rgba(7,15,23,.93);--gold:#ebbc78;--muted:#cbc8bf;--dim:#a8abae}
.panel,.dock{border-radius:14px;background:linear-gradient(155deg,#19232ce8,#080f19ec);box-shadow:0 14px 46px #02071155,inset 0 1px #ffe9cc17}
.brand-title{letter-spacing:-.03em}
#cinema{position:fixed;bottom:24px;right:24px;z-index:42;color:#ffe4ba;font:600 11px system-ui;letter-spacing:.1em;text-transform:uppercase;background:#0b141cc9;border:1px solid #ffd69e55;padding:10px 16px;border-radius:32px}
#app.intro-on~#cinema,body.clean #app>*:not(canvas):not(.modal):not(:has(canvas)),body.clean #cinema:not(:hover):not(:focus){opacity:0;pointer-events:none}
body.clean #cinema:not(:hover):not(:focus){pointer-events:auto}
@media(max-width:1190px){#cinema{display:none}}
#intro .intro-line{display:none}
#intro .intro-title{font-weight:400}
</style></head>`)
fs.writeFileSync('atelier.html',html)
function studio(){
 Object.assign(Cn.golden,{label:'Studio',swatch:['#fcd898','#885c37','#113443'],uTop:0x071123,uHorizon:0x274458,uBottom:0x0a101e,sunDir:[-.68,.61,.48],sunCol:0xffdbac,sunInt:4.25,hemiSky:0xbfe0ff,hemiGround:0xbf825a,hemiInt:.58,fillInt:.23,fillCol:0xffdeb1,rimInt:2.45,rimCol:0xaeddff,envInt:1.15,fog:0x172735,fogD:.00125,bloom:.22,glassGlow:1.32,groundCol:0xffffff})
 Object.assign(Cn.night,{rimInt:3.1,glassGlow:3,hemiInt:.7,sunInt:2.4,bloom:.53,groundCol:0x99bfff})
 Object.assign(Cn.dusk,{rimInt:1.5,groundCol:0xffc5ae})
 Cn.midday.groundCol=0xffffff
 An[0].pos=[110,78,181];An[0].tgt=[0,32,-2]
 Ex()
 const w=W,renderer=w.renderer
 w.materials.p.roughness=.29
 w.materials.p.clearcoatRoughness=.18
 const button=document.createElement('button')
 button.id='cinema';button.textContent='Cinema  ·  H'
 document.body.append(button)
 button.onclick=()=>{
  if(C.intro)return
  const on=document.body.classList.toggle('clean')
  button.textContent=on?'Show controls  ·  H':'Cinema  ·  H'
  button.blur()
  w.setLabels(!on&&C.labelsOn)
 }
 document.addEventListener('keydown',event=>{if(!event.repeat&&(event.key.toLowerCase()==='h'||event.key==='Escape'&&document.body.classList.contains('clean')))button.click()})
 // Calibrated turntable with a ring of inlaid brass marks.
 const surface=document.createElement('canvas')
 surface.width=surface.height=2048
 const g=surface.getContext('2d')
 g.translate(1024,1024)
 const wash=g.createRadialGradient(0,0,120,0,0,1024)
 ;['#060a10','#263946','#15202e','#0b1320','#050c14'].forEach((v,i)=>wash.addColorStop(i/4,v))
 g.fillStyle=wash;g.fillRect(-1024,-1024,2048,2048)
 g.scale(13,13)
 for(const r of [39.9,40.22,43,46,62]){
  g.strokeStyle=r<=43?'#c19158':'#395364';g.lineWidth=r===40.22?.135:.064
  g.beginPath();g.arc(0,0,r,0,2*Math.PI);g.stroke()
 }
 for(let i=0;i<360;i++){
  g.fillStyle=i%10?'#927454':'#efcf93';g.fillRect(-.05,40.45,.10,i%10?i%5?.37:.84:1.65)
  g.rotate(Math.PI/180)
 }
 const tex=new Es(surface)
 tex.colorSpace=He;tex.anisotropy=8
 tex.repeat.setScalar(740*13/1024);tex.offset.setScalar((1-tex.repeat.x)/2)
 Object.assign(w.groundMat,{map:tex,roughness:.48,metalness:.22,envMapIntensity:.06,needsUpdate:true})
 // Use the source engine's shader pass and render targets.
 const fx=w.composer
 const shade=new ko({
  uniforms:{tDiffuse:{value:null},zMap:{value:null},screen:{value:new mt()},lens:{value:1},studio:{value:1}},
  vertexShader:'varying vec2 uv0;void main(){uv0=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`
 varying vec2 uv0;
 uniform sampler2D tDiffuse,zMap;
 uniform vec2 screen;
 uniform float lens,studio;
 float depth(vec2 uv){return 800./(1600.-texture2D(zMap,uv).x*1599.5);}
 void main(){
   vec2 q=uv0-.5;
   vec3 col=texture2D(tDiffuse,uv0).rgb;
   float z=depth(uv0);
   if(z>265. && studio>.5){
     col=mix(col,mix(vec3(.004,.009,.023),vec3(.048,.125,.18),exp(-9.*dot(q,q))),smoothstep(265.,490.,z));
   }else if(z<480.){
     float occ=0.;
     float angle=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
     vec2 dir=vec2(cos(angle),sin(angle));
     for(int i=0;i<12;i++){
       dir=mat2(.737,.676,-.676,.737)*dir;
       float r=.19+float(i*i)*.022;
       vec2 off=dir*r*lens/z/screen;
       float a=z-depth(uv0+off),b=z-depth(uv0-off);
       vec2 v=vec2(a,b)/r;
       vec2 slopes=v*inversesqrt(v*v+1.)*(1.-smoothstep(vec2(3.),vec2(10.),abs(v)));
       occ+=max(0.,slopes.x+slopes.y-.095);
     }
     col*=exp(-occ*vec3(.16,.18,.20));
   }
   col*=1.-.64*dot(q,q);
   gl_FragColor=vec4(col,1.);
 }`
 })
 for(const target of [fx.renderTarget1,fx.renderTarget2]){
  const z=new target.texture.constructor()
  z.isRenderTargetTexture=false;z.isDepthTexture=true;z.format=1026;z.type=1014
  z.minFilter=z.magFilter=1003;z.generateMipmaps=false;z.flipY=false
  z.image={width:target.width,height:target.height};target.depthTexture=z
 }
 const draw=shade.render.bind(shade)
 shade.render=(r,out,input,...args)=>{
  const u=shade.uniforms
  u.zMap.value=input.depthTexture;u.screen.value.set(input.width,input.height)
  u.lens.value=input.height*.5*w.camera.projectionMatrix.elements[5]
  u.studio.value=+(w.moodName==='golden')
  draw(r,out,input,...args)
 }
 fx.insertPass(shade,1)
}


