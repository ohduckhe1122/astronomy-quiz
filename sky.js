// Seeded night landscape, drawn at the device's aspect ratio
function skyArt(){
 const el=document.querySelector('#sky'),g=el.getContext('2d'),w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio,1.6)
 el.width=w*d;el.height=h*d;g.scale(d,d)
 let seed=93281
 const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
 function dot(x,y,r,c){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill()}
 function line(p,c,b=1,fill=false){
  g.beginPath();for(const [x,y] of p)g.lineTo(x,y)
  if(fill){g.fillStyle=c;g.fill()}else{g.strokeStyle=c;g.lineWidth=b;g.stroke()}
 }
 function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');dot(x,y,r,a)}
 let bg=g.createLinearGradient(0,0,0,h)
 ;['#04091c','#0a1332','#121d49','#293e7d','#816eaf','#eeac98'].forEach((c,i)=>bg.addColorStop([0,.31,.61,.8,.9,1][i],c))
 g.fillStyle=bg;g.fillRect(0,0,w,h)
 g.globalCompositeOperation='lighter'
 for(let i=0;i<480;i++){
  let x=rand(),y=.94-x*.82+(rand()+rand()+rand()-1.5)*.29
  glow(x*w,y*h,(rand()*.17+.015)*w,rand()<.55?'#7944d205':'#3e68ff04')
 }
 for(let i=0;i<w*h/250;i++){
  let x=rand()*w,y=rand()*h,r=.18+Math.pow(rand(),8)*1.08
  if(i%3===0)y=(.94-x/w*.82+(rand()+rand()-1)*.23)*h
  g.globalAlpha=.16+rand()*.7
  dot(x,y,r,rand()>.75?'#ffdfbc':'#ccdeff')
  if(r>1)glow(x,y,r*6,'#7fa5ff60')
 }
 g.globalAlpha=1
 function star(x,y,r){
  glow(x,y,20*r,'#719aff36');glow(x,y,7*r,'#9fcfff99')
  dot(x,y,1.8*r,'#fff')
  line([[x,y-8*r],[x+r,y-r],[x+6*r,y],[x+r,y+r],[x,y+8*r],[x-r,y+r],[x-6*r,y],[x-r,y-r]],'#e4ecff',1,true)
 }
 function group(x,y,k,pts){
  const p=pts.map(([a,b])=>[x+a*k,y+b*k])
  line(p,'#839fef66',.9);p.forEach(([a,b],i)=>star(a,b,(i%3===0?1.25:.78)*Math.sqrt(k)))
 }
 let u=Math.min(w/1350,h/820)
 group(.055*w,(w<600?.125:.24)*h,u,[[0,30],[47,4],[88,23],[141,18],[192,-22],[241,23],[189,71],[141,18]])
 group(.782*w,(w<600?.16:.31)*h,u,[[0,44],[41,-22],[100,16],[151,-49],[210,-53]])
 for(let i=0;i<9;i++) star(rand()*w,rand()*h*.78,.6+rand()*.55)
 for(const [x,y,s]of [[.72,.19,120],[.22,.57,74],[.91,.61,50]]){
  let X=x*w,Y=y*h,L=s*u,a=g.createLinearGradient(X,Y,X+L,Y-L*.46);a.addColorStop(0,'#b1ccff');a.addColorStop(1,'transparent')
  line([[X,Y],[X+L,Y-L*.46]],a,1.3);glow(X,Y,6,'#cee2ff')
 }
 g.globalCompositeOperation='source-over'
 function pine(x,y,size,c){
  line([[x,y-size*.84],[x,y+2]],c,Math.max(.6,size/50))
  for(let j=0;j<9;j++){let b=size*(.035+j*.018),a=y-size+j*.094*size
   line([[x,a],[x-b*(.6+rand()*.6),a+size*.24],[x,a+size*.2],[x+b*(.6+rand()*.6),a+size*.24]],c,1,true)}
 }
 const hills=[[.79,.78,.82,.8,.86,.85,.89,.83,.84,.79,.81],[.81,.85,.84,.89,.88,.92,.9,.86,.87,.84,.83],[.83,.87,.91,.93,.96,.95,.93,.9,.867,.88,.84],[.9,.92,.96,.97,1,.99,.96,.93,.894,.89,.91]]
 for(let n=0;n<4;n++){
  let p=[],c=['#34447b','#202e5d','#101b3b','#070e25'][n],pts=hills[n]
  for(let i=0;i<901;i++){
   let t=i/90,j=Math.min(9,Math.floor(t)),f=t-j
   let y=((1-f)*pts[j]+f*pts[j+1]+.006*Math.sin(10*t+n)+.002*Math.sin(40*t)+.003*rand())*h
   p.push([i*w/900,y])
   if(n>=2&&rand()>.43)pine(i*w/900,y+3,(.2+rand())*h*(n===2?.02:.04),c)
  }
  line([...p,[w,h],[0,h]],c,1,true)
  if(n===2){
   g.save();g.translate(w*.846,h*.9);let z=Math.min(h/880,w/860);g.scale(z,z)
   g.fillStyle='#080f27';g.fillRect(-53,-73,106,85);g.fillRect(-84,-32,164,48)
   g.save();g.translate(0,-76);g.rotate(-.96);g.fillRect(-9,-94,19,80);g.fillStyle='#111934';g.fillRect(-12,-94,25,15);g.restore()
   let metal=g.createLinearGradient(-55,0,55,0);metal.addColorStop(0,'#7783be');metal.addColorStop(.32,'#364578');metal.addColorStop(.68,'#172249');metal.addColorStop(1,'#090f29')
   g.beginPath();g.arc(0,-75,55,Math.PI,2*Math.PI);g.fillStyle=metal;g.fill()
   line([[-38,-114],[-15,-128],[5,-74],[-20,-74]],'#080f23',1,true)
   for(let i=0;i<3;i++)line([[-57,-75+4*i],[55,-75+4*i]],i===1?'#4b588c':'#090f27',3)
   for(let i=0;i<7;i++){let x=i*12-39;g.fillStyle=i<4?'#ffd39d':'#ab825f';g.fillRect(x,-57,5,10);glow(x,-52,14,'#ffad6530')}
   g.restore()
  }
 }
 for(let i=0;i<80;i++){let x=rand()**2*.32;pine((i%2?x:1-x)*w,h*1.02,(.06+rand()*.15)*Math.min(h,w*1.3)*(1-x*3),'#050b1b')}
}
skyArt()
let redraw
addEventListener('resize',()=>{clearTimeout(redraw);redraw=setTimeout(skyArt,150)})
function planet(i){
 const c=i?['#b8fff9','#51d8f0','#2177db','#282493','#0c0c3f']:['#ffe7ff','#e4b6ff','#9665ef','#5231ac','#180f48']
 const ring=side=>[0,3,6,10,12].map((r,j)=>'<path d="M'+(23-r)+' 80 a'+(77+r)+' '+(16+r*.37)+' 0 0 '+side+' '+(154+2*r)+' 0" stroke="'+c[j%2]+'" opacity="'+[.6,.94,.7,.8,.45][j]+'" stroke-width="'+[1,4,3,1.5,.6][j]+'" fill="none"/>').join('')
 return `<svg viewBox="0 0 200 160" class="planet" aria-hidden="true">
 <defs><radialGradient id="p${i}" cx="27%" cy="17%" r="86%">${c.map((v,j)=>'<stop offset="'+j*25+'%" stop-color="'+v+'"/>').join('')}</radialGradient><clipPath id="clip${i}"><circle cx="100" cy="80" r="54"/></clipPath></defs>
 <g transform="rotate(${i?17:-23} 100 80)">${i?'':ring(1)}
 <circle cx="100" cy="80" r="54" fill="url(#p${i})"/>
 <g clip-path="url(#clip${i})">${Array.from({length:28},(_,j)=>'<path transform="translate(0 '+(j*4+12)+')" d="M 35 0 Q 90 '+(23+Math.sin(j*2)*8)+' 169 -6" stroke="'+c[j%4]+'" opacity=".23" stroke-width="'+(1+(j%5))+'" fill="none"/>').join('')}</g>
 ${i?'<circle cx="168" cy="35" r="13" fill="url(#p1)"/><circle cx="44" cy="126" r="7" fill="url(#p1)"/>':ring(0)}</g>
 <path fill="white" d="M38 30l1.7 7L46 39l-6.3 1.7L38 48l-1.7-7.3L30 39l6.3-2zM166 103l1.5 5.5L173 110l-5.5 1.5L166 117l-1.5-5.5L159 110l5.5-1.5z"/></svg>`
}
