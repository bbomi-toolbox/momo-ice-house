// Session state belongs to this worker. Ending the game terminates it.
export const scene={mode:'home',color:'',flowers:null,bow:null,bowColor:'',flowerColor:'',stars:false,role:'princess',seller:false,ball:false,dance:'',favorite:'',animal:'',mark:''}
const S=scene
const riddles=[
 ['frog','I can jump. I live near water.','I am green and say ribbit.','I sit on the princess’s hand.',['Duck','Frog','Rabbit']],
 ['moon','I change my shape in the sky.','At night I can look like a banana.','Look above the palace.',['Cloud','Star','Moon']],
 ['swan','I wear feathers and glide on water.','My long neck curves like an S.','I am the white bird in the pond.',['Swan','Frog','Fish']],
 ['crown','I sparkle, but I am not a star.','I have gold points and a pink heart.','You wear me on your head.',['Ring','Crown','Flower']]
]
let awaitingBow=false
const home=['Dress shop','Riddle','My turn','Free talk']
let q=-1,h=0,clues=[],asked=new Set(),turn=0,last='',choices=home
export function context(){
 return 'Role: '+S.role+'. Setting: '+S.mode+'. Dress: '+describe()+'. Favorite: '+S.favorite+'.'
}
function describe(){
 return [S.color,'dress',S.flowers? 'with '+S.flowers+' '+(S.flowerColor?S.flowerColor+' ':'')+'flower'+(S.flowers===1?'':'s'):'',S.bow?(S.flowers?'and ':'with ')+'a '+(S.bowColor?S.bowColor+' ':'')+'ribbon':'',S.stars?'and stars':''].filter(Boolean).join(' ')
}
function pick(list){
 const t=list.find(x=>!asked.has(x))||list.filter(x=>x!==last)[turn%(list.length-1)]
 asked.add(t);last=t;return t
}
function line(reply,options=home){
 choices=options
 return {reply,options,scene:S,assisted:true}
}
export function generated(reply){
 const ending=reply.match(/[^.!?]*\?$/)?.[0]?.trim()
 if(ending&&asked.has(ending))reply=reply.slice(0,-ending.length)
 if(ending)asked.add(ending)
 if(!reply.trim()||(!reply.includes('?')&&reply.split(' ').length<11))reply=reply.trim()+' '+pick(['What happens next?','What would you do?','Can you show me?','Who comes along?'])
 return {...line(reply.trim(),S.mode==='guess'?['Another clue','Yes','No']:S.mode==='shop'?choices:home),assisted:false}
}
function order(prefix){
 let options,questions
 if(!S.color){options=['Pink','Purple','Blue','Green'];questions=['What color shall we try?','Which color do you like?','Pink or purple?']}
 else if(S.flowers===null){options=['One flower','Three flowers','Five flowers','No flowers'];questions=['How many flowers?','One flower or three?','How many blooms shall we sew on?']}
 else if(S.bow===null){options=['Add a ribbon','No ribbon','Add stars'];questions=['A ribbon too?','Shall we tie a bow?','Would you like a ribbon?']}
 else {options=['Go to the ball','Change color','More flowers',S.bow?'No ribbon':'Add a ribbon'];questions=['Ready for the ball?','Shall we dance?','Is it time to twirl?']}
 return line(prefix+' '+pick(questions),options)
}
function finale(){
 S.dance=''
 S.mode='ball';S.ball=true
 return line((S.seller?'You shine':'I twirl')+' in the '+describe()+'! Who will dance with us?',['Frog','Swan','Rabbit','Switch roles'])
}
function guess(a){
 clues.push(a)
 const all=clues.join(' ')
 const pairs=[['frog',/ribbit|croak|green.*jump|jump.*green/],['rabbit',/carrot|long ears|bunny/],['swan',/long neck|white.*bird|bird.*white/],['moon',/crescent|night.*round|round.*night/],['cat',/meow|whisker/],['dog',/bark|woof/],['star',/twinkle|five points/],['butterfly',/colorful wings|caterpillar/]]
 const found=pairs.find(([name,re])=>re.test(all)&&name!==S.mark)
 if(found){S.mark=found[0];return line('Is it a '+S.mark+'?',['Yes','No','Another clue'])}
 if(clues.length===1)return line(pick(['What sound does it make?','Can you tell me one more thing?','What shape is it?']),['It jumps','It says meow','It is round'])
 return null
}
// Recognize play intents before normalizing English. Keep the actual transcript for display.
const nouns=[
 [/토끼|터끼|툭이|rabbit|bunny/,'rabbit'],[/개구리|개그리|frog/,'frog'],[/백조|swan/,'swan'],[/강아지|멍멍|dog/,'dog'],[/고양이|야옹|cat/,'cat'],
 [/공주|princess/,'princess'],[/공룡|dinosaur/,'dinosaur'],[/유니콘|unicorn/,'unicorn'],[/나비|butterfly/,'butterfly'],[/왕관|crown/,'crown'],[/별|star/,'star'],[/꽃|flower/,'flower'],[/달|moon/,'moon'],[/친구|friend/,'friend']]
const palette=[[/분홍|핑크|pink/,'pink'],[/보라|퍼플|purple|라벤더/,'purple'],[/하늘색|파랑|파란|파랗|파라|블루|blue/,'blue'],[/초록|녹색|그린|green/,'green'],[/노랑|노란|노랗|옐로|yellow/,'yellow'],[/빨간|빨강|빨갛|붉은|레드|red/,'red'],[/주황|orange/,'orange'],[/금색|황금|gold/,'gold'],[/검은|검정|까만|black/,'black'],[/하얀|흰색|하양|white/,'white'],[/무지개|rainbow/,'rainbow']]
function clarify(){
 return line(pick(['Could you say that again?','Can you give me a clue?','Could you say it another way?']),choices)
}
function korean(raw){
 const a=raw.toLowerCase().normalize('NFC').replace(/[.,?!~…]/g,' ').replace(/\s+/g,' ').trim()
 const k=a.replace(/\s/g,'')
 const noun=nouns.find(([r])=>r.test(a))?.[1]
 const color=palette.map(([r,c])=>[a.search(r),c]).sort((x,y)=>y[0]-x[0]).find(([n])=>n>=0)?.[1]
 if(/정지|멈춰|그만|쉬자/.test(k))return play('pause')
 if(/다른놀이|다른얘기|자유대화|다른거|하기싫/.test(k))return play('free talk')
 if(/안녕이라고|안녕해|인사해/.test(k))return play('say hello')
 if(/잘자라고|잘자해/.test(k))return play('say good night')
 if(/역할.*바|역할교대/.test(k))return play('switch roles')
 if(/옷가게|드레스가게|가게주인|가게놀이|주인이야|shopkeeper|dressshop|손님/.test(k))return play(/너.*주인|내.*손님/.test(k)?'you are the shopkeeper':'dress shop')
 if(/내가.*(낼|문제|수수)|내차례|맞혀봐|맞춰봐/.test(k))return play('my turn')
 if(/수수께|수수깨|수께끼|퀴즈|문제내|riddle/.test(k))return play('riddle')
 if(/힌트|단서|hint/.test(k))return play('hint')
 if(/정답알려|포기/.test(k))return play('answer')
 if(/무도회|무도에|파티가|ballroom/.test(k))return play('go to the ball')
 if(/그렸|그려봤|그린그림|그림그|그리자|drew|painted/.test(k)){
  S.mode='drawing';S.mark='';S.ball=false;S.subject=noun||(/꼭그렸/.test(k)?'flower':'picture')
  S.paint=color||''
  if(S.subject==='flower'&&!noun)return line('Did you draw a flower?',['Yes','No'])
  return line('You drew a '+(color?color+' ':'')+S.subject+'! '+(color?'Who is it for?':'What color is it?'),color?['My friend','The princess']:['Pink','Purple','Blue'])
 }
 if(/달나라|달라라|달에가|달로가|달까지|우주|moontrip|tothemoon/.test(k)){
  S.mode='trip';S.ball=false;S.place='moon';S.mark='moon';S.dance=noun&&noun!=='moon'?noun:''
  return line(S.dance?'Let’s fly to the moon with the '+S.dance+'! What shall we take?':'To the moon! Who will come?',S.dance?['Carrots','Stars','A rocket']:['Rabbit','Frog','Swan'])
 }
 if(/먹었|먹고싶|먹자|맛있|아이스크림|icecream/.test(k)){
  const item=[[/아이스크림|icecream/,'ice cream'],[/사과/,'an apple'],[/딸기/,'strawberries'],[/케이크/,'cake'],[/피자/,'pizza'],[/당근/,'carrots'],[/과자/,'cookies']].find(([r])=>r.test(k))
  S.mode='snack';S.ball=false;S.mark=''
  return line(item?item[1]+'! How did it taste?':'What did you eat?',['Sweet','Yummy','Ice cream'])
 }
 if(/행복|신나|기뻐|즐거웠|재미있/.test(k))return line('I’m happy for you! What happened?',home)
 if(/슬퍼|속상|눈물|무서워/.test(k))return line('I’m here. Would you like a quiet story?',home)
 if(/안녕|반가워/.test(k))return line('Hello, friend! What shall we play?',home)
 if(/바다|숲|동물원|로켓|화성|성으로/.test(k))return play(/바다/.test(k)?'ocean':/동물원/.test(k)?'zoo':/숲/.test(k)?'forest':/로켓/.test(k)?'rocket':/화성/.test(k)?'mars':'castle')
 if(/너는|넌|네가|니가|youare/.test(k)&&noun)return play('you are a '+noun)
 if(/나는|내가|난/.test(k)&&noun&&/할래|이야|할게/.test(k)&&noun!=='flower')return play('i am a '+noun)
 if(/^(아니|아니야|아냐|싫어|틀렸어|싫어안해)$/.test(k))return play('no')
 if(/^(네|그래|응|맞아|맞았어|좋아|좋아해|맞아요)$/.test(k))return play('yes')
 if(S.mode==='guess'&&/뛰|폴짝|깡충|개굴|동그|귀가길|긴귀|초록|반짝|야옹/.test(k))return play(/개굴/.test(k)?'ribbit':/뛰|폴짝|깡충/.test(k)?'it jumps':/동그/.test(k)?'round':/귀/.test(k)?'long ears':/반짝/.test(k)?'twinkle':/야옹/.test(k)?'meow':'green')
 if(S.mode==='riddle'&&noun)return play(noun)
 if(/좋아하는색|가장좋아|제일좋아/.test(k))return play(color?'my favorite '+color:'my favorite')
 if(/(그려|그렸)/.test(k))return clarify()
 if(/색.*바꿔|다른색/.test(k)&&!color)return play('change color')
 const flower=/꽃|플라워|flower|장미/.test(k)
 const bow=/리본|리번|리버는|ribbon|bow/.test(k)
 const count=k.match(/(하나|한|두|둘|세|셋|네|넷|다섯|여섯|[0-6])(?:송이|개|게|장|가닥)/)?.[1]||k.match(/^(하나|둘|셋|넷|다섯|여섯|[0-6])$/)?.[1]||a.match(/\b(one|two|three|four|five|six)\b/)?.[1]
 const n=({하나:1,한:1,두:2,둘:2,세:3,셋:3,네:4,넷:4,다섯:5,여섯:6})[count]||count
 const off=/빼|없|싫|지워|떼|말고$|안달|no (ribbon|flower|star)/.test(a)
 if(/말고$|싫어/.test(k)&&color&&!flower&&!bow)return play('change color')
 if(S.mode==='trip'&&/당근/.test(k))return play('carrots')
 if(S.mode==='trip'&&noun==='star')return play('stars')
 if(bow&&!color&&!off&&a.length>6&&!/달아|붙여|추가|묶어|좋아|해주세요/.test(k)){awaitingBow=true;return line('What color ribbon?',['Pink','Red','Blue','No ribbon'])}
 if(color||flower||bow||n||/드레스|dress|치마|별/.test(k)){
  const item=bow?'ribbon':flower?'flowers':/별/.test(k)?'stars':''
  const bits=[off?'remove':'',n||'',/더/.test(k)?'more':'',color||'',item]
  if(!color&&!n&&!item)return play('dress')
  return play(bits.join(' ').trim())
 }
 if(noun&&['trip','ball'].includes(S.mode))return play(noun)
 if(/친구/.test(k)&&S.mode==='drawing')return play('my friend')
 if(/달콤|맛나/.test(k))return play('sweet')
 if(/춤|댄스/.test(k))return play('dance')
 if(/뿡|방귀|웃긴/.test(k))return play('silly')
 if(/점프|깡충|뛰어/.test(k))return play('jump')
 if(/새옷|처음부터/.test(k))return play('new dress')
 return clarify()
}
export function play(input){
 if(awaitingBow){awaitingBow=false;const c=palette.find(([r])=>r.test(input.toLowerCase()))?.[1];if(c)return play(c+' ribbon')}
 if(/^[가-힣ㄱ-ㅎㅏ-ㅣ]|[가-힣]/u.test(input))return korean(input)
 if(!/[a-z0-9]/i.test(input))return clarify()
 if(S.mode==='drawing'&&/^(yes|no|my friend|the princess)\W*$/i.test(input)){
  if(/^no/i.test(input)){S.subject='picture';return line('What did you draw?',home)}
  return line(/^yes/i.test(input)?'What color is your flower?':'A lovely gift! Shall we draw another?', ['Pink','Purple','Blue','Dress shop'])
 }
 if(S.mode==='drawing'&&/^(pink|purple|blue|orange|red|yellow|green|gold|rainbow|white|black)\W*$/i.test(input)){
  S.paint=input.toLowerCase().replace(/[^a-z]/g,'')
  return line('A '+S.paint+' '+S.subject+'! Who is it for?',['My friend','The princess','Dress shop'])
 }
 if(S.mode==='trip'&&S.place==='moon'&&/carrot|star|rocket/i.test(input)){
  const gift=/carrot/i.test(input)?'carrots':/rocket/i.test(input)?'a rocket':'stars'
  return line('Let’s take '+gift+' to the moon! Shall we dance?',['Dance','Riddle','Dress shop'])
 }
 if(S.mode==='snack'&&/sweet|yummy|ice cream/.test(input.toLowerCase()))return line('Yum! Shall we share it?',['Yes','No','Dress shop'])
 if(/\b(?:i drew|i painted)\b/i.test(input))return korean('그렸어 '+input)
 if(/\bto the moon\b/i.test(input))return korean('달나라 '+input)

 const a=input.toLowerCase().replace(/[’]/g,"'").replace(/[^a-z0-9' ]/g,' ').trim().replace(/ +/g,' ')
 turn++
 const yes=/^(yes|yeah|yep|sure|ok|okay|please|right|correct)\b/.test(a)
 const no=/^(no|nope|wrong|not really|no thanks)$/.test(a)
 const color=a.match(/\b(pink|purple|blue|green|red|yellow|gold|orange|white|black|rainbow|violet|lavender)\b/g)?.at(-1)
 if(/\b(stop|pause|take a break)\b/.test(a))return {...line('Let’s take a break.',choices),pause:true}
 if(/^(say|please say|your line is|repeat after me|you say) /.test(a)){
  const phrase=a.replace(/^(please say|say|your line is|repeat after me|you say) /,'').split(' ').slice(0,10).join(' ')
  if(!/name|phone|address|school|secret|\d|kill|hate|sex/.test(phrase))return line(phrase.charAt(0).toUpperCase()+phrase.slice(1)+'!',choices)
 }
 if(/favorite|favourite|i like|i love/.test(a)&&color)S.favorite=color
 if(/(what|which|remember).*dress/.test(a)&&!color)return line('Your '+describe()+'!',choices)
 if(/favorite|favourite/.test(a)&&!color&&!/keep|use/.test(a))return line(S.favorite?'Your favorite is '+S.favorite+'!':'Which color is your favorite?',S.favorite?choices:['Pink','Purple','Blue'])
 if(/free talk|change (the )?(subject|topic)|something else|different game|never mind|cancel/.test(a)||(/i don.t want/.test(a)&&!/ribbon|bow|flower|star/.test(a))){
  S.mode='free';S.ball=false;S.mark='';S.role='princess'
  return line(pick(['Your turn to lead. Where shall we go?','Okay! What shall we play?','Let’s start a new story. Who am I?']))
 }
 if(/my turn|i.*(ask|give|tell).*riddle|guess my|you guess/.test(a)){
  S.mode='guess';S.mark='';clues=[];S.ball=false
  return line('You give the clues. I’ll guess!',['It is green','It has long ears','It is round'])
 }
 if(/riddle|next puzzle|another one/.test(a)){
  S.mode='riddle';S.ball=false;S.mark='';q=(q+1)%riddles.length;h=0
  return line(riddles[q][1],[...riddles[q][4],'Hint'])
 }
 if(/\b(keep|use) my favou?rite/.test(a)&&S.favorite)return play(S.favorite)
 if(/new dress|start over/.test(a)){S.color='';S.bow=null;S.flowers=null;S.bowColor=S.flowerColor='';S.stars=false;return play('Dress shop')}
 if(/switch roles|swap roles|change roles|shop ?keeper|dress shop|customer|designer|i sell|my shop|i.m the owner/.test(a)){
  S.seller=/switch|swap|change/.test(a)?!S.seller:/you.*(shop ?keeper|designer)|i.*customer/.test(a)
  S.mode='shop';S.role=S.seller?'shopkeeper':'princess';S.ball=false;S.mark=''
  return order(S.seller?'Welcome! I can sew your '+describe()+'.':'Hello, shopkeeper! I need a '+describe()+' for the ball.')
 }
 const child=a.match(/(?:i am|i'm|i want to be) (?:a |an |the )?(rabbit|frog|cat|dog|dragon|pirate|princess|unicorn|fairy|robot)\b/)
 if(child){S.mode='role';S.role='friend';S.child=child[1];S.ball=false
 return line('Hello, little '+S.child+'! Who should I be?',['You are a rabbit','You are a dragon','You are a princess'])}
 const actor=a.match(/(?:you are|you're|become|pretend to be|be) (?:a |an |the )?(rabbit|frog|cat|dog|dragon|pirate|princess|unicorn|fairy|robot)\b/)
 if(actor){S.role=actor[1];S.mode='role';S.mark='';S.ball=false
  return line('I’m a '+S.role+'! '+pick(['What should I say?','Where shall I go?','What do I do?']),['Say hello','Jump','Dance','Dress shop'])}
 const place=a.match(/\b(space|ocean|forest|dinosaur|beach|rocket|jungle|castle|underwater|mars|zoo)\b/)?.[0]
 if(place){S.mode='trip';S.mark='';S.ball=false;S.place=place==='mars'?'Mars':place
 return line('Let’s go! Our '+S.place+' adventure begins. '+pick(['Who comes with us?','Which friend should we bring?','Who is waiting there?']),['Frog','Swan','Rabbit'])}
 if(S.mode==='trip'&&/frog|swan|rabbit/.test(a)){
  S.dance=a.match(/frog|swan|rabbit/)[0]
  return line('Our '+S.dance+' joins the '+S.place+' adventure! What happens next?',['Dance','Riddle','Dress shop'])
 }
 if(/\b(po(o)?p|fart|banana|pizza|pickle|spaghetti|silly|joke)\b/.test(a)){
  const silly=a.match(/banana|pizza|pickle|spaghetti/)?.[0]
  return line(silly?'A '+silly+' hat! Shall we wear it?':'Oops! My shoes just sneezed!',choices)
 }
 if(S.mode==='riddle'&&!/dress/.test(a)){
  const r=riddles[q]
  if(a.includes(r[0])||/give up|answer/.test(a)){S.mode='solved';S.mark=r[0];return line((a.includes(r[0])?'You found it! ':'It’s ')+ 'A '+r[0]+'! Your turn?',['My turn','Another riddle','Dress shop'])}
  h=Math.min(2,h+1);return line((/hint|clue/.test(a)?'':'Try this clue. ')+r[h+1],[...r[4],h===2?'Answer':'Hint'])
 }
 if(S.mode==='guess'&&!/dress/.test(a)){
  if(yes){S.mark='';S.mode='solved';return line('Your clues helped me! Shall I ask one?',['Riddle','My turn'])}
  if(no||/another clue/.test(a))return line('Tell me a different clue. Can it move?',['It jumps','It can swim','Long ears'])
  return guess(a)
 }
 if(S.mode==='ball'&&/frog|swan|rabbit/.test(a)){
  S.dance=a.match(/frog|swan|rabbit/)[0]
  return line('The '+S.dance+' dances beside the '+describe()+'!',['Spin again','New dress','Switch roles','Riddle'])
 }
 if(/\b(ball|ballroom|spin again)\b/.test(a)&&!a.includes('not'))return finale()
 if(S.mode==='trip'&&/dance/.test(a))return line('Our '+(S.dance||'friend')+' spins! Can you clap along?',home)
 if(S.mode==='role'&&/jump|dance/.test(a))return line('Look! The '+S.role+' can '+(a.includes('jump')?'jump':'dance')+'!',choices)
 if(/change color|different color/.test(a))return line('Which color instead?',['Purple','Pink','Blue','Gold'])
 const number=a.match(/\b(zero|one|two|three|four|five|six|[0-6])\b/g)?.at(-1)
 const flower=/flowers?|roses?|dais(y|ies)|blossoms?/.test(a)
 const bow=/\b(ribbons?|bow|ribon)\b/.test(a)
 const remove=/without|take off|remove|no (more )?(ribbon|bow|flower|star)|don.t want/.test(a)
 if(color||flower||bow||/dress|\bstars?\b/.test(a)||(S.mode==='shop'&&(number||yes||no))){
  S.mode='shop';S.ball=false;S.mark='';S.role=S.seller?'shopkeeper':'princess'
  const bits=[]
  const accent=color&&a.includes(color+' ')&&new RegExp(color+' (?:satin )?(?:ribbons?|bow|flowers?|roses?)').test(a)
  if(accent&&bow)S.bowColor=color
  if(accent&&flower)S.flowerColor=color
  if(color&&!accent){const old=S.color;S.color=color;bits.push(old&&old!==color?'From '+old+' to '+color+'!':color[0].toUpperCase()+color.slice(1)+' it is!')}
  if(flower||number){
   const n=number?(['zero','one','two','three','four','five','six'].indexOf(number)<0?Number(number):['zero','one','two','three','four','five','six'].indexOf(number)):1
   S.flowers=remove&&flower?0:Math.min(6,(a.includes('more')?S.flowers||0:0)+n)
   bits.push(S.flowers?S.flowers+' '+(S.flowerColor?S.flowerColor+' ':'')+'flower'+(S.flowers===1?'':'s')+' sewn on!':'No flowers, then.')
  }
  if(bow){S.bow=!remove;bits.push(S.bow?'A '+(S.bowColor||'satin')+' ribbon!':'Ribbon off.')}
  if(/\bstars?\b/.test(a)){S.stars=!remove;bits.push(S.stars?'Stars on the skirt!':'Stars gone.')}
  if(!bits.length&&(yes||no)){
   if(S.color&&S.flowers!==null&&S.bow===null){S.bow=yes;return order(yes?'A bow it is!':'No bow, then.')}
   if(yes&&S.color&&S.flowers!==null)return finale()
   if(no)return line('Okay. What would you change?',['Change color','No flowers','Free talk'])
  }
  return order(bits.join(' ')||'Let’s sew a dress!')
 }
 if(no){S.mode='free';S.ball=false;S.mark='';return line('Okay. You choose!',home)}
 if(S.mode==='shop'&&S.color&&S.flowers!==null&&S.bow===null&&a.split(' ').length<=3&&!/^(what|why|how|can)/.test(a))return line('Did you mean a ribbon?',['Add a ribbon','No ribbon','Free talk'])
 if(S.mode==='solved'&&yes)return play(S.mark?'My turn':'Riddle')
 return null
}