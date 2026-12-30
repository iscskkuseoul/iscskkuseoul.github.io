/* ═══════════════════════════════════════════════════════════════
   ISC SKKU Seoul 홈페이지 공용 동작과 문구 (2027년판)
   ▶ 매주 바꾸실 것은 news.txt 와 jubo 폴더의 PDF 두 가지뿐입니다. 이 파일은 손대지 않으셔도 됩니다.
   ▶ 해마다 바뀌는 교회 비전(표어)은 vision.txt 한 파일만 고쳐서 올리면 모든 페이지가 함께 바뀝니다.
   ▶ 한국어, 중국어, 영어 문구는 바로 아래 I18N 에 모여 있습니다.
   ═══════════════════════════════════════════════════════════════ */
(function(){
'use strict';
var I18N = {
ko:{
 'vis.label':'2027년 교회 비전',
 'vis.title':'말씀을 살아내는 교회',
 'vis.sub':'제자로서의 삶',
 'vis.verse':'“너희가 내 말에 거하면 참으로 내 제자가 되고”',
 'vis.ref':'요한복음 8:31',
 'meta.home':'ISC SKKU Seoul | 성균관대 유학생교회',
 'meta.about':'교회 소개 | ISC SKKU Seoul 성균관대 유학생교회',
 'meta.worship':'예배 안내 | ISC SKKU Seoul 성균관대 유학생교회',
 'meta.ministry':'사역 | ISC SKKU Seoul 성균관대 유학생교회',
 'meta.news':'교회 소식 · 주보 | ISC SKKU Seoul 성균관대 유학생교회',
 'meta.visit':'오시는 길 | ISC SKKU Seoul 성균관대 유학생교회',
 'church':'성균관대 유학생교회',
 'brand.sub':'성균관대 유학생교회',
 'nav.about':'교회 소개',
 'nav.worship':'예배 안내',
 'nav.ministry':'사역',
 'nav.news':'교회 소식',
 'nav.visit':'오시는 길',
 'nav.register':'새가족 등록',
 'sub.intro':'공동체 소개',
 'sub.vision':'비전',
 'sub.team':'섬기는 사람들',
 'sub.times':'예배와 모임',
 'sub.order':'예배 순서',
 'sub.online':'온라인 예배',
 'sub.first':'처음 오신 분',
 'sub.ministries':'주요 사역',
 'sub.gallery':'함께한 순간들',
 'sub.thisweek':'이번 주 소식',
 'sub.bulletin':'주보',
 'sub.archive':'지난 소식과 주보',
 'sub.map':'찾아오시는 길',
 'sub.contact':'연락처',
 'sub.offering':'온라인 헌금',
 'hero.title':'캠퍼스에서 열방으로',
 'hero.sub':'유학생과 함께 걷는 교회',
 'hero.d':'성균관대와 여러 대학의 유학생들이 한국어와 중국어로 함께 예배합니다.',
 'now.every':'매주 일요일 오후&nbsp;3:00',
 'now.l.every':'주일예배',
 'now.l.this':'이번 주일 예배',
 'now.l.next':'다음 주일 예배',
 'now.l.today':'오늘은 주일입니다',
 'now.l.live':'지금',
 'now.h':'{d} <span class="nw">오후 3:00</span>',
 'now.h.today':'오늘 오후 3:00',
 'now.h.live':'예배를 드리고 있습니다',
 'now.s':'현장 예배와 Zoom 온라인 예배',
 'now.s.away':'예배 시간과 장소가 다릅니다',
 'now.awayLink':'시간과 장소 보기',
 'place':'서울 종로구 명륜길 22, 2층',
 'qk.first':'처음 오셨나요?',
 'qk.bulletin':'이번 주 주보',
 'qk.video':'예배 영상',
 'qk.visitVal':'혜화역에서 도보 약 10분',
 'more':'자세히 보기',
 'more.all':'전체 보기',
 'zoom':'사진 크게 보기',
 'worship.title':'예배와 모임',
 'worship.sub':'현장 예배와 Zoom 온라인 예배를 함께 드립니다. 처음 오시는 분도 언제든지 환영합니다.',
 'day.sun':'주일',
 'day.wed':'수요일',
 'day.week':'평일',
 'w1.t':'주일예배',
 'w1.at':'오후 3:00',
 'w1.d':'말씀 선포, 찬양, 기도, 나눔. 예배 후 셀 모임과 격주 애찬 교제가 이어집니다.',
 'w5.t':'주일학교',
 'w5.d':'부모님이 예배드리는 동안 자녀들이 하나님의 말씀을 배우며 믿음 안에서 자라는 시간입니다.',
 'w3.t':'셀 모임',
 'w3.at':'예배 후',
 'w3.d':'말씀을 나누고 서로의 삶을 위해 기도하는 소그룹 모임입니다.',
 'w2.t':'교두보 기도회 (BPM)',
 'w2.at':'저녁 6:00~9:00',
 'w2.d':'교회 부흥과 영적 각성을 위한 집중 기도의 시간입니다.',
 'w4.t':'샬롬 라운지',
 'w4.at':'상시 개방',
 'w4.d':'학습 공간과 커피·차가 준비된 유학생들의 <span class="nw">영적·학업적</span> 쉼터입니다.',
 'bpm.rest':'{v} 동안 쉬고, {d}부터 다시 모입니다.',
 'bpm.rest0':'{v} 동안 잠시 쉬어 갑니다.',
 'bpm.short':'{d}부터 다시 모입니다',
 'bpm.v':'겨울방학,여름방학,방학',
 'cell.two':'{v}격주로 다 함께 모입니다.',
 'cell.alt':'{v}격주로 모입니다.',
 'cell.off':'{v}잠시 쉬어 갑니다.',
 'cell.v':'{v} 동안 ',
 'yt.go':'유튜브 채널로 가기',
 'yt.cap':'지난 예배 영상 다시 보기',
 'ord.title':'주일예배 순서',
 'ord.link':'예배 순서 미리 보기',
 'ord.sub':'교회가 처음이신 분도 편하게 따라오실 수 있도록 순서를 적어 두었습니다.',
 'ord.note':'특별한 예배가 있는 주일에는 순서가 조금 달라질 수 있습니다.',
 'o1.t':'예배선포와 신앙고백',
 'o1.d':'환영의 인사로 예배를 열고, 사도신경으로 신앙을 고백합니다.',
 'o2.t':'경배와 찬양',
 'o2.d':'찬양팀과 함께 노래하고, 이어서 다 같이 소리 내어 기도합니다.',
 'o3.t':'대표기도',
 'o3.d':'한 사람이 온 교회를 대표해 기도합니다.',
 'o4.t':'성경봉독',
 'o4.d':'그날 설교의 본문 말씀을 읽습니다.',
 'o5.t':'설교',
 'o5.d':'성경 말씀을 풀어 전합니다. 한국어와 중국어로 함께 나눕니다.',
 'o6.t':'봉헌송',
 'o6.d':'찬송하며 감사 헌금을 드립니다. 처음 오신 분은 부담 갖지 않으셔도 됩니다.',
 'o7.t':'주기도송',
 'o7.d':'예수님이 가르쳐 주신 기도를 함께 노래합니다.',
 'o8.t':'축도',
 'o8.d':'하나님의 복이 함께하기를 빌며 예배를 마칩니다.',
 'o9.t':'교회소식',
 'o9.d':'한 주의 소식을 나누고, 새로 오신 분을 환영합니다.',
 'yt.title':'온라인 예배',
 'yt.sub':'주일예배 실황과 설교 영상은 유튜브 채널에서 보실 수 있습니다. 새 영상을 올리면 이 자리에 자동으로 나타납니다.',
 'fb.title':'교회가 처음이신가요?',
 'news.title':'이번 주 소식',
 'news.more':'소식 전체 보기',
 'news.fail':'소식을 불러오지 못했습니다. 잠시 후 다시 열어 주세요.',
 'news.lead':'매주 주일에 새 소식과 주보를 올립니다.',
 'news.sunday':'{d} 주일',
 'nb.prev':'이전 소식',
 'nb.next':'다음 소식',
 'nb.pause':'소식 넘김 멈추기',
 'nb.play':'소식 넘김 다시 시작',
 'news.guide':'처음 오신 분 안내',
 'news.open':'소식 보기',
 'news.shut':'소식 접기',
 'news.archive':'지난 소식과 주보',
 'jubo.see':'주보 보기',
 'jubo.past':'지난 주보 보기',
 'jubo.pdf':'주보 PDF',
 'jubo.open':'크게 보기',
 'jubo.wait':'주보를 펼치고 있습니다',
 'jubo.fail':'주보 PDF 열기',
 'jubo.big':'주보 크게 보기 (새 창)',
 'd.today':'오늘',
 'd.tomorrow':'내일',
 'd.in':'{n}일 뒤',
 'cal.mon':'1월,2월,3월,4월,5월,6월,7월,8월,9월,10월,11월,12월',
 'cal.monShort':'1월,2월,3월,4월,5월,6월,7월,8월,9월,10월,11월,12월',
 'cal.dowShort':'일,월,화,수,목,금,토',
 'about.say':'캠퍼스에서 만난 유학생 한 사람이 예수님을 만나고, 본국으로 돌아가 복음을 전하기까지 함께 걷습니다.',
 'about.lead':'ISC SKKU Seoul은 성균관대학교에 재학 중인 외국인 유학생, 특히 중국인 유학생에게 예수 그리스도의 복음을 전하고, 참된 그리스도인으로 살아가도록 돕는 유학생 선교 공동체입니다.',
 'about.p1':'ISC SKKU Seoul(성균관대 유학생교회)은 예배, 교육, 훈련, 양육, 교제를 통해 유학생들의 신앙 성장을 지원하며, 유학생들이 겪는 <span class="nw">영적·생활적</span> 어려움을 함께 나누고 사랑으로 섬기는 공동체입니다.',
 'about.p2':'특히 유학생들이 졸업 후 본국으로 귀국하더라도 복음을 증거하는 선교적 제자로 살아갈 수 있도록 준비시키는 것을 중요한 사명으로 삼고 있습니다. 예배는 한국어와 중국어로 함께 드리며, 중국으로 귀국한 졸업생들도 온라인으로 계속 참여하고 있습니다.',
 'about.p3':'한국에 온 지 얼마 되지 않으셨어도, 교회가 처음이셔도 괜찮습니다. 언제든지 편하게 찾아와 주세요.',
 'vision.1':'예배(말씀·기도·찬양)를 사모하는 교회',
 'vision.2':'복음 증거와 고백이 있는 교회',
 'vision.3':'유학생 선교사를 양육하는 교회',
 'ministry.more':'주요 사역 보기',
 'gal.prev':'이전 사진',
 'gal.next':'다음 사진',
 'gal.alt':'교회 식구들이 함께 찍은 사진',
 'gal.aria':'교회 사진',
 'gal.pause':'사진 넘김 멈추기',
 'gal.play':'사진 넘김 다시 시작',
 'dl.founded':'설립',
 'dl.foundedVal':'2020년 3월 15일',
 'dl.service':'주일예배',
 'dl.place':'장소',
 'team.title':'섬기는 사람들',
 'team.leadRole':'담임목사',
 'team.leadName':'정종현 목사',
 'team.greet':'ISC SKKU Seoul을 담임하며 캠퍼스에서 만난 유학생 한 사람 한 사람을 말씀과 기도로 섬기고 있습니다.',
 'cv.1a':'한세대학교 신학대학원',
 'cv.1b':'졸업 (M.Div.)',
 'cv.2a':'퍼듀대학교',
 'cv.2b':'사회학 박사 (Ph.D.)',
 'cv.3a':'성균관대학교',
 'cv.3b':'사회학과 부교수',
 'cv.4a':'창동성결교회',
 'cv.4b':'협동목사',
 'team.missionary':'선교사',
 'team.evangelist':'전도사',
 'team.han':'한창우',
 'team.elder':'장로',
 'team.park':'박노욱',
 'team.parkM':'박',
 'ministry.title':'주요 사역',
 'ministry.sub':'유학생 한 사람이 예수님을 만나고, 제자로 자라며, 본국으로 돌아가 복음을 전하기까지 함께 걷습니다.',
 'm4.t':'소그룹 성경공부',
 'm4.d':'교재 「복음의 기초」로 유학생 리더와 교수진이 함께하는 소그룹 성경공부를 진행합니다.',
 'm1.t':'세례 교육과 세례식',
 'm1.d':'정기적인 세례 교육과 세례식을 통해 새 생명들이 그리스도 안에서 거듭나고 있습니다.',
 'm2.t':'제자양육 프로그램',
 'm2.d':'유학생의 제한된 체류 기간을 고려한 집중적이고 체계적인 양육: 심화 성경공부, 리더십 훈련, 신앙 기초 확립.',
 'm3.t':'유학생 리더 훈련',
 'm3.d':'차세대 유학생 사역 리더를 세우기 위한 리더십 개발, 섬김 훈련, 사역 실습.',
 'photos.title':'함께한 순간들',
 'first.title':'처음 오셨나요?',
 'first.sub':'교회가 처음이셔도, 한국어가 서툴러도 괜찮습니다. 오시는 순간부터 저희가 함께하겠습니다.',
 's1.at':'오후 2:50',
 's1.t':'도착',
 's1.d':'주일 오후 2시 50분까지 오시면 넉넉합니다. 명륜길 22 건물 2층으로 올라오세요.',
 's2.at':'입구에서',
 's2.t':'환영',
 's2.d':'입구에서 맞아 드립니다. “처음 왔어요”라고 말씀해 주시면 자리까지 안내해 드립니다.',
 's3.at':'오후 3:00',
 's3.t':'예배',
 's3.d':'오후 3시에 시작해 약 한 시간입니다. 찬양과 말씀을 한국어와 중국어로 함께 나눕니다.',
 's4.at':'예배 후',
 's4.t':'교제',
 's4.d':'예배 후 셀 모임과 다과가 있습니다. 부담되시면 먼저 돌아가셔도 괜찮습니다.',
 'faq.title':'자주 묻는 질문',
 'q1':'교회가 처음인데 괜찮을까요?',
 'a1':'물론입니다. 저희 교회에 오시는 유학생 대부분이 교회가 처음이었습니다. 아무것도 모르셔도 괜찮으니 편한 마음으로 오세요.',
 'q2':'무엇을 입고 가야 하나요?',
 'a2':'평소 편한 옷차림이면 충분합니다. 정장을 갖춰 입으실 필요는 전혀 없습니다.',
 'q3':'한국어를 잘 못하는데 괜찮을까요?',
 'a3':'예배는 한국어와 중국어로 함께 드립니다. 중국어로 도와드릴 분들이 늘 함께 있으니 걱정하지 않으셔도 됩니다.',
 'q4':'헌금을 꼭 해야 하나요?',
 'a4':'아닙니다. 헌금은 각자의 마음으로 드리는 것이며, 처음 오신 분께는 전혀 부담을 드리지 않습니다.',
 'q5':'혼자 가도 괜찮을까요?',
 'a5':'대부분 혼자 오십니다. 오시면 자연스럽게 인사를 나누고 함께 앉으실 수 있도록 도와드립니다.',
 'q6':'꼭 등록해야 하나요?',
 'a6':'아닙니다. 여러 번 예배에 참석해 보시고, 마음이 편해지셨을 때 결정하시면 됩니다.',
 'first.cta1':'새가족 등록하기',
 'first.cta2':'오시는 길 보기',
 'close':'닫기',
 'visit.lead':'지하철 4호선 혜화역 4번 출구에서 도보 약 10분입니다.',
 'visit.addr':'주소',
 'visit.addrSub':'성균관대학교 서울(인문사회)캠퍼스 인근',
 'visit.transit':'대중교통',
 'visit.transitVal':'지하철 4호선 혜화역 4번 출구',
 'visit.transitSub':'성균관대학교 방면 도보 약 10분 · 마을버스 종로08 이용 가능',
 'way.subway':'지하철',
 'way.subwayVal':'4호선 혜화역 4번 출구에서 <span class="nw">도보 약 10분</span>',
 'way.bus':'마을버스',
 'way.busVal':'종로08',
 'visit.serviceSub':'현장 예배 + Zoom 온라인 동시 진행',
 'visit.email':'이메일',
 'visit.offering':'온라인 헌금',
 'visit.offeringSub':'예금주: ISCSKKU 교회',
 'visit.bank':'우리은행 1005-303-895466',
 'visit.contactTitle':'연락처와 온라인 헌금',
 'map.naver':'네이버 지도',
 'map.google':'구글 지도',
 'visit.naver':'네이버 지도로 길찾기',
 'visit.google':'구글 지도로 보기',
 'map.open':'네이버 지도에서 크게 보기',
 'map.campus':'성균관대학교',
 'map.walk':'도보 약 10분',
 'map.walkShort':'약 10분',
 'map.exit':'혜화역 4번 출구',
 'map.exitShort':'혜화역',
 'walk.title':'혜화역에서 걸어오는 길',
 'walk.s1':'혜화역 4번 출구',
 'walk.s1d':'지하철 4호선',
 'walk.s2':'성균관로를 따라 걷기',
 'walk.s2d':'성균관대학교 정문 방향으로 약 10분',
 'walk.s3d':'명륜길 22, 2층',
 'copy.btn':'계좌번호 복사',
 'copy.done':'복사되었습니다',
 'foot.since':'성균관대 유학생교회 · Since 2020',
 'foot.prayer':'기도회',
 'foot.prayerVal':'수요일 저녁 6:00',
 'top':'맨 위로',
 'menu':'메뉴',
 'meta.nf':'페이지를 찾을 수 없습니다 | ISC SKKU Seoul',
 'nf.title':'페이지를 찾을 수 없습니다',
 'nf.msg':'주소가 바뀌었거나 잘못 입력되었을 수 있습니다.',
 'nf.home':'홈으로 가기'
},
zh:{
 'vis.label':'2027年教会异象',
 'vis.title':'活出话语的教会',
 'vis.sub':'作主门徒的生活',
 'vis.verse':'“你们若常常遵守我的道，就真是我的门徒。”',
 'vis.ref':'约翰福音 8:31',
 'meta.home':'ISC SKKU Seoul | 成均馆大学留学生教会',
 'meta.about':'教会介绍 | ISC SKKU Seoul 成均馆大学留学生教会',
 'meta.worship':'崇拜信息 | ISC SKKU Seoul 成均馆大学留学生教会',
 'meta.ministry':'事工 | ISC SKKU Seoul 成均馆大学留学生教会',
 'meta.news':'教会消息 · 周报 | ISC SKKU Seoul 成均馆大学留学生教会',
 'meta.visit':'交通指引 | ISC SKKU Seoul 成均馆大学留学生教会',
 'church':'成均馆大学留学生教会',
 'brand.sub':'成均馆大学留学生教会',
 'nav.about':'教会介绍',
 'nav.worship':'崇拜信息',
 'nav.ministry':'事工',
 'nav.news':'教会消息',
 'nav.visit':'交通指引',
 'nav.register':'新朋友登记',
 'sub.intro':'教会简介',
 'sub.vision':'异象',
 'sub.team':'服侍同工',
 'sub.times':'崇拜与聚会',
 'sub.order':'崇拜程序',
 'sub.online':'在线崇拜',
 'sub.first':'新朋友指南',
 'sub.ministries':'主要事工',
 'sub.gallery':'活动相册',
 'sub.thisweek':'本周消息',
 'sub.bulletin':'周报',
 'sub.archive':'往期消息与周报',
 'sub.map':'交通指引',
 'sub.contact':'联系方式',
 'sub.offering':'在线奉献',
 'hero.title':'从校园​走向万邦',
 'hero.sub':'与留学生同行的教会',
 'hero.d':'来自成均馆大学和其他大学的留学生，用韩语和中文一起敬拜。',
 'now.every':'<span class="nw">每周日下午&nbsp;3:00</span>',
 'now.l.every':'主日崇拜',
 'now.l.this':'本主日崇拜',
 'now.l.next':'下主日崇拜',
 'now.l.today':'今天是主日',
 'now.l.live':'现在',
 'now.h':'{d} <span class="nw">下午 3:00</span>',
 'now.h.today':'今天下午 3:00',
 'now.h.live':'崇拜正在进行',
 'now.s':'现场与 Zoom 在线同步崇拜',
 'now.s.away':'时间和地点有变动',
 'now.awayLink':'查看时间与地点',
 'place':'首尔钟路区<span class="nw">明伦街 22号 2层</span>',
 'qk.first':'第一次来吗？',
 'qk.bulletin':'本周周报',
 'qk.video':'崇拜影片',
 'qk.visitVal':'惠化站步行约 10 分钟',
 'more':'查看详情',
 'more.all':'查看全部',
 'zoom':'放大查看照片',
 'worship.title':'崇拜与聚会',
 'worship.sub':'现场崇拜与 Zoom 在线崇拜同时进行。第一次来的朋友，随时欢迎你！',
 'day.sun':'主日',
 'day.wed':'周三',
 'day.week':'平日',
 'w1.t':'主日崇拜',
 'w1.at':'下午 3:00',
 'w1.d':'证道、赞美、祷告与分享。崇拜后有小组聚会，每两周一次爱筵团契。',
 'w5.t':'主日学校',
 'w5.d':'父母参加主日崇拜时，孩子们在这里学习神的话语，在信仰中成长。',
 'w3.t':'小组聚会',
 'w3.at':'崇拜后',
 'w3.d':'一同分享话语、彼此代祷的小组聚会。',
 'w2.t':'桥头堡祷告会（BPM）',
 'w2.at':'晚上 6:00~9:00',
 'w2.d':'为教会复兴与属灵苏醒专一祷告的时间。',
 'w4.t':'Shalom 休息室',
 'w4.at':'常时开放',
 'w4.d':'备有学习空间与咖啡茶点，是留学生属灵与学业的歇息之处。',
 'bpm.rest':'{v}期间暂停，{d}起恢复聚会。',
 'bpm.rest0':'{v}期间暂停聚会。',
 'bpm.short':'{d}起恢复聚会',
 'bpm.v':'寒假,暑假,假期',
 'cell.two':'{v}隔周全体一同聚会。',
 'cell.alt':'{v}隔周聚会。',
 'cell.off':'{v}暂停聚会。',
 'cell.v':'{v}期间',
 'yt.go':'前往 YouTube 频道',
 'yt.cap':'观看往期崇拜视频',
 'ord.title':'主日崇拜程序',
 'ord.link':'先看看崇拜程序',
 'ord.sub':'第一次来的朋友，也可以跟着这个程序轻松参加。',
 'ord.note':'有特别崇拜的主日，程序可能略有不同。',
 'o1.t':'宣召与信仰告白',
 'o1.d':'以欢迎的问候开始崇拜，一同用使徒信经告白信仰。',
 'o2.t':'敬拜赞美',
 'o2.d':'与赞美团队一同歌唱，随后大家一起开声祷告。',
 'o3.t':'代表祷告',
 'o3.d':'由一位弟兄或姐妹代表全教会祷告。',
 'o4.t':'读经',
 'o4.d':'宣读当天讲道的经文。',
 'o5.t':'讲道',
 'o5.d':'讲解圣经的话语，用韩语和中文一同分享。',
 'o6.t':'奉献诗歌',
 'o6.d':'一同唱诗歌，献上感恩的奉献。第一次来的朋友不必有负担。',
 'o7.t':'主祷文颂',
 'o7.d':'一同唱出耶稣教导我们的祷告。',
 'o8.t':'祝祷',
 'o8.d':'求神赐福给每一位，崇拜在祝福中结束。',
 'o9.t':'教会消息',
 'o9.d':'分享一周的消息，并欢迎新来的朋友。',
 'yt.title':'在线崇拜',
 'yt.sub':'主日崇拜实况与讲道影片可在 YouTube 频道观看。上传新影片后，这里会自动更新。',
 'fb.title':'第一次来教会吗？',
 'news.title':'本周消息',
 'news.more':'查看全部消息',
 'news.fail':'消息载入失败，请稍后再试。',
 'news.lead':'每个主日更新消息与周报。',
 'news.sunday':'{d} 主日',
 'nb.prev':'上一条消息',
 'nb.next':'下一条消息',
 'nb.pause':'暂停滚动',
 'nb.play':'继续滚动',
 'news.guide':'新朋友指南',
 'news.open':'查看消息',
 'news.shut':'收起消息',
 'news.archive':'往期消息与周报',
 'jubo.see':'查看周报',
 'jubo.past':'查看往期周报',
 'jubo.pdf':'周报 PDF',
 'jubo.open':'放大查看',
 'jubo.wait':'正在打开周报',
 'jubo.fail':'打开周报 PDF',
 'jubo.big':'放大查看周报（新窗口）',
 'd.today':'今天',
 'd.tomorrow':'明天',
 'd.in':'{n}天后',
 'cal.mon':'1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月',
 'cal.monShort':'1月,2月,3月,4月,5月,6月,7月,8月,9月,10月,11月,12月',
 'cal.dowShort':'周日,周一,周二,周三,周四,周五,周六',
 'about.say':'陪伴在校园中遇见的<span class="nw">每一位留学生，</span><span class="nw">从认识耶稣，</span><span class="nw">到回国传扬福音。</span>',
 'about.lead':'ISC SKKU Seoul 是一间向成均馆大学的外国留学生，特别是中国留学生传扬耶稣基督福音、帮助他们成为真正基督徒的留学生宣教群体。',
 'about.p1':'ISC SKKU Seoul（成均馆大学留学生教会）通过崇拜、教育、训练、栽培与团契，支持留学生的信仰成长，一同分担留学生在属灵与生活上的难处，以爱彼此服侍。',
 'about.p2':'我们特别看重装备留学生，使他们即使毕业回国后，仍能作传扬福音的宣教门徒。崇拜以韩语和中文一同进行，已回到中国的毕业生也持续在线参与。',
 'about.p3':'我们是一个以中国留学生为主的校园教会，用中文和韩文一起敬拜。无论你来韩国多久、是否去过教会，都欢迎你来！',
 'vision.1':'渴慕崇拜（话语·祷告·赞美）的教会',
 'vision.2':'有福音见证与告白的教会',
 'vision.3':'培育留学生宣教士的教会',
 'ministry.more':'查看主要事工',
 'gal.prev':'上一张',
 'gal.next':'下一张',
 'gal.alt':'教会弟兄姐妹的合影',
 'gal.aria':'教会照片',
 'gal.pause':'暂停自动播放',
 'gal.play':'继续自动播放',
 'dl.founded':'建立',
 'dl.foundedVal':'2020年3月15日',
 'dl.service':'主日崇拜',
 'dl.place':'地点',
 'team.title':'服侍同工',
 'team.leadRole':'主任牧师',
 'team.leadName':'郑锺贤 牧师',
 'team.greet':'牧养 ISC SKKU Seoul，以话语和祷告服侍在校园中遇见的每一位留学生。',
 'cv.1a':'韩世大学神学研究院',
 'cv.1b':'毕业（道学硕士 M.Div.）',
 'cv.2a':'普渡大学',
 'cv.2b':'社会学博士（Ph.D.）',
 'cv.3a':'成均馆大学',
 'cv.3b':'社会学系副教授',
 'cv.4a':'仓洞圣洁教会',
 'cv.4b':'协同牧师',
 'team.missionary':'宣教士',
 'team.evangelist':'传道',
 'team.han':'韩昌佑',
 'team.elder':'长老',
 'team.park':'Park No&nbsp;Wook',
 'team.parkM':'朴',
 'ministry.title':'主要事工',
 'ministry.sub':'陪伴每一位留学生，从遇见耶稣、成长为门徒，直到回国传扬福音。',
 'm4.t':'小组查经',
 'm4.d':'以《福音的基础》为教材，由留学生领袖与教授团队一同带领小组查经。',
 'm1.t':'洗礼教育与洗礼式',
 'm1.d':'透过定期的洗礼教育与洗礼式，新生命在基督里重生。',
 'm2.t':'门徒栽培课程',
 'm2.d':'考虑留学生有限的居留时间，进行密集而有系统的栽培：深入查经、领袖训练、信仰根基建立。',
 'm3.t':'留学生领袖训练',
 'm3.d':'为培育新一代留学生事工领袖而设的领导力开发、服侍训练与事工实习。',
 'photos.title':'一同走过的时光',
 'first.title':'第一次来教会吗？',
 'first.sub':'第一次进教会、韩语还不熟练，都完全没关系。从你踏进门的那一刻起，我们会一直陪着你。',
 's1.at':'下午 2:50',
 's1.t':'抵达',
 's1.d':'主日下午两点五十分前到达即可。请上明伦街 22 号建筑二楼。',
 's2.at':'在门口',
 's2.t':'迎接',
 's2.d':'门口有人迎接你。只要说一句“我是第一次来”，就会有人带你入座。',
 's3.at':'下午 3:00',
 's3.t':'崇拜',
 's3.d':'下午三点开始，约一小时。赞美与讲道用韩语和中文一同进行。',
 's4.at':'崇拜后',
 's4.t':'团契',
 's4.d':'崇拜后有小组聚会与茶点。如果觉得不方便，先回去也完全没关系。',
 'faq.title':'常见问题',
 'q1':'我从没去过教会，可以吗？',
 'a1':'当然可以。来我们教会的留学生，大多数都是第一次进教会。什么都不懂也没关系，放轻松来就好。',
 'q2':'需要穿什么衣服？',
 'a2':'平时的便装就可以，完全不需要正装。',
 'q3':'韩语不太好，可以吗？',
 'a3':'崇拜用韩语和中文一同进行，也一直有能用中文帮助你的同工在，完全不用担心。',
 'q4':'一定要奉献吗？',
 'a4':'不需要。奉献是各人心意，我们绝不会让第一次来的朋友有任何负担。',
 'q5':'一个人去会不会尴尬？',
 'a5':'大部分人都是一个人来的。到了以后自然会有人打招呼，也会帮你找位子一起坐。',
 'q6':'一定要登记吗？',
 'a6':'不需要。可以先来参加几次崇拜，等心里觉得舒服了再决定。',
 'first.cta1':'新朋友登记',
 'first.cta2':'查看交通指引',
 'close':'关闭',
 'visit.lead':'地铁 4 号线惠化站 4 号出口，步行约 10 分钟。',
 'visit.addr':'地址',
 'visit.addrSub':'邻近成均馆大学首尔（人文社会）校区',
 'visit.transit':'交通',
 'visit.transitVal':'地铁 4 号线惠化站 4 号出口',
 'visit.transitSub':'往成均馆大学方向步行约 10 分钟 · 可乘社区巴士 钟路08',
 'way.subway':'地铁',
 'way.subwayVal':'4 号线惠化站 4 号出口，<span class="nw">步行约 10 分钟</span>',
 'way.bus':'社区巴士',
 'way.busVal':'钟路08',
 'visit.serviceSub':'现场崇拜 + Zoom 在线同步进行',
 'visit.email':'邮箱',
 'visit.offering':'在线奉献',
 'visit.offeringSub':'户名：ISCSKKU 教会',
 'visit.bank':'友利银行 1005-303-895466',
 'visit.contactTitle':'联系方式与在线奉献',
 'map.naver':'Naver 地图',
 'map.google':'谷歌地图',
 'visit.naver':'用 Naver 地图导航',
 'visit.google':'用谷歌地图查看',
 'map.open':'在 Naver 地图中查看',
 'map.campus':'成均馆大学',
 'map.walk':'步行约 10 分钟',
 'map.walkShort':'约 10 分钟',
 'map.exit':'惠化站 4 号出口',
 'map.exitShort':'惠化站',
 'walk.title':'从惠化站步行前来',
 'walk.s1':'惠化站 4 号出口',
 'walk.s1d':'地铁 4 号线',
 'walk.s2':'沿成均馆路步行',
 'walk.s2d':'朝成均馆大学正门方向，约 10 分钟',
 'walk.s3d':'明伦街 22号 2层',
 'copy.btn':'复制账号',
 'copy.done':'已复制',
 'foot.since':'成均馆大学留学生教会 · Since 2020',
 'foot.prayer':'祷告会',
 'foot.prayerVal':'周三晚上 6:00',
 'top':'回到顶部',
 'menu':'菜单',
 'meta.nf':'找不到页面 | ISC SKKU Seoul',
 'nf.title':'找不到这个页面',
 'nf.msg':'网址可能已更改，或输入有误。',
 'nf.home':'返回首页'
},
en:{
 'vis.label':'Vision 2027',
 'vis.title':'A Church Living Out the Word',
 'vis.sub':'Life as a Disciple',
 'vis.verse':'“If you abide in my word, you are truly my disciples.”',
 'vis.ref':'John 8:31',
 'meta.home':'ISC SKKU Seoul | SKKU International Student Church',
 'meta.about':'About | ISC SKKU Seoul',
 'meta.worship':'Worship | ISC SKKU Seoul',
 'meta.ministry':'Ministry | ISC SKKU Seoul',
 'meta.news':'News & Bulletin | ISC SKKU Seoul',
 'meta.visit':'Visit | ISC SKKU Seoul',
 'church':'SKKU International Student Church',
 'brand.sub':'International Student Church',
 'nav.about':'About',
 'nav.worship':'Worship',
 'nav.ministry':'Ministry',
 'nav.news':'News',
 'nav.visit':'Visit',
 'nav.register':'New Here?',
 'sub.intro':'Who We Are',
 'sub.vision':'Our Vision',
 'sub.team':'Our Team',
 'sub.times':'Services',
 'sub.order':'Order of Worship',
 'sub.online':'Online Worship',
 'sub.first':'First Visit',
 'sub.ministries':'Ministries',
 'sub.gallery':'Gallery',
 'sub.thisweek':'This Week',
 'sub.bulletin':'Bulletin',
 'sub.archive':'Past Weeks',
 'sub.map':'Directions',
 'sub.contact':'Contact',
 'sub.offering':'Online Offering',
 'hero.title':'From Campus to the Nations',
 'hero.sub':'Walking together with students',
 'hero.d':'Students from SKKU and other universities worship together in Korean and Chinese.',
 'now.every':'Every Sunday 3:00&nbsp;PM',
 'now.l.every':'Sunday Worship',
 'now.l.this':'This Sunday',
 'now.l.next':'Next Sunday',
 'now.l.today':'Today is Sunday',
 'now.l.live':'Now',
 'now.h':'{d}, <span class="nw">3:00 PM</span>',
 'now.h.today':'Today, 3:00 PM',
 'now.h.live':'Worship is under way',
 'now.s':'On site and online via Zoom',
 'now.s.away':'Different time and place',
 'now.awayLink':'See time and place',
 'place':'<span class="nw">2F, 22 Myeongnyun-gil,</span> <span class="nw">Jongno-gu, Seoul</span>',
 'qk.first':'First time here?',
 'qk.bulletin':'Weekly Bulletin',
 'qk.video':'Service Videos',
 'qk.visitVal':'10 min from Hyehwa Stn.',
 'more':'More',
 'more.all':'See all',
 'zoom':'View the photo larger',
 'worship.title':'Worship & Gatherings',
 'worship.sub':'We worship both on site and online via Zoom. First-time visitors are always welcome.',
 'day.sun':'Sunday',
 'day.wed':'Wednesday',
 'day.week':'Weekdays',
 'w1.t':'Sunday Worship',
 'w1.at':'3:00 PM',
 'w1.d':'Preaching, praise, prayer and sharing. Cell groups follow the service, with fellowship meals every other week.',
 'w5.t':'Sunday School',
 'w5.d':'While parents worship, children learn God’s Word and grow in faith together.',
 'w3.t':'Cell Group',
 'w3.at':'After worship',
 'w3.d':'A small group where we share the Word and pray for one another.',
 'w2.t':'Bridgehead Prayer Meeting (BPM)',
 'w2.at':'6:00~9:00 PM',
 'w2.d':'A focused time of prayer for revival and spiritual awakening in the church.',
 'w4.t':'Shalom Lounge',
 'w4.at':'Open all day',
 'w4.d':'A place of rest for students, with study space, coffee and tea.',
 'bpm.rest':'On {v}. Meets again from {d}.',
 'bpm.rest0':'On {v} for now.',
 'bpm.short':'Resumes {d}',
 'bpm.v':'winter break,summer break,a break',
 'cell.two':'Every other week, all together{v}.',
 'cell.alt':'Every other week{v}.',
 'cell.off':'On a break{v}.',
 'cell.v':' during {v}',
 'yt.go':'Go to our YouTube channel',
 'yt.cap':'Watch past services',
 'ord.title':'Order of Sunday Worship',
 'ord.link':'See the order of worship',
 'ord.sub':'Here is what happens in the service, so that anyone can follow along.',
 'ord.note':'On special Sundays the order may be slightly different.',
 'o1.t':'Call to Worship & Confession of Faith',
 'o1.d':'We open with a welcome and confess our faith with the Apostles’ Creed.',
 'o2.t':'Worship & Praise',
 'o2.d':'We sing with the praise team, then everyone prays aloud together.',
 'o3.t':'Prayer',
 'o3.d':'One person prays on behalf of the whole church.',
 'o4.t':'Scripture Reading',
 'o4.d':'The Bible passage for the day’s sermon is read.',
 'o5.t':'Preaching',
 'o5.d':'God’s Word is preached, shared in both Korean and Chinese.',
 'o6.t':'Offering Song',
 'o6.d':'We sing and give our offering. Nothing is expected of first-time visitors.',
 'o7.t':'The Lord’s Prayer',
 'o7.d':'Together we sing the prayer Jesus taught us.',
 'o8.t':'Benediction',
 'o8.d':'The service closes with a blessing for everyone.',
 'o9.t':'Church Announcements',
 'o9.d':'We share the week’s news and welcome those who are new.',
 'yt.title':'Online Worship',
 'yt.sub':'Sunday services and sermons are on our YouTube channel. New videos appear here automatically.',
 'fb.title':'New to church?',
 'news.title':'This Week',
 'news.more':'Read all announcements',
 'news.fail':'Could not load the news. Please try again later.',
 'news.lead':'News and the bulletin are updated every Sunday.',
 'news.sunday':'Sunday, {d}',
 'nb.prev':'Previous announcement',
 'nb.next':'Next announcement',
 'nb.pause':'Pause',
 'nb.play':'Play',
 'news.guide':'First visit guide',
 'news.open':'Announcements',
 'news.shut':'Hide',
 'news.archive':'Past Weeks',
 'jubo.see':'Open the bulletin',
 'jubo.past':'Past bulletins',
 'jubo.pdf':'Bulletin PDF',
 'jubo.open':'Open PDF',
 'jubo.wait':'Opening the bulletin',
 'jubo.fail':'Open the bulletin PDF',
 'jubo.big':'Open the bulletin in a new window',
 'd.today':'today',
 'd.tomorrow':'tomorrow',
 'd.in':'in {n} days',
 'cal.mon':'January,February,March,April,May,June,July,August,September,October,November,December',
 'cal.monShort':'Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec',
 'cal.dowShort':'Sun,Mon,Tue,Wed,Thu,Fri,Sat',
 'about.say':'We walk with each student we meet on campus, from meeting Jesus to carrying the gospel home.',
 'about.lead':'ISC SKKU Seoul is a mission community that shares the gospel of Jesus Christ with international students at Sungkyunkwan University, especially Chinese students, and helps them live as true Christians.',
 'about.p1':'ISC SKKU Seoul supports the spiritual growth of international students through worship, education, training, discipleship and fellowship, sharing their spiritual and everyday struggles and serving one another in love.',
 'about.p2':'We consider it a central calling to prepare students so that even after they graduate and return home, they may live as missional disciples who bear witness to the gospel. Services are held in Korean and Chinese together, and graduates who have returned to China continue to join us online.',
 'about.p3':'We are a campus church made up mostly of Chinese international students, worshipping in both Chinese and Korean. However long you have been in Korea, and whether or not you have been to church before, you are welcome here.',
 'vision.1':'A church that longs for worship: the Word, prayer and praise',
 'vision.2':'A church of gospel witness and confession',
 'vision.3':'A church that raises up student missionaries',
 'ministry.more':'Our ministries',
 'gal.prev':'Previous photo',
 'gal.next':'Next photo',
 'gal.alt':'Church family photo',
 'gal.aria':'Church photos',
 'gal.pause':'Pause the photos',
 'gal.play':'Play the photos',
 'dl.founded':'Founded',
 'dl.foundedVal':'March 15, 2020',
 'dl.service':'Worship',
 'dl.place':'Place',
 'team.title':'Those Who Serve',
 'team.leadRole':'Senior Pastor',
 'team.leadName':'Rev. Jonghyun Jung',
 'team.greet':'Serving as senior pastor of ISC SKKU Seoul, caring for each student he meets on campus through the Word and prayer.',
 'cv.1a':'Hansei University Graduate School of Theology',
 'cv.1b':'M.Div.',
 'cv.2a':'Purdue University',
 'cv.2b':'Ph.D. in Sociology',
 'cv.3a':'Sungkyunkwan University',
 'cv.3b':'Associate Professor of Sociology',
 'cv.4a':'Changdong Holiness Church',
 'cv.4b':'Associate Pastor',
 'team.missionary':'Missionary',
 'team.evangelist':'Evangelist',
 'team.han':'Han Chang&nbsp;Woo',
 'team.elder':'Elder',
 'team.park':'Park No&nbsp;Wook',
 'team.parkM':'P',
 'ministry.title':'Our Ministries',
 'ministry.sub':'We walk with each student from meeting Jesus, to growing as a disciple, to carrying the gospel home.',
 'm4.t':'Small Group Bible Study',
 'm4.d':'Small group Bible study using “Foundations of the Gospel,” led together by student leaders and faculty.',
 'm1.t':'Baptism Class & Baptism',
 'm1.d':'Through regular baptism classes and services, new lives are being born again in Christ.',
 'm2.t':'Discipleship Program',
 'm2.d':'Focused, systematic discipleship designed around students’ limited time in Korea: in-depth Bible study, leadership training and foundations of faith.',
 'm3.t':'Student Leader Training',
 'm3.d':'Leadership development, training in servanthood and hands-on ministry to raise the next generation of student leaders.',
 'photos.title':'Moments We Have Shared',
 'first.title':'Is This Your First Time?',
 'first.sub':'It is completely fine if you have never been to a church, or if your Korean is limited. From the moment you arrive, you will not be on your own.',
 's1.at':'2:50 PM',
 's1.t':'Arrive',
 's1.d':'Arriving by 2:50 PM on Sunday gives you plenty of time. Come up to the 2nd floor at 22 Myeongnyun-gil.',
 's2.at':'At the door',
 's2.t':'Welcome',
 's2.d':'Someone will greet you at the door. Just say “It’s my first time” and we will walk you to a seat.',
 's3.at':'3:00 PM',
 's3.t':'Worship',
 's3.d':'The service begins at 3:00 PM and lasts about an hour, with praise and preaching in both Korean and Chinese.',
 's4.at':'After worship',
 's4.t':'Fellowship',
 's4.d':'Cell groups and refreshments follow the service. If you would rather head home first, that is perfectly fine.',
 'faq.title':'Frequently Asked Questions',
 'q1':'I have never been to a church. Is that okay?',
 'a1':'Absolutely. Most of the students who come to us had never been to a church before either. You do not need to know anything in advance.',
 'q2':'What should I wear?',
 'a2':'Whatever you normally wear is fine. There is no need to dress formally.',
 'q3':'My Korean is not very good. Will I manage?',
 'a3':'The service runs in both Korean and Chinese, and there are always people who can help you in Chinese. There is nothing to worry about.',
 'q4':'Am I expected to give an offering?',
 'a4':'No. Giving is a personal matter of the heart, and we never place any expectation on first-time visitors.',
 'q5':'Can I come on my own?',
 'a5':'Most people do come alone. You will be greeted naturally, and someone will help you find a seat.',
 'q6':'Do I have to register?',
 'a6':'No. You are welcome to join us several times and decide only when you feel comfortable.',
 'first.cta1':'Register as a Newcomer',
 'first.cta2':'How to Find Us',
 'close':'Close',
 'visit.lead':'About a 10 minute walk from Hyehwa Station (Line 4), Exit 4.',
 'visit.addr':'Address',
 'visit.addrSub':'Near SKKU Seoul (Humanities & Social Sciences) Campus',
 'visit.transit':'Getting here',
 'visit.transitVal':'Line 4, Hyehwa Station, Exit 4',
 'visit.transitSub':'About a 10 minute walk toward SKKU · Village bus Jongno 08',
 'way.subway':'Subway',
 'way.subwayVal':'Line 4, Hyehwa Station, Exit 4, <span class="nw">about a 10 minute walk</span>',
 'way.bus':'Village bus',
 'way.busVal':'Jongno 08',
 'visit.serviceSub':'On site and on Zoom at the same time',
 'visit.email':'Email',
 'visit.offering':'Online offering',
 'visit.offeringSub':'Account holder: ISCSKKU Church',
 'visit.bank':'Woori Bank 1005-303-895466',
 'visit.contactTitle':'Contact & Offering',
 'map.naver':'Naver Map',
 'map.google':'Google Maps',
 'visit.naver':'Directions on Naver Map',
 'visit.google':'View on Google Maps',
 'map.open':'Open in Naver Map',
 'map.campus':'SKKU',
 'map.walk':'10 min walk',
 'map.walkShort':'10 min',
 'map.exit':'Hyehwa Stn. Exit 4',
 'map.exitShort':'Hyehwa',
 'walk.title':'Walking from Hyehwa Station',
 'walk.s1':'Hyehwa Station, Exit 4',
 'walk.s1d':'Subway Line 4',
 'walk.s2':'Walk along Seonggyungwan-ro',
 'walk.s2d':'Toward the SKKU main gate, about 10 minutes',
 'walk.s3d':'2F, 22 Myeongnyun-gil',
 'copy.btn':'Copy account number',
 'copy.done':'Copied',
 'foot.since':'SKKU International Student Church · Since 2020',
 'foot.prayer':'Prayer',
 'foot.prayerVal':'Wednesdays 6:00 PM',
 'top':'Back to top',
 'menu':'Menu',
 'meta.nf':'Page not found | ISC SKKU Seoul',
 'nf.title':'Page not found',
 'nf.msg':'The address may have changed or been typed incorrectly.',
 'nf.home':'Go to the home page'
}
};
var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSemEMyyCe5RWVgskzFCWCxmG2h9F5PjEDzOOx1raUHlOfolew/viewform?usp=publish-editor';
var ACCOUNT = '1005-303-895466';          /* ▶ 계좌번호가 바뀌면 이 줄과 visit.html, 위의 visit.bank 문구를 함께 고치세요 */

/* 이 파일이 실행되었다는 표시 */
window.__isc = 1;
var D = document, R = D.documentElement, B = D.body;
R.classList.remove('js-fail');
var HTML_LANG = {ko:'ko', zh:'zh-CN', en:'en'};
var lang = 'ko';
var PAGE = (B && B.getAttribute('data-page')) || 'home';
var ROOT = PAGE === 'nf' ? '/' : '';          /* 404 페이지는 어느 깊이의 주소에서도 보이므로 / 로 시작하는 주소를 씁니다 */
var ON_LANG = [];      /* 언어가 바뀔 때 다시 그려야 하는 기능들 */
var CALM = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

function $(id){ return D.getElementById(id); }
function all(sel, root){ return Array.prototype.slice.call((root || D).querySelectorAll(sel)); }
function t(key){ return (I18N[lang] && I18N[lang][key]) || I18N.ko[key] || ''; }
function tf(key, map){ var s = t(key); for(var k in map){ if(map.hasOwnProperty(k)) s = s.split('{' + k + '}').join(map[k]); } return s; }
function esc(s){ return String(s).replace(/[&<>"]/g, function(c){ return {'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;'}[c]; }); }
function pad(n){ return ('0' + n).slice(-2); }
/* 한 기능에 문제가 생겨도 나머지는 그대로 움직이도록 하나씩 따로 켭니다 */
function mod(name, fn){ try{ fn(); }catch(e){ if(window.console && console.warn) console.warn('[ISC] ' + name, e); } }
function near(el, margin, fn){
  if(!el) return;
  if(!window.IntersectionObserver){ fn(); return; }
  var io = new IntersectionObserver(function(en){ for(var i=0;i<en.length;i++){ if(en[i].isIntersecting){ io.disconnect(); fn(); return; } } }, {rootMargin: margin});
  io.observe(el);
}

/* ── 날짜 ── */
function iso(d){ return d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate()); }
function kst(){ return new Date(Date.now() + 9 * 3600000); }                 /* 한국 시간 (getUTC… 로 읽습니다) */
function utc(ymd){ var p = ymd.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
function addDays(ymd, n){ return iso(new Date(utc(ymd) + n * 86400000)); }
function daysTo(ymd){ return Math.round((utc(ymd) - utc(iso(kst()))) / 86400000); }
function fmt(ymd, how){       /* how: '' 1월 3일 · 'y' 2027년 1월 3일 · 'w' 1월 3일(일) */
  var p = ymd.split('-'), y = +p[0], m = +p[1], d = +p[2], w = t('cal.dowShort').split(',')[new Date(utc(ymd)).getUTCDay()];
  if(lang === 'en'){
    if(how === 'y') return t('cal.mon').split(',')[m-1] + ' ' + d + ', ' + y;
    return (how === 'w' ? w + ', ' : '') + t('cal.monShort').split(',')[m-1] + ' ' + d;
  }
  var s = lang === 'ko' ? m + '월 ' + d + '일' : m + '月' + d + '日';
  if(how === 'y') return y + (lang === 'ko' ? '년 ' : '年') + s;
  if(how === 'w') return s + (lang === 'ko' ? '(' + w + ')' : '（' + w + '）');
  return s;
}

/* ── 뒤 화면 스크롤 잠금 (메뉴, 안내 종이 공용) ── */
var locks = 0, lockY = 0;
function lock(on){
  if(on){
    if(locks++ === 0){ lockY = window.pageYOffset || 0; B.style.top = (-lockY) + 'px'; B.classList.add('lock'); }
    return;
  }
  if(!locks || --locks) return;
  var prev = R.style.scrollBehavior; R.style.scrollBehavior = 'auto';
  B.classList.remove('lock'); B.style.top = '';
  window.scrollTo(0, lockY);
  setTimeout(function(){ R.style.scrollBehavior = prev; }, 60);
}
/* 열린 창 안에서만 Tab 이 돌도록 */
function trap(e, box, extra){
  if(e.key !== 'Tab') return;
  var list = (extra || []).concat(all('a[href],button:not([disabled]),summary', box)).filter(function(x){ return x.offsetWidth || x.offsetHeight; });
  if(!list.length) return;
  var i = list.indexOf(D.activeElement);
  if(e.shiftKey && i <= 0){ e.preventDefault(); list[list.length - 1].focus(); }
  else if(!e.shiftKey && (i === list.length - 1 || i < 0)){ e.preventDefault(); list[0].focus(); }
}

/* ═══ 1. 언어 ═══ */
/* 중국어의 짧은 글은 낱말 가운데가 아니라 쉼표나 마침표에서 줄이 바뀌게 합니다 */
function soft(n){
  if(lang !== 'zh' || n.firstElementChild) return;
  var m = n.textContent.match(/[^，。；！？]+?(?:[，。；！？][”’」』]?| · |$)/g);
  if(m && m.length > 1) n.innerHTML = m.map(function(x){ return '<span class="sf">' + esc(x.trim()) + '</span>' + (/ $/.test(x) ? ' ' : ''); }).join('');
}
function applyLang(code){
  lang = I18N[code] ? code : 'ko';
  R.lang = HTML_LANG[lang];
  if(t('meta.' + PAGE)) D.title = t('meta.' + PAGE);
  all('[data-i18n]').forEach(function(n){
    var v = t(n.getAttribute('data-i18n'));
    if(v && n.innerHTML !== v) n.innerHTML = v;        /* 같은 글자면 건드리지 않습니다 */
  });
  all('.sd, .dt, .sub .lead, .info small').forEach(soft);
  all('[data-i18n-label]').forEach(function(n){ var v = t(n.getAttribute('data-i18n-label')); if(v) n.setAttribute('aria-label', v); });
  all('[data-lang]').forEach(function(b){ b.setAttribute('aria-current', b.getAttribute('data-lang') === lang ? 'true' : 'false'); });
  try{ localStorage.setItem('isc-lang', lang); }catch(e){}
  ON_LANG.forEach(function(f){ try{ f(); }catch(e){} });
  R.classList.remove('i18n-wait');
}
(function(){
  var saved = null;
  try{ saved = localStorage.getItem('isc-lang'); }catch(e){}
  /* 중국어 기기만 자동으로 중국어로, 그 밖에는 한국어로 엽니다 (검색 로봇이 한국어 페이지를 읽도록) */
  if(!saved) saved = (navigator.language || 'ko').toLowerCase().indexOf('zh') === 0 ? 'zh' : 'ko';
  lang = I18N[saved] ? saved : 'ko';
})();
D.addEventListener('click', function(e){ var b = e.target.closest ? e.target.closest('[data-lang]') : null; if(b) applyLang(b.getAttribute('data-lang')); });

/* ═══ 2. 메뉴바 (마우스를 올리면 다섯 칸의 아래 메뉴가 한 번에 펼쳐집니다) ═══ */
mod('gnb', function(){
  var hd = $('hd'), gnb = $('gnb');
  if(!hd || !gnb) return;
  var items = all('.gnb-item', gnb), timer = null, hush = false, touch = false;
  items.concat(all('.dr-list>li')).forEach(function(li){ if(li.getAttribute('data-sec') === PAGE){ li.classList.add('cur'); li.querySelector('a').setAttribute('aria-current', 'page'); } });
  function measure(){                                /* 가장 긴 칸에 맞춰 펼쳐질 높이를 정합니다 */
    var h = 0; hd.style.setProperty('--mega-h', 'auto');
    all('.gnb-sub', gnb).forEach(function(s){ h = Math.max(h, s.offsetHeight); });
    hd.style.setProperty('--mega-h', Math.ceil(h || 170) + 'px');
  }
  function hot(it){ items.forEach(function(x){ x.classList.toggle('hot', x === it); }); }
  function open(){ clearTimeout(timer); if(!hd.classList.contains('is-mega')){ measure(); hd.classList.add('is-mega'); } }
  function close(){ clearTimeout(timer); hd.classList.remove('is-mega'); hot(null); }
  function later(){ clearTimeout(timer); timer = setTimeout(close, 200); }
  if(window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches){
    hd.addEventListener('mouseover', function(e){
      var it = e.target.closest('.gnb-item');
      if(it){ open(); hot(it); }
      else if(e.target.closest('.mega,.mega-l')){ if(hd.classList.contains('is-mega')){ clearTimeout(timer); hot(null); } }
      else if(hd.classList.contains('is-mega')) later();
    });
    hd.addEventListener('mouseleave', later);
  }else{                                             /* 손으로 누르는 넓은 화면: 처음 누르면 펼치고, 한 번 더 누르면 그 페이지로 */
    touch = true;
    D.addEventListener('click', function(e){ if(hd.classList.contains('is-mega') && !gnb.contains(e.target)) close(); });
  }
  gnb.addEventListener('focusin', function(e){
    if(hush) return;
    var kb = true; try{ kb = e.target.matches(':focus-visible'); }catch(x){}
    if(kb && !touch){ open(); hot(e.target.closest('.gnb-item')); }
  });
  D.addEventListener('focusin', function(e){ if(hd.classList.contains('is-mega') && !gnb.contains(e.target)) close(); });
  D.addEventListener('keydown', function(e){
    if(e.key !== 'Escape' || !hd.classList.contains('is-mega')) return;
    var a = D.activeElement; close();
    if(a && gnb.contains(a)){ hush = true; a.closest('.gnb-item').querySelector('.gnb-top').focus(); hush = false; }
  });
  gnb.addEventListener('click', function(e){
    var a = e.target.closest('a'), it = a && a.closest('.gnb-item'); if(!a) return;
    if(touch && a.classList.contains('gnb-top') && !it.classList.contains('hot')){ e.preventDefault(); open(); hot(it); return; }
    close();
  });
  window.addEventListener('resize', close);
});

/* ═══ 3. 휴대폰 메뉴 ═══ */
mod('drawer', function(){
  var b = $('mbtn'), dr = $('drawer'), hd = $('hd');
  if(!b || !dr) return;
  function set(on){
    if(dr.classList.contains('open') === on) return;
    lock(on); dr.classList.toggle('open', on); hd.classList.toggle('is-open', on);
    b.setAttribute('aria-expanded', on ? 'true' : 'false'); dr.setAttribute('aria-hidden', on ? 'false' : 'true');
    if(on) dr.scrollTop = 0; else b.focus({preventScroll:true});
  }
  b.addEventListener('click', function(e){ e.preventDefault(); set(!dr.classList.contains('open')); });
  b.addEventListener('keydown', function(e){ if(e.key === ' '){ e.preventDefault(); b.click(); } });
  dr.addEventListener('click', function(e){ if(e.target.closest('a,[data-first]')) set(false); }, true);
  D.addEventListener('keydown', function(e){
    if(!dr.classList.contains('open')) return;
    if(e.key === 'Escape') set(false); else trap(e, dr, all('a,button', hd));
  });
  window.addEventListener('resize', function(){ if(window.innerWidth >= 900) set(false); });
});

/* ═══ 4. 사진 크게 보기 ═══
   data-zoom 이 붙은 사진을 누르면 흰 종이 위에 크게 펼쳐집니다. 사진첩 안에서는 앞뒤 사진으로 넘길 수 있습니다. */
var SHOT = {};                                       /* 사진 주소 → 찍은 날 (사진 파일 안에 적혀 있을 때만) */
function shotOn(src, fn){
  if(src in SHOT){ fn(SHOT[src]); return; }
  if(!window.fetch || !window.DataView) return;
  fetch(src, {headers:{Range:'bytes=0-65535'}}).then(function(r){ return r.ok ? r.arrayBuffer() : null; }).then(function(b){ SHOT[src] = b ? shotDate(new DataView(b)) : ''; fn(SHOT[src]); }).catch(function(){ SHOT[src] = ''; });
}
function monthOf(d){
  if(!d) return '';
  return lang === 'en' ? t('cal.monShort').split(',')[+d.slice(5,7) - 1] + ' ' + d.slice(0,4) : lang === 'ko' ? d.slice(0,4) + '년 ' + (+d.slice(5,7)) + '월' : d.slice(0,4) + '年' + (+d.slice(5,7)) + '月';
}
function shotDate(v){       /* 사진 파일 앞부분에서 '찍은 날짜'만 읽습니다 */
  try{
    if(v.getUint16(0) !== 0xFFD8) return '';
    var o = 2;
    while(o < v.byteLength - 12){
      var mk = v.getUint16(o), len = v.getUint16(o + 2);
      if(mk === 0xFFE1 && v.getUint32(o + 4) === 0x45786966){
        var b = o + 10, le = v.getUint16(b) === 0x4949, tag = function(dir, id){
          var c = v.getUint16(dir, le); for(var i=0;i<c;i++){ var e = dir + 2 + i * 12; if(v.getUint16(e, le) === id) return e; } return 0; };
        var ex = tag(b + v.getUint32(b + 4, le), 0x8769); if(!ex) return '';
        var dt = tag(b + v.getUint32(ex + 8, le), 0x9003); if(!dt) return '';
        var p = b + v.getUint32(dt + 8, le), s = ''; for(var k=0;k<10;k++) s += String.fromCharCode(v.getUint8(p + k));
        var m = s.match(/^(20\d\d):(0[1-9]|1[0-2]):(\d\d)$/); return m ? m[1] + '-' + m[2] + '-' + m[3] : '';
      }
      if((mk & 0xFF00) !== 0xFF00) return '';
      o += 2 + len;
    }
  }catch(e){}
  return '';
}
var zoom = null;                                     /* zoom([주소…], 몇 번째, 누른 곳) */
mod('zoom', function(){
  var z = null, im, cap, n, foot, list = [], cur = 0, from = null;
  function ic(d){ return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function make(){
    z = D.createElement('div'); z.className = 'zm'; z.hidden = true;
    z.setAttribute('role', 'dialog'); z.setAttribute('aria-modal', 'true'); z.setAttribute('data-i18n-label', 'gal.aria');
    z.innerHTML = '<div class="zm-t"><span aria-live="polite"></span><button type="button" data-i18n-label="close">' + ic('M5 5l14 14M19 5L5 19') + '</button></div><div class="zm-i"><img alt=""></div>' +
      '<div class="zm-b"><button type="button" data-i18n-label="gal.prev">' + ic('M14.5 5.5L8 12l6.5 6.5') + '</button><span class="n"></span><button type="button" data-i18n-label="gal.next">' + ic('M9.5 5.5L16 12l-6.5 6.5') + '</button></div>';
    B.appendChild(z);
    im = z.querySelector('img'); cap = z.querySelector('.zm-t span'); n = z.querySelector('.n'); foot = z.querySelector('.zm-b');
    var bs = all('button', z);
    bs[0].addEventListener('click', shut); bs[1].addEventListener('click', function(){ show(cur - 1); }); bs[2].addEventListener('click', function(){ show(cur + 1); });
    z.addEventListener('click', function(e){ if(!e.target.closest('button') && e.target !== im) shut(); });
    var x0 = null;
    z.addEventListener('touchstart', function(e){ x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, {passive:true});
    z.addEventListener('touchend', function(e){ if(x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if(Math.abs(d) > 50 && list.length > 1) show(cur + (d < 0 ? 1 : -1)); }, {passive:true});
  }
  function words(){ if(!z) return; [z].concat(all('[data-i18n-label]', z)).forEach(function(x){ x.setAttribute('aria-label', t(x.getAttribute('data-i18n-label'))); }); im.alt = t('gal.alt'); cap.textContent = monthOf(SHOT[list[cur]]); }
  function show(i){
    cur = (i + list.length) % list.length; var src = list[cur];
    im.src = src; n.textContent = (cur + 1) + ' / ' + list.length; foot.style.visibility = list.length > 1 ? '' : 'hidden'; words();
    shotOn(src, function(){ if(list[cur] === src) words(); });
  }
  function shut(){
    if(!z || z.hidden) return;
    z.classList.remove('on'); lock(false); setTimeout(function(){ z.hidden = true; im.removeAttribute('src'); }, CALM ? 0 : 220);
    if(from && D.contains(from)) from.focus({preventScroll:true});
  }
  zoom = function(srcs, i, b){
    if(!z) make(); if(!z.hidden) return;
    list = srcs; from = b; z.hidden = false; lock(true); show(i); void z.offsetWidth; z.classList.add('on'); z.querySelector('button').focus({preventScroll:true});
  };
  D.addEventListener('click', function(e){
    var b = e.target.closest('[data-zoom]'); if(!b) return;
    var g = b.closest('.album'), s = g ? all('[data-zoom]', g) : [b];
    zoom(s.map(function(x){ return x.getAttribute('data-zoom'); }), s.indexOf(b), b);
  });
  D.addEventListener('keydown', function(e){
    if(!z || z.hidden) return;
    if(e.key === 'Escape') shut(); else if(e.key === 'ArrowLeft' && list.length > 1) show(cur - 1); else if(e.key === 'ArrowRight' && list.length > 1) show(cur + 1); else trap(e, z);
  });
  ON_LANG.push(words);
});

/* ═══ 5. 처음 오신 분 안내 (모든 페이지에서 같은 내용) ═══ */
mod('sheet', function(){
  var sh = null, opener = null;
  function s(key, tag){ return '<' + tag + ' data-i18n="' + key + '">' + t(key) + '</' + tag + '>'; }
  function make(){
    var steps = '', faq = '', i;
    for(i=1;i<=4;i++) steps += '<li><span class="t" data-i18n="s' + i + '.at">' + t('s' + i + '.at') + '</span><div>' + s('s' + i + '.t', 'h3') + s('s' + i + '.d', 'p') + '</div></li>';
    for(i=1;i<=6;i++) faq += '<details>' + s('q' + i, 'summary') + '<div class="ans" data-i18n="a' + i + '">' + t('a' + i) + '</div></details>';
    sh = D.createElement('div'); sh.className = 'sheet'; sh.id = 'sheet'; sh.hidden = true;
    sh.innerHTML = '<div class="sheet-bk" data-close></div><div class="sheet-in" role="dialog" aria-modal="true" aria-labelledby="sheetT">' +
      '<div class="sheet-x"><button type="button" data-close data-i18n-label="close" aria-label="' + t('close') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>' +
      '<h2 id="sheetT" data-i18n="first.title">' + t('first.title') + '</h2><p class="lead" data-i18n="first.sub">' + t('first.sub') + '</p>' +
      '<ol class="steps">' + steps + '</ol><p class="links"><a class="lk" href="' + ROOT + 'worship.html#order" data-i18n="ord.link">' + t('ord.link') + '</a></p><h3 class="faq-h" data-i18n="faq.title">' + t('faq.title') + '</h3><div class="faq">' + faq + '</div>' +
      '<div class="cta"><a class="btn" href="' + FORM + '" target="_blank" rel="noopener" data-i18n="first.cta1">' + t('first.cta1') + '</a>' +
      '<a class="btn line" href="' + ROOT + 'visit.html#map" data-i18n="first.cta2">' + t('first.cta2') + '</a></div></div>';
    B.appendChild(sh);
  }
  function open(from){
    if(!sh) make();
    if(!sh.hidden) return;
    opener = from; sh.hidden = false; lock(true); void sh.offsetWidth;
    sh.classList.add('on'); sh.querySelector('.sheet-in').scrollTop = 0;
    sh.querySelector('.sheet-x button').focus({preventScroll:true});
  }
  function close(){
    if(!sh || sh.hidden) return;
    sh.classList.remove('on'); lock(false);
    setTimeout(function(){ sh.hidden = true; }, CALM ? 0 : 420);
    if(opener && D.contains(opener)) opener.focus({preventScroll:true});
  }
  D.addEventListener('click', function(e){
    var o = e.target.closest('[data-first]');
    if(o){ e.preventDefault(); setTimeout(function(){ open(o); }, 0); return; }
    if(e.target.closest('[data-close]') || (sh && !sh.hidden && e.target.closest('.sheet-in a'))) close();
  });
  D.addEventListener('keydown', function(e){ if(!sh || sh.hidden) return; if(e.key === 'Escape') close(); else trap(e, sh.querySelector('.sheet-in')); });
});

/* ═══ 6. 오른쪽 아래: 맨 위로, 처음 오신 분 ═══
   아래로 읽어 내려가는 동안에는 숨어 있다가, 위로 조금 올리면 나타납니다. 글을 가리지 않습니다. */
mod('dock', function(){
  var dk = $('dock'), ft = $('ft');
  if(!dk) return;
  var last = window.pageYOffset || 0, up = 0, atFoot = false, atFirst = false;
  function paint(){
    if(B.classList.contains('lock')) return;
    var y = window.pageYOffset || 0, d = y - last; last = y;
    if(d > 0) up = 0; else up -= d;
    dk.classList.toggle('on', y > window.innerHeight * .9 && up > 30 && !atFoot && !atFirst);
  }
  window.addEventListener('scroll', paint, {passive:true});
  $('dockTop').addEventListener('click', function(){ window.scrollTo({top:0, behavior: CALM ? 'auto' : 'smooth'}); });
  if(window.IntersectionObserver){
    if(ft) new IntersectionObserver(function(en){ atFoot = en[0].isIntersecting; if(atFoot) dk.classList.remove('on'); }).observe(ft);
    var g = $('first'); if(g) new IntersectionObserver(function(en){ atFirst = en[0].isIntersecting; if(atFirst) dk.classList.remove('on'); }).observe(g);
  }
});

/* ═══ 7. 유튜브: 화면 가까이 왔을 때만 불러옵니다 ═══ */
mod('youtube', function(){
  function load(box){
    if(box.getAttribute('data-done')) return;
    box.setAttribute('data-done', '1');
    var f = D.createElement('iframe'), shown = false;
    f.title = 'ISC SKKU Seoul YouTube';
    f.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
    f.setAttribute('allowfullscreen', '');
    f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
    box.classList.add('yt-fade');
    function show(){ if(!shown){ shown = true; box.classList.add('yt-ready'); } }
    f.addEventListener('load', show); setTimeout(show, 8000);
    f.src = box.getAttribute('data-yt'); box.appendChild(f);
  }
  function start(){
    try{ if(navigator.connection && navigator.connection.saveData) return; }catch(e){}      /* 데이터 절약 모드에서는 바로가기만 */
    all('[data-yt]').forEach(function(b){ near(b, '0px', function(){ load(b); }); });
  }
  if(D.readyState === 'complete') start(); else{ window.addEventListener('load', start); setTimeout(start, 5000); }
});

/* ═══ 8. 교회 사진 (홈에서는 저절로 넘어갑니다) ═══
   photos 폴더의 photo1.jpg ~ photo5.jpg 를 같은 이름으로 바꾸면 그대로 바뀝니다.
   photo6.jpg, photo7.jpg … 를 올리면 맨 뒤에 저절로 이어집니다. 사진에 찍은 날짜가 들어 있으면 연월을 적어 줍니다. */
function nextPhoto(no, add){                         /* 다음 번호의 사진이 있으면 하나씩 이어 붙입니다 */
  if(no > 30) return;
  var src = 'photos/photo' + no + '.jpg';
  fetch(src, {method:'HEAD'}).then(function(r){ if(r.ok) add(src, function(){ nextPhoto(no + 1, add); }); }).catch(function(){});
}
mod('gallery', function(){
  /* 홈: 화면에 보이면 저절로 넘어가기 시작해 4.5초마다 한 장씩 부드럽게 바뀌고, 마지막 사진 다음에는 다시 첫 사진으로 돌아옵니다.
     멈춤 단추를 누르거나, 사진을 크게 열어 두거나, 다른 창을 보는 동안에는 멈춥니다. 옆으로 밀거나 화살표를 눌러도 넘어갑니다. */
  all('.gal').forEach(function(g){
    var tr = g.querySelector('.gal-track'), cap = g.querySelector('.cap'), n = g.querySelector('.n'), play = g.querySelector('[data-play]'), big = g.querySelector('[data-big]');
    var cur = 0, shown = 0, timer = 0, clean = 0, auto = !CALM, over = false, seen = false, asked = false, first = true, x0 = null, y0 = 0;
    if(!tr || !items().length) return;
    try{ if(navigator.connection && navigator.connection.saveData) auto = false; }catch(e){}
    function items(){ return all('li', tr); }
    function srcs(){ return items().map(function(li){ return li.querySelector('img').getAttribute('src'); }); }
    function words(){
      var s = srcs(), src = s[cur];
      if(n) n.textContent = (cur + 1) + ' / ' + s.length;
      if(cap) cap.textContent = monthOf(SHOT[src]);
      if(seen && !(src in SHOT)) shotOn(src, function(){ if(srcs()[cur] === src) words(); });
      if(play){ var k = t(auto ? 'gal.pause' : 'gal.play'); play.setAttribute('aria-label', k); play.title = k; g.classList.toggle('paused', !auto); }
    }
    function tick(){                                 /* 다음 사진까지 남은 시간을 처음부터 다시 잽니다 */
      clearTimeout(timer);
      if(auto && seen && !over && !D.hidden && items().length > 1) timer = setTimeout(function(){ if(B.classList.contains('lock')) tick(); else go(cur + 1); }, first ? 3000 : 4500);
    }
    function ahead(){ var li = items(), nx = (cur + 1) % li.length; li.forEach(function(x, k){ x.classList.toggle('nx', k === nx && k !== shown); }); }      /* 다음 사진 한 장만 미리 받아 둡니다 */
    function swap(to){
      var li = items(); if(cur !== to || shown === to) return;
      li.forEach(function(x, k){ x.classList.toggle('was', k === shown); if(k !== to) x.classList.remove('on'); });
      li[to].classList.add('nx'); void li[to].offsetWidth; li[to].classList.add('on'); shown = to;
      clearTimeout(clean); clean = setTimeout(function(){ items().forEach(function(x){ x.classList.remove('was'); }); ahead(); }, CALM ? 0 : 950);
      tick();
    }
    function go(k, hop){
      var li = items(), c = li.length, d = k < cur ? -1 : 1, to = (k + c) % c, im = li[to].querySelector('img');
      function skip(){ if(cur !== to) return; if((hop || 0) < c) go(to + d, (hop || 0) + 1); else tick(); }      /* 받지 못한 사진은 건너뜁니다 */
      clearTimeout(timer); first = false; cur = to; words();
      if(to === shown){ tick(); return; }
      li[to].classList.add('nx'); im.loading = 'eager';                        /* 아직 받지 못한 사진은 다 받은 뒤에 바꿉니다 */
      if(im.complete) im.naturalWidth ? swap(to) : skip();
      else{ im.addEventListener('load', function(){ swap(to); }, {once: true}); im.addEventListener('error', skip, {once: true}); }
      if(to >= c - 2) more();
    }
    function more(){                                 /* photo6.jpg 부터 올라와 있으면 이어 붙입니다 */
      if(asked) return; asked = true;
      nextPhoto(items().length + 1, function(s, on){ var x = D.createElement('li'); x.innerHTML = '<img src="' + s + '" alt="' + esc(t('gal.alt')) + '" loading="lazy" decoding="async">'; tr.appendChild(x); words(); on(); });
    }
    g.classList.add('fx'); items()[0].classList.add('on'); tr.removeAttribute('tabindex'); tr.scrollLeft = 0;
    all('[data-go]', g).forEach(function(b){ b.addEventListener('click', function(){ go(cur + (+b.getAttribute('data-go'))); }); });
    if(play){ play.hidden = CALM; play.addEventListener('click', function(){ auto = !auto; words(); if(auto) go(cur + 1); else tick(); }); }
    if(big) big.addEventListener('click', function(){ if(zoom) zoom(srcs(), cur, big); });
    tr.addEventListener('click', function(e){ if(e.target.tagName === 'IMG' && zoom) zoom(srcs(), cur, big); });
    g.addEventListener('keydown', function(e){ if(e.key === 'ArrowLeft' || e.key === 'ArrowRight'){ e.preventDefault(); go(cur + (e.key === 'ArrowLeft' ? -1 : 1)); } });
    g.addEventListener('focusin', function(e){ var k = true; try{ k = e.target.matches(':focus-visible'); }catch(x){} if(k){ over = true; tick(); } });
    g.addEventListener('focusout', function(e){ if(!g.contains(e.relatedTarget)){ over = false; tick(); } });
    tr.addEventListener('touchstart', function(e){ clearTimeout(timer); x0 = e.touches.length === 1 ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, {passive: true});
    tr.addEventListener('touchend', function(e){ var c = e.changedTouches[0], dx = x0 === null ? 0 : c.clientX - x0; x0 = null; if(Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(c.clientY - y0) * 1.2) go(cur + (dx < 0 ? 1 : -1)); else tick(); }, {passive: true});
    tr.addEventListener('touchcancel', function(){ x0 = null; tick(); }, {passive: true});
    D.addEventListener('visibilitychange', tick);
    ON_LANG.push(words); words();
    if(window.IntersectionObserver) new IntersectionObserver(function(en){ var on = en[en.length - 1].isIntersecting; if(on === seen) return; seen = on; if(on){ words(); if(auto) ahead(); } tick(); }, {threshold: .25}).observe(tr);
    else{ seen = true; words(); ahead(); tick(); }
  });
  var al = $('album');                               /* 사역 페이지: 작게 모아 놓은 사진첩 */
  if(al) near(al, '400px', function(){
    nextPhoto(all('li', al).length + 1, function(s, on){
      var x = D.createElement('li'); x.innerHTML = '<button type="button" class="zoom" data-zoom="' + s + '" data-i18n-label="zoom" aria-label="' + esc(t('zoom')) + '"><img src="' + s + '" alt="" loading="lazy"></button>'; al.appendChild(x); on();
    });
  });
});

/* ═══ 지도 ═══
   마우스를 올리면 지도가 살짝 다가오고, 혜화역 4번 출구에서 교회까지 걸어오는 길이 금빛으로 그려집니다.
   손으로 보는 화면에서는 지도가 보일 때 한 번 걸어옵니다. */
mod('map', function(){
  all('.map').forEach(function(m){
    var a = m.querySelector('a'), line = m.querySelector('.trail path'), dot = m.querySelector('.trail g'), on = false, L = 0;
    if(CALM || !a || !line || !line.getTotalLength || !window.requestAnimationFrame) return;
    function at(p){ var q = line.getPointAtLength(L * p); dot.setAttribute('transform', 'translate(' + q.x.toFixed(1) + ' ' + q.y.toFixed(1) + ')'); line.style.strokeDashoffset = (L * (1 - p)).toFixed(1); }
    function walk(){
      if(on) return; on = true; L = L || line.getTotalLength(); line.style.strokeDasharray = L.toFixed(1); at(0); m.classList.add('walking');
      var t0 = null;
      requestAnimationFrame(function step(now){
        if(t0 === null) t0 = now + 180;
        var p = Math.max(0, Math.min(1, (now - t0) / 2600)); at(p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
        if(p < 1){ requestAnimationFrame(step); return; }
        m.classList.add('there'); setTimeout(function(){ m.classList.remove('walking'); }, 900); setTimeout(function(){ m.classList.remove('there'); on = false; }, 1400);
      });
    }
    a.addEventListener('mouseenter', walk); a.addEventListener('focus', walk);
    a.addEventListener('mousemove', function(e){ var r = m.getBoundingClientRect(); a.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(2)); a.style.setProperty('--my', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(2)); });
    if(window.IntersectionObserver && window.matchMedia && matchMedia('(hover:none)').matches){ var io = new IntersectionObserver(function(en){ if(en[0].isIntersecting){ io.disconnect(); setTimeout(walk, 300); } }, {threshold: .7}); io.observe(m); }
  });
});

/* ═══ 9. 계좌번호 복사 ═══ */
mod('copy', function(){
  var b = $('copyBtn'); if(!b) return;
  function done(){ b.textContent = t('copy.done'); b.classList.add('ok'); setTimeout(function(){ b.textContent = t('copy.btn'); b.classList.remove('ok'); }, 1800); }
  function old(){
    var x = D.createElement('textarea'); x.value = ACCOUNT; x.setAttribute('readonly', ''); x.style.position = 'fixed'; x.style.left = '-9999px';
    B.appendChild(x); x.select(); x.setSelectionRange(0, ACCOUNT.length); try{ if(D.execCommand('copy')) done(); }catch(e){} B.removeChild(x);
  }
  b.addEventListener('click', function(){ if(navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(ACCOUNT).then(done).catch(old); else old(); });
});

/* ═══ 10. 아직 올리지 않은 사진 자리는 조용히 비워 둡니다 ═══ */
mod('img', function(){
  all('img[data-opt]').forEach(function(i){ function off(){ i.hidden = true; } i.addEventListener('error', off); if(i.complete && !i.naturalWidth) off(); });
});

/* 첫 화면 아래의 큰 사진 한 장(휴대폰의 성경 사진)은 첫 화면을 다 받은 다음에 받습니다. 첫 화면이 그만큼 빨리 뜹니다 */
mod('late', function(){
  var on = false;
  function go(){ if(on) return; on = true; all('img[data-late]').forEach(function(i){ near(i, '1400px', function(){ i.src = i.getAttribute('data-late'); i.removeAttribute('data-late'); }); }); }
  if(D.readyState === 'complete') go(); else{ window.addEventListener('load', go); setTimeout(go, 4000); }
});

/* ═══ 11. 교회 비전 (vision.txt) ═══
   한국어, 중국어, 영어 순서로 다섯 줄씩: 이름 / 표어 / 작은 표어 / 말씀 / 성경 구절. 비워 둘 줄에는 - 하나만 적습니다. */
mod('vision', function(){
  if(!D.querySelector('[data-vis]')) return;
  var KEYS = ['vis.label', 'vis.title', 'vis.sub', 'vis.verse', 'vis.ref'], HEAD = {'한국어':'ko', '中文':'zh', 'english':'en'};
  function parse(txt){
    var out = {}, cur = null;
    txt.replace(/^\uFEFF/, '').split(/\r?\n/).forEach(function(l){
      l = l.trim(); if(!l || l.charAt(0) === '#') return;
      var m = l.match(/^\[\s*(.+?)\s*\]$/);
      if(m){ cur = HEAD[m[1].toLowerCase()] ? (out[HEAD[m[1].toLowerCase()]] = []) : null; return; }
      if(cur && cur.length < 5) cur.push(l);
    });
    return out;
  }
  function phrases(x){ return x.replace(/[^，。；：！？]+[，。；：！？”’」』]*/g, function(m){ return m.length > 16 ? m : '<span class="nw">' + m + '</span>'; }); }      /* 중국어 말씀은 낱말 가운데가 아니라 쉼표에서 줄이 바뀌도록 */
  var BORN = year(I18N.ko['vis.label']);
  function year(x){ var m = String(x || '').match(/20\d\d/); return m ? +m[0] : 0; }
  function use(txt){
    var v = parse(txt); if(!v.ko || v.ko.length < 2) return false;
    if(year(v.ko[0]) && year(v.ko[0]) < BORN) return false;      /* 지난해 표어가 적힌 옛 파일이 남아 있어도 새 표어를 덮지 않습니다 */
    ['ko', 'zh', 'en'].forEach(function(c){ var a = v[c] && v[c].length > 1 ? v[c] : null; if(a) KEYS.forEach(function(k, i){ var x = a[i] && a[i] !== '-' ? esc(a[i]) : ' '; I18N[c][k] = c === 'zh' && k === 'vis.verse' && x.trim() ? phrases(x) : x; }); });
    all('[data-vis] [data-i18n]').forEach(function(n){ var k = n.getAttribute('data-i18n'); if(KEYS.indexOf(k) < 0) return; var x = t(k); n.innerHTML = x; n.hidden = !x.trim(); });
    fit();
    return true;
  }
  /* 표어와 말씀이 아무리 길어도 사진 밖으로 나가지 않도록: 먼저 말씀을 조금 작게, 그래도 넘치면 말씀은 교회 소개에서만 보이고, 마지막으로 표어를 조금 작게 (휴대폰에서는 말씀이 아래 성경 사진 위에 따로 있습니다) */
  function fit(){
    var o = D.querySelector('.ov.v'), w = D.querySelector('.word'), i = 0;
    if(w) w.hidden = all('[data-i18n]', w).every(function(n){ return n.hidden; });
    if(!o || !o.offsetWidth) return;
    var d = o.firstElementChild; o.classList.remove('f1', 'f2', 'f3');
    while(i < 3 && (d.offsetTop < 11 || d.offsetTop + d.offsetHeight > o.clientHeight - 9)) o.classList.add('f' + (++i));
  }
  window.addEventListener('resize', fit); window.addEventListener('load', fit);
  if(D.fonts && D.fonts.ready) D.fonts.ready.then(fit);
  var KEEP = 'isc-vision-2', old = null;
  try{ old = sessionStorage.getItem(KEEP); }catch(e){}
  if(old) use(old);
  fetch('vision.txt', {cache:'no-cache'}).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(x){
    if(x !== old && use(x)){ try{ sessionStorage.setItem(KEEP, x); }catch(e){} }
  }).catch(function(){});
  ON_LANG.push(function(){ all('[data-vis] [data-i18n]').forEach(function(n){ n.hidden = !t(n.getAttribute('data-i18n')).trim(); }); fit(); });
  fit();
});

/* ═══════════════════════════════════════════════════════════════
   12. 교회 소식, 주보, 이번 주일 안내 (news.txt 를 읽어 저절로 만듭니다)
       소식 글은 어느 언어로 보든 한국어 원문 그대로 나옵니다. 매주 번역 파일을 만들 필요가 없습니다.
   ═══════════════════════════════════════════════════════════════ */
function parseNews(text){
  var weeks = [], cur = null, item = null;
  text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n').forEach(function(line){
    line = line.replace(/\s+$/, '');
    var d = line.match(/^\s*(\d{4})\s*\.\s*(\d{1,2})\s*\.\s*(\d{1,2})\s*\.?\s*$/);
    if(d){ cur = {ymd: d[1] + '-' + pad(+d[2]) + '-' + pad(+d[3]), items: []}; weeks.push(cur); item = null; return; }
    if(!line.trim() || !cur) return;
    var m = line.match(/^\s*(\d+)\s*\.\s*(.*)$/);
    if(m){ item = {head: m[2].replace(/\s*[:：]\s*$/, '').trim(), rest: []}; cur.items.push(item); }
    else if(item) item.rest.push(line.trim());
  });
  return weeks.filter(function(w){ return w.items.length; }).sort(function(a, b){ return a.ymd < b.ymd ? 1 : -1; });
}
/* 글 속의 날짜 찾기. '12월 23일~2월 24일' 같은 기간은 건너뜁니다 */
function datesIn(txt, base, keepRange){
  var re = /(?:(\d{4})\s*[년年]\s*)?(\d{1,2})\s*[월月]\s*(\d{1,2})\s*[일日]/g, m, out = [], by = +base.slice(0,4), bm = +base.slice(5,7);
  while((m = re.exec(txt))){
    var mo = +m[2], d = +m[3], y = m[1] ? +m[1] : by + (mo < bm - 6 ? 1 : 0);
    if(mo < 1 || mo > 12 || d < 1 || new Date(Date.UTC(y, mo - 1, d)).getUTCDate() !== d) continue;
    if(!keepRange && (/^\s*([(（][^)）]*[)）])?\s*(~|까지|至|到)/.test(txt.slice(re.lastIndex)) || /~\s*$/.test(txt.slice(0, m.index)))) continue;
    out.push(y + '-' + pad(mo) + '-' + pad(d));
  }
  return out;
}
var FACT_RE = /^([A-Za-z\uAC00-\uD7A3\u4E00-\u9FFF][A-Za-z\uAC00-\uD7A3\u4E00-\u9FFF ]{0,6})\s*[:：]\s*(\S.*)$/;
var WELCOME_RE = /새로\s*(나오신|오신)\s*분|새가족|처음\s*오신|新朋友|新来的|first[\s-]time|newcomer|new\s+(friends|members|visitors)/i;
function sentence(x){ return x.length > 10 && /(다|요|니다|세요)\s*[.!?。！？]?\s*$|[.!?。！？]\s*$/.test(x); }
/* '시간: … / 장소: …' 는 표로, 나머지 줄은 이어지는 글로 */
function split(rest){
  var text = [], facts = [], run = '';
  function flush(){ if(run) text.push(run); run = ''; }
  rest.forEach(function(line){
    var lastFact = null, plain = [];
    String(line).split(/\s+\/\s+/).forEach(function(seg){
      seg = seg.trim(); if(!seg) return;
      var m = seg.match(FACT_RE);
      if(m && !/^[“”"'‘「『(]/.test(seg)){ lastFact = [m[1].trim(), m[2].trim()]; facts.push(lastFact); }
      else if(lastFact && !sentence(seg)) lastFact[1] += ' / ' + seg;
      else{ plain.push(seg); lastFact = null; }
    });
    if(!plain.length){ flush(); return; }
    var p = plain.join(' / ');
    if(/^([“"「『(]|[-•·*※]|\d+\))/.test(p) && !/[가-힣]”?\s*(은|는|이|가|을|를|의|에)\s/.test(p.slice(0, 14))){ flush(); text.push(p); }
    else run = run ? run + (/[\u3000-\u303F\uFF00-\uFFEF\u4E00-\u9FFF]$/.test(run) ? '' : ' ') + p : p;
  });
  flush();
  return {text: text, facts: facts};
}
/* 가장 가까운 앞날의 날짜 */
function soon(it, base){
  var best = null; it = it.src || it;
  datesIn(it.head + ' ' + it.rest.join(' '), base).forEach(function(d){ var n = daysTo(d); if(n >= 0 && n <= 90 && (!best || n < best.n)) best = {ymd: d, n: n}; });
  return best;
}
function ddText(s){ return fmt(s.ymd, 'w') + ', ' + (s.n === 0 ? t('d.today') : s.n === 1 ? t('d.tomorrow') : tf('d.in', {n: s.n})); }
function bodyHtml(it){
  var f = split(it.rest), h = f.text.map(function(x){ return '<p>' + esc(x) + '</p>'; }).join('');
  if(f.facts.length) h += '<dl class="facts">' + f.facts.map(function(x){ return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') + '</dl>';
  return h;
}
function actsHtml(it){
  if(!WELCOME_RE.test(it.head)) return '';
  return '<p class="acts" lang="' + HTML_LANG[lang] + '"><button type="button" class="lk" data-first>' + t('news.guide') + '</button><a class="lk" href="' + FORM + '" target="_blank" rel="noopener">' + t('nav.register') + '</a></p>';
}
function itemHtml(it, base, plain){
  var s = plain ? null : soon(it, base);
  return '<article class="nw-item">' + (s ? '<span class="dday" lang="' + HTML_LANG[lang] + '">' + ddText(s) + '</span>' : '') + '<h3>' + esc(it.head) + '</h3>' + bodyHtml(it) + (plain ? '' : actsHtml(it)) + '</article>';
}
/* 홈의 소식판: 제목만 보이고, 흰 종이 한 장이 차례로 내려가며 하나씩 짚어 줍니다. 제목을 누르면 그 자리에서 내용이 열립니다.
   마우스를 올리거나 손으로 누르고 있는 동안에는 멈춥니다. */
function roll(root, list){
  var ctl = $('rollCtl'), n = $('rollN'), play = $('rollPlay'), slip = null, cur = 0, open = -1, auto = !CALM, over = false, seen = false, MAX = 10;
  function rows(){ return all('.rl', list); }
  function place(){
    var r = rows()[cur]; if(!r || !slip) return;
    slip.style.height = r.offsetHeight + 'px'; slip.style.transform = 'translateY(' + r.offsetTop + 'px)';
  }
  function state(){
    root.classList.toggle('open', open >= 0); root.classList.toggle('hold', over || !seen || D.hidden || !auto);
    if(ctl) ctl.classList.toggle('paused', !auto);
    if(play){ var k = t(auto ? 'nb.pause' : 'nb.play'); play.setAttribute('aria-label', k); play.title = k; }
  }
  function to(i){                                     /* 종이를 i 번째 제목으로 옮기고, 아래 금빛 줄을 처음부터 다시 채웁니다 */
    var r = rows(); if(!r.length) return;
    cur = (i + r.length) % r.length;
    r.forEach(function(x, k){ x.classList.toggle('on', k === cur); });
    if(n) n.textContent = pad(cur + 1) + ' / ' + pad(r.length);
    root.classList.remove('play'); place(); void root.offsetWidth; if(open < 0 && !CALM) root.classList.add('play');
    state();
  }
  function toggle(i){
    var r = rows(); open = open === i ? -1 : i;
    r.forEach(function(x, k){ var b = x.querySelector('button'), p = x.querySelector('.rl-p'); if(!b) return; b.setAttribute('aria-expanded', k === open ? 'true' : 'false'); p.hidden = k !== open; });
    to(i);
  }
  list.addEventListener('animationend', function(e){ if(e.animationName === 'fill' && open < 0) to(cur + 1); });
  list.addEventListener('click', function(e){ var b = e.target.closest('button.rl-b'); if(b) toggle(+b.getAttribute('data-i')); });
  list.addEventListener('mouseover', function(e){ var x = e.target.closest('.rl'); if(!x || open >= 0) return; var i = rows().indexOf(x); if(i >= 0 && i !== cur) to(i); });
  list.addEventListener('focusin', function(e){ var x = e.target.closest('.rl'); if(x && open < 0){ var i = rows().indexOf(x); if(i !== cur) to(i); } });
  if(window.matchMedia && matchMedia('(hover:hover)').matches){ root.addEventListener('mouseenter', function(){ over = true; state(); }); root.addEventListener('mouseleave', function(){ over = false; state(); }); }
  root.addEventListener('focusin', function(e){ var k = true; try{ k = e.target.matches(':focus-visible'); }catch(x){} if(k){ over = true; state(); } });
  root.addEventListener('focusout', function(e){ if(!root.contains(e.relatedTarget)){ over = false; state(); } });
  function step(d){ if(open >= 0) toggle(open); to(cur + d); }
  if($('rollPrev')) $('rollPrev').addEventListener('click', function(){ step(-1); });
  if($('rollNext')) $('rollNext').addEventListener('click', function(){ step(1); });
  if(play){ if(CALM) play.hidden = true; play.addEventListener('click', function(){ auto = !auto; if(auto && open >= 0) toggle(open); state(); }); }
  D.addEventListener('visibilitychange', state);
  if(window.IntersectionObserver) new IntersectionObserver(function(en){ seen = en[en.length - 1].isIntersecting; state(); }, {threshold: .2}).observe(root); else seen = true;
  window.addEventListener('resize', place); window.addEventListener('load', place);
  if(D.fonts && D.fonts.ready) D.fonts.ready.then(place);
  return {paint: function(w){
    var was = open; open = -1; list.lang = 'ko';
    list.innerHTML = '<li class="slip" aria-hidden="true"><i></i></li>' + w.items.slice(0, MAX).map(function(it, i){
      var s = soon(it, w.ymd), body = bodyHtml(it) + actsHtml(it), ui = HTML_LANG[lang];
      var head = '<span class="rl-n">' + pad(i + 1) + '</span><span class="rl-t">' + esc(it.head) + '</span><span class="rl-d" lang="' + ui + '">' + (s ? (s.n === 0 ? t('d.today') : fmt(s.ymd, 'w')) : '') + '</span>';
      return '<li class="rl">' + (body ? '<button type="button" class="rl-b" data-i="' + i + '" aria-expanded="false" aria-controls="nr' + i + '">' + head + '<span class="rl-i" aria-hidden="true"></span></button><div class="rl-p" id="nr' + i + '" hidden><div class="nw-item">' + body + '</div></div>' : '<p class="rl-b">' + head + '</p>') + '</li>';
    }).join('');
    slip = list.querySelector('.slip'); if(ctl) ctl.hidden = w.items.length < 2;
    if(was >= 0) toggle(was); else to(Math.min(cur, w.items.length - 1));
  }};
}

mod('news', function(){
  var list = $('homeNews'), full = $('fullNews'), arch = $('arch'), papers = all('[data-paper]'), NEWS = [], jubo = null, has = {};
  function load(){
    return fetch('news.txt', {cache:'no-cache'}).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(x){ var w = parseNews(x); if(!w.length) throw 0; return w; });
  }
  function hasPdf(ymd){
    if(!(ymd in has)) has[ymd] = fetch('jubo/' + ymd + '.pdf', {method:'HEAD'}).then(function(r){ return r.ok; }).catch(function(){ return false; });
    return has[ymd];
  }

  /* ── 이번 주일 (한국 시간으로 계산합니다) ── */
  var NAMES = [
    [/신년\s*감사|새해\s*감사|신년\s*예배/, '新年感恩崇拜', 'New Year Thanksgiving Service'], [/송년/, '岁末感恩崇拜', 'Year-End Thanksgiving Service'],
    [/송구영신/, '跨年崇拜', 'Watch Night Service'], [/성탄|크리스마스/, '圣诞庆祝崇拜', 'Christmas Service'], [/추수감사/, '感恩节崇拜', 'Thanksgiving Service'],
    [/부활/, '复活节崇拜', 'Easter Service'], [/종려/, '棕枝主日崇拜', 'Palm Sunday Service'], [/맥추/, '麦秋感恩崇拜', 'First Fruits Thanksgiving Service'],
    [/종교교회.*연합/, '宗桥教会联合崇拜', 'Joint Service with Jongkyo Church'], [/연합/, '联合崇拜', 'Joint Service'], [/야외/, '户外崇拜', 'Outdoor Service'],
    [/장립|안수|임직/, '按立崇拜', 'Ordination Service'], [/창립|설립/, '教会成立纪念崇拜', 'Church Anniversary Service'], [/성찬/, '圣餐崇拜', 'Communion Service'],
    [/세례/, '洗礼崇拜', 'Baptism Service'], [/초청|전도축제/, '新朋友邀请崇拜', 'Invitation Service'], [/개강/, '开学崇拜', 'New Semester Service'], [/종강/, '学期末崇拜', 'End of Semester Service'], [/졸업/, '毕业崇拜', 'Graduation Service']
  ];
  function special(target){                   /* 그 주일에 드리는 특별한 예배의 이름과, 장소가 다른지 여부 (최근 네 주의 소식에서 찾습니다) */
    var out = null;
    NEWS.slice(0, 4).forEach(function(w, no){ w.items.forEach(function(it){
      if(out) return;
      var gap = no ? -1 : Math.round((utc(target) - utc(w.ymd)) / 86400000);
      var h = it.head.replace(/\s*안내\s*$/, ''), m = h.match(/^(.*?예배)(?=$|\s|및|와|과|,)/); if(!m) return;
      var txt = it.head + ' ' + it.rest.join(' ');
      var hit = datesIn(txt, w.ymd).indexOf(target) >= 0 || (gap === 7 && /다음\s*주일/.test(txt) && !datesIn(txt, w.ymd).length) || (gap === 0 && /오늘/.test(txt));
      if(hit) out = {name: m[1].trim(), away: /연합\s*예배|야외\s*예배/.test(m[1]) || /예배가\s*없습니다|예배는\s*없습니다/.test(txt)};
    }); });
    if(out && lang !== 'ko'){ var f = null; NAMES.forEach(function(n){ if(!f && n[0].test(out.name)) f = lang === 'zh' ? n[1] : n[2]; }); out.name = f || ''; }
    return out;
  }
  function big(x){ return x.replace(/\d+(?::\d+)?/g, '<b>$&</b>'); }      /* 날짜와 시간의 숫자는 크게 */
  function paintNow(){
    var L = $('nowL'), H = $('nowH'), S = $('nowS'); if(!H) return;
    var d = kst(), dow = d.getUTCDay(), m = d.getUTCHours() * 60 + d.getUTCMinutes(), today = iso(d), k, ymd;
    if(dow === 0 && m < 900){ k = 'today'; ymd = today; }
    else if(dow === 0 && m < 990){ k = 'live'; ymd = today; }
    else{ k = dow === 0 ? 'next' : 'this'; ymd = addDays(today, dow === 0 ? 7 : 7 - dow); }
    var s = special(ymd), away = s && s.away;
    function put(el, h){ if(el && el.innerHTML !== h) el.innerHTML = h; }
    put(L, t(away && k === 'live' ? 'now.l.today' : 'now.l.' + k));
    H.classList.toggle('tx', k === 'live' && !away);
    put(H, big(away ? fmt(ymd, 'w') : k === 'today' ? t('now.h.today') : k === 'live' ? t('now.h.live') : tf('now.h', {d: fmt(ymd)})));
    if(away) put(S, (s.name ? '<span class="svc">' + esc(s.name) + '</span><br>' : t('now.s.away') + '<br>') + '<a class="lk" href="news.html#news">' + t('now.awayLink') + '</a>');
    else put(S, s && s.name ? '<span class="svc">' + esc(s.name) + '</span>' : t('now.s'));
    if($('nowP')) $('nowP').hidden = !!away;          /* 다른 곳에서 드리는 주일에는 교회 주소를 보이지 않습니다 */
  }

  /* ── 기도회 방학 ── */
  function rest(){                             /* 가장 최근에 실린 기도회 소식을 봅니다. 방학 동안 소식에서 빠져도 다시 시작하는 날까지 기억합니다 */
    var r = null, seen = false;
    NEWS.slice(0, 16).forEach(function(w, no){ w.items.forEach(function(it){
      if(seen || !/BPM|교두보/.test(it.head)) return;
      seen = true;
      var txt = it.head + ' ' + it.rest.join(' ');
      var m = txt.match(/((?:\d{4}\s*년\s*)?\d{1,2}\s*월\s*\d{1,2}\s*일)\s*(?:\([^)]*\))?\s*부터\s*(?:다시|새롭게|재개|시작)/), from = m ? datesIn(m[1], w.ymd, true)[0] : '';
      var off = /쉬어|쉬고|쉽니다|쉬었|방학\s*(기간\s*)?동안|방학에\s*들어/.test(txt);
      if(from){ if(daysTo(from) > 0 && off) r = {from: from}; }
      else if(off && no < 6 && !/매주/.test(txt)) r = {from: ''};
      if(r) r.v = t('bpm.v').split(',')[/겨울/.test(txt) ? 0 : /여름/.test(txt) ? 1 : 2];
    }); });
    return r;
  }
  function paintRest(){
    var r = rest();
    all('[data-bpm]').forEach(function(n){
      n.hidden = !r;
      if(r) n.textContent = tf(r.from ? (n.getAttribute('data-bpm') === 'short' ? 'bpm.short' : 'bpm.rest') : 'bpm.rest0', {v: r.v, d: r.from ? fmt(r.from, 'w') : ''});
      if(r) soft(n);
    });
  }

  /* ── 셀 모임: 방학 동안 격주로 모이거나 쉬는 때 ──
     가장 최근에 실린 셀 모임 소식에 '격주'나 '쉬어' 라는 말이 있으면 시간표의 셀 모임 아래에 한 줄로 알려 드립니다. 소식이 바뀌면 저절로 사라집니다. */
  function paintCell(){
    var k = '', x = '', done = false;
    NEWS.slice(0, 10).forEach(function(w){ w.items.forEach(function(it){ if(!done && /셀\s*모임/.test(it.head)){ done = true; x = it.head + ' ' + it.rest.join(' '); } }); });
    if(/격주/.test(x)) k = /다\s*함께|모두\s*함께|전체/.test(x) ? 'cell.two' : 'cell.alt'; else if(/쉬어|쉬고|쉽니다/.test(x)) k = 'cell.off';
    var v = /방학/.test(x) ? tf('cell.v', {v: t('bpm.v').split(',')[/겨울/.test(x) ? 0 : /여름/.test(x) ? 1 : 2]}) : '';
    all('[data-cell]').forEach(function(n){ n.hidden = !k; if(k){ n.textContent = tf(k, {v: v}); soft(n); } });
  }

  /* ── 소식 ──
     홈에서는 첫 화면 사진을 다 받은 뒤에 그립니다. (소식 글에 필요한 글꼴이 사진과 순서를 다투지 않도록) */
  var go = !list || D.readyState === 'complete', board = list ? roll($('roll'), list) : null;
  function start(){ if(!go){ go = true; paintNews(); } }
  if(!go){ window.addEventListener('load', start); near(list, '300px', start); setTimeout(start, 6000); }
  /* 새해 첫 주일이 다가오면, 지난해 비전을 적은 소식은 '이번 주 소식'에서 저절로 빠집니다. (지난 소식에는 그대로 남아 있습니다) */
  function fresh(w){
    var d = kst(), y = +addDays(iso(d), (7 - d.getUTCDay()) % 7).slice(0, 4);
    return {ymd: w.ymd, items: w.items.filter(function(it){ var m = it.head.match(/(\d{4})\s*년?\s*(?:교회\s*)?(?:비전|표어)/); return !(m && +m[1] < y); })};
  }
  function paintNews(){
    if(!NEWS.length || !go) return;
    var w = fresh(NEWS[0]);
    all('[data-week]').forEach(function(n){ n.textContent = tf('news.sunday', {d: fmt(w.ymd)}); });
    if(board) board.paint(w);
    if(full){ full.lang = 'ko'; full.innerHTML = w.items.map(function(it){ return itemHtml(it, w.ymd); }).join(''); }
  }

  /* ── 지난 소식과 주보: 해와 달을 고르면 그 달의 주일이 나옵니다 ── */
  var st = {};
  function paintArch(){
    if(!arch || !NEWS.length) return;
    var tree = {}, years, months, mn = t('cal.mon').split(',');
    NEWS.forEach(function(w){ var y = w.ymd.slice(0,4), m = w.ymd.slice(5,7); tree[y] = tree[y] || {}; (tree[y][m] = tree[y][m] || []).push(w); });
    years = Object.keys(tree).sort().reverse();
    if(!tree[st.y]){ st.y = years[0]; st.m = ''; }
    months = Object.keys(tree[st.y]).sort().reverse();
    if(!tree[st.y][st.m]) st.m = months[0];
    var h = '<div class="arch-nav">' + (years.length > 1 ? years.map(function(y){ return '<button type="button" data-y="' + y + '" aria-current="' + (y === st.y) + '">' + (lang === 'ko' ? y + '년' : lang === 'zh' ? y + '年' : y) + '</button>'; }).join('') + '</div><div class="arch-nav mon">' : '') +
      months.map(function(m){ return '<button type="button" data-m="' + m + '" aria-current="' + (m === st.m) + '">' + mn[+m - 1] + '</button>'; }).join('') + '</div>';
    h += tree[st.y][st.m].map(function(w){
      return '<div class="wk"><div><p class="d0">' + tf('news.sunday', {d: fmt(w.ymd)}) + '</p><p class="bt"><button type="button" class="lk" aria-expanded="false" data-open="' + w.ymd + '">' + t('news.open') + '</button>' +
        '<a class="lk" hidden data-pdf="' + w.ymd + '" href="jubo/' + w.ymd + '.pdf" target="_blank" rel="noopener">' + t('jubo.pdf') + '</a></p></div><div class="cols" hidden lang="ko"></div></div>';
    }).join('');
    arch.innerHTML = h;
    all('[data-pdf]', arch).forEach(function(a){ hasPdf(a.getAttribute('data-pdf')).then(function(ok){ a.hidden = !ok; }); });
  }
  if(arch) arch.addEventListener('click', function(e){
    var b = e.target.closest('button'); if(!b) return;
    if(b.hasAttribute('data-y')){ st = {y: b.getAttribute('data-y')}; paintArch(); return; }
    if(b.hasAttribute('data-m')){ st.m = b.getAttribute('data-m'); paintArch(); return; }
    var ymd = b.getAttribute('data-open'); if(!ymd) return;
    var box = b.closest('.wk').querySelector('.cols'), on = box.hidden;
    if(on && !box.innerHTML) box.innerHTML = NEWS.filter(function(w){ return w.ymd === ymd; })[0].items.map(function(it){ return itemHtml(it, ymd, true); }).join('');
    box.hidden = !on; b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.textContent = t(on ? 'news.shut' : 'news.open');
  });

  /* ── 주보: PDF 를 종이 그대로 펼쳐 보여 줍니다 ── */
  function paintJubo(){
    if(!jubo) return;
    all('[data-jubo]').forEach(function(a){ a.href = 'jubo/' + jubo + '.pdf'; a.target = '_blank'; a.rel = 'noopener'; });
  }
  var lib = null;
  function pdfjs(){
    if(lib) return lib;
    return (lib = new Promise(function(ok, no){
      var s = D.createElement('script'), base = (D.querySelector('script[src*="assets/main/site.js"]') || {}).src || 'assets/main/site.js';
      base = base.replace(/site\.js.*$/, 'pdf/');
      s.src = base + 'pdf.min.js'; s.onerror = no;
      s.onload = function(){ var L = window['pdfjs-dist/build/pdf'] || window.pdfjsLib; if(!L) return no(); L.GlobalWorkerOptions.workerSrc = base + 'pdf.worker.min.js'; ok(L); };
      D.head.appendChild(s);
    }));
  }
  /* 주보가 세 쪽이 넘으면 소식 페이지에 나머지 쪽(여덟 쪽까지)도 이어서 펼칩니다 */
  function morePages(count, url){
    var box = D.querySelector('.papers'); if(!box || box.getAttribute('data-more')) return;
    box.setAttribute('data-more', '1');
    for(var n = 3; n <= Math.min(count, 8); n++){
      var a = D.createElement('a'); a.className = 'paper'; a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.setAttribute('data-paper', n);
      a.innerHTML = '<span class="sr" data-i18n="jubo.big">' + t('jubo.big') + '</span><span class="wait" data-i18n="jubo.wait">' + t('jubo.wait') + '</span>';
      box.appendChild(a); drawOne(a);
    }
  }
  function drawOne(a){
    near(a, '420px', function(){
      var url = 'jubo/' + jubo + '.pdf', no = +a.getAttribute('data-paper') || 1;
      function fail(){ var w = a.querySelector('.wait'); if(w){ w.setAttribute('data-i18n', 'jubo.fail'); w.textContent = t('jubo.fail'); } if(no > 1) a.hidden = true; }
      pdfjs().then(function(L){ return (drawOne[url] = drawOne[url] || L.getDocument({url: url, isEvalSupported: false}).promise); })        /* isEvalSupported:false 는 pdf.js 보안 권고입니다 */
        .then(function(pdf){ if(no > pdf.numPages){ a.hidden = true; return null; } if(pdf.numPages > 2) morePages(pdf.numPages, url); return pdf.getPage(no); })
        .then(function(pg){
          if(!pg) return;
          var v0 = pg.getViewport({scale: 1}); if(v0.height > v0.width) a.classList.add('tall');        /* 세로로 긴 주보는 첫 화면에서 조금 작게 */
          var w = Math.min(1900, Math.max(900, (a.clientWidth || 600) * Math.min(2, window.devicePixelRatio || 1))), v = pg.getViewport({scale: w / v0.width}), c = D.createElement('canvas');
          c.width = Math.round(v.width); c.height = Math.round(v.height);
          return pg.render({canvasContext: c.getContext('2d'), viewport: v}).promise.then(function(){ var x = a.querySelector('.wait'); if(x) a.removeChild(x); a.appendChild(c); a.classList.add('done'); });
        }).catch(fail);
    });
  }
  function draw(){ if(jubo) papers.forEach(drawOne); }

  function paintAll(){ paintNow(); paintRest(); paintCell(); paintNews(); paintArch(); paintJubo(); }
  paintNow();
  setInterval(paintNow, 60000);
  ON_LANG.push(paintAll);
  load().then(function(w){
    NEWS = w; paintAll();
    /* 가장 최근 주보 찾기 (아직 이번 주 것을 올리지 않았으면 지난주 것) */
    (function find(i){
      if(i >= Math.min(w.length, 8)){ papers.forEach(function(a){ a.hidden = true; }); return; }
      hasPdf(w[i].ymd).then(function(ok){ if(!ok) return find(i + 1); jubo = w[i].ymd; paintJubo(); draw(); });
    })(0);
  }).catch(function(){ if(full) full.innerHTML = '<p>' + t('news.fail') + '</p>'; papers.forEach(function(a){ a.hidden = true; }); });
});

/* ═══ 마지막: 저장된 언어 적용 ═══ */
applyLang(lang);
})();
