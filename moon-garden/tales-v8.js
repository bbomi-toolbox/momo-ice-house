'use strict'
// Only the rotation and opening counters survive a visit. No dialogue or choices.
const titles=['토끼의 거꾸로 생일','문어의 소원 진주','아기 용과 빨간 풍선','고슴도치 의상실']
const actors=[['토끼','rabbit'],['문어','octopus'],['아기 용','dragon'],['고슴도치','hedgehog']]
const jobs=[['제빵사','baker'],['인어','mermaid'],['조종사','pilot'],['디자이너','designer']]
const openings=[
 ['Let’s stir the cake batter!','I spy two ears by my bowl.','Who wants to help me bake?','My little helper is hiding!'],
 ['Dive with me to the sea palace!','I see a castle under the waves!','Follow the fish to the palace.','Look! The palace lights are on!'],
 ['Oh no! Our red balloon is flying away!','Can a dragon catch a balloon?','Quick! Look above the waterfall!','The wind took our balloon!'],
 ['Where does this blue ribbon go?','A ribbon leads to a tiny house.','I hear a squeak in the flowers!','Let’s follow this shiny blue trail.']
]
// Sheet order is opening, fork, two middle pages, then their two endings.
const stories=[
 [
  ['반죽을 휘휘 저어 봐요.', '반죽 섞기','Stir','stir',/반죽|섞|저어|휘휘|mix|stir|bake/],
  ['토끼가 케이크에서 쏙! 무엇으로 꾸밀까?','Surprise! A bunny! Shall we add strawberries or roses?'],
  ['토끼와 딸기를 올렸어요. 친구들을 불러요.','정원 파티','Garden party','garden',/정원|파티|친구|garden|party/,'🍓 딸기','Strawberry','strawberry',/딸기|딸끼|strawberr|berry/,'One strawberry for you, one for me. Let’s invite our friends!'],
  ['분홍 장미를 꽂았어요. 초를 켜고 소원을 빌어요.','촛불 켜기','Light candles','candles',/촛불|소원|초를|candle|light|wish/,'🌹 장미','Rose','rose',/장미|rose/,'A pink rose for our cake! Let’s light the candles.'],
  ['정원에 모여 딸기 케이크를 나눠 먹었어요.','Everyone came to our garden party! A slice for each friend!'],
  ['토끼와 눈을 감고 촛불 앞에서 소원을 빌었어요.','Close your eyes, bunny. Make a wish and blow!']
 ],[
  ['물고기를 따라 바닷속 궁전으로 헤엄쳐요.','궁전으로','Swim','swim',/수영|궁전|헤엄|들어|swim|palace|dive/],
  ['문어가 진주를 열었어요. 어떤 마법을 깨울까?','The octopus found a pearl! Shall we make stars or music?'],
  ['별지도를 따라 불가사리 등에 올라타요.','불가사리 타기','Ride','ride',/불가사리|타자|타기|ride|starfish/,'⭐ 별 지도','Star map','stars',/별|지도|star|map/,'A map of stars! Hop on the starfish with me.'],
  ['거품 속에서 음표가 톡톡! 연주를 시작해요.','연주회 열기','Play music','concert',/연주|콘서트|노래|concert|play|sing/,'🫧 음악 거품','Music bubbles','music',/음악|거품|음표|music|bubble/,'Pop a bubble. Hear that note? Let’s play together!'],
  ['별지도를 따라 친구들과 빛나는 바다를 날았어요.','Our starfish glides over the glowing sea. We found the stars!'],
  ['문어 지휘자와 해마 악단의 연주회가 열렸어요.','Eight arms keep the beat! The seahorses play our song.']
 ],[
  ['빨간 풍선을 따라 아기 용과 날아올라요.','날아오르기','Fly','fly',/날아|날자|쫓|추격|따라|fly|chase/],
  ['성 위에서 풍선이 멀어져요. 어느 길로 갈까?','Almost there! Through the clouds or over the rainbow?'],
  ['분홍 구름 사이로 가까워진 풍선 줄을 잡아요.','풍선 잡기','Catch it','catch',/잡|풍선|catch|grab|balloon/,'☁️ 구름길','Clouds','cloud',/구름|cloud/,'Pink clouds tickle my nose! Dragon, grab the string!'],
  ['무지개 끝에서 기다리는 흰곰에게 리본을 선물해요.','리본 선물','Give a ribbon','ribbon',/리본|흰곰|선물|곰|ribbon|gift|bear|give/,'🌈 무지개','Rainbow','rainbow',/무지개|rainbow/,'Over the rainbow! Let’s take a ribbon to our little bear.'],
  ['아기 용이 입으로 줄을 꼭 잡았어요!','You caught it, little dragon! Hold on tight.'],
  ['리본을 받은 흰곰과 별빛 구름에서 쉬어요.','A golden ribbon for the bear! Sleep well, little dragon.']
 ],[
  ['꽃 사이에 숨은 파란 리본을 따라가요.','리본 따라가기','Follow','follow',/리본|따라|가자|follow|ribbon/],
  ['고슴도치를 풀어 줬어요. 어떤 옷을 만들까?','You’re free, little hedgehog! A bow or a flower crown?'],
  ['커다란 나비리본을 매고 무대에 올라요.','패션쇼 열기','Fashion show','show',/패션|쇼|무대|walk|show/,'🎀 나비리본','Bow','bow',/나비|리본|bow|ribbon/,'A big blue bow! Ready for the runway?'],
  ['데이지 꽃관을 쓰고 반딧불을 따라 춤춰요.','반딧불 춤','Dance','dance',/반딧|춤|댄스|dance|firefl/,'🌼 꽃관','Flower crown','crown',/꽃|끝관|왕관|데이지|flower|crown|daisy/,'A crown of daisies! Shall we dance with the fireflies?'],
  ['고슴도치가 파란 리본을 뽐내며 패션쇼의 별이 됐어요.','What a bow! Our hedgehog is the star of the show!'],
  ['꽃관을 쓴 고슴도치와 손을 잡고 밤새 춤췄어요.','Round and round we go! The fireflies light our dance.']
 ]
]
const sheets=stories.map((_,i)=>{
 const img=new Image()
 img.onload=()=>{if(active?.i===i)illustrate(active)}
 img.onerror=()=>{if(active?.i===i)$('guide').textContent='그림을 받지 못했어요. 연결을 확인하고 새로고침하세요.'}
 img.src='../moon-talk/sheet-'+i+'.png'
 return img
})
function illustrate(b){
 const n=b.page,row=n>=3,edge=b.i===0?558:572
 const x=n%3*458+4,y=row?edge+4:4,w=450,h=(row?1145-edge:edge)-8
 const canvas=$('layer'),img=sheets[b.i]
 $('page').className=b.i?'':row?'cakeBottom':'cakeTop'
 $('page').setAttribute('aria-label',stories[b.i][n][0])
 $('page').dataset.frame=b.i+'-'+n
 canvas.width=w;canvas.height=h
 $('page').textContent=img.naturalWidth?'':img.complete?'그림을 받지 못했어요. 연결을 확인하고 새로고침하세요.':'그림을 펼치는 중이에요…'
 if(img.naturalWidth)canvas.getContext('2d').drawImage(img,x,y,w,h,0,0,w,h)
}
let rotation={deck:[],last:-1,counts:[0,0,0,0]},active=null
try{
 const r=JSON.parse(localStorage.getItem('moon-garden:v1:pond-editions-1'))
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
 if(active?.fair)festival.clean()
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
 try{localStorage.setItem('moon-garden:v1:pond-editions-1',JSON.stringify(rotation))}catch{}
 active={i,v,title:['rabbit birthday','octopus wish','dragon balloon chase','forest fashion'][i],page:0,role:jobs[i][1],odd:0}
 view('book');$('page').className='q'+i;$('page').setAttribute('aria-label',titles[i])
 voiceRun=listenAgain
 renderBook()
}
function menu(){
 const {i,page,roles}=active,rows=stories[i]
 if(roles)return [jobs[i],actors[i],['공주','princess']].map(([label,id])=>[label,id,id])
 if(page>=4)return [['다른 길 고르기','Choose again','again',/다른|다시|again|other/],['다음 이야기','Next story','next',/다음|next/]]
 if(page===1)return rows.slice(2,4).map(r=>r.slice(5,9))
 return [rows[page].slice(1,5)]
}
function renderBook(line){
 const b=active,p=b.page,row=stories[b.i][p]
 illustrate(b)
 $('part').textContent=titles[b.i]+'　✦　'+([1,2,3,3,4,4][p])+' / 4　·　You: '+b.role
 $('line').textContent=utter=line||(!p?openings[b.i][b.v]:p===2||p===3?row[9]:row[1])+(p>=4&&b.twist?' We bring '+b.twist+' too!':'')
 $('guide').textContent=b.roles?'내가 맡을 역할을 골라요.':row[0]
 $('magic').textContent=b.silly||''
 $('acts').replaceChildren(...menu().map(([label,en,word])=>{
  const btn=document.createElement('button'),subtitle=document.createElement('small')
  btn.textContent=label;subtitle.textContent=en;btn.append(subtitle);btn.dataset.act=word
  btn.onclick=()=>act(word);return btn
 }))
 $('extras').hidden=p>=4;$('composer').hidden=true
 buttons();play(voiceRun)
}
function act(word){
 const b=active
 if(!b||worker?.busy||worker&&!prepared)return
 const auto=voiceRun
 cycle++;closeInput();quiet()
 if(word==='next')return openBook(order()[0],auto)
 if(word==='again'){b.page=1;b.first='';b.roles=false;return renderBook()}
 if(word==='roles'){b.roles=!b.roles;return renderBook(b.roles?'Who would you like to be?':null)}
 if(word==='odd'){
  const [icon,x]=[['🛼','roller skates'],['🍕','pizza'],['🦖','a dinosaur'],['☂️','an umbrella']][(b.v+b.odd++)%4]
  b.silly=icon;b.twist=x
  return renderBook('The '+actors[b.i][1]+' brings '+x+'! '+['Our cake starts to bounce!','The pearl giggles underwater.','We zoom past the clouds!','Now the runway wiggles!'][b.i])
 }
 if(b.roles){b.roles=false;b.role=word;return renderBook('You’re the '+word+'! I’ll be the '+(word===actors[b.i][1]?jobs[b.i][1]:actors[b.i][1])+'.')}
 const index=menu().findIndex(item=>item[2]===word)
 if(index<0)return renderBook()
 window.garden?.act('story',index);if(b.page===1){b.first=word;b.page=2+index}
 else b.page=b.page===0?1:b.page+2
 renderBook()
}
function bookVoice(input){
 if(active?.fair)return festival.voice(input)
 const b=active,t=input.toLowerCase().replace(/[.!?,]/g,'').trim()
 if(/그만|멈춰|정지|^stop|pause/.test(t))return halt()
 if(/다음 이야기|next story/.test(t))return act('next')
 if(/엉뚱|silly|surprise/.test(t))return act('odd')
 if(/배역|역할|role/.test(t))return act('roles')
 if(/^(say |you say )/.test(t))return sayLine(t.replace(/^(say |you say )/,''))
 const role=[jobs[b.i],actors[b.i],['공주','princess']].find(([ko,en])=>t.includes(ko)||t.includes(en))
 if(role&&(b.roles||/내가|나는|i am|i'm|i will be/.test(t))){b.roles=true;return act(role[1])}
 const match=menu().find(([,en,id,pattern])=>pattern?pattern.test(t):t.includes(en))
 if(match)return act(match[2])
 if(/^(다음|계속|그래|응|네|시작|go|next|yes|okay)$/.test(t)&&menu().length===1)return act(menu()[0][2])
 const idea=t.match(/^(?:let.s bring|bring|add|how about|let.s try|i want) ((?:an? )?[a-z]+(?: [a-z]+){0,2})$/)?.[1]
 if(idea&&/^(a |an )?(pizza|dragon|bear|fox|hat|star|flower|bow|moon|pear|rabbit|cake)$/.test(idea)){
  b.twist=idea;b.silly='💫'
  return renderBook('Yes, '+idea+'! Let’s bring it to our '+b.title+'!')
 }
 if(/싫어|아니야|^no$/.test(t))return renderBook('Okay. You can change the story!')
 worker.busy=true
 worker.postMessage({choice:input,setting:b.title+'; player is the '+b.role+'; '+[b.first,b.twist,utter].filter(Boolean).join(', ')})
 timer=setTimeout(()=>halt(true,'응답이 늦어 멈췄어요. 다시 준비해 주세요.'),60000)
}
function sayLine(x){
 if(!active||worker?.busy||worker&&!prepared)return
 if(!x)return renderBook('Try a short English line without names.')
 cycle++;closeInput();quiet();$('words').value='';renderBook(window.garden?.safe(x)||'Your turn!')
}
$('role').onclick=()=>act('roles')
$('odd').onclick=()=>act('odd')
$('say').onclick=()=>{$('composer').hidden=!$('composer').hidden;if(!$('composer').hidden)$('words').focus()}
$('talk').onclick=()=>sayLine($('words').value.trim())
$('back').onclick=$('shelves').onclick=()=>{interrupt();library()}
$('next').onclick=()=>{if(active)openBook(order()[0])}
$('pond').onclick=classic
$('page').onclick=e=>{
 if(!active||active.roles)return
 const list=menu()
 act(list.length===1||active.page>=4||e.offsetX<$('page').offsetWidth/2?list[0][2]:list[1][2])
}
library()
