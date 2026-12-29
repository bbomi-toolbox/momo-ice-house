import {play,context,generated,scene} from './play-v2.js'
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
 if(!u.href.endsWith('/story/onnx/model_quantized.onnx'))return read(u)
 const parts=[]
 for(const c of 'abcdefg')parts.push(await (await read(new URL('part-a'+c,u))).blob())
 const blob=new Blob(parts)
 return new Response(blob,{headers:{'Content-Length':String(blob.size)}})
}
self.onmessage=async({data})=>{
 try{
 if(data.init){
  ear=await pipeline('automatic-speech-recognition','ear',{device:'wasm',dtype:'q8'})
  story=await pipeline('text-generation','story',{device:'wasm',dtype:'q8'})
  sealed=true
  postMessage({phase:'ready'})
  return
 }
 const t=performance.now()
 const {text}=data.choice?{text:data.choice}:await ear(data.audio,{max_new_tokens:32,do_sample:false})
 const input=text.trim().slice(0,160)
 if(!input||/^\[.*\]$/.test(input))return postMessage({phase:'empty'})
 const asr=performance.now()-t
 postMessage({phase:'heard',input,asr})
 const before=scene.mode
 const result=play(input)
 if(scene.mode!==before)history=[]
 const send=answer=>{
  history=[...(history.length===2&&history[0].content==="Free talk"?[]:history),{role:'user',content:input},{role:'assistant',content:answer.reply}].slice(-6)
  postMessage({phase:'answer',...answer,ms:performance.now()-t})
 }
 if(result)return send(result)
 const messages=[{role:'system',content:'Play pretend with a family. Follow the latest idea. Use short, easy English. Ask one new question. Never ask for personal information. '+context()},...(history.length===2&&history[0].content==="Free talk"?[]:history),{role:'user',content:input}]
 if(scene.mode==='guess')messages[0].content='Guess the object from the clues. Ask one yes or no question.'
 const out=await story(messages,{max_new_tokens:30,do_sample:false,repetition_penalty:1.13,return_full_text:false})
 const gen=out[0].generated_text
 let reply=(typeof gen==='string'?gen:gen.at(-1).content).trim().replace(/\s+/g,' ')
 reply=(reply.match(/^.*?[.!?](?:\s+[^.!?]*[.!?])?/)?.[0]||reply).slice(0,170)
 if(!reply||/address|your (full )?name|password|phone number|where do you live|secret|kill|naked|sex|https?:|@|\d{5}/i.test(reply))return postMessage({phase:'empty'})
 send(generated(reply))
 }catch(e){postMessage({phase:'error',error:String(e).slice(0,250)})}
}