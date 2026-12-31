'use strict'
const $=id=>document.getElementById(id),s=window.speechSynthesis
let ctx,worker,stream,node,source,timer,cycle=0,prepared=false,running=false,voice,utter
let voiceRun=false,retry=false,speaking
const Audio=window.AudioContext||window.webkitAudioContext
const ready='준비 완료 · 아직 듣지 않아요. 보호자가 아래 마이크 버튼을 누르고 허용해 주세요.'
const startHelp='보호자가 아래 마이크 버튼을 눌러 주세요.'
const checkOutput='안 들리면 iPad 음량을 높이고 무음 모드와 Bluetooth 출력을 확인하세요.'
const english=()=>s?.getVoices().find(v=>v.localService===true&&/^en(?:[-_]|$)/i.test(v.lang))
const clip=$('clip')
$('hello').onclick=()=>{
 const id=++cycle
 running=true;buttons()
 status('영어 인사 예시를 재생해요. 마이크는 사용하지 않아요.')
 const fail=()=>{if(id===cycle)halt(false,'인사 재생에 실패했어요. 띵 소리와 기기 음성 시험을 눌러 확인하세요.')}
 clip.onplaying=()=>{if(id===cycle)princess.hello(clip)}
 clip.onwaiting=clip.onpause=()=>{if(id===cycle)princess.close()}
 clip.onended=()=>{if(id===cycle)halt(false,'인사가 들렸다면 기기 음성 시험을 눌러 실제 대화 목소리도 확인하세요. '+checkOutput)}
 clip.onerror=fail
 timer=setTimeout(fail,7000)
 try{clip.currentTime=0;clip.play().catch(fail)}catch{fail()}
}
function quiet(){
 princess.close();clip.onplaying=clip.onwaiting=clip.onpause=null
 clip.onended=clip.onerror=null;clip.pause()
 if(speaking){speaking.onpause=speaking.onresume=speaking.onboundary=speaking.onstart=speaking.onend=speaking.onerror=null;speaking=null}
 s?.cancel()
}
function testTone(){
 const id=++cycle
 running=true;buttons()
 status('띵 소리를 확인해 주세요. 마이크는 사용하지 않아요.')
 const fail=()=>{if(id===cycle)halt(false,'오디오가 시작되지 않았어요. Safari에서 직접 열고 띵 소리를 다시 눌러 주세요.')}
 timer=setTimeout(fail,3500)
 try{
  const ac=ctx=new Audio(),osc=ac.createOscillator(),gain=ac.createGain()
  osc.frequency.value=660;gain.gain.value=.09
  osc.connect(gain);gain.connect(ac.destination)
  osc.onended=()=>{if(id===cycle)halt(false,checkOutput+' 들렸다면 기기 음성 시험으로 영어도 확인하세요.')}
  ac.resume().catch(fail);osc.start();osc.stop(ac.currentTime+.55)
 }catch{fail()}
}
$('tone').onclick=testTone
$('test').onclick=()=>play(false,true)
s?.addEventListener?.('voiceschanged',()=>{if(!running&&english()&&$('status').textContent.includes('영어 음성을 찾지'))status('영어 음성을 찾았어요. 기기 음성 시험을 다시 눌러 주세요.')})

function choose(options){
 $('choices').replaceChildren()
 for(const option of options){
  const b=document.createElement('button');b.textContent=option;b.dataset.word=option;$('choices').append(b)
 }
}
function select(e){
 const text=e.target.dataset.word
 if(!text||!prepared||worker.busy)return
 cycle++;closeInput();quiet();worker.busy=true;running=true;buttons()
 status('답을 만드는 중 · 잠시 기다려 주세요.')
 worker.postMessage({choice:text})
 timer=setTimeout(()=>halt(true,'응답이 늦어 멈췄어요. 다시 준비해 주세요.'),60000)
}
$('choices').onclick=$('modes').onclick=select
function status(msg,live=false){
 if(!isSecureContext&&/마이크|준비하기|HTTPS/.test(msg))msg='말 걸기에서 그림을 누르거나 글로 질문해요.'
 $('status').textContent=msg;$('status').className=live?'live':''}
function closeInput(){
 $('finish').onclick=null;$('finish').hidden=true;$('start').hidden=false
 clearTimeout(timer)
 stream?.getTracks().forEach(t=>t.stop());stream=null
 if(node){node.onaudioprocess=null;node.disconnect();node=null}
 source?.disconnect();source=null
}
function buttons(){
 $('hello').disabled=$('test').disabled=$('tone').disabled=running
 $('start').disabled=running||!!allowed()
 $('start').textContent=prepared?(retry?'마이크 다시 시도':'마이크 허용하고 시작'):'보호자와 준비하기'
 $('stop').disabled=!running
 $('tools').hidden=!worker&&!utter
 $('repeat').disabled=running||!utter
}
function halt(clear=false,msg=''){
 voiceRun=false;cycle++;running=false;closeInput();quiet()
 if(ctx){ctx.close().catch(()=>{});ctx=null}
 if(clear||(!prepared&&worker)||worker?.busy){
  if(clear&&!window.garden?.listening()&&!document.hidden)library();worker?.terminate();worker=null;prepared=false;retry=false;utter=''
  $('intro').hidden=false;$('chat').hidden=true
  $('heard').textContent='';$('answer').textContent='Let’s play!'
  $('detail').textContent='';paint({});choose([])
 }
 $('progress').hidden=true;status(msg||('정지했어요. '+(prepared?startHelp:'보호자와 준비하기를 눌러 주세요.')));buttons()
}
function allowed(){
 if(top!==self||window.origin==='null'||!isSecureContext)return '최상위 Safari HTTPS 주소에서 직접 열어 주세요.'
 if(!window.WebAssembly||!window.Worker)return '이 브라우저에 필요한 음성 기능이 없어요. 최신 Safari에서 열어 주세요.'
 return ''
}
function load(){
 const blocked=allowed();if(blocked)return halt(true,blocked)
 running=true;buttons();s?.getVoices()
 $('progress').hidden=false;$('progress').value=0
 status('약 250 MB 준비 중 · 이 화면을 열어 두세요. 완료 후 마이크 버튼이 나타나요.')
 const error=(reason='')=>{
  const hint=prepared?'대화 처리 중 오류가 났어요.':/Missing asset|fetch|load failed|network/i.test(reason)?'모델 다운로드 실패 · Wi-Fi 연결을 확인하세요.':/memory|alloc/i.test(reason)?'메모리가 부족해요. 다른 탭을 닫아 주세요.':reason==='timeout'?'준비 시간이 초과됐어요. Wi-Fi 연결을 확인하세요.':'모델을 실행할 수 없어요. 다른 탭을 닫고 Safari에서 새로고침하세요.'
  halt(true,hint+' 보호자와 준비하기를 다시 눌러 주세요.')
 }
 try{
 const w=worker=new Worker('./engine-v8.js',{type:'module'})
 buttons();timer=setTimeout(()=>error('timeout'),240000)
 w.onerror=()=>{if(w===worker)error()}
 w.onmessage=({data:d})=>{
  if(w!==worker)return
  if(d.phase==='loading'){$('progress').value=d.bytes;return}
  if(d.phase==='ready'){
   clearTimeout(timer);prepared=true;running=false;$('progress').hidden=true
   $('intro').hidden=true;$('chat').hidden=false
   choose(['Adventure','Dress shop','My turn']);paint({mode:'home'})
   $('hint').textContent='누구와 어디에 갈지 말해 보세요.'
   status(ready);buttons();return
  }
  if(d.phase==='error')return error(d.error)
  if(d.phase==='garden'){w.busy=false;clearTimeout(timer);halt();window.garden?.voice(d.input);return}
  if(d.phase==='book'){w.busy=false;clearTimeout(timer);$('echo').textContent=d.input;return bookVoice(d.input)}
  if(d.phase==='heard'){$('heard').textContent=d.input;status('답을 만드는 중 · 잠시 기다려 주세요.');return}
  w.busy=false;clearTimeout(timer)
  if(d.phase==='empty')return halt(false,'듣지 못했어요. 시작을 눌러 다시 말하거나 답을 골라요.')
  if(active){$('echo').textContent=$('heard').textContent;utter=d.reply;$('line').textContent=utter;if(d.pause)return halt();return play(voiceRun)}
  utter=d.reply;$('answer').textContent=utter
  paint(d.scene);choose(d.options)
  $('hint').textContent=({adventure:'이어서 하고 싶은 일을 말해요. 역할이나 목적지를 바꿔도 좋아요.',shop:'“아니, 보라색으로 바꿔 줘” · “꽃 세 개”',ball:'함께 춤출 동물을 고르세요.',drawing:'그림 색을 말하거나 골라요.',trip:'달나라에 가져갈 물건을 골라요.',role:'“Say good night.”처럼 대사를 정해 보세요.',guess:'공주가 맞힐 수 있게 한국어나 영어로 단서를 주세요.',riddle:'“힌트 줘”라고 말하면 단서를 줘요.'})[d.scene.mode]||'짧게 말해요. 잘못 들으면 버튼으로 이어 가세요.'
  if(d.pause)return halt(false,'쉬는 중 · '+startHelp)
  $('detail').textContent=d.assisted?"이야기 놀이 · 기기 안에서만 기억해요":"기기 안에서 확인한 놀이 대사예요"
  play(voiceRun)
 }
 w.postMessage({init:true})
 }catch{error()}
}
function play(next,test=false,attempt=0){
 const id=++cycle;running=true;buttons();closeInput()
 const fail=reason=>{
  if(id!==cycle)return
  halt(false,reason+(test?' 띵 소리로 기기 출력을 시험하세요.':' 답 다시 듣기를 직접 누르세요. 마이크로 계속하려면 마이크 버튼을 눌러 주세요.'))
 }
 if(!s||!window.SpeechSynthesisUtterance)return fail('이 브라우저에는 음성 읽기가 없어요. Safari로 열어 주세요.')
 try{
  voice=english()
  if(!voice&&attempt<12){
   status('기기에 설치된 영어 음성을 확인하고 있어요.')
   timer=setTimeout(()=>{if(id===cycle)play(next,test,attempt+1)},200)
   return
  }
  if(!voice)return fail('기기 내 영어 음성을 찾지 못했어요. 잠시 후 기기 음성 시험을 다시 누르세요. 계속되면 기기에 영어 음성이 설치돼 있는지 확인하세요.')
  status('영어 소리 시작 중 · 잠시 기다려 주세요.')
  const u=speaking=new SpeechSynthesisUtterance(test?'Hello! Can you hear me?':utter)
  u.voice=voice;u.lang=voice.lang;u.rate=.87
  u.onerror=e=>fail(e.error==='not-allowed'?'자동 읽기가 차단됐어요.':'영어 재생이 중단됐어요.')
  u.onboundary=e=>{if(id===cycle)princess.boundary(u,e.charIndex)}
  u.onpause=()=>{if(id===cycle)princess.close()}
  u.onresume=e=>{if(id===cycle){princess.speak(u);princess.boundary(u,e.charIndex)}}
  u.onstart=()=>{
   if(id!==cycle)return
   clearTimeout(timer)
   princess.speak(u)
   status(test?'“Hello! Can you hear me?”가 들리나요?':'공주가 말하고 있어요. '+(next&&$('auto').checked?'이후 자동으로 다시 들어요.':'말하려면 답이 끝난 뒤 마이크 버튼을 누르세요.'))
   timer=setTimeout(()=>fail('영어 재생이 끝나지 않았어요.'),30000)
  }
  u.onend=()=>{
   if(id!==cycle)return
   princess.close()
   clearTimeout(timer)
   if(test)return halt(false,checkOutput+' 들렸다면 '+(prepared?startHelp:'보호자와 준비하기를 눌러 주세요.'))
   if(!next&&active)return halt(false,'그림이나 선택지를 눌러 이어 가세요. '+(prepared?startHelp:'목소리로 놀려면 보호자와 준비하기를 누르세요.'))
   if(!next||!$('auto').checked)return halt(false,(next?'자동 듣기가 꺼져 있어요. ':'터치로 들었어요. ')+startHelp)
   status('다시 들을 준비 중 · 듣는 중 표시를 기다려 주세요.')
   timer=setTimeout(()=>{if(id===cycle)listen()},300)
  }
  timer=setTimeout(()=>fail('영어 소리가 시작되지 않았어요.'),4500)
  if(s.paused)s.resume()
  s.speak(u)
 }catch{fail('영어 읽기를 시작할 수 없어요.')}
}
async function listen(){
 voiceRun=true;retry=true
 const id=++cycle;running=true;buttons();status('권한 요청 중 · Safari에서 마이크 허용을 선택하세요.')
 const fail=msg=>{if(id===cycle)halt(false,msg)}
 try{
 if(!navigator.mediaDevices?.getUserMedia||!Audio)return fail('마이크 기능을 사용할 수 없어요. 링크를 Safari에서 직접 열어 주세요.')
 ctx=ctx||new Audio()
 const resume=ctx.resume().catch(()=>false)
 timer=setTimeout(()=>fail('권한 응답을 기다리다 멈췄어요. 마이크 다시 시도를 눌러 주세요.'),25000)
 const media=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false})
 if(id!==cycle){media.getTracks().forEach(t=>t.stop());return}
 stream=media
 clearTimeout(timer)
 status('마이크 연결 중 · 듣는 중 표시를 기다려 주세요.')
 timer=setTimeout(()=>fail('오디오 연결이 지연돼요. 마이크 다시 시도를 눌러 주세요.'),6000)
 const track=media.getAudioTracks()[0]
 if(!track||track.readyState==='ended')return fail('마이크 입력이 없어요. 연결을 확인하고 마이크 다시 시도를 눌러 주세요.')
 track.onended=()=>{if(stream===media)fail('마이크 연결이 끊어졌어요. 마이크 다시 시도를 눌러 주세요.')}
 if(await resume===false)return fail('오디오가 일시 정지됐어요. 마이크 다시 시도를 눌러 주세요.')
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
  if(!pos)return fail('오디오 입력이 멈췄어요. 다른 통화를 종료하고 마이크 다시 시도를 누르세요.')
  if(voiced<rate*.12)return fail('목소리가 너무 작거나 들리지 않았어요. 마이크 다시 시도를 누르고 가까이서 말해 주세요.')
  const data=new Float32Array(Math.floor(pos*16000/rate))
  for(let n=0;n<data.length;n++){
   const from=Math.floor(n*rate/16000),to=Math.max(from+1,Math.floor((n+1)*rate/16000))
   let sum=0;for(let j=from;j<to;j++)sum+=pcm[j];data[n]=sum/(to-from)
  }
  pcm.fill(0);worker.busy=true;status('말을 알아듣는 중…')
  timer=setTimeout(()=>fail('처리 시간이 길어 멈췄어요. 다시 준비해 주세요.'),60000)
  worker.postMessage({audio:data,garden:window.garden?.listening(),book:active?active.title:''},[data.buffer])
 }
 node.onaudioprocess=e=>{
  if(id!==cycle)return
  const x=e.inputBuffer.getChannelData(0)
  if(pos+x.length>pcm.length)return done()
  pcm.set(x,pos);pos+=x.length
  let power=0;for(const v of x)power+=v*v
  if(Math.sqrt(power/x.length)>.012){last=pos;voiced+=x.length;if(voiced>rate*.12)$('finish').disabled=false}
  // Short choices get a slightly quicker close. Preserve time for a child's mid-sentence pause.
  const silence=active&&voiced<rate*1.15 ? .78 : .95
  if(voiced>rate*.12&&pos-last>rate*silence)done()
 }
 $('start').hidden=true;$('finish').hidden=false;$('finish').disabled=true
 $('finish').onclick=done
 source.connect(node);node.connect(ctx.destination)
 retry=false;status('● 듣는 중 · 말한 뒤 ‘말 끝’을 누르면 바로 처리해요.',true)
 timer=setTimeout(done,10500)
 }catch(e){
  const reason=({NotAllowedError:'허용되지 않았어요. Safari 주소창의 페이지 메뉴 → 웹사이트 설정 → 마이크에서 묻기 또는 허용을 선택하세요.',SecurityError:'마이크 접근이 제한돼요. Safari에서 직접 열고 웹사이트 권한을 확인하세요.',NotFoundError:'마이크를 찾지 못했어요. 입력 기기 연결을 확인하세요.',NotReadableError:'마이크에 연결하지 못했어요. 통화나 다른 녹음 앱을 종료하세요.'})[e.name]
  fail((reason||'마이크를 시작할 수 없어요. Safari에서 직접 열어 주세요.')+' 그런 다음 마이크 다시 시도를 누르세요.')
 }
}
$('start').onclick=()=>{if(!active&&$('old').hidden)classic();prepared?listen():load()}
$('stop').onclick=()=>halt()
$('repeat').onclick=()=>play(false)
$('end').onclick=()=>halt(true,'대화를 지우고 마이크를 종료했어요. 다시 하려면 보호자와 준비하기를 누르세요.')
document.addEventListener('visibilitychange',()=>{if(document.hidden)halt(true)})
window.addEventListener('pagehide',()=>halt(true))
buttons()
try{s?.getVoices()}catch{}
status('영어 인사 듣기 → 기기 음성 시험 순서로 눌러 보세요. 마이크는 보호자가 시작할 때만 켜져요.')
if(allowed()){status(allowed());$('start').disabled=true}
