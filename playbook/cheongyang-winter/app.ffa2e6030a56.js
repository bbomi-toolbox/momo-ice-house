(()=>{'use strict';
/* 모든 그림은 이 파일에서 직접 그린 SVG입니다. */
const INK='#173653';
const R=(x,y,w,h,f,a=4,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${a}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,rx,ry,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
const P=(d,f='none',e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const L=(d,s,w=4)=>P(d,'none',`stroke="${s}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
const G=(x,y,s,body)=>`<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
const SVG=(box,body,e='')=>`<svg viewBox="${box}" aria-hidden="true" ${e}>${body}</svg>`;

/* 100x100 그림 조각 */
const pine=(c='#2f7d5c')=>R(44,74,12,22,'#8a5a3b')+P('M50 4L22 40h14L14 62h18L10 82h80L68 62h18L64 40h14Z',c)+L('M38 24q12 8 24 0M28 49q22 10 44 0M22 70q28 12 56 0','#fff',6);
const art={
snowman:C(50,68,28,'#fff',`stroke="${INK}" stroke-width="3"`)+C(50,31,21,'#fff',`stroke="${INK}" stroke-width="3"`)+R(34,3,32,16,'#e4483f')+R(26,16,48,7,'#b82f2a')+C(43,29,3,INK)+C(57,29,3,INK)+P('M50 34l18 5l-18 3Z','#ff9226')+R(30,46,40,9,'#1f9d73')+C(50,65,3.5,INK)+C(50,78,3.5,INK),
magpie:L('M42 76v16m16-18v18',INK)+P('M62 52L97 26l-6 22-24 18Z','#24478a')+E(50,58,27,21,'#1d2433')+E(46,68,19,11,'#fff')+C(31,39,18,'#1d2433')+P('M15 37L2 43l15 6Z','#f2a22c')+C(27,35,4,'#fff')+C(26,35,2,INK)+P('M42 50q22-10 30 8q-18 8-30-8Z','#3b6fc4')+L('M6 94h88','#8a5a3b',5),
jar:P('M28 24h44q22 18 18 42q-5 28-22 30H32q-17-2-22-30q-4-24 18-42Z','#8b4a2b')+R(24,14,52,13,'#5f2f1a',6)+E(50,13,30,7,'#fff')+L('M20 50q30 14 60 0','#c98a5d',5)+E(31,44,5,13,'#ffffff55'),
house:P('M16 48h68v46H16Z','#f6d9a6')+P('M4 52L50 14l46 38Z','#c8503c')+L('M6 49L50 13l44 36','#fff',9)+R(42,62,18,32,'#8a5a3b')+R(22,60,15,15,'#8fd0ff')+R(66,60,13,15,'#8fd0ff'),
dog:E(52,68,30,22,'#d99a55')+R(30,78,10,18,'#d99a55')+R(66,78,10,18,'#d99a55')+L('M80 62q18-6 12-24','#d99a55',9)+C(36,40,23,'#e8ae68')+E(16,38,9,19,'#8a5a3b')+E(56,38,9,19,'#8a5a3b')+C(28,37,3.5,INK)+C(44,37,3.5,INK)+E(36,48,7,5,INK)+R(20,59,34,8,'#e4483f'),
persimmon:L('M50 96V48M50 66L22 42M50 56l28-24','#7a5136',8)+[[22,38],[50,44],[79,28],[62,70]].map(([x,y])=>C(x,y,15,'#ff8a1f')+P(`M${x-9} ${y-12}l9 5l9-5l-9-5Z`,'#3d7d46')).join(''),
bus:R(6,26,88,50,'#ffcc33',12)+[14,35,56].map(x=>R(x,35,17,17,'#bfe6ff')).join('')+R(77,35,12,30,'#bfe6ff')+R(6,60,70,6,'#e4483f',0)+C(27,78,11,INK)+C(73,78,11,INK)+C(27,78,4,'#fff')+C(73,78,4,'#fff'),
moon:P('M64 8a44 44 0 1 0 28 68a36 36 0 0 1-28-68Z','#ffd84a')+C(80,26,4,'#ffd84a')+C(90,48,3,'#ffd84a'),
rabbit:E(36,22,8,22,'#f4f1f6',`stroke="${INK}" stroke-width="3"`)+E(62,22,8,22,'#f4f1f6',`stroke="${INK}" stroke-width="3"`)+C(49,61,30,'#f4f1f6',`stroke="${INK}" stroke-width="3"`)+C(38,56,4,INK)+C(60,56,4,INK)+E(49,69,5,4,'#ff7d9c')+L('M42 76q7 6 14 0',INK,3),
pine:pine(),
sled:L('M8 78h70q18 0 16-20','#8a5a3b',8)+L('M22 76V58m46 18V58','#8a5a3b',7)+R(12,48,70,13,'#e4483f',6)+C(48,27,14,'#ffd1a8')+C(43,27,2.5,INK)+C(54,27,2.5,INK)+L('M44 32q5 4 9 0',INK,2)+P('M34 21q14-22 28 0Z','#1f9d73')+R(34,39,28,18,'#3b6fc4',8),
fountain:P('M16 92q4-38 18-44q-2 20 8 20q-6-38 10-62q4 30 16 40q-2-14 8-20q0 26 8 34q6-6 6-14q8 22 0 46Z','#8fdcf5')+P('M36 92q0-24 12-34q-2 18 10 16q6 8 4 18Z','#e6fbff')+E(52,92,42,6,'#3fa9d6'),
mountain:P('M2 90L38 20l20 34 12-20 28 56Z','#7b63b8')+P('M38 20L24 47l9-4 6 8 7-7 7 2Z','#fff')+P('M70 34L60 52l8-3 5 6 8-4Z','#fff')+C(80,18,10,'#ffd84a'),
bridge:R(6,20,10,72,'#b8432f')+R(84,20,10,72,'#b8432f')+L('M11 24q39 66 78 0','#e8772e',5)+L('M26 45v23M39 56v13M50 58v12M61 56v13M74 45v23',"#e8772e",3)+L('M4 70h92','#8a5a3b',9)+L('M8 90q10-8 20 0t20 0t20 0t24 0','#2f8fc4',5),
chili:P('M62 24q22 12 12 38Q62 94 14 92q26-16 30-42q3-28 18-26Z','#e2231a')+P('M54 28q10-16 26-2q-6 10-10 2q-6 10-16 0Z','#2f8a3c')+L('M67 22q-2-14 12-18','#2f8a3c',8)+L('M60 40q4 24-18 40','#ff8a7a',6),
goji:L('M4 20Q40 0 96 22M26 13q-4 14-2 26M50 10q2 18 0 34M74 14q6 14 4 26','#6b7d3a',4)+P('M10 18q-2 20 8 30q8-18-8-30Z','#8cbf5a')+P('M88 20q6 20-6 32q-8-20 6-32Z','#8cbf5a')+[[21,51,14],[34,66,-12],[47,57,6],[55,81,-6],[66,62,16],[80,52,-14],[24,80,4]].map(([x,y,a])=>G(x,y,1,`<g transform="rotate(${a})">${E(0,0,6.5,13,'#d4145a','stroke="#86083a" stroke-width="2.5"')+E(-2,-5,1.8,4,'#ff9cc0')+L('M0-13v-5','#6b7d3a',3)}</g>`)).join(''),
play:P('M28 14L88 50L28 86Z','#fff'),
next:L('M14 50h68M52 18l34 32-34 32','#fff',16),
check:L('M14 54l24 24 48-52','#fff',17),
cardsIcon:R(8,20,46,60,'#3c78b5',8)+R(42,10,48,64,'#ffc928',8)+P('M66 24l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2Z','#fff'),
soundOn:P('M12 36h20l26-22v72L32 64H12Z',INK)+L('M70 34q14 16 0 32M82 22q26 28 0 56',INK,7),
soundOff:P('M12 36h20l26-22v72L32 64H12Z',INK)+L('M68 36l26 28m0-28L68 64',INK,7),
redo:L('M76 36a30 30 0 1 0 4 24','#c2481c',11)+P('M90 16v34H58Z','#c2481c'),
hand:P('M34 8q11-2 11 10v34l5 1q2-10 11-7q4 1 4 7q3-6 11-3q4 2 4 8q5-5 10-1q4 3 3 10l-4 30q-3 16-18 18H49q-10-1-17-11L14 75q-6-10 3-12q6-1 16 11V18q0-9 1-10Z','#ffd6ad',`stroke="${INK}" stroke-width="4" stroke-linejoin="round"`)
};
const pic=(n,e)=>SVG('0 0 100 100',art[n],e);

/* 얼음별: 세 조각 */
const starPts=Array.from({length:12},(_,i)=>{const r=i%2?23:48,a=(i*30-90)*Math.PI/180;return[+(50+r*Math.cos(a)).toFixed(1),+(50+r*Math.sin(a)).toFixed(1)]});
const starPiece=(k,on=true)=>{const pts=[0,1,2,3,4].map(j=>starPts[(k*4+j)%12]);return P('M50 50L'+pts.map(p=>p.join(' ')).join('L')+'Z',on?['#7fdcff','#b7ecff','#54c3f2'][k]:'#d5dde6',`stroke="${on?'#1c6fa8':'#a9b6c4'}" stroke-width="2.5" stroke-linejoin="round"`)};
const star=(have=[0,1,2])=>[0,1,2].map(k=>starPiece(k,have.includes(k))).join('');

const stampArt=[
 [ '#2477c9', G(22,22,.56,art.bus)],
 [ '#7a55b5', G(22,20,.56,art.mountain)],
 [ '#d6432f', G(23,22,.54,art.chili)]
];
const stamp=k=>{const[c,i]=stampArt[k];return C(50,50,47,'#fff',`stroke="${c}" stroke-width="6"`)+C(50,50,37,'none',`stroke="${c}" stroke-width="2.5" stroke-dasharray="4 5"`)+i};

/* 여우 탐험대원 */
const fox=P('M30 96q-4-40 20-46q26 6 22 46Z','#f08a3c')+P('M70 90q34 2 26-34q-4 18-28 18Z','#f08a3c')+P('M92 66q4-6 4-10q-1 12-8 17Z','#fff')+P('M18 6l22 18h22L82 6l-4 34q-6 24-28 26Q28 64 22 40Z','#f79a47')+P('M22 40q14 0 28 18q14-18 28-18q-6 24-28 26Q28 64 22 40Z','#fff')+C(38,39,4,INK)+C(62,39,4,INK)+E(50,56,6,4.5,INK)+P('M30 62q20 12 40 0l2 10q-22 12-44 0Z','#139b8f')+P('M62 70l10 22-14-4Z','#139b8f')+R(26,18,48,10,'#8a5a3b',5)+C(38,23,8,'#bfe6ff',`stroke="#5f3d26" stroke-width="3"`)+C(62,23,8,'#bfe6ff',`stroke="#5f3d26" stroke-width="3"`);

/* 배경 장면 (1200x1200, 가운데 기준으로 잘림) */
const scene=body=>`<div class="bg">${SVG('0 0 1200 1200',body,'preserveAspectRatio="xMidYMid slice"')}</div>`;
const sky=(a,b,id)=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`+R(-600,-100,2400,1400,`url(#${id})`,0);
const ground=(y,f)=>P(`M-600 ${y}Q-200 ${y-90} 200 ${y}T1000 ${y}T1800 ${y}V1300H-600Z`,f);
const ridge=(y,f)=>P(`M-300 ${y}L0 ${y-260}L190 ${y-110}L430 ${y-380}L680 ${y-90}L880 ${y-280}L1200 ${y-60}L1500 ${y}V1300H-300Z`,f)+P(`M430 ${y-380}l-74 92 42-16 30 34 34-30 40 12ZM880 ${y-280}l-64 80 38-12 26 28 32-24 34 8Z`,'#fff');
const trees=list=>list.map(([x,y,s])=>G(x,y,s,pine('#3b7f6b'))).join('');
const dots=(n,f,r,h=1200)=>Array.from({length:n},(_,i)=>C((i*397)%1200,(i*233)%h,r+(i%3),f)).join('');
const scenes={
cover:sky('#8fc7ef','#ffe8d6','g1')+C(930,260,60,'#fff2a8')+ridge(820,'#8aa6d1')+ground(800,'#dcebf7')+trees([[120,690,1.7],[260,740,1.2],[880,700,1.6],[1020,730,1.3]])+ground(930,'#fff')+G(335,740,1.9,fox)+G(720,790,1.3,art.snowman),
car:R(0,0,1200,1200,'#f3c99b',0)+Array.from({length:13},(_,i)=>R(i*100,0,46,1200,'#efbe8c',0)).join('')+R(0,1060,1200,140,'#c8503c',0),
lake:sky('#6f86c9','#d9f1fb','g2')+ridge(700,'#6e78b0')+ground(690,'#c6e6f4')+E(600,960,760,230,'#a9dcf2')+L('M180 930l160-30M760 1040l200-20M480 1100l90-14','#fff',9)+trees([[20,560,2],[1010,570,2.1]])+Array.from({length:24},(_,i)=>P(`M${i*52} 0h40l-20 ${80+(i*37)%90}Z`,'#e8f8ff')).join(''),
farm:sky('#ffd9b0','#fff3df','g3')+ridge(660,'#c49ac0')+ground(700,'#fff')+G(120,560,3,art.house)+G(850,740,1.6,art.jar)+G(1000,720,1.9,art.jar)+G(780,800,1.2,art.jar)+L('M0 210q600 90 1200 0','#8a5a3b',7)+Array.from({length:11},(_,i)=>{const x=80+i*104,y=Math.round(210+180*(x/1200)*(1-x/1200));return P(`M${x-22} ${y}h44l-22 46Z`,['#3b6fc4','#ffc928','#1f9d73','#fff'][i%4])}).join(''),
night:sky('#1f2f66','#5a6fb5','g4')+dots(70,'#fff6c2',2,800)+G(760,200,1.4,art.moon)+ridge(900,'#35477f')+ground(920,'#e4efff')+trees([[90,800,1.8],[990,820,1.7]]),
desk:R(0,0,1200,1200,'#b07a4f',0)+Array.from({length:8},(_,i)=>R(0,i*160,1200,6,'#8d5d39',0)).join('')+G(70,880,2,P('M20 90V40q0-30 25-30t25 30v10q22-12 24 6q-4 18-28 24v10Z','#e4483f')+R(18,82,46,16,'#fff',8))+G(930,140,1.8,pine())+G(960,900,1.7,art.persimmon),
party:sky('#35246e','#ff9fb0','g5')+dots(90,'#fff',3)+Array.from({length:9},(_,i)=>G(60+i*135,150+(i%3)*90,.9,star())).join('')+ground(940,'#fff')+G(160,800,2.2,fox)+G(830,810,2,art.rabbit)
};

/* 차창 풍경 800x600. 찾을 것 여섯 개 + 구경거리 */
const FINDS=[['snowman',185,440,1.15],['magpie',625,135,1.1],['jar',660,430,1.1],['house',385,315,1.15],['persimmon',125,315,1.3],['dog',430,465,1.05]];
const windowSvg=found=>{
 const view=R(0,0,800,600,'#bfe3f8',0)+C(715,80,34,'#ffe478')+G(250,30,1,E(40,50,50,22,'#fff')+E(80,40,40,28,'#fff')+E(115,55,42,18,'#fff'))+P('M0 330L130 160l90 90 130-150 160 180 90-80 200 180Z','#95aed6')+P('M350 100l-42 50 26-8 18 20 20-18 24 8Z','#fff')+P('M0 330Q200 270 420 330T800 310V600H0Z','#e7f2fb')+P('M0 440Q260 390 500 450T800 420V600H0Z','#fff')+trees([[250,240,1],[505,235,1.2],[725,250,.9],[20,400,.8]])+L('M0 572h800','#c3d3e2',22);
 const things=FINDS.map(([n,x,y,s])=>`<g class="thing${found.includes(n)?' on':''}" data-n="${n}" role="button" aria-label="${n}">${C(x,y,66,'#fff','opacity="0"')}${C(x,y,66,'none','class="halo" stroke="#ff6a00" stroke-width="11"')}<g>${G(x-50*s,y-50*s,s,art[n])}</g><g class="mark">${C(x+40,y-40,24,'#1f9d73')}${L(`M${x+29} ${y-40}l8 9 15-18`,'#fff',7)}</g></g>`).join('');
 return SVG('0 0 800 600',`<clipPath id="wc">${R(22,22,756,556,'#000',60)}</clipPath><g clip-path="url(#wc)">${view}${things}</g>${R(16,16,768,568,'none',66,'stroke="#5f6f82" stroke-width="30"')}${R(30,30,740,540,'none',54,'stroke="#ffffff99" stroke-width="5"')}`);
};

/* 엽서 그림 */
const postcard=body=>SVG('0 0 600 400',R(0,0,600,400,'#bfe3f8',10)+C(70,70,30,'#ffe478')+P('M0 280L130 110l80 80 110-130 140 170 60-50 80 90v70H0Z','#95aed6')+P('M320 60l-36 46 24-8 14 18 18-16 22 8Z','#fff')+P('M0 290q150-60 300 0t300-10v120H0Z','#fff')+trees([[20,240,1],[505,235,1.1]])+G(70,262,1.2,fox)+G(400,285,.9,art.snowman)+R(8,8,584,384,'none',8,'stroke="#e4483f" stroke-width="6" stroke-dasharray="22 14"')+body);
const KEY='wx-playbook-cheongyang-winter-1';
const BOARD=['snowman','magpie','jar','moon','house','bus','dog','persimmon','rabbit']; /* 가로 첫 줄, 세로 가운데 줄이 창밖에 다 있음 */
const PAIRS=['fountain','pine','sled','mountain','bridge','snowman'];
const CARDBG={fountain:'#1f6f9f',pine:'#fff1b8',sled:'#d8f3e3',mountain:'#ffe0ee',bridge:'#dff1ff',snowman:'#7aa8e8'};
const ROUNDS=[{seq:['chili','goji','chili','goji','chili','goji','chili'],blank:1},{seq:['chili','chili','goji','chili','chili','goji','chili','chili'],blank:2}];
const app=document.getElementById('app'),top_=document.getElementById('top'),hand=document.getElementById('hand');
const fresh=()=>({v:1,screen:'cover',found:[],mem:null,round:0,filled:0,stamps:[],pieces:[],marks:[],placed:[],flakes:[],sound:false});
let S=load();
function load(){try{const d=JSON.parse(localStorage.getItem(KEY));if(d&&d.v===1)return Object.assign(fresh(),d)}catch(e){}return fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}

/* 늦게 실행되는 동작은 화면이 바뀌면 버림 */
let timers=[];
const later=(f,ms)=>timers.push(setTimeout(f,ms));
const $=(s,r=app)=>r.querySelector(s),$$=(s,r=app)=>[...r.querySelectorAll(s)];
function replay(el,c){el.classList.remove(c);void el.getBoundingClientRect();el.classList.add(c);later(()=>el.classList.remove(c),600)}

/* 소리: 직접 만든 짧은 음. 기본은 꺼짐 */
let ac;
function beep(notes){if(!S.sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();notes.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.12,t);g.gain.exponentialRampToValueAtTime(.001,t+.25);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.26)})}catch(e){}}
const good=()=>beep([660,880]),soft=()=>beep([440]),fanfare=()=>beep([523,659,784,1047]);

/* 손가락 시범과 힌트 */
let idle=[],wrongs=0,target=()=>null,busy=false;
function point(el){if(!el||!el.isConnected)return;const r=el.getBoundingClientRect();hand.style.left=Math.min(innerWidth-60,r.left+r.width/2)+'px';hand.style.top=Math.min(innerHeight-106,r.top+r.height/2)+'px';hand.hidden=false;hand.dataset.for=el.dataset.n||el.dataset.i||el.dataset.k||''}
const all=t=>[].concat(t||[]),first=t=>all(t)[0];
function unhint(){endDemo();hand.hidden=true;$$('.hint').forEach(e=>e.classList.remove('hint'))}
function weak(){endDemo();all(target()).forEach(e=>e.classList.add('hint'))}
function arm(){idle.forEach(clearTimeout);idle=[setTimeout(weak,10000),setTimeout(()=>{weak();point(first(target()))},20000)]}
function progress(){wrongs=0;unhint();arm()}
function wrong(el){replay(el,'shake');soft();if(++wrongs>=2)weak()}
/* 시범: [시각(ms), 동작] 순서. 아이가 화면을 만지면 바로 지움 */
function demo(steps=[[700,()=>point(first(target()))]],end=3900){steps.forEach(([ms,f])=>later(()=>{if(!idleTouched)f()},ms));later(()=>{if(!idleTouched)endDemo()},end)}
function endDemo(){hand.hidden=true;$$('.demo,.lit').forEach(e=>e.classList.remove('demo','lit'))}
let idleTouched=false;
document.addEventListener('pointerdown',()=>{idleTouched=true;endDemo();arm()},true);

/* 윗줄 */
function drawTop(){
 top_.innerHTML=`<button id="sound" class="round" aria-label="소리 켜고 끄기">${pic(S.sound?'soundOn':'soundOff')}</button><div id="progress">${SVG('0 0 100 100',[0,1,2].map(k=>starPiece(k,S.pieces.includes(k))).join(''))}</div><button id="reset" class="round" aria-label="보호자용: 2초 꾹 눌러 처음부터">${pic('redo')}${SVG('0 0 66 66',C(33,33,30,'none','stroke="#c2481c" stroke-width="6"'),'class="ring"')}<small>보호자 · 꾹 2초</small></button>`;
 $('#sound',top_).onclick=()=>{S.sound=!S.sound;save();$('#sound',top_).innerHTML=pic(S.sound?'soundOn':'soundOff');good()};
 const b=$('#reset',top_);let t;
 const stop=()=>{clearTimeout(t);b.classList.remove('holding')};
 b.addEventListener('pointerdown',()=>{stop();b.classList.add('holding');t=setTimeout(()=>{stop();const s=S.sound;S=fresh();S.sound=s;save();show()},2000)});
 ['pointerup','pointerleave','pointercancel'].forEach(n=>b.addEventListener(n,stop));
}
const snow=()=>Array.from({length:18},(_,i)=>`<i class="snow" style="left:${(i*57)%100}%;width:${5+i%4*2}px;height:${5+i%4*2}px;animation-duration:${7+i%5*2}s;animation-delay:-${i*1.3}s"></i>`).join('');
function screen(cls,bg,inner,note){app.innerHTML=`<section class="screen ${cls}">${scene(scenes[bg])}${snow()}${inner}<p class="note">${note}</p></section>`}
function go(name){S.screen=name;save();show()}
function show(){timers.forEach(clearTimeout);timers=[];busy=false;wrongs=0;target=()=>null;idleTouched=false;unhint();drawTop();(SCREENS[S.screen]||SCREENS.cover)();arm()}

const SCREENS={
cover(){
 screen('cover','cover',`<h1 class="title">창밖 탐험대<br>청양 겨울 · 얼음별</h1>${SVG('0 0 100 100',star(),'class="bigstar"')}<button class="go" aria-label="시작">${pic('play')}</button>`,'보호자: 동그란 단추를 누르면 얼음별이 흩어져요. 그림과 손가락 안내를 따라 탭하는 놀이예요.');
 const b=$('.go');target=()=>b;demo();
 b.onclick=()=>{if(busy)return;busy=true;unhint();beep([880,660,440]);$('.bigstar').classList.add('breaking');later(()=>go('bingo'),1300)};
},
bingo(){
 screen('s-bingo','car',`<div class="stage"><div class="fill"><div class="window">${windowSvg(S.found)}</div><div class="board">${BOARD.map(n=>`<button class="cell${S.found.includes(n)?' on':''}" data-n="${n}" aria-label="${n}">${pic(n)}</button>`).join('')}</div></div></div>`,'보호자: 차창 속에서 판의 그림을 찾아 콕! 가로나 세로 한 줄이면 완성.');
 const line=()=>[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]].find(l=>l.every(i=>S.found.includes(BOARD[i])));
 const finish=()=>{busy=true;unhint();line().forEach(i=>replay($$('.cell')[i],'pop'));fanfare();later(()=>win(0),1300)};
 const pairOf=n=>[$(`.thing[data-n="${n}"]`),$(`.cell[data-n="${n}"]`)];
 /* 힌트: 가장 빨리 한 줄이 되는 그림부터 */
 target=()=>{if(busy)return null;const can=n=>FINDS.some(f=>f[0]===n);const best=[[0,1,2],[1,4,7]].map(l=>l.map(i=>BOARD[i]).filter(n=>!S.found.includes(n)&&can(n))).filter(a=>a.length).sort((a,b)=>a.length-b.length)[0];return best?pairOf(best[0]):null};
 $('.window').onclick=e=>{if(busy)return;const t=e.target.closest('.thing');
  if(!t){wrong($('.window'));return}
  const n=t.dataset.n;if(S.found.includes(n)){replay(t,'wig');return}
  S.found.push(n);save();t.classList.add('on');const c=$(`.cell[data-n="${n}"]`);c.classList.add('on');replay(c,'pop');good();progress();if(line())finish()};
 $$('.cell').forEach(c=>c.onclick=()=>{if(busy)return;if(S.found.includes(c.dataset.n))replay(c,'pop');else wrong(c)});
 if(line())finish();
 else if(!S.found.length){const[t,c]=pairOf('snowman');demo([
  [700,()=>{t.classList.add('lit');c.classList.add('lit');point(t)}],
  [2400,()=>{t.classList.add('demo');c.classList.add('demo');replay(c,'pop')}]
 ],4400)}
},
memory(){
 if(!S.mem)S.mem=deal(4);save();
 const m=S.mem,n=m.order.length/2;
 screen('s-memory','lake',`<div class="stage"><div class="fill"><div class="cards" style="--cl:4;--rl:${n/2};--cp:${n===4?2:3};--rp:4">${m.order.map((p,i)=>`<button class="pair${m.done.includes(p)?' up done':''}" data-i="${i}" data-k="${p}" aria-label="카드 ${i+1}"><span class="back">${SVG('0 0 100 100',L('M50 18v64M22 34l56 32M22 66l56-32M40 24l10 9 10-9M40 76l10-9 10 9','#dff5ff',5))}</span><span class="front" style="background:${CARDBG[p]}">${pic(p)}</span></button>`).join('')}</div></div></div>`,'보호자: 카드를 두 장 뒤집어 같은 그림을 찾아요. 달라도 괜찮아요.');
 let open=null;const cards=$$('.pair');
 target=()=>{if(busy)return null;return open?cards.find(c=>c!==open&&c.dataset.k===open.dataset.k):cards.find(c=>!c.classList.contains('up'))};
 const finish=()=>{busy=true;unhint();fanfare();later(()=>win(1),1200)};
 cards.forEach(c=>c.onclick=()=>{
  if(busy||c.classList.contains('up'))return;unhint();c.classList.add('up');soft();
  if(!open){open=c;arm();return}
  const a=open;open=null;
  if(a.dataset.k===c.dataset.k){m.done.push(c.dataset.k);save();a.classList.add('done');c.classList.add('done');good();progress();if(m.done.length===n)finish()}
  else{busy=true;later(()=>{replay(a,'shake');replay(c,'shake')},450);later(()=>{a.classList.remove('up');c.classList.remove('up');busy=false;if(++wrongs>=2)weak();arm()},1200)}
 });
 if(m.done.length===n)finish();else demo();
},
pattern(){
 const r=ROUNDS[S.round]||ROUNDS[0],start=r.seq.length-r.blank;
 screen('s-pattern','farm',`<div class="stage"><div class="fill"><div class="row">${r.seq.map((n,i)=>i<start+S.filled?`<div class="bead" data-n="${n}">${pic(n)}</div>`:`<div class="bead blank${i===start+S.filled?' next':''}"></div>`).join('')}</div><div class="choices">${['chili','goji'].map(n=>`<button class="choice" data-n="${n}" aria-label="${n==='chili'?'고추':'구기자'}">${pic(n)}</button>`).join('')}</div></div></div>`,'보호자: 차례를 보고 빈칸에 올 것을 골라요. 고추일까, 구기자일까?');
 const want=()=>r.seq[start+S.filled];
 target=()=>busy?null:$(`.choice[data-n="${want()}"]`);
 const advance=()=>{busy=true;unhint();later(()=>{if(S.round===0){S.round=1;S.filled=0;save();show()}else win(2)},1400);$$('.bead').forEach((b,i)=>later(()=>replay(b,'pop'),i*90));fanfare()};
 $$('.choice').forEach(c=>c.onclick=()=>{
  if(busy)return;
  if(c.dataset.n!==want()){wrong(c);return}
  const b=$$('.bead')[start+S.filled];b.className='bead pop';b.dataset.n=c.dataset.n;b.innerHTML=pic(c.dataset.n);S.filled++;save();replay(c,'pop');good();progress();
  if(S.filled>=r.blank)advance();else $$('.bead')[start+S.filled].classList.add('next');
 });
 if(S.filled>=r.blank)advance();
 else if(!S.filled){const beads=$$('.bead'),n=S.round?3:2,light=list=>{$$('.lit').forEach(e=>e.classList.remove('lit'));list.forEach(e=>e.classList.add('lit'))};
  /* 규칙 묶음 → 되풀이 → 빈칸. 정답 단추는 가리키지 않음 */
  demo([
   [700,()=>{light(beads.slice(0,n));point(beads[n>>1])}],
   [2300,()=>{light(beads.slice(n,2*n));point(beads[n+(n>>1)])}],
   [3900,()=>{light([beads[start]]);point(beads[start])}]
  ],5600)}
},
r0(){reward(0,'memory')},
r1(){reward(1,'pattern')},
r2(){reward(2,'card')},
card(){
 const done=S.stamps.length===3&&S.pieces.length===3&&S.placed.length===3;
 screen('s-card','desk',`<div class="stage"><div class="fill"><div class="post">${postcard(cardBody())}${done?`<button class="done-btn" aria-label="완성">${pic('check')}</button>`:''}</div><div class="tray">${S.stamps.map(k=>`<button class="item${S.marks.includes('s'+k)?' used':''}" data-k="s${k}" aria-label="도장 ${k+1}">${SVG('0 0 100 100',stamp(k))}</button>`).join('')}${S.pieces.map(k=>`<button class="item${S.placed.includes(k)?' used':''}" data-k="p${k}" aria-label="얼음별 조각 ${k+1}">${SVG('0 0 100 100',starPiece(k))}</button>`).join('')}</div></div></div>`,'보호자: 아래 도장과 별 조각을 눌러 엽서에 붙여요. 엽서를 누르면 눈꽃이 생겨요.');
 target=()=>$('.done-btn')||$('.item:not(.used)');
 $$('.item').forEach(b=>b.onclick=()=>{
  const k=b.dataset.k,i=+k[1];
  if(k[0]==='s'){if(S.marks.includes(k)){replay(b,'shake');return}S.marks.push(k)}else{if(S.placed.includes(i)){replay(b,'shake');return}S.placed.push(i)}
  save();good();show();idleTouched=true;
 });
 $('.post>svg').onclick=e=>{
  const s=e.currentTarget,p=s.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(s.getScreenCTM().inverse());
  S.flakes=S.flakes.concat([[Math.round(q.x),Math.round(q.y)]]).slice(-20);save();s.insertAdjacentHTML('beforeend',flake(S.flakes[S.flakes.length-1]));soft();
 };
 const d=$('.done-btn');if(d)d.onclick=()=>go('end');
 if(!S.marks.length&&!S.placed.length)demo();
},
end(){
 screen('s-end','party',`<div class="stage"><div class="fill"><div class="spin" style="width:110px;height:110px">${SVG('0 0 100 100',star())}</div><div class="post">${postcard(cardBody())}</div></div></div>`,'엽서 완성! 함께 축하해 주세요. 다시 하려면 오른쪽 위 단추를 2초 동안 꾹.');
 fanfare();
}
};
const flake=([x,y])=>G(x,y,1,L('M0-14V14M-12-7L12 7M-12 7L12-7','#fff',5)+C(0,0,4,'#7fdcff'));
function cardBody(){
 const spot=[[350,20],[430,75],[505,20]];
 return S.flakes.map(flake).join('')+S.marks.map(m=>{const k=+m[1];return G(spot[k][0],spot[k][1],.82,stamp(k))}).join('')+G(150,60,1.7,star(S.placed));
}
function deal(n){
 const order=PAIRS.slice(0,n).flatMap(p=>[p,p]);
 for(let i=order.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[order[i],order[j]]=[order[j],order[i]]}
 return{order,done:[]};
}
function win(k){
 if(!S.stamps.includes(k))S.stamps.push(k);
 if(!S.pieces.includes(k))S.pieces.push(k);
 go('r'+k);
}
function reward(k,next){
 screen('s-reward','night',`<div class="stage"><div class="fill"><div class="prize"><div>${SVG('0 0 100 100',stamp(k))}</div><div>${SVG('0 0 100 100',starPiece(k))}</div></div><div class="btns">${k===1?`<button class="more" aria-label="카드 여섯 쌍 한 판 더">${pic('cardsIcon')}</button>`:''}<button class="go" aria-label="다음">${pic('next')}</button></div></div></div>`,k===1?'도장과 얼음별 조각을 찾았어요. 카드 단추는 더 큰 판(선택)이에요.':'도장과 얼음별 조각을 찾았어요.');
 target=()=>$('.go');fanfare();
 $('.go').onclick=()=>go(next);
 const m=$('.more');if(m)m.onclick=()=>{S.mem=deal(6);go('memory')};
}

/* iPad Safari: 확대·스크롤·길게 누르기 막기 */
['gesturestart','gesturechange','dblclick','contextmenu','selectstart','dragstart'].forEach(n=>document.addEventListener(n,e=>e.preventDefault(),{passive:false}));
document.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
hand.innerHTML=pic('hand');
addEventListener('resize',()=>{hand.hidden=true});
show();
})();
