// Each picture pairs a concrete clue with the term to write in a short answer.
const pictureLessons={
'0-0': ['아리스토텔레스의 옛 생각을 떠올려 봐. 달 아래는 바뀌고, 달 위는 변하지 않아.',
 ['moon','달','아리스토텔레스는 이 천체를 기준으로 세상을 위아래로 나눴어.'],
 ['fall','자연 운동','손을 놓자 돌이 툭 떨어져. 옛날에는 제자리로 돌아간다고 생각했어.'],
 ['cart','강제 운동','가만히 있는 수레를 누가 밀어서 움직이게 해.']],
'0-1': ['옛날 모형에서 누가 가운데 서 있는지 봐. 천동은 하늘이, 지동은 지구가 움직인다는 뜻이야.',
 ['geo','천동설','프톨레마이오스는 지구를 가운데 두고 태양이 돈다고 생각했어.'],
 ['helio','지동설','코페르니쿠스는 지구도 태양 둘레를 돈다고 설명했어.'],
 ['back','역행','빠른 버스가 옆 차를 앞지를 때처럼, 행성이 잠깐 뒤로 가는 것처럼 보여.']],
'0-2': ['티코는 눈으로 기록했고, 케플러는 그 기록에서 규칙을 찾아냈어.',
 ['eye','안시 관측','티코가 망원경 없이 눈으로 별의 위치를 살폈어.'],
 ['nova','초신성','1572년 카시오페이아자리에 갑자기 아주 밝은 별이 나타났어.'],
 ['comet','혜성','긴 꼬리가 달린 이 천체가 달보다 멀리 있어도 보인다는 걸 알아냈어.']],
'0-3': ['케플러의 법칙은 모양, 빠르기, 한 바퀴 도는 시간 순서로 외워 봐.',
 ['oval','타원 궤도','행성은 길쭉한 원을 따라 돌아. 태양은 한쪽으로 치우쳐 있어.'],
 ['area','면적 속도 일정','같은 시간에 같은 넓이를 쓸어. 그래서 태양에 가까울 때 더 빨라.'],
 ['period','조화의 법칙','같은 태양을 돌 때 궤도의 긴 반지름이 4배면 한 바퀴 도는 시간은 8배야.']],
'0-4': ['귀처럼 보인 건 토성의 고리, 달처럼 모양이 바뀌는 건 금성, 흑점이 움직이는 건 태양!',
 ['saturn','토성','갈릴레이의 초기 망원경으로 보니 양옆에 작은 귀가 붙어 있는 것 같았어.'],
 ['phases','금성의 위상 변화','금성이 태양을 돌면 지구에서 보이는 밝은 부분의 모양이 바뀌어.'],
 ['spots','태양의 자전','며칠 뒤 검은 점이 옆으로 옮겨 갔어. 태양도 스스로 돈다는 단서야.'],
 ['drop','아폴로 15호','달에서 망치와 깃털을 함께 떨어뜨린 임무야. 첫 유인 달 착륙은 11호였어.']],
'1-0': ['그대로 가면 관성, 밀어서 속도가 바뀌면 가속도, 서로 밀면 작용과 반작용!',
 ['coast','관성','힘이 서로 균형을 이루면 움직이던 공은 같은 빠르기로 곧장 가.'],
 ['cart','가속도','같은 수레를 더 세게 밀수록 속도가 더 빨리 변해. 1초마다 속도가 얼마나 바뀌는지 봐.'],
 ['push','작용과 반작용','두 사람이 서로 손을 밀면 둘 다 뒤로 밀려. 두 힘은 크기가 같고 방향이 반대야.']],
'1-1': ['사과가 떨어지고 달이 지구를 도는 데는 같은 힘이 작용해.',
 ['apple','만유인력','지구와 사과처럼 질량이 있는 물체끼리는 서로 끌어당겨.'],
 ['distance','거리의 제곱','물체 사이를 2배로 벌리면 끌어당기는 힘은 2×2로 나눈 4분의 1이 돼.'],
 ['predict','결정론','현재 위치와 운동 상태, 힘을 정확히 알면 미래 위치도 계산할 수 있다는 생각이야.']],
'1-2': ['뉴턴의 책은 두 권부터 기억해. 운동과 중력은 프린키피아, 빛과 색은 광학!',
 ['book','프린키피아','1687년에 나온 책이야. 핼리의 도움으로 운동과 중력의 법칙을 세상에 알렸어.'],
 ['prism','광학','1704년에 나온 책이야. 프리즘을 지난 흰빛이 무지개색으로 갈라져.'],
 ['curve','라이프니츠','곡선에 닿는 직선을 연구했고 뉴턴과 미적분을 누가 먼저 만들었는지 다퉜어.']],
'1-3': ['핼리는 돌아오는 혜성, 허셜은 천왕성, 허블은 멀어지는 은하야.',
 ['comet','핼리','전에 왔던 혜성이 약 76년 뒤에 다시 온다고 계산했어.'],
 ['uranus','허셜','망원경으로 천왕성을 발견했어. 명왕성을 발견한 사람은 톰보야.'],
 ['galaxies','허블','먼 은하일수록 평균적으로 더 빨리 멀어진다는 관계를 알아냈어.']],
'2-0': ['첫 인공위성은 소련이 1957년에, 미국이 1년 뒤인 1958년에 띄웠어.',
 ['sputnik','스푸트니크 1호','소련이 1957년에 쏘아 올린 세계 최초의 인공위성이야.'],
 ['belts','익스플로러 1호','미국의 첫 인공위성이야. 지구 둘레에 입자가 모여 있는 밴 앨런대를 찾는 데 도움을 줬어.'],
 ['globe','NASA','1958년에 만들어진 미국 항공우주국의 영어 이름을 줄인 말이야.']],
'2-1': ['1961년엔 타고, 1965년엔 나가고, 1969년엔 달에 내렸어.',
 ['capsule','가가린','보스토크 1호 안에서 108분 동안 비행했어. 인류 최초로 우주에서 지구를 한 바퀴 돌았어.'],
 ['spacewalk','레오노프','안전줄을 연결하고 우주선 밖으로 나왔어. 첫 우주 유영이야.'],
 ['boots','아폴로 11호','암스트롱과 올드린은 달을 걸었고, 콜린스는 달 주위를 도는 사령선에 남았어.']],
'2-2': ['정거장은 우주에서 지내는 집, 왕복선은 그 집을 오가는 버스라고 생각해 봐.',
 ['station','살류트 1호','1971년 소련이 만든 세계 최초의 우주정거장이야.'],
 ['iss','ISS','여러 나라가 1998년부터 함께 만든 국제우주정거장이야.'],
 ['scope','허블 우주망원경','1990년 디스커버리호가 싣고 간 우주의 커다란 카메라야.']],
'2-3': ['목적지부터 떠올려. 화성에 내린 건 바이킹, 멀리 떠난 건 보이저야.',
 ['mars','바이킹','붉은 행성인 화성에 착륙해 땅을 살폈어.'],
 ['voyager','보이저','1호와 2호가 목성·토성을 봤고, 2호는 천왕성·해왕성까지 갔어.'],
 ['dish','DSN','지구가 돌아가도 먼 탐사선과 통신할 수 있게 지상국 세 곳이 번갈아 연락해.'],
 ['gps','GNSS','여러 위성의 신호로 지구에서 내 위치를 찾아. 미국 GPS가 한 예야.']],
'3-0': ['100은 높이, 7.9는 한 바퀴, 11.2는 탈출!',
 ['alt','100 km','교재에서 우주가 시작된다고 보는 높이야. 여기까지 올라가도 다시 떨어질 수 있어.'],
 ['round','7.9 km/s','지표면 가까이에서 공기가 없다고 할 때, 지구를 둥글게 도는 속력이야. 제1우주속도라고 해.'],
 ['escape','11.2 km/s','지표면에서 출발해 지구의 중력을 벗어날 수 있는 속력이야. 제2우주속도라고 해.']],
'3-1': ['우리별은 위성이고, 나로호와 누리호는 위성을 우주로 데려다주는 운반 수단이야.',
 ['sat','우리별 1호','1992년 우주로 간 우리나라 첫 인공위성이야.'],
 ['island','나로호','KSLV Ⅰ. 2013년 세 번째 도전에서 위성을 궤도에 올렸어. 발사장은 고흥 외나로도에 있어.'],
 ['fleet','누리호','KSLV Ⅱ. 2022년 2차 발사 때 작은 큐브위성 4기, 2023년 3차 때는 7기를 실었어.']],
'3-2': ['다누리는 달 주위를 돌며 사진을 찍어. 누리호는 위성을 실어 나르는 역할이야.',
 ['detour','연료 절약','먼 길로 약 4개월 반을 돌아간 덕분에 아낄 수 있었던 거야.'],
 ['polar','극궤도','달의 북극과 남극 근처를 지나는 길이야. 착륙할 곳과 자원, 자기장을 살폈어.'],
 ['dish','여주','다누리와 연락하는 지름 35 m짜리 큰 안테나가 있는 경기도 도시야.']],
'3-3': ['하나를 여러 번 쓰는지, 여러 개가 한 팀이 되는지 구분해 봐.',
 ['reuse','재사용 발사체','한 번 쓰고 버리지 않고 다시 써서 비용을 줄여. 영어로 RLV야.'],
 ['fleet','군집 위성','위성 여러 개가 한 팀처럼 움직여서 함께 일을 해.'],
 ['parcel','페이로드','우주로 운반하는 짐을 가리키는 말이야. 인공위성이나 탐사선이 여기에 해당해.']],
'4-0': ['돋보기처럼 빛을 꺾으면 굴절, 거울처럼 빛을 튕기면 반사!',
 ['lens','굴절식','렌즈로 빛을 꺾어 모아. 색마다 초점이 다를 수 있는데 이를 색수차라고 해.'],
 ['mirror','반사식','오목거울에 빛을 튕겨 모아. 큰 망원경을 만들기 좋아.'],
 ['bucket','집광력','빛을 얼마나 많이 모으는지 뜻해. 큰 양동이가 비를 더 많이 받는 것과 같아.'],
 ['dots','분해능','붙어 보이던 별 두 개를 따로 볼 수 있는 능력이야.']],
'4-1': ['목성은 빨간 점, 토성은 고리의 틈, 제임스 웹은 L2!',
 ['jupiter','대적점','목성에 보이는 커다란 붉은 타원 모양의 소용돌이야.'],
 ['saturn','카시니 간극','토성 고리 사이에 있는 어두운 틈이야.'],
 ['webb','L2','제임스 웹 우주망원경이 도는 곳이야. 지구에서 약 150만 km 떨어져 있어.']],
'4-2': ['가까운 손전등이 더 밝아 보이지? 진짜 밝기를 비교하려면 같은 거리에 놓아야 해.',
 ['near','겉보기 등급','지금 지구에서 눈에 보이는 밝기야. 가까운 별은 더 밝아 보일 수 있어.'],
 ['equal','절대등급','별들을 모두 10파섹 거리에 놓았다고 생각하고 밝기를 비교해.'],
 ['dipper','88개','국제천문연맹이 정한 별자리의 수야. 별 이름에 α, β 같은 글자를 붙이는 건 바이어 명명법이야.']],
'4-3': ['국자 손잡이를 따라 아·스, 옆에 데! 아크투루스와 스피카를 잇고 데네볼라로 삼각형을 닫아.',
 [1,'아크투루스','북두칠성 손잡이를 따라 휘어 가면 처음 만나는 목동자리의 별이야.'],
 [2,'스피카','같은 방향으로 더 휘어 가면 만나는 처녀자리의 별이야.'],
 [3,'데네볼라','앞의 두 별 옆에서 봄의 삼각형을 완성하는 사자자리의 별이야.']],
'4-4': ['베·데·알로 세 꼭짓점을 외워. 거문고를 타는 직녀, 십자가 모양 백조, 독수리를 탄 견우!',
 [1,'베가','세 별 중 가장 밝아. 거문고자리의 직녀성이야.'],
 [0,'데네브','십자가처럼 생긴 백조자리를 찾아봐. 백조의 꼬리 쪽 별이야.'],
 [2,'알타이르','남은 꼭짓점에 있는 독수리자리의 견우성이야.'],
 [3,'안타레스','삼각형 밖 남쪽 낮은 곳에 있는 전갈자리의 붉은 별이야.']],
'4-5': ['큰 네모 한 귀퉁이에서 뿔 두 줄을 따라가 봐. 페·안·페 순서야.',
 [1,'페가수스자리','가을 하늘에서 먼저 찾을 커다란 네모야.'],
 [2,'안드로메다자리','네모 한쪽에서 두 줄로 뻗어 나오는 뿔 모양이야.'],
 [3,'페르세우스자리','그림에서 뿔을 따라 왼쪽으로 더 가면 만나는 별자리야.']],
'4-6': ['리·알·카 / 폴·프·시. 오리온의 리겔에서 반시계로 돌고 다시 리겔로 돌아와!',
 [0,'리겔','나란한 세 별로 오리온자리를 찾아. 그림 오른쪽 아래 출발점이야.'],
 [1,'알데바란','리겔에서 오른쪽 위로 올라가 만나는 황소자리의 별이야.'],
 [2,'카펠라','더 올라가면 마차부자리의 별이 있어. 그림 오른쪽 맨 위야.'],
 [3,'폴룩스','왼쪽 위에 있는 쌍둥이자리의 별이야.'],
 [4,'프로키온','왼쪽으로 내려오면 보이는 작은개자리의 별이야.'],
 [5,'시리우스','아래쪽 큰개자리의 별이야. 여기서 리겔을 이으면 육각형이 닫혀.']],
'5-0': ['얼마나 있을까 계산하는 일과 실제로 신호를 듣는 일을 나눠 생각하자.',
 ['math','드레이크 방정식','우리 은하에 서로 연락할 수 있는 문명이 몇이나 될지 어림하는 식이야.'],
 ['dish','SETI','우주에서 온 전파 등을 살펴 지적 생명체의 흔적을 찾는 활동이야.'],
 ['wave','Wow! 신호','1977년 궁수자리 쪽에서 72초 동안 잡힌 신호야. 누가 보냈는지는 몰라.']],
'5-1': ['파이오니아는 금속판, 보이저는 음반, 아레시보는 전파를 보냈어.',
 ['plate','파이오니아','10호와 11호에는 지구와 사람을 소개하는 그림을 새긴 금속판을 실었어.'],
 ['record','보이저','금빛 음반에 그림 115개와 55개 언어의 인사를 담았어. 이름은 골든 레코드야.'],
 ['broadcast','아레시보','1974년 지구에서 M13이라는 둥근 별 무리를 향해 전파를 보냈어.']],
'5-2': ['별빛이 살짝 어두워지면 행성을 의심하고, 그 행성에 물이 있을 수 있는지 따져 봐.',
 ['transit','케플러','행성이 별 앞을 지날 때 별빛이 조금씩 어두워지는 걸 찾던 우주망원경이야.'],
 ['gold','골디락스','너무 뜨겁지도 차갑지도 않아 물이 얼거나 끓지 않고 액체로 있을 수 있는 환경을 떠올려.'],
 ['water','액체 상태의 물','여러 물질을 녹여 생명 활동을 도와. 적당한 대기와 에너지도 중요해.']]
}
// Compact vector scenes stay legible at phone size. Labels are real HTML below each scene.
function sketch(kind){
 const gold='#ffcf63',ice='#91dfff',mint='#71e7c7',white='#f5f4ff',ink='#172449',pink='#ff9b89',violet='#ae9eff'
 const circ=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const ring=(x,y,a,b=a,c='#90b6f0')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" stroke="${c}" stroke-width="1.7" fill="none"/>`
 const path=(d,c=white,f='none',n=2.5)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round"/>`
 const rect=(x,y,w,h,c,r=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`
 const txt=(x,y,t,c=white,z=15)=>`<text text-anchor="middle" font-size="${z}" font-weight="800" fill="${c}" x="${x}" y="${y}">${t}</text>`
 const g=(x,y,s,v,a=0)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${v}</g>`
 const star=(x,y,r,c=gold)=>g(x,y,r/10,path('M0-11Q1-1 9 0Q1 1 0 11Q-1 1-9 0Q-1-1 0-11','none',c))
 const map=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const sun=(x,y,r)=>circ(x,y,r*1.32,'#ffaf3326')+circ(x,y,r,'#ff953d')+circ(x-1,y-1,r*.85,gold)+circ(x-r*.28,y-r*.32,r*.35,'#ffe898')
 const earth=(x,y,r)=>g(x,y,r/24,circ(0,0,24,'#4884eb')+path('M-21-7Q-15-23 1-22L-6-15L1-10L-7-3L-8 8L-17 2ZM2 4L11-3L22 1L15 12L5 20L8 10Z','none',mint)+path('M-13-13Q-7-20 2-19',white,'none',2))
 const moon=(x,y,r)=>g(x,y,r/24,circ(0,0,24,'#a6aed3')+circ(-2,-2,21,'#edf0fe')+circ(-7,-7,6,'#c8cde3')+circ(8,8,5,'#c8cde3')+circ(11,-8,3,'#c8cde3'))
 const panel=rect(-18,-10,36,20,'#627edd')+path('M-8-10V10M3-10V10M13-10V10M-18 0H18',ice,'none',1.2)
 const sat=(x,y,s=.8,a=-18)=>g(x,y,s,path('M-42 0H42',gold)+g(-33,0,1,panel)+g(33,0,1,panel)+rect(-12,-15,24,30,white,5)+rect(-8,-10,16,19,gold)+path('M0-15V-22M-9-22Q0-11 9-22Z',white,ice),a)
 const ship=(x,y,s=1)=>g(x,y,s,path('M-16 12L-10-9Q0-16 10-9L16 12Z',white,white)+rect(-19,11,38,6,pink)+circ(0,-1,7,'#485b98')+circ(-2,-3,2,ice))
 const person=(x,y,s=1,a=0)=>g(x,y,s,path('M-10 6L-20-3M10 6L21-6M-5 17L-9 31M5 17L10 31',white,'none',8)+rect(-12,-2,24,24,white,6)+rect(-8,4,16,10,'#93a4ce')+circ(-3,9,2,pink)+circ(0,-14,15,white)+rect(-12,-21,24,16,ink,7)+path('M-7-16L-3-18',ice),a)
 const dish=(x,y,s)=>g(x,y,s,path('M-19 25H19M-11 24L2-3L11 24',white)+path('M-23-23Q-29 19 21 7Z',ice,'#a2b9e9')+path('M-23-23L8-21L21 7',white)+circ(8,-21,3,gold)+path('M16-26Q21-24 21-18M22-33Q32-28 31-17',gold))
 const arrow=(x,y,L,a=0,c=gold)=>g(x,y,1,path('M0 0H'+L+'m-6-5 6 5-6 5',c,'none',3),a)
 const jupiter=g(77,53,1.06,circ(0,0,31,'#e19567')+path('M-24-16Q0-10 24-16M-28-5Q0 1 28-5M-26 12Q0 17 26 12','#ffe7ad','none',6)+path('M-17 23Q0 26 17 23','#f3bd92','none',4)+g(12,10,1,'<ellipse rx="10" ry="5" fill="#be473e"/>'))
 const book=rect(48,17,57,73,violet,6)+rect(50,79,55,9,white)+rect(51,17,7,63,'#7b68cc')+star(81,40,14,gold)+path('M67 60H96M70 68H92',white)
 const lens=path('M65 15Q44 52 65 89Q86 52 65 15Z',ice,'#93ddff55')
 const orbit=ring(76,52,58,34)
 const comet=path('M28 80Q58 36 135 12Q91 36 84 50L118 42Q77 60 48 85Z','none','#84b2e5')+path('M39 75L104 29L51 74','none',white)+moon(40,76,15)
 let v=''
 switch(kind){
 case 'moon':v=earth(75,117,59)+moon(74,37,20)+path('M10 37H49M99 37H140',violet)+star(22,15,9)+star(131,17,8);break
 case 'fall':v=path('M15 86H134',mint)+circ(58,16,10,'#ffffff42')+circ(58,42,10,'#ffffff77')+moon(58,75,11)+arrow(88,19,55,90);break
 case 'cart':v=rect(49,36,58,34,gold,6)+rect(55,42,46,7,'#ffe9ad')+circ(60,75,10,violet)+circ(96,75,10,violet)+path('M22 86H132',ice)+arrow(9,51,34,0,pink)+arrow(110,51,30);break
 case 'geo':v=orbit+earth(76,52,20)+sun(125,34,13);break
 case 'helio':v=orbit+sun(76,52,18)+earth(125,34,13);break
 case 'back':v=path('M12 79C64 63 126 44 95 39C56 32 35 84 100 43L136 18',ice)+arrow(87,39,19,165)+circ(64,51,7,pink)+star(118,74,9);break
 case 'eye':v=path('M21 53Q73-14 129 53Q73 117 21 53Z',white,white)+circ(75,53,24,ice)+circ(75,53,17,ink)+star(70,48,11)+star(121,20,8);break
 case 'nova':v=path('M13 28L41 71L75 38L103 77L138 24',violet)+map(5,i=>star([13,41,75,103,138][i],[28,71,38,77,24][i],i===2?30:8,i===2?gold:white));break
 case 'comet':v=comet;break
 case 'oval':v=orbit+sun(29,52,10)+earth(117,28,10);break
 case 'area':v=orbit+path('M29 52L33 29A58 34 0 0 0 33 75Z M29 52L133.88 49.8A58 34 0 0 1 133.88 54.2Z','none',mint)+sun(29,52,6)+earth(33,29,7)+earth(134,52,6)+arrow(48,21,25,180)+txt(79,100,'같은 시간',white,13);break
 case 'period':v=ring(73,47,19,14)+ring(73,47,59,34)+sun(73,47,8)+earth(92,47,6)+earth(132,47,9)+txt(75,99,'4배 → 8배',gold);break
 case 'jupiter':v=jupiter+map(4,i=>circ([10,29,120,138][i],[68,63,40,35][i],4,white));break
 case 'phases':v=map(3,i=>g(27+48*i,51,1,circ(0,0,20,'#46557f')+path('M0-20A20 20 0 0 1 0 20Q'+[31,0,-31][i]+' 0 0-20Z','none','#fff1bd')));break
 case 'spots':v=sun(36,52,24)+sun(114,52,24)+circ(27,54,5,ink)+circ(123,54,5,ink)+arrow(65,51,19,0,white);break
 case 'drop':v=moon(75,177,92)+rect(45,25,7,30,gold)+rect(30,16,34,13,white)+path('M92 49Q86 26 115 13Q122 42 92 49Z',ice,mint)+path('M88 55L110 21M100 37L99 29M99 39L108 37',ink,'none',1.5)+arrow(48,62,17,90)+arrow(98,62,17,90);break
 case 'coast':v=path('M10 76H140',ice)+map(3,i=>circ(27+46*i,61,14,[violet,ice,mint][i]))+arrow(27,23,92);break
 case 'push':v=person(50,59,1,16)+person(100,59,1,-16)+arrow(42,19,29,180)+arrow(108,19,29);break
 case 'apple':v=earth(76,115,52)+circ(65,24,12,pink)+circ(78,24,12,'#fd7961')+path('M72 16L76 5Q94 4 72 16',mint,mint)+arrow(72,40,18,90)+moon(122,47,11);break
 case 'distance':v=earth(26,28,15)+moon(79,28,10)+earth(26,73,15)+moon(129,73,10)+arrow(43,28,24)+arrow(43,73,8)+txt(112,32,'1',gold)+txt(85,77,'¼',gold,21);break
 case 'predict':v=orbit+sun(76,52,15)+earth(18,52,10)+ring(134,52,10,10,mint)+txt(134,57,'?',mint)+arrow(66,18,20);break
 case 'book':v=book+rect(64,54,36,19,violet)+txt(81,68,'1687',ink,14);break
 case 'prism':v=path('M48 79L75 19L103 79Z',ice,'#ccefff38')+path('M8 37L61 51L92 56',white,'none',4)+[pink,gold,mint,ice,violet].map((c,i)=>path('M92 56L143 '+(49+i*10),c,'none',4)).join('');break
 case 'curve':v=path('M13 89H141M26 98V8',ice)+path('M27 87Q90 87 125 10',gold)+path('M44 87L128 22',pink)+circ(87,54,4,white);break
 case 'uranus':v=g(75,52,1,circ(0,0,33,ice)+path('M-23-10Q-27 10-18 17',white,'none',5)+ring(0,0,12,49,'#e1cafa'),37);break
 case 'galaxies':v=[26,77,126].map((x,i)=>g(x,52,.66,path('M-33 0C-18-37 48-14 12 7C-11 22-17-13 3-4M33 0Q7 38-23 14',violet,'none',5)+star(0,0,11),-34)).join('')+arrow(53,19,34,180)+arrow(97,19,34);break
 case 'sputnik':v=path('M57 20L117 12M39 39L136 44M48 61L119 94M70 47L138 72',white)+moon(50,42,26);break
 case 'belts':v=earth(74,52,26)+map(3,i=>ring(74,52,41+i*8,14+i*5,i===2?gold:violet));break
 case 'globe':v=earth(75,52,38)+g(75,52,1,ring(0,0,55,11,pink),-27)+star(109,21,10);break
 case 'capsule':v=orbit+earth(76,52,22)+ship(120,29,.75);break
 case 'spacewalk':v=ship(29,60,1.17)+path('M41 47C72-15 51 110 99 55',ice)+person(103,50,1.1,21);break
 case 'boots':v=moon(75,137,71)+person(58,44,.9)+person(96,48,.77)+earth(128,16,10);break
 case 'station':v=sat(77,52,1.23,14)+g(77,52,1,rect(-14,-31,28,62,white,7)+rect(-14,-10,28,9,pink),14);break
 case 'iss':v=sat(75,32,1,-10)+sat(81,75,1,-10)+path('M76 38L81 74',gold,'none',7);break
 case 'scope':v=g(75,52,1,sat(0,0,1.25,0)+rect(-15,-38,30,74,white,5)+rect(-15,-36,30,13,'#66769c')+rect(-15,10,30,16,gold),34);break
 case 'mars':v=circ(46,54,31,'#ec7956')+path('M25 46L41 40L49 45M48 70L59 66','#b14f46','none',7)+sat(108,41,.61,42);break
 case 'voyager':v=map(4,i=>circ(22+36*i,59,[18,13,10,9][i],[pink,gold,mint,ice][i]))+ring(58,59,20,5)+arrow(18,22,112);break
 case 'dish':v=dish(65,57,1.4)+star(124,12,9);break
 case 'gps':v=earth(73,81,22)+map(3,i=>path('M74 64L'+(24+i*51)+' 25',mint)+sat(24+i*51,25,.44));break
 case 'alt':v=earth(76,146,79)+arrow(74,64,48,-90)+path('M12 15H56M89 15H138',violet);break
 case 'round':v=ring(74,53,43,42)+earth(74,53,25)+sat(115,43,.53,60);break
 case 'escape':v=earth(41,68,26)+path('M40 33Q82 12 127 29',gold)+arrow(120,26,16,19);break
 case 'sat':v=sat(76,43,1.22)+earth(75,145,64);break
 case 'island':v=path('M5 78Q18 64 36 71Q62 39 83 59Q109 55 145 78Z',mint,'#359d92')+path('M8 85H142',ice)+path('M80 63V20L109 31L80 41',white,pink)+star(32,31,10);break
 case 'fleet':v=earth(75,107,42)+map(4,i=>sat([21,53,98,129][i],[59,26,26,59][i],.42,[-60,-25,25,60][i]));break
 case 'detour':v=earth(23,72,16)+moon(123,72,14)+path('M23 53C2-20 126 1 87 45Q80 60 103 68',gold)+sat(63,13,.37,9);break
 case 'polar':v=moon(75,52,31)+ring(75,52,13,47,mint)+sat(87,36,.48,60);break
 case 'reuse':v=arrow(37,75,46,-90)+arrow(113,29,46,90)+path('M47 20Q75 0 103 20M47 84Q75 105 103 84',mint)+sat(75,52,.58,0);break
 case 'parcel':v=path('M36 32L74 15L114 32L75 51Z',white,gold)+path('M36 32L75 51V92L36 71Z',white,pink)+path('M114 32L75 51V92L114 71Z',white,'#b27b45')+star(58,58,8,white);break
 case 'lens':v=lens+map(3,i=>path('M9 '+(24+28*i)+'H65L137 52',gold))+star(136,52,6);break
 case 'mirror':v=path('M105 10Q150 52 105 94',ice,'none',6)+path('M9 23H117L66 52L117 81H9',gold)+star(66,52,8);break
 case 'bucket':v=map(8,i=>path('M'+(9+i*18)+' 14l-3 16',ice))+path('M11 46H44L40 87H15ZM62 46H140L132 87H70Z',ice,'#368aca')+map(4,i=>star(25+i*31,37,5));break
 case 'dots':v=circ(31,52,15,'#ccefff44')+circ(40,52,15,'#ccefff44')+arrow(57,52,20)+star(98,52,12)+star(126,52,12);break
 case 'saturn':v=g(75,52,1,circ(0,0,28,gold)+ring(0,0,52,13,white)+ring(0,0,62,17,pink)+ring(0,0,47,11,white),-23);break
 case 'webb':v=sun(20,52,12)+earth(65,52,10)+path('M81 52H99',ice)+g(118,52,1,map(6,i=>g(0,0,1,path('M0-24L13-7L0 0L-13-7Z',ink,gold,1),i*60)));break
 case 'near':v=earth(23,53,13)+star(65,28,18)+star(129,68,8)+path('M38 44L49 37M38 58L115 67',ice);break
 case 'equal':v=earth(22,52,13)+star(119,24,12)+star(119,79,12)+path('M37 49L105 29M37 56L105 75',ice)+txt(91,57,'10 pc',gold,14);break
 case 'dipper':v=path('M10 80L28 57L50 45L68 40L90 64L134 41L119 18L68 40',ice)+[[10,80],[28,57],[50,45],[68,40],[90,64],[134,41],[119,18]].map(p=>star(...p,7)).join('');break
 case 'math':v=rect(42,8,66,88,violet,10)+rect(51,16,48,25,ink)+txt(75,35,'N = ?',mint)+map(9,i=>rect(52+i%3*17,49+Math.floor(i/3)*14,12,9,i===8?gold:white));break
 case 'wave':v=path('M3 53H27L35 39L43 67L56 26L68 89L82 16L94 70L101 43L110 53H145',mint)+txt(127,29,'72초',gold,14);break
 case 'plate':v=rect(29,14,92,76,gold,5)+map(9,i=>path('M57 50L'+(57+21*Math.cos(i*.7))+' '+(50+27*Math.sin(i*.7)),ink,'none',1.4))+map(4,i=>circ(88,28+i*14,3+i,ink));break
 case 'record':v=circ(75,52,43,gold)+map(6,i=>ring(75,52,20+i*4,20+i*4,'#b47636'))+circ(75,52,14,ink)+circ(75,52,4,white);break
 case 'broadcast':v=dish(39,69,.9)+map(14,i=>star(106+21*Math.sin(i*3.5),34+20*Math.cos(i*2.2),4,white));break
 case 'transit':v=sun(76,36,25)+circ(66,34,8,ink)+path('M15 77H51Q54 93 66 93H86Q96 93 99 77H136',mint);break
 case 'gold':v=sun(18,52,14)+circ(54,52,11,pink)+earth(91,52,13)+moon(129,52,10)+ring(91,52,20,20,mint)+star(91,19,8,mint);break
 case 'water':v=path('M75 10Q22 79 75 91Q128 79 75 10Z',ice,'#459eeb')+path('M61 56Q51 74 70 79',white,'none',5);break
 default:throw Error('Unknown sketch '+kind)
 }
 return `<svg viewBox="0 0 150 105" aria-hidden="true" class="sketch">${star(10,10,3,violet)+star(136,92,4,ice)+star(142,18,2,white)+v}</svg>`
}

// Use the same coordinates as the written exam. Numbers follow the memory phrase.
function pictureMap(l,focus=null){
 const s=seasons[l.sky],tiles=pictureLessons[l.code].slice(1)
 const circles=tiles.map(([index],i)=>{
  const [x,y]=s.stars[index],active=focus===index,show=focus===null||active
  return `<g transform="translate(${x} ${y})"><circle r="${active?30:show?23:9}" fill="${active?'#ffd375':show?'#92edd4':'#a4baff'}" stroke="#121c3c" stroke-width="3"/>${show?`<text text-anchor="middle" y="10" fill="#101935" font-size="30" font-weight="800">${active?'?':i+1}</text>`:''}</g>`
 }).join('')
 return chart(l.sky,circles)
}
function pictureLesson(l){
 const [phrase,...tiles]=pictureLessons[l.code],sky=l.sky!==null
 const blocks=tiles.map(([kind,term,clue],i)=>`<div class="tile">${sky?`<span class="order">${i+1}</span>`:sketch(kind)}<div><strong>${term}</strong><p>${clue}</p>${predictionButton(pictureKey(l,tiles[i]))}</div></div>`).join('')
 return `<div class="picIntro"><b>기억 한 줄</b><p>${phrase}</p></div>
 ${sky?`<div class="skyStudy">${pictureMap(l)}<button class="expand" onclick="bigChart(${l.sky})">별 이름 보기</button><button class="expand" onclick="essay(${l.sky})">직접 그리기</button><div class="predictionRow"><span>${seasons[l.sky].name}철 서술형</span>${predictionButton('essay-'+l.sky)}</div></div>`:''}
 <div class="tiles ${sky?'skyTiles':tiles.length===4?'four':''}">${blocks}</div>
 <button class="startPic full" onclick="startPicture()">그림 보고 맞히기 · ${tiles.length}문제</button>`
}
let pictureGame
function startPredictedPictures(retry=false){
 const order=retry?pictureGame.missed:predictedPictures()
 if(!order.length)return predictions()
 pictureGame={mixed:true,order:shuffle(order),index:0,missed:[]}
 playPicture()
}
function startPicture(retry=false){
 const l=currentLesson(),tiles=pictureLessons[l.code].slice(1)
 pictureGame={l,tiles,order:shuffle(retry?pictureGame.missed:tiles),index:0,missed:[]}
 playPicture()
}
function playPicture(pick=null){
 const state=pictureGame,{mixed,order,index,missed}=state,item=order[index]
 const bar=mixed?'<button class="back" onclick="predictions()">내 출제 예측</button>':'<button class="back" onclick="study()">그림 개념 공부</button>'
 if(mixed&&!item){
  frame(`${bar}<section class="box center picRound"><h2>예측한 그림 · ${order.length-missed.length} / ${order.length}개 정답</h2>
  <div class="actions centered">${missed.length?`<button class="primary" onclick="startPredictedPictures(true)">틀린 ${missed.length}개 다시</button>`:''}
  <button class="secondary" onclick="startPredictedPictures()">예측 그림 다시 풀기</button><button class="secondary" onclick="predictions()">목록 보기</button></div></section>`,'learn')
  return
 }
 const {l,tile:row}=mixed?item:{l:state.l,tile:item}
 const tiles=mixed?pictureLessons[l.code].slice(1):state.tiles
 if(!row){
  frame(`${bar}<section class="box center picRound"><small>${l.name}</small>
   <h2>${missed.length?'한 번 더 기억해 볼까?':'모두 맞혔어!'}</h2><b>${order.length-missed.length} / ${order.length}개 정답</b>
   <div class="picIntro"><b>기억 한 줄</b><p>${pictureLessons[l.code][0]}</p></div>
   <div class="actions centered">${missed.length?`<button class="primary" onclick="startPicture(true)">틀린 ${missed.length}개 다시</button>`:`<button class="primary" onclick="cards('test')">단답형 도전</button>`}
   <button class="secondary" onclick="startPicture()">처음부터 다시</button><button class="secondary" onclick="study()">개념 다시 보기</button></div></section>`,'learn')
  return
 }
 const [kind,term,clue]=row,answered=pick!==null
 if(!answered){
  state.choices=shuffle([row,...shuffle(tiles.filter(t=>t!==row)).slice(0,2)])
  state.done=false
 }else{
  if(state.done)return
  state.done=true
  if(state.choices[pick]!==row)missed.push(item)
 }
 const correct=state.choices[pick]===row
 const options=state.choices.map((t,i)=>`<button class="secondary ${answered?(t===row?'rightPick':i===pick?'wrongPick':''):''}" ${answered?'disabled':`onclick="playPicture(${i})"`}>${answered&&t===row?'✓ ':''}${t[1]}</button>`).join('')
 frame(`${bar}<section class="box picRound"><div class="row"><small>${l.week}주차 · 그림 보고 맞히기</small><b>${index+1} / ${order.length}</b></div>
 <progress max="${order.length}" value="${index+1}"></progress>
 ${predictionButton(pictureKey(l,row))}
 <h2>${l.sky===null?'그림에 어울리는 말은?':'물음표 자리에 들어갈 이름은?'}</h2>
 ${l.sky===null?sketch(kind):pictureMap(l,kind)}
 <p>${clue}</p><div class="picChoices">${options}</div>
 ${answered?`<div role="status" class="picResult">${correct?'정답이야!':'정답은'} <b>${term}</b></div>
 <button class="primary full" data-next onclick="pictureGame.index++;playPicture()">${index+1===order.length?'결과 보기':'다음 그림'}</button>`:''}</section>`,'learn')
}

