'use strict';
(async()=>{
const [lessons,{events},haru]=await Promise.all(['lessons.json','events.json','haru.json'].map(x=>fetch(x).then(r=>r.json())))
const mk=(tag,parent,txt='',id='')=>{const e=document.createElement(tag);if(id)e.id=id;e.textContent=txt;parent.append(e);return e}
const btn=(p,t,f,id='')=>{const b=mk('button',p,t,id);b.onclick=f;return b}
const row=p=>mk('div',p);const group=p=>{const g=row(p);g.className='gRow';return g}
const labels=['💌 그림방','🍐 빵집','🎀 의상실','🌸 거울방','🐻 숨은그림','📖 동화','🥁 패션쇼','🎭 가족극','🐇 동물 손님','✨ 혼자 놀기']
const roles=['화가','손님','디자이너','마법사','탐정','이야기꾼','지휘자','배우','토끼','곰','공주','여우']
const icons={star:'⭐',moon:'🌙',card:'💌',pear:'🍐',bun:'🥐',plate:'🍽️',hat:'🎩',bow:'🎀',cheek:'😊',brush:'🖌️',bear:'🐻',fox:'🦊',box:'📦',basket:'🧺',drum:'🥁',picture:'🖼️',wall:'🧱',flower:'🌸',rabbit:'🐰',dragon:'🐉',octopus:'🐙',hedgehog:'🦔',pizza:'🍕',stop:'⏹️',go:'▶️',blue:'🔵',pink:'🩷'}
const words=Object.keys(icons),key='moon-garden:v1:garden-1',paintKey='moon-garden:v1:pond-paint-1',dressKey='moon-garden:v1:pond-dresses-1'
const fresh=()=>({allow:false,role:10,item:-1,last:-1,lesson:-1,level:0,review:0,fav:-1,goal:0,events:[],visits:Array(10).fill(0)})
const day=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000)}
let state=fresh(),today=day(),room=-1,lesson,episode,prop,trial,mode='story',turn=0,muted=false,mic=false,last='',serial=0,source,audio,attempt=0
const read=k=>JSON.parse(localStorage.getItem(k)||'[]')
try{const v=read(key);if(validState(v)&&v.allow)state=v}catch{}
const save=()=>{if(!state.allow)return;try{localStorage.setItem(key,JSON.stringify(state))}catch{$('gNotice').textContent='저장 공간을 확인해 주세요. 이번 놀이는 임시로 이어져요.'}}
const record=(kind,id)=>{if(!state.allow||!id)return;state.events.push([day(),id,kind]);state.events=state.events.slice(-800);save()}
// 0 audio finished, 1/2 first match/other, 3/4 caregiver reports,
// 5 supported, 6/7 first transfer match/other. No transcripts or ASR scores.
const eventsOf=id=>state.events.filter(a=>a[1]===id)
function reviewTarget(){
 return state.events.findLast(x=>[2,7].includes(x[2])&&!eventsOf(x[1]).some(v=>v[0]>x[0]&&[1,6].includes(v[2])))
}
function reviewPlay(id){
 if(id>1000)return native()
 const l=haru.lessons[Math.floor((id-1)/6)],k=Math.floor((id-1)%6/2)
 startTrial(l,l.plays[k]||l.transfer,k,id%2===0)
}
function difficulty(id){
 if(state.level)return state.level
 const a=eventsOf(id).filter(x=>[1,2,6,7].includes(x[2])).map(x=>[x[0],x[1],x[2]>5?x[2]-5:x[2]]).slice(-5)
 return a.length>=3&&a.slice(-3).every(x=>x[2]===1)&&new Set(a.map(x=>x[0])).size>=2?3:a.length&&a.at(-1)[2]===2?1:2
}
function recommend(){
 let r=state.fav
 if(r<0&&state.review){const a=reviewTarget();if(a)r=roomOf(a[1])}
 if(r<0&&state.allow&&Math.max(...state.visits)>0&&today%3===1)r=state.visits.indexOf(Math.max(...state.visits))
 if(r<0)r=(today+turn)%8
 return r
}
const bar=mk('div',document.body,'','garden'),topRow=group(bar),panel=mk('div',bar,'','gPanel'),notice=mk('small',bar,'','gNotice')
document.body.prepend(bar)
const home=mk('div',$('shelf'),'','gHome');$('shelf').prepend(home)
const dlg=mk('dialog',document.body,'','gDialog')
const pop=title=>{dlg.replaceChildren();const head=group(dlg);mk('strong',head,title);btn(head,'닫기 ×',()=>dlg.close(),'gClose');if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclose=()=>{if(mic){halt();mic=false}if($('gInput'))$('gInput').value='';stopSound()}
function header(){
 topRow.replaceChildren()
 btn(topRow,'☾ 처음',()=>go(-1),'gBack')
 btn(topRow,'장소 · '+roles[state.role],map,'gMap')
 btn(topRow,'💬 말 걸기',talk,'gTalk')
 if(room>=0)btn(topRow,panel.hidden?'영어 열기':'접기',()=>{panel.hidden=!panel.hidden;if(panel.hidden){stopSound();help()}header()},'gFold')
 else btn(topRow,'보호자',parents,'gParent')
}
const wifiHTTP=location.protocol==='http:'&&!window.isSecureContext
const wifiReason='이 Wi-Fi 주소는 HTTP라서 Safari가 마이크를 허용하지 않아요. 마이크에는 신뢰할 수 있는 HTTPS 연결이 필요해요.'
if(wifiHTTP){
 document.body.classList.add('wifiPlay')
 $('classic').querySelector('small').textContent='☾　MOON POND　✦　듣고 그림으로 대답해요'
 $('classic').querySelector('h1').textContent='내가 먼저 물어볼래!'
 $('intro').replaceChildren()
 mk('p',$('intro'),'말 걸기에서 그림을 골라 질문하거나 한글과 영어를 섞어 써 보세요. 공주의 대답을 듣고 다시 물어볼 수 있어요.')
 $('pond').textContent='💬 공주에게 질문하기'
 $('pond').onclick=talk
 $('start').parentElement.hidden=true
 $('auto').parentElement.hidden=true
 $('story').querySelector('#echo + small').hidden=true
 $('status').textContent='말 걸기에서 그림을 누르거나 글로 질문해요.'
}
function welcome(){
 header();home.replaceChildren()
 const r=recommend(),ev=events[2*Math.min(r,7)+(today%2)]
 mk('small',home,'오늘의 편지　✦　'+roles[state.role]+'에게')
 mk('strong',home,r<8?ev.title:labels[r])
 mk('div',home,r<8?(clean(ev.setup.en)||'Hello!'):'Who will join us today?')
 const buttons=group(home)
 btn(buttons,'영어 모험 · '+labels[r],()=>go(r),'gStart')
 btn(buttons,'자유 놀이',map,'gFree')
 if(wifiHTTP){
  const box=mk('div',home,'','wifiCard')
  mk('small',box,wifiReason)
  const tools=group(box)
  btn(tools,'▶ 영어 인사 듣기',()=>$('hello').click(),'wifiHello')
  btn(tools,'💬 내가 질문하기',talk,'wifiAsk')
  btn(tools,'⭐ 그림으로 답하기',()=>{go(0,0);startTrial()},'wifiPoint')
 }
 const revisit=state.allow&&state.review&&reviewTarget()
 if(revisit)btn(buttons,'다시 듣고 놀기',()=>{go(roomOf(revisit[1]));reviewPlay(revisit[1])},'gReview')
 if(state.allow&&state.last>=0)btn(buttons,'다시 만나기 · '+labels[state.last],()=>{
  const id=state.lesson,r=state.last;go(r,id%3)
  const l=haru.lessons[id],place=places[locations[r]]
  const k=l?.plays.findIndex(x=>x.place===place)
  if(k===1||l?.transfer.place===place)startTrial(l,k===1?l.plays[1]:l.transfer,k===1?1:2)
 },'gResume')
 mk('small',home,state.allow?'이 기기에서만 기억해요 · 보호자에서 지울 수 있어요.':'새 영어 기록은 쉬고 있어요 · 보호자에서 켤 수 있어요.')
}
function map(){
 pop('어디에서 놀까?')
 const g=group(dlg)
 labels.forEach((x,i)=>btn(g,x,()=>go(i),'place'+i))
 mk('p',dlg,'오늘 나는 '+roles[state.role]+'! 언제든 바꿀 수 있어요.')
 const a=group(dlg)
 roles.forEach((x,i)=>btn(a,x,()=>{state.role=i;save();header();if(room<0)welcome();else render();map()},'role'+i).classList.toggle('on',state.role===i))
 mk('p',dlg,'원하는 장면으로 바로 가요')
 const list=mk('div',dlg,'','lessonMap')
 labels.slice(0,8).forEach((x,i)=>{const l=group(list);mk('span',l,x);['찾기','움직이기','내 차례'].forEach((t,j)=>btn(l,t,()=>go(i,j),'lesson'+(i*3+j)))})
 btn(dlg,'보호자',parents)
}
let moving=false
function revisit(){
 if(today===day())return
 today=day()
 if(room<0)welcome()
 else{episode=events[locations[room]*2+today%2];trial=null;mode='story';render()}
}
window.addEventListener('pageshow',revisit)
setInterval(revisit,60000)
function leave(){
 moving=true;stopSound()
 if(mic){halt();mic=false}
 if(dlg.open)dlg.close()
 if(!$('studio').hidden)window.endStudio()
 if(!$('atelier').hidden)$('roomExit').click()
 if(!$('island').hidden)window.endSolo()
 halt(true);moving=false
}
function go(r,step){
 leave();moving=true
 if(r===0)$('drawRoom').click()
 if([2,3,6,8].includes(r)){
  $('silk').click()
  if(r===3||r===6)$('rack').children[r===3?2:4].click()
  if(r===8)$('direct').click()
 }
 if(r===4)$('huntRoom').click()
 if(r===5)$('covers').firstElementChild.click()
 if(r===1)$('chap').children[1].click()
 if(r===7)$('launch').click()
 if(r===9)$('solo').click()
 moving=false;enter(r,step)
}
function enter(r,step){
 stopSound();room=r;trial=null;notice.textContent='';panel.hidden=r<0
 if(r<0){panel.replaceChildren();welcome();return}
 today=day();const w=[0,1,2,3,4,5,6,7,4,0][r]
 const index=step>=0?step:(state.goal?state.goal-1:(today+state.visits[r])%3)
 lesson=lessons[w*3+index];episode=events[w*2+today%2]
 prop=state.item>=0?words[state.item]:null
 follow=showResult=null;state.visits[r]++;state.last=r;state.lesson=w*3+index;save()
 mode='story';turn++;header();render();scrollTo(0,0)
}
const routes={drawRoom:0,huntRoom:4,silk:2,launch:7,solo:9,direct:8,bookShow:6,roomExit:-1,sHome:-1,pond:-1,shelves:-1}
document.addEventListener('click',e=>{
 if(moving)return
 const b=e.target.closest('button');if(!b)return
 if(Object.hasOwn(routes,b.id))enter(routes[b.id])
 else if(b.closest('#rack'))enter([2,2,3,2,6,2][Array.from($('rack').children).indexOf(b)])
 else if(b.closest('#covers'))enter(5)
 else if(b.closest('#chap'))enter(7)
 else if(b.id==='back'&&!active)enter(-1)
 else if(b.closest('#island')&&$('island').hidden||room>=0&&!$('shelf').hidden&&['atelier','island','studio'].every(id=>$(id).hidden)&&!b.closest('#garden,#gDialog'))enter(-1)
})
const clean=t=>t.replace(/\([^)]*\)/g,'').trim()
function stopSound(){
 serial++;clearTimeout(attempt);if(source){source.onended=null;try{source.stop()}catch{}source=null}
 s?.cancel();princess.close()
}
function speak(text,slow=false,then){
 stopSound();last=text
 const stamp=serial
 const ok=()=>{if(stamp!==serial)return;clearTimeout(attempt);princess.close();then?.()}
 const fail=()=>{if(stamp!==serial)return;stopSound();notice.textContent='소리가 쉬고 있어요. 글이나 그림으로 계속해요.';if(dlg.open&&$('wifiWhy'))$('wifiWhy').textContent=wifiReason+' '+notice.textContent;help()}
 if(muted)return fail()
 attempt=setTimeout(fail,14000)
 const v=english();if(!v)return fail()
 const u=new SpeechSynthesisUtterance(text);u.voice=v;u.lang=v.lang;u.rate=slow?.66:.91
 u.onstart=()=>{if(serial===stamp)princess.speak(u)}
 u.onboundary=e=>{if(serial===stamp)princess.boundary(u,e.charIndex)}
 u.onend=ok;u.onerror=fail;try{s.speak(u)}catch{fail()}
}
function audioButtons(p,t){
 btn(p,'▶ 듣기',()=>speak(t),'gPlay');btn(p,'천천히',()=>speak(t,true),'gSlow')
 btn(p,'↻ 반복',()=>speak(t,false,()=>speak(t)),'gRepeat')
 btn(p,'■ 정지',stopSound,'gStop')
}
function remember(k){if(words.includes(k)){state.item=words.indexOf(k);save()}}
function reply(text,item){
 if(item)remember(item)
 trial=null;mode='reply';last=text;render();speak(text)
}

const tasks=[
 ['paint',[['star','Stamp a star.'],['flower','Stamp a flower.'],['gem','Stamp a gem.']],'도장을 골라 도화지에 콕 찍어요.'],
 ['family',[],'축제 속 대사를 골라요.'],
 ['dress',[[1,'Choose the mermaid dress.'],[4,'Choose the butterfly dress.'],[11,'Choose the strawberry dress.']],'옷 33벌 중 한 벌을 입혀요.'],
 ['make',[[1,'Paint the cheeks.'],[3,'Paint a flower.'],[4,'Paint a butterfly.']],'화장 도구를 골라 얼굴을 꾸며요.'],
 ['seek',[],'큰 그림에서 찾아요. 단서를 누르면 도움을 받아요.'],
 ['story',[],'이야기 속 다음 행동을 골라요.'],
 ['show',[[0,'Choose the cloud stage.'],[1,'Choose the sea stage.'],[2,'Choose the candy stage.']],'새 무대에서 공연할 곳을 골라요.'],
 ['family',[],'축제 속 대사를 골라요.'],
 ['guest',[[0,'Invite the rabbit.'],[1,'Invite the octopus.'],[2,'Invite the dragon.'],[3,'Invite the hedgehog.']],'손님을 초대해요.'],
 ['solo',[],'놀이판에서 그림을 골라요.']
]
let seekWords=[],soloTarget,soloName
const soloMap=Object.fromEntries([...Array.from('🐇🌙🦋🌹👑🎁💌💜🪶🔑🕯✨🍓🍒🍰🥛🥚🍯🍎🍐🥕🌸🐙🐚🐠🐋🪼🦀🐟🐲🎈🌈☁🐻🪁🦔🪡🎀🧵🌼🎻🎺🥁🎹🎤🪕⭐')].map((k,i)=>[k,'rabbit moon butterfly rose crown gift letter heart feather key candle sparkles strawberry cherries cake milk egg honey apple pear carrot flower octopus shell fish whale jellyfish crab fish dragon balloon rainbow cloud bear kite hedgehog needle bow thread flower violin trumpet drum piano microphone banjo star'.split(' ')[i]]))
function sceneTask(){
 const [kind,list,guide]=tasks[room]
 if(kind==='solo'&&soloTarget&&[...$('tiles').children].some(b=>b.textContent===soloTarget))return [kind,[[soloTarget,'Find the '+soloName+'.']],guide]
 if(kind==='show'&&$('studio').classList.contains('showtime'))return ['pause',[[1,'Stop the music.']], '공연을 잠시 멈춰요.']
 if(kind==='seek')return [kind,seekWords.map((v,i)=>[v,'Find the '+v+'.',i]),guide]
 if(['story','family'].includes(kind))return [kind,Array.from($('acts').children).map((b,i)=>[i,b.querySelector('small')?.textContent]).filter(x=>x[1]),guide]
 return [kind,list,guide]
}
function help(){if(trial)trial.assisted=true}
function act(kind,value){
 if(room<0)return
 const semantic=({guest:['rabbit','octopus','dragon','hedgehog'],make:['pink','cheek','blue','flower'],dress:{4:'bow',11:'bow',22:'star'},show:['moon','octopus','bun','star','rabbit','flower']})[kind]?.[value]
 if(kind==='seek')seekWords=seekWords.filter(x=>x!==value)
 if(trial&&trial.kind===kind){
  const a=trial;trial=null
  if(a.ready&&!a.assisted&&a.score)record((value===a.want?1:2)+(a.transfer?5:0),a.id);else if(a.ready&&a.assisted)record(5,a.id)
  if(value===a.want)reply(a.after||'There it is! What comes next?',a.item||semantic||value)
  else reply('A different idea! What shall we try next?',value)
 }else if(!panel.hidden&&mode==='story'){
  const lines={paint:'A new mark! Who is it for?',seek:'You found it! What else can you see?',dress:'A new look! Shall we dance?',make:'A little color! Shall we stop?',guest:'Welcome! What would you like?',show:'The stage is ready. Who goes first?',story:'What happens next?',family:'Your turn! Who will help?',solo:'What shall we add?'}
  if(lines[kind]){last=lines[kind];mode='reply';remember(semantic||value);render()}
 }
}
function native(){
 follow=showResult=null
 if(room===6&&$('troupe').hidden&&$('bookShow')){moving=true;$('bookShow').click();moving=false}
 if(room===8&&!$('director').hidden&&!$('director').innerText.includes('누구를 무대')){window.resetCasting()}
 const [kind,list,guide]=sceneTask()
 if(!list.length){return startTrial()}
 const n=Math.floor(Math.random()*list.length),[want,text]=list[n]
 const id=(room+1)*100+1040+n
 trial={kind,want,text,id,guide,score:list.length>1&&['paint','dress','guest','show'].includes(kind),after:({paint:'Look at your picture! Who is it for?',seek:'There it is! What else can you find?',guest:'Welcome! What would you like to wear?',dress:'Shall we add a bow?',make:'Shall we stop here?',show:'Who goes first?',pause:'Shall we dance again?',story:'What happens next?',family:'Whose turn is it?',solo:'What can you see now?'})[kind]}
 mode='listen';render()
}


const places=Object.keys(haru.places)
const locations=[0,1,2,3,4,5,6,7,4,0]
let playData,chosenPlay,sceneKey,follow,showResult
const mark={gold:'🟡',self:'🙋',...icons,nose:'👃',bell:'🔔',floor:'🟫',envelope:'✉️',bag:'👜',yes:'🙆',no:'🙅',behind:'📦',in_front_of:'🐻',red:'🔴',music:'🎶'}
const pickKey=x=>typeof x==='string'?x:x.relation?x.relation+'_'+x.anchor:x.action
function roomList(){
 pop('이곳에서 더 놀기')
 const place=places[locations[room]]
 function option(l,p,k){
  const b=btn(dlg,(k===2?'다른 곳에서 다시 · ':'')+(p.title||l.aim),()=>{dlg.close();startTrial(l,p,k)},'play'+l.id+'_'+k)
  b.className='gPick'
 }
 for(const {lessonId,playId} of haru.placeIndex[place]){
  const l=haru.lessons.find(v=>v.id===lessonId)
  option(l,l.plays.find(v=>v.id===playId),l.plays.findIndex(v=>v.id===playId))
 }
 for(const id of haru.transferIndex[place]){const l=haru.lessons.find(v=>v.id===id);option(l,l.transfer,2)}
}
function startTrial(l,p,k=0,contrast){
 stopSound();showResult=null;follow=null
 if(!p){l=haru.lessons.find(v=>v.id===lesson.id);p=l.plays[0]}
 lesson=lessons.find(v=>v.id===l.id)
 state.lesson=lessons.indexOf(lesson);save()
 playData=p;chosenPlay=k
 const base=1+state.lesson*6
 if(p.responses){
  sceneKey=l.week===5?p.responses[Math.floor(Math.random()*p.responses.length)].key:null
  mode='turn';trial=null;render();return
 }
 const alt=contrast??(Math.random()<.5),choice=alt?p.contrast:p
 const id=base+k*2+Number(alt),lev=difficulty(id)
 const items=p.choices||[p.expected,p.alternative]
 const choices=items.map(pickKey)
 if(Math.random()<.5)choices.reverse()
 const prior=state.events.some(x=>x[2]===0&&x[1]>=base&&x[1]<base+4)
 const seen=state.events.some(x=>x[1]>=base+4&&x[1]<base+6)
 trial={id,kind:'piece',text:choice.prompt,want:pickKey(choice.expected),choices,items,score:true,guide:k===2?'새 장소에서 골라요':'듣고 그림을 골라요',after:choice.response||p.response,item:choice.expected.object||choice.expected,transfer:k===2&&prior&&!seen,lev,hint:l.difficulty.hint}
 mode='listen';render()
}
function picture(parent,x){
 if(typeof x==='string'){mk('span',parent,mark[x]||x);return}
 if(!x.anchor){mk('span',parent,x.action==='stop'?'⏹️':'▶️');return}
 const tile=mk('span',parent,mark[x.anchor]);tile.className='gScene '+x.relation+' '+x.anchor
 mk('i',tile,mark[x.object])
}
function conversation(front){
 const p=playData
 mk('strong',front,p.prompt)
 if(lesson.week===8){
  if(!sceneKey){
   mk('small',front,'직접 꾸민 뒤 소개해요. 건너뛰어도 돼요.')
   for(const x of p.responses)btn(front,(mark[x.key]||'✨')+' 꾸미기',()=>{sceneKey=x.key;if(room===0)window.stampGift(x.key);render()},'make'+x.key)
   return
  }
  picture(front,{object:'star',relation:'on',anchor:sceneKey})
 }else if(lesson.week===6)mk('span',front,chosenPlay===2?'📦':'🧺')
 else if(sceneKey)picture(front,{object:p.prompt.includes('fox')?'fox':'bear',anchor:'box',relation:sceneKey})
 btn(front,'▶ 듣기',()=>speak(p.prompt,false,()=>record(0,1+state.lesson*6+chosenPlay*2)))
 for(const x of p.responses)btn(front,(mark[x.key]||'')+' '+(x.short||x.example||x.full),()=>{
  if(sceneKey&&sceneKey!==x.key){notice.textContent=p.onMismatch||"Let's look again.";speak(notice.textContent);return}
  follow=p.followUp?.onlyAfter&&p.followUp.onlyAfter!==x.key?p.otherFirst:p.followUp
  if(lesson.week===4&&x.key==='yes'&&!follow)follow={adult:'Where?',childExample:'On the hat.',adultReply:'On the hat!'}
  if(lesson.week===3&&!follow)follow={adult:'Which color?',childExample:'Blue, please.',adultReply:'Blue it is!'}
  if(lesson.week===6&&!follow)follow={adult:'Shall we look?',childExample:'Yes!',adultReply:'Here it is!'}
  if(room===2&&x.key==='bow')window.guestBow()
  if(active&&[1,5,7].includes(room))$('magic').textContent=mark[x.key]||'✨'
  reply(x.response||x.full||x.example,x.key)
 },'answer'+x.key)
}
function listenUI(){
 const a=trial,box=group(panel)
 mk('span',box,a.guide)
 const show=()=>{help();$('gPrompt').textContent=a.text}
 const play=(slow=false)=>{
  if(a.played||slow)help()
  a.played=true;a.ready=false
  speak(a.text,slow,()=>{if(a===trial){a.ready=true;record(0,a.id);notice.textContent='이제 네 차례야.'}})
 }
 btn(box,'▶ 듣기',()=>play(),'gListen');btn(box,'천천히',()=>play(true),'gSlow')
 btn(box,'글로 보기',show,'gHint');btn(box,'시범',()=>{show();if(a.choices){$('piece'+a.want).classList.add('on');speak(a.hint||a.text)}else if(a.kind==='seek')$('clues').children[Array.from($('clues').children).findIndex(b=>b.getAttribute('aria-label')===a.want)]?.click();else $('gPrompt').textContent+='  '+a.guide},'gDemo')
 mk('strong',box,'','gPrompt')
 if(a.choices){
  a.choices.forEach(k=>{const x=a.items.find(i=>pickKey(i)===k)
   const b=btn(box,'',()=>{
    showResult=x
    if(a.want===k)applyPiece(a.item,x)
    act('piece',k)
   },'piece'+k);b.setAttribute('aria-label',k.replaceAll('_',' '));picture(b,x)
  })
  if(a.lev===1&&chosenPlay!==2)btn(box,'먼저 함께 해요',()=>{$('gDemo').click()}).classList.add('on')
  if(a.lev===3&&chosenPlay!==2)btn(box,'내가 지휘할래',()=>{
   help();show()
   notice.textContent='그림을 고르면 내가 그 부탁을 할게요.'
   for(const key of a.choices)$('piece'+key).onclick=()=>{
    const x=a.items.find(i=>pickKey(i)===key)
    showResult=x;reply(key===a.want?a.text:(playData.prompt===a.text?playData.contrast.prompt:playData.prompt),x.object||key)
   }
  })
 }
}
function applyPiece(k,x){
 if(room===0&&['star','moon','flower','bow'].includes(k))window.stampGift(k)
 if(room===2&&k==='bow')window.guestBow()
 if(room===3&&k==='star'&&x?.anchor==='cheek')notice.textContent='내가 할래에서 먼저 허락을 물어봐요.'
 if([1,5,7].includes(room)&&active)$('magic').textContent=(icons[k]||'✨')+(mark[x?.anchor]||'')

 if(room===0&&k==='star')$('utensils').children[3].click()
 if(room===6&&k==='music'&&trial.want==='stop')window.stagePause()
 
 prop=k
}
function render(){
 panel.replaceChildren();notice.textContent=''
 if(room<0)return
 const front=group(panel)
 if([0,2,3,6,8].includes(room)){
  const avatar=mk('canvas',front,'','gFace');avatar.width=avatar.height=136
  const context=avatar.getContext('2d')
  let old=''
  const draw=()=>{
   if(!avatar.isConnected)return
   const pose=$('expression').dataset.pose+':'+$('cameo').dataset.lean
   if(!document.hidden&&!panel.hidden&&$('portrait').naturalWidth&&old!==pose){
    old=pose;context.save();context.translate(68,68);context.rotate((+$('cameo').dataset.lean||0)*Math.PI/180)
    for(const el of [$('portrait'),$('expression')])context.drawImage(el,-71,-71,142,142)
    context.restore()
   }
   requestAnimationFrame(draw)
  }
  draw()
 }
 const line=mk('div',front,'','gLine')
 const id=Number(episode.id.slice(1))-1
 const visual=['💌❔','💌🌙','🐻🍽️','🦊🍐','🎩💨','🎩❔','🙈🌸','🐰🙅','🐻📦','📦🦊','🥐🧺','📖❔','🐻💫','🐻🥁','🙃🖼️','🐧🖼️'][id]
 mk('strong',line,mode==='reply'?((icons[words[state.item]]||'✨')+' '+last):mode==='story'?visual+' '+(clean(episode.setup.en)||'Hello!'):labels[room]+' · '+roles[state.role])
 if(mode==='story'){
  mk('small',line,episode.title+' · '+episode.childLead.cueKo)
  if(prop)btn(front,icons[prop]+' 또 만나기',()=>reply('A '+prop+'! '+['Shall we draw it?','Is it for the bear?','Can it go on the hat?','Shall we paint it?','Can it hide behind the box?','Is it in the basket?','Can it dance?','Shall we show it?','Is it for our guest?','Shall we play?'][room],prop),'gTransfer')
  const carry=state.allow&&state.events.findLast(x=>x[1]<=144&&x[2]===0&&roomOf(x[1])!==room)
  if(carry){
   const l=haru.lessons[Math.floor((carry[1]-1)/6)],place=places[locations[room]],k=l.plays.findIndex(x=>x.place===place)
   if(k>=0||l.transfer.place===place)btn(front,'지난 부탁 이어서',()=>startTrial(l,k>=0?l.plays[k]:l.transfer,k>=0?k:2,carry[1]%2===0),'gCarry')
  }
  const play=clean(episode.childLead.wrongLineEn||episode.setup.en)||'Hello!'
  btn(front,'▶ 듣기',()=>speak(play),'gPlay')
  btn(front,'내가 할래',()=>{mode='event';render()},'gEvent')
  btn(front,'가리키기',()=>{mode='point';render()},'gPoint')
 }else if(mode==='point'){
  const aim=['star','moon','pear','bun','bow','star','yes','no','bear','box','basket','pear','stop','bear','picture','picture'][id]
  const opts=['yes','no'].includes(aim)?['yes','no']:aim==='stop'?['go','stop']:episode.words
  for(const item of opts)btn(front,mark[item],()=>{if(item===aim)eventAnswer('partial');else if(item==='no')reply('Okay, we can stop.');else if(id===7)reply('Let’s ask the bunny first.');else reply(episode.branches.english.other.replyEn,item)},'point'+item)
  btn(front,'시범',()=>reply(episode.branches.silent.modelEn))
 }else if(mode==='event'){
  mk('span',front,episode.childLead.wrongLineEn||episode.childLead.characterLineEn)
  btn(front,episode.targetChild.full,()=>eventAnswer('target'),'gFull')
  btn(front,episode.targetChild.partial,()=>eventAnswer('partial'))
  btn(front,'시범',()=>reply(episode.branches.silent.modelEn))
  btn(front,'도움',()=>{notice.textContent=episode.branches.silent.hintKo;speak(episode.branches.silent.hintEn)})
 }else if(mode==='listen')listenUI()
 else if(mode==='turn')conversation(front)
 else {
  if(showResult)picture(front,showResult)
  audioButtons(front,last)
  if(follow){
   const f=follow,p=playData
   btn(front,f.adult,()=>speak(f.adult),'gFollow')
   const choices=p.giftResponses||p.colorResponses||(lesson.week===3?{red:'Red it is!',blue:'Blue it is!'}:null)
   if(choices)for(const [k,t] of Object.entries(choices))btn(front,mark[k]||k,()=>{follow=null;showResult=k;reply(t,k)})
   else {
    btn(front,f.childExample,()=>{
     follow=null
     if(lesson.week===4){
      if(room===3)window.starCheek()
      showResult={object:'star',relation:'on',anchor:room===3?'cheek':room===6?'hat':'card'}
     }
     if(lesson.week===6){const k=Math.random()<.5?'pear':'bun';showResult=k;return reply(p.reveal?.yes[k]||('A '+k+'!'),k)}
     reply(f.adultReply)
    },'gFollowYes')
    btn(front,'No, thank you.',()=>{follow=null;reply('Okay. We can stop.')},'gDecline')
   }
  }
 }
 if(mode==='story'&&state.allow){
  try{
   const work=room===7||room===5?window.galleryPreview():room===6?window.latestLook():null
   if(work){const b=btn(front,'지난 작품',()=>{reply(room===6?'Let’s wear it again! Who goes first?':'Your picture! Who is it for?',room===6?'bow':'picture')},'gWork');b.prepend(work)}
  }catch{}
 }
 const nav=group(panel)
 btn(nav,['그림 찾기','소품 옮기기','내 차례'][lesson.session-1],startTrial,'gTask')
 btn(nav,'다른 소품',roomList,'gMore');btn(nav,'놀이 속 부탁',native,'gNative')
 btn(nav,'다른 사건',()=>{episode=events[(Number(episode.id.slice(1))-1)^1];mode='story';trial=null;stopSound();render()},'gNextEvent')
 btn(nav,'건너뛰기 ›',()=>{stopSound();state.lesson=(lesson.week-1)*3+lesson.session%3;lesson=lessons[locations[room]*3+lesson.session%3];state.lesson=lessons.indexOf(lesson);follow=showResult=null;mode='story';trial=null;save();render()},'gSkip')
 if((room===1||room===2)&&mode!=='listen')btn(nav,room===1?'👑 대사':'🦊 대사',()=>reply(room===1?'Can I have a pear, please?':'Put the star on the hat.'),'gClip')
 if(room===1&&mode!=='listen')btn(nav,'🐻 건네기',()=>reply('Here you go.'),'gGive')
}
function eventAnswer(branch){
 const x=episode
 const t=branch==='ko'?x.branches.korean.replyEn:x.childLead.fixedLineEn||x.branches.english[branch].replyEn
 if(x.id==='E01'&&room===0)window.stampGift('star')
 if(x.id==='E02'&&room===0)window.stampGift('moon')
 if(x.id==='E05'&&room===2)window.guestBow()
 if(active&&['E03','E04','E11','E12','E15','E16'].includes(x.id))$('magic').textContent=({E03:'🐻🍐',E04:'🦊🥐',E11:'🥐🧺',E12:'🐻🍐',E15:'🖼️',E16:'🖼️🐧'})[x.id]
 if(x.id==='E13')window.stagePause()
 reply(t,x.words.find(w=>t.toLowerCase().includes(w)))
}
const ko=['별','달','카드','배','빵','접시','모자','리본','볼','붓','곰','여우','상자','바구니','북','그림','벽','꽃','토끼','용','문어','고슴도치','피자','멈춰','가자','파랑','분홍']
function safe(raw){
 const t=raw.trim().toLowerCase()
 if(!t)return 'Show me your idea.'
 if(/학교|이름|주소|전화|비밀|죽|벗|아파|다쳐|무서|학대|폭력|name|school|address|phone|secret|naked|kill|hurt|sex|[0-9@:/]/i.test(t))return 'Let’s pause. Please talk to a grown-up you trust.'
 if(/그만|싫|멈춰|stop|no thanks|no, thank/i.test(t)){follow=null;if(room===6)window.stagePause();return 'Okay. We can stop.'}
 const item=words.filter((w,i)=>t.includes(ko[i])||new RegExp('\\b'+w+'\\b').test(t)).sort((a,b)=>Math.max(t.lastIndexOf(b),t.lastIndexOf(ko[words.indexOf(b)]))-Math.max(t.lastIndexOf(a),t.lastIndexOf(ko[words.indexOf(a)])))[0]
 if(item)remember(item)
 const v=item||words[state.item]||'star'
 if(/왜|why/.test(t))return 'It’s a surprise! Shall we look?'
 if(/어디|where/.test(t)){
  if(sceneKey&&lesson?.week===5&&mode==='turn')return 'Look '+(sceneKey==='behind'?'behind':'in front of')+' the box. Can you see it?'
  return 'Let’s look for the '+v+'. Can you see it?'
 }
 if(/주세요|주라|줄래|can i have|please/.test(t)){
  if(!item)return /\bpair\b/.test(t)?'Do you mean a pear?':'Could you point to it?'
  return 'Here’s the '+v+'. Who is it for?'
 }
 if(/어때|어떻게|how/.test(t))return 'Let’s try it together. Shall I go first?'
 if(/누구|who/.test(t)){
  const r=['artist','guest','designer','wizard','detective','storyteller','conductor','actor','rabbit','bear','princess','fox'][state.role]
  return 'You’re the '+r+'! Shall I be the '+(r==='princess'?'fox':'princess')+'?'
 }
 if(/무슨 색|what color/.test(t))return 'It’s blue. Shall we try pink?'
 if(/좋아해|do you like/.test(t))return 'I like the '+v+'. What do you like?'
 if(/안녕|hello|^hi\b/.test(t))return 'Hello! Shall we play?'
 if(/뭐|what/.test(t))return 'Look at the '+v+'! What could it be?'
 if(/날아|fly/.test(t))return 'The '+v+' can fly! Where shall we go?'
 if(/춤|dance/.test(t))return 'The '+v+' can dance! Will you join in?'
 if(item)return (/아니|바꿔|instead|^no/.test(t)?'Oh, the ':'The ')+v+'! '+(room===0?'Shall we draw it?':room===2?'Shall we put it on the hat?':'Is it for the bear?')
 return 'Show me your idea. A star or a moon?'
}
function talk(){
 help();stopSound();pop('네가 먼저 말해도 좋아')
 if(wifiHTTP)mk('small',dlg,wifiReason,'wifiWhy')
 mk('small',dlg,'이름과 개인 정보는 빼고 한국어와 영어를 섞어 봐요. 짧은 놀이 말만 알아들어요.')
 const output=mk('p',dlg,'Hello! What shall we play?','gAnswer')
 if(wifiHTTP){
  const actions=group(dlg)
  btn(actions,'▶ 답 듣기',()=>speak(output.textContent),'wifiListen')
  btn(actions,'천천히',()=>speak(output.textContent,true),'wifiSlow')
  btn(actions,'■ 정지',stopSound)
  mk('small',dlg,'그림을 고른 다음 Where?를 눌러 어디 있는지 물어봐요. 직접 써도 좋아요.')
 }
 const input=mk('input',dlg,'','gInput');input.placeholder='별은 어디 있어? / No, 피자!';input.autocomplete='off';input.spellcheck=false;input.maxLength=80
 const send=x=>{input.value='';output.textContent=safe(x);speak(output.textContent);if(room>=0&&mode==='reply')render()}
 input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)send(input.value)}
 const q=group(dlg)
 btn(q,'말 걸기',()=>send(input.value),'gSend')
 for(const x of ['Where?','Why?','Can it fly?','No, pizza!','Stop.'])btn(q,x,()=>send(x))
 const a=group(dlg)
 for(const x of new Set([...(lesson?.words||['star','moon']),'pear','bear','fox','flower','pizza']))btn(a,icons[x],()=>send(x))
 if(room>=0){
  btn(dlg,'이 장면을 한국어로 말했어요',()=>{eventAnswer('ko');output.textContent=last})
  btn(dlg,'내 소품으로 계속',()=>{prop=words[state.item];mode='story';render();dlg.close()})
 }
 if(wifiHTTP)return
 mk('p',dlg,'기기 안에서만 잠깐 들어요. 준비할 때 약 250 MB가 필요해요.')
 if(allowed())mk('small',dlg,'이 주소는 마이크를 쓸 수 없어요. iPad의 Wi-Fi HTTP 접속은 그림과 글로 놀아요.')
 else{
  const bar=group(dlg)
  btn(bar,'음성 준비',()=>{if(!running&&!prepared){mic=true;load()}},'gPrepare')
  btn(bar,'🎙 시작',()=>{if(prepared&&!running){stopSound();mic=true;listen()}else output.textContent=$('status').textContent},'gMic')
  btn(bar,'말 끝',()=>{if(stream)$('finish').click()})
  btn(bar,'■ 중단',()=>{halt();mic=false;stopSound()},'gMicStop')
  mk('small',dlg,prepared?'준비 완료':'시작을 눌러야 들어요.','micInfo')
 }
}
new MutationObserver(()=>{if(mic&&$('micInfo'))$('micInfo').textContent=$('status').textContent}).observe($('status'),{childList:true})
window.garden={act,help,ready:()=>{
 if($('studio').hidden)return
 if(room===8&&$('director').hidden)$('direct').click()
 if(room===6&&mode==='story')render()
},solo:x=>{soloName=soloMap[x.replace('️','')];soloTarget=soloName?x:null},seek:a=>{seekWords=a;if(trial?.kind==='seek'){trial=null;mode='story';render()}},safe,listening:()=>mic,voice:t=>{mic=false;if(dlg.open&&$('gAnswer')){$('gAnswer').textContent=safe(t);speak($('gAnswer').textContent)}}}
function roomOf(id){
 if(id>1000)return Math.floor((id-1040)/100)-1
 const l=haru.lessons[Math.floor((id-1)/6)],k=Math.floor((id-1)%6/2)
 return places.indexOf((l.plays[k]||l.transfer).place)
}
function describe(id){
 if(id>1000)return tasks[roomOf(id)]?.[1][(id-1040)%100]?.[1]||'놀이 속 부탁'
 const l=haru.lessons[Math.floor((id-1)/6)],p=l.plays[Math.floor((id-1)%6/2)]||l.transfer
 return (id%2?p:p.contrast)?.prompt||p.prompt
}
function parents(){
 pop('보호자 · 이 기기의 놀이')
 const g=group(dlg)
 btn(g,state.allow?'기억 끄고 영어 기록 삭제':'영어 기억 켜기',()=>{
  if(state.allow){
   if(!confirm('영어 놀이 기록과 선호를 지울까요? 그림과 의상은 남아요.'))return
   localStorage.removeItem(key);state=fresh();prop=null;trial=null;mode='story';if(room>=0){header();render()}
  }else{state=fresh();state.allow=true;save()}
  if(room<0)welcome();parents()
 },'gRemember')
 btn(g,muted?'영어 소리 켜기':'영어 소리 끄기',()=>{muted=!muted;stopSound();help();parents()},'gMute')
 mk('small',dlg,'선택한 역할·소품·장소 번호와 최근 800개 반응만 이 브라우저에 남겨요. 대화·이름·녹음은 저장하지 않아요. 기존 놀이의 작품과 진행은 별도로 남아요.')
 function select(t,k,opts,offset=0){
  const a=mk('label',dlg,t),b=mk('select',a,'','pref'+k)
  opts.forEach((v,i)=>{const o=mk('option',b,v);o.value=i-offset})
  b.value=state[k];b.onchange=()=>{state[k]=+b.value;save();if(room<0)welcome();parents()}
 }
 select('난이도','level',['표현별 자동','시범 선택','기본','질문 교대'])
 select('복습','review',['골고루','다시 만나기 우선'])
 select('선호','fav',['자유',...labels],1)
 select('목표','goal',['다양하게','대상 듣기','위치·행동','대화'])
 mk('p',dlg,'다음 추천　'+labels[recommend()]+' · '+['자유롭게','대상 듣기','위치·행동','대화'][state.goal])
 const week=state.events.filter(x=>x[0]>day()-7)
 const count=(n,a=week)=>a.filter(x=>x[2]===n).length
 mk('strong',dlg,'최근 7일 · 재생 완료 '+count(0)+'회')
 mk('p',dlg,'도움 없는 첫 선택 일치 '+count(1)+' / '+(count(1)+count(2))+' · 다른 장소 전이 '+count(6)+' / '+(count(6)+count(7))+' · 도움 뒤 '+count(5))
 mk('p',dlg,'보호자 확인 · 모방 '+(count(3)||'미확인')+' · 스스로 말하기 '+(count(4)||'미확인'))
 mk('small',dlg,'기기 재생 완료만 노출로 봐요. 실제 음량·청취는 미확인입니다. 그림 선택은 이해의 단서예요. 말하기는 직접 들은 경우만 표시해 주세요.')
 if(lesson&&state.allow){
  mk('p',dlg,'이번 장면 · '+lesson.core)
  const a=group(dlg)
  for(const [n,t] of [[3,'따라 말함'],[4,'혼자 말함']])btn(a,t,()=>{record(n,1+lessons.indexOf(lesson)*6);parents()})
 }
 for(const id of new Set(week.map(x=>x[1]))){
  const a=week.filter(x=>x[1]===id)
  mk('div',dlg,labels[roomOf(id)]+' · '+describe(id)+'　재생 '+count(0,a)+' · 첫 일치 '+(count(1,a)+count(6,a))+'/'+a.filter(x=>[1,2,6,7].includes(x[2])).length+' · 단계 '+difficulty(id))
 }
 mk('p',dlg,'이 영어 통합판의 작품 · 영어 기록 · 놀이 진행')
 mk('small',dlg,'백업 파일은 개인 보관용입니다. 복원하면 이 주소의 그림·의상·영어 기록과 동화·혼자 놀이·가족극·숨은그림 진행을 교체합니다. 기존판과는 저장 공간이 분리돼요.')
 const r=group(dlg)
 btn(r,'백업 저장',backup,'gExport')
 const f=mk('input',dlg,'','gFile');f.type='file';f.accept='.json';f.onchange=()=>restore(f.files[0])
 mk('p',dlg,'','gBackupStatus')
 btn(dlg,'이 영어 통합판의 기록과 작품 모두 삭제',()=>{
  if(!confirm('이 브라우저의 그림, 옷장, 영어 기록, 네 가지 놀이 진행을 모두 지울까요? 별도 백업 파일은 남습니다.'))return
  for(const k of [key,paintKey,dressKey,...progressKeys])localStorage.removeItem(k)
  location.reload()
 },'gEraseAll')
}
function exact(v,keys){return v&&typeof v==='object'&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k))}
function int(v,n,min=0){return Number.isInteger(v)&&v>=min&&v<=n}
function list(v,n,f){return Array.isArray(v)&&v.length<=n&&v.every(f)}
function validState(v){
 return exact(v,Object.keys(fresh()))&&typeof v.allow==='boolean'&&int(v.role,11)&&int(v.item,words.length-1,-1)&&int(v.last,9,-1)&&int(v.lesson,23,-1)&&int(v.level,3)&&int(v.goal,3)&&int(v.fav,9,-1)&&int(v.review,1)&&list(v.visits,10,x=>int(x,1e7))&&v.visits.length===10&&list(v.events,800,a=>Array.isArray(a)&&a.length===3&&int(a[0],100000)&&int(a[2],7)&&(int(a[1],144,1)||int(a[1],2045,1140)&&int((a[1]-1040)%100,5)))
}
const progressKeys=['moon-garden:v1:pond-pictures-2','moon-garden:v1:pond-editions-1','moon-garden:v1:pond-solo-1','moon-garden:v1:moon-fest-1']
function validProgress(d){
 const [hunt,book,solo,fair]=progressKeys.map(k=>d[k])
 const ids=a=>list(a,6,x=>int(x,142))
 return (hunt===null||Array.isArray(hunt)&&hunt.length===4&&list(hunt[0],30,x=>int(x,29))&&int(hunt[1],29)&&ids(hunt[2])&&list(hunt[3],30,x=>x===null||ids(x)))&&
 (book===null||exact(book,['deck','last','counts'])&&list(book.deck,4,x=>int(x,3))&&int(book.last,3,-1)&&list(book.counts,4,x=>int(x,1e9))&&book.counts.length===4)&&
 (solo===null||Array.isArray(solo)&&solo.length===2&&int(solo[0],114)&&list(solo[1],6,x=>int(x,11)))&&
 (fair===null||Array.isArray(fair)&&fair.length===4&&int(fair[0],5)&&int(fair[1],14)&&list(fair[2],90,x=>x===null||int(x,2))&&int(fair[3],1))
}
function check(data){
 const coord=x=>Number.isFinite(x)&&Math.abs(x)<50000
 const path=v=>list(v,100000,a=>Array.isArray(a)&&a.length===2&&a.every(coord))&&v.length>0
 const paints=v=>exact(v,['paper','id','lines'])&&int(v.id,1e10,1)&&int(v.paper,12)&&list(v.lines,100000,l=>exact(l,['brush','size','tint','coords'])&&['pen','flower','gem','star','eraser','moon','bow'].includes(l.brush)&&[5,14,29,54].includes(l.size)&&/^#[a-f0-9]{6}$/.test(l.tint)&&typeof l.tint==='string'&&path(l.coords))
 const limits={hair:2,tint:6,skirt:32,fabric:6,sleeve:2,trim:6,pattern:3,crown:3,hall:2}
 const dresses=v=>exact(v,[...Object.keys(limits),'art','pins'])&&Object.entries(limits).every(([k,n])=>int(v[k],n))&&list(v.art,50000,a=>Array.isArray(a)&&a.length===3&&int(a[0],6)&&int(a[1],5)&&path(a[2]))&&list(v.pins,20000,a=>Array.isArray(a)&&a.length===4&&[3,4,5,9,10,8].includes(a[0])&&a.every(coord)&&[95,164,245].includes(a[3]))
 if(!exact(data,[key,paintKey,dressKey,...progressKeys])||!validProgress(data)||!validState(data[key])||!list(data[paintKey],50000,paints)||!list(data[dressKey],18,dresses)||new Set(data[paintKey].map(x=>x.id)).size!==data[paintKey].length)throw Error()
 return data
}
function checksum(d){
 let crc=-1
 for(let x of new TextEncoder().encode(JSON.stringify(d))){crc^=x;for(let i=0;i<8;i++)crc=crc>>>1^(crc&1?0xedb88320:0)}
 return (~crc)>>>0
}
function backup(){
 try{
 const data=check({...Object.fromEntries(progressKeys.map(k=>[k,JSON.parse(localStorage.getItem(k))])),[key]:state.allow?state:fresh(),[paintKey]:read(paintKey),[dressKey]:read(dressKey)})
 const a=mk('a',dlg);a.download='moon-garden-'+day()+'.json'
 const url=a.href=URL.createObjectURL(new Blob([JSON.stringify({app:"moon-garden",version:1,data,crc:checksum(data)})],{type:'application/json'}))
 a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
 $('gBackupStatus').textContent='파일 생성 · 그림 '+data[paintKey].length+' · 의상 '+data[dressKey].length+' · 기록 '+data[key].events.length
 }catch{$('gBackupStatus').textContent='원본 형식을 확인할 수 없어 중단했어요.'}
}
async function restore(f){
 if(!f)return
 try{
 if(f.size>24000000)throw Error()
 const v=JSON.parse(await f.text())
 if(!exact(v,['app','version','data','crc'])||v.app!=='moon-garden'||v.version!==1||checksum(check(v.data))!==v.crc)throw Error()
 if(!confirm('검사 완료 · 그림 '+v.data[paintKey].length+' · 의상 '+v.data[dressKey].length+' · 영어 기록 '+v.data[key].events.length+'개로 교체하고 다시 열까요? 저장하지 않은 작품은 사라져요.'))return
 const keys=Object.keys(v.data),before=keys.map(k=>localStorage.getItem(k))
 try{
  for(const k of keys)if(v.data[k]===null)localStorage.removeItem(k);else localStorage.setItem(k,JSON.stringify(v.data[k]))
  for(const k of keys)if((v.data[k]===null?null:JSON.stringify(v.data[k]))!==localStorage.getItem(k))throw Error()
 }catch(e){keys.forEach(k=>localStorage.removeItem(k));keys.forEach((k,i)=>{if(before[i]!==null)localStorage.setItem(k,before[i])});throw e}
 location.reload()
 }catch{$('gBackupStatus').textContent='복원 중단 · 파일 형식, 손상 여부와 저장 공간을 확인하세요.'}
}
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopSound();help();mic=false}else revisit()})
window.addEventListener('pagehide',stopSound)
welcome()
})()
