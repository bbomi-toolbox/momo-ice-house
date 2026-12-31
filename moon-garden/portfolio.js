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
const patterns=new Image()
patterns.src='../moon-talk/patterns.png'
const titles=['빈 도화지','드레스','꽃','왕관','공주','무도회 드레스','인어 드레스','나비','꽃다발','토끼','아기 용','성','요정 드레스']
function sheet(c,id){
 c.clearRect(0,0,1200,1200)
 c.save();c.lineWidth=c.canvas.width<200?20:6;c.strokeStyle='#85618d';c.fillStyle='transparent';c.lineJoin='round'
 if(id>=4){
 const n=id-4,x=[1,n>=6?403:420,835,1253],y=[0,417,836,1254],col=n%3,row=Math.floor(n/3)
 if(patterns.complete&&patterns.naturalWidth)c.drawImage(patterns,x[col],y[row],x[col+1]-x[col],y[row+1]-y[row],38,38,1124,1124)
 }else if(id===1){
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
const drafts=Array.from({length:13},()=>[]),widths=[5,14,29,54],tools=['pen','flower','gem','star','eraser']
let paper=0,color=0,width=1,tool=0,current=null
function sync(){
 for(const [id,index] of [['papers',paper],['colors',color],['sizes',width],['utensils',tool]])Array.from($(id).children).forEach((b,i)=>b.classList.toggle('on',index===i))
 $('replaceWork').hidden=draftLinks[paper]===null
 $('undo').disabled=$('wipe').disabled=!drafts[paper].length
}
function segment(action,i,draw=page.getContext('2d')){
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
},()=>choosePage(i)))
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
 drafts[paper].push(current);add(e);sync();window.garden?.act('paint',current.brush)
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
// Store only explicitly saved drawings. The pointer identifier never leaves the active gesture.
const storageKey='moon-garden:v1:pond-paint-1',draftLinks=Array(drafts.length).fill(null)
const message=$('paintNote'),shelf=$('myWorks'),modal=$('pictureDialog')
const localCopy=a=>JSON.parse(JSON.stringify(a))
function dataFor(i){
 return drafts[i].map(({brush,size,tint,coords})=>({brush,size,tint,coords:coords.map(([x,y])=>[x,y])}))
}
function collection(){
 const stored=JSON.parse(localStorage.getItem(storageKey)||'[]')
 if(!Array.isArray(stored)||stored.some(v=>!Number.isInteger(v.paper)||!drafts[v.paper]||!Array.isArray(v.lines)||!Number.isInteger(v.id)))throw Error()
 return stored
}
function notice(text){
 message.textContent=text
 $('shelfNote').textContent=text
}
function unavailable(){notice('저장할 수 없어요. Safari의 기기 저장 공간을 확인하거나 PNG로 받아 주세요.')}
function persist(list){
 try{localStorage.setItem(storageKey,JSON.stringify(list));return true}
 catch{unavailable();return false}
}
function savePainting(update){
 current=null
 try{
 const list=collection(),old=list.findIndex(a=>a.id===draftLinks[paper])
 const lines=dataFor(paper)
 if(update&&old<0){notice('원본이 없어요. 새 그림으로 저장해 주세요.');return}
 const id=update?draftLinks[paper]:Math.max(0,...list.map(v=>v.id),...draftLinks)+1
 const entry={id,paper,lines}
 if(update)list.splice(old,1)
 list.unshift(entry)
 if(persist(list)){draftLinks[paper]=id;sync();notice(update?'💗 이 기기에 덮어썼어요.':'💗 이 기기에 새 작품으로 저장했어요.')}
 }catch{unavailable()}
}
function askArt(question,label,action){
 $('checkText').textContent=question
 $('checkYes').textContent=label
 $('checkYes').onclick=()=>{$('checkArt').close();action()}
 $('checkArt').showModal();$('checkNo').focus()
}
$('checkNo').onclick=()=>$('checkArt').close()
$('paintSave').onclick=()=>savePainting(false)
$('replaceWork').onclick=()=>askArt('전에 저장한 그림을 지금 그림으로 바꿀까요?','덮어쓰기',()=>savePainting(true))
function choosePage(i){
 current=null;paper=i;redraw()
 notice('도안별로 그린 그림은 이 탭에 남아요. 새로고침 전에는 저장해 주세요.')
}
function paintIcon(canvas,i){
 const c=canvas.getContext('2d')
 c.save();c.scale(canvas.width/1200,canvas.height/1200)
 sheet(c,i);c.restore()
}
function openShelf(){
 shelf.replaceChildren()
 try{
 const items=collection()
 $('shelfNote').textContent=items.length?'그림을 눌러 이어 그려요.':'저장하기를 누르면 여기에 모여요.'
 for(const work of items){
 const cell=document.createElement('div'),b=document.createElement('button'),del=document.createElement('button')
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=210
 const layer=document.createElement('canvas');layer.width=layer.height=210
 const ctx=layer.getContext('2d');ctx.scale(.175,.175)
 for(const line of work.lines)line.coords.forEach((v,i)=>segment(line,i,ctx))
 const c=canvas.getContext('2d');paintIcon(canvas,work.paper)
 c.globalCompositeOperation='multiply';c.drawImage(layer,0,0)
 b.append(canvas);b.setAttribute('aria-label','이어서 그리기 '+work.id)
 b.onclick=()=>{
 const open=()=>{drafts[work.paper]=localCopy(work.lines);draftLinks[work.paper]=work.id;modal.close();choosePage(work.paper);notice('✏️ 이어 그려요. 저장하기는 새 작품을 만들어요.')}
 if((drafts[work.paper].length||draftLinks[work.paper]!==null)&&JSON.stringify(dataFor(work.paper))!==JSON.stringify(work.lines))askArt('이 도안에서 그리던 그림을 닫고 열까요? 저장하지 않은 선은 사라져요.','열기',open)
 else open()
 }
 del.textContent='🗑 삭제'
 del.onclick=()=>askArt('저장한 이 그림을 지울까요?','삭제',()=>{
 try{
 const kept=collection().filter(v=>v.id!==work.id)
 if(persist(kept)){if(draftLinks[work.paper]===work.id)draftLinks[work.paper]=null;sync();openShelf()}
 }catch{unavailable()}
 })
 cell.append(b,del);shelf.append(cell)
 }
 }catch{unavailable()}
}
function openDialog(all){
 current=null;$('designs').hidden=!all;shelf.hidden=all
 $('pictureTitle').textContent=all?'색칠 도안':'내 그림 모음'
 if(all){
 $('shelfNote').textContent='이전 도안을 다시 누르면 그리던 그림이 보여요.'
 $('designs').replaceChildren()
 titles.forEach((name,i)=>item('designs',name,c=>{
 if(i)paintIcon(c.canvas,i)
 else{c.fillStyle='#896890';c.font='68px system-ui';c.fillText('＋',26,86)}
 },()=>{modal.close();choosePage(i)}).append(name))
 }else openShelf()
 if(!modal.open)modal.showModal()
}
$('libraryArt').onclick=()=>openDialog(false)
$('allDesigns').onclick=()=>openDialog(true)
$('closePics').onclick=()=>modal.close()
$('pngWork').onclick=()=>{
 try{
 const out=$('pngView');out.width=out.height=1200
 const c=out.getContext('2d');c.fillStyle='white';c.fillRect(0,0,1200,1200)
 c.drawImage(page,0,0);c.globalCompositeOperation='multiply';c.drawImage(base.canvas,0,0)
 const url=out.toDataURL('image/png')
 $('pngLink').href=url;$('pngModal').showModal()
 }catch{notice('PNG를 만들 수 없어요. 먼저 이 기기에 저장해 주세요.')}
}
$('pngClose').onclick=()=>{$('pngModal').close()}
$('pngModal').onclose=()=>{$('pngLink').removeAttribute('href');$('pngView').width=1200}
patterns.addEventListener('load',()=>{
 if(paper>=4)redraw()
 if(modal.open)openDialog(!$('designs').hidden)
})
patterns.addEventListener('error',()=>notice('새 도안을 불러오지 못했어요. 그림을 저장한 뒤 새로고침해 주세요.'))

const details=[
 "owl 75 42,crystal 105 78,moon 256 36,telescope 239 92,globe 85 174,candle 164 174,cup 279 223,scroll 82 348,key 254 347,bookmark 239 301",
 "clock 108 69,train 277 140,umbrella 68 196,bicycle 141 180,suitcase 190 237,sunflower 280 253,cat 79 291,ticket 132 361,waterfall 205 104",
 "lantern 49 35,sailboat 117 97,soldier 286 55,bear 56 117,horse 228 112,drum 151 207,gift 60 296,candy cane 142 280,engine 235 301",
 "butterfly 79 61,bird 222 102,birdhouse 278 53,watering can 53 186,hat 163 219,shovel 277 255,frog 91 307,snail 260 327,lily 21 313",
 "bell 76 72,dove 151 72,balloon 271 53,envelope 128 140,mailbox 51 225,bag 253 248,feather 151 253,stamp 261 333,ink 128 308",
 "guitar 44 154,tent 112 92,fox 217 113,basket 267 190,fire 151 213,compass 264 295,marshmallows 124 288,lamp 46 274,moon 292 26",
 "hair bow 48 35,necklace 118 105,whisk 135 165,bunny 167 166,strawberries 29 214,cup 82 226,eggs 143 231,jar 186 227",
 "flower 40 34,hands 78 75,flying berry 140 34,rabbit 135 110,pink bow 142 135,cream 81 186,petals 48 225,window 110 16",
 "ribbon 54 38,earring 64 103,eye 91 91,ear 176 100,paw 167 157,strawberry 124 166,cream 84 201,daisy 143 207",
 "hair clip 42 34,rose 122 100,bunny 164 74,bow 144 181,thread 192 226,scissors 63 228,pink flower 24 194,berry 109 139",
 "lantern 31 34,gazebo 168 61,deer 23 120,cake 138 114,squirrel 36 200,teapot 114 195,kitten 184 191,bird 156 100",
 "lantern 21 24,sunset 154 38,earring 72 120,rabbit 161 103,candles 117 158,rose 119 189,bow 130 222,berry 67 234",
 "ray 49 19,fish 80 42,palace 140 67,princess 119 123,hand 145 160,coral 180 209,tail 44 179,gold coral 149 228",
 "hair jewels 32 63,crown 170 26,octopus 161 61,pearl 134 112,shell 103 87,sleeve 31 132,coral 172 174,rocks 177 227",
 "star 126 55,octopus 173 106,dolphin 165 143,hedgehog 151 184,dragon 49 169,hand 120 105,hair flower 34 62,shell 70 229",
 "treble clef 96 26,music notes 141 60,octopus 173 99,dolphin 173 189,hedgehog 82 212,dragon 42 164,flower 42 66,palm 110 117",
 "bridge 49 32,waterfall 173 24,dragon 67 111,octopus 102 80,princess 131 64,starfish 148 151,water lily 173 221,hedgehog 105 104",
 "jellyfish 40 18,fish 24 48,shell 140 52,octopus 141 81,seahorse 180 156,sleeve 68 117,flower 34 225,dress 84 198",
 "balloon 171 16,castle 160 74,dragon 132 129,wing 77 197,blossoms 41 18,waterfall 171 123,daisy 148 225,hair bow 62 92",
 "tower 59 28,balloon 172 22,hand 138 63,dragon 143 133,wing 41 168,flag 180 95,rose 181 224,tail 18 208",
 "cloud 107 37,balloon 176 48,flower 87 87,dragon 127 172,wing 44 156,cape 41 123,hand 99 163,eye 112 112",
 "rainbow 47 41,balloon 169 15,waterfall 163 98,dragon 136 115,wing 55 161,tail 35 202,rose 20 228,tree 17 43",
 "sun 134 59,balloon 172 27,hair clip 26 89,dragon 126 101,ribbon 173 100,gem 161 199,cape 51 198,hand 133 151",
 "moon 139 18,gazebo 24 39,bear 157 100,bow 168 122,dragon 68 164,star 135 205,tiny castle 175 16,rose 184 235",
 "door 149 55,ribbon 150 159,tree 189 57,hair 48 95,dress 62 179,hand 109 138,flowers 168 204,window 124 29",
 "daisies 62 40,necklace 74 104,hand 153 98,hedgehog 154 153,ribbon 116 196,flower 34 229,sleeve 36 128,leaves 132 12",
 "thread 22 69,window 171 28,machine 167 104,bow 102 164,hedgehog 172 183,scissors 160 234,pins 53 235,spool 17 221",
 "daisy 55 42,earring 51 95,flower 125 120,hedgehog 161 150,basket 23 232,bow 132 224,hand 98 148,daisy crown 168 124",
 "curtain 63 35,lantern 163 32,bunny 158 102,hedgehog 119 93,bow 129 124,cape 58 171,shoe 123 205,deer 189 80",
 "star 132 65,lantern 138 29,hedgehog 158 118,shoe 54 222,flower 174 226,bow 165 137,dress 83 157,hand 134 113"
]
const names=[...new Set(details.flatMap(line=>line.split(',').map(t=>t.replace(/ \d+ \d+$/,''))))]
// Group singulars, synonyms and close visual variants without changing saved clue IDs.
const families=['berry,flying berry,strawberry,strawberries','bird,dove','blossoms,flower,flowers,pink flower,hair flower','bow,hair bow,pink bow,ribbon','bunny,rabbit','candle,candles','castle,palace,tiny castle','cat,kitten','coral,gold coral','crown,daisy crown','crystal,gem','daisy,daisies','engine,train','hand,hands,palm','lamp,lantern','hair clip,hair jewels','spool,thread','lily,water lily'].map(v=>v.split(','))
const kinds=names.map(name=>families.find(f=>f.includes(name))?.[0]||name)
const maps=details.map((line,i)=>line.split(',').map(t=>{
 const [,label,x,y]=t.match(/^(.+) (\d+) (\d+)$/)
 return {id:names.indexOf(label),x:x*900/(i<6?320:200),y:y*1110/(i<6?400:250)}
}))
const pages=maps.map((_,i)=>i),library='moon-garden:v1:pond-pictures-2'
let deck=[],index=-1,targets=[],hint=-1,spark=0,frame=0,which=-1,ready=false,previous=[],past=[],epoch=0
try{
 const [left,last,ids,history]=JSON.parse(localStorage.getItem(library))
 if([left,ids,history].every(Array.isArray)&&pages.includes(last)&&left.every(i=>pages.includes(i))){
 deck=left;index=last;previous=ids;past=history
 }
}catch{}
const art=pages.map(i=>{
 if(i>=6)return sheets[Math.floor((i-6)/6)]
 return new Image()
})
function loadPic(i){
 if(i<6&&!art[i].naturalWidth&&!art[i].src)art[i].src='../moon-talk/seek'+i+'.png'
}
function scene(c,i){
 const img=art[i],n=i-6,row=n%6>=3,edge=n>=6?572:558
 if(i<6)c.drawImage(img,0,0,c.canvas.width,c.canvas.height)
 else c.drawImage(img,n%3*458+4,row?edge+4:4,450,(row?1145-edge:edge)-8,0,0,c.canvas.width,c.canvas.height)
}
function next(choice){
 cancelAnimationFrame(frame);hint=-1;spark=0;which=-1;ready=false
 const ticket=++epoch
 if(!deck.length)deck=shuffle([...pages])
 const seen=new Set(previous.map(id=>kinds[id]))
 const fresh=i=>maps[i].filter(o=>!seen.has(kinds[o.id]))
 index=Number.isInteger(choice)?choice:index<0?deck.find(i=>i<6):deck.find(i=>i!==index&&fresh(i).length>=6)??deck.find(i=>i!==index)??deck[0]
 deck=deck.filter(i=>i!==index)
 const last=new Set(past[index]||[])
 // Leave enough different clues for the next illustration, even near the end of a cycle.
 const avoid=new Set((maps[deck[0]]||[]).map(o=>kinds[o.id]))
 const score=o=>Number(last.has(o.id))+2*Number(avoid.has(kinds[o.id]))
 const ranked=shuffle([...maps[index]]).sort((a,b)=>score(a)-score(b))
 const pool=ranked.filter(a=>!seen.has(kinds[a.id]))
 const selected=pool.filter((o,i)=>pool.findIndex(p=>kinds[p.id]===kinds[o.id])===i).slice(0,6)
 if(selected.every(o=>last.has(o.id))&&pool.some(o=>!last.has(o.id)))selected[selected.length-1]=pool.find(o=>!last.has(o.id))
 targets=shuffle(selected).map(o=>({...o,found:false}))
 previous=past[index]=targets.map(o=>o.id)
 try{localStorage.setItem(library,JSON.stringify([deck,index,previous,past]))}catch{}
 $('clues').replaceChildren();g.clearRect(0,0,900,1110)
 $('forward').textContent='다음 그림 ▶'
 $('roomName').textContent='🔍 '+(index+1)+' / '+pages.length
 $('praise').textContent='그림을 펼치는 중…'
 function open(){
 if(ticket!==epoch||room.hidden)return
 ready=true;window.garden?.seek(targets.map(o=>names[o.id]));scene(g,index);$('praise').textContent='🔎  0 / '+targets.length
 targets.forEach(({id,x,y},n)=>item('clues',names[id],c=>c.drawImage(picture,Math.max(0,Math.min(756,x-72)),Math.max(0,Math.min(966,y-72)),144,144,0,0,120,120),()=>point(n)))
 speak('아래 그림 조각을 찾아봐. 조각을 누르면 알려 줄게.',true)
 }
 loadPic(index)
 art[index].decode().then(open,()=>{if(ticket===epoch)$('praise').textContent='다음 그림을 눌러 주세요.'})
}
$('atlas').onclick=()=>{
 const list=$('albumList');list.replaceChildren()
 pages.forEach(i=>{
 const b=item('albumList',String(i+1),c=>{
 loadPic(i);c.canvas.height=148
 art[i].decode().then(()=>scene(c,i),()=>{if(art[i].naturalWidth)scene(c,i)})
 },()=>{$('album').close();next(i)})
 b.append(String(i+1)+(deck.includes(i)?' ✨':''))
 })
 $('album').showModal()
}
$('againPic').onclick=()=>next(index)
$('albumBack').onclick=()=>$('album').close()
function halo(x,y,r,color){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.strokeStyle=color;g.lineWidth=7;g.stroke()
}
function paint(t=performance.now()){
 cancelAnimationFrame(frame)
 if(room.hidden||$('look').hidden)return
 if(!ready)return
 scene(g,index)
 targets.forEach(({x,y,found},n)=>{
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
function point(n){
 if(targets[n]?.found)return
 window.garden?.help();hint=n;paint()
}
picture.onpointerdown=e=>{
 if(!ready)return
 const b=picture.getBoundingClientRect(),x=(e.clientX-b.left)*900/b.width,y=(e.clientY-b.top)*1110/b.height
 const distances=targets.map(o=>Math.hypot(o.x-x,o.y-y))
 const d=Math.min(...distances),n=distances.indexOf(d)
 if(d>Math.max(70,29*900/b.width)||targets[n].found)return
 window.garden?.act('seek',names[targets[n].id]);targets[n].found=true;$('clues').children[n].disabled=true
 hint=-1;which=n;spark=performance.now()+900;paint()
 const count=targets.filter(o=>o.found).length,name=names[targets[n].id]
 $('praise').textContent=(count===targets.length?'🏆 ':'✨ ')+name+'　'+count+' / '+targets.length
 if(count===targets.length)$('forward').textContent='🌟 다음 그림 ▶'
 speak(count===targets.length?name+'! You found them all!':name+'!')
}
$('light').onclick=()=>{
 if(!ready)return;const remaining=targets.map((o,i)=>o.found?-1:i).filter(i=>i>=0)
 if(remaining.length)point(remaining[(remaining.indexOf(hint)+1)%remaining.length])
}
$('forward').onclick=next
window.stampGift=(brush)=>{
 if(!['star','moon','bow','flower'].includes(brush))return
 const n=drafts[paper].length
 drafts[paper].push({brush,size:29,tint:shades[color],coords:[[260+170*(n%5),280+160*(Math.floor(n/5)%5)]]})
 redraw()
}
window.galleryPreview=()=>{
 const a=collection()[0];if(!a)return
 const c=document.createElement('canvas');c.width=c.height=1200
 const ctx=c.getContext('2d');sheet(ctx,a.paper)
 for(const l of a.lines)l.coords.forEach((_,i)=>segment(l,i,ctx))
 return c
}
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
