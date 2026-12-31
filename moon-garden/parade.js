'use strict'
;(()=>{
const assets=['top','gown','gold','hall'].map(n=>{const im=new Image();im.src='../moon-talk/silk-'+n+'.png';return im})
const fabrics=[0,1,2,3,4,5].map(n=>{const im=new Image();im.src='../moon-talk/gala'+n+'.png';assets.push(im);return im})
const joke=new Image();joke.src='../moon-talk/funny.png';assets.push(joke)
const theatre=new Image();theatre.src='../moon-talk/theatre.png';assets.push(theatre)
const names=['무도회','인어','요정','겹장미 정원','나비 날개','은하수','얼음꽃','진주조개','샹들리에','벚꽃 한복','백조 깃털','딸기 리본','달빛 망토','공작새','불사조','등나무꽃','튤립 봉오리','에메랄드 궁정','사탕 구름','산호 물결','리본 발레','유리 방울꽃','별똥별 트레인','꽃 멜빵바지','별빛 승마복','리본 주름치마','토끼 잠옷','프라이팬 톡','후루룩 라면','꽥꽥 튜브','빙글 문어','팝콘 펑펑','팬케이크 탑']
const tones=['','','','#ee8294','#a883d7','#433783','#8cdade','#60cdd8','#d89c4b','#e56887','#eeeeff','#e83350','#6b3797','#157477','#f35836','#9d74cc','#f06f4f','#0e815d','#efa0cc','#37b7bf','#f398bc','#bacc76','#362873','#fff4d3','#293663','#f9d0de','#c5dec8','#f6ad22','#be3422','#37bcea','#ab69dd','#ee4040','#cd8135']
const styles=[
 [0,0,1,0,0],[1,2,2,2,2],[2,3,3,0,1],
 [2,1,3,1,1],[0,2,2,0,1],[1,6,1,6,2],[2,5,2,2,2],
 [0,2,2,2,2],[1,0,1,4,0],[2,1,3,1,1],[0,2,2,5,0],
 [1,0,3,1,1],[0,1,1,6,2],[2,2,1,3,1],[1,1,1,4,0],
 [2,1,3,0,1],[0,2,1,4,1],[1,0,1,3,0],[2,2,3,1,2],[0,1,2,2,2],[1,0,3,1,0],[0,2,2,5,1],[2,1,1,6,2],
 [0,0,3,5,1],[2,0,1,6,2],[1,2,2,1,0],[0,1,0,5,1],
 [0,2,3,4,1],[1,0,1,4,0],[2,2,2,2,2],[0,1,3,0,2],[2,0,1,1,0],[1,2,3,5,1]]
let panel=0
function outfit(i){
 const [hair,sleeve,crown,trim,hall]=styles[i]
 return {...initial(),hair,sleeve,crown,trim,hall,skirt:i}
}
function fabric(c,i,x,y,w,h){
 if(i>=27)return crop(c,joke,[(i-27)%3*512,i>=30?512:0,512,512],x,y,w,h)
 if(i<3)return crop(c,gowns,skirtRects[i],x,y,w,h)
 const n=i-3
 if(i>=15){
 const left=n%2===0,top=n%4<2
 const split=i<=18?622:626
 return crop(c,fabrics[Math.floor(n/4)],[left?0:split,top?1:620,left?split:1254-split,top?614:630],x,y,w,h)
 }
 crop(c,fabrics[Math.floor(n/4)],[(n%2)*627+2,(n>>1)%2*627+4,623,619],x,y,w,h)
}
const [tops,gowns,orn,halls]=assets,screen=$('doll'),box=$('fittings'),note=$('sNotice')
const cut=[[0,0,425,363],[428,62,403,244],[841,17,405,320],[5,387,412,378],[432,372,397,394],[869,361,343,410],[3,768,397,476],[411,796,429,376],[867,774,377,470]]
const cloth=['#b998ed','#ff638e','#4bbdd7','#39c68e','#fbae4d','#f3f3ff','#5247a1'],locks=['#ffe1ac','#93532d','#e17391','#7954b3','#404161','#ffd454','#c6efff'],rouge=['#df2445','#ff8071','#d94aa1','#a757c6','#437bcc','#f4a22c']
const key='moon-garden:v1:pond-dresses-1',initial=()=>({hair:0,tint:0,skirt:0,fabric:0,sleeve:0,trim:0,pattern:0,crown:1,hall:0,art:[],pins:[]})
let look=initial(),history=[],tab=0,zoom=0,brush=0,color=0,pin=0,scale=1,gesture,ready=false,loaded=false,looks=[],editing=-1,remove=-1
const copy=o=>JSON.parse(JSON.stringify(o)),make=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h})
const upper=make(630,887),lower=make(820,724),cuff=make(420,472),mask=make(600,450)
let cuffKey='',topKey='',bottomKey=''
function crop(c,img,rect,x,y,w,h){c.drawImage(img,...rect,x,y,w,h)}
function jewel(c,id,x,y,w,h=w){
 c.save();c.translate(x,y)
 if(id<9)crop(c,orn,cut[id],-w/2,-h/2,w,h)
 else{
 const count=id===9?7:9,r=w/(count*2)
 for(let i=0;i<count;i++){
 const a=i/(count-1),x=(a-.5)*(w-r*2),y=Math.sin(a*Math.PI)*w*.12
 const grad=c.createRadialGradient(x-r*.35,y-r*.4,0,x,y,r)
 grad.addColorStop(0,'white');grad.addColorStop(.7,'#ffece6');grad.addColorStop(1,'#b67987')
 c.fillStyle=grad;c.strokeStyle='#e3a96e';c.lineWidth=r*.12
 c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke()
 if(id===10){c.strokeStyle='#fffbe9';c.lineWidth=r*.35;c.beginPath();c.arc(x,y,r*1.55,0,Math.PI);c.stroke()}
 }
 }
 c.restore()
}
function rgb(v){return [1,3,5].map(i=>parseInt(v.slice(i,i+2),16))}
function dye(c,fn){
 const map=c.getImageData(0,0,c.canvas.width,c.canvas.height),d=map.data
 for(let i=0;i<d.length;i+=4){
 if(!d[i+3])continue
 const x=i/4%c.canvas.width,y=Math.floor(i/4/c.canvas.width)
 const tint=fn(x,y,d[i],d[i+1],d[i+2])
 if(!tint)continue
 const l=(d[i]*.3+d[i+1]*.55+d[i+2]*.15)/255
 for(let j=0;j<3;j++)d[i+j]=d[i+j]*.12+.88*(l<.78?tint[j]*l/.78:tint[j]+(255-tint[j])*(l-.78)/.22)
 }
 c.putImageData(map,0,0)
}
const origins=[371,949,1515],edges=[0,638,1171,1774]
function body(a){
 const tag=[a.skirt,a.hair,a.tint,a.fabric,a.trim].join()
 if(topKey===tag)return
 topKey=tag
 const c=upper.getContext('2d',{willReadFrequently:true}),i=a.hair
 c.clearRect(0,0,630,887)
 crop(c,tops,[edges[i],0,edges[i+1]-edges[i],887],edges[i]-origins[i]+375,0,edges[i+1]-edges[i],887)
 const h=a.tint&&rgb(locks[a.tint]),b=a.fabric?rgb(cloth[a.fabric]):tones[a.skirt]&&rgb(tones[a.skirt]),s=a.trim&&rgb(cloth[a.trim])
 if(h||b||s)dye(c,(x,y,r,g,v)=>{
 const face=y>113&&y<360&&x>276&&x<460&&((x-372)/99)**2+((y-237)/124)**2<1.06
 const neck=y>=303&&y<409&&x>294&&x<414
 const arm=y>591&&((x<227&&x>117)||(x>476&&x<565)||y>704&&y<853&&Math.abs(y-(x<370?754+(x-150)*.33:792))<58)
 if(face||neck||arm&&r>v&&r-g>12)return
 const fabric=y>350&&v>g+5&&v>r-12&&x>94&&x<600
 if(fabric)return (x<270||x>482)&&y<644?s:b
 if(y>425&&x>263&&x<485&&i!==1)return
 if(y>645&&x>235&&x<505&&i!==1)return
 return h
 })
}
const skirtRects=[[0,0,803,724],[804,0,657,724],[1463,0,709,724]]
function skirt(a){
 const tag=[a.skirt,a.fabric,a.pattern].join()
 if(tag===bottomKey)return
 bottomKey=tag
 const c=lower.getContext('2d',{willReadFrequently:true})
 c.clearRect(0,0,820,724);fabric(c,a.skirt,0,0,820,724)
 if(a.fabric){const t=rgb(cloth[a.fabric]);dye(c,(x,y,r,g,b)=>a.skirt>=3||b>g-3?t:null)}
 if(!a.pattern)return
 c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=.88
 for(let j=0;j<7;j++)for(let i=0;i<8;i++){
 const x=42+103*i+j%2*46,y=100+87*j
 if(a.pattern===1)jewel(c,9,x,y,83)
 if(a.pattern===2)jewel(c,4,x,y,51)
 if(a.pattern===3)jewel(c,8,x,y,51,58)
 }
 c.restore()
}
// Facial landmarks in the 630 × 887 source layer. Each hairstyle has a small horizontal offset.
const lips=new Path2D('M371.6 302.4 C381 305 392 299.3 401 294.6 Q403 293.2 407 293.5 Q410 293.6 414 291.3 Q416 289.9 421 291 Q425 292 430 287.8 C426 292 427 297 422 303.5 C417 311 409 313 401 312.7 Q391 312 371.6 302.4Z')
const shadow=new Path2D('M308 243 Q321 211 345 223 Q358 228 364 239 Q341 215 308 243 M409 226 Q413 200 443 203 L451 209 Q418 200 409 226')
const cheeks=new Path2D()
cheeks.ellipse(339,269,29,17,-.22,0,Math.PI*2)
cheeks.moveTo(450.69,247.47)
cheeks.ellipse(441,245,10,15,.25,0,Math.PI*2)
function facePaint(c,a){
 if(!a.art.length)return
 const m=mask.getContext('2d',{willReadFrequently:true});m.clearRect(0,0,600,450)
 m.save();m.scale(3,3);m.translate(-270,-180)
 for(const [kind,col,pts] of a.art){
 m.save();m.fillStyle=m.strokeStyle=rouge[col]
 if(kind===6){
 const [x,y]=pts[0];m.translate(x,y);m.fillStyle='#ffd662';m.strokeStyle='#935324';m.lineWidth=.65
 const star=new Path2D('M0 -12L3 -4L12 -3L5 2L7 10L0 6L-7 10L-5 2L-12 -3L-3 -4Z')
 m.fill(star);m.stroke(star);m.restore();continue
 }
 if(kind===5)m.globalCompositeOperation='destination-out'
 if(kind<=2){
 const dx=[0,-1,3][a.hair]||0
 m.translate(dx,0);m.clip([lips,cheeks,shadow][kind]);m.translate(-dx,0)
 }
 if(kind===1){
 const centers=[]
 for(const [x,y] of pts){
  if(centers.some(([a,b])=>Math.hypot(a-x,b-y)<7))continue
  centers.push([x,y])
  const blush=m.createRadialGradient(x,y,0,x,y,22)
  blush.addColorStop(0,rouge[col]+'45');blush.addColorStop(1,rouge[col]+'00')
  m.fillStyle=blush;m.fillRect(x-22,y-22,44,44)
 }
 m.restore();continue
 }
 if(kind===3||kind===4){jewel(m,kind===3?4:8,...pts[0],29);m.restore();continue}
 m.lineWidth=[14,29,16,0,0,28][kind];m.lineCap=m.lineJoin='round'
 m.globalAlpha=[.75,.21,.30,1,1,1][kind]

 m.beginPath();m.moveTo(...pts[0]);for(const [x,y] of pts)m.lineTo(x+.05,y);m.stroke()
 if(kind===2){m.fillStyle='white';for(let j=0;j<pts.length;j+=3)m.fillRect(pts[j][0],pts[j][1],1.3,1.3)}
 m.restore()
 }
 m.restore()
 // Limit opacity even on repeated strokes so the smile line and natural shine stay visible.
 const soften=a.art.some(([kind])=>kind===1)&&!a.art.some(([kind])=>kind===3||kind===4)
 const layer=m.getImageData(0,0,600,450)
 for(let i=3;i<layer.data.length;i+=4){
 const y=Math.floor(i/7200)+180
 const limit=y>=286?139:y<244?172:195
 if(layer.data[i]>limit)layer.data[i]=limit
 if(layer.data[i]&&y>=225&&y<=286&&soften){
 const x=(i%2400)/12-([0,-1,3][a.hair]||0)+270
 const left=x<385
 const u=x-(left?339:441),v=y-(left?269:245),theta=left?-.22:.25
 const d=Math.hypot((u*Math.cos(theta)+v*Math.sin(theta))/(left?29:10),(v*Math.cos(theta)-u*Math.sin(theta))/(left?17:15))
 if((left&&y>248)||(!left&&y>227))layer.data[i]*=Math.max(0,1-d*d)*.66
 }
 }
 m.putImageData(layer,0,0)
 c.drawImage(mask,270,180,200,150)
}
// Full-body waist stays aligned with the original portrait; close-up coordinates never change.
// Original portrait coordinates are retained in the wardrobe and in close-ups.
const floorTop=105, portraitScale=.90
const joints=[704,943,1293,1670,1824],extended=[704,957,1420,1948,2104]
function fitLower(c,i,w){
 // Split the added length across the thigh and calf. Shoes keep their own proportions.
 for(let k=0;k<4;k++){
 const from=(joints[k]-704)/1120*724, to=(joints[k+1]-704)/1120*724
 c.drawImage(lower,0,from,820,to-from,-w/2,extended[k],w,extended[k+1]-extended[k]+.5)
 }
}
function surprise(c,i){
 // Stockings and slippers from the pleated skirt, underneath each comedy costume.
 c.fillStyle='#f9e6d8'
 for(const side of [-1,1])c.fillRect(side*55-51,1060,102,407)
 c.drawImage(fabrics[5],4,956,622,292,-514,1444,1028,650)
 const top=[603,617,539,643,636,630][i-27]
 const width=[1000,990,1070,1060,990,1010][i-27]
 c.drawImage(lower,-width/2,top,width,[998,961,1040,970,979,981][i-27])
}
function mapped(y,inverse=false){
 const src=inverse?extended:joints,dst=inverse?joints:extended
 if(y<704)return y
 const i=Math.min(3,src.filter(n=>n<=y).length-1)
 return dst[i]+(y-src[i])*(dst[i+1]-dst[i])/(src[i+1]-src[i])
}

function detail(c,a){
 if(a.skirt===23){
  c.save()
  const blue=c.createLinearGradient(300,550,458,610)
  blue.addColorStop(0,'#7b8bbe');blue.addColorStop(.52,'#b7cce5');blue.addColorStop(1,'#819ac7')
  const seam=new Path2D('M261 433 Q277 428 286 432 L332 558 L428 558 L454 440 Q466 438 476 445 L451 572 L447 740 Q374 723 338 768 L301 753 L310 565Z')
  c.fillStyle=a.fabric?cloth[a.fabric]:blue;c.fill(seam);c.strokeStyle='#53688e';c.lineWidth=4;c.stroke(seam)
  c.strokeStyle='#ffebc2';c.lineWidth=3;c.setLineDash([5,3]);c.stroke(seam)
  c.stroke(new Path2D('M333 596H419V658Q374 686 333 658Z'))
  jewel(c,4,377,628,81);jewel(c,5,323,563,22);jewel(c,5,438,563,22)
  c.restore()
 }else if(a.skirt===24){jewel(c,9,378,481,130);jewel(c,5,378,497,44)}
 else if(a.skirt===25)jewel(c,3,380,500,174,132)
 else if(a.skirt===26){jewel(c,3,378,471,95,68);for(let y=532;y<=675;y+=64)jewel(c,4,396,y,36)}
}
// Keep old pin positions relative to hemlines, and convert pointer input back to saved coordinates.
function pinY(y,inverse=false,style=look.skirt){
 if(style>=23)return mapped(y,inverse)
 if(y<=880)return y
 const factor=1.39
 return 880+(y-880)*(inverse?1/factor:factor)
}
function render(canvas,a,view=0,backdrop=-1){
 const c=canvas.getContext('2d')
 c.save();c.scale(canvas.width/1320,canvas.height/2080)
 if(backdrop>=0)scenery(c,backdrop,1320,2080)
 else crop(c,halls,[a.hall*512+5,2,502,1020],0,0,1320,2080)
 c.translate(660,view?190:floorTop)
 if(!view)c.scale(portraitScale,portraitScale)
 if(view){c.translate(0,840);const f=view===1?2.13:4.9;c.scale(f,f);c.translate(0,view===1?-352:-206)}
 c.fillStyle='#60366344';c.beginPath();c.ellipse(0,a.skirt>=23?2072:2015,a.skirt>=23?235:525,a.skirt>=23?31:56,0,0,7);c.fill()
 skirt(a);body(a)
 const w=[1220,950,1140,1240,1220,1250,1210,1060,1200,1150,1180,1190,1260,1160,1230,1190,1030,1180,1220,1170,1050,1130,940,1040,1050,1020,1020][a.skirt]
 if(a.skirt>=27)surprise(c,a.skirt)
 else if(a.skirt>=23)fitLower(c,a.skirt,w)
 else c.drawImage(lower,a.skirt===22?-304:-w/2,690,w,1370)
 c.translate(-375,0);c.drawImage(upper,0,0)
 if(a.sleeve){
 const bell=a.sleeve===1,tag=a.sleeve+'/'+a.trim
 if(cuffKey!==tag){
  const ctx=cuff.getContext('2d',{willReadFrequently:true})
  ctx.clearRect(0,0,420,472);crop(ctx,orn,cut[bell?6:7],0,0,420,472)
  if(a.trim){const shade=rgb(cloth[a.trim]);dye(ctx,(x,y,r,g,b)=>b>g?shade:null)}
  cuffKey=tag
 }
 for(const side of [-1,1]){
 c.save();c.translate(side<0?187:540,bell?607:526);c.scale(-side,1);c.rotate(.15)
 if(bell)c.drawImage(cuff,-112,-135,204,310)
 else c.drawImage(cuff,-110,-107,220,214)
 c.restore()
 }
 }
 facePaint(c,a)
 if(a.crown){c.save();c.translate(319,a.crown===3?96:55);c.rotate(-.12);jewel(c,a.crown-1,0,0,[0,244,303,390][a.crown],[0,193,159,284][a.crown]);c.restore()}
 if(a.skirt>=23)detail(c,a)
 else if(a.skirt>=3){
  const [id,size,y]=[[4,86,737],[8,105,740],[5,82,714],[5,69,724],[9,167,711],[5,78,720],[3,112,704],[9,156,715],[3,110,714],[5,69,720],[8,92,719],[5,66,731],[4,74,733],[5,64,737],[9,127,711],[3,110,711],[8,74,719],[3,101,728],[4,79,727],[5,68,722]][a.skirt-3]
  jewel(c,id,405,y-12,size,size*.78)
 }
 for(const [id,x,y,size] of a.pins)jewel(c,id,x,pinY(y,false,a.skirt),size,id===5?size*1.3:size)
 c.restore()
}
// Separate transient layer. No pose or playback state is written into saved clothes.
const sparks=make(990,1560),ctx=sparks.getContext('2d')
sparks.id='pranks';sparks.setAttribute('aria-hidden','true');$('mirror').append(sparks)
let motion=0
function stopPrank(){
 cancelAnimationFrame(motion);motion=0;ctx.clearRect(0,0,sparks.width,sparks.height)
}
function prank(i){
 stopPrank()
 if(i<27||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const start=performance.now(),kind=i-27
 function run(now){
 if(document.hidden||$('studio').hidden||(sceneNo<0&&look.skirt!==i)||now-start>=2300){stopPrank();return}
 const t=(now-start)/2300
 ctx.clearRect(0,0,990,1560);ctx.save();ctx.scale(.75,.75);ctx.translate(660,floorTop);ctx.scale(portraitScale,portraitScale)
 ctx.globalAlpha=Math.min(1,t*12,(1-t)*7)
 ctx.lineCap='round'
 function ellipse(x,y,w,h,color){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fill()}
 function prop(x,y,angle,size,symbol){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.font=size+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(symbol,0,0);ctx.restore()
 }
 if(kind===0){
 const y=970-270*Math.abs(Math.sin(t*Math.PI*3))
 ctx.save();ctx.translate(370*Math.sin(t*Math.PI*2),y);ctx.rotate(t*Math.PI*4)
 for(let j=0;j<6;j++)ellipse(Math.cos(j)*54,Math.sin(j)*30,58,44,'#fff9e7')
 ellipse(0,0,46,41,'#ffa200');ellipse(-14,-17,15,7,'#fff8af')
 ctx.restore()
 }else if(kind===1){
 const y=930-330*Math.sin(Math.PI*t)
 for(let k=0;k<5;k++){
 ctx.beginPath();for(let j=0;j<=50;j++)ctx.lineTo(-440+k*16+Math.sin(j*.35+t*22+k)*13,y+(1040-y)*j/50)
 ctx.strokeStyle=k%2?'#ffcd45':'#ffed8a';ctx.lineWidth=11;ctx.stroke()
 }
 for(let j=0;j<2;j++){ctx.beginPath();ctx.moveTo(-335,y+j*22);ctx.lineTo(-604,y-70+j*31);ctx.strokeStyle='#963c18';ctx.lineWidth=14;ctx.stroke()}
 }else if(kind===2){
 for(let j=0;j<4;j++)prop(-740+1520*t-j*160,1440+44*Math.sin(t*22+j),.16*Math.cos(t*22+j),126-j*9,'🐥')
 }else if(kind===3){
 for(const side of [-1,1]){
 ctx.save();ctx.scale(side,1);ctx.beginPath();ctx.moveTo(360,1270)
 const tip=972+142*Math.cos(t*14),reach=432+64*Math.sin(t*14)
 ctx.bezierCurveTo(676,1520,642,tip-260,reach,tip)
 ctx.strokeStyle='#703788';ctx.lineWidth=79;ctx.stroke();const sheen=ctx.createLinearGradient(425,0,579,0)
 sheen.addColorStop(0,'#dc83de');sheen.addColorStop(.68,'#aa4ecb');sheen.addColorStop(1,'#80339c')
 ctx.strokeStyle=sheen;ctx.lineWidth=65;ctx.stroke()
 for(let j=0;j<6;j++){let p=j/6,q=1-p;ellipse(360*q**3+2028*q*q*p+1926*q*p*p+reach*p**3,1270*q**3+4560*q*q*p+3*(tip-260)*q*p*p+tip*p**3,17,13,'#ffc0cf')}
 ctx.restore()
 }
 }else if(kind===4){
 for(let j=0;j<12;j++){
 const u=(t*1.65+j*.37)%1,x=(j%2?1:-1)*(190+430*u),y=965-4*u*(1-u)*(400+j*20)+300*u
 ctx.save();ctx.translate(x,y);ctx.rotate(j+t*14);ellipse(0,0,42,35,'#ffa13b')
 for(let n=0;n<5;n++)ellipse(Math.sin(n*1.3)*25,Math.cos(n*1.3)*20,20,23,'#fff3bd')
 ctx.restore()
 }
 }else{
 for(let j=0;j<5;j++)prop((j%2?-1:1)*(401+j*36),820+450*((j+t*7)%5)/5-312*Math.abs(Math.sin(t*10+j)),t*9+j,110,j%2?'🧈':'🍓')
 }
 ctx.restore();motion=requestAnimationFrame(run)
 }
 motion=requestAnimationFrame(run)
}
$('mirror').addEventListener('click',()=>{if(!troupe.hidden){if(sceneNo>=0&&!frozen)prank(bill[chosen].skirt);return}if((tab===0||tab===4||!director.hidden)&&!zoom)prank(look.skirt)})
$('sHome').addEventListener('click',stopPrank)
document.addEventListener('visibilitychange',stopPrank)
function paint(){
 if(!ready)return
 render(screen,look,zoom)
 if(!zoom&&(tab===0||tab===4))prank(look.skirt)
 else stopPrank()
}
function before(){
 if(history.length>24)history.shift()
 history.push(copy(look));$('sUndo').disabled=false
}
function btn(parent,label,fn,selected=false,icon){
 const b=document.createElement('button')
 if(icon){const cv=make(140,108);icon(cv.getContext('2d'));b.append(cv)}
 b.append(label);b.classList.toggle('chosen',selected);b.onclick=fn;parent.append(b);return b
}
function line(label=''){
 const r=document.createElement('div');box.append(r)
 if(label){const t=document.createElement('span');t.className='tag';t.textContent=label;r.append(t)}
 return r
}
function choose(key,arr,label='',icon){
 const r=line(label)
 arr.forEach((v,i)=>btn(r,v,()=>{before();look[key]=i;refresh()},look[key]===i,icon?c=>icon(c,i):null))
}
function colors(key,arr,title){
 const row=line(title);row.className='swatch'
 arr.forEach((v,i)=>btn(row,'',()=>{if(key){before();look[key]=i}else color=i;refresh()},(key?look[key]:color)===i,c=>{
 c.fillStyle=v;c.strokeStyle='#edccab';c.lineWidth=4;c.beginPath();c.arc(70,54,48,0,7);c.fill();c.stroke()
 }).setAttribute('aria-label',title+(i+1)))
}
function collection(){
 const modes=$('galaTabs')
 modes.hidden=tab!==0
 Array.from(modes.children).forEach((b,i)=>b.classList.toggle('chosen',panel===i))
 if(tab!==0)return
 if(panel===2){
 colors('fabric',[tones[look.skirt]||cloth[0],...cloth.slice(1)],'원단')
 choose('sleeve',['진주','레이스','꽃잎'],'소매',(c,i)=>i?jewel(c,i===1?6:7,70,54,106):crop(c,tops,[98,409,192,238],22,0,96,108))
 colors('trim',cloth,'소매')
 choose('pattern',['기본','진주','장미','나비'],'무늬',(c,i)=>{if(i)jewel(c,[0,9,4,8][i],70,53,100);else fabric(c,look.skirt,8,0,124,108)})
 return
 }
 const row=line();row.className='gowns'
 for(const i of [27,28,29,30,31,32,23,24,25,26,15,16,17,18,19,20,21,22,3,4,5,6,7,8,9,10,11,12,13,14,0,1,2]){
 const b=btn(row,names[i],()=>{
  before()
  window.garden?.act('dress',i);if(panel)look.skirt=i
  else look={...outfit(i),art:look.art,tint:look.tint}
  for(const card of row.children)card.classList.toggle('chosen',card===b)
  note.textContent=i>=27?names[i]+' ✦ 공주님을 톡 눌러 봐요!':names[i]+' ✦ '+(panel?'하의만 바꿨어요':'코디 완성')
  paint()
 },look.skirt===i,c=>fabric(c,i,7,0,126,108))
 b.dataset.gown=i
 }
 note.textContent=panel?'머리와 장식은 그대로, 하의만 갈아입어요.':'33벌 · 웃긴 옷을 입고 공주님을 톡 눌러 봐요'
}
;['한 번에 입기','하의만','색 · 소매 · 무늬'].forEach((v,i)=>btn($('galaTabs'),v,()=>{panel=i;box.scrollTop=0;refresh()}))
function refresh(){
 gesture=null;box.replaceChildren();note.textContent='';$('sUndo').disabled=!history.length
 $('magnify').hidden=tab===4||tab===5
 $('glow').classList.toggle('show',tab===4)
 Array.from($('rack').children).forEach((b,i)=>b.classList.toggle('chosen',i===tab))
 if(!ready){note.textContent='옷장을 열고 있어요…';return}
 paint()
 collection()
 if(tab===1){
 const ids=[3,4,5,9,10,8],names=['리본','장미','보석','진주','레이스','나비']
 for(let j=0;j<2;j++){const row=line();ids.slice(j*3,j*3+3).forEach((id,i)=>btn(row,names[j*3+i],()=>{pin=j*3+i;refresh()},pin===j*3+i,c=>jewel(c,id,70,53,104)))}
 const row=line('크기');['●','⬤','🔮','🗑️'].forEach((x,i)=>btn(row,x,()=>{scale=i;refresh()},i===scale))
 btn(line(),'↔ 좌우 맞추기',()=>{
  if(!look.pins.length){note.textContent='먼저 장식을 하나 붙여 주세요.';return}
  const [id,x,y,z]=look.pins.at(-1)
  before();const offset=Math.max(z*.57,Math.abs(x-375))
  look.pins.pop()
  for(const side of [-1,1]){
   const item=[id,375+side*offset,y,z];align(item);look.pins.push(item)
  }
  paint()
 })
 note.textContent=scale===3?'지울 장식을 눌러요.':'그림을 눌러 붙이고 손으로 끌어 옮겨요.'
 }
 if(tab===2){
 const row=line()
 ;['💋 입술','🌸 볼','✨ 눈'].forEach((v,i)=>btn(row,v,()=>{brush=i;refresh()},i===brush))
 colors('',rouge,'색')
 const r=line()
 ;['꽃','나비','지우개'].forEach((v,i)=>btn(r,i===2?'🧽 '+v:v,()=>{brush=i+3;refresh()},brush===i+3,i===2?null:c=>jewel(c,i===0?4:8,70,53,97)))
 btn(line(),'↺ 화장만 지우기',()=>{before();look.art=[];refresh()})
 note.textContent=['입술을 따라 그어 봐요.','두 볼에 살살 칠해요.','속눈썹 위를 따라 반짝이게 칠해요.','볼을 톡 찍어요.','볼을 톡 찍어요.','지우고 싶은 곳을 문질러요.'][brush]
 }
 if(tab===3){
 choose('hair',['웨이브','땋은 머리','반묶음'],'',(c,i)=>crop(c,tops,[edges[i],0,edges[i+1]-edges[i],887],23,0,94,108))
 colors('tint',locks,'머리')
 choose('crown',['벗기','왕관','티아라','꽃핀'],'',(c,i)=>{if(i)jewel(c,i-1,70,55,129,i===2?75:105)})
 }
 if(tab===4){
 choose('hall',['무도회장','꽃밭','얼음 궁전'],'',(c,i)=>crop(c,halls,[i*512+4,110,504,760],0,0,140,108))
 btn(line(),'🎭 새 무대 · 연속 공연',beginShow).id='bookShow'
 btn(line(),'✨ 크게 보기',()=>{document.body.classList.add('parading');$('magnify').hidden=false;$('magnify').textContent='↩'})
 }
 if(tab===5){
 const row=line();row.className='looks'
 looks.forEach((a,i)=>{
 const cell=document.createElement('div');row.append(cell)
 const b=btn(cell,'',()=>{editing=i;look=copy(a);history=[];select(0)},i===editing)
 const cv=make(220,347);render(cv,a);b.append(cv);b.setAttribute('aria-label','작품 '+(i+1))
 btn(cell,'삭제',()=>{remove=i;$('sDelete').showModal()})
 })
 note.textContent=looks.length?'그림을 눌러 다시 꾸며요.':'💾 저장을 누르면 이 기기에 남아요.'
 }
 if(editing>=0&&tab===5)btn(line(),'💾 이 작품에 덮어쓰기',()=>save(editing))
}
function select(i){
 box.scrollTop=0;panel=0;tab=i;zoom=i===2?2:i===3?1:0;refresh()
}
;['👗 옷','🎀 장식','💄 화장','👑 머리','🏰 쇼','🧳 옷장'].forEach((v,i)=>{
 const [symbol,title]=v.split(' '),b=btn($('rack'),title,()=>select(i))
 const span=document.createElement('span');span.textContent=symbol;b.prepend(span)
})
function put(list){
 try{localStorage.setItem(key,JSON.stringify(list));looks=list;return true}
 catch{note.textContent='이 기기에 저장할 수 없어요. 저장 공간과 Safari 설정을 확인해 주세요.';return false}
}
function save(index){
 if(!ready)return
 const list=[...looks]
 if(index<0){if(list.length>=18){note.textContent='옷장이 찼어요. 한 벌을 지워 주세요.';return}list.unshift(copy(look))}
 else list[index]=copy(look)
 if(put(list)){editing=index<0?0:index;refresh();note.textContent='💗 이 기기 옷장에 저장했어요.'}
}
$('sSave').onclick=()=>save(-1)
$('sCancel').onclick=()=>$('sDelete').close()
$('sYes').onclick=()=>{
 $('sDelete').close()
 if(put(looks.filter((_,i)=>i!==remove))){editing=-1;refresh()}
}
$('sUndo').onclick=()=>{if(history.length){look=history.pop();refresh()}}
$('magnify').onclick=()=>{
 if(document.body.classList.contains('parading')){
 document.body.classList.remove('parading');$('magnify').textContent='🔍';$('magnify').hidden=true
 }else{zoom=zoom?0:tab===2?2:1;paint()}
}
function coord(e){
 const b=screen.getBoundingClientRect(),x=(e.clientX-b.left)*1320/b.width-660,y=(e.clientY-b.top)*2080/b.height-(zoom?190:floorTop),f=zoom===1?2.13:4.9
 return [Math.round(375+(zoom?x/f:x/portraitScale)),Math.round(pinY(zoom?(y-840)/f+(zoom===1?352:206):y/portraitScale,true))]
}
function align(item){
 const r=item[3]/2
 if(Math.abs(item[1]-375)<24)item[1]=375
 if(Math.abs(item[1]-375)<114+r&&item[2]>115-r&&item[2]<366+r)item[2]=366+r
}
screen.onpointerdown=e=>{
 if(!ready||gesture||![1,2].includes(tab))return
 e.preventDefault();screen.setPointerCapture(e.pointerId)
 const [x,y]=coord(e)
 if(tab===1){
 const idx=look.pins.findLastIndex(([,a,b,z])=>Math.hypot(x-a,y-b)<Math.max(43,z*.48))
 if(idx<0&&scale===3)return
 before()
 if(idx>=0&&scale===3){look.pins.splice(idx,1);paint();return}
 const item=idx>=0?look.pins.splice(idx,1)[0]:[[3,4,5,9,10,8][pin],x,y,[95,164,245][scale]]
 align(item);look.pins.push(item);gesture={id:e.pointerId,item,dx:item[1]-x,dy:item[2]-y}
 }else{
 if(x<270||x>470||y<180||y>330)return
 window.garden?.act('make',brush);before();const path=[[x,y]];look.art.push([brush,color,path]);gesture={id:e.pointerId,path}
 }
 paint()
}
screen.onpointermove=e=>{
 if(!gesture||gesture.id!==e.pointerId)return
 const [x,y]=coord(e)
 if(gesture.item){gesture.item[1]=Math.min(980,Math.max(-230,x+gesture.dx));gesture.item[2]=Math.min(1800,Math.max(-100,y+gesture.dy));align(gesture.item)}
 else if(brush!==3&&brush!==4&&x>=270&&x<=470&&y>=180&&y<=330)gesture.path.push([x,y])
 paint()
}
screen.onlostpointercapture=screen.onpointerup=screen.onpointercancel=e=>{if(gesture?.id===e.pointerId)gesture=null}
$('sHome').onclick=()=>{gesture=null;$('studio').hidden=true;document.body.classList.remove('styling');window.scrollTo(0,0)}
$('silk').onclick=async()=>{
 halt(true);document.body.classList.add('styling');$('studio').hidden=false;window.scrollTo(0,0)
 select(0)
 if(!loaded){
 try{const data=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(data))looks=data.filter(a=>a&&Array.isArray(a.art)&&Array.isArray(a.pins)).slice(0,18)}catch{}
 loaded=true
 }
 if(!ready){
 try{await Promise.all(assets.map(im=>im.decode()));ready=true;refresh();window.garden?.ready()}
 catch{note.textContent='그림을 불러오지 못했어요. 새로고침해 주세요.'}
 }
}
// A fitting is a copy. Only an explicit save during editing adds a new wardrobe entry.
const director=$('director'),fx=$('stagefx'),guests=['토끼','문어','아기 용','고슴도치']
const invites=[
 ['☁️','구름 잠옷 무도회',2,12,'🌙','잠든 달을 깨워요','Wake up, moon!','구름 침대가 둥실 떠올랐어요','Sweet dreams!'],
 ['🌷','꽃비 오는 결혼식',1,3,'🌸','꽃길을 열어요','Here come the flowers!','꽃다발이 하늘에서 내려왔어요','Catch the bouquet!'],
 ['🐚','바닷속 음악회',0,7,'🫧','바다가 노래해요','Sing with me!','진주가 방울방울 노래했어요','What a song!']
]
const calls=[['💫','별똥별아, 날아라','Stars, fly!','🌟','별길을 따라 달려요','Follow the stars!'],['🦋','나비야, 춤추자','Dance with me!','🦋','나비들이 손님과 춤춰요','Butterfly dance!'],['🌈','무지개 다리를 놓자','Make a rainbow!','🌈','무지개가 무대로 이어졌어요','Over the rainbow!']]
const replies=[['🥁','내가 북을 칠게','Drum roll!','🎵','신나는 행진','Let’s march!'],['🎁','선물을 열어 봐','Open my gift!','🎉','깜짝 선물 잔치','Surprise!'],['🚀','같이 날아가자','Let’s fly!','🎈','풍선 여행','Up we go!']]
let backup,guest=-1,lastGuest=-1,invite=0,call=0,reply=0,quiet=false,sayAgain,serial=0,spoken
function stopCast(){
 serial++
 if(spoken){spoken.onend=null;spoken=null}
 try{s?.cancel()}catch{}
}
function narrate(ko,en){
 stopCast()
 sayAgain=()=>narrate(ko,en)
 if(quiet||!s||document.hidden)return
 const token=serial
 function read(text,lang,done){
 if(!text||token!==serial)return
 const voice=s.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(lang))
 if(!voice){done?.();return}
 spoken=new SpeechSynthesisUtterance(text)
 spoken.voice=voice;spoken.lang=voice.lang;spoken.rate=.94
 spoken.onend=()=>{if(token===serial)done?.()}
 try{s.speak(spoken)}catch{}
 }
 read(ko,'ko',()=>read(en,'en'))
}
function leave(){
 if(!backup)return
 stopCast();fx.replaceChildren();fx.className=''
 ;({look,history,editing}=backup)
 backup=null;director.hidden=true;$('studio').classList.remove('directing','tailor')
 $('direct').textContent='🎭 손님 맞이';select(0)
}
function showPanel(title,guide,en,back){
 $('studio').classList.add('directing');$('studio').classList.remove('tailor')
 director.hidden=false;director.replaceChildren();fx.replaceChildren();fx.className=''
 const bar=document.createElement('nav');director.append(bar)
 btn(bar,'👗 의상실',leave)
 if(back)btn(bar,'↶ 뒤로',back)
 btn(bar,'🔁 듣기',()=>sayAgain())
 const mute=btn(bar,quiet?'🔇':'🔊',()=>{quiet=!quiet;mute.textContent=quiet?'🔇':'🔊';if(quiet)stopCast();else sayAgain()})
 mute.setAttribute('aria-label','소리')
 const h=document.createElement('h2'),p=document.createElement('p'),tiles=document.createElement('div')
 h.textContent=title;p.textContent=guide;tiles.className='tickets'
 director.append(h,p,tiles);director.scrollTop=0
 if(en){const phrase=document.createElement('strong');phrase.textContent=en;director.insertBefore(phrase,tiles)}
 narrate(guide,en)
 render(screen,look);stopPrank()
 return tiles
}
function friend(i){
 const icon=document.createElement('span');icon.className='friend f'+i;return icon
}
function tile(list,icon,text,fn){
 const button=btn(list,text,fn),label=document.createElement('span')
 if(typeof icon==='number')button.prepend(friend(icon))
 else{label.textContent=icon;button.prepend(label)}
 return button
}
window.resetCasting=()=>casting();function casting(fresh=false){
 const list=showPanel('달빛 의상실','누구를 무대에 초대할까? 동물 친구를 골라 줘.')
 guests.forEach((name,i)=>{
 if(fresh===true&&lastGuest===i)return
 tile(list,i,name,()=>{window.garden?.act('guest',i);lastGuest=guest=i;invitations()})
 })
}
function invitations(){
 const list=showPanel(guests[guest]+'의 초대장','구름 무도회, 꽃비 결혼식, 바닷속 음악회 중에 골라 줘.',null,()=>casting())
 fx.append(friend(guest))
 invites.forEach(([icon,title],i)=>tile(list,icon,title,()=>{invite=i;order()}))
}
function setStage(){
 render(screen,{...look,hall:invites[invite][2]});prank(look.skirt)
 fx.className='venue v'+invite
 fx.append(friend(guest))
 const floor=document.createElement('div');floor.className='floor';fx.append(floor)
}
function order(){
 const a=invites[invite]
 const design=[[10,9,5],[12,3,7],[6,11,13],[4,3,8]][guest][invite]
 const list=showPanel(a[0]+' '+a[1],guests[guest]+(guest===2?'이 ':'가 ')+names[design]+' 옷을 주문했어. 그대로 입어도, 바꿔도 좋아!',null,invitations)
 setStage()
 const b=btn(list,names[design]+' 입기',()=>{
 const o=outfit(design)
 look={...look,skirt:o.skirt,sleeve:o.sleeve,trim:o.trim,pattern:0,fabric:0};script()
 })
 const cv=make(165,260);render(cv,outfit(design));b.prepend(cv)
 tile(list,'💖','지금 옷 그대로',script)
 tile(list,'🧵','직접 꾸미기',()=>{
 stopCast();director.hidden=true;fx.replaceChildren();fx.className=''
 $('studio').classList.remove('directing');$('studio').classList.add('tailor')
 $('direct').textContent='🎭 무대로';select(0);note.textContent='원본은 그대로예요. 새로 저장하려면 💾 저장!'
 })
 tile(list,'💌','주문 바꾸기',invitations)
}
function script(){
 const list=showPanel('👑 공주님의 대사','별을 날릴까, 나비랑 춤출까, 무지개를 만들까?',null,order)
 setStage()
 calls.forEach(([icon,text],i)=>tile(list,icon,text,()=>{call=i;response()}))
}
function response(){
 const list=showPanel(guests[guest]+'의 대사',guests[guest]+(guest===2?'은':'는')+' 북을 칠까, 선물을 줄까, 하늘을 날까?',null,script)
 setStage()
 replies.forEach(([icon,text],i)=>tile(list,icon,text,()=>{reply=i;perform(0)}))
}
function shower(symbol,cls){
 const group=document.createElement('div');group.className='shower '+cls
 for(let i=0;i<10;i++){const piece=document.createElement('i');piece.textContent=symbol;group.append(piece)}
 fx.append(group)
}
function perform(step){
 const a=invites[invite],b=calls[call],r=replies[reply]
 const lines=[
 ['👑 '+a[1],a[5]+'! '+b[1]+'!',b[2]],
 [guests[guest]+'의 답장',b[4]+'. '+r[1]+'!',r[2]],
 [a[0]+' '+r[4],a[7]+'. '+guests[guest]+(guest===2?'과':'와')+' 함께하는 '+r[4]+'!',r[5]]
 ]
 const list=showPanel(...lines[step],()=>step?perform(step-1):response())
 setStage();fx.classList.add('playing','magic'+call)
 shower(a[4],'air')
 shower(b[3],'spell')
 if(step){
 fx.classList.add('act'+reply)
 const prop=document.createElement('b');prop.textContent=step===1?r[0]:r[3];fx.append(prop)
 if(step===2)shower(r[3],'finale')
 }
 if(step===0)tile(list,guest,guests[guest]+'의 답장 ▶',()=>perform(1))
 if(step===1)tile(list,r[3],'피날레 ▶',()=>perform(2))
 if(step===2){
 tile(list,'🎭','다른 대사로',script)
 tile(list,'🐾','새 손님',()=>casting(true))
 tile(list,'🧵','다시 꾸미기',order)
 }
}
$('direct').onclick=()=>{
 if(!ready){note.textContent='의상을 준비 중이에요. 잠시 후 다시 눌러 주세요.';return}
 if(backup){script();return}
 backup={look,history,editing};look=copy(look);history=[];editing=-1;gesture=null;casting()
}
$('sHome').addEventListener('click',leave)
document.addEventListener('visibilitychange',()=>{if(document.hidden&&backup)stopCast()})
// A performance owns copies and never writes back to the dressing room.
const venues=[
 ['구름 런웨이','☁️','구름 문이 열려요','토끼가 두둥실 떠올라요','무지개 비행','🌈',0],
 ['바다 음악회','🫧','조개 무대가 열려요','문어가 노래해요','산호 합주','🎶',1],
 ['사탕 축제','🍭','사탕 나라에 어서 와요','고슴도치가 사탕을 나눠 줘요','달콤한 사탕비','🍬',3],
 ['별똥별 밤','🌙','별빛 문이 열려요','아기 용이 별을 불어요','은하수 여행','💫',2],
 ['동물 코미디','🎪','웃음 극장에 어서 와요','토끼가 웃으며 폴짝 뛰어요','풍선 대소동','🎈',0],
 ['반딧불 정원','🪷','대숲에 불이 켜져요','고슴도치가 등불을 밝혀요','반딧불 왈츠','🏮',3]
]
function scenery(c,i,w,h){crop(c,theatre,[i%3*418+3,i<3?3:630,412,620],0,0,w,h)}
const troupe=document.createElement('section')
troupe.id='troupe';troupe.hidden=true;$('studio').append(troupe)
let bill=[],venue=0,sceneNo=-1,frozen=false,remaining=0,due=0,clock,source=0,chosen=0
function addBox(parent,cls,txt=''){
 const div=document.createElement('div');div.className=cls;div.textContent=txt;parent.append(div);return div
}
function clearScene(){
 clearTimeout(clock);stopCast();stopPrank()
 fx.className='';fx.replaceChildren()
 $('studio').classList.remove('showtime','freeze')
 sceneNo=-1;frozen=false
}
function exitShow(){
 clearScene();troupe.hidden=true;troupe.replaceChildren()
 $('studio').classList.remove('booking')
 bill=[];select(4)
}
function topBar(title){
 troupe.replaceChildren()
 const bar=addBox(troupe,'stageBar')
 btn(bar,'↩ 나가기',exitShow)
 addBox(bar,'stageTitle',title)
 const sound=btn(bar,quiet?'🔇':'🔊',()=>{
 quiet=!quiet;sound.textContent=quiet?'🔇':'🔊'
 if(quiet)stopCast();else if(!frozen)sayAgain?.()
 })
 sound.setAttribute('aria-label','소리')
}
function chooseStage(){
 clearScene();$('studio').classList.add('booking');troupe.hidden=false
 topBar('🎭 공연 무대')
 const grid=addBox(troupe,'venueGrid')
 venues.forEach(([title],i)=>{
 const b=btn(grid,title,()=>{window.garden?.act('show',i);venue=i;compose()})
 const cv=make(246,370);scenery(cv.getContext('2d'),i,246,370);b.prepend(cv)
 })
 narrate('어떤 무대에 오를까? 그림을 골라 봐.')
}
window.starCheek=()=>{if(!ready)return;before();look.art.push([6,0,[[339,269]]]);paint()}
window.guestBow=()=>{if(!ready)return;before();look.pins.push([3,375,480,164]);paint()}
window.latestLook=()=>{if(!ready||!looks.length)return;const c=make(128,202);render(c,looks[0]);return c}
window.endStudio=()=>{if(!troupe.hidden)exitShow();leave();clearScene();document.body.classList.remove('parading');$('sHome').click()}
window.stagePause=()=>{if(!frozen)pauseShow()}
function beginShow(){
 source=chosen=0;bill=[];chooseStage()
}
function miniature(parent,a,fn,label){
 const b=btn(parent,label,fn),cv=make(128,202);render(cv,a);b.prepend(cv);return b
}
function orderStrip(parent,editable){
 parent.replaceChildren()
 bill.forEach((a,n)=>{
 const b=miniature(parent,a,()=>{
 if(!editable){play(1+2*n);return}
 chosen=n;render(screen,bill[chosen],0,venue);updateOrder()
 },String(n+1))
 b.classList.toggle('chosen',n===chosen)
 })
 parent.children[chosen]?.scrollIntoView({block:'nearest',inline:'nearest'})
}
function updateOrder(){
 orderStrip($('playbill'),true)
 $('earlier').disabled=chosen<1
 $('later').disabled=chosen>=bill.length-1
 $('dropLook').disabled=$('startShow').disabled=!bill.length
 $('startShow').textContent='▶ 공연 '+bill.length+'/8'
 $('playTip').textContent=bill.length===8?'여덟 벌이 모였어요. 공연을 시작해 봐요.':'그림을 눌러 한 벌씩 추가해요.'
}
function compose(){
 clearScene();topBar(venues[venue][0])
 render(screen,bill[chosen]||look,0,venue)
 const line=addBox(troupe,'stageBar')
 btn(line,'🎭 무대',chooseStage)
 ;['👗 지금 옷','🧳 옷장','🎀 기본'].forEach((label,n)=>{
 const b=btn(line,label,()=>{source=n;compose()},source===n)
 if(n===1&&!looks.length)b.disabled=true
 })
 const grid=addBox(troupe,'costumeGrid')
 const add=a=>{
 if(bill.length>=8){narrate('여덟 벌이 모였어. 빼고 싶은 옷은 휴지통을 눌러 줘.');return}
 chosen=bill.push(copy(a))-1
 render(screen,a,0,venue);updateOrder();narrate(names[a.skirt])
 }
 if(source===1)looks.forEach((a,n)=>miniature(grid,a,()=>add(a),'작품 '+(n+1)))
 else{
 if(source===0)miniature(grid,look,()=>add(look),'지금 옷')
 const ids=source===0?[27,29,31,28,30,32]:[27,28,29,30,31,32,...names.slice(0,27).map((_,n)=>n)]
 ids.forEach(i=>{
 const b=btn(grid,names[i],()=>add(outfit(i)))
 const cv=make(150,150);fabric(cv.getContext('2d'),i,0,0,150,150);b.prepend(cv)
 })
 }
 addBox(troupe,'tip').id='playTip'
 addBox(troupe,'runningOrder').id='playbill'
 const commands=addBox(troupe,'stageBar')
 function move(n){const a=bill.splice(chosen,1)[0];chosen+=n;bill.splice(chosen,0,a);updateOrder()}
 btn(commands,'◀',()=>move(-1)).id='earlier'
 btn(commands,'▶',()=>move(1)).id='later'
 btn(commands,'🗑️',()=>{bill.splice(chosen,1);chosen=Math.max(0,chosen-1);render(screen,bill[chosen]||look,0,venue);updateOrder()}).id='dropLook'
 btn(commands,'공연',()=>play(0)).id='startShow'
 updateOrder()
 narrate('입고 싶은 옷을 차례로 눌러 줘. 다 고르면 보라색 공연 버튼을 눌러 봐.')
}
function schedule(ms){
 remaining=ms;due=performance.now()+ms
 clock=setTimeout(()=>play(sceneNo+1),ms)
}
function pauseShow(){
 if(sceneNo<0||sceneNo>=bill.length*2+1)return
 frozen=!frozen;if(frozen)window.garden?.act('pause',1)
 $('studio').classList.toggle('freeze',frozen)
 $('hold').textContent=frozen?'▶ 계속':'⏸ 멈춤'
 if(frozen){clearTimeout(clock);remaining=Math.max(0,due-performance.now());stopCast();stopPrank()}
 else{schedule(remaining);if(sceneNo%2)prank(bill[chosen].skirt)}
}
function play(n){
 clearScene();sceneNo=n
 const finale=n===bill.length*2+1,opening=!n,cheer=!finale&&!opening&&n%2===0
 chosen=finale?bill.length-1:Math.max(0,Math.floor((n-1)/2))
 const a=bill[chosen],v=venues[venue],actor=v[6]
 $('studio').classList.add('showtime');topBar(v[0])
 render(screen,a,0,venue)
 fx.className='venue playing scene'+venue+' '+(finale?'curtainCall':cheer?'ovation':opening?'opening':'entry')
 shower(v[1],'air')
 if(cheer||finale){
 fx.append(friend(actor));shower(v[5],'spell')
 if(finale){fx.append(friend((actor+1)%4));shower(v[5],'finale')}
 }else if(!opening){
 if(a.skirt>=27)prank(a.skirt)
 else shower(Array.from('👑🐚🦋🌹🦋⭐❄🐚💎🌸🪶🍓🌙🦚🔥🪻🌷💚🍬🪸🎀🌼💫🌻🐎🎀🐇')[a.skirt]||'✨','spell')
 }
 const heading=opening?v[2]:finale?v[4]:cheer?v[3]:names[a.skirt]
 const main=addBox(troupe,'mainCue')
 if(cheer||finale)main.append(friend(actor))
 else if(!opening)miniature(main,a,()=>prank(a.skirt),'')
 else addBox(main,'marquee',v[1])
 addBox(main,'cueText',(finale?v[5]+' ':cheer?'':opening?'':(chosen+1)+' / '+bill.length+'　')+heading)
 const reel=addBox(troupe,'runningOrder');orderStrip(reel,false)
 const buttons=addBox(troupe,'stageBar')
 btn(buttons,'🎀 순서',compose)
 btn(buttons,'↻ 다시 보기',()=>play(0)).id='restart'
 if(!finale){
 btn(buttons,'⏸ 멈춤',pauseShow).id='hold'
 btn(buttons,'다음 ▶',()=>play(sceneNo+1)).id='advance'
 schedule(opening?2900:cheer?2900:3900)
 }else btn(buttons,'🎭 다른 무대',chooseStage)
 narrate(heading)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&!frozen&&sceneNo>=0)pauseShow()})

})()
