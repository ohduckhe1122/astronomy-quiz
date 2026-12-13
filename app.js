const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg')
const names=['문영배','임규혁','게스트'],escapeHTML=s=>String(s??'').replace(/[&<>"']/g,x=>'&#'+x.charCodeAt(0)+';')
const blank=()=>({marks:{},drafts:{},history:[]})
let id=-1,key='',version=null,data=blank(),dirty=false,busy=false,conflict=false,delay,view='',season=3,reveal=false,loading=false
const wrong=()=>bank.filter(q=>data.marks[q.id]?.ratio<1)
const solved=()=>bank.filter(q=>data.marks[q.id]?.ratio===1)
const newDraft=()=>({text:'',lines:[],checks:[]})
const penIcon='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 21l5-1L21 7l-4-4L4 16zm11-15 4 4"/></svg>'
function toast(msg){let b=document.createElement('div');b.className='toast';b.textContent=msg;b.role='status';document.body.append(b);setTimeout(()=>b.remove(),3500)}
function modal(html){dlg.innerHTML='<button class="close" aria-label="닫기" onclick="dlg.close()">×</button>'+html;if(!dlg.open)dlg.showModal()}
function profiles(){
 window.scrollTo(0,0)
 view='profiles';completed=null;deck=null;id=-1;key='';data=blank();version=null;dirty=false;conflict=false;dlg.close()
 app.innerHTML=`<main class="entry">
 <div class="intro"><div class="label"><i></i>기말고사 퀴즈<i></i></div>
 <h1>우주와 천문학</h1>
 <p>학습을 시작할 프로필을 선택하세요</p></div>
 <div class="profiles">${[0,1].map(i=>`<button class="person p${i}" onclick="login(${i})">${planet(i)}<strong>${names[i]}</strong></button>`).join('')}</div>
 <button class="guest" onclick="enter(2,'',null)"><svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><circle cx="12" cy="7" r="4"/><path d="M4 21v-2c0-7 16-7 16 0v2"/></svg> 게스트로 시작하기</button>
 </main>`
}
async function api(i,k,params={}){
 const r=await fetch('https://astro-study-log-26a01.ohduckhe1122.chatgpt.site/progress',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'text/plain'},body:JSON.stringify({id:i,key:k,...params}),signal:AbortSignal.timeout(15000)})
 if(!r.ok)throw Error(String(r.status))
 return r.json()
}
function login(i){
 modal(`<form id="login" class="center p${i}">${planet(i)}<h2>${names[i]} 로그인</h2><p>숫자 4자리를 입력하면 다른 기기에서도<br>학습 기록을 이어갈 수 있어요.</p>
 <input type="hidden" autocomplete="username" value="${names[i]}"><input type="password" inputmode="numeric" minlength="4" maxlength="4" pattern="[0-9]{4}" aria-label="개인 로그인 코드" autocomplete="current-password" placeholder="개인 로그인 코드 4자리" required autofocus>
 <p role="alert" id="message"></p><button class="primary full">로그인</button></form>`)
 const form=$('#login')
 form.onsubmit=async e=>{
  e.preventDefault()
  let k=form.querySelector('[type=password]').value.toUpperCase().replace(/[\s-]/g,'')
  const btn=form.querySelector('button'),msg=$('#message')
  btn.disabled=true;btn.textContent='기록을 불러오는 중…'
  try{
   if(!/^\d{4}$/.test(k))throw Error('401')
   const res=await api(i,k)
   if(dlg.open&&form.isConnected)enter(i,res.token,res)
  }catch(err){msg.textContent=err.message==='429'?'로그인 시도가 많아요. 5분 뒤에 다시 시도해 주세요.':err.message==='401'?'이 프로필의 로그인 코드를 확인해 주세요.':'서버 연결을 확인한 뒤 다시 시도해 주세요.'}
  finally{btn.disabled=false;btn.textContent='로그인'}
 }
}
function enter(i,k,res){
 dlg.close();dlg.innerHTML='';id=i;key=k;version=res?.version??null;data=res?.data||blank();season=3
 if(i===2)try{data=JSON.parse(localStorage.getItem('astro-guest-v1'))||blank()}catch{}
 home()
}
function showStatus(t){if($('#sync'))$('#sync').textContent=t}
function save(ms=420){
 if(id<0)return
 dirty=true;clearTimeout(delay);showStatus('저장 중…')
 delay=setTimeout(flush,ms)
}
async function flush(){
 clearTimeout(delay)
 if(busy||!dirty||conflict||id<0)return
 busy=true;dirty=false
 try{
  if(id===2)localStorage.setItem('astro-guest-v1',JSON.stringify(data))
  else version=(await api(id,key,{version,data})).version
  showStatus(id===2?'기기에 저장됨':'동기화 완료')
 }catch(e){
  dirty=true;conflict=e.message==='409'
  showStatus(conflict?'기록 충돌 · 확인':'저장 실패 · 재시도')
  toast(conflict?'다른 기기에서 기록이 변경됐어요. 상단의 기록 충돌을 눌러 주세요.':'저장이 안 됐어요. 창을 닫기 전에 재시도해 주세요.')
  busy=false;return
 }
 busy=false;if(dirty)await flush()
}
async function sync(){
 if(busy||loading)return
 if(conflict){
  modal('<h2>다른 기기의 기록이 더 새로워요</h2><p>현재 화면의 미저장 변경을 버리고 서버의 최신 기록을 불러올까요?</p><button class="primary full" onclick="conflict=false;dirty=false;dlg.close();sync()">최신 기록 불러오기</button><button class="secondary full" onclick="dlg.close()">돌아가기</button>');return
 }
 if(dirty){await flush();return}
 if(id===2)return toast('게스트 학습 기록은 이 브라우저에만 저장돼요.')
 const old=version,who=id
 loading=true
 try{
  const r=await api(id,key)
  if(who!==id||busy||dirty||old!==version)return
  if(r.version!==version){version=r.version;data=r.data||blank();home();toast('최신 기록을 불러왔어요.')}
  else showStatus('동기화 완료')
 }catch{showStatus('연결 확인 · 재시도')}
 finally{loading=false}
}
async function logout(){
 if(busy||loading)return toast('동기화가 끝난 뒤 다시 눌러 주세요.')
 if(dirty)await flush()
 if(dirty)return conflict?sync():toast('기록이 저장되지 않았어요. 먼저 재시도해 주세요.')
 profiles()
}
addEventListener('beforeunload',e=>{if(dirty||busy){e.preventDefault();e.returnValue=true}})
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush();else if(id>=0&&view==='home'&&!dirty)sync()})
addEventListener('online',flush)
function frame(html,page){
 view=page
 app.innerHTML=`<header><button class="brand" onclick="home()"><span>✦</span> 우주와 천문학</button>
 <div class="account"><button id="sync" onclick="sync()">${conflict?'기록 충돌 · 확인':dirty||busy?'저장 중…':id===2?'이 기기에만 저장':'동기화 완료'}</button><button class="user" onclick="logout()">${names[id]} · ${id===2?'나가기':'로그아웃'}</button></div></header>
 <main class="study">${html}</main>`
 window.scrollTo(0,0)
}
const PREDICT=4,HIGHLIGHTS=5
const modes=['전체 문제','주요 문제','틀린 문제','내 별표','내 출제 예측','★ 교재·서술형']
let scope=0,filter=0,limit=10,completed=null
function pool(w=scope,f=filter){
 return bank.filter(q=>(w===0||q.w===w)&&[true,q.core,data.marks[q.id]?.ratio<1,isStarred(q),predicted(q.id),studyHighlights.has(q.id)][f])
}
// Keep completed scores. Retired answers stay keyed to their original IDs only.
function refreshQuestions(run){
 if(!run.ids.some(qid=>replacements[qid]))return true
 const selectedOnly=run.filter>=2
 const later=[],ids=[]
 let pos=0
 run.ids.forEach((qid,i)=>{
  const replacement=replacements[qid]
  if(replacement){
   if(selectedOnly)return
   if(i<run.pos){later.push(replacement);return}
  }
  if(i<run.pos)pos++
  ids.push(replacement||qid)
 })
 run.ids=ids.concat(later)
 if(!run.ids.length)return false
 run.pos=Math.min(pos,run.ids.length-1)
 return true
}
function normalizeRuns(){
 data.paused??={}
 data.stars??={}
 const r=data.run
 if(r){
  r.exam??=!!r.end
  delete r.end
  r.scope??=r.exam?15:(parseInt(r.title)||0)
  r.filter??=r.title==='오답 복습'?2:0
  r.limit??=r.ids.length<=10?10:20
  if(!refreshQuestions(r))delete data.run
 }
 for(const [slot,run] of Object.entries(data.paused)){
  if(!refreshQuestions(run))delete data.paused[slot]
 }
}
// Keep full-course progress separate from short random sets.
const ALL=-1, COURSE=16
const slotFor=(w,count,f=0)=>f===PREDICT?100+w:f===HIGHLIGHTS?200+w:w===0&&count===ALL?COURSE:w
const activeSlot=()=>data.run?slotFor(data.run.scope,data.run.limit,data.run.filter):null
function pending(slot){return activeSlot()===slot?data.run:data.paused[slot]}
function fullCourse(){
 if(pending(COURSE)&&!pending(COURSE).filter)return resume(COURSE)
 setup(0,0,ALL)
}
function home(){
 normalizeRuns()
 const n=solved().length,r=data.run,full=pending(COURSE)
 frame(`<section class="banner"><div class="small">기말고사 대비 · 9~14주차</div>
 <h1>${names[id]}님의 학습실</h1>
 <p>단답형 연습 ${bank.length}문항 · 서술형 1문항</p>
 <div class="actions"><button class="primary" onclick="setup(0)">전 주차 랜덤</button><button class="secondary" onclick="fullCourse()">${bank.length}문항 전체 ${full&&!full.filter?"이어풀기":"풀기"}</button><button class="secondary" onclick="examIntro()">모의고사${pending(15)?' 이어풀기':''}</button></div>
 ${r?`<button class="resume" onclick="quiz()">${escapeHTML(r.title)} 이어풀기 · ${r.pos+1} / ${r.ids.length+Number(r.exam)}</button>`:''}
 <div class="meter" style="--percent:${360*n/bank.length}deg"><div><b>${n}<small> / ${bank.length}</small></b>맞힌 문제</div></div></section>
 <div class="quick priority">
 <button class="featured" onclick="essay(3)">${penIcon}<div><b>★ 서술형 1문항 · 계절별 별자리</b><span>1등성 이름과 위치, 찾는 순서 · 겨울부터 연습</span></div></button>
 <button onclick="setup(0,HIGHLIGHTS,ALL)"><div><b>★ 교재·서술형 <em>${studyHighlights.size}문항</em></b><span>교재 강조 내용과 별자리 서술형 관련 단답형</span></div></button>
 </div>
 ${learnLink()}${predictionLink()}
 <div class="sectionTitle"><h2>주차별 문제 풀기</h2><small>10문항 · 20문항 · 전체</small></div>
 <div class="weeks">${topics.map((t,i)=>{
 const w=i+9,set=pool(w,0),done=set.filter(q=>data.marks[q.id]?.ratio===1).length,paused=pending(w)
 return `<button onclick="setup(${w})"><div class="row"><span>${w}주차</span><small>${set.length}문항</small></div><b>${t}</b><progress value="${done}" max="${set.length}"></progress><small>${paused?'이어풀기 · '+(paused.pos+1)+'번째':done+'문항 정답'}</small></button>`
 }).join('')}</div>
 <div class="sectionTitle"><h2>집중 복습</h2></div>
 <div class="quick">
 <button onclick="review()"><div><b>오답 노트 <em>${wrong().length}</em></b><span>틀린 문제와 부분 정답 다시 풀기</span></div></button>
 <button onclick="setup(0,1)"><div><b>주요 문제 <em>${pool(0,1).length}</em></b><span>9~14주차 교재 핵심 개념</span></div></button>
 <button onclick="setup(0,3)"><div><b>내 별표 <em>${pool(0,3).length}</em></b><span>교재·서술형 기본 별표와 내가 추가한 문제</span></div></button>
 ${starCardsButton(0,'home')}</div>
 <div class="sectionTitle"><h2>최근 학습 기록</h2></div>
 ${historyHTML()}
 <p class="foot">★는 교재의 색 표시·비교표·질문과 서술형 범위를 바탕으로 고른 복습 표시입니다. 단답형 출제를 보장하지 않습니다.</p>`,'home')
}
function setup(w,f=0,count=10){
 scope=w;filter=f;limit=count
 const slot=slotFor(w,count,f),p=pending(slot),size=pool().length
 modal(`<h2>${w?w+'주차':'전 주차 랜덤'}</h2><p>${w?topics[w-9]:'9~14주차 · 매번 새로 섞어요'}</p>
 ${p?`<button class="full resume" onclick="resume(${slot})">이어서 풀기 · ${escapeHTML(p.title)} ${p.pos+1}/${p.ids.length}</button>`:''}
 ${w?`<button class="secondary full" style="margin:0 0 16px" onclick="study('${w-9}-0')">${w}주차 개념 공부</button>`:''}
 <h3>문제 유형</h3><div class="pick kinds">${modes.map((m,j)=>`<button aria-pressed="${j===f}" onclick="setup(scope,${j},limit)">${m} <small>${pool(w,j).length}</small></button>`).join('')}</div>
 ${f===HIGHLIGHTS?'<p class="note">교재 강조 내용과 서술형 범위에 연결된 단답형이에요. 채점 후 선정 이유와 교재 쪽수를 확인하세요.</p>':f===3?'<p class="note">기본 별표와 직접 표시한 문제를 함께 풀어요. 별표를 해제해도 교재·서술형 목록은 유지돼요.</p>':''}
 ${f===3&&size?starCardsButton(w,'full'):''}
 <h3>한 번에 풀 문항 수</h3><div class="pick counts">${(w?[10,20,ALL]:[10,20,30,ALL]).map(c=>`<button aria-pressed="${count===c}" onclick="setup(scope,filter,${c})">${c===ALL?"전체":c+"문항"}</button>`).join('')}</div>
 <p class="note">${!size?(f===HIGHLIGHTS?'이 범위에는 교재 강조 문제가 없어요.':f===PREDICT?'퀴즈나 개념 공부에서 출제 예측을 눌러 단답형 문제를 담아 보세요.':f===3?'문제를 풀면서 별표를 눌러 저장하세요.':'이 범위에는 아직 틀린 문제가 없어요.'):count===ALL?'선택한 '+size+'문항을 무작위로 한 번씩 풀어요. 중간에 나가도 이어서 풀 수 있어요.':size<count?'해당하는 '+size+'문항만 중복 없이 출제해요.':f===1?'9~14주차 교재의 핵심 개념을 중심으로 골랐어요.':f===2?'부분 정답도 포함합니다. 맞히면 오답에서 빠져요.':'시간 제한 없이 무작위로 풀 수 있어요.'}</p>
 <button class="primary full" ${size?'':'disabled'} onclick="begin()">${size?(count===ALL?size:Math.min(count,size))+'문항 '+(p?'새로 ':'')+'풀기':'풀 문제가 없어요'}</button>`)
}
function park(){
 if(data.run)data.paused[activeSlot()]=data.run
 delete data.run
}
function resume(w){
 dlg.close()
 if(activeSlot()!==w){park();data.run=data.paused[w];delete data.paused[w];save()}
 quiz()
}
function launch(w,f,count,ids,exam=false,examSeason=3){
 if(!ids.length)return setup(w,f,count)
 dlg.close()
 park()
 delete data.paused[slotFor(w,count,f)]
 const title=exam?'모의고사':(w?w+'주차':'전 주차')+' '+(f?modes[f]:count===ALL?'전체 풀기':'랜덤')
 data.run={scope:w,filter:f,limit:count,title,ids,pos:0,entries:{},exam,season:examSeason,draft:newDraft()}
 save();quiz()
}
function begin(confirmed=false){
 if(pending(slotFor(scope,limit,filter))&&!confirmed){
  modal(`<h2>새로 풀까요?</h2><p>이 범위에서 풀던 묶음만 교체돼요. 채점 기록과 다른 주차의 진도는 유지됩니다.</p><button class="primary full" onclick="begin(true)">새로 풀기</button><button class="secondary full" onclick="setup(scope,filter,limit)">돌아가기</button>`)
  return
 }
 drawSet(scope,filter,limit)
}
function drawSet(w,f,count,previous=[]){
 const ids=shuffle(pool(w,f)).map(q=>q.id)
 const ordered=ids.filter(x=>!previous.includes(x)).concat(ids.filter(x=>previous.includes(x)))
 launch(w,f,count,count===ALL?ordered:ordered.slice(0,count))
}
function repeatSet(kind){
 const {scope:w,filter:f,limit:c,ids,entries}=completed
 if(kind==='next')return drawSet(w,f,c,ids)
 const retry=kind==='wrong'
 launch(w,retry&&f!==PREDICT&&f!==HIGHLIGHTS?2:f,c,shuffle(ids.filter(x=>!retry||entries[x].ratio<1)))
}
// Existing stars win. An explicit false opts out for just this profile.
function isStarred(q){return data.stars?.[q.id]??studyHighlights.has(q.id)}
function starLabel(q){return isStarred(q)?'★ 별표 해제':'☆ 별표 추가'}
function questionTools(q){
 const info=studyHighlights.get(q.id)
 const label=info?(info.essay?'서술형 연계':'교재 강조'):q.core?'주요 문제':''
 return `<div class="qtools"><span class="${info?'emphasis':''}">${label}</span><button type="button" aria-pressed="${isStarred(q)}" onclick="toggleStar(this,'${q.id}')">${starLabel(q)}</button>${predictionButton(q.id)}</div>`
}
function emphasisNote(q){
 const info=studyHighlights.get(q.id)
 return info?`<aside class="emphasisNote"><b>${info.essay?'서술형 연계':'교재 강조'} · ${q.w}주차 ${info.pages}쪽</b><div>${info.reason}</div></aside>`:''
}
function toggleStar(btn,qid=data.run.ids[data.run.pos]){
 const q=getQ(qid),on=!isStarred(q)
 if(on||studyHighlights.has(qid))data.stars[qid]=on
 else delete data.stars[qid]
 btn.textContent=starLabel(q);btn.setAttribute('aria-pressed',String(on));save()
}


// Use the profile's existing save/sync cycle. A picture and a written question
// about the same concept are separate exercises, each with its own stable key.
function predicted(k){return !!data.predictions?.[k]}
function pictureKey(l,tile){return 'pic-'+l.code+'-'+tile[0]}
function predictionButton(k){
 const on=predicted(k)
 return `<button type="button" class="predict" data-predict="${k}" aria-pressed="${on}" onclick="togglePrediction(this)">${on?'✓ 예측함':'+ 출제 예측'}</button>`
}
function predictionLink(){
 return `<button class="bookLink predictionLink" onclick="predictions()"><span><b>내 출제 예측 <em data-pred-count>${Object.keys(data.predictions||{}).length}</em></b></span><span>예측한 문제만 다시 풀기 →</span></button>`
}
function togglePrediction(btn){
 const k=btn.dataset.predict,on=!predicted(k)
 data.predictions??={}
 if(on)data.predictions[k]=true
 else delete data.predictions[k]
 save()
 document.querySelectorAll('[data-predict="'+k+'"]').forEach(b=>{
  b.setAttribute('aria-pressed',String(on))
  b.textContent=on?'✓ 예측함':'+ 출제 예측'
 })
 document.querySelectorAll('[data-pred-count]').forEach(b=>b.textContent=Object.keys(data.predictions).length)
 if(view==='predictions'){
  const y=window.scrollY,expanded=[...document.querySelectorAll('.predictionGroup details[open]')].map(d=>d.dataset.week)
  predictions()
  document.querySelectorAll('.predictionGroup details').forEach(d=>d.open=expanded.includes(d.dataset.week))
  window.scrollTo(0,y)
 }else if(!dlg.open&&innerWidth>700&&btn.matches(':focus:not(:focus-visible)')){
  const input=$('#answer, #recallAnswer, [data-next]')
  if(input)input.focus({preventScroll:true})
 }
}
function predictedPictures(){
 return lessons.flatMap(l=>pictureLessons[l.code].slice(1)
  .filter(tile=>predicted(pictureKey(l,tile))).map(tile=>({l,tile})))
}
function predictionRow(k,title){
 return `<div class="predictionRow"><span>${escapeHTML(title)}</span>${predictionButton(k)}</div>`
}
function predictions(){
 const questions=pool(0,PREDICT),pics=predictedPictures(),essays=seasons.map((s,i)=>i).filter(i=>predicted('essay-'+i))
 const total=questions.length+pics.length+essays.length
 const paused=[0,9,10,11,12,13,14].map(w=>{
  const slot=slotFor(w,ALL,PREDICT),r=pending(slot)
  return r?`<button class="resume full" onclick="resume(${slot})">${escapeHTML(r.title)} 이어풀기 · ${r.pos+1}/${r.ids.length}</button>`:''
 }).join('')
 frame(`<div class="row learnTop"><button class="back" onclick="home()">학습실</button><button class="secondary" onclick="study()">그림 개념 공부</button></div>
 <div class="sectionTitle"><h2>내 출제 예측 · ${total}개</h2></div>
 <p>시험에 나올 것 같아 직접 고른 문제예요. 맞혀도 남아 있고, ‘✓ 예측함’을 다시 누르면 빠져요.</p>
 ${paused}
 ${!total?`<section class="box center"><h3>아직 표시한 문제가 없어요</h3><p>퀴즈나 개념 공부에서 ‘+ 출제 예측’을 눌러 보세요.</p><button class="primary" onclick="setup(0)">퀴즈 풀기</button></section>`:''}
 ${questions.length?`<section class="box predictionGroup"><div class="row wrap"><h3>단답형 · ${questions.length}문항</h3>
 <button class="primary" onclick="setup(0,PREDICT,ALL)">예측 문제 풀기</button></div>
 ${topics.map((t,j)=>{
  const qs=questions.filter(q=>q.w===j+9)
  return qs.length?`<details class="deep" data-week="${j+9}"><summary>${j+9}주차 · ${t} (${qs.length})</summary><button class="secondary full" onclick="setup(${j+9},PREDICT,ALL)">이 주차만 풀기</button>${qs.map(q=>predictionRow(q.id,q.q)).join('')}</details>`:''
 }).join('')}</section>`:''}
 ${pics.length?`<section class="box predictionGroup"><div class="row wrap"><h3>그림 · ${pics.length}문제</h3><button class="primary" onclick="startPredictedPictures()">그림 다시 풀기</button></div>
 ${pics.map(({l,tile})=>predictionRow(pictureKey(l,tile),l.week+'주차 · '+tile[1])).join('')}</section>`:''}
 ${essays.length?`<section class="box predictionGroup"><h3>별자리 서술형</h3>${essays.map(i=>`<div class="predictionRow"><button class="secondary" onclick="essay(${i})">${seasons[i].name}철 다시 그리기</button>${predictionButton('essay-'+i)}</div>`).join('')}</section>`:''}`,'predictions')
}
function historyHTML(){
 return data.history.length?data.history.slice(0,6).map(a=>`<div class="record row"><span>${escapeHTML(a.title)} <small>${new Date(a.when).toLocaleDateString('ko-KR')}</small></span><b>${escapeHTML(a.result)}</b></div>`).join(''):'<p>완료한 학습 기록이 여기에 표시됩니다.</p>'
}
function record(title,result){data.history.unshift({title,result,when:Date.now()});data.history.length=Math.min(20,data.history.length)}
function review(){
 frame(`<button class="back" onclick="home()">학습실</button><div class="sectionTitle"><h2>오답 노트 · ${wrong().length}문항</h2>${wrong().length?'<button class="primary" onclick="setup(0,2)">오답 다시 풀기</button>':''}</div>${wrong().map(q=>`<details class="box"><summary>${q.q}</summary>${questionTools(q)}${feedback(q,data.marks[q.id])}</details>`).join('')||'<div class="box">아직 오답이 없어요. 단답형 문제를 풀어 보세요.</div>'}`,'review')
}
function shuffle(list){
 let a=[...list]
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
function examIntro(){
 if(pending(15))return resume(15)
 modal(`<h2>모의고사</h2><p>연습용 단답형 18문항과 계절별 별자리 찾기 서술형 1문항을 풀어요. 시간 제한은 없어요.</p>
 <label for="examSeason">서술형 연습 계절</label>
 <select class="full" id="examSeason">${seasons.map((s,i)=>`<option value="${i}" ${i===3?'selected':''}>${s.name}철</option>`).join('')}</select>
 <button class="primary full" onclick="beginExam(Number($('#examSeason').value))">시험 시작</button>`)
}
function beginExam(examSeason=3){
 const list=topics.flatMap((_,i)=>shuffle(pool(i+9,0)).slice(0,3))
 launch(15,0,18,shuffle(list).map(q=>q.id),true,examSeason)
}
function norm(s){return String(s).normalize('NFKC').toLowerCase().replace(/1[⁄/]2/g,'0.5').replace(/1[⁄/]4/g,'0.25').replace(/km\/s/g,'').replace(/m\/s\^?/g,'m⁄s').replace(/km\/s|[·ㆍ !?()\-–_\s]/g,'').replace(/\.$/,'')}
function grade(q,text){
 const parts=String(text).split(/[,，、;\n]+/).map(norm).filter(Boolean)
 const items=q.answers.map(group=>group.map(norm))
 let rest=parts.join(''),hits=[]
 for(const group of items){
  const match=group.slice().sort((a,b)=>b.length-a.length).find(a=>items.length===1?rest===a:rest.includes(a))
  hits.push(!!match)
  if(match)rest=rest.replace(match,'')
 }
 rest=rest.replace(/과|와|및|하고/g,'')
 let n=hits.filter(Boolean).length
 const ratio=rest&&n===items.length?Math.max(0,(n-1)/items.length):n/items.length
 return {text,ratio,hits,extra:!!rest}
}
function feedback(q,a){
 const state=a.ratio===1?'정답':a.ratio?'부분 정답':'오답'
 return `<div class="feedback"><b class="${a.ratio===1?'good':'bad'}">${state}</b><p>내 답 · ${escapeHTML(a.text)||'미입력'}</p><div class="answers">${q.answers.map((g,j)=>`<span class="${a.hits[j]?'good':'bad'}">${a.hits[j]?'✓':'·'} ${g[0]}</span>`).join('')}</div><p>${q.note}</p><small>${q.ref}${a.extra?' · 정답 외 표현이 있어요.':''}</small>${emphasisNote(q)}<button type="button" class="learnPeek" onclick="peek('${q.id}')">관련 개념 보기</button></div>`
}
// Enter follows the purple action in the active layer, even after a tool
// button took focus. Use the actual button so form validation still runs.
document.addEventListener('keydown',e=>{
 if(e.key!=='Enter'||e.defaultPrevented||e.isComposing||e.keyCode===229||
    e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return
 const target=e.target
 if(target.isContentEditable||target.matches('textarea,select,summary,input:not(#answer):not(#recallAnswer)'))return
 if(e.repeat){e.preventDefault();return}
 // Respect an explicit cancel choice in a confirmation dialog.
 if(dlg.open&&target.matches('button.secondary'))return
 const layer=dlg.open?dlg:app
 const actions=[...layer.querySelectorAll('button.primary:enabled')].filter(b=>b.getClientRects().length)
 const action=actions.includes(target)?target:
  actions.find(b=>b.hasAttribute('data-next')||b.id==='done')||actions[0]
 if(!action)return
 e.preventDefault()
 action.click()
})
function quiz(){
 const r=data.run;if(!r)return home()
 if(r.pos===r.ids.length)return essay(r.season,true)
 const q=getQ(r.ids[r.pos]),a=r.entries[q.id]||{},answered=!!a.hits
 frame(`<button class="back" onclick="home()">학습실</button><section class="box question">
 <div class="row"><span class="small">${escapeHTML(r.title)}${r.scope>=9&&r.scope<=14?"":" · "+q.w+"주차"}</span><b>${r.pos+1} / ${r.ids.length+Number(!!r.exam)}</b></div>
 <progress max="${r.ids.length+Number(!!r.exam)}" value="${r.pos+1}"></progress>
 ${questionTools(q)}
 <h2>${q.q}</h2>
 <form id="response">${answered?feedback(q,a):`<input maxlength="180" id="answer" aria-label="단답형 답안" autocomplete="off" placeholder="${q.answers.length>1?'쉼표로 구분해 '+q.answers.length+'개 입력':'답을 입력하세요'}" value="${escapeHTML(a.text)}">`}
 <div class="actions">${r.pos>0?'<button type="button" class="secondary" onclick="move(-1)">이전</button>':''}
 ${!r.exam&&!answered?'<button class="secondary" type="button" onclick="check(true)">모르겠어요</button>':''}
 <button class="primary" ${answered?'data-next':''}>${r.exam||answered?(r.pos===r.ids.length-1?r.exam?'서술형 풀기':'결과 보기':'다음 문제'):'정답 확인'}</button></div></form></section>`,'quiz')
 if(!$('#response'))return
 if($('#answer')){
  $('#answer').oninput=e=>{r.entries[q.id]={text:e.target.value};save()}
  if(innerWidth>700)$('#answer').focus()
 }
 $('#response').onsubmit=e=>{e.preventDefault();if(answered||r.exam)move(1);else check(false)}
}
function check(skip){
 const r=data.run,q=getQ(r.ids[r.pos]),v=skip?'':$('#answer').value.trim()
 if(!skip&&!v)return toast('답을 입력하거나 모르겠어요를 눌러 주세요.')
 data.marks[q.id]=r.entries[q.id]=grade(q,v);save();quiz()
}
function move(d){
 const r=data.run;r.pos+=d
 if(!r.exam&&r.pos===r.ids.length)return finish()
 save();quiz()
}
function finish(){
 const r=data.run
 if(!r)return home()
 let score=0
 for(const qid of r.ids){
  let a=r.entries[qid]
  if(!a?.hits){a=r.entries[qid]=grade(getQ(qid),a?.text||'');data.marks[qid]=a}
  score+=a.ratio
 }
 const result=Number(score.toFixed(2))+' / '+r.ids.length
 record(r.title,result)
 if(r.exam)data.last={season:r.season,draft:r.draft}
 completed=r
 delete data.run;save(0)
 frame(`<section class="box center"><div class="small">${escapeHTML(r.title)} 완료</div><h1>${result}</h1><p>단답형 환산 점수 · 각 항목에 같은 부분 점수 적용</p>
 <div class="actions centered">${r.exam?'<button class="primary" onclick="essay(data.last.season,false,true)">서술형 답안 비교</button>':''}${r.exam?'':`${r.limit!==ALL&&pool(r.scope,r.filter).length?'<button class="primary" onclick="repeatSet(\'next\')">다음 랜덤 묶음</button>':''}<button class="secondary" onclick="repeatSet('same')">같은 문제 다시 풀기</button>${score<r.ids.length?'<button class="secondary" onclick="repeatSet(\'wrong\')">이번 오답만 다시 풀기</button>':''}`}<button class="secondary" onclick="review()">오답 노트</button><button class="secondary" onclick="home()">학습실</button></div></section><h2>단답형 풀이</h2>
 ${r.ids.map(qid=>`<details class="box"><summary>${r.entries[qid].ratio===1?'✓':'○'} ${getQ(qid).q}</summary>${questionTools(getQ(qid))}${feedback(getQ(qid),r.entries[qid])}</details>`).join('')}`,'result')
}
function essay(i,exam=false,last=false,show=false){
 season=i;reveal=show||last
 const s=seasons[i],draft=last?data.last.draft:exam?data.run.draft:(data.drafts[i]??=newDraft())
 frame(`<div class="row"><button class="back" onclick="home()">학습실</button></div>
 <div class="row wrap"><h2>${exam?'모의고사 · 19 / 19':last?'최근 모의고사 답안':'계절별 별자리 찾기'}</h2>
 ${exam||last?'':`<div class="tabs">${seasons.map((a,j)=>`<button class="${j===i?'chosen':''}" onclick="essay(${j})">${a.name}</button>`).join('')}</div>`}</div>
 <section class="box"><div class="qtools"><span class="emphasis">★ 서술형 1문항 · ${s.name}철</span>${predictionButton('essay-'+i)}</div>
 <h3>${s.name}철의 대표 별자리를 찾는 방법을 순서대로 설명하고, ${i===2?'기준 도형과 주변 별자리의 이름 및 상대 위치':'주요 1등성의 이름과 각 별이 속한 별자리의 상대 위치'}를 그림이나 글로 나타내세요.</h3>
 ${exam||last?'':`<p class="essayGuide">13주차 교재 ${s.page}~${s.page+1}쪽 · 네 계절은 같은 서술형 한 문제를 연습하기 위한 선택지예요.</p>`}
 <div class="split"><div><div class="row"><b>내 그림</b>${last?'':`<div><button id="undo">한 획 취소</button><button id="erase">지우기</button></div>`}</div>
 <canvas aria-label="별자리 그리기 영역" width="1200" height="720" id="pad"></canvas>
 <small>${last?'제출된 그림':'점을 찍거나 마우스와 손가락으로 선을 그리세요.'}</small></div>
 <div><label for="writing">내 서술형 답안</label><textarea maxlength="2200" id="writing" ${last?'readonly':''} placeholder="처음 찾을 별자리부터 시작해 별의 이름, 소속 별자리, 연결 순서를 써 보세요.">${escapeHTML(draft.text)}</textarea>
 <div class="actions">${exam?'<button class="secondary" onclick="move(-1)">이전</button><button class="primary" onclick="submitExam()">시험 제출</button>':last?'<button class="secondary" onclick="essay(season)">다시 연습하기</button>':`<button class="primary" onclick="essay(season,false,false,${!reveal});if(reveal)document.querySelector('#example').scrollIntoView({behavior:'smooth'})">${reveal?'예시 숨기기':'예시 답안과 비교'}</button>`}</div></div></div></section>
 ${reveal?`<section id="example" class="box"><div class="row wrap"><h2>${s.title}</h2><small>13주차 PDF ${s.page}~${s.page+1}쪽</small></div><div class="split"><div>${chart(i)}<button class="expand" onclick="bigChart(season)">위치도 확대</button><p class="small">교재 방향 기준 모식도 · 실제 각거리와 다릅니다.</p></div><div><b>예시 답안</b><p class="copy">${s.answer}</p><p>${s.tip}</p></div></div>
 <h3>스스로 채점하기</h3>${s.check.map((c,n)=>`<label class="tick"><input type="checkbox" ${draft.checks[n]?'checked':''}>${c}</label>`).join('')}
 <div class="actions"><button class="primary" id="done">채점 기록하기</button></div></section>`:''}
 ${!exam&&!last&&data.last?'<button class="secondary" onclick="essay(data.last.season,false,true)">최근 모의고사 답안 보기</button>':''}`,'essay')
 if(!$('#writing'))return
 if(last)$('#pad').style.pointerEvents='none'
 drawing(draft)
 $('#writing').oninput=e=>{draft.text=e.target.value;save()}
 document.querySelectorAll('.tick input').forEach((box,n)=>box.onchange=()=>{draft.checks[n]=box.checked;save()})
 if($('#done'))$('#done').onclick=()=>{record((last?'모의고사 ':'')+s.name+'철 서술형',draft.checks.filter(Boolean).length+' / 3');save(0);home()}
}
function bigChart(i){
 modal('<h2>'+seasons[i].title+'</h2><div class="pan">'+chart(i)+'</div><p class="small">작은 화면에서는 좌우로 밀어 보세요.</p>')
}
function submitExam(){
 const r=data.run,n=r.ids.filter(x=>!r.entries[x]?.text?.trim()).length
 modal(`<h2>모의고사를 제출할까요?</h2><p>미응답 단답형 ${n}문항 · 서술형 ${r.draft.text.trim()||r.draft.lines.length?'작성함':'미작성'}</p><button class="primary full" onclick="dlg.close();finish()">제출하고 채점하기</button><button class="secondary full" onclick="dlg.close()">계속 풀기</button>`)
}
profiles()
