'use strict'
// Original portrait. Permanent paint and moving features have independent layers.
const princess=(()=>{
 const face=document.getElementById('expression')
 let g=document.getElementById('portrait').getContext('2d')
 const pi=Math.PI
 function grad(x,y,X,Y,...colors){
  const v=g.createLinearGradient(x,y,X,Y)
  colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c));return v
 }
 function glow(x,y,r,...colors){
  const v=g.createRadialGradient(x,y,0,x,y,r)
  colors.forEach((c,i)=>v.addColorStop(i/(colors.length-1),c));return v
 }
 function path(d,fill,stroke,w=1){
  const p=typeof d==='string'?new Path2D(d):d
  if(fill){g.fillStyle=fill;g.fill(p)}
  if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke(p)}
  return p
 }
 function oval(x,y,r,h,fill,stroke,w){
  const p=new Path2D();p.ellipse(x,y,r,h,0,0,2*pi);return path(p,fill,stroke,w)
 }
 function local(x,y,angle,s,fn){
  g.save();g.translate(x,y);g.rotate(angle);g.scale(s,s);fn();g.restore()
 }
 function both(fn){for(const side of [-1,1]){
  g.save();g.translate(180,0);g.scale(side,1);fn(side);g.restore()
 }}
 const gold='#c58641',ink='#572938'
 function pearl(x,y,r,c='#f6d8dc'){
  oval(x,y,r,r,glow(x-r*.32,y-r*.4,1.45*r,'white',c,'#985170'),gold,.65)
  oval(x-r*.32,y-r*.4,r*.22,r*.2,'#fff')
 }
 function shine(x,y,s){
  local(x,y,0,s,()=>path('M0 -12 Q1 -1 8 0 Q1 1 0 12 Q-1 1 -8 0 Q-1 -1 0 -12','#fffddd'))
 }
 function flower(x,y,s,col){
  local(x,y,.3,s,()=>{
   for(let i=0;i<9;i++){
    g.rotate(2*pi/9)
    path('M0 0 C-22 -16 -10 -34 0 -29 C9 -35 17 -16 0 0',grad(0,0,0,-30,'#a95670',col,'#fffbea'),'#fff7dc',.75)
    path('M0 -3 Q-4 -13 0 -23',null,'#fff8',1.2)
   }
   for(let i=0;i<9;i++){g.rotate(2*pi/9);pearl(0,-8,2,'#ffd564')}
   pearl(0,0,6,'#f7ab33')
  })
 }
 function gem(x,y,s){
  local(x,y,0,s,()=>{
   path('M0 -16 Q22 6 0 16 Q-22 6 0 -16',grad(-10,-3,8,7,'#612784','#f49cf8','#7540bc','#e4beff'),gold,2.5)
   path('M0 -12 L5 5 L-5 5 Z','#ffffff72')
   shine(-3,-1,.52)
  })
 }
 g.scale(2,2)
 g.fillStyle=glow(158,166,228,'#fff6d5','#efd0de','#9374c8');g.fillRect(0,0,360,360)
 oval(180,180,169,169,null,'#fff6d1',2)
 for(let i=0;i<48;i++)shine((i*91)%360,(i*53)%360,.25+i%5*.15)
 const hair=grad(0,30,0,355,'#ac6554','#fae1b8','#daa077','#8d4a48','#f7d3ac','#ae6c59')
 path('M180 22 C67 16 62 108 58 168 C55 219 -4 189 21 268 Q-13 321 29 360 H331 Q380 318 339 268 C363 202 305 226 302 168 C298 108 293 16 180 22',hair)
 // Curved bands of champagne silk.
 function curl(d,y,h){
  const v=grad(0,y,0,y+h,'#ae695a','#ffe3b9','#fff5d8','#da986d','#a65850','#ffdbaf','#fff1ca','#ba7156')
  path(d,v,'#9d594d',.9)
  g.save();g.clip(new Path2D(d))
  for(let i=-8;i<10;i++){
   g.save();g.translate(i*2.6,i*.7)
   path(d,null,i%3?'#fff6d966':'#94432638',i%4?.9:2.4);g.restore()
  }
  g.restore()
 }
 both(side=>{
  for(let i=0;i<3;i++)local(-i*21,13*i,0,1,()=>curl('M92 82 C169 104 104 167 155 195 S202 259 142 268 S144 325 188 289 C158 371 58 302 114 249 S144 238 105 206 Q74 161 92 82',91,243))
 })
 // Neck, lace neckline and pendant.
 path('M145 228 Q160 289 111 294 Q42 304 38 360 H322 Q318 304 249 294 Q200 289 215 228',grad(0,250,0,352,'#ba6660','#ffcead','#fff0da'))
 both(()=>{
  path('M0 353 Q56 325 76 284 Q136 272 159 360 H0',grad(42,288,60,365,'#fff9fb','#d4a0f1','#8d60bc','#f2d3fc'),'#fef1da',3)
  for(let i=0;i<9;i++){
   const x=10+i*9,y=352-x*.34-x*x*.006
   oval(x,y,12,11,'#fff9','#fffbe5',1.6);pearl(x,y,3)
  }
  for(let i=0;i<12;i++)pearl(i*5,311-i*i*.177,3.4)
  flower(102,317,.89,'#cd98ff');flower(133,337,.55,'#fff9d2')
 })
 gem(180,322,1.04)
 // Face, soft rouge, ears.
 both(()=>oval(92,188,18,25,'#ffbfa2','#c87964'))
 path('M180 47 C271 43 292 125 273 200 C265 238 209 272 180 273 C151 272 95 238 87 200 C68 125 89 43 180 47',glow(181,174,111,'#fff9ef','#ffe6d1','#ffd5b6','#dc8d77'),'#ab6151',1.4)
 both(()=>{
  oval(65,208,34,20,glow(65,208,32,'#ff71836e','#ff919000'))
  for(let i=0;i<3;i++)oval(55+i*7,204+i%2*3,1.2,.9,'#fff9ef')
  path('M20 144 Q52 118 78 144 Q51 129 20 144','#99534a')
  pearl(98,207,5.8);pearl(98,218,3);gem(98,233,.83)
 })
 path('M176 194 Q168 209 183 207',null,'#da8a79',1.6)
 oval(179,202,3,1.8,'#fff')
 // Swept fringe and side locks.
 both(side=>{
  curl('M0 43 C15 -10 146 34 121 142 Q110 172 93 190 C115 94 20 133 0 43',24,160)
  curl('M0 45 C37 3 115 75 98 145 C91 88 18 122 0 45',18,130)
  curl('M94 128 C158 151 85 218 125 241 S173 290 124 310 Q178 359 96 359 C140 319 72 312 116 278 C137 252 57 243 94 177 Q109 147 94 128',129,230)
  path('M94 108 C133 187 61 207 98 262 Q113 279 91 290',null,'#fff4d0',1.7)
  for(let i=0;i<7;i++)pearl(11+i*11,45+i*i*.6,3.6)
  gem(75,57,.72)
  if(side===-1){flower(101,101,1.01,'#fa92bc');flower(125,125,.7,'#fff3c5');flower(75,81,.6,'#fbcede')}
  else {flower(104,104,.72,'#bf8df2');flower(121,130,.44,'#fff9d3')}
  pearl(95,208,4.5);pearl(95,216,3);gem(95,229,.75)
  shine(89,75,.87);shine(113,158,.64)
 })
 path('M140 40 L148 16 L163 31 L180 6 L197 31 L212 16 L220 40 Q180 61 140 40',grad(150,12,166,49,'#ffd98e','#fff8ce','#de9147','#fff5bf'),gold,1.5)
 gem(180,33,1.07);shine(163,36,.8)
 g=face.getContext('2d');g.scale(2,2);g.lineCap='round'
 function eye(side,k){
  const y=167+9*k
  const lid='M18 177 C'+(26+6*k)+' '+(153+32*k)+' 55 '+(141+45*k)+' 77 '+y
  const mask=path(lid+' C65 '+(197-11*k)+' 32 '+(199-14*k)+' 18 177Z',grad(0,151,0,190,'#c7a4c6','#fff9f5','#fff'),'#a35355',.8)
  g.save();g.clip(mask)
  const x=46
  oval(x,171,19.6,23,grad(0,149,0,193,'#170f3b','#55349e','#a569da','#ffd3ff'),'#3c2046',2)
  for(let i=-6;i<=6;i++)local(x,171,i*.18,1,()=>path('M0 13 L0 20',null,'#feecff90',1))
  oval(x,169,10.8,15,'#251337')
  oval(x+side*7,162,5.8,6.3,'white');oval(x-side*8,181,3,3,'#fffbea')
  shine(x+side*9,177,.52);g.restore()
  path(lid,null,'#542236',4.2)
  path('M65 '+(y-6+11*k)+' Q76 '+(y+3)+' 86 '+(y-8+8*k)+' Q82 '+(y+3)+' 74 '+(y+4),'#542236')
  for(let i=0;i<3;i++)path('M'+(67+i*4)+' '+(y-5+2*i+(10-i*2)*k)+' q6 '+(-2+6*k)+' 8 '+(-10+14*k),null,'#57243a',1.8)
 }
 function draw(k=0,a=0,round=0){
  g.clearRect(0,0,360,360)
  both(side=>eye(side,k))
  local(180,229,0,1,()=>{
   const w=21-10*round,h=2+15*a,t=2+5*a
   path('M-'+w+' -3 Q-6 '+(-t-4)+' 0 '+(-t)+' Q6 '+(-t-4)+' '+w+' -3 C'+(w*.63)+' '+(h+9)+' '+(-w*.63)+' '+(h+9)+' -'+w+' -3',grad(0,-8,0,h+6,'#c44a61','#ff8991','#ffb1ae'))
   const p=path('M-'+w+' -3 Q0 '+(5-17*a)+' '+w+' -3 C'+(w*.78)+' '+(h*1.33+1)+' '+(-w*.78)+' '+(h*1.33+1)+' -'+w+' -3','#7c2138','#a83448',1)
   g.save();g.clip(p)
   if(a>.16){oval(0,h+3,14,8,'#ff7382');oval(0,-6,17,6,'#fffbeb')}
   g.restore();oval(-3,h+1.7,4,.8,'#ffe8dd')
  })
 }
 const envelope=[14, 23, 38, 65, 75, 44, 49, 58, 70, 75, 84, 85, 84, 85, 85, 82, 79, 71, 65, 60, 57, 51, 13, 12, 11, 11, 9, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 46, 56, 68, 84, 95, 89, 79, 66, 31, 18, 35, 41, 77, 100, 93, 68, 31, 38, 37, 31, 26, 28, 34, 51, 67, 81, 80, 79, 66, 55, 45, 15, 25, 39, 50, 80, 60, 33, 33, 35, 72, 91, 94, 89, 84, 78, 67, 50, 39, 36, 35, 53, 63, 63, 61, 55, 50, 11]
 let job=null,frame=0,blink=performance.now()+1200,opening=0,shape=0,old='',last=0
 function tick(t){
  frame=0
  const dt=t-blink
  let eyes=0
  if(dt>=0){
   eyes=dt<90?dt/90:dt<144?1:Math.max(0,1-(dt-144)/144)
   if(dt>=288)blink=t+2300+Math.random()*3900
  }
  let amp=0,round=0
  if(job){
   if(job.clip){
    const i=job.clip.currentTime*40,j=Math.floor(i)
    if(!job.clip.paused&&!job.clip.ended)amp=((envelope[j]||0)*(1-i+j)+(envelope[j+1]||0)*(i-j))/100
    if(amp<.18)amp=0
    round=.46+.4*Math.sin(i*.49)
   }else if(!speechSynthesis.paused&&speechSynthesis.speaking){
    let elapsed=t-job.start
    let word=job.text
    while(word){
     const m=word.match(/^(\S+)\s*/)
     if(!m)break
     const len=150+Math.min(490,m[1].length*52)
     if(elapsed<len){
      const v=elapsed/len,char=m[1][Math.floor(v*m[1].length)]
      amp=(.3+.66*Math.abs(Math.sin(v*Math.PI*Math.ceil(m[1].length/3))))*Math.min(1,elapsed/55,(len-elapsed)/62)
      if(/[mbp]/i.test(char))amp*=.18
      round=/[ouw]/i.test(char)?1:.08
      break
     }
     elapsed-=len+(/[.!?,]/.test(m[1])?240:36)
     if(elapsed<0)break
     word=word.slice(m[0].length)
    }
   }
  }
  if(!amp)round=0
  const f=Math.min(1,(t-last)/47);last=t
  opening+=(amp-opening)*f;shape+=(round-shape)*f
  const key=[Math.round(eyes*25),Math.round(opening*35),Math.round(shape*15)].join('/')
  if(key!==old){draw(eyes,opening,shape);old=key;face.dataset.pose=key}
  if(!document.hidden)frame=requestAnimationFrame(tick)
 }
 function close(){
  job=null;opening=shape=0;old='';draw();face.dataset.pose='0/0/0'
 }
 function visible(){
  cancelAnimationFrame(frame);close()
  if(!document.hidden){blink=performance.now()+1300;frame=requestAnimationFrame(tick)}
 }
 document.addEventListener('visibilitychange',visible)
 window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);close()})
 window.addEventListener('pageshow',visible)
 visible()
 return {close,hello:clip=>{job={clip}},speak:u=>{job={u,text:u.text.trim(),start:performance.now()}},
 boundary(u,i){if(job?.u===u&&i>0){job.text=u.text.slice(i).trim();job.start=performance.now()}}}
})()
