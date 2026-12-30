'use strict'
const festival=(()=>{
const names=['별빛 초대장','토끼의 케이크 가게','진주의 수수께끼','풍선 구조대','숲속 의상실','우리들의 달빛 공연']
const scripts=[
`A letter floats down! Who found it?|편지를 발견한 동료를 골라 목소리를 흉내 내요.|토끼 rabbit 🐇,아기용 dragon 🐉,고슴도치 hedgehog 🦔
Our @00 smells something sweet.|부모님 배역을 고르고 그 냄새가 뭔지 맞혀 달라고 해요.|우체부 messenger 💌,요리사 cook 🧑‍🍳
The @01 needs a secret knock.|그림에 뜬 순서대로 누르고 부모님은 눈을 감고 따라 두드려요.|달 moon 🌙,별 star ⭐,꽃 flower 🌸|seq
The gate opens. A blank invitation!|그림 위에 손가락으로 초대장 테두리를 그려요. 어떤 잉크를 쓸까요?|금빛 gold ✨,보라 purple 💜,하늘 blue 🩵|draw
A @03 letter needs a seal.|초대장에 붙일 문장을 골라요. 그 모양을 몸으로 만들어 볼까요?|하트 heart 💗,나비 butterfly 🦋,조개 shell 🐚
Hide the @04 from the wind!|그림 한 곳을 눌러 숨겨요. 부모님은 따뜻해·차가워 힌트로 찾아요.|숨겼어 hidden,찾았어 found|hide
Who can read upside down?|고개를 기울이고 초대 문장을 거꾸로 말해 봐요. 부모님이 해독해요.|와주세요 Come along,춤추자 Let's dance
The last word flew away!|부모님이 읽다가 마지막 단어를 빼면 이어 말해요. Moonlight…|축제 festival 🎡,파티 party 🎉,소풍 picnic 🧺
Our @07 starts at sunset.|해가 지기 전 모일 장소를 골라 가는 길을 설명해요.|정원 garden 🌷,탑 tower 🏰
The @08 is dark. I see tiny lights.|점처럼 빛나는 곳을 그림에서 찾아 짚고 몇 개 보이는지 말해요.|두개 two,세개 three,더많아 more
Let's send our @00 ahead.|동료에게 암호를 가르쳐요. 부모님은 속삭이고 아이는 크게 따라 해요.|반짝 Shine bright,활짝 Open wide
A little bell rings in the bakery!|가게에 누가 있을지 서로 다르게 상상한 뒤 문을 열어요.|살금살금 tiptoe,깡충 hop
What if the letter could talk?|초대장 입장에서 접힐 때 느낌을 말해요.|간지러워 ticklish,포근해 cozy
The envelope is a boat now!|손을 배처럼 모으고 바람 소리로 밀어 봐요.|산들 breeze,돌풍 gust
Our paper boat lands by the oven.|배에서 내리는 승객을 손가락 인형으로 연기해요.|생쥐 mouse 🐭,요정 fairy 🧚`,
`Welcome, @00! The bakery is busy.|아이는 가게 주인이나 손님, 부모님은 반대 역할이에요.|주인 baker 🧑‍🍳,손님 guest 👒
A spoon is missing!|그림에서 반죽을 젓는 도구를 찾아요. 숟가락 대신 뭐가 보이나요?|거품기 whisk,빗 comb,포크 fork|quiz0
The batter goes round and round.|그림에서 그릇을 따라 빙글빙글 저어 보고 방향을 정해요.|왼쪽 left,오른쪽 right|draw
I hear a sneeze! Who popped up?|귀가 긴 친구를 찾아요. 부모님은 재채기 소리를 내요.|고양이 cat,토끼 rabbit,강아지 dog|quiz1
Our bunny wants a special cake.|손님이 주문하고 주인이 주문을 영어로 되풀이해요.|딸기 strawberry 🍓,장미 rose 🌹
A @14 cake! How many on top?|손가락으로 개수를 보여 주고 고른 만큼 케이크에 올려요.|한개 one,두개 two,세개 three|count
We need @15. Remember the recipe!|주방장이 보여 준 재료 순서로 담아요. 끝나면 눈 감고 읊어요.|우유 milk 🥛,달걀 egg 🥚,꿀 honey 🍯|seq
Oh! The oven is singing.|타이머를 몸으로 연기해요. 부모님이 멈추면 얼음!|딩동 ding dong,뻐꾹 cuckoo
The cake leans to one side!|기울어진 케이크를 어떻게 고칠지 시범을 보여요.|나눠 cut 🔪,받쳐 support 🧱
It worked! Draw a path for the icing.|그림에 크림으로 물결이나 점 무늬를 그린 뒤 맛을 붙여요.|레몬 lemon 🍋,초코 chocolate 🍫|draw
Who gets the first slice of @14 cake?|받을 친구를 고르고 왜 먼저 주고 싶은지 말해요.|동료 friend,공주 princess,부모님 parent
A crumb falls into the sea!|바닷속 친구가 먹을 수 있게 어떻게 보낼까요?|병 bottle 🍾,잎사귀 leaf 🍃
Let's trade jobs. I'm very hungry!|역할을 바꾸고 말도 안 되는 메뉴를 주문해요.|구름빵 cloud bread,달수프 moon soup
How much for the @1c?|손가락 동전으로 계산해요. 다섯 개를 내면 거스름돈은?|두닢 two,네닢 four
No pockets! Where can I keep my change?|그림에 동전을 숨기고 상대가 찾아요.|동전 coin 🪙|hide`,
`A @1b brings a gift to the palace.|잠수하며 코를 잡고 물속 목소리를 내요. 누구를 만날까요?|문어 octopus 🐙,인어 mermaid 🧜‍♀️
Eight arms, no shoes. Who am I?|팔이 여덟인 친구를 찾아요. 부모님과 팔을 합치면 몇 개죠?|고래 whale,문어 octopus,게 crab|quiz1
Round and bright, asleep in a shell.|조개 안에서 자는 둥근 보물은 뭘까요?|진주 pearl ⚪,별 star,산호 coral|quiz0
The pearl only hears echoes.|소리 순서를 따라 눌러요. 부모님은 한 박자 늦게 메아리가 돼요.|방울 bell 🔔,북 drum 🥁,물방울 drop 💧|seq
It woke up! Pick a wish.|소원이 이뤄지면 누가 기뻐할지 말해요.|별지도 star map 🗺️,음악 music 🎵
A little light swims out.|빛의 길을 그림에 그려요. 부모님은 손가락을 따라 소리를 내요.|높게 high,낮게 low|draw
Your turn! Make a mystery.|부모님 눈을 가리고 정답을 고른 뒤 특징을 두 개 말해요.|고래 whale 🐋,해파리 jellyfish 🪼,게 crab 🦀|secret
Did they guess it?|맞히면 동작으로 축하하고, 아니면 생김새를 한 가지 더 알려 줘요.|맞았어 yes,더줄래 hint
The current is getting stronger!|둘이 손잡고 파도처럼 움직여요. 피할 곳은 어디일까요?|동굴 cave,산호 coral
Inside the @28, I hear our song.|새 악보를 차례대로 연주해 물살을 잠재워요.|쉿 hush 🤫,짝 clap 👏,톡 tap 👆|seq
The sea gives us a tiny gift.|선물을 받고 감사 인사를 역할 목소리로 말해요.|진주 pearl ⚪,소라 conch 🐚
A red shadow crosses the water.|수면 위 빨간 그림자를 흉내 내고 출발해요.|헤엄 swim,점프 jump
Can you fool the octopus?|진짜 단서 둘과 가짜 하나를 내고 부모님이 가짜를 찾아요.|속였어 fooled,들켰어 caught
A bubble holds a sound.|그림에 거품을 숨겨요. 찾으면 소리를 터뜨려요.|거품 bubble 🫧|hide
Who can sing without words?|말 없이 한 소절 부르고 상대가 노래를 맞혀요.|콧노래 hum,휘파람 whistle`,
`Our @2a shines. Look up!|하늘에서 움직이는 물건을 찾아 색을 말해요.|파랑 blue,노랑 yellow,빨강 red|quiz2
The balloon slips away!|아이와 부모님이 각각 구조대장과 용을 맡아요. 내 역할은?|대장 captain,아기용 dragon
Which way is the wind blowing?|부모님 손이 바람이에요. 바람이 가리키는 쪽으로 몸을 기울여요.|왼쪽 left,오른쪽 right
Turn @32! Now send the flight code.|암호대로 조종해요. 손으로도 방향을 표시해요.|위 up ⬆️,아래 down ⬇️,앞으로 forward ➡️|seq
Two paths open in the sky.|각 길로 가면 무슨 일이 생길지 상상한 뒤 정해요.|구름 cloud ☁️,무지개 rainbow 🌈
Draw a safe flight path.|용에서 풍선까지 길을 그려요. 손을 떼지 않고 돌아올 수 있을까요?|곡선 curve,지그재그 zigzag|draw
The string is just out of reach.|몸을 쭉 뻗어 봐요. 무엇을 이어 길게 만들까요?|목도리 scarf 🧣,리본 ribbon 🎀
Hold my @36! The wind is back.|부모님이 돌풍이 돼요. 한 발로 서서 균형을 잡아요.|버텨 hold on,숙여 duck
Someone below needs help too.|친구에게 어디서 기다릴지 말해요. 아이가 지시하고 어른이 따라요.|저기 there,여기 here
One last signal before we land!|이번에는 소리 없이 표정으로 신호를 따라 해요.|웃어 smile 😊,놀라 gasp 😮,윙크 wink 😉|seq
What a landing! Who helped us?|그 친구에게 줄 용기 훈장을 그림에 그려요.|별 star ⭐,하트 heart ❤️|draw
A trail of ribbon leads into the woods.|부모님이 나뭇가지가 돼요. 지나갈 방법을 몸으로 보여 줘요.|기어 crawl,날아 fly
What if balloons grew on trees?|어떤 열매가 열릴지 그림에 달고 수확하는 흉내를 내요.|사과 apple 🍎,체리 cherry 🍒|hide
Our dragon has the hiccups!|딸꾹질에 맞춰 통통 뛰다 멈춰요. 치료법도 만들어 봐요.|물 water,웃음 laughter
A cloud writes a secret sign.|그림에 기호를 그려요. 부모님은 뜻을 지어내요.|경고 warning,환영 welcome|draw`,
`The @36 caught on a branch.|그림의 끈을 손가락으로 따라가요. 누구의 흔적일까요?|재봉사 tailor,탐정 detective|draw
Little spikes and a tiny nose!|가시 많은 작은 손님은 누구일까요?|고슴도치 hedgehog 🦔,곰 bear,여우 fox|quiz0
Let's untangle the knots.|매듭을 암호 순서로 풀어요. 서로 손가락을 얽었다가 풀어요.|당겨 pull 🧵,돌려 turn 🌀,밀어 push 🫸|seq
You're free! Time for a fitting.|손뼘으로 상대의 어깨를 재고 옷 길이를 정해요.|짧게 short,길게 long
A @43 cape needs a little magic.|디자이너가 되어 장식 두 가지의 장점을 설명하고 골라요.|나비리본 bow 🎀,꽃관 crown 🌼
Pick a color for the @44.|같은 색을 주변에서 찾아 손으로 짚어 봐요.|분홍 pink 🩷,보라 purple 💜,파랑 blue 💙
Our @45 silk is ready.|손가락으로 천에 무늬를 그려요. 부모님은 같은 무늬를 허공에 따라 그려요.|줄무늬 stripes,물방울 dots,꽃무늬 flowers|draw
Where should the jewels go?|그림을 여러 번 눌러 보석을 달아요. 마지막에 개수를 세어 봐요.|진주 pearl ⚪,보석 gem 💎,별 star ⭐|stamp
How many matching buttons?|손님이 손가락으로 주문하면 디자이너가 맞춰요.|한개 one,두개 two,세개 three|count
The last button rolled away!|단추를 그림에 숨겨요. 부모님에게 위치 단서를 줘요.|단추 button 🔘|hide
A mirror! Show me your best pose.|부모님이 거울처럼 따라 해요. 깜짝 표정도 지어 봐요.|우아하게 graceful,웃기게 funny
The invitation says @08. Let's go!|처음 모이기로 한 장소로 가요. 문을 두드릴 암호를 기억하나요?|반짝 Shine bright,활짝 Open wide
A moth wants a costume too.|작은 손님에게 옷 대신 무엇을 입힐까요?|꽃잎 petal,깃털 feather
Walk like a @4c in the wind.|바람이 세질 때와 약해질 때를 다르게 걸어요.|살랑 sway,빙글 spin
Design your own shop sign.|간판을 그려요. 손님을 부를 광고 노래도 지어 봐요.|노래 sing,랩 rap|draw`,
`Welcome to the @08! Our @00 is waiting.|초대장을 확인해요. 첫 장에서 고른 문장은 무엇이었죠?|하트 heart 💗,나비 butterfly 🦋,조개 shell 🐚|recall
Our @04 seal opens the ballroom!|오늘 공연의 주인공을 정해요. 부모님은 무대 감독이에요.|내가 me,동료 friend,공주 princess
The curtain rises on a @14 cake.|케이크 가게 장면을 짧은 무언극으로 보여 줘요. 관객은 무슨 맛인지 맞혀요.|맛있어 yummy,새콤해 sour
Our sea wish was @24.|바다 장면의 효과음을 정해요. 부모님과 번갈아 연주해요.|파도 waves 🌊,종 bells 🔔
The sky turns dark. We need the @36!|풍선 구조 장면을 느린 동작으로 재연해요. 누가 먼저 잡을까요?|용 dragon 🐉,친구 friend,둘이 together
The @45 @44 sparkles on stage.|의상실에서 만든 장식을 보여 주며 무대 중앙으로 걸어요.|빙글 spin,인사 bow
Now conduct the orchestra!|손짓으로 연주 순서를 지휘해요. 부모님은 악기가 돼요.|피아노 piano 🎹,바이올린 violin 🎻,북 drum 🥁|seq
A surprise guest hides backstage.|관객 몰래 손님을 고른 뒤 대사만 들려주고 맞혀 보라고 해요.|개구리 frog 🐸,백조 swan 🦢,토끼 rabbit 🐇|secret
Our @57 takes a deep breath.|손님의 첫 대사를 정해요. 내 대사로 직접 써도 좋아요.|환영 Welcome everyone,같이해 Join us
The clock strikes twelve!|모두 헤어지기 전에 마법 한 가지를 남길 수 있어요.|불꽃 fireworks 🎆,별비 stars 🌠,꽃비 petals 🌸
Paint the night with @59!|그림을 톡톡 눌러 밤하늘을 수놓고 서로에게 소원을 빌어 줘요.|한번 once,앙코르 encore|stamp
Our @00 brings @14 cake under the @59.|오늘 모험에 제목을 붙여요. 마지막 인사를 함께 해요.|잘자 Good night,또만나 See you soon
Encore! Who tells the story backwards?|마지막 장면부터 거꾸로 말하고 상대가 그 전 장면을 이어 가요.|아이 child,어른 grownup
What did the @57 forget?|숨긴 물건을 찾아 주고 작별 편지를 말로 지어요.|편지 letter 💌,선물 gift 🎁|hide
The sun is rising over our @08.|다음 축제를 상상하고 포스터를 그려요.|겨울 winter,봄 spring|draw`
].map(s=>s.split('\n').map(row=>{
 const [line,guide,list,type='']=row.split('|')
 return {line,guide,type,opts:list.split(',').map(o=>{const [ko,...a]=o.split(' '),icon=/[^a-z']$/i.test(a.at(-1))?a.pop():'';return {ko,en:a.join(' '),icon}})}
}))
const key='moon-fest-1',ink=$('ink'),pen=ink.getContext('2d')
let saved=true,state=[0,0,[]],step,seq=[],progress=0,mode='',spot,down=false,role='',answer='',turn=0
try{
 const [c,n,a,done]=JSON.parse(localStorage.getItem(key)||'[0,0,[]]')
 if(Number.isInteger(c)&&Number.isInteger(n)&&scripts[c]?.[n]&&Array.isArray(a)&&a.length<=90&&a.every(v=>v===null||Number.isInteger(v)&&v>=0&&v<3))state=[c,n,a,Number(done===1)]
}catch{}
const choice=(i,j)=>scripts[i][j].opts[state[2][i*15+j]]||scripts[i][j].opts[0]
const fill=s=>s.replace(/@(\d)([a-f0-9])/g,(_,i,j)=>choice(+i,parseInt(j,16)).en).replace('was star map','was a star map')
function save(){
 try{localStorage.setItem(key,JSON.stringify(state))}catch{saved=false}
 home()
}
function home(){
 $('launch').textContent=state[0]||state[1]||state[2].length?'☾ 달빛 축제 이어하기 · '+(state[0]+1)+'장':'☾ 달빛 축제 대모험　시작 ›'
}
function button(label,fn,en){
 const b=document.createElement('button');b.textContent=label;b.onclick=fn
 if(en){const s=document.createElement('small');s.textContent=en;b.append(s)}
 return b
}
$('chapters').onclick=()=>{$('chap').hidden=!$('chap').hidden}
$('chap').replaceChildren(...names.map((x,i)=>button((i+1)+' · '+x,()=>start(i))),button('새 축제 시작',()=>{state=[0,0,[]];start(0)}))
$('launch').onclick=()=>start(...state)
home()
function start(c,n=0,a,done){
 interrupt();$('chap').hidden=true;view('book')
 document.body.classList.add('fair')
 active={fair:true};role='';answer='';go(c,n,'',done)
}
function go(c,n,response="",done=0){
 state[3]=done||0
 state[0]=c;state[1]=n;save()
 step=scripts[c][n];progress=0;spot=null;down=false;mode='';ink.width=450
 const branch=state[2][c*15+4]===1?1:0
 const i=c===0?[1,1,3,3,0,0,2,2,3,3,0,0,1,1,0][n]:c===5?[3,0,0,1,2,3,1,3,0,2,3,0,1,2,3][n]:c-1
 const page=c===0?0:c===5?4+Number(state[2][(i+1)*15+4]===1):n<3?0:n<5?1:n<10?2+branch:4+branch
 Object.assign(active,{i,page,title:['rabbit birthday','octopus wish','dragon balloon chase','forest fashion'][i]})
 illustrate(active)
 seq=Array.from({length:c<2?3:4},()=>Math.floor(Math.random()*3))
 if(seq.every(x=>x===seq[0]))seq[1]=(seq[0]+1)%3
 if(done){mode='finish';return render(c===5?fill('Our @00 dances in a @45 cape!'):'Ready for more?')}
 render(response?response+" "+fill(step.line):null)
}
function speak(line){
 if(worker?.busy||worker&&!prepared)halt()
 cycle++;closeInput();quiet()
 $('line').textContent=utter=line;buttons();play(voiceRun)
}
function pairs(){
 const sets=['🌙 ⭐ ✉️ 🕯️ 🏰 🪶','🍓 🍰 🥛 🥚 🍯 🌹','🐙 🐠 🐚 🐋 🪼 🦀','🐉 🎈 🌈 ☁️ 🐻 🪁','🦔 🪡 🎀 🦋 🧵 🌼','🎻 🎺 🥁 🎹 🎤 🪕']
 const words=['moon star letter candle castle feather','berry cake milk egg honey rose','octopus fish shell whale jellyfish crab','dragon balloon rainbow cloud bear kite','hedgehog needle ribbon butterfly thread flower','violin trumpet drum piano microphone banjo']
 const icons=sets[state[0]].split(' '),deck=Array.from({length:12},(_,i)=>i%6)
 for(let i=11;i;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]]}
 mode='pairs';let open=[],score=0
 $('guide').textContent='가족이 한 장씩 뒤집어요. 같은 그림 두 장을 찾으면 영어로 함께 외쳐요!'
 $('acts').classList.add('pairs')
 $('acts').replaceChildren(...deck.map((v,i)=>{
  const b=button(String(i+1),()=>{
   if(open.length===2){for(const card of open)card.textContent=card.dataset.n;open=[]}
   if(open.includes(b))return
   b.textContent=icons[v]
   const match=open[0]?.textContent===icons[v]
   open.push(b)
   if(match){for(const card of open)card.disabled=true;open=[];score++}
   $('guide').textContent=score+' / 6 쌍 · '+(score===6?'다 찾았어요! 가장 좋아하는 그림으로 문장을 만들어요.':'같은 그림을 찾아요. 다른 짝은 다음 카드를 누르면 다시 닫혀요.')
   speak((score===6?'All six pairs! ':match?'A pair! ':'')+words[state[0]].split(' ')[v]+'!')
  });b.dataset.n=i+1;return b
 }),button('돌아가기',()=>{mode='finish';render('Our treasures are safe!')}))
 speak('Find the matching pictures!')
}
function garland(){
 const icons=[choice(0,0).icon,choice(0,4).icon,...Array(1+(state[2][20]||0)).fill(choice(1,4).icon),choice(2,10).icon,choice(3,6).icon,choice(4,4).icon,choice(5,9).icon]
 ink.hidden=false;ink.width=450;ink.classList.add('award')
 pen.strokeStyle=['#fe88bd','#cb97ff','#82d5ff'][state[2][65]||0];pen.lineWidth=6
 pen.beginPath()
 const points=icons.map((x,i)=>[30+i*390/(icons.length-1),40+54*Math.sin(i*Math.PI/(icons.length-1))])
 for(const p of points)pen.lineTo(...p)
 pen.stroke();pen.font='35px serif';pen.textAlign='center'
 points.forEach(([x,y],i)=>{pen.fillStyle='#fffaed';pen.beginPath();pen.arc(x,y,22,0,7);pen.fill();pen.fillText(icons[i],x,y+12)})
}
function render(custom){
 $('acts').classList.remove('pairs');ink.classList.remove('award')
 const [c,n,a]=state,{line,guide,opts,type}=step
 const bonus=n>=12,finish=mode==='finish',draw=['draw','hide','stamp'].includes(type)&&!mode
 $('part').textContent=(c+1)+'/6 · '+names[c]+'　'+(finish?'완료':bonus?'더 놀기 '+(n-11)+'/3':(n+1)+'/12')+(role?' · '+role:'')
 $('guide').textContent=(finish?(c===5?'공연이 끝났어요! 추억을 돌아보거나 다른 길로 떠나요.':'다음 장으로 떠나거나 세 가지 놀이를 더 해요.'):guide)+(saved?'':'\n이 탭에서만 이어 할 수 있어요.')
 $('next').textContent='쉬고 나가기';$('back').textContent='한 걸음 뒤로'
 $('role').textContent='부모님 배역';$('odd').textContent='나만의 규칙';$('extras').hidden=finish;$('composer').hidden=true
 ink.hidden=!draw;down=false
 $('craft').hidden=!draw
 if(draw)$('craft').replaceChildren(button('지우기',()=>{ink.width=450;spot=null}),...(['draw','stamp'].includes(type)?['🟡','🟣','🔵'].map((x,i)=>button(x,()=>{ink.dataset.color=i})):[]))
 const tray=[[0,0],[0,4],[1,4],[2,10],[3,6],[4,4],[5,9]].filter(([i,j])=>a[i*15+j]!=null&&(i<c||i===c&&j<n||finish&&i===c)).map(([i,j])=>choice(i,j).icon)
 $('magic').textContent=tray.join('')
 let list=opts.map(({ko,en,icon},i)=>button(icon+' '+ko,()=>pick(i),en))
 if(type==='seq'&&!mode)$('guide').textContent+='\n'+seq.map((v,i)=>i<progress?'✓':opts[v].icon).join('　')
 if(c===1&&n===6)$('magic').textContent=choice(1,4).icon.repeat(1+(a[20]||0))
 if(c===5&&n===0&&a[4]==null)$('guide').textContent='초대장에 하트가 있어요. 같은 모양을 찾아요.'
 if(mode==='guess'){
  $('guide').textContent='단서를 말한 뒤 부모님에게 화면을 보여 주세요. 정답을 골라요.'
  list=opts.map(({ko,en},i)=>button(ko,()=>pick(i),en))
 }
 if(mode==='seek'){
  $('guide').textContent='부모님 차례! 그림을 눌러 숨긴 곳을 찾아요.'
  ink.hidden=false;list=[button('위치 공개',reveal)]
 }
 if(mode==='role')list=['Narrator','Pirate','Fairy','Giant'].map((x,i)=>button(['해설자','해적','요정','거인'][i],()=>{role=x;mode='';render('You are the '+x+'! '+fill(line))},x))
 if(finish){
  list=[button(c===5?'공연 다시 하기':'다음 장 ›',()=>go(Math.min(c+1,5),0))]
  if(c===5){garland();$('magic').textContent=''}
  if(!bonus)list.push(button('세 가지 더 놀기',()=>go(c,12)))
  list.push(button('다른 길 선택',()=>go(c,c===0?0:c===5?9:4)),button('그림 짝 맞추기',pairs),button('장 선택',()=>{exit();$('chap').hidden=false}))
 }
 $('acts').replaceChildren(...list)
 speak(custom||fill(line))
}
function pick(i){
 const [c,n,a]=state,{type,opts}=step,o=opts[i]
 if(!o)return
 if(type==='hide'&&!spot&&!mode){$('guide').textContent='그림에서 숨길 곳을 먼저 누른 뒤 버튼을 눌러요.';return speak('Tap a hiding place!')}
 if(type.startsWith('quiz')||type==='recall'){
  const correct=type==='recall'?a[4]||0:+type.slice(-1)
  if(i!==correct)return speak('Look for '+opts[correct].en+'. Try again!')
 }
 if(type==='seq'){
  if(seq[progress]!==i)return speak('Next comes '+opts[seq[progress]].en+'!')
  if(++progress<seq.length)return render(o.en+'!')
 }
 if(type==='secret'){
  if(mode!=='guess'){answer=i;mode='guess';$('echo').textContent='';return render('Give two clues. Keep it secret!')}
  if(i!==answer)return speak('One more clue, please!')
  mode=''
 }
 if(type==='hide'&&spot&&!mode){mode='seek';ink.width=450;return render('Can you find it?')}
 a[c*15+n]=i
 const response=type==='seq'?'We did it!':type==='secret'?'Yes, a '+o.en+'!':type==='count'?o.en+'!':o.en[0].toUpperCase()+o.en.slice(1)+'!'
 if(n===11||n===14){
  mode='finish';state[3]=1;save()
  return render(response+' '+fill(c===5?(n===14?'See you in @5e, little @57! Keep our @2a safe.':[
   'Our @00 dances in a @45 cape. Fireworks light up the @08!',
   'A star lands on our @00. The @36 becomes a silver bridge!',
   'Petals turn our @14 cake into a garden. Our @00 falls asleep.'
  ][a[84]||0]):['Follow our @00 to the bakery!','Save some @14 cake for the octopus.','Our @2a points to the sky.','Take the @36 to the forest.','Wear your @45 @44 to the ball.'][c]))
 }
 go(c,n+1,response)
}
function reveal(){
 if(!spot)return
 pen.font='42px serif';pen.fillText('⭐',spot[0]-20,spot[1]+15)
 mode='found';$('acts').replaceChildren(button('찾았다!',()=>pick(0)));speak('There it is!')
}
function xy(e){
 const b=ink.getBoundingClientRect();return [(e.clientX-b.left)*450/b.width,(e.clientY-b.top)*560/b.height]
}
ink.onpointerdown=e=>{
 const [x,y]=xy(e)
 if(mode==='seek')return Math.hypot(x-spot[0],y-spot[1])<55?reveal():speak(Math.hypot(x-spot[0],y-spot[1])<130?'Warm!':'Cold!')
 if(mode)return
 ink.setPointerCapture(e.pointerId);down=true
 pen.strokeStyle=['#ffda57','#ac58ff','#239aea'][ink.dataset.color||0];pen.lineWidth=7;pen.lineCap='round'
 if(step.type==='hide'){spot=[x,y];ink.width=450}
 if(step.type==='draw'){pen.beginPath();pen.moveTo(x,y)}
 else{pen.font='36px serif';pen.fillText(step.type==='hide'?'⭐':state[0]===5?choice(5,9).icon:['💛','💜','💙'][ink.dataset.color||0],x-17,y+15)}
}
ink.onpointermove=e=>{if(down&&step.type==='draw'){pen.lineTo(...xy(e));pen.stroke()}}
ink.onlostpointercapture=()=>down=false
function exit(){
 interrupt();library()
}
function clean(){
 $('acts').classList.remove('pairs');ink.classList.remove('award')
 document.body.classList.remove('fair');ink.hidden=true;ink.width=450;$('craft').hidden=true
 $('next').textContent='다음 이야기 ›';$('back').textContent='그림 고르기';$('role').textContent='배역 정하기';$('odd').textContent='엉뚱하게!'
}
function voice(text){
 const t=text.toLowerCase().replace(/[^a-z가-힣0-9]/g,'')
 if(/그만|정지|stop/.test(t))return halt()
 if(/쉬자|쉬기|pause/.test(t))return exit()
 if(/다시듣|repeat/.test(t))return speak(utter)
 if(mode==='pairs')return speak('Tap two cards!')
 if(mode==='finish'&&/다음|next/.test(t))return $('acts').firstChild.click()
 const list=[...$('acts').children]
 const idx=['첫번째','두번째','세번째','네번째'].findIndex(x=>t.includes(x))
 if(mode==='seek'&&/찾|show/.test(t))return reveal()
 const hit=list.find(b=>[b.firstChild.textContent,b.querySelector('small')?.textContent||''].some(s=>{
 const key=s.toLowerCase().replace(/[^a-z가-힣0-9]/g,'');return key&&t.includes(key)
 }))||list[idx]||(list.length===1&&/다음|계속|next|go/.test(t)?list[0]:null)
 if(hit)return hit.click()
 if(/^say /i.test(text))return speak(text.slice(4).replace(/[^A-Za-z !?,.]/g,'').slice(0,62)||'Your turn!')
 speak('Try '+(list[0].querySelector('small')?.textContent||'a button')+', or tap your choice.')
}
function trap(id,fn){
 $(id).addEventListener('click',e=>{if(active?.fair){e.stopImmediatePropagation();fn()}},true)
}
trap('page',()=>speak(fill(step.line)))
trap('back',()=>go(state[0],Math.max(0,state[1]-1)))
trap('next',exit)
trap('role',()=>{if(mode!=='role'&&mode)return;mode=mode==='role'?'':'role';render('Who will play the grown-up part?')})
trap('talk',()=>{const t=$('words').value.trim();$('words').value='';$('composer').hidden=true;speak(/^[a-z ,!?.’'-]{1,62}$/i.test(t)?t:'Try a short English line.')})
trap('odd',()=>{if(mode)return;const [en,ko]=[['Whisper like a mouse!','쥐처럼 속삭여요'],['Speak like a robot!','로봇처럼 끊어 말해요'],['Switch roles!','서로 역할을 바꿔요'],['Use only your hands!','손으로만 표현해요'],['Make it rhyme!','끝소리를 맞춰요']][turn++%5];$('guide').textContent=step.guide+' · '+ko;speak(en)})
return {voice,clean}
})()
