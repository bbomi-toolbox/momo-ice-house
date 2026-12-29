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
 const {text}=await ear(data.audio,{max_new_tokens:32,do_sample:false})
 const input=text.trim().slice(0,160)
 if(!input||/^\[.*\]$/.test(input))return postMessage({phase:'empty'})
 const asr=performance.now()-t
 postMessage({phase:'heard',input,asr})
 const direct=/\b(?:you are|you're|pretend|become|instead|no thanks|stop|riddle|different|new game)\b/i.test(input)
 if(direct)history=[]
 const role=input.match(/(?:you are|you're|become) (?:a |an |the )?([a-z]{2,15})[.!? ]*$/i)?.[1]
 const messages=[{role:'system',content:'Play pretend. Use only 10 easy English words in your reply. Follow the request and use its words. Ask one question.'},{role:'user',content:role?'Act like a '+role+'. Say what you do as a '+role+' in six words.':(history.length?'Story so far: '+history.filter(x=>x.role==='user').map(x=>x.content).join(' ')+'\n':'')+'Now: '+input+'\nReply about this new idea in character.'}]
 const out=await story(messages,{max_new_tokens:30,do_sample:false,repetition_penalty:1.13,return_full_text:false})
 const gen=out[0].generated_text
 let reply=(typeof gen==='string'?gen:gen.at(-1).content).trim().replace(/\s+/g,' ')
 reply=(reply.match(/^.*?[.!?](?:\s+[^.!?]*[.!?])?/)?.[0]||reply).slice(0,170)
 if(role&&!reply.toLowerCase().includes(role.toLowerCase()))reply="I’m a "+role+"! What should I do?"
 if(reply.split(/\s+/).length>16)reply=reply.split(/(?<=[.!?])\s+/)[0]
 if(role&&reply.split(/\s+/).length>10) reply="I’m a "+role+"! What should I do?"
 if(reply.split(/\s+/).length>12)reply=reply.replace(/ (to add|so that|because|which|and then) .+$/i,'.')
 if(!reply.includes('?')&&reply.split(/\s+/).length<9)reply+=' '+['What happens next?','What do you think?','What should we do?'][history.length/2]
 if(!reply||/address|your (full )?name|password|phone number|where do you live|secret|kill|naked|sex|https?:|@|\d{5}/i.test(reply))return postMessage({phase:'empty'})
 history=[...history,{role:'user',content:input},{role:'assistant',content:reply}].slice(-4)
 postMessage({phase:'answer',reply,assisted:!!role,ms:performance.now()-t})
 }catch(e){postMessage({phase:'error',error:String(e).slice(0,250)})}
}