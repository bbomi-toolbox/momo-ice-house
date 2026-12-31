import {journey,memory,forget,rememberEvent} from './journey-v4.js'
import {play,context,generated,scene} from './play-v4.js'
import {env,pipeline} from '../moon-talk/transformers.min.js'
const base=new URL('../moon-talk/',import.meta.url)
env.allowLocalModels=true
env.allowRemoteModels=false
env.useBrowserCache=false
env.localModelPath=base.pathname+'models/'
env.backends.onnx.wasm.wasmPaths=base.href
env.backends.onnx.wasm.numThreads=1
env.backends.onnx.wasm.proxy=false
let ear,story,history=[],sealed=false,bytes=0
const get=self.fetch.bind(self)
self.fetch=async(resource)=>{
 let u=new URL(resource.url||resource,base);if(u.pathname.endsWith('encoder_model_quantized.onnx'))u=new URL('encoder-v8.onnx',base)
 if(sealed||!u.href.startsWith(base.href))throw Error('No network during conversation')
 const read=async url=>{
  const r=await get(url,{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'})
  if(!r.ok)throw Error('Missing asset '+u.pathname)
  bytes+=Number(r.headers.get('content-length'))||0
  postMessage({phase:'loading',bytes})
  return r
 }
 const decoder=u.href.endsWith('/multi/onnx/decoder_model_merged_quantized.onnx')
 if(!decoder&&!u.href.endsWith('/story/onnx/model_quantized.onnx'))return read(u)
 const parts=[]
 for(const c of (decoder?'abc':'abcdefg'))parts.push(await (await read(new URL('part-a'+c,u))).blob())
 const blob=new Blob(parts)
 return new Response(blob,{headers:{'Content-Length':String(blob.size)}})
}
// Reuse this turn’s encoder output if translation is needed. Never retain it across messages.
async function decode(audio,translate=false,book="",cache={}){
 if(!cache.features){
  const {input_features}=await ear.processor(audio)
  // Leave room for silence on both sides. Whisper expects even frame counts.
  // Short choice words tolerate less padding. Forest crown and bow
  // names were less reliable with the short window in bilingual tests.
  const brief=book&&book!=='forest fashion'&&audio.length<=16000*2.8
  const frames=Math.max(brief?600:1000,2*Math.ceil(audio.length/320+160))
  cache.features=input_features.slice(null,null,[0,frames])
 }
 const input_features=cache.features
 const glossary=book?[" 반죽을 섞자. 토끼, 생일 케이크, 딸기, 장미, 정원 파티, 촛불."," 바닷속 궁전, 문어, 진주, 별 지도, 음악 거품, 불가사리, 연주회."," 아기 용, 빨간 풍선, 구름, 무지개, 잡자, 흰곰, 리본 선물."," 숲속, 고슴도치, 리본, 나비 리본, 꽃관, 패션쇼, 반딧불 춤."][["rabbit birthday","octopus wish","dragon balloon chase","forest fashion"].indexOf(book)]||" 공주":scene.mode==='adventure'?' 탐험, 친구, 용, 고래, 동굴, 열쇠, 보물, 진주, 마법사, 해적, 잠수함, 무서워, 왜요?':scene.mode==='shop'&&scene.color&&scene.flowers===null?' 드레스에 꽃 몇 개를 붙일까? 꽃 한 개, 꽃 두 개, 꽃 세 개, 꽃 네 개, 리본, 별.':' 공주, 드레스, 리본, 무도회, 수수께끼, 개구리, 토끼, 달나라, 옷 가게, 힌트, 분홍색, 보라색, 꽃, 꽃잎, 하나, 두 개, 세 개, 네 개.'
 const tokens=ear.tokenizer(glossary,{add_special_tokens:false}).input_ids.tolist()[0].map(Number)
 const ids=translate?[50258]:[50361,...tokens,50258]
 if(!cache.encoder){
  const inputs={input_features}
  const prepared=await ear.model._prepare_encoder_decoder_kwargs_for_generation({
   inputs_tensor:input_features,model_inputs:inputs,model_input_name:'input_features',generation_config:{}
  })
  cache.encoder=prepared.encoder_outputs
 }
 const out=await ear.model.generate({inputs:input_features,encoder_outputs:cache.encoder,decoder_input_ids:ids,logits_processor:[(seq,scores)=>{
  const n=seq[0].length-ids.length
  if(n>2)return scores
  const v=scores.data
  // Offset the Korean vocabulary prompt’s prior when selecting the language.
  const selected=translate?[50264,50358,50363][n]:n===0?(v[50264]>v[50259]+4.9?50264:50259):n===1?50359:50363
  v.fill(-Infinity);v[selected]=0;return scores
 }],max_new_tokens:36,do_sample:false})
 return {text:ear.tokenizer.decode(out.tolist()[0].slice(ids.length+3),{skip_special_tokens:true})}
}
const bad=x=>/address|your (full )?name|password|phone number|where do you live|secret code|kill|naked|sex|https?:|@|\d{5}/i.test(x)
self.onmessage=async({data})=>{
 try{
 if(data.init){
  ear=await pipeline('automatic-speech-recognition','multi',{device:'wasm',dtype:'q8'})
  // Transformers.js 3.8.1 otherwise drops precomputed Whisper states in generate().
  if(!ear.model.forward_params.includes('encoder_outputs'))ear.model.forward_params.push('encoder_outputs')
  story=await pipeline('text-generation','story',{device:'wasm',dtype:'q8'})
  sealed=true
  postMessage({phase:'ready'})
  return
 }
 const t=performance.now(),cache={}
 const {text}=data.choice?{text:data.choice}:await decode(data.audio,false,data.book,cache)
 const input=text.trim().slice(0,160)
 if(!input||/^\[.*\]$/.test(input))return postMessage({phase:'empty'})
 const asr=performance.now()-t
 if(data.garden)return postMessage({phase:'garden',input});if(data.book&&!data.resume)return postMessage({phase:'book',input})
 postMessage({phase:'heard',input,asr})
 const before=scene.mode
 const uncertain=/�|(.{2,12})(?:[ ,.]*\1){3,}|^\W+$/.test(input)&&!/[가-힣]/.test(input)||/�|([가-힣]{1,8})(?:[ ,.]*\1){3,}/.test(input)
 let english=scene.mode==='adventure'&&/^왜(요|지)?[.!?]*$/.test(input)?'Why?':input
 const respond=x=>journey(x,scene)||(scene.mode!=='adventure'||/리본|리번|리버는|ribbon|드레스|그만|정지|멈춰|쉬자|옷|무도회|수수께|퀴즈|그렸|자유대화|다른놀이|내차례|\b(say|stop|pause|riddle|dress|shopkeeper|free talk|my turn|ballroom|go to the ball|drew|painted)\b/i.test(x)?play(x):null)
 let result=!uncertain&&!bad(input)&&respond(/^핑[.!?]?$/.test(input)?'pink':input)
 if(!result&&/[가-힣]/.test(english)&&data.audio&&!uncertain&&!bad(input)){
  english=(await decode(data.audio,true,"",cache)).text.trim()
  if(/^[a-z][a-z ,.!?'’-]{3,100}$/i.test(english)&&!bad(english))result=journey(english,scene)
  else english=''
 }
 if(scene.mode!=='adventure'){forget();delete scene.quest}
 const state=data.setting?'Continue this pretend game: '+data.setting:memory()
 if(!result&&(uncertain||!english||/[가-힣]/.test(english)||bad(english)||/^(will|the|a|uh|you|i am)[.!?]*$/i.test(english))){
  result={reply:state?'I missed that part. What happens next?':'Could you say it another way?',scene,assisted:true,options:state?['Go on','Go back']:['Adventure','Dress shop','Riddle']}
 }
 if(scene.mode!==before||/^(new adventure|새 모험|새 이야기)$/i.test(input))history=[]
 const send=answer=>{
  history=[...(history.length===2&&history[0].content==="Free talk"?[]:history),{role:'user',content:/[가-힣]/.test(english)?(state||context()):english},{role:'assistant',content:answer.reply}].slice(-8)
  postMessage({phase:'answer',...answer,ms:performance.now()-t})
 }
 if(result)return send(result)
 const messages=[{role:'system',content:'Play pretend with a family. Follow the latest idea. Use short, easy English. Continue the scene in one sentence. Follow directions. Never ask for personal information. Current facts override old ones. '+context()+state},...(history.length===2&&history[0].content==="Free talk"?[]:history),{role:'user',content:english}]
 if(scene.mode==='guess')messages[0].content='Guess the object from the clues. Ask one yes or no question.'
 let generatedTokens=0
 const out=await story(messages,{max_new_tokens:30,stopping_criteria:[ids=>{
  const tail=story.tokenizer.decode(ids[0].slice(-3),{skip_special_tokens:true})
  return [++generatedTokens>=6&&/[.!?]$/.test(tail)]
 }],do_sample:false,repetition_penalty:1.13,return_full_text:false})
 const gen=out[0].generated_text
 let reply=(typeof gen==='string'?gen:gen.at(-1).content).trim().replace(/\s+/g,' ')
 if(scene.mode==='adventure'&&reply.split(' ').length>22)reply=reply.split(/(?<=[.!?]) /)[0]
 reply=(reply.match(/^.*?[.!?](?:\s+[^.!?]*[.!?])?/)?.[0]||reply).slice(0,170)
 if(!reply||history.some(x=>x.role==='assistant'&&x.content===reply)||/[가-힣]|address|your (full )?name|password|phone number|where do you live|secret|kill|naked|sex|https?:|@|\d{5}/i.test(reply))return send(scene.mode==='adventure'?journey('Go on',scene):generated('Can you tell me more?'))
 if(!['Let’s play!','What happens next?','Can you help me?','What would you like?','Where is the star?'].includes(reply))reply='What happens next?'
 rememberEvent(english,reply)
 send(generated(reply))
 }catch(e){postMessage({phase:'error',error:String(e).slice(0,250)})}
}