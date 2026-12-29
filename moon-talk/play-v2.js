// Session state belongs to this worker. Ending the game terminates it.
export const scene={mode:'home',color:'',flowers:null,bow:null,bowColor:'',flowerColor:'',stars:false,role:'princess',seller:false,ball:false,dance:'',favorite:'',animal:'',mark:''}
const S=scene
const riddles=[
 ['frog','I can jump. I live near water.','I am green and say ribbit.','I sit on the princess’s hand.',['Duck','Frog','Rabbit']],
 ['moon','I change my shape in the sky.','At night I can look like a banana.','Look above the palace.',['Cloud','Star','Moon']],
 ['swan','I wear feathers and glide on water.','My long neck curves like an S.','I am the white bird in the pond.',['Swan','Frog','Fish']],
 ['crown','I sparkle, but I am not a star.','I have gold points and a pink heart.','You wear me on your head.',['Ring','Crown','Flower']]
]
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
export function play(input){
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