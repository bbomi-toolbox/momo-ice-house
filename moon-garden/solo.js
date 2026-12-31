'use strict'
;(()=>{
const root=$('island'),board=$('tiles'),scene=$('vista'),g=scene.getContext('2d'),host=$('cameo'),parent=host.parentNode
const chapters=[
 ['초대장을 보내요','🐇','💌 🌙 🦋 🌹 👑 🎁 🕯️ 🗝️ ⭐ 💜 🪶 🐦','별빛 편지','봉투','정원','Come with me!','달빛 축제에 친구들을 초대하자.'],
 ['토끼 빵집','🐰','🍓 🫐 🍒 🍋 🥝 🍎 🍇 🍑 🍊 🍌 🥥 🍐','생일 케이크','과일','빵집','Yummy!','토끼가 맛있는 생일 케이크를 부탁했어.'],
 ['바닷속 음악회','🐙','🐚 🪸 🐠 🐡 🐬 🦀 🐳 🪼 🦞 🐢 🦑 🐟','소원 진주','조개','바닷속','Make a wish!','문어와 함께 바다 음악회를 열자.'],
 ['풍선 구조대','🐲','🎈 ☁️ 🌈 🪁 🚀 🌞 ⚡ 🪂 🌧️ 🛸 🌟 🌍','하늘 풍선','풍선','구름길','Up we go!','용이 놓친 풍선을 찾으러 날아가자.'],
 ['숲속 의상실','🦔','🎀 🌼 🌺 🍀 💎 💍 🌷 🪻 🍁 🌸 🌻 🌿','무도회 드레스','리본','의상실','So pretty!','고슴도치와 무도회 옷을 만들자.'],
 ['달빛 무도회','🦢','🎻 🎺 🎹 🎷 🥁 🪇 🪕 🎸 🪈 🔔 🎤 🎶','축제 무대','악기','무도회','Let’s dance!','우리가 만든 보물로 무도회를 열자.']
]
const games={
 seek:'위에 보이는 그림을 아래에서 찾아 줘.',
 trail:'발자국을 따라 친구를 집까지 데려가 줘.',
 build:'주문한 그림을 왼쪽부터 하나씩 담아 줘.',
 pairs:'카드를 뒤집어 같은 그림 두 장을 찾아 줘.',
 song:'반짝이는 순서를 보고 같은 소리를 들려줘.',
 design:'마음에 드는 장식을 고르고, 큰 그림에 붙여 줘.',
 different:'짝이 없는 그림 하나를 찾아 줘.',
 puzzle:'작은 그림을 보고, 자리를 바꿀 두 조각을 눌러 줘.',
 repeat:'그림이 번갈아 나와. 물음표 자리를 채워 줘.',
 sort:'맨 앞 그림이 들어갈 바구니를 골라 줘.',
 mirror:'위쪽 무늬를 보고 아래 칸을 눌러 똑같이 만들어 줘.',
 duet:'친구가 들려준 소리를 거꾸로 들려줘.',
 free:'직접 노래를 만들어 줘. 내가 연주해 볼게.',
 show:'누가 나올까? 배우와 동작과 대사를 골라 줘.',
 catch:'맨 위 그림과 똑같은 것만 모두 모아 줘.',
 path:'화살표를 따라 한 칸씩 움직여 보자.',
 stitch:'위의 그림을 보고 같은 색 실을 골라서 아래 칸을 채워 줘.',
 prize:'선물을 꾸며 줘. 축제에 가져갈 거야.'
}
const plan=[...Object.keys(games).slice(0,-1),'special','prize'],len=plan.length,total=len*6,key='moon-garden:v1:pond-solo-1'
const all=n=>Array.from({length:n},(_,i)=>i),pick=a=>a[Math.floor(Math.random()*a.length)],deck=n=>shuffle(all(n)),icons='🟣 🟡 🔵 🟢'.split(' ')
let idleHint, pos=0,keeps=[],ch,k,animal,pool,mode,face,line,parts=[],beat=0,done=false,paused=false,muted=false,hint,serial=0,words,clock,fx,art=[],stamp='',chosen=[],tune=[],replay,goal=1,points=0
try{const [p,a]=JSON.parse(localStorage.getItem(key));if(Number.isInteger(p)&&p>=0&&p<=total&&a.length<=6&&a.every(n=>Number.isInteger(n)&&n>=0&&n<12)){pos=p;keeps=a}}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify([pos,keeps]))}catch{}}
function hush(){
 serial++;clearTimeout(clock)
 if(words){words.onstart=words.onboundary=words.onend=words.onerror=null;words=null}
 try{s?.cancel()}catch{}
 princess.close()
}
function say(text,en=false,then,attempt=0){
 hush()
 const tag=serial
 function finish(){if(tag!==serial)return;hush();then?.()}
 try{
 const v=!muted&&s?.getVoices().find(x=>x.localService===true&&x.lang.toLowerCase().startsWith(en?'en':'ko'))
 if(!v&&!muted&&s&&attempt<10){
  clock=setTimeout(()=>{if(tag===serial)say(text,en,then,attempt+1)},160);return
 }
 if(!v){finish();return}
 const u=words=new SpeechSynthesisUtterance(text)
 u.voice=v;u.lang=v.lang;u.rate=.98
 u.onstart=()=>{if(tag===serial)princess.speak(u)}
 u.onboundary=e=>{if(tag===serial)princess.boundary(u,e.charIndex)}
 u.onend=u.onerror=finish
 clock=setTimeout(finish,10000);s.speak(u)
 }catch{finish()}
}
function tone(i){
 if(muted||!fx)return
 try{const o=fx.createOscillator(),amp=fx.createGain(),t=fx.currentTime;o.frequency.value=262*2**([0,2,4,7,9,12,14,16][i%8]/12);amp.gain.setValueAtTime(.09,t);amp.gain.exponentialRampToValueAtTime(.001,t+.32);o.connect(amp);amp.connect(fx.destination);o.start();o.stop(t+.35)}catch{}
}
function clear(){clearTimeout(idleHint);clearTimeout(beat);board.replaceChildren();scene.onpointerdown=null;hint=null;replay=null}
function cue(v){$('cue').textContent=v}
function button(t,fn,cls=''){
 const b=document.createElement('button');b.className=cls;b.textContent=t;b.onclick=()=>{board.querySelectorAll('.tip,.miss').forEach(x=>x.classList.remove('tip','miss'));fn(b);clearTimeout(idleHint);if(!done&&!paused)idleHint=setTimeout(demo,4300)};board.append(b);return b
}
function mark(b){board.querySelectorAll(".tip").forEach(x=>x.classList.remove("tip"));if(b&&!b.disabled)b.classList.add('tip')}
function miss(b){b?.classList.add('miss');hint?.()}
function demo(){if(hint)hint();else if(board.firstChild)mark(board.firstChild)}
function spot(x,y,t,size=55){
 g.font=size+'px system-ui';g.textAlign='center';g.textBaseline='middle'
 g.fillText(t,x,y)
}
function paintScene(){
 g.fillStyle='#f2dded';g.fillRect(0,0,540,660)
 const i=[3,0,1,2,3,0][ch],n=face,edge=i?572:558
 if(sheets[i].naturalWidth)g.drawImage(sheets[i],n%3*458+5,n>=3?edge+5:5,448,(n>=3?1145-edge:edge)-10,0,0,540,660)
 if(mode==='design'||mode==='prize'){
 g.fillStyle='#fffcf0dd';g.strokeStyle='#d9a24d';g.lineWidth=5;g.beginPath()
 if(ch===4){
 g.moveTo(190,290);g.lineTo(270,330);g.lineTo(350,290);g.lineTo(327,412);g.lineTo(463,603);g.quadraticCurveTo(270,667,77,603);g.lineTo(213,412);g.closePath()
 }else if(ch===3)g.ellipse(268,427,181,215,0,0,7)
 else g.roundRect(59,350,422,258,40)
 g.fill();g.stroke()
 if(ch===1){g.fillStyle='#ffc0d3';g.fillRect(63,450,414,22);g.fillRect(63,526,414,22)}
 }
 for(const [x,y,t] of art)spot(x,y,t)
 if(stamp){spot(271,500,stamp,74);spot(285,548,'👆',52)}
 if(ch===5||done)keeps.forEach((v,i)=>spot(55+85*i,50,chapters[i][2].split(' ')[v]))
}
sheets.forEach(im=>im.addEventListener('load',()=>{if(!root.hidden)paintScene()}))
function progress(){
 $('steps').replaceChildren(...plan.map((_,i)=>{const el=document.createElement('i');if(i<=k)el.className='lit';return el}))
 $('chapter').textContent=(ch+1)+'/6　'+parts[0]+'　'+(k+1)+'/'+plan.length
}
function advance(){pos++;save();start()}
function win(msg=({song:'What a song!',pairs:'Perfect pairs!',seek:'You found them!',trail:'Home at last!',repeat:'You know the pattern!',catch:'All together!',sort:'All sorted!',path:'We made it!',different:'Good eyes!',mirror:'Twins!',stitch:'Nice colors!',duet:'Great team!'})[mode]||parts[6]){
 if(done)return
 done=true;clear();stamp='';paintScene()
 cue(animal+'　✨　'+(k===len-1?'🏆':'⭐'))
 $('tell').textContent=msg
 button(k===len-1?'🏰　▶':'▶',advance,'wide')
 say(msg,true)
}
function earn(b,x){
 if(x)art.push([60+84*(points%6),595-68*Math.floor(points/6),x])
 paintScene();tone(points++);if(points>=goal){win();return true}
 return false
}
function showTarget(t){cue(animal+'　'+t+'　'+(points+1)+' / '+goal)}
function find(){
 const odd=mode==='different',many=mode==='catch'
 goal=odd?7:many?12:14
 let wanted
 function grid(){
 board.replaceChildren()
 const bag=shuffle([...pool]);wanted=bag.pop()
 const items=shuffle(odd?[...bag.slice(0,7),...bag.slice(0,7),wanted]:many?[...bag,...Array(4).fill(wanted),pick(bag)]:[...bag,wanted])
 showTarget(odd?'👯　❓':wanted)
 window.garden?.solo(wanted);const cards=items.map(v=>button(v,b=>{
 window.garden?.act('solo',v)
 if(v!==wanted)return miss(b)
 b.disabled=true;b.className='yes'
 if(earn(b,v))return
 if(!many||points%4===0)grid();else showTarget(wanted)
 }))
 hint=()=>mark(cards.find(b=>!b.disabled&&b.textContent===wanted))
 }
 grid()
}
function pairs(){
 const bag=shuffle([...pool]).slice(0,8),values=shuffle([...bag,...bag])
 let open=[]
 goal=8;showTarget('🎴 🎴')
 const cards=values.map((v,i)=>button('✦',b=>{
 if(open.length===2){open.forEach(j=>cards[j].textContent='✦');open=[]}
 if(open.includes(i))return
 b.textContent=v;open.push(i)
 if(open.length===2&&values[open[0]]===v){
 open.forEach(j=>{cards[j].disabled=true;cards[j].className='yes'});open=[]
 if(!earn(b,v))showTarget('🎴 🎴')
 }
 },'flat'))
 hint=()=>{const a=open.length===1?open[0]:cards.findIndex(b=>!b.disabled);mark(cards.find((b,j)=>!b.disabled&&(open.length!==1?j===a:j!==a&&values[j]===values[a])))}
}
function arrange(){
 const stitch=mode==='stitch',mirror=mode==='mirror',pattern=mode==='repeat'
 const palette=stitch?icons:shuffle([...pool]).slice(0,4)
 goal=stitch?12:mirror?8:15
 let row=[],selected=-1
 if(mirror||stitch){
 const target=all(goal).map(()=>pick(palette))
 const draw=()=>cue(target.slice(4*Math.floor(points/4),4*Math.floor(points/4)+4).join(' '))
 const cells=target.map((v,i)=>button(mirror?v:'▫️',b=>{
 if(stitch&&(selected<0||palette[selected]!==v))return miss(b)
 if(mirror){b.textContent=b.textContent==='▫️'?v:'▫️';return}
 b.textContent=v;b.disabled=true
 if(!earn(b,v)){selected=-1;colors.forEach(x=>x.className='flat');draw()}
 },'flat'))
 if(mirror){
 cells.forEach((b,i)=>{b.disabled=true;b.textContent=target[i]})
 const empty=target.map((v,i)=>button('▫️',b=>{
 if(selected<0||palette[selected]!==v)return miss(b)
 b.textContent=v;b.disabled=true;selected=-1;colors.forEach(x=>x.className='flat');earn(b,v)
 }))
 hint=()=>{let i=empty.findIndex(b=>!b.disabled&&(selected<0||target[empty.indexOf(b)]===palette[selected]));if(i<0){selected=-1;return demo()}mark(selected<0?colors[palette.indexOf(target[i])]:empty[i])}
 cue('👀　⬇️')
 }else{
 draw()
 cells.forEach((b,i)=>{const f=b.onclick;b.onclick=()=>i===points?f():miss(b)})
 hint=()=>mark(palette[selected]===target[points]?cells[points]:colors[palette.indexOf(target[points])])
 }
 const colors=palette.map((v,i)=>button(v,b=>{selected=i;colors.forEach(x=>x.className='flat');b.className='yes';if(stitch)mark(cells[points]);else demo()},'flat'))
 return
 }
 function batch(){
 const group=shuffle([...palette]).slice(0,2+Math.floor(points/5))
 row=all(5).map(i=>pattern?group[i%group.length]:pick(palette))
 const display=()=>cue(pattern?group.concat(group,row.slice(0,points%5),'❔').slice(-9).join(''):row.map((v,i)=>i<points%5?'✔️':v).join(' '))
 display();board.replaceChildren()
 if(ch===1&&!pattern){
  const order=row.map(x=>'딸기 블루베리 체리 레몬 키위 사과 포도 복숭아 오렌지 바나나 코코넛 배'.split(' ')[pool.indexOf(x)]).join(', ')
  line='케이크에 올려 줘. '+order+'.';$('tell').textContent=line
  if(points)say(line)
 }
 const cards=palette.map(v=>button(v,b=>{
 if(v!==row[points%5])return miss(b)
 if(!earn(b,v)){if(points%5===0)batch();else display()}
 }))
 hint=()=>mark(cards[palette.indexOf(row[points%5])])
 }
 batch()
}
function route(){
 const paths=[[0,4,8,12,13,14,10,9,5,1,2,3,7,11,15],[0,4,8,9,5,1,2,6,10,14,15,11,7,3],[0,1,2,3,7,6,5,4,8,12,13,9,10,11,15]]
 const path=[...pick(paths)]
 if(Math.random()<.5)path.reverse()
 goal=path.length-1
 const arrows={'1':'➡️','-1':'⬅️','4':'⬇️','-4':'⬆️'}
 const cells=all(16).map(i=>button('',b=>{
 if(i!==path[points+1])return miss(b)
 if(!earn(b,points%3===0?'⭐':''))show()
 }))
 function show(){
 const next=path[points+1]
 cells.forEach((b,i)=>{const j=path.indexOf(i)
 b.className=j>=0&&j<points?'yes':'flat'
 b.textContent=i===path[points]?animal:i===path.at(-1)?'🏡':j<0?'🌳':mode==='trail'&&i===next?'🐾':j<points?'·':'▫️'})
 showTarget(mode==='trail'?'🐾':arrows[next-path[points]])
 }
 hint=()=>mark(cells[path[points+1]])
 show()
}
function puzzle(){
 const order=deck(12),cells=[],selected=[]
 cue('🧩　↔️　🧩')
 function draw(){
 cells.forEach((b,i)=>{
 const n=order[i],canvas=b.firstChild
 canvas.getContext('2d').drawImage(scene,n%4*135,Math.floor(n/4)*220,135,220,0,0,135,220)
 b.className=i===n?'yes':'';b.disabled=i===n
 })
 if(cells.every(b=>b.disabled))win('Picture perfect!')
 }
 order.forEach((_,i)=>{
 const b=button('',b=>{
 selected.push(i);b.className='flat'
 if(selected.length===2){
 const [a,d]=selected.splice(0);[order[a],order[d]]=[order[d],order[a]]
 tone(a);draw()
 }
 })
 const canvas=document.createElement('canvas');canvas.width=135;canvas.height=220;b.append(canvas);cells.push(b)
 })
 hint=()=>mark(cells[selected.length?order[selected[0]]:order.findIndex((v,i)=>i!==v)])
 draw()
}
function sort(){
 const bins=shuffle([0,1,2,3]),targets=shuffle([...bins,...bins,...bins,...bins])
 goal=targets.length
 const icons=bins.map(i=>chapters[i][2].split(' '))
 const show=()=>showTarget(pick(icons[targets[points]].slice(0,3)))
 const cards=icons.map((set,i)=>button(chapters[bins[i]][1]+' '+set.slice(0,3).join(''),b=>{
 if(i!==targets[points])return miss(b)
 if(!earn(b,chapters[bins[i]][1]))show()
 },'wide'))
 hint=()=>mark(cards[targets[points]])
 show()
}
function music(){
 const free=mode==='free',back=mode==='duet',notes=shuffle([...pool]).slice(0,free?8:4)
 let track=[],bar=0
 const cards=notes.map((x,i)=>button(x,b=>{
 clearTimeout(beat);cards.forEach(x=>x.className='')
 if(!free&&i!==track[points])return miss(b)
 tone(i);art.push([54+86*(points%6),585-65*Math.floor(points/6),x]);paintScene()
 if(free)track.push(i)
 points++
 if(free&&points===12){
 button('🎶　▶',()=>perform(track),'two');button('⭐　▶',()=>win('Your song!'),'two')
 cards.forEach(x=>x.disabled=true);hint=()=>mark(board.lastChild);perform(track);return
 }
 if(!free&&points===track.length){if(++bar===4)return win('Beautiful music!');next();return}
 display()
 }))
 function display(){cue(free?'🎵　'+points+' / 12':(back?'⬅️ ':'➡️ ')+(back?[...track].reverse():track).map((v,j)=>((back?track.length-1-j:j)<points?'✓':notes[v])).join(' '))}
 function perform(arr,j=0){
 clearTimeout(beat);cards.forEach(x=>x.classList.remove('yes'))
 if(j===arr.length)return
 tone(arr[j]);cards[arr[j]].classList.add('yes');beat=setTimeout(()=>perform(arr,j+1),370)
 }
 function next(){
 points=0;track=all(3+bar).map(()=>pick([0,1,2,3]))
 display();replay=()=>perform(back?[...track].reverse():track);replay()
 }
 hint=()=>mark(cards[free?points%8:track[points]])
 if(free)display();else next()
}
function design(){
 const palette=shuffle([...pool]).slice(0,8)
 goal=mode==='prize'?6:9
 let index=0
 const cards=palette.map((x,i)=>button(x,b=>{
 stamp=x;index=i;cards.forEach(x=>x.className='');b.className='yes'
 cue(x+'　👆　🖼️');paintScene()
 }))
 const place=(x,y)=>{
 if(!stamp)return demo()
 art.push([x,y,stamp]);stamp='';tone(points++);paintScene()
 if(points===goal){
 if(mode==='prize'){keeps[ch]=pool.indexOf(palette[index]);save()}
 return win(mode==='prize'?'A gift for the ball!':'I love your design!')
 }
 cards.forEach(x=>x.className='');showTarget('🎨')
 }
 scene.onpointerdown=e=>{
 const box=scene.getBoundingClientRect()
 place(Math.max(32,Math.min(506,(e.clientX-box.left)*540/box.width)),Math.max(35,Math.min(625,(e.clientY-box.top)*660/box.height)))
 }
 const wand=button('🪄　🖼️',()=>place(135+135*(points%3),380+89*Math.floor(points/3)),'wide')
 hint=()=>mark(stamp?wand:cards[points%8])
 showTarget('🎨')
}
function theatre(){
 const sets=[[animal,'🦄','🐱','🐣'],['💃','🚀','💤','💋'],['👋','❤️','🥳','🤗']]
 const lines=['Hello!','I love you!','Happy day!','A big hug!']
 let cast=[]
 function menu(){
 board.replaceChildren();showTarget(['🎭','🎬','💬'][points%3])
 const cards=sets[points%3].map((x,i)=>button(x,()=>{
 cast.push(i);art.push([150+120*(points%3),390+70*Math.floor(points/3),x]);paintScene()
 if(++points===9){curtain();return}
 menu()
 }))
 hint=()=>mark(pick(cards))
 }
 function curtain(){
 clear();cue('🎭　✨');button('🔁',()=>perform(0),'two');button('▶',()=>win('Bravo!'),'two')
 hint=()=>mark(board.lastChild)
 replay=()=>perform(0);replay()
 }
 function perform(i){
 clearTimeout(beat)
 if(i>=3)return
 const [actor,action,speech]=cast.slice(3*i,3*i+3)
 const line=lines[speech];$('tell').textContent=line;say(line,true)
 let t=0
 function frame(){
 paintScene()
 const x=270+Math.sin(t/3)*55,y=215+(action===0?Math.cos(t)*26:action===1?95-t*10:action===2?55:0)
 spot(x,y,sets[0][actor],137);spot(x+85,y-60,sets[1][action]);spot(x-85,y-60,sets[2][speech])
 if(++t<18)beat=setTimeout(frame,75);else perform(i+1)
 }
 frame()
 }
 goal=9;menu()
}
const specialLines=['친구를 고른 다음 봉투에 도장을 찍고 우체통에 넣어 줘.','케이크를 쌓자. 빵과 크림과 과일을 골라 줘.','거품 안에서 바다 친구를 꺼내 줘. 같은 친구끼리 이어 봐.','풍선을 구하자. 돌을 피해 용을 움직여 줘.','옷감과 리본을 고르고 머리와 치마를 꾸며 줘.','불꽃 색을 골라 큰 그림에 팡팡 터뜨려 줘.']
function special(){
 const row=['🐰','🐙','🐲','🦔'],colors=['#e9638b','#9461d5','#2ca9c8','#ffb33b']
 if(ch===0||ch===1){
  const post=ch===0,sets=post?[row,['💗','🌺','💎','🌙'],['📮']]:[['🍰','🥞','🧇','🍫'],['🍦','🍯','🍫','🥛'],['🍓','🍇','🍌','🍒']]
  function draw(){
   board.replaceChildren()
   const level=points%3;cue(sets.map((set,i)=>i===level?'👆':i<level?'✅':set[0]).join('　'))
   const buttons=sets[level].map((x,i)=>button(x,()=>{
    const j=Math.floor(points/3)
    art.push([post?68+132*j:165+105*level,post?380+90*level:599-j*85,x])
    paintScene();tone(i+level);points++
    if(points===12)return win(post?'Mail for everyone!':'Four delicious layers!')
    draw()
   },level===2&&post?'wide':''))
   hint=()=>mark(pick(buttons))
  }
  draw()
 }else if(ch===2){
  const bag=shuffle([...pool.slice(0,8),...pool.slice(0,8)])
  let first=null
  const cards=bag.map((x,i)=>button('🫧',b=>{
   if(b.textContent==='🫧'){b.textContent=x;tone(i);return}
   if(!first){first=b;b.className='yes';cue(x+' ➕ '+x);return}
   if(first===b||first.textContent!==x)return miss(b)
   first.disabled=b.disabled=true;b.className='yes';first=null
   goal=8;if(!earn(b,x))cue('🫧 ➜ 🐠')
  }))
  cue('🫧 ➜ 🐠')
  hint=()=>mark(cards.find(b=>!b.disabled&&b!==first&&(!first||first.textContent===b.textContent))||cards.find(b=>b.textContent==='🫧'))
 }else if(ch===3){
  const blocked=[1,7,9],targets=shuffle([2,3,4,8,11,12,14,15])
  let at=0
  const moves=[-4,-1,1,4],can=(a,b)=>b>=0&&b<16&&!blocked.includes(b)&&Math.abs(a%4-b%4)+Math.abs((a>>2)-(b>>2))===1
  const buttons=['⬆️','⬅️','➡️','⬇️'].map((x,i)=>button(x,b=>{
   const dest=at+moves[i];if(!can(at,dest))return miss(b)
   at=dest;tone(i)
   if(targets.includes(at))targets.splice(targets.indexOf(at),1)
   if(!targets.length)return win('All balloons are safe!')
   draw()
  }))
  function draw(){
   paintScene();cue('🎈 × '+targets.length)
   for(let i=0;i<16;i++){
    const x=85+i%4*122,y=132+(i>>2)*125
    g.fillStyle='#fffbf0ef';g.fillRect(x-57,y-57,114,114)
    spot(x,y,at===i?'🐲':blocked.includes(i)?'🪨':targets.includes(i)?'🎈':'·')
   }
  }
  hint=()=>{
   const q=[[at]],seen=new Set([at])
   while(q.length){
    const path=q.shift(),a=path.at(-1)
    if(targets.includes(a)){mark(buttons[moves.indexOf(path[1]-at)]);return}
    for(const d of moves)if(!seen.has(a+d)&&can(a,a+d)){seen.add(a+d);q.push([...path,a+d])}
   }
  }
  draw()
 }else if(ch===4){
  const sets=[icons,['👑','🎀','🌸','🦋'],['💎','💜','🌼','💗'],pool.slice(0,4)]
  const places=[[271,154],[240,315],[180,470],[270,495],[360,470],[147,557],[205,575],[270,581],[335,575],[393,557]]
  function dress(){
   board.replaceChildren();cue(['👗','👑','📿','🌸'][Math.min(3,points)]+'　👆')
   const cards=sets[Math.min(3,points)].map((v,i)=>button(v,()=>{
    if(!points){
     g.fillStyle=colors[i];g.beginPath();g.moveTo(185,280);g.lineTo(355,280);g.lineTo(330,385);g.lineTo(455,570);g.quadraticCurveTo(270,675,85,570);g.lineTo(210,385);g.fill();spot(270,225,'🦔',135)
    }else spot(...places[points-1],v,49)
    tone(i);if(++points===11){done=true;clear();cue('🦔　💖');button('▶',advance,'wide');$('tell').textContent='What a dress!';say('What a dress!',true);return}
    dress()
   }))
   hint=()=>mark(pick(cards))
  }
  dress()
 }else{
  let color=0
  icons.forEach((v,i)=>button(v,()=>{color=i;cue(v+'　👆　🖼️')}))
  const burst=(x,y)=>{
   for(let i=0;i<16;i++){
    const t=i*Math.PI/8,r=35+i%2*30
    g.strokeStyle=colors[color];g.lineWidth=6;g.beginPath();g.moveTo(x+Math.cos(t)*15,y+Math.sin(t)*15);g.lineTo(x+Math.cos(t)*r,y+Math.sin(t)*r);g.stroke()
   }
   spot(x,y,'✨',36);tone(points++)
   if(points===10){done=true;clear();cue('🎇');button('▶',advance,'wide');$('tell').textContent='Happy festival!';say('Happy festival!',true)}
  }
  scene.onpointerdown=e=>{const b=scene.getBoundingClientRect();burst((e.clientX-b.left)*540/b.width,(e.clientY-b.top)*660/b.height)}
  const b=button('🎇','', 'wide');b.onclick=()=>burst(70+Math.random()*400,80+Math.random()*490)
  cue('🎨 ➜ 🎇');hint=()=>mark(b)
 }
}
function start(){
 window.scrollTo(0,0);hush();clear();paused=false;done=false;art=[];stamp='';points=0
 if(pos===total)return finale()
 ch=Math.floor(pos/len);k=pos%len;parts=chapters[ch];animal=parts[1];pool=parts[2].split(' ')
 mode=k===0||k>=17?plan[k]:plan[1+(k-1+ch*5)%16]
 face=Math.min(5,Math.floor(k/3))
 progress();paintScene()
 line=(k===0?parts[7]+' ':'')+games[mode]
 if(mode==='build')line=parts[3]+' 주문이야. '+games.build
 if(mode==='design')line=parts[3]+' 만들기! '+games.design
 if(mode==="stitch")line='첫 줄부터 한 칸씩 채워 줘. 색을 고르고 반짝이는 칸을 눌러.'
 $('tell').textContent=line
 if(mode==='special')$('tell').textContent=line=specialLines[ch]
 ;({special,seek:find,different:find,catch:find,trail:route,path:route,pairs,puzzle,sort,build:arrange,repeat:arrange,mirror:arrange,stitch:arrange,song:music,duet:music,free:music,design,prize:design,show:theatre})[mode]()
 demo();say(line)
}
function finale(){
 done=true;mode='end';ch=5;k=len-1;parts=chapters[5];face=5;progress();paintScene()
 line='우리가 만든 달빛 축제야! 함께 놀아 줘서 고마워.'
 $('tell').textContent=line;cue('🌙　🏆　🎉')
 button('🏠',exit,'two');button('🔄 🌙',()=>{pos=0;keeps=[];save();start()},'two')
 say(line,false,()=>say('Good night!',true))
}
function exit(){
 hush();clear();root.hidden=true;document.body.classList.remove('alone');parent.prepend(host)
 fx?.close().catch(()=>{});fx=null;window.scrollTo(0,0)
}
function pause(){
 if(root.hidden)return
 hush();clear();paused=true;cue('🌙　💤');$('tell').textContent='쉬어 가요'
 button('▶',start,'wide');button('🏠',exit,'two');button('🔄',()=>{pos=0;keeps=[];save();start()},'two')
}
$('solo').onclick=()=>{
 halt(true);$('seat').append(host);document.body.classList.add('alone');root.hidden=false
 try{fx=new AudioContext();fx.resume().catch(()=>{})}catch{}
 window.scrollTo(0,0);start()
}
window.endSolo=exit;$('rest').onclick=pause
$('volume').onclick=()=>{muted=!muted;$('volume').textContent=muted?'🔇':'🔊';if(muted)hush();else if(!paused)say(line)}
$('againSolo').onclick=()=>{if(paused)return;say(line);replay?.();demo()}
$('helpSolo').onclick=demo
$('skipSolo').onclick=()=>{if(!paused&&pos<total){if(k===len-1&&keeps.length<=ch)keeps.push(0);advance()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('pagehide',pause)
})()
