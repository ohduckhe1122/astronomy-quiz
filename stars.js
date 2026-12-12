const seasons=[
 {name:'봄',title:'봄철의 대곡선',page:63,
 stars:[[277,35,'북두칠성','큰곰자리',-58,37],[150,164,'아크투루스','목동자리',-77,-4],[301,316,'스피카','처녀자리',81,0],[415,164,'데네볼라','사자자리',76,0],[530,138,'레굴루스','사자자리',0,-55]],
 lines:['M277 35 L311 23 350 29 382 47 432 38 421 10 375 13 382 47','M415 164 L450 151 486 146 530 138 507 110 482 112 486 146 M482 112 L445 123 415 164'],
 path:'M150 164 L301 316 415 164Z',extra:'M277 35 Q164 58 150 164 Q173 260 301 316',
 answer:'큰곰자리 북두칠성의 국자 손잡이를 따라 곡선을 늘이면 목동자리의 아크투루스가 보인다. 같은 곡선을 더 연장하면 처녀자리의 스피카에 닿는다. 이것이 봄철의 대곡선이다. 두 별을 한 변으로 삼아 오른쪽에서 사자자리의 데네볼라를 찾으면 봄철의 대삼각형이 완성된다.',
 check:['북두칠성의 손잡이에서 출발했다.','1등성 아크투루스와 스피카를 별자리와 짝지었다.','사자자리의 데네볼라로 삼각형을 그렸다.'],
 tip:'사자자리의 1등성은 레굴루스다. 교재의 대삼각형 꼭짓점에는 데네볼라를 쓴다.'},
 {name:'여름',title:'여름철의 대삼각형',page:65,
 stars:[[138,51,'데네브','백조자리',0,-34],[327,126,'베가','거문고자리',74,-7],[139,263,'알타이르','독수리자리',-74,0],[490,289,'안타레스','전갈자리',40,-49],[350,304,'궁수자리','',0,32]],
 lines:['M138 51 L164 91 191 136 208 159 M72 134 L164 91 237 43','M327 126 L295 141 276 174 299 165 314 136 295 141','M122 282 L139 263 158 241 M139 263 L186 298 217 341 M85 319 L186 298 229 234','M350 304 L380 268 407 305 350 304 328 284 380 268','M454 254 L490 289 508 319 555 329 570 303'],
 path:'M138 51 L327 126 139 263Z',
 answer:'밝은 1등성 세 개가 큰 삼각형을 이루는 곳을 찾는다. 셋 중 가장 밝은 별은 거문고자리의 베가이고, 십자가 모양의 백조자리에서 데네브를 찾는다. 남은 꼭짓점은 독수리자리의 알타이르다. 남쪽 낮은 하늘에서 붉은 안타레스를 찾으면 전갈자리이고, 그 왼쪽에 궁수자리가 있다.',
 check:['대삼각형의 세 별과 별자리 이름을 모두 연결했다.','베가의 밝기와 백조자리의 십자가 모양을 설명했다.','낮은 곳의 안타레스와 그 왼쪽 궁수자리를 표시했다.'],
 tip:'베가는 직녀성, 알타이르는 견우성이다. 오른쪽 아래 두 별자리는 남쪽 하늘을 따로 요약한 것이다.'},
 {name:'가을',title:'페가수스 사각형',page:67,
 stars:[[315,185,'알페라츠','안드로메다자리',0,60],[440,68,'페가수스자리','',0,-31],[178,152,'안드로메다자리','',0,-37],[67,194,'페르세우스자리','',40,116],[140,54,'카시오페이아자리','',3,-27]],
 lines:['M67 194 L96 138 M67 194 L43 234 54 274 M67 194 L101 234 144 242','M94 43 L120 72 140 54 172 77 184 42','M440 68 L482 48 522 13 M549 169 L578 140'],
 path:'M315 185 L440 68 549 169 427 298Z',extra:'M315 185 L252 180 178 152 126 132 M315 185 L244 204 144 199',
 answer:'가을에는 먼저 밤하늘에서 페가수스의 큰 사각형을 찾는다. 사각형의 한 모서리인 알페라츠에서 두 줄의 별이 뿔처럼 뻗는 곳이 안드로메다자리다. 교재 그림에서 이 줄기를 따라 왼쪽으로 더 가면 페르세우스자리가 보이고 위쪽에는 W 모양의 카시오페이아자리가 있다.',
 check:['페가수스 사각형을 그렸다.','한 모서리에서 안드로메다자리의 뿔 모양을 연결했다.','페르세우스자리의 상대 위치를 표시했다.'],
 tip:'교재의 가을 탐색 순서에서는 1등성 대신 큰 사각형과 뿔 모양을 기준으로 삼는다.'},
 {name:'겨울',title:'겨울철의 다이아몬드',page:69,
 stars:[[371,315,'리겔','오리온자리',71,0],[448,188,'알데바란','황소자리',75,0],[455,38,'카펠라','마차부자리',71,0],[199,56,'폴룩스','쌍둥이자리',-77,0],[120,190,'프로키온','작은개자리',-63,0],[185,329,'시리우스','큰개자리',-65,-2],[302,204,'베텔게우스','오리온자리',-6,-50]],
 lines:['M302 204 L315 253 371 315 M302 204 L348 213 331 248 315 253 300 258 288 302 371 315 M199 56 L221 77 238 138 M199 56 L176 91 193 151 M448 188 L462 163 407 127 455 38 M120 190 L154 177 M185 329 L152 345'],
 path:'M371 315 L448 188 455 38 199 56 120 190 185 329Z',extra:'M302 204 L120 190 185 329Z',
 answer:'일렬로 놓인 삼태성을 보고 오리온자리를 찾는다. 교재 그림에서 오른쪽 아래에 있는 1등성 리겔에서 출발해 반시계 방향으로 황소자리 알데바란, 마차부자리 카펠라, 쌍둥이자리 폴룩스, 작은개자리 프로키온, 큰개자리 시리우스를 차례로 찾는다. 시리우스에서 리겔로 돌아오면 여섯 1등성이 이루는 겨울철의 다이아몬드가 완성된다.',
 check:['오리온자리와 출발점 리겔을 찾았다.','여섯 1등성의 이름과 소속 별자리를 정확하게 썼다.','반시계로 이어 마지막에 리겔로 돌아오는 육각형을 그렸다.'],
 tip:'점선은 베텔게우스·프로키온·시리우스를 이은 겨울철 대삼각형이다. 베텔게우스는 육각형의 꼭짓점에 넣지 않는다.'}
]
function chart(i,markers){
 const s=seasons[i]
 return `<svg class="chart" viewBox="0 0 600 360" role="img" aria-label="${s.title} 위치도">
 ${s.lines.map(d=>'<path d="'+d+'" stroke="#7884ad" fill="none" stroke-width="1.5"/>'+Array.from(d.matchAll(/(\d+) (\d+)/g),m=>'<circle cx="'+m[1]+'" cy="'+m[2]+'" r="3" fill="#fff"/>').join('')).join('')}
 <path d="${s.path}" fill="#88bfff09" stroke="#9dbfff" stroke-width="3"/>
 <path d="${s.extra||''}" fill="none" stroke="#ffae9f" stroke-dasharray="6 4" stroke-width="2"/>
 ${markers??s.stars.map(([x,y,n,c,dx,dy])=>`<circle cx="${x}" cy="${y}" r="13" fill="#ffdf8028"/><circle cx="${x}" cy="${y}" r="6" fill="#ffe8ac"/><text text-anchor="middle" x="${x+dx}" y="${y+dy}" fill="#fff" font-size="19" font-weight="700">${n}<tspan x="${x+dx}" dy="21" fill="#b6c8ec" font-weight="500" font-size="16">${c}</tspan></text>`).join('')}</svg>`
}
function drawing(draft){
 const el=document.querySelector('#pad')
 if(!el)return
 const pen=el.getContext('2d');pen.scale(2,2);pen.strokeStyle=pen.fillStyle='#fde7aa';pen.lineWidth=2.7;pen.lineCap=pen.lineJoin='round'
 function render(){
  pen.clearRect(0,0,600,360)
  for(const line of draft.lines){
   pen.beginPath();pen.arc(...line[0],3.8,0,7);pen.fill()
   pen.beginPath();line.forEach(a=>pen.lineTo(...a));pen.stroke()
  }
 }
 render()
 function point(e){let r=el.getBoundingClientRect();return [Math.round(600*(e.clientX-r.left)/r.width),Math.round(360*(e.clientY-r.top)/r.height)]}
 el.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0)return
  if(draft.lines.flat().length>=2600)return toast('그리기 한도에 도달했어요. 한 획을 되돌린 뒤 다시 그려주세요.')
  el.setPointerCapture(e.pointerId);draft.lines.push([point(e)]);render()
 }
 el.onpointermove=e=>{
  if(!el.hasPointerCapture(e.pointerId)||!e.isPrimary)return
  let l=draft.lines.at(-1),p=point(e)
  if(Math.hypot(l.at(-1)[0]-p[0],l.at(-1)[1]-p[1])>3 && l.length<500){l.push(p);render()}
 }
 el.onlostpointercapture=()=>save()
 el.onpointerup=()=>save()
 if(!document.querySelector('#undo'))return
 document.querySelector('#undo').onclick=()=>{draft.lines.pop();render();save()}
 document.querySelector('#erase').onclick=()=>{draft.lines=[];render();save()}
}
