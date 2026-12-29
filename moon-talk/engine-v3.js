import {play,context,generated,scene} from './play-v3.js'
import {env,pipeline} from './transformers.min.js'
const base=new URL('./',import.meta.url)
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
 const u=new URL(resource.url||resource,base)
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
async function decode(audio){
 const {input_features}=await ear.processor(audio)
 const glossary=scene.mode==='shop'&&scene.color&&scene.flowers===null?' 드레스에 꽃 몇 개를 붙일까? 꽃 한 개, 꽃 두 개, 꽃 세 개, 꽃 네 개, 리본, 별.':' 공주, 드레스, 리본, 무도회, 수수께끼, 개구리, 토끼, 달나라, 옷 가게, 힌트, 분홍색, 보라색, 꽃, 꽃잎, 하나, 두 개, 세 개, 네 개.'
 const tokens=ear.tokenizer(glossary,{add_special_tokens:false}).input_ids.tolist()[0].map(Number)
 const ids=[50361,...tokens,50258]
 const out=await ear.model.generate({inputs:input_features,decoder_input_ids:ids,logits_processor:[(seq,scores)=>{
  const n=seq[0].length-ids.length
  if(n>2)return scores
  const v=scores.data
  // Offset the Korean vocabulary prompt’s prior when selecting the language.
  const selected=n===0?(v[50264]>v[50259]+4.9?50264:50259):n===1?50359:50363
  v.fill(-Infinity);v[selected]=0;return scores
 }],max_new_tokens:36,do_sample:false})
 return {text:ear.tokenizer.decode(out.tolist()[0].slice(ids.length+3),{skip_special_tokens:true})}
}
self.onmessage=async({data})=>{
 try{
 if(data.init){
  ear=await pipeline('automatic-speech-recognition','multi',{device:'wasm',dtype:'q8'})
  story=await pipeline('text-generation','story',{device:'wasm',dtype:'q8'})
  sealed=true
  postMessage({phase:'ready'})
  return
 }
 const t=performance.now()
 const {text}=data.choice?{text:data.choice}:await decode(data.audio)
 const input=text.trim().slice(0,160)
 if(!input||/^\[.*\]$/.test(input))return postMessage({phase:'empty'})
 const asr=performance.now()-t
 postMessage({phase:'heard',input,asr})
 const before=scene.mode
 const uncertain=/�|(.{2,12})(?:[ ,.]*\1){3,}|^\W+$/.test(input)&&!/[가-힣]/.test(input)||/�|([가-힣]{1,8})(?:[ ,.]*\1){3,}/.test(input)
 const result=play(uncertain?'':input)
 if(scene.mode!==before)history=[]
 const send=answer=>{
  history=[...(history.length===2&&history[0].content==="Free talk"?[]:history),{role:'user',content:/[가-힣]/.test(input)?'Play in English':input},{role:'assistant',content:answer.reply}].slice(-6)
  postMessage({phase:'answer',...answer,ms:performance.now()-t})
 }
 if(result)return send(result)
 const messages=[{role:'system',content:'Play pretend with a family. Follow the latest idea. Use short, easy English. Ask one new question. Never ask for personal information. '+context()},...(history.length===2&&history[0].content==="Free talk"?[]:history),{role:'user',content:input}]
 if(scene.mode==='guess')messages[0].content='Guess the object from the clues. Ask one yes or no question.'
 const out=await story(messages,{max_new_tokens:30,do_sample:false,repetition_penalty:1.13,return_full_text:false})
 const gen=out[0].generated_text
 let reply=(typeof gen==='string'?gen:gen.at(-1).content).trim().replace(/\s+/g,' ')
 reply=(reply.match(/^.*?[.!?](?:\s+[^.!?]*[.!?])?/)?.[0]||reply).slice(0,170)
 if(!reply||/[가-힣]|address|your (full )?name|password|phone number|where do you live|secret|kill|naked|sex|https?:|@|\d{5}/i.test(reply))return postMessage({phase:'empty'})
 send(generated(reply))
 }catch(e){postMessage({phase:'error',error:String(e).slice(0,250)})}
}