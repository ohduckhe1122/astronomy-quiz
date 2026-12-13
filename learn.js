// Topic groups use the stable, zero-based question numbers within each week.
const chapters=[
[
['고대의 우주관',[0,16,17,18,19,20],
'고대 학자들은 하늘과 땅의 운동을 어떻게 구분했을까?',
'플라톤|하늘은 완전하다고 보았다. 속력이 바뀌지 않고 제자리로 돌아오는 등속 원운동이 완전한 운동이라고 생각했다.',
'아리스토텔레스|관찰과 분류를 중시했다. 달을 경계로 변화하는 지상계와 영원하다고 믿은 천상계를 나누었다. 물질은 온·냉, 건·습의 조합으로 설명했다.',
'자연 운동과 강제 운동|돌의 낙하는 본래 자리를 찾는 자연 운동, 사람이 수레를 밀어 움직이는 것은 외부 원인이 필요한 강제 운동으로 보았다.'],
['천동설과 지동설',[1,2,3,4,21,22,23,24,25],
'지구가 화성을 추월하면 화성은 배경 별에 대해 잠시 뒤로 움직이는 것처럼 보인다. 이것이 역행이다.',
'프톨레마이오스|『알마게스트』에 지구 중심 모형을 정리했다. 큰 원을 따라 움직이는 작은 원인 주전원으로 역행을 설명했다.',
'코페르니쿠스|『천구의 회전에 대하여』에서 태양 중심 모형을 제시했다. 행성의 공전 속도 차이로 역행을 설명했지만 궤도는 여전히 원이라고 보았다.',
'최대 이각과 연주시차|내행성이 태양에서 가장 멀어 보이는 각도가 최대 이각이다. 지구가 공전하면서 가까운 별이 먼 배경 별에 대해 위치가 달라져 보이는 현상을 연주시차라고 한다. 당시엔 측정하기 어려웠다.'],
['티코의 관측',[5,6,26,27,28,29],
'티코 브라헤는 맨눈으로 모은 자료를 남겼고, 케플러는 그 자료에서 법칙을 찾았다.',
'우라니보그 천문대|덴마크의 티코는 망원경 이전 시대에 각도 측정 기구를 이용해 정밀한 안시 관측을 했다.',
'초신성과 혜성|1572년 카시오페이아자리에 새 별이 나타났다. 혜성은 달보다 멀리 있을 수 있었다. 둘 다 달 너머 하늘은 변하지 않는다는 믿음을 흔들었다.',
'티코의 절충안|태양은 지구를 돌고, 다른 행성들은 태양을 돈다. 티코의 조수였던 요하네스 케플러가 관측 자료를 이어받았다.'],
['케플러의 세 법칙',[7,8,9,30,31],
'궤도의 모양, 운동 속도, 공전 주기 순서로 기억하자.',
'제1법칙 · 타원 궤도|태양은 타원의 두 초점 중 하나에 있다. 따라서 행성과 태양 사이의 거리가 달라진다.',
'제2법칙 · 면적 속도 일정|같은 시간에 태양과 행성을 잇는 선이 같은 면적을 쓸고 지나간다. 태양에 가장 가까운 근일점에서 가장 빠르다.',
'제3법칙 · 조화|같은 별을 돌 때 공전 주기 T와 궤도 장반경 a는 T² ∝ a³을 따른다. 장반경이 4배라면 주기의 제곱은 64배, 주기는 8배다.'],
['갈릴레이의 관측',[10,11,12,13,14,15,32,33,34,35],
'1609년 갈릴레이는 직접 만든 약 20배 망원경으로 하늘을 살폈다. 관측한 대상과 그 의미를 짝지어 외우자.',
'토성의 귀|갈릴레이의 1610년 관측 스케치에는 토성의 고리가 양옆에 작은 귀가 붙은 것처럼 나타난다.',
'금성과 태양|금성의 다양한 위상은 금성이 태양을 도는 모형으로 설명된다. 흑점의 이동은 태양 자전의 단서다.',
'달에서의 낙하 실험|아폴로 15호의 달 표면 실험은 공기 저항이 거의 없을 때 망치와 깃털이 함께 떨어지는 모습을 보여 줬다.',
'달과 은하수|달 표면에는 크레이터가 있고, 뿌옇던 은하수는 수많은 별로 나뉘어 보였다.',
'운동과 저서|운동을 유지될 수 있는 상태로 보았다. 『두 가지 주요한 우주 체계에 관한 대화』에서 살비아티가 코페르니쿠스의 입장을 대변한다.']
],[
['운동의 세 법칙',[1,2,3,17,18,19,20,21],
'알짜힘은 한 물체가 받는 모든 힘의 합이다. 어느 물체가 받는 힘인지부터 구별하자.',
'제1법칙 · 관성|알짜힘이 0이면 정지해 있거나 등속 직선 운동을 계속한다. 움직인다는 이유만으로 알짜힘이 필요한 것은 아니다.',
'제2법칙 · 가속도|F = ma이므로 a = F ÷ m이다. 질량 2 kg에 6 N이 작용하면 가속도는 3 m/s²다. 힘이 같을 때 질량이 두 배면 가속도는 절반이다.',
'제3법칙 · 작용과 반작용|손이 벽을 30 N으로 밀면 벽도 손을 반대 방향으로 30 N만큼 민다. 두 힘이 작용하는 물체가 달라 서로 상쇄되지 않는다.'],
['만유인력과 예측',[0,14,15,16,26],
'사과가 떨어지는 운동과 달이 지구를 도는 운동을 같은 중력 법칙으로 설명하는 것이 뉴턴 역학의 핵심이다.',
'만유인력|F = Gm₁m₂/r². 다른 조건이 같으면 질량 하나가 3배가 될 때 힘도 3배다. 거리가 2배가 되면 힘은 1/4로 줄어든다.',
'고전역학과 결정론|힘으로 가속도를 구하고, 속도와 위치 변화를 계산한다. 초기 조건과 법칙으로 미래를 예측할 수 있다는 생각은 결정론적 세계관으로 이어졌다.'],
['저서와 논쟁',[4,5,6,7,8,22,23,24,25,27,28,29,30],
'뉴턴의 두 책을 연도와 주제로 구분하자.',
'1687년 · 프린키피아|『자연철학의 수학적 원리』는 핼리의 권유로 출간됐다. 1권은 운동 법칙, 2권은 유체역학, 3권은 천체역학을 다룬다.',
'1704년 · 광학|프리즘으로 백색광이 여러 색의 혼합임을 보였다. 빛의 입자설을 주장했고 거울을 쓰는 반사망원경도 만들었다.',
'후크와 라이프니츠|후크와는 역제곱 법칙과 광학, 라이프니츠와는 미적분 우선권을 두고 논쟁했다. 뉴턴은 운동, 라이프니츠는 접선 문제에서 출발했다.',
'프랑스에 알린 인물|볼테르는 『뉴턴 철학의 개요』를 집필했고 샤틀레는 『프린키피아』를 번역했다.'],
['발견과 우주 팽창',[9,10,11,12,13,31,32,33],
'인물 문제에서는 관측한 천체나 발견한 현상을 먼저 떠올리자.',
'핼리 · 허셜 · 톰보|핼리는 약 76년 주기 혜성의 귀환을 예측했다. 윌리엄 허셜은 천왕성, 클라이드 톰보는 명왕성을 발견했다.',
'적색편이와 허블의 법칙|스펙트럼이 긴 파장 쪽으로 이동하는 것이 적색편이다. 먼 은하일수록 평균 후퇴 속도가 크다는 관측은 우주 팽창을 뒷받침한다. 뜨겁고 조밀한 초기 우주에서 시작했다는 설명이 빅뱅 이론이다.',
'아인슈타인과 호킹|아인슈타인의 노벨상과 연결할 개념은 빛을 받은 물질에서 전자가 방출되는 광전효과다. 블랙홀에서 예측한 복사는 호킹 복사다.']
],[
['우주 경쟁의 시작',[0,1,2,3,16,17,18,19],
'상상에서 인공위성으로 이어지는 순서에 주목하자.',
'1902년과 개척자들|무성영화 『달 세계 여행』은 유인 달 탐사보다 훨씬 먼저 나왔다. 러시아의 치올콥스키는 우주여행 가능성을 연구했고 미국의 고다드는 현대 로켓 개발을 개척했다.',
'1957년 · 소련|10월 4일 스푸트니크 1호가 최초의 인공위성으로 지구 궤도에 올랐다.',
'1958년 · 미국|미국 첫 인공위성 익스플로러 1호는 밴 앨런대 발견에 기여했다. 같은 해 미국 항공우주국 NASA가 출범했다.'],
['유인 비행과 달 착륙',[4,5,6,7,15,20,21,22,23,24,25,26],
'최초의 유인 궤도 비행, 우주 유영, 달 착륙은 각각 다른 사건이다.',
'1961년 · 가가린|보스토크 1호로 지구 궤도를 108분간 비행했다. 미국 최초 우주 비행은 앨런 셰퍼드다. 그해 케네디가 유인 달 탐사 목표를 제시했다.',
'1965년 · 레오노프|알렉세이 레오노프가 우주선 밖으로 나가 처음으로 우주 유영을 했다.',
'1969년 · 아폴로 11호|닐 암스트롱과 버즈 올드린은 달에 내리고 마이클 콜린스는 사령선에 남았다. 1972년 17호까지 총 여섯 번 착륙해 12명이 달을 걸었다.',
'아르테미스|아폴로 이후 다시 인간을 달에 보내는 미국 주도 탐사 계획이다.'],
['우주정거장과 우주왕복선',[8,9,13,27,28,32,33],
'우주정거장은 머무는 곳이고 우주왕복선은 사람과 장비를 운반했다.',
'살류트와 미르|1971년 소련의 살류트 1호가 최초의 우주정거장이다. 미르는 1986년부터 2001년까지 운영됐다.',
'ISS와 톈궁|ISS는 1998년부터 건설한 국제우주정거장이다. 중국의 톈궁은 하늘의 궁전이라는 뜻이다.',
'디스커버리와 허블|미국의 우주왕복선은 1981~2011년에 운용됐다. 1990년 디스커버리호가 지름 2.4 m 주거울을 갖춘 허블 우주망원경을 궤도에 올렸다.'],
['탐사선과 통신망',[10,11,12,14,29,30,31,34,35],
'탐사선의 목적지와 항법·통신 시스템의 역할을 짝지어 기억하자.',
'내행성과 화성|매리너 10호는 금성과 수성을 근접 탐사했고, 바이킹 1·2호는 화성에 착륙했다. 2019년 중국 창어 4호가 착륙한 곳은 달 뒷면이다.',
'보이저 1·2호|1977년 발사된 두 탐사선은 목성과 토성을 방문했다. 2호는 천왕성·해왕성에도 접근했다. 두 기 모두 골든 레코드를 실었다.',
'심우주 통신망 DSN|미국 골드스톤, 스페인 마드리드, 호주 캔베라가 지구 자전에 따라 교대로 먼 우주선과 교신한다.',
'위성 항법 GNSS|지구상의 위치를 파악하는 체계다. 미국 GPS, 러시아 GLONASS, 유럽연합 갈릴레오가 해당한다.']
],
[
['우주와 궤도',[0,1,2,3,14,15,16,17,19],
'우주에 도달하는 것과 지구를 계속 도는 것은 다르다. 높이와 속도를 구분하자.',
'우주의 경계|교재에서는 약 100 km를 기준으로 삼는다. 준궤도 비행은 지구를 한 바퀴 돌지 않고 돌아온다. 우주발사체가 실어 나르는 위성 등은 페이로드다.',
'제1우주속도|지표면에 가까운 이상적인 원궤도의 속력은 약 7.9 km/s, 즉 7,900 m/s다. 우주선과 내부 물체가 함께 자유 낙하하므로 미소중력을 경험한다.',
'제2우주속도|지표면에서 지구의 중력권을 벗어나는 데 필요한 속력은 약 11.2 km/s다. 두 속도의 차이는 3.3 km/s다.'],
['한국의 우주 개발',[4,5,6,7,13,18,20,21,22,23,24,25],
'우리별은 인공위성, 나로호와 누리호는 위성을 운반하는 발사체다.',
'우리별과 KSR|1992년 우리별 1호는 한국 최초 인공위성이다. 이듬해 KSR 1호는 과학 관측을 위해 발사됐다.',
'나로호 · KSLV Ⅰ|2013년 세 번째 시도에서 위성을 궤도에 올렸다. 나로우주센터는 전남 고흥군 외나로도에 있다.',
'누리호 · KSLV Ⅱ|2021년 첫 발사, 2022년 2차 발사에는 성능검증위성과 큐브위성 4기, 2023년 3차 발사에는 차세대 소형위성 2호와 큐브위성 7기가 실렸다.'],
['다누리의 달 탐사',[8,9,10,11,26,27,28,29,30,31,32],
'다누리가 달까지 돌아간 이유, 궤도에서 한 일, 지구와 연락한 방법을 순서대로 생각해 보자.',
'다누리 · KPLO|한국이 만든 첫 달 궤도선으로 달과 누리를 합친 이름이다. 2022년 미국에서 발사됐다.',
'약 4.5개월|연료를 절약하기 위해 먼 경로를 택했다. 달에 도착해서는 남북 극 부근을 지나는 극궤도를 돌며 관측했다.',
'임무와 교신|착륙 후보지 탐색, 자원 탐사, 자기장 관측이 핵심이다. 경기도 여주에 있는 지름 35 m 안테나로 심우주 통신을 한다.'],
['발사 비용과 위성망',[12,33],
'다시 쓰는 대상과 여러 개를 묶어 쓰는 대상을 구분하자.',
'재사용 발사체 · RLV|회수한 발사체를 다시 이용해 발사 비용을 줄이고 발사 기회를 늘리는 방식이다.',
'군집 위성|여러 위성이 하나의 체계처럼 임무를 수행한다. 위성이 많아지면 궤도 혼잡과 우주 환경에 미치는 영향도 고려해야 한다.']
],[
['망원경의 원리',[0,1,2,3,22,23,24,25],
'어두운 천체를 보려면 빛을 많이 모아야 하고, 붙어 보이는 두 별을 구분하려면 작은 각도 차이를 분간해야 한다.',
'굴절식 · 반사식 · 혼합식|굴절식은 렌즈를 쓴다. 파장에 따라 초점이 달라지는 색수차가 생길 수 있다. 반사식은 거울을 써서 대형화에 유리하고, 혼합식은 둘을 함께 쓴다.',
'구경과 성능|구경은 대물렌즈나 주거울의 지름이다. 집광력은 빛을 모으는 능력, 분해능은 가까운 두 대상을 나눠 보는 능력이다. 구경이 커지면 두 성능 모두 유리해진다.',
'경위대와 적도의|경위대는 상하·좌우로 움직인다. 적도의는 적경·적위를 기준으로 별의 일주 운동을 추적하기 좋다. 맨눈이나 접안렌즈로 직접 보는 것은 안시 관측이다.'],
['관측 대상과 천문대',[4,5,6,7,8,9,10,26,27,28,29],
'천체의 대표 특징과 관측 장비의 이름을 연결하자.',
'달과 행성|달은 매일 평균 약 50분씩 늦게 뜬다. 금성은 초저녁 서쪽이나 새벽 동쪽에서 밝고 위상이 변한다. 목성의 대적점은 붉은 타원, 토성의 카시니 간극은 고리 사이 어두운 틈이다.',
'메시에 목록과 광해|혜성과 혼동하기 쉬운 성운·성단·은하 등 110개가 메시에 목록이다. 인공조명으로 밤하늘이 밝아지는 광해는 어두운 천체의 관측을 방해한다.',
'지상 관측소|하와이 켁은 반사경 36개로 10 m 주거울을 이룬다. 칠레 파라날에는 VLT가 있다. 중국의 FAST는 지름 500 m 전파망원경이다.',
'제임스 웹|태양과 지구의 중력 및 공전 운동과 관련된 라그랑주점은 다섯 곳이다. 제임스 웹은 지구에서 약 150만 km 떨어진 L2 부근을 돈다.'],
['별의 밝기와 명명법',[11,12,13,30,31,32],
'같은 밝기의 전등도 멀면 어둡게 보인다. 별도 거리를 고려해야 실제 밝기를 비교할 수 있다.',
'겉보기 등급|지구에서 본 밝기다. 등급 숫자가 낮을수록 더 밝게 보인다.',
'절대등급|모든 별을 10파섹 거리에 놓았다고 가정한 밝기다. 거리의 영향을 제거한다.',
'88개 별자리|국제천문연맹이 정한 공식 별자리는 88개다. 바이어 명명법은 그리스 문자를 붙인다. 교재의 계절별 별자리는 그 계절 밤 9시 무렵 잘 보이는 별자리를 뜻한다.'],
...[[14,15,33,34,35],[16,17,36,37,38],[18,39],[19,20,21,40,41]].map((ids,i)=>[seasons[i].name+'철 별자리',ids,seasons[i].title,'찾는 순서|'+seasons[i].answer,'헷갈리기 쉬운 점|'+seasons[i].tip])
],[
['외계 문명과 신호',[0,1,2,3,4,14,15,16,17,18,19,20,21],
'외계 문명의 존재 가능성을 추정하는 일과 실제 신호를 찾는 일을 구별하자.',
'UFO와 증거|Unidentified Flying Object는 정체가 확인되지 않은 비행 물체다. 페루의 나스카 지상화나 목격담만으로 외계 생명의 존재가 확인되는 것은 아니다.',
'드레이크 방정식|우리 은하에서 교신 가능한 문명 수를 여러 요인을 곱해 추정한다. 입력값을 어떻게 잡느냐에 따라 결과가 달라진다.',
'SETI와 Wow!|SETI는 외계 지적 생명체를 찾는 활동이다. 전파망원경으로 탐색하던 중 1977년 궁수자리 방향에서 72초간 Wow! 신호가 검출됐다. 기원은 확인되지 않았다.'],
['지구에서 보낸 메시지',[5,6,7,8,22,23,24,25,26,27,28],
'금속판과 음반은 탐사선에 실었고, 아레시보 메시지는 전파로 보냈다.',
'파이오니아|1972년 10호와 1973년 11호에 지구와 인류를 설명하는 금속판을 실었다.',
'아레시보|1974년 전파망원경으로 구상성단 M13을 향해 지구의 정보를 보냈다. 1977년 수신된 Wow! 신호와 달리 지구에서 직접 송신했다.',
'보이저|1977년 1·2호에 실은 골든 레코드는 그림 115개와 55개 언어의 인사말, 자연의 소리와 음악을 담았다.',
'칼 세이건|과학 대중서 『코스모스』와 소설 『콘택트』를 썼고 탐사선에 실을 메시지 제작에도 참여했다.'],
['외계행성과 생명 조건',[9,10,11,12,13,29,30,31,32,33],
'별 주위에 행성이 있다는 것과 그 행성에 생명이 산다는 것은 서로 다른 질문이다.',
'케플러 우주망원경|2009~2018년 많은 항성의 밝기를 관측했다. 행성이 별 앞을 지나면 별빛이 조금 어두워진다. 주기적 밝기 감소가 행성 탐색의 단서다.',
'골디락스|너무 뜨겁거나 차갑지 않아 적절한 조건에서 물이 액체로 존재할 수 있는 환경을 가리키는 비유다.',
'물 · 대기 · 에너지|액체 물은 여러 물질을 녹이고 적당한 대기는 온도 유지와 방사선 차단에 기여한다. 이산화탄소는 온실 작용을 한다. 에너지원이 필요하지만 산소가 모든 생명에 필수인 것은 아니다.',
'태양계 환경|목성의 중력은 혜성과 소행성의 궤도에 영향을 준다. 초기 지구에 혜성이나 소행성이 유기물을 옮겼다는 가설도 있다.']
]]

const lessons=chapters.flatMap((parts,w)=>parts.map(([name,numbers,lead,...items],n)=>({
 name,week:w+9,n,code:w+'-'+n,lead,items:items.map(x=>x.split('|')),qs:numbers.map(k=>getQ(questionId(w,k))),sky:w===4&&n>=3?n-3:null
})))
const findLesson=q=>lessons.find(l=>l.qs.includes(q))
const bookIcon='<svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/></svg>'
function notes(){
 return data.learn??={lesson:lessons[0].code,read:{},memory:{}}
}
function currentLesson(){return lessons.find(l=>l.code===notes().lesson)||lessons[0]}
function learnLink(){
 const l=currentLesson()
 return `<button class="bookLink" onclick="study()"><span>${bookIcon}<b>그림 개념 공부</b></span><span>${Object.values(notes().read).filter(Boolean).length} / ${lessons.length}단원 · ${l.week}주차 ${l.name}</span></button>`
}
function noteBody(l){
 return `${pictureLesson(l)}
 <details class="deep predictionList"><summary>단답형 출제 예측 · ${l.qs.length}문항에서 고르기</summary>
 ${l.qs.map(q=>predictionRow(q.id,q.q)).join('')}</details>
 <details class="deep"><summary>시험 용어와 자세한 설명</summary><p class="lead">${l.lead}</p>
 ${l.sky===null?'':`<div class="skyStudy">${chart(l.sky)}<p>${seasons[l.sky].tip}</p></div>`}
 <dl>${l.items.map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
 <small>관련 자료 · ${[...new Set(l.qs.map(q=>q.ref.replace(l.week+'주차 PDF ','')))].join(' · ')}</small></details>`
}
function peek(qid){
 const l=findLesson(getQ(qid))
 modal(`<article class="reader compact"><span class="small">${l.week}주차 · 개념 공부</span><h2>${l.name}</h2>${noteBody(l)}<button class="secondary full" onclick="dlg.close()">풀이로 돌아가기</button></article>`)
 dlg.scrollTop=0
}
function starCardsButton(week,kind){
 const n=pool(week,3).length
 const label=`★ ${week?week+'주차 ':''}별표 암기 카드 · ${n}장`
 const hint=n?'전 주차 내 별표만 섞어서 보기':'문제에서 ☆ 별표 추가를 눌러 보세요'
 return `<button class="starCards ${kind}" onclick="cards('stars',null,${week})" ${n?'':'disabled'}>${kind==='home'?`<div><b>${label}</b><span>${hint}</span></div>`:label}</button>`
}
function study(code){
 dlg.close()
 if(code&&notes().lesson!==code){notes().lesson=code;save()}
 const l=currentLesson(),a=notes(),read=a.read[l.code],again=bank.filter(q=>a.memory[q.id]===-1),known=l.qs.filter(q=>a.memory[q.id]===1).length
 const units=lessons.filter(u=>u.week===l.week)
 frame(`<div class="row learnTop"><button class="back" onclick="home()">학습실</button><button class="secondary" onclick="searchStudy()">개념 검색</button></div>
 <div class="row wrap"><h2>그림 개념 공부</h2><div class="reviewCards">${starCardsButton(0,'allWeeks')}<button class="resume" onclick="cards('again')" ${again.length?'':'disabled'}>다시 볼 카드 ${again.length}</button></div></div>
 ${predictionLink()}
 <nav class="studyTabs" aria-label="공부할 주차">${topics.map((t,j)=>`<button aria-pressed="${j+9===l.week}" onclick="study('${j}-0')">${j+9}주차</button>`).join('')}</nav>
 <div class="learnLayout"><nav aria-label="단원" class="units"><h3>${topics[l.week-9]}</h3>${units.map(u=>`<button aria-pressed="${u===l}" onclick="study('${u.code}')">${u.name} ${a.read[u.code]?'✓':''}</button>`).join('')}
 <button class="allCards" onclick="cards('week')">이번 주 암기 카드 ${pool(l.week,0).length}장</button>
 ${starCardsButton(l.week,'allCards')}</nav>
 <article class="reader box"><div class="row"><small>${l.week}주차 · ${l.n+1} / ${units.length}단원</small><button aria-pressed="${!!read}" class="mark" onclick="markRead()">${read?'✓ 읽음':'읽음 표시'}</button></div>
 <h2>${l.name}</h2>${noteBody(l)}
 <div class="actions"><button class="primary" onclick="cards('unit')">암기 카드 · ${known}/${l.qs.length}</button><button class="secondary" onclick="cards('test')">관련 문제 ${l.qs.length}개 풀기</button></div>
 <button class="nextUnit full" onclick="nextLesson()">${l===lessons.at(-1)?'읽고 학습실로 돌아가기':'읽고 다음 단원으로'}</button></article></div>`,'learn')
}
function markRead(){
 const a=notes(),l=currentLesson()
 a.read[l.code]=!a.read[l.code];save()
 const btn=$('.mark');btn.textContent=a.read[l.code]?'✓ 읽음':'읽음 표시';btn.setAttribute('aria-pressed',String(a.read[l.code]))
 $('.units [aria-pressed=true]').textContent=l.name+(a.read[l.code]?' ✓':'')
}
function nextLesson(){
 const l=currentLesson(),next=lessons[lessons.indexOf(l)+1]
 notes().read[l.code]=true;save()
 next?study(next.code):home()
}
function searchStudy(){
 modal('<h2>개념 검색</h2><input id="term" autofocus autocomplete="off" aria-label="검색어" placeholder="예) 리겔, 만유인력, 다누리"><div id="matches"></div>')
 const input=$('#term')
 input.oninput=()=>{
  const word=norm(input.value.trim())
  const hits=lessons.filter(l=>norm([l.name,topics[l.week-9],l.lead,...pictureLessons[l.code].flat(),...l.items.flat(),...l.qs.flatMap(q=>[q.q,q.answers.flat().join(' ')])].join(' ')).includes(word))
  $('#matches').innerHTML=hits.map(l=>`<button onclick="study('${l.code}')"><small>${l.week}주차</small> ${l.name}</button>`).join('')||'<p>검색 결과가 없어요. 별 이름이나 핵심 용어로 찾아보세요.</p>'
 };input.oninput()
}
let deck=null
function cards(mode,ids,week=0){
 dlg.close()
 const l=currentLesson()
 const list=ids?ids.map(getQ):mode==='stars'?pool(week,3):mode==='week'?pool(l.week,0):mode==='again'?bank.filter(q=>notes().memory[q.id]===-1):l.qs
 if(!list.length)return study()
 deck={mode,ids:shuffle(list.map(q=>q.id)),index:0,miss:[],good:0}
 studyCard()
}
function studyCard(){
 const {mode,ids,index,miss,good}=deck,test=mode==='test',q=getQ(ids[index])
 const title=test?'관련 문제':mode==='again'?'다시 볼 카드':mode==='stars'?'★ 별표 암기 카드':'암기 카드'
 const bar=`<button class="back" onclick="study()">개념 공부</button>`
 if(!q){
  const keep=id=>mode!=='stars'||isStarred(getQ(id))
  deck.retry=miss.filter(keep)
  deck.repeat=ids.filter(keep)
  frame(`${bar}<section class="box center"><p class="small">${title} 완료</p><h2>${test?'정답':'외운 카드'} ${good} / ${ids.length}</h2>
  ${deck.repeat.length<ids.length?'<p>별표를 해제한 카드는 다음 복습에서 빠져요.</p>':''}<div class="actions centered">
  ${deck.retry.length?`<button class="primary" onclick="cards(deck.mode,deck.retry)">다시 보기 · ${deck.retry.length}개</button>`:''}<button class="secondary" onclick="study()">단원으로 돌아가기</button>${deck.repeat.length?`<button class="secondary" onclick="cards(deck.mode,deck.repeat)">한 번 더</button>`:''}</div></section>`,'learn')
  return
 }
 frame(`${bar}<section class="box question memory"><div class="row"><span class="small">${q.w}주차 · ${title}</span><b>${index+1} / ${ids.length}</b></div>
 <progress value="${index+1}" max="${ids.length}"></progress>${questionTools(q)}<h2>${q.q}</h2>
 <div id="recalled">${test?`<form id="trial"><input id="recallAnswer" maxlength="180" aria-label="단답형 답안" placeholder="${q.answers.length>1?'쉼표로 구분해 '+q.answers.length+'개 입력':'답을 입력하세요'}" autocomplete="off"><div class="actions"><button type="button" class="secondary" onclick="revealCard('')">모르겠어요</button><button class="primary">채점하기</button></div></form>`:'<p>먼저 답을 말해 본 뒤 확인하세요.</p><button class="primary full" onclick="revealCard()">답 보기</button>'}</div></section>`,'learn')
 if(test){
  $('#trial').onsubmit=e=>{e.preventDefault();revealCard($('#recallAnswer').value.trim())}
  if(innerWidth>700)$('#recallAnswer').focus()
 }
}
function revealCard(text){
 const q=getQ(deck.ids[deck.index]),node=$('#recalled')
 if(deck.mode==='test'){
  const a=grade(q,text)
  data.marks[q.id]=a
  notes().memory[q.id]=a.ratio===1?1:-1
  save()
  node.innerHTML=feedback(q,a)+`<button class="primary full" data-next onclick="rateCard(${a.ratio===1})">${deck.index+1===deck.ids.length?'결과 보기':'다음 문제'}</button>`
 }else{
  node.innerHTML=`<div class="feedback"><h2 class="good">${q.answers.map(g=>g[0]).join(' · ')}</h2><p>${q.note}</p><small>${q.ref}</small>${emphasisNote(q)}<button class="learnPeek" onclick="peek('${q.id}')">그림으로 이해하기</button></div><div class="actions"><button class="secondary" onclick="rateCard(false)">다시 볼래요</button><button class="primary" onclick="rateCard(true)">외웠어요</button></div>`
 }
}
function rateCard(ok){
 const qid=deck.ids[deck.index++]
 if(ok)deck.good++;else deck.miss.push(qid)
 notes().memory[qid]=ok?1:-1;save()
 studyCard()
}
