// A quest lives only in the speech worker. Store semantic references separately
// from the short model prompt so a correction can replace a fact immediately.
const friends='baby dragon:아기용 dragon:드래곤|용이|용과|용을|용은|용도|^용$ wizard:마법사 pirate:해적|해줘기 captain:선장 mermaid:인어 princess:공주 prince:왕자 knight:기사 fairy:요정 explorer:탐험가 rabbit:토끼|bunny whale:고래|고리랑 dolphin:돌고래 penguin:펭귄 dinosaur:공룡 unicorn:유니콘 fox:여우 bear:곰 squirrel:다람쥐 cat:고양이 dog:강아지|멍멍이 owl:부엉이|올빼미 wolf:늑대 puppy:강아지 tiger:호랑이 elephant:코끼리 lion:사자 bird:새랑|새가 frog:개구리 swan:백조 robot:로봇 monster:괴물 turtle:거북 monkey:원숭이 butterfly:나비 fish:물고기 friend:친구 snowman:눈사람 alien:외계인 giant:거인 mouse:생쥐 fairy:요정'
const places='cave:동굴|동그래 ocean:바다|바닷속|sea forest:숲|삼림 jungle:정글 island:섬 castle:성으로|성에|궁전|성안|왕국 garden:정원|꽃밭 park:공원|놀이터 moon:달나라|달에|달로 mountain:산에|산으로|산속 river:강에|강으로|강가 beach:해변|모래사장 lake:호수 pond:연못 desert:사막 sky:하늘 cloud:구름 waterfall:폭포 village:마을 zoo:동물원 museum:박물관 aquarium:수족관 tower:탑에|탑으로 library:도서관 bakery:빵집 planet:행성 volcano:화산 palace:궁궐 tunnel:터널 spaceship:우주선'
const things='treasure:보물 pearl:진주 jewel:보석 crystal:수정구슬|크리스탈 diamond:다이아 key:열쇠 crown:왕관 map:지도 lantern:등불|손전등|랜턴 light:불빛|빛을 star:별을|별이|별찾|별하나 shell:조개 ball:공을 book:책 seed:씨앗 egg:알을|알이|달걀 sword:칼|검을 wand:지팡이 bell:종을 necklace:목걸이 ring:반지 present:선물 umbrella:우산 carrot:당근 apple:사과 cake:케이크 cookie:쿠키|과자 flower:꽃 rope:밧줄 blanket:담요 boat:배를|배타|보트 submarine:잠수함 train:기차 rocket:로켓 balloon:풍선 door:문을|문이|대문 bridge:다리 chest:상자 path:길을|길이'
const lex=s=>s.replace('baby dragon','baby_dragon').split(' ').map(pair=>{
 const [key,ko]=pair.split(':'),word=key.replace('_',' ')
 return [word,new RegExp(ko.split('|').map(x=>/^[a-z]+$/.test(x)?'\\b'+x+'\\b':x).join('|')+'|\\b'+word+'s?\\b','g')]
})
const [cast,locations,props]=[friends,places,things].map(lex)
function match(list,s){
 let result='',end=-1
 for(const [key,re] of list)for(const m of s.matchAll(re)){
  const n=m.index+m[0].length
  if(n>end&&!(result==="baby dragon"&&key==="dragon")){result=key;end=n}
 }
 return result
}

let J
export function memory(){
 if(!J)return ''
 return Object.entries(J).filter(([k,v])=>v&&typeof v==='string'&&k!=='last').map(([k,v])=>k+'='+v).join(', ')
}
export function rememberEvent(input,reply){
 if(!J)return
 J.event=input.slice(0,90)
 J.pending=reply.endsWith('?')?'dialogue':''
 J.last=reply
 J.why=''
 J.generated=true
}
export function forget(){J=null}
export function journey(raw,S){
 const a=raw.toLowerCase().normalize('NFC').replace(/[’]/g,"'").replace(/[.,?!~…]/g,' ').replace(/\s+/g,' ').trim()
 const k=a.replace(/\s/g,'')
 const live=!!J&&S.mode==='adventure'
 if(/^(say |please say |you say |your line is )/.test(a))return
 if(/정지|그만|멈춰|쉬자|수수께|퀴즈|옷가게|가게주인|무도회|드레스|다른놀이|자유대화|그렸|\b(stop|pause|riddle|dress|shopkeeper|free talk|my turn|ballroom|go to the ball|drew|painted)\b/.test(a)||/옷가게|가게주인|내차례/.test(k))return
 const s=a.replace(/([가-힣]) +(?=[가-힣])/g,'$1')
 const change=/말고|아니|바꿔|instead|actually|rather|^no /.test(a)
 const part=s.split(/말고|instead of the [a-z]+ |rather than the [a-z]+ /).at(-1)
 let who=match(cast,part),where=match(locations,part),what=match(props,part)
 const find=/찾|잃어|구하|구해|구할|구출|\b(save|rescue|find|lost|look for|search)\b/.test(a)
 const travel=/가자|가고|떠나|여행|모험|탐험|갈래|가볼|가요|가야|날아|출발|\b(adventure|visit|explore|go|fly|travel|sail|trip)\b/.test(a)
 const other=/^너.*야$|너는|넌|네가|니가|너네는|너도|you are|you're|you play|pretend to be|^be /.test(a)
 const me=/나는|내가|난|i am|i'm|i'll be|i play/.test(a)
 const fresh=/새(?:로운)?모험|새이야기|다시시작/.test(k)||/^(new story|new adventure|adventure|start over)$/.test(a)
 if(!live&&!fresh&&!where&&!travel&&!find)return
 if(!live&&!fresh&&!where&&!who&&!what&&!/모험|adventure|[a-z]/.test(a))return
 if(!live&&!fresh&&!find&&!travel&&['riddle','guess','ball','shop','drawing'].includes(S.mode))return
 if(!live&&!fresh&&/로켓|rocket/.test(a)&&!where&&!travel)return
 // Capture novel English noun phrases from the child or the local translation.
 const noun=prefix=>a.match(new RegExp('(?:'+prefix+') (?:the |an? |my |our )?([a-z-]+(?: [a-z-]+)?)(?= with | in | on | at | to |$)'))?.[1]
 const valid=x=>x&&!/^(it|that|him|her|there|them|us|you|me|something|out|home|back|my|a|the|what|where|and|for|please)\b/.test(x)&&!/address|password|phone|name|kill|sex/.test(x)?x:''
 if(!where&&travel)where=valid(noun('go to|visit|explore|travel to|fly to|sail to'))
 if(!who)who=valid(noun("with|you are|i am|you're (?:an?|the)|i'm (?:an?|the)|i'll be|you play|i play"))
 if(!what&&find)what=valid(noun('find|rescue|save|look for|lost|lost my'))
 if(!what&&live&&J.pending==='goal'&&!who&&!where&&/^(?:the |a |an )[a-z-]+( [a-z-]+)?$/.test(a))what=valid(a.replace(/^(the |an? )/,''))
 if(!who&&live&&J.pending==='friend'&&/^(?:the |a |an )[a-z-]+$/.test(a))who=valid(a.split(' ').at(-1))
 if(!live&&!fresh&&!where&&!who&&!what&&!/모험|adventure/.test(a))return
 if(live&&!who&&!where&&!what&&/^[a-z-]+$/.test(a)&&!/^(yes|no|nope|yeah|maybe|ok|okay|why|will|sure|there|here|stop|wait|next|go|back|continue|hello|explore|thanks|hi|help|nothing|what|how|where|who|please|anything|dance|sing|rain|snow|scared|sad|happy)$/.test(a)){
  if(J.pending==='goal')what=valid(a)
  if(J.pending==='friend')who=valid(a)
 }
 if(!live||fresh||J.home&&(where||travel||find)){
  J={recent:[],step:0,place:'',friend:'',role:'',child:'',goal:'',item:'',mood:'',pending:'',focus:''}
  if(S.mode==='role'&&!fresh){
   J.role=S.role==='friend'?'':S.role
   J.child=S.role==='friend'?S.child||'':''
  }
  S.mode='adventure';S.ball=false;S.mark='';S.role=J.role||'princess'
 }
 const j=J
 const team=()=>j.friend?'The '+j.friend:'I'
 const planet=/^(saturn|mars|venus|earth|jupiter|neptune|pluto|mercury|uranus)$/i
 const place=()=>planet.test(j.place)?j.place[0].toUpperCase()+j.place.slice(1):'the '+j.place
 const here=()=>j.place?((planet.test(j.place)||/moon|island|mountain|beach/.test(j.place))?' on ':' in ')+place():''
 const goal=()=>j.goal||'way home'
 const ref=()=>j.focus||j.item||j.goal||j.friend||'path'
 const say=(reply,pending='',why='',options)=>{
  if(j.recent.includes(reply)&&!pending){
   const detail=j.goal?'the '+j.goal:j.friend?'the '+j.friend:'our journey'
   reply=['I draw '+detail+' on our map.','I hear a tiny echo'+here()+'.','It’s your turn to lead. I’ll follow.'].find(x=>!j.recent.includes(x))||reply
  }
  j.recent=[...j.recent,reply].slice(-5)
  j.generated=false;j.pending=pending;j.why=why;j.last=reply;j.step++
  S.place=j.place;S.dance=j.friend;S.role=j.role||'princess'
  S.quest={place:j.place,friend:j.friend,goal:j.goal,item:j.item,role:j.role,child:j.child,mood:j.mood,done:j.done}
  return {scene:S,reply,assisted:true,options:options||({where:['Forest','Ocean','Cave'],friend:['Fox','Whale','Dragon'],goal:['Find a key','Find treasure','Explore'],open:['Open it','Wait','Go back'],safe:['Yes','No','Go back']})[pending]||['Go on','Why?','Go back']}
 }
 const beat=()=>{
  const ocean=/ocean|lake|river|beach|pond|island/.test(j.place)
  const clues=ocean?['shell','bubble','coral gate']:['footprint','lantern','hidden door']
  const i=j.stage||0
  j.stage=i+1
  if(j.done)return home()
  if(i<3){
   const x=j.focus=clues[i]
   return say([team()+(j.friend?' spots':' spot')+' a '+x+here()+'. It points to the '+goal()+'!', 'A tiny '+x+' glows beside us. I follow its light.', 'A '+x+' blocks our way. Should we open it?'][i],i===2?'open':'','The '+goal()+' is close. We can hear it humming.')
  }
  if(j.goal&&!j.done)return finish()
  return home()
 }
 const finish=()=>{
  j.done=true;j.focus=goal()
  return say('We found the '+goal()+here()+'! '+(j.friend?'The '+j.friend+' cheers.':'You led the way.'),'','We followed the clues together.')
 }
 const home=()=>{
  j.home=true
  return say('Back home, '+(j.friend?'the '+j.friend+' and I':'we')+' tell your story about '+(j.done?'the '+goal():j.place?place():'our journey')+'.','', '',['New adventure','Dress shop','Riddle'])
 }
 if(/^(will|웰|웨|왜여|외요)$/.test(a)&&j.why)return say('Did you ask why? '+j.why,j.pending)
 if(j.generated&&/^(why|why is that|how come|왜|왜요|왜지)$/.test(a))return
 if(/^(why|how come|why is that|왜|왜요|왜그래|왜냐고|왜지|웰)$/.test(k)||a==='how come'){
  const why=j.why||'We came here to find the '+goal()+'.'
  return say(why,j.pending,j.friend?'The '+j.friend+' left us a clue.':'I saw a sign on the path.')
 }
 if(/집으로|집에가|돌아가|돌아오/.test(k)||/go (back|home)|return home/.test(a))return home()
 if(/역할.*바|역할교대|switch roles|swap roles/.test(a)){
  ;[j.role,j.child]=[j.child||'explorer',j.role||'princess']
  return say('Now I’m the '+j.role+' and you’re the '+j.child+'. You lead!')
 }
 if(who&&!/^(scared|sad|afraid|tired|fine|happy|excited|cold|hungry|brave|sorry|not|feeling)\b/.test(who)&&(other||me&&!travel&&!find||change&&j.lastRole&&j.lastRole!=='friend'&&!where&&!/랑|하고|같이|with/.test(a))){
  const key=other?'role':me?'child':j.lastRole
  const old=j[key];j[key]=who;j.lastRole=key
  return say((key==='role'?'I’m':'You’re')+' the '+who+' now! '+(old&&old!==who?'Goodbye, '+old+' hat!':j.goal?'Let’s find the '+goal()+'.':'I’ll follow your lead.'),'','That’s the part you picked for '+(key==='role'?'me':'you')+'.')
 }
 if(/무서|무사워|겁나|두려|슬퍼|속상|울고|sad|scared|afraid|scary|lonely|tired|피곤/.test(a)){
  j.mood=/슬퍼|속상|울고|sad|lonely/.test(a)?'sad':/tired|피곤/.test(a)?'tired':'scared'
  return say('I’m here with you. Shall we rest'+(j.friend?' with the '+j.friend:'')+'?','safe','Even brave explorers need a break'+here()+'.')
 }
 if(/괜찮|신나|기뻐|즐거|happy|excited|better|brave/.test(a)){
  j.mood='happy';return say('I see your smile! '+(j.friend?'The '+j.friend+' dances beside you.':'We skip along together.'))
 }
 if(/싫|하지마|안할|안가|안해|거절|안돼|말자|^아니(야|요)?$|^아냐$/.test(k)||/^(nope|wait|not now|don.t|i don.t want|let.s not)\b/.test(a)||/^no\b/.test(a)&&!who&&!where&&!what){
  const was=j.pending
  if(was==='open')j.stage=3
  j.hold=true
  return say(was==='open'?'We leave it closed. I see a side path.':was==='safe'?'No rest, then. I’ll stay close.':'Okay. We can stay right here'+here()+'. You decide.','','I want to follow your idea.',['Go on','Go home','New adventure'])
 }
 if(/^(응|네|예|그래|좋아|맞아|yes|ok|okay|sure|yeah)$/.test(k)&&j.pending==='safe'){
  j.mood='resting';return say('We sit together'+here()+'. I hum a soft song.')
 }
 if(/비가|비오|눈이와|눈이내|눈온|폭풍|천둥|\b(rain|rainy|raining|storm|snow|snowing|thunder)\b/.test(s)){
  const weather=/눈|snow/.test(s)?'snow':/천둥|폭풍|storm|thunder/.test(s)?'storm':'rain'
  if(j.weather===weather)return say('Let’s make a little tent for '+(j.friend?'the '+j.friend:'us')+'. We can watch the '+weather+' together.')
  j.weather=weather
  return say('I hear the '+weather+'! Let’s keep '+(j.item?'the '+j.item:j.friend?'the '+j.friend:'our map')+' dry.','','We still need to find the '+goal()+'.')
 }
 if(/노래|음악|춤추|춤을|\b(sing|dance|music|sang)\b/.test(a)){
  if(j.music){j.music=false;return say((j.friend?'The '+j.friend:'I')+(j.friend?' taps':' tap')+' out a beat for you'+here()+'.')}
  j.music=true;j.action=/춤|dance/.test(a)?'dance':'song'
  return say((j.role?'As the '+j.role+', I':'I')+(j.action==='song'?' hum along':' spin with you')+here()+'! '+(j.friend?'The '+j.friend+' claps.':'The air sparkles.'),'','Music makes the whole place glow.')
 }
 if(/재채기|sneeze/.test(a)){
  j.action='sneeze';j.focus=who||j.friend||'friend'
  return say('Achoo! The '+j.focus+' needs a tissue.','','There’s tickly dust'+here()+'.')
 }
 if(/건네|줘봐|주자|give |hand |offer /.test(a)&&!find){
  const gift=what||valid(noun('give it|give him|give her|give them|give|offer|hand over'))||(/휴지/.test(a)?'tissue':j.item||ref())
  j.action='give';j.item=''
  return say('I give the '+gift+' to the '+(who||j.friend||'little friend')+'. Thank you for helping!')
 }
 if(/^(who am i|who are you|내가누구|너는누구)/.test(k)||/^who (am i|are you)/.test(a))return say('You’re the '+(j.child||'explorer')+', and I’m the '+(j.role||'princess')+'.')
 if(/어디야|where are we|어디에있/.test(s)&&j.place)return say('We’re'+here()+(j.friend?' with the '+j.friend:'')+'.')
 if(/뭐.*찾|what are we looking/.test(a)&&j.goal)return say('We’re looking for the '+goal()+here()+'.')
 if(j.pending==='where'&&!where&&!who&&!what&&/^(?:the |a |an )?[a-z-]+(?: [a-z-]+)?$/.test(a)&&! /^(why|go|yes|ok|i|there|what|no|continue|hello|please|will|thank|let)\b/.test(a))where=valid(a.replace(/^(the |an? )/,''))
 if(where){if(where!==j.place){j.stage=0;j.home=false}j.place=where}
 if(who&&(!find||what||/랑|함께|같이|with/.test(a))&&(where||travel||change||j.pending==='friend'||!j.friend||/랑|같이|함께|with/.test(a)||a.split(' ').length<=2)){j.friend=who;j.focus=who;j.lastRole='friend'}
 if((what||who)&&(find||j.pending==='goal'&&!where||change&&j.goal&&what)&&!/찾았|found/.test(a)){
  j.goal=what||who;j.done=false;j.stage=0;j.focus=j.goal;j.lastRole=''
  return say((change?'The '+j.goal+' instead! ':'')+(j.friend?'The '+j.friend+' and I':'We')+' look for the '+j.goal+here()+'. '+(j.place?'A tiny trail shines!':'Where should we look?'),j.place?'':'where','A trail can lead us to the '+j.goal+'.')
 }
 if(/찾았|발견|found it|found the/.test(a)){
  if(what&&j.goal&&what!==j.goal){j.focus=what;return say('A '+what+'! It could lead us to the '+j.goal+'.')}
  if(what)j.goal=what
  return finish()
 }
 if(where||who&&j.friend===who&&!what&&(!live||a.split(' ').length<=2||change||travel||other||j.pending==='friend'||/함께|같이|with/.test(a))){
  j.focus=who||where
  if(!j.place)return say('The '+who+' joins us. Where shall we go?','where')
  if(j.goal)return say('Off to '+place()+(j.friend?' with the '+j.friend:'')+'! We’re looking for the '+goal()+'.')
  return say('Off to '+place()+(j.friend?' with the '+j.friend:'')+'! '+(j.friend?'What shall we look for?':'Who’s coming with us?'),j.friend?'goal':'friend','We might find something magical here.')
 }
 if(/열어|열었|열자|열려|open/.test(a)||j.pending==='open'&&/^(응|네|yes|그래|좋아)$/.test(k)){
  const door=what||j.focus||'door'
  j.focus=j.goal||'golden key';j.done=!!j.goal
  return say('The '+door+' opens! Inside is the '+j.focus+'.','','You found the secret way in.')
 }
 if(/가져|챙기|주워|집어|타자|타고|타요|꺼내|\b(take|bring|ride|pick up|carry|use)\b/.test(a)||what&&a.split(' ').length<4&&!/\b(is|are|was|can|how|does)\b/.test(a)){
  const x=what||ref()
  if(x==='footprint')return say('I copy the footprint onto our map. Now we can follow it!')
  if(x===j.friend)return say('The '+x+' comes along beside us'+here()+'.')
  j.item=j.focus=x
  if(x===j.goal)j.done=true
  if(/home|집에/.test(a))return home()
  return say(/boat|train|rocket|submarine|balloon/.test(x)?'We hop into the '+x+'! '+(j.friend?'The '+j.friend+' waves.':'I steer.'):'I’ll carry the '+x+(j.friend?' with the '+j.friend:'')+'. '+(j.done?'We did it!':'It feels warm.'),'','The '+x+' can help us'+(j.done?' get home.':' find the '+goal()+'.'))
 }
 if(/계속|다음|가보자|따라|출발|더해|^응|^네$|그래|좋아|가자|그쪽|거기로|그거|^탐험/.test(k)||/^(yes|go on|keep looking|continue|follow|explore|next|ok|okay|there|that one|let.s go|what happens next)/.test(a))return beat()
 if(fresh||!live&&travel)return say('I’m ready! Where shall we go?','where')
}
