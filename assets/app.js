'use strict';
const programs=[
  {
    "id": "consultation",
    "en": "Skin Consultation & Care",
    "name": "상담차트 판독법 & 재생프로그램",
    "desc": "상담차트의 정보를 이해하고 피부 관리 프로그램의 구성과 실기를 함께 살펴보는 교육입니다.",
    "topics": [
      "상담차트 판독과 고객 상담",
      "재생프로그램 실기",
      "현장 관리 계획과 상담의 연결"
    ],
    "audience": "피부 상담과 관리 프로그램 구성에 관심 있는 에스테틱 종사자",
    "match": "상담차트 판독법 + 재생프로그램"
  },
  {
    "id": "fascia",
    "en": "Consultation & Fascia Technique",
    "name": "상담차트 판독법 & 근막 테크닉",
    "desc": "고객 상담과 근막 관리 실기라는 두 가지 교육 주제를 함께 다룹니다.",
    "topics": [
      "상담차트 판독법",
      "근막 관리 테크닉",
      "고객별 관리 방향에 대한 이해"
    ],
    "audience": "상담 역량과 바디케어 실무를 함께 발전시키고 싶은 종사자",
    "match": "근막 테크닉"
  },
  {
    "id": "ems",
    "en": "Terranova EMS Body Care",
    "name": "테라노바 EMS 바디케어",
    "desc": "에너지 기기 이론과 실제 사용 및 응용 경험을 연결하는 실무 중심 교육입니다.",
    "topics": [
      "EMS 기기 이론과 활용 이해",
      "근막 및 바디케어 실기",
      "고객 안내와 관리 프로그램 응용",
      "샵 운영 경험과 질의응답"
    ],
    "audience": "테라노바 사용자 또는 EMS 바디케어를 배우고 싶은 에스테틱 종사자",
    "match": "테라노바 EMS"
  },
  {
    "id": "skin",
    "en": "Professional Skin Care",
    "name": "문제성 피부 건강미 테크닉",
    "desc": "문제성 피부 관리에 관한 건강미의 교육 프로그램입니다.",
    "topics": [
      "문제성 피부 관리 테크닉"
    ],
    "audience": "문제성 피부 관리에 관심 있는 에스테틱 종사자",
    "match": "문제성 피부",
    "pending": true
  },
  {
    "id": "collab",
    "en": "Collaborative Education",
    "name": "기업 협업 세미나",
    "desc": "에스테틱 기업 및 브랜드와 협업하여 진행하는 교육입니다. 주제와 구성은 행사별로 다릅니다.",
    "topics": [
      "기업별 협업 교육",
      "행사별 전문 주제"
    ],
    "audience": "협업 세미나에 관심 있는 업계 종사자",
    "match": "엘코스메틱|리시 컴퍼니|TALK. TOUCH. TECH."
  }
];
const past=[['08.24','대구','상담차트 판독법 + 재생프로그램 실기','프로핏 · 연도 확인 필요'],['09.21','대구','상담차트 판독법 + 재생프로그램 실기 2차 앵콜','프로핏 · 연도 확인 필요'],['10.07','부산','엘코스메틱 세미나',''],['10.20','미확인','리시 컴퍼니 세미나','지역 확인 필요'],['11.02','대구','테라노바 EMS 바디케어 세미나',''],['11.03','광주','상담차트 판독법 + 근막 테크닉 세미나','뷰티슬림'],['11.23','부산','테라노바 EMS 바디케어 세미나','']];
const future=[['2026.12.14','대구','문제성 피부 건강미 테크닉','예정'],['2027.01.11','부산','TALK. TOUCH. TECH.','L COSMETIC · 예정']];
function el(tag,txt,cls){const e=document.createElement(tag);if(txt)e.textContent=txt;if(cls)e.className=cls;return e}
function events(root,items){root.replaceChildren();for(const [date,city,title,note] of items){const r=el('article','','event'),d=el('div');d.append(el('strong',title));if(note)d.append(el('small',note));r.append(el('time',date),el('span',city),d);root.append(r)}}
for(const p of programs){
 const card=el('article','','program-detail');card.id='program-'+p.id;
 const intro=el('div','','program-intro');intro.append(el('p',p.en,'eyebrow'),el('h3',p.name),el('p',p.desc));
 const detail=el('details','','program-expand');const summary=el('summary','교육 내용 및 관련 일정');detail.append(summary);
 const body=el('div','','program-body');body.append(el('h4',p.pending?'공개된 교육 주제':'주요 교육 주제'));const ul=el('ul');for(const topic of p.topics)ul.append(el('li',topic));body.append(ul,el('h4','추천 대상'),el('p',p.audience));
 if(p.pending)body.append(el('p','세부 커리큘럼은 확정 후 안내합니다.','note'));
 const related=[...past,...future].filter(x=>p.match.split('|').some(s=>x[2].includes(s)));
 if(related.length){body.append(el('h4','관련 세미나'));const list=el('div','','related-events');events(list,related.slice().reverse());body.append(list);}
 if(p.id==='ems'){const a=el('a','수강 후기 보기','text-link');a.href='#reviews';body.append(a);}
 detail.append(body);card.append(intro,detail);document.querySelector('#programs').append(card);
}
const history=document.querySelector('#history'),filters=document.querySelector('#filters');for(const city of ['전체',...new Set(past.map(x=>x[1]))]){const b=el('button',city);b.type='button';b.setAttribute('aria-pressed',String(city==='전체'));b.addEventListener('click',()=>{for(const other of filters.children)other.setAttribute('aria-pressed',String(other===b));events(history,past.filter(x=>city==='전체'||x[1]===city).slice().reverse())});filters.append(b)}events(history,past.slice().reverse());events(document.querySelector('#upcoming'),future);