'use strict'
;(()=>{
const room=$('atelier'),page=$('sketch'),draw=page.getContext('2d'),base=$('base').getContext('2d'),picture=$('dream'),g=picture.getContext('2d')
const portrait=$('cameo'),origin=portrait.parentElement
let silent=false,speech,version=0,retryTimer
function stopVoice(){
 version++;clearTimeout(retryTimer)
 if(speech){speech.onstart=speech.onboundary=speech.onend=speech.onerror=null;speech=null}
 try{s?.cancel()}catch{}
 princess.close()
}
function speak(text,ko=false,attempt=0){
 stopVoice()
 if(silent||room.hidden||!s)return
 const tag=version
 try{
 const voice=s.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(ko?'ko':'en'))
 if(!voice){if(attempt<10)retryTimer=setTimeout(()=>speak(text,ko,attempt+1),150);return}
 const u=speech=new SpeechSynthesisUtterance(text)
 u.voice=voice;u.lang=voice.lang;u.rate=.93
 u.onstart=()=>{if(version===tag)princess.speak(u)}
 u.onboundary=e=>{if(version===tag)princess.boundary(u,e.charIndex)}
 u.onend=u.onerror=()=>{if(version===tag)stopVoice()}
 retryTimer=setTimeout(()=>{if(version===tag)stopVoice()},9000)
 s.speak(u)
 }catch{stopVoice()}
}
const shades=['#f35186','#ff946c','#f8c43b','#6cc876','#2abcc6','#4590f1','#8759ce','#da80eb','#ffb4cb','#945744','#43304d','#fffef4']
const shapes=['flower','gem','star','heart','bow','moon','leaf','pearl','sun','butterfly']
function ellipse(c,x,y,w,h,a=0){
 c.beginPath();c.ellipse(x,y,w,h,a,0,2*Math.PI);c.fill();c.stroke()
}
function path(c,d){const p=new Path2D(d);c.fill(p);c.stroke(p)}
function motif(c,name,x,y,r,color,outline=false,angle=0){
 c.save();c.translate(x,y);c.scale(r/50,r/50);c.rotate(angle)
 c.lineJoin='round';c.lineCap='round';c.lineWidth=outline?(c.canvas.width<200?5:1.4):2.2
 c.strokeStyle=outline?'#8a648e':'#965933'
 const grad=c.createLinearGradient(-25,-42,20,40)
 grad.addColorStop(0,'#fffef8');grad.addColorStop(.5,color||'white');grad.addColorStop(1,color||'white')
 c.fillStyle=outline?'transparent':grad
 if(name==='flower'||name==='sun'){
 const n=name==='flower'?6:12
 for(let j=0;j<n;j++){ellipse(c,0,outline?-28:-24,name==='flower'?(outline?11.5:15):6,outline?16:21);c.rotate(Math.PI*2/n)}
 c.fillStyle=outline?'transparent':'#ffcb54';ellipse(c,0,0,name==='flower'?12:22,name==='flower'?12:22)
 }else if(name==='gem'){
 path(c,'M-45 -12L-24 -36H24L45 -12L0 42Z')
 c.stroke(new Path2D('M-45 -12H45M0 42L-18 -12L0 -36L18 -12Z M-24 -36L-18 -12 M24 -36L18 -12'))
 }else if(name==='star')path(c,'M0 -47L14 -15L47 -13L22 9L29 41L0 24L-29 41L-22 9L-47 -13L-14 -15Z')
 else if(name==='heart')path(c,'M0 42C-92 -20 -21 -59 0 -22C21 -59 92 -20 0 42Z')
 else if(name==='bow'){
 path(c,'M0 4L-16 43L-22 31L-36 34L-14 0ZM0 4L16 43L22 31L36 34L14 0Z')
 path(c,'M0 -5Q-56 -61 -42 13Q-33 22 0 4Q33 22 42 13Q56 -61 0 -5Z')
 ellipse(c,0,0,10,11)
 }else if(name==='moon')path(c,'M8 -44A44 44 0 1 0 43 21Q-19 26 8 -44Z')
 else if(name==='leaf'){path(c,'M-34 34Q-48 -31 39 -39Q39 43 -34 34Z');c.stroke(new Path2D('M-44 45L27 -27M-15 15V-10M-4 4H22'))}
 else if(name==='pearl')ellipse(c,0,0,34,34)
 else{
 for(const side of [-1,1]){c.save();c.scale(side,1);path(c,'M0 0C47 -75 60 -12 26 1C60 43 7 48 0 0Z');c.restore()}
 ellipse(c,0,0,5,21)
 }
 if(!outline){c.fillStyle='#ffffffeb';c.strokeStyle='transparent';ellipse(c,name==='moon'?-23:-10,name==='moon'?18:-16,4,6,.45)}
 c.restore()
}
function sheet(c,id){
 c.clearRect(0,0,1200,1200)
 c.save();c.lineWidth=c.canvas.width<200?20:6;c.strokeStyle='#85618d';c.fillStyle='transparent';c.lineJoin='round'
 if(id===1){
 path(c,'M425 141Q600 339 775 141L866 198Q975 327 818 368L764 316L726 458Q966 629 1092 953Q600 1201 108 953Q234 629 474 458L436 316L382 368Q225 327 334 198Z')
 c.stroke(new Path2D('M425 141Q600 475 775 141M474 458H536M664 458H726M465 420H518M682 420H735M108 953Q480 976 560 535M640 535Q720 976 1092 953M150 862Q600 1120 1050 862'))
 motif(c,'bow',600,436,125,null,true)
 for(let i=0;i<9;i++)motif(c,'flower',240+i*90,852+95*Math.sin(i*Math.PI/8),45,null,true)
 for(let i=0;i<11;i++)ellipse(c,475+i*25,252+93*Math.sin(i*Math.PI/10),10,10)
 motif(c,'heart',600,693,83,null,true)
 }else if(id===2){
 c.stroke(new Path2D('M600 1065Q615 815 600 606M600 1065Q540 878 420 758M600 1065Q660 878 780 758'))
 for(const [x,y,r] of [[600,343,293],[287,618,245],[913,618,245]])motif(c,'flower',x,y,r,null,true)
 motif(c,'leaf',792,909,175,null,true);motif(c,'leaf',408,909,175,null,true,-Math.PI/2)
 motif(c,'butterfly',204,255,128,null,true);motif(c,'butterfly',996,255,128,null,true)
 }else if(id===3){
 path(c,'M146 407L360 572L581 246M619 246L840 572L1054 407M1062 407L953 916Q600 1014 247 916L138 407')
 c.stroke(new Path2D('M218 792Q600 890 982 792'))
 for(const [x,y] of [[125,373],[600,193],[1075,373]])motif(c,'star',x,y,90,null,true)
 motif(c,'gem',600,606,175,null,true)
 for(const x of [362,838])motif(c,'heart',x,692,91,null,true)
 for(let i=0;i<7;i++)ellipse(c,300+100*i,869+30*Math.sin(Math.PI*i/6),29,29)
 }
 c.restore()
}
function item(id,label,icon,fn){
 const b=document.createElement('button');b.setAttribute('aria-label',label)
 const cv=document.createElement('canvas');cv.width=cv.height=120
 icon(cv.getContext('2d'));b.append(cv);b.onclick=fn;$(id).append(b);return b
}
function badge(id,type){
 const c=$(id).querySelector('canvas').getContext('2d')
 if(type){motif(c,'butterfly',55,63,51,'#d490fc');c.strokeStyle='#573680';c.lineWidth=11;c.lineCap='round';c.beginPath();c.arc(56,62,49,0,7);c.moveTo(90,98);c.lineTo(126,134);c.stroke()}
 else{motif(c,'flower',55,74,57,'#ff97c6');c.strokeStyle='#9e5828';c.fillStyle='#ffd461';c.lineWidth=3;path(c,'M52 103L110 15L131 32L72 116L43 129Z')}
}
badge('drawRoom');badge('huntRoom',true)
const drafts=Array.from({length:4},()=>[]),widths=[5,14,29,54],tools=['pen','flower','gem','star','eraser']
let paper=0,color=0,width=1,tool=0,current=null
function sync(){
 for(const [id,index] of [['papers',paper],['colors',color],['sizes',width],['utensils',tool]])Array.from($(id).children).forEach((b,i)=>b.classList.toggle('on',index===i))
 $('undo').disabled=$('wipe').disabled=!drafts[paper].length
}
function segment(action,i){
 const [x,y]=action.coords[i],p=action.coords[i-1]||[x,y]
 const {brush,size,tint}=action
 draw.save()
 if(brush==='pen'||brush==='eraser'){
 draw.globalCompositeOperation=brush==='eraser'?'destination-out':'source-over'
 draw.lineCap='round';draw.lineWidth=brush==='eraser'?Math.max(42,size*2):size
 draw.strokeStyle=tint;draw.beginPath();draw.moveTo(...p);draw.lineTo(x+.01,y);draw.stroke()
 }else motif(draw,brush,x,y,43+size*1.35,tint)
 draw.restore()
}
function redraw(){
 sheet(base,paper);draw.clearRect(0,0,1200,1200)
 for(const a of drafts[paper])a.coords.forEach((_,i)=>segment(a,i))
 sync()
}
;['빈 도화지','드레스','꽃','왕관'].forEach((title,i)=>item('papers',title,c=>{
 c.scale(.1,.1);c.lineWidth=18;c.strokeStyle='#ae88b8';c.strokeRect(26,26,1148,1148)
 if(i){sheet(c,i)}else{c.fillStyle='#b193bf';c.font='460px system-ui';c.fillText('＋',372,770)}
},()=>{current=null;paper=i;redraw()}))
shades.forEach((v,i)=>item('colors',['분홍','주황','노랑','초록','민트','파랑','보라','연보라','연분홍','갈색','먹색','흰색'][i],c=>{
 c.fillStyle=v;c.strokeStyle='#74507942';c.lineWidth=3;ellipse(c,60,60,51,51)
},()=>{color=i;if(tool===4)tool=0;sync()}))
widths.forEach((v,i)=>item('sizes','굵기 '+(i+1),c=>{c.fillStyle='#674886';c.strokeStyle='transparent';ellipse(c,60,60,v*.76+4,v*.76+4)},()=>{width=i;sync()}))
tools.forEach((v,i)=>item('utensils',['연필','꽃','보석','별','지우개'][i],c=>{
 if(!i||i===4){
 c.lineWidth=4;c.strokeStyle='#754b75';c.fillStyle=i?'#ffaabc':'#ffcd65'
 path(c,i?'M9 70L69 10L110 51L50 111H39Z':'M16 80L79 11L108 39L46 104L8 114Z')
 if(i){c.fillStyle='white';path(c,'M9 70L38 41L79 82L50 111H39Z')}
 else c.stroke(new Path2D('M16 80L46 104'))
 }else motif(c,v,60,60,55,shades[i+1])
},()=>{tool=i;sync()}))
function add(e){
 const rect=page.getBoundingClientRect(),x=(e.clientX-rect.left)*1200/rect.width,y=(e.clientY-rect.top)*1200/rect.height
 const last=current.coords.at(-1)
 if(last&&Math.hypot(last[0]-x,last[1]-y)<(current.brush==='pen'||current.brush==='eraser'?1:80+current.size*2))return
 current.coords.push([x,y]);segment(current,current.coords.length-1)
}
page.onpointerdown=e=>{
 if(current&&e.pointerType!=='pen')return
 e.preventDefault();page.setPointerCapture(e.pointerId)
 current={id:e.pointerId,brush:tools[tool],size:widths[width],tint:shades[color],coords:[]}
 drafts[paper].push(current);add(e);sync()
}
page.onpointermove=e=>{
 if(current?.id!==e.pointerId)return
 const list=e.getCoalescedEvents?.()
 for(const point of list?.length?list:[e])add(point)
}
page.onpointerup=page.onpointercancel=page.onlostpointercapture=e=>{if(current?.id===e.pointerId)current=null}
$('undo').onclick=()=>{current=null;drafts[paper].pop();redraw()}
$('wipe').onclick=()=>{current=null;$('warning').showModal();$('keep').focus()}
$('keep').onclick=()=>$('warning').close()
$('eraseAll').onclick=()=>{drafts[paper]=[];$('warning').close();redraw()}
// Anchor points per illustration, expressed as percentages of the cropped story page.
const anchors=[
 [[11,12],[80,17],[19,40],[89,41],[9,67],[43,65],[68,82],[39,93],[19,86]],
 [[14,12],[86,12],[16,42],[47,50],[93,62],[11,81],[33,83],[69,85],[22,65]],
 [[11,14],[38,22],[79,14],[88,46],[16,60],[39,72],[72,81],[90,67],[18,91]],
 [[19,14],[65,8],[91,23],[16,54],[52,46],[85,60],[20,84],[48,91],[87,83]],
 [[12,8],[85,22],[12,49],[42,60],[85,63],[70,84],[18,78],[28,92],[92,87]],
 [[18,10],[86,13],[11,40],[43,49],[87,55],[20,79],[51,85],[81,77],[10,93]],
 [[13,11],[51,12],[88,28],[12,42],[69,45],[84,68],[16,77],[45,82],[83,92]],
 [[12,12],[53,15],[86,11],[13,47],[69,41],[31,64],[90,71],[55,82],[24,90]]
]
const englishNames=['flower','diamond','star','heart','bow','moon','leaf','pearl','sun','butterfly']
const targetTints=['#f697b5','#8fcde9','#ffd454','#ff7492','#eb99de','#ffd56c','#8fc879','#e8bafd','#ffca53','#a7a7fb']
let deck=[],index=-1,targets=[],hint=-1,spark=0,frame=0,which=-1,ready=false
function halo(x,y,r,color){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle=color;g.lineWidth=7;g.stroke()
}
function paint(t=performance.now()){
 cancelAnimationFrame(frame)
 if(room.hidden||$('look').hidden)return
 const i=index>>1,row=index%2,edge=i?572:558
 const image=sheets[i]
 if(!image?.naturalWidth){$('praise').textContent='그림을 펼치는 중…';return}
 if(!ready){ready=true;$('praise').textContent='🔎  0 / 6'}
 g.drawImage(image,row?920:4,row?edge+4:4,450,(row?1145-edge:edge)-8,0,0,900,1110)
 targets.forEach(({x,y,id,angle,found},n)=>{
 g.save();g.globalAlpha=found?1:.81
 g.shadowColor='#8952259c';g.shadowBlur=6;g.shadowOffsetY=4
 motif(g,shapes[id],x,y,41,targetTints[id],false,angle);g.restore()
 if(found){halo(x,y,48,'#fffce1');halo(x,y,55,'#4da88c')}
 if(hint===n&&!found){
 halo(x,y,80+12*Math.sin(t/200),'#ffbe3c');halo(x,y,73+12*Math.sin(t/200),'white')
 g.font='70px system-ui';g.textAlign='center';g.fillText(y>200?'👇':'👆',x,y>200?y-92:y+146)
 }
 if(n===which&&t<spark){
 const f=(spark-t)/900
 g.save();g.globalAlpha=Math.min(1,f*2)
 for(let k=0;k<9;k++){
 const a=k*2*Math.PI/9+f*.6,d=60+(1-f)*100
 motif(g,'star',x+d*Math.cos(a),y+d*Math.sin(a),18,'#ffdf48')
 }
 g.restore()
 }
 })
 if(t<spark||hint>=0)frame=requestAnimationFrame(paint)
}
sheets.forEach((im,i)=>im.addEventListener('load',()=>{if(i===(index>>1))paint()}))
function point(n){
 if(targets[n]?.found)return
 hint=n;paint()
}
function next(){
 cancelAnimationFrame(frame);hint=-1;spark=0;which=-1;ready=false
 if(!deck.length){
 deck=shuffle(anchors.map((_,i)=>i))
 if(deck.at(-1)===index)deck.unshift(deck.pop())
 }
 index=deck.pop()
 const ids=shuffle(shapes.map((_,i)=>i))
 targets=shuffle([...anchors[index]]).slice(0,6).map(([x,y],n)=>({x:9*x,y:11.1*y,id:ids[n],angle:(Math.random()-.5)*.57,found:false}))
 $('clues').replaceChildren()
 targets.forEach(({id},n)=>item('clues',englishNames[id],c=>motif(c,shapes[id],60,60,55,targetTints[id]),()=>point(n)))
 $('forward').textContent='다음 그림 ▶'
 $('roomName').textContent='🔍 '+(8-deck.length)+' / 8'
 paint();speak('작은 그림 여섯 개를 찾아봐. 어려우면 그림 단서를 눌러 줘.',true)
}
picture.onpointerdown=e=>{
 if(!ready)return
 const b=picture.getBoundingClientRect(),x=(e.clientX-b.left)*900/b.width,y=(e.clientY-b.top)*1110/b.height
 const distances=targets.map(o=>Math.hypot(o.x-x,o.y-y))
 const d=Math.min(...distances),n=distances.indexOf(d)
 if(d>Math.max(70,29*900/b.width)||targets[n].found)return
 targets[n].found=true;$('clues').children[n].disabled=true
 hint=-1;which=n;spark=performance.now()+900;paint()
 const count=targets.filter(o=>o.found).length,name=englishNames[targets[n].id]
 $('praise').textContent=(count===6?'🏆 ':'✨ ')+name+'　'+count+' / 6'
 if(count===6)$('forward').textContent='🌟 다음 그림 ▶'
 speak(count===6?name+'! You found them all!':name+'!')
}
$('light').onclick=()=>{
 const remaining=targets.map((o,i)=>o.found?-1:i).filter(i=>i>=0)
 if(remaining.length)point(remaining[(remaining.indexOf(hint)+1)%remaining.length])
}
$('forward').onclick=next
function enter(drawing){
 halt(true);document.body.classList.add('playRoom')
 room.hidden=false;$('huntTools').hidden=$('look').hidden=drawing
 $('paintTools').hidden=$('paper').hidden=!drawing
 window.scrollTo(0,0)
 if(drawing){$('roomName').textContent='그림방';redraw();speak('색을 골라 마음껏 그려 봐!',true)}
 else{$('roomSeat').append(portrait);next()}
}
$('drawRoom').onclick=()=>enter(true)
$('huntRoom').onclick=()=>enter(false)
$('roomSound').onclick=()=>{silent=!silent;$('roomSound').textContent=silent?'🔇':'🔊';stopVoice();if(!silent)speak('Hello!')}
$('roomExit').onclick=()=>{
 current=null;stopVoice();cancelAnimationFrame(frame);room.hidden=true;origin.prepend(portrait)
 document.body.classList.remove('playRoom');window.scrollTo(0,0)
}
document.addEventListener('visibilitychange',()=>{
 if(room.hidden)return
 if(document.hidden){stopVoice();cancelAnimationFrame(frame);current=null}
 else paint()
})
})()
