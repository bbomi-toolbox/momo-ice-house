'use strict';
/* ════════════════════════════════════════════════════════════════
   모모의 얼음 인형집 V3 (1차 안정성 + 2차 달콤 부엌)
   구조: 기본도구 → 저장(v3) → 소리 → 화면 → 달콤 부엌 → 다른 방(V2 방식) → 꾸미기 → 스티커북 → 시작
   ════════════════════════════════════════════════════════════════ */
const $=id=>document.getElementById(id);
const IC={
 home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>',
 back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
 sound:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" fill-opacity=".15"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
 reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v4h4"/></svg>',
 plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
 minus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M5 12h14"/></svg>',
 x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
 erase:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="m14 4.5 5.5 5.5-8.5 8.5H6.5L4 16l10-11.5z"/><path d="M9 9.5l5.5 5.5M11 18.5h9"/></svg>',
 check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 bulb:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 18.5h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z" fill="currentColor" fill-opacity=".16"/></svg>',
};
const STAR=on=>`<svg viewBox="0 0 24 24"><path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.6l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z" fill="${on?'#ffc94d':'#efe8ff'}" stroke="${on?'#f0a92a':'#d8cdf3'}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
const FLAKE='<svg viewBox="0 0 64 64" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M32 6v52M9.5 19l45 26M9.5 45l45-26"/><path d="M24 10l8 7 8-7M24 54l8-7 8 7M7 29l10 3-3 10M57 35l-10-3 3-10M7 35l10-3-3-10M57 29l-10 3 3 10"/></svg>';
const stars=(n,t)=>Array.from({length:t},(_,i)=>STAR(i<n)).join('');
function icons(root=document){root.querySelectorAll('[data-ic]').forEach(i=>{i.outerHTML=IC[i.dataset.ic]})}

/* ── 데이터 ── */
const WORDS=['고래','사과','포도','나비','오리','기차','우유','모자','바다','하마','피자','사자','여우','나무','구두','치마','토끼','아기','키위','소라','버스','거미','두부','가지','오이','치즈','쿠키','주스','고기'];   // 뒤 5개는 V3.1 추가
const FOODS=['사과','포도','우유','피자','키위','두부','가지','오이','치즈','쿠키','주스','고기'];            // 달콤 부엌에서 모모가 요청하는 음식(그림이 있는 낱말만)
const FOOD_LETTERS=[...new Set(FOODS.join('').split(''))];
const POOL='가나다라마바사아자차카타파하고노도로모보소오조토포호기니디리미비시이지치키티피히구누두루무부수우주추투푸후'.split('');
const TRACE=['루','아','모','하','나'];
const ROOMS=[
 {name:'달콤 부엌',bg:'bg_kitchen',type:'kitchen',hint:'낱말 만들기'},
 {name:'꿈나라 침실',bg:'bg_bed',type:'listen',hint:'소리 듣고 찾기'},
 {name:'반짝 음악방',bg:'bg_music',type:'trace',hint:'손가락 따라쓰기'},
 {name:'드레스룸',bg:'bg_dress',type:'finish',hint:'낱말 완성하기'},
];
const SCENE_KEYS=['house','kitchen','bed','music','dress'];
const SCENE_BG={house:'bg_house',kitchen:'bg_kitchen',bed:'bg_bed',music:'bg_music',dress:'bg_dress'};
const BG_TO_SCENE={bg_house:'house',bg_kitchen:'kitchen',bg_bed:'bed',bg_music:'music',bg_dress:'dress'};
const STORY='큰일이야! 장난꾸러기 눈보라가 내 인형집을 꽁꽁 얼려버렸어. 방마다 글자 마법을 풀어야 얼음이 녹는대. 같이 도와줄래?';
const MP=['mp_smile','mp_wink','mp_wave','mp_cheer','mp_think','mp_sleep'];                     // 모모 6포즈(꾸미기용 스티커로도 사용)
const DRESS_ITEMS=['d_dress','d_pajama','d_apron','d_crown','d_tiara','d_ribbon','d_earmuff','d_bag','d_shoes'];   // 드레스룸 완료 시 열림
const BED_ITEMS=['b_pillow','b_blanket','b_clock','b_lamp','b_book','b_bear','b_brush','b_cup','b_slipper'];     // 침실 완료 시 열림
const KITCHEN_ITEMS=['kd_teapot','kd_cakestand','kd_vase','kd_mixer','kd_board','kd_cookiejar','kd_kettle','kd_apron','kd_macaron'];   // 부엌 완료 시 열림 (V3.1)
const MUSIC_ITEMS=['mu_piano','mu_harp','mu_xylo','mu_tamb','mu_musicbox','mu_ballet','mu_stand','mu_mic','mu_lamp'];              // 음악방 완료 시 열림: 기존 4종 + 새 5종
const stickerKeys=()=>[...MP,'momo','momo_cheer','momo_think','momo_sleep',...DRESS_ITEMS,...BED_ITEMS,...KITCHEN_ITEMS,...MUSIC_ITEMS,...WORDS.map(w=>'q_'+w)];
const KB={"size": [1518, 537], "cells": [[0.0514, 0.3575, 0.1054, 0.4078], [0.164, 0.3575, 0.1054, 0.4078], [0.2773, 0.3575, 0.1054, 0.4078], [0.39, 0.3575, 0.1061, 0.4078], [0.504, 0.3575, 0.1061, 0.4078], [0.6173, 0.3575, 0.1061, 0.4078], [0.7306, 0.3575, 0.1054, 0.4078], [0.8439, 0.3575, 0.1054, 0.4078]]};                                   // 건반 그림의 8칸 위치(0~1) — 빌드 때 넣음

/* ── 작은 도구 ── */
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pickN=(a,n)=>shuffle(a).slice(0,n);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const num=(v,d)=>Number.isFinite(+v)&&v!==null&&v!==''?+v:d;
const eulreul=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return(c>=0&&c%28!==0)?'을':'를'};
const dayKey=(t=Date.now())=>{const d=new Date(t);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};

/* ── 그림: data-URI → Blob URL (한 번만 풀고, 화면 전환 때 큰 문자열을 다시 해석하지 않는다) ── */
const PIC={};
// 필요할 때 처음 한 번만 Blob URL 로 변환(첫 화면에 필요 없는 그림은 해독도 변환도 하지 않음)
function pic(k){
  if(PIC[k])return PIC[k];const d=IMG[k];if(!d)return'';
  if(d.slice(0,5)!=='data:')return PIC[k]=d;
  const c=d.indexOf(','),mime=d.slice(5,d.indexOf(';')),bin=atob(d.slice(c+1)),u=new Uint8Array(bin.length);for(let j=0;j<bin.length;j++)u[j]=bin.charCodeAt(j);
  return PIC[k]=URL.createObjectURL(new Blob([u],{type:mime}));
}
const holdImgs=[],decoded={};
function predecode(keys){return Promise.all(keys.filter(k=>IMG[k]).map(k=>decoded[k]||(decoded[k]=new Promise(r=>{const im=new Image();im.src=pic(k);holdImgs.push(im);(im.decode?im.decode():Promise.resolve()).then(r,r)}))))}
const img=k=>pic(k);
function setBg(el,k){if(el.dataset.bg!==k){el.dataset.bg=k;el.style.backgroundImage=`url(${pic(k)})`}}

/* ── 시간 관리: 화면(epoch)이 바뀌면 이전 화면의 타이머·음성·효과를 모두 정리 ── */
let EP=0;
const TIM=new Set();
function after(ms,fn){const e=EP;const id=setTimeout(()=>{TIM.delete(id);if(e===EP)fn()},ms);TIM.add(id);return id}
function cancelT(id){clearTimeout(id);TIM.delete(id)}
const sleep=ms=>new Promise(r=>after(ms,r));
function bump(){EP++;TIM.forEach(clearTimeout);TIM.clear();Voice.stop();Fx.clear()}

/* ════ 저장 (v3 스키마) ════ */
const KEY3='momo_v3',KEY2='momo_v2';
function defaultSave(){
  const scenes={};SCENE_KEYS.forEach(k=>scenes[k]={items:[]});
  return{v:3,created:Date.now(),updated:Date.now(),done:[false,false,false,false],got:[],scenes,
    ui:{deco:'house',lastKitchen:[]},letters:{},words:{},time:{},settings:{voice:true,sfx:true,music:true},migratedFrom:null,lrn:{v:1,at:0}};
}
function sanitize(o){
  const out=defaultSave();if(!o||typeof o!=='object')return out;
  out.created=num(o.created,out.created);
  if(Array.isArray(o.done))out.done=[0,1,2,3].map(i=>!!o.done[i]);
  if(Array.isArray(o.got))out.got=[...new Set(o.got.filter(w=>WORDS.includes(w)))];
  const okKey=new Set(stickerKeys());
  const items=a=>(Array.isArray(a)?a:[]).filter(it=>it&&okKey.has(it.k)).slice(0,60).map(it=>({k:it.k,x:clamp(num(it.x,50),0,100),y:clamp(num(it.y,50),0,100),s:clamp(num(it.s,1),.5,3)}));
  if(o.scenes&&typeof o.scenes==='object')SCENE_KEYS.forEach(k=>{if(o.scenes[k])out.scenes[k].items=items(o.scenes[k].items)});
  if(o.ui&&typeof o.ui==='object'){if(SCENE_KEYS.includes(o.ui.deco))out.ui.deco=o.ui.deco;if(Array.isArray(o.ui.lastKitchen))out.ui.lastKitchen=o.ui.lastKitchen.filter(w=>FOODS.includes(w)).slice(0,5)}
  if(o.letters&&typeof o.letters==='object')for(const l in o.letters){if(!/^[가-힣]$/.test(l))continue;const L=o.letters[l]||{};
    out.letters[l]={ok:Math.max(0,num(L.ok,0)),solo:Math.max(0,num(L.solo,0)),miss:Math.max(0,num(L.miss,0)),hint:Math.max(0,num(L.hint,0)),seen:Math.max(0,num(L.seen,0)),last:Math.max(0,num(L.last,0))}}
  if(o.words&&typeof o.words==='object')for(const w in o.words){if(!WORDS.includes(w))continue;const W=o.words[w]||{};
    out.words[w]={stage:clamp(Math.round(num(W.stage,0)),0,3),ok:Math.max(0,num(W.ok,0)),clean:Math.max(0,num(W.clean,0)),miss:Math.max(0,num(W.miss,0)),hint:Math.max(0,num(W.hint,0)),last:Math.max(0,num(W.last,0))}}
  if(o.time&&typeof o.time==='object')for(const d in o.time){if(/^\d{4}-\d{2}-\d{2}$/.test(d))out.time[d]=Math.max(0,num(o.time[d],0))}
  if(o.settings&&typeof o.settings==='object')['voice','sfx','music'].forEach(k=>{if(typeof o.settings[k]==='boolean')out.settings[k]=o.settings[k]});
  if(o.lrn&&typeof o.lrn==='object')out.lrn={v:1,at:num(o.lrn.at,0)};
  out.migratedFrom=typeof o.migratedFrom==='string'?o.migratedFrom:null;
  if(o.migratedAt)out.migratedAt=num(o.migratedAt,0);
  return out;
}
/* V2(momo_v2: {done,got,scene:{bg,items}}) → V3. V2 원본 키는 지우지 않는다. */
function migrateV2(o2){
  const sc=(o2&&o2.scene)||{};const key=BG_TO_SCENE[sc.bg]||'house';
  const out=sanitize({done:o2&&o2.done,got:o2&&o2.got,scenes:{[key]:{items:sc.items}},ui:{deco:key}});
  out.migratedFrom='momo_v2';out.migratedAt=Date.now();
  out.got.filter(w=>FOODS.includes(w)).forEach(w=>{out.words[w]={stage:1,ok:1,clean:0,miss:0,hint:0,last:0}});   // 이미 받은 음식은 한 단계 위에서 시작
  return out;
}
let storageOK=true;
function readKey(k){let raw=null;try{raw=localStorage.getItem(k)}catch(e){storageOK=false;return null}if(raw==null)return null;try{return{raw,obj:JSON.parse(raw)}}catch(e){return{raw,bad:true}}}
function loadSave(){
  const r3=readKey(KEY3);
  if(r3&&!r3.bad&&r3.obj&&r3.obj.v===3)return sanitize(r3.obj);
  if(r3&&r3.bad){try{localStorage.setItem(KEY3+'_corrupt_'+Date.now(),r3.raw)}catch(e){}}   // 깨진 원본은 따로 보관
  const rp=readKey(KEY3+'_prev');
  if(rp&&!rp.bad&&rp.obj&&rp.obj.v===3)return sanitize(rp.obj);
  const r2=readKey(KEY2);
  if(r2&&!r2.bad&&r2.obj&&typeof r2.obj==='object'){const m=migrateV2(r2.obj);S=m;dirty=true;flushSave();return m}
  return defaultSave();
}
let S=null,saveQ=false,dirty=false,lastRaw=null;
function flushSave(){
  saveQ=false;if(!S||!storageOK||!dirty)return;dirty=false;
  try{S.updated=Date.now();const raw=JSON.stringify(S);
    if(lastRaw)localStorage.setItem(KEY3+'_prev',lastRaw);
    localStorage.setItem(KEY3,raw);lastRaw=raw}catch(e){storageOK=false}
}
function save(){dirty=true;if(saveQ)return;saveQ=true;setTimeout(flushSave,0)}
addEventListener('pagehide',()=>{Study.flush();flushSave()});
const cleared=()=>S.done.filter(Boolean).length;

/* 글자별 기록: ok(맞힘) solo(도움 없이 맞힘) miss(틀림) hint(힌트) seen(본 횟수) last(최근 시점) */
function rec(letter,kind){
  if(!/^[가-힣]$/.test(letter))return;
  const L=S.letters[letter]||(S.letters[letter]={ok:0,solo:0,miss:0,hint:0,seen:0,last:0});
  L[kind]++;L.last=Date.now();save();
}
const weak=l=>{const L=S.letters[l];return L?clamp(L.miss*2+L.hint*1.2-L.solo*1.5,0,8):0};

/* 공부한 시간(활동 화면에 머문 시간, 하루 단위 초) */
const Study={t0:0,
  sync(id){const play=id==='sKitchen'||id==='sGame'||id==='sPR'||id==='sLrn'||id==='sGift';if(play){if(!this.t0)this.t0=Date.now()}else this.flush()},
  flush(){if(!this.t0||!S)return;const ms=Math.min(Date.now()-this.t0,30*60e3);this.t0=0;const k=dayKey();S.time[k]=(S.time[k]||0)+Math.round(ms/1000);save()}};

/* ════ 소리 ════ */
const Voice=(()=>{
  const synth=window.speechSynthesis;let voice=null,token=0,pending=null;
  function pick(){if(!synth)return;const v=synth.getVoices().filter(v=>v.lang&&v.lang.toLowerCase().startsWith('ko'));voice=v.find(x=>/Yuna|유나/i.test(x.name))||v[0]||null}
  if(synth){pick();try{synth.onvoiceschanged=pick}catch(e){}}
  const est=t=>600+t.length*230;
  function stop(){
    token++;let had=false;
    if(pending){const p=pending;pending=null;p.done(false);had=true}
    if(synth&&(synth.speaking||synth.pending)){try{synth.cancel()}catch(e){}had=true}
    return had;
  }
  // 말이 끝나면 true, 다른 말/이동으로 끊기면 false 로 풀리는 약속(Promise)
  function say(text,opt={}){
    if(!S||!S.settings.voice)return Promise.resolve(true);
    const had=stop();const my=token;
    return new Promise(res=>{
      let fin=false;
      const done=ok=>{if(fin)return;fin=true;clearTimeout(ft);if(pending&&pending.my===my)pending=null;res(ok)};
      const ft=setTimeout(()=>done(true),est(text)+1500);                 // 소리가 안 나오는 기기에서도 흐름이 멈추지 않게
      pending={my,done};
      if(!synth){clearTimeout(ft);setTimeout(()=>done(true),est(text)*.5);return}
      const go=()=>{if(my!==token)return;
        try{const u=new SpeechSynthesisUtterance(text);u.lang='ko-KR';if(voice)u.voice=voice;u.rate=opt.rate||.88;u.pitch=opt.pitch||1.25;
          u.onend=()=>done(true);u.onerror=()=>done(false);synth.speak(u)}catch(e){done(true)}};
      if(had)setTimeout(go,55);else go();                                  // 사파리: cancel 직후 바로 speak 하면 소리가 사라지는 문제를 피함
    });
  }
  function warm(){try{if(synth&&!warm.done){warm.done=1;const u=new SpeechSynthesisUtterance(' ');u.volume=0;synth.speak(u)}}catch(e){}}
  return{say,stop,warm};
})();
let AC=null;
function ac(){try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(notes,vol=.22){
  if(!S||!S.settings.sfx)return;const c=ac();if(!c)return;
  try{let t=c.currentTime;notes.forEach(([f,d])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(c.destination);o.start(t);o.stop(t+d+.02);t+=d*.8})}catch(e){}
}
const SFX={ding:()=>tone([[880,.15],[1175,.15],[1568,.3]]),soft:()=>tone([[392,.14],[349,.22]],.1),pop:()=>tone([[660,.07],[990,.12]],.16),
  fanfare:()=>tone([[523,.15],[659,.15],[784,.15],[1047,.4],[784,.15],[1047,.5]]),lift:()=>tone([[520,.06]],.08)};
const praise=()=>['딩동댕!','맞았어!','최고야!','반짝반짝 정답!'][Math.floor(Math.random()*4)];

/* ════ 효과(반짝이·종이꽃·날아가는 스티커) — 미리 만들어 둔 조각을 재사용 ════ */
const Fx={anims:[],
  burst(x,y,n=10){const pool=$('kFx').children,cols=['#ffc94d','#f48bbb','#a48ff0','#7cc3f0','#6fd3b0','#fff'];
    for(let i=0;i<n&&i<pool.length;i++){const el=pool[i],a=Math.PI*2*i/n+Math.random()*.4,d=70+Math.random()*60,dx=Math.cos(a)*d,dy=Math.sin(a)*d;
      el.style.color=cols[i%cols.length];el.style.left=x+'px';el.style.top=y+'px';
      this.anims.push(el.animate([{transform:'translate(0,0) scale(.2)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${dx*1.2}px,${dy*1.2+18}px) scale(0)`,opacity:0}],{duration:720,easing:'ease-out'}))}},
  confetti(){const c=['#f48bbb','#a48ff0','#7cc3f0','#6fd3b0','#ffc94d','#fff'],pool=$('confetti').children;
    for(let i=0;i<pool.length;i++){const el=pool[i];el.style.background=c[i%c.length];el.style.left=Math.random()*100+'vw';const dx=Math.random()*160-80;
      this.anims.push(el.animate([{transform:'translate3d(0,0,0) rotate(0)',opacity:1},{transform:`translate3d(${dx}px,108vh,0) rotate(720deg)`,opacity:1}],{duration:2400+Math.random()*900,delay:Math.random()*600,easing:'ease-in',fill:'none'}))}},
  fly(word,from,to){const el=$('flySticker');el.src=pic('q_'+word);
    const f=from||[innerWidth*.5,innerHeight*.42],t=to||[innerWidth*.88,innerHeight*.08],dx=t[0]-f[0],dy=t[1]-f[1];
    el.style.left=f[0]+'px';el.style.top=f[1]+'px';
    this.anims.push(el.animate([{transform:'translate(-50%,-50%) scale(.3)',opacity:0},{transform:'translate(-50%,-50%) scale(1.1)',opacity:1,offset:.3},{transform:'translate(-50%,-50%) scale(1)',opacity:1,offset:.6},{transform:`translate(calc(-50% + ${dx}px),calc(-50% + ${dy}px)) scale(.2)`,opacity:0}],{duration:1500,easing:'ease'}))},
  clear(){this.anims.forEach(a=>{try{a.cancel()}catch(e){}});this.anims=[]}};

/* ════ 화면 ════ */
const SNOW_SCREENS=new Set(['sStart','sStory','sHome','sReward']);
let cur='sStart';
const NavLock={t:-1e9,ok(ms=350){const n=performance.now();if(n-this.t<ms)return false;this.t=n;return true}};
function show(id){
  // 나가기 정리에서 오류가 나도 화면은 반드시 넘어간다(아이가 갇히지 않게). 오류는 따로 다시 던져 콘솔에 남긴다
  const leave=f=>{try{f()}catch(err){setTimeout(()=>{throw err})}};
  if(cur==='sKitchen'&&id!=='sKitchen')leave(()=>{K.drag=null;K.locked=true;KM.leave()});
  if(cur==='sPR'&&id!=='sPR')leave(prLeave);
  if(cur==='sLrn'&&id!=='sLrn')leave(lrnLeave);
  if(cur==='sParent'&&id!=='sParent')leave(parentLeave);
  if(cur==='sGift'&&id!=='sGift')leave(()=>KM.leave());
  bump();
  const p=$(cur);if(p)p.classList.remove('on');
  cur=id;$(id).classList.add('on');
  document.body.dataset.snow=SNOW_SCREENS.has(id)?'1':'0';
  Study.sync(id);
}
function snow(){const box=$('snow');for(let i=0;i<24;i++){const f=document.createElement('div');f.className='flake';const s=3+Math.random()*6;f.style.width=f.style.height=s+'px';f.style.left=Math.random()*100+'vw';f.style.animationDuration=(9+Math.random()*10)+'s';f.style.animationDelay=(-Math.random()*18)+'s';f.style.opacity=.5+Math.random()*.4;box.appendChild(f)}}
function mkPools(){
  const pf=$('pFx');for(let i=0;i<12;i++)pf.appendChild(document.createElement('i'));
  const c=$('confetti');for(let i=0;i<36;i++)c.appendChild(document.createElement('i'));
  const f=$('kFx');for(let i=0;i<12;i++)f.appendChild(document.createElement('i'));
}

function startStory(){setBg($('sStory'),'bg_house');show('sStory');$('storyText').textContent=STORY;after(200,()=>Voice.say(STORY))}
function homeLine(){const c=cleared();if(c===0)return'얼어붙은 방을 눌러봐! 어느 방부터 녹여볼까?';if(c<4)return`와! 방 ${c}개를 녹였어! 남은 방도 도와줘!`;return'인형집이 다 녹았어! 정말 최고! 어느 방에서 놀까?'}
function buildHome(){
  $('rooms').innerHTML=ROOMS.map((r,i)=>`<button class="room" data-room="${i}"><img src="${pic(r.bg)}" alt=""><span class="badge">${STAR(true)}</span><span class="label">${r.name}</span><div class="ice">${FLAKE}<small>${r.hint}</small></div></button>`).join('');
}
function goHome(){
  [...$('rooms').children].forEach((b,i)=>b.classList.toggle('done',!!S.done[i]));
  $('homeCount').innerHTML=stars(cleared(),4);$('homeText').textContent=homeLine();
  setBg($('sHome'),'bg_house');show('sHome');
  if(!PM.loading)setTimeout(()=>PM.preload(),2500);          // 놀이방에서 쓸 Rive 를 홈 화면에서 미리 준비(스플래시를 미리 지나가게)
}

/* ════ 달콤 부엌 ════ */
const K={o:null,items:[],slots:[],drag:null,locked:true,mission:null,ready:false,idle:[0,0,0],near:null};
const SLOT_Y=452;
// 담는 그릇 3종(접시·쟁반·바구니): 놓는 자리와 판정 타원. 바구니는 뒤쪽 그림 → 조각 → 앞쪽 테두리 순서로 겹쳐 안에 들어간 것처럼 보임
const VESSELS={
  plate:{noun:'접시',verb:'올려',cx:700,cy:455,rx:270,ry:120,drop:[700,432,.82]},
  tray:{noun:'쟁반',verb:'올려',cx:700,cy:455,rx:262,ry:122,drop:[700,432,.82]},
  basket:{noun:'바구니',verb:'담아',cx:700,cy:462,rx:225,ry:105,drop:[700,452,.74]}};
let PLATE=VESSELS.plate;
const KS={k:1};
function fit(){KS.k=Math.min(innerWidth/1180,innerHeight/820);$('kbox').style.setProperty('--k',KS.k);$('pbox').style.setProperty('--k',KS.k);$('lbox').style.setProperty('--k',KS.k);$('rbox').style.setProperty('--k',KS.k);{const H=Math.max(820,Math.round(innerHeight/KS.k));$('rbox').style.height=H+'px';$('rbox').style.marginTop=(-H/2)+'px'}   // 세로로 긴 화면에서는 상자를 위아래로 늘려 터치 단추 크기 자리를 만든다
  if(typeof PM!=='undefined')PM.size()}

const Momo={el:null,imgs:[],tid:0,tk:0,state:'idle',
  init(){this.el=$('kMomo');this.imgs=[...this.el.querySelectorAll('img')]},
  // 그림 번호: 0 웃음 1 윙크 2 손흔들기 3 환호 4 생각 5 잠 | 6~9 점프(웅크림·뜀·정점·착지) | 10 쿠키먹기 11 접시들기 12 하품 13 집중해서 듣기
  IDX:{idle:0,wink:1,greeting:2,encourage:2,happy:3,celebrate:3,thinking:4,sleepy:5,crouch:6,jump:7,apex:8,land:9,eat:10,carry:11,yawn:12,listening:13},
  show(i){this.imgs.forEach((im,k)=>im.classList.toggle('on',k===i))},
  set(state,ms,next){
    this.tk++;this.state=state;this.show(this.IDX[state]);
    this.el.className='';void this.el.offsetWidth;this.el.className='m-'+state;
    cancelT(this.tid);if(ms)this.tid=after(ms,()=>this.set(next||'idle'));
    if(KM.rv())KM.pose(state);
  },
  // 말하는 동안 입(웃는 입 ↔ 동그란 입)과 눈(가끔 윙크)이 번갈아 바뀌고, 음성이 끝나면 즉시 기본 자세로
  talk(p){
    if(this.state!=='idle'&&this.state!=='listening')return;
    if(KM.rv()){PM.talk(p);return}
    const my=++this.tk,base=this.IDX[this.state];let n=0;
    const loop=()=>{if(my!==this.tk)return;n++;this.show(n%5===0?1:(n%2?0:13));after(210,loop)};
    after(40,loop);
    p.then(()=>{if(my===this.tk){this.tk++;this.show(base)}});    // 음성이 끝나거나 끊기면 바로 원래 자세
  },
  // 점프: 웅크림→뜀→정점→착지 그림 전환 + 실제 위로 움직임(게임 좌표)
  jump(then){
    this.tk++;cancelT(this.tid);this.state='jump';this.el.className='m-jump';
    const seq=[['crouch',110],['jump',120],['apex',170],['land',150]];let t=0;
    seq.forEach(([st,d])=>{after(t,()=>this.show(this.IDX[st]));t+=d});
    Fx.anims.push(this.el.animate([{transform:'translateY(0)'},{transform:'translateY(0)',offset:.2},{transform:'translateY(-46px)',offset:.55},{transform:'translateY(0)'}],{duration:t,easing:'ease-out'}));
    if(KM.rv()){PM.pose('happy');for(const e of PM.kids())Fx.anims.push(e.animate([{transform:'translateY(0)'},{transform:'translateY(0)',offset:.2},{transform:'translateY(-46px)',offset:.55},{transform:'translateY(0)'}],{duration:t,easing:'ease-out'}))}
    after(t,()=>{if(then)then()});
  }};
function sayM(text,opt){const p=Voice.say(text,opt);Momo.talk(p);return p}

/* 낱말별 학습 단계: 0 재료 옮기기(소리·글자↔그림) → 1 빠진 한 글자 → 2 두 글자 조합 → 3 익힘 */
const stageOf=w=>(S.words[w]&&S.words[w].stage)||0;
function modeFor(w,i){let s=stageOf(w);const base=s;if(i>=3)s=Math.max(s,1);if(i===4&&base>=1)s=2;return s>=2?'C':s===1?'A':'B'}
function planMission(){
  const last=S.ui.lastKitchen||[];
  const ranked=FOODS.map(w=>{let s=1+weak(w[0])+weak(w[1]);const seen=S.words[w]&&S.words[w].last;
    if(!seen)s+=1.5;else s+=Math.min(2,(Date.now()-seen)/864e5*.5);
    if(last.includes(w))s-=1.2;return{w,s:s+Math.random()*1.5}}).sort((a,b)=>b.s-a.s).slice(0,5).map(x=>x.w);
  const ordered=ranked.map(w=>({w,k:stageOf(w)+(Math.random()-.5)*.9})).sort((a,b)=>a.k-b.k).map(x=>x.w);   // 쉬운 것부터
  S.ui.lastKitchen=ordered;save();
  return ordered.map((w,i)=>({word:w,mode:modeFor(w,i)}));
}
function wsample(arr,wts,n){const a=arr.slice(),w=wts.slice(),out=[];while(out.length<n&&a.length){let t=w.reduce((x,y)=>x+y,0)*Math.random(),i=0;for(;i<a.length-1&&(t-=w[i])>0;i++);out.push(a[i]);a.splice(i,1);w.splice(i,1)}return out}
function makeOrder(word,mode,vessel){
  const o={word,mode,vessel:vessel||(mode==='B'?['plate','tray','basket','basket'][Math.floor(Math.random()*4)]:Math.random()<.5?'plate':'tray'),miss:0,hintLv:0,hinted:false,done:false,assisted:false,lm:{},lh:{},t0:Date.now(),slots:[],items:[]};
  if(mode==='B'){
    o.items=shuffle([word,...pickN(FOODS.filter(w=>w!==word),2)]).map(v=>({kind:'food',value:v}));
  }else{
    const L=word.split('');let miss=[0,1];
    if(mode==='A'){const w0=1+weak(L[0]),w1=1+weak(L[1]);miss=[Math.random()*(w0+w1)<w0?0:1]}
    o.slots=L.map((l,i)=>({letter:l,locked:!miss.includes(i),filled:!miss.includes(i)}));
    const cand=FOOD_LETTERS.filter(l=>!L.includes(l));
    const d=wsample(cand,cand.map(l=>1+weak(l)),2);
    o.items=shuffle([...miss.map(i=>L[i]),...d]).map(v=>({kind:'letter',value:v}));
  }
  return o;
}
const orderLine=o=>{const w=o.word,V=VESSELS[o.vessel||'plate'];
  if(o.mode==='B')return`모모는 ${w}${eulreul(w)} 먹고 싶어! ${w}${eulreul(w)} ${V.noun}에 ${V.verb}줘!`;
  if(o.mode==='A')return`${w}${eulreul(w)} 만들어 줄래? 빠진 글자를 찾아서 ${V.noun}에 ${V.verb}줘!`;
  return`${w}! 글자 조각을 찾아서 ${w}${eulreul(w)} 만들어 줘!`};

function kitchenArt(){
  if(K.art)return;K.art=1;
  document.querySelectorAll('#kbox [data-img]').forEach(e=>e.src=pic(e.dataset.img));
  ['ck_pink','ck_sky','ck_lav','ck_mint'].forEach((k,i)=>document.documentElement.style.setProperty('--ck'+i,`url(${pic(k)})`));
  ['k_plate','k_tray','k_basket_back','k_basket_front'].forEach(k=>{const e=$('v_'+k);if(e)e.src=pic(k)});
  Momo.init();
}
function startKitchen(orders){
  kitchenArt();
  K.mission={orders:orders||planMission(),idx:0};
  show('sKitchen');setBg($('sKitchen'),'bg_kitchen');fit();KM.enter();
  Momo.set('idle');
  kBegin(true);
}
function pips(){$('kPips').innerHTML=stars(K.mission.idx,K.mission.orders.length)}
function setTilePos(it,x,y,sc=1){it.x=x;it.y=y;it.el.style.transform=`translate3d(${x}px,${y}px,0) scale(${sc})`}
function kBegin(first){
  const m=K.mission,spec=m.orders[m.idx],o=K.o=makeOrder(spec.word,spec.mode,spec.vessel);
  PLATE=VESSELS[o.vessel];$('kbox').dataset.v=o.vessel;
  K.locked=false;K.drag=null;K.near=null;pips();
  const bub=$('kBubble');bub.className=o.mode==='B'?'mB':'mL';
  $('kBubPic').src=pic('q_'+o.word);$('kBubWord').textContent=o.word;
  void bub.offsetWidth;bub.classList.add('pop');
  $('kPlate').classList.remove('glow');$('kPlate').querySelector('.dish').classList.remove('on');
  // 칸
  const sl=o.slots,n=sl.length,xs=n===2?[200,400]:[300];
  K.slots=[0,1].map(i=>{const el=$('slot'+i);const s=sl[i];
    if(!s){el.style.display='none';return null}
    el.style.opacity='';el.style.display='flex';el.style.left=(n===2?[200,400][i]:300)+'px';el.className='slot'+(s.locked?' locked filled':'');el.textContent=s.locked?s.letter:'';
    s.el=el;s.x=400+(n===2?[200,400][i]:300);s.y=SLOT_Y;return s});
  K.slots=K.slots.filter(Boolean);
  // 조각·재료
  const cnt=o.items.length,hy=o.mode==='B'?676:690,hxs=cnt===3?[590,780,970]:[525,695,865,1035];
  K.items=o.items.map((it,i)=>{const el=$('tile'+i);it.i=i;it.el=el;it.state='home';it.hx=hxs[i];it.hy=hy;
    const food=it.kind==='food';
    el.className='tile on c'+(i%4)+(food?' food':'');el.style.transition='none';el.style.opacity='';el.style.animation='none';void el.offsetWidth;el.style.animation='';el.style.animationDelay=(i*55)+'ms';
    el.querySelector('.tl').textContent=food?'':it.value;el.style.zIndex='';
    if(food){el.querySelector('.ti').src=pic('q_'+it.value);el.querySelector('.tn').textContent=it.value}
    setTilePos(it,it.hx,it.hy,1);return it});
  for(let i=cnt;i<4;i++)$('tile'+i).className='tile';
  const line=orderLine(o);
  if(first){Momo.set('greeting',1500,'listening');after(350,()=>sayM(line))}
  else{Momo.set('carry',1300,'listening');sayM(line)}                       // 주문 받을 때: 접시를 들고 오는 모모 → 귀 기울여 듣기
  kIdleReset();
}
const kTarget=()=>{const o=K.o;
  if(o.mode==='B')return{item:K.items.find(i=>i.value===o.word&&i.state==='home'),letter:null,slot:null};
  const slot=K.slots.find(s=>!s.filled);if(!slot)return null;
  return{item:K.items.find(i=>i.value===slot.letter&&i.state==='home'),letter:slot.letter,slot};
};

function kIdleReset(){
  cancelT(K.idle[0]);cancelT(K.idle[1]);cancelT(K.idle[2]);if(!K.o||K.o.done)return;
  K.idle[0]=after(9000,()=>{if(K.o&&!K.o.done&&!K.drag){Momo.set('listening');sayM(orderLine(K.o))}});
  cancelT(K.idle[2]);K.idle[2]=after(32000,()=>{if(K.o&&!K.o.done&&!K.drag){Momo.set('listening');sayM('천천히 봐도 돼!')}});     // 오래 가만히 있으면 한마디만(하품 같은 연기는 쓰지 않는다)
  K.idle[1]=after(22000,()=>{if(K.o&&!K.o.done&&!K.drag)kHint('auto')});
}

/* 끌기: 손가락 위치를 판 좌표(1180×820)로 바꿔 transform 만 갱신 → DOM 재생성 없음 */
function ptr(e){const r=$('kbox').getBoundingClientRect(),k=r.width/1180;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]}
function kDown(e){
  kIdleReset();const t=e.currentTarget,it=K.items[+t.dataset.i];
  if(K.locked||K.drag||!it||it.state!=='home'||!onIt(e,t))return;
  e.preventDefault();try{t.setPointerCapture(e.pointerId)}catch(_){}
  const[px,py]=ptr(e);K.drag={it,id:e.pointerId,ox:it.x-px,oy:it.y-py,sx:px,sy:py,moved:false};
  t.classList.remove('ret','pulse');t.classList.add('drag');t.style.transition='none';setTilePos(it,it.x,it.y,1.1);SFX.lift();
}
function kMove(e){
  const d=K.drag;if(!d||e.pointerId!==d.id)return;const[px,py]=ptr(e);
  if(!d.moved&&Math.hypot(px-d.sx,py-d.sy)>9)d.moved=true;
  setTilePos(d.it,px+d.ox,py+d.oy,1.1);
  const s=K.o.mode==='B'?null:nearSlot(d.it);
  if(s!==K.near){if(K.near)K.near.el.classList.remove('near');if(s)s.el.classList.add('near');K.near=s}
  else if(K.o.mode==='B')$('kPlate').classList.toggle('glow',inPlate(d.it));
}
function kUp(e){
  const d=K.drag;if(!d||e.pointerId!==d.id)return;K.drag=null;
  if(K.near){K.near.el.classList.remove('near');K.near=null}
  const it=d.it;it.el.classList.remove('drag');if(K.o.mode==='B')$('kPlate').classList.remove('glow');
  if(K.locked){kReturn(it);return}
  if(!d.moved||e.type==='pointercancel'){kReturn(it);if(e.type!=='pointercancel')Voice.say(it.value);return}      // 톡 건드리면 소리만 들려줌
  const o=K.o;
  if(o.mode==='B'){if(inPlate(it)){it.value===o.word?kPlace(it,null,false):kWrong(it,null)}else kReturn(it)}
  else{const s=nearSlot(it);if(!s)kReturn(it);else it.value===s.letter?kPlace(it,s,false):kWrong(it,s)}
}
const inPlate=it=>{const dx=(it.x-PLATE.cx)/PLATE.rx,dy=(it.y-PLATE.cy)/PLATE.ry;return dx*dx+dy*dy<1};
function nearSlot(it){let best=null,bd=125;for(const s of K.slots){if(s.filled)continue;const d=Math.hypot(it.x-s.x,it.y-s.y);if(d<bd){bd=d;best=s}}return best}
function kReturn(it){it.el.classList.add('ret');it.el.style.transition='transform .3s cubic-bezier(.2,.9,.3,1.1)';setTilePos(it,it.hx,it.hy,1)}

function kPlace(it,slot,assisted){
  const o=K.o;if(o.done)return;
  it.state='placed';it.el.classList.remove('drag','ret','pulse');it.el.classList.add('placed');it.el.style.transition='transform .17s cubic-bezier(.3,1.4,.5,1)';
  o.hintLv=0;if(assisted)o.assisted=true;
  K.items.forEach(i=>i.el.classList.remove('pulse'));K.slots.forEach(s=>s.el.classList.remove('glow'));$('kPlate').classList.remove('glow');
  if(o.mode==='B'){
    setTilePos(it,PLATE.drop[0],PLATE.drop[1],PLATE.drop[2]);SFX.pop();Fx.burst(PLATE.drop[0],PLATE.drop[1]);kComplete();
  }else{
    slot.filled=true;slot.el.classList.add('filled');slot.el.classList.remove('near');setTilePos(it,slot.x,slot.y,1);SFX.pop();Fx.burst(slot.x,slot.y,8);
    const L=slot.letter,solo=!o.lm[L]&&!o.lh[L]&&!assisted;rec(L,'ok');if(solo)rec(L,'solo');
    if(K.slots.every(s=>s.filled))kComplete();else{Voice.say(L);Momo.set('wink',900,'listening');kIdleReset()}
  }
}
function kWrong(it,slot){
  const o=K.o;o.miss++;SFX.soft();kReturn(it);Momo.set('encourage',1500);
  if(slot){o.lm[slot.letter]=1;rec(slot.letter,'miss')}
  const lv=o.hintLv=Math.min(4,o.hintLv+1);
  if(lv===1){
    if(o.mode==='B')Voice.say(`이건 ${it.value}야. ${o.word}${eulreul(o.word)} 찾아줘!`,{rate:.85});
    else Voice.say(`${o.word}! 다시 한 번 들어봐! ${o.word[0]}... ${o.word[1]}...`,{rate:.8});
  }else kHintStep(lv,'wrong');
  kIdleReset();
}
function kHint(why){const o=K.o;if(!o||o.done||K.locked)return;o.hintLv=Math.min(4,o.hintLv+1);kHintStep(o.hintLv,why);kIdleReset()}
function kHintStep(lv,why){
  const o=K.o,t=kTarget();if(!t)return;
  if(why!=='wrong'||lv>=3){o.hinted=true;if(t.letter){o.lh[t.letter]=1;rec(t.letter,'hint')}}
  Momo.set('thinking',2200);
  if(lv===1){                                                     // 1단계: 소리를 천천히 다시
    Voice.say(o.mode==='B'?`${o.word}! ${o.word}${eulreul(o.word)} 찾아줘!`:`${o.word[0]}... ${o.word[1]}... ${o.word}!`,{rate:.7});
  }else if(lv===2){                                               // 2단계: 글자 소리를 알려주고 후보 하나 흐리게
    const need=new Set(K.slots.filter(s=>!s.filled).map(s=>s.letter));          // 아직 필요한 글자는 절대 흐리게 하지 않음
    const wrong=K.items.filter(i=>i.state==='home'&&i!==t.item&&!need.has(i.value)&&!i.el.classList.contains('dim'));
    if(wrong.length>1||(wrong.length===1&&o.mode==='B'))wrong[0].el.classList.add('dim');
    Voice.say(o.mode==='B'?`${o.word[0]}로 시작하는 ${o.word}!`:`${t.letter}! ${t.letter} 글자를 찾아봐!`,{rate:.8});
  }else if(lv===3){                                               // 3단계: 정답 조각과 칸이 반짝
    if(t.item)t.item.el.classList.add('pulse');if(t.slot)t.slot.el.classList.add('glow');else $('kPlate').classList.add('glow');
    Voice.say('여기 있어!',{rate:.85});
  }else{                                                          // 4단계: 모모가 같이 놓아줌
    Voice.say('모모가 도와줄게!',{rate:.85});
    if(t.item){const it=t.item,s=t.slot;it.el.classList.add('ret');it.el.classList.remove('dim');
      it.el.style.transition='transform .5s cubic-bezier(.3,.9,.3,1)';setTilePos(it,it.x,it.y-60,1.15);
      after(520,()=>kPlace(it,s,true))}
  }
}
async function kComplete(){
  const o=K.o;if(o.done)return;o.done=true;K.locked=true;kIdleReset();const ep=EP,w=o.word;
  SFX.ding();Momo.jump(()=>Momo.set(K.mission.idx>=K.mission.orders.length-1?'celebrate':'eat',2200));
  if(o.mode!=='B'){                                   // 글자 낱말: 글자 조각은 접시 속으로 사라지고 음식이 나타남
    const dish=$('kPlate').querySelector('.dish');dish.src=pic('q_'+w);dish.classList.add('on');
    K.items.forEach(it=>{if(it.state==='placed'){it.el.style.transition='opacity .3s .2s';it.el.style.opacity=0}});
    K.slots.forEach(sl=>{if(sl.locked)sl.el.style.opacity=0});
  }
  const bub=$('kBubble');bub.classList.add('done');bub.classList.remove('mB');bub.classList.add('mL');
  // 기록
  const W=S.words[w]||(S.words[w]={stage:0,ok:0,clean:0,miss:0,hint:0,last:0});
  const clean=!o.miss&&!o.hinted&&!o.assisted,ms=o.mode==='B'?0:o.mode==='A'?1:2;
  W.ok++;W.miss+=o.miss;if(o.hinted||o.assisted)W.hint++;W.last=Date.now();
  if(clean){W.clean++;W.stage=Math.max(W.stage,Math.min(3,ms+1))}else if(o.miss>=3&&W.stage>ms)W.stage=ms;
  if(o.mode==='B')w.split('').forEach(l=>rec(l,'seen'));
  const isNew=!S.got.includes(w);RW.earn(w);if(isNew){if(!S.got.includes(w))S.got.push(w);const r=$('kPlate').getBoundingClientRect(),p=$('kPips').getBoundingClientRect();Fx.fly(w,[r.left+r.width/2,r.top+r.height*.35],[p.left+p.width/2,p.top+p.height/2])}
  save();
  const t0=performance.now();
  await Voice.say(`${praise()} ${w}! ${isNew?'스티커를 받았어!':'맛있겠다!'}`);
  if(ep!==EP)return;
  const rest=Math.max(0,1000-(performance.now()-t0));if(rest)await sleep(rest);
  if(ep!==EP)return;
  const m=K.mission;m.idx++;
  if(m.idx>=m.orders.length){pips();roomClear(0)}else kBegin(false);
}

/* ════ 다른 방 (V2 놀이 방식 유지 — 4차에서 확장. 안정성만 보강) ════ */
let G=null,lastRoom=0;
function playRoom(i){
  if(!NavLock.ok())return;lastRoom=i;const r=ROOMS[i];
  if(r.type==='kitchen')return startKitchen();
  G={room:i,qs:r.type==='trace'?TRACE.slice():r.type==='listen'?pickN(POOL,5):pickN(WORDS,5),idx:0,lock:false};
  if(r.type==='trace'){                                                   // 반짝 음악방: 먼저 건반 3번(소리 듣고 찾기), 이어서 따라쓰기 5번
    G.keys=shuffle([...TRACE,...pickN(POOL.filter(x=>!TRACE.includes(x)),3)]);
    G.qs=[...pickN(G.keys,3).map(x=>'K:'+x),...TRACE];
  }
  $('gTitle').textContent=r.name;setBg($('sGame'),r.bg);show('sGame');nextQ();
}
const options=(ans,n)=>shuffle([ans,...pickN(POOL.filter(x=>x!==ans),n-1)]);
function nextQ(){
  $('gStars').innerHTML=stars(G.idx,G.qs.length);
  if(G.idx>=G.qs.length)return roomClear(G.room);
  G.lock=false;
  const r=ROOMS[G.room],q=G.qs[G.idx],st=$('gStage');
  if(r.type==='finish'){
    const w=q;
    st.innerHTML=`<div class="card"><img class="pic" src="${img('q_'+w)}" alt="">
      <div class="word"><div class="cell">${w[0]}</div><div class="cell q">?</div></div>
      <div class="opts">${options(w[1],3).map(o=>`<button class="opt" data-v="${o}">${o}</button>`).join('')}</div>
      <button class="btn ghost small" style="margin-top:22px" data-say="${w}"><i data-ic="sound"></i>들어보기</button></div>`;
    G.ans=w[1];G.word=w;Voice.say(`${w}! 빈칸에 들어갈 글자는?`);
  }else if(r.type==='listen'){
    st.innerHTML=`<div class="card"><img class="pic" src="${img('momo_sleep')}" alt="" style="width:clamp(130px,17vw,170px);height:auto">
      <p class="prompt">모모가 잠꼬대로 말한 글자를 찾아줘!</p>
      <div class="opts">${options(q,4).map(o=>`<button class="opt" data-v="${o}">${o}</button>`).join('')}</div>
      <button class="btn sky small" style="margin-top:22px" data-say="${q}"><i data-ic="sound"></i>다시 듣기</button></div>`;
    G.ans=q;G.word=q;Voice.say(`${q}! ${q}를 찾아줘!`);
  }else if(typeof q==='string'&&q.startsWith('K:'))keysQ(q.slice(2),st);
  else traceQ(q,st);
  icons(st);
}
const NOTE_HZ=[262,294,330,349,392,440,494,523];      // 도 레 미 파 솔 라 시 도
function keysQ(ans,st){
  st.innerHTML=`<div class="card" style="padding:20px 24px 24px"><p class="prompt">소리를 듣고 같은 글자 건반을 눌러줘!</p>
    <div id="kbWrap"><img src="${img('kb_frame')}" alt="">${KB.cells.map((c,i)=>`<button class="kbk" data-v="${G.keys[i]}" data-i="${i}" style="left:${c[0]*100}%;top:${c[1]*100}%;width:${c[2]*100}%;height:${c[3]*100}%">${G.keys[i]}</button>`).join('')}</div>
    <button class="btn sky small" style="margin-top:22px" data-say="${ans}"><i data-ic="sound"></i>다시 듣기</button></div>`;
  document.documentElement.style.setProperty('--kbp',`url(${pic('kb_pressed')})`);
  G.ans=ans;G.word=ans;Voice.say(`${ans}! 건반에서 ${ans}를 눌러줘!`);
}
/* 브라우저의 터치 보정은 선택지 사이 틈이나 바깥을 누른 것을 옆 선택지로 넘긴다. 누른 좌표가 그 선택지 안일 때만 받는다(바깥은 아무 일도 없음) */
function onIt(e,b){
  let press=null,m=new DOMMatrix();            // 선택지와 바깥 상자들의 회전·확대(이동은 빼고). 감싸는 사각형은 기울어진 카드보다 넓어서 그대로 쓰지 않는다
  for(let n=b;n&&n!==document.documentElement;n=n.parentElement){const c=getComputedStyle(n);let t=new DOMMatrix();
    if(c.rotate&&c.rotate!=='none')t=t.rotate(parseFloat(c.rotate));
    if(c.scale&&c.scale!=='none'){const[x,y]=c.scale.split(' ').map(Number);t=t.scale(x,y==null?x:y)}
    if(c.transform!=='none'){const f=new DOMMatrix(c.transform);t=t.multiply(f);
      // 선택지 자신의 CSS 이동은 눌림 표시(살짝 내려감)라 판정에서 뺀다. 직전 터치의 눌림·돌아오는 중인 값이 남으면 카드 아래 바깥이 안으로 잡힌다
      if(n===b&&!b.style.transform)press=f}
    m=t.multiply(m)}
  const r=b.getBoundingClientRect(),px=press?m.a*press.e+m.c*press.f:0,py=press?m.b*press.e+m.d*press.f:0,dx=e.clientX-(r.left+r.width/2-px),dy=e.clientY-(r.top+r.height/2-py),det=m.a*m.d-m.b*m.c;if(!det)return false;
  const x=(m.d*dx-m.c*dy)/det,y=(m.a*dy-m.b*dx)/det,tol=.25/Math.sqrt(Math.abs(det));     // 좌표를 반대로 돌려 카드 자체 좌표로. 허용은 계산 오차만큼(화면 0.25px)
  const cb=getComputedStyle(b),exact=cb.boxSizing==='border-box';       // offsetWidth 는 정수로 반올림돼 최대 0.5px 어긋난다
  const w=(exact&&parseFloat(cb.width)||b.offsetWidth)/2,h=(exact&&parseFloat(cb.height)||b.offsetHeight)/2,ax=Math.abs(x),ay=Math.abs(y);if(ax>w+tol||ay>h+tol)return false;
  const br=getComputedStyle(b).borderTopLeftRadius,rad=Math.min(w,h,br.endsWith('%')?parseFloat(br)/100*2*Math.min(w,h):parseFloat(br)||0);   // 둥근 모서리 바깥의 빈 곳도 바깥이다
  return ax<=w-rad||ay<=h-rad||Math.hypot(ax-w+rad,ay-h+rad)<=rad+tol}
$('gStage').addEventListener('pointerdown',e=>{
  const b=e.target.closest('.opt,.kbk');if(!b||!G||G.lock||b.classList.contains('soft'))return;
  if(!onIt(e,b))return;
  if(b.classList.contains('kbk')){b.classList.add('down');setTimeout(()=>b.classList.remove('down'),180);tone([[NOTE_HZ[+b.dataset.i],.4]],.2)}
  if(b.dataset.v===G.ans){
    G.lock=true;b.classList.add('right');if(!b.classList.contains('kbk'))SFX.ding();
    const cell=document.querySelector('#gStage .cell.q');if(cell){cell.textContent=G.ans;cell.classList.remove('q')}
    rec(G.ans,'ok');
    const ep=EP,w=G.word,isNew=WORDS.includes(w)&&!S.got.includes(w);RW.earn(w);
    if(isNew){if(!S.got.includes(w))S.got.push(w);save();Fx.fly(w)}
    (async()=>{const t0=performance.now();await Voice.say(praise()+' '+w+(isNew?'! 스티커를 받았어!':''));if(ep!==EP)return;
      const rest=Math.max(0,700-(performance.now()-t0));if(rest)await sleep(rest);if(ep!==EP)return;G.idx++;nextQ()})();
  }else{                                  // 틀려도 흔들거나 소리 내지 않고, 그 버튼만 연하게 하고 올바른 소리를 다시 들려줌
    b.classList.add('soft');rec(G.ans,'miss');SFX.soft();Voice.say(`${G.word}! 다시 들어봐!`,{rate:.8});
  }
});
$('gStage').addEventListener('click',e=>{
  const s=e.target.closest('[data-say]');if(s)Voice.say(s.dataset.say);
  if(e.target.closest('[data-act="clear"]'))clearTrace();
  if(e.target.closest('[data-act="check"]'))checkTrace();
});
let pen='#f48bbb';
function traceQ(ch,st){
  st.innerHTML=`<div class="card"><p class="prompt">손가락으로 <b>${ch}</b> 를 따라 써봐!</p>
   <div class="traceRow"><div class="traceWrap"><canvas id="cG" width="600" height="600"></canvas><canvas id="cU" width="600" height="600"></canvas></div>
   <div class="colors">${['#f48bbb','#4b9bd2','#a48ff0','#3fae89','#ffb92e'].map(c=>`<div class="col ${c===pen?'on':''}" style="background:${c}" data-c="${c}"></div>`).join('')}</div></div>
   <div class="homebtns" style="margin-top:18px">
     <button class="btn ghost small" data-act="clear"><i data-ic="erase"></i>지우기</button>
     <button class="btn small" data-act="check"><i data-ic="check"></i>다 썼어!</button></div></div>`;
  const draw=()=>{const c=$('cG');if(!c)return;const g=c.getContext('2d');g.clearRect(0,0,600,600);g.fillStyle='#ece5f8';g.textAlign='center';g.textBaseline='middle';g.font='440px Jua';g.fillText(ch,300,322)};
  draw();if(document.fonts)document.fonts.load('440px Jua').then(draw,draw);
  const u=$('cU'),x=u.getContext('2d');x.lineCap='round';x.lineJoin='round';x.lineWidth=46;
  let drawing=false,last=null;
  const pt=e=>{const r=u.getBoundingClientRect();return[(e.clientX-r.left)*600/r.width,(e.clientY-r.top)*600/r.height]};
  u.onpointerdown=e=>{drawing=true;last=pt(e);u.setPointerCapture(e.pointerId);x.strokeStyle=pen;x.beginPath();x.moveTo(...last);x.lineTo(last[0]+.1,last[1]);x.stroke()};
  u.onpointermove=e=>{if(!drawing)return;const p=pt(e);x.strokeStyle=pen;x.beginPath();x.moveTo(...last);x.lineTo(...p);x.stroke();last=p};
  u.onpointerup=u.onpointercancel=()=>drawing=false;
  st.querySelectorAll('.col').forEach(c=>c.onpointerdown=()=>{pen=c.dataset.c;st.querySelectorAll('.col').forEach(d=>d.classList.toggle('on',d===c))});
  G.ans=ch;G.word=ch;Voice.say(`${ch}! 손가락으로 ${ch}를 따라 써볼까?`);
}
function clearTrace(){const u=$('cU');if(u)u.getContext('2d').clearRect(0,0,600,600)}
function checkTrace(){
  if(!G||G.lock)return;G.lock=true;                            // 중복 눌림 방지
  const g=$('cG').getContext('2d').getImageData(0,0,600,600).data,u=$('cU').getContext('2d').getImageData(0,0,600,600).data;
  let tot=0,hit=0,out=0;
  for(let i=0;i<g.length;i+=28){const inG=g[i+3]>0,inU=u[i+3]>0;if(inG){tot++;if(inU)hit++}else if(inU)out++}
  if(hit/Math.max(tot,1)>.55&&out<tot*1.6){
    SFX.ding();rec(G.ans,'ok');const ep=EP;
    (async()=>{await Voice.say('우와! 예쁘게 썼어!');if(ep!==EP)return;await sleep(300);if(ep!==EP)return;G.idx++;nextQ()})();
  }else{G.lock=false;SFX.soft();Voice.say('조금만 더 칠해볼까? 연한 글자를 꽉 채워봐!')}
}
function roomClear(i){
  S.done[i]=true;save();const r=ROOMS[i];lastRoom=i;
  $('rTitle').textContent=`${r.name} 얼음이 녹았어!`;
  $('rText').innerHTML='방이 반짝반짝 돌아왔어!<br>이제 이 방도 스티커로 꾸밀 수 있어.'+(cleared()===4?'<br>인형집이 다 녹았어! 정말 최고!':'');
  setBg($('sReward'),r.bg);show('sReward');
  const m=$('rMomo');m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop');
  SFX.fanfare();Fx.confetti();Voice.say(`우와! ${r.name} 얼음이 녹았어! 고마워!`);
}

/* ════ 꾸미기 — 방마다 따로 저장(S.scenes[방]) ════ */
const DECO=[['house',-1],['kitchen',0],['bed',1],['music',2],['dress',3]];
const D={sel:null,els:new Map(),built:false};
const scn=()=>S.scenes[S.ui.deco];
function hasSticker(k){if(k.startsWith('q_'))return S.got.includes(k.slice(2));if(k.startsWith('d_'))return !!S.done[3];if(k.startsWith('b_'))return !!S.done[1];if(k.startsWith('kd_'))return !!S.done[0];if(k.startsWith('mu_'))return !!S.done[2];return true}
const lockedLine=k=>k.startsWith('kd_')?'이 물건은 달콤 부엌 얼음을 녹이면 생겨!':k.startsWith('mu_')?'이 악기는 반짝 음악방 얼음을 녹이면 생겨!':k.startsWith('d_')?'이 옷은 드레스룸 얼음을 녹이면 생겨!':k.startsWith('b_')?'이 물건은 꿈나라 침실 얼음을 녹이면 생겨!':'이 스티커는 글자 게임에서 맞히면 생겨!';
function openDeco(){
  if(!NavLock.ok())return;show('sPlay');
  if(!D.built){D.built=true;
    $('bgTray').innerHTML=DECO.map(([key])=>`<button class="bgb" data-deco="${key}"><img src="${img(SCENE_BG[key])}" alt=""></button>`).join('');
    $('stTray').innerHTML=stickerKeys().map(k=>`<button data-st="${k}"><img src="${img(k)}" alt=""></button>`).join('')}
  refreshTrays();renderScene();Voice.say('스티커를 눌러서 방에 붙여봐!');
}
function refreshTrays(){
  [...$('bgTray').children].forEach((b,i)=>{const[key,ri]=DECO[i];b.classList.toggle('on',S.ui.deco===key);b.classList.toggle('lock',!(ri<0||S.done[ri]))});
  [...$('stTray').children].forEach((b,i)=>{const has=hasSticker(b.dataset.st);b.classList.toggle('lock',!has);b.style.order=has?i:i+1000});   // 가진 스티커를 앞에
}
function renderScene(){
  const sc=$('scene');sc.style.backgroundImage=`url(${img(SCENE_BG[S.ui.deco])})`;sc.replaceChildren();D.els.clear();D.sel=null;
  scn().items.forEach(mkItem);
}
function mkItem(it){
  const sc=$('scene'),el=document.createElement('div');el.className='placed';el.style.left=it.x+'%';el.style.top=it.y+'%';el.style.width=15*it.s+'%';
  el.innerHTML=`<img src="${img(it.k)}" alt="">`;sc.appendChild(el);D.els.set(it,el);
  el.onpointerdown=e=>{
    e.preventDefault();selItem(it);el.setPointerCapture(e.pointerId);const r=sc.getBoundingClientRect();
    el.onpointermove=m=>{it.x=clamp((m.clientX-r.left)/r.width*100,0,100);it.y=clamp((m.clientY-r.top)/r.height*100,0,100);el.style.left=it.x+'%';el.style.top=it.y+'%'};
    el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null;save()};
  };
  return el;
}
function selItem(it){D.sel=it;D.els.forEach((el,k)=>el.classList.toggle('sel',k===it))}
function addSticker(k){
  if(!hasSticker(k)){SFX.soft();Voice.say(lockedLine(k));return}
  const s=scn();if(s.items.length>=40){Voice.say('스티커가 가득 찼어! 몇 개 떼어볼까?');return}
  const it={k,x:30+Math.random()*40,y:40+Math.random()*30,s:1};s.items.push(it);save();mkItem(it);selItem(it);SFX.pop();
}
function toolSel(f){const it=D.sel;if(!it)return;it.s=clamp(it.s*f,.5,3);D.els.get(it).style.width=15*it.s+'%';save()}
function delSel(){const it=D.sel;if(!it)return;const s=scn();s.items.splice(s.items.indexOf(it),1);D.els.get(it).remove();D.els.delete(it);D.sel=null;save()}
function clearScene(){const s=scn();if(!s.items.length)return;if(confirm('이 방의 스티커를 다 뗄까요?')){s.items=[];save();renderScene()}}
$('bgTray').addEventListener('click',e=>{const b=e.target.closest('[data-deco]');if(!b)return;const key=b.dataset.deco,ri=DECO.find(d=>d[0]===key)[1];
  if(ri>=0&&!S.done[ri]){SFX.soft();Voice.say('이 방은 아직 얼어 있어! 먼저 얼음을 녹여줘!');return}
  S.ui.deco=key;save();refreshTrays();renderScene()});
$('stTray').addEventListener('click',e=>{const b=e.target.closest('[data-st]');if(b)addSticker(b.dataset.st)});
document.querySelector('.tools').addEventListener('click',e=>{const b=e.target.closest('[data-tool]');if(!b)return;
  ({big:()=>toolSel(1.2),small:()=>toolSel(1/1.2),del:delSel,clear:clearScene})[b.dataset.tool]()});

/* ════ 스티커 북 ════ */
function openBook(){
  if(!NavLock.ok())return;
  $('bookCount').textContent=`모은 스티커 ${S.got.length} / ${WORDS.length}`;
  $('book').innerHTML=WORDS.map(w=>{const ok=S.got.includes(w);return`<div class="slotb ${ok?'got':'no'}" ${ok?`data-say="${w}"`:''}><img src="${img('q_'+w)}" alt=""><b>${ok?w:'?'}</b></div>`}).join('');
  show('sBook');Voice.say(S.got.length?'나의 스티커 북이야! 스티커를 누르면 읽어줄게!':'글자 게임에서 맞히면 스티커가 생겨!');
}
$('book').addEventListener('click',e=>{const s=e.target.closest('[data-say]');if(s)Voice.say(s.dataset.say)});
/* 처음부터(엄마용): 3초 꾹 + 확인. 지우기 전에 현재 데이터를 따로 보관한다. */
function doReset(){
  if(!confirm('처음부터 다시 할까요? 스티커와 기록이 모두 사라져요. (엄마용)\n※ 지우기 전의 기록은 이 기기에 따로 보관돼요.'))return;
  try{localStorage.setItem('momo_v3_before_reset',JSON.stringify(S))}catch(e){}
  try{localStorage.setItem('momo_v32_play_before_reset',JSON.stringify(P))}catch(e){}
  S=defaultSave();save();flushSave();P=pDefault();pSave();RW.reset();D.built=false;goHome();
}

/* ════ 시작 ════ */
function wire(){
  document.addEventListener('click',e=>{
    const g=e.target.closest('[data-go]');
    if(g){if(!NavLock.ok(250))return;g.dataset.go==='sHome'?goHome():show(g.dataset.go)}
  });
  document.addEventListener('pointerdown',()=>{ac();Voice.warm()},{once:true,capture:true});
  $('bStart').onclick=()=>{if(NavLock.ok())startStory()};
  $('bStoryAgain').onclick=()=>Voice.say(STORY);
  $('bStoryGo').onclick=()=>{if(NavLock.ok())goHome()};
  $('bHomeSay').onclick=()=>Voice.say(homeLine());
  $('rooms').addEventListener('click',e=>{const b=e.target.closest('.room');if(b)playRoom(+b.dataset.room)});
  $('bDeco').onclick=openDeco;$('bDeco2').onclick=openDeco;$('bBook').onclick=openBook;
  $('bAgain').onclick=()=>playRoom(lastRoom);
  $('bPlaySay').onclick=()=>Voice.say('스티커를 눌러서 방에 붙여봐! 손가락으로 옮길 수 있어!');
  // 부엌
  $('kBack').onclick=()=>{if(NavLock.ok(250))goHome()};
  $('kSay').onpointerdown=()=>{if(K.o){Momo.set('listening');sayM(orderLine(K.o));kIdleReset()}};
  $('kHint').onpointerdown=()=>kHint('button');
  for(let i=0;i<4;i++){const t=$('tile'+i);t.addEventListener('pointerdown',kDown);t.addEventListener('pointermove',kMove);t.addEventListener('pointerup',kUp);t.addEventListener('pointercancel',kUp)}
  // 엄마용 초기화 3초 꾹
  const rb=$('resetBtn');let ht=0;
  const stopHold=()=>{clearTimeout(ht);rb.classList.remove('hold')};
  rb.addEventListener('pointerdown',()=>{rb.classList.add('hold');ht=setTimeout(()=>{stopHold();doReset()},2400)});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>rb.addEventListener(ev,stopHold));
  addEventListener('resize',fit);addEventListener('orientationchange',fit);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){Study.flush();Voice.stop();flushSave()}else Study.sync(cur)});
}
async function boot(){
  RW.backup();S=loadSave();P=pLoad();RW.load();lrnLoad();
  document.querySelectorAll('[data-img]').forEach(e=>{if(!e.closest('#kbox'))e.src=pic(e.dataset.img)});   // 부엌 그림은 부엌에 처음 들어갈 때 풀기
  icons();mkPools();buildHome();snow();fit();wire();prWire();lrnWire();
  setBg($('sStart'),'bg_house');
  await predecode(['bg_house','mp_smile']);
  document.body.classList.add('ready');
  const idle=window.requestIdleCallback||(f=>setTimeout(f,200));
  // 방마다 필요한 그림만 한가할 때 미리 해독: 부엌(제일 먼저) → 나머지 방(스티커·꾸미기 아이템은 열 때)
  idle(async()=>{await predecode(['bg_kitchen',...MP,'mj_crouch','mj_jump','mj_apex','mj_land','md_eat','md_plate','md_yawn','md_listen',...FOODS.map(w=>'q_'+w),'k_plate','k_tray','k_basket_back','k_basket_front','ck_pink','ck_sky','ck_lav','ck_mint']);
    await predecode(['bg_bed','bg_music','bg_dress','mp_cheer','momo','momo_think','momo_cheer','momo_sleep','kb_frame','kb_pressed']);
    predecode([...WORDS.map(w=>'q_'+w),...DRESS_ITEMS,...BED_ITEMS,...KITCHEN_ITEMS,...MUSIC_ITEMS])});
}
/* ════════════════════════════════════════════════════════════════
   V3.2 시제품: 모모의 놀이방 (방 1개 · 글자 3개: 우유·빵·공)
   구조: 날짜 도구 → 저장(momo_v32_play, 따로 보관) → 그림(자리표시 포함) → 모모(Rive/스프라이트) → 퍼즐 → 힌트 → 반응 → 보관함 → 공 놀이
   ════════════════════════════════════════════════════════════════ */
const PKEY='momo_v32_play';
const PCTX=[{bg:'bg_bed',vessel:'tray',place:'모모 방'},{bg:'bg_kitchen',vessel:'plate',place:'부엌'},{bg:'bg_music',vessel:'basket',place:'음악방'}];
// 글자 3개. art = 그림 키(없으면 자리표시). 진짜 그림이 오면 IMG[art] 만 생기면 자동 교체된다.
const PW={
 '우유':{L:['우','유'],art:'q_우유',easy:['마','고','나','사'],sim:{우:['오','구'],유:['이','규']},react:'drink',need:'모모가 목이 말라!',cheer:'꿀꺽꿀꺽! 우유 맛있다!'},
 '빵':{L:['빵'],art:'obj_bread',easy:['마','사','나'],sim:{빵:['방','팡','뻥']},react:'eat',need:'모모는 배가 고파!',cheer:'냠냠! 빵 맛있다!'},
 '공':{L:['공'],art:'obj_ball',easy:['마','사','바'],sim:{공:['강','콩','곰']},react:'play',need:'모모는 심심해!',cheer:'공이다! 신난다!'}};
const PWORDS=Object.keys(PW);
const PI=[1,2,4,7];                                   // 복습 간격(일): 처음 복습은 다음 날(어제 배운 것), 이어서 2·4·7일 뒤
const dayNum=k=>{const[a,b,c]=k.split('-').map(Number);return Math.round(Date.UTC(a,b-1,c)/864e5)};
const addDay=(k,n)=>{const[a,b,c]=k.split('-').map(Number);return dayKey(new Date(a,b-1,c+n,12).getTime())};

/* ── 저장: momo_v3(V3.1과 같은 형식)는 그대로 두고, 새 기록은 별도 키에 둔다 → V3.1/V3.2 서로 기록을 깨뜨리지 않음 ── */
let P=null,pRaw=null;
const pDefault=()=>({v:1,created:Date.now(),updated:Date.now(),words:{},box:{},log:[]});
function pSanitize(o){
  const out=pDefault();if(!o||typeof o!=='object')return out;
  out.created=num(o.created,out.created);
  if(o.words&&typeof o.words==='object')for(const w of PWORDS){const r=o.words[w];if(!r||typeof r!=='object')continue;
    out.words[w]={learned:/^\d{4}-\d{2}-\d{2}$/.test(r.learned)?r.learned:'',first:Math.max(0,num(r.first,0)),lastDay:/^\d{4}-\d{2}-\d{2}$/.test(r.lastDay)?r.lastDay:'',
      reviews:Math.max(0,Math.round(num(r.reviews,0))),ok:Math.max(0,num(r.ok,0)),miss:Math.max(0,num(r.miss,0)),hint:Math.max(0,num(r.hint,0)),hintMax:clamp(Math.round(num(r.hintMax,0)),0,3),
      lastCtx:clamp(Math.round(num(r.lastCtx,0)),0,2),lastPos:clamp(Math.round(num(r.lastPos,0)),0,3),lastMiss:clamp(Math.round(num(r.lastMiss,-1)),-1,1)};
    if(!out.words[w].learned)delete out.words[w]}
  if(o.box&&typeof o.box==='object')for(const w of PWORDS){const b=o.box[w];if(b&&typeof b==='object')out.box[w]={ts:Math.max(0,num(b.ts,0)),plays:Math.max(0,Math.round(num(b.plays,0)))}}
  if(Array.isArray(o.log))out.log=o.log.filter(e=>e&&PWORDS.includes(e.w)&&/^\d{4}-\d{2}-\d{2}$/.test(e.day)).slice(-300).map(e=>({ts:num(e.ts,0),day:e.day,w:e.w,kind:e.kind==='review'?'review':'learn',ctx:clamp(Math.round(num(e.ctx,0)),0,2),
    mode:String(e.mode||'').slice(0,2),miss:Math.max(0,num(e.miss,0)),hints:(Array.isArray(e.hints)?e.hints:[]).map(h=>clamp(Math.round(num(h,0)),1,3)).slice(0,12),auto:Math.max(0,num(e.auto,0)),assist:!!e.assist,ms:Math.max(0,num(e.ms,0)),pos:clamp(Math.round(num(e.pos,0)),0,3)}));
  return out;
}
function pLoad(){
  const r=readKey(PKEY);
  if(r&&!r.bad&&r.obj&&r.obj.v===1){pRaw=r.raw;return pSanitize(r.obj)}
  if(r&&r.bad){try{localStorage.setItem(PKEY+'_corrupt_'+Date.now(),r.raw)}catch(e){}}
  const rp=readKey(PKEY+'_prev');if(rp&&!rp.bad&&rp.obj&&rp.obj.v===1)return pSanitize(rp.obj);
  return pDefault();
}
function pSave(){if(!storageOK)return;try{P.updated=Date.now();const raw=JSON.stringify(P);if(pRaw)localStorage.setItem(PKEY+'_prev',pRaw);localStorage.setItem(PKEY,raw);pRaw=raw}catch(e){}}
function pDue(){const n=dayNum(dayKey());return PWORDS.filter(w=>{const r=P.words[w];return r&&r.learned&&r.lastDay&&n-dayNum(r.lastDay)>=PI[Math.min(r.reviews,3)]}).sort((a,b)=>dayNum(P.words[a].lastDay)-dayNum(P.words[b].lastDay))}
const pLearned=w=>!!(P.words[w]&&P.words[w].learned);

/* ── 그림: 있으면 진짜 그림, 없으면 "임시" 자리표시(캔버스로 그림) ── */
const PH={};let phFont=false;
function phUrl(w){
  if(PH[w])return PH[w];
  const c=document.createElement('canvas');c.width=c.height=320;const g=c.getContext('2d'),ball=w==='공',col=ball?['#d6ecff','#7cb8e6']:['#ffe8c4','#e0a45e'];
  g.fillStyle=col[0];g.beginPath();if(ball)g.arc(160,160,128,0,7);else g.roundRect(32,32,256,256,78);g.fill();
  g.setLineDash([18,13]);g.lineWidth=8;g.strokeStyle=col[1];g.stroke();g.setLineDash([]);
  g.fillStyle='#7a6a99';g.textAlign='center';g.textBaseline='middle';g.font='120px Jua';g.fillText(w,160,138);
  g.fillStyle='#fff';g.beginPath();g.roundRect(100,206,120,46,23);g.fill();g.fillStyle=col[1];g.font='34px Jua';g.fillText('임시',160,231);
  const u=c.toDataURL('image/png');if(phFont)PH[w]=u;return u;
}
const isTemp=w=>!IMG[PW[w].art];
const wordArt=w=>IMG[PW[w].art]?pic(PW[w].art):phUrl(w);
if(document.fonts&&document.fonts.load)document.fonts.load('100px Jua','빵공임시').then(()=>{phFont=true;for(const k in PH)delete PH[k]},()=>{phFont=true});else phFont=true;

/* ── 모모: Rive(리그 파일을 파일 안에 내장) → 안 되면 기존 스프라이트 ── */
// 손을 든 그림(mp_wave·mp_think)은 발이 5개처럼 보여서 대체 모드에서는 쓰지 않음(스티커로만 사용)
const PSP={idle:'mp_smile',greeting:'mp_smile',listening:'md_listen',speaking:'mp_smile',thinking:'mp_smile',happy:'mp_cheer',encourage:'mp_smile',eating:'mp_smile',celebrate:'mp_cheer',sleep:'mp_sleep'};
const PONE={greeting:2500,happy:2000,encourage:2500,celebrate:2500};
// hop 한 주기(T ms)에서 발이 땅을 떠 있는 구간(lift~land, 주기의 비율). 가로 이동은 이 구간에서만 하고 착지 순간엔 거의 멈춘다.
// 리그 v2 hop 루프의 박자 이벤트(주기 0.40초): pose_hop_up 0.05초(발이 땅을 뜸) · pose_hop_top 0.20초(최고점) · pose_hop_contact 0.35초(발 닿음), 닿아 있는 시간 약 0.1초.
const HOME=24;                                       // 모모 집 위치(왼쪽 끝에서 조금 안쪽: 왼쪽을 보며 돌아와도 꼬리 끝이 화면 밖으로 안 걸림)
const HOP={T:400,lift:.125,land:.875};
const hopW=HOP.land-HOP.lift,hopU=u=>(u-HOP.lift)/hopW;                          // 공중 구간 안의 진행도(0~1), 밖이면 범위 밖 값
const hopGate=u=>{const k=hopU(u);return k>0&&k<1?Math.sin(Math.PI*k)*Math.PI/(2*hopW):0};   // 평균 1이 되게 맞춘 속도 배율(공중 가운데에서 가장 빠름, 착지·준비 땐 0)
const PM={rv:null,vm:null,state:'none',fail:'',ev:[],req:[],x:0,f:1,tid:0,tk:0,spk:0,loading:null,splashAt:0,
  get rive(){return this.state==='rive'},
  preload(){return this.loading||(this.loading=this._load())},
  async _load(){
    if(/[?&](sprite=1|rive=0)\b/.test(location.search)){this.state='sprite';this.fail='forced';return}
    try{
      if(document.readyState==='loading')await new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));   // Rive 덩어리는 파일 끝에 있다
      const R=await window.MOMO_RIVE();
      const s=document.createElement('script');s.textContent=R.js;document.head.appendChild(s);
      const wasm=R.wasm,riv=R.riv;
      rive.RuntimeLoader.setWasmUrl(URL.createObjectURL(new Blob([wasm],{type:'application/wasm'})));
      rive.Rive.suppressDeprecationWarnings=['state-machines-param','rive-events'];
      await new Promise((res,rej)=>{
        const to=setTimeout(()=>rej(new Error('timeout')),15000);
        this.rv=new rive.Rive({buffer:riv,canvas:$('pRive'),autoplay:true,stateMachine:'Momo',autoBind:true,layout:new rive.Layout({fit:rive.Fit.Contain,alignment:rive.Alignment.Center}),
          onLoad:()=>{clearTimeout(to);res()},onLoadError:e=>{clearTimeout(to);rej(new Error('load '+JSON.stringify(e)))}});
      });
      this.vm=this.rv.viewModelInstance;RW.apply();                         // 고른 옷 입히기
      this.rv.on(rive.EventType.RiveEvent,e=>{const n=(e.data&&e.data.name)||'';if(n.startsWith('pose_')){const k=n.slice(5),now=performance.now();(this.evT=this.evT||[]).push([k,now]);if(this.evT.length>300)this.evT.shift();
          if(k==='hop_land')this.landEv=now;
          if(k==='hop_up'){if(now-(this.landEv||0)>50)this.upAt=now;return}      // 착지 직후 0.05초 안에 오는 hop_up은 무시(정의서)
          if(k==='hop_top'||k==='hop_contact')return;
          this.ev.push(k)}});
      this.size();
      const lost=()=>{this.state='sprite';this.fail='contextlost';$('pMomo').classList.remove('rive','riveDone')};
      $('pRive').addEventListener('webglcontextlost',lost);
      this.splashAt=performance.now()+2300;                                 // 무료 플랜 RIVE 스플래시(약 1.5~2초)가 지나간 뒤에 보여준다
      this.state='warm';
      setTimeout(()=>{if(this.state==='warm'){this.state='rive';if(cur==='sPR')this.reveal();else if(KM.on&&cur===KM.scr)KM.mount()}},2300);
    }catch(e){this.state='sprite';this.fail=String(e&&e.message||e).slice(0,120)}
  },
  reveal(){const m=$('pMomo');m.classList.add('rive');this.size();this.trig('t_idle');if(this.f!==1){this.face(this.f);this.setX(this.x,this.f)}clearTimeout(this.rvt);this.rvt=setTimeout(()=>{if(this.state==='rive')m.classList.add('riveDone')},380)},      // 스프라이트는 Rive가 완전히 보인 뒤에 치움(겹쳐서 바꿔치기)
  size(){if(!this.rv)return;const c=$('pRive'),k=KS.k*Math.min(2,devicePixelRatio||1);c.width=Math.round(520*k);c.height=Math.round(457*k);try{this.rv.resizeDrawingSurfaceToCanvas()}catch(e){}},
  vis(on){if(!this.rv)return;try{on?this.rv.play('Momo'):this.rv.pause()}catch(e){}},
  trig(n,retry=2){if(this.hopBusy&&n!=='t_hop'&&this.state==='rive'){this.pend=n;return}      // 뛰는 동안 온 다른 포즈는 착지 뒤로 미룸(바로 보내면 뛰던 동작이 끊김)
    this.req.push(n);if(this.req.length>200)this.req.shift();if(!this.vm)return;try{const t=this.vm.trigger(n);if(t)t.trigger()}catch(e){return}
    // 상태머신이 다른 전환을 막 끝내는 순간에 발사한 트리거는 사라질 수 있어서, 포즈 진입 신호(pose_*)가 안 오면 다시 쏜다
    if(retry>0&&this.state==='rive'){const my=this.tk,i=this.ev.length,want=n.slice(2);setTimeout(()=>{if(n==='t_hop'&&!this.hopWant)return;if((my===this.tk||n==='t_hop')&&this.state==='rive'&&!this.ev.slice(i).includes(want)){this.retries=(this.retries||0)+1;this.trig(n,retry-1)}},330)}},
  initSprite(){const b=$('pSprite');if(b.children.length)return;[...new Set([...Object.values(PSP),...['mo_drink','mo_eat','mo_play'].filter(k=>IMG[k])])].forEach(k=>{const i=document.createElement('img');i.dataset.k=k;i.src=pic(k);b.appendChild(i)});this.show('mp_smile')},
  show(k){[...$('pSprite').children].forEach(i=>i.classList.toggle('on',i.dataset.k===k))},
  pose(n){
    this.tk++;const my=this.tk;this.cur=n;this.trig('t_'+n);this.show(PSP[n]||'mp_smile');
    clearTimeout(this.tid);
    if(!this.rive){const ms=PONE[n];if(ms)this.tid=setTimeout(()=>{if(my===this.tk)this.pose('idle')},ms);if(n==='eating')this.tid=setTimeout(()=>{if(my===this.tk)this.pose('happy')},3000)}
  },
  talking(v){this.tOn=v;if(this.vm){try{const b=this.vm.boolean('talking');if(b)b.value=v}catch(e){}}},
  talk(p){
    const my=++this.spk;this.tk++;this.talking(true);this.trig('t_speaking');this.cur='speaking';let n=0;
    if(!this.rive){const loop=()=>{if(my!==this.spk)return;this.show(n++%2?'mp_smile':'md_listen');after(210,loop)};loop()}
    p.then(()=>{if(my===this.spk){this.talking(false);if(!this.rive)this.show('mp_smile');this.cur='listening'}});
  },
  reset(){clearTimeout(this.tid);this.tk++;this.stopMv();this.hopEnd(true);this.x=HOME;this.f=1;this.wv=0;this.ph=0;this.run=0;clearTimeout(this.hopTm);this.face(1);const m=$('pMomo');m.style.transition='none';m.style.transform=`translateX(${HOME}px) scaleX(1)`;m.classList.remove('bob','chew')},
  setX(x,f,dur){if(this.ma&&this.ma.length)this.stopMv();const m=$('pMomo');this.x=x;if(f)this.f=f;m.style.transition=dur?`transform ${dur}ms linear`:'none';m.style.transform=`translateX(${x}px) scaleX(${this.sx()})`},
  // ── 이동 ── 몸통(#pMomo)은 가로로만, 그림(#pRive/#pSprite)은 통통 튀는 호·찌그러짐을 따로 움직인다
  kids(){return [$('pRive'),$('pSprite')]},
  body(y,sx,sy){const t=y||sx!==1||sy!==1?`translateY(${y}px) scale(${sx},${sy})`:'';for(const e of this.kids())e.style.transform=t},
  stopMv(){this.mv=(this.mv||0)+1;for(const a of this.ma||[]){try{a.cancel()}catch(e){}}this.ma=[];for(const a of this.sq||[]){try{a.cancel()}catch(e){}}this.sq=[];this.body(0,1,1);if(this.hopBusy)this.hopEnd(true)},
  sx(){return this.rive?1:this.f},                                   // 몸통 좌우 뒤집기: Rive는 리그의 face_left가 하고(몸 폭이 0을 지나며 돌아섬), 스프라이트는 scaleX
  face(f){this.f=f;if(this.vm){try{const b=this.vm.boolean('face_left');if(b)b.value=f<0}catch(e){}}},
  // Rive 이동 hop(리그 v2): face_left → moving=true → t_hop … moving=false → 착지(hop_land) → idle
  hopBegin(single){if(!this.rive||!this.vm)return false;this.hopBusy=true;this.hopWant=true;this.tk++;
    try{const b=this.vm.boolean('moving');if(b)b.value=!single}catch(e){}this.trig('t_hop');this.cur='hop';return true},
  hopStop(){if(!this.vm)return;try{const b=this.vm.boolean('moving');if(b)b.value=false}catch(e){}this.hopWant=false},       // 지금 뛰는 한 번을 끝내고 착지
  hopEnd(force){const was=this.hopBusy;this.hopBusy=false;this.hopWant=false;
    if(this.vm){try{const b=this.vm.boolean('moving');if(b&&b.value)b.value=false}catch(e){}}
    if(was&&this.pend&&!force){const n=this.pend;this.pend=null;if(n!=='t_speaking'||this.tOn)this.trig(n)}else if(force)this.pend=null},
  squash(ms=150,k=1){                                              // 제자리에서 살짝 웅크렸다 펴기(출발 준비·도착 정리·차기 직전)
    const kf=[{transform:'scale(1,1)'},{transform:`scale(${1+.07*k},${1-.09*k})`,offset:.45},{transform:'scale(1,1)'}];
    for(const e of this.kids()){const a=e.animate(kf,{duration:ms,easing:'ease-in-out'});(this.sq=this.sq||[]).push(a);Fx.anims.push(a);a.onfinish=()=>{this.sq=this.sq.filter(z=>z!==a)}}
  },
  // x까지 이동. 거리별: 아주 가깝다(<40) 방향만 돌리고 살짝 미끄러짐 / 가깝다(<130) 한 번 폴짝 / 멀다 거리/110 만큼 연속 폴짝(처음·끝은 느리게)
  async moveTo(x,speed){
    x=clamp(x,HOME,740);if(Math.abs(x-this.x)<4&&!(this.ma&&this.ma.length))return;
    const m=$('pMomo');if(this.ma&&this.ma.length){const mt=new DOMMatrix(getComputedStyle(m).transform);this.x=mt.m41}   // 이전 이동 도중이면 지금 눈에 보이는 자리에서 이어서
    const x0=this.x,d=Math.abs(x-x0);this.stopMv();const my=this.mv;if(d<4){m.style.transform=`translateX(${x}px) scaleX(${this.sx()})`;this.x=x;return}
    const nf=x>x0?1:-1,R=this.rive&&!!this.vm,tf=px=>`translateX(${px}px) scaleX(${R?1:nf})`,sets=[];
    this.face(nf);m.style.transition='none';m.style.transform=tf(x0);                                // 방향은 출발 때 한 번에(스프라이트는 즉시, Rive는 리그가 130ms 동안 돌아섬)
    let n,A,T,S,h;
    if(R){A=200;T=HOP.T;S=270;h=0;n=d<40?0:d<130?1:clamp(Math.round(d/110),2,8)}                       // 리그 박자: 출발 준비 0.2s, hop 0.4s 반복, 착지 0.27s
    else if(d<40){n=0;A=90;T=0;S=120;h=0}else{n=d<130?1:clamp(Math.round(d/110),2,8);A=d<130?110:120;T=HOP.T;S=170;h=d<130?22:26}
    const D=A+n*T+S,H=A+n*T;
    const mk=(el,kf)=>{const a=el.animate(kf,{duration:D,fill:'forwards'});sets.push(a);Fx.anims.push(a);return a};
    // 가로: 준비(A) 동안 제자리 → hop마다 '떠 있는 구간(lift~land)'에서만 이동(ease-in-out), 착지 순간엔 멈춤. hop별 이동량은 전체가 천천히 출발·천천히 멈추도록 배분
    const ss=t=>t*t*(3-2*t),ease='cubic-bezier(.37,0,.63,1)',xk=[{transform:tf(x0),offset:0}];
    if(n){let cur=x0;for(let i=0;i<n;i++){const nx=x0+(x-x0)*ss((i+1)/n),t0=A+i*T;
      xk.push({transform:tf(cur),offset:(t0+HOP.lift*T)/D,easing:ease},{transform:tf(nx),offset:(t0+HOP.land*T)/D});cur=nx}
      xk.push({transform:tf(x),offset:1})}
    else xk.push({transform:tf(x0),offset:A/D,easing:'ease-out'},{transform:tf(x),offset:H/D},{transform:tf(x),offset:1});
    const hx=mk(m,xk);
    if(!R){                                                                                              // 스프라이트 대체 모드: 같은 박자로 위아래 튐·찌그러짐을 직접 만든다(떠 있는 구간에 호, 착지에 찌그러짐)
      const kf=[{transform:'translateY(0) scale(1,1)',offset:0},{transform:'translateY(0) scale(1.07,.88)',offset:A/D,easing:'ease-out'}];
      for(let i=0;i<n;i++){const t0=A+i*T,L=t0+HOP.lift*T,W=t0+HOP.land*T;
        kf.push({transform:'translateY(0) scale(.98,1.03)',offset:L/D,easing:'cubic-bezier(.3,.6,.4,1)'},
                {transform:`translateY(${-h}px) scale(.97,1.04)`,offset:(L+W)/2/D,easing:'cubic-bezier(.6,0,.9,.5)'},
                {transform:`translateY(0) scale(${i===n-1?1.08:1.05},${i===n-1?.88:.93})`,offset:W/D,easing:'ease-out'});
        if(i<n-1)kf.push({transform:'translateY(0) scale(1.02,.97)',offset:(t0+T*.97)/D})}
      if(n)kf.push({transform:'translateY(0) scale(.99,1.01)',offset:(H+S*.6)/D});
      kf.push({transform:'translateY(0) scale(1,1)',offset:1});
      if(!n){kf.length=0;kf.push({transform:'scale(1,1)',offset:0},{transform:'scale(1.06,.9)',offset:A/D},{transform:'scale(1,1)',offset:1})}
      for(const e of this.kids())mk(e,kf);
    }
    this.ma=sets;this.x=x;
    let tm=0;if(R&&n){this.hopBegin(n===1);if(n>1)tm=setTimeout(()=>{if(my===this.mv)this.hopStop()},A+(n-1)*T+120)}    // 마지막 한 번 뛰기 직전에 moving을 꺼서 도착과 착지가 맞물리게
    try{await hx.finished}catch(e){clearTimeout(tm);return}                                              // 취소(방 나감·새 이동)되면 조용히 끝
    clearTimeout(tm);if(my!==this.mv)return;
    m.style.transition='none';m.style.transform=tf(x);for(const a of sets){try{a.cancel()}catch(e){}}this.ma=[];
    if(R&&n)this.hopEnd();
    if(this.f<0&&!this.keepFace){this.face(1);m.style.transform=`translateX(${x}px) scaleX(${this.sx()})`}     // 도착하면 다시 오른쪽(사물·보관함 쪽)을 봄
  },
  keepFace:false};
// ── 부엌 모모: 놀이방과 같은 Rive 모모(#pMomo)를 부엌 화면으로 옮겨 실시간으로 보여 준다(손 든 그림의 발 개수 문제 해결). Rive가 아직 준비 안 됐거나 못 쓰면 정지 그림(발 개수 맞는 것) ──
const KM={on:0,host:'kbox',scr:'sKitchen',
  MAP:{idle:'idle',wink:'happy',greeting:'greeting',encourage:'encourage',happy:'happy',celebrate:'celebrate',thinking:'thinking',sleepy:'sleep',eat:'eating',carry:'listening',yawn:'listening',listening:'listening'},
  rv(){return !!(this.on&&PM.rive&&cur===this.scr&&$('pMomo').parentNode===$(this.host))},
  enter(h,scr){this.host=h||'kbox';this.scr=scr||'sKitchen';this.on=1;PM.preload();this.mount()},
  mount(){
    if(!this.on||cur!==this.scr||PM.state!=='rive')return;
    const m=$('pMomo'),kb=$(this.host),ref=this.host==='lbox'?$('lMomo'):this.host==='gmbox'?$('gMomoRef'):$('kMomo');if(m.parentNode!==kb)kb.insertBefore(m,ref);
    kb.classList.add('rv');PM.size();PM.vis(true);PM.reset();PM.setX(0,1);PM.reveal();this.pose(this.host==='lbox'?LM.cur:this.host==='gmbox'?'greeting':Momo.state);
  },
  pose(st){const n=this.MAP[st];if(n&&PM.rive)PM.pose(n)},
  leave(){
    this.on=0;const m=$('pMomo'),pb=$('pbox');if(m.parentNode!==pb){pb.insertBefore(m,$('pBubble'));PM.reset();PM.vis(false)}
    $('kbox').classList.remove('rv');$('lbox').classList.remove('rv');$('gmbox').classList.remove('rv');
  }};
function sayP(text,o){const p=Voice.say(text,o);PM.talk(p);return p}
const MOUTH=()=>PM.rive?[190,606]:[176,606];                          // 모모 입 위치(판 좌표, 모모 x=0 일 때)

/* ── 방 상태 ── */
const PR={mode:'room',o:null,items:[],slots:[],drag:null,locked:true,near:null,hint:0,busy:false,idle:[0,0],ep:0,art:false,ball:null,out:null};
const pset=m=>{PR.mode=m;$('pbox').dataset.m=m};
const POBJ={x:730,y:650},BALLX=350,WALLR=640;          // 공이 구르는 오른쪽 한계(보관함 앞까지 안 가게)                                           // 사물이 놓이는 바닥 자리
const BKS=[[95,64],[190,64],[285,64]];                            // 보관함 안 3칸(보관함 기준 좌표) → 판 좌표는 +[792,566]
const bkPos=w=>{const i=PWORDS.indexOf(w);return[792+BKS[i][0],566+BKS[i][1]]};
function prArt(){
  if(PR.art)return;PR.art=1;
  ['ck_pink','ck_sky','ck_lav','ck_mint'].forEach((k,i)=>document.documentElement.style.setProperty('--ck'+i,`url(${pic(k)})`));
  $('vp_plate').src=pic('k_plate');$('vp_tray').src=pic('k_tray');$('vp_basket').src=pic('k_basket_back');$('vp_front').src=pic('k_basket_front');
  $('pbkBack').src=pic('k_basket_back');$('pbkFront').src=pic('k_basket_front');
  PM.initSprite();
}
function pFx(x,y,n=10){const pool=$('pFx').children,cols=['#ffc94d','#f48bbb','#a48ff0','#7cc3f0','#6fd3b0','#fff'];
  for(let i=0;i<n&&i<pool.length;i++){const el=pool[i],a=Math.PI*2*i/n+Math.random()*.4,d=70+Math.random()*60,dx=Math.cos(a)*d,dy=Math.sin(a)*d;
    el.style.color=cols[i%cols.length];el.style.left=x+'px';el.style.top=y+'px';
    Fx.anims.push(el.animate([{transform:'translate(0,0) scale(.2)',opacity:1},{transform:`translate(${dx}px,${dy}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${dx*1.2}px,${dy*1.2+18}px) scale(0)`,opacity:0}],{duration:720,easing:'ease-out'}))}}
const pptr=e=>{const r=$('pbox').getBoundingClientRect(),k=r.width/1180;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]};
const mkObj=(w,x,y)=>{const el=document.createElement('div');el.className='pObj';el.dataset.w=w;el.innerHTML=`<img alt="" src="${wordArt(w)}">`;el.style.transform=`translate3d(${x}px,${y}px,0)`;$('pFloor').appendChild(el);return el};
const fly=(el,x0,y0,x1,y1,ms,o={})=>{const a=el.animate([{transform:`translate3d(${x0}px,${y0}px,0) scale(${o.s0??1}) rotate(${o.r0??0}deg)`,opacity:o.o0??1},{transform:`translate3d(${x1}px,${y1}px,0) scale(${o.s1??1}) rotate(${o.r1??0}deg)`,opacity:o.o1??1}],{duration:ms,easing:o.ease||'cubic-bezier(.3,.8,.3,1)',fill:'forwards'});Fx.anims.push(a);return a.finished.catch(()=>{})};

/* ── 들어가기 / 방 화면 ── */
function prEnter(){
  if(!NavLock.ok())return;prArt();PM.preload();
  show('sPR');fit();PM.vis(true);PR.out=null;PM.reset();
  if(PM.state==='rive')PM.reveal();
  setBg($('sPR'),'bg_bed');prRoom(true);
}
function prShelf(){
  const due=pDue(),firstNew=PWORDS.find(w=>!pLearned(w));
  $('pShelf').innerHTML=PWORDS.map(w=>{const L=pLearned(w),d=due.includes(w);
    return`<button class="pCard ${L?'done':'new'} ${d?'due':''} ${w===firstNew&&!Object.keys(P.box).length?'first':''}" data-w="${w}"><img src="${wordArt(w)}" alt="">${d?'<span class="bd">다시!</span>':''}<b>${L?w:'?'}</b></button>`}).join('');
}
function prBasket(){
  $('pItems').innerHTML=PWORDS.map((w,i)=>{const has=!!P.box[w]||(w==='공'&&RW.has('공')),out=PR.out===w;   // '공'을 선물로 받으면 놀이방에 공이 생긴다
    return has&&!out?`<button class="pIt${P.box[w]&&P.box[w].plays===0?' fresh':''}" data-w="${w}" style="left:${BKS[i][0]}px;top:${BKS[i][1]}px"><img src="${wordArt(w)}" alt=""></button>`:`<div class="pIt empty" style="left:${BKS[i][0]}px;top:${BKS[i][1]}px"></div>`}).join('');
  $('pStars').innerHTML=stars(PWORDS.filter(w=>P.box[w]).length,3);
}
function prRoom(greet){
  PR.o=null;PR.locked=true;PR.busy=false;PR.hint=0;prHintDots();cancelT(PR.idle[0]);cancelT(PR.idle[1]);
  pset('room');prShelf();prBasket();prToys();$('pBoard').classList.remove('glow');
  const m=PM.x;if(Math.abs(m)>1)PM.moveTo(HOME);
  const due=pDue(),ep=EP;
  if(greet){
    PM.pose('greeting');
    const w=due[0],y=addDay(dayKey(),-1);
    let line;
    if(w)line=`${P.words[w].lastDay===y?'어제':'전에'} 배운 ${w}! 기억나? 같이 다시 해보자!`;
    else if(PWORDS.some(x=>!pLearned(x)))line='여기는 모모의 놀이방이야! 물음표 카드를 눌러서 새 글자를 만들어 봐!';
    else line='보관함에서 물건을 꺼내서 같이 놀자!';
    const p=sayP(line);
    if(w)p.then(ok=>{if(ok&&ep===EP&&PR.mode==='room'&&!PR.busy)after(700,()=>{if(PR.mode==='room'&&!PR.busy)prStart(w,'review')})});
  }
}
function prHintDots(){$('pHintDots').innerHTML=[1,2,3].map(i=>`<i class="${PR.hint>=i?'on':''}"></i>`).join('')}

/* ── 퍼즐 만들기 ── */
function prMake(w,kind){
  const d=PW[w],r=P.words[w]||{},review=kind==='review',n=d.L.length;
  let ctx=0;if(review){const c=[1,2].filter(i=>i!==r.lastCtx);ctx=c[Math.floor(Math.random()*c.length)]}
  const missIdx=n===1?[0]:review?[0,1]:[r.lastMiss===0?1:r.lastMiss===1?0:Math.floor(Math.random()*2)];   // 두 글자 낱말: 빠진 칸 위치를 바꿈
  const need=missIdx.map(i=>d.L[i]);
  const total=review?4:3,easyN=review?1:total-need.length;
  let dis=[];
  if(review)dis=dis.concat(pickN([...new Set(need.flatMap(l=>d.sim[l]||[]))],total-need.length-easyN));
  dis=dis.concat(pickN(d.easy.filter(l=>!d.L.includes(l)&&!dis.includes(l)),total-need.length-dis.length));
  let vals=shuffle([...need,...dis]),tries=0;
  while(r.lastPos!=null&&P.words[w]&&vals.indexOf(need[0])===r.lastPos&&tries++<30)vals=shuffle(vals);       // 정답 조각 위치를 지난번과 다르게
  const pos=vals.indexOf(need[0]);
  return{w,kind,ctx,mode:n===1?'S':review?'C':'A',missIdx,need,vals,pos,miss:0,hints:[],auto:0,assist:false,lm:{},lh:{},done:false,t0:Date.now(),wrongRun:0};
}
function prLine(o){const d=PW[o.w],V=VESSELS[PCTX[o.ctx].vessel],w=o.w;
  if(o.kind==='review'){const y=P.words[w]&&P.words[w].lastDay===addDay(dayKey(),-1);return`${y?'어제':'전에'} 배운 ${w}! 이번에는 ${PCTX[o.ctx].place}에서 해보자! ${w}${eulreul(w)} 만들어서 ${V.noun}에 ${V.verb}줘!`}
  return o.mode==='A'?`${d.need} ${w}${eulreul(w)} 만들어 줄래? 빠진 글자를 찾아서 ${V.noun}에 ${V.verb}줘!`:`${d.need} ${w}${eulreul(w)} 찾아서 ${V.noun}에 ${V.verb}줘!`}
function prStart(w,kind){
  if(PR.busy&&PR.mode!=='room')return;PR.busy=false;prArt();
  const o=PR.o=prMake(w,kind),c=PCTX[o.ctx],d=PW[w];
  setBg($('sPR'),c.bg);pset('puzzle');$('pbox').dataset.v=c.vessel;PR.locked=false;PR.drag=null;PR.near=null;PR.hint=0;prHintDots();
  $('pStars').innerHTML=stars(PWORDS.filter(x=>P.box[x]).length,3);
  const bub=$('pBubble');bub.className=o.kind==='review'?'rv':'';$('pBubTag').textContent='복습';$('pBubPic').src=wordArt(w);$('pBubWord').textContent=w;void bub.offsetWidth;bub.classList.add('pop');
  $('pBoard').classList.remove('glow');const dish=$('pBoard').querySelector('.dish');dish.classList.remove('on');$('pArrow').style.display='none';
  const L=d.L,n=L.length;
  PR.slots=L.map((l,i)=>{const el=$('pslot'+i),lock=!o.missIdx.includes(i),x=n===2?[200,400][i]:300;
    el.style.display='flex';el.style.left=x+'px';el.style.opacity='';el.className='slot'+(lock?' locked filled':'');el.textContent=lock?l:'';return{letter:l,locked:lock,filled:lock,el,x:400+x,y:455,i}});
  for(let i=n;i<2;i++)$('pslot'+i).style.display='none';
  const cnt=o.vals.length,xs=cnt===3?[590,780,970]:[525,695,865,1035];
  PR.items=o.vals.map((v,i)=>{const el=$('ptile'+i),it={i,el,value:v,state:'home',hx:xs[i],hy:690};
    el.className='tile on c'+(i%4);el.style.transition='none';el.style.opacity='';el.style.animation='none';void el.offsetWidth;el.style.animation='';el.style.animationDelay=(i*55)+'ms';
    el.querySelector('.tl').textContent=v;el.style.zIndex='';setTilePos(it,it.hx,it.hy,1);return it});
  for(let i=cnt;i<4;i++)$('ptile'+i).className='tile';
  PM.moveTo(HOME);PM.pose(o.kind==='review'?'greeting':'listening');
  after(300,()=>sayP(prLine(o)));
  prIdle();prFingerOff();if(!P.log.length)after(3200,prFinger);
}
function prFingerOff(){if(PR.finger){try{PR.finger.cancel()}catch(e){}PR.finger=null}const f=$('pFinger');if(f)f.style.display='none'}
function prFinger(){
  if(!PR.o||PR.o.done||PR.locked||PR.drag||PR.mode!=='puzzle')return;const t=pTarget();if(!t||!t.item)return;
  const f=$('pFinger'),a=t.item,b=t.slot;f.style.display='block';
  PR.finger=f.animate([{transform:`translate3d(${a.hx}px,${a.hy+40}px,0) scale(1.2)`,opacity:0},{transform:`translate3d(${a.hx}px,${a.hy}px,0) scale(1)`,opacity:1,offset:.15},{transform:`translate3d(${a.hx}px,${a.hy}px,0) scale(.85)`,opacity:1,offset:.28},{transform:`translate3d(${b.x}px,${b.y}px,0) scale(.85)`,opacity:1,offset:.7},{transform:`translate3d(${b.x}px,${b.y}px,0) scale(1.1)`,opacity:1,offset:.8},{transform:`translate3d(${b.x}px,${b.y}px,0) scale(1.1)`,opacity:0}],{duration:3000,iterations:2,easing:'ease-in-out'});
  Fx.anims.push(PR.finger);PR.finger.onfinish=prFingerOff;
}
function prIdle(){cancelT(PR.idle[0]);cancelT(PR.idle[1]);if(!PR.o||PR.o.done)return;
  PR.idle[0]=after(9000,()=>{if(PR.o&&!PR.o.done&&!PR.drag&&!PR.locked){PM.pose('listening');sayP(prLine(PR.o))}});
  PR.idle[1]=after(20000,()=>{if(PR.o&&!PR.o.done&&!PR.drag&&!PR.locked)prHint(true)})}
const pTarget=()=>{const o=PR.o,s=PR.slots.find(s=>!s.filled);if(!s)return null;return{slot:s,letter:s.letter,item:PR.items.find(i=>i.value===s.letter&&i.state==='home')}};

/* ── 끌어서 놓기 ── */
function pDown(e){
  prIdle();prFingerOff();const t=e.currentTarget,it=PR.items[+t.dataset.i];
  if(PR.locked||PR.drag||!it||it.state!=='home'||PR.mode!=='puzzle'||!onIt(e,t))return;
  e.preventDefault();try{t.setPointerCapture(e.pointerId)}catch(_){}
  const[px,py]=pptr(e);PR.drag={it,id:e.pointerId,ox:it.x-px,oy:it.y-py,sx:px,sy:py,moved:false};
  t.classList.remove('ret','pulse');t.classList.add('drag');t.style.transition='none';setTilePos(it,it.x,it.y,1.1);SFX.lift();
}
function pMove(e){
  const d=PR.drag;if(!d||e.pointerId!==d.id)return;const[px,py]=pptr(e);
  if(!d.moved&&Math.hypot(px-d.sx,py-d.sy)>9)d.moved=true;
  setTilePos(d.it,px+d.ox,py+d.oy,1.1);
  const s=pNear(d.it);if(s!==PR.near){if(PR.near)PR.near.el.classList.remove('near');if(s)s.el.classList.add('near');PR.near=s}
}
function pUp(e){
  const d=PR.drag;if(!d||e.pointerId!==d.id)return;PR.drag=null;
  if(PR.near){PR.near.el.classList.remove('near');PR.near=null}
  const it=d.it;it.el.classList.remove('drag');
  if(PR.locked){pReturn(it);return}
  if(!d.moved||e.type==='pointercancel'){
    if(e.type==='pointercancel'){pReturn(it);return}
    const s=PR.slots.find(s=>!s.filled&&s.letter===it.value);                 // 톡 눌러도 맞는 글자면 다음 빈칸에 들어감(6세는 누르기도 시도함)
    if(s){pPlace(it,s,false);return}
    pReturn(it);Voice.say(it.value);return}
  const s=pNear(it);if(!s)pReturn(it);else it.value===s.letter?pPlace(it,s,false):pWrong(it,s);
}
function pNear(it){let best=null,bd=125;for(const s of PR.slots){if(s.filled)continue;const d=Math.hypot(it.x-s.x,it.y-s.y);if(d<bd){bd=d;best=s}}return best}
function pReturn(it){it.el.classList.add('ret');it.el.style.transition='transform .3s cubic-bezier(.2,.9,.3,1.1)';setTilePos(it,it.hx,it.hy,1)}
function pPlace(it,slot,assisted){
  const o=PR.o;if(!o||o.done||slot.filled)return;prFingerOff();
  it.state='placed';it.el.classList.remove('drag','ret','pulse');it.el.classList.add('placed');it.el.style.transition='transform .17s cubic-bezier(.3,1.4,.5,1)';
  if(assisted)o.assist=true;o.wrongRun=0;
  PR.hint=0;prHintDots();$('pArrow').style.display='none';PR.slots.forEach(s=>s.el.classList.remove('glow'));
  slot.filled=true;slot.el.classList.add('filled');slot.el.classList.remove('near');setTilePos(it,slot.x,slot.y,1);SFX.pop();pFx(slot.x,slot.y,8);
  if(PR.slots.every(s=>s.filled))prComplete();else{Voice.say(slot.letter);PM.pose('happy');prIdle()}
}
function pWrong(it,slot){
  const o=PR.o;o.miss++;o.wrongRun++;SFX.soft();pReturn(it);PM.pose('encourage');o.lm[slot.letter]=1;
  if(o.wrongRun%2===0&&PR.hint<3)return prHint(true);                      // 두 번 틀리면 다음 힌트가 저절로 (벌은 없음)
  sayP(`이건 ${it.value}야. ${o.w}${eulreul(o.w)} 찾아줘!`,{rate:.85});prIdle();
}

/* ── 힌트 3단계 (감점·보상 회수 없음): 1 소리 다시 · 2 놓을 자리 강조 · 3 직접 시범 ── */
function prHint(auto){
  const o=PR.o;if(!o||o.done||PR.locked||PR.mode!=='puzzle'||PR.demo)return;
  const lv=PR.hint=Math.min(3,PR.hint+1);prHintDots();o.hints.push(lv);if(auto===true)o.auto++;
  const t=pTarget();if(!t)return;o.lh[t.letter]=1;
  if(lv===1){                                                               // 1단계: 음성 다시 듣기
    PM.pose('listening');const b=$('pBubble');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');
    sayP(o.mode==='S'?`${o.w}! ${o.w}${eulreul(o.w)} 찾아줘!`:`${o.w}! ${o.w[0]}... ${o.w[1]}... ${o.w}${eulreul(o.w)} 만들어 줘!`,{rate:.7});
  }else if(lv===2){                                                         // 2단계: 놓을(바꿀) 자리 강조
    PM.pose('thinking');t.slot.el.classList.add('glow');const a=$('pArrow');a.style.left=(t.slot.x-400)+'px';a.style.display='block';$('pBoard').classList.add('glow');
    sayP(`여기에 놓아줘! ${t.letter}!`,{rate:.8});
  }else{                                                                    // 3단계: 조각이 스스로 날아가 놓임
    PM.pose('thinking');PR.demo=true;PR.locked=true;sayP('모모가 먼저 보여줄게! 이렇게 놓는 거야!',{rate:.85});
    const it=t.item,s=t.slot,ep=EP;if(!it){PR.demo=false;PR.locked=false;return}
    it.el.classList.add('ret','flyhint');it.el.style.transition='transform .45s cubic-bezier(.3,.9,.3,1)';setTilePos(it,it.x,it.y-90,1.2);
    after(520,()=>{it.el.style.transition='transform .8s cubic-bezier(.45,.1,.3,1)';setTilePos(it,s.x,s.y,1.1)});
    after(1450,()=>{PR.demo=false;PR.locked=false;it.el.classList.remove('flyhint');pPlace(it,s,true)});
  }
  prIdle();
}

/* ── 완성: 사물이 나타나고 → 모모가 다가가 반응 → 보관함에 저장 ── */
function prRecord(o){
  const day=dayKey(),w=o.w,first=!P.words[w];
  const W=P.words[w]||(P.words[w]={learned:'',first:0,lastDay:'',reviews:0,ok:0,miss:0,hint:0,hintMax:0,lastCtx:0,lastPos:0,lastMiss:-1});
  if(!W.learned){W.learned=day;W.first=Date.now()}
  if(o.kind==='review')W.reviews++;
  W.ok++;W.miss+=o.miss;if(o.hints.length){W.hint++;W.hintMax=Math.max(W.hintMax,...o.hints)}
  W.lastDay=day;W.lastCtx=o.ctx;W.lastPos=o.pos;W.lastMiss=o.mode==='A'?o.missIdx[0]:-1;
  P.log.push({ts:Date.now(),day,w,kind:o.kind,ctx:o.ctx,mode:o.mode,miss:o.miss,hints:o.hints.slice(),auto:o.auto,assist:o.assist,ms:Date.now()-o.t0,pos:o.pos});
  if(P.log.length>300)P.log.splice(0,P.log.length-300);
  PW[w].L.forEach(l=>rec(l,'seen'));
  o.need.forEach(l=>{rec(l,'ok');if(!o.lm[l]&&!o.lh[l]&&!o.assist)rec(l,'solo');if(o.lh[l])rec(l,'hint')});
  Object.keys(o.lm).forEach(l=>rec(l,'miss'));
  const isNew=!P.box[w];if(isNew)P.box[w]={ts:Date.now(),plays:0};
  RW.earn(w);
  if(isNew&&WORDS.includes(w)&&!S.got.includes(w)){S.got.push(w);save()}
  pSave();return isNew;
}
async function prComplete(){
  const o=PR.o;if(!o||o.done)return;o.done=true;PR.locked=true;PR.busy=true;cancelT(PR.idle[0]);cancelT(PR.idle[1]);const ep=EP,w=o.w,d=PW[w];
  const isNew=prRecord(o);SFX.ding();
  const dish=$('pBoard').querySelector('.dish');dish.src=wordArt(w);dish.classList.add('on');
  PR.items.forEach(it=>{if(it.state==='placed'){it.el.style.transition='opacity .3s .2s';it.el.style.opacity=0}});PR.slots.forEach(s=>{s.el.style.opacity=0});
  const bub=$('pBubble');bub.classList.add('done');$('pBubPic').src=wordArt(w);
  PM.pose('happy');
  await Voice.say(`${praise()} ${w}!`);if(ep!==EP)return;
  pset('act');await sleep(250);if(ep!==EP)return;
  // 사물이 판 위에서 바닥으로 내려오고, 모모가 다가감
  const O=mkObj(w,POBJ.x,POBJ.y);const a=fly(O,700,420,POBJ.x,POBJ.y,650,{s0:.4,o0:0});dish.classList.remove('on');pFx(POBJ.x,POBJ.y-40,10);
  await a;if(ep!==EP)return;
  await prReact(w,O,ep);if(ep!==EP)return;
  if(PM.x>260){await PM.moveTo(250);PM.setX(250,1,0);if(ep!==EP)return}              // 마지막 반응은 보관함 왼쪽에서 보이게
  // 보관함에 저장
  const[bx,by]=bkPos(w);
  setBg($('sPR'),'bg_bed');$('pbox').dataset.v='tray';pset('room');prBasket();
  const itEl=document.querySelector(`#pItems .pIt[data-w="${w}"]`);if(itEl)itEl.style.visibility='hidden';
  SFX.pop();await fly(O,POBJ.x,POBJ.y,bx,by,700,{s1:.75,ease:'cubic-bezier(.4,0,.3,1)'});if(ep!==EP)return;
  O.remove();if(itEl){itEl.style.visibility='';itEl.classList.add('pop')}pFx(bx,by,8);prShelf();
  PR.busy=false;                                       // 아이콘이 반짝이는 순간부터 바로 탭해서 꺼낼 수 있게(뒤따르는 말은 꺼내기가 시작되면 끊김)
  PM.pose('celebrate');
  await Voice.say(isNew?`${w}${eulreul(w)} 보관함에 넣었어! 다음에 또 꺼내서 놀자!`:`${w}! 보관함에서 또 놀 수 있어!`);if(ep!==EP)return;
  if(PR.busy||PR.mode!=='room')return;                 // 그 사이 꺼내기·다른 카드가 시작됐으면 방 정리를 하지 않음
  prRoom(false);
}
// 사물을 향해 걸어가(통통 이동) 마시기·먹기·공놀이를 한다. O = 바닥 위 사물 요소
async function prReact(w,O,ep){
  const d=PW[w],mx=POBJ.x-404;
  await PM.moveTo(mx);if(ep!==EP)return;
  if(d.react==='drink'||d.react==='eat'){
    const[mx0,my0]=MOUTH(),tx=214+PM.x+(mx0-214)+78+(PM.rive?44:0),ty=my0+36+(PM.rive?52:0);       // Rive는 목이 짧아 얼굴이 낮고 입이 아래라 사물 위치를 조금 아래·오른쪽으로
    PM.pose('eating');$('pMomo').classList.add('chew');Voice.say(d.cheer);
    const sk=PM.rive?null:({drink:'mo_drink',eat:'mo_eat'})[d.react];if(sk&&IMG[sk])PM.show(sk);          // 진짜 동작 그림이 오면 스프라이트 모드에서 사용
    const stand=d.react==='drink'?[-32,.8]:[0,.8];
    await fly(O,POBJ.x,POBJ.y,tx,ty,700,{r1:stand[0],s1:stand[1]});if(ep!==EP)return;
    const img=O.querySelector('img');
    for(let i=1;i<=4;i++){
      await sleep(520);if(ep!==EP)return;
      if(d.react==='drink'){O.style.transform=`translate3d(${tx}px,${ty}px,0) rotate(${-32-i*5}deg) scale(.8)`;img.style.clipPath=`inset(${i*22}% 0 0 0)`}      // 우유가 줄어듦(위에서부터 비워짐)
      else{img.style.transform=`scale(${1-i*.22})`;pFx(tx,ty,6)}                                                                                  // 한 입씩 줄어듦
      SFX.lift();
    }
    $('pMomo').classList.remove('chew');
    if(d.react==='eat'){O.style.visibility='hidden'}
    PM.pose('happy');await sleep(900);if(ep!==EP)return;
    O.style.visibility='';img.style.clipPath='';img.style.transform='';O.style.transform=`translate3d(${tx}px,${ty}px,0)`;pFx(tx,ty,10);   // 보상은 그대로: 사물은 다시 생김
  }else{
    O.style.visibility='hidden';await ballPlay(w,ep,{kicks:3,x:BALLX,y:720,auto:true});if(ep!==EP)return;
    O.style.visibility='';O.style.transform=`translate3d(${POBJ.x}px,${POBJ.y}px,0)`;
  }
}

/* ── 공 놀이: 끌어서 던지면 모모가 쫓아가서 톡 차 준다 ── */
function ballPlay(w,ep,o){
  return new Promise(res=>{
    const B=PR.ball={el:mkObj(w,o.x,o.y),x:o.x,y:o.y,z:o.auto?250:0,vx:0,vy:0,vz:0,rot:0,kicks:0,max:o.auto?o.kicks:5,drag:null,cool:0,res};
    B.el.style.transition='none';B.free=!o.auto;
    let last=performance.now(),mmx=PM.x;
    B.el.addEventListener('pointerdown',e=>{if(PR.ball!==B)return;e.preventDefault();try{B.el.setPointerCapture(e.pointerId)}catch(_){}
      const[px,py]=pptr(e);B.drag={id:e.pointerId,s:[[performance.now(),px,py]]};B.vx=B.vy=B.vz=0;B.kicks=0;B.el.style.cursor='grabbing'});
    B.el.addEventListener('pointermove',e=>{const d=B.drag;if(!d||e.pointerId!==d.id)return;const[px,py]=pptr(e);d.s.push([performance.now(),px,py]);if(d.s.length>6)d.s.shift();B.x=clamp(px,70,1110);B.gy=clamp(py,60,770);B.z=0;B.x=px;B.y=py;B.dragging=true});
    const rel=e=>{const d=B.drag;if(!d||e.pointerId!==d.id)return;B.drag=null;B.dragging=false;B.el.style.cursor='';
      const a=d.s[0],b=d.s[d.s.length-1],dt=Math.max(.016,(b[0]-a[0])/1000),vx=(b[1]-a[1])/dt,vy=(b[2]-a[2])/dt;
      if(B.x>792&&B.y>540&&PR.out==='공'&&Math.hypot(vx,vy)<1400){ballStore(B,ep);return}          // 보관함 위에 놓으면 다시 보관
      const gy=clamp(B.y,700,780);B.z=Math.max(0,gy-B.y);B.y=gy;B.vx=clamp(vx*.7,-900,900);B.vz=clamp(-vy*.8,220,950);B.vy=0;B.kicks=0;B.cool=.4;PM.pose('listening')};
    B.el.addEventListener('pointerup',rel);B.el.addEventListener('pointercancel',rel);
    const step=t=>{
      if(PR.ball!==B||ep!==EP){if(PR.ball===B)PR.ball=null;res();return}
      const dt=Math.min(.04,(t-last)/1000);last=t;
      if(!B.dragging){
        B.vz-=1700*dt;B.z+=B.vz*dt;if(B.z<=0){B.z=0;if(B.vz<-140)B.vz=-B.vz*.55;else B.vz=0}
        B.x+=B.vx*dt;B.y=clamp(B.y+B.vy*dt,700,780);
        if(B.z===0){const f=Math.pow(.3,dt);B.vx*=f;B.vy*=f}
        if(B.x<70){B.x=70;B.vx=Math.abs(B.vx)*.6}if(B.x>WALLR){B.x=WALLR;B.vx=-Math.abs(B.vx)*.6}
        B.rot+=B.vx*dt*.6;B.cool-=dt;
        // 모모: 공 옆으로 가서, 공이 멈추면 톡 차 준다
        const calm=Math.abs(B.vx)<90&&B.z<4&&B.vz===0;
        const dir=Math.abs(B.x-360)<110?(B.x>PM.x+214?1:-1):B.x<360?1:-1,stand=clamp(B.x-dir*165-214,24,540);
        if(B.kicks<B.max&&!(B.free&&B.cool>0&&false)){
          const dx=stand-PM.x,ad=Math.abs(dx),R=PM.rive&&!!PM.vm,tnow=performance.now();
          // Rive: 리그의 hop(출발 준비 0.2s → 0.4s 박자로 반복 → 착지)에 맞춰 달린다. 스프라이트: 걸음마다 위아래로 튀는 걸 직접 그림
          if(R&&ad>28&&!PM.run){PM.run=1;PM.face(dx>0?1:-1);clearTimeout(PM.hopTm);PM.hopBegin(false);PM.runAt=tnow+220}
          const prep=R&&tnow<(PM.runAt||0);
          // 가속·감속: 목표 가까이에서 속도를 줄여(√(2·a·거리)) 멈추고, 방향이 바뀌면 먼저 줄였다가 반대로 출발
          const want=ad>(R?10:6)&&!prep&&(!R||PM.run)?Math.sign(dx)*Math.min(R?270:290,Math.sqrt(2*900*ad)):0,vx0=PM.wv||0,ac=(Math.abs(want)>Math.abs(vx0)&&Math.sign(want)===Math.sign(vx0||want)?1300:1900)*dt;
          PM.wv=vx0+clamp(want-vx0,-ac,ac);if(Math.abs(PM.wv)<8&&ad<=(R?10:6))PM.wv=0;
          if(PM.wv){const nf=PM.wv>0?1:-1;if(nf!==PM.f&&Math.abs(PM.wv)>40){PM.face(nf)}const u0=R?(PM.upAt>=PM.runAt-300?HOP.lift+(tnow-PM.upAt)/HOP.T:Math.max(0,(tnow-PM.runAt)/HOP.T)):(PM.ph||0),g=hopGate(((u0%1)+1)%1);PM.setX(clamp(PM.x+Math.sign(PM.wv)*Math.min(Math.abs(PM.wv)*g*dt,ad),24,540),PM.f);if(!R)PM.ph=(PM.ph||0)+dt*1000/HOP.T;B.moving=1}
          const fr=(PM.ph||0)%1,moving=Math.abs(PM.wv||0)>8,sp=Math.min(1,Math.abs(PM.wv||0)/200);
          if(moving){if(!R){const k=hopU(fr),air=k>0&&k<1,up=air?Math.sin(Math.PI*k):0,sq=!air&&fr>=HOP.land?1-(fr-HOP.land)/(1-HOP.land):0;PM.body(-up*22*sp,1-.03*up*sp+.06*sq*sp,1+.04*up*sp-.09*sq*sp)}}
          else if(!prep){if(PM.ph){PM.ph=0;PM.body(0,1,1);if(!R)PM.squash(130,.8)}B.moving=0;
            if(R&&PM.run&&ad<=10){PM.run=0;PM.landAt=tnow+430;PM.hopStop();clearTimeout(PM.hopTm);PM.hopTm=setTimeout(()=>{if(!PM.run)PM.hopEnd()},720)}       // 한 번 더 뛰고 착지한 뒤 평소 자세
            if(!(calm&&B.cool<=0)||PM.run||(PM.hopBusy&&tnow<(PM.landAt||0)))B.wind=0;
            else if(!B.wind){B.wind=.15;PM.face(dir);PM.setX(PM.x,dir);if(!R)PM.squash(150,1.2)}                  // 차기 전 살짝 웅크림
            else{B.wind-=dt;if(B.wind<=0){B.wind=0;
              B.kicks++;B.cool=.9;B.vx=dir*(380+Math.random()*260);B.vz=480;if(PM.hopBusy){clearTimeout(PM.hopTm);PM.hopEnd(true)}PM.pose('happy');if(!PM.rive&&IMG.mo_play)PM.show('mo_play');SFX.pop();pFx(B.x,B.y,6)}}}
        }else if(B.kicks>=B.max){PM.wv=0;if(PM.ph){PM.ph=0;PM.body(0,1,1)}B.moving=0;if(PM.run){PM.run=0;PM.hopStop();clearTimeout(PM.hopTm);PM.hopTm=setTimeout(()=>{if(!PM.run)PM.hopEnd()},720)}
          if(calm&&!B.fin){B.fin=1;PM.pose('celebrate');if(o.auto){B.el.remove();PR.ball=null;after(1100,res);return}else sayP('아~ 재밌다! 또 던져줘!')}}
      }
      B.el.style.transform=`translate3d(${B.x}px,${B.y-B.z}px,0) rotate(${B.rot}deg)`;
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}
async function ballStore(B,ep){
  PR.ball=null;const[bx,by]=bkPos('공');await fly(B.el,B.x,B.y,bx,by,450,{s1:.75});if(ep!==EP)return;B.el.remove();
  PR.out=null;PR.busy=false;prBasket();const it=document.querySelector('#pItems .pIt[data-w="공"]');if(it)it.classList.add('pop');SFX.pop();pFx(bx,by,8);B.res();PM.pose('happy');Voice.say('공이 보관함에 쏙!');
}

/* ── 보관함에서 꺼내서 놀기 ── */
async function prTake(w){
  if(PR.busy||PR.mode!=='room')return;PR.busy=true;const ep=EP,[bx,by]=bkPos(w);PR.out=w;if(P.box[w]){P.box[w].plays++;pSave()}
  const itEl=document.querySelector(`#pItems .pIt[data-w="${w}"]`);if(itEl)itEl.style.visibility='hidden';
  SFX.pop();const O=mkObj(w,bx,by);
  if(PW[w].react==='play'){
    await fly(O,bx,by,520,720,600,{s0:.7,ease:'cubic-bezier(.3,1.3,.5,1)'});if(ep!==EP)return;O.remove();prBasket();
    sayP('공이다! 던져 줘!');PR.busy=true;PM.pose('listening');ballPlay(w,ep,{x:520,y:720,auto:false});return;
  }
  pset('act');const mv=PM.moveTo(POBJ.x-404);await fly(O,bx,by,POBJ.x,POBJ.y,650,{s0:.7});if(ep!==EP)return;await mv;if(ep!==EP)return;     // 사물을 던져 주는 동안 모모는 바로 달려감(끝나고 나서 출발하면 멍하니 기다리게 됨)
  await prReact(w,O,ep);if(ep!==EP)return;
  PR.out=null;prBasket();const it2=document.querySelector(`#pItems .pIt[data-w="${w}"]`);if(it2)it2.style.visibility='hidden';
  await fly(O,POBJ.x,POBJ.y,bx,by,650,{s1:.75,ease:'cubic-bezier(.4,0,.3,1)'});if(ep!==EP)return;
  O.remove();if(it2){it2.style.visibility='';it2.classList.add('pop')}pFx(bx,by,8);pset('room');PM.moveTo(HOME);PM.pose('idle');PR.busy=false;
}

function prLeave(){PM.reset();prFingerOff();PR.ball=null;PR.out=null;PR.busy=false;PR.demo=false;PR.drag=null;$('pFloor').replaceChildren();$('pMomo').classList.remove('bob','chew');PM.vis(false);setBg($('sPR'),'bg_bed')}
/* ── 연결 ── */
function prWire(){
  $('bPR').onclick=prEnter;
  $('pBack').onclick=()=>{if(NavLock.ok(250))goHome()};
  $('pHint').onpointerdown=()=>prHint(false);
  $('pSay').onpointerdown=()=>{const o=PR.o;if(o){PM.pose('listening');sayP(prLine(o));prIdle()}};
  $('pShelf').addEventListener('click',e=>{
    const b=e.target.closest('.pCard');if(!b||PR.busy||PR.mode!=='room')return;const w=b.dataset.w;
    if(!pLearned(w))prStart(w,'learn');
    else if(pDue().includes(w))prStart(w,'review');
    else{sayP(`${w}! ${w}${eulreul(w)} 이미 만들었어! 보관함에서 꺼내 봐!`);const bk=$('pBasket');bk.animate([{transform:'scale(1)'},{transform:'scale(1.08)'},{transform:'scale(1)'}],{duration:600,iterations:2})}});
  $('pItems').addEventListener('click',e=>{const b=e.target.closest('.pIt[data-w]');if(b&&!PR.busy)prTake(b.dataset.w)});
  for(let i=0;i<4;i++){const t=$('ptile'+i);t.addEventListener('pointerdown',pDown);t.addEventListener('pointermove',pMove);t.addEventListener('pointerup',pUp);t.addEventListener('pointercancel',pUp)}
  document.addEventListener('visibilitychange',()=>{if(cur==='sPR')PM.vis(!document.hidden)});
}

/* ════════════════════════════════════════════════════════════════
   V3.3 학습 장부 (설계서 3·5·7·8절): 화면과 상관없는 계산만. 시계는 주입(LRN.clock)해서 시간 흐름을 흉내 낼 수 있다.
   저장 키 momo_learn_v1 · 기존 momo_v3(S.letters/S.words)·momo_v32_play 는 읽기만 하고 지우지 않는다.
   ════════════════════════════════════════════════════════════════ */
var LRN=(function(){
'use strict';
const INT=[1,3,7,14,30,30];                                   // 복습 간격(일) box 0~5
const BANK=['고래','사과','포도','나비','오리','기차','우유','모자','바다','하마','피자','사자','여우','나무','구두','치마','토끼','아기','키위','소라','버스','거미','두부','가지','오이','치즈','쿠키','주스','고기'];
const SINGLE=['빵','공'];                                     // 받침 있는 한 글자 낱말(놀이방). 그림이 임시라서 소리→낱말 카드(T5)만 낸다
const W={T1:.20,T2:.35,T3:.50,T4:.65,T5:.80,T6:.85,T7:1.0};   // 증거 점수(설계값, 3.1)
const KEY='momo_learn_v1';
const clock={now:()=>Date.now()};
let rng=Math.random;
const pad=n=>String(n).padStart(2,'0');
const dk=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const dn=k=>{const[a,b,c]=k.split('-').map(Number);return Math.round(Date.UTC(a,b-1,c)/864e5)};
const addD=(k,n)=>{const[a,b,c]=k.split('-').map(Number);return dk(new Date(a,b-1,c+n,12).getTime())};
const realToday=()=>dk(clock.now());
const num=(v,d)=>Number.isFinite(+v)&&v!==null&&v!==''?+v:d;
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const isDay=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s);

/* ── 자모 분해(유니코드 계산) ── */
const CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ',JUNG='ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
const JONG=['','ㄱ','ㄲ','ㄳ','ㄴ','ㄵ','ㄶ','ㄷ','ㄹ','ㄺ','ㄻ','ㄼ','ㄽ','ㄾ','ㄿ','ㅀ','ㅁ','ㅂ','ㅄ','ㅅ','ㅆ','ㅇ','ㅈ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
function decomp(ch){const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;return{cho:CHO[Math.floor(c/588)],jung:JUNG[Math.floor(c%588/28)],jong:JONG[c%28]}}
function compose(cho,jung,jong){const a=CHO.indexOf(cho),b=JUNG.indexOf(jung),c=JONG.indexOf(jong||'');if(a<0||b<0||c<0)return null;return String.fromCharCode(0xAC00+a*588+b*28+c)}
const VPAIR={'ㅗ':'ㅜ','ㅜ':'ㅗ','ㅏ':'ㅓ','ㅓ':'ㅏ','ㅛ':'ㅠ','ㅠ':'ㅛ','ㅑ':'ㅕ','ㅕ':'ㅑ'};
const CPAIR={'ㄱ':'ㅋ','ㅋ':'ㄱ','ㄷ':'ㅌ','ㅌ':'ㄷ','ㅂ':'ㅍ','ㅍ':'ㅂ','ㅈ':'ㅊ','ㅊ':'ㅈ'};
/* 모양이 비슷한 글자 짝(4.5): 같은 자음·받침에서 모음 ㅗ↔ㅜ 등, 같은 모음·받침에서 자음 ㄱ↔ㅋ 등 */
function pairOf(ch){const d=decomp(ch);if(!d)return[];const o=[];
  if(VPAIR[d.jung])o.push(compose(d.cho,VPAIR[d.jung],d.jong));
  if(CPAIR[d.cho])o.push(compose(CPAIR[d.cho],d.jung,d.jong));
  return o.filter(Boolean)}
const BANKL=new Set(BANK.concat(SINGLE).join('').split(''));
const pairIn=ch=>pairOf(ch).filter(x=>BANKL.has(x));                  // 은행 글자 안에 짝이 있는 글자만 '짝 포함 문항'을 요구한다(4.5: 46개 중 22개)
const JLEVEL={J1:'ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅏㅓㅗㅜㅡㅣ',J2:'ㅎㅑㅕㅛㅠㅐㅔ',J3:'ㅊㅋㅌㅍ'};
function jLevel(w){let lv=1;for(const ch of w){const d=decomp(ch);if(!d)continue;for(const j of[d.cho,d.jung,d.jong]){if(!j)continue;
  const l=JLEVEL.J1.includes(j)?1:JLEVEL.J2.includes(j)?2:JLEVEL.J3.includes(j)?3:4;lv=Math.max(lv,l)}}return lv}

/* ── 낱말 은행 등급(4.5): 첫/끝 글자를 '정확히 같은' 글자로 공유하는 보기가 있는가 ── */
function gradeOf(w,bank=BANK){
  if(w.length===1)return'1';
  const a=w[0],b=w[w.length-1],f=bank.filter(x=>x!==w&&x.length>1&&x[0]===a),l=bank.filter(x=>x!==w&&x.length>1&&x[x.length-1]===b);
  if(f.length&&l.length)return f.some(x=>l.some(y=>y!==x))?'S':'Hf';
  return f.length?'Hf':l.length?'Hl':'N'}
const needLetters=w=>{const g=gradeOf(w);return g==='Hf'?[w[0]]:g==='Hl'?[w[w.length-1]]:g==='N'?[...new Set(w.split(''))]:[]};
const ehEq=(a,b)=>{if(a===b)return false;const x=decomp(a),y=decomp(b);return !!(x&&y&&x.cho===y.cho&&x.jong===y.jong&&((x.jung==='ㅐ'&&y.jung==='ㅔ')||(x.jung==='ㅔ'&&y.jung==='ㅐ')))};

/* ── 저장 틀 ── */
const emptyChild=()=>({posStats:{},picks:[],ansPos:[],rtMs:[],rtMedianMs:0,recentRates:[],recentClean:[],lastDay:'',easyAgain:[],plays:0,diagDone:false,sessionsToday:{}});
function newStore(){const t=clock.now();return{schema:KEY,v:1,created:t,updated:t,migrated:{from:[],at:0,ok:false},settings:{stage6Open:false,stage6OpenedDay:''},
  units:{word:{},syl:{},jamo:{}},child:emptyChild(),attempts:[],days:{},plays:[]}}
function mkUnit(day){return{state:'N',box:0,due:'',firstDay:day||'',lastDay:day||'',obsDay:'',firstReached:{A:'',R:'',M:'',decoded:''},transitions:[],failStreak:0,failDay:'',assistStreak:0,
  n:{att:0,clean:0,clean4:0,assist:0,miss:0,replay:0,seen:0},ev:[],flags:{posMemory:false,picMemory:false,guess:false},flagDay:'',pairs:{},pairDays:{},decoded:false,
  lastPos:-1,lastCtx:'',lastPic:'',lastOpts:[],pass4Box:0,conf:'',posFail:[],hold:{letters:[],wordText:false},legacy:null}}
const STATES=['N','L','A','R','M','X'];
function sanUnit(u,day){const o=mkUnit(day);if(!u||typeof u!=='object')return o;
  o.state=STATES.includes(u.state)?u.state:'N';o.box=clamp(Math.round(num(u.box,0)),0,5);o.due=isDay(u.due)?u.due:'';
  for(const k of['firstDay','lastDay','obsDay','flagDay','conf','failDay'])o[k]=isDay(u[k])?u[k]:'';
  if(u.firstReached&&typeof u.firstReached==='object')for(const k of['A','R','M','decoded'])o.firstReached[k]=isDay(u.firstReached[k])?u.firstReached[k]:'';
  if(Array.isArray(u.transitions))o.transitions=u.transitions.filter(t=>t&&isDay(t.d)).slice(-30).map(t=>({d:t.d,from:String(t.from).slice(0,2),to:String(t.to).slice(0,2)}));
  o.failStreak=clamp(num(u.failStreak,0),0,99);o.assistStreak=clamp(num(u.assistStreak,0),0,99);
  if(u.n&&typeof u.n==='object')for(const k in o.n)o.n[k]=Math.max(0,num(u.n[k],0));
  if(Array.isArray(u.ev))o.ev=u.ev.filter(e=>e&&typeof e==='object').slice(-10).map(e=>({d:isDay(e.d)?e.d:'',t:String(e.t||'T1').slice(0,3),r:String(e.r||'CL').slice(0,2),phase:String(e.phase||'test').slice(0,12),nOpts:num(e.nOpts,3),w:clamp(num(e.w,0),0,1),pos:num(e.pos,-1),picId:String(e.picId||'').slice(0,20),ctx:String(e.ctx||'').slice(0,12),comp:String(e.comp||'').slice(0,3),sb:!!e.sb,pairIncl:!!e.pairIncl}));
  if(u.flags&&typeof u.flags==='object')for(const k in o.flags)o.flags[k]=!!u.flags[k];
  if(u.pairs&&typeof u.pairs==='object')for(const k in u.pairs)if(String(k).length<9)o.pairs[k]=Math.max(0,num(u.pairs[k],0));
  if(u.pairDays&&typeof u.pairDays==='object')for(const k in u.pairDays)if(Array.isArray(u.pairDays[k]))o.pairDays[k]=u.pairDays[k].filter(isDay).slice(-14);
  o.decoded=false;                                              // 새 조합 읽기(T7)는 만들지 않았으므로 항상 false
  o.lastPos=num(u.lastPos,-1);o.lastCtx=String(u.lastCtx||'').slice(0,12);o.lastPic=String(u.lastPic||'').slice(0,20);
  if(Array.isArray(u.lastOpts))o.lastOpts=u.lastOpts.map(String).slice(0,4);
  o.pass4Box=clamp(num(u.pass4Box,0),0,5);
  if(Array.isArray(u.posFail))o.posFail=u.posFail.filter(isDay).slice(-6);
  if(u.hold&&typeof u.hold==='object'){if(Array.isArray(u.hold.letters))o.hold.letters=u.hold.letters.map(String).slice(0,4);o.hold.wordText=!!u.hold.wordText}
  if(u.legacy&&typeof u.legacy==='object')o.legacy={ev:clamp(num(u.legacy.ev,0),0,.6),stage:num(u.legacy.stage,0),ok:num(u.legacy.ok,0),clean:num(u.legacy.clean,0)};
  return o}
function sanitize(o){
  const L=newStore();if(!o||typeof o!=='object')return L;
  L.created=num(o.created,L.created);L.updated=num(o.updated,L.updated);
  if(o.migrated&&typeof o.migrated==='object'){L.migrated={from:Array.isArray(o.migrated.from)?o.migrated.from.map(String).slice(0,4):[],at:num(o.migrated.at,0),ok:!!o.migrated.ok}}
  if(o.settings&&typeof o.settings==='object'){L.settings.stage6Open=o.settings.stage6Open===true;L.settings.stage6OpenedDay=isDay(o.settings.stage6OpenedDay)?o.settings.stage6OpenedDay:''}
  const dayGuess=realToday();
  for(const k of['word','syl','jamo']){const src=o.units&&o.units[k];if(src&&typeof src==='object')for(const key in src){if(String(key).length>8)continue;L.units[k][key]=sanUnit(src[key],dayGuess)}}
  if(o.child&&typeof o.child==='object'){const c=o.child,d=L.child;
    if(c.posStats&&typeof c.posStats==='object')d.posStats=c.posStats;
    for(const k of['picks','ansPos'])if(Array.isArray(c[k]))d[k]=c[k].filter(x=>x&&typeof x==='object').slice(-24).map(x=>({n:num(x.n,3),p:num(x.p,0)}));
    if(Array.isArray(c.rtMs))d.rtMs=c.rtMs.map(x=>num(x,0)).filter(x=>x>0).slice(-30);d.rtMedianMs=median(d.rtMs);
    if(Array.isArray(c.recentRates))d.recentRates=c.recentRates.map(x=>clamp(num(x,0),0,1)).slice(-8);
    if(Array.isArray(c.recentClean))d.recentClean=c.recentClean.map(x=>clamp(num(x,0),0,1)).slice(-8);
    d.lastDay=isDay(c.lastDay)?c.lastDay:'';if(Array.isArray(c.easyAgain))d.easyAgain=c.easyAgain.map(String).slice(0,6);
    d.plays=Math.max(0,num(c.plays,0));d.diagDone=!!c.diagDone;
    if(c.sessionsToday&&typeof c.sessionsToday==='object')for(const k in c.sessionsToday)if(isDay(k))d.sessionsToday[k]=Math.max(0,num(c.sessionsToday[k],0));
    d.guessOn=!!c.guessOn}
  if(Array.isArray(o.attempts))L.attempts=o.attempts.filter(a=>a&&typeof a==='object'&&isDay(a.d)).slice(-500).map(a=>Object.assign({},a));
  if(o.days&&typeof o.days==='object')for(const d in o.days)if(isDay(d)){const x=o.days[d]||{};L.days[d]={att:num(x.att,0),ok:num(x.ok,0),sec:num(x.sec,0),new:num(x.new,0),sessions:num(x.sessions,0)}}
  if(Array.isArray(o.plays))L.plays=o.plays.filter(p=>p&&typeof p==='object').slice(-40).map(p=>Object.assign({},p));
  return L}
function median(a){if(!a||!a.length)return 0;const s=a.slice().sort((x,y)=>x-y),m=s.length>>1;return s.length%2?s[m]:(s[m-1]+s[m])/2}

/* ── 단위 접근 ── */
const kindOf=key=>key.slice(0,key.indexOf(':'));
const nameOf=key=>key.slice(key.indexOf(':')+1);
const getU=(L,key)=>L.units[kindOf(key)][nameOf(key)];
function ensureU(L,key,day){const k=kindOf(key),n=nameOf(key);return L.units[k][n]||(L.units[k][n]=mkUnit(day))}
const units=(L,kind)=>Object.keys(L.units[kind]).map(n=>[kind+':'+n,L.units[kind][n]]);

/* ── 오늘(시계 이상 보호, 5.5) ── */
function effToday(L){const real=realToday(),ld=L&&L.child&&L.child.lastDay;
  if(ld&&dn(ld)>dn(real)&&dn(ld)-dn(real)<=30)return ld;                 // 시계가 과거로 갔다: 마지막 날과 같은 날로 취급(새 복습을 내지 않음)
  return real}
function fixFuture(L){const real=realToday();                           // 시계가 미래로 갔다가 돌아온 경우: 먼 미래 due 를 간격으로 줄임
  const ld=L.child.lastDay;if(ld&&dn(ld)-dn(real)>30)L.child.lastDay=real;
  for(const kind of['word','syl','jamo'])for(const[,u]of units(L,kind)){if(u.due&&dn(u.due)-dn(real)>30){u.due=addD(real,INT[u.box]);u.obsDay=u.obsDay&&dn(u.obsDay)>dn(real)?real:u.obsDay;if(dn(u.lastDay)>dn(real))u.lastDay=real}}}

/* ═══ 증거와 판정 (3절) ═══ */
function evW(a){                                                        // 한 문항의 증거 점수(보기 수·구성 등급 보정, 결과 반영 전)
  let w=W[a.t]||0;
  if(a.nOpts<=2)w*=.5;
  if(kindOf(a.u)==='word'&&(a.t==='T4'||a.t==='T5')&&['Hf','Hl','N'].includes(a.comp))w=Math.min(w,.5);
  return w}
const pickOK=a=>a.nOpts>=3&&a.comp!=='E2';
function evidenceSum(u){let s=u.legacy?u.legacy.ev:0;for(const e of u.ev)if(e.phase==='test'&&e.r==='CL')s+=e.w;return s}
const cleanEv=u=>u.ev.filter(e=>e.phase==='test'&&e.r==='CL');
function letterConfirmed(L,ch){const u=L.units.syl[ch];return !!(u&&u.conf&&u.state!=='X')}
/* R 조건 다섯 가지(3.4). 반환: {ok, hold:{letters,wordText}} */
function evalR(L,key){
  const u=getU(L,key),kind=kindOf(key),name=nameOf(key),ce=cleanEv(u);
  const hold={letters:[],wordText:false};
  const c1=evidenceSum(u)>=1.2-1e-9;
  const days=new Set(ce.map(e=>e.d));if(u.legacy&&u.legacy.ev>0)days.add('legacy');
  const c3=days.size>=2;
  const c4=new Set(ce.filter(e=>e.pos>=0).map(e=>e.pos)).size>=2;
  const c5=!u.flags.posMemory&&!u.flags.picMemory&&!u.flags.guess;
  let c2=false;
  if(kind==='jamo'){c2=ce.some(e=>e.t==='T5'&&e.nOpts>=3&&e.w>=.65)}      // V3.4 조각 맞추기: 조각 3개 중 소리로 고른 정답(설계값)
  else if(kind==='syl'){c2=!!u.conf||ce.some(e=>e.t==='T5'&&e.nOpts>=4&&e.w>=.65&&(!pairIn(name).length||e.pairIncl))}
  else if(kind==='word'){
    const g=gradeOf(name);
    const strong=ce.some(e=>(e.t==='T4'&&!e.sb||e.t==='T5')&&e.nOpts>=3&&e.comp!=='E2');
    if(g==='S'||g==='1'){c2=ce.some(e=>(e.t==='T4'&&!e.sb||e.t==='T5')&&e.nOpts>=3&&e.comp!=='E2'&&e.w>=.65-1e-9);if(!c2)hold.wordText=true}
    else{const need=needLetters(name),miss=need.filter(l=>!letterConfirmed(L,l));hold.letters=miss;hold.wordText=!strong;c2=strong&&!miss.length}
  }
  return{ok:c1&&c2&&c3&&c4&&c5,c:[c1,c2,c3,c4,c5],hold}}
function evalM(L,key,u){
  if(u.state!=='R'||u.box<3||u.pass4Box<3)return false;
  if(kindOf(key)==='word'&&!nameOf(key).split('').every(ch=>{const s=L.units.syl[ch];return s&&(s.state==='R'||s.state==='M')}))return false;
  const f=u.flags;if(f.posMemory||f.picMemory||f.guess)return false;
  if(u.flagDay&&u.lastDay&&dn(u.lastDay)-dn(u.flagDay)<14)return false;
  return true}
function setState(u,to,day){if(u.state===to)return;u.transitions.push({d:day,from:u.state,to});if(u.transitions.length>30)u.transitions.shift();u.state=to;
  if(to!=='N'&&to!=='L'&&to!=='X'&&!u.firstReached[to])u.firstReached[to]=day}

/* 한 문항 결과를 단위 장부에 반영(3.4 표). a: {u,t,r:'CL'|'AS'|'FA',nOpts,pos,picId,ctx,comp,sb,pairIncl,pick,ans,opts,d} */
function applyAttempt(L,a,today){
  const key=a.u,u=ensureU(L,key,today),kind=kindOf(key),name=nameOf(key);
  const first=u.obsDay!==today,prevState=u.state;
  let w=evW(a);if(a.r==='AS')w*=.3;if(a.r==='FA')w=0;
  const ev={d:today,t:a.t,r:a.r,phase:first?'test':'retry',nOpts:a.nOpts,w:+w.toFixed(3),pos:a.pos,picId:a.picId||'',ctx:a.ctx||'',comp:a.comp||'',sb:!!a.sb,pairIncl:!!a.pairIncl};
  u.ev.push(ev);if(u.ev.length>10)u.ev.shift();
  u.lastDay=today;if(!u.firstDay)u.firstDay=today;
  u.n.att++;if(a.r==='CL'){u.n.clean++;if(a.t>='T4')u.n.clean4++}else if(a.r==='AS')u.n.assist++;else u.n.miss+=(a.t>='T4'?2:1);
  u.n.replay+=a.replays||0;
  if(a.pos>=0)u.lastPos=a.pos;if(a.ctx)u.lastCtx=a.ctx;if(a.picId)u.lastPic=a.picId;if(a.opts)u.lastOpts=a.opts.filter((o,i)=>i!==a.ans).map(String);
  if(a.r!=='CL'&&a.pick>=0&&a.opts&&a.ans!==a.pick&&a.opts[a.pick]!=null){const pk=name+'→'+a.opts[a.pick];if(pk.length<9){u.pairs[pk]=(u.pairs[pk]||0)+1;(u.pairDays[pk]=u.pairDays[pk]||[]).push(today);if(u.pairDays[pk].length>14)u.pairDays[pk].shift()}}
  detectMemory(L,u,a,today,first);
  if(!first)return u;                                                    // 같은 날 두 번째 관찰: 증거만 남기고 상태·상자·날짜는 건드리지 않음
  u.obsDay=today;
  if(a.r==='CL'&&kind==='syl'&&a.t==='T5'&&a.nOpts>=4&&(!pairIn(name).length||a.pairIncl))u.conf=today;
  const due0=u.due,gap=due0?Math.max(0,dn(today)-dn(due0)):0,dueNow=!due0||dn(today)>=dn(due0);
  const tomorrow=addD(today,1),hi=a.t>='T4';
  let box=u.box,due=u.due,st=u.state,check=false;
  const R=a.r;
  if(R==='CL'){u.failStreak=0;u.assistStreak=0}
  if(st==='N'){                                                           // 1~3
    if(R==='CL'){st='L';box=0;due=tomorrow}else if(R==='AS'){st='A';box=0;due=tomorrow}else{st='L';box=0;due=tomorrow;u.failStreak=1;u.failDay=today}
  }else if(st==='L'||st==='A'){
    if(R==='CL'){
      if(dueNow){box=Math.min(5,box+1);due=addD(today,INT[box]);st='L';check=true;if(hi&&box>=3)u.pass4Box=box}   // 4
      else{if(st==='A')st='L';check=true}                                                                              // 5·7
    }else if(R==='AS'){st='A';due=tomorrow}                                                                            // 6
    else{                                                                                                              // 8
      if(u.failDay!==today){u.failStreak=u.failDay&&u.failStreak>0?u.failStreak+1:1;u.failDay=today}
      st='L';due=tomorrow;if(u.failStreak>=2)st='X'}
  }else if(st==='R'||st==='M'){
    if(R==='CL'){if(dueNow){box=Math.min(5,box+1);due=addD(today,INT[box]);if(hi&&box>=3)u.pass4Box=Math.max(u.pass4Box,box)}}   // 9·10
    else if(R==='AS'){u.assistStreak++;if(u.assistStreak>=2){st='X';box=Math.max(0,box-1);due=tomorrow}else due=tomorrow}              // 11·12
    else{st='X';const itv=INT[box];box=gap>=itv*2?Math.max(0,box-1):Math.max(0,box-2);due=tomorrow;u.failStreak=1;u.failDay=today}   // 13
  }else if(st==='X'){
    if(R==='CL'){st='A';due=tomorrow;if(hi)check=true}else if(R==='AS'){due=tomorrow}else{box=0;due=tomorrow}                // 14~17
  }
  u.box=box;u.due=due;setState(u,st,today);
  if(check&&u.state!=='X'&&u.state!=='R'&&u.state!=='M'){const r=evalR(L,key);u.hold=r.hold;if(r.ok)setState(u,'R',today)}
  if(u.state==='R'&&evalM(L,key,u))setState(u,'M',today);
  if((u.flags.posMemory||u.flags.picMemory)&&(u.state==='R'||u.state==='M')){setState(u,'X',today);u.due=tomorrow}     // 18
  if(u.state==='L'||u.state==='A'||u.state==='X'){const r=evalR(L,key);u.hold=r.hold}else u.hold={letters:[],wordText:false};
  void prevState;return u}

/* 자리 외움(E)·그림 외움(F): 3.6 마지막 절 */
function detectMemory(L,u,a,today,first){
  const key=a.u;if(kindOf(key)!=='word')return;
  if(a.r==='FA'&&a.t==='T3'&&first){                                       // 자리·보기를 바꾼 재출제에서 실패, 직전엔 맞혔다 → 서로 다른 날 2번이면 자리 외움
    const prev=u.ev.slice(0,-1).filter(e=>e.phase==='test').pop();
    if(prev&&prev.r==='CL'&&prev.pos!==a.pos){if(!u.posFail.includes(today))u.posFail.push(today);if(u.posFail.length>=2){if(!u.flags.posMemory){u.flags.posMemory=true;u.flagDay=today}}}}
  if(a.r==='FA'&&a.t==='T2'&&first){const t1=u.ev.filter(e=>e.t==='T1'&&e.r==='CL'&&e.picId&&e.picId!==a.picId).length;if(t1&&!u.flags.picMemory){u.flags.picMemory=true;u.flagDay=today}}
  if(a.r==='CL'&&first&&a.t==='T4'&&!a.sb&&a.nOpts>=3&&a.comp!=='E2'){
    const dayOk=!u.flagDay||dn(today)>dn(u.flagDay);                        // 켜진 날 다음 날부터 해제 가능
    if(u.flags.posMemory&&dayOk&&a.newPosOpts){u.flags.posMemory=false;u.posFail=[]}
    if(u.flags.picMemory&&dayOk&&a.newPic){u.flags.picMemory=false}}}

/* ═══ 문항 기록과 판 정산 (3.2·3.6) ═══ */
function classify(raw){
  if(raw.unobserved)return'UN';
  if(raw.practice)return'PR';
  if(raw.t==='T4'&&raw.sbBefore)return'PR';                                // 글자만 보여 주는 문제에서 목표 소리를 먼저 들었다
  if(raw.reveal)return'PR';                                                // 정답이 먼저 드러남(힌트 2단계 이상, 모모가 대신 놓음)
  if(raw.miss>=2||!raw.correct)return'FA';
  if(raw.miss===1)return'AS';
  return'CL'}
function signals(L,raw,sess){                                              // 한 문항이 끝날 때 그 문항까지의 선택만 보고 표시를 붙인다(3.6 규칙 1)
  const sig=[],c=L.child;
  if(raw.nOpts>=3&&raw.pick>=0){
    c.picks.push({n:raw.nOpts,p:raw.pick});if(c.picks.length>24)c.picks.shift();
    const same=c.picks.filter(x=>x.n===raw.nOpts),last12=same.slice(-12),th=raw.nOpts===3?8:7;
    let run=0;for(let i=same.length-1;i>=0&&same[i].p===raw.pick;i--)run++;
    const cnt=last12.filter(x=>x.p===raw.pick).length;
    if(run>=6||cnt>=th)sig.push('p')}
  if(raw.taps2s>=3)sig.push('c');
  const lim=Math.max(600,(c.rtMedianMs||0)*.4);
  if(raw.nOpts>=3&&(raw.early||raw.rt<lim)&&raw.correct){sess.fast++;if(sess.fast>=3)sig.push('d')}
  return sig}
function rollDays(L,a,today){const d=L.days[today]||(L.days[today]={att:0,ok:0,sec:0,new:0,sessions:0});if(a.phase==='test'){d.att++;if(a.r==='CL'||a.r==='AS')d.ok++}}
/* 문항 하나를 기록(아직 장부에는 반영하지 않음 applied:false) */
function addAttempt(L,sess,raw){
  const today=sess.d,r=classify(raw);
  const a={ts:clock.now(),d:today,u:raw.u,t:raw.t,r:r==='CL'||r==='AS'||r==='FA'?r:r,phase:r==='PR'?'practice':r==='UN'?'unobserved':'test',
    nOpts:raw.nOpts||3,comp:raw.comp||'',opts:raw.opts||null,ans:raw.ans,pick:raw.pick,pos:raw.pos!=null?raw.pos:raw.ans,miss:raw.miss||0,hint:raw.hint||0,replays:raw.replays||0,
    rt:raw.rt||0,early:!!raw.early,taps2s:raw.taps2s||0,sb:!!raw.sbBefore,sig:[],gu:false,applied:false,play:sess.id,picId:raw.picId||'',scene:raw.ctx||'',pairIncl:!!raw.pairIncl,
    newPosOpts:!!raw.newPosOpts,newPic:!!raw.newPic,fast:false};
  const jm=kindOf(raw.u)==='jamo';                                        // 자모 조각은 찍기 신호·속도·자리 통계에 섞지 않는다
  if(!jm&&(r==='CL'||r==='AS'||r==='FA')){a.sig=signals(L,raw,sess);a.fast=!!((raw.early||raw.rt<Math.max(600,(L.child.rtMedianMs||0)*.4))&&raw.correct)}
  if(!jm&&r==='CL'&&!raw.early&&raw.rt>0){L.child.rtMs.push(raw.rt);if(L.child.rtMs.length>30)L.child.rtMs.shift();L.child.rtMedianMs=median(L.child.rtMs)}
  if(!jm&&raw.nOpts>=3&&raw.ans!=null&&r!=='UN'){L.child.ansPos.push({n:raw.nOpts,p:raw.ans});if(L.child.ansPos.length>24)L.child.ansPos.shift()}
  L.attempts.push(a);if(L.attempts.length>500)L.attempts.splice(0,L.attempts.length-500);
  L.child.lastDay=today>(L.child.lastDay||'')?today:L.child.lastDay;
  return a}
/* 판 정산(3.6 규칙 2~7): 찍기로 바꿀 문항을 정하고, 나머지를 문항 순서대로 3.4 표에 넣는다. 여러 번 불러도 한 번만 반영된다. */
const asked=(L,playId)=>L.attempts.some(a=>a.play===playId&&a.t!=='PR');          // PR 은 소개 카드, 나머지는 선택지를 보여 준 문항
function settle(L,playId){
  const list=L.attempts.filter(a=>a.play===playId&&!a.applied);if(!list.length)return null;
  const today=list[0].d,obs=list.filter(a=>a.phase==='test');
  const hasP=obs.some(a=>a.sig.includes('p')),hasD=obs.some(a=>a.sig.includes('d'));
  let gu=0,guD=0,guC=0,guP=0,fastOnly=0;
  for(const a of obs){const bad=a.sig.includes('c')||(hasP&&hasD&&(a.sig.includes('p')||a.sig.includes('d')));
    if(bad){a.gu=true;gu++;if(a.sig.includes('d'))guD++;if(a.sig.includes('c'))guC++;if(a.sig.includes('p'))guP++;if(a.sig.includes('d')&&!a.sig.includes('p')&&!a.sig.includes('c'))fastOnly++}}
  // 자리 계열만 켜진 경우: 증거는 깎지 않고 관찰(posStick)만
  const posStick=obs.some(a=>a.sig.includes('p'));
  let cl=0,as=0,fa=0;
  for(const a of list){
    if(a.phase==='practice'){const u=ensureU(L,a.u,today);u.n.seen++;u.lastDay=today;if(!u.firstDay)u.firstDay=today;if(a.u.startsWith('word:'))for(const ch of nameOf(a.u)){const s=ensureU(L,'syl:'+ch,today);s.n.seen++}}
    else if(a.phase==='test'){
      if(a.gu){const u=ensureU(L,a.u,today);u.n.seen++;if(!L.child.easyAgain.includes(a.u))L.child.easyAgain.push(a.u)}
      else{applyAttempt(L,a,today);if(kindOf(a.u)!=='jamo'){if(a.r==='CL')cl++;else if(a.r==='AS')as++;else fa++;rollDays(L,a,today)}}}   // 자모 결과는 낱말·글자 성공률과 따로
    a.applied=true}
  // 선택지를 한 번도 보여 주지 않고 끝난 빈 판(소개 카드만 보고 나감)은 판 수·성공률·복습 집계에 넣지 않는다. 본 소개는 위에서 '본 적 있음'으로만 남는다
  if(!asked(L,playId))return null;
  if(gu){L.child.guessOn=true;for(const a of obs)if(a.gu){const u=getU(L,a.u);if(u)u.flags.guess=true}}
  else if(L.child.guessOn){L.child.guessOn=false;for(const kind of['word','syl'])for(const[,u]of units(L,kind))u.flags.guess=false}
  const done=cl+as+fa,rate=done?(cl+as)/done:null,cleanR=done?cl/done:null;
  if(rate!==null){L.child.recentRates.push(rate);L.child.recentClean.push(cleanR);if(L.child.recentRates.length>8){L.child.recentRates.shift();L.child.recentClean.shift()}}
  const dd=L.days[today]||(L.days[today]={att:0,ok:0,sec:0,new:0,sessions:0});dd.sessions++;
  L.child.sessionsToday[today]=(L.child.sessionsToday[today]||0)+1;
  for(const k of Object.keys(L.child.sessionsToday))if(dn(today)-dn(k)>30)delete L.child.sessionsToday[k];
  L.child.plays++;
  const sum={id:playId,d:today,len:list.length,cl,as,fa,gu,guD,guC,guP,fastOnly,posStick,pr:list.filter(a=>a.phase==='practice').length};
  L.plays.push(sum);if(L.plays.length>40)L.plays.shift();
  return sum}
const unsettled=L=>[...new Set(L.attempts.filter(a=>!a.applied).map(a=>a.play))];
function settleAll(L){const out=[];for(const id of unsettled(L)){const s=settle(L,id);if(s)out.push(s)}return out}

/* ═══ 마이그레이션 (8.2): momo_v3(S.letters·S.words) + momo_v32_play → momo_learn_v1. 원본은 건드리지 않는다. 여러 번 실행해도 같은 결과. ═══ */
function migrate(S,P,tdy,base){
  const L=base||newStore();if(L.migrated&&L.migrated.ok)return L;
  const today=tdy||realToday(),tom=addD(today,1);S=S||{};P=P||{};
  const wk=l=>{const x=S.letters[l];return clamp(num(x.miss,0)*2+num(x.hint,0)*1.2-num(x.solo,0)*1.5,0,8)};
  const lastD=ms=>ms>0?dk(ms):today;
  const letters=S.letters&&typeof S.letters==='object'?S.letters:{};
  for(const l in letters){if(!/^[가-힣]$/.test(l))continue;const x=letters[l]||{};const ok=num(x.ok,0),solo=num(x.solo,0),seen=num(x.seen,0),miss=num(x.miss,0);
    if(ok===0&&seen===0&&miss===0)continue;
    const u=mkUnit(lastD(num(x.last,0)));
    S.letters=letters;
    if(wk(l)>=4){u.state='X';u.box=0;u.due=tom}
    else if(solo>=1){u.state='L';u.box=1;u.due=tom;u.legacy={ev:Math.min(.6,solo*.2),stage:0,ok,clean:solo}}
    else if(ok>=1){u.state='A';u.box=0;u.due=tom;u.legacy={ev:.1,stage:0,ok,clean:0}}
    else{u.state='N'}
    u.n.seen=seen;u.n.att=ok+miss;u.n.miss=miss;u.n.clean=solo;u.n.assist=Math.max(0,ok-solo);u.lastDay=lastD(num(x.last,0));
    L.units.syl[l]=u;
    const d=decomp(l);if(d&&u.state!=='N'){for(const j of[d.cho,d.jung]){const ju=L.units.jamo[j]||(L.units.jamo[j]=mkUnit(u.firstDay));ju.n.seen++}if(d.jong){const k='coda:'+d.jong;const ju=L.units.jamo[k]||(L.units.jamo[k]=mkUnit(u.firstDay));ju.n.seen++}}}
  const words=S.words&&typeof S.words==='object'?S.words:{};
  for(const w in words){const x=words[w]||{};const ok=num(x.ok,0),clean=num(x.clean,0),stage=num(x.stage,0);if(ok<1)continue;
    const u=mkUnit(lastD(num(x.last,0)));
    if(stage>=1&&clean>=1){u.state='L';u.box=stage===1?0:1;u.legacy={ev:Math.min(.6,clean*.2),stage,ok,clean}}
    else{u.state='A';u.box=0;u.legacy={ev:.1,stage,ok,clean}}
    u.due=tom;u.n.att=ok;u.n.clean=clean;u.n.miss=num(x.miss,0);u.n.assist=Math.max(0,ok-clean);u.lastDay=lastD(num(x.last,0));
    L.units.word[w]=u}
  const pw=P.words&&typeof P.words==='object'?P.words:{};
  for(const w in pw){const x=pw[w]||{};if(!x.learned)continue;const r=Math.max(0,num(x.reviews,0)),box=Math.min(r,2);
    const u=L.units.word[w]||mkUnit(isDay(x.first)?x.first:today);
    const nb=Math.max(u.box,box);u.state=r>=1||u.state==='L'?'L':(u.state==='A'?'A':'A');if(r>=1)u.state='L';
    u.box=nb;u.legacy=u.legacy||{ev:Math.min(.6,Math.max(1,r)*.2),stage:0,ok:num(x.ok,1),clean:0};
    const ld=isDay(x.lastDay)?x.lastDay:today;u.lastDay=ld;let due=addD(ld,INT[nb]);if(dn(due)<=dn(today))due=tom;u.due=due;
    u.lastPos=num(x.lastPos,-1);u.lastCtx=String(x.lastCtx||'').slice(0,12);u.firstDay=isDay(x.first)?x.first:u.firstDay;
    u.n.att=Math.max(u.n.att,num(x.ok,0));u.n.miss=Math.max(u.n.miss,num(x.miss,0));
    L.units.word[w]=u}
  if(Array.isArray(P.log))for(const e of P.log.slice(-60)){if(!e||!isDay(e.day)||!e.w)continue;
    const r=num(e.auto,0)>=1?'FA':(Array.isArray(e.hints)&&e.hints.length)||num(e.assist,0)?'AS':num(e.miss,0)===0?'CL':'AS';
    L.attempts.push({ts:num(e.ts,0),d:e.day,u:'word:'+e.w,t:'T3',r,phase:'test',nOpts:3,comp:'',opts:null,ans:0,pick:0,pos:num(e.pos,-1),miss:num(e.miss,0),hint:0,replays:0,rt:0,early:false,taps2s:0,sb:false,sig:[],gu:false,applied:true,play:'legacy#'+e.day,picId:'',scene:String(e.ctx||'').slice(0,12),pairIncl:false,legacy:true})}
  const tm=S.time&&typeof S.time==='object'?S.time:{};
  for(const d in tm)if(isDay(d)){const x=L.days[d]||(L.days[d]={att:0,ok:0,sec:0,new:0,sessions:0});x.sec=Math.max(x.sec,num(tm[d],0))}
  L.migrated={from:['momo_v3','momo_v32_play'],at:clock.now(),ok:true};
  return L}

/* ── 저장소 읽고 쓰기 (화면 코드는 localStorage 를 그대로 넘긴다) ── */
function open(storage,S,P){
  let raw=null,bad=false,L=null;
  try{raw=storage.getItem(KEY)}catch(e){return{L:migrate(S,P),ok:false}}
  if(raw!=null){try{const o=JSON.parse(raw);if(o&&o.schema===KEY)L=sanitize(o);else bad=true}catch(e){bad=true}
    if(bad){try{storage.setItem(KEY+'_corrupt_'+clock.now(),raw)}catch(e){}}}
  if(!L&&bad){try{const p=storage.getItem(KEY+'_prev');if(p){const o=JSON.parse(p);if(o&&o.schema===KEY)L=sanitize(o)}}catch(e){}}
  if(!L){L=migrate(S,P)}
  else if(!L.migrated.ok){L=migrate(S,P,undefined,L)}
  fixFuture(L);settleAll(L);
  if(L.settings.stage6Open===true||L.settings.stage6OpenedDay){                 // 6~8단계는 불러올 때마다 잠김에서 시작(예전 열림 상태는 풀고 저장값도 바꾼다)
    L.settings.stage6Open=false;L.settings.stage6OpenedDay='';try{raw=save(storage,L,raw)||raw}catch(e){}}
  return{L,ok:true,raw}}
function save(storage,L,prevRaw){try{L.updated=clock.now();const raw=JSON.stringify(L);if(prevRaw)storage.setItem(KEY+'_prev',prevRaw);storage.setItem(KEY,raw);return raw}catch(e){return null}}

return{asked,INT,BANK,SINGLE,W,KEY,clock,get rng(){return rng},set rng(f){rng=f},dk,dn,addD,realToday,effToday,num,clamp,isDay,median,decomp,compose,pairOf,pairIn,jLevel,gradeOf,needLetters,ehEq,
  newStore,mkUnit,sanitize,getU,ensureU,units,kindOf,nameOf,evW,evalR,evalM,applyAttempt,classify,addAttempt,settle,settleAll,unsettled,migrate,open,save,fixFuture,letterConfirmed,setState,STATES,pickOK,evidenceSum}
})();

/* ════════════════════════════════════════════════════════════════
   V3.3 맞춤 출제 + 진단 + 주간 리포트 계산 (설계서 4·6·7절). 화면은 learnui.js.
   LRN(learn.js)에 이어 붙인다.
   ════════════════════════════════════════════════════════════════ */
(function(){
'use strict';
const{INT,BANK,SINGLE,compose,clock,dn,addD,decomp,pairOf,gradeOf,needLetters,ehEq,units,getU,ensureU,kindOf,nameOf,effToday,clamp,settle,addAttempt,jLevel}=LRN;
const R=()=>LRN.rng();
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(R()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick1=a=>a[Math.floor(R()*a.length)];
const hasPic=w=>BANK.includes(w);                                          // 그림이 있는 낱말(29개). 빵·공은 임시 그림이라 그림 문제를 내지 않음
const wordsAll=()=>BANK.concat(SINGLE);
const eulreul=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return(c>=0&&c%28!==0)?'을':'를'};

/* ── 글자·낱말 보기 만들기 (4.5) ── */
function sharesLetter(a,b){for(const x of a)if(b.includes(x))return true;return false}
function similarLetters(a,b){for(const x of a)for(const y of b)if(pairOf(x).includes(y))return true;return false}
const farWord=(w,x)=>x!==w&&!sharesLetter(w,x)&&!similarLetters(w,x)&&!ehEq(w[0],x[0])&&!ehEq(w[w.length-1],x[x.length-1]);
function pickAvoid(list,avoid,n=1){const a=shuf(list),good=a.filter(x=>!avoid.includes(x)),rest=a.filter(x=>avoid.includes(x));return good.concat(rest).slice(0,n)}
function distractWords(w,t,nNeed,avoid,easy){
  const others=BANK.filter(x=>x!==w),out=[];
  const grade=gradeOf(w);
  if((t==='T4'||t==='T5')&&!easy&&w.length>1){
    const F=others.filter(x=>x[0]===w[0]),Lw=others.filter(x=>x[x.length-1]===w[w.length-1]);
    if(F.length&&(grade==='S'||grade==='Hf')&&out.length<nNeed)out.push(pickAvoid(F,avoid)[0]);
    if(Lw.length&&(grade==='S'||grade==='Hl')&&out.length<nNeed){const c=Lw.filter(x=>!out.includes(x));if(c.length)out.push(pickAvoid(c,avoid)[0])}
  }
  const far=others.filter(x=>farWord(w,x)&&!out.includes(x)&&!out.some(o=>ehEq(o[0],x[0])));
  while(out.length<nNeed&&far.length){const c=pickAvoid(far.filter(x=>!out.includes(x)&&!out.some(o=>sharesLetter(o,x))),avoid)[0]||pickAvoid(far.filter(x=>!out.includes(x)),avoid)[0];if(!c)break;out.push(c)}
  return out}
function letterUniverse(L){const s=new Set();for(const w of wordsAll())for(const ch of w)s.add(ch);for(const k in L.units.syl)s.add(k);return[...s]}
function distractLetters(L,ch,nNeed,avoid,easy){
  const uni=letterUniverse(L).filter(x=>x!==ch),out=[];let pairIncl=false;
  const d=decomp(ch);
  if(!easy){const pr=pairOf(ch).filter(x=>uni.includes(x)&&!ehEq(ch,x));if(pr.length&&out.length<nNeed){out.push(pickAvoid(pr,avoid)[0]);pairIncl=true}}
  const far=uni.filter(x=>{const e=decomp(x);return e&&d&&e.cho!==d.cho&&e.jung!==d.jung&&!pairOf(ch).includes(x)&&!ehEq(ch,x)&&!out.some(o=>ehEq(o,x)||pairOf(o).includes(x)||pairOf(x).includes(o))});
  while(out.length<nNeed&&far.length){const c=pickAvoid(far.filter(x=>!out.includes(x)&&!out.some(o=>o===x||ehEq(o,x)||pairOf(o).includes(x))),avoid)[0];if(!c)break;out.push(c)}
  return{out,pairIncl}}
function ansSlot(L,n,lastPos,tryAvoidLast=true){
  const hist=L.child.ansPos.filter(x=>x.n===n).slice(-12),cnt=Array(n).fill(0);hist.forEach(x=>{if(x.p<n)cnt[x.p]++});
  const wts=cnt.map((c,i)=>(tryAvoidLast&&i===lastPos)?0:1/Math.pow(1+c,2));
  let t=wts.reduce((a,b)=>a+b,0)*R(),i=0;for(;i<n-1&&(t-=wts[i])>0;i++);return i}
const sameSet=(a,b)=>a.length===b.length&&a.every(x=>b.includes(x));

/* 문항 만들기. spec: {u, t(T1|T3|T4|T5), easy(2택), role} → 화면이 그대로 그릴 수 있는 문제 */
function buildQuestion(L,spec,sess){
  const key=spec.u,kind=kindOf(key),name=nameOf(key),u=L.units[kind][name]||null;
  const q={u:key,role:spec.role||'',easy:!!spec.easy,kind,name};
  const loc=(sess&&sess.local&&sess.local[key])||null,last=loc||(u?{lastPos:u.lastPos,lastOpts:u.lastOpts}:null);
  if(spec.intro){q.intro=true;q.t='PR';q.nOpts=0;q.picId='q_'+name;q.hasPic=hasPic(name);q.line=`모모가 처음 보는 거야! ${name}! 같이 볼까?`;q.sound=name;return q}
  if(kind==='syl'){
    const n=spec.easy?2:4;let best=null;
    for(let tries=0;tries<8;tries++){
      const dl=distractLetters(L,name,n-1,last?last.lastOpts:[],spec.easy);
      if(dl.out.length<n-1)continue;
      const pos=ansSlot(L,n,last?last.lastPos:-1),opts=dl.out.slice();opts.splice(pos,0,name);
      best={opts,pos,pairIncl:dl.pairIncl};if(!last||last.lastPos<0||pos!==last.lastPos)break}
    if(!best)return null;
    Object.assign(q,{t:'T5',nOpts:n,opts:best.opts.map(v=>({v})),ans:best.pos,pos:best.pos,comp:spec.easy?'E2':'L',pairIncl:best.pairIncl&&!spec.easy,sound:name,
      line:spec.role==='check'?`이 글자를 본 적 있지? 모모가 말하는 글자를 찾아줘!`:'모모가 꿈에서 글자를 말했어! 어떤 글자였을까?'});
    return q}
  // 낱말
  let t=spec.t||'T1';
  if(!hasPic(name))t='T5';                                                 // 그림이 없는 낱말은 소리→낱말 카드(T5)만
  const n=spec.easy?2:3,fam=t==='T1'||t==='T3';
  let best=null;
  const pool=BANK.concat(SINGLE).filter(x=>x!==name);
  for(let tries=0;tries<10;tries++){
    let ds=(name.length===1)?pickAvoid(SINGLE.filter(x=>x!==name),[],1).concat(pickAvoid(BANK,[],n-2)).slice(0,n-1):distractWords(name,fam?'T1':t,n-1,last?last.lastOpts:[],spec.easy);
    if(spec.easy&&name.length>1){const fw=pool.filter(x=>hasPic(x)&&farWord(name,x));ds=[pickAvoid(fw,last?last.lastOpts:[])[0]].filter(Boolean)}
    if(ds.length<n-1)continue;
    const pos=ansSlot(L,n,last?last.lastPos:-1),opts=ds.slice();opts.splice(pos,0,name);
    const changed=!last||last.lastOpts.length===0||!sameSet(ds,last.lastOpts);
    best={opts,pos,changed};
    if(!last||last.lastPos<0||(pos!==last.lastPos&&changed))break}
  if(!best)return null;
  const asked=!!(last&&last.lastPos>=0);
  if(fam){const ok=asked&&best.pos!==last.lastPos&&best.changed;t=ok?'T3':'T1'}
  const comp=spec.easy?'E2':(t==='T4'||t==='T5')?gradeOf(name):'';
  Object.assign(q,{t,nOpts:n,opts:best.opts.map(v=>t==='T4'?{v,pic:'q_'+v}:{v}),ans:best.pos,pos:best.pos,comp,picId:hasPic(name)?'q_'+name:'',
    newPosOpts:asked&&best.pos!==last.lastPos&&best.changed,sound:name});
  if(t==='T1'||t==='T3')q.line=pick1([`${name}${eulreul(name)} 찾아줘! 어느 이름표일까?`,`그림을 보고 이름표를 찾아줄래?`,`이 그림의 이름표는 어떤 걸까?`]);
  else if(t==='T4')q.line='모모가 편지를 받았어. 여기 뭐라고 써 있을까?';
  else q.line='모모가 잠꼬대를 해! 뭐라고 했는지 찾아줄래?';
  return q}

/* ═══ 출제 풀 (4.1) ═══ */
function dueRisk(u,d){const gap=Math.max(0,dn(d)-dn(u.due));return Math.min(gap,21)/INT[u.box]+(5-u.box)*.2}
function pools(L,sess){
  const d=sess.d,used=sess.used,fresh=sess.freshMode;
  const free=(key,u)=>!used.has(key)&&(fresh||u.obsDay!==d);
  const D=[],X=[],E=[],SEEN=[];
  const okWord=w=>hasPic(w)||SINGLE.includes(w);
  for(const kind of['word','syl'])for(const[key,u]of units(L,kind)){
    if(kind==='word'&&!okWord(nameOf(key)))continue;
    if(!free(key,u))continue;
    if(u.state==='X')X.push([key,u]);
    else if(u.due&&dn(u.due)<=dn(d)&&(u.state==='L'||u.state==='A'||u.state==='R'||u.state==='M'))D.push([key,u]);
    if(kind==='word'){
      if(u.state==='N'&&u.n.att===0&&u.n.seen>0)SEEN.push([key,u]);
      else if(u.state==='R'||u.state==='M'||u.state==='L'||u.state==='A')E.push([key,u])}}
  D.sort((a,b)=>dueRisk(b[1],d)-dueRisk(a[1],d));
  X.sort((a,b)=>(a[1].lastDay||'').localeCompare(b[1].lastDay||''));
  const eScore=([,u])=>(u.state==='R'||u.state==='M'?0:u.legacy?1:2)+R()*.5;                // 성공이 확실한 것 먼저
  E.sort((a,b)=>eScore(a)-eScore(b));
  const NEW=BANK.filter(w=>!used.has('word:'+w)&&!(L.units.word[w]&&(L.units.word[w].state!=='N'||L.units.word[w].n.seen>0)))
    .map((w,i)=>({w,k:(w.split('').every(c=>{const s=L.units.syl[c];return s&&(s.state==='R'||s.state==='M')})?-10:0)+jLevel(w)*10+i*.01})).sort((a,b)=>a.k-b.k).map(x=>'word:'+x.w);
  return{D,X,E,SEEN,NEW}}

/* 단위의 문제 유형 고르기(4.4): 단계별로 한 칸씩 올리고 내린다 */
function typeFor(L,key,u,ctx){
  if(kindOf(key)==='syl')return{t:'T5',easy:!!ctx.easy};
  const name=nameOf(key);if(!hasPic(name))return{t:'T5',easy:!!ctx.easy};
  if(ctx.soft||ctx.easy||!u||u.state==='N'||u.state==='X')return{t:'T3',easy:!!ctx.easy||!!(u&&u.flags.guess)};       // 쉬운 형태: 그림이 보이는 T1/T3
  if(u.flags.guess)return{t:'T3',easy:true};
  const tests=u.ev.filter(e=>e.phase==='test'),last4=tests.filter(e=>e.t==='T4'||e.t==='T5').pop();
  const lowClean=tests.filter(e=>e.r==='CL'&&(e.t==='T1'||e.t==='T3'));
  const posAsk=u.flags.posMemory;
  if(posAsk)return{t:'T4'};                                                // 자리 외움 의심: 자리·보기를 바꾼 T4로 확인
  if(u.state==='R'||u.state==='M')return{t:(last4&&last4.t==='T4')?'T5':'T4'};
  if(u.legacy&&!tests.length&&ctx.confirms<2)return{t:(R()<.5)?'T4':'T5',confirm:true};      // 이전된 기록은 첫 판부터 확인 문항 후보
  const spread=new Set(lowClean.map(e=>e.pos)).size>=2;
  if(lowClean.length>=2&&spread&&ctx.rate>=.7&&ctx.confirms<2)return{t:(last4&&last4.t==='T4')?'T5':'T4',confirm:true};
  return{t:'T3'}}

/* ═══ 한 판 (4.2·4.3): 6칸이 기본, 3~8칸으로 늘고 준다 ═══ */
const ROLES=['warm','review','new','review2','need','last'];
function startSession(L,opts={}){
  const d=opts.today||effToday(L),nth=(L.child.sessionsToday[d]||0)+1;let n=nth;          // nth: 오늘 몇 번째 판인가. n 은 겹치지 않는 판 번호(빈 판은 판 수에 안 들어가므로 둘이 다를 수 있다)
  let id=d+'#'+n;while(L.attempts.some(a=>a.play===id)||L.plays.some(p=>p.id===id))id=d+'#'+(++n);
  const rates=L.child.recentRates.slice(-2),cl=L.child.recentClean.slice(-2);
  const s={L,id,d,diag:!L.child.diagDone,target:6,idx:0,used:new Set(),words:[],res:[],consecFA:0,fast:0,confirms:0,letterChecks:0,dueUsed:0,finished:false,reason:'',freshMode:false,introduced:[],local:{},
    sessionN:nth,lowTwo:rates.length>=2&&rates.every(r=>r<.6),highTwo:rates.length>=2&&rates.every(r=>r>.9)&&cl.every(r=>r>.7),easyNext:false,needHelp:false,history:[]};
  const p=pools(L,s);
  if(!p.D.length&&!p.X.length&&!p.E.length&&!p.SEEN.length)s.freshMode=true;     // 첫 이용·모든 단위가 처음: 연습 칸을 만든다(4.2 첫 판 대체 문항)
  s.noNew=s.lowTwo||L.child.guessOn||nth>=3;                                        // 성공률이 낮거나 찍기 의심이거나 하루 3판째부터 새 낱말 없음
  s.maxNew=s.highTwo?2:1;s.newCount=0;
  /* [판 길이 규칙 — 선생님이 정한 해석]
     설계 답 2의 '3~8 조절'은 '판 단위'로 적용한다. 첫 판은 6칸으로 시작하되, 이전 기록의 후보가 부족하면 그보다 적을 수 있다
     (예: 이전 기록에 고래 하나뿐이면 첫 진단 화면이 5칸으로 시작). 어려워하면 판 도중에 줄일 수만 있고(5칸·3연속 실패 3칸),
     같은 판 안에서 늘리지는 않는다. 잘한 판의 8칸은 '다음 판부터' 적용한다(최근 두 판이 매우 잘 됐고 실제로 채울 수 있을 때 8칸으로 시작). */
  /* 시작할 때 실제로 채울 수 있는 칸 수에 목표를 맞춘다(복습 도래는 최대 3개, 새 낱말 1개, 마지막 쉬운 마무리 1개). 진행 중에는 늘리지 않고, 어려워하면 줄이기만 한다(adjust). */
  if(!s.freshMode){const isDue=u=>!!(u&&u.due&&u.state!=='N'&&dn(u.due)<=dn(d));
    const dueKeys=new Set([...p.D,...p.X.filter(([,u])=>isDue(u)),...p.E.filter(([,u])=>isDue(u))].map(x=>x[0]));
    const calm=[...p.E,...p.SEEN].filter(([k,u])=>!isDue(u)).length+p.X.filter(([,u])=>!isDue(u)).length;
    s.cap=Math.min(3,dueKeys.size)+calm+(s.noNew?0:Math.min(p.NEW.length,3))+1;s.cap8=Math.min(3,dueKeys.size)+calm+(s.noNew?0:Math.min(p.NEW.length,s.maxNew))+1;s.target=Math.min(6,Math.max(3,s.cap));if(s.highTwo&&!L.child.guessOn&&s.cap8>=8)s.target=8}   // 8칸도 시작할 때만 정한다(최근 두 판이 매우 잘 됐고 실제로 채울 수 있을 때)
  // 찍기로 빠진 단위는 다음 판 초반에 보기 2개로 한 번 더
  s.again=(L.child.easyAgain||[]).filter(k=>getU(L,k)&&getU(L,k).obsDay!==d).slice(0,2);s.again0=s.again.slice();L.child.easyAgain=(L.child.easyAgain||[]).filter(k=>!s.again.includes(k));
  return s}
function roleAt(s,i){if(i>=s.target-1)return'last';if(i<5)return ROLES[i];return'challenge'}
const rateOf=s=>{const o=s.res.filter(r=>r.r==='CL'||r.r==='AS'||r.r==='FA');return o.length?o.filter(r=>r.r!=='FA').length/o.length:1};
const cleanOf=s=>{const o=s.res.filter(r=>r.r==='CL'||r.r==='AS'||r.r==='FA');return o.length?o.filter(r=>r.r==='CL').length/o.length:1};

function scriptSpec(s){                                                    // V3.4 사건 미션: 낱말 순서는 이야기가 정하고, 문제 유형은 학습 상태가 정한다
  const step=s.script[s.idx];if(!step)return null;
  const L=s.L,key='word:'+step.w,u=getU(L,key),isNew=!u||(u.state==='N'&&!u.n.seen);
  const hard=isNew||!u||u.state==='N'||u.state==='X'||s.consecFA>=2;
  const ty=step.play==='scatter'?{t:'T5',easy:hard}:typeFor(L,key,u,{easy:s.consecFA>=2,rate:rateOf(s),confirms:s.confirms});
  if(isNew&&hasPic(step.w))return{u:key,role:'mission',intro:true,thenQ:true,t:'PR',then:{t:step.play==='scatter'?'T5':'T1',easy:true}};
  return{u:key,role:'mission',t:ty.t,easy:!!ty.easy,confirm:ty.confirm}}

function nextSpec(s){
  if(s.script)return scriptSpec(s);
  const L=s.L,i=s.idx,role=roleAt(s,i),p=pools(L,s);
  const isDueU=u=>!!(u&&u.due&&u.state!=='N'&&dn(u.due)<=dn(s.d));
  const take=arr=>arr.find(([k,u])=>!s.used.has(k)&&!(s.dueUsed>=3&&isDueU(u)));      // 복습 차례 낱말은 어느 칸으로 들어와도 한 판 3개까지
  const mk=(key,u,extra)=>{const ctx={easy:!!s.easyNext,soft:!!(extra&&extra.soft),rate:rateOf(s),confirms:s.confirms};const ty=typeFor(L,key,u,ctx);return{u:key,role,t:ty.t,easy:!!ty.easy||ctx.easy,confirm:ty.confirm}};
  if(s.freshMode){                                                          // 첫 판 대체: 새 낱말 최대 3개를 T1로 소개, 같은 낱말을 위치만 바꿔 한 번 더(T3)
    const newK=p.NEW.filter(k=>!s.used.has(k));
    if(i<3&&s.consecFA>=2&&s.introduced.length)                              // 두 번 연속 어려워하면: 새 낱말 대신 이미 본 낱말을 보기 두 개로
      return{u:s.introduced[s.introduced.length-1],role:'again',t:'T3',fresh:true,again:true,easy:true};
    if(i<3){const k=newK[0];if(!k)return null;return{u:k,role:'new',t:'T1',intro:true,thenQ:true,easy:i===0,fresh:true}}
    const prev=s.introduced[(i-3)%Math.max(1,s.introduced.length)];if(prev)return{u:prev,role:i===s.target-1?'last':'again',t:'T3',fresh:true,again:true,easy:s.consecFA>=2};
    return null}
  if(s.again.length&&i===1){const k=s.again.shift();const u=getU(L,k);if(u&&!(s.dueUsed>=3&&isDueU(u)))return{u:k,role,t:typeFor(L,k,u,{easy:true,rate:1,confirms:9}).t,easy:true,again:true}}
  const asLetterCheck=()=>{                                                  // 글자 확인(4.5): 한 판 최대 1개, 3문제 판·마지막 칸 제외, 이 판의 낱말 글자 중에서
    if(s.letterChecks>=1||s.target<=3||role==='last')return null;
    const cand=[];for(const w of s.words){if(!L.units.word[w])continue;for(const ch of needLetters(w))if(!LRN.letterConfirmed(L,ch)&&!s.used.has('syl:'+ch)&&(!L.units.syl[ch]||L.units.syl[ch].obsDay!==s.d))cand.push(ch)}
    if(!cand.length){                                                        // 이 판에서 안 나온 낱말 중 확인이 필요한 L·A 낱말의 글자
      for(const[key,u]of units(L,'word')){if(u.state!=='L'&&u.state!=='A')continue;for(const ch of needLetters(nameOf(key)))if(!LRN.letterConfirmed(L,ch)&&!s.used.has('syl:'+ch)&&(!L.units.syl[ch]||L.units.syl[ch].obsDay!==s.d))cand.push(ch)}}
    const ok=cand.filter(ch=>!(s.dueUsed>=3&&isDueU(getU(L,'syl:'+ch))));      // 복습 날짜가 지난 글자도 낱말과 같은 3개 한도 안에서 센다(4.1)
    return ok.length?{u:'syl:'+pick1(ok),role:'check',t:'T5',easy:false,check:true}:null};
  const dFree=()=>s.dueUsed<3?take(p.D):null;
  const confirmCand=()=>{if(s.confirms>=2)return null;const c=p.E.filter(([k,u])=>!s.used.has(k)&&!(s.dueUsed>=3&&isDueU(u))&&(u.state==='L'||u.state==='A')&&typeFor(L,k,u,{easy:!!s.easyNext,rate:rateOf(s),confirms:s.confirms}).confirm);return c.length?c[0]:null};
  let spec=null;
  if(role==='warm'){const e=take(p.E)||take(p.SEEN);if(e)spec=mk(e[0],e[1],{soft:true})}
  else if(role==='review'){const e=dFree()||take(p.X);if(e)spec=mk(e[0],e[1]);if(spec&&dFree()===e)spec.review=true}
  else if(role==='new'){
    if(!s.noNew&&s.consecFA<2&&s.newCount<s.maxNew){const k=p.NEW.find(k=>!s.used.has(k));if(k)spec={u:k,role,intro:true,t:'PR'}}
    if(!spec){const e=confirmCand()||take(p.SEEN)||take(p.E);if(e)spec=mk(e[0],e[1])}}
  else if(role==='review2'){const dd=p.D.filter(([k])=>!s.used.has(k));
    const lc=(dd.length<2)?asLetterCheck():null;
    if(lc)spec=lc;else{const e=(s.confirms<1?confirmCand():null)||dFree()||take(p.X)||confirmCand()||take(p.E);if(e)spec=mk(e[0],e[1])}}
  else if(role==='need'){const lc=(!take(p.X))?asLetterCheck():null;const e=take(p.X)||confirmCand()||dFree();if(lc)spec=lc;else if(e)spec=mk(e[0],e[1],e[1].state==='X'?{easy:false}:undefined);
    if(!spec){const e2=take(p.E);if(e2)spec=mk(e2[0],e2[1])}}
  else if(role==='challenge'){const e=p.E.find(([k,u])=>!s.used.has(k)&&!(s.dueUsed>=3&&isDueU(u))&&(u.state==='R'||u.state==='M'||(u.state==='L'&&u.legacy)))||take(p.E);if(e)spec=mk(e[0],e[1],{easy:false,t:(R()<.5?'T4':'T5')})}
  else if(role==='last'){                                                  // 마지막은 항상 쉬운 성공: 이 판에 소개한 낱말 → 성공이 확실한 낱말
    const intro=s.introduced.map(k=>[k,getU(L,k)||LRN.mkUnit(s.d)]).find(([k])=>!s.used.has(k)||true&&!s.res.some(r=>r.u===k&&r.phase==='test'));
    const e=intro||take(p.E)||take(p.SEEN)||take(p.D.filter(([k])=>k.startsWith('word:')));if(e){spec=mk(e[0],e[1],{soft:true});spec.last=true;spec.easy=false}}
  /* 연습 마무리(맞힌 낱말뿐 아니라 어려워한 낱말도: 그때는 모모가 시범을 보여 준 뒤 고른다): 이 판에서 맞힌 낱말을 보기 두 개로 한 번 더. 시험 기록이 아니라 연습(PR)이라 복습 한도·독립 확인에 들어가지 않는다. */
  const practiceRepeat=()=>{
    s.rep=s.rep||{};
    const cands=[];for(const r of s.res.slice().reverse())if(r.u.startsWith('word:')&&(r.phase==='test'||(r.phase==='practice'&&!r.intro))&&!cands.some(c=>c.u===r.u)&&(s.rep[r.u]||0)<2&&getU(L,r.u))cands.push(r);
    cands.sort((a,b)=>(s.rep[a.u]||0)-(s.rep[b.u]||0));
    const c=cands[0];if(!c)return null;s.rep[c.u]=(s.rep[c.u]||0)+1;
    return{u:c.u,role,t:'T3',easy:true,again:true,practice:true,demo:!(c.r==='CL'||c.r==='AS'),last:role==='last'}};   // 어려워한 낱말이면 모모가 먼저 시범(demo)
  if(!spec&&role==='last')spec=practiceRepeat();
  if(!spec){                                                                // 풀이 모자라면 쉬운 성공으로 채운다
    const e=take(p.E)||take(p.SEEN)||(role==='last'?null:take(p.D)||take(p.X));if(e)spec=mk(e[0],e[1],role==='last'?{soft:true}:undefined);
    else if(role!=='challenge'&&!s.noNew&&s.consecFA<2){const k=p.NEW.find(k=>!s.used.has(k));if(k)spec={u:k,role,intro:true,t:'PR'}}}
  if(!spec&&s.idx>=1)spec=practiceRepeat();                                  // 출제할 낱말이 모자라도 판이 갑자기 끝나지 않게: 남은 한도를 건드리지 않는 연습 문제로 채운다
  return spec}

/* ═══ V3.4: 사건 미션 · 놀이 방식 · 글자 조각 ═══ */
function startMission(L,script,opts={}){
  const d=opts.today||effToday(L);let n=1,id=d+'#m'+n;while(L.attempts.some(a=>a.play===id)||L.plays.some(p=>p.id===id))id=d+'#m'+(++n);
  return{L,id,d,diag:false,script,target:script.length,idx:0,used:new Set(),words:[],res:[],consecFA:0,fast:0,confirms:0,letterChecks:0,dueUsed:0,finished:false,reason:'',freshMode:false,introduced:[],local:{},
    sessionN:(L.child.sessionsToday[d]||0)+1,noNew:false,lowTwo:false,easyNext:false,needHelp:false,history:[],again:[],newCount:0,maxNew:9}}
/* 같은 낱말 문항을 어떤 손놀이로 낼지. 증거 유형(q.t)은 바꾸지 않는다: 손놀이는 겉모습만 다르다.
   글자·소리 문항(T5) → 흩어진 카드(scatter) / 고르기, 낱말 그림·글자 문항(T1·T3·T4) → 모모에게 갖다주기(deliver) / 고르기. 같은 방식이 연달아 나오지 않게 섞는다. */
function pickPlay(s,q){
  if(!q||q.intro)return null;
  if(q.practice||q.demo)return'choice';
  const two=(q.kind==='syl'||q.t==='T5')?['scatter','choice']:['deliver','choice'];
  const want=s.script&&s.script[s.idx]&&s.script[s.idx].play;
  const m=want?(two.includes(want)?want:two[0]):(s.lastPlay===two[0]?two[1]:two[0]);
  s.lastPlay=m;return m}
const ASM_V='ㅏㅓㅗㅜㅡㅣㅑㅕㅛㅠㅐㅔ';
const asmLetter=ch=>{const d=decomp(ch);return !!d&&!d.jong&&ASM_V.includes(d.jung)};          // 받침 없는 한 글자, 홑 모양 모음만
const ASM_ALL=[...new Set(BANK.join('').split(''))].filter(asmLetter);
/* 글자 조각 맞추기: 소리를 듣고 자음·모음 조각 3개씩 중에서 골라 한 글자를 만든다. 증거는 자모 단위(T5)에만 쌓는다(설계서 1.3). */
function buildAssemble(L,s,opt={}){
  const d=s.d,jm=ch=>L.units.jamo[ch];
  const dueJ=u=>!!(u&&u.due&&u.state!=='N'&&dn(u.due)<=dn(d)),seenToday=ch=>{const u=jm(ch);return !!(u&&u.obsDay===d)};
  const parts=ch=>{const x=decomp(ch);return[x.cho,x.jung]};
  const met=[];for(const w of (s.words||[]).concat(Object.keys(L.units.word)))for(const ch of w)if(asmLetter(ch)&&!met.includes(ch))met.push(ch);
  let ch=opt.letter&&asmLetter(opt.letter)?opt.letter:null;
  if(!ch){const pool=met.length?met:ASM_ALL;
    const due=s.dueUsed<3?pool.filter(c=>parts(c).some(p=>dueJ(jm(p)))):[];
    const fresh=pool.filter(c=>parts(c).every(p=>!seenToday(p)));
    ch=pick1(due.length?due:fresh.length?fresh:pool)}
  const[cho,jung]=parts(ch);
  const chos=[...new Set(ASM_ALL.map(c=>decomp(c).cho))],jungs=[...new Set(ASM_ALL.map(c=>decomp(c).jung))];
  const mk=(kind,ans,all)=>{
    const u=jm(ans),known=!!(u&&u.state!=='N'&&!u.flags.guess);
    const pr=(known?pairOf(compose(kind==='cho'?ans:'ㅇ',kind==='cho'?'ㅏ':ans,'')).map(c=>decomp(c)[kind]):[]).filter(x=>x!==ans&&all.includes(x));   // 익힌 뒤에는 비슷한 모양 조각 하나를 섞어 구별
    const same=(a,b)=>(a==='ㅐ'&&b==='ㅔ')||(a==='ㅔ'&&b==='ㅐ');
    const out=pr.slice(0,1);
    for(const x of shuf(all)){if(out.length>=2)break;if(x===ans||out.includes(x)||same(x,ans)||out.some(o=>same(o,x))||pr.includes(x))continue;out.push(x)}
    const pos=ansSlot(L,3,u?u.lastPos:-1),opts=out.slice();opts.splice(pos,0,ans);
    return{u:'jamo:'+ans,kind,ch:ans,opts,ans:pos,isDue:dueJ(u)}};
  const q={asm:true,t:'T5',letter:ch,sound:ch,shape:'ㅗㅜㅡㅛㅠ'.includes(jung)?'v':'h',parts:[mk('cho',cho,chos),mk('jung',jung,jungs)]};
  if(q.parts.some(p=>p.isDue)&&s.dueUsed<3)s.dueUsed++;                   // 밀린 자모도 복습 한도(3) 안에서 센다
  return q}
/* 조각 하나의 결과를 기록. 낱말·글자 판의 칸 수·연속 실패에는 넣지 않는다. r={miss,pick,correct,practice,hint,replays} */
function submitPart(s,part,r){
  const a=addAttempt(s.L,s,{u:part.u,t:'T5',nOpts:3,opts:part.opts,ans:part.ans,pos:part.ans,pick:r.pick==null?-1:r.pick,miss:r.miss||0,correct:!!r.correct,practice:!!r.practice,hint:r.hint||0,replays:r.replays||0,ctx:'asm',rt:0,early:false});
  return a}

/* 다음 문제를 돌려준다. 판이 끝났으면 null. */
function next(s){
  if(s.finished)return null;
  if(s.idx>=s.target){finish(s,'done');return null}
  let spec=null,q=null;
  for(let g=0;g<6&&!q;g++){
    spec=nextSpec(s);
    if(!spec&&!s.forcedLast&&s.idx>=2&&s.idx<s.target-1){s.forcedLast=true;s.target=s.idx+1;spec=nextSpec(s)}   // 문제감이 모자라 일찍 끝나더라도 마지막은 쉬운 마무리 칸
    if(!spec){break}
    s.used.add(spec.u);
    if(spec.intro){q=buildQuestion(L_(s),spec,s);if(q){q.thenQ=!!spec.thenQ;q.fresh=!!spec.fresh}
      if(q&&!s.freshMode)s.introduced.push(spec.u);if(q&&s.freshMode)s.introduced.push(spec.u)}
    else q=buildQuestion(L_(s),spec,s);
    if(q){q.spec=spec;q.practice=!!spec.practice;q.demo=!!spec.demo;if(spec.confirm)s.confirms++;if(spec.u.startsWith('word:')&&!spec.intro)s.words.push(nameOf(spec.u));if(spec.intro)s.words.push(nameOf(spec.u));
      if(!spec.intro&&!spec.practice){const u=getU(s.L,spec.u);if(u&&u.due&&u.state!=='N'&&dn(u.due)<=dn(s.d))s.dueUsed++}
      if(spec.check)s.letterChecks++;if(spec.intro&&!s.freshMode)s.newCount++;
      if(!spec.intro||spec.thenQ){}}
  }
  if(!q){finish(s,'noq');return null}
  s.cur=q;s.easyNext=false;return q}
const L_=s=>s.L;

/* 답을 기록한다. raw: 화면이 만든 {u,t,nOpts,opts,ans,pick,miss,hint,replays,sbBefore,reveal,correct,rt,early,taps2s,comp,picId,pairIncl,...} */
function submit(s,raw){
  if(raw.ans!=null&&raw.opts)s.local[raw.u]={lastPos:raw.ans,lastOpts:raw.opts.filter((o,i)=>i!==raw.ans).map(String)};
  const a=addAttempt(s.L,s,raw);s.res.push({u:raw.u,r:a.r,phase:a.phase,intro:!!raw.practice&&!raw.nOpts&&!raw.opts});s.history.push(a);
  if(a.phase==='test'){
    if(a.r==='FA'){s.consecFA++;s.needHelp=true}else if(a.r==='CL'||a.r==='AS'){s.consecFA=0;s.needHelp=false}
    if(a.r==='FA')s.easyNext=true;                                          // 연속 오답이면 다음은 보기 2개(쉬운 형태), 모모는 "같이 보자"
  }
  if(!raw.keepIdx)s.idx++;
  adjust(s);
  return a}
function adjust(s){
  const obs=s.res.filter(r=>r.phase==='test').length;
  if(s.script){if(s.idx>=s.target)finish(s,'done');return}              // 사건 미션은 모모가 도우면서 끝까지 간다(길이가 짧고 고정)
  if(s.consecFA>=3&&s.idx>=3){finish(s,'tired');return}                      // 3연속 실패: 여기서 마무리(최소 3칸)
  if(s.idx===4&&obs>=3&&rateOf(s)<.5&&s.target>5)s.target=5;                // 4칸째까지 성공률 50% 미만이면 5칸으로 줄임
  /* 판 도중에 칸을 늘리지는 않는다. 목표 칸은 시작 때 채울 수 있는 칸으로 정하고, 어려워하면 줄일 수만 있다. */
  if(s.idx>=s.target)finish(s,'done')}
function finish(s,reason){
  if(s.finished)return s.summary;s.finished=true;s.reason=reason;
  const sum=LRN.settle(s.L,s.id);
  const shown=LRN.asked(s.L,s.id);
  if(!shown&&s.again0&&s.again0.length)s.L.child.easyAgain=[...new Set([...s.again0,...(s.L.child.easyAgain||[])])].slice(0,6);   // 빈 판: 다시 낼 낱말을 돌려놓는다
  if(shown&&s.diag&&s.res.length)s.L.child.diagDone=true;
  s.summary=Object.assign({reason,len:s.idx,target:s.target},sum||{});return s.summary}
/* 중간에 나감(놀이방·꾸미기 등으로 이동): 끝난 문제까지만 기록, 진행 중이던 문제는 미관찰 */
function abandon(s){
  if(s.finished)return s.summary;
  // 글자 조각 문항은 u 가 없다: 채운 조각은 submitPart 에서 이미 기록됐고, 남은 조각은 남기지 않는다
  if(s.cur&&s.cur.u&&!s.cur.answered){addAttempt(s.L,s,{u:s.cur.u,t:s.cur.t,unobserved:true,nOpts:s.cur.nOpts})}
  return finish(s,'left')}

/* ═══ 주간 리포트 계산 (7절) ═══ */
function report(L,today,secOf){
  today=today||effToday(L);const start=addD(today,-6),inP=d=>d&&dn(d)>=dn(start)&&dn(d)<=dn(today);
  const secDay=d=>(secOf?secOf(d):0)||(L.days[d]&&L.days[d].sec)||0;
  const words=units(L,'word').filter(([k])=>BANK.includes(nameOf(k))||SINGLE.includes(nameOf(k)));
  const met=words.filter(([,u])=>inP(u.firstDay)&&(u.n.att>0||u.n.seen>0)).map(([k])=>nameOf(k));
  const reached=words.filter(([,u])=>inP(u.firstReached.R)).map(([k])=>nameOf(k));
  const obsIn=k=>L.attempts.some(a=>a.u===k&&a.phase==='test'&&inP(a.d)&&!a.legacy);
  const checking=words.filter(([k,u])=>(u.state==='L'||u.state==='A'||u.state==='X')&&obsIn(k)).map(([k,u])=>{
    const why=[];if(u.hold.letters&&u.hold.letters.length)why.push('글자 카드 확인이 남았어요');if(u.hold.wordText)why.push('낱말 글자로 고르는 것이 남았어요');if(!why.length)why.push('다른 날 한 번 더 만나요');
    return{w:nameOf(k),why}});
  const days=[];for(let i=0;i<7;i++)days.push(addD(start,i));
  const studied=days.filter(d=>{const x=L.days[d];return(x&&x.att>=3)||secDay(d)>=180});
  const totalSec=days.reduce((a,d)=>a+secDay(d),0);
  const avgMin=studied.length?Math.round(studied.reduce((a,d)=>a+secDay(d),0)/studied.length/60):null;
  const syl=units(L,'syl');
  const rate=u=>u.n.att?u.n.clean/u.n.att:0;
  const good=syl.filter(([,u])=>u.n.att>=3&&(u.state==='R'||u.state==='M')&&rate(u)>=.8).sort((a,b)=>(b[1].state==='M')-(a[1].state==='M')||b[1].n.clean4-a[1].n.clean4).slice(0,5).map(([k])=>nameOf(k));
  const bad=syl.filter(([,u])=>u.n.att>=3&&(u.state==='X'||rate(u)<.6)).slice(0,3).map(([k,u])=>{const top=Object.entries(u.pairs).sort((a,b)=>b[1]-a[1])[0];return{l:nameOf(k),pair:top?top[0].split('→')[1]:'',n:top?top[1]:0}});
  const pl=L.plays.filter(p=>inP(p.d));
  const sig={posWords:words.filter(([,u])=>u.flags.posMemory).map(([k])=>nameOf(k)),picWords:words.filter(([,u])=>u.flags.picMemory).map(([k])=>nameOf(k)),
    posStickDays:new Set(pl.filter(p=>p.posStick).map(p=>p.d)).size,fastGU:pl.reduce((a,p)=>a+(p.guD||0),0),tapGU:pl.reduce((a,p)=>a+(p.guC||0),0)};
  const attIn=L.attempts.filter(a=>a.phase==='test'&&inP(a.d)&&!a.legacy).length;
  const sug=suggest(L,today,words);
  return{start,end:today,met,reached,checking,studiedDays:studied.length,totalMin:Math.round(totalSec/60),avgMin,good,bad,sig,sessions:pl.length,attemptsIn:attIn,thin:attIn<3,decoded:0,sug,
    stage6:{open:(relockStage6(L),L.settings.stage6Open===true),ready:stage6Ready(L)}}}
function suggest(L,today,words){
  const from=addD(today,-13),out=[];
  const rWord=l=>{const w=words.find(([k,u])=>(u.state==='R'||u.state==='M')&&nameOf(k).includes(l));return w?nameOf(w[0]):''};
  const cand=[];
  for(const[k,u]of units(L,'syl'))for(const pk in u.pairDays){const ds=u.pairDays[pk].filter(d=>dn(d)>=dn(from));const to=pk.split('→')[1];
    if(new Set(ds).size>=2&&ds.length>=3)cand.push({a:nameOf(k),b:to,n:ds.length})}
  cand.sort((x,y)=>y.n-x.n);
  const done=new Set();
  for(const c of cand){if(out.length>=2)break;const key=[c.a,c.b].sort().join('');if(done.has(key))continue;done.add(key);
    const da=decomp(c.a),db=decomp(c.b);const wa=rWord(c.a),wb=rWord(c.b);
    let text;
    if(da&&db&&da.cho===db.cho&&da.jong===db.jong&&da.jung!==db.jung)
      text=`'${c.a}'와 '${c.b}'를 자주 바꿔 골랐어요. 장 볼 때 ${[wa,wb].filter(Boolean).join('·')||'아는 낱말'} 이름표에서 두 글자를 찾아 비교해 보세요. 어느 글자가 어떤 소리인지 같이 말해 보세요.`;
    else if(da&&db&&da.jung===db.jung&&da.jong===db.jong&&CP(da.cho,db.cho))
      text=`'${c.a}'와 '${c.b}'를 바꿔 골랐어요. 휴지를 입 앞에 대고 두 글자 소리를 말해 보세요. 어느 쪽에서 휴지가 더 흔들리는지 같이 봐요.`;
    else if(da&&db&&da.cho===db.cho&&da.jung===db.jung&&da.jong!==db.jong)
      text=`'${c.a}'와 '${c.b}'의 끝소리를 비교해 보세요. 이름표를 읽으며 두 글자의 끝소리를 번갈아 말해 보세요.`;
    else text=`'${c.a}'와 '${c.b}'를 찾아요. 간식 상자에서 이름표를 보고 두 글자를 골라 보세요.`;
    out.push(text)}
  const pm=words.filter(([,u])=>u.flags.posMemory).map(([k])=>nameOf(k))[0];
  if(pm&&out.length<2)out.push(`카드 자리가 바뀌면 헷갈려 해요. ${pm}의 이름표를 놓는 자리를 바꿔 가며 찾아보세요. 어디에 있든 글자 모양으로 찾도록요.`);
  if(!out.length)out.push('잘하고 있어요. 장 볼 때 이름표에서 아는 글자를 찾아보세요.');
  return out}
const CP=(a,b)=>{const P={'ㄱ':'ㅋ','ㄷ':'ㅌ','ㅂ':'ㅍ','ㅈ':'ㅊ'};return P[a]===b||P[b]===a};

/* ═══ 6~8단계 잠금 (4.6): 엄마용 화면에서만 열 수 있다 ═══ */
const parent={until:0,grant(ms=300000){this.until=clock.now()+ms},active(){return clock.now()<this.until},revoke(){this.until=0}};
/* 6~8단계는 어른 화면에 있는 동안(5분)만 열려 있다. 화면을 나가거나 시간이 지나면 실제로 다시 잠근다. */
function relockStage6(L){if(L.settings.stage6Open===true&&!parent.active()){L.settings.stage6Open=false;L.settings.stage6OpenedDay='';return true}return false}
function stageOpen(L,n){if(n<=5)return true;relockStage6(L);return L.settings.stage6Open===true}
function setStage6(L,open){if(!parent.active())return false;L.settings.stage6Open=!!open;L.settings.stage6OpenedDay=open?LRN.realToday():'';return true}
function stage6Ready(L){                                                   // '열 준비가 됐어요' 알림 조건(4.6). 열리는 것은 아니다.
  const ws=units(L,'word').filter(([k])=>BANK.includes(nameOf(k)));if(BANK.length<50)return false;
  const n=ws.length||1,r=ws.filter(([,u])=>u.state==='R'||u.state==='M').length/n,m=ws.filter(([,u])=>u.state==='M').length/n;
  const last=L.plays.slice(-20);if(last.length<20)return false;const rate=last.reduce((a,p)=>a+(p.cl+p.as)/Math.max(1,p.cl+p.as+p.fa),0)/20;
  return r>=.8&&m>=.5&&rate>=.8&&!ws.some(([,u])=>u.flags.posMemory||u.flags.guess)}

Object.assign(LRN,{startMission,pickPlay,buildAssemble,submitPart,asmLetter,buildQuestion,startSession,next,submit,finish,abandon,pools,report,suggest,parent,stageOpen,relockStage6,setStage6,stage6Ready,distractWords,distractLetters,hasPic,roleAt,typeFor,eulreul});
})();

/* ════════════════════════════════════════════════════════════════
   V3.3 화면: 오늘의 놀이(진단·맞춤 출제) · 엄마용 주간 리포트 · 어른만 들어가는 문 · 6~8단계 잠금
   엔진은 learn.js / learnq.js (화면과 무관). 아이 화면에는 복습·시험·틀렸어 같은 말이 나오지 않는다.
   ════════════════════════════════════════════════════════════════ */
const LU={L:null,raw:null,s:null,q:null,t:null,locked:true,miss:0,hintLv:0,replays:0,sbBefore:false,ep:0,idle:[0,0],busy:false};
function lrnLoad(){
  const o=LRN.open(localStorage,S,P);LU.L=o.L;LU.raw=o.raw||null;if(S&&S.lrn&&!S.lrn.at){S.lrn.at=Date.now();save()}lrnSave()}
function lrnSave(){if(!LU.L||!storageOK)return;const r=LRN.save(localStorage,LU.L,LU.raw);if(r){LU.raw=r;LU.pOpen=LU.L.settings.stage6Open===true}}
/* 6~8단계 잠금 확인·저장은 이 함수 하나로: 어른 허용이 끝났으면 잠그고, 저장값과 다르면 바로 저장한다 */
function lrnStageSync(){if(!LU.L)return;LRN.relockStage6(LU.L);if((LU.L.settings.stage6Open===true)!==LU.pOpen)lrnSave()}

/* ── 모모(오늘의 놀이 화면): 놀이방과 같은 Rive 모모를 옮겨 오고, 못 쓰면 정지 그림 ── */
const LM={spr:['mp_smile','md_listen','mp_cheer'],cur:'idle',tk:0,
  art(){if(this.done)return;this.done=1;const b=$('lMomo');this.spr.forEach(k=>{const i=document.createElement('img');i.dataset.k=k;i.src=pic(k);b.appendChild(i)});this.show('mp_smile')},
  show(k){[...$('lMomo').children].forEach(i=>i.classList.toggle('on',i.dataset.k===k))},
  pose(n){this.cur=n;if(KM.rv()){PM.pose(n);return}this.show(n==='happy'||n==='celebrate'?'mp_cheer':n==='listening'?'md_listen':'mp_smile')},
  talk(p){if(KM.rv()){PM.talk(p);return}const my=++this.tk;let n=0;const loop=()=>{if(my!==this.tk)return;this.show(n++%2?'mp_smile':'md_listen');after(210,loop)};loop();p.then(()=>{if(my===this.tk){this.tk++;this.show('mp_smile')}})}};
function lsay(text,opt){const p=Voice.say(text,opt);LM.talk(p);return p}

/* ── 들어가기 ── */
function lrnOpen(mis){
  if(!NavLock.ok()||!LU.L)return;
  const m=mis&&mis.id?mis:null;                                      // 단추에서 오면 이벤트 객체가 들어온다
  LM.art();
  LU.s=m?LRN.startMission(LU.L,m.steps):LRN.startSession(LU.L);LU.q=null;LU.busy=false;LU.reveal=false;LU.hintLv=0;LU.miss=0;
  LU.s.mis=m;LU.s.fresh0=RW.d.fresh.length;LU.s.newGifts=[];LU.s.asmAt=m?m.asmAt:2;LU.s.asmDone=false;LU.s.clues=[];
  show('sLrn');setBg($('sLrn'),m?m.bg:'bg_kitchen');fit();KM.enter('lbox','sLrn');LM.pose('greeting');
  $('lEnd').classList.remove('on');$('lPlay').style.display='';lrnClear();
  if(m){lrnStory(m);return}
  after(250,()=>lrnNext())}
function lrnClear(){$('lDemo').classList.remove('on');$('lDemo').innerHTML='';$('lStory').classList.remove('on');$('lDrop').classList.remove('on','near');$('lPrompt').innerHTML='';$('lOpts').innerHTML='';$('lOk').style.display='none';delete $('lbox').dataset.play;DR=null;AD=null}
function lrnStory(m){                                                  // 사건 소개 카드: 듣고 '도와줄게!'를 누르면 시작
  LU.locked=true;lrnPips();$('lPlay').style.display='none';
  $('lStory').innerHTML=`<div class="stCard"><img src="${art34(m.face)}" alt=""><b>${m.title}</b><p>${m.intro}</p><button class="btn" id="lStoryGo">도와줄게!</button></div>`;
  $('lStory').classList.add('on');lsay(m.intro);
  $('lStoryGo').onclick=()=>{if(!NavLock.ok(250))return;$('lStory').classList.remove('on');$('lPlay').style.display='';lrnNext()}}
function lrnLeave(){
  const s=LU.s;
  if(s&&!s.finished){s.cur=(LU.q&&LU.q.shown&&!LU.q.intro&&!LU.q.answered)?LU.q:null;   // 나갈 때 남는 미관찰 기록은 아이가 실제로 보던 문항(소개 화면·시범 중이면 없음)
    LRN.abandon(s);lrnSave()}
  LU.s=null;LU.q=null;LU.locked=true;LU.reveal=false;LU.hintLv=0;lrnClear();KM.leave()}
function lrnPips(){const s=LU.s;$('lPips').classList.toggle('clue',!!s.mis);
  if(s.mis){$('lPips').innerHTML=s.mis.steps.map((st,i)=>`<i class="${i<s.clues.length?'on':''}">${i<s.clues.length?`<img src="${art34(s.clues[i])}" alt="">`:'?'}</i>`).join('');return}
  $('lPips').innerHTML=Array.from({length:s.target},(_,i)=>`<i class="${i<s.idx?'on':''}"></i>`).join('')}
/* 글자 조각 맞추기는 한 판에 한 번, 낱말 문제 사이에 끼운다(판의 칸 수와 복습 셈은 그대로).
   보통 판에서는 새것을 내지 않는 날(3판째·어려워할 때·찍기 의심)과 짧은 판에는 넣지 않는다. */
function asmDue(s){
  if(s.asmDone||s.finished||s.idx<s.asmAt||s.idx>=s.target)return false;
  return !!s.mis||(!s.noNew&&!s.lowTwo&&s.target>=5&&s.consecFA<2)}

async function lrnNext(){
  const s=LU.s;if(!s)return;
  if(asmDue(s)){s.asmDone=true;
    const q=LRN.buildAssemble(LU.L,s,s.mis?{letter:s.mis.asm.letter}:{});q.kind='jamo';q.name=q.letter;q.story=s.mis?s.mis.asm.story:'';
    lrnSet(q);lrnPips();lrnShow(q);return}
  const q=LRN.next(s);
  if(!q){lrnEnd();return}
  if(!q.intro){q.play=LRN.pickPlay(s,q);if(s.mis)q.story=s.mis.steps[s.idx].story}
  else if(s.mis)q.story=s.mis.steps[s.idx].story;
  lrnSet(q);lrnPips();lrnShow(q)}
function lrnSet(q){LU.q=q;LU.miss=0;LU.hintLv=0;LU.replays=0;LU.sbBefore=false;LU.reveal=false;LU.locked=true;LU.t={open:performance.now(),promptEnd:0,first:0,touches:[]}}
/* 처음 보는 놀이 방식이면 모모의 시범을 먼저, 그다음에 문제 */
async function lrnShow(q){
  const kind=q.asm?'assemble':q.play;
  cancelT(LU.idle[0]);cancelT(LU.idle[1]);
  if(kind&&kind!=='choice'&&!RW.d.seen[kind]){
    $('lPrompt').innerHTML='';$('lOpts').innerHTML='';$('lOk').style.display='none';$('lDrop').classList.remove('on');
    const ep=EP;await playDemo(kind,q.asm?[q.letter]:q.opts.map(o=>o.v));if(ep!==EP||LU.q!==q)return}
  q.shown=true;                                        // 선택지를 화면에 낸 문항만 '아이가 본 문항'이다(시범 중인 예정 문항은 아님)
  if(q.asm){$('lDrop').classList.remove('on');asmRender(q)}else lrnRender(q)}

function optHTML(q,o,i){
  if(q.t==='T4')return`<button class="lopt c${i%4} pic" data-i="${i}"><img src="${pic(o.pic)}" alt=""></button>`;
  const big=q.kind==='syl'?' one':o.v.length===1?' one':'';
  return`<button class="lopt c${i%4}${big}" data-i="${i}">${o.v}</button>`}
function lrnRender(q){
  const box=$('lbox'),P=$('lPrompt'),O=$('lOpts');
  cancelT(LU.idle[0]);cancelT(LU.idle[1]);
  const play=q.intro?'':(q.play&&q.play!=='choice'?q.play:'');
  $('lOk').style.display='none';O.innerHTML='';box.dataset.k=q.intro?'intro':q.t;
  if(play)box.dataset.play=play;else delete box.dataset.play;
  $('lDrop').classList.toggle('on',play==='deliver');
  let line=q.line;
  if(play==='deliver')line=q.t==='T4'?(EATS.includes(q.name)?'모모가 먹고 싶은 게 있어! 뭐라고 써 있을까?':'모모한테 필요한 게 있어! 뭐라고 써 있을까?'):`${q.name} 주세요!`;
  else if(play==='scatter')line=q.story?`들은 ${q.kind==='syl'?'글자를':'낱말을'} 톡!`:q.kind==='syl'?'글자가 방에 숨었어! 들은 글자를 톡!':'카드가 방에 숨었어! 들은 낱말을 톡!';
  if(q.story&&!q.intro&&!q.demo)line=`${q.story} ${line}`;
  $('lLine').textContent=q.demo?`${q.name}! 모모가 먼저 보여 줄게. 같이 찾아봐!`:line;
  const hasP=q.hasPic!==undefined?q.hasPic:true;
  if(q.intro){
    P.innerHTML=(hasP?`<img class="lbig" src="${pic(q.picId)}" alt="">`:'')+`<div class="lword">${q.name}</div>`;
    $('lOk').style.display='';LU.locked=true;LM.pose('greeting');
    if(q.story)$('lLine').textContent=`${q.story} ${q.name}! 같이 볼까?`;
    const p=lsay(`${q.story?q.story+' ':''}${q.name}! ${q.name}${LRN.eulreul(q.name)} 같이 볼까?`);p.then(()=>{LU.t.promptEnd=performance.now()});return}
  if(q.t==='T1'||q.t==='T3')P.innerHTML=`<img class="lbig" src="${pic(q.picId)}" alt="">`;
  else if(q.t==='T4')P.innerHTML=`<div class="lword">${q.name}</div><button class="icon lsnd" id="lSnd" aria-label="소리 듣기"><i data-ic="sound"></i></button>`;
  else P.innerHTML=`<button class="icon lsnd big" id="lSnd" aria-label="다시 듣기"><i data-ic="sound"></i></button>`;
  icons(P);
  O.className='lopts n'+q.nOpts;O.innerHTML=q.opts.map((o,i)=>optHTML(q,o,i)).join('');
  O.querySelectorAll('.lopt').forEach(b=>{b.style.animationDelay=(+b.dataset.i*60)+'ms'});
  if(play){placeCards(play,q.nOpts)}
  LU.locked=false;LU.t.open=performance.now();
  LM.pose('listening');
  let p;
  if(q.demo){                                                      // 어려워했던 낱말의 연습: 모모가 먼저 정답 자리를 보여 주고 아이가 따라 고른다
    const g=O.querySelectorAll('.lopt')[q.ans];if(g)g.classList.add('glow');p=lsay(`${q.name}! 모모가 먼저 보여 줄게. 여기 있어! 같이 찾아봐`,{rate:.85})}
  else if(q.t==='T5')p=lsay(play==='scatter'&&q.story?`${q.story} ${q.sound}!`:q.sound,{rate:.8});   // 소리만 듣고 찾기: 목표 소리를 문제의 일부로 들려준다
  else p=lsay(line);
  p.then(()=>{if(LU.q===q)LU.t.promptEnd=performance.now()});
  lrnIdle()}
function lrnIdle(){
  cancelT(LU.idle[0]);cancelT(LU.idle[1]);
  LU.idle[0]=after(45000,()=>{if(LU.q&&!LU.locked&&!LU.t.first){LM.pose('listening');lsay('천천히 봐도 돼!')}});       // 오래 망설이면 한마디만 하고 문제는 그대로
  LU.idle[1]=after(90000,()=>{if(LU.q&&!LU.locked&&!LU.t.first)lrnUnobserved()})}
function lrnUnobserved(){
  const q=LU.q,s=LU.s;if(!q||q.intro||LU.locked)return;LU.locked=true;
  LRN.submit(s,{u:q.u,t:q.t,unobserved:true,nOpts:q.nOpts});lrnSave();q.answered=true;after(300,()=>lrnNext())}

/* 소리 버튼·힌트 */
function lrnSound(){
  const q=LU.q;if(!q||q.intro)return;
  if(q.asm){LU.replays++;lsay(q.sound,{rate:.75});asmIdle();return}
  if(q.t==='T4'&&!LU.t.first)LU.sbBefore=true;                       // 글자만 보여 주는 문제에서 목표 소리를 먼저 들으면 연습(증거 0)
  else LU.replays++;
  lsay(q.t==='T5'?q.sound:q.name,{rate:.8});lrnIdle()}
function lrnHint(){
  const q=LU.q;if(!q||LU.locked)return;
  if(q.asm){asmHint();return}
  LU.hintLv=Math.min(2,LU.hintLv+1);lrnIdle();LM.pose('thinking');
  if(LU.hintLv===1){
    if(q.t==='T4'&&!LU.t.first)LU.sbBefore=true;else LU.replays++;
    lsay(q.t==='T4'?`${q.name}! 같이 읽어 보자`:`${q.name}! 천천히 다시 들어봐`,{rate:.7});
  }else{                                                             // 2단계: 정답 자리를 반짝(정답이 먼저 드러남 → 연습)
    LU.reveal=true;const b=$('lOpts').querySelectorAll('.lopt')[q.ans];if(b)b.classList.add('glow');lsay('여기 있어!',{rate:.85})}}

/* 카드 누르기 */
function lrnTouch(i){
  const q=LU.q;if(!q||LU.locked||q.intro||q.asm)return;
  const now=performance.now(),t=LU.t;
  if(!t.first){t.first=now;t.pick=i}
  t.touches.push([i,now]);lrnIdle();
  const b=$('lOpts').querySelectorAll('.lopt')[i];
  if(i===q.ans){lrnResolve(true);return}
  LU.miss++;SFX.soft();if(b)b.classList.add('soft');
  if(LU.miss>=2){const g=$('lOpts').querySelectorAll('.lopt')[q.ans];if(g)g.classList.add('glow');lrnResolve(false);return}
  LM.pose('encourage');
  const wrong=q.opts[i].v;
  lsay(q.t==='T4'||q.t==='T1'||q.t==='T3'?`같이 보자! 우리가 찾는 건 ${q.name}!`:`같이 보자! 이건 ${wrong}! 다시 들어볼까?`,{rate:.82})
  if(q.t==='T5')after(1700,()=>{if(LU.q===q&&!LU.locked)lsay(q.sound,{rate:.75})})}

async function lrnResolve(correct){
  const q=LU.q,s=LU.s,t=LU.t;LU.locked=true;cancelT(LU.idle[0]);cancelT(LU.idle[1]);q.answered=true;const ep=EP;
  const first=t.touches[0]||[0,t.first],ft=t.first;
  const edge=Math.max(t.promptEnd||0,t.open),early=!t.promptEnd||ft<t.promptEnd;
  const taps=new Set(t.touches.filter(x=>x[1]-ft<=2000).map(x=>x[0])).size;
  const hands=!!q.play&&q.play!=='choice';
  const raw={u:q.u,t:q.t,nOpts:q.nOpts,opts:q.opts.map(o=>o.v),ans:q.ans,pick:first[0],miss:LU.miss,correct,rt:Math.max(0,Math.round(ft-edge)),early,taps2s:taps,comp:q.comp,picId:q.picId||'',
    pairIncl:!!q.pairIncl,newPosOpts:!!q.newPosOpts,sbBefore:LU.sbBefore&&!(hands&&!correct),reveal:!!LU.reveal&&correct,hint:LU.hintLv,replays:LU.replays,ctx:q.play&&q.play!=='choice'?q.play:'lrn',
    practice:!!q.practice||(hands&&correct&&LU.hintLv>0)};   // 세 손놀이: 전구를 쓰고 직접 맞히면 연습(PR), 두 번 틀려 모모가 답을 보이면 FA. 고르기는 V3.3 그대로
  LU.reveal=false;
  if(!q.practice)lrnCompat(q,raw,correct);            // 마무리 연습 문제는 옛 기록(S.words)의 ok·clean에도 더하지 않는다
  const a=LRN.submit(s,raw);lrnSave();
  /* 선물은 여기서만, 판정을 기록한 뒤에 따로 준다. 학습 장부에는 아무것도 쓰지 않는다. */
  if(correct&&q.kind==='word'&&RW.earn(q.name))s.newGifts.push(q.name);
  if(s.mis&&q.kind==='word'){s.clues.push(q.name);lrnPips()}
  const eat=correct&&q.play==='deliver'&&EATS.includes(q.name);
  if(correct){SFX.ding();if(eat&&KM.rv())PM.pose('eating');else LM.pose('happy');const b=$('lOpts').querySelectorAll('.lopt')[q.ans];if(b)b.classList.add('right')}
  const t0=performance.now();
  if(eat)await Voice.say(`냠냠! ${q.name} 맛있다!`);                    // 먹는 동작을 덮지 않게 목소리만(트리거 유실 메모)
  else if(correct)await lsay(`${praise()} ${q.kind==='word'?q.name:''}`);
  else await lsay(`같이 보자! 정답은 ${q.name}! 다음에 또 만나자`,{rate:.85});
  if(ep!==EP||LU.q!==q)return;
  const rest=Math.max(0,900-(performance.now()-t0));if(rest)await sleep(rest);
  if(ep!==EP||LU.q!==q)return;
  void a;lrnNext()}
/* 낡은 기록(S.letters·S.words·스티커)도 호환용으로 같이 갱신: 도움이 있어도 스티커·보상은 줄이지 않는다 */
function lrnCompat(q,raw,correct){
  try{
    if(q.kind==='syl'){rec(q.name,correct?'ok':'miss');if(correct&&!raw.miss)rec(q.name,'solo');return}
    const w=q.name;if(!WORDS.includes(w))return;
    const W=S.words[w]||(S.words[w]={stage:0,ok:0,clean:0,miss:0,hint:0,last:0});
    W.ok++;W.miss+=raw.miss;if(raw.hint)W.hint++;W.last=Date.now();if(correct&&!raw.miss&&!raw.hint&&!raw.sbBefore)W.clean++;
    if(!S.got.includes(w)){S.got.push(w)}
    save()}catch(e){}}
function lrnPickOk(){const q=LU.q;if(!q||!q.intro||LU.busy)return;LU.busy=true;
  const s=LU.s;LRN.submit(s,{u:q.u,t:'PR',practice:true,nOpts:0,keepIdx:!!q.thenQ});lrnSave();
  if(q.thenQ){const then=q.spec.then||{t:'T1',easy:!!q.spec.easy};const q2=LRN.buildQuestion(LU.L,{u:q.u,t:then.t,easy:then.easy,role:'new'},s);LU.busy=false;
    if(q2){q2.spec=q.spec;q2.play=LRN.pickPlay(s,q2);if(s.mis)q2.story=s.mis.steps[s.idx].story;s.cur=q2;lrnSet(q2);lrnPips();lrnShow(q2);return}}
  LU.busy=false;lrnNext()}

function lrnEnd(){
  const s=LU.s;if(!s)return;
  if(!s.finished)LRN.finish(s,'done');lrnSave();
  const sum=s.summary||{},m=s.mis;LU.q=null;LU.locked=true;
  if(m){lrnPips();RW.d.missions[m.id]=Date.now();RW.save()}else $('lPips').innerHTML=Array.from({length:s.idx},()=>'<i class="on"></i>').join('');
  $('lDrop').classList.remove('on');$('lStory').classList.remove('on');
  $('lPlay').style.display='none';$('lEnd').classList.add('on');
  const tired=sum.reason==='tired';
  $('lEndText').textContent=m?m.end:tired?'오늘은 여기까지! 같이 놀아 줘서 고마워. 놀이방에서 같이 놀까?':'오늘도 같이 놀아서 좋았어!';
  $('lEndStars').innerHTML=stars(Math.min(s.idx,8),Math.max(s.idx,3));
  $('lGifts').innerHTML=s.newGifts.length?`<b>새 선물</b>${s.newGifts.slice(0,6).map(w=>`<span><img src="${art34(w)}" alt="">${w}</span>`).join('')}`:'';
  $('lAgain').textContent=m?'다른 사건':'한 번 더';
  LM.pose(tired?'happy':m?(m.react==='eating'?'happy':m.react):'celebrate');if(m&&m.react==='eating'&&KM.rv())PM.pose('eating');SFX.fanfare();
  const say=m?m.end:tired?'오늘은 여기까지! 같이 놀아 줘서 고마워!':'오늘도 같이 놀아서 좋았어! 고마워!';
  if(m&&m.react==='eating')Voice.say(say);else lsay(say)}

/* ════ 어른만 들어가는 문 (3초 꾹 + 덧셈 한 문제) ════ */
const Gate={a:0,b:0,v:'',
  open(){this.a=11+Math.floor(Math.random()*8);this.b=12+Math.floor(Math.random()*8);this.v='';$('gQ').textContent=`${this.a} + ${this.b} = ?`;$('gV').textContent='';$('gate').classList.add('on')},
  close(){$('gate').classList.remove('on')},
  key(k){if(k==='del')this.v=this.v.slice(0,-1);else if(k==='ok'){this.check();return}else if(this.v.length<3)this.v+=k;$('gV').textContent=this.v},
  check(){if(+this.v===this.a+this.b){this.close();parentOpen()}else{$('gQ').classList.remove('shake');void $('gQ').offsetWidth;$('gQ').classList.add('shake');this.a=11+Math.floor(Math.random()*8);this.b=12+Math.floor(Math.random()*8);this.v='';$('gV').textContent='';setTimeout(()=>{$('gQ').textContent=`${this.a} + ${this.b} = ?`},400)}}};
function parentOpen(){LRN.parent.grant();parentRender();show('sParent');$('rbox').scrollTop=0;$('rpAll').classList.remove('on');cancelT(stTimer);
  stTimer=after(300000+500,()=>{if(cur==='sParent'){stageRelock();parentRender();$('stNote').textContent='시간이 지나 6~8단계를 다시 잠갔어요.'}})}
let stTimer=0;
function stageRelock(){                          // 어른 화면을 나가거나 5분이 지나면 6~8단계를 실제로 잠근다
  if(!LU.L)return;LRN.parent.revoke();lrnStageSync()}
function parentLeave(){cancelT(stTimer);stageRelock()}
function parentClose(){goHome()}

/* ════ 엄마용 주간 리포트 (한 화면, 내보내기 없음) ════ */
const chips=(a,cls='')=>a.length?a.map(x=>`<span class="chip ${cls}">${x}</span>`).join(''):'<span class="none">아직 없어요</span>';
const RPL={};
function rpList(id,items,max,title){      // 한 화면에 다 못 넣으면 '모두 보기'로 전체 목록을 같은 화면 위에 펼친다(숨은 항목 없음)
  RPL[id]={items,title};const el=$(id);
  const col=el.parentElement,old=col.querySelector('.moreBtn');if(old)old.remove();
  if(!items.length){el.innerHTML='<span class="none">아직 없어요</span>';return}
  el.innerHTML=items.slice(0,max).join('');
  if(items.length>max)col.insertAdjacentHTML('beforeend',`<button class="moreBtn" data-all="${id}">+${items.length-max}개 모두 보기</button>`)}   // 단추는 칸 맨 아래 별도 줄에 둬서 제목·총수·목록과 겹치지 않는다
function rpShowAll(id){const o=RPL[id];if(!o)return;$('rpAllT').textContent=`${o.title} ${o.items.length}개`;$('rpAllL').innerHTML=o.items.join('');const y=$('rbox').scrollTop,a=$('rpAll');a.style.top=y+'px';a.style.bottom=-y+'px';a.classList.add('on')}
function parentRender(){
  const L=LU.L,R=LRN.report(L,undefined,d=>S.time[d]||0);
  const md=k=>+k.slice(5,7)+'/'+ +k.slice(8);
  $('rpRange').textContent=`${md(R.start)} ~ ${md(R.end)}`;
  $('rpDays').innerHTML=`<b>${R.studiedDays}</b><small> / 7일</small>`;
  $('rpAvg').innerHTML=R.avgMin==null?'<b>-</b>':`<b>${R.avgMin}</b><small>분</small>`;
  $('rpTotal').innerHTML=`<b>${R.totalMin}</b><small>분</small>`;
  const chkHTML=c=>`<span class="chip chk">${c.w}<em>${c.why[0].replace('이 남았어요','').replace('가 남았어요','')}</em></span>`;
  rpList('rpMet',R.met.map(w=>`<span class="chip">${w}</span>`),6,'이번에 만난 낱말');$('rpMetN').textContent=R.met.length;
  rpList('rpGot',R.reached.map(w=>`<span class="chip good">${w}</span>`),6,'도움 없이 고른 낱말');$('rpGotN').textContent=R.reached.length;
  rpList('rpChk',R.checking.map(chkHTML),3,'아직 확인 중인 낱말');
  $('rpChkN').textContent=R.checking.length;
  $('rpGood').innerHTML=chips(R.good,'let');
  $('rpNeed').innerHTML=R.bad.length?R.bad.map(b=>`<span class="chip let need">${b.l}${b.pair?`<em>${b.pair}와 바꿔 고른 적 ${b.n}번</em>`:''}</span>`).join(''):'<span class="none">아직 없어요</span>';
  $('rpDecoded').textContent='새 조합 읽기: 아직 확인하지 않았어요';
  $('rpSug').innerHTML=R.sug.map((t,i)=>`<li>${t}</li>`).join('');
  const sg=[];if(R.sig.fastGU)sg.push(`빠르게 눌러 점수에서 뺀 문제 ${R.sig.fastGU}개`);if(R.sig.tapGU)sg.push(`여러 보기를 연달아 눌러 뺀 문제 ${R.sig.tapGU}개`);if(R.sig.posStickDays)sg.push(`같은 자리를 자주 고른 날 ${R.sig.posStickDays}일(점수는 그대로)`);
  if(R.sig.posWords.length)sg.push(`자리가 바뀌면 헷갈린 낱말: ${R.sig.posWords.join('·')}`);
  $('rpSig').textContent=sg.join(' · ')||'';$('rpSig').style.display=sg.length?'':'none';
  $('rpThin').style.display=R.thin?'block':'none';$('rpThin').textContent=R.attemptsIn===0&&!R.met.length?'기록이 쌓이는 중이에요. 오늘의 놀이를 한 번 하고 나면 여기에 채워져요.':'아직 기록이 쌓이는 중이에요. 몇 번 더 놀면 채워져요.';
  lrnStageSync();const open=L.settings.stage6Open===true;document.querySelector('.stage6').classList.toggle('isOpen',open);
  $('stState').textContent=open?'열려 있어요':'잠겨 있어요';$('stState').className=open?'on':'';
  $('stBtn').textContent=open?'다시 잠그기':'6~8단계 열기';$('stBtn').dataset.open=open?'1':'0';$('stBtn').classList.remove('ask');
  $('stReady').textContent=R.stage6.ready?'열 준비가 됐어요':'';
  $('stNote').textContent=open?'':'문장 읽기·이해·편지는 엄마가 열어 줄 때까지 아이 화면에 나오지 않아요.'}
function parentStageBtn(){
  const b=$('stBtn'),open=b.dataset.open==='1';
  if(!b.classList.contains('ask')){b.classList.add('ask');b.textContent=open?'정말 잠글까요? 한 번 더':'정말 열까요? 한 번 더';
    setTimeout(()=>{if(b.classList.contains('ask')){b.classList.remove('ask');parentRender()}},4000);return}
  LRN.setStage6(LU.L,!open);lrnSave();parentRender()}

function lrnWire(){
  addEventListener('pagehide',()=>{if(cur==='sParent'||LU.L&&LU.L.settings.stage6Open===true){LRN.parent.revoke();lrnStageSync()}});     // 새로고침·다른 문서로 이동할 때도 잠그고 저장
  addEventListener('pageshow',()=>{if(LU.L){LRN.parent.revoke();lrnStageSync();if(cur==='sParent')parentRender()}});   // 복원된 화면의 잠금 문구도 실제 상태에 맞게 다시 그린다                                                    // 뒤로 가기로 되살아날 때 먼저 만료
  $('bLrn').onclick=()=>lrnOpen();$('lGoGift').onclick=openGifts;
  $('lBack').onclick=()=>{if(NavLock.ok(250))goHome()};
  $('lHint').onpointerdown=lrnHint;
  $('lOk').onpointerdown=lrnPickOk;
  $('lOpts').addEventListener('pointerdown',e=>{const b=e.target.closest('.lopt');if(!b||!onIt(e,b))return;e.preventDefault();const q=LU.q;
    if(q&&q.asm)asmDown(e,b);else if(q&&q.play==='deliver'&&!q.intro)dlvDown(e,b);else lrnTouch(+b.dataset.i)});
  $('lPrompt').addEventListener('pointerdown',e=>{if(e.target.closest('#lSnd'))lrnSound()});
  // 어른만 들어가는 문: 자물쇠를 3초 꾹
  const pb=$('bParent');let ht=0;const stop=()=>{clearTimeout(ht);pb.classList.remove('hold')};
  pb.addEventListener('pointerdown',()=>{pb.classList.add('hold');ht=setTimeout(()=>{stop();Gate.open()},2400)});
  ['pointerup','pointercancel','pointerleave'].forEach(ev=>pb.addEventListener(ev,stop));
  $('gPad').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(b){e.preventDefault();Gate.key(b.dataset.k)}});
  $('gClose').onclick=()=>Gate.close();
  $('pBack2').onclick=()=>{if(NavLock.ok(250))parentClose()};
  $('stBtn').onclick=parentStageBtn;
  $('rbox').addEventListener('click',e=>{const b=e.target.closest('[data-all]');if(b)rpShowAll(b.dataset.all)});$('rpAllX').onclick=()=>$('rpAll').classList.remove('on');$('rpAll').addEventListener('click',e=>{if(e.target.id==='rpAll')$('rpAll').classList.remove('on')});
  $('lGoPlay').onclick=()=>prEnter();$('lGoHome').onclick=()=>{if(NavLock.ok(250))goHome()};$('lAgain').onclick=()=>{if(LU.s&&LU.s.mis){NavLock.t=0;openMissions()}else lrnOpen()};
  p34Wire()}

/* ════════════════════════════════════════════════════════════════
   V3.4: 손놀이 3가지(글자 조각 맞추기 · 흩어진 카드 · 모모에게 갖다주기) · 방마다 사건 · 선물방(소품·모모 옷)
   학습 판정은 learn.js / learnq.js 만 한다. 여기의 보상 기록(momo_v34)은 학습 장부(momo_learn_v1)를 읽지도 고치지도 않는다.
   ════════════════════════════════════════════════════════════════ */
const RKEY='momo_v34';
/* 낱말 → 선물. wear = 모모 리그(v2)의 옷 입력, eat = 모모가 먹는 소품, ball = 놀이방 공놀이, toy = 방 소품.
   잠옷·구두 입력은 쓰지 않는다: 잠옷은 팔을 든 포즈에 네모난 잘림이 남고, 구두는 든 손에 신겨진다(V3.4 확대 검수). */
const WEAR={치마:['dress','body'],쿠키:['apron','body'],사자:['crown','head'],고래:['tiara','head'],나비:['headband','head'],모자:['earmuffs','head'],버스:['bag','bag']};
const WEARNAME={dress:'분홍 원피스',apron:'앞치마',crown:'왕관',tiara:'얼음 티아라',headband:'리본 머리띠',earmuffs:'귀마개',bag:'하트 가방'};
const WEAR_ALL=Object.keys(WEARNAME);
const EATS=['사과','포도','우유','피자','키위','두부','가지','오이','치즈','주스','고기','빵'];
const GIFTS=[...WORDS,'공','빵'];
const giftKind=w=>WEAR[w]?'wear':w==='공'?'ball':EATS.includes(w)?'eat':'toy';
const art34=w=>(w==='공'||w==='빵')?wordArt(w):pic('q_'+w);
const eun=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return(c>=0&&c%28)?'이':''};          // 곰→곰이다 / 토끼→토끼다

const RW={d:null,
  blank:()=>({v:1,earned:{},fresh:[],wear:{head:'',body:'',feet:'',bag:''},seen:{},missions:{}}),
  clean(o){const d=RW.blank();if(!o||typeof o!=='object')return d;
    if(o.earned&&typeof o.earned==='object')for(const w of GIFTS)if(o.earned[w])d.earned[w]=num(o.earned[w],1);
    if(Array.isArray(o.fresh))d.fresh=o.fresh.filter(w=>d.earned[w]).slice(-31);
    if(o.wear&&typeof o.wear==='object')for(const slot in d.wear){const k=o.wear[slot];const w=Object.keys(WEAR).find(x=>WEAR[x][0]===k&&WEAR[x][1]===slot);if(w&&d.earned[w])d.wear[slot]=k}
    if(o.seen&&typeof o.seen==='object')for(const k of['deliver','scatter','assemble'])d.seen[k]=!!o.seen[k];
    if(o.missions&&typeof o.missions==='object')for(const m of MISSIONS)if(o.missions[m.id])d.missions[m.id]=num(o.missions[m.id],1);
    return d},
  /* V3.4를 처음 켤 때: 예전 기록을 고치기 전에 사본을 남긴다(지우지 않음) */
  backup(){try{if(localStorage.getItem(RKEY)!=null)return;
      for(const k of['momo_v3','momo_learn_v1','momo_v32_play']){const v=localStorage.getItem(k);if(v!=null&&localStorage.getItem(k+'_before_v34')==null)localStorage.setItem(k+'_before_v34',v)}}catch(e){}},
  load(){const r=readKey(RKEY);
    if(r&&!r.bad&&r.obj&&r.obj.v===1){RW.d=RW.clean(r.obj);return}
    if(r&&r.bad){try{localStorage.setItem(RKEY+'_corrupt_'+Date.now(),r.raw)}catch(e){}}
    RW.d=RW.blank();                                                      // 처음: 이미 모은 스티커·놀이방 보관함의 낱말은 선물로 옮겨 준다
    for(const w of GIFTS)if(S.got.includes(w)||(P&&P.box&&P.box[w]))RW.d.earned[w]=Date.now();
    RW.save()},
  save(){if(!storageOK||!RW.d)return;try{localStorage.setItem(RKEY,JSON.stringify(RW.d))}catch(e){}},
  reset(){try{localStorage.setItem(RKEY+'_before_reset',JSON.stringify(RW.d))}catch(e){}RW.d=RW.blank();RW.save();RW.apply()},
  has:w=>!!(RW.d&&RW.d.earned[w]),
  /* 낱말을 맞혔을 때(도움을 받았어도). 학습 판정과는 무관하다. 새로 생긴 선물이면 true */
  earn(w){if(!RW.d||!GIFTS.includes(w)||RW.d.earned[w])return false;RW.d.earned[w]=Date.now();RW.d.fresh.push(w);
    if(WORDS.includes(w)&&!S.got.includes(w)){S.got.push(w);save()}RW.save();return true},
  wearing:k=>Object.values(RW.d.wear).includes(k),
  toggle(w){const[k,slot]=WEAR[w];RW.d.wear[slot]=RW.d.wear[slot]===k?'':k;RW.save();RW.apply();return !!RW.d.wear[slot]},
  apply(){if(!RW.d||!PM.vm)return;for(const k of WEAR_ALL){try{const n=PM.vm.number('wear_'+k);if(n)n.value=RW.wearing(k)?1:0}catch(e){}}}};

/* ════ 사건 미션: 방마다 하나. 낱말을 고르면 단서(그 낱말 그림)가 하나씩 모인다 ════ */
const MISSIONS=[
  {id:'kitchen',room:'달콤 부엌',bg:'bg_kitchen',title:'사라진 간식',face:'사과',
   intro:'큰일이야! 모모 간식이 사라졌어. 같이 찾아 줄래?',end:'간식을 다 찾았어! 냠냠, 고마워!',react:'eating',asmAt:1,
   asm:{letter:'사',story:'간식 상자가 잠겼어!'},
   steps:[{w:'우유',play:'deliver',story:'모모는 목이 말라.'},{w:'사과',play:'scatter',story:'상자 속에 쪽지가 있어!'},{w:'쿠키',play:'deliver',story:'마지막 간식이야!'}]},
  {id:'bed',room:'꿈나라 침실',bg:'bg_bed',title:'숨은 잠 친구',face:'토끼',
   intro:'모모의 잠 친구들이 숨었어. 다 있어야 잘 수 있대.',end:'친구들이 다 왔어! 이제 포근해.',react:'happy',asmAt:2,
   asm:{letter:'비',story:'창문이 잠겼어!'},
   steps:[{w:'토끼',play:'scatter',story:'이불 속에서 바스락!'},{w:'모자',play:'deliver',story:'모모 머리가 추워.'},{w:'나비',play:'deliver',story:'창가에 누가 왔어!'}]},
  {id:'music',room:'반짝 음악방',bg:'bg_music',title:'조용한 음악회',face:'사자',
   intro:'음악회 시간인데 손님이 안 왔어. 모모랑 불러 볼까?',end:'손님이 다 왔어! 음악회 시작!',react:'celebrate',asmAt:1,
   asm:{letter:'리',story:'초대장이 찢어졌어!'},
   steps:[{w:'사자',play:'scatter',story:'북 뒤에 누가 있어!'},{w:'오리',play:'deliver',story:'꽥꽥 소리가 나!'},{w:'하마',play:'scatter',story:'쿵쿵, 큰 손님이야!'}]},
  {id:'dress',room:'드레스룸',bg:'bg_dress',title:'나들이 준비',face:'치마',
   intro:'모모랑 나들이 가자! 그런데 옷이 안 보여.',end:'준비 끝! 모모 어때? 멋지지?',react:'happy',asmAt:2,
   asm:{letter:'두',story:'옷장이 잠겼어!'},
   steps:[{w:'치마',play:'deliver',story:'먼저 옷을 입자.'},{w:'구두',play:'deliver',story:'발에는 뭘 신지?'},{w:'버스',play:'scatter',story:'뭘 타고 갈까?'}]},
  {id:'play',room:'모모의 놀이방',bg:'bg_bed',title:'숨은 장난감',face:'기차',
   intro:'모모의 장난감이 숨바꼭질을 해. 같이 찾자!',end:'장난감을 다 찾았어! 신난다!',react:'celebrate',asmAt:1,
   asm:{letter:'기',story:'상자 이름표가 떨어졌어!'},
   steps:[{w:'공',play:'scatter',story:'데굴데굴 소리가 나!'},{w:'기차',play:'deliver',story:'칙칙폭폭, 어디 갔지?'},{w:'고래',play:'scatter',story:'목욕통에 누가 있어!'}]},
];

/* ════ 손놀이 화면 (오늘의 놀이 화면 #lbox 안) ════ */
const SPOTS={scatter:{4:[[505,455,-5],[668,660,4],[860,450,3],[1042,650,-4]],3:[[520,500,-5],[760,640,4],[1000,480,-3]],2:[[600,520,-4],[930,560,4]]},
  deliver:{3:[[560,650,0],[785,650,0],[1010,650,0]],2:[[660,650,0],[930,650,0]]}};
function placeCards(play,n){
  const sp=SPOTS[play][n];if(!sp)return;
  $('lOpts').querySelectorAll('.lopt').forEach((b,i)=>{const[x,y,r]=sp[i];b.style.left=x+'px';b.style.top=y+'px';b.style.setProperty('--r',r+'deg')})}
const lpt=(e)=>{const r=$('lbox').getBoundingClientRect(),k=r.width/1180;return[(e.clientX-r.left)/k,(e.clientY-r.top)/k]};
/* 놓기 판정은 눈에 보이는 자리 + 여유 DROP_PAD(설계 좌표). 끄는 동안의 테두리 반응과 놓을 때 판정이 같은 함수를 쓴다.
   offset 값을 써서, 반응할 때 커지는 모양(scale)은 판정 범위를 바꾸지 않는다. */
const DROP_PAD=16;
const DROP_EPS=.5;          // 화면 좌표를 설계 좌표로 바꿀 때 생기는 소수점 오차. 경계(여유 16 정확히)는 안쪽으로 친다
const inBox=(x,y,l,t,w,h)=>{const m=DROP_PAD+DROP_EPS;return x>=l-m&&x<=l+w+m&&y>=t-m&&y<=t+h+m};
function inDrop(x,y){const z=$('lDrop'),b=z.querySelector('b');       // 테두리 상자, 또는 그 위로 튀어나온 안내 글
  return inBox(x,y,z.offsetLeft,z.offsetTop,z.offsetWidth,z.offsetHeight)
    ||inBox(x,y,z.offsetLeft+z.clientLeft+b.offsetLeft-b.offsetWidth/2,z.offsetTop+z.clientTop+b.offsetTop-b.offsetHeight/2,b.offsetWidth,b.offsetHeight)}
/* 톡과 끌기를 가르는 거리: 화면에서 10px(작은 화면에서 손가락이 조금 밀려도 톡으로 본다) */
const dragSlop=()=>Math.max(12,10*1180/$('lbox').getBoundingClientRect().width);
/* 갖다주기: 끌어다 모모에게. 톡 눌러도 모모에게 날아가며, 그 선택은 고른 것으로 똑같이 센다 */
let DR=null;
function dlvDown(e,b){
  if(!LU.q||LU.locked||DR)return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}
  const[x,y]=lpt(e);DR={b,i:+b.dataset.i,id:e.pointerId,sx:x,sy:y,dx:0,dy:0,moved:false,q:LU.q};
  b.classList.add('drag');lrnIdle();SFX.lift()}
function dlvMove(e){
  const d=DR;if(!d||e.pointerId!==d.id)return;const[x,y]=lpt(e);d.dx=x-d.sx;d.dy=y-d.sy;
  if(!d.moved&&Math.hypot(d.dx,d.dy)>dragSlop())d.moved=true;
  d.b.style.setProperty('--dx',d.dx+'px');d.b.style.setProperty('--dy',d.dy+'px');
  $('lDrop').classList.toggle('near',d.moved&&inDrop(x,y))}
function dlvUp(e){
  const d=DR;if(!d||e.pointerId!==d.id)return;DR=null;$('lDrop').classList.remove('near');d.b.classList.remove('drag');
  const home=()=>{d.b.style.setProperty('--dx','0px');d.b.style.setProperty('--dy','0px')};
  if(e.type==='pointercancel'||LU.q!==d.q||LU.locked){home();return}
  const[x,y]=lpt(e);if(d.moved&&!inDrop(x,y)){home();return}
  const ok=d.i===LU.q.ans;
  if(ok){                                                             // 맞는 것: 모모 입으로 날아감
    const sp=SPOTS.deliver[LU.q.nOpts][d.i];d.b.classList.add('given');d.b.style.setProperty('--dx',(215-sp[0])+'px');d.b.style.setProperty('--dy',(600-sp[1])+'px')}
  else home();
  lrnTouch(d.i)}

/* 처음 보는 놀이 방식은 모모가 한 번 보여 준다. 보여 주는 그림은 지금 문제에 없는 것이라 정답이 드러나지 않는다 */
const DEMO_LINE={scatter:'이번엔 방에 카드를 숨겼어! 들은 글자를 톡 누르는 거야. 잘 봐!',
  deliver:'이번엔 나한테 갖다주는 거야. 이렇게 끌어다 줘. 잘 봐!',
  assemble:'이번엔 글자를 만들 거야! 조각을 끌어다 놓아. 잘 봐!'};
async function playDemo(kind,avoid){
  if(!RW.d||RW.d.seen[kind])return;const ep=EP,box=$('lDemo');
  const free=['나','마','소','무','아','다'].filter(c=>!avoid.includes(c));
  let html='';
  if(kind==='scatter')html=`<div class="dCard c0" style="left:120px;top:96px">${free[0]}</div><div class="dCard c1 hit" style="left:370px;top:96px">${free[1]}</div><div class="dHand h-tap">👆</div>`;
  else if(kind==='deliver')html=`<div class="dMomo"><img src="${pic('mp_smile')}" alt=""></div><div class="dCard pic fly" style="left:400px;top:96px"><img src="${pic(['q_나무','q_소라','q_거미'].find(k=>!avoid.includes(k.slice(2))))}" alt=""></div><div class="dHand h-drag">👆</div>`;
  else html=`<div class="dSlot" style="left:150px;top:60px"></div><div class="dSlot" style="left:290px;top:60px"></div><div class="dCard jam c2 go1" style="left:110px;top:240px">ㅁ</div><div class="dCard jam c3 go2" style="left:390px;top:240px">ㅓ</div><div class="dSay">머</div>`;
  box.innerHTML=`<div class="dBox d-${kind}"><b>모모가 먼저 보여 줄게</b><div class="dStage">${html}</div></div>`;box.classList.add('on');
  $('lLine').textContent=DEMO_LINE[kind];LM.pose('encourage');
  const t0=performance.now();await lsay(DEMO_LINE[kind]);if(ep!==EP)return;
  const rest=Math.max(0,3200-(performance.now()-t0));if(rest){await sleep(rest);if(ep!==EP)return}
  box.classList.remove('on');box.innerHTML='';RW.d.seen[kind]=true;RW.save()}

/* ── 글자 조각 맞추기 ── */
function asmRender(q){
  const P=$('lPrompt'),O=$('lOpts');
  $('lOk').style.display='none';$('lbox').dataset.k='asm';$('lbox').dataset.play='assemble';
  $('lLine').textContent=q.story?`${q.story} 잘 듣고 만들어 줘!`:'잘 듣고 글자를 만들어 줘!';
  P.innerHTML=`<div class="aBoard ${q.shape}"><div class="aSlot" data-s="0"></div><div class="aSlot" data-s="1"></div><div class="aDone">${q.letter}</div></div><button class="icon lsnd" id="lSnd" aria-label="다시 듣기"><i data-ic="sound"></i></button>`;icons(P);
  O.className='lopts asm';
  const xs=[490,625,760, 905,1040,1175];
  O.innerHTML=q.parts.map((p,s)=>p.opts.map((v,i)=>`<button class="lopt jam c${s?2:0}" data-s="${s}" data-i="${i}">${v}</button>`).join('')).join('');
  const pos=[[505,575],[655,575],[580,720],[905,575],[1055,575],[980,720]];
  O.querySelectorAll('.lopt').forEach((b,k)=>{b.style.left=pos[k][0]+'px';b.style.top=pos[k][1]+'px';b.style.animationDelay=(k*50)+'ms'});
  LU.locked=false;LU.t={open:performance.now(),promptEnd:0,first:0,touches:[]};
  q.done=[false,false];q.miss=[0,0];q.pick=[null,null];
  LM.pose('listening');lsay(`${q.story?q.story+' ':''}${q.sound}! ${q.sound}를 만들어 줘!`,{rate:.8});asmIdle()}
function asmIdle(){cancelT(LU.idle[0]);cancelT(LU.idle[1]);const q=LU.q;
  LU.idle[0]=after(45000,()=>{if(LU.q===q&&!LU.locked){LM.pose('listening');lsay(`천천히 봐도 돼! ${q.sound}!`,{rate:.8})}});
  LU.idle[1]=after(90000,()=>{if(LU.q===q&&!LU.locked){LU.locked=true;LU.q.answered=true;lrnNext()}})}      // 자리를 비움: 남은 조각은 기록하지 않고 넘어간다
const asmBtn=(s,i)=>$('lOpts').querySelector(`.lopt[data-s="${s}"][data-i="${i}"]`);
const asmSlot=s=>$('lPrompt').querySelector(`.aSlot[data-s="${s}"]`);
function asmHint(){
  const q=LU.q;LU.hintLv=Math.min(2,LU.hintLv+1);asmIdle();LM.pose('thinking');
  if(LU.hintLv===1){LU.replays++;lsay(`${q.sound}! ${q.sound}! 천천히 들어봐`,{rate:.65})}
  else{q.parts.forEach((p,s)=>{if(!q.done[s]){const b=asmBtn(s,p.ans);if(b)b.classList.add('glow')}});lsay('여기 있어!',{rate:.85})}}
/* 조각 하나를 넣어 봄. 힌트를 쓰고 직접 맞히면 연습(PR), 두 번 틀리면 모모가 놓아 주고 힌트와 상관없이 실패(FA) */
function asmPut(s,i){
  const q=LU.q;if(!q||!q.asm||LU.locked||q.done[s])return false;const p=q.parts[s],b=asmBtn(s,i);
  if(q.pick[s]===null)q.pick[s]=i;asmIdle();
  if(i!==p.ans){q.miss[s]++;SFX.soft();if(b)b.classList.add('soft');LM.pose('encourage');
    if(q.miss[s]>=2){asmFill(s,false)}else lsay(`같이 보자! ${q.sound}! 다시 들어봐.`,{rate:.8});
    return false}
  asmFill(s,true);return true}
function asmFill(s,correct){
  const q=LU.q,p=q.parts[s];q.done[s]=true;
  LRN.submitPart(LU.s,p,{miss:q.miss[s],pick:q.pick[s],correct,practice:LU.hintLv>0&&correct,hint:LU.hintLv,replays:LU.replays});lrnSave();
  const b=asmBtn(s,p.ans),sl=asmSlot(s);sl.textContent=p.ch;sl.classList.add('filled');if(b)b.classList.add('used');
  $('lOpts').querySelectorAll(`.lopt[data-s="${s}"]`).forEach(x=>x.classList.add('closed'));
  SFX.pop();
  if(!q.done.every(Boolean)){if(correct)LM.pose('happy');else lsay('모모가 도와줄게!',{rate:.85});return}
  asmFinish()}
async function asmFinish(){
  const q=LU.q,ep=EP;LU.locked=true;q.answered=true;cancelT(LU.idle[0]);cancelT(LU.idle[1]);
  $('lPrompt').querySelector('.aBoard').classList.add('made');SFX.ding();LM.pose('celebrate');
  const t0=performance.now();await lsay(`${q.sound}! ${q.miss.some(m=>m>=2)?'같이 만들었다!':praise()}`);if(ep!==EP||LU.q!==q)return;
  const rest=Math.max(0,1300-(performance.now()-t0));if(rest)await sleep(rest);if(ep!==EP||LU.q!==q)return;
  lrnNext()}
let AD=null;
function asmDown(e,b){
  if(!LU.q||!LU.q.asm||LU.locked||AD||b.classList.contains('closed'))return;e.preventDefault();try{b.setPointerCapture(e.pointerId)}catch(_){}
  const[x,y]=lpt(e);AD={b,s:+b.dataset.s,i:+b.dataset.i,id:e.pointerId,sx:x,sy:y,moved:false,q:LU.q};b.classList.add('drag');SFX.lift()}
/* 점이 보이는 칸 안이면 그 칸, 아니면 여유(DROP_PAD) 안에서 가장 가까운 칸. 그 밖은 -1 */
function asmSlotAt(x,y){const k=$('lbox').getBoundingClientRect(),u=k.width/1180;let near=-1,best=Infinity;
  for(const s of[0,1]){const e=asmSlot(s),r=e.getBoundingClientRect(),w=e.offsetWidth,h=e.offsetHeight,l=(r.left+r.width/2-k.left)/u-w/2,t=(r.top+r.height/2-k.top)/u-h/2;
    if(x>=l&&x<=l+w&&y>=t&&y<=t+h)return s;
    const d=Math.hypot(x-l-w/2,y-t-h/2);if(inBox(x,y,l,t,w,h)&&d<best){best=d;near=s}}
  return near}
function asmMove(e){
  const d=AD;if(!d||e.pointerId!==d.id)return;const[x,y]=lpt(e),dx=x-d.sx,dy=y-d.sy;if(Math.hypot(dx,dy)>dragSlop())d.moved=true;
  d.b.style.setProperty('--dx',dx+'px');d.b.style.setProperty('--dy',dy+'px');
  const at=d.moved&&asmSlotAt(x,y)===d.s?d.s:-1;[0,1].forEach(s=>asmSlot(s).classList.toggle('near',s===at))}
function asmUp(e){
  const d=AD;if(!d||e.pointerId!==d.id)return;AD=null;d.b.classList.remove('drag');d.b.style.setProperty('--dx','0px');d.b.style.setProperty('--dy','0px');
  if(e.type==='pointercancel'||LU.q!==d.q||LU.locked)return;[0,1].forEach(s=>asmSlot(s).classList.remove('near'));
  const[x,y]=lpt(e);
  if(d.moved&&asmSlotAt(x,y)!==d.s)return;        // 자기 칸(여유 포함)이 아니면 제자리로(기록 없음). 테두리 반응과 같은 판정
  asmPut(d.s,d.i)}                                                     // 톡 눌러도 자기 칸으로 들어간다

/* ════ 사건 목록 ════ */
function openMissions(){
  if(!NavLock.ok())return;
  $('misList').innerHTML=MISSIONS.map(m=>`<button class="misCard" data-m="${m.id}"><span class="misBg" style="background-image:url(${pic(m.bg)})"></span><img src="${art34(m.face)}" alt=""><span class="misTxt"><b>${m.title}</b><small>${m.room}</small></span>${RW.d.missions[m.id]?'<em>해결!</em>':''}</button>`).join('');
  show('sMis');setBg($('sMis'),'bg_house');Voice.say('어느 방에 가 볼까?')}
function missionStart(id){const m=MISSIONS.find(x=>x.id===id);if(m)lrnOpen(m)}

/* ════ 선물방: 모은 소품과 옷 ════ */
const GIFT={tab:'wear',busy:false};
function openGifts(){
  if(!NavLock.ok())return;GIFT.tab=RW.d.fresh.length&&giftKind(RW.d.fresh[RW.d.fresh.length-1])!=='wear'?'prop':'wear';GIFT.busy=false;
  show('sGift');setBg($('sGift'),'bg_dress');giftRender();KM.enter('gmbox','sGift');giftStill();RW.apply();
  Voice.say(Object.keys(RW.d.earned).length?'모모의 선물방이야! 눌러서 같이 놀자!':'낱말을 맞히면 여기에 선물이 생겨!')}
function giftStill(){$('gMomoRef').innerHTML=`<img src="${pic('mp_smile')}" alt="">`}
function giftRender(){
  const list=GIFTS.filter(w=>(giftKind(w)==='wear')===(GIFT.tab==='wear'));
  list.sort((a,b)=>(RW.has(b)?1:0)-(RW.has(a)?1:0));
  $('giftGrid').innerHTML=list.map(w=>{const has=RW.has(w),k=giftKind(w),on=k==='wear'&&RW.wearing(WEAR[w][0]);
    if(!has)return`<button class="gift no" data-w="${w}" aria-label="아직 없는 선물"><img src="${art34(w)}" alt=""><b>?</b></button>`;
    return`<button class="gift ${on?'on':''}" data-w="${w}"><img src="${k==='wear'?pic(wearPic(WEAR[w][0])):art34(w)}" alt=""><b>${w}</b>${k==='wear'?`<small>${WEARNAME[WEAR[w][0]]}${on?' · 입었어':''}</small>`:''}${RW.d.fresh.includes(w)?'<i>새 선물</i>':''}</button>`}).join('');
  document.querySelectorAll('.gTab').forEach(t=>t.classList.toggle('on',t.dataset.t===GIFT.tab));
  $('gCount').textContent=`${GIFTS.filter(RW.has).length} / ${GIFTS.length}`}
const wearPic=k=>({dress:'d_dress',apron:'d_apron',crown:'d_crown',tiara:'d_tiara',headband:'d_ribbon',earmuffs:'d_earmuff',bag:'d_bag'})[k];
function giftToy(w){const t=$('gToy');t.innerHTML=`<img src="${art34(w)}" alt="">`;t.className='';void t.offsetWidth;t.className='on '+giftKind(w)}
async function giftTap(w){
  if(!RW.has(w)){SFX.soft();Voice.say('이 선물은 낱말을 맞히면 생겨!');return}
  RW.d.fresh=RW.d.fresh.filter(x=>x!==w);RW.save();
  const k=giftKind(w);
  if(k==='wear'){const on=RW.toggle(w);SFX.pop();giftRender();if(KM.rv())PM.pose('happy');Voice.say(on?`${w}! ${WEARNAME[WEAR[w][0]]}, 입었어!`:`${WEARNAME[WEAR[w][0]]}, 벗었어!`);return}
  if(k==='ball'){giftRender();NavLock.t=0;prEnter();after(500,()=>{if(cur==='sPR')prTake('공')});return}
  giftRender();giftToy(w);SFX.pop();
  // 먹는 동작 직후의 말하기 신호는 먹기를 덮으므로, 여기서는 목소리만 낸다(Rive 트리거 유실 메모)
  if(k==='eat'){if(KM.rv())PM.pose('eating');Voice.say(`냠냠! ${w} 맛있다!`)}
  else{if(KM.rv())PM.pose('celebrate');Voice.say(`와! ${w}${eun(w)}다!`)}}

/* ════ 놀이방 선반: 모은 방 소품 ════ */
function prToys(){
  const toys=GIFTS.filter(w=>RW.has(w)&&giftKind(w)!=='wear'&&w!=='공'&&w!=='빵'&&w!=='우유').sort((a,b)=>RW.d.earned[b]-RW.d.earned[a]).slice(0,4);
  $('pToys').innerHTML=toys.map(w=>`<button data-w="${w}" aria-label="${w}"><img src="${art34(w)}" alt=""></button>`).join('')}
function toyTap(b){
  if(PR.busy||PR.mode!=='room')return;const w=b.dataset.w;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');SFX.pop();
  PM.pose(giftKind(w)==='eat'?'happy':'celebrate');Voice.say(`${w}! 모모가 좋아하는 ${w}${eun(w)}야!`)}

function p34Wire(){
  $('bMis').onclick=openMissions;$('bGift').onclick=openGifts;
  $('misList').addEventListener('click',e=>{const b=e.target.closest('[data-m]');if(b)missionStart(b.dataset.m)});
  $('giftGrid').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b)giftTap(b.dataset.w)});
  document.querySelectorAll('.gTab').forEach(t=>t.onclick=()=>{GIFT.tab=t.dataset.t;giftRender()});
  $('pToys').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b)toyTap(b)});
  const O=$('lOpts');
  for(const[ev,a,d]of[['pointermove',asmMove,dlvMove],['pointerup',asmUp,dlvUp],['pointercancel',asmUp,dlvUp]])O.addEventListener(ev,e=>{a(e);d(e)});
}

boot();
