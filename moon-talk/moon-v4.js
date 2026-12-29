'use strict'
const $=id=>document.getElementById(id),s=window.speechSynthesis
let ctx,worker,stream,node,source,timer,cycle=0,prepared=false,running=false,voice,utter
let voiceRun=false
function choose(options){
 $('choices').replaceChildren()
 for(const option of options){
  const b=document.createElement('button');b.textContent=option;b.dataset.word=option;$('choices').append(b)
 }
}
function select(e){
 const text=e.target.dataset.word
 if(!text||!prepared||worker.busy)return
 cycle++;closeInput();s?.cancel();worker.busy=true;running=true;buttons()
 status('공주가 생각하고 있어요 · 마이크 꺼짐')
 worker.postMessage({choice:text})
 timer=setTimeout(()=>halt(true,'응답이 늦어 멈췄어요. 다시 준비해 주세요.'),60000)
}
$('choices').onclick=$('modes').onclick=select
function status(msg,live=false){$('status').textContent=msg;$('status').className=live?'live':''}
function closeInput(){
 clearTimeout(timer)
 stream?.getTracks().forEach(t=>t.stop());stream=null
 if(node){node.onaudioprocess=null;node.disconnect();node=null}
 source?.disconnect();source=null
}
function buttons(){
 $('start').disabled=running
 $('start').textContent=prepared?'마이크 허용하고 시작':'보호자와 준비하기'
 $('stop').disabled=!running
 $('tools').hidden=!worker
 $('repeat').disabled=running||!utter
}
function halt(clear=false,msg='정지했어요. 마이크 꺼짐'){
 voiceRun=false;cycle++;running=false;closeInput();s?.cancel()
 if(ctx){ctx.close().catch(()=>{});ctx=null}
 if(clear||!prepared||worker?.busy){
  worker?.terminate();worker=null;prepared=false;utter=''
  $('intro').hidden=false;$('chat').hidden=true
  $('heard').textContent='';$('answer').textContent='Let’s play!'
  $('detail').textContent='';paint({});choose([])
 }
 $('progress').hidden=true;status(msg);buttons()
}
function allowed(){
 if(top!==self||window.origin==='null'||!isSecureContext)return '최상위 Safari HTTPS 주소에서 직접 열어 주세요.'
 if(!navigator.mediaDevices?.getUserMedia||!window.AudioContext||!window.WebAssembly||!window.Worker)return '이 브라우저에 필요한 음성 기능이 없어요. 최신 Safari에서 열어 주세요.'
 return ''
}
function load(){
 const blocked=allowed();if(blocked)return halt(true,blocked)
 running=true;buttons();s?.getVoices()
 $('progress').hidden=false;$('progress').value=0
 status('두 언어 모델 준비 중 · 마이크 꺼짐')
 const error=()=>halt(true,'모델을 준비하지 못했어요. 연결과 메모리를 확인하고 다시 시도하세요.')
 try{
 const w=worker=new Worker('./engine-v4.js',{type:'module'})
 buttons();timer=setTimeout(error,240000)
 w.onerror=()=>{if(w===worker)error()}
 w.onmessage=({data:d})=>{
  if(w!==worker)return
  if(d.phase==='loading'){$('progress').value=d.bytes;return}
  if(d.phase==='ready'){
   clearTimeout(timer);prepared=true;running=false;$('progress').hidden=true
   $('intro').hidden=true;$('chat').hidden=false
   choose(['Adventure','Dress shop','My turn']);paint({mode:'home'})
   $('hint').textContent='누구와 어디에 갈지 말해 보세요.'
   status('마이크 꺼짐 · 한국어나 영어로 말하거나 버튼을 눌러요.');buttons();return
  }
  if(d.phase==='error')return error()
  if(d.phase==='heard'){$('heard').textContent=d.input;status('공주가 생각하고 있어요 · 마이크 꺼짐');return}
  w.busy=false;clearTimeout(timer)
  if(d.phase==='empty')return halt(false,'듣지 못했어요. 시작을 눌러 다시 말하거나 답을 골라요.')
  utter=d.reply;$('answer').textContent=utter
  paint(d.scene);choose(d.options)
  $('hint').textContent=({adventure:'이어서 하고 싶은 일을 말해요. 역할이나 목적지를 바꿔도 좋아요.',shop:'“아니, 보라색으로 바꿔 줘” · “꽃 세 개”',ball:'함께 춤출 동물을 고르세요.',drawing:'그림 색을 말하거나 골라요.',trip:'달나라에 가져갈 물건을 골라요.',role:'“Say good night.”처럼 대사를 정해 보세요.',guess:'공주가 맞힐 수 있게 한국어나 영어로 단서를 주세요.',riddle:'“힌트 줘”라고 말하면 단서를 줘요.'})[d.scene.mode]||'짧게 말해요. 잘못 들으면 버튼으로 이어 가세요.'
  if(d.pause)return halt(false,'쉬는 중 · 마이크 꺼짐')
  $('detail').textContent=d.assisted?"이야기 놀이 · 기기 안에서만 기억해요":"자유 대화 · 기기 내 AI가 답했어요"
  play(voiceRun)
 }
 w.postMessage({init:true})
 }catch{error()}
}
function play(next){
 const id=++cycle;running=true;buttons();closeInput()
 voice=s?.getVoices().find(v=>v.localService===true&&/^en[-_]/i.test(v.lang))
 const failed=()=>{if(id===cycle)halt(false,'기기 영어 음성을 재생할 수 없어요. 화면의 답을 읽고 다시 시작해 주세요.')}
 if(!voice)return failed()
 status('공주가 말하는 중 · 마이크 꺼짐')
 try{
 const u=new SpeechSynthesisUtterance(utter)
 u.voice=voice;u.lang=voice.lang;u.rate=.87
 u.onerror=failed
 u.onend=()=>{
  if(id!==cycle)return
  clearTimeout(timer)
  if(!next||!$('auto').checked)return halt(false,'마이크 꺼짐 · 답을 눌러 이어 가세요.')
  status('다음 말을 준비해요 · 마이크 꺼짐')
  timer=setTimeout(()=>{if(id===cycle)listen()},600)
 }
 timer=setTimeout(failed,30000);s.speak(u)
 }catch{failed()}
}
async function listen(){
 voiceRun=true
 const id=++cycle;running=true;buttons();status('마이크 허용 확인 중')
 const fail=msg=>{if(id===cycle)halt(false,msg)}
 try{
 ctx=ctx||new AudioContext()
 const resume=ctx.resume().catch(()=>false)
 timer=setTimeout(()=>fail('마이크가 준비되지 않았어요. 다시 시작해 주세요.'),25000)
 const media=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false})
 if(id!==cycle){media.getTracks().forEach(t=>t.stop());return}
 stream=media
 if(await resume===false)throw Error("Audio")
 if(id!==cycle)return
 clearTimeout(timer)
 const rate=ctx.sampleRate
 const pcm=new Float32Array(rate*10)
 let pos=0,last=0,voiced=0
 source=ctx.createMediaStreamSource(stream)
 node=ctx.createScriptProcessor(2048,1,1)
 function done(){
  if(id!==cycle||!stream)return
  closeInput()
  if(voiced<rate*.12)return fail('듣지 못했어요. 다시 시작하거나 답을 눌러요. 마이크 꺼짐')
  const data=new Float32Array(Math.floor(pos*16000/rate))
  for(let n=0;n<data.length;n++){
   const from=Math.floor(n*rate/16000),to=Math.max(from+1,Math.floor((n+1)*rate/16000))
   let sum=0;for(let j=from;j<to;j++)sum+=pcm[j];data[n]=sum/(to-from)
  }
  pcm.fill(0);worker.busy=true;status('말을 알아듣는 중 · 마이크 꺼짐')
  timer=setTimeout(()=>fail('처리 시간이 길어 멈췄어요. 다시 준비해 주세요.'),60000)
  worker.postMessage({audio:data},[data.buffer])
 }
 node.onaudioprocess=e=>{
  if(id!==cycle)return
  const x=e.inputBuffer.getChannelData(0)
  if(pos+x.length>pcm.length)return done()
  pcm.set(x,pos);pos+=x.length
  let power=0;for(const v of x)power+=v*v
  if(Math.sqrt(power/x.length)>.012){last=pos;voiced+=x.length}
  if(voiced>rate*.12&&pos-last>rate*.95)done()
 }
 source.connect(node);node.connect(ctx.destination)
 status('● 듣는 중 · 한국어나 영어로 한 문장만 말해 주세요',true)
 timer=setTimeout(done,10500)
 }catch(e){fail(e.name==='NotAllowedError'?'마이크가 허용되지 않았어요. 허용 후 다시 시작해 주세요.':'마이크를 열 수 없어요. Safari에서 다시 시작해 주세요.')}
}
$('start').onclick=()=>prepared?listen():load()
$('stop').onclick=()=>halt()
$('repeat').onclick=()=>play(false)
$('end').onclick=()=>halt(true,'대화를 지웠어요. 마이크 꺼짐')
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt(true)})
window.addEventListener('pagehide',()=>halt(true))
buttons()
if(allowed()){status(allowed());$('start').disabled=true}
