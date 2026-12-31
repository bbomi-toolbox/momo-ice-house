'use strict'
const princess=(()=>{
 const face=document.getElementById('expression'),g=face.getContext('2d')
 const cel=new Image()
 cel.src='../moon-talk/pearl-parts.png'
 const frames=new Map()
 const clamp=x=>Math.min(1,Math.max(0,x))
 const mix=(x,y,t)=>x+(y-x)*t
 // Landmarks along the upper lashes and the resting eyelid, in original pixels.
 const left=[[516,552,565],[536,555,572],[559,549,573],[580,531,571],[600,520,568],[620,514,565],[640,516,561],[660,523,554],[680,540,548],[690,546,548],[705,546,548]]
 const right=[[773,522,528],[790,518,527],[800,497,524],[820,479,523],[840,470,521],[859,469,519],[878,475,514],[897,471,505],[912,469,503]]
 const lips=[[677,703,703],[700,705,705],[719,706,704],[740,705,702],[760,701,697],[781,697,693],[800,692,687],[820,684,682],[840,669,671],[865,660,658]]
 function overlay(points,top,bottom,k,round=0){
  const mouth=points===lips,x=points[0][0],w=points.at(-1)[0]-x,h=bottom-top
  const key=[x,k,round].join('/')
  let layer=frames.get(key)
  if(!layer){
   layer=document.createElement('canvas');layer.width=w;layer.height=h
   const c=layer.getContext('2d')
   const src=document.createElement('canvas');src.width=w;src.height=h
   const a=src.getContext('2d');a.drawImage(cel,x,top,w,h,0,0,w,h)
   const data=a.getImageData(0,0,w,h).data,out=c.createImageData(w,h)
   let j=1
   for(let col=0;col<w;col++){
    const X=x+col
    while(X>points[j][0])j++
    const [x0,y0,z0]=points[j-1],[x1,y1,z1]=points[j],f=(X-x0)/(x1-x0)
    const rest=mix(y0,y1,f)-top,shut=mix(z0,z1,f)-top
    const margin=clamp(Math.min(col,w-col)/16)
    const middle=clamp(1-((X-770)/70)**2)
    const sx=mouth?Math.min(w-1,Math.max(0,col+(X-770)*round*.19)):col
    const gap=mouth?Math.max(1,45*middle):0
    const edge=mix(rest,shut,k)
    for(let row=0;row<h;row++){
     const d=row-edge
     let sy=shut+d
     let opacity=margin*clamp(Math.min(row,h-row)/12)
     if(mouth){
      const ratio=.055+k*.945
      sy=shut+(d<0?d:d<gap*ratio?d/ratio:d+gap*(1-ratio))
      opacity*=clamp((row-rest+26)/10)*clamp((shut+gap+38-sy)/16)*clamp(k*6)
     }else{
      // Reveal the iris underneath until the moving lash reaches the lower lid.
      opacity*=clamp((edge+6+20*k**4-row)/5)*clamp(k*5)
     }
     if(!opacity||sy<0||sy>=h-1)continue
     const srcPos=4*(Math.floor(sy)*w+Math.floor(sx)),dest=4*(row*w+col)
     for(let q=0;q<3;q++)out.data[dest+q]=mix(data[srcPos+q],data[srcPos+4*w+q],sy%1)
     out.data[dest+3]=opacity*255
    }
   }
   c.putImageData(out,0,0);frames.set(key,layer)
  }
  g.drawImage(layer,x,top)
 }
 function draw(k=0,a=0,round=0){
  g.clearRect(516,430,396,182);g.clearRect(677,648,188,148)
  if(!cel.naturalWidth)return
  k=Math.round(k**1.4*14)/14
  a=Math.round(a*16)/16
  if(k){overlay(left,482,612,k);overlay(right,430,552,k)}
  if(a)overlay(lips,648,796,a,Math.round(round*3)/3)
 }
 const envelope=[14, 23, 38, 65, 75, 44, 49, 58, 70, 75, 84, 85, 84, 85, 85, 82, 79, 71, 65, 60, 57, 51, 13, 12, 11, 11, 9, 2, 2, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 46, 56, 68, 84, 95, 89, 79, 66, 31, 18, 35, 41, 77, 100, 93, 68, 31, 38, 37, 31, 26, 28, 34, 51, 67, 81, 80, 79, 66, 55, 45, 15, 25, 39, 50, 80, 60, 33, 33, 35, 72, 91, 94, 89, 84, 78, 67, 50, 39, 36, 35, 53, 63, 63, 61, 55, 50, 11]
 let job=null,frame=0,blink=performance.now()+1200,opening=0,shape=0,old='',last=0
 function tick(t){
  frame=0
  const dt=t-blink
  let eyes=0
  if(dt>=0){
   eyes=dt<90?dt/90:dt<144?1:Math.max(0,1-(dt-144)/144)
   if(dt>=288)blink=t+2300+Math.random()*3900
  }
  let amp=0,round=0
  if(job){
   if(job.timeline){
    const ms=job.now()
    const shape=job.timeline.mouth.filter(k=>k[0]<=ms).at(-1)?.[1]
    amp=({small:.32,open:.92,wide:.65})[shape]||0
    round=shape==='small'?1:.12
    const motion=job.timeline.face.filter(k=>k[0]<=ms).at(-1)
    if(motion){eyes=Math.max(eyes,motion[3]);face.parentElement.dataset.lean=Math.round(motion[4])}
   }else if(job.clip){
    const i=job.clip.currentTime*40,j=Math.floor(i)
    if(!job.clip.paused&&!job.clip.ended)amp=((envelope[j]||0)*(1-i+j)+(envelope[j+1]||0)*(i-j))/100
    if(amp<.18)amp=0
    round=.46+.4*Math.sin(i*.49)
   }else if(!speechSynthesis.paused&&speechSynthesis.speaking){
    let elapsed=t-job.start
    let word=job.text
    while(word){
     const m=word.match(/^(\S+)\s*/)
     if(!m)break
     const len=150+Math.min(490,m[1].length*52)
     if(elapsed<len){
      const v=elapsed/len,char=m[1][Math.floor(v*m[1].length)]
      amp=(.3+.66*Math.abs(Math.sin(v*Math.PI*Math.ceil(m[1].length/3))))*Math.min(1,elapsed/55,(len-elapsed)/62)
      if(/[mbp]/i.test(char))amp*=.18
      round=/[ouw]/i.test(char)?1:.08
      break
     }
     elapsed-=len+(/[.!?,]/.test(m[1])?240:36)
     if(elapsed<0)break
     word=word.slice(m[0].length)
    }
   }
  }
  if(!amp)round=0
  const f=Math.min(1,(t-last)/47);last=t
  opening+=(amp-opening)*f;shape+=(round-shape)*f
  const key=[Math.round(eyes*25),Math.round(opening*35),Math.round(shape*15)].join('/')
  if(key!==old){draw(eyes,opening,shape);old=key;face.dataset.pose=key}
  if(!document.hidden)frame=requestAnimationFrame(tick)
 }
 function close(){
  delete face.parentElement.dataset.lean;job=null;opening=shape=0;old='';draw();face.dataset.pose='0/0/0'
 }
 function visible(){
  cancelAnimationFrame(frame);close()
  if(!document.hidden){blink=performance.now()+1300;frame=requestAnimationFrame(tick)}
 }
 document.addEventListener('visibilitychange',visible)
 window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);close()})
 window.addEventListener('pageshow',visible)
 visible()
 return {close,timeline:(timeline,now)=>{job={timeline,now}},hello:clip=>{job={clip}},speak:u=>{job={u,text:u.text.trim(),start:performance.now()}},
 boundary(u,i){if(job?.u===u&&i>0){job.text=u.text.slice(i).trim();job.start=performance.now()}}}
})()
