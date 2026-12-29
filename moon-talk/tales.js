'use strict'
// Only the rotation and opening counters survive a visit. No dialogue or choices.
const titles=['토끼의 거꾸로 생일','문어의 소원 진주','아기 용과 빨간 풍선','고슴도치 의상실']
const actors=[['토끼','rabbit'],['문어','octopus'],['아기 용','dragon'],['고슴도치','hedgehog']]
const jobs=[['제빵사','baker'],['인어','mermaid'],['조종사','pilot'],['디자이너','designer']]
const openings=[
 ['Oops! The cake just sneezed!','The rabbit wants breakfast on her cake!','Our candles won’t stop dancing!','The cake is singing before the guests arrive!'],
 ['The pearl is whispering a wish.','Eight arms, but just one wish!','A secret is hiding in this shell.','The octopus found a sleeping pearl!'],
 ['Catch that red balloon!','The wind stole our birthday mail!','My little dragon lost the string!','Look up! A balloon just waved at us.'],
 ['My prickles keep popping buttons!','A tiny customer needs a big idea.','The forest runway opens at sunset!','The hedgehog wants a dress with no sleeves!']
]
const clues=[
 ['🌙','달','moon','I change shape at night.','Sometimes I look like a banana.'],
 ['🐚','조개','shell','I have a door, but no house.','Hold me close to hear the sea.'],
 ['⭐','별','star','I sparkle far away.','I have five points in your picture.'],
 ['🐟','물고기','fish','I swim without arms.','I have fins and a tail.']
]
let rotation={deck:[],last:-1,counts:[0,0,0,0]},active=null
try{
 const r=JSON.parse(localStorage.getItem('pond-editions-1'))
 if(r&&r.counts.length===4&&r.counts.every(Number.isInteger)&&Array.isArray(r.deck)&&r.deck.every(i=>titles[i]))rotation=r
}catch{}
function shuffle(a){
 for(let i=a.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function order(){
 if(!rotation.deck.length){
  rotation.deck=shuffle([0,1,2,3])
  if(rotation.deck[0]===rotation.last)rotation.deck.push(rotation.deck.shift())
 }
 return rotation.deck
}
function interrupt(){
 if(worker?.busy||worker&&!prepared){worker.terminate();worker=null;prepared=false}
 halt(false,'그림을 골라요. 마이크는 사용하지 않아요.')
 $('words').value='';$('composer').hidden=true;$('echo').textContent=''
}
function view(mode){
 $('old').hidden=mode!=='old';$('shelf').hidden=mode!=='shelf'
 $('stage').hidden=$('story').hidden=mode!=='book'
 $('pond').hidden=mode!=='shelf';$('shelves').hidden=mode!=='old'
 $('chat').hidden=!prepared||mode!=='old'
 $('intro').hidden=prepared&&mode==='old'
 $('detail').textContent='';$('heard').textContent=''
 window.scrollTo(0,0)
}
function library(){
 active=null;utter='';$('words').value='';$('line').textContent='';$('echo').textContent=''
 $('acts').replaceChildren();$('magic').textContent=''
 view('shelf')
 const ids=order().concat([0,1,2,3].filter(i=>!rotation.deck.includes(i)))
 $('covers').replaceChildren(...ids.map((i,k)=>{
  const b=document.createElement('button'),pic=document.createElement('span')
  pic.className='tile q'+i;b.dataset.id=i;b.append(pic,(k?'':'✦ ')+titles[i]);b.onclick=()=>openBook(i);return b
 }))
 buttons()
}
function classic(){
 interrupt();active=null;utter='';view('old');buttons()
 if(prepared){$('answer').textContent='Let’s play!';choose(['Adventure','Dress shop','My turn']);status(ready)}
 else status('보호자와 준비하기를 눌러 대화 모델을 받아요.')
}
function openBook(i,listenAgain=false){
 interrupt()
 rotation.last=i;rotation.deck=order().filter(x=>x!==i)
 const v=rotation.counts[i]++%4
 try{localStorage.setItem('pond-editions-1',JSON.stringify(rotation))}catch{}
 active={i,v,title:['rabbit birthday','octopus wish','dragon balloon chase','forest fashion'][i],step:0,role:jobs[i][1],items:[],odd:0,attempt:0}
 view('book');$('page').className='q'+i;$('page').setAttribute('aria-label',titles[i])
 voiceRun=listenAgain
 renderBook(openings[i][v])
}
function menu(){
 const b=active,{i,v,step}=b
 if(step===3)return [['다음 이야기','next'],['다른 결말','again']]
 if(b.roles)return [...[jobs[i],actors[i],['공주','princess']].map(([label,word])=>[label,word])]
 if(i===1&&step===0){
  const c=clues[v]
  return [[c[0]+c[1],c[2]],[clues[(v+1)%4][0]+clues[(v+1)%4][1],clues[(v+1)%4][2]],['힌트','hint']]
 }
 return [
 [[['🍓 딸기','strawberry'],['🥕 당근','carrot']],[['🎵 노래','sing'],['👏 박수','clap']],[['🕯️ 후 불기','blow'],['🍰 나눠 먹기','share']]],
 [[],[['🫧 거품에 쏙','bubble'],['🌊 파도 타기','wave']],[['🎁 선물하기','give'],['🪄 변신하기','magic']]],
 [[['☁️ 구름 위','up'],['🌈 무지개 아래','down']],[['🪶 깃털로 톡','feather'],['🧲 자석으로 쏙','magnet']],[['🎈 용에게 돌려주기','return'],['✉️ 편지 보내기','mail']]],
 [[['💛 노란 리본','yellow'],['💙 파란 리본','blue']],[['🌼 꽃 단추','flower'],['🍃 나뭇잎 주머니','leaf']],[['🧥 망토로','cape'],['👒 모자로','hat']]]
 ][i][step]
}
function renderBook(line){
 const b=active
 $('part').textContent=titles[b.i]+'　✦　'+(b.step===3?'우리의 결말':(b.step+1)+' / 3')+'　·　You: '+b.role
 $('line').textContent=utter=line
 $('guide').textContent=b.roles?'내가 맡을 역할을 골라요.':b.step===3?'다른 결말을 만들거나 새 그림을 만나 보세요.':[
 ['케이크에 뭘 올릴까?','토끼의 생일 축하 소리를 만들어요.','촛불 앞에서 뭘 할까?'],
 ['영어 단서로 진주의 소원을 맞혀요.','소원을 어떻게 보낼까?','이 소원을 누구에게 쓸까?'],
 ['그림을 눌러 날거나 길을 골라요.','풍선 줄을 어떻게 잡을까?','풍선을 어디로 보낼까?'],
 ['리본 색을 골라요.','바늘 대신 손가락으로 장식해요.','마지막으로 어떤 옷을 만들까?']
 ][b.i][b.step]
 illustrate(b);$('magic').textContent=b.items.join(' ')+(b.silly||'')
 const list=menu()
 if(b.v%2&&b.step!==3)list.reverse()
 $('acts').replaceChildren(...list.map(([label,word])=>{
  const btn=document.createElement('button');btn.textContent=label;btn.dataset.act=word
  btn.onclick=()=>act(word);return btn
 }))
 $('extras').hidden=b.step===3;$('composer').hidden=true
 if(line===openings[b.i][b.v]&&b.step===0&&b.i===1&&!b.roles&&!b.attempt&&!line.includes(clues[b.v][3]))$('line').textContent=utter=line+' '+clues[b.v][3]
 buttons();play(voiceRun)
}
function act(word){
 const b=active
 if(!b||worker?.busy||worker&&!prepared)return
 const auto=voiceRun
 cycle++;closeInput();quiet()
 if(word==='next')return openBook(order()[0],auto)
 if(word==='again'){b.step=2;b.items.pop();return renderBook('Let’s change the ending!')}
 if(word==='roles'){b.roles=true;return renderBook('Who would you like to be?')}
 if(b.roles){b.roles=false;b.role=word;return renderBook('You’re the '+word+'! I’ll be the '+(word===actors[b.i][1]?jobs[b.i][1]:actors[b.i][1])+'.')}
 if(word==='odd'){
  const [icon,x]=[['🛼','roller skates'],['🍕','pizza'],['🦖','a dinosaur'],['☂️','an umbrella']][(b.v+b.odd++)%4]
  b.silly=icon;b.twist=x
  return renderBook('The '+actors[b.i][1]+' brings '+x+'! '+['Our cake starts to bounce!','The pearl giggles underwater.','We zoom past the clouds!','Now the runway wiggles!'][b.i])
 }
 if(b.step===3)return
 let line='',icon=''
 const a=b.first,c=b.second
 if(b.i===1&&!b.step){
  const clue=clues[b.v]
  if(word!==clue[2]){
   b.attempt++
   return renderBook(b.attempt===1?clue[4]:'I wish for the '+clue[2]+'! Can you find it?')
  }
  icon=clue[0];line='Yes! The octopus wishes for the '+word+'.'
 }else{
  const data={
   strawberry:['🍓','A strawberry nose! The cake sneezes pink confetti.'],carrot:['🥕','Carrot ears! The cake hops like a rabbit.'],
   sing:['🎵','Happy birthday, little '+a+' cake! Sing with me.'],clap:['👏','Clap twice! The '+a+' cake jumps twice.'],
   blow:['✨','Whoosh! The '+a+' cake flies away '+(c==='sing'?'singing our song!':'clapping its ears!')],
   share:['🍰','We share the '+a+' cake. The rabbit saves you the biggest slice!'],
   bubble:['🫧','Our '+a+' floats inside a bubble. Pop it gently!'],wave:['🌊','Our '+a+' rides a wave to the palace.'],
   give:['🎁','The '+c+' brings the '+a+' to the octopus. Eight arms hug you!'],
   magic:['🪄','The '+c+' turns us into little '+a+'s! We glow together.'],
   up:['☁️','Up we go! The string is hiding in a cloud.'],down:['🌈','Duck! The balloon slides under the rainbow.'],
   feather:['🪶','Tickle, tickle! The balloon lands on my nose.'],magnet:['🧲','Click! We caught the shiny clip on the string.'],
   return:['🐲','The dragon hugs the balloon. We float home '+(a==='up'?'above the clouds.':'under the rainbow.')],
   mail:['💌','We tie a letter to the balloon. It sails to the '+(a==='up'?'cloud castle!':'rainbow palace!')],
   yellow:['💛','A sunny ribbon! I’ll hold it while you sew.'],blue:['💙','Soft as the sky! Let’s fold the blue ribbon.'],
   flower:['🌼','A flower button blooms on the '+a+' ribbon.'],leaf:['🍃','A leaf pocket! Our tiny friend hides a berry inside.'],
   cape:['🧥','The '+a+' cape with a '+(c==='leaf'?'leaf pocket':'flower button')+' turns our hedgehog into a flying hero!'],
   hat:['👒','Under the '+a+' hat, a '+(c==='leaf'?'leaf':'flower')+' grows into a shady garden!']
  }
  if(!data[word])return
  ;[icon,line]=data[word]
 }
 if(!b.step)b.first=word
 if(b.step===1)b.second=word
 b.items[b.step++]=icon
 if(b.step===3&&b.twist)line+=' We bring '+b.twist+' too!'
 renderBook(line)
}
function bookVoice(input){
 const b=active,t=input.toLowerCase().replace(/[.!?,]/g,'').trim()
 if(/그만|멈춰|정지|^stop|pause/.test(t))return halt()
 if(/다음 이야기|next story/.test(t))return act('next')
 if(/엉뚱|silly|surprise/.test(t))return act('odd')
 if(/배역|역할|role/.test(t))return act('roles')
 if(/^(say |you say )/.test(t))return sayLine(t.replace(/^(say |you say )/,''))
 const role=[jobs[b.i],actors[b.i],['공주','princess']].find(([ko,en])=>t.includes(ko)||t.includes(en))
 if(role&&/내가|나는|i am|i'm|i will be/.test(t)){b.roles=true;return act(role[1])}
 const synonyms={clap:/박수|짝짝|택수|백수/,blow:/불어|촛불|후$/,share:/나눠|먹자|먹기/,up:/위로|구름/,down:/아래|무지개/,sing:/노래/,fish:/물고기/,star:/별/,moon:/달/,leaf:/잎/,flower:/꽃/,hat:/모자/,yellow:/노란|노랑/,blue:/파란|파랑/,return:/돌려|돌려주/,wave:/파도/,bubble:/거품/,give:/선물/,magic:/변신/}
 const match=menu().find(([label,en])=>synonyms[en]?.test(t))||menu().find(([label,en])=>t.includes(en)||label.match(/[가-힣]+/g)?.some(x=>x.length>1&&t.includes(x)))
 if(match)return act(match[1])
 const idea=t.match(/^(?:let.s bring|bring|add|how about|let.s try|i want) ((?:an? )?[a-z]+(?: [a-z]+){0,2})$/)?.[1]
 if(idea&&!/name|address|phone|kill|sex/.test(idea)){
  b.twist=idea;b.silly='💫'
  return renderBook('Yes, '+idea+'! Let’s bring it to our '+b.title+'!')
 }
 if(/싫어|아니야|^no$/.test(t))return renderBook('Okay. You can change the story!')
 worker.busy=true
 worker.postMessage({choice:input,setting:b.title+'; player is the '+b.role+'; '+[b.first,b.second,b.twist,utter].filter(Boolean).join(', ')})
 timer=setTimeout(()=>halt(true,'응답이 늦어 멈췄어요. 다시 준비해 주세요.'),60000)
}
function sayLine(x){
 if(!active||worker?.busy||worker&&!prepared)return
 if(!/^[a-zA-Z ,!?'.’-]{1,62}$/.test(x)||/phone|address|name|kill|sex/i.test(x))return renderBook('Try a short English line without names.')
 cycle++;closeInput();quiet();$('words').value='';renderBook(x)
}
$('role').onclick=()=>act('roles')
$('odd').onclick=()=>act('odd')
$('say').onclick=()=>{$('composer').hidden=!$('composer').hidden;if(!$('composer').hidden)$('words').focus()}
$('talk').onclick=()=>sayLine($('words').value.trim())
$('back').onclick=$('shelves').onclick=()=>{interrupt();library()}
$('next').onclick=()=>{if(active)openBook(order()[0])}
$('pond').onclick=classic
$('page').onclick=e=>{if(active&&active.step!==3&&!active.roles)act($('acts').children[e.offsetX<$('page').offsetWidth/2?0:1].dataset.act)}
library()

// Draw decorations in the selected illustration's own 561 × 701 coordinates.
function illustrate(b){
 const g=$('layer').getContext('2d')
 g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,561,701)
 function dot(x,y,r,color){
  g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill()
 }
 function icon(symbol,x,y,size){
  g.save();g.textAlign='center';g.textBaseline='middle';g.font=size+'px system-ui';g.shadowColor='#61225488';g.shadowBlur=9;g.fillText(symbol,x,y);g.restore()
 }
 if(!b.step)return
 const [a,c,d]=b.items
 if(b.i===0){
  for(let i=0;i<3;i++)icon(a,311+i*89,409-i%2*27,60)
  if(c)for(let i=0;i<4;i++)icon(c,65+i*120,52+26*(i%2),40)
  if(d)icon(d,213,528,85)
 }
 if(b.i===1){
  for(let i=0;i<(c?8:3);i++){
   const x=80+58*i,y=c==='🌊'?470+Math.sin(i)*32:530-47*i
   dot(x,y,24,'#aeecff77');dot(x-7,y-11,5,'white')
   if(d==='🪄')icon(a,x,y,34)
  }
  icon(d==='🎁'?d:a,393,240,51)
 }
 if(b.i===2){
  const x=b.first==='up'?139:435,y=b.first==='up'?103:448
  g.save();g.setLineDash([5,11]);g.lineWidth=4;g.strokeStyle='white';g.beginPath();g.moveTo(479,69);g.quadraticCurveTo(345,105,x,y);g.stroke();g.restore()
  icon(a,x,y,92);if(c)icon(c,x+48,y-30,50)
  if(d)icon(d,b.items[2]==='💌'?410:305,111,73)
 }
 if(b.i===3){
  const hue=b.first==='yellow'?'#ffc128':'#438bfa'
  g.save();g.translate(442,449);g.rotate(.19)
  if(d==='🧥'){g.fillStyle=hue;g.beginPath();g.moveTo(-33,0);g.quadraticCurveTo(-40,76,-100,114);g.quadraticCurveTo(0,153,87,92);g.lineTo(30,0);g.fill()}
  for(const side of [1,-1]){
   g.save();g.scale(side,1);g.fillStyle=hue;g.strokeStyle='#fff3bc';g.lineWidth=3
   g.beginPath();g.moveTo(0,0);g.bezierCurveTo(93,-64,73,47,0,0);g.fill();g.stroke();g.restore()
  }
  dot(0,0,15,'#fff2b0');g.restore()
  if(c)icon(c,444,453,49)
  if(d==='👒')icon(d,459,335,88)
 }
 if(d)for(let i=0;i<16;i++)icon('✨',30+(i%2)*500,51+74*Math.floor(i/2),27)
}
