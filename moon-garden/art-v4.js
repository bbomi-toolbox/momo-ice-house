const art=$('art'),brush=art.getContext('2d'),photo=$('photo')
const swatches={pink:'#ef5094',purple:'#7f35de',blue:'#2083ef',green:'#09ac84',gold:'#f8b62d',yellow:'#ffdc34',red:'#dd1838',orange:'#ff810f',violet:'#721dea',lavender:'#9563e3',white:'#fffeef',black:'#251b41',rainbow:'#db48bc'}
let currentScene={}
function gem(x,y,r,color){
 const g=brush.createRadialGradient(x-r*.3,y-r*.4,1,x,y,r)
 g.addColorStop(0,'#fff');g.addColorStop(.35,color);g.addColorStop(1,'#925170')
 brush.fillStyle=g;brush.beginPath();brush.arc(x,y,r,0,7);brush.fill();brush.strokeStyle='#fff2bc';brush.lineWidth=3;brush.stroke()
}
function star(x,y,r){
 brush.save();brush.translate(x,y);brush.fillStyle='#fffad7';brush.shadowColor='#ffae00';brush.shadowBlur=14
 brush.beginPath();for(let i=0;i<8;i++){const a=Math.PI*i/4,l=i%2?r*.21:r;brush.lineTo(l*Math.cos(a),l*Math.sin(a)*1.3)}
 brush.fill();brush.restore()
}
function bloom(x,y,angle){
 brush.save();brush.translate(x,y);brush.rotate(angle)
 for(let i=0;i<6;i++){
  brush.rotate(Math.PI/3)
  const p=brush.createLinearGradient(0,0,0,-55)
  p.addColorStop(0,swatches[currentScene.flowerColor]||'#f596b8');p.addColorStop(.68,swatches[currentScene.flowerColor]||'#fff8e9');p.addColorStop(1,'#ffeac1')
  brush.fillStyle=p;brush.strokeStyle='#b16c45';brush.lineWidth=2
  brush.beginPath();brush.ellipse(0,-28,17,28,0,0,7);brush.fill();brush.stroke()
 }
 gem(0,0,16,'#ffd343');brush.restore()
}
function paint(scene){
 currentScene=scene
 const c=brush;c.clearRect(0,0,1122,1402)
 const {color,flowers,bow,stars,mode,ball,mark,dance}=scene
 $('caption').textContent=({adventure:[scene.quest?.place,scene.quest?.friend,scene.quest?.goal].filter(Boolean).join('  ✧  ')||'우리의 모험',drawing:'오늘 그린 그림',snack:'달콤한 간식',home:'Moon Pond',shop:scene.seller?'손님이 된 나 · 공주의 옷 가게':'내 옷 가게 · 손님은 공주',ball:'✦ 달빛 무도회 ✦',guess:'내가 내는 수수께끼',riddle:'공주의 수수께끼',solved:'수수께끼 정답',trip:'새 모험 · '+scene.place,free:'나만의 이야기',role:'공주의 변신 · '+scene.role})[mode]||'Moon Pond'
 if(color&&photo.naturalWidth){
  c.save()
  const dress=new Path2D('M504 490 Q527 440 580 420 Q637 450 697 485 L729 530 Q723 551 744 578 Q802 593 765 645 Q963 703 1122 826 L1122 1130 Q980 1185 892 1240 Q724 1340 474 1306 L309 1275 Q468 1133 273 1106 Q170 1049 353 867 L404 746 Q371 678 474 615 Z')
  c.clip(dress);c.drawImage(photo,0,0,1122,1402)
  c.globalCompositeOperation='multiply';c.globalAlpha=.65
  const gradient=c.createLinearGradient(230,460,990,1140)
  gradient.addColorStop(0,swatches[color]);gradient.addColorStop(.38,color==='rainbow'?'#ffcb74':'#fff5ff');gradient.addColorStop(.74,color==='rainbow'?'#49d8ef':swatches[color]);gradient.addColorStop(1,swatches[color])
  c.fillStyle=gradient;c.fillRect(0,0,1122,1402)
  c.globalCompositeOperation='screen';c.globalAlpha=.25;c.fillStyle=swatches[color];c.fillRect(0,0,1122,1402)
  c.restore()
  c.save();c.globalCompositeOperation='destination-out';c.lineWidth=34;c.strokeStyle='#000';c.shadowColor='#000';c.shadowBlur=20;c.stroke(dress);c.restore()
 }
 if(stars)for(let i=0;i<19;i++)star(445+((i*179)%504),770+((i*79)%361),12+i%3*7)
 if(bow){
  c.save();c.translate(422,691);c.rotate(-.13)
  for(const side of [-1,1]){
   c.save();c.scale(side,1)
   const g=c.createLinearGradient(0,-80,64,80)
   const tint=swatches[scene.bowColor]||'#e74b80'
   ;['#8f254d','#ffe6dc',tint,'#743155',tint].forEach((v,i)=>g.addColorStop(i/4,v))
   c.fillStyle=g;c.strokeStyle='#ffeabd';c.lineWidth=4
   for(const path of ['M6 0 Q108 36 110 169 L70 140 L38 164 Q63 96 6 0','M8 0 Q162 -132 128 -24 Q161 92 8 14 Z']){
    const shape=new Path2D(path);c.fill(shape);c.stroke(shape)
   }
   c.restore()
  }
  gem(0,3,30,'#ffbf38');c.restore()
 }
 for(let j=0;j<flowers;j++){
  const k=(j-(flowers-1)/2)*125
  bloom(692+k,1034-0.00078*k*k+0.07*k,j*.5)
 }
 if(ball){
  for(let j=0;j<54;j++)star((j*109)%1110,45+j*163%1260,6+(j*7)%19)
  c.save();c.strokeStyle='#ffdf8a';c.lineWidth=6;c.strokeRect(19,19,1084,1364)
  for(const x of [112,996]){for(let i=0;i<6;i++)gem(x,24+i*39,10,'#ffe7a1');gem(x,266,32,'#ffe320')}
  c.restore()
 }
 const point=({swan:[1024,435],frog:[753,390],moon:[795,119],crown:[155,1190]})[ball?dance:mark]
 if(point){const [x,y]=point;for(let n=0;n<10;n++)star(x+94*Math.sin(n*.628),y+84*Math.cos(n*.628),12)}
 if(mode==='drawing'&&scene.subject==='flower'){
  c.save();c.translate(242,800);c.rotate(-.16);c.fillStyle='#fff8ed';c.strokeStyle='#d8a35b';c.lineWidth=8;c.fillRect(-122,-139,244,300);c.strokeRect(-122,-139,244,300)
  c.strokeStyle='#5a975a';c.beginPath();c.moveTo(0,0);c.lineTo(0,121);c.lineTo(53,74);c.stroke()
  c.translate(0,-27);c.scale(1.6,1.6);const prev=currentScene;currentScene={flowerColor:scene.paint};bloom(0,0,.4);currentScene=prev;c.restore()
 }
 if((mode==='trip'&&dance==='rabbit')||(mode==='role'&&scene.role==='rabbit')||(ball&&dance==='rabbit')){
  c.save();c.translate(466,175);c.rotate(-.2)
  for(const x of [-42,42]){
   for(const [r,h,fill] of [[29,84,'#fff7ec'],[16,60,'#f5b0c9']]){
    c.fillStyle=fill;c.beginPath();c.ellipse(x,-57,r,h,x/150,0,7);c.fill()
   }
  }
  c.restore()
 }
}
photo.onload=()=>paint(currentScene)
